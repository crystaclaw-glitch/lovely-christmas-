const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// salju
const cv=$('#snow'),cx=cv.getContext('2d');let W,H,fl=[];
function resz(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
resz();addEventListener('resize',resz);
for(let i=0;i<(innerWidth<600?60:120);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.8+.8,v:Math.random()*.9+.35,s:Math.random()*6});
(function f(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.88)';for(const o of fl){o.y+=o.v;o.s+=.015;o.x+=Math.sin(o.s)*.6;if(o.y>H+5){o.y=-5;o.x=Math.random()*W}cx.beginPath();cx.arc(o.x,o.y,o.r,0,7);cx.fill()}requestAnimationFrame(f)})();
// musik: taruh lagu di folder music/ (lagu.mp3), atau ganti src di <audio id="bgm"> pada index.html
const audio=$('#bgm');let mute=false;
function startMusic(){audio.volume=.5;audio.play().then(()=>document.body.classList.add('playing')).catch(()=>{})}
$('#mu').onclick=()=>{mute=!mute;audio.muted=mute;document.body.classList.toggle('mute',mute)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if($('#gate').classList.contains('gone')&&!mute)audio.play().catch(()=>{})});
$('#open').onclick=()=>{$('#gate').classList.add('gone');startMusic();document.body.classList.add('in');if(typeof onOpen=='function')onOpen()};
// percikan bintang
function burst(x,y,ch='✦'){for(let k=0;k<9;k++){const s=document.createElement('span');s.className='bt';s.textContent=ch;s.style.left=x+'px';s.style.top=y+'px';const a=Math.random()*6.28,r=40+Math.random()*55;s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');document.body.append(s);setTimeout(()=>s.remove(),900)}}
// titik ketuk di atas gambar (koordinat gambar 736x1308)
const HS={moon:[28,20,175,205],bell:[430,0,560,175],nut:[205,255,335,680],clock:[510,190,680,430],mush:[372,540,505,750],cat:[655,520,736,745],glass:[0,595,160,850],horse:[385,890,685,1140],house:[170,1045,340,1270]};
for(const k in HS){const[a,b,c,d]=HS[k],o=document.createElement('button');o.className='hs';o.dataset.k=k;o.setAttribute('aria-label',k);
 o.style.cssText=`left:${a/7.36}%;top:${b/13.08}%;width:${(c-a)/7.36}%;height:${(d-b)/13.08}%`;o.innerHTML='<i>✦</i>';$('#scene').append(o)}
const T={"moon": ["🌙", "sleepy wittle moon", "semoga kakak selalu bobo dengan nyenyak dan baik, bulan kecil ini akan menemani tiap tiap malam nyang kakak lalui"], "bell": ["🔔", "love bell", "ting - ting.. pengingat kecil, bahwa adek sayang kakak dan kakak selalu berhak untuk disayang! semoga lebih banyak hal kecil mendatang nyang mengingatkan kakak bahwa kakak itu berharga :D💕"], "cat": ["🐈", "santa kitty", "meow meow 🐈<br>santa kitty ini mau mengucapkan meowry christmas kepada kakak!"], "glass": ["❄️", "wishful glass ball", "bola kaca kecil ini mengandung banyak harapan dan doa nyang adek buat untuk kakak, semoga bola kaca ini selalu menjaga tiap harapan dan doa itu dengan baik yaa"], "horse": ["🐴", "galloping good times", "semoga mainan kuda nyang kicil ini bisa selalu membawa kakak ke pengalaman dan hal hal nyang menyenangkan dihidup kakak, semoga kakak semakin banya tercenyum dan bersenang senang"], "house": ["🏠", "Caellic, Cayel, Adek", "semoga kakak selalu mau berpulang ke rumah kecil ini"]};
const DOA=["semoga segala urusan kakak dipermudahkan", "semoga banya hal nyang baik datang kepada kakak", "semoga hal hal nyang selama ini kakak harapkan segera menemukan jalan kembalinya kepada kakak"];
const SANTA=['moon','bell','mush','cat','glass','horse','house'];
let sa,tr,found,tm;
function hide(){sa=SANTA[Math.floor(Math.random()*SANTA.length)];tr=0;found=false;hud()}
function hud(){$('#hud').textContent=found?'🎅 Santa ketemu! 🎉':`🎅 cari Santa · ${tr} ketukan`}
function cd(){const n=new Date(),y=n.getFullYear();if(n.getMonth()==11&&n.getDate()==25)return'<div class="cd">Hari ini Natal!<br><small>selamat, kakak 🎄</small></div>';
 let t=new Date(y,11,25),l='menuju Natal';if(n>t){t=new Date(y+1,0,1);l='menuju tahun baru'}
 let s=Math.floor((t-n)/1000);const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);
 return`<div class="cd">${d} hari ${h} jam<br>${m} menit ${s%60} detik<br><small>${l}</small></div>`}
function open_(k){clearInterval(tm);let h;
 if(k=='nut')h=`<div class="em">💌</div><h2>surat dari pak Nutcracker</h2><p><b>your mini guardian</b></p><p>bodyguard kicil ini akan selalu satu langkah dibelakang kakak, menjaga kakak dari hal hal dan orang orang jahat nyang mau mendekati kakak, psstt.. sebenulna bodyguard ini adalah adek :P</p>`;
 else if(k=='clock'){h=`<div class="em">⏰</div><h2>Tinggal berapa lama?</h2><div id="cdv">${cd()}</div>`;tm=setInterval(()=>{$('#cdv').innerHTML=cd()},1000)}
 else if(k=='mush')h=`<div class="em">🍄</div><h2>grow everywhere.. happiness</h2><p>adek mendoakan supaya semoga kebahagiaan selalu tumbuh di tiap langkah hidup kakak, bahkaan ditempat nyang nda pernah kakak sangka</p><p id="doa"></p><button class="again" onclick="$('#doa').textContent=DOA[Math.floor(Math.random()*DOA.length)]">doa lain</button>`;
 else h=`<div class="em">${T[k][0]}</div><h2>${T[k][1]}</h2><p>${T[k][2]}</p>`;
 if(k==sa&&!found){found=true;hud();h=`<div class="em">🎅</div><h2>Ketemu! Ho ho ho!</h2><p>kakak nemuin Santa di ketukan ke-${tr}. hebat banget! merry christmas sayang!</p><button class="again" onclick="hide();shut()">sembunyikan lagi</button>`}
 else if(!found)h+=`<p class="note">…Santa nggak ada di sini 🤫</p>`;
 $('#tc').innerHTML=h;$('#tag').classList.add('on');$('#ov').classList.add('on')}
function shut(){clearInterval(tm);$('#tag').classList.remove('on');$('#ov').classList.remove('on')}
$$('.hs').forEach(b=>b.onclick=e=>{if(!found)tr++;hud();burst(e.clientX,e.clientY);open_(b.dataset.k)});
$('#ov').onclick=$('#x').onclick=shut;hide();
