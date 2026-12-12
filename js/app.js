const img=(n,alt)=>`<img src="images/${n}.jpg" data-n="${n}" alt="${alt}" loading="lazy">`;
document.addEventListener('error',e=>{const t=e.target;if(t.dataset&&t.dataset.n&&!t.dataset.r){t.dataset.r=1;t.src=`https://images.unsplash.com/photo-${IDS[t.dataset.n]}?auto=format&fit=crop&q=80&w=1200`}},true);
const P=Object.fromEntries(Object.keys(IDS).map(k=>[k,k]));
const C=['AD CZ','Matte Finish','Micro Gold','Bridal','Chains & Necklaces','Long Harams','Earrings','Bangles & Bracelets'];
/* name, category index, photo, finish, occasion */
const D=[['Chandni Stone Set',0,P.stone,'American Diamond (CZ) look','Receptions and evening functions'],
['Devika Matte Set',1,P.set,'Matte gold-look','Festivals and family functions'],
['Meher Micro Gold Chain',2,P.gold,'Micro gold-look','Daily and office wear'],
['Kalyani Bridal Look',3,P.bride,'Traditional gold-look','Weddings'],
['Sitara Stone Bangles',7,P.zircon,'CZ stone look','Weddings and parties'],
['Tara Layered Necklaces',4,P.layer,'Gold-look','Festive wear'],
['Rajwada Long Haram',5,P.haar,'Kundan-style','Weddings and ceremonies'],
['Nila Jhumkas',6,P.jhumka,'Antique-look','Festivals and pujas'],
['Riya Bangle Edit',7,P.kada,'Gold-look','Weddings and festivals'],
['Anaya Bridal Ensemble',3,P.veil,'Gold-look','Wedding day'],
['Ira Earring and Stack',6,P.ear,'Oxidised-look','Casual and festive']];
let saved=[];try{saved=JSON.parse(localStorage.getItem('aaravi'))||[]}catch(e){}
const head=(t,s)=>`<h2>${t}</h2><p class="sub">${s}</p>`;
const go=(h,t)=>`<a class="btn" href="#${h}">${t} →</a>`;
const items=a=>`<div class="grid">${a.map(i=>`<a class="card glass" href="#product/${i}">${img(D[i][2],D[i][0])}<span>${D[i][0]} <em>→</em></span></a>`).join('')}</div>`;
const banner=(id,t,p,h,b,f='')=>`<section class="banner glass ${f}"><div class="pic">${img(id,t)}</div><div><h3>${t}</h3><p>${p}</p>${go(h,b)}</div></section>`;
const trio=a=>`<div class="trio">${a.map(([t,p])=>`<div class="glass"><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`;
const slides=[[P.bride,'Elegant <i>&amp;</i><br>Luxury','Remarkable jewellery for the modern woman','collections','Explore collections'],[P.pink,'The Bridal<br>Edit','Complete wedding looks, to buy or to rent','bridal','See bridal looks'],[P.smile,'Festive<br>Glow','Matte and micro gold finishes for every occasion','collections/1','View the look']];
let s=0,timer;
function slide(n){s=(n+3)%3;const [p,t,d,h,b]=slides[s];const e=document.getElementById('hero');if(!e)return;e.innerHTML=`<div class="ring"></div><div class="shot">${`${img(p,"Model wearing jewellery")}`}</div><div class="copy"><div>Premium imitation jewellery</div><h1>${t}</h1><p>${d}</p>${go(h,b)}</div><div class="pager">0${s+1} / 03 <button onclick="slide(s-1)" aria-label="Previous">←</button><button onclick="slide(s+1)" aria-label="Next">→</button></div>`}
const V={
home:()=>`<section class="hero" id="hero"></section>
<div class="cats glass">${[['Necklaces',4,P.set],['Earrings',6,P.jhumka],['Bangles',7,P.kada],['Chains',4,P.chain],['Bridal',3,P.veil],['All','',P.stone]].map(([n,c,p])=>`<a href="#collections/${c}"><i>${img(p,n)}</i>${n}</a>`).join('')}</div>
${head('<i>Our</i> Collections','Discover our range of jewellery')}
<div class="grid">${[[0,P.stone],[1,P.set],[3,P.red],[2,P.chain]].map(([c,p])=>`<a class="card glass" href="#collections/${c}">${img(p,C[c])}<span>${C[c]} Collection <em>→</em></span></a>`).join('')}</div>
${banner(P.down,'<i>Shine brighter</i><br>on your special day','Bridal jewellery and rental services','bridal','Know more')}
${head('Featured <i>Pieces</i>','Selections from across the store')}${items([6,8,5,4])}
${banner(P.set,'Matte and Micro Gold','Soft matte for traditional dressing. Bright micro gold for everyday wear.','collections/1','View finishes','flip')}
${banner(P.stall,'Retail and wholesale','Choose one piece for yourself or stock your shop. Ask us about bulk quantities.','contact','Make an enquiry')}
${head('Our <i>Story</i>','Jewellery should be enjoyed, not locked away. We bring together traditional and modern designs at approachable prices.')}<p class="sub">${go('about','Read more')}</p>
${head('Kind <i>Words</i>','Sample testimonials for this preview')}${trio([['“Matched my saree”','The finish looked lovely in our wedding photos. Sample bride'],['“Easy to wear daily”','Light, neat and simple to pair. Sample retail customer'],['“Good variety”','Plenty of designs to choose from for my shop. Sample wholesale buyer']])}
${trio([['◇ Careful finishing','Pieces chosen for detail and shine.'],['✦ Every occasion','Daily wear, festivals and weddings.'],['☏ Personal help','Guidance on matching, rental and bulk needs.']])}`,
collections:(c='')=>head('<i>The</i> Collections','Choose a category, or search by name')+`<input id="q" placeholder="Search jewellery" aria-label="Search jewellery"><div class="filters">${['All',...C].map((n,i)=>`<a class="btn ${String(i?i-1:'')===c?'on':''}" href="#collections/${i?i-1:''}">${n}</a>`).join('')}</div>`+C.map((n,k)=>c===''||c==='search'||c==k?`<section><h2>${n}</h2><p class="sub"></p>${items(D.map((d,i)=>i).filter(i=>D[i][1]==k))}</section>`:'').join(''),
product:i=>{const [n,c,p,f,o]=D[i]||D[0];i=D[i]?+i:0;const views=['','transform:scale(1.6)','transform:scale(2);transform-origin:50% 70%'];return`<div class="detail"><div><div class="main glass">${img(p,n).replace("<img",'<img id="big"')}</div><div class="thumbs">${views.map((x,k)=>`<button class="${k?'':'on'}" aria-label="View ${k+1}" data-z="${x}">${img(p,"View "+(k+1)).replace("<img",`<img style="${x}"`)}</button>`).join('')}</div></div>
<div><h1>${n}</h1><p>A ${C[c].toLowerCase()} design with a ${f.toLowerCase()} finish, styled to pair with traditional and contemporary outfits. This is imitation jewellery.</p><dl class="glass"><dt>Material and finish</dt><dd>${f}. Base material to be confirmed by the store.</dd><dt>Occasion</dt><dd>${o}</dd><dt>Care</dt><dd>Keep away from water and perfume. Wipe with a soft dry cloth and store separately in a closed pouch.</dd></dl><button class="btn" id="save" data-i="${i}">${saved.includes(i)?'♥ Saved':'♡ Save piece'}</button> ${go('contact','Enquire')}</div></div>${head('You may also <i>like</i>','Pieces that pair well')}${items([1,2,3,4].map(k=>(i+k)%D.length))}`},
saved:()=>head('Saved <i>Pieces</i>',saved.length?'Your shortlist on this device':'Nothing saved yet. Open a piece and tap Save.')+items(saved)+`<p class="sub">${go('collections','Browse collections')}</p>`,
bridal:()=>head('Bridal <i>&amp; Rental</i>','Necklace sets, long harams and matching earrings for the wedding day')+banner(P.sari,'The complete bridal look','Choker, long haram, earrings and bangles chosen together to suit your saree.','contact','Enquire about rental')+`<p class="sub"></p>`+items([3,5,9,7])+head('How <i>rental</i> works','Terms, deposit and availability are confirmed by the store')+trio([['1. Visit and choose','Bring your outfit or a photo and try complete sets.'],['2. Reserve your dates','Share the function date so we can check availability.'],['3. Wear and return','Return the set in the agreed time and condition.']])+banner(P.smile,'Traditional wedding jewellery','Available for retail purchase, rental or wholesale enquiry.','collections/3','See bridal pieces','flip'),
about:()=>head('About <i>Aaravi</i>','A love of jewellery, old designs and new')+banner(P.red,'Made for real occasions','We offer imitation jewellery for everyday dressing, festive days and weddings, from simple chains to full bridal sets.','collections','See the variety')+trio([['Tradition','Harams, jhumkas and bangles in familiar forms.'],['Today','Lighter CZ and micro gold designs for modern outfits.'],['Service','Retail, wholesale and rental under one roof.']]),
contact:()=>head('Contact <i>&amp; Visit</i>','All details below are placeholders')+trio([['Call or message','Phone: +91 00000 00000<br>Email: hello@example.com'],['Visit the store','Shop address goes here<br>Your city, PIN code'],['Opening hours','Monday to Saturday<br>Timings to be confirmed']])+trio(['Business','Wholesale','Rental'].map(t=>[t+' enquiry',`Copy a ready message and send it to the store.<br><br><button class="btn" data-msg="Hello Aaravi Jewels, I have a ${t.toLowerCase()} enquiry. Name:  Requirement:  Date: ">Copy message</button>`]))+banner(P.pink,'Plan your visit','Bring your outfit colour or photo for easier matching.','bridal','Bridal and rental')
};
function render(){const [r,a='']=location.hash.slice(1).split('/');const n=V[r]?r:'home';clearInterval(timer);app.innerHTML=V[n](a);
document.querySelectorAll('nav a,.bottom a').forEach(l=>l.classList.toggle('on',l.hash==='#'+n));nav.classList.remove('open');menu.setAttribute('aria-expanded',false);scrollTo(0,0);
if(n==='home'){slide(0);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>slide(s+1),6000)}
if(a==='search')q.focus()}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
app.addEventListener('input',e=>{if(e.target.id!=='q')return;const v=e.target.value.toLowerCase();app.querySelectorAll('section').forEach(x=>{let any=0;x.querySelectorAll('.card').forEach(c=>{const m=(c.textContent+x.querySelector('h2').textContent).toLowerCase().includes(v);c.hidden=!m;c.style.display=m?'':'none';any+=m});x.hidden=!any})});
app.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
if(t.dataset.z!==undefined){big.style.cssText=t.dataset.z;t.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===t))}
if(t.id==='save'){const i=+t.dataset.i;saved=saved.includes(i)?saved.filter(x=>x!==i):[...saved,i];try{localStorage.setItem('aaravi',JSON.stringify(saved))}catch(e){}t.textContent=saved.includes(i)?'♥ Saved':'♡ Save piece'}
if(t.dataset.msg){navigator.clipboard?.writeText(t.dataset.msg).then(()=>t.textContent='Message copied',()=>prompt('Copy this message',t.dataset.msg))}});
addEventListener('hashchange',render);render();
