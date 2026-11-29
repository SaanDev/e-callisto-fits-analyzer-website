import releases from '@/releases-verified.json';
import { currentReleaseTag } from '@/lib/site';

export type Edition = 'full' | 'lite';
export type OS = keyof typeof installerSuffixes;
export type Architecture = 'x64' | 'arm64';

const installerSuffixes: Record<'Windows' | 'Linux' | 'macOS', Partial<Record<Architecture, string>>> = {
  Windows: { x64: '_Setup.exe', arm64: '_arm64_Setup.exe' },
  Linux: { x64: '_amd64.deb', arm64: '_arm64.deb' },
  macOS: { arm64: '_macOS_arm64.dmg' },
};

export function getDownload(os: OS, edition: Edition, architecture: Architecture) {
  const suffix = installerSuffixes[os][architecture];
  if (!suffix) return null;
  const release = releases.find(r => r.tag === currentReleaseTag && !r.prerelease);
  const prefix = os === 'Windows' ? 'e-CALLISTO_FITS_Analyzer_v' : 'e-callisto-fits-analyzer_';
  const filename = `${prefix}${currentReleaseTag.slice(1)}${edition === 'lite' ? '-lite' : ''}${suffix}`;
  const file = release?.assets.find(a => a.name.toLowerCase() === filename.toLowerCase());
  return release && file ? { release, file } : null;
}
