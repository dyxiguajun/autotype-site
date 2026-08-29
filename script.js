(() => {
  const button = document.querySelector('#language-toggle');
  if (!button) return;

  const applyLanguage = (language) => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-en][data-zh]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
    button.textContent = language === 'en' ? '中文' : 'English';
    button.setAttribute('aria-label', language === 'en' ? '切换到中文' : 'Switch to English');
    try { localStorage.setItem('autotype-language', language); } catch (_) {}
  };

  let language = 'en';
  try { language = localStorage.getItem('autotype-language') || 'en'; } catch (_) {}
  applyLanguage(language);
  button.addEventListener('click', () => {
    language = language === 'en' ? 'zh' : 'en';
    applyLanguage(language);
  });
})();
