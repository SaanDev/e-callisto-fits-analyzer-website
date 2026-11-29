import Link from 'next/link';
import PageIntro from '@/components/page-intro';
import { absoluteUrl } from '@/lib/seo';
import EventContextRedirect from './redirect';

export const metadata = {
  title: 'Event context and geomagnetic response · User guide',
  alternates: { canonical: absoluteUrl('/guide/solar-events/') },
};

export default function EventContext() {
  return <>
    <EventContextRedirect />
    <PageIntro label="User guide" title="Event context and geomagnetic response." crumbs={[['User guide', '/guide/'], ['Event context']]}>
      The updated guide covers this material in Solar-Event Viewers and Projects, Reports and Export.
    </PageIntro>
    <nav className="wrap content-section actions" aria-label="Updated user guide sections">
      <Link className="button primary" href="/guide/solar-events/#sec:geomagnetic-response">Geomagnetic Response</Link>
      <Link className="button" href="/guide/solar-events/#sec:event-strip">Event Context Strip</Link>
      <Link className="button" href="/guide/projects-export/#sec:event-figure">Event Figure Composer</Link>
    </nav>
  </>;
}
