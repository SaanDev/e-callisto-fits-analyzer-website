import Link from 'next/link';
import { Monitor, Terminal, Laptop, Wrench, Info, BookOpen, ArrowRight, Activity, Box, Orbit, Image as ImageIcon, FolderOpen, Satellite, Sparkles, Zap, CalendarRange, PanelsTopLeft, Earth, Ruler, Heart, Download } from 'lucide-react';
import PageIntro from '@/components/page-intro';
import BetaDownloads from '@/components/beta-downloads';
import DownloadCards from '@/components/download-cards';
import EditionComparison from '@/components/edition-comparison';
import releases from '@/releases-verified.json';
import { type Highlight, betaHighlights, highlights, highlightsV320, highlightsV330, releaseHighlights, fixes, notes, patchReleases } from '@/lib/release-notes';
import { asset, betaReleaseDate, betaReleaseTag, currentReleaseTag, links, releaseDate, version, liteVersion, guidePdf } from '@/lib/site';
import JsonLd from '@/components/json-ld';
import { pageMetadata, softwareData } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Download · Full analyzer & Lite',
  description: `Download e-CALLISTO FITS Analyzer and Lite for Windows, Linux or macOS. Choose stable v${version} or try ${betaReleaseTag} for multi-event Type II analysis.`,
  path: '/download/',
});

const icons = { linux: Terminal, lite: Zap, context: CalendarRange, composer: PanelsTopLeft, geomagnetic: Earth, archives: Satellite, projects: FolderOpen, reports: BookOpen, imaging: ImageIcon, reset: Sparkles, radio: Activity, gcs: Box, solar: Orbit, figures: ImageIcon, files: FolderOpen, downloader: Satellite, surface: Ruler, updates: Download, donate: Heart };

const platformNames: Record<string, string> = { windows: 'Windows', macos: 'macOS', linux: 'Linux', appimage: 'AppImage' };

const previous = Object.values(releases.reduce<Record<string, { version: string; prerelease: boolean; platforms: { name: string; url: string }[] }>>((all, r) => {
  const [, version, platform] = r.tag.match(/^v([^(]+)(?:\(([^)]+)\))?$/) ?? [];
  if (!version || r.tag === currentReleaseTag || r.tag === betaReleaseTag) return all;
  all[version] ??= { version, prerelease: r.prerelease, platforms: [] };
  all[version].platforms.push({ name: platform ? platformNames[platform.toLowerCase()] ?? platform : 'All installers', url: r.url });
  return all;
}, {}));

function HighlightGrid({ entries }: { entries: Highlight[] }) {
  return <div className="highlight-grid">
    {entries.map((h, i) => {
      const Icon = icons[h.id as keyof typeof icons] ?? Sparkles;
      return <article key={h.id} className={'highlight spotlight' + (h.tone ? ' ' + h.tone : '')} data-reveal style={{ '--delay': `${(i % 3) * 80}ms` } as React.CSSProperties}>
        <span className="card-icon"><Icon size={20} /></span>
        <h3>{h.title}</h3>
        <ul>{h.items.map(([title, body]) => <li key={title}><strong>{title}.</strong> {body}</li>)}</ul>
      </article>;
    })}
  </div>;
}

