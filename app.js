(() => {
 const $=id=>document.getElementById(id);
 let grade=1,level='easy',totalStars=Number(localStorage.getItem('kk_stars')||0),gameType='',score=0,round=0,questions=[],answered=false,matched=[],first=null,lock=false,sound=true,finished=false;
 const bank={
  1:{
   easy:[
    ['2 + 3 = ?',['4','5','6','7'],'5','MATEMATIKA'],['Qaysi harf unli?',['M','A','S','T'],'A','ONA TILI'],['Haftada necha kun bor?',['5','6','7','8'],'7','ATROFIMIZDAGI OLAM'],['6 − 2 = ?',['3','4','5','6'],'4','MATEMATIKA'],['“Olma” nimani bildiradi?',['Meva','Hayvon','Rang','Son'],'Meva','ONA TILI'],['Qaysi faslda qor yog‘adi?',['Yoz','Bahor','Qish','Kuz'],'Qish','TABIAT']],
   medium:[
    ['8 + 7 = ?',['14','15','16','17'],'15','MATEMATIKA'],['“Ona” so‘zida nechta harf bor?',['2','3','4','5'],'3','ONA TILI'],['Bir sutkada necha soat bor?',['12','18','24','30'],'24','ATROFIMIZDAGI OLAM'],['15 − 8 = ?',['6','7','8','9'],'7','MATEMATIKA'],['Qaysi so‘z hayvon nomi?',['Daraxt','Quyon','Qalam','Bulut'],'Quyon','ONA TILI'],['O‘simlikning yer ostidagi qismi qaysi?',['Barg','Gul','Ildiz','Meva'],'Ildiz','TABIAT']],
   hard:[
    ['9 + 8 − 5 = ?',['10','11','12','13'],'12','MATEMATIKA'],['“Maktab” so‘zida nechta bo‘g‘in bor?',['1','2','3','4'],'2','ONA TILI'],['Bir haftada necha soat bor?',['148','158','168','178'],'168','ATROFIMIZDAGI OLAM'],['20 − 7 + 4 = ?',['15','16','17','18'],'17','MATEMATIKA'],['Qaysi gap so‘roq gap?',['Men keldim.','Sen keldingmi?','Bahor keldi.','Kitobni ol.'],'Sen keldingmi?','ONA TILI'],['Suv qaysi holatlarda bo‘lishi mumkin?',['Faqat suyuq','Qattiq va suyuq','Qattiq, suyuq, gaz','Faqat gaz'],'Qattiq, suyuq, gaz','TABIAT']]
  },
  2:{
   easy:[
    ['12 + 5 = ?',['16','17','18','19'],'17','MATEMATIKA'],['“Kitob” so‘zida nechta harf bor?',['4','5','6','7'],'5','ONA TILI'],['Bir yilda nechta oy bor?',['10','11','12','13'],'12','ATROFIMIZDAGI OLAM'],['20 − 6 = ?',['12','13','14','15'],'14','MATEMATIKA'],['Qaysi hayvon sut beradi?',['Baliq','Sigir','Ilon','Qurbaqa'],'Sigir','TABIAT'],['Gap oxiriga odatda nima qo‘yiladi?',['Nuqta','Qavs','Chiziq','Tire'],'Nuqta','ONA TILI']],
    medium:[
    ['6 × 3 = ?',['16','18','20','21'],'18','MATEMATIKA'],['“Chiroyli” so‘ziga yaqin ma’noli so‘z?',['Go‘zal','Xunuk','Baland','Tez'],'Go‘zal','ONA TILI'],['Bir soatda necha daqiqa bor?',['30','50','60','100'],'60','ATROFIMIZDAGI OLAM'],['42 ÷ 6 = ?',['6','7','8','9'],'7','MATEMATIKA'],['Qaysi biri uy hayvoni?',['Bo‘ri','Tulki','Qo‘y','Ayiq'],'Qo‘y','TABIAT'],['Ot qanday so‘roqlarga javob bo‘ladi?',['Qanday?','Kim? Nima?','Nima qildi?','Nechta?'],'Kim? Nima?','ONA TILI']],
   hard:[
    ['8 × 4 + 6 = ?',['36','38','40','42'],'38','MATEMATIKA'],['“Do‘stlik” so‘zida nechta bo‘g‘in bor?',['1','2','3','4'],'2','ONA TILI'],['2 soat 15 daqiqa necha daqiqa?',['125','130','135','145'],'135','ATROFIMIZDAGI OLAM'],['72 ÷ 8 + 9 = ?',['16','17','18','19'],'18','MATEMATIKA'],['Suvning muzlagan holati nima?',['Bug‘','Muz','Yomg‘ir','Shudring'],'Muz','TABIAT'],['Qaysi so‘z qarama-qarshi ma’noli juftlik hosil qiladi?',['Katta–ulkan','Chiroyli–go‘zal','Issiq–sovuq','Tez–chaqqon'],'Issiq–sovuq','ONA TILI']]
  },
  3:{
   easy:[
    ['7 × 4 = ?',['24','26','28','32'],'28','MATEMATIKA'],['“Chiroyli” so‘ziga ma’nodosh so‘z?',['Go‘zal','Xunuk','Katta','Tez'],'Go‘zal','ONA TILI'],['Yerning tabiiy yo‘ldoshi nima?',['Quyosh','Mars','Oy','Yulduz'],'Oy','TABIAT'],['36 ÷ 4 = ?',['7','8','9','10'],'9','MATEMATIKA'],['Suv necha °C da muzlaydi?',['0°C','10°C','50°C','100°C'],'0°C','TABIAT'],['Fe’l nimani bildiradi?',['Predmet nomi','Harakat','Belgi','Son'],'Harakat','ONA TILI']],
   medium:[
    ['125 + 75 = ?',['190','195','200','205'],'200','MATEMATIKA'],['“Jasur” so‘zining ma’nodoshini top.',['Qo‘rqoq','Botir','Dangasa','Xafa'],'Botir','ONA TILI'],['O‘simlik oziqni asosan qaysi qismida hosil qiladi?',['Bargida','Ildizida','Gulida','Mevasida'],'Bargida','TABIAT'],['9 × 8 − 16 = ?',['54','56','58','60'],'56','MATEMATIKA'],['Yer Quyosh atrofini taxminan qancha vaqtda aylanadi?',['Bir oy','Bir yil','Bir hafta','Bir kun'],'Bir yil','TABIAT'],['Sifat qaysi so‘roqqa javob bo‘ladi?',['Kim?','Nima qildi?','Qanday?','Nechta?'],'Qanday?','ONA TILI']],
   hard:[
    ['240 ÷ 6 + 35 = ?',['65','70','75','80'],'75','MATEMATIKA'],['“Mehnatkash” so‘zining ma’nodoshini top.',['Ishchan','Dangasa','Quvnoq','Sokin'],'Ishchan','ONA TILI'],['Bir sutka necha sekund?',['864','8640','86400','864000'],'86400','ATROFIMIZDAGI OLAM'],['125 × 4 − 150 = ?',['250','300','350','400'],'350','MATEMATIKA'],['Tabiatda suvning bug‘ga aylanishi nima deyiladi?',['Muzlash','Bug‘lanish','Erish','Yog‘ish'],'Bug‘lanish','TABIAT'],['Gapning bosh bo‘laklari qaysilar?',['Aniqlovchi va hol','Ega va kesim','To‘ldiruvchi va hol','Faqat ega'],'Ega va kesim','ONA TILI']]
  },
  4:{
   easy:[
    ['125 × 3 = ?',['325','350','375','400'],'375','MATEMATIKA'],['“Vatan” so‘ziga ma’nodosh so‘z?',['Yurt','Daryo','Shahar','Maktab'],'Yurt','ONA TILI'],['Bir asr necha yil?',['10','50','100','1000'],'100','TARIX'],['144 ÷ 12 = ?',['10','11','12','13'],'12','MATEMATIKA'],['Quyosh sistemasidagi eng katta sayyora?',['Yer','Mars','Yupiter','Venera'],'Yupiter','TABIAT'],['Fe’l nimani bildiradi?',['Predmet nomi','Harakat','Belgi','Son'],'Harakat','ONA TILI']],
    medium:[
    ['36 × 5 − 40 = ?',['120','130','140','150'],'140','MATEMATIKA'],['“Ziyrak” so‘zining ma’nodoshi?',['Hushyor','Uyquchi','Sekin','Xafa'],'Hushyor','ONA TILI'],['Yerning o‘z o‘qi atrofida aylanishi nimani yuzaga keltiradi?',['Fasllarni','Kun va tunni','Yilni','Yomg‘irni'],'Kun va tunni','TABIAT'],['3/4 ning 20 ga teng qiymati?',['10','12','15','18'],'15','MATEMATIKA'],['O‘zbekiston Respublikasining davlat tili qaysi?',['Rus tili','Ingliz tili','O‘zbek tili','Tojik tili'],'O‘zbek tili','TARBIYA'],['Sifat qanday belgini bildiradi?',['Harakatni','Predmet belgisini','Miqdorni','Vaqtni'],'Predmet belgisini','ONA TILI']],
    hard:[
    ['(480 ÷ 8) × 7 = ?',['400','410','420','430'],'420','MATEMATIKA'],['“Saxovat” so‘ziga zid ma’noli so‘z?',['Muruvvat','Mehr','Xasislik','Yordam'],'Xasislik','ONA TILI'],['3 km 250 m necha metr?',['3025','3205','3250','3500'],'3250','MATEMATIKA'],['1/2 + 1/4 = ?',['1/4','2/4','3/4','4/4'],'3/4','MATEMATIKA'],['Suv aylanishida bulutlar qanday hosil bo‘ladi?',['Suv bug‘i sovib tomchilanishidan','Tuproq qizishidan','Muz erishidan','Shamol to‘xtashidan'],'Suv bug‘i sovib tomchilanishidan','TABIAT'],['Matnda asosiy fikr nima deb ataladi?',['Sarlavha','Matnning bosh g‘oyasi','Birinchi harf','Tinish belgisi'],'Matnning bosh g‘oyasi','ONA TILI']]
  }
 };
 const levelNames={easy:'Oson',medium:'O‘rta',hard:'Qiyin'};
 const memorySets={easy:['🍎','🐸','🚀','🌻'],medium:['🍎','🐸','🚀','🌻','🐱','⚽'],hard:['🍎','🐸','🚀','🌻','🐱','⚽','🦋','🍉']};
 function updateStars(){ $('totalStars').textContent=totalStars;$('homeStars').textContent=totalStars;localStorage.setItem('kk_stars',totalStars);}
 updateStars();
 document.querySelectorAll('.grade-card').forEach(b=>b.addEventListener('click',()=>{grade=+b.dataset.grade;document.querySelectorAll('.grade-card').forEach(x=>x.classList.toggle('selected',x===b));}));
 document.querySelectorAll('.level-card').forEach(b=>b.addEventListener('click',()=>{level=b.dataset.level;document.querySelectorAll('.level-card').forEach(x=>x.classList.toggle('selected',x===b));}));
 $('exploreBtn').onclick=()=>$('gamesSection').scrollIntoView({behavior:'smooth'});
 document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>startGame(b.dataset.game));
 $('backBtn').onclick=showHome;$('restartBtn').onclick=()=>startGame(gameType);
 $('soundBtn').onclick=()=>{sound=!sound;$('soundBtn').textContent=sound?'🔊':'🔇';};
 function beep(ok=true){if(!sound)return;try{const C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=ok?660:190;g.gain.value=.045;o.start();o.stop(c.currentTime+.1);}catch(e){}}
 function resetQuestionMarkup(){ $('questionBox').innerHTML='<span class="question-topic" id="topic">MATEMATIKA</span><h2 id="question"></h2><div id="answers" class="answers"></div><p id="feedback" class="feedback" aria-live="polite">To‘g‘ri javobni tanla!</p>'; }
 function startGame(type){
  gameType=type;score=0;round=0;answered=false;matched=[];first=null;lock=false;finished=false;
  $('home').classList.add('hidden');$('game').classList.remove('hidden');$('gameStars').textContent=totalStars;
  $('raceTrack').classList.toggle('hidden',type!=='race');$('questionBox').classList.toggle('hidden',type!=='race'&&type!=='quiz');$('memoryBoard').classList.toggle('hidden',type!=='memory');$('catchBoard').classList.toggle('hidden',type!=='catch');
  $('activeTitle').textContent=({race:'🏁 Bilimlar poygasi',quiz:'📚 Bilimdon viktorinasi',memory:'🧠 Juftini top',catch:'🌟 Yulduzlarni tut'})[type];
  $('restartBtn').textContent='↻ Qayta boshlash';$('nextBtn').classList.add('hidden');
  questions=[...bank[grade][level]].sort(()=>Math.random()-.5);
  if(type==='race'||type==='quiz'){resetQuestionMarkup();showQuestion();}
  if(type==='memory')makeMemory();
  if(type==='catch')makeCatch();
 }
 function showQuestion(){
  if(round>=questions.length){finish();return;}answered=false;let q=questions[round];
  $('roundLabel').textContent=`${round+1}-savol / ${questions.length}`;$('scoreLabel').textContent=`Hisob: ${score}`;
  $('topic').textContent=q[3];$('question').textContent=q[0];$('feedback').textContent='To‘g‘ri javobni tanla!';$('feedback').className='feedback';$('nextBtn').classList.add('hidden');$('answers').innerHTML='';
  q[1].forEach(a=>{let b=document.createElement('button');b.className='answer-btn';b.textContent=a;b.onclick=()=>chooseAnswer(b,a,q[2]);$('answers').appendChild(b);});
 }
 function chooseAnswer(btn,answer,correct){
  if(answered)return;answered=true;let good=answer===correct;
  document.querySelectorAll('.answer-btn').forEach(b=>{b.disabled=true;if(b.textContent===correct)b.classList.add('correct');});
  if(!good)btn.classList.add('wrong');else{score+=10;beep(true);$('feedback').textContent='Barakalla! To‘g‘ri javob! ⭐';$('feedback').className='feedback good';}
  if(!good){beep(false);$('feedback').textContent='Yana harakat qilamiz! To‘g‘ri javob: '+correct;$('feedback').className='feedback bad';}
  if(gameType==='race'){$('playerCar').style.left=Math.min(85,5+score*.8)+'%';$('opponentCar').style.left=Math.min(65,5+round*7)+'%';}
  $('scoreLabel').textContent=`Hisob: ${score}`;$('nextBtn').classList.remove('hidden');$('nextBtn').textContent=round===questions.length-1?'NATIJANI KO‘R ➜':'KEYINGI SAVOL ➜';
 }
 $('nextBtn').onclick=()=>{if(!answered)return;round++;showQuestion();};
 function makeMemory(){
  const icons=memorySets[level],deck=[...icons,...icons].sort(()=>Math.random()-.5);matched=[];first=null;lock=false;
  $('roundLabel').textContent=`Juftlarni top: ${icons.length} ta`; $('scoreLabel').textContent=`Topilgan juft: 0 / ${icons.length}`;$('memoryBoard').innerHTML='';
  $('memoryBoard').style.gridTemplateColumns=icons.length===4?'repeat(4,1fr)':icons.length===6?'repeat(4,1fr)':'repeat(4,1fr)';
  deck.forEach(v=>{let b=document.createElement('button');b.className='memory-tile';b.textContent='❔';b.dataset.value=v;b.onclick=()=>flip(b,icons.length);$('memoryBoard').appendChild(b);});
 }
 function flip(btn,total){
  if(lock||btn.classList.contains('open')||btn.classList.contains('done'))return;btn.classList.add('open');btn.textContent=btn.dataset.value;
  if(!first){first=btn;return;}
  if(first.dataset.value===btn.dataset.value){first.classList.add('done');btn.classList.add('done');matched.push(btn);first=null;score+=10;$('scoreLabel').textContent=`Topilgan juft: ${matched.length} / ${total}`;beep(true);if(matched.length===total)finish();}
  else{lock=true;let old=first;first=null;beep(false);setTimeout(()=>{old.classList.remove('open');btn.classList.remove('open');old.textContent=btn.textContent='❔';lock=false;},700);}
 }
 function makeCatch(){round=0;$('roundLabel').textContent='To‘g‘ri javobni tanla!';$('scoreLabel').textContent='Hisob: 0';renderCatch();}
 function renderCatch(){
  if(round>=questions.length){finish();return;}let q=questions[round];
  $('roundLabel').textContent=`${round+1}-topshiriq / ${questions.length}`;
  $('catchBoard').innerHTML=`<div class="catch-prompt">🦊 Tulkiga yordam ber!</div><div class="catch-question">${q[0]}</div><div class="catch-prompt">To‘g‘ri javobni tanla:</div><div class="catch-options"></div>`;
  q[1].forEach((a,i)=>{let b=document.createElement('button');b.className='catch-option';b.textContent=['🍎 ','🍐 ','🍊 ','🍇 '][i]+a;b.onclick=()=>{if(b.parentElement.dataset.done)return;b.parentElement.dataset.done='1';if(a===q[2]){score+=10;b.classList.add('correct');b.textContent='⭐ '+a;beep(true);}else{b.textContent='🙈 '+a;beep(false);} $('scoreLabel').textContent=`Hisob: ${score}`;round++;setTimeout(renderCatch,450);};$('catchBoard').querySelector('.catch-options').appendChild(b);});
 }
 function finish(){
  if(finished)return;finished=true;let gained=Math.max(1,Math.floor(score/10));totalStars+=gained;updateStars();$('gameStars').textContent=totalStars;
  let msg=gameType==='memory'?'Ajoyib xotira! Barcha juftliklarni topding.':`Sen ${score} ball to‘plading!`;
  if(gameType==='race')msg=`Marraga yetding! ${score} ball!`;
  $('activeTitle').textContent='🎉 Barakalla!';$('roundLabel').textContent='O‘YIN YAKUNLANDI';$('scoreLabel').textContent=`+${gained} yulduz`;
  const result=`<div style="padding:25px 5px;text-align:center"><div style="font-size:54px">🏆</div><h2>${msg}</h2><p>${grade}-sinf · ${levelNames[level]} daraja</p><p>Yana o‘ynab ko‘r!</p></div>`;
  if(gameType==='race'||gameType==='quiz')$('questionBox').innerHTML=result;
  else if(gameType==='memory')$('memoryBoard').innerHTML=`<div style="grid-column:1/-1">${result}</div>`;
  else $('catchBoard').innerHTML=result;
  $('nextBtn').classList.add('hidden');$('celebrate').classList.remove('hidden');setTimeout(()=>$('celebrate').classList.add('hidden'),1700);beep(true);
 }
 function showHome(){$('game').classList.add('hidden');$('home').classList.remove('hidden');updateStars();}
})();