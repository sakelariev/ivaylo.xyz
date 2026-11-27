export type Lang = 'bg' | 'en';

export const UI = {
  bg: {
    author: 'Ивайло Сакелариев',
    siteTitle: 'ivaylo.xyz — Ивайло Сакелариев',
    defaultDescription:
      'Личен блог на Ивайло Сакелариев за психология, културна еволюция, статистика и data science.',
    brandSub: 'бележки за данни, психология и култура',
    brandAria: 'ivaylo.xyz — Начало',
    navAria: 'Главна навигация',
    nav: {
      posts: 'Статии',
      projects: 'Проекти',
      about: 'За мен',
      rss: 'RSS',
    },
    theme: {
      day: 'ДЕН',
      night: 'НОЩ',
      aria: 'Превключи светла или тъмна тема',
      title: 'Превключи светла / тъмна тема',
    },
    langSwitchAria: 'Смени езика',
    footer: {
      licensePrefix: 'Освен ако изрично не е упоменато, съдържанието и кодът са лицензирани под',
      builtWith: 'Изградено с Astro.',
    },
    home: {
      eyebrow: 'DATA SCIENCE · ПСИХОЛОГИЯ · КУЛТУРНА ЕВОЛЮЦИЯ',
      aboutLink: 'За мен →',
      plotterAria: 'Интерактивен плотер',
      postsHeading: 'Публикации',
      allPostsLink: 'Всички статии →',
      tagFilterAria: 'Филтър по тема',
      langFilterAria: 'Филтър по език',
      allFilter: 'всички',
      projectsHeading: 'Проекти & Модели',
      allProjectsLink: 'Всички проекти →',
      emptyLang: 'Все още няма публикувани статии на този език — превключи на „всички“.',
    },
    postsIndex: {
      title: 'Статии',
      description: 'Всички публикации за статистика, психология, NLP и анализ на данни.',
      eyebrow: 'АРХИВ // ПУБЛИКАЦИИ',
      heading: 'Статии',
      lead: 'Дълги анализи, визуализации на данни и бележки за психология, културна еволюция и обработка на естествен език.',
      allFilter: 'всички',
      searchPlaceholder: 'Търси по заглавие или тема...',
      searchAria: 'Търси публикации',
      emptyState: 'Няма намерени публикации по избрания филтър.',
    },
    postDetail: {
      backLink: '← Статии',
      tocTitle: 'СЪДЪРЖАНИЕ',
      tocAria: 'Съдържание',
      pagerAria: 'Навигация между статии',
      prev: '← Предишна',
      next: 'Следваща →',
      readTranslation: 'Read in English →',
    },
    projectsIndex: {
      title: 'Проекти',
      description: 'Open-source модели, аналитични приложения и инструменти за български език и данни.',
      eyebrow: 'ЛАБОРАТОРИЯ // ПРИЛОЖЕНИЯ & МОДЕЛИ',
      heading: 'Проекти',
      lead: 'Малки аналитични приложения, NLP модели за български език и експерименти с Python, spaCy, Dash и R.',
      detailsLink: 'Детайли →',
    },
    projectDetail: {
      backLink: '← Проекти',
      readTranslation: 'View in English →',
    },
    about: {
      title: 'За мен',
      description: 'Ивайло Сакелариев — Data Scientist в Paperpile, психология, културна еволюция и статистика.',
      eyebrow: 'ДОСИЕ // АВТОР',
      heading: 'За мен',
      linksHeading: 'Връзки',
      experienceHeading: 'Професионален опит',
      educationHeading: 'Образование',
      disclaimer: '* Всички мнения, възгледи и проекти на този уебсайт са само мои и нямат нищо общо с работодателя ми.',
    },
    references: {
      aria: 'Литература',
      heading: 'Литература & Източници',
      countLabel: (n: number) => `${n} цитата`,
      linkLabel: 'DOI / Източник ↗',
    },
    status: {
      'open-source': 'OPEN SOURCE',
      active: 'ACTIVE',
      archived: 'ARCHIVE',
    },
  },
  en: {
    author: 'Ivaylo Sakelariev',
    siteTitle: 'ivaylo.xyz — Ivaylo Sakelariev',
    defaultDescription:
      'Personal blog of Ivaylo Sakelariev on psychology, cultural evolution, statistics, and data science.',
    brandSub: 'notes on data, psychology & culture',
    brandAria: 'ivaylo.xyz — Home',
    navAria: 'Main navigation',
    nav: {
      posts: 'Posts',
      projects: 'Projects',
      about: 'About',
      rss: 'RSS',
    },
    theme: {
      day: 'DAY',
      night: 'NIGHT',
      aria: 'Toggle light or dark theme',
      title: 'Toggle light / dark theme',
    },
    langSwitchAria: 'Switch language',
    footer: {
      licensePrefix: 'Unless otherwise noted, content and code are licensed under',
      builtWith: 'Built with Astro.',
    },
    home: {
      eyebrow: 'DATA SCIENCE · PSYCHOLOGY · CULTURAL EVOLUTION',
      aboutLink: 'About me →',
      plotterAria: 'Interactive data plotter',
      postsHeading: 'Posts',
      allPostsLink: 'All posts →',
      tagFilterAria: 'Filter by topic',
      langFilterAria: 'Filter by language',
      allFilter: 'all',
      projectsHeading: 'Projects & Models',
      allProjectsLink: 'All projects →',
      emptyLang: 'No posts in this language yet — switch to "all" or "BG" to browse Bulgarian articles.',
    },
    postsIndex: {
      title: 'Posts',
      description: 'All articles on statistics, psychology, NLP, and data analysis.',
      eyebrow: 'ARCHIVE // WRITING',
      heading: 'Posts',
      lead: 'Long-form analyses, data visualizations, and notes on psychology, cultural evolution, and natural language processing.',
      allFilter: 'all',
      searchPlaceholder: 'Search by title or topic...',
      searchAria: 'Search posts',
      emptyState: 'No posts match the current filter.',
    },
    postDetail: {
      backLink: '← Posts',
      tocTitle: 'CONTENTS',
      tocAria: 'Table of contents',
      pagerAria: 'Post navigation',
      prev: '← Previous',
      next: 'Next →',
      readTranslation: 'Прочети на български →',
    },
    projectsIndex: {
      title: 'Projects',
      description: 'Open-source models, analytical web apps, and tools for Bulgarian NLP and data.',
      eyebrow: 'LAB // APPS & MODELS',
      heading: 'Projects',
      lead: 'Small analytical web apps, open-source Bulgarian NLP models, and experiments with Python, spaCy, Dash, and R.',
      detailsLink: 'Details →',
    },
    projectDetail: {
      backLink: '← Projects',
      readTranslation: 'Виж на български →',
    },
    about: {
      title: 'About',
      description: 'Ivaylo Sakelariev — Data Scientist at Paperpile, psychology, cultural evolution, and statistics.',
      eyebrow: 'DOSSIER // AUTHOR',
      heading: 'About',
      linksHeading: 'Links',
      experienceHeading: 'Experience',
      educationHeading: 'Education',
      disclaimer: '* All opinions, views, and projects on this website are strictly my own and do not represent my employer.',
    },
    references: {
      aria: 'References',
      heading: 'References & Sources',
      countLabel: (n: number) => `${n} ${n === 1 ? 'citation' : 'citations'}`,
      linkLabel: 'DOI / Source ↗',
    },
    status: {
      'open-source': 'OPEN SOURCE',
      active: 'ACTIVE',
      archived: 'ARCHIVE',
    },
  },
} as const;

