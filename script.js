/* ---------- 1. TEXT IN 3 LANGUAGES: edit freely ---------- */
const T={
en:{name:"Giorgi Shishinashvili",n_about:"About",n_why:"Why choose me",n_skills:"Skills",n_docs:"Diplomas",n_contact:"Contact",sk1:"Communication",sk2:"Critical thinking",sk3:"Teamwork",sk4:"Time management",sk5:"Quick learning",sk6:"Georgian & English",sk7:"Programming",sk8:"Python basics",sk9:"Roblox game development",sk10:"Game design",sk11:"Problem solving",sk12:"Research & presentations",sk13:"Media literacy",sk14:"History & culture",
 hello:"Hello, I am",role:"A motivated student ready to learn, grow and make the most of every opportunity at university.",cta:"Why me?",hi:"Hello",
 about:"I am Giorgi Shishinashvili, a student from Georgia who wants to continue my education at your university. I speak fluent Georgian and English, I enjoy learning, and I am ready to work hard to reach my goals. I take part in international conferences, where I have won second and third place, and I have completed programmes such as Stanford's Code in Place and SKILLWILL's Programming From Zero. Besides my studies, I am interested in history, culture and media literacy, and I enjoy building games in Roblox, which taught me how to solve problems and take a project from idea to result. Below you can see why I would be a good student, and you can check my diplomas and certificates.",
 w1t:"Hardworking",w1p:"I study consistently, meet deadlines and put real effort into every assignment.",
 w2t:"Curious",w2p:"I ask questions, dig deeper than the textbook and enjoy understanding why things work.",
 w3t:"Team player",w3p:"I work well in groups, respect other opinions and help classmates succeed.",
 w4t:"Two languages",w4p:"I speak fluent Georgian and English, so I can follow lectures and materials in both.",
 w5t:"Disciplined",w5p:"I manage my time well and stay calm during exams and busy periods.",
 w6t:"Ready to contribute",w6p:"I want to take part in university life, learn from every course and give back to the community.",
 w7t:"Proven results",w7p:"I have taken 2nd and 3rd place at the international conference «British, American and Georgian Studies», which shows I can research, present and compete at a high level.",
 w8t:"Tech skills",w8p:"I completed Stanford's Code in Place and SKILLWILL's Programming From Zero, and I build my own games in Roblox.",
 w9t:"Wide interests",w9p:"From history and the National Archives project to a medical weekend school, I like exploring new fields and connecting ideas.",
 w10t:"Global mindset",w10p:"I take part in international conferences and cultural projects, and I enjoy meeting people from different countries and backgrounds.",
 docempty:"Diplomas and certificates will appear here.",
 more:"Read more"},
ka:{name:"გიორგი შიშინაშვილი",n_about:"ჩემ შესახებ",n_why:"რატომ უნდა მიმიღოთ",n_skills:"უნარები",n_docs:"დიპლომები",n_contact:"კონტაქტი",sk1:"კომუნიკაცია",sk2:"კრიტიკული აზროვნება",sk3:"გუნდური მუშაობა",sk4:"დროის მართვა",sk5:"სწრაფი სწავლა",sk6:"ქართული და ინგლისური",sk7:"პროგრამირება",sk8:"Python-ის საფუძვლები",sk9:"Roblox-ის თამაშების შექმნა",sk10:"გეიმ დიზაინი",sk11:"პრობლემების გადაჭრა",sk12:"კვლევა და პრეზენტაცია",sk13:"მედიაწიგნიერება",sk14:"ისტორია და კულტურა",
 hello:"გამარჯობა, მე ვარ",role:"მოტივირებული სტუდენტი, რომელიც მზადაა ისწავლოს, განვითარდეს და უნივერსიტეტის ყველა შესაძლებლობა გამოიყენოს.",cta:"რატომ მე?",hi:"გამარჯობა",
 about:"მე ვარ გიორგი შიშინაშვილი, მოსწავლე საქართველოდან, რომელსაც სურს განათლების გაგრძელება თქვენს უნივერსიტეტში. თავისუფლად ვფლობ ქართულსა და ინგლისურ ენებს, მიყვარს სწავლა და მზად ვარ შრომისთვის, რათა მიზნებს მივაღწიო. მონაწილეობას ვიღებ საერთაშორისო კონფერენციებში, სადაც მეორე და მესამე ადგილებიც მაქვს მოპოვებული, და წარმატებით გავიარე ისეთი პროგრამები, როგორიცაა Stanford-ის Code in Place და SKILLWILL-ის Programming From Zero. სწავლის გარდა, მაინტერესებს ისტორია, კულტურა და მედიაწიგნიერება, ასევე მიყვარს Roblox-ში თამაშების შექმნა, რამაც მასწავლა პრობლემების გადაჭრა და პროექტის იდეიდან შედეგამდე მიყვანა. ქვემოთ ნახავთ, რატომ ვიქნები კარგი სტუდენტი, და შეგიძლიათ გაეცნოთ ჩემს დიპლომებსა და სერტიფიკატებს.",
 w1t:"შრომისმოყვარე",w1p:"სისტემატურად ვსწავლობ, ვადებს ვიცავ და ყველა დავალებას გულმოდგინედ ვასრულებ.",
 w2t:"ცნობისმოყვარე",w2p:"კითხვებს ვსვამ, სახელმძღვანელოზე ღრმად ვიკვლევ და მომწონს იმის გაგება, რატომ მუშაობს ყველაფერი.",
 w3t:"გუნდური მუშაობა",w3p:"ჯგუფში კარგად ვმუშაობ, სხვის აზრს პატივს ვცემ და თანაკურსელებს წარმატებაში ვეხმარები.",
 w4t:"ორი ენა",w4p:"თავისუფლად ვფლობ ქართულსა და ინგლისურ ენებს, ამიტომ ლექციებსა და მასალებს ორივე ენაზე ვიგებ.",
 w5t:"დისციპლინირებული",w5p:"დროს კარგად ვმართავ და გამოცდებისა და დატვირთულ პერიოდებში სიმშვიდეს ვინარჩუნებ.",
 w6t:"მზად ვარ წვლილის შესატანად",w6p:"მინდა უნივერსიტეტის ცხოვრებაში ჩავერთო, ყველა კურსიდან ბევრი ვისწავლო და ეს ცოდნა პრაქტიკაში გამოვიყენო.",
 w7t:"დადასტურებული შედეგები",w7p:"საერთაშორისო კონფერენციებზე „British, American and Georgian Studies“ მეორე და მესამე ადგილები მაქვს მოპოვებული, რაც აჩვენებს, რომ შემიძლია კვლევა, პრეზენტაცია და მაღალ დონეზე კონკურენცია.",
 w8t:"ტექნიკური უნარები",w8p:"გავიარე Stanford-ის Code in Place და SKILLWILL-ის Programming From Zero და Roblox-ში საკუთარ თამაშებს ვქმნი.",
 w9t:"ფართო ინტერესები",w9p:"ისტორიიდან და ეროვნული არქივის პროექტიდან სამედიცინო საკვირაო სკოლამდე, მიყვარს ახალი სფეროების შესწავლა და იდეების დაკავშირება.",
 w10t:"გლობალური აზროვნება",w10p:"მონაწილეობას ვიღებ საერთაშორისო კონფერენციებსა და კულტურულ პროექტებში და მიყვარს სხვადასხვა ქვეყნისა და გარემოს ადამიანებთან ურთიერთობა.",
 docempty:"დიპლომები და სერტიფიკატები აქ გამოჩნდება.",
 more:"ვრცლად"},
ru:{name:"Гиорги Шишинашвили",n_about:"Обо мне",n_why:"Почему стоит выбрать меня",n_skills:"Навыки",n_docs:"Дипломы",n_contact:"Контакты",sk1:"Коммуникация",sk2:"Критическое мышление",sk3:"Командная работа",sk4:"Управление временем",sk5:"Быстрое обучение",sk6:"Грузинский и английский",sk7:"Программирование",sk8:"Основы Python",sk9:"Разработка игр в Roblox",sk10:"Геймдизайн",sk11:"Решение задач",sk12:"Исследования и презентации",sk13:"Медиаграмотность",sk14:"История и культура",
 hello:"Здравствуйте, я",role:"Мотивированный студент, готовый учиться, развиваться и использовать все возможности университета.",cta:"Почему я?",hi:"Привет",
 about:"Меня зовут Гиорги Шишинашвили, я студент из Грузии и хочу продолжить обучение в вашем университете. Я свободно говорю на грузинском и английском, люблю учиться и готов много работать ради своих целей. Я участвую в международных конференциях, где занимал второе и третье места, и успешно прошёл такие программы, как Code in Place от Стэнфорда и Programming From Zero от SKILLWILL. Помимо учёбы меня интересуют история, культура и медиаграмотность, а ещё я люблю создавать игры в Roblox, что научило меня решать задачи и доводить проект от идеи до результата. Ниже вы увидите, почему я стану хорошим студентом, а также сможете ознакомиться с моими дипломами и сертификатами.",
 w1t:"Трудолюбие",w1p:"Я учусь регулярно, соблюдаю сроки и вкладываю реальные усилия в каждое задание.",
 w2t:"Любознательность",w2p:"Я задаю вопросы, копаю глубже учебника и люблю понимать, почему всё работает именно так.",
 w3t:"Командный игрок",w3p:"Хорошо работаю в группе, уважаю чужое мнение и помогаю одногруппникам добиваться успеха.",
 w4t:"Два языка",w4p:"Я свободно говорю на грузинском и английском, поэтому понимаю лекции и материалы на обоих языках.",
 w5t:"Дисциплина",w5p:"Хорошо управляю временем и сохраняю спокойствие во время экзаменов и напряжённых периодов.",
 w6t:"Готов вносить вклад",w6p:"Я хочу участвовать в жизни университета, учиться на каждом курсе и приносить пользу сообществу.",
 w7t:"Подтверждённые результаты",w7p:"Я занимал 2-е и 3-е места на международной конференции «British, American and Georgian Studies», что показывает мою способность исследовать, выступать и конкурировать на высоком уровне.",
 w8t:"Технические навыки",w8p:"Я прошёл Code in Place от Стэнфорда и Programming From Zero от SKILLWILL, а также создаю собственные игры в Roblox.",
 w9t:"Широкие интересы",w9p:"От истории и проекта Национального архива до медицинской воскресной школы — мне нравится изучать новые области и связывать идеи.",
 w10t:"Глобальное мышление",w10p:"Я участвую в международных конференциях и культурных проектах и люблю общаться с людьми из разных стран и сред.",
 docempty:"Дипломы и сертификаты появятся здесь.",
 more:"Подробнее"}
};

