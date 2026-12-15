import { Component, inject } from '@angular/core';
import { LangService } from '../../core/lang.service';
import { pageContent } from '../../core/page';

const en = {
  meta: { crumb: 'Privacy', title: 'Privacy policy & disclaimer | YOU', description: 'How YOU protects your information: you use a handle instead of your name, only you can open your journal, and listener chats are deleted 30 days after they end.' },
  eyebrow: 'Legal',
  title: 'Privacy policy & disclaimer',
  note: '',
  summaryTitle: '',
  summary: [] as { h: string; p: string }[],
};
const ur: typeof en = {
  meta: { crumb: 'پرائیویسی', title: 'پرائیویسی پالیسی اور اعلان | YOU', description: 'YOU آپ کی معلومات کیسے محفوظ رکھتی ہے: نام نہیں ہینڈل، ڈائری صرف آپ کھول سکتے ہیں، سامع چیٹس 30 دن بعد مٹا دی جاتی ہیں۔ اور ساتھیوں کا سہارا کیا ہے۔' },
  eyebrow: 'قانونی',
  title: 'پرائیویسی پالیسی اور اعلان',
  note: 'مکمل قانونی متن نیچے انگریزی میں ہے۔ اس کا خلاصہ اردو میں یہ ہے:',
  summaryTitle: 'خلاصہ',
  summary: [
    { h: 'آپ کا نام', p: 'جن سے آپ بات کرتے ہیں وہ صرف آپ کا ہینڈل دیکھتے ہیں۔ آپ کی ای میل صرف لاگ اِن کے لیے ہے اور کسی کو نہیں دکھائی جاتی۔' },
    { h: 'آپ کی ڈائری', p: 'آپ کی ڈائری، لکھی ہوئی ہو یا آواز میں، صرف آپ کھول سکتے ہیں۔ ہماری ٹیم اور سامع اسے نہیں پڑھ سکتے۔' },
    { h: 'سامع کے ساتھ چیٹس', p: 'صرف آپ اور آپ کا سامع پڑھ سکتے ہیں۔ ہماری سیفٹی ٹیم کوئی چیٹ صرف تب پڑھتی ہے جب کسی کو خطرہ ہو، چیٹ کی شکایت کی جائے، یا نئے سامع کی پہلی تین چیٹس ہوں۔ چیٹس ختم ہونے کے 30 دن بعد مٹا دی جاتی ہیں، اور ہنگامی طور پر آگے بھیجی گئی چیٹس تین ماہ بعد۔' },
    { h: 'ڈوڈو', p: 'ڈوڈو کے جوابات گوگل کے Gemini کے پیڈ پلان سے آتے ہیں، جو ماڈلز کی تربیت کے لیے استعمال نہیں ہوتا۔ ڈوڈو سے آپ کی بات چیت آپ کے فون پر رہتی ہے۔' },
    { h: 'ادارے', p: 'اگر آپ کی یونیورسٹی یا کمپنی نے YOU مفت کی ہے، تو انہیں صرف مجموعی اعداد ملتے ہیں، کبھی کسی کا نام، چیٹ یا ڈائری نہیں۔' },
    { h: 'اہم بات', p: 'YOU ساتھیوں کا سہارا ہے، تھراپی، تشخیص یا ایمرجنسی سروس نہیں۔ اگر آپ خطرے میں ہیں تو امنگ (0311 7786264)، ریسکیو 1122 یا پولیس 15 پر کال کریں۔' },
  ],
};

@Component({
  selector: 'you-privacy',
  templateUrl: './privacy.page.html',
  styles: [`
    .legal-hero { padding-block: clamp(48px, 7vw, 96px) 32px; }
    .legal-hero .wrap { display: grid; gap: 18px; }
    .sum { display: grid; gap: 14px; max-width: 46em; margin-top: 8px; }
    .sum div { padding: 16px 20px; border-radius: 16px; background: var(--surface); border: 1px solid var(--line); }
    .sum h2 { font-size: 1.05rem; margin: 0 0 4px; }
    .note { max-width: 46em; padding: 18px 20px; border-radius: 16px; background: var(--surface); border: 1px solid var(--line); }
    .legal { max-width: 46rem; padding-bottom: clamp(64px, 8vw, 120px); direction: ltr; text-align: left; font-family: var(--sans); line-height: 1.7; }
    .legal :is(h1, h2) { font-family: var(--serif); font-weight: 600; font-size: clamp(1.4rem, 2vw, 1.7rem); line-height: 1.25; letter-spacing: -.02em; margin: 56px 0 16px; }
    .legal h3 { font-family: var(--serif); font-weight: 650; font-size: 1.15rem; margin: 36px 0 10px; }
    .legal h4 { font-size: 1.05rem; margin: 24px 0 8px; }
    .legal p, .legal li { color: var(--ink-2); }
    .legal p { margin: 0 0 14px; }
    .legal ul, .legal ol { padding-left: 22px; margin: 0 0 16px; display: grid; gap: 8px; }
    .legal strong, .legal b { color: var(--ink); }
    .legal a { color: var(--mauve-text); }
    .legal section, .legal div { all: unset; display: block; }
  `],
})
export class PrivacyPage {
  lang = inject(LangService);
  t = pageContent({ en, ur }, '/privacy');
}
