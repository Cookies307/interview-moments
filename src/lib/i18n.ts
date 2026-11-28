import { escapeHtml } from './text';

// Two-language markup. Both languages are in the page; CSS shows the active
// one (see Base.astro). Arabic is the default.
export const bi = (ar: string, en: string): string =>
  `<span data-l="ar">${ar}</span><span data-l="en" lang="en">${en}</span>`;

export const UI = {
  home: { ar: 'الرئيسية', en: 'Home' },
  technical: { ar: 'القسم التقني', en: 'Technical section' },
  hr: { ar: 'قسم الـ HR', en: 'HR section' },
  episode: { ar: 'الحلقة', en: 'Episode' },
  scene1: { ar: 'المشهد 1: السؤال', en: 'Scene 1: The question' },
  scene2: { ar: 'المشهد 2: الإجابة الواثقة', en: 'Scene 2: The confident answer' },
  scene3: { ar: 'المشهد 3: لحظة الصمت', en: 'Scene 3: The awkward silence' },
  scene4: { ar: 'المشهد 4: الخلاصة', en: 'Scene 4: The takeaway' },
  takeaway: { ar: 'الخلاصة', en: 'Takeaway' },
  askedFor: { ar: 'اتسأل في:', en: 'Asked for:' },
  prev: { ar: 'الحلقة اللي فاتت', en: 'Previous episode' },
  next: { ar: 'الحلقة الجاية', en: 'Next episode' },
  backPos: { ar: 'رجوع للوظيفة', en: 'Back to position' },
  backTopic: { ar: 'رجوع للـ Topic', en: 'Back to topic' },
  filterTitle: { ar: 'فلترة الأسئلة', en: 'Filter questions' },
  byPosition: { ar: 'حسب الوظيفة', en: 'By position' },
  byTopic: { ar: 'حسب الـ Topic', en: 'By topic' },
  choosePos: { ar: 'اختر الوظيفة…', en: 'Choose a position…' },
  chooseTopic: { ar: 'اختر الـ Topic…', en: 'Choose a topic…' },
  allPos: { ar: 'كل الوظايف', en: 'All positions' },
  allTopics: { ar: 'كل الـ Topics', en: 'All topics' },
  show: { ar: 'عرض', en: 'Show' },
  start1: { ar: 'ابدأ من الحلقة 1', en: 'Start from episode 1' },
  techSub: {
    ar: '62 حلقة في 13 Topic، مرتبة من الأساسيات للسيناريوهات العملية',
    en: '62 episodes in 13 topics, ordered from the basics to practical scenarios',
  },
  hrSub: { ar: '12 حلقة مع محاورة الـ HR الثابتة', en: '12 episodes with the same HR interviewer' },
  startHr: { ar: 'ابدأ أسئلة الـ HR', en: 'Start the HR questions' },
  note: {
    ar: 'الشخصيات مش ناس حقيقية. أسماء الوظايف زي ما بتتكتب في إعلانات الشغل، من غير أسماء شركات ولا تواريخ.',
    en: 'The characters are not real people. Job titles are written as they appear in job ads, with no company names or dates.',
  },
  submitTitle: { ar: 'اتسألت سؤال في إنترفيو حقيقي؟', en: 'Had a real offensive security interview?' },
  submitText: {
    ar: 'ابعت الأسئلة اللي اتسألتها وممكن تتحول لحلقات جديدة. الإرسالات بتتراجع كل يوم تلات.',
    en: 'Send the questions you were asked and they can become new episodes. Submissions are reviewed every Tuesday.',
  },
  submitBtn: { ar: 'أضيف سؤالك', en: 'Add a question' },
  filterByPos: { ar: 'فلترة حسب الوظيفة', en: 'Filter by position' },
  navLabel: { ar: 'التنقل بين الحلقات', en: 'Episode navigation' },
} as const;

export type UiKey = keyof typeof UI;
export const t = (k: UiKey): string => bi(UI[k].ar, escapeHtml(UI[k].en));

// "Episode 12" / "الحلقة 12"
export const episodeLabel = (n: number): string =>
  bi(`${UI.episode.ar} ${n}`, `${UI.episode.en} ${n}`);

export const plural = (n: number, one: string, many: string): string => (n === 1 ? one : many);