export default function Downloads() {
  return <>
    <JsonLd data={softwareData()} />
    <PageIntro label="Download e-CALLISTO FITS Analyzer" title={<>Choose your toolkit.<br />Follow your observation.</>} crumbs={[['Download']]}>
      Download e-CALLISTO FITS Analyzer, free and open-source software for solar radio FITS data analysis on Windows, macOS and Linux. Visualize dynamic spectra, measure radio bursts, analyze solar images and reconstruct CMEs in three dimensions.
    </PageIntro>

    <section className="wrap content-section" id="editions">
      <nav className="actions edition-nav" aria-label="Download page sections">
        <Link className="button primary" href="#installers">Download full analyzer</Link>
        <Link className="button" href="#lite">Analyzer Lite</Link>
        <Link className="button" href="#whats-new">What’s new in v{version}</Link>
        <Link className="button" href="#beta">Explore {betaReleaseTag}</Link>
        <Link className="button" href="#beta-downloads"><Download size={16} />Beta downloads</Link>
      </nav>
      <div className="section-heading" data-reveal>
        <div><span className="eyebrow">Full analyzer + Lite</span><h2>The tools your research needs.</h2></div>
        <p>Both editions are available for Windows and Linux on x64 and ARM64, and for macOS on Apple silicon. Choose the installer for your edition and processor below.</p>
      </div>
      <EditionComparison detailed />
      <div className="notice" data-reveal>
        <strong>Opening projects from older versions?</strong>
        <p>v{version} opens v3.3.0 and v3.2.0 projects, as well as v3.1 radio projects. Projects you save in v{version} also open in v3.3.0. Solar frames keep their saved orientation. Keep a copy if you also need to open the project in v3.1.</p>
      </div>
    </section>

    <section className="section band" id="installers">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div><span className="eyebrow">Stable · v{version} · {releaseDate}</span><h2>Download the full analyzer.</h2></div>
          <p>The complete solar radio, imaging and CME toolkit. See the <Link className="text-link" href="#install">installation steps</Link> for your platform.</p>
        </div>
        <DownloadCards />

        <div className="notice" data-reveal style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <Info size={20} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }} />
          <div><strong>Verify your download.</strong><p>Compare the SHA-256 checksum on each card with your file, for example with <code>certutil -hashfile file SHA256</code> on Windows or <code>shasum -a 256 file</code> on macOS and Linux.</p></div>
        </div>
      </div>
    </section>

    <section className="section wrap" id="lite">
      <div className="section-heading" data-reveal>
        <div><span className="eyebrow">Stable · v{liteVersion}</span><h2>Less overhead.<br />More CALLISTO.</h2></div>
        <p>Built in Rust for a lightweight, responsive radio workspace, with GPU rendering and software fallbacks. Keep background subtraction, RFI cleaning, ridge tracking, Type II analysis, projects and exports in a familiar interface.</p>
      </div>
      <DownloadCards edition="lite" />
      <p className="small edition-note">Lite installs alongside the full analyzer and keeps its own settings and cache. See the <Link className="text-link" href="/guide/installation/#sec:lite">Lite installation guide</Link> for setup on your platform.</p>
    </section>

    <section className="section band" id="install">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div><span className="eyebrow">Full analyzer installation</span><h2>Up and running in minutes.</h2></div>
          <p>Installers are self-contained, so no separate Python installation is needed. Full-edition installers upgrade an existing v3.x full installation in place. Lite installs separately.</p>
        </div>
        <div className="install-grid" id="arm64">
          <article className="card" data-reveal>
            <h3><Monitor size={20} />Windows</h3>
            <ol>
              <li>Close any running instance of the analyzer.</li>
              <li>Run the <code>.exe</code> for your processor and approve the administrator prompt.</li>
              <li>Follow the setup wizard, then launch from the Start menu or desktop shortcut.</li>
              <li>On Windows 11 on ARM, the native ARM64 installer can replace an x64 copy of the same edition and keep your settings. SOHO/LASCO catalog movies open in your browser on the ARM64 full edition.</li>
            </ol>
          </article>
          <article className="card" data-reveal style={{ '--delay': '90ms' } as React.CSSProperties}>
            <h3><Terminal size={20} />Linux</h3>
            <ol>
              <li>Choose the command for your processor and run it from your download folder.
                <pre style={{ marginTop: 10 }}><code>{`# x64 (amd64)\nsudo apt install ./e-callisto-fits-analyzer_${version}_amd64.deb\n\n# ARM64\nsudo apt install ./e-callisto-fits-analyzer_${version}_arm64.deb`}</code></pre>
              </li>
              <li>The full ARM64 build requires glibc 2.39 or newer, as provided by Ubuntu 24.04 and Debian 13.</li>
              <li>Launch from the application menu or run <code>e-callisto-fits-analyzer</code>.</li>
              <li>If the graphics driver prevents start-up, run with <code>CALLISTO_FORCE_SOFTWARE_OPENGL=1</code>.</li>
            </ol>
          </article>
          <article className="card" data-reveal style={{ '--delay': '180ms' } as React.CSSProperties}>
            <h3><Laptop size={20} />macOS</h3>
            <ol>
              <li>Open the disk image and drag <strong>e-Callisto FITS Analyzer</strong> into <strong>Applications</strong>.</li>
              <li><strong>macOS 15 and later:</strong> open the app once, then choose <strong>System Settings → Privacy &amp; Security → Open Anyway</strong>.</li>
              <li><strong>macOS 13 and 14:</strong> Control-click the app in <strong>Applications</strong>, choose <strong>Open</strong> and confirm.</li>
            </ol>
          </article>
        </div>
        <p className="small" style={{ marginTop: 22 }} data-reveal>The macOS app is signed ad hoc and not notarized, so macOS asks for confirmation once per installed version. Full steps are in <Link className="text-link" href="/guide/installation/">Chapter 2 of the user guide</Link>.</p>
      </div>
    </section>

    <section className="section wrap" id="beta">
      <div className="section-heading" data-reveal>
        <div><span className="eyebrow">Pre-release · {betaReleaseDate}</span><h2>What’s new in {betaReleaseTag}</h2></div>
        <p>Analyze several Type II events on one spectrum in the full analyzer. Both editions also add RPM and AppImage downloads for Linux.</p>
      </div>
      <HighlightGrid entries={betaHighlights} />
      <div className="actions" style={{ marginTop: 28 }}>
        <Link className="button primary" href="#beta-downloads"><Download size={17} />Download the beta</Link>
        <a className="button" href={asset(`/docs/release-notes/RELEASE_NOTES_${betaReleaseTag}.md`)} download><BookOpen size={17} />Beta release notes</a>
        <a className="button ghost" href={`${links.releases}/tag/${betaReleaseTag}`} target="_blank" rel="noreferrer">View on GitHub <ArrowRight size={16} /></a>
      </div>
    </section>

    <section className="section band" id="beta-downloads">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div><span className="eyebrow">Pre-release · Full analyzer + Lite</span><h2>Download {betaReleaseTag}</h2></div>
          <p>Choose Full for {betaReleaseTag} or Lite for {betaReleaseTag}-lite. The app’s update checker skips pre-releases, so download the beta here to try it.</p>
        </div>
        <div className="notice">
          <strong>Beta installers replace the installed version of the same edition.</strong>
          <p>For everyday use, choose the stable <Link className="text-link" href="#installers">full analyzer</Link> or <Link className="text-link" href="#lite">Analyzer Lite</Link>. The beta opens projects from v3.2.0, v3.3.0 and v3.3.1. If you reopen a beta project in v3.3.1, you’ll see only the selected session and active event.</p>
        </div>
        <BetaDownloads />
        <p className="small edition-note">All Linux formats require glibc 2.35 or newer on x64 and 2.39 or newer on ARM64. RHEL, Rocky Linux and AlmaLinux 9 cannot run these builds.</p>
        <p className="small edition-note">Found a problem? Choose <strong>About → Report a Bug</strong> in the app and include the steps to reproduce it.</p>
      </div>
    </section>

    <section className="section wrap" id="whats-new">
      <div className="section-heading" data-reveal>
        <div><span className="eyebrow">What’s new in v{version}</span><h2 id="upcoming">Solar measurement and update fixes.</h2></div>
        <p>The full analyzer can now measure irregular areas with subpixel boundaries. Both editions also include a Donate button for anyone who wants to support the project.</p>
      </div>
      <HighlightGrid entries={releaseHighlights} />
      <div className="actions" style={{ marginTop: 28 }} data-reveal>
        <a className="button" href={asset(`/docs/release-notes/RELEASE_NOTES_v${version}.md`)} download><BookOpen size={17} />Download v{version} release notes</a>
        <Link className="button" href="/guide/introduction/#sec:whats-new"><BookOpen size={17} />Read the v{guidePdf.version} user guide</Link>
      </div>
    </section>

    <section className="section wrap" id="v3-3-0">
      <div className="section-heading" data-reveal>
        <div><span className="eyebrow">What’s new in v3.3.0</span><h2>Measure features on the solar surface.</h2></div>
        <p>Measure and track solar features in the full analyzer. Both editions add a choice of FITS servers and native Windows and Linux ARM64 builds.</p>
      </div>
      <HighlightGrid entries={highlightsV330} />
      <div className="actions" style={{ marginTop: 28 }} data-reveal>
        <a className="button" href={asset('/docs/release-notes/RELEASE_NOTES_v3.3.0.md')} download><BookOpen size={17} />Download v3.3.0 release notes</a>
      </div>
    </section>

    <section className="section wrap" id="v3-2-0">
      <div className="section-heading" data-reveal>
        <div><span className="eyebrow">What’s new in v3.2.0</span><h2>From a radio burst<br />to the whole event.</h2></div>
        <p>One project for the whole event, expanded geomagnetic analysis, event figures, richer reports and new solar imaging tools, alongside the first Analyzer Lite release.</p>
      </div>
      <HighlightGrid entries={highlightsV320} />
      <div className="actions" style={{ marginTop: 28 }} data-reveal>
        <a className="button" href={asset('/docs/release-notes/RELEASE_NOTES_v3.2.0.md')} download><BookOpen size={17} />Download v3.2.0 release notes</a>
      </div>
    </section>

    <section className="section wrap" id="stable-notes">
      <div className="section-heading" data-reveal>
        <div><span className="eyebrow">What’s new in v3.1</span><h2>Sharper measurements.<br />A wider view.</h2></div>
        <p>Automatic ridge tracking and density-model comparisons for radio bursts, multi-view GCS CME and shock fitting, PFSS modelling and publication-style figure exports.</p>
      </div>
      <div className="notice" data-reveal style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginTop: 0 }}>
        <Wrench size={20} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }} />
        <div>
          <strong>Earlier fixes in v3.1.2 and v3.1.1.</strong>
          {patchReleases.map(r => <p key={r.version}><strong>v{r.version} · {r.platforms}.</strong> {r.fixes.join(' ')}</p>)}
          <p>Both current editions support macOS 13 Ventura or later on Apple silicon. Everything below arrived in v3.1.0.</p>
        </div>
      </div>
      <HighlightGrid entries={highlights} />
      <div className="cards two" style={{ marginTop: 20 }}>
        <article className="card" data-reveal>
          <h3 style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 0 }}><Wrench size={19} />Fixes and improvements in v3.1.0</h3>
          <ul className="prose" style={{ fontSize: 15 }}>{fixes.map(f => <li key={f}>{f}</li>)}</ul>
        </article>
        <article className="card" data-reveal style={{ '--delay': '90ms' } as React.CSSProperties}>
          <h3 style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 0 }}><Info size={19} />Notes on interpretation</h3>
          <ul className="prose" style={{ fontSize: 15 }}>{notes.map(n => <li key={n}>{n}</li>)}</ul>
        </article>
      </div>
      <div className="actions" style={{ marginTop: 28 }} data-reveal>
        <Link className="button" href="/guide/introduction/"><BookOpen size={17} />Read the current user guide</Link>
        <Link className="button ghost" href="/guide/">Read the complete guide <ArrowRight className="arrow" size={16} /></Link>
      </div>
    </section>

    <section className="section band" id="previous">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div><span className="eyebrow">Earlier versions</span><h2>Previous releases</h2></div>
          <p>Need an earlier version to reproduce a published result? Every release remains available on GitHub.</p>
        </div>
        <div className="table-scroll" data-reveal>
          <table className="release-table">
            <thead><tr><th>Version</th><th>Downloads</th></tr></thead>
            <tbody>
              {previous.map(r => <tr key={r.version}>
                <td><strong>v{r.version}</strong>{r.prerelease && <span className="tag" style={{ marginLeft: 10 }}>Pre-release</span>}</td>
                <td>{r.platforms.map((p, i) => <span key={p.name}>{i > 0 && ' · '}<a href={p.url} target="_blank" rel="noreferrer">{p.name}</a></span>)}</td>
              </tr>)}
            </tbody>
          </table>
        </div>
        <p className="small" style={{ marginTop: 18 }}><a className="text-link" href={links.releases} target="_blank" rel="noreferrer">Browse all releases on GitHub <ArrowRight size={14} /></a></p>
      </div>
    </section>
  </>;
}