/* ---------- 2. YOUR DIPLOMAS (only you can add them, here in the code) ----------
   1) Put the image in the "docs" folder.
   2) Copy one block below, change src, title and text.
   Visitors see the title on the card; when they click it, they see the image and your text.

   RULES FOR EDITING:
   - Each certificate has its own title and text in en / ka / ru.
   - Keep every text on ONE line (do not press Enter inside the quotes).
   - Keep a comma between blocks.
   - Inside "..." do not type a plain double quote ("); use « » „ “ or ' instead.
*/
const DOCS=[
  {
    src:"docs/Stanford Code in Place Certificate.png",
    title:{en:"Stanford Code in Place", ka:"Stanford Code in Place", ru:"Stanford Code in Place"},
    text:{
      en:"I received this certificate from Stanford University for successfully completing the Code in Place programme in 2026.",
      ka:"ეს სერტიფიკატი მომენიჭა Stanford University-ის მიერ, Code in Place პროგრამის წარმატებით დასრულებისთვის 2026 წელს.",
      ru:"Этот сертификат я получил от Стэнфордского университета за успешное завершение программы Code in Place в 2026 году."
    }
  },
  {
    src:"docs/Rotated Purple Programming Certificate.png",
    title:{en:"SKILLWILL: Programming From Zero", ka:"SKILLWILL: Programming From Zero", ru:"SKILLWILL: Programming From Zero"},
    text:{
      en:"I received this certificate from SKILLWILL College for successfully completing the Programming From Zero programme in 2024.",
      ka:"ეს სერტიფიკატი მომენიჭა კოლეჯ SKILLWILL-ის მიერ, Programming From Zero პროგრამის წარმატებით დასრულებისთვის 2024 წელს.",
      ru:"Этот сертификат я получил от колледжа SKILLWILL за успешное завершение программы Programming From Zero в 2024 году."
    }
  },
  {
    src:"docs/Academic Excellence Certificate with Blue Seals.png",
    title:{en:"2nd place at an international conference", ka:"მე-2 ადგილი საერთაშორისო კონფერენციაზე", ru:"2-е место на международной конференции"},
    text:{
      en:"I received this certificate for taking second place at the international conference «British, American and Georgian Studies» in 2025.",
      ka:"ეს სერტიფიკატი მომენიჭა British, American and Georgian Studies საერთაშორისო კონფერენციაზე მეორე ადგილზე გასვლისთვის 2025 წელს.",
      ru:"Этот сертификат я получил за второе место на международной конференции «British, American and Georgian Studies» в 2025 году."
    }
  },
  {
    src:"docs/IMG_5656.png",
    title:{en:"National Archives of Georgia project", ka:"საქართველოს ეროვნული არქივის პროექტი", ru:"Проект Национального архива Грузии"},
    text:{
      en:"I received this certificate for taking part in the National Archives of Georgia project «The First Democratic Republic of Georgia» in 2025.",
      ka:"ეს სერტიფიკატი მომენიჭა საქართველოს ეროვნული არქივის პროექტში „საქართველოს პირველი დემოკრატიული რესპუბლიკა“ მონაწილეობისთვის 2025 წელს.",
      ru:"Этот сертификат я получил за участие в проекте Национального архива Грузии «Первая Демократическая Республика Грузия» в 2025 году."
    }
  },
  {
    src:"docs/IMG_5658.png",
    title:{en:"Tourism conference", ka:"ტურიზმის კონფერენცია", ru:"Конференция по туризму"},
    text:{
      en:"I received this certificate for taking part in the international conference «Georgia's Tourism Potential, Challenges and Solutions» in 2024.",
      ka:"ეს სერტიფიკატი მომენიჭა „საქართველოს ტურისტული პოტენციალი, გამოწვევები და გადაჭრის გზები“ საერთაშორისო კონფერენციაში მონაწილეობისთვის 2024 წელს.",
      ru:"Этот сертификат я получил за участие в международной конференции «Туристический потенциал Грузии, вызовы и пути решения» в 2024 году."
    }
  },
  {
    src:"docs/IMG_5662.png",
    title:{en:"BAGS Conference 2024", ka:"BAGS კონფერენცია 2024", ru:"Конференция BAGS 2024"},
    text:{
      en:"I received this certificate for taking part in the international conference «British, American and Georgian Studies» in 2024.",
      ka:"ეს სერტიფიკატი მომენიჭა British, American and Georgian Studies საერთაშორისო კონფერენციაზე მონაწილეობისთვის 2024 წელს.",
      ru:"Этот сертификат я получил за участие в международной конференции «British, American and Georgian Studies» в 2024 году."
    }
  },
  {
    src:"docs/IMG_5663.png",
    title:{en:"BAGS Conference 2025", ka:"BAGS კონფერენცია 2025", ru:"Конференция BAGS 2025"},
    text:{
      en:"I received this certificate for taking part in the international conference «British, American and Georgian Studies» in 2025.",
      ka:"ეს სერტიფიკატი მომენიჭა British, American and Georgian Studies საერთაშორისო კონფერენციაზე მონაწილეობისთვის 2025 წელს.",
      ru:"Этот сертификат я получил за участие в международной конференции «British, American and Georgian Studies» в 2025 году."
    }
  },
  {
    src:"docs/IMG_5664.png",
    title:{en:"Physical activity diploma", ka:"ფიზიკური აქტივობის დიპლომი", ru:"Диплом за физическую активность"},
    text:{
      en:"I was given this diploma for active participation in events promoting physical activity in 2019.",
      ka:"ეს დიპლომი გადმომეცა ფიზიკური აქტივობის საპოპულარიზაციო ღონისძიებებში აქტიური მონაწილეობისათვის 2019 წელს.",
      ru:"Этот диплом мне вручили за активное участие в мероприятиях по популяризации физической активности в 2019 году."
    }
  },
  {
    src:"docs/IMG_5665.png",
    title:{en:"Medical Weekend School", ka:"სამედიცინო საკვირაო სკოლა", ru:"Медицинская воскресная школа"},
    text:{
      en:"I received this certificate for successfully completing the Medical Weekend School in 2025.",
      ka:"ეს სერტიფიკატი მომენიჭა სამედიცინო საკვირაო სკოლის წარმატებით დასრულებისთვის 2025 წელს.",
      ru:"Этот сертификат я получил за успешное окончание медицинской воскресной школы в 2025 году."
    }
  },
  {
    src:"docs/IMG_5666.png",
    title:{en:"Youth and Global Opportunities", ka:"Youth and Global Opportunities", ru:"Youth and Global Opportunities"},
    text:{
      en:"I received this certificate for taking part in the «Youth and Global Opportunities Conference 2024».",
      ka:"ეს სერტიფიკატი მომენიჭა „Youth and Global Opportunities Conference 2024“-ში მონაწილეობისთვის.",
      ru:"Этот сертификат я получил за участие в конференции «Youth and Global Opportunities Conference 2024»."
    }
  },
  {
    src:"docs/IMG_5667.png",
    title:{en:"Cultural relations diploma", ka:"კულტურული ურთიერთობების დიპლომი", ru:"Диплом за культурные связи"},
    text:{
      en:"I was awarded this diploma for my contribution to strengthening cultural relations between nations in 2025.",
      ka:"ეს დიპლომი მომანიჭეს ერებს შორის კულტურული ურთიერთობების განმტკიცებაში შეტანილი წვლილისთვის 2025 წელს.",
      ru:"Этот диплом мне присудили за вклад в укрепление культурных связей между народами в 2025 году."
    }
  },
  {
    src:"docs/IMG_5668.png",
    title:{en:"Media literacy olympiad", ka:"მედიაწიგნიერების ოლიმპიადა", ru:"Олимпиада по медиаграмотности"},
    text:{
      en:"I received this certificate for taking part in the Media Literacy Olympiad in 2024.",
      ka:"ეს სერტიფიკატი მომენიჭა მედიაწიგნიერების ოლიმპიადაში მონაწილეობისთვის 2024 წელს.",
      ru:"Этот сертификат я получил за участие в олимпиаде по медиаграмотности в 2024 году."
    }
  },
  {
    src:"docs/wereteli.png",
    title:{en:"3rd place at an international conference", ka:"მე-3 ადგილი საერთაშორისო კონფერენციაზე", ru:"3-е место на международной конференции"},
    text:{
      en:"I received this certificate for taking third place at the international conference «British, American and Georgian Studies» in 2024.",
      ka:"ეს სერტიფიკატი მომენიჭა British, American and Georgian Studies საერთაშორისო კონფერენციაზე მესამე ადგილზე გასვლისთვის 2024 წელს.",
      ru:"Этот сертификат я получил за третье место на международной конференции «British, American and Georgian Studies» в 2024 году."
    }
  }
];

