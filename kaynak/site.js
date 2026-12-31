// Menü, proje vitrini, görsel büyütme, hizmet katmanları ve WhatsApp mesajı
{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const az=matchMedia('(prefers-reduced-motion:reduce)').matches,V=JSON.parse($('#veri')?.textContent||'{}');
document.documentElement.classList.add('js');
const kilit=a=>{document.body.style.overflow=a?'hidden':''};
// menü
const ust=$('#ust'),mb=ust&&$('.m',ust);
if(mb){const nav=$('nav',ust),menu=a=>{ust.classList.toggle('menu',a);$$('main,.alt').forEach(x=>x.inert=a);mb.setAttribute('aria-expanded',a);mb.setAttribute('aria-label',a?'Menüyü kapat':'Menüyü aç');kilit(a)};
mb.onclick=()=>menu(!ust.classList.contains('menu'));nav.addEventListener('click',e=>e.target.closest('a')&&menu(false));addEventListener('keydown',e=>{if(e.key==='Escape'&&ust.classList.contains('menu')){menu(false);mb.focus()}});matchMedia('(min-width:901px)').addEventListener('change',()=>menu(false))}
const kok=V.kok||'',gor=(p,n,w)=>`${kok}img/p/${p.id}-${n}-${w}.webp`,setler=(p,n)=>V.en.map(w=>`${gor(p,n,w)} ${w}w`).join(', ');
// proje vitrini
const vg=$('#vg');
if(vg){const vb=$('#vb'),kc=$('#kc'),ol=$('#olcek'),tb=$$('[role=tab]',ol),P=V.projeler;let secili=Math.max(0,tb.findIndex(b=>b.getAttribute('aria-selected')==='true')),sira=0;
const boy='(max-width:900px) 94vw, 62vw',olcu=()=>{const en=ol.clientWidth-2*parseFloat(getComputedStyle(ol).paddingLeft);ol.style.setProperty('--u',Math.min(9.2,Math.max(5.6,innerHeight/98),Math.max(6.2,en/V.toplam))+'px')};
olcu();addEventListener('resize',olcu);
// ilk ekranda değilken bile sıradaki büyük görselleri hazırla: seçince beklemesin
const havuz=new Map,hazirla=(p,n)=>{const k=p.id+n;if(!havuz.has(k)){const i=new Image;i.decoding='async';i.fetchPriority='low';i.sizes=boy;i.srcset=setler(p,n);i.src=gor(p,n,V.orta);i.alt=p.g[n-1].alt;havuz.set(k,i)}return havuz.get(k)};
function resim(n,yon){const p=P[secili],no=++sira,im=hazirla(p,n);
 vg.style.backgroundImage=`url(${p.g[n-1].on})`;
 $$('button',kc).forEach((b,i)=>b.setAttribute('aria-pressed',i===n-1));
 const koy=()=>{if(no!==sira)return;vg.append(im);const sil=()=>$$('img',vg).forEach(x=>x!==im&&x.remove());if(!yon||az)return sil();im.animate([{clipPath:yon>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:560,easing:'cubic-bezier(.77,0,.175,1)'}).finished.then(()=>vg.lastElementChild===im&&sil(),()=>{})};
 if(im.complete&&im.naturalWidth)koy();else{$$('img',vg).forEach(x=>x.remove());im.decode().then(koy,koy)}}
function kucuk(p){kc.hidden=p.g.length<2;kc.innerHTML=p.g.length<2?'':p.g.map((g,i)=>`<button type="button" aria-label="Görsel ${i+1}" aria-pressed="${!i}" style="background-image:url(${g.on})"><img src="${gor(p,i+1,V.kucuk)}" alt="" width="320" height="200" decoding="async"></button>`).join('')}
function sec(i){const yon=i>secili?1:-1,p=P[i];secili=i;tb.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});$('#vit').setAttribute('aria-labelledby',tb[i].id);
 vg.href=p.url;vg.setAttribute('aria-label',p.ad+' projesini açın');vb.innerHTML=p.html;kucuk(p);resim(1,yon);if(!az)vb.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.23,1,.32,1)'});p.g.forEach((_,n)=>hazirla(p,n+1))}
const hizala=()=>{const r=vg.getBoundingClientRect();if(r.bottom>innerHeight-8||r.top<80)scrollBy({top:ol.getBoundingClientRect().top-ust.offsetHeight-14,behavior:az?'instant':'smooth'})};
tb.forEach((b,i)=>{b.onclick=()=>{if(i!==secili)sec(i);hizala()};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1,Home:-i,End:tb.length-1-i}[e.key];if(d){e.preventDefault();const n=(i+d+tb.length)%tb.length;sec(n);tb[n].focus({preventScroll:true});hizala()}}});
kc.addEventListener('click',e=>{const b=e.target.closest('button');if(b){const n=$$('button',kc).indexOf(b)+1;resim(n,1)}});
let ok=false;const topla=()=>{if(ok)return;ok=true;P.forEach(p=>hazirla(p,1));P[secili].g.forEach((_,n)=>hazirla(P[secili],n+1))};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();topla()}},{rootMargin:'250% 0px'}).observe(vg);
['scroll','pointerdown','keydown'].forEach(t=>addEventListener(t,()=>setTimeout(topla,600),{once:true,passive:true}))}
// görsel büyütme
const lb=$('#lb');
if(lb){const sr=$('.sr',lb),sy=$('output',lb);let n=0,el=null;let hedef=0;const git=(i,b)=>{hedef=performance.now()+(b||az?80:700);n=Math.max(0,Math.min(sr.children.length-1,i));sr.scrollTo({left:n*sr.clientWidth,behavior:b||az?'instant':'smooth'});yaz()},yaz=()=>{sy.textContent=`${n+1} / ${sr.children.length}`};
document.addEventListener('click',e=>{const b=e.target.closest('.fr button');if(!b)return;el=b;const hep=$$('.fr button',b.closest('.dy'));sr.innerHTML=hep.map(x=>{const i=$('img',x);return`<img src="${i.dataset.b||i.src}" alt="${i.alt}" decoding="async">`}).join('');$('.ar',lb).hidden=hep.length<2;lb.showModal();kilit(true);git(hep.indexOf(b),true)});
sr.addEventListener('scroll',()=>{if(performance.now()<hedef)return;const i=Math.round(sr.scrollLeft/sr.clientWidth);if(i!==n){n=i;yaz()}},{passive:true});
$('.kp',lb).onclick=()=>lb.close();$('.on',lb).onclick=()=>git(n-1);$('.so',lb).onclick=()=>git(n+1);lb.addEventListener('click',e=>{if(e.target===sr||e.target===lb)lb.close()});lb.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();git(n+d,true)}});lb.addEventListener('close',()=>{kilit(false);el?.focus()})}
// hizmet katmanları
const grp=$$('.gr');
if(grp.length){const kat=$$('.kat');let s0=null,bk=false;const katsec=()=>{bk=false;const o=innerWidth>900?innerHeight*.5:innerHeight*.62;let s=grp[0];for(const g of grp)if(g.getBoundingClientRect().top<o)s=g;if(s===s0)return;s0=s;grp.forEach(g=>g.classList.toggle('on',g===s));kat.forEach(k=>k.classList.toggle('on',k.dataset.k===s.dataset.k))};
katsec();addEventListener('scroll',()=>{if(!bk){bk=true;requestAnimationFrame(katsec)}},{passive:true})}
$$('.ac').forEach(x=>new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){x.classList.add('g');o.disconnect()}},{rootMargin:'0px 0px -20% 0px'}).observe(x.parentElement));
// WhatsApp mesajı
const form=$('#form');
if(form){const m2=$('#m2'),mo=$('#mo'),kr=$('#kr'),wa=$('#wa'),t=()=>$('input:checked',form);
const yaz=()=>{const v=+m2.value;mo.textContent=v+' m²';kr.style.transform=`scale(${Math.sqrt(v/600)})`;wa.href='https://wa.me/'+V.wa+'?text='+encodeURIComponent(`Merhaba, ${t().dataset.m} için bilgi almak istiyorum. Yaklaşık büyüklük: ${v} m².`)};
form.addEventListener('input',yaz);form.addEventListener('submit',e=>e.preventDefault());yaz();
}
}
