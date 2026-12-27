/* Ersetzt den WordPress-Versand der beiden Formulare (Kontakt = 1, Schaden = 2). */
(function () {
  'use strict';
  var MAX_MB = 15;
  var files = {};

  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function visible(el) { return !!el.offsetParent; }
  function labelText(field) {
    var l = field.querySelector('.gfield_label');
    if (!l) return '';
    l = l.cloneNode(true);
    each(l.querySelectorAll('.gfield_required'), function (r) { r.remove(); });
    return l.textContent.trim();
  }
  function setError(field, msg) {
    var old = field.querySelector('.gfield_validation_message');
    if (old) old.remove();
    field.classList.toggle('gfield_error', !!msg);
    if (!msg) return;
    var d = document.createElement('div');
    d.className = 'gfield_description validation_message gfield_validation_message';
    d.textContent = msg;
    field.appendChild(d);
  }
  function inputs(field) {
    return Array.prototype.filter.call(field.querySelectorAll('input,select,textarea'), function (i) {
      return i.type !== 'hidden' && i.type !== 'file' && !i.disabled;
    });
  }
  function fieldError(field) {
    var list = inputs(field), msg = '';
    if (!list.length) return '';
    if (field.classList.contains('gfield_contains_required')) {
      var choice = list.filter(function (i) { return i.type === 'radio' || i.type === 'checkbox'; });
      if (choice.length) {
        if (!choice.some(function (i) { return i.checked; })) msg = 'Dieses Feld ist erforderlich.';
      } else if (list.some(function (i) { return !i.value.trim(); })) {
        msg = 'Dieses Feld ist erforderlich.';
      }
    }
    list.forEach(function (i) {
      if (i.type === 'email' && i.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim())) {
        msg = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
      }
      if (i.name === 'input_19' && i.value.trim() && !/^\d{1,2}\.\d{1,2}\.\d{4}$/.test(i.value.trim())) {
        msg = 'Bitte geben Sie das Datum im Format TT.MM.JJJJ ein.';
      }
    });
    return msg;
  }
  function validate(root) {
    var first = null;
    each(root.querySelectorAll('.gfield'), function (f) {
      if (!visible(f) || f.classList.contains('gform_validation_container')) return;
      var msg = fieldError(f);
      setError(f, msg);
      if (msg && !first) first = f;
    });
    if (first) first.scrollIntoView({ block: 'center' });
    return !first;
  }
  // Ein Feld gilt als ausgeblendet, wenn es selbst (nicht nur seine Seite) versteckt ist.
  function hidden(field) {
    return field.style.display === 'none' || field.getAttribute('data-conditional-logic') === 'hidden' ||
      field.classList.contains('gfield_visibility_hidden') || field.classList.contains('gform_validation_container');
  }
  function fieldValue(field) {
    var v = [];
    inputs(field).forEach(function (i) {
      if (i.type === 'radio' || i.type === 'checkbox') { if (i.checked) v.push(i.value === '1' ? 'Ja' : i.value); }
      else if (i.tagName === 'SELECT') { if (i.value) v.push(i.options[i.selectedIndex].text); }
      else if (i.value.trim()) v.push(i.value.trim());
    });
    return v.join(', ');
  }
  function collect(form) {
    var out = [];
    each(form.querySelectorAll('.gfield'), function (f) {
      if (hidden(f)) return;
      if (f.classList.contains('gsection')) {
        out.push({ section: f.querySelector('.gsection_title').textContent.trim() });
        return;
      }
      var id = f.id.split('_').pop();
      if (files[id]) {
        if (files[id].length) out.push({ label: labelText(f), value: files[id].map(function (x) { return x.name; }).join(', ') });
        return;
      }
      if (id === '130' || f.classList.contains('gfield_html')) return;
      var val = fieldValue(f);
      if (val) out.push({ label: labelText(f), value: val });
    });
    // Abschnitte ohne Angaben weglassen
    return out.filter(function (r, i) { return !r.section || (out[i + 1] && !out[i + 1].section); });
  }
  function review(form) {
    var box = form.querySelector('.gfreview');
    if (!box) return;
    box.textContent = '';
    collect(form).forEach(function (r) {
      var e = document.createElement(r.section ? 'h4' : 'p');
      if (r.section) e.textContent = r.section;
      else {
        var b = document.createElement('strong');
        b.textContent = r.label + ': ';
        e.appendChild(b);
        e.appendChild(document.createTextNode(r.value));
        e.style.whiteSpace = 'pre-line';
      }
      box.appendChild(e);
    });
  }
  function showPage(form, id, n) {
    each(form.querySelectorAll('.gform_page'), function (p) {
      p.style.display = p.id === 'gform_page_' + id + '_' + n ? '' : 'none';
    });
    each(form.querySelectorAll('.gf_step'), function (s) {
      var k = +s.id.split('_').pop();
      s.classList.toggle('gf_step_active', k === n);
      s.classList.toggle('gf_step_completed', k < n);
      s.classList.toggle('gf_step_pending', k > n);
      s.classList.toggle('gf_step_next', k === n + 1);
      s.classList.toggle('gf_step_previous', k === n - 1);
    });
    if (n === 4) review(form);
    var top = form.closest('.gform_wrapper').getBoundingClientRect().top + window.pageYOffset - 120;
    window.scrollTo(0, top);
  }
  function message(form, text) {
    var m = form.querySelector('.fvm-formfehler');
    if (!m) {
      m = document.createElement('div');
      m.className = 'fvm-formfehler gfield_validation_message validation_message';
      m.setAttribute('role', 'alert');
      var pages = form.querySelectorAll('.gform_page');
      (pages.length ? pages[pages.length - 1] : form).appendChild(m);
    }
    m.textContent = text;
  }
  function submit(form, id, button) {
    if (button.disabled) return;
    var data = new FormData();
    data.append('formular', id);
    data.append('angaben', JSON.stringify(collect(form)));
    var hp = form.querySelector('.gform_validation_container input');
    data.append('website', hp ? hp.value : '');
    var mail = form.querySelector(id === 1 ? '#input_1_3' : '#input_2_129');
    if (!(mail && mail.value.trim()) && id === 2) mail = form.querySelector('#input_2_16');
    data.append('antwort_an', mail ? mail.value.trim() : '');
    Object.keys(files).forEach(function (k) {
      if (id !== 2 || hidden(document.getElementById('field_2_' + k))) return;
      files[k].forEach(function (f) { data.append('dateien[]', f, f.name); });
    });
    var text = button.textContent;
    button.disabled = true;
    button.textContent = 'Wird gesendet …';
    fetch('/formular/senden', { method: 'POST', body: data })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (!r.ok) throw new Error(r.fehler || '');
        var w = document.getElementById('gform_wrapper_' + id), c = document.createElement('div');
        c.id = 'gform_confirmation_wrapper_' + id;
        c.className = 'gform_confirmation_wrapper';
        c.innerHTML = '<div class="gform_confirmation_message" role="status">Vielen Dank! Ihre Nachricht ist bei uns eingegangen. Wir melden uns bei Ihnen.</div>';
        w.replaceWith(c);
        c.scrollIntoView({ block: 'center' });
      })
      .catch(function (e) {
        button.disabled = false;
        button.textContent = text;
        message(form, (e instanceof SyntaxError || e instanceof TypeError || !e.message ?
          'Das Formular konnte nicht gesendet werden.' : e.message) +
          ' Sie erreichen uns auch unter 06361 7744 oder kunden@fvm-makler.de.');
      });
  }
  function setupUpload(form, box) {
    var k = box.querySelector('.gform_drop_area').id.split('_').pop();
    var area = box.querySelector('.gform_drop_area');
    var list = form.querySelector('#gform_preview_2_' + k), msg = form.querySelector('#gform_multifile_messages_2_' + k);
    var allowed = form.querySelector('#gfield_upload_rules_2_' + k).textContent.match(/Dateitypen: (.*?), Max/)[1].split(', ');
    files[k] = [];
    var input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = allowed.map(function (a) { return '.' + a; }).join(',');
    input.style.display = 'none';
    box.appendChild(input);
    function total() {
      return Object.keys(files).reduce(function (s, x) { return s + files[x].reduce(function (t, f) { return t + f.size; }, 0); }, 0);
    }
    function draw() {
      list.textContent = '';
      files[k].forEach(function (f, i) {
        var row = document.createElement('div'), b = document.createElement('button');
        row.className = 'ginput_preview';
        row.appendChild(document.createTextNode(f.name + ' '));
        b.type = 'button';
        b.textContent = '×';
        b.setAttribute('aria-label', f.name + ' entfernen');
        b.addEventListener('click', function () { files[k].splice(i, 1); draw(); });
        row.appendChild(b);
        list.appendChild(row);
      });
    }
    function add(sel) {
      msg.textContent = '';
      each(sel, function (f) {
        var err = allowed.indexOf(f.name.split('.').pop().toLowerCase()) < 0 ? 'Dateityp nicht erlaubt' :
          files[k].length >= 20 ? 'höchstens 20 Dateien' :
          Object.keys(files).reduce(function (s, x) { return s + files[x].length; }, 0) >= 30 ? 'insgesamt höchstens 30 Dateien' :
          total() + f.size > MAX_MB * 1048576 ? 'zusammen höchstens ' + MAX_MB + ' MB' : '';
        if (err) {
          var li = document.createElement('li');
          li.className = 'gfield_description gfield_validation_message';
          li.textContent = f.name + ': ' + err;
          msg.appendChild(li);
        } else files[k].push(f);
      });
      draw();
    }
    box.querySelector('button').addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () { add(input.files); input.value = ''; });
    area.addEventListener('dragover', function (e) { e.preventDefault(); });
    area.addEventListener('drop', function (e) { e.preventDefault(); add(e.dataTransfer.files); });
  }

  function setup(form) {
    var id = +form.getAttribute('data-formid'), page = 1;
    each(form.querySelectorAll('.gform_fileupload_multifile'), function (b) { setupUpload(form, b); });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    each(form.querySelectorAll('[data-submission-type]'), function (b) {
      b.type = 'button';
      b.addEventListener('click', function () {
        var type = b.getAttribute('data-submission-type');
        if (type === 'previous') { showPage(form, id, --page); return; }
        if (!validate(form.querySelector('#gform_page_' + id + '_' + page) || form)) return;
        if (type === 'next') showPage(form, id, ++page);
        else submit(form, id, b);
      });
    });
    // "Daten des Versicherungsnehmers" in die Angaben zum Melder übernehmen
    var copy = form.querySelector('#choice_2_130_1');
    if (copy) copy.addEventListener('change', function () {
      [[5, 126], [6, 127], [7, 128], [16, 129]].forEach(function (p) {
        document.getElementById('input_2_' + p[1]).value = copy.checked ? document.getElementById('input_2_' + p[0]).value : '';
      });
    });
  }
  function start() { each(document.querySelectorAll('form[id^="gform_"]'), setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
