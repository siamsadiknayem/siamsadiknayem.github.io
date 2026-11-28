/* Adds a "Copy" button to every code block on pages whose front matter
   sets `copy_code:` (label and done text come from that front matter).
   No dependencies. */
(function () {
  var me = document.currentScript;
  var label = (me && me.getAttribute('data-label')) || 'Copy';
  var done = (me && me.getAttribute('data-done')) || 'Copied';

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  document.querySelectorAll('.prose pre').forEach(function (pre) {
    var outer = pre.closest('.highlighter-rouge') || pre;
    var box = document.createElement('div');
    box.className = 'codebox';
    outer.parentNode.insertBefore(box, outer);
    box.appendChild(outer);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'codebox__copy';
    btn.textContent = label;
    btn.addEventListener('click', function () {
      copyText(pre.innerText.replace(/\n$/, '')).then(function () {
        btn.textContent = done;
        setTimeout(function () { btn.textContent = label; }, 1600);
      });
    });
    box.appendChild(btn);
  });
})();
