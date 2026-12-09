/* Shared PT/EN toggle. The choice is saved in the browser and reused on every page. */
(function(){
  var KEY='hellenica-lang',root=document.documentElement,btn=document.getElementById('language');
  var saved=null;try{saved=localStorage.getItem(KEY);}catch(e){}
  var lang=saved==='pt'||saved==='en'?saved:((navigator.language||'pt').toLowerCase().indexOf('pt')===0?'pt':'en');
  function apply(next,save){
    lang=next;root.lang=lang==='pt'?'pt-BR':'en';
    document.querySelectorAll('[data-pt]').forEach(function(el){el.textContent=el.dataset[lang];});
    document.querySelectorAll('[data-pt-placeholder]').forEach(function(el){el.placeholder=el.dataset[lang+'Placeholder'];});
    document.querySelectorAll('[data-pt-label]').forEach(function(el){el.setAttribute('aria-label',el.dataset[lang+'Label']);});
    if(btn){btn.textContent=lang==='pt'?'EN · English':'PT · Português';btn.setAttribute('aria-label',lang==='pt'?'Switch to English':'Mudar para português');}
    if(save){try{localStorage.setItem(KEY,lang);}catch(e){}}
    window.dispatchEvent(new CustomEvent('langchange',{detail:lang}));
  }
  window.getLang=function(){return lang;};
  if(btn)btn.addEventListener('click',function(){apply(lang==='pt'?'en':'pt',true);});
  apply(lang,false);
})();
