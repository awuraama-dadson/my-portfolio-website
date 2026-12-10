import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowLink } from '../components/ArrowLink';
import { Eyebrow } from '../components/Eyebrow';
import { ImageFrame } from '../components/ImageFrame';
import { Reveal } from '../components/Reveal';

/** Where "Explore Petalle" leads until the app launches. */
export default function Petalle() {
  usePageMeta(
    'Petalle: Coming Soon',
    'Petalle is a personal growth and productivity web app by Awuraama Dadson, where your goals, habits, daily tasks and bigger visions come together. Coming soon.',
  );

  return (
    <section className="container petalle-soon" aria-labelledby="petalle-title">
      <div className="petalle-soon__text">
        <Reveal>
          <Eyebrow>Petalle · Coming soon</Eyebrow>
          <h1 id="petalle-title" className="display-1">
            Petalle is <em>almost in bloom.</em>
          </h1>
        </Reveal>
        <Reveal delay={150}>
          <p className="lead">
            A personal growth and productivity web app for living with a little more intention: your goals, habits,
            daily tasks and bigger visions, together in one place.
          </p>
          <p className="petalle-soon__note">
            I'm still building it, one little step at a time. Follow along and you'll be the first to know when the
            doors open.
          </p>
          <div className="petalle-soon__links">
            <ArrowLink to="/petalle#follow">Follow along for the launch</ArrowLink>
            <ArrowLink to="/">Return home</ArrowLink>
          </div>
        </Reveal>
      </div>
      <div className="petalle-soon__photo">
        <ImageFrame
          src="/images/petalle.jpg"
          srcSet="/images/petalle-800.jpg 800w, /images/petalle.jpg 1200w"
          sizes="(max-width: 960px) 90vw, 40vw"
          alt="A preview of Petalle: today's three tasks, open on a laptop in a café"
          ratio="4 / 5"
          priority
        />
      </div>
    </section>
  );
}
