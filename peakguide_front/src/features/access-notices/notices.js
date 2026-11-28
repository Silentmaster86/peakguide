// Reviewed source notices, not a live trail-status feed. Update after a new
// authoritative notice; publication and review dates must stay distinct.
export const accessNotices = [{
  id: 'sokolik-platform',
  peak_id: 44,
  peak_slug: 'sokolik-wielki',
  published_at: '2024-11-02',
  reviewed_at: '2026-11-28',
  source_url: 'https://sniezka.wroclaw.lasy.gov.pl/aktualnosci/-/asset_publisher/awblERDC1Zrx/content/zamknieta-platforma-na-sokoliku-duzym',
  manager_url: 'https://sniezka.wroclaw.lasy.gov.pl/aktualnosci',
  text: {
    pl: {
      title: 'Sprawdź dostęp do platformy na Sokoliku',
      body: 'Komunikat nadleśnictwa opisuje zamknięcie schodów i platformy do zakończenia remontu. Przy ostatnim sprawdzeniu nie potwierdzono ponownego otwarcia. Przed wyjazdem sprawdź aktualności zarządcy.',
    },
    en: {
      title: 'Check access to the Sokolik viewing platform',
      body: 'The forestry notice records closure of the stairs and viewing platform pending repairs. Reopening was not confirmed during the last review. Check the manager’s latest notices before visiting.',
    },
    ua: {
      title: 'Перевірте доступ до оглядового майданчика Sokolik',
      body: 'У повідомленні лісництва йдеться про закриття сходів та оглядового майданчика до завершення ремонту. Під час останньої перевірки повторне відкриття не було підтверджено. Перед поїздкою перегляньте актуальні повідомлення адміністрації.',
    },
    zh: {
      title: '出行前请核实Sokolik观景平台的通行情况',
      body: '林务管理方的公告说明，楼梯与观景平台因维修而关闭。上次核实时未找到恢复开放的确认。出行前请查看管理方的最新公告。',
    },
  },
}];

export function getPeakAccessNotice(peak) {
  return accessNotices.find(notice => peak?.slug === notice.peak_slug
    && String(peak?.id) === String(notice.peak_id)) || null;
}

export const accessNoticeLabels = {
  pl: { source: 'Komunikat nadleśnictwa', latest: 'Aktualności zarządcy', published: 'Publikacja komunikatu', reviewed: 'Ostatnie sprawdzenie źródeł' },
  en: { source: 'Forestry notice', latest: 'Latest manager notices', published: 'Notice published', reviewed: 'Sources last checked' },
  ua: { source: 'Повідомлення лісництва', latest: 'Актуальні повідомлення адміністрації', published: 'Дата публікації', reviewed: 'Остання перевірка джерел' },
  zh: { source: '林务管理方公告', latest: '管理方最新公告', published: '公告发布日期', reviewed: '上次核实来源' },
};
