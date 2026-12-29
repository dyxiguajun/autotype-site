(() => {
  const button = document.querySelector('#language-toggle');
  if (!button) return;

  const labels = document.querySelectorAll('[data-en][data-zh]');
  const applyLanguage = (language) => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    labels.forEach((element) => {
      const text = element.dataset[language];
      if (element.textContent !== text) element.textContent = text;
    });
    button.textContent = language === 'en' ? '中文' : 'English';
    button.setAttribute('aria-label', language === 'en' ? '切换到中文' : 'Switch to English');
  };

  let language = 'en';
  try { if (localStorage.getItem('autotype-language') === 'zh') language = 'zh'; } catch (_) {}
  applyLanguage(language);
  button.addEventListener('click', () => {
    language = language === 'en' ? 'zh' : 'en';
    applyLanguage(language);
    try { localStorage.setItem('autotype-language', language); } catch (_) {}
  });
})();
