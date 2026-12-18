// Endereço oficial do site: topfest.com.br.
// Quem abrir pelo domínio antigo (topfestdecoracoes.com.br) é levado para o novo,
// mantendo a página, o link de indicação (?ind=) e o resto do endereço.
(function () {
  var h = location.hostname;
  if (h === 'topfestdecoracoes.com.br' || h === 'www.topfestdecoracoes.com.br') {
    location.replace('https://topfest.com.br' + location.pathname + location.search + location.hash);
  }
})();