/* ---------- code below: no need to edit ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const shutter=$("#shutter");
let lang=localStorage.getItem("lang")||"en";
function apply(l){
  lang=l;document.documentElement.lang=l;
  $$("[data-i]").forEach(e=>e.textContent=T[l][e.dataset.i]);
  $$(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===l));
  $$(".doc b[data-t]").forEach(e=>e.textContent=JSON.parse(e.dataset.t)[l]||"");
  try{localStorage.setItem("lang",l)}catch(e){}
  if(window.lbReady){refreshLb();buildDots()}
}
function change(l){
  if(l===lang)return;
  $("#sw").textContent=T[l].hi;
  shutter.className="down";void shutter.offsetWidth;shutter.className="";           // slide in from below
  setTimeout(()=>{apply(l);},750);
  setTimeout(()=>{shutter.className="up";},1100);                                     // slide away upward
}
$$(".lang button").forEach(b=>b.onclick=()=>change(b.dataset.l));

/* skills shown on the page: add or remove keys here (the words live in T above as sk1, sk2, ...) */
const SKILLS=["sk1","sk2","sk3","sk4","sk5","sk6","sk7","sk8","sk9","sk10","sk11","sk12","sk13","sk14"];
const tagBox=$(".tags");tagBox.innerHTML="";
SKILLS.forEach(k=>{const s=document.createElement("span");s.dataset.i=k;tagBox.appendChild(s)});

