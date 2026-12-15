export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.youstartup.app';
export const EMAIL = 'hello@youpakistan.com';
export const PARTNERSHIPS_EMAIL = 'partnerships@youpakistan.com';
export const INVESTORS_EMAIL = 'noman@youpakistan.com';
export const PRIVACY_EMAIL = 'privacy@youpakistan.com';
export const INSTAGRAM = 'https://www.instagram.com/you.pakistann/';
export const LINKEDIN = 'https://www.linkedin.com/company/youstartupapp/';

/** Crisis lines, as shown in the app's "Get help now" screen (help_view.dart). */
export const HELPLINES = [
  { key: 'umang', phone: '0311 7786264', tel: '+923117786264' },
  { key: 'rescue', phone: '1122', tel: '1122' },
  { key: 'police', phone: '15', tel: '15' },
  { key: 'rozan', phone: '0800 22444', tel: '080022444' },
] as const;

export function mailto(subject: string, body: string, to: string = EMAIL): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
