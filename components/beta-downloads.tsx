import { ChevronRight, Download, Monitor, Terminal } from 'lucide-react';
import CopyButton from '@/components/copy-button';
import { getDownload, type Architecture, type LinuxPackage, type OS } from '@/lib/downloads';
import { betaReleaseTag } from '@/lib/site';

type Build = {
  os: OS;
  architecture: Architecture;
  format?: LinuxPackage;
  label: string;
  requirements: string;
};

function linuxBuilds(architecture: Architecture): Build[] {
  const x64 = architecture === 'x64';
  return [
    { os: 'Linux', architecture, format: 'deb', label: 'Debian package · .deb', requirements: x64 ? 'Debian, Ubuntu and Linux Mint' : 'Debian 13+ or Ubuntu 24.04+' },
    { os: 'Linux', architecture, format: 'rpm', label: 'RPM package · .rpm', requirements: x64 ? 'Fedora 36+, RHEL 10 or openSUSE Leap 16' : 'Fedora 40+ or RHEL 10' },
    { os: 'Linux', architecture, format: 'AppImage', label: 'AppImage', requirements: 'Make the file executable and run it directly.' },
  ];
}

const groups: { title: string; Icon: typeof Monitor; builds: Build[] }[] = [
  { title: 'Windows & macOS', Icon: Monitor, builds: [
    { os: 'Windows', architecture: 'x64', label: 'Windows x64 · .exe', requirements: 'Windows 10 or 11' },
    { os: 'Windows', architecture: 'arm64', label: 'Windows ARM64 · .exe', requirements: 'Windows 11 on ARM' },
    { os: 'macOS', architecture: 'arm64', label: 'macOS · .dmg', requirements: 'Apple silicon, macOS 13 Ventura or later' },
  ] },
  { title: 'Linux x64', Icon: Terminal, builds: linuxBuilds('x64') },
  { title: 'Linux ARM64', Icon: Terminal, builds: linuxBuilds('arm64') },
];

export default function BetaDownloads() {
  return <div className="download-grid beta-grid">
    {groups.map(({ title, Icon, builds }) => <article key={title} className="download-card spotlight" data-reveal>
      <div className="platform-head">
        <span className="card-icon"><Icon size={24} /></span>
        <h3>{title}</h3>
      </div>
      {builds.map(({ os, architecture, format, label, requirements }) => {
        const files = (['full', 'lite'] as const).map(edition => ({
          name: edition === 'full' ? 'Full' : 'Lite',
          file: getDownload(os, edition, architecture, 'beta', format)?.file,
        }));
        const platform = os === 'Linux' ? `${title} ${format}` : label;
        return <div className="download-build" key={label}>
          <h4>{label}</h4>
          <p>{requirements}</p>
          <div className="beta-files">
            {files.map(({ name, file }) => file?.digest ?
              <a key={name} className="button sm" href={file.browser_download_url} aria-label={`Download ${name} ${betaReleaseTag} for ${platform}`}>
                <Download size={15} />{name} <span>{(file.size / 1e6).toFixed(0)} MB</span>
              </a> : <p key={name}>{name} unavailable</p>)}
          </div>
          <details className="checksum">
            <summary><ChevronRight size={14} />SHA-256 checksums<span className="sr-only"> for {platform}</span></summary>
            {files.map(({ name, file }) => {
              const digest = file?.digest.replace('sha256:', '');
              return digest && <div key={name}>
                <pre>{digest}</pre>
                <CopyButton text={digest} label={`Copy ${name} checksum`} />
              </div>;
            })}
          </details>
        </div>;
      })}
    </article>)}
  </div>;
}
