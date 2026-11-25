import { ContentLink } from "@/components/ContentLink";

export default function Edition() {
  return (
    <>
      <div className="edgrid">
        <article className="edcard">
          <span className="edmeta">{"Forest enamel / Carrier / Fenders"}</span>
          <h2>{"Portland market loop"}</h2>
          <p>
            {
              "A Sunday ride across town ends with a basket of produce and a bag of books. A forest finish keeps the frame understated. Fit the rear carrier for bags and the fenders for a wet ride home."
            }
          </p>
          <ContentLink href="/relay-cycle/experience/?build=portland#builder">
            {"Load Portland build"}
          </ContentLink>
        </article>
        <article className="edcard">
          <span className="edmeta">{"Marine enamel / Fenders / Dynamo"}</span>
          <h2>{"Utrecht station run"}</h2>
          <p>
            {
              "Short trips bookend the train journey. A marine finish, full fenders and a dynamo lamp suit an early departure and a return after dark. Leave off the rear carrier for a leaner silhouette."
            }
          </p>
          <ContentLink href="/relay-cycle/experience/?build=utrecht#builder">
            {"Load Utrecht build"}
          </ContentLink>
        </article>
      </div>
    </>
  );
}
