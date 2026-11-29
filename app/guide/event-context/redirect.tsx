'use client';

import { useEffect } from 'react';
import { basePath } from '@/lib/site';

const geomagneticResponse = '/guide/solar-events/#sec:geomagnetic-response';

const movedSections: Record<string, string> = {
  '#sec:event-time': '/guide/solar-events/#sec:autofetch',
  '#the-event': '/guide/solar-events/#the-event',
  '#controls': '/guide/solar-events/#common-controls',
  '#tab:geo-panels': '/guide/solar-events/#panels',
  '#markers': '/guide/solar-events/#markers-and-data-sources',
  '#data-sources': '/guide/solar-events/#markers-and-data-sources',
  '#sec:geomagnetic-card-summary': '/guide/sidebar/#sec:geomagnetic-card',
  '#sec:event-strip': '/guide/solar-events/#sec:event-strip',
  '#fig:event-strip': '/guide/solar-events/#fig:event-strip',
  '#tab:event-lanes': '/guide/solar-events/#sec:event-strip',
  '#sec:event-figure': '/guide/projects-export/#sec:event-figure',
  '#fig:event-figure-composer': '/guide/projects-export/#fig:event-figure',
  '#fig:event-figure-example': '/guide/projects-export/#sec:event-figure',
};

export default function EventContextRedirect() {
  useEffect(() => {
    const destination = movedSections[window.location.hash] ?? geomagneticResponse;
    window.location.replace(basePath + destination);
  }, []);

  return null;
}
