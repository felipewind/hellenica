/* Interactive maps for the Iliad guide: the Troad and the Achaean homelands. */
(function(){
  var el1=document.getElementById('troad-interactive-map'),el2=document.getElementById('aegean-interactive-map');
  if(!el1||!el2)return;
  if(!window.L){[el1,el2].forEach(function(e){e.innerHTML='<p>Mapa indisponível · Map unavailable</p>';});return;}
  var pt=function(){return (window.getLang?window.getLang():'pt')==='pt';};
  var COLORS={city:'#a77b32',camp:'#344f70',region:'#a77b32',mountain:'#7a6549',river:'#4c94b5',sea:'#5d8aa3'};
  var labels=[];
  function base(el,center,zoom){
    el.innerHTML='';
    var m=L.map(el,{scrollWheelZoom:false,zoomSnap:.5,attributionControl:true}).setView(center,zoom);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}',{
      maxZoom:13,attribution:'Tiles &copy; Esri'
    }).addTo(m);
    m.on('zoomend',function(){refresh(m);});
    m.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    L.control.scale({imperial:false}).addTo(m);
    m.on('focus',function(){m.scrollWheelZoom.enable();});m.on('blur',function(){m.scrollWheelZoom.disable();});
    return m;
  }
  function popup(p){
    return function(){
      var h='<b>'+(pt()?p.pt:p.en)+'</b><br>'+(pt()?p.dpt:p.den);
      if(p.person)h+='<br><a href="#character-search" data-person="'+p.person+'">'+(pt()?'Ver personagem':'See character')+': '+p.person+' →</a>';
      return h;
    };
  }
  function label(layer,p,dir,offset){
    layer.bindTooltip(pt()?p.pt:p.en,{permanent:true,direction:dir||'right',offset:offset||[8,0],className:'map-label map-label-'+p.type});
    labels.push([layer,p]);
  }
  /* Labels with a "min" zoom stay hidden when zoomed out, so names do not pile up on small screens. */
  function refresh(m){
    var z=m.getZoom();
    labels.forEach(function(x){
      if(!m.hasLayer(x[0]))return;
      if(z>=(x[1].min||0))x[0].openTooltip();else x[0].closeTooltip();
    });
  }
  function fit(m,b){m.invalidateSize();m.fitBounds(b,{padding:[14,14]});refresh(m);}
  function point(map,p){
    var c=COLORS[p.type],mk=p.type==='mountain'
      ?L.marker(p.at,{icon:L.divIcon({className:'map-peak',html:'▲',iconSize:[18,18]})})
      :L.circleMarker(p.at,{radius:p.type==='city'?8:6.5,color:'#fffdf8',weight:2,fillColor:c,fillOpacity:1});
    mk.addTo(map).bindPopup(popup(p));label(mk,p,p.dir,p.off);return mk;
  }
  function line(map,p){
    var l=L.polyline(p.at,{color:COLORS[p.type],weight:p.type==='sea'?2:4,opacity:.85,dashArray:p.type==='sea'?'6 6':null,lineCap:'round',smoothFactor:1.5});
    l.addTo(map).bindPopup(popup(p));
    var mid=p.at[p.lab!=null?p.lab:Math.floor(p.at.length/2)];
    var anchor=L.circleMarker(mid,{radius:0,opacity:0,fillOpacity:0,interactive:false}).addTo(map);
    label(anchor,p,'center',[0,0]);
  }

  var t=base(el1,[39.9,26.5],10);
  [
    {type:'river',pt:'Escamandro (Xanto)',en:'Scamander (Xanthus)',dpt:'Rio associado à planície e personificado na Ilíada.',den:'River associated with the plain and personified in the Iliad.',person:'Aquiles',lab:1,min:10.5,
     at:[[39.80,26.62],[39.84,26.50],[39.88,26.38],[39.93,26.27],[39.98,26.20],[40.01,26.18]]},
    {type:'river',pt:'Simoente',en:'Simoeis',dpt:'Rio importante na paisagem troiana.',den:'An important river in the Trojan landscape.',lab:0,min:11,
     at:[[39.97,26.42],[39.965,26.34],[39.96,26.27],[39.965,26.22]]},
    {type:'sea',pt:'Helesponto',en:'Hellespont',dpt:'Estreito que liga o Egeu ao mar de Mármara (atual Dardanelos).',den:'Strait linking the Aegean to the Sea of Marmara (today the Dardanelles).',min:10,
     at:[[40.04,26.17],[40.07,26.27],[40.11,26.36]]}
  ].forEach(function(p){line(t,p);});
  [
    {type:'city',pt:'Troia / Ílion',en:'Troy / Ilion',dpt:'Sítio arqueológico de Hisarlık, tradicionalmente identificado com Troia.',den:'The Hisarlık archaeological site, traditionally identified with Troy.',person:'Heitor',at:[39.9575,26.2389]},
    {type:'camp',pt:'Acampamento aqueu (aprox.)',en:'Achaean camp (approx.)',dpt:'Localização aproximada junto à costa, não confirmada arqueologicamente.',den:'Approximate coastal location, not archaeologically confirmed.',person:'Agamêmnon',at:[40.005,26.215],dir:'left',off:[-8,0],min:10.5},
    {type:'region',pt:'Planície troiana',en:'Trojan plain',dpt:'Área associada ao campo de batalha épico; a topografia antiga é reconstruída.',den:'Area associated with the epic battlefield; ancient topography is reconstructed.',person:'Aquiles',at:[39.995,26.275],dir:'right',min:11},
    {type:'mountain',pt:'Monte Ida',en:'Mount Ida',dpt:'Maciço ao sul da Trôade, de onde Zeus observa a batalha.',den:'Mountain range south of the Troad, from which Zeus watches the battle.',person:'Zeus',at:[39.70,26.85],dir:'left',off:[-10,0]}
  ].forEach(function(p){point(t,p);});
  var tb=[[39.68,26.12],[40.12,26.9]];fit(t,tb);

  var g=base(el2,[37.9,23.3],6);
  [
    {pt:'Micenas · Argólida',en:'Mycenae · Argolid',dpt:'Região associada ao contingente de Agamêmnon.',den:'Region associated with Agamemnon’s contingent.',person:'Agamêmnon',at:[37.73,22.75],dir:'left',off:[-8,0]},
    {pt:'Esparta · Lacônia',en:'Sparta · Laconia',dpt:'Região associada a Menelau.',den:'Region associated with Menelaus.',person:'Menelau',at:[37.07,22.43],min:6.5},
    {pt:'Pilos · Messênia',en:'Pylos · Messenia',dpt:'Região associada ao contingente de Nestor.',den:'Region associated with Nestor’s contingent.',person:'Nestor',at:[36.91,21.70],dir:'left',off:[-8,0],min:6.5},
    {pt:'Ítaca',en:'Ithaca',dpt:'Ilha e reino associados a Odisseu.',den:'Island and kingdom associated with Odysseus.',person:'Odisseu',at:[38.36,20.72],dir:'left',off:[-8,0]},
    {pt:'Creta',en:'Crete',dpt:'Origem do contingente de Idomeneu e Meríones.',den:'Home of Idomeneus and Meriones’ contingent.',person:'Idomeneu',at:[35.24,24.8]},
    {pt:'Salamina',en:'Salamis',dpt:'Ilha associada ao contingente de Ájax, filho de Telamon.',den:'Island associated with Ajax, son of Telamon.',person:'Ájax',at:[37.96,23.49],min:7},
    {pt:'Lócrida (aprox.)',en:'Locris (approx.)',dpt:'Região associada ao contingente de Ájax, filho de Oileu.',den:'Approximate region associated with Ajax, son of Oileus.',person:'Ájax',at:[38.6,22.5],dir:'left',off:[-8,0],min:7},
    {pt:'Ftia · Tessália (aprox.)',en:'Phthia · Thessaly (approx.)',dpt:'Região associada a Aquiles e aos mirmidões; a localização exata é debatida.',den:'Region associated with Achilles and the Myrmidons; its exact location is debated.',person:'Aquiles',at:[39.2,22.4]},
    {type:'city',pt:'Troia',en:'Troy',dpt:'Destino da expedição aqueia, na costa da Anatólia.',den:'Destination of the Achaean expedition, on the Anatolian coast.',person:'Heitor',at:[39.9575,26.2389]},
    {type:'camp',pt:'Áulis',en:'Aulis',dpt:'Porto da Beócia onde a frota aqueia se reuniu antes de partir para Troia.',den:'Boeotian harbour where the Achaean fleet gathered before sailing to Troy.',person:'Agamêmnon',at:[38.43,23.60],min:6.5}
  ].forEach(function(p){p.type=p.type||'region';point(g,p);});
  var gb=[[35.0,20.6],[40.2,26.4]];fit(g,gb);
  L.polyline([[38.43,23.60],[38.75,24.4],[39.35,25.3],[39.8,25.95],[39.95,26.17]],{color:'#344f70',weight:2,opacity:.6,dashArray:'2 8',lineCap:'round',interactive:false}).addTo(g);

  window.addEventListener('langchange',function(){labels.forEach(function(x){x[0].setTooltipContent(pt()?x[1].pt:x[1].en);});refresh(t);refresh(g);});
  window.addEventListener('load',function(){setTimeout(function(){fit(t,tb);fit(g,gb);},200);});
  var rt,w=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth===w)return;w=window.innerWidth;clearTimeout(rt);rt=setTimeout(function(){fit(t,tb);fit(g,gb);},250);});
})();
