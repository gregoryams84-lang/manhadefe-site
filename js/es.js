/* Mañana de Fe Católica — páginas em espanhol (/es/).
   Sem cookies e sem nada de terceiros. Faz uma coisa só: o botão da Play
   leva de qual link a pessoa veio (origem, meio, campanha), como o site.js
   faz nas páginas em português, para o app em espanhol
   (com.manhadefe.manana_de_fe). A regra é a mesma: um rótulo que revele a fé
   da pessoa é recusado por inteiro e o valor volta ao padrão. */
(function () {
  'use strict';

  var PACOTE = 'com.manhadefe.manana_de_fe';
  // Lista do site.js + as palavras em espanhol que a lista portuguesa não pega.
  var VEDADAS = ['aparecida', 'senhora', 'maria', 'catolic', 'evangel', 'protestant',
    'crente', 'gospel', 'terco', 'rosario', 'missa', 'culto', 'santo', 'santa', 'hino', 'orac',
    'igreja', 'padre', 'pastor', 'bispo', 'bibli', 'jesus', 'deus', 'crist', 'devoc', 'novena',
    'salmo', 'louvor', 'relig', 'paroqui', 'santinh',
    'dios', 'iglesia', 'misa', 'virgen', 'guadalupe', 'senor', 'sacerdot', 'obispo', 'parroqui', 'himno', 'alabanza', 'creyent', 'plegaria'];
  var NOMES_DO_APP = ['desconhecida', 'google-ads', 'google-play'];
  var MAXIMO = 36;

  function semAcento(s) {
    return String.prototype.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s;
  }
  function limpar(v) {
    var s = semAcento(String(v || '').toLowerCase());
    if (!s || s.length > MAXIMO || !/^[a-z0-9._-]+$/.test(s)) return '';
    if (NOMES_DO_APP.indexOf(s) !== -1) return '';
    for (var i = 0; i < VEDADAS.length; i++) if (s.indexOf(VEDADAS[i]) !== -1) return '';
    return s;
  }

  var p = new URLSearchParams(location.search);
  var origem = limpar(p.get('origem') || p.get('utm_source'));
  var meio = limpar(p.get('meio') || p.get('utm_medium'));
  var campanha = limpar(p.get('campanha') || p.get('utm_campaign'));
  try {
    if (origem || meio || campanha) {
      [['mdf-es-origem', origem], ['mdf-es-meio', meio], ['mdf-es-campanha', campanha]].forEach(function (par) {
        if (par[1]) sessionStorage.setItem(par[0], par[1]); else sessionStorage.removeItem(par[0]);
      });
    } else {
      origem = limpar(sessionStorage.getItem('mdf-es-origem'));
      meio = limpar(sessionStorage.getItem('mdf-es-meio'));
      campanha = limpar(sessionStorage.getItem('mdf-es-campanha'));
    }
  } catch (e) { /* armazenamento bloqueado: segue sem lembrar */ }

  var ref = 'utm_source=' + (origem || 'site') + '&utm_medium=' + (meio || 'site') + '&utm_campaign=' + (campanha || 'lancamento');
  var url = 'https://play.google.com/store/apps/details?id=' + PACOTE + '&referrer=' + encodeURIComponent(ref);
  document.querySelectorAll('[data-play-es]').forEach(function (a) { a.href = url; });
})();
