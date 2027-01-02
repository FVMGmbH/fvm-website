/* ===== Schalter =====
   true  = Abschnitt, Menüpunkt, Button und Thema im Formular erscheinen
   false = auf der Seite ist nichts davon zu sehen */
const ORDNER_SERVICE_AKTIV = false;
const KUNDENPORTAL_AKTIV = false;
const TEAM_AKTIV = false; /* erst einschalten, wenn das Teamfoto in index.html eingesetzt ist */
/* Ruhige Fassung: Bilder stehen still und blenden alle 12 statt 7,5 Sekunden weich über, kein Film.
   true = gilt für alle Besucher. Zum Vergleichen ?animiert oder ?ruhig hinter die Adresse setzen */
const RUHIGE_BILDER = true;
/* Abschnitt "An keine Versicherung gebunden": false = Vergleich Vertreter und Makler,
   true = frühere Fassung mit dem Glasbild. Zum Ansehen ?glasbild hinter die Adresse setzen */
const GLASBILD = false;

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
/* Ausgeschaltete Teile werden aus der Seite entfernt, bevor sie jemand sieht */
const an={ordner:ORDNER_SERVICE_AKTIV,portal:KUNDENPORTAL_AKTIV,team:TEAM_AKTIV,glasbild:GLASBILD||new URLSearchParams(location.search).has('glasbild')};
if(an.glasbild)$('.wem').remove();
for(let t;t=$('template[data-if]');){const k=t.dataset.if,ja=k[0]==='!'?!an[k.slice(1)]:an[k];ja?t.replaceWith(t.content):t.remove()}
const themen=$('select[name=thema]');
if(an.ordner)themen.add(new Option('Ordner-Service'),1);
if(an.portal)themen.add(new Option('Kundenportal'),an.ordner?2:1);
document.documentElement.classList.toggle('mitplus',an.ordner||an.portal);
const wahl=new URLSearchParams(location.search),ruhig=wahl.has('animiert')?false:wahl.has('ruhig')||RUHIGE_BILDER;
document.documentElement.classList.toggle('ruhig',ruhig);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,hero=$('.hero'),frame=$('.frame');
const scenes=$$('.scene'),words=$$('.swap b'),cards=$$('.card'),glow=$$('.glow img'),tag=$('.tag'),film=$('video');
const tags=[['Wohngebäude','und Hausrat'],['Kfz','für jede Strecke'],['Familie','von Anfang an'],['Gewerbe','aus einer Hand']];
const E='cubic-bezier(.65,0,.2,1)',O='cubic-bezier(.16,1,.3,1)';
const fit=()=>scenes.forEach(s=>s.style.setProperty('--h',innerWidth<561?'86%':s.dataset.h*100+'%'));fit();
let now=0,run=0;

/* Schildchen sitzt am Motiv, egal wie das Bild beschnitten ist */
function place(){const s=scenes[now],W=frame.clientWidth,H=frame.clientHeight,B=H*s.dataset.h,w=Math.max(W,B*1.7917),h=w/1.7917;
  tag.style.left=(W-w)/2+w*s.dataset.x+'px';tag.style.top=(B-h)/2+h*s.dataset.y+'px'}
function label(){tag.getAnimations().forEach(a=>a.cancel());$('strong',tag).textContent=tags[now][0];$('span',tag).textContent=tags[now][1];place();
  tag.animate([{opacity:0,transform:ruhig?'translate(-50%,0)':'translate(-50%,14px) scale(.9)'},{opacity:1,transform:'translate(-50%,0)'}],{duration:calm?1:700,delay:calm?0:900,easing:O,fill:'both'})}
