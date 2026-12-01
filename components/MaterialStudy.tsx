import Image from "next/image";

const sheets: Record<string, [string, string[]]> = {
  "kiln-club/studio-journal": ["A bowl from wheel to table", ["Shape the foot while the clay is soft.", "Brush glaze over the bisque surface.", "Inspect the fired rim and the blue glaze mark."]],
  "supper-script/kitchen-notes": ["Tomato orzo, from board to bowl", ["Cut the tomatoes before heating the pan.", "Stir the orzo as the stock reduces.", "Fold in the beans and finish the dish."]],
  "daybreak-roasters/origin-shelf": ["The roast comparison", ["Light roast · pale surface", "Medium roast · even chestnut colour", "Dark roast · deeper colour and surface sheen"]],
  "ridgeline/landscape-studies": ["Three kinds of terrain", ["Fern Hollow · sheltered brook", "Larch Pass · wooded approach to the saddle", "Copper Edge · exposed ridge"]],
  "press-proof/press-notes": ["One mark, three impressions", ["Ivory stock · pine ink", "Clay stock · copper foil", "Dark stock · blind impression"]]
};

export function MaterialStudy({project, section}: {project: string; section: string}) {
  const study = sheets[project + "/" + section];
  if (!study) return null;
  return <section className="material-study"><h2>{study[0]}</h2><div>{study[1].map((caption, index) =>
    <figure key={caption}><Image src={`/work/${project}/study-${index + 1}.webp`} width={500} height={376} sizes="(max-width:650px) 90vw, 29vw" alt={caption}/><figcaption>{caption}</figcaption></figure>
  )}</div><small>Illustrative studio study</small></section>;
}
