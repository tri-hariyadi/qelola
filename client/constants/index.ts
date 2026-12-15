import { Accent, ThemeMode } from '@lib/theme-mode';

const MODE: { value: ThemeMode; icon: string; label: string; bg: string }[] = [
  { value: 'dark', icon: 'bx-moon', label: 'Dark', bg: 'bg-muted-foreground' },
  { value: 'light', icon: 'bx-sun', label: 'Light', bg: 'bg-bg-gray-default' },
  { value: 'system', icon: 'bx-computer', label: 'System', bg: 'bg-theme-bg-default' },
];

const ACCENTS: { value: Accent; label: string; bg: string }[] = [
  { value: 'blue', label: 'Blue', bg: '#0179FE' },
  { value: 'purple', label: 'Purple', bg: '#7956E8' },
  { value: 'pink', label: 'Pink', bg: '#EC4899' },
  { value: 'teal', label: 'Teal', bg: '#12A594' },
];

export { MODE, ACCENTS };
