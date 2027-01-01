// Mecra Proje site üreticisi.  npm run build  ->  site depo köküne yazılır (GitHub Pages kökten yayınlar)
// Yeni proje: icerik/projeler/<adres>/ klasörü aç, proje.json ve 1.jpg, 2.jpg ... koy. Gerisi kendiliğinden güncellenir.
import {readdirSync as ls,readFileSync as oku,writeFileSync,mkdirSync,copyFileSync,rmSync,existsSync,statSync} from 'node:fs';
import {join,dirname} from 'node:path';
import sharp from 'sharp';
import {planSvg} from './kaynak/plan.mjs';
import {S,HIZMET,TUR} from './kaynak/hizmet.mjs';
const CIK=process.env.CIKTI||'.';
const N=JSON.parse(oku('icerik/site.json','utf8')),bugun=new Date().toISOString().slice(0,10);
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kisalt=t=>t.length<=156?t:t.slice(0,154).replace(/[\s,;.]+\S*$/,'')+'…';
const yaz=(y,v)=>{const p=join(CIK,y);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,v)};
for(const d of['img','font','content'])rmSync(join(CIK,d),{recursive:true,force:true}); // yalnız üretilen klasörler
mkdirSync(join(CIK,'img/p'),{recursive:true});
const EN=[720,1100,1600],KUCUK=320,ORTA=1100;
const SAYI=['Sıfır','Bir','İki','Üç','Dört','Beş','Altı','Yedi','Sekiz','Dokuz','On','On bir','On iki','On üç','On dört','On beş','On altı','On yedi','On sekiz','On dokuz','Yirmi'];
const ik=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${S[n]}"/></svg>`,OK='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg>',CARPI='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

// ---- görseller (değişmeyenler önbellekten)
mkdirSync('.onbellek',{recursive:true});
async function resim(kay,ad,ayar,q=78){const a=statSync(kay),k=join('.onbellek',`${ad.replace(/\//g,'_')}-${a.size}-${q}-${JSON.stringify(ayar).replace(/\W+/g,'')}`);const h=join(CIK,'img',ad);
 if(!existsSync(k)){let s=sharp(kay).rotate().resize(ayar);await(ad.endsWith('.jpg')?s.jpeg({quality:q,mozjpeg:true}):ad.endsWith('.png')?s.png():s.webp({quality:q,effort:6})).toFile(k)}mkdirSync(dirname(h),{recursive:true});copyFileSync(k,h)}
const onizle=async f=>'data:image/webp;base64,'+(await sharp(f).resize(20,13,{fit:'cover'}).webp({quality:40}).toBuffer()).toString('base64');

// ---- projeler
const PK='icerik/projeler';
const P=await Promise.all(ls(PK).filter(d=>existsSync(join(PK,d,'proje.json'))).map(async d=>{
 const p=JSON.parse(oku(join(PK,d,'proje.json'),'utf8')),fs=ls(join(PK,d)).filter(f=>/\.(jpe?g|png|webp)$/i.test(f)).sort((a,b)=>a.localeCompare(b,'tr',{numeric:true}));
 if(!fs.length)throw Error(d+': en az bir görsel gerekli');for(const z of['ad','yer','m2','yil','metin'])if(!p[z])throw Error(`${d}: proje.json içinde "${z}" eksik`);
 p.id=d;p.g=[];
 for(const[i,f]of fs.entries()){const y=join(PK,d,f),m=await sharp(y).metadata();for(const w of new Set([KUCUK,...EN]))await resim(y,`p/${d}-${i+1}-${w}.webp`,{width:w,withoutEnlargement:true},w<400?70:w<800?60:w>1200?76:78);
  p.g.push({w:m.width,h:m.height,on:await onizle(y),alt:p.alt?.[i]?`${p.ad}: ${p.alt[i]}`:`${p.ad}, ${p.tur||'proje'} görseli ${i+1}`})}
 const y=join(PK,d,fs[0]),m=await sharp(y).metadata(),b=Math.min(m.width,m.height),ox=(parseFloat(p.odak)||50)/100;
 for(const w of[260,520]){const k=join('.onbellek',`${d}-k-${w}-${statSync(y).size}`);if(!existsSync(k))await sharp(y).extract({left:Math.round(Math.max(0,Math.min(m.width-b,m.width*ox-b/2))),top:0,width:b,height:b}).resize(w).webp({quality:76}).toFile(k);copyFileSync(k,join(CIK,`img/p/${d}-k-${w}.webp`))}
 await resim(y,`og/${d}.jpg`,{width:1200,height:630,fit:'cover',position:'attention'},80);
 return p}));
