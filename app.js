// Fonctions partagées : rendu de la page publique + génération du QR code
var ICONS={
ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/>',
fb:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
wa:'<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2-5.4A8.4 8.4 0 1 1 21 11.5z"/>',
tt:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
web:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
map:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'};
var TYPES={instagram:["Instagram","ig"],facebook:["Facebook","fb"],whatsapp:["WhatsApp","wa"],tiktok:["TikTok","tt"],site:["Site web","web"],maps:["Localisation","map"]};
ICONS.tel='<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>';
ICONS.mail='<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>';
TYPES.tel=["Appeler","tel"];TYPES.mail=["E-mail","mail"];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
// Complète les adresses saisies sans préfixe (instagram.com/x, numéro, email)
function fixUrl(u,type){
  u=String(u||"").trim();if(!u||/^(https?:\/\/|tel:|mailto:)/i.test(u))return u;
  if(type==="mail")return "mailto:"+u;
  if(type==="tel")return "tel:"+u.replace(/[^\d+]/g,"");
  if(type==="whatsapp"&&/^[+\d\s().-]+$/.test(u))return "https://wa.me/"+u.replace(/\D/g,"").replace(/^00/,"");
  if(/^[a-z][a-z0-9+.-]*:/i.test(u)&&!/^[^\/]+\.[^\/]+:\d+/.test(u))return u;
  return /^[^\s\/]+\.[^\s]+$/.test(u)?"https://"+u:u;
}
function safeUrl(u){return /^(https?:\/\/|tel:|mailto:)/i.test(u||"")?u:"#"}
function lum(h){var n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255].map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function onC(h){return lum(h)>.45?"#111111":"#ffffff"}

function renderPage(p,el){
  var t=p.theme||{},s=el.style,ac=t.ac||"#f2b632";
  s.setProperty("--pbg",t.bg||"#1f2a5c");s.setProperty("--ptx",t.tx||"#f7f3ff");
  s.setProperty("--pac",ac);s.setProperty("--pact",onC(ac));s.setProperty("--prad",t.shape||"99px");
  s.setProperty("--pfont",'"'+(t.font||"DM Sans")+'",system-ui,sans-serif');
  var av=(p.avatar_mode==="initials"||!p.avatar_url)
    ?'<div class="logo">'+esc(p.initials||(p.name||"").slice(0,2))+'</div>'
    :'<img class="logo '+(p.avatar_mode==="logo"?"lg":"")+'" src="'+esc(p.avatar_url)+'" alt="">';
  var links=(p.links||[]).map(function(l){var ty=TYPES[l.type]||TYPES.site;
    return '<a class="lk '+(t.style==="line"?"":"fill")+'" href="'+esc(safeUrl(fixUrl(l.url,l.type)))+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true">'+ICONS[ty[1]]+'</svg><span><b>'+esc(l.label||ty[0])+'</b></span></a>'}).join("");
  el.innerHTML='<div class="in">'+av+'<h1>'+esc(p.name)+'</h1><p class="bio">'+esc(p.bio)+'</p>'+links+'</div>';
}

function qrSVG(url,q,ini){
  var k=qrcode(0,"H");k.addData(url);k.make();
  var n=k.getModuleCount(),m=4,t=n+m*2,h=(n-1)/2,fg=q.fg||"#000000",bg=q.bg||"#ffffff",sh=q.shape||"round";
  var s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+t+' '+t+'" width="512" height="512"><rect width="'+t+'" height="'+t+'" fill="'+bg+'"/><g fill="'+fg+'">';
  for(var r=0;r<n;r++)for(var c=0;c<n;c++){
    if(!k.isDark(r,c))continue;
    if(q.logo&&Math.abs(r-h)<n*.14&&Math.abs(c-h)<n*.14)continue;
    var f=(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7),x=c+m,y=r+m;
    if(sh==="dot"&&!f)s+='<circle cx="'+(x+.5)+'" cy="'+(y+.5)+'" r=".46"/>';
    else s+='<rect x="'+x+'" y="'+y+'" width="1.02" height="1.02" rx="'+(sh==="square"?0:.32)+'"/>';
  }
  s+='</g>';
  if(q.logo)s+='<circle cx="'+(h+m+.5)+'" cy="'+(h+m+.5)+'" r="'+(n*.12)+'" fill="'+fg+'"/><text x="'+(h+m+.5)+'" y="'+(h+m+.5)+'" fill="'+bg+'" font-family="DM Sans,sans-serif" font-weight="700" font-size="'+(n*.1)+'" text-anchor="middle" dominant-baseline="central">'+esc((ini||"").slice(0,3))+'</text>';
  return s+'</svg>';
}
