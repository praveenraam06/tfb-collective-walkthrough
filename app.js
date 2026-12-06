{
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const ic=(n,w=22)=>`<svg width="${w}" height="${w}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- chapter navigation ---------- */
const secs=$$('main section[data-name]');
$('#chapters').innerHTML=secs.map(s=>`<a href="#${s.id}" data-id="${s.id}">${s.dataset.name}</a>`).join('');
let cur=0;
const nav=$('#chapters');
const setOn=i=>{if(i<0)return;cur=i;$$('#chapters a').forEach((a,j)=>{a.classList.toggle('on',j===i);if(j===i){const l=a.offsetLeft-nav.offsetLeft,r=l+a.offsetWidth;if(l<nav.scrollLeft||r>nav.scrollLeft+nav.clientWidth)nav.scrollTo({left:Math.max(0,l-nav.clientWidth/2+a.offsetWidth/2)})}})};
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)setOn(secs.indexOf(e.target))})},{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>io.observe(s));
const go=d=>{const i=Math.max(0,Math.min(secs.length-1,cur+d));secs[i].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'','#'+secs[i].id)};
$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(e.key==='ArrowRight'){go(1);e.preventDefault()}if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}});
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>t.scrollIntoView(),60)}

/* ---------- cover kolam ---------- */
{const s=$('#kolam');const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W)return;const cx=W/2,cy=H*.46,g=Math.min(W,H)/9;let o='';
 o+=`<circle cx="${cx}" cy="${cy}" r="${g*3.9}" fill="none" stroke="#9C7A3C" stroke-opacity=".35"/>`;
 o+=`<circle cx="${cx}" cy="${cy}" r="${g*4.3}" fill="none" stroke="#9C7A3C" stroke-opacity=".18" stroke-dasharray="2 6"/>`;
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){if(Math.abs(i)+Math.abs(j)>3)continue;const x=cx+(i-j)*g*.72,y=cy+(i+j)*g*.72;
  o+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#9C7A3C" fill-opacity=".85"/>`;
  if(Math.abs(i)+Math.abs(j)<3)o+=`<rect x="${x-g*.5}" y="${y-g*.5}" width="${g}" height="${g}" rx="${g*.42}" transform="rotate(45 ${x} ${y})" fill="none" stroke="#9C7A3C" stroke-opacity=".5" stroke-width="1.2"/>`}
 for(let k=0;k<8;k++){const a=k*Math.PI/4,r=g*3.9;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;o+=`<circle cx="${x}" cy="${y}" r="${g*.32}" fill="none" stroke="#A9532F" stroke-opacity=".45"/>`}
 s.innerHTML=o};const ro1=new ResizeObserver(draw);ro1.observe(s)}

/* ---------- why ---------- */
const why=[
 ['Customers buy, enjoy, and rarely leave a review.','A steady flow of honest, disclosed reviews from members invited at the right moment.'],
 ['New visitors need credible social proof before a first order.','Real photos, videos and stories from people like them on every product page.'],
 ['Paid ads are a cost we pay again every single month.','Referrals, word of mouth and member content that keep working after they’re made.'],
 ['A consistent social presence takes effort we can’t always give.','Creators and members producing a steady stream of authentic content with us.'],
 ['We guess at what customers prefer and why they hesitate.','Quick digital assignments that tell us, in days, what works and what doesn’t.'],
 ['Relationships end at the delivery doorstep.','Events, walks and WhatsApp conversations that continue between orders.'],
 ['Future ventures would launch to strangers.','Coffee, kitchen and café open to a community that is already waiting.']];
$('#beforeList').innerHTML=why.map((w,i)=>`<li data-i="${i}"><span class="n">${i+1}</span><span>${w[0]}</span></li>`).join('');
$('#afterList').innerHTML=why.map((w,i)=>`<li data-i="${i}"><span class="n">${i+1}</span><span>${w[1]}</span></li>`).join('');
$('#shift').addEventListener('mouseover',e=>{const li=e.target.closest('li');$$('#shift li').forEach(l=>l.classList.toggle('hl',!!li&&l.dataset.i===li.dataset.i))});
$('#shift').addEventListener('mouseleave',()=>$$('#shift li').forEach(l=>l.classList.remove('hl')));

/* ---------- ecosystem ---------- */
const pillars=[
 {n:'Website reviews',i:'star',c:'Social proof',why:'Honest reviews, photos and videos from genuine buyers on every product page.',m:'A simple, timely invitation and a small disclosed credit for eligible reviews.',b:'Higher conversion from first-time visitors; fewer “is it good?” questions.',k:'Reviews per product, photo share'},
 {n:'Google visibility',i:'pin',c:'Local trust',why:'An independent public picture of the brand when people search for us.',m:'A neutral, optional way to share their experience. No incentives of any kind.',b:'Stronger local search presence ahead of kitchen and café.',k:'Independent Google reviews'},
 {n:'Customer loyalty',i:'heart',c:'Retention',why:'Belonging gives people a reason to come back beyond a discount.',m:'Recognition, milestones and credit that rewards participation.',b:'Repeat purchase rate and longer customer lifetime.',k:'Repeat rate, 90-day return'},
 {n:'Product discovery',i:'compass',c:'Range growth',why:'Introduce rare Karnataka pickles and new launches to the right people.',m:'Full-sized tastings and first access to new products.',b:'Faster adoption of new SKUs; less guesswork on what to stock.',k:'New-product trial rate'},
 {n:'Consumer intelligence',i:'chart',c:'Insight',why:'Structured research on the whole experience, from website to doorstep.',m:'Insider assignments with an honorarium for the work.',b:'Clear evidence on pricing, packaging and purchase barriers.',k:'Research responses, issues found'},
 {n:'Digital assignments',i:'tap',c:'Fast feedback',why:'Three-minute tasks that answer one marketing question at a time.',m:'Quick, interesting choices and ₹10–25 credit.',b:'Better ads and offers before spending on them.',k:'Responses per assignment'},
 {n:'Instagram collabs',i:'camera',c:'Content',why:'Creators and members telling our story in their own voice.',m:'Products, briefs, credit and a platform for their work.',b:'A steady flow of authentic content and reach.',k:'Collaborations, saves, shares'},
 {n:'Offline meetups',i:'people',c:'Relationships',why:'Tastings, workshops and lunches where members meet us and each other.',m:'Real-world experiences and a sense of belonging.',b:'Deep loyalty, organic content and a live testbed for food concepts.',k:'Attendance, repeat attendees'},
 {n:'Referrals',i:'gift',c:'Acquisition',why:'Members bringing friends who share their taste.',m:'Recognition and a thank-you when a friend orders.',b:'Lower cost per new customer than paid ads.',k:'Referred first orders'},
 {n:'Wellness & lifestyle',i:'leaf',c:'Better living',why:'TFB Thrive walks and Know Your Food sessions.',m:'Activities that fit an everyday healthy routine.',b:'A brand that stands for living well, not just eating well.',k:'Thrive participation'}];
{const m=$('#ecomap');const N=pillars.length;
 m.insertAdjacentHTML('beforeend',pillars.map((p,k)=>{const a=-Math.PI/2+k*2*Math.PI/N;const x=50+Math.cos(a)*40,y=50+Math.sin(a)*40;return `<button class="node" style="left:${x}%;top:${y}%" data-k="${k}" aria-label="${p.n}"><i>${ic(p.i)}</i>${p.n}</button>`}).join(''));
 const ls=$('#ecolines');const dl=()=>{const W=ls.clientWidth,H=ls.clientHeight;let o=`<circle cx="${W/2}" cy="${H/2}" r="${W*.4}" fill="none" stroke="var(--line)" stroke-dasharray="3 6"/>`;
  pillars.forEach((p,k)=>{const a=-Math.PI/2+k*2*Math.PI/N;o+=`<line x1="${W/2+Math.cos(a)*W*.16}" y1="${H/2+Math.sin(a)*H*.16}" x2="${W/2+Math.cos(a)*W*.32}" y2="${H/2+Math.sin(a)*H*.32}" stroke="var(--gold)" stroke-opacity=".55" class="el" data-k="${k}"/>`});ls.innerHTML=o};
 const ro2=new ResizeObserver(dl);ro2.observe(ls);
 const show=k=>{const p=pillars[k];$$('.node').forEach(n=>n.classList.toggle('on',+n.dataset.k===k));
  const d=$('#ecodetail');d.classList.remove('swap');void d.offsetWidth;d.classList.add('swap');
  d.innerHTML=`<div class="cat">${p.c}</div><h3>${p.n}</h3><p class="why">${p.why}</p><dl><dt>For members</dt><dd>${p.m}</dd><dt>For the brand</dt><dd>${p.b}</dd><dt>We measure</dt><dd>${p.k}</dd></dl>`};
 m.addEventListener('click',e=>{const b=e.target.closest('.node');if(b)show(+b.dataset.k)});show(0)}

