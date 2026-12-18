// Tema: light (padrão) | dark, chave 'mangaba-theme'. Carregado no <head> para evitar flash.
(function () {
  var K = 'mangaba-theme';
  function get() { try { return localStorage.getItem(K) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  function apply(t) { document.documentElement.setAttribute('data-theme', t); }
  apply(get());
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('themeToggle');
    if (!b) return;
    var i = b.querySelector('i');
    function paint() {
      var d = get() === 'dark';
      i.className = d ? 'bi-sun' : 'bi-moon';
      b.title = d ? 'Mudar para o tema claro' : 'Mudar para o tema escuro';
    }
    b.addEventListener('click', function () {
      var t = get() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(K, t); } catch (e) {}
      apply(t); paint();
    });
    paint();
  });
})();