function live(i){const m=$('img',scenes[i]);m.getAnimations().forEach(a=>a.cancel());
  if(calm||ruhig)return;
  m.animate([{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:9000,easing:'cubic-bezier(.2,.6,.3,1)',fill:'both'});
  if(!i&&matchMedia('(min-width:861px) and (min-height:501px)').matches){if(!film.src)film.src=film.dataset.src;film.currentTime=0;film.play().then(()=>film.classList.add('ready')).catch(()=>{})}}

/* Die Karte öffnet sich zum ganzen Bild */
function show(i){if(i===now)return;const id=++run,old=now;now=i;
  const f=frame.getBoundingClientRect(),c=$('img',cards[i]).getBoundingClientRect(),n=scenes[i];
  scenes.forEach((s,k)=>{s.classList.toggle('on',k===i||k===old);s.style.zIndex=k===i?2:k===old?1:0});
  if(!calm){n.getAnimations().forEach(a=>a.cancel());
    n.animate(ruhig?[{opacity:0},{opacity:1}]:[{clipPath:`inset(${c.top-f.top}px ${f.right-c.right}px ${f.bottom-c.bottom}px ${c.left-f.left}px round 22px)`},{clipPath:'inset(0px 0px 0px 0px round 28px)'}],{duration:ruhig?1400:1150,easing:ruhig?'ease-in-out':E})
     .finished.then(()=>{if(id===run)scenes.forEach((s,k)=>s.classList.toggle('on',k===i))}).catch(()=>{});
    words.forEach((w,k)=>{w.getAnimations().forEach(a=>a.cancel());
      if(ruhig){if(k===old)w.animate([{transform:'none',opacity:1},{transform:'none',opacity:0}],{duration:500});
        if(k===i)w.animate([{opacity:0},{opacity:1}],{duration:900,delay:500,fill:'backwards'});return}
      if(k===old)w.animate([{transform:'none',opacity:1},{transform:'translateY(-125%)',opacity:0}],{duration:600,easing:E});
      if(k===i)w.animate([{transform:'translateY(125%)'},{transform:'none'}],{duration:1100,delay:180,easing:O,fill:'backwards'})})}
  else scenes[old].classList.remove('on');
  [words,cards,glow].forEach(l=>l.forEach((e,k)=>e.classList.toggle('on',k===i)));
  live(i);label()}
cards.forEach((c,i)=>{$('button',c).addEventListener('click',()=>show(i));
  $('.ring circle',c).addEventListener('animationend',()=>{if(i===now)show((i+1)%cards.length)})});
$('.pause').addEventListener('click',e=>{const s=hero.classList.toggle('stopped');e.currentTarget.setAttribute('aria-label',s?'Bildwechsel fortsetzen':'Bildwechsel anhalten');s?film.pause():now||live(0)});
addEventListener('resize',()=>{fit();place()});
if(!calm&&!ruhig)frame.animate([{clipPath:'inset(16% 22% round 34px)'},{clipPath:'inset(0% 0% round 34px)'}],{duration:1500,easing:O});
live(0);label();

/* Einblenden, Handyleiste */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.18});
$$('.rise,.storm').forEach(e=>io.observe(e));
const glas=$('.glas');if(glas)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){glas.classList.add('in');o.disconnect()}},{threshold:.3}).observe($('.makler'));
const bar=$('.bar');new IntersectionObserver(([e])=>{const up=!e.isIntersecting;hero.classList.toggle('away',up);bar.classList.toggle('up',up);bar.inert=!up}).observe($('.big'));

/* Rückruf: geht über src/worker.js per E-Mail ans Büro, gespeichert wird nichts */
const form=$('form'),msg=$('.msg');
$$('[data-t]').forEach(a=>a.addEventListener('click',()=>form.elements.thema.value=a.dataset.t));
form.addEventListener('submit',e=>{e.preventDefault();
  const f=form.elements,leer=['name','tel'].map(n=>f[n]).filter(i=>{const b=!i.value.trim();i.setAttribute('aria-invalid',b);return b}),info=!f.erstinfo.checked;
  f.erstinfo.setAttribute('aria-invalid',info);
  msg.classList.toggle('err',!!leer.length||info);
  if(leer.length||info){msg.textContent=[leer.length&&'Bitte trag noch '+leer.map(i=>i.name==='tel'?'deine Telefonnummer':'deinen Namen').join(' und ')+' ein.',info&&'Bitte bestätige noch die Erstinformation.'].filter(Boolean).join(' ');(leer[0]||f.erstinfo).focus();return}
  const knopf=$('button',form),d=new FormData();
  d.append('formular','3');d.append('website',f.website.value);
  d.append('angaben',JSON.stringify([['Name',f.name.value],['Telefon',f.tel.value],['Thema',f.thema.value],['Erreichbar',f.zeit.value],['Erstinformation gelesen und heruntergeladen','Ja']].map(([label,value])=>({label,value:value.trim()}))));
  knopf.disabled=true;knopf.textContent='Wird gesendet …';msg.textContent='';
  fetch('/formular/senden',{method:'POST',body:d}).then(r=>r.json()).then(r=>{if(!r.ok)throw 0;
    form.reset();knopf.textContent='Gesendet';msg.textContent='Danke! Deine Anfrage ist bei uns angekommen. Wir rufen dich zurück.'})
  .catch(()=>{knopf.disabled=false;knopf.textContent='Rückruf anfragen';msg.classList.add('err');
    msg.textContent='Das hat leider nicht geklappt. Ruf uns bitte an (06361 7744) oder schreib an kunden@fvm-makler.de.'})
});
