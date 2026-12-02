// Превращает каждый <textarea class="sandbox"> в песочницу: слева код, справа то, что покажет браузер.
for (const code of document.querySelectorAll('textarea.sandbox')) {
  const box = document.createElement('div');
  box.className = 'sandbox';
  box.style.cssText = code.style.cssText; // высота примера (--h) переезжает на всю песочницу
  box.innerHTML =
    '<div class="pane"><div class="bar">Код: можно менять' +
    '<button type="button" class="sandbox-reset">Вернуть как было</button></div></div>' +
    '<div class="pane"><div class="bar">Что покажет браузер</div>' +
    // allow-same-origin нужен, чтобы находились картинки по пути images/...; скрипты и отправка форм в примерах выключены
    '<iframe title="Результат примера" sandbox="allow-popups allow-same-origin"></iframe></div>';
  code.replaceWith(box);
  code.className = '';
  code.spellcheck = false;
  box.querySelector('.pane').append(code);

  const view = box.querySelector('iframe');
  // <base> в конце: ссылки из примера открываются в новой вкладке, а <!DOCTYPE> остаётся первым
  const show = () => { view.srcdoc = code.value + '<base target="_blank">'; };

  code.addEventListener('input', show);
  box.querySelector('.sandbox-reset').addEventListener('click', () => {
    code.value = code.defaultValue;
    show();
  });
  show();
}

// Песочницы стали выше, поэтому при открытии ссылки вида #urok-7 доезжаем до урока заново
if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: 'instant' });