export function localePrefix(lang: Lang): string {
  return lang === 'en' ? '/en' : '';
}

export function stripLangFolder(id: string): string {
  return id.replace(/^(en|bg)\//, '');
}

export function getEntryLang(entry: { id: string; data: { lang?: Lang } }): Lang {
  if (entry.data.lang) return entry.data.lang;
  return entry.id.startsWith('en/') ? 'en' : 'bg';
}

export function getEntryKey(entry: { id: string; data: { translationKey?: string } }): string {
  return entry.data.translationKey ?? stripLangFolder(entry.id);
}

export function getPostSlug(post: { id: string }): string {
  return stripLangFolder(post.id);
}

export function getPostUrl(post: { id: string; data: { lang?: Lang } }): string {
  const slug = getPostSlug(post);
  return getEntryLang(post) === 'en' ? `/en/posts/${slug}/` : `/posts/${slug}/`;
}

export function getProjectSlug(project: { id: string }): string {
  return stripLangFolder(project.id);
}

export function getProjectUrl(project: { id: string; data: { lang?: Lang } }): string {
  const slug = getProjectSlug(project);
  return getEntryLang(project) === 'en' ? `/en/projects/${slug}/` : `/projects/${slug}/`;
}

export function fmtDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/**
 * Deduplicate entries that share a translationKey (or matching slug across bg/en folders),
 * preferring `preferredLang`. Untranslated entries in the other language are preserved.
 */
export function selectLocalizedEntries<T extends { id: string; data: { lang?: Lang; translationKey?: string; date: Date } }>(
  entries: T[],
  preferredLang: Lang
): T[] {
  const byKey = new Map<string, T>();

  for (const entry of entries) {
    const key = getEntryKey(entry);
    const existing = byKey.get(key);
    if (!existing || getEntryLang(entry) === preferredLang) {
      byKey.set(key, entry);
    }
  }

  return Array.from(byKey.values()).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
