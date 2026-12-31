(function(){
var U={ja:{see:"2026年の振り返り",photos:"2026年の写真",prev:"前へ",next:"次へ",langs:"言語"},en:{see:"My 2026 in review",photos:"Photos from 2026",prev:"Previous",next:"Next",langs:"Language"}};
var $=function(i){return document.getElementById(i)},all=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
/* 開いたページの言語を最優先にする（端末に残った設定は見ない） */
var lang=document.documentElement.getAttribute("data-open")==="en"?"en":"ja",L,T,cur=0,pos={};
var im=function(s,a,c,e){return '<img src="'+A+s+'" alt="'+esc(a||"")+'"'+(c?' class="'+c+'"':"")+(e?' fetchpriority="high"':' loading="lazy"')+' decoding="async">'};
var A=window.ASSET||"";
var lk=function(u,t,c){return u?'<a class="lk'+(c?" "+c:"")+'" href="'+u+'" target="_blank" rel="noopener">'+t+"</a>":""};
var ar=function(d){return '<button class="ra '+d+'" aria-label="'+(d=="l"?T.prev:T.next)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(d=="l"?"M15 5l-7 7 7 7":"M9 5l7 7-7 7")+'"/></svg></button>'};
function reel(id,name,items,cap){return '<div class="rl" data-r="'+id+'"><div class="rt" tabindex="0" role="group" aria-label="'+name+'">'+items.map(function(x,i){return '<div class="ri'+(i?"":" on")+'">'+im(x.og||x.s,x.t||x[lang])+"</div>"}).join("")+"</div>"+ar("l")+ar("r")+'</div><div class="rc" aria-live="polite">'+items.map(function(x,i){return '<div class="'+(i?"":"on")+'">'+cap(x,i)+"</div>"}).join("")+"</div>"}
function build(){
 var h='<section class="s red" id="hero">'+im("img/y-airbnb.jpg",L.cap1,"",1)+'<div class="rd"><b class="yr">2026</b><h1>'+L.hi+"</h1>"+'<div class="gap"></div><button class="pk"><b>'+T.see+"</b><span>"+L.stats.map(function(s){var k=s.k||s.u;return "<i>"+s.n+(k?"<small>"+k+"</small>":"")+"</i>"}).join("")+"</span></button></div><svg class=\"rail\" aria-hidden=\"true\"></svg></section>";
 h+='<section class="s" id="stats"><div class="in"><h2>'+L.statsT+'</h2><ul class="st">'+L.stats.map(function(s){return "<li><div><b>"+s.n+"</b>"+(s.u?"<small>"+s.u+"</small>":"")+"</div><span>"+s.t+"</span></li>"}).join("")+'</ul><p class="nt">'+L.statsNote+"</p></div></section>";
 h+=L.tl.map(function(e,i){var wh=/route|unite/.test(e.img);return '<section class="s ev '+(i%2?"blk":"red")+'"><div class="top'+(wh?" wh":/t-bi/.test(e.img)?" bk":"")+'">'+im(e.img,e.alt)+'</div><div class="tx"><div class="mo">'+e.m+"</div><h2>"+e.t+"</h2><p>"+e.d+"</p>"+(e.quote?'<p class="q">'+e.quote+"<small>"+e.quoteSrc+"</small></p>":"")+lk(e.url,e.link)+"</div></section>"}).join("");
 /* できごとの続きに1画面足す場所。window.TRIP={html:function(言語){},init:function(要素,言語){},cls:"blk"} があれば入る */
 if(window.TRIP)h+='<section class="s '+(TRIP.cls||"")+'" id="trip">'+TRIP.html(lang)+"</section>";
 h+='<section class="s" id="work"><div class="in">'+im("img/lesson.jpg",L.work[1].alt,"wim")+"<h2>"+L.workT+'</h2><ul class="wk">'+L.work.map(function(w){return "<li><h3>"+w.t+"</h3><p>"+w.d+"</p>"+lk(w.url,w.link)+"</li>"}).join("")+"</ul></div></section>";
 h+='<section class="s blk" id="shows"><div class="in"><h2>'+L.showsT+'</h2><ul class="rn">'+L.radio.map(function(s){return "<li><b>"+s.n+"</b><span>"+s.t+"</span></li>"}).join("")+'</ul><p class="nt">'+L.radioNote+'</p><p class="ld">'+L.showsL+'</p><div class="sh">'+L.shows.map(function(s){return '<a href="'+spot(s[1])+'" target="_blank" rel="noopener" title="'+esc(s[0])+'">'+im(s[2],s[0])+"</a>"}).join("")+'</div><div class="more">'+lk(L.guideUrl,L.guide)+"</div></div></section>";
 h+='<section class="s" id="apps"><div class="in"><h2>'+L.appsT+'</h2><p class="ld">'+L.appsL+"</p>"+reel("a",L.appsT,L.apps,function(a){return "<h3>"+a.t+"</h3><p>"+a.d+"</p>"+(a.url?lk(a.url,L.open):'<span class="tag">'+(a.wip?L.wip:L.inuse)+"</span>")})+"</div></section>";
 h+='<section class="s blk" id="ai">'+AIC.html(lang)+"</section>";
 h+='<section class="s red" id="next"><div class="in"><h2>'+L.nextT+'</h2><ul class="nx">'+L.next.map(function(n){return "<li><h3>"+n.t+"</h3><p>"+n.d+"</p></li>"}).join("")+"</ul></div></section>";
 h+='<section class="s blk" id="photos"><h2>'+T.photos+"</h2>"+reel("p",T.photos,ALBUM,function(a,i){return "<p>"+a[lang]+"<small>"+(i+1)+" / "+ALBUM.length+"</small></p>"})+"</section>";
 h+='<section class="s" id="end"><div class="top">'+im(ENDPIC.s,ENDPIC[lang])+'</div><div class="tx"><h2>'+L.endMsg+"</h2><p>"+L.endSub+"</p><p><b>"+L.sign+'</b></p><div class="sg">'+lk("https://animesenseijp.com",L.site)+lk(L.profUrl,L.prof,"gh")+'</div><p class="ft">'+L.foot+"</p></div></section>";
 return h}
/* トップの道を、いまの画面の幅と数字の位置に合わせて引く */
function rail(){var h=$("hero"),s=h.querySelector(".rail"),b=h.getBoundingClientRect(),g=h.querySelector(".gap").getBoundingClientRect(),k=h.querySelector(".pk").getBoundingClientRect(),d=all(".pk i",h).map(function(e){return e.getBoundingClientRect()}),x0=g.left-b.left+4,x=0,y=g.top-b.top+Math.min(g.height*.5,46),c=k.top-b.top,i;
 for(i=1;i<3;i++)if(!x&&(d[i].right+d[i+1].left)/2-b.left>x0+80)x=(d[i].right+d[i+1].left)/2-b.left;
 if(!x||!b.width)return;var p="M"+x0+" "+y+"H"+(x-26)+"Q"+x+" "+y+" "+x+" "+(y+26);
 s.setAttribute("viewBox","0 0 "+b.width+" "+b.height);
 s.innerHTML='<path class="w" pathLength="1" d="'+p+"V"+c+'"/><path class="q" pathLength="1" d="M'+x+" "+c+"V"+(b.height+12)+'"/><circle class="o" cx="'+x0+'" cy="'+y+'" r="8"/><circle class="n" r="8" style="offset-path:path(\''+p+"V"+(b.height+16)+"\')\"/>"}
var moved=0;function cue(){var h=$("hero");h.classList.toggle("run",!moved);h.classList.toggle("gone",!!moved)}
var sc=$("sc"),pg=$("pg"),S=[];
function step(w){var c=w.children;return c[1]?c[1].offsetLeft-c[0].offsetLeft||1:1}
function reels(){all(".rl",sc).forEach(function(r){var id=r.dataset.r,t=r.querySelector(".rt"),it=all(".ri",t),cp=[].slice.call(r.nextElementSibling.children),b=all(".ra",r),k=-1;
 function mark(i){if(i===k||!it[i])return;k=pos[id]=i;it.forEach(function(x,j){x.classList.toggle("on",i===j)});cp.forEach(function(x,j){x.classList.toggle("on",i===j)});b[0].disabled=!i;b[1].disabled=i===it.length-1}
 function to(i,q){i=Math.max(0,Math.min(it.length-1,i));t.scrollTo({left:i*step(t),behavior:q?"auto":"smooth"});if(q)mark(i)}
 t.addEventListener("scroll",function(){mark(Math.max(0,Math.min(it.length-1,Math.round(t.scrollLeft/step(t)))))},{passive:true});
 b[0].onclick=function(){to(k-1)};b[1].onclick=function(){to(k+1)};it.forEach(function(x,i){x.onclick=function(){if(i!==k)to(i)}});
 t.onkeydown=function(e){if(e.key==="ArrowRight"){to(k+1);e.preventDefault()}if(e.key==="ArrowLeft"){to(k-1);e.preventDefault()}};
 var p=pos[id]||0;mark(0);if(p)to(p,1)})}
function where(){var y=sc.scrollTop+sc.clientHeight*.45,n=0;S.forEach(function(s,i){if(s.offsetTop<=y)n=i});cur=n;if(S[n].id==="ai")AIC.seen(S[n]);all("button",pg).forEach(function(b,i){b.classList.toggle("on",i===n)});
 var lt=!/red|blk/.test(S[n].className),top=S[n].id==="end";$("lg").classList.toggle("dk",lt&&!top);pg.classList.toggle("dk",lt)}
function go(i){sc.scrollTo({top:S[i].offsetTop,behavior:"smooth"})}
function draw(){L=C[lang];T=U[lang];var i=cur;document.documentElement.lang=lang;document.title=L.doc;sc.innerHTML=build();S=all(".s",sc);
 pg.innerHTML=S.map(function(){return '<button tabindex="-1" aria-hidden="true"></button>'}).join("");all("button",pg).forEach(function(b,j){b.onclick=function(){go(j)}});
 all("button",$("lg")).forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===lang)});$("lg").setAttribute("aria-label",T.langs);
 sc.querySelector(".pk").onclick=function(){go(1)};reels();AIC.init($("ai"),lang);if(window.TRIP&&TRIP.init)TRIP.init($("trip"),lang);sc.scrollTop=S[i].offsetTop;rail();cue();where()}
