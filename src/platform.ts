import { DOWNLOAD_URL } from './constants';

export type Platform = 'windows' | 'linux' | 'other';

export const detectPlatform = (): Platform => {
  if (typeof navigator === 'undefined') return 'other';
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const source = (nav.userAgentData?.platform || nav.platform || '') + ' ' + nav.userAgent;
  const text = source.toLowerCase();
  if (text.includes('android')) return 'other';
  if (text.includes('win')) return 'windows';
  if (text.includes('linux') || text.includes('x11') || text.includes('cros')) return 'linux';
  return 'other';
};

export const PLATFORM = detectPlatform();

export interface DownloadTarget {
  href: string;
  label: string;
  isFile: boolean;
}

export const getDownloadTarget = (platform: Platform): DownloadTarget =>
  platform === 'linux'
    ? { href: '#install', label: 'Install for Linux', isFile: false }
    : { href: DOWNLOAD_URL, label: 'Download .exe', isFile: true };

export const DOWNLOAD_TARGET = getDownloadTarget(PLATFORM);