/* ---------- membership ---------- */
const tiers=[
 {n:'TFB Members',how:'Open to all',c:'#5D6438',f:'var(--olive-f)',i:'heart',pitch:'For existing customers and food enthusiasts. The front door of the Collective.',
  ben:['Community membership','Digital assignments','Eligible product review rewards','Loyalty benefits','Event invitations','Community challenges'],
  ex:'Cut Mango Pickle, an honest review',steps:[['Buys Cut Mango Pickle','A regular order from the website.'],['Receives a review invitation','About ten days after delivery, once the jar is open.'],['Writes an honest review','Their own words and rating, whatever it is.'],['Earns ₹25 store credit','For an eligible website review, disclosed on the page.']],fine:'Credit is for writing an eligible review, never for a positive one.'},
 {n:'TFB Tasters',how:'By application',c:'#A9532F',f:'var(--terra-f)',i:'jar',pitch:'A product discovery programme for curious eaters who will give careful, private feedback.',
  ben:['Complimentary full-sized 250g products','Product-specific tasting credits','Exclusive tasting assignments','Product discovery opportunities','Community recognition'],
  ex:'Experiencing Cut Mango Pickle',steps:[['Selected for a tasting','Receives ₹220 tasting credit plus free shipping.'],['Places the order','Uses the credit on Cut Mango Pickle, 250g.'],['Lives with it for 7–10 days','With rice, curd rice, rotis; the way it’s meant to be eaten.'],['Completes private feedback','Taste, texture, oil, salt, heat, packaging, value.'],['Separately invited to review','A public review is optional and independent.']],fine:'Tasting orders funded by credit are not assumed to qualify for a Verified Buyer badge.'},
 {n:'TFB Insiders',how:'Invitation only',c:'#6B1E2A',f:'var(--rose-f)',i:'chart',pitch:'A consumer intelligence panel that studies the whole Flavor Bag experience in depth.',
  ben:['Complimentary products','Detailed research assignments','₹100–₹150 research honorariums for selected assignments','Exclusive digital research','Early access to upcoming initiatives','Recognition within the community'],
  ex:'Evaluating the complete experience',steps:[['Receives a full-sized product','Chosen for the research question at hand.'],['Shops as a real customer','Website navigation, product pages, ordering.'],['Records the experience','Packaging, delivery, taste, perception, pricing.'],['Submits the research','Including honest purchase intent.'],['Receives the honorarium','For completing the work, whatever their opinion.']],fine:'Payment is for completing the private assignment, regardless of opinion or whether they publish a review.'},
 {n:'TFB Creators',how:'Parallel programme',c:'#9C7A3C',f:'var(--gold-f)',i:'camera',pitch:'For people who photograph, cook, film and tell stories. Explored in depth in a separate presentation.',
  ben:['Photography and cooking content','UGC for our website and ads','Instagram collaborations','Brand storytelling','Creator recognition and briefs'],
  ex:'A creator collaboration',steps:[['Joins the Creator panel','Shares their portfolio and style.'],['Picks a brief','A recipe, a ritual, a product story.'],['Creates and shares','In their own voice, clearly disclosed as a collaboration.'],['Earns credit and recognition','Featured on our channels with credit.']],fine:'A separate deck covers Creator terms, rates and usage rights.'}];
const drawTier=k=>{const t=tiers[k];$$('.tier').forEach((b,j)=>{b.classList.toggle('on',j===k);b.setAttribute('aria-selected',j===k)});
 const p=$('#tierpanel');p.style.setProperty('--tc',t.c);p.style.setProperty('--tf',t.f);p.classList.remove('swap');void p.offsetWidth;p.classList.add('swap');
 p.innerHTML=`<div class="l"><h3>${t.n}</h3><p class="pitch">${t.pitch}</p><ul>${t.ben.map(b=>`<li>${ic('check',18)}<span>${b}</span></li>`).join('')}</ul></div>
 <div class="r"><div class="kicker" style="color:${t.c}">Example: ${t.ex}</div><div class="story">${t.steps.map((s,i)=>`<div class="st"><div class="dot">${i+1}</div><div><b>${s[0]}</b><span>${s[1]}</span></div></div>`).join('')}</div><div class="fine">${t.fine}</div></div>`};
$('#tiers').innerHTML=tiers.map((t,k)=>`<button class="tier" role="tab" style="--tc:${t.c};--tf:${t.f}" data-k="${k}"><div class="sw" style="background:${t.f};color:${t.c}">${ic(t.i)}</div><span class="tw">${t.how}</span><h3 style="color:${t.c}">${t.n}</h3></button>`).join('');
$('#tiers').addEventListener('click',e=>{const b=e.target.closest('.tier');if(b)drawTier(+b.dataset.k)});drawTier(0);

