import releases from '@/releases-verified.json';
import { betaReleaseTag, currentReleaseTag } from '@/lib/site';

export type Edition = 'full' | 'lite';
export type OS = keyof typeof installerSuffixes;
export type Architecture = 'x64' | 'arm64';
export type LinuxPackage = 'deb' | 'rpm' | 'AppImage';

type InstallerSuffixes = Partial<Record<Architecture, Record<Edition, string>>>;

const installerSuffixes: Record<'Windows' | 'Linux' | 'macOS', InstallerSuffixes> = {
  Windows: {
    x64: { full: '_Setup.exe', lite: '_Setup_lite.exe' },
    arm64: { full: '_Setup_arm64.exe', lite: '_Setup_lite_arm64.exe' },
  },
  Linux: {
    x64: { full: '_amd64', lite: '_lite_amd64' },
    arm64: { full: '_arm64', lite: '_lite_arm64' },
  },
  macOS: {
    arm64: { full: '_macOS_arm64.dmg', lite: '_macOS_lite_arm64.dmg' },
  },
};

export function getDownload(
  os: OS, edition: Edition, architecture: Architecture,
  channel: 'stable' | 'beta' = 'stable', linuxPackage: LinuxPackage = 'deb',
) {
  const suffix = installerSuffixes[os][architecture]?.[edition];
  if (!suffix) return null;
  const prerelease = channel === 'beta';
  const tag = prerelease ? betaReleaseTag : currentReleaseTag;
  const release = releases.find(r => r.tag === tag && r.prerelease === prerelease);
  const prefix = os === 'Windows' ? 'e-CALLISTO_FITS_Analyzer_v' : 'e-callisto-fits-analyzer_';
  const filename = `${prefix}${tag.slice(1)}${suffix}${os === 'Linux' ? '.' + linuxPackage : ''}`;
  const file = release?.assets.find(a => a.name.toLowerCase() === filename.toLowerCase());
  return release && file ? { release, file } : null;
}
