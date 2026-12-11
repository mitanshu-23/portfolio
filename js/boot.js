// Boot screen: "cargo build" downloads the resume, "cargo run" renders the portfolio.
(function () {
  var root = document.documentElement;
  var boot = document.getElementById('boot');
  if (!boot || !root.classList.contains('boot-on')) return;

  var lines = document.getElementById('bootLines');
  var runBtn = boot.querySelector('[data-target="run"]');
  var buildBtn = boot.querySelector('[data-target="build"]');
  var started = false;

  function line(html) {
    var p = document.createElement('p');
    p.innerHTML = html;
    lines.appendChild(p);
  }

  function finish() {
    try { sessionStorage.setItem('booted', '1'); } catch (e) {}
    boot.classList.add('done');
    setTimeout(function () {
      root.classList.remove('boot-on');
      boot.remove();
    }, 400);
  }

  function serve(delay) {
    setTimeout(function () {
      line('<span class="okk">[ OK ]</span> <span class="out">Ready: serving mitanshu.rs</span>');
      setTimeout(finish, 450);
    }, delay);
  }

  function download() {
    var a = document.createElement('a');
    a.href = 'assets/resume.pdf';
    a.download = 'Mitanshu_Kelaiya_Resume.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function choose(target) {
    if (started) return;
    started = true;
    boot.classList.add('busy');

    if (target === 'build') {
      line('<span class="out">$ cargo build --release</span>');
      setTimeout(function () { line('&nbsp;&nbsp;Compiling resume v2026.12'); }, 250);
      setTimeout(function () {
        line('&nbsp;&nbsp;<span class="okk">Finished</span> → Mitanshu_Kelaiya_Resume.pdf');
        download();
      }, 650);
      serve(1100);
    } else {
      line('<span class="out">$ cargo run --release</span>');
      serve(300);
    }
  }

  boot.addEventListener('click', function (e) {
    var btn = e.target.closest('.boot-opt');
    if (btn) choose(btn.getAttribute('data-target'));
  });

  document.addEventListener('keydown', function (e) {
    if (started || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key.toLowerCase();
    if (k === 'b') { e.preventDefault(); choose('build'); }
    else if (k === 'r') { e.preventDefault(); choose('run'); }
    else if (k === 'escape') { e.preventDefault(); choose('run'); }
  });

  runBtn.focus();
})();