/* "Why choose me" cards: built from the list below, so you do NOT need to edit the HTML.
   To add a card: write wNNt / wNNp in T above (for all 3 languages) and add the number here. */
const WHY=[1,2,3,4,5,6,7,8,9,10];
const whyBox=$("#why .grid");whyBox.innerHTML="";
WHY.forEach(n=>{
  const c=document.createElement("div");c.className="card";
  const h=document.createElement("h3");h.dataset.i="w"+n+"t";
  const p=document.createElement("p");p.dataset.i="w"+n+"p";
  c.append(h,p);whyBox.appendChild(c);
});

// page-load shutter
apply(lang);$("#sw").textContent=T[lang].hi;
setTimeout(()=>shutter.className="up",600);

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.12});
$$(".rv").forEach(e=>io.observe(e));

// cursor glow + 3D tilt on cards
addEventListener("pointermove",e=>{const g=$("#glow");g.style.left=e.clientX+"px";g.style.top=e.clientY+"px"});
document.addEventListener("pointermove",e=>{
  if(matchMedia("(hover:none)").matches)return;
  const c=e.target.closest&&e.target.closest(".card:not(.add)");
  $$(".card").forEach(x=>{if(x!==c)x.style.transform=""});
  if(!c)return;const r=c.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`;
});

// documents (read-only: visitors cannot add anything)
const grid=$("#docGrid"),lb=$("#lb");
const stage=lb.querySelector(".lb-stage"),slide=lb.querySelector(".lb-slide"),big=slide.querySelector("img"),
      cap=lb.querySelector("figcaption"),capH=cap.querySelector("h3"),capP=cap.querySelector("p"),dots=lb.querySelector(".lb-dots"),
      prog=lb.querySelector(".lb-prog"),count=$("#lbCount"),dlBtn=$("#lbDl"),playBtn=$("#lbPlay"),closeBtn=$("#lbClose");
// accepts either a plain string or {en,ka,ru}; falls back to English
const tt=o=>typeof o==="string"?o:((o&&(o[lang]||o.en))||"");
const good=()=>DOCS.filter(d=>!d.bad);
let cur=0,z=1,px=0,py=0,playing=false,lastFocus=null;

/* if a file is not found, also try spaces/underscores and png/jpg spellings of the same name */
function variants(src){
  const m=src.match(/^(.*)\.(\w+)$/);if(!m)return[src];
  const out=[];
  [m[1],m[1].replace(/ /g,"_"),m[1].replace(/_/g," ")].forEach(b=>[m[2],"png","jpg","jpeg","PNG","JPG"].forEach(x=>{const v=b+"."+x;if(!out.includes(v))out.push(v)}));
  return out;
}
function addDoc(d){
  const a=document.createElement("a");a.className="card doc";a.href=encodeURI(d.src);
  a.innerHTML=`<img alt="" loading="lazy"><b></b><span class="more"><span data-i="more"></span><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>`;
  a.querySelector(".more [data-i]").textContent=T[lang].more;   // apply() ran before the cards existed
  const im=a.querySelector("img");
  const tries=variants(d.src);let n=0;
  im.onerror=()=>{
    if(++n<tries.length){d.src=tries[n];im.src=encodeURI(d.src);return}
    d.bad=true;a.remove();console.warn("Certificate image not found (check the file name in the docs folder):",tries[0]);buildDots();
  };
  im.src=encodeURI(d.src);
  const b=a.querySelector("b");b.dataset.t=JSON.stringify(d.title);b.textContent=tt(d.title);
  a.onclick=e=>{e.preventDefault();openLb(DOCS.indexOf(d))};
  grid.appendChild(a);
}
DOCS.forEach(addDoc);
if(!DOCS.length){const p=document.createElement("p");p.className="note";p.dataset.i="docempty";p.textContent=T[lang].docempty;grid.after(p)}

/* zoom + pan */
function paint(){
  const cw=big.clientWidth,ch=big.clientHeight,nw=big.naturalWidth||cw,nh=big.naturalHeight||ch,f=Math.min(cw/nw,ch/nh);
  const mx=Math.max(0,(nw*f*z-stage.clientWidth)/2),my=Math.max(0,(nh*f*z-stage.clientHeight)/2);
  px=Math.min(mx,Math.max(-mx,px));py=Math.min(my,Math.max(-my,py));
  big.style.transform=`translate(${px}px,${py}px) scale(${z})`;
  big.classList.toggle("zoomed",z>1);
}
function setZ(v){z=Math.min(6,Math.max(1,v));if(z===1)px=py=0;paint()}

/* captions (also refreshed when the language changes) */
function refreshLb(){
  if(!lb.classList.contains("show"))return;
  const d=DOCS[cur];capH.textContent=tt(d.title);capP.textContent=tt(d.text);
}
function buildDots(){
  dots.innerHTML="";
  good().forEach(d=>{
    const b=document.createElement("button");b.setAttribute("aria-label",tt(d.title));
    b.onclick=()=>show(DOCS.indexOf(d),DOCS.indexOf(d)>cur?1:-1);
    b.className=d===DOCS[cur]?"on":"";dots.appendChild(b);
  });
  const l=good();count.textContent=l.length?`${Math.max(1,l.indexOf(DOCS[cur])+1)} / ${l.length}`:"";
}

/* slideshow */
function restartProg(){prog.classList.remove("run");void prog.offsetWidth;if(playing)prog.classList.add("run")}
function setPlay(on){playing=on;playBtn.classList.toggle("on",on);playBtn.setAttribute("aria-pressed",on);restartProg()}
prog.onanimationend=()=>{if(playing)go(1)};

function show(i,dir){
  cur=i;const d=DOCS[i];
  setZ(1);
  big.src=encodeURI(d.src);
  dlBtn.href=encodeURI(d.src);dlBtn.setAttribute("download",d.src.split("/").pop());
  slide.className="lb-slide";void slide.offsetWidth;slide.classList.add(dir>0?"fwd":dir<0?"back":"fade");
  cap.className="";void cap.offsetWidth;cap.className=dir>0?"fwd":dir<0?"back":"fade";
  refreshLb();buildDots();restartProg();
}
function go(step){
  const l=good();if(l.length<2)return;
  const n=(l.indexOf(DOCS[cur])+step+l.length)%l.length;
  show(DOCS.indexOf(l[n]),step);
}
function openLb(i){
  lastFocus=document.activeElement;
  lb.classList.add("show");document.body.style.overflow="hidden";
  show(i,0);closeBtn.focus({preventScroll:true});
}
function closeLb(){
  if(!lb.classList.contains("show"))return;
  lb.classList.remove("show");document.body.style.overflow="";setPlay(false);
  if(lastFocus)lastFocus.focus({preventScroll:true});
}

/* controls */
$("#lbIn").onclick=()=>setZ(z*1.5);
$("#lbOut").onclick=()=>setZ(z/1.5);
playBtn.onclick=()=>setPlay(!playing);
closeBtn.onclick=closeLb;
lb.querySelector(".prev").onclick=()=>go(-1);
lb.querySelector(".next").onclick=()=>go(1);
lb.onclick=e=>{if(e.target===lb)closeLb()};
stage.addEventListener("wheel",e=>{e.preventDefault();setZ(z*(e.deltaY<0?1.15:1/1.15))},{passive:false});
big.ondblclick=()=>setZ(z>1?1:2.5);
addEventListener("resize",paint);
addEventListener("keydown",e=>{
  if(!lb.classList.contains("show"))return;
  if(e.key==="Escape")closeLb();
  else if(e.key==="ArrowRight")go(1);
  else if(e.key==="ArrowLeft")go(-1);
  else if(e.key==="+"||e.key==="=")setZ(z*1.5);
  else if(e.key==="-")setZ(z/1.5);
  else if(e.key==="0")setZ(1);
  else if(e.key===" "&&document.activeElement===document.body){e.preventDefault();setPlay(!playing)}
});

/* drag to pan, pinch to zoom, swipe to change slide (when not zoomed) */
const ptr=new Map();let pinch0=0,z0=1,sx=null;
big.onpointerdown=e=>{
  big.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptr.size===1){sx=e.clientX;if(z>1)big.classList.add("drag")}
  else if(ptr.size===2){sx=null;const [a,b]=[...ptr.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y);z0=z}
};
big.onpointermove=e=>{
  const p=ptr.get(e.pointerId);if(!p)return;
  if(ptr.size===2){p.x=e.clientX;p.y=e.clientY;const [a,b]=[...ptr.values()];setZ(z0*Math.hypot(a.x-b.x,a.y-b.y)/pinch0)}
  else{if(z>1){px+=e.clientX-p.x;py+=e.clientY-p.y;paint()}p.x=e.clientX;p.y=e.clientY}
};
big.onpointerup=big.onpointercancel=e=>{
  const single=ptr.size===1;ptr.delete(e.pointerId);big.classList.remove("drag");
  if(single&&z===1&&sx!==null){const dx=e.clientX-sx;if(Math.abs(dx)>60)go(dx<0?1:-1)}
  sx=null;
};
window.lbReady=true;

// mobile menu
const burger=$(".burger"),links=$("nav .links");
function menu(open){links.classList.toggle("open",open);burger.classList.toggle("open",open);burger.setAttribute("aria-expanded",open)}
burger.onclick=()=>menu(!links.classList.contains("open"));
links.onclick=e=>{if(e.target.tagName==="A")menu(false)};
addEventListener("keydown",e=>e.key==="Escape"&&menu(false));
