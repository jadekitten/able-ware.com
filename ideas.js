// Able-Ware ideas form: builds an email to support@able-ware.com in the visitor's own email app.
// Nothing is sent or stored by the website itself.
(function () {
  var to = ['support', 'able-ware.com'].join('@');

  document.querySelectorAll('.js-email').forEach(function (a) { a.href = 'mailto:' + to; });

  var form = document.getElementById('idea-form');
  if (!form) return;
  var idea = document.getElementById('idea');
  var err = document.getElementById('idea-error');
  var status = document.getElementById('form-status');

  idea.addEventListener('input', function () {
    if (idea.value.trim()) { err.hidden = true; idea.removeAttribute('aria-invalid'); }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = idea.value.trim();
    if (!text) {
      err.hidden = false;
      idea.setAttribute('aria-invalid', 'true');
      idea.focus();
      return;
    }
    var val = function (id) { return document.getElementById(id).value.trim(); };
    var inputs = Array.prototype.map.call(form.querySelectorAll('input[name=input]:checked'), function (c) { return c.value; });
    var lines = ['App idea:', text, ''];
    if (val('hard')) lines.push("What's hard about it today:", val('hard'), '');
    if (val('where')) lines.push('Games or apps:', val('where'), '');
    if (inputs.length) lines.push('How I play / use my computer: ' + inputs.join(', '), '');
    if (val('name')) lines.push('Name: ' + val('name'));
    lines.push('Credit me by name if it is built: ' + (document.getElementById('credit').checked ? 'Yes' : 'No'));
    lines.push('', '(Sent from able-ware.com/ideas)');

    var title = text.split(/\r?\n/)[0];
    if (title.length > 60) title = title.slice(0, 57) + '...';
    var url = 'mailto:' + to + '?subject=' + encodeURIComponent('App idea: ' + title) + '&body=' + encodeURIComponent(lines.join('\n'));
    window.location.href = url;
    status.textContent = 'Your email app should open now with your idea filled in. If nothing happened, email it to ' + to + ' from any account.';
  });
})();
