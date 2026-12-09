/* Filters .person cards by the text typed in #character-filter, in both languages. */
(function(){
  var input=document.getElementById('character-filter'),status=document.getElementById('search-status');
  if(!input)return;
  var cards=[].slice.call(document.querySelectorAll('.person'));
  function norm(s){return (s||'').toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
  cards.forEach(function(c){var t=c.textContent;c.querySelectorAll('[data-pt]').forEach(function(el){t+=' '+el.dataset.pt+' '+el.dataset.en;});c._text=norm(t);});
  function run(){
    var q=norm(input.value.trim()),n=0;
    cards.forEach(function(c){var m=!q||c._text.indexOf(q)>-1;c.hidden=!m;if(m)n++;});
    var pt=window.getLang?window.getLang()==='pt':true;
    status.textContent=q?(pt?n+' resultado(s) encontrado(s).':n+' result(s) found.'):'';
  }
  input.addEventListener('input',run);
  window.addEventListener('langchange',run);
  /* Links such as <a data-person="Aquiles"> fill the search box. */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-person]');if(!a)return;
    input.value=a.dataset.person;run();
  });
})();
