import { usePageMeta } from '../hooks/usePageMeta';
import { resources } from '../content/resources';
import { ArrowLink } from '../components/ArrowLink';
import { Eyebrow } from '../components/Eyebrow';
import { ImageFrame } from '../components/ImageFrame';
import { Reveal } from '../components/Reveal';

export default function Resources() {
  usePageMeta(
    'Resources',
    'My Little Corner of Resources: the books and tools Awuraama Dadson reads, uses, builds and keeps coming back to.',
  );

  return (
    <section className="resources" aria-labelledby="resources-title">
      <div className="container">
        <Reveal className="resources__head">
          <Eyebrow>Resources</Eyebrow>
          <h1 id="resources-title" className="display-1">
            My Little Corner of <em>Resources</em>
          </h1>
          <p className="lead">The things I read, use and keep coming back to, gathered in one place for you.</p>
        </Reveal>
        <ul className="resources__list">
          {resources.map((r) => {
            const external = /^https?:/.test(r.url);
            return (
            <li key={r.name} className="resource">
              <a
                href={r.url}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="piece__image"
                tabIndex={-1}
                aria-hidden="true"
              >
                <ImageFrame src={r.image} alt="" ratio="4 / 3" position={r.imagePosition ?? 'top'} label={r.name} />
              </a>
              <Reveal className="piece__caption">
                <p className="piece__kind">{r.kind}</p>
                <h2 className="piece__name">{r.name}</h2>
                <p className="piece__desc">{r.description}</p>
                <ArrowLink to={r.url}>{r.cta ?? 'Visit'}</ArrowLink>
              </Reveal>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
