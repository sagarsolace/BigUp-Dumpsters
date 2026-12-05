// Big Up Dumpsters prototype
const SIZES={
 '10':{label:'10-yard',loads:'about 3 to 4 pickup loads',use:'Garage, attic or small room cleanouts'},
 '20':{label:'20-yard',loads:'about 6 to 8 pickup loads',use:'Remodels, roofing and moving'},
 '30':{label:'30-yard',loads:'about 9 to 12 pickup loads',use:'Construction and whole-home cleanouts'},
 '40':{label:'40-yard',loads:'about 12 to 16 pickup loads',use:'Large construction and commercial jobs'}
};
const PROJECTS=[['Garage or attic cleanout','10'],['Kitchen or bath remodel','20'],['Roof tear-off','20'],['Moving or estate cleanout','30'],['New build or construction','30'],['Commercial or big demo','40']];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const mb=$('#menu');if(mb)mb.onclick=()=>{const o=$('nav').classList.toggle('open');mb.setAttribute('aria-expanded',o)};

// size finder
const sf=$('#finder');
if(sf){let pick=0;const draw=()=>{const [name,sz]=PROJECTS[pick],s=SIZES[sz];
 $('#f-proj').innerHTML=PROJECTS.map((p,i)=>`<button type="button" class="opt ${i===pick?'on':''}" data-i="${i}" style="padding:10px 12px;font-size:.88rem;font-weight:600">${p[0]}</button>`).join('');
 $$('#f-proj button').forEach(b=>b.onclick=()=>{pick=+b.dataset.i;draw()});
 $('#f-size').textContent=s.label;$('#f-meta').textContent=`${s.use} · ${s.loads}`;
 $('#f-go').href=`book.html?size=${sz}`;};draw();}

// quote / booking flow
const bk=$('#booking');
if(bk){const q=new URLSearchParams(location.search);
 const st={who:q.get('who')||'home',size:q.get('size')||'20',days:'7'};
 const d=$('#date');{const t=new Date();t.setDate(t.getDate()+1);t.setMinutes(t.getMinutes()-t.getTimezoneOffset());d.min=t.toISOString().slice(0,10);d.value=d.min}
 const render=()=>{
  $$('[data-who]').forEach(b=>b.classList.toggle('on',b.dataset.who===st.who));
  $('#sizes').innerHTML=Object.entries(SIZES).map(([k,v])=>`<button type="button" class="opt ${k===st.size?'on':''}" data-size="${k}"><b>${v.label}</b><small>${v.use}</small><span class="pr" style="font-weight:600;font-size:.85rem">${v.loads}</span></button>`).join('')+
   `<button type="button" class="opt ${st.size==='help'?'on':''}" data-size="help"><b>Not sure</b><small>We'll recommend a size when we call you back</small></button>`;
  $$('[data-size]').forEach(b=>b.onclick=()=>{st.size=b.dataset.size;render()});
  $$('[data-days]').forEach(b=>b.classList.toggle('on',b.dataset.days===st.days));
  $('#biz').style.display=st.who==='biz'?'grid':'none';
  $('#s-who').textContent=st.who==='biz'?'Business / contractor':'Homeowner';
  $('#s-size').textContent=st.size==='help'?'Help me choose':SIZES[st.size].label;
  $('#s-days').textContent=$(`[data-days="${st.days}"] b`).textContent;
  $('#s-date').textContent=d.value?new Date(d.value+'T12:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}):'–';
 };
 $$('[data-who]').forEach(b=>b.onclick=()=>{st.who=b.dataset.who;render()});
 $$('[data-days]').forEach(b=>b.onclick=()=>{st.days=b.dataset.days;render()});
 d.onchange=render;render();
 bk.onsubmit=e=>{e.preventDefault();$('#msg').textContent='Prototype only: nothing was sent. On the live site Big Up gets this request by text and email instantly, and the customer gets an exact price back, or books straight into your booking system (Docket or similar).'};
}