/* ---------- journeys ---------- */
const stepsJ=['Discover the Collective','Register','Complete profile','Explore assignments','Apply','Get selected','Experience or take part','Submit deliverables','Receive eligible rewards','Earn recognition','Return for more'];
const personas=[
 {n:'Regular customer',who:'Ravi, 38, Indiranagar',d:'Orders pickles every month. Wants good food and a small thank-you, not homework.',on:[0,1,2,3,6,7,8,9,10],
  m:{0:'Sees a card in his order box: “You’re already one of us.”',3:'Finds a 3-minute ad comparison while waiting for coffee.',6:'Writes a review of the Midi Mango he bought.',8:'₹25 credit lands for his eligible website review.',10:'Uses the credit on his next order.'}},
 {n:'Product taster',who:'Divya, 31, HSR Layout',d:'A curious cook who loves rare regional pickles and gives careful feedback.',on:[0,1,2,3,4,5,6,7,8,9,10],
  m:{4:'Applies for the Makali Beru tasting, sharing how she eats pickle.',5:'Selected with ₹220 tasting credit and free shipping.',6:'Ten days of meals with the jar; notes on oil, salt and tang.',7:'Submits private feedback. Separately invited to a public review, if she wishes.',9:'Earns the Flavor Explorer badge.'}},
 {n:'Insider',who:'Suresh, 52, Malleswaram',d:'Thoughtful, opinionated, invited for his eye for detail.',on:[0,1,2,3,4,5,6,7,8,9,10],
  m:{5:'Invited to evaluate the full shopping experience.',6:'Shops like a customer: browsing, checkout, delivery, unboxing.',7:'Submits a detailed report including honest purchase intent.',8:'Receives a ₹150 research honorarium for completing it.',9:'Earns Kitchen Insider recognition.'}},
 {n:'Content creator',who:'Nikhita, 27, Koramangala',d:'Shoots food reels and wants brands with real stories.',on:[0,1,2,3,4,5,6,7,8,9,10],
  m:{3:'Browses creator briefs alongside regular assignments.',4:'Applies with three recent reels.',6:'Cooks a curd rice and pickle ritual on camera.',7:'Delivers a disclosed collaboration post and raw clips.',9:'Earns the Flavor Creator badge.'}},
 {n:'Events only',who:'Lakshmi, 61, Jayanagar',d:'Doesn’t want tasks or content. Loves good company and filter coffee.',on:[0,1,2,6,9,10],
  m:{0:'Hears about Filter Coffee Conversations on the Unbagged WhatsApp group.',2:'Ticks “events only”. No assignment notifications.',6:'Attends the pickle tasting with a friend.',9:'Reaches the three-event milestone.',10:'Back next month for the cooking workshop.'}}];
const defaultMoment=['Finds us through an order, a friend, Instagram or WhatsApp.','Signs up in under a minute with a phone number.','Shares tastes, neighbourhood and what they’d like to do.','Browses the assignment board and upcoming events.','Applies for what interests them; a short note, not a form.','We match people to opportunities and confirm by WhatsApp.','Tastes, judges, creates or attends.','Shares feedback, answers or content in the app.','Eligible store credit or honorarium is added.','Points, badges and milestones mark their contribution.','New opportunities arrive based on what they enjoyed.'];
let pj=0,sj=0;
const drawJ=()=>{const P=personas[pj];if(!P.on.includes(sj))sj=P.on[0];
 $$('.pill').forEach((b,j)=>{b.classList.toggle('on',j===pj);b.setAttribute('aria-selected',j===pj)});
 $('#path').innerHTML=stepsJ.map((s,i)=>`<button class="stop ${P.on.includes(i)?'act':'skip'} ${i===sj?'sel':''}" data-i="${i}" ${P.on.includes(i)?'':'disabled'} aria-label="${s}${P.on.includes(i)?'':' (skipped)'}"><span class="c">${i+1}</span><span class="t">${s}</span></button>`).join('');
 const idx=P.on.indexOf(sj);
 const c=$('#jcard');c.classList.remove('swap');void c.offsetWidth;c.classList.add('swap');
 c.innerHTML=`<div class="who"><div class="kicker">${esc(P.n)}</div><h3>${P.who}</h3><p>${P.d}</p><p class="route"><b>${P.on.length} of 11 steps.</b> ${P.on.length<11?'Skips: '+stepsJ.filter((s,i)=>!P.on.includes(i)).join(', ')+'.':'Takes the full route.'}</p></div>
 <div class="step"><div class="sn">Step ${sj+1} of 11</div><h4>${stepsJ[sj]}</h4><p class="moment">${P.m[sj]||defaultMoment[sj]}</p>
 <div class="ctr"><button class="btn ghost" id="jprev" ${idx===0?'disabled':''}>${ic('left',18)} Back</button><button class="btn" id="jnext" ${idx===P.on.length-1?'disabled':''}>Next step ${ic('right',18)}</button></div></div>`;
 $('#jprev').onclick=()=>{sj=P.on[idx-1];drawJ()};$('#jnext').onclick=()=>{sj=P.on[idx+1];drawJ()}};
$('#personas').innerHTML=personas.map((p,j)=>`<button class="pill" role="tab" data-j="${j}">${p.n}</button>`).join('');
$('#personas').addEventListener('click',e=>{const b=e.target.closest('.pill');if(b){pj=+b.dataset.j;sj=0;drawJ()}});
$('#path').addEventListener('click',e=>{const b=e.target.closest('.stop');if(b&&!b.disabled){sj=+b.dataset.i;drawJ()}});
drawJ();

/* ---------- marketplace ---------- */
const cats={tasting:['Product tasting','#A9532F','var(--terra-f)'],digital:['Digital','#5D6438','var(--olive-f)'],research:['Consumer research','#6B1E2A','var(--rose-f)'],community:['Community','#9C7A3C','var(--gold-f)'],creator:['Creator','#4A6670','#DDE6E6']};
const asg=[
 {c:'tasting',t:'Discover Makali Beru Pickle',b:['Complimentary full-sized 250g product','10-day tasting experience','Private product feedback','Optional independent public review'],el:'Tasters',dl:'Apply by 18 Jan',sl:[8,12],rw:'Free 250g jar',st:'open'},
 {c:'digital',t:'Choose our next Instagram advertisement',b:['Compare three advertising concepts','Three-minute activity'],el:'All members',dl:'Closes 12 Jan',sl:[64,100],rw:'₹15 credit',st:'done'},
 {c:'digital',t:'Build your ideal ₹699 shopping cart',b:['Choose products you would purchase together','Tell us what makes it a good gift or a good month'],el:'All members',dl:'Closes 15 Jan',sl:[41,150],rw:'₹10 credit',st:'open'},
 {c:'research',t:'Evaluate the complete TFB shopping experience',b:['Website, product discovery, checkout and delivery','Detailed private report'],el:'Insiders',dl:'Invite by 20 Jan',sl:[3,10],rw:'₹150 honorarium',st:'prog'},
 {c:'community',t:'The Great South Indian Pickle Tasting',b:['Bengaluru offline event','Twelve pickles, three regions','Limited seats'],el:'All members',dl:'Sat 25 Jan',sl:[22,30],rw:'+150 Points',st:'open'},
 {c:'digital',t:'Jars or refill pouches?',b:['Compare two packaging formats','Tell us what you’d buy again'],el:'All members',dl:'Closes 22 Jan',sl:[18,100],rw:'₹10 credit',st:'open'},
 {c:'creator',t:'Curd rice, the way home makes it',b:['One reel or carousel','Disclosed collaboration','Product provided'],el:'Creators',dl:'Apply by 24 Jan',sl:[2,5],rw:'Product + credit',st:'open'},
 {c:'tasting',t:'First taste: Puliyogare Gojju',b:['Complimentary 250g product','7-day tasting','Private feedback'],el:'Tasters',dl:'Closed 5 Jan',sl:[10,10],rw:'Free 250g jar',st:'full'}];
