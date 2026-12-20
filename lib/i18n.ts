export type Language = 'en' | 'ru';
export interface LocalizedProps {
  lang: Language;
}

export const home = (lang: Language) => (lang === 'ru' ? '/' : '/en/');
export const translate = (lang: Language) => (ru: string, en: string) => (lang === 'ru' ? ru : en);

export const RU_TRANSLATIONS = {
  'Search(search dialog)': 'Поиск',
  'Search(search trigger)': 'Поиск',
  'Open Search(search trigger)(aria-label)': 'Открыть поиск',
  'Close Search(search dialog)(aria-label)': 'Закрыть поиск',
  'No results found(search dialog)': 'Ничего не найдено',
  'Search failed(search dialog)': 'Ошибка поиска',
  'On this page(table of contents)': 'На этой странице',
  'Table of Contents(inline table of contents)': 'Содержание',
  'No Headings(table of contents)': 'Нет заголовков',
  'Next Page(pagination)': 'Далее',
  'Previous Page(pagination)': 'Назад',
  'Open Sidebar(sidebar)(aria-label)': 'Открыть навигацию',
  'Close Sidebar(sidebar)(aria-label)': 'Закрыть навигацию',
  'Close Sidebar(aria-label)': 'Закрыть навигацию',
  'Collapse Sidebar(sidebar)(aria-label)': 'Свернуть навигацию',
  'Hide Sidebar(sidebar)': 'Скрыть меню',
  'Show Sidebar(sidebar)': 'Показать меню',
  'Skip to Content(skip link)': 'К содержанию',
  'Copy Text(code block)(aria-label)': 'Скопировать код',
  'Copied Text(code block)(aria-label)': 'Код скопирован',
  'Copy Anchor Link(heading anchor)(aria-label)': 'Скопировать ссылку',
  'Copied Anchor Link(heading anchor)(aria-label)': 'Ссылка скопирована'
};

export const blogPath = (lang: Language) => `${home(lang)}blog/`;
