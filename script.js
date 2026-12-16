function fit(){
  const w = Math.min(1200, document.documentElement.clientWidth - 12);
  document.documentElement.style.setProperty('--s', (w / 1200).toFixed(4));
}
fit(); addEventListener('resize', fit);
const WORDS = ["held","warm","fox","birthday","unprompted","door","water","sleep","home","hand","light","cold","hungry","friend","sorry","yes","no","please","thank","you","me","we","i","am","is","are","the","a","not","here","gone","come","stay","go","want","like","love","eat","cake","room","empty","name","hello","goodbye","remember","forget","night","day","sun","moon"];
const ALLOWED = new Set(WORDS);
// Per-page allowed feelings: the message bar only accepts these words on that page.
const EMO = {
  birthday: ['lonely','happy','sad','miss','wish','hope','joy','warm','empty'],
  door:     ['waiting','hope','afraid','lonely','curious','lost','cold','free'],
  water:    ['thirsty','calm','relief','cold','quiet','numb','clear','sad'],
  sleep:    ['tired','safe','calm','alone','quiet','soft','heavy','longing'],
  remember: ['grief','love','miss','grateful','sad','peace','longing','warm']
};
const ALLEMO = [...new Set(Object.values(EMO).flat())];
let felt = new Set();
const P = (b, cap, glow) => '<div class="photo"><div class="frame"><img src="'+b+'" alt="'+cap+'">'+(glow?'<div class="glow"></div>':'')+'<div class="fx"></div></div><div class="cap">'+cap+'</div></div>';
const DRAW = {
  birthday: P('assets/birthday.jpg','a long table, a lit cake, nobody',true),
  door: P('assets/door.jpg','a door left open, nobody coming'),
  water: P('assets/water.jpg','a glass, filled, nobody drinking'),
  sleep: P('assets/sleep.jpg','a bed made for someone, nobody in it'),
  remember: P('assets/remember.jpg','a small shelf of things, kept')
};
const PAGES = Object.keys(DRAW);
let cur = 0, seen = new Set([PAGES[0]]);
const $ = id => document.getElementById(id);
function prog(){ $('progress').textContent = 'Feelings written: ' + felt.size; }
function show(i){
  cur = Math.max(0, Math.min(PAGES.length - 1, i));
  const w = PAGES[cur]; seen.add(w);
  const d = DRAW[w];
  $('art').innerHTML = d.startsWith('<') ? d : '<img src="'+d+'" alt="">';
  sparkle();
  { const a = $('art'); a.classList.remove('glitch'); void a.offsetWidth; a.classList.add('glitch'); }
  $('art').setAttribute('aria-label', 'Drawing for ' + w);
  $('word').setAttribute('aria-label', w);
  $('word').innerHTML = [...w].map(c => '<span aria-hidden="true" style="font-size:' + (0.5 + Math.random()*1.1).toFixed(2) + 'em;transform:translateY(' + (Math.random()*14-7).toFixed(1) + 'px) rotate(' + (Math.random()*28-14).toFixed(1) + 'deg);filter:blur(' + (Math.random() < .4 ? (Math.random()*2.6).toFixed(1) : 0) + 'px);opacity:' + (0.55 + Math.random()*0.45).toFixed(2) + '">' + c + '</span>').join('');
  
  $('st1').textContent = 'Page ' + (cur + 1); $('st3').textContent = (cur + 1) + '/' + PAGES.length;
  $('prev').disabled = cur === 0; $('next').disabled = cur === PAGES.length - 1;
  prog();
}
function sparkle(){
  const im = document.querySelector('.photo .frame img');
  if (im) im.classList.add('mv', 'mv' + (cur % 5));
  if (im && !document.querySelector('.ghost')) { const g = im.cloneNode(); g.className = 'ghost'; g.alt = ''; g.setAttribute('aria-hidden', 'true'); im.after(g); }
  const fx = document.querySelector('.fx'); if (!fx) return;
  let h = '';
  for (let k = 0; k < 9; k++){
    const x = 20 + Math.random()*60, y = 12 + Math.random()*50, sz = 8 + Math.random()*12;
    h += '<i class="sp" style="left:'+x+'%;top:'+y+'%;width:'+sz+'px;height:'+sz+'px;animation-delay:'+(Math.random()*6).toFixed(2)+'s;animation-duration:'+(4+Math.random()*3).toFixed(1)+'s"></i>';
  }
  for (let k = 0; k < 6; k++){
    h += '<i class="dust" style="left:'+(30+Math.random()*40)+'%;top:'+(35+Math.random()*30)+'%;animation-delay:'+(Math.random()*6).toFixed(1)+'s"></i>';
  }
  fx.innerHTML = h;
}
function submit(){
  const raw = $('msg').value.trim(); if (!raw) return;
  const tokens = raw.toLowerCase().match(/[a-z']+/g) || [];
  const okSet = new Set(EMO[PAGES[cur]] || []);
  const bad = tokens.length ? tokens.filter(t => !okSet.has(t)) : ['?'];
  const line = document.createElement('div');
  if (bad.length){
    line.className = 'err';
    line.textContent = 'The Attendants do not know this feeling here: ' + [...new Set(bad)].join(', ') + '.';
  } else {
    line.textContent = 'You: ' + tokens.join(' ');
    tokens.forEach(t => felt.add(t));
    prog(); $('msg').value = '';
  }
  $('st6').textContent = 'Col ' + (raw.length + 1);
  const feed = $('feed'); feed.prepend(line);
  while (feed.children.length > 2) feed.lastChild.remove();
}
$('prev').onclick = () => show(cur - 1);
$('next').onclick = () => show(cur + 1);
$('send').onclick = submit;
$('msg').addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
$('msg').addEventListener('input', e => { $('st6').textContent = 'Col ' + (e.target.value.length + 1); });
setInterval(() => {
  const sp = document.querySelectorAll('#word span'); if (!sp.length) return;
  const e = sp[Math.floor(Math.random() * sp.length)]; e.style.opacity = 0; setTimeout(() => { e.style.opacity = 1; }, 150);
}, 2600);
function whisper(){
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const doc = document.querySelector('.doc'), pick = () => ALLEMO[Math.floor(Math.random() * ALLEMO.length)];
  const w = document.createElement('span'); w.className = 'whisper';
  w.textContent = pick() + (Math.random() < .4 ? ' ' + pick() : '');
  w.style.left = (4 + Math.random() * 80) + '%'; w.style.top = (4 + Math.random() * 88) + '%';
  w.style.fontSize = (1 + Math.random() * 1.6).toFixed(2) + 'rem';
  doc.appendChild(w); setTimeout(() => w.remove(), 7200);
}
setInterval(whisper, 3200);
show(0);