P.sort((a,b)=>b.m2-a.m2||b.yil-a.yil||a.ad.localeCompare(b.ad,'tr'));
const adres=(p,kok='')=>`${kok}content/projects/${p.id}.html`;
const setle=(p,n,kok)=>EN.map(w=>`${kok}img/p/${p.id}-${n}-${w}.webp ${w}w`).join(', ');
const img=(p,n,kok,sizes,ek='')=>`<img src="${kok}img/p/${p.id}-${n}-${ORTA}.webp" srcset="${setle(p,n,kok)}" sizes="${sizes}" width="${p.g[n-1].w}" height="${p.g[n-1].h}" alt="${e(p.g[n-1].alt)}" ${ek}>`;
const kunye=p=>`<dl><dt>Konum</dt><dd>${e(p.yer)}</dd><dt>Büyüklük</dt><dd>${p.m2} m²</dd><dt>Yıl</dt><dd>${p.yil}</dd>${p.tur?`<dt>Tür</dt><dd>${e(p.tur)}</dd>`:''}</dl>`;
const kart=p=>`<h3>${e(p.ad)}</h3>${kunye(p)}<p class="oz">${e(p.metin[0])}</p><a class="b" href="${adres(p)}">${p.g.length>1?`${p.g.length} görselle inceleyin`:'Projeyi inceleyin'}<span class="gizli">: ${e(p.ad)}</span>${OK}</a>`;
const secili=Math.max(0,P.findIndex(p=>p.g.length>1));  // vitrin, birden çok görseli olan ilk projeyle açılır
// ---- diğer görseller
for(const f of ls('icerik/hero'))copyFileSync(join('icerik/hero',f),join(CIK,'img',f));
for(const[k]of N.ekip){const y=`icerik/ekip/${k}.png`,m=await sharp(y).metadata(),b=await sharp(y).flatten({background:'#fff'}).extract({left:0,top:84,width:m.width,height:m.height-84}).webp({quality:88}).toBuffer();writeFileSync(join(CIK,`img/ekip-${k}.webp`),b)}
for(const[k]of N.referans)writeFileSync(join(CIK,`img/ref-${k}.webp`),await sharp(`icerik/referans/${k}.png`).flatten({background:'#fff'}).webp({quality:90}).toBuffer());
for(const r of['siyah','beyaz'])writeFileSync(join(CIK,`img/logo-${r}.webp`),await sharp(`icerik/marka/logo-${r}.png`).resize(460).webp({quality:90,alphaQuality:95}).toBuffer());
const ofisGorsel=P.find(p=>p.id.startsWith('mikronet'))||P[0],ofisN=ofisGorsel.g.length;

