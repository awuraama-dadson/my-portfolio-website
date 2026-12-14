import { usePageMeta } from '../hooks/usePageMeta';
import { ArrowLink } from '../components/ArrowLink';
import { Eyebrow } from '../components/Eyebrow';
import { MailerLiteButton } from '../components/MailerLiteButton';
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
            I'm still building it, one little step at a time. Join the waitlist and you'll be the first to know when
            the doors open.
          </p>
          <div id="waitlist" className="petalle-soon__waitlist">
            <MailerLiteButton formId="oxj8Oo">Join the waitlist</MailerLiteButton>
          </div>
          <div className="petalle-soon__links">
            <ArrowLink to="/petalle#follow">Follow along for the launch</ArrowLink>
            <ArrowLink to="/">Return home</ArrowLink>
          </div>
        </Reveal>
      </div>
      <figure className="petalle-soon__video">
        <video
          src="/video/petalle-launch.mp4"
          poster="/images/petalle-launch-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          controls
          preload="metadata"
          aria-label="Petalle launch video: a preview of the app"
        />
      </figure>
    </section>
  );
}