const stLabel={open:['Open','stat'],done:['Completed','stat done'],prog:['In progress','stat prog'],full:['Filled','stat']};
let flt='all';
const drawM=()=>{$('#filters').innerHTML=[['all','All'],...Object.entries(cats).map(([k,v])=>[k,v[0]])].map(([k,l])=>`<button data-f="${k}" class="${k===flt?'on':''}">${l}</button>`).join('');
 $('#agrid').innerHTML=asg.filter(a=>flt==='all'||a.c===flt).map((a,k)=>{const C=cats[a.c];const [l,cl]=stLabel[a.st];const left=a.sl[1]-a.sl[0];
 const btn=a.st==='done'?`<button class="btn ghost" disabled>${ic('check',16)} Done</button>`:a.st==='prog'?`<button class="btn ghost">Continue</button>`:a.st==='full'?`<button class="btn ghost" disabled>Filled</button>`:`<button class="btn" data-apply>${a.el==='All members'&&a.c!=='community'?'Start':'Apply'}</button>`;
 return `<article class="acard" style="--cc:${C[1]};--cf:${C[2]}"><div class="top"><span class="tagc">${C[0]}</span><span class="${cl}">${l}</span></div><h3>${a.t}</h3><ul>${a.b.map(x=>`<li>${x}</li>`).join('')}</ul>
 <div class="facts"><div><span>Eligibility</span><b>${a.el}</b></div><div><span>Deadline</span><b>${a.dl}</b></div><div style="grid-column:1/-1"><span>${left>0?left+' of '+a.sl[1]+' places left':'All '+a.sl[1]+' places taken'}</span><div class="slots"><i style="width:${a.sl[0]/a.sl[1]*100}%"></i></div></div></div>
 <div class="reward"><b>${a.rw}</b>${btn}</div></article>`}).join('')};
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(b){flt=b.dataset.f;drawM()}});
$('#agrid').addEventListener('click',e=>{const b=e.target.closest('[data-apply]');if(b){b.outerHTML=`<button class="btn ghost" disabled>${ic('check',16)} Applied</button>`}});
drawM();

/* ---------- digital assignment demo ---------- */
const ads=[{img:'img/ad_a.webp',n:'A',t:'The excuse slip'},{img:'img/ad_b.webp',n:'B',t:'One for everyone'},{img:'img/ad_c.webp',n:'C',t:'Half-price jar'}];
const reasons=['Stops my scroll','Easy to understand','Looks premium','Feels like home','Clear offer','Makes me want to gift it'];
const base={A:38,B:27,C:35};
let pick=null,rs=new Set(),txt='',stage=0;
const drawT=()=>{const t=$('#task');
 if(stage===2){const tot={...base};tot[pick]++;const sum=tot.A+tot.B+tot.C;
  t.innerHTML=`<div class="thanks swap"><h3>Thank you, Ananya.</h3><p style="color:var(--soft)">Your choice is in. Here is how 101 members have voted so far (sample).</p>
  <div class="earn"><div><b>₹15</b><span>Store credit added</span></div><div><b>+40</b><span>TFB Points</span></div></div>
  <div class="tally">${ads.map(a=>`<div class="row ${a.n===pick?'me':''}"><span>${a.n}. ${a.t}${a.n===pick?' (you)':''}</span><div class="bar2"><i style="width:${tot[a.n]/sum*100}%"></i></div><b>${Math.round(tot[a.n]/sum*100)}%</b></div>`).join('')}</div>
  <p class="note">The top reason members gave this round: “${esc([...rs][0]||'Clear offer')}”.</p><div style="margin-top:20px"><button class="btn ghost" id="treset">Try again</button></div></div>`;
  $('#treset').onclick=()=>{pick=null;rs=new Set();txt='';stage=0;drawT()};return}
 t.innerHTML=`<div class="th"><div><b>Choose our next Instagram advertisement</b><br><small>Digital assignment · about 3 minutes · ₹15 store credit</small></div><div class="steps3"><i class="on"></i><i class="${stage>=1?'on':''}"></i><i></i></div></div>
 <div class="tb">${stage===0?`<p class="q">Which of these would make you stop scrolling?</p>
  <div class="ads">${ads.map(a=>`<button class="ad ${pick===a.n?'on':''}" data-n="${a.n}" aria-pressed="${pick===a.n}"><img src="${a.img}" alt="Ad concept ${a.n}: ${a.t}" loading="lazy"><span><b>${a.n}.</b> ${a.t}</span></button>`).join('')}</div>`
 :`<p class="q">Why did concept ${pick} win you over?</p><div style="display:flex;gap:14px;align-items:center"><img src="${ads.find(a=>a.n===pick).img}" alt="" style="width:84px;border:1px solid var(--line)"><div style="color:var(--soft);font-size:15px">Pick any that apply, then add a line in your own words. Honest answers help most, including what you didn’t like.</div></div>
  <div class="reasons">${reasons.map(r=>`<button data-r="${r}" class="${rs.has(r)?'on':''}" aria-pressed="${rs.has(r)}">${r}</button>`).join('')}</div>
  <label for="whytext">In one sentence, what made you choose it?</label><textarea id="whytext" placeholder="The slip made me smile; it feels like something my family would say.">${esc(txt)}</textarea>`}</div>
 <div class="tf"><small>${stage===0?(pick?'Concept '+pick+' selected':'Tap a concept to choose it'):'Your answer stays private to The Flavor Bag'}</small>
 <div style="display:flex;gap:8px">${stage===1?`<button class="btn ghost" id="tback">Back</button>`:''}<button class="btn" id="tgo" ${stage===0&&!pick?'disabled':''}>${stage===0?'Continue':'Submit answer'}</button></div></div>`;
 $('#tgo').onclick=()=>{if(stage===1){const w=$('#whytext');txt=w?w.value:''}stage++;drawT()};
 if($('#tback'))$('#tback').onclick=()=>{txt=$('#whytext').value;stage=0;drawT()};
 if($('#whytext'))$('#whytext').oninput=e=>{txt=e.target.value}};
$('#task').addEventListener('click',e=>{const a=e.target.closest('.ad');if(a){pick=a.dataset.n;drawT();return}
 const r=e.target.closest('[data-r]');if(r){const w=$('#whytext');if(w)txt=w.value;rs.has(r.dataset.r)?rs.delete(r.dataset.r):rs.add(r.dataset.r);drawT()}});
drawT();
$('#types').innerHTML=['Choose packaging designs','Evaluate product photography','Compare promotional offers','Review our homepage','Tell us what stops a purchase','Assess gift hamper concepts','Jars vs refill pouches','Judge WhatsApp campaign creatives','Which brands you buy instead','Your favourite product pairings'].map(t=>`<span>${t}</span>`).join('');

/* ---------- reviews ---------- */
$('#dist').innerHTML=[[5,71],[4,18],[3,6],[2,3],[1,2]].map(([s,p])=>`<div><span>${s}★</span><i><b style="width:${p}%"></b></i></div>`).join('');
const rvs=[
 {n:'Kavya M.',s:5,vb:1,inc:'₹50 credit for a photo review',t:'Proper diced mango pieces, not paste. Tastes like the jar my aunt used to send from Mysuru. A spoonful with curd rice and I was done for the day.',ph:['img/rv1.webp'],d:'2 weeks ago'},
 {n:'Arjun S.',s:4,vb:1,inc:'₹25 credit for a written review',t:'Lovely sourness and the gingelly oil comes through. I’d like it a touch spicier, but my parents found it perfect.',d:'3 weeks ago'},
 {n:'Deepa R.',s:3,vb:0,inc:'Taster programme member; received this product free',t:'Good flavour and clean ingredients. The jar was slightly oily on arrival, so the packaging could be better sealed.',d:'1 month ago',note:'No Verified Buyer badge: the platform did not confirm a paid order.'},
 {n:'Manoj K.',s:5,vb:1,inc:'₹75 credit for a video review',t:'Short video of our Sunday lunch. The pieces stay firm even after a month in the fridge.',vid:1,d:'1 month ago'}];
