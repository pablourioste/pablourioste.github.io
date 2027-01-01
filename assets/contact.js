/* The letter in the contact section. It opens, folds, goes back into its envelope and leaves by scooter.
   Direct delivery: put the access keys of web3forms.com here, one for each inbox. They are public by design.
   With no keys, the finished letter is handed to the visitor's own mail. */
{
const KEYS=['76b29def-2316-4f57-b08b-cb3ec10108ec'];
const TO=[['pb.urioste4','gmail.com','Personal'],['pablo.urioste','estudiantat.upc.edu','University']].map(([a,b,c])=>[a+'@'+b,c]);
const $=q=>document.querySelector(q),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const stage=$('#stage'),env=$('#env'),flap=$('#flap'),seal=$('#seal'),stamp=$('#stamp'),letter=$('#letter'),fold=$('#fold'),after=$('#after'),opener=$('.opener'),moto=$('#moto'),road=$('#road'),err=$('#err'),pocket=$('.pocket');
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const go=(e,k,o)=>{const a=e.animate(k,{fill:'forwards',easing:'cubic-bezier(.45,.05,.25,1)',...(typeof o==='number'?{duration:o}:o),...(calm?{duration:1,delay:0}:{})});return a.finished.then(()=>a)};
const copy=async(t,b)=>{const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Select it to copy'}setTimeout(()=>b.textContent=o,1800)};

for(const [m,n] of TO){const li=document.createElement('li'),a=document.createElement('a'),b=document.createElement('button'),s=document.createElement('small');a.href='mailto:'+m;a.textContent=m;b.type='button';b.textContent='Copy';b.setAttribute('aria-label','Copy '+m);b.onclick=()=>copy(m,b);s.textContent=n;s.style.order=-1;li.append(s,a,b);$('#mails').append(li)}
const front=pocket.cloneNode(true);front.className='front';front.setAttribute('aria-hidden','true');
// airmail stripes around the envelope
$('#edge').innerHTML=Array.from({length:42},(_,i)=>{const x=i*26-14,c=['#d95926','#3987e5'][i%2];return`<path d="M${x} 270h13l8-0v8h-21z" fill="${c}"/>`}).join('')+[0,512].map(x=>Array.from({length:12},(_,i)=>`<path d="M${x} ${i*26}h8v13h-8z" fill="${['#d95926','#3987e5'][i%2]}"/>`).join('')).join('');

front.innerHTML=pocket.innerHTML;stage.append(front);      // covers the letter while it is half inside
const PH={'A collaboration':'Tell me what you have in mind','A job or research position':'What is the position, and where?','One of your projects':'Which one, and what would you like to know?','Just saying hi':'Hi! I was looking at your website and…'};
letter.reason.forEach(r=>r.onchange=()=>letter.message.placeholder=PH[r.value]);

let busy=false,state='closed';
async function open(){
  if(busy||state!=='closed')return;busy=true;env.classList.remove('click');
  go(opener,[{opacity:1},{opacity:0}],200).then(()=>opener.style.display='none');
  go(seal,[{transform:'scale(1)',opacity:1},{transform:'scale(1.25) rotate(9deg)',opacity:1,offset:.4},{transform:'scale(.4) rotate(24deg)',opacity:0}],420);
  go(env,[{transform:getComputedStyle(env).transform},{transform:'translateY(0)'}],520);env.classList.add('down');
  await wait(260);
  await go(flap,[{transform:'rotateX(0)'},{transform:'rotateX(180deg)'}],620);
  flap.style.zIndex=0;env.getAnimations().forEach(a=>a.cancel());stage.classList.add('open');
  const d=letter.offsetHeight*.72;
  await go(letter,[{transform:`translateY(${d}px)`,clipPath:`inset(0 -40px ${d}px -40px)`},{transform:'none',clipPath:'inset(-40px -40px 0 -40px)'}],850);
  letter.getAnimations().forEach(a=>a.cancel());
  letter.inert=false;state='open';busy=false;const t=letter.getBoundingClientRect().top;if(t<72)scrollBy({top:t-84,behavior:calm?'auto':'smooth'});letter.message.focus({preventScroll:true});
}
letter.oninput=()=>err.textContent='';
$('#open').onclick=open;env.onclick=open;

const text=f=>`Hi Pablo,\n\n${f.message.trim()}\n\n${f.name.trim()}\n${f.email.trim()}`;
const links=f=>{const s=encodeURIComponent(`${f.reason}, from ${f.name.trim()}`),b=encodeURIComponent(text(f)),[a,c]=TO.map(t=>t[0]);return{
  gmail:`https://mail.google.com/mail/?view=cm&fs=1&to=${a},${c}&su=${s}&body=${b}`,outlook:`https://outlook.live.com/mail/0/deeplink/compose?to=${a},${c}&subject=${s}&body=${b}`,app:`mailto:${a},${c}?subject=${s}&body=${b}`}};
async function direct(f){
  if(!KEYS.length)return false;
  try{const r=await Promise.all(KEYS.map(k=>fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:k,subject:`${f.reason}, from ${f.name.trim()}`,from_name:f.name.trim(),name:f.name.trim(),email:f.email.trim(),replyto:f.email.trim(),reason:f.reason,message:f.message.trim()})}).then(async r=>r.ok&&(await r.json()).success===true).catch(()=>false)));return r.some(Boolean)}catch{return false}
}

