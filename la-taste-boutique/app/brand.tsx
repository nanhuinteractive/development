import BoutiqueLink from "./boutique-link";

export function Wordmark() {
  return (
    <BoutiqueLink className="wordmark" href="/#top" aria-label="La Taste French Boutique home">
      <span>La Taste</span>
      <small>French Boutique</small>
    </BoutiqueLink>
  );
}

// Olive sprig, mirrored on the right of section titles.
export function Sprig() {
  return (
    <svg aria-hidden="true" className="sprig" viewBox="0 0 86 34" fill="none">
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M83 24C62 23 34 19 9 9M46 19Q35 19 23 26M63 21Q56 18 52 12M33 16Q28 14 22 7" />
        <path d="M23 14Q11 14 2 6Q17 7 23 14ZM34 16Q30 6 17 2Q23 12 34 16ZM48 19Q39 7 32 5Q37 16 48 19ZM57 18Q53 7 44 4Q47 13 57 18ZM69 22Q67 14 58 10Q61 18 69 22ZM30 22Q19 20 10 29Q24 28 30 22ZM51 20Q38 19 30 30Q44 27 51 20ZM66 22Q56 21 48 31Q61 29 66 22Z" fill="currentColor" fillOpacity=".17" />
        <ellipse cx="34" cy="19.4" rx="3.8" ry="2.25" transform="rotate(-14 34 19)" fill="currentColor" />
        <ellipse cx="60" cy="16" rx="2.35" ry="3.8" transform="rotate(-36 60 16)" fill="currentColor" />
      </g>
    </svg>
  );
}
