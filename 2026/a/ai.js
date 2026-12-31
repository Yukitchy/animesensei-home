/* AIコンサルの画面。前とあとをくらべる線と、相談のフォーム */
(function(){
/* 相談の送り先＝ホームページの問い合わせフォームと同じ。確認用のページでは SEND を立てないので送らない */
var F={url:"https://docs.google.com/forms/d/e/1FAIpQLSfr0s49jFoIzdrRj3cBBUh7cGpXWibnqk8YEKs80eaeP8xfEg/formResponse",n:"entry.1179909252",e:"entry.539552310",m:"entry.1534618206"},HOME={ja:"https://home.yuukipodcast.com/#contact",en:"https://home.yuukipodcast.com/en/#work"},KEY="y26ask";
var K=["book","msg","photo","rev"],D={
ja:{k:"AIコンサル",h:"仕事のめんどうを軽くする、AIの手伝い",now:"いま",aft:"手伝ったあと",smp:"画面は見本です",cta:"相談してみる",soft:"「こんなこともできる？」だけでも大丈夫です。",use:"ユウキの仕事で使用中",line:"前とあとをくらべる線",
 it:{book:["予約","予約をまとめる","どこから入っても1つの一覧に並び、時間の重なりも先に分かります。"],msg:["連絡","返事を下書きする","短い返事とていねいな返事を用意。選んで送るのは本人です。"],photo:["写真","写真を渡す","お礼と写真が、1つのページにまとまって届きます。"],rev:["口コミ","口コミに返事する","新しい口コミと返事の下書きが、朝には並んでいます。"]},
 mark:"【2026年まとめページから・AIコンサルの相談】",pre:function(t){return "「"+t+"」について相談したいです。"},
 f:{h:"ユウキに相談",n:"お名前",e:"メールアドレス",m:"相談したいこと",b:"送る",go:"送っています",x:"閉じる",e1:"3つとも入れてください。",e2:"メールアドレスの形を確かめてください。",ng:"送れませんでした。書いた文は残っています。電波のいい所でもう一度送るか、ホームページのフォームを使ってください。",home:"ホームページのフォームを開く",ok:"送りました",ok2:"内容を読んで、書いてもらったメールアドレスに返事します。",smp:"確認用のページなので、ここでは送りません。書いた文は残っています。"}},
en:{k:"AI consulting",h:"Less busywork, with a little help from AI",now:"Now",aft:"After",smp:"Sample screen",cta:"Ask Yuuki",soft:"“Could you do this too?” is a fine way to start.",use:"I use this in my own work",line:"Before and after line",
 it:{book:["Bookings","Bookings in one list","Every booking lands in one list, and clashes show up early."],msg:["Replies","Drafted replies","A short reply and a polite one, ready to pick. You press send."],photo:["Photos","Photo delivery","Photos and a thank-you arrive together on one page."],rev:["Reviews","Review replies","New reviews and draft replies are waiting in the morning."]},
 mark:"[From the 2026 review page, AI consulting, English]",pre:function(t){return "I'd like to ask about: "+t+"."},
 f:{h:"Ask Yuuki",n:"Name",e:"Email",m:"What would you like help with?",b:"Send",go:"Sending",x:"Close",e1:"Please fill in all three.",e2:"Please check the email address.",ng:"It didn’t go through. Your message is still here. Try again with a better signal, or reach me through my homepage.",home:"Open my homepage",ok:"Sent",ok2:"I’ll read it and reply to the email address you gave.",smp:"This is a preview, so nothing is sent. Your message is still here."}}};
/* 見本の画面。a=手伝ったあと */
var MOCK=function(k,l,a){var J=l=="ja",im=function(s,c){return '<img src="'+(window.ASSET||"")+'img/al/'+s+'.jpg" alt="" loading="lazy" class="'+(c||"")+'">'},bar=function(t,n){return '<div class="mb"><b>'+t+"</b>"+(n?"<em>"+n+"</em>":"")+"</div>"};
var X={
book:[function(){return ["Airbnb","Viator",J?"自社サイト":"Own site"].map(function(s,i){return '<div class="win w'+i+'"><div class="wb"><i></i><i></i><i></i><b>'+s+'</b></div><p>'+(J?["12/14 14:00 2名","12/14 14:30 4名","12/16 10:00 3名"]:["Dec 14 2pm, 2 guests","Dec 14 2:30, 4 guests","Dec 16 10am, 3 guests"])[i]+'</p><u></u><u></u><em>'+[3,5,2][i]+"</em></div>"}).join("")},
 function(){return '<div class="pgx">'+bar(J?"予約一覧":"All bookings",J?"3件":"3")+[["Airbnb","a",J?"12/14 14:00":"Dec 14, 2:00",J?"2名":"2",0],["Viator","vt",J?"12/14 14:30":"Dec 14, 2:30",J?"4名":"4",1],[J?"自社":"Own","o",J?"12/16 10:00":"Dec 16, 10:00",J?"3名":"3",0]].map(function(r){return '<div class="rw'+(r[4]?" bad":"")+'"><i class="ch '+r[1]+'">'+r[0]+"</i><b>"+r[2]+"</b><span>"+r[3]+"</span>"+(r[4]?"<em>"+(J?"時間が重なっています":"Overlaps the one above")+"</em>":"")+"</div>"}).join("")+"</div>"}],
msg:[function(){return ["Where do we meet?","Hi! Where is the meeting point?","Where should we meet you?","What’s the meeting place?"].map(function(s,i){return '<div class="bb b'+i+'">'+s+"<em></em></div>"}).join("")},
 function(){return '<div class="pgx"><div class="bb in1">Where do we meet?</div>'+[[J?"短い返事":"Short","We meet at the Electric Town exit at 1 pm."],[J?"ていねいな返事":"Polite","Thank you for your message! We’ll meet at the Electric Town exit at 1 pm. See you soon!"]].map(function(r,i){return '<div class="dr'+(i?"":" on")+'"><b>'+r[0]+"</b><p>"+r[1]+"</p></div>"}).join("")+'<div class="gb">'+(J?"えらんで送る":"Pick and send")+"</div></div>"}],
photo:[function(){return '<div class="pgx fl">'+["0412","0413","0415","0418","0421","0422"].map(function(n,i){return '<div class="rw"><i class="ck'+(i%3?"":" on")+'"></i>'+im(["a11","a12","a13","a16","a27","a12"][i],"th")+"<b>IMG_"+n+"</b><span>"+(i%3?(J?"未送信":"Not sent"):(J?"送信中":"Sending"))+"</span></div>"}).join("")+"</div>"},
 function(){return '<div class="pgx ph">'+im("a12","big")+'<div class="pt"><b>Thank you for joining!</b></div><div class="g3">'+im("a11")+im("a16")+im("a27")+"</div></div>"}],
rev:[function(){return '<div class="pgx">'+[[5,J?"3日前":"3 days ago"],[5,J?"8日前":"8 days ago"],[4,J?"12日前":"12 days ago"]].map(function(r){return '<div class="rw rv"><b class="str">'+"★★★★★".slice(0,r[0])+"</b><u></u><u></u><span>"+r[1]+'</span><em class="no">'+(J?"未返信":"No reply")+"</em></div>"}).join("")+"</div>"},
 function(){return '<div class="pgx">'+bar(J?"今朝の口コミ":"New this morning")+'<div class="rq"><b class="str">★★★★★</b><p>So much fun! Our guide knew every shop.</p></div><div class="dr on"><b>'+(J?"返事の下書き":"Draft reply")+'</b><p>Thank you so much! I loved exploring the shops with you. See you again in Akihabara!</p></div><div class="gb">'+(J?"読んでから返す":"Read, then reply")+"</div></div>"}]};
var f=X[k][a?1:0];return '<div class="mk m-'+k+(a?" af":" bf")+'" aria-hidden="true">'+(f?f():"")+"</div>"};

var cur="book",p=62,swept=0,box=null,lang="ja",draft={n:"",e:"",m:"",auto:""};
try{var o=JSON.parse(sessionStorage.getItem(KEY)||"null");if(o)draft=o}catch(e){}
var keep=function(){try{sessionStorage.setItem(KEY,JSON.stringify(draft))}catch(e){}},all=function(s,r){return [].slice.call(r.querySelectorAll(s))};
function html(l){var d=D[l];return '<div class="in"><span class="kk">'+d.k+"</span><h2>"+d.h+'</h2><div class="tb" role="group">'+K.map(function(q){return '<button data-t="'+q+'">'+d.it[q][0]+"</button>"}).join("")+'</div><div class="cmp"><div class="ms1"></div><div class="hd1" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-label="'+d.line+'"></div><span class="lb a">'+d.now+'</span><span class="lb b">'+d.aft+'</span></div><div class="cx"><p></p><span class="use">'+d.use+'</span><span class="smp">'+d.smp+'</span></div><div class="ask"><button class="go">'+d.cta+'</button><p class="sf">'+d.soft+"</p></div></div>"}
function init(el,l){lang=l;var d=D[l],c=el.querySelector(".cmp"),h=el.querySelector(".hd1"),mo=el.querySelector(".ms1");
 function set(v){p=Math.max(4,Math.min(96,v));c.style.setProperty("--p",p+"%");h.setAttribute("aria-valuenow",Math.round(p))}
 function show(k){cur=k;mo.innerHTML=MOCK(k,l,1)+MOCK(k,l,0);el.querySelector(".cx p").textContent=d.it[k][2];all(".tb button",el).forEach(function(b){var y=b.dataset.t===k;b.classList.toggle("on",y);b.setAttribute("aria-pressed",y)});fit(el)}
 function sweep(){c.classList.remove("au");set(96);void c.offsetWidth;c.classList.add("au");clearTimeout(c._t);c._t=setTimeout(function(){set(24)},450)}
 show(cur);set(p);el._sweep=sweep;
 all(".tb button",el).forEach(function(b){b.onclick=function(){show(b.dataset.t);sweep()}});
 /* 指の動きが横だと分かってから線を動かす。縦のめくりはそのままページに渡す */
 var a=null,at=function(e){var r=c.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)},free=function(){c.classList.remove("au");clearTimeout(c._t)};
 c.onpointerdown=function(e){if(e.button)return;a={x:e.clientX,y:e.clientY,on:e.pointerType==="mouse"};if(a.on){free();cap(e);at(e)}};
 function cap(e){try{c.setPointerCapture(e.pointerId)}catch(x){}}
 c.onpointermove=function(e){if(!a)return;if(!a.on){var x=Math.abs(e.clientX-a.x),y=Math.abs(e.clientY-a.y);if(x<6&&y<6)return;if(y>x){a=null;return}a.on=1;free();cap(e)}at(e)};
 c.onpointerup=function(e){if(a&&!a.on){free();c.classList.add("au");at(e)}a=null};c.onpointercancel=function(){a=null};
 h.onkeydown=function(e){var q={ArrowLeft:-8,ArrowRight:8}[e.key];if(q){free();set(p+q);e.preventDefault()}};
 /* window.OUT があるページ（claude.ai に置いた前のリンク）はフォームを送れないので、新しい置き場所の同じ画面を開く */
 if(window.OUT){var g=el.querySelector(".go"),n=document.createElement("a");n.className="go";n.href=OUT[l];n.target="_blank";n.rel="noopener";n.textContent=g.textContent;g.replaceWith(n);return}
 el.querySelector(".go").onclick=function(e){open(e.currentTarget)};
 if(box){var f=box._from;close();open(el.querySelector(".go"))}}
/* 見本の画面が枠より高い時は、枠に収まる大きさにする */
function fit(el){all(".mk>.pgx",el).forEach(function(q){q.style.transform="";var H=q.parentNode.clientHeight-20,h=q.offsetHeight;if(h>H&&H>80)q.style.transform="scale("+Math.max(.66,H/h).toFixed(3)+")"})}
function seen(el){if(swept)return;swept=1;el._sweep()}
function close(){if(!box)return;var f=box._from;box.remove();box=null;document.getElementById("sc").inert=false;if(f&&f.isConnected)f.focus({preventScroll:true})}
function open(from){var d=D[lang],t=d.f,o=box=document.createElement("div");o.className="sh1";o._from=from;
 var pre=d.pre(d.it[cur][1]);if(!draft.m||draft.m===draft.auto)draft.m=draft.auto=pre;
 o.innerHTML='<form novalidate role="dialog" aria-modal="true" aria-label="'+t.h+'"><h3>'+t.h+"</h3><label>"+t.n+'<input name="n" type="text" autocomplete="name"></label><label>'+t.e+'<input name="e" type="email" inputmode="email" autocomplete="email"></label><label>'+t.m+'<textarea name="m"></textarea></label><p class="er" role="alert"></p><button class="go" type="submit">'+t.b+'</button><button class="cl" type="button">'+t.x+"</button></form>";
 document.body.appendChild(o);document.getElementById("sc").inert=true;
 var f=o.querySelector("form"),er=o.querySelector(".er"),b=f.querySelector(".go"),busy=0;
 ["n","e","m"].forEach(function(k){f.elements[k].value=draft[k]||"";f.elements[k].oninput=function(){draft[k]=this.value;keep()}});
 o.onclick=function(e){if(e.target===o)close()};o.querySelector(".cl").onclick=close;o.onkeydown=function(e){if(e.key==="Escape")close()};
 f.elements.n.focus({preventScroll:true});
 function bad(s,link){er.textContent=s;if(link){var a=document.createElement("a");a.href=HOME[lang];a.target="_blank";a.rel="noopener";a.textContent=t.home;er.appendChild(a)}er.scrollIntoView&&er.scrollIntoView({block:"nearest"})}
 f.onsubmit=function(e){e.preventDefault();if(busy)return;er.textContent="";
  if(!draft.n.trim()||!draft.e.trim()||!draft.m.trim())return bad(t.e1);if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(draft.e.trim()))return bad(t.e2);
  if(!window.SEND)return bad(t.smp);
  busy=1;b.textContent=t.go;b.disabled=true;var q=new URLSearchParams();q.set(F.n,draft.n.trim());q.set(F.e,draft.e.trim());q.set(F.m,d.mark+"\n"+draft.m.trim());
  var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){ac&&ac.abort()},15000);
  fetch(F.url,{method:"POST",mode:"no-cors",body:q,signal:ac?ac.signal:undefined}).then(function(){clearTimeout(tm);var s=draft.m;draft.m=draft.auto="";keep();
   f.innerHTML="<h3>"+t.ok+'</h3><p class="okm">'+t.ok2+'</p><p class="sent"></p><button class="go" type="button">'+t.x+"</button>";f.querySelector(".sent").textContent=s;f.querySelector(".go").onclick=close},
  function(){clearTimeout(tm);busy=0;b.textContent=t.b;b.disabled=false;bad(t.ng,1)})}}
window.AIC={html:html,init:init,seen:seen,fit:fit};
})();
