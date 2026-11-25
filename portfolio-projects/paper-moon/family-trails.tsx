import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="chapters">
        <article>
          <div>
            <span className="folio">{"Space trail · 35 minutes"}</span>
            <h2>{"How does a path change?"}</h2>
          </div>
          <div>
            <p>
              {
                "Spend 20 minutes on the Orbit Table varying the marble’s starting position. Then use 15 minutes at Crater Kitchen to compare how different spheres leave marks. Ask one visitor to predict the next result before the other tries it."
              }
            </p>
            <ContentLink
              href="/paper-moon/experience/?subject=Space#exhibits"
              className="act"
            >
              {"Find the space exhibits"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Light trail · 35 minutes"}</span>
            <h2>{"Where does the light go?"}</h2>
          </div>
          <div>
            <p>
              {
                "Rainbow Factory gives you 25 minutes to trace light through a prism and mirrors. Shadow Theatre adds ten minutes to compare the silhouette of a paper figure in two positions. Sketch the outline before moving the puppet."
              }
            </p>
            <ContentLink
              href="/paper-moon/experience/?subject=Light#exhibits"
              className="act"
            >
              {"Find the light exhibits"}
            </ContentLink>
          </div>
        </article>
        <article>
          <div>
            <span className="folio">{"Motion trail · 35 minutes"}</span>
            <h2>{"What keeps moving?"}</h2>
          </div>
          <div>
            <p>
              {
                "Start with the listening tubes at Echo Alcove, then trace one tooth through the connected wheels at Gear Garden. Keep the same question at both stops: what reaches the other end when you change the input?"
              }
            </p>
            <ContentLink
              href="/paper-moon/experience/?subject=Motion#exhibits"
              className="act"
            >
              {"Find the motion exhibits"}
            </ContentLink>
          </div>
        </article>
      </div>
    </>
  );
}
