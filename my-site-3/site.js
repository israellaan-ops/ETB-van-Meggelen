// Standalone navigation and an explicit handoff to the original Wix form.
document.addEventListener('click', function (event) {
  var target = event.target;
  if (!(target instanceof Element)) return;
  var button = target.closest('button');
  if (button && button.getAttribute('aria-label') === 'Menu') {
    var existing = document.getElementById('standalone-menu');
    if (existing) {
      existing.remove();
      button.setAttribute('aria-expanded', 'false');
      return;
    }
    var menu = document.createElement('nav');
    menu.id = 'standalone-menu';
    menu.setAttribute('aria-label', 'Mobile navigation');
    menu.style.cssText = 'position:fixed;top:70px;left:0;right:0;z-index:9999;background:#ff5900;padding:24px;display:grid;gap:24px;font:24px Arial,sans-serif;border-radius:0 0 20px 20px';
    [['Home', 'index.html'], ['About', 'about.html'], ['Contact', 'contact.html']].forEach(function (item) {
      var link = document.createElement('a');
      link.textContent = item[0];
      link.href = item[1];
      link.style.cssText = 'color:#000;text-decoration:none';
      menu.appendChild(link);
    });
    document.body.appendChild(menu);
    button.setAttribute('aria-expanded', 'true');
    return;
  }
  if (button && button.id === 'SKIP_TO_CONTENT_BTN') {
    document.querySelector('main').scrollIntoView();
    return;
  }
  if (button && button.closest('[data-wix-contact]')) {
    window.open('https://israellaan.wixsite.com/my-site-3/contact', '_blank', 'noopener,noreferrer');
    return;
  }
  if (button && button.textContent.trim() === 'Get a Quote') {
    window.location.href = 'contact.html';
  }
});
document.addEventListener('keydown', function (event) {
  if (event.key !== 'Escape') return;
  var menu = document.getElementById('standalone-menu');
  if (menu) menu.remove();
  var button = document.querySelector('button[aria-label="Menu"]');
  if (button) {
    button.setAttribute('aria-expanded', 'false');
    button.focus();
  }
});
