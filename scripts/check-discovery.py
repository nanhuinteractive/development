"""Check the public discovery contract in both Next.js build outputs."""
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from xml.etree import ElementTree


ORIGIN = "https://nanhuinteractive.dev"
PRODUCTION = Path(".next/server/app")
REVIEW = Path("out")


class HeadingsAndMetadata(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.meta, self.canonicals, self.links, self.schemas = {}, [], [], []
        self.h1, self.title, self.capture = [], [], None
        self.feed(file.read_text())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta":
            self.meta[attrs.get("name") or attrs.get("property")] = attrs.get("content", "")
        elif tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs["href"])
        elif tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
        elif tag in ("h1", "title"):
            self.capture = tag
        elif tag == "script" and attrs.get("type") == "application/ld+json":
            self.capture = "schema"

    def handle_data(self, data):
        if self.capture == "schema":
            self.schemas.append(json.loads(data))
        elif self.capture == "h1":
            self.h1.append(data)
        elif self.capture == "title":
            self.title.append(data)

    def handle_endtag(self, tag):
        if tag == self.capture or (tag == "script" and self.capture == "schema"):
            self.capture = None


def page(path, review=False):
    route = path.strip("/")
    target = REVIEW / route / "index.html" if review else PRODUCTION / ((route or "index") + ".html")
    return HeadingsAndMetadata(target)


def resource(name):
    production = (PRODUCTION / (name + ".body")).read_bytes()
    exported = (REVIEW / name).read_bytes()
    assert production == exported, f"{name} differs between production and review"
    return production.decode()


def check():
    xml = resource("sitemap.xml")
    sitemap = ElementTree.fromstring(xml)
    urls = [node.text for node in sitemap.findall("{*}url/{*}loc")]
    assert all(url.startswith(ORIGIN + "/") for url in urls)
    assert len(urls) == len(set(urls)), "Duplicate sitemap URLs"
    paths = [urlsplit(url).path for url in urls]
    assert not any(p.startswith(("/portal", "/login", "/testing-portal", "/apps", "/acqui", "/presentation")) for p in paths)
    services = [p for p in paths if p.startswith("/services/")]
    assert len(services) == 10, "Expected ten distinct service pages"

    robots = resource("robots.txt")
    assert "User-Agent: *" in robots and "Allow: /" in robots
    assert re.findall(r"^Sitemap: (.+)$", robots, re.M) == [ORIGIN + "/sitemap.xml"]
    assert "https://apps.nanhuinteractive.dev/sitemap.xml" in resource("apps-site/robots.txt")
    assert "Disallow: /" in resource("portal/robots.txt")
    profile = resource("llms.txt")
    apps_profile = resource("apps-site/llms.txt")
    assert "Nanhu Apps" in apps_profile and "https://apps.nanhuinteractive.dev/" in apps_profile
    assert profile.startswith("# Nanhu Interactive\n") and "European Union" in profile and "United States" in profile
    assert "https://wa.me/19176958977" in profile and "hello@nanhuinteractive.dev" in profile

    for url, path in zip(urls, paths):
        for review in (False, True):
            html = page(path, review)
            assert len(html.canonicals) == 1, (path, html.canonicals)
            expected = url.rstrip("/") if review or path == "/" else url
            canonical = html.canonicals[0].rstrip("/") if review or path == "/" else html.canonicals[0]
            assert canonical == expected, (path, canonical)
            assert html.meta["og:url"].rstrip("/") == url.rstrip("/"), (path, "og:url")
            assert "noindex" not in html.meta.get("robots", ""), path
            assert html.title and html.meta.get("description"), (path, "title or description")

    hub_links = {urlsplit(link).path.rstrip("/") for link in page("/services").links}
    titles, descriptions = set(), set()
    for path in services:
        assert path in hub_links and f"]({ORIGIN}{path})" in profile, path
        html = page(path)
        nodes = [node for schema in html.schemas for node in schema.get("@graph", [])]
        service = next(node for node in nodes if node["@type"] == "Service")
        crumbs = next(node for node in nodes if node["@type"] == "BreadcrumbList")
        assert service["url"] == ORIGIN + path and service["name"] == "".join(html.h1), path
        assert service["areaServed"] and service["provider"]["@id"] == ORIGIN + "/#studio", path
        assert crumbs["itemListElement"][-1]["item"] == service["url"], path
        assert any(link.startswith("/contact?brief=") for link in html.links), path
        assert html.meta["twitter:description"] == html.meta["description"] == service["description"]
        titles.add("".join(html.title))
        descriptions.add(html.meta["description"])
    assert len(titles) == len(descriptions) == 10
    for path in ("/portal", "/portal/login", "/login", "/testing-portal"):
        assert "noindex" in page(path, review=True).meta["robots"], path
    for alias, canonical in {"/privacy-policy": "/privacy", "/terms-of-service": "/terms",
                             "/cancellation-policy": "/refund-policy", "/cancellation-and-refund": "/refund-policy",
                             "/support": "/contact"}.items():
        assert alias not in paths and page(alias).canonicals == [ORIGIN + canonical], alias
    print(f"Verified {len(urls)} canonical URLs and {len(services)} service pages in production and review.")


if __name__ == "__main__":
    check()