$('#rvlist').innerHTML=rvs.map(r=>`<div class="rv"><div class="who"><b>${r.n}</b><span class="stars" aria-label="${r.s} of 5">${'★'.repeat(r.s)}<span style="color:var(--line)">${'★'.repeat(5-r.s)}</span></span>${r.vb?'<span class="badge vb">Verified Buyer</span>':''}<span style="color:var(--soft);font-size:13px">${r.d}</span></div>
 <p>${r.t}</p>${r.ph||r.vid?`<div class="ph">${(r.ph||[]).map(p=>`<img src="${p}" alt="Customer photo of Cut Mango Pickle" loading="lazy">`).join('')}${r.vid?`<div class="vid" aria-label="Customer video">${ic('play',26)}</div>`:''}</div>`:''}
 <span class="disc"><span class="badge inc">Incentive disclosed</span> ${r.inc}. ${r.note||''}</span></div>`).join('');

/* ---------- rewards ---------- */
const badgeSvg=(k,col)=>{const motifs=[
 `<path d="M48 30l5 10 11 1.6-8 7.8 1.9 11L48 55.2l-9.9 5.2 1.9-11-8-7.8L43 40z" fill="none" stroke="${col}" stroke-width="2"/>`,
 `<circle cx="48" cy="48" r="13" fill="none" stroke="${col}" stroke-width="2"/><path d="M53 43l-3.5 8.5L41 55l3.5-8.5z" fill="${col}"/>`,
 `<rect x="40" y="33" width="16" height="5" rx="1.5" fill="none" stroke="${col}" stroke-width="2"/><path d="M39 38h18v20a3 3 0 01-3 3H42a3 3 0 01-3-3z" fill="none" stroke="${col}" stroke-width="2"/><path d="M39 47h18" stroke="${col}" stroke-width="2"/>`,
 `<path d="M36 41h5l3-4h8l3 4h5v17H36z" fill="none" stroke="${col}" stroke-width="2"/><circle cx="48" cy="49" r="5" fill="none" stroke="${col}" stroke-width="2"/>`,
 `<circle cx="42" cy="43" r="4.5" fill="none" stroke="${col}" stroke-width="2"/><circle cx="54" cy="43" r="4.5" fill="none" stroke="${col}" stroke-width="2"/><path d="M34 60c1.5-6 4.5-9 8-9s6.5 3 8 9M46 60c1.5-6 4.5-9 8-9s6.5 3 8 9" fill="none" stroke="${col}" stroke-width="2"/>`,
 `<path d="M48 61s-12-7-12-15a7 7 0 0112-4.6A7 7 0 0160 46c0 8-12 15-12 15z" fill="none" stroke="${col}" stroke-width="2"/><path d="M44 47l3 3 6-6" fill="none" stroke="${col}" stroke-width="2"/>`][k];
 let pet='';for(let i=0;i<12;i++){const a=i*30;pet+=`<ellipse cx="48" cy="12" rx="4" ry="7" transform="rotate(${a} 48 48)" fill="none" stroke="${col}" stroke-opacity=".55" stroke-width="1.2"/>`}
 let dots='';for(let i=0;i<24;i++){const a=i*Math.PI/12;dots+=`<circle cx="${48+Math.cos(a)*30}" cy="${48+Math.sin(a)*30}" r="1.3" fill="${col}"/>`}
 return `<svg viewBox="0 0 96 96" aria-hidden="true">${pet}<circle cx="48" cy="48" r="26" fill="var(--card)" stroke="${col}" stroke-width="1.5"/>${dots}${motifs}</svg>`};
const badges=[['Founding Member','One of the first hundred','#9C7A3C',1],['Flavor Explorer','Five tastings completed','#A9532F',1],['Kitchen Insider','Three research assignments','#6B1E2A',1],['Flavor Creator','First published collaboration','#4A6670',0],['Community Champion','Ten events attended','#5D6438',0],['TFB Ambassador','By invitation from the team','#6B1E2A',0]];
$('#badges').innerHTML=badges.map((b,k)=>`<div class="bdg ${b[3]?'':'lock'}">${badgeSvg(k,b[2])}<b>${b[0]}</b><span>${b[1]}${b[3]?'':' · locked'}</span></div>`).join('');
const avc=['#6B1E2A','#A9532F','#5D6438','#9C7A3C','#4A6670'];
const lbData={
 'This month':[['Ananya R.',540,1],['Rohit P.',610],['Meera K.',585],['Farhan A.',560],['Sujatha V.',520],['Vikram N.',490]],
 'All time':[['Sujatha V.',4820],['Meera K.',4410],['Rohit P.',3975],['Farhan A.',3650],['Ananya R.',1240,1],['Vikram N.',1180]],
 'Digital research':[['Farhan A.',38],['Ananya R.',31,1],['Meera K.',29],['Vikram N.',24],['Rohit P.',22],['Sujatha V.',17]],
 'Creators':[['Nikhita J.',12],['Rohit P.',9],['Tanvi S.',7],['Arvind B.',5],['Meera K.',4],['Ananya R.',1,1]],
 'Events':[['Lakshmi G.',11],['Sujatha V.',9],['Meera K.',7],['Ananya R.',4,1],['Vikram N.',3],['Farhan A.',2]]};
const lbUnit={'This month':'pts','All time':'pts','Digital research':'tasks','Creators':'collabs','Events':'attended'};
let lbk='This month';
const drawLB=()=>{$('#lbtabs').innerHTML=Object.keys(lbData).map(k=>`<button role="tab" class="${k===lbk?'on':''}" aria-selected="${k===lbk}">${k}</button>`).join('');
 const rows=[...lbData[lbk]].sort((a,b)=>b[1]-a[1]);
 $('#lbbody').innerHTML=rows.map((r,i)=>`<tr class="${r[2]?'me':''}"><td class="rk">${i+1}</td><td><div class="nm"><span class="av" style="background:${avc[i%5]}">${r[0].split(' ').map(w=>w[0]).join('')}</span>${r[0]}${r[2]?' <small style="color:var(--soft)">(you)</small>':''}</div></td><td class="r">${r[1].toLocaleString('en-IN')} ${lbUnit[lbk]}</td></tr>`).join('')};