// ---- ortak parçalar
const yuzle=(f,a)=>`@font-face{font-family:"Mona Sans";font-weight:400 700;font-stretch:100% 125%;font-display:swap;src:url(KOKfont/${f}) format("woff2");unicode-range:${a}}`;
{mkdirSync(join(CIK,'font'),{recursive:true});for(const f of['mona-latin.woff2','mona-latin-ext.woff2'])copyFileSync('kaynak/'+f,join(CIK,'font',f))}
const FONT=yuzle('mona-latin.woff2','U+0020-007E,U+00A0-00FF,U+0131,U+2013-2014,U+2018-201D,U+2026,U+2192')+yuzle('mona-latin-ext.woff2','U+011E-011F,U+0130,U+015E-015F')+'@font-face{font-family:"Mona Yedek";src:local("Arial"),local("Liberation Sans");size-adjust:104%;ascent-override:94%;descent-override:22%;line-gap-override:0%}';
const css=kok=>(FONT+oku('kaynak/stil.css','utf8')).replaceAll('KOK',kok).replace(/\/\*.*?\*\//gs,'').replace(/\n+/g,'');
const kurum={'@type':['ProfessionalService','GeneralContractor'],'@id':N.adres+'/#ofis',name:N.ad,url:N.adres+'/',logo:N.adres+'/img/logo.png',image:N.adres+'/img/og/mecra-proje.jpg',telephone:N.telefon[0],email:N.eposta,foundingDate:String(N.kurulus),description:N.aciklama,address:{'@type':'PostalAddress',streetAddress:N.sokak,addressLocality:N.ilce,addressRegion:N.il,addressCountry:'TR'},hasMap:N.harita,areaServed:{'@type':'City',name:N.il},sameAs:Object.values(N.sosyal),employee:N.ekip.map(([,name,jobTitle])=>({'@type':'Person',name,jobTitle})),hasOfferCatalog:{'@type':'OfferCatalog',name:'Hizmetler',itemListElement:HIZMET.map(h=>({'@type':'OfferCatalog',name:h.ad,itemListElement:h.l.map(([,a])=>({'@type':'Offer',itemOffered:{'@type':'Service',name:a}}))}))}};
const bas=({baslik,aciklama,yol='',og='mecra-proje',kok='',ek='',ld=[],index=true})=>`<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>${e(baslik)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${e(aciklama)}">
<meta name="theme-color" content="#e8ebea">
${index?`<link rel="canonical" href="${N.adres}/${yol}">`:''}
${index?'<meta name="robots" content="index,follow,max-image-preview:large">':'<meta name="robots" content="noindex">'}
<meta property="og:type" content="website"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="${N.ad}">
<meta property="og:title" content="${e(baslik)}"><meta property="og:description" content="${e(aciklama)}"><meta property="og:url" content="${N.adres}/${yol}">
<meta property="og:image" content="${N.adres}/img/og/${og}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${e(baslik)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${kok}favicon.ico" sizes="32x32"><link rel="icon" href="${kok}img/ikon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${kok}img/ikon-180.png"><link rel="manifest" href="${kok}site.webmanifest">
<link rel="preload" href="${kok}font/mona-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${kok}font/mona-latin-ext.woff2" as="font" type="font/woff2" crossorigin>
${ek}<style>${css(kok)}</style>
${!ld.length?'':`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':ld}).replace(/</g,'\\u003c')}</script>`}
</head>
<body>
<a class="atla" href="#icerik">İçeriğe geç</a>`;
const menu=(kok='')=>[['ofis','Ofis'],['projeler','Projeler'],['hizmetler','Hizmetler'],['ekip','Ekip'],['iletisim','İletişim']].map(([i,a])=>`<a href="${kok}#${i}">${a}</a>`).join('');
const ust=(kok='',dolu='')=>`<header class="ust ${dolu}" id="ust"><div class="w">
<a class="lg" href="${kok||'#bas'}" aria-label="${N.ad} ana sayfa"><img class="siy" src="${kok}img/logo-siyah.webp" alt="" width="460" height="111"><img class="bey" src="${kok}img/logo-beyaz.webp" alt="" width="460" height="111"></a>
<button class="m" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="menu"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 7h20M2 17h20M6 3v8M18 13v8"/></svg></button>
<nav id="menu" aria-label="Ana menü">${menu(kok)}</nav>
<a class="tel" href="tel:${N.telefon[0]}">${N.telefonYazi[0]}</a>
</div></header>`;
const alt=(kok='')=>`<footer class="alt"><div class="w"><img src="${kok}img/logo-beyaz.webp" alt="${N.ad}, Tasarım, Uygulama" width="460" height="111" loading="lazy"><nav aria-label="Sosyal medya">${Object.entries(N.sosyal).map(([a,u])=>`<a href="${u}" target="_blank" rel="noopener">${a}</a>`).join('')}</nav><p>© ${N.kurulus}–${new Date().getFullYear()} ${N.ad}</p></div></footer>`;
const buyut=`<dialog class="lb" id="lb" aria-label="Görseller"><button class="kp" type="button">Kapat${CARPI}</button><div class="sr" tabindex="0"></div><div class="ar"><button class="on" type="button" aria-label="Önceki görsel"><svg class="i" viewBox="0 0 24 24"><path d="M21 12H4M10 6l-6 6 6 6"/></svg></button><output></output><button class="so" type="button" aria-label="Sonraki görsel"><svg class="i" viewBox="0 0 24 24"><path d="M3 12h17M14 6l6 6-6 6"/></svg></button></div></dialog>`;
const detay=(p,kok,H)=>{const s=P[(P.indexOf(p)+1)%P.length],g=p.g.map((_,i)=>`<button type="button" class="${i===0||(i===p.g.length-1&&p.g.length%2===0)?'gn':''}" aria-label="Görsel ${i+1}, büyütün" style="background-image:url(${p.g[i].on})">${img(p,i+1,kok,i===0?'(max-width:1360px) 94vw, 1250px':'(max-width:800px) 94vw, 620px',`data-b="${kok}img/p/${p.id}-${i+1}-1600.webp" decoding="async" ${i===0?'fetchpriority="high"':'loading="lazy"'}`)}</button>`);
 return`<div class="dy"><div class="w"><${H} class="bs" id="dt">${e(p.ad)}</${H}><div class="fr">${g[0]}</div><div class="mt"><div>${p.metin.map(x=>`<p>${e(x)}</p>`).join('')}</div>${kunye(p)}</div>${g.length>1?`<div class="fr">${g.slice(1).map((x,i,a)=>x.replace(/class="(gn)?"/,`class="${a.length%2&&i===a.length-1?'gn':''}"`)).join('')}</div>`:''}<div class="sn"><a class="a" href="${s.id}.html">Sıradaki: ${e(s.ad)}</a><a class="b k" href="${kok}#iletisim">Benzer bir proje konuşalım</a></div></div></div>`};

// ---- ana sayfa
const ilk=P[secili],heroP=P.find(p=>p.id.includes('yazlik'))||ilk;
const veri={en:EN,kucuk:KUCUK,orta:ORTA,wa:N.telefon[0].slice(1),kok:'',toplam:+(P.reduce((a,p)=>a+Math.max(Math.sqrt(p.m2),7),0)+2.7*(P.length-1)).toFixed(2),projeler:P.map(p=>({id:p.id,ad:p.ad,url:adres(p),html:kart(p),g:p.g.map(({on,alt})=>({on,alt}))}))};
const ana=`${bas({baslik:N.baslik,aciklama:N.aciklama,ld:[kurum,{'@type':'WebSite','@id':N.adres+'/#site',url:N.adres+'/',name:N.ad,inLanguage:'tr-TR',publisher:{'@id':N.adres+'/#ofis'}},{'@type':'ItemList',name:'Projeler',numberOfItems:P.length,itemListElement:P.map((p,i)=>({'@type':'ListItem',position:i+1,url:N.adres+'/content/projects/'+p.id+'.html',name:p.ad}))}]})}
${ust()}
<main id="icerik">
<section class="hero" id="bas" aria-label="Çizimden bitmiş yapıya">
<div class="sahne">
<canvas id="c" role="img" aria-label="${e(heroP.ad)}, çizimden bitmiş yapıya dönüşüyor"></canvas>
<noscript><img class="nj" src="img/h-gun.webp" alt="${e(heroP.ad)}"></noscript>
<div class="arti" aria-hidden="true"><i></i><i></i></div>
<div class="yazi giris"><h1>Konya’da mimari proje, tasarım ve uygulama</h1><p>Mimar, inşaat mühendisi ve elektrik mühendisi aynı ofiste. Projenizi çiziyor, sahada da biz uyguluyoruz.</p><div class="s"><a class="b k" href="#iletisim">Projenizi anlatın</a><a class="a" href="#projeler">Projeleri görün</a></div></div>
<div class="yazi safha kt" data-a=".26" data-z=".435"><strong><span>Tasarım</span></strong><p>Kütle, açıklıklar ve gölge. Malzeme seçilmeden önce yapının oranı oturur.</p></div>
<div class="yazi safha" data-a=".545" data-z=".72"><strong><span>Uygulama</span></strong><p>Saha işlerini en ince ayrıntısına kadar aynı ekip yürütür.</p></div>
<div class="yazi safha" data-a=".84" data-z="2"><strong><span>${heroP.m2} m²</span></strong><p>${e(heroP.ad)}, ${heroP.yil}. Yayla iklimine göre tasarlandı.</p><a class="a" href="${adres(heroP)}">Bu projeyi inceleyin</a></div>
<div class="jalon" role="group" aria-label="Aşamalar"><div class="dk"><i></i></div>${[['Proje',0],['Tasarım',.38],['Uygulama',.64],['Teslim',1]].map(([a,y])=>`<button type="button" aria-label="${a} aşamasına git" data-p="${y}" style="top:${y*100}%"><span>${a}</span></button>`).join('')}</div>
</div></section>
<section class="ofis" id="ofis"><div class="w">
<div><h2>${N.kurulus}’de mimar ve mühendisler tarafından kuruldu.</h2>
<p>Alternatif çözümler üreterek özgün, modern ve güncel fikirler ortaya koyuyor, bunları uygulamaya geçiriyoruz. Genç ekibimizle sektörü yakından takip ediyor, konforlu yapılar tasarlıyoruz.</p>
<p>Proje ve tasarımın yanında her türlü saha uygulamasını da itinayla yürütüyoruz.</p></div>
<figure class="ac">${img(ofisGorsel,ofisN,'','(max-width:800px) 92vw, 34vw','loading="lazy" decoding="async"')}</figure>
</div></section>
<section class="prj" id="projeler"><div class="w">
<div class="bas"><h2>${SAYI[P.length]||P.length} proje, aynı ölçekte</h2><p>Aşağıdaki her kare, projenin büyüklüğüyle orantılı. Bir kareye dokunun, görselleri ve açıklaması altında açılsın.</p></div>
</div><div class="olcek" id="olcek"><ul role="tablist" aria-label="Projeler">${P.map((p,i)=>`<li role="presentation"><button type="button" role="tab" id="t-${p.id}" aria-controls="vit" aria-selected="${i===secili}" tabindex="${i===secili?0:-1}" aria-label="${e(p.ad)}, ${p.m2} m²" style="--k:${Math.sqrt(p.m2).toFixed(2)}"><span class="kr"><img src="img/p/${p.id}-k-260.webp" srcset="img/p/${p.id}-k-260.webp 260w, img/p/${p.id}-k-520.webp 520w" sizes="${Math.round(Math.sqrt(p.m2)*9)}px" alt="" width="260" height="260" loading="lazy" decoding="async"></span><span class="cz"></span><b>${p.m2} m²</b></button></li>`).join('')}</ul></div>
<div class="w"><div class="vit" id="vit" role="tabpanel" aria-labelledby="t-${ilk.id}"><div><a class="g" id="vg" href="${adres(ilk)}" aria-label="${e(ilk.ad)} projesini açın" style="background-image:url(${ilk.g[0].on})">${img(ilk,1,'','(max-width:900px) 94vw, 62vw','loading="lazy" decoding="async"')}</a>
<div class="kc" id="kc">${ilk.g.map((g,i)=>`<button type="button" aria-label="Görsel ${i+1}" aria-pressed="${!i}" style="background-image:url(${g.on})"><img src="img/p/${ilk.id}-${i+1}-${KUCUK}.webp" alt="" width="320" height="200" loading="lazy" decoding="async"></button>`).join('')}</div></div><div class="bl" id="vb">${kart(ilk)}</div></div>
</div>
<noscript><div class="w"><ul>${P.map(p=>`<li><a class="a" href="${adres(p)}">${e(p.ad)}</a></li>`).join('')}</ul></div></noscript></section>
<section class="hzm" id="hizmetler"><div class="w">
<h2>Bir plan, ${(SAYI[HIZMET.length]||'').toLocaleLowerCase('tr')} katman</h2>
<div class="iz"><div class="pl"><svg id="plan" viewBox="-46 -46 712 560" role="img" aria-label="Mimari, statik ve elektrik katmanları olan örnek kat planı">${planSvg()}</svg></div><div id="hz">${HIZMET.map((h,i)=>`<div class="gr${i?'':' on'}" data-k="${h.id}"><h3>${h.ad}</h3><p>${h.p}</p><ul>${h.l.map(([k,a])=>`<li>${ik(k)}${a}</li>`).join('')}</ul></div>`).join('')}</div></div>
</div></section>
<section class="ekp" id="ekip"><div class="w"><h2>Çizen de uygulayan da aynı ekip</h2>
<ul class="k">${N.ekip.map(([k,a,u])=>`<li><div class="f"><img src="img/ekip-${k}.webp" alt="${a}" width="263" height="216" loading="lazy" decoding="async"></div><h3>${a}</h3><p>${u}</p></li>`).join('')}</ul></div></section>
<section class="ref"><div class="w"><h2>Referanslarımız</h2><ul>${N.referans.map(([k,a])=>`<li><img src="img/ref-${k}.webp" alt="${a}" width="200" height="80" loading="lazy" decoding="async"></li>`).join('')}</ul></div></section>
<section class="ilt" id="iletisim"><div class="w">
<form id="form"><h2>Projenizi anlatın, WhatsApp’tan konuşalım</h2>
<fieldset><legend>Ne yaptırmak istiyorsunuz?</legend><div class="sec">${TUR.map(([i,a,m],n)=>`<label><input type="radio" name="tur" id="tur-${n}" value="${a}" data-m="${m}"${n?'':' checked'}><span>${ik(i)}${a}</span></label>`).join('')}</div></fieldset>
<div class="alan"><div><label class="t" for="m2">Yaklaşık büyüklük</label><output id="mo" for="m2">180 m²</output><input id="m2" type="range" min="40" max="600" step="10" value="180"></div><div class="kare" aria-hidden="true"><i id="kr"></i></div></div>
<a class="b bz" id="wa" target="_blank" rel="noopener" href="https://wa.me/${N.telefon[0].slice(1)}">WhatsApp’ta mesajı açın${OK}</a></form>
<div class="yan"><div>${N.telefon.map((t,i)=>`<a class="no" href="tel:${t}">${N.telefonYazi[i]}</a>`).join('')}</div>
<div><a class="ps" href="mailto:${N.eposta}">${N.eposta}</a></div>
<address>${N.sokak}<br>${N.ilce}, ${N.il}<br><a class="a" href="${N.harita}" target="_blank" rel="noopener">Haritada açın</a></address></div>
</div></section>
</main>
${alt()}
${buyut}
<script type="application/json" id="veri">${JSON.stringify(veri).replace(/</g,'\\u003c')}</script>
<script src="site.js" defer></script><script src="hero.js" defer></script>
</body></html>`;
yaz('index.html',ana);
for(const f of['site.js','hero.js'])copyFileSync('kaynak/'+f,join(CIK,f));
{
 // ---- proje sayfaları (eski adresler korunur)
 const K='../../';
 for(const p of P){const yol=`content/projects/${p.id}.html`,ac=p.metin.join(' ');
 yaz(yol,`${bas({baslik:`${p.ad}, ${p.yer} | ${N.ad}`,aciklama:kisalt(`${p.yer}, ${p.m2} m², ${p.yil}. ${ac}`),yol,og:p.id,kok:K,
  ek:`<link rel="preload" as="image" href="${K}img/p/${p.id}-1-1100.webp" imagesrcset="${setle(p,1,K)}" imagesizes="(max-width:1360px) 94vw, 1250px" fetchpriority="high">\n`,
  ld:[{'@type':'CreativeWork','@id':`${N.adres}/${yol}#proje`,name:p.ad,url:`${N.adres}/${yol}`,description:ac,dateCreated:String(p.yil),genre:p.tur,inLanguage:'tr-TR',image:p.g.map((g,i)=>({'@type':'ImageObject',contentUrl:`${N.adres}/img/p/${p.id}-${i+1}-1600.webp`,caption:g.alt})),locationCreated:{'@type':'Place',name:p.yer},creator:{'@type':'Organization','@id':N.adres+'/#ofis',name:N.ad,url:N.adres+'/'}},{'@type':'BreadcrumbList',itemListElement:[['Ana sayfa',N.adres+'/'],['Projeler',N.adres+'/#projeler'],[p.ad,`${N.adres}/${yol}`]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}]})}
${ust(K,'dolu ic')}<main id="icerik" class="ics"><nav class="w yl" aria-label="Sayfa yolu"><a href="${K}#projeler">Bütün projeler</a></nav>${detay(p,K,'h1')}</main>${alt(K)}${buyut}<script src="${K}site.js" defer></script></body></html>`)}
 // ---- eski sayfalardan yönlendirme
 for(const[f,h]of[['about','ofis'],['team','ekip'],['services','hizmetler'],['contact','iletisim'],['projects','projeler']])yaz(f+'.html',`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>${N.ad}</title><meta name="viewport" content="width=device-width"><link rel="canonical" href="${N.adres}/"><meta http-equiv="refresh" content="0;url=/#${h}"></head><body><a href="/#${h}">${N.ad}</a></body></html>`);
 yaz('404.html',`${bas({baslik:'Sayfa bulunamadı | '+N.ad,aciklama:'Aradığınız sayfa bulunamadı.',yol:'404.html',kok:'/',index:false})}${ust('/','dolu ic')}<main id="icerik" class="ics yok"><div class="w"><h1>Bu sayfa planda yok</h1><p>Adres değişmiş ya da yanlış yazılmış olabilir.</p><p><a class="b" href="/">Ana sayfaya dönün${OK}</a></p></div></main>${alt('/')}<script src="/site.js" defer></script></body></html>`);
 yaz('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n<url><loc>${N.adres}/</loc><lastmod>${bugun}</lastmod></url>\n${P.map(p=>`<url><loc>${N.adres}/content/projects/${p.id}.html</loc><lastmod>${bugun}</lastmod>${p.g.map((_,i)=>`<image:image><image:loc>${N.adres}/img/p/${p.id}-${i+1}-1600.webp</image:loc></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
 yaz('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${N.adres}/sitemap.xml\n`);yaz('.nojekyll','');
 yaz('site.webmanifest',JSON.stringify({name:N.ad,short_name:N.ad,start_url:'/',display:'browser',background_color:'#e8ebea',theme_color:'#e8ebea',lang:'tr',icons:[192,512].map(s=>({src:`/img/ikon-${s}.png`,sizes:`${s}x${s}`,type:'image/png'}))}));
 // ---- simge: logodaki M
 const svg=oku('icerik/marka/ikon.svg');copyFileSync('icerik/marka/ikon.svg',join(CIK,'img/ikon.svg'));for(const s of[180,192,512])await sharp(svg,{density:600}).resize(s,s).png().toFile(join(CIK,`img/ikon-${s}.png`));
 const p32=await sharp(svg,{density:300}).resize(32,32).png().toBuffer(),h=Buffer.alloc(22);h.writeUInt16LE(1,2);h.writeUInt16LE(1,4);h[6]=h[7]=32;h.writeUInt16LE(1,10);h.writeUInt16LE(32,12);h.writeUInt32LE(p32.length,14);h.writeUInt32LE(22,18);yaz('favicon.ico',Buffer.concat([h,p32]));
 await sharp('icerik/marka/logo-siyah.png').resize(600).flatten({background:'#fff'}).png().toFile(join(CIK,'img/logo.png'));
 if(existsSync('icerik/marka/og.jpg')){mkdirSync(join(CIK,'img/og'),{recursive:true});copyFileSync('icerik/marka/og.jpg',join(CIK,'img/og/mecra-proje.jpg'))}
}
console.log(`${P.length} proje, ${P.reduce((a,p)=>a+p.g.length,0)} görsel`);