async function foldIt(){
  const S=stage.getBoundingClientRect(),L=letter.getBoundingClientRect(),w=L.width,h=Math.min(L.height-20,w*1.02),[f2,f3,f1]=fold.children;
  Object.assign(fold.style,{width:w+'px',height:h+'px',left:L.left-S.left+'px',top:L.top-S.top+'px',visibility:'visible'});
  letter.style.visibility='hidden';
  await go(f3,[{transform:'rotateX(0)'},{transform:'rotateX(178deg)'}],480);
  await go(f1,[{transform:'rotateX(0)'},{transform:'rotateX(-178deg)'}],480);
  const down=env.offsetTop-fold.offsetTop-h*.333+env.offsetHeight*.3;
  await go(fold,[{transform:'none'},{transform:'translateY(-26px)',offset:.25},{transform:`translateY(${down}px)`}],760);
  fold.style.visibility='hidden';
  flap.style.zIndex=5;front.style.visibility='hidden';await go(flap,[{transform:'rotateX(180deg)'},{transform:'rotateX(0deg)'}],460);
  await go(seal,[{transform:'scale(2.4)',opacity:0},{transform:'scale(.9)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],380);
  await go(stamp,[{transform:'translateY(-30px) rotate(14deg)',opacity:0},{transform:'rotate(4deg)',opacity:1}],280);
}
async function ride(){
  const R=road.getBoundingClientRect(),W=moto.getBoundingClientRect().width,s0=stage.getBoundingClientRect(),stop=Math.min(Math.max(s0.left-R.left+s0.width/2-W*.35,20),R.width-W-16);
  if(R.bottom>innerHeight+30&&!calm){scrollBy({top:R.bottom-innerHeight+10,behavior:'smooth'});await wait(480)}
  moto.classList.add('go');
  await go(moto,[{transform:`translateX(${-W-40}px)`},{transform:`translateX(${stop}px)`}],{duration:1250,easing:'cubic-bezier(.16,.7,.3,1)'});moto.classList.remove('go');
  const E=env.getBoundingClientRect(),M=moto.getBoundingClientRect(),bx=M.left+M.width*.213,by=M.top+M.height*.42,k=M.width*.26/E.width,dx=bx-(E.left+E.width/2),dy=by-(E.top+E.height/2),lid=moto.querySelector('.lid');
  go(lid,[{transform:'rotate(0deg)'},{transform:'rotate(-72deg)'}],260);
  env.style.zIndex=9;
  await go(env,[{transform:'none',opacity:1},{transform:`translate(${dx*.55}px,${dy-170}px) scale(${k*1.9}) rotate(-7deg)`,offset:.58,opacity:1},{transform:`translate(${dx}px,${dy-46}px) scale(${k}) rotate(0)`,offset:.84,opacity:1},{transform:`translate(${dx}px,${dy}px) scale(${k*.9})`,opacity:0}],1050);
  await go(lid,[{transform:'rotate(-72deg)'},{transform:'rotate(0deg)'}],220);
  moto.classList.add('go');
  for(let i=0;i<5&&!calm;i++){const p=document.createElement('span');p.className='puff';p.style.left=stop-4+'px';road.append(p);p.animate([{opacity:.75,transform:'scale(.5)'},{opacity:0,transform:`translate(${-46-i*16}px,${-18-i*7}px) scale(${1.8+i*.35})`}],{duration:900,delay:i*110}).finished.then(()=>p.remove())}
  await go(moto,[{transform:`translateX(${stop}px)`},{transform:`translateX(${stop-14}px) rotate(-5deg)`,offset:.16},{transform:`translateX(${R.width+60}px)`}],{duration:1350,easing:'cubic-bezier(.6,0,.85,.5)'});moto.classList.remove('go');
}
function finish(ok,f){
  const l=links(f);
  after.innerHTML=ok?`<h3>On its way</h3><p>Your letter is in my inbox. I'll answer at <b></b>.</p><div class="go"><button type="button" class="ln" id="again">Write another one</button></div>`
   :`<h3>One last signature</h3><p>Your letter is ready, with both my addresses on it. Open it in your mail and press send.</p><div class="go"><a target="_blank" rel="noopener" href="${l.gmail}">Open in Gmail</a><a class="ln" href="${l.app}">Open in my mail app</a><a class="ln" target="_blank" rel="noopener" href="${l.outlook}">Outlook</a><button type="button" class="ln" id="cp">Copy the text</button></div><div class="go"><button type="button" class="ln" id="again">Back to my letter</button></div>`;
  if(ok)after.querySelector('b').textContent=f.email.trim();else $('#cp').onclick=e=>copy(text(f),e.target);
  after.classList.add('on');after.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});
  $('#again').onclick=()=>{after.classList.remove('on');if(ok)letter.reset();[env,flap,seal,stamp,fold,letter,opener,...fold.children,moto].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));
    letter.style.visibility='';front.style.visibility='';env.classList.remove('down');fold.style.visibility='hidden';env.style.zIndex='';stage.classList.remove('open');env.classList.add('click');opener.style.display='';state='closed';open()};
}
letter.onsubmit=async e=>{
  e.preventDefault();if(busy)return;const f=Object.fromEntries(new FormData(letter));
  const bad=!f.message.trim()?[letter.message,'The letter is empty. Write a line or two.']:!f.name.trim()?[letter.elements.name,'Sign it with your name.']:!letter.email.checkValidity()||!f.email?[letter.email,'I need a valid email to answer you.']:null;
  err.textContent=bad?bad[1]:'';if(bad){bad[0].focus();return}
  if(f.botcheck)return;
  busy=true;letter.inert=true;const sent=direct(f);
  await foldIt();await wait(180);await ride();
  finish(await sent,f);busy=false;
};
}