$('#lbtabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){lbk=b.textContent;drawLB()}});drawLB();

/* ---------- events ---------- */
const evArt=(k,c)=>{const shapes=[
 ()=>{let o='';for(let i=0;i<5;i++)o+=`<rect x="${150+i*34}" y="${48-(i%2)*8}" width="24" height="${50+(i%2)*8}" rx="4" fill="${c}" fill-opacity="${.35+i*.1}"/>`;return o},
 ()=>`<path d="M180 50h50v30a18 18 0 01-18 18h-14a18 18 0 01-18-18z" fill="${c}" fill-opacity=".5"/><path d="M196 28c-6 8 6 10 0 18M212 28c-6 8 6 10 0 18" stroke="${c}" stroke-width="2" fill="none"/>`,
 ()=>`<ellipse cx="205" cy="80" rx="58" ry="14" fill="${c}" fill-opacity=".45"/><path d="M152 76a53 30 0 01106 0z" fill="${c}" fill-opacity=".6"/>`,
 ()=>`<circle cx="220" cy="46" r="22" fill="${c}" fill-opacity=".45"/><path d="M0 110 Q120 60 300 98 V140 H0z" fill="${c}" fill-opacity=".35"/>`,
 ()=>`<path d="M170 40h70v60h-70z" fill="${c}" fill-opacity=".25"/><path d="M178 54h54M178 66h54M178 78h36" stroke="${c}" stroke-width="3"/>`,
 ()=>{let o='';for(let i=0;i<7;i++)o+=`<ellipse cx="${160+i*16}" cy="${60+Math.sin(i)*14}" rx="10" ry="16" transform="rotate(${i*25} ${160+i*16} ${60+Math.sin(i)*14})" fill="${c}" fill-opacity=".45"/>`;return o},
 ()=>`<ellipse cx="200" cy="78" rx="80" ry="22" fill="${c}" fill-opacity=".3"/><path d="M130 70 Q200 40 270 70" fill="${c}" fill-opacity=".45"/>`][k];
 let dots='';for(let x=10;x<300;x+=16)for(let y=10;y<130;y+=16)dots+=`<circle cx="${x}" cy="${y}" r="1" fill="${c}" fill-opacity=".25"/>`;
 return `<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${dots}${shapes()}</svg>`};
const events=[
 {t:'The Great South Indian Pickle Tasting',s:'TFB Meetup',d:['25','Jan · Sat'],tm:'4:00–6:30 pm',pl:'Jayanagar, Bengaluru',seats:[22,30],c:'#A9532F',f:'var(--terra-f)',p:'Twelve pickles from three regions, tasted blind and then with hot rice and ghee. Hosted by the people who make them.',pts:150},
 {t:'Filter Coffee Conversations',s:'TFB Meetup',d:['8','Feb · Sat'],tm:'8:30–10:00 am',pl:'Malleswaram, Bengaluru',seats:[14,20],c:'#6B1E2A',f:'var(--rose-f)',p:'A slow morning of decoction, dabara and stories about the food we grew up with.',pts:100},
 {t:'Traditional Cooking Workshop',s:'TFB Meetup',d:['15','Feb · Sat'],tm:'11:00 am–2:00 pm',pl:'Indiranagar, Bengaluru',seats:[9,12],c:'#9C7A3C',f:'var(--gold-f)',p:'Make a gojju and a chutney powder from scratch, then share lunch together.',pts:200},
 {t:'TFB Thrive Morning Walk',s:'TFB Thrive',d:['2','Feb · Sun'],tm:'6:30–8:00 am',pl:'Lalbagh West Gate',seats:[18,40],c:'#5D6438',f:'var(--olive-f)',p:'A gentle 4 km walk, then a simple, seasonal South Indian breakfast.',pts:80},
 {t:'Know Your Food',s:'TFB Thrive',d:['22','Feb · Sat'],tm:'5:00–6:30 pm',pl:'HSR Layout, Bengaluru',seats:[11,25],c:'#4A6670',f:'#DDE6E6',p:'Gingelly oil, rock salt and why preservatives aren’t needed: a hands-on session on ingredients.',pts:80},
 {t:'Ugadi Seasonal Table',s:'Seasonal',d:['19','Mar · Thu'],tm:'12:00–2:30 pm',pl:'Jayanagar, Bengaluru',seats:[6,24],c:'#A9532F',f:'var(--terra-f)',p:'Bevu-bella, mango and the flavours of the new year, served as a shared seasonal meal.',pts:150},
 {t:'Community Lunch',s:'TFB Meetup',d:['29','Mar · Sun'],tm:'12:30–3:00 pm',pl:'Basavanagudi, Bengaluru',seats:[20,40],c:'#6B1E2A',f:'var(--rose-f)',p:'A banana-leaf lunch with the community, our pickles and powders on the table.',pts:120}];
let evk=0,booked=new Set();
const drawEvGrid=()=>{$('#evgrid').innerHTML=events.map((e,k)=>`<button class="ev ${k===evk?'on':''}" data-k="${k}" style="--ef:${e.f}"><div class="art">${evArt(k,e.c)}<div class="date"><b>${e.d[0]}</b><span>${e.d[1]}</span></div></div><div class="bd"><small>${e.s}${booked.has(k)?' · Booked':''}</small><h3>${e.t}</h3><p>${e.pl}</p></div></button>`).join('')};
const drawEv=()=>{const e=events[evk];const taken=e.seats[0]+(booked.has(evk)?1:0);
 const d=$('#evdetail');d.classList.remove('swap');void d.offsetWidth;d.classList.add('swap');
 d.innerHTML=`<div class="l"><div class="kicker">${e.s}</div><h3>${e.t}</h3><p style="color:var(--soft)">${e.p}</p><dl><dt>When</dt><dd>${e.d[1].split(' · ')[1]}, ${e.d[0]} ${e.d[1].split(' · ')[0]} · ${e.tm}</dd><dt>Where</dt><dd>${e.pl}</dd><dt>Earns</dt><dd>+${e.pts} TFB Points for attending</dd><dt>Cost</dt><dd>Free for members (sample)</dd></dl></div>
 <div class="r"><b style="font-family:var(--serif);font-size:20px">${e.seats[1]-taken} of ${e.seats[1]} seats left</b><div class="seats">${Array.from({length:e.seats[1]},(_,i)=>`<i class="${i<e.seats[0]?'':i===e.seats[0]&&booked.has(evk)?'you':'free'}"></i>`).join('')}</div>
 ${booked.has(evk)?`<p style="margin-top:16px"><b>You’re in.</b> A confirmation and directions will arrive on WhatsApp the day before.</p><button class="btn ghost" id="evcancel" style="margin-top:14px">Cancel my seat</button>`:
 `<div class="reg"><label for="evg">Guests</label><select id="evg"><option>Just me</option><option>Me + 1 guest</option></select><label for="evd">Dietary note (optional)</label><input id="evd" placeholder="No onion and garlic"><button class="btn" id="evbook">Reserve my seat</button></div>`}</div>`;
 if($('#evbook'))$('#evbook').onclick=()=>{booked.add(evk);drawEvGrid();drawEv();drawMiles()};
 if($('#evcancel'))$('#evcancel').onclick=()=>{booked.delete(evk);drawEvGrid();drawEv();drawMiles()}};
const drawMiles=()=>{const n=3+booked.size;$('#miles').innerHTML=[[1,'First table'],[3,'Regular'],[5,'Familiar face'],[10,'Community Champion']].map(([m,l])=>`<div class="${n>=m?'got':''}"><b>${m}</b><span>${m===1?'event':'events'} · ${l}${n>=m?' · reached':''}</span></div>`).join('')+'';};
$('#evgrid').addEventListener('click',e=>{const b=e.target.closest('.ev');if(b){evk=+b.dataset.k;drawEvGrid();drawEv()}});
drawEvGrid();drawEv();drawMiles();
$('#miles').insertAdjacentHTML('beforebegin','<p class="note" style="margin-top:30px">Attendance milestones, shown for a sample member who has attended 3 events. Reserve seats above to watch them move.</p>');

/* ---------- founding 100 ---------- */
{let left=63;const draw=()=>{$('#dots100').innerHTML=Array.from({length:100},(_,i)=>`<i class="${i<100-left?'':'o'}"></i>`).join('');$('#fleft').textContent=left;$('#mno').firstChild.nodeValue='No. '+String(101-left).padStart(3,'0')};draw();
 const ints=['Tastings','Digital assignments','Events','Creating content','Wellness'];const sel=new Set(['Tastings']);
 const di=()=>{$('#fints').innerHTML=ints.map(t=>`<button type="button" class="${sel.has(t)?'on':''}" aria-pressed="${sel.has(t)}">${t}</button>`).join('')};di();
 $('#fints').addEventListener('click',e=>{const b=e.target.closest('button');if(b){sel.has(b.textContent)?sel.delete(b.textContent):sel.add(b.textContent);di()}});
 $('#fname').addEventListener('input',e=>{$('#mname').textContent=e.target.value.trim()||'Your name here'});
 let done=false;$('#fform').addEventListener('submit',e=>{e.preventDefault();const n=$('#fname').value.trim();if(!n){$('#fmsg').textContent='Add a name to claim a seat.';$('#fname').focus();return}
  if(!done){left--;done=true;draw()}$('#mname').textContent=n;$('#fmsg').textContent=`Welcome, ${n}. Founding seat No. ${String(100-left).padStart(3,'0')} is held for you in ${$('#farea').value}. (Demo only.)`;$('#mno').firstChild.nodeValue='No. '+String(100-left).padStart(3,'0')})}

/* ---------- dashboard ---------- */
const mi=(icn,col,bg,t,s,r,prog)=>`<div class="mi"><div class="ic" style="background:${bg};color:${col}">${ic(icn,20)}</div><div><b>${t}</b><span>${s}</span>${prog!=null?`<div class="pbar"><i style="width:${prog}%"></i></div>`:''}</div><div class="r">${r}</div></div>`;
const screens={
 home:()=>`<div class="dh"><h4><small>Good morning,</small>Ananya</h4><div class="bell" aria-label="3 new notifications">${ic('bell',20)}<i></i></div></div>
 <div class="mchips"><span style="background:#E6E6D0;color:#5D6438">Member</span><span style="background:#F3DCCB;color:#A9532F">Taster</span><span style="background:#F1E5C8;color:#9C7A3C">Founding No. 037</span></div>
 <div class="wallet"><div><small>Store credit</small><b>₹185</b><em>for your next order</em></div><div><small>TFB Points</small><b>1,240</b><em>+540 this month</em></div></div>
 <div class="rankbar"><span>Your January rank<br><small style="color:#7A6556">Top 5 of 100 active members</small></span><b>#4</b></div>
 <div class="sec">Active assignments <a href="#">See all</a></div>
 ${mi('jar','#A9532F','#F3DCCB','Makali Beru tasting','Day 6 of 10 · feedback due 28 Jan','Free jar',60)}
 ${mi('chart','#6B1E2A','#F1DCDA','Shopping experience study','Delivery stage · due 30 Jan','₹150',45)}
 <div class="sec">For you <a href="#">Browse</a></div>
 ${mi('tap','#5D6438','#E6E6D0','Jars or refill pouches?','Digital · 3 min · 82 places left','₹10')}
 ${mi('gift','#5D6438','#E6E6D0','Build your ideal ₹699 cart','Digital · 4 min','₹10')}
 <div class="sec">Upcoming events</div>
 <div class="hscroll"><div class="ec"><small>Sat 25 Jan · Booked</small><b>The Great South Indian Pickle Tasting</b><span>Jayanagar · 4 pm</span></div><div class="ec"><small>Sun 2 Feb</small><b>TFB Thrive Morning Walk</b><span>Lalbagh · 6:30 am</span></div><div class="ec"><small>Sat 8 Feb</small><b>Filter Coffee Conversations</b><span>Malleswaram</span></div></div>
 <div class="sec">Recent achievements</div>
 <div class="minibadges">${[0,1,2].map(k=>`<div>${badgeSvg(k,badges[k][2])}<br>${badges[k][0]}</div>`).join('')}</div>`,
 tasks:()=>`<div class="dh"><h4>Assignments</h4></div><div class="mchips"><span style="background:#2A1B16;color:#F7F1E5">Available 6</span><span style="background:#EFE5D2">Active 2</span><span style="background:#EFE5D2">Done 14</span></div>
 ${mi('jar','#A9532F','#F3DCCB','Discover Makali Beru Pickle','Tasters · apply by 18 Jan · 4 left','Free jar')}
 ${mi('tap','#5D6438','#E6E6D0','Choose our next Instagram ad','Completed 11 Jan','₹15 ✓')}
 ${mi('tap','#5D6438','#E6E6D0','Jars or refill pouches?','All members · 3 min','₹10')}
 ${mi('tap','#5D6438','#E6E6D0','Which gift hamper would you send?','All members · 4 min','₹15')}
 ${mi('chart','#6B1E2A','#F1DCDA','Homepage first impressions','Insiders · 10 min','₹100')}
 ${mi('people','#9C7A3C','#F1E5C8','The Great Pickle Tasting','Community · 8 seats left','+150 pts')}
 ${mi('camera','#4A6670','#DDE6E6','Curd rice, the way home makes it','Creators · apply by 24 Jan','Product')}`,
 events:()=>`<div class="dh"><h4>Events</h4></div>
 <div class="rankbar"><span>Events attended<br><small style="color:#7A6556">1 more to “Familiar face”</small></span><b>4</b></div>
 ${events.slice(0,5).map((e,k)=>mi(['jar','cup','pot','walk','book'][k],e.c,'#EFE5D2',e.t,`${e.d[1].split(' · ')[1]} ${e.d[0]} ${e.d[1].split(' · ')[0]} · ${e.pl.split(',')[0]}`,k===0?'Booked':(e.seats[1]-e.seats[0])+' left')).join('')}`,
 rewards:()=>`<div class="dh"><h4>Rewards</h4></div>
 <div class="wallet"><div><small>Store credit</small><b>₹185</b><em>never expires in pilot</em></div><div><small>TFB Points</small><b>1,240</b><em>not redeemable for cash</em></div></div>
 <div class="sec">History</div>
 ${mi('tap','#5D6438','#E6E6D0','Instagram ad comparison','11 Jan · digital assignment','+₹15')}
 ${mi('star','#9C7A3C','#F1E5C8','Photo review, Midi Mango','8 Jan · eligible website review','+₹50')}
 ${mi('award','#9C7A3C','#F1E5C8','Flavor Explorer badge','6 Jan · 5 tastings','+200 pts')}
 ${mi('store','#6B1E2A','#F1DCDA','Order #TFB2291','4 Jan · credit used','−₹120')}
 ${mi('people','#A9532F','#F3DCCB','Filter Coffee Conversations','28 Dec · attended','+100 pts')}
 ${mi('gift','#5D6438','#E6E6D0','Friend’s first order','22 Dec · referral thank-you','+₹100')}
 <p style="font-size:12px;color:#7A6556;margin-top:12px">Google reviews and public reviews never earn Points.</p>`,
 me:()=>`<div class="prof"><div class="pic">A</div><h4>Ananya Rao</h4><p style="font-size:13px;color:#7A6556">Founding Member No. 037 · Jayanagar</p></div>
 <div class="mchips" style="justify-content:center"><span style="background:#E6E6D0;color:#5D6438">Member</span><span style="background:#F3DCCB;color:#A9532F">Taster</span></div>
 <div class="kv"><span>Member since</span><b>Founding month</b><span>Favourite</span><b>Midi Mango, Gunpowder</b><span>Spice level</span><b>Medium</b><span>Interests</span><b>Tastings, events, digital</b><span>Notifications</span><b>WhatsApp, weekly</b><span>Creator</span><b>Not interested</b></div>
 <div class="sec" style="margin-top:20px">Notifications</div>
 ${mi('bell','#A9532F','#F3DCCB','Your tasting feedback is due in 4 days','Makali Beru · today','')}
 ${mi('bell','#5D6438','#E6E6D0','New: jars or refill pouches?','Digital assignment · yesterday','')}
 ${mi('bell','#9C7A3C','#F1E5C8','Seat confirmed for 25 Jan','Pickle Tasting · 2 days ago','')}`};
const ptabs=[['home','Home','home'],['tasks','Tasks','list'],['events','Events','cal'],['rewards','Rewards','award'],['me','Profile','user']];
let ps='home';
const drawP=()=>{$('#ptabs').innerHTML=ptabs.map(([k,l,i])=>`<button class="${k===ps?'on':''}" data-k="${k}" aria-current="${k===ps}">${ic(i)}${l}</button>`).join('');const s=$('#pscreen');s.innerHTML=screens[ps]();s.scrollTop=0};
$('#ptabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){ps=b.dataset.k;drawP()}});
$('#pscreen').addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
drawP();

/* ---------- impact ---------- */
$('#igrid').innerHTML=[['people','Customer acquisition','Referrals and member content lower the cost of a new customer.'],['store','Website conversion','Reviews with photos answer doubts at the moment of purchase.'],['star','Authentic reviews','A steady, disclosed flow from genuine buyers.'],['pin','Google visibility','Independent reviews strengthen local search.'],['camera','Instagram reach','Creators and members share our story.'],['heart','Retention','Belonging brings people back between offers.'],['jar','Repeat purchases','Store credit is spent with us, on our food.'],['chart','Consumer intelligence','Fast answers on ads, packs, prices and barriers.'],['cup','Offline relationships','Faces, names and real conversations.'],['cafe','Future launches','A waiting audience for coffee, kitchen and café.']].map(([i,t,s])=>`<div class="ig">${ic(i)}<b>${t}</b><span>${s}</span></div>`).join('');
const fly=[['Product discovery','Tastings and assignments put the right jar in the right hands.'],['Customer experience','People eat the food the way it is meant to be eaten.'],['Feedback and engagement','Private feedback, reviews, content and conversations.'],['Greater trust','Honest voices on every page and every platform.'],['New customers','Friends, followers and searchers arrive already convinced.'],['Stronger community','More members, more events, more ideas.'],['Repeat purchases','Credit and belonging bring people back, and the wheel turns again.']];
$('#flylist').innerHTML=fly.map(f=>`<li><div><b>${f[0]}</b><br><span>${f[1]}</span></div></li>`).join('');
{const fw=$('#flywheel');fw.insertAdjacentHTML('beforeend',fly.map((f,k)=>{const a=-Math.PI/2+k*2*Math.PI/fly.length;return `<div class="fn" data-k="${k}" style="left:${50+Math.cos(a)*41}%;top:${50+Math.sin(a)*41}%">${f[0]}</div>`}).join(''));
 const s=$('#flysvg');const draw=()=>{const W=s.clientWidth;const rf=W<460?.35:.41;$$('.fn').forEach(n=>{const a=-Math.PI/2+(+n.dataset.k)*2*Math.PI/fly.length;n.style.left=(50+Math.cos(a)*rf*100)+'%';n.style.top=(50+Math.sin(a)*rf*100)+'%'});const r=W*rf,c=W/2;let o=`<defs><marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--terra)"/></marker></defs>`;
  const N=fly.length;for(let k=0;k<N;k++){const a1=-Math.PI/2+k*2*Math.PI/N+.24,a2=-Math.PI/2+(k+1)*2*Math.PI/N-.24;o+=`<path d="M${c+Math.cos(a1)*r} ${c+Math.sin(a1)*r} A${r} ${r} 0 0 1 ${c+Math.cos(a2)*r} ${c+Math.sin(a2)*r}" fill="none" stroke="var(--terra)" stroke-width="1.5" marker-end="url(#ah)"/>`}
  o+=`<circle cx="${c}" cy="${c}" r="${r*.62}" fill="var(--paper)" stroke="var(--gold)" stroke-opacity=".5"/>`;s.innerHTML=o};const ro3=new ResizeObserver(draw);ro3.observe(s);
 let k=0;const tick=()=>{$$('.fn').forEach(n=>n.classList.toggle('on',+n.dataset.k===k));$$('#flylist li').forEach((l,j)=>l.style.background=j===k?'var(--gold-f)':'');k=(k+1)%fly.length};
 tick();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(tick,2200)}
$('#kpis').innerHTML=[['300','Registered members'],['100','Monthly active members'],['100+','Website product reviews'],['25–40','Independent Google reviews'],['10','Empanelled creators'],['12–20','Creator collaborations'],['150+','Digital assignment responses'],['2','Offline community events']].map(([v,l])=>`<div class="kpi"><small>Target</small><b>${v}</b><span>${l}</span></div>`).join('');
const bud=[['Tasting assignments',3500,'#A9532F','About 12 Taster jars with credit and shipping'],['Creator collaborations',2500,'#9C7A3C','Product and credit for 4–7 collaborations'],['Digital assignment rewards',1500,'#5D6438','About 100 completions at ₹10–25'],['Eligible website review rewards',1500,'#6B1E2A','About 40 reviews at ₹25–75'],['Community activities',1000,'#4A6670','Tasting supplies, venue tea, printed cards']];
$('#stackbar').innerHTML=bud.map(b=>`<i style="width:${b[1]/100}%;background:${b[2]}" title="${b[0]}"></i>`).join('');
$('#stackbar').setAttribute('aria-label','Budget split: '+bud.map(b=>`${b[0]} ₹${b[1].toLocaleString('en-IN')}`).join(', '));
$('#blist').innerHTML=bud.map(b=>`<div><i style="background:${b[2]}"></i><span>${b[0]}<small>${b[3]}</small></span><b>₹${b[1].toLocaleString('en-IN')}</b></div>`).join('');

/* ---------- vision ---------- */
const road=[['jar','Today','Pickles, powders, spice mixes','Snacks and cookies on the shelf',1],['cup','Next','Filter coffee and tea','Members taste the first roasts',0],['sprout','Soon','Organic fruits and vegetables','Weekly boxes for the community',0],['kitchen','Later','Cloud kitchen','Authentic South Indian meals',0],['cafe','Then','The TFB café','Our own coffee, a place to gather',0],['dine','One day','Vegetarian restaurant','The full experience, at the table',0]];
$('#road').innerHTML=road.map((r,k)=>`<div class="ch ${r[4]?'now':''}" style="--o:${.15+k*.12}"><div class="ring">${ic(r[0],40)}</div><small>${r[1]}</small><b>${r[2]}</b><span>${r[3]}</span></div>`).join('');
$('#grow').innerHTML=[18,30,44,60,78,100].map((h,k)=>`<div style="height:${h}%">${k===0?'<span>Community grows with every chapter</span>':''}</div>`).join('');
}
