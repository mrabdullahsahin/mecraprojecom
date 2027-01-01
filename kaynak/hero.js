// Kaydırmaya bağlı hero: çizim > maket > yapı > gece. Tek görselin katmanları WebGL2 ile birleşir.
{
const hero=document.querySelector('.hero'),sahne=hero.querySelector('.sahne'),cv=document.getElementById('c'),ust=document.getElementById('ust');
const az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),yum=(a,b,x)=>{x=kis((x-a)/(b-a));return x*x*(3-2*x)};
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`;
const FS=`#version 300 es
precision highp float;out vec4 o;
uniform sampler2D gun,cizgi,derin,gok,maket,orgu,gece,loda,lfener,lust;uniform vec2 R;uniform vec4 K;uniform vec2 M;
uniform vec4 T;uniform float ta;uniform float ciz,mk,yp,gc,yn,itki,dp;
const float AS=2200./1332.;const vec3 KAG=vec3(.910,.922,.918),MUR=vec3(.137,.157,.169),JAL=vec3(.812,.227,.133);
float bl;vec3 al(sampler2D s,vec2 t){vec3 a=texture(s,t).rgb;if(bl>0.){vec3 b=vec3(0.);for(int i=-2;i<3;i++)b+=textureLod(s,vec2(clamp(t.x+float(i)*.11,.02,.98),t.y<.5?.001:.999),6.).rgb;a=mix(a,b*.2,bl);}return a;}
vec3 isikAl(sampler2D s,vec2 t,float k){return pow(al(s,t),vec3(2.2))*k;}
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float dogru(vec2 p,vec2 a,vec2 b){a/=vec2(1500.,908.);b/=vec2(1500.,908.);a.x*=AS;b.x*=AS;p.x*=AS;vec2 d=normalize(b-a);return abs(dot(p-a,vec2(-d.y,d.x)));}
void main(){
 vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 vec2 u=(px-K.xy)/K.zw;
 float dr=texture(derin,clamp(u,0.,1.)).r;
 vec2 v=u-(dr-.55)*(M+(u-vec2(.40,.62))*itki);
 vec2 t=clamp(v,.001,.999);
 // dikey ekran: gorselin ustu ve alti bulanik gok ve zeminle uzar
 float dik=step(R.x,R.y*.9);bl=dik*max(1.-smoothstep(0.,.075,v.y),smoothstep(.93,.995,v.y));
 float sk=texture(gok,t).r,ln=1.-texture(cizgi,t).r,ml=texture(maket,t).r;vec3 g=al(gun,t);
 vec2 kn=smoothstep(vec2(0.),vec2(.13,.10),v)*smoothstep(vec2(0.),vec2(.13,.06),1.-v);float ke=kn.x*kn.y;
 // cizim: cati tepesinden disari dogru
 float dd=length((v-vec2(.383,.085))*vec2(1.25,.95));
 float ac=1.-smoothstep(ciz-.10,ciz,dd+.05*h(floor(v*70.)));
 float yk=1.-v.y;
 vec2 tk=max(T.xy-px,px-T.zw);float tm=1.-ta*(1.-smoothstep(-6.*dp,46.*dp,max(tk.x,tk.y)));
 vec3 c=mix(KAG,MUR,ln*ac*ke*.92*mix(.12,1.,tm));
 float ip=1e3;
 ip=min(ip,dogru(v,vec2(575.,78.),vec2(68.,326.)));ip=min(ip,dogru(v,vec2(575.,78.),vec2(985.,265.)));
 ip=min(ip,dogru(v,vec2(572.,78.),vec2(572.,880.)));ip=min(ip,dogru(v,vec2(565.,882.),vec2(150.,740.)));
 ip=min(ip,dogru(v,vec2(565.,884.),vec2(1305.,786.)));ip=min(ip,dogru(v,vec2(617.,498.),vec2(937.,543.)));ip=min(ip,dogru(v,vec2(176.,550.),vec2(390.,520.)));
 float kal=K.w/1.;float ip2=1.-smoothstep(.35,1.15,ip*kal/dp);
 float ia=(1.-smoothstep(ciz*1.7-.3,ciz*1.7,dd))*(1.-smoothstep(.0,.6,mk));
 c=mix(c,JAL,ip2*ia*.60*mix(.0,1.,tm));
 // maket: zeminden yukari dokulur
 vec2 ot=vec2(t.x,clamp(t.y,.004,.996)/3.);vec3 og=vec3(texture(orgu,ot).r,texture(orgu,ot+vec2(0.,1./3.)).r,texture(orgu,ot+vec2(0.,2./3.)).r);
 float m1=smoothstep(0.,.045,mk*1.12-.05-og.r);
 vec3 mc=mix(vec3(.30,.345,.39),vec3(.992,.992,.984),smoothstep(.22,.97,ml));mc=mix(mc,KAG,sk);
 mc=mix(mc,MUR,ln*.24*(1.-sk));
 float kt=max(ke,smoothstep(0.,.08,yp));
 m1*=step(.0001,mk);c=mix(c,mix(KAG,mc,kt),m1);
 // yapi: cephe perspektifinde sira sira orulur (orgu haritasi: b esik, g derz)
 float dis=1.-smoothstep(.03,.05,og.r),yz=yp*mix(1.10,1.27,dis)-.04-og.b,y1=smoothstep(0.,mix(.022,.19,dis),yz),kenar=y1*(1.-smoothstep(.03,.15,yz))*(1.-smoothstep(.80,.98,yp))*(1.-dis);
 vec3 yc=mix(g,vec3(1.),kenar*.42);yc=mix(yc,JAL,kenar*og.g*.85);
 // gece
 float lu=dot(g,vec3(.3,.59,.11));
 
 // alacakaranlik: gunes diski bulanik mip ile kaybolur
 float ls=mix(lu,dot(textureLod(gun,t,6.).rgb,vec3(.3,.59,.11)),smoothstep(0.,.35,gc)*sk);
 vec3 ak=g*vec3(1.00,.76,.66)*.74;ak=mix(ak,mix(vec3(.93,.60,.44),vec3(.34,.38,.58),smoothstep(.62,.05,v.y))*(.62+.5*min(ls,.8)),sk*.94);
 vec3 n=mix(g,ak,smoothstep(0.,.50,gc));
 // gece: onceden hesaplanan mavi saat + oda oda yanan lambalar, dogrusal isikta toplanir
 float k1=smoothstep(.02,.22,yn),k2=smoothstep(.34,.48,yn),k3=smoothstep(.62,.80,yn);
 vec3 L=isikAl(gece,t,.5)+isikAl(loda,t,2.5)*k1+isikAl(lfener,t,6.)*k2+isikAl(lust,t,1.2)*k3;
 L*=1.55;L=mix(L,vec3(dot(L,vec3(.2126,.7152,.0722))),.06);L=clamp(L*(2.51*L+.03)/(L*(2.43*L+.59)+.14),0.,1.);
 L=mix(L*12.92,1.055*pow(L,vec3(1./2.4))-.055,step(.0031308,L));
 n=mix(n,L,smoothstep(.36,.96,gc));
 yc=mix(yc,n,step(.0001,gc));
 c=mix(c,yc,y1);
 // yazi icin zemin
 float pr=px.y/R.y;float kr=(1.-dik)*smoothstep(.45,1.,pr)*smoothstep(1.,.25,px.x/R.x*min(1.,R.x/R.y));
 c*=1.-(.68-.18*smoothstep(.4,1.,gc))*kr*smoothstep(.35,.9,yp)-.50*smoothstep(.18,0.,pr)*smoothstep(.52,.72,yp);
 c=mix(c,vec3(.051,.071,.106),dik*.94*smoothstep(.90,1.22,v.y)*y1);
 c+=(h(gl_FragCoord.xy*.731)-.5)/255.*1.6;o=vec4(c,1.);}`;
const yazilar=[...document.querySelectorAll('.safha')].map(e=>({e,a:+e.dataset.a,z:+e.dataset.z})),giris=document.querySelector('.giris'),jal=document.querySelector('.jalon'),dol=jal.querySelector('i'),dug=[...jal.querySelectorAll('button')];
let yuklu=0,gl=null;
let hazir=false,U={},basla=0,p=0,hp=0,mx=0,my=0,hx=0,hy=0,calis=false,gorunur=true;
const ADLAR={gun:'h-gun',cizgi:'h-cizgi',derin:'h-derinlik',gok:'h-gok',maket:'h-maket',orgu:'h-orgu',gece:'h-gece',loda:'h-loda',lfener:'h-lfener',lust:'h-lust'};
// Ekran kartı olmayan ya da WebGL2 açmayan cihazlar: aynı hikâye hazır görsellerle, yalnız opaklık ve transform
let yd=null;
function yedek(){if(yd)return;cv.remove();yd=document.createElement('div');yd.className='yd';yd.innerHTML='<i class="yc"></i><i class="ym"></i><i class="yg"></i><i class="yn"></i>';sahne.prepend(yd);const g0=document.createElement("div");g0.className="golge";yd.after(g0);yd.g=g0;hero.classList.add('yedek');
 const im=(i,a)=>new Promise(t=>{const g=new Image;g.onload=g.onerror=()=>{yd.children[i].style.backgroundImage=`url(img/${a}.webp)`;t();iste()};g.src=`img/${a}.webp`});
 yuklu=0;im(0,'y-cizgi').then(()=>{yuklu=Math.max(yuklu,1);iste()});const g=()=>{Promise.all([im(1,'y-maket'),im(2,'h-gun')]).then(()=>{yuklu=Math.max(yuklu,2);iste()});im(3,'y-gece').then(()=>{const t=()=>{if(yuklu>1){yuklu=3;iste()}else setTimeout(t,60)};t()})};if(scrollY>40)g();else['scroll','pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,g,{once:true,passive:true}));iste()}
function yedekCiz(){const K=kamera(p),[c,m,g,n]=yd.children;yd.style.transform=`translate(${K[0]}px,${K[1]}px) scale(${K[2]/1000})`;c.style.opacity=1-yum(.30,.42,p);m.style.opacity=yum(.18,.36,p);g.style.opacity=yum(.45,.58,p);n.style.opacity=yum(.70,.90,p);yd.g.style.opacity=var_()?yum(.5,.58,p):0;yd.classList.toggle('hz',var_())}
async function resim(ad){const y='img/'+ad+'.webp';
 try{const b=await(await fetch(y)).blob();return await createImageBitmap(b)}catch(e){return await new Promise((t,r)=>{const i=new Image;i.crossOrigin='anonymous';i.onload=()=>t(i);i.onerror=r;i.src=y})}}
function kur(tur,k){const s=gl.createShader(tur);gl.shaderSource(s,k);gl.compileShader(s);return s}
// Yükleme üç adım: önce çizim (ilk ekran), sonra maket ve gündüz, en son gece. Gelmeyen katmanın yerinde düz renk durur.
const ADIM=[['cizgi','derin'],['orgu','maket','gok','gun'],['gece','loda','lfener','lust']],BOS={cizgi:[255,255,255,255],maket:[240,240,240,255],gun:[232,235,234,255],gok:[0,0,0,255],gece:[90,90,110,255]};
let vardi=0;const doku={};
const nefes=()=>new Promise(t=>window.requestIdleCallback?requestIdleCallback(()=>t(),{timeout:300}):setTimeout(t,16));
async function yukle(ad){const b=await resim(ADLAR[ad]);await nefes();if(!gl||gl.isContextLost())return;const k=Object.keys(ADLAR).indexOf(ad);gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,doku[ad]);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);b.close?.();iste()}
async function adim(n){for(;vardi<=n&&vardi<ADIM.length;){const a=ADIM[vardi++];await Promise.all(a.map(yukle)).then(()=>{yuklu=Math.max(yuklu,ADIM.indexOf(a)+1);iste()},yedek)}}
async function hazirla(){
 try{gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!/[?&]gl=1/.test(location.search)})}catch(e){}
 if(!gl)return yedek();
 if(!/[?&]gl=1/.test(location.search)){const x=gl.getExtension('WEBGL_debug_renderer_info'),ad=x?gl.getParameter(x.UNMASKED_RENDERER_WEBGL):'';if(/swiftshader|llvmpipe|software|basic render/i.test(ad)){gl.getExtension('WEBGL_lose_context')?.loseContext();gl=null;return yedek()}}
 try{const pr=gl.createProgram(),sh=[kur(gl.VERTEX_SHADER,VS),kur(gl.FRAGMENT_SHADER,FS)];sh.forEach(x=>gl.attachShader(pr,x));gl.linkProgram(pr);
 const px=gl.getExtension('KHR_parallel_shader_compile');if(px)while(!gl.getProgramParameter(pr,px.COMPLETION_STATUS_KHR))await new Promise(t=>setTimeout(t,24));
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(sh.map(x=>gl.getShaderInfoLog(x)).join());gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 Object.keys(ADLAR).forEach((n,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,doku[n]=gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(BOS[n]||[0,0,0,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(gl.getUniformLocation(pr,n),i)});
 for(const n of['R','K','M','ciz','mk','yp','gc','yn','itki','dp','T','ta'])U[n]=gl.getUniformLocation(pr,n);
 const once=scrollY>40?2:0;await adim(once);hazir=true;basla=performance.now();cv.classList.add('hz');olc();iste();
 const gerisi=()=>adim(2);if(scrollY>40)gerisi();else{['scroll','pointerdown','pointermove','keydown','touchstart'].forEach(t=>addEventListener(t,gerisi,{once:true,passive:true}));setTimeout(gerisi,3500)}}catch(e){console.warn(e);yedek()}}
cv.addEventListener('webglcontextlost',e=>{if(yd)return;e.preventDefault();hazir=false;vardi=0});cv.addEventListener('webglcontextrestored',()=>hazirla());
let OLC=1,W=1,H=1,D=1,kutu=[0,0,0,0],jalUst=0,jalGizli=false;
function olc(){D=Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75)*OLC;W=sahne.clientWidth;H=sahne.clientHeight;cv.width=Math.round(W*D);cv.height=Math.round(H*D);kutu=[giris.offsetLeft,giris.offsetTop,giris.offsetLeft+giris.offsetWidth*(W<700?1:.86),giris.offsetTop+giris.offsetHeight];jalUst=jal.offsetTop-12;jalGizli=W/H<.9&&jalUst-kutu[3]<W*.6;oku();iste()}
function oku(){hp=kis(-hero.getBoundingClientRect().top/(hero.offsetHeight-H))}
function kamera(q){ // görselin ekrandaki yeri: x, y, en, boy
 const AS=2200/1332,dar=W/H<.9;
 const t=yum(.09,.42,q),s=yum(.42,1,q);
 if(dar){ // evin tamamı ekrana sığar: önce giriş yazısının altında, sonra menü ile çubuğun arasında durur
  const k=W*(1.16+.03*t+.04*s),h=k/AS,orta=(u,a)=>u+Math.max(-h*.05,(a-u-h)/2),y0=orta(kutu[3],jalGizli?H:jalUst),y1=orta(72,jalUst);
  return[W*.5-k*.45,y0+(y1-y0)*t,k,h]}
 const w0=Math.min(W*.86,H*1.30),h0=w0/AS;
 const a={x:Math.min(W-w0*.97,W*.62-w0*.40),y:H-h0*.985,w:w0};
 const w1=Math.max(W,H*AS)*1.03,fx=.44,b={x:kis(W*.5-w1*fx,W-w1,0),y:(H-w1/AS)*.62,w:w1};
 const w2=w1*1.17,c={x:kis(W*.5-w2*.43,W-w2,0),y:kis(H*.60-w2/AS*.60,H-w2/AS,0),w:w2};
 const m=(k)=>{const i=a[k]+(b[k]-a[k])*t;return i+(c[k]-b[k])*s};
 const w=m('w');return[m('x'),m('y'),w,w/AS]}
// Metin ve menü rengi, o aşamanın görseli gelmeden değişmez
const var_=()=>yuklu>=(p<.2?1:p<.74?2:3);
function arayuz(){
 if(p>=.42)arti.style.opacity=0;
 const g=1-yum(.07,.15,p);giris.style.opacity=g;giris.style.visibility=g>.01?'':'hidden';giris.style.transform=az?'':`translateY(${-(1-g)*40}px)`;
 for(const y of yazilar)y.e.classList.toggle('gor',p>y.a+.012&&p<y.z-.018&&var_());
 dol.style.clipPath=`inset(0 0 ${100-p*100}% 0)`;jal.classList.toggle('bz',p>(W/H<.9?.49:.55)&&var_());jal.classList.toggle('bas',jalGizli&&p<.1);
 const s=p<.27?0:p<.53?1:p<.84?2:3;dug.forEach((b,i)=>b.setAttribute('aria-current',i===s));
 const r=hero.getBoundingClientRect(),of=document.getElementById('ofis').getBoundingClientRect().bottom>80,cik=r.bottom<H-4;ust.classList.toggle('acik',of&&(cik||(p>.55&&var_())));ust.classList.toggle('kara',of&&cik);ust.classList.toggle('dolu',!of)}
let onceki=0,agir=0,kare=0;
function ciz(t){
 calis=false;
 // yavaş ekran kartı: önce çözünürlüğü düşür, yetmezse hafif sürüme geç
 if(hazir&&onceki&&t-onceki<400&&!/[?&]gl=1/.test(location.search)){kare++;if(t-onceki>55)agir++;if(kare>=24){if(agir>14){if(OLC>.6){OLC=.6;olc()}else{hazir=false;yedek()}}kare=agir=0}}onceki=t;if(!gorunur){arayuz();return}
 const k=az?1:.16;p+=(hp-p)*k;if(Math.abs(hp-p)<.0002)p=hp;mx+=(hx-mx)*.07;my+=(hy-my)*.07;
 const gir=az||yd||p>.12?1:kis((t-basla)/2600);arayuz();
 if(yd)yedekCiz();
 if(hazir){const e=1-Math.pow(1-gir,2.4),K=kamera(p);gl.viewport(0,0,cv.width,cv.height);
 gl.uniform2f(U.R,cv.width,cv.height);gl.uniform4f(U.K,K[0]*D,K[1]*D,K[2]*D,K[3]*D);gl.uniform1f(U.dp,D);gl.uniform4f(U.T,kutu[0]*D,kutu[1]*D,kutu[2]*D,kutu[3]*D);gl.uniform1f(U.ta,1-yum(.14,.20,p));
 const ge=yum(.2,.5,p);gl.uniform2f(U.M,az?0:mx*(.008+.002*ge),az?0:my*(.006+.001*ge));gl.uniform1f(U.itki,az?0:.03*yum(.40,1,p));
 gl.uniform1f(U.ciz,e*1.55);gl.uniform1f(U.mk,kis((p-.17)/.20));gl.uniform1f(U.yp,kis((p-.44)/.17));gl.uniform1f(U.gc,kis((p-.66)/.20));gl.uniform1f(U.yn,kis((p-.78)/.15));gl.drawArrays(gl.TRIANGLES,0,3)}
 if(p!==hp||gir<1||Math.abs(hx-mx)+Math.abs(hy-my)>.004)iste()}
function iste(){if(!calis){calis=true;requestAnimationFrame(ciz)}}
addEventListener('scroll',()=>{oku();iste()},{passive:true});let gen=innerWidth;addEventListener('resize',()=>{if(innerWidth!==gen||matchMedia('(hover:hover)').matches||Math.abs(sahne.clientHeight-H)>120){gen=innerWidth;olc()}});
new IntersectionObserver(e=>{gorunur=e[0].isIntersecting;iste()}).observe(sahne);
const arti=document.querySelector('.arti'),[dik,yat]=arti.children;
if(matchMedia('(hover:hover) and (pointer:fine)').matches){sahne.addEventListener('pointermove',e=>{const r=sahne.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;hx=x/r.width*2-1;hy=y/r.height*2-1;dik.style.transform=`translateX(${x}px)`;yat.style.transform=`translateY(${y}px)`;arti.style.opacity=p<.42?1:0;iste()});sahne.addEventListener('pointerleave',()=>{arti.style.opacity=0;hx=hy=0;iste()})}
dug.forEach(b=>b.addEventListener('click',()=>scrollTo({top:hero.offsetTop+b.dataset.p*(hero.offsetHeight-H),behavior:az?'auto':'smooth'})));
olc();p=hp;arayuz();const bas=()=>nefes().then(hazirla);document.readyState==='complete'?bas():addEventListener('load',bas,{once:true});
}
