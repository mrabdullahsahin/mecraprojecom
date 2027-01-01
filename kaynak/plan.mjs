// Örnek kat planı: mimari, statik ve elektrik katmanları (14 x 10 m)
export function planSvg(){
const m=44,c=[],P=(a)=>a.map(([x,y])=>`${x*m},${y*m}`).join(' ');
const duvar=(x1,y1,x2,y2,k=.24)=>x1===x2?`<rect x="${(x1-k/2)*m}" y="${(y1-k/2)*m}" width="${k*m}" height="${(y2-y1+k)*m}"/>`:`<rect x="${(x1-k/2)*m}" y="${(y1-k/2)*m}" width="${(x2-x1+k)*m}" height="${k*m}"/>`;
const pen=(x,y,l,d)=>d?`<path d="M${(x-.12)*m} ${y*m}v${l*m}M${x*m} ${y*m}v${l*m}M${(x+.12)*m} ${y*m}v${l*m}"/>`:`<path d="M${x*m} ${(y-.12)*m}h${l*m}M${x*m} ${y*m}h${l*m}M${x*m} ${(y+.12)*m}h${l*m}"/>`;
const kapi=(x,y,r,a,b)=>{const q=(t)=>[x+r*Math.cos(t*Math.PI/180),y+r*Math.sin(t*Math.PI/180)],A=q(a),B=q(b);return`<path d="M${x*m} ${y*m}L${A[0]*m} ${A[1]*m}A${r*m} ${r*m} 0 0 ${b>a?1:0} ${B[0]*m} ${B[1]*m}" class="r"/>`};
const kut=(x,y,w,h)=>`<rect x="${x*m}" y="${y*m}" width="${w*m}" height="${h*m}"/>`;
const mimari=`<g class="kat" data-k="mimari"><g fill="currentColor">${duvar(0,0,1.2,0)+duvar(3.8,0,6.6,0)+duvar(9.2,0,10.2,0)+duvar(12.4,0,14,0)+duvar(0,0,0,1.6)+duvar(0,3.6,0,10)+duvar(14,0,14,6)+duvar(14,8.6,14,10)+duvar(0,10,1.4,10)+duvar(4.6,10,7.2,10)+duvar(8.3,10,9.4,10)+duvar(12.6,10,14,10)+duvar(5,0,5,2.8,.14)+duvar(5,3.8,5,4.4,.14)+duvar(0,4.4,5,4.4,.14)+duvar(9,0,9,2.7,.14)+duvar(9,3.7,9,4.4,.14)+duvar(9,4.4,14,4.4,.14)+duvar(5,1.9,6.1,1.9,.14)+duvar(7,1.9,9,1.9,.14)}</g>
<g fill="none" stroke="currentColor" stroke-width="1.3">${pen(1.32,0,2.36)+pen(6.72,0,2.36)+pen(10.32,0,1.96)+pen(0,1.72,1.76,1)+pen(14,6.12,2.36,1)+pen(1.52,10,2.96)+pen(9.52,10,2.96)}
${kapi(5,2.8,1,180,90)+kapi(9,2.7,1,0,90)+kapi(6.1,1.9,.9,90,0)+kapi(7.32,10,.86,-90,0)}
${kut(.5,.4,2.1,1.7)+kut(.5,.4,.55,1.7)+kut(.62,.5,.32,.65)+kut(.62,1.35,.32,.65)+kut(3.2,3.75,1.5,.5)+kut(11.2,.9,2.5,1.9)+kut(13.2,.9,.5,1.9)+kut(9.3,3.7,1.8,.5)}
${kut(.6,5.4,.95,3.1)+kut(.6,5.4,.32,3.1)+kut(2.3,6.1,1.2,1.7)+kut(1.8,9.1,2.4,.42)}
<rect x="${5.9*m}" y="${6*m}" width="${2.3*m}" height="${1.1*m}"/>${[6.1,6.85,7.6].map(x=>kut(x,5.45,.42,.4)+kut(x,7.25,.42,.4)).join('')}
<path d="M${13.7*m} ${4.65*m}h${-4.2*m}v${.62*m}h${3.58*m}v${.7*m}h${.62*m}z"/><circle cx="${12.2*m}" cy="${4.96*m}" r="6"/><circle cx="${11.6*m}" cy="${4.96*m}" r="6"/>${kut(10,4.76,.75,.4)}
${kut(5.3,.35,.7,1.25)}<circle cx="${8.4*m}" cy="${.62*m}" r="9"/>
<path d="${Array.from({length:9},(_,i)=>`M${(10.2+i*.36)*m} ${7.3*m}v${1.15*m}`).join('')}M${10.2*m} ${7.3*m}h${2.88*m}v${1.15*m}h${-2.88*m}zM${10.4*m} ${7.875*m}h${2.4*m}l-7-4m7 4l-7 4"/></g></g>`;
const ax=[0,5,9,14],ay=[0,4.4,10];
const statik=`<g class="kat" data-k="statik"><g fill="none" stroke="currentColor" class="r" stroke-width="1.1"><g stroke-dasharray="16 4 3 4">${ax.map(x=>`<path class="r" d="M${x*m} ${-.55*m}V${10.5*m}"/>`).join('')+ay.map(y=>`<path class="r" d="M${-.55*m} ${y*m}H${14.5*m}"/>`).join('')}</g>${ax.map(x=>`<circle class="r" cx="${x*m}" cy="${-.82*m}" r="11.500"/>`).join('')+ay.map(y=>`<circle class="r" cx="${-.82*m}" cy="${y*m}" r="11.500"/>`).join('')}
<g stroke-dasharray="7 5">${ay.map(y=>`<path class="r" d="M0 ${(y-.16)*m}H${14*m}M0 ${(y+.16)*m}H${14*m}"/>`).join('')+ax.map(x=>`<path class="r" d="M${(x-.16)*m} 0V${10*m}M${(x+.16)*m} 0V${10*m}"/>`).join('')}</g>
${[[2.5,2.2],[7,3.1],[11.500,2.2],[2.5,7.2],[7,8.4],[11.500,6.6]].map(([x,y])=>`<path class="r" d="M${(x-1.3)*m} ${y*m}h${2.6*m}m-7 -4l7 4l-7 4M${x*m} ${(y-.9)*m}v${1.8*m}m-4 -7l4 7l4 -7"/>`).join('')}</g>
<g class="rf" fill="currentColor">${ax.flatMap(x=>ay.map(y=>`<rect class="rf" x="${(x-.26)*m}" y="${(y-.26)*m}" width="${.52*m}" height="${.52*m}"/>`)).join('')}</g><g font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">${ax.map((x,i)=>`<text x="${x*m}" y="${-.82*m+4.500}">${'ABCD'[i]}</text>`).join('')+ay.map((y,i)=>`<text x="${-.82*m}" y="${y*m+4.500}">${i+1}</text>`).join('')}</g></g>`;
const la=[[2.5,2.2],[7,1],[7,3.1],[11.500,2.2],[2.8,7],[7,6.55],[11.500,5.800],[11.500,8.900]],an=[[5.28,3.95],[6.05,2.2],[8.72,3.95],[9.28,3.85],[5.4,9.700],[8.5,9.7],[13.7,5.500],[8.9,9.7]];
const elektrik=`<g class="kat" data-k="elektrik"><g fill="none" stroke="currentColor" stroke-width="1.500">${la.map(([x,y],i)=>{const[a,b]=an[i],ox=(x+a)/2+(y-b)*.22,oy=(y+b)/2-(x-a)*.22;return`<path class="r" stroke-dasharray="6 4" d="M${x*m} ${y*m}Q${ox*m} ${oy*m} ${a*m} ${b*m}"/>`}).join('')}
<path class="r" stroke-width="2" d="M${8.7*m} ${9.55*m}V${4.85*m}H${.4*m}M${8.7*m} ${4.85*m}V${4.100*m}"/>
${la.map(([x,y])=>`<circle class="r" cx="${x*m}" cy="${y*m}" r="12" fill="#fff"/><path class="r" d="M${x*m-8.500} ${y*m-8.500}l17 17M${x*m+8.500} ${y*m-8.500}l-17 17"/>`).join('')}
${[[.12,2.9,0],[.12,6.900,0],[4.88,1,180],[13.88,3.4,180],[13.88,5.2,180],[9.12,1.200,0],[5.700,9.88,-90]].map(([x,y,r])=>`<g transform="translate(${x*m} ${y*m}) rotate(${r})"><path class="r" d="M0 0h7M7 -8v16M7 -8a8 8 0 0 1 0 16"/></g>`).join('')}</g>
<g class="rf" fill="currentColor">${an.map(([x,y])=>`<circle class="rf" cx="${x*m}" cy="${y*m}" r="4"/>`).join('')}<path class="rf" d="M${8.45*m} ${9.300*m}h${.95*m}v${.45*m}h${-.95*m}z"/></g></g>`;
return mimari+statik+elektrik}
