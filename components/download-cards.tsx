'use client';

import { useSyncExternalStore } from 'react';
import { Monitor, Terminal, Laptop, Download, ChevronRight, FileText } from 'lucide-react';
import CopyButton from '@/components/copy-button';
import { links } from '@/lib/site';
import { getDownload, type Architecture, type Edition, type OS } from '@/lib/downloads';

const platforms: {
  os: OS;
  ext: string;
  Icon: typeof Monitor;
  builds: { architecture: Architecture; label: string; requirements: string; fullRequirements?: string }[];
}[] = [
  { os: 'Windows', ext: '.exe', Icon: Monitor, builds: [
    { architecture: 'x64', label: 'x64', requirements: 'Windows 10 or 11' },
    { architecture: 'arm64', label: 'ARM64', requirements: 'Windows 11 on ARM' },
  ] },
  { os: 'Linux', ext: '.deb', Icon: Terminal, builds: [
    { architecture: 'x64', label: 'x64', requirements: 'Debian / Ubuntu (amd64)' },
    { architecture: 'arm64', label: 'ARM64', requirements: 'Debian / Ubuntu (arm64)', fullRequirements: 'Ubuntu 24.04 or later (glibc 2.39+)' },
  ] },
  { os: 'macOS', ext: '.dmg', Icon: Laptop, builds: [
    { architecture: 'arm64', label: 'Apple silicon', requirements: 'macOS 13 Ventura or later' },
  ] },
];

function detectOS(): OS | null {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const platform = (nav.userAgentData?.platform || navigator.platform || '').toLowerCase();
  const ua = navigator.userAgent.toLowerCase();
  if (/android|iphone|ipad/.test(ua)) return null;
  if (platform.includes('win') || ua.includes('windows')) return 'Windows';
  if (platform.includes('mac') || ua.includes('mac os')) return 'macOS';
  if (platform.includes('linux') || ua.includes('linux')) return 'Linux';
  return null;
}

const noSubscription = () => () => {};

export default function DownloadCards({ edition = 'full' }: { edition?: Edition }) {
  // The visitor's platform is only known in the browser; the static HTML has none.
  const os = useSyncExternalStore(noSubscription, detectOS, () => null);
  const product = edition === 'lite' ? 'Analyzer Lite' : 'full analyzer';

  return <div className="download-grid">
    {platforms.map((p, i) => {
      const recommended = os === p.os;
      const builds = p.builds.map(build => ({ ...build, download: getDownload(p.os, edition, build.architecture) }));
      const releaseUrl = builds.find(build => build.download)?.download?.release.url ?? links.releases;
      return <article key={p.os} className={'download-card spotlight' + (recommended ? ' recommended' : '')} data-reveal style={{ '--delay': `${i * 90}ms` } as React.CSSProperties}>
        {recommended && <span className="recommended-badge">Your operating system</span>}
        <div className="platform-head">
          <span className="card-icon"><p.Icon size={24} /></span>
          <h3>{p.os}</h3>
        </div>
        {builds.map(({ architecture, label, requirements, fullRequirements, download }) => {
          const file = download?.file;
          const digest = file?.digest.replace('sha256:', '');
          return <div className="download-build" key={architecture}>
            <h4>{label}</h4>
            <p>{edition === 'full' ? fullRequirements ?? requirements : requirements}</p>
            {file && digest ? <>
              <a className={'button' + (recommended || !os ? ' primary' : '')} href={file.browser_download_url} aria-label={`Download ${product} for ${p.os} (${label})`}><Download size={17} />Download {label} {p.ext}</a>
              <p className="download-meta">{(file.size / 1e6).toFixed(0)} MB</p>
              <details className="checksum">
                <summary><ChevronRight size={14} />SHA-256 checksum<span className="sr-only"> for {label}</span></summary>
                <pre>{digest}</pre>
                <CopyButton text={digest} label="Copy checksum" />
              </details>
            </> : <p className="download-meta">Installer unavailable</p>}
          </div>;
        })}
        <a className="release-link" href={releaseUrl} target="_blank" rel="noreferrer"><FileText size={15} />Release on GitHub</a>
      </article>;
    })}
  </div>;
}