sc.addEventListener("scroll",function(){if(!moved&&sc.scrollTop>6){moved=1;cue()}where()},{passive:true});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){rail();AIC.fit($("ai"))});window.addEventListener("load",rail);
var rz;window.addEventListener("resize",function(){var i=cur;clearTimeout(rz);rz=setTimeout(function(){rail();AIC.fit($("ai"));var s=S[i];if(sc.scrollTop<s.offsetTop||sc.scrollTop>s.offsetTop+s.offsetHeight-sc.clientHeight*.5)sc.scrollTop=s.offsetTop;all(".rl",sc).forEach(function(r){var t=r.querySelector(".rt");t.scrollLeft=(pos[r.dataset.r]||0)*step(t)});where()},120)});
all("button",$("lg")).forEach(function(b){b.onclick=function(){if(b.dataset.l===lang)return;lang=b.dataset.l;draw();
 /* 見ている言語のURLにそろえる（コピーして送れるように） */
 var m=location.pathname.match(/^(.*\/)(ja|en)\/(index\.html)?$/);if(m&&window.ASSET)try{history.replaceState(null,"",m[1]+lang+"/")}catch(e){}}});
draw();
/* 末尾に #ai などを付けたリンクは、その画面から始まる */
if(location.hash.length>1)S.forEach(function(s){if(s.id===location.hash.slice(1)){moved=1;sc.scrollTo({top:s.offsetTop,behavior:"instant"});cue();where()}});
try{sc.focus({preventScroll:true})}catch(e){}
})();
