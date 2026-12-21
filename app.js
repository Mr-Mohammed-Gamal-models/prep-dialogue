/* app.js — routing + interaction */
const GRADES = {
  1:{name:"أولى إعدادي", short:"١", color:"var(--g1)"},
  2:{name:"تانية إعدادي", short:"٢", color:"var(--g2)"},
  3:{name:"تالتة إعدادي", short:"٣", color:"var(--g3)"}
};
const STORE_KEY = "dlg-progress-v1";
let P = load();

function load(){
  try{ return JSON.parse(localStorage.getItem(STORE_KEY)) || {solved:[], step:1, quiz:{}}; }
  catch(e){ return {solved:[], step:1, quiz:{}}; }
}
function save(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(P)); }catch(e){} }

const app = document.getElementById("app");
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

function norm(s){
  return String(s)
    .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0)-1632))
    .replace(/[\u06F0-\u06F9]/g, d => String(d.charCodeAt(0)-1776))
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g,"")
    .replace(/[’‘`´]/g,"'")
    .replace(/[.,!?;:"“”\(\)\[\]…]/g,"")
    .replace(/\s+/g," ")
    .trim();
}
function okAns(input, list){
  const v = norm(input);
  if(!v) return false;
  return list.some(a => norm(a) === v);
}
function nearAns(input, list){
  const v = norm(input);
  if(!v) return false;
  const stop = new Set(["a","an","the","is","am","are","to","of","in","on","at","my","your","i","we","he","she","it","do","does","did","and","there","was","were"]);
  return list.some(a=>{
    const words = norm(a).split(" ").filter(w=>w.length>2 && !stop.has(w));
    if(!words.length) return false;
    const iv = " "+v+" ";
    return words.every(w=>iv.includes(" "+w+" "));
  });
}
function topbar(title, back){
  return `<div class="topbar">
    <a class="back" href="${back||'#/'}" aria-label="رجوع"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14213d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></a>
    <div class="brand"><b>Mr. Mohammed Gamal</b>${title? " · "+title : ""}</div>
  </div>`;
}
function rulebar(){
  return `<div class="rulebar">
    <span class="lbl">السؤال:</span>
    <span class="p">أداة</span><span class="plus">+</span>
    <span class="p">فعل مساعد</span><span class="plus">+</span>
    <span class="p">فاعل</span><span class="plus">+</span>
    <span class="p">فعل أساسي</span><span class="plus">+</span>
    <span class="p">تكملة</span><span class="plus">?</span>
  </div>`;
}
function foot(){
  return `<div class="foot">
    سؤال الـ Dialogue — شرح وتدريب<br>
    إعدادي · أولى وتانية وتالتة<br>
    <b>Mr. Mohammed Gamal</b>
  </div>`;
}
function gradeProgress(g){
  const items = PRACTICE[g] || [];
  const done = items.filter(i => P.solved.includes(i.id)).length;
  return {done, total: items.length, pct: items.length? Math.round(done/items.length*100):0};
}

/* ---------------- home ---------------- */
function home(){
  const totalDone = P.solved.length;
  const totalItems = Object.values(PRACTICE).reduce((a,b)=>a+b.length,0);
  const grades = [1,2,3].map(g=>{
    const pr = gradeProgress(g);
    return `<a class="grade g${g}" href="#/grade/${g}">
      <div class="badge">${GRADES[g].short}</div>
      <div class="info">
        <b>${GRADES[g].name}</b>
        <span>${pr.total} تدريب · ${pr.done} خلصتهم</span>
        <div class="progress-line"><i style="width:${pr.pct}%"></i></div>
      </div>
      <div class="go">›</div>
    </a>`;
  }).join("");

  app.innerHTML = `
  ${topbar("", "#/")}
  <div class="hero">
    <div class="sign">Mr. Mohammed Gamal</div>
    <h1>سؤال الـ Dialogue<span>شرح وتدريب — إعدادي</span></h1>
    <p class="sub">إزاي تقرا الحوار، وتعرف الفراغ عايز إيه، وتكتب الإجابة صح. خطوة بخطوة، مع تدريب على كل نوع.</p>
    <div class="pills"><span class="pill">٩ خطوات شرح</span><span class="pill">تدريب بكل صف</span><span class="pill">اختبر نفسك</span></div>
  </div>

  <div class="section">
    <a class="video-card" href="#/video">
      <div class="thumb" style="background-image:url('video/poster.jpg')"></div>
      <div class="txt"><b>فيديو الشرح</b><span>الدرس كله في فيديو واحد — بالعربي</span></div>
    </a>
  </div>

  <div class="section">
    <div class="section-head"><h2>الشرح</h2><span class="hint">٩ خطوات</span></div>
    <a class="card" href="#/lesson/${P.step||1}" style="display:flex;align-items:center;gap:14px">
      <div style="width:46px;height:46px;border-radius:14px;background:#e6f2f2;color:#0e7c7b;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900">؟</div>
      <div style="flex:1">
        <b style="display:block;font-size:16px">طريقة حل سؤال الحوار</b>
        <span class="muted">أجزاء السؤال، أدوات الاستفهام، do/does/did، والضمائر</span>
      </div>
      <div style="color:var(--muted);font-size:18px">›</div>
    </a>
  </div>

  <div class="section">
    <div class="section-head"><h2>اختار صفك</h2><span class="hint">${totalDone}/${totalItems} تدريب</span></div>
    ${grades}
  </div>
  <div class="note">التمارين هنا من مذكرة الحوار، ومقسّمة على الصفوف من الأسهل للأصعب.</div>
  ${foot()}`;
}

/* ---------------- lesson ---------------- */
function lesson(n){
  n = Math.min(Math.max(parseInt(n||1,10),1), LESSON.length);
  P.step = n; save();
  const s = LESSON[n-1];
  const dots = LESSON.map((x,i)=>`<i class="${i<n-1?'on':''}"></i>`).join("");
  const prev = n>1 ? `<a class="btn ghost sm" href="#/lesson/${n-1}">السابق</a>` : `<a class="btn ghost sm" href="#/">الرئيسية</a>`;
  const next = n<LESSON.length
    ? `<a class="btn sm" href="#/lesson/${n+1}">التالي</a>`
    : `<a class="btn sm amber" href="#/grade/1">ابدأ التدريب</a>`;
  app.innerHTML = `
  ${topbar("الشرح", "#/")}
  ${rulebar()}
  <div class="step-head">
    <div class="step-dots">${dots}</div>
    <span class="muted" style="font-size:12px">${n}/${LESSON.length}</span>
  </div>
  <div class="card lesson">
    <div class="step-kicker">${esc(s.kicker)}</div>
    <h3>${esc(s.title)}</h3>
    ${s.html}
  </div>
  <div class="btn-row">${prev}${next}</div>
  ${foot()}`;
}

/* ---------------- video ---------------- */
function video(){
  app.innerHTML = `
  ${topbar("فيديو الشرح", "#/")}
  <h2 style="font-size:20px;font-weight:900;margin:6px 0 12px">الدرس في فيديو واحد</h2>
  <div class="video-wrap">
    <video controls playsinline preload="metadata" poster="video/poster.jpg" src="video/dialogue-lesson.mp4"></video>
  </div>
  <div class="card" style="margin-top:14px">
    <h4 style="font-size:15px;font-weight:800;margin-bottom:6px">الفيديو بيشرح</h4>
    <ul style="padding-inline-start:20px;margin:0;font-size:14.5px">
      <li>اقرأ الحوار الأول قبل ما تكتب.</li>
      <li>الفراغ سؤال ولا إجابة.</li>
      <li>أجزاء السؤال الخمسة بالترتيب.</li>
      <li>أدوات الاستفهام ونوع الإجابة.</li>
      <li>do / does / did و Yes/No و or.</li>
      <li>الضمائر اللي بتتقلب.</li>
    </ul>
  </div>
  <a class="btn" href="#/lesson/1" style="margin-top:14px">اقرا الشرح مكتوب كمان</a>
  ${foot()}`;
}

/* ---------------- grade hub ---------------- */
function grade(g){
  g = String(g);
  if(!PRACTICE[g]) return home();
  const items = PRACTICE[g];
  const pr = gradeProgress(+g);
  const best = P.quiz[g];
  const list = items.map((it,i)=>{
    const done = P.solved.includes(it.id);
    return `<a class="p-item ${done?'done':''}" href="#/practice/${g}/${it.id}" style="display:block">
      <div class="p-top"><b>${esc(it.title)}</b><span class="p-num">${done?'تم':'#'+(i+1)}</span></div>
      <div class="muted">${it.kind==='build'?'كوّن السؤال من الإجابة':'حوار ناقص — اكتب الفراغات'}</div>
    </a>`;
  }).join("");
  app.innerHTML = `
  ${topbar(GRADES[+g].name, "#/")}
  <div class="card" style="background:linear-gradient(150deg,#fff,#f7f9fc);border-inline-start:6px solid ${GRADES[+g].color}">
    <b style="font-size:19px;font-weight:900">${GRADES[+g].name}</b>
    <div class="muted" style="margin-top:4px">${pr.total} تدريب · خلصت ${pr.done}</div>
    <div class="progress-line" style="margin-top:10px"><i style="width:${pr.pct}%;background:${GRADES[+g].color}"></i></div>
  </div>
  <div class="btn-row">
    <a class="btn ghost sm" href="#/lesson/1">الشرح</a>
    <a class="btn sm" href="#/quiz/${g}">اختبر نفسك${best!=null?` · ${best}/${QUIZ[g].length}`:''}</a>
  </div>
  <div class="section">
    <div class="section-head"><h2>تدريبات</h2><span class="hint">من الأسهل للأصعب</span></div>
    ${list}
  </div>
  ${foot()}`;
}

/* ---------------- practice ---------------- */
function blankInput(n){
  return `<input class="blank" data-b="${n}" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="…">`;
}
function fillBlanks(text){
  return esc(text).replace(/___(\d+)___/g,(m,n)=>blankInput(n));
}
function practice(g, id){
  g = String(g);
  const items = PRACTICE[g] || [];
  const idx = items.findIndex(x=>x.id===id);
  if(idx<0) return grade(g);
  const it = items[idx];
  const next = items[idx+1];
  const isBuild = it.kind==="build";

  const body = isBuild
    ? `<div class="box blue" style="margin-top:10px"><b style="font-size:13px">الإجابة / الجملة:</b>
         <div class="say en" style="font-size:15px;direction:ltr;text-align:left;margin-top:4px">${esc(it.prompt)}</div></div>
       <div class="say" style="direction:ltr;text-align:left;margin-top:10px">${blankInput(1)} <span class="en">?</span></div>`
    : it.turns.map((t,i)=>`<div class="turn ${i%2?'b':''}"><span class="who">${esc(t[0])}</span><div class="say">${fillBlanks(t[1])}</div></div>`).join("");

  app.innerHTML = `
  ${topbar(GRADES[+g].name, "#/grade/"+g)}
  ${rulebar()}
  <div class="p-item" style="margin-top:6px">
    <div class="p-top"><b>${esc(it.title)}</b><span class="p-num">${idx+1}/${items.length}</span></div>
    ${body}
    <div class="p-actions">
      <button class="btn sm" id="check">تحقق</button>
      <button class="btn ghost sm" id="reveal">شوف الإجابة</button>
    </div>
    <button class="btn ghost sm" id="clue" style="margin-top:8px">السر فين؟</button>
    <div id="clueBox" class="clue" style="display:none">${esc(it.clue||"")}</div>
    <div id="modelBox" class="model" style="display:none"></div>
    <div id="tick" class="tick"></div>
  </div>
  <div class="btn-row">
    ${idx>0?`<a class="btn ghost sm" href="#/practice/${g}/${items[idx-1].id}">السابق</a>`:`<a class="btn ghost sm" href="#/grade/${g}">القائمة</a>`}
    ${next?`<a class="btn sm" href="#/practice/${g}/${next.id}">التالي</a>`:`<a class="btn sm amber" href="#/quiz/${g}">اختبر نفسك</a>`}
  </div>
  ${foot()}`;

  const inputs = [...app.querySelectorAll("input.blank")];
  const keys = Object.keys(it.ans);

  document.getElementById("clue").onclick = e => {
    const box = document.getElementById("clueBox");
    box.style.display = box.style.display==="none" ? "block" : "none";
  };
  document.getElementById("check").onclick = () => {
    let all = true;
    keys.forEach(k=>{
      const inp = app.querySelector(`input[data-b="${k}"]`);
      if(!inp) return;
      const good = okAns(inp.value, it.ans[k]);
      const near = !good && nearAns(inp.value, it.ans[k]);
      inp.classList.toggle("ok", good);
      inp.classList.toggle("near", near);
      inp.classList.toggle("bad", !good && !near);
      if(!good) all = false;
    });
    const tick = document.getElementById("tick");
    if(all){
      tick.className = "tick ok";
      tick.textContent = "كل الفراغات صح. عاش!";
      if(!P.solved.includes(it.id)){ P.solved.push(it.id); save(); }
    }else{
      const nearCount = keys.filter(k=>{const i=app.querySelector(`input[data-b="${k}"]`);return i && i.classList.contains("near");}).length;
      tick.className = nearCount ? "tick near" : "tick bad";
      tick.textContent = nearCount
        ? "قريب — الكلمات الأساسية موجودة، راجع الصياغة الكاملة."
        : "فيه فراغ لسه محتاج مراجعة. بُص على السر، أو شوف الإجابة.";
    }
  };
  document.getElementById("reveal").onclick = () => {
    const box = document.getElementById("modelBox");
    box.style.display = "block";
    box.innerHTML = `<b>الإجابة النموذجية</b>` + keys.map(k=>{
      const val = it.ans[k][0];
      const turn = (it.turns||[]).find(t=>t[1].includes("___"+k+"___"));
      return `<span class="ln">${k}. ${esc(val)}${turn?` <span style="color:#8791a8">— ${esc(turn[0])}</span>`:""}</span>`;
    }).join("");
  };
}

/* ---------------- quiz ---------------- */
function quiz(g){
  g = String(g);
  const qs = QUIZ[g];
  if(!qs) return grade(g);
  const cards = qs.map((q,i)=>`
    <div class="q-card" data-i="${i}">
      <div class="qn">سؤال ${i+1} من ${qs.length}</div>
      <div class="qt">${esc(q.q)}</div>
      <div class="qs">${esc(q.s)}</div>
      ${q.opts.map((o,j)=>`<button class="opt" data-i="${i}" data-j="${j}">${esc(o)}</button>`).join("")}
      <div class="q-why" style="display:none"></div>
    </div>`).join("");
  app.innerHTML = `
  ${topbar(GRADES[+g].name+" · اختبر نفسك", "#/grade/"+g)}
  <h2 style="font-size:20px;font-weight:900;margin:6px 0 4px">اختبر نفسك</h2>
  <p class="muted">${qs.length} أسئلة. اختار الإجابة الصح، وهتلاقي الشرح على طول.</p>
  ${cards}
  <div id="result" style="margin-top:16px"></div>
  <div class="btn-row"><a class="btn ghost sm" href="#/grade/${g}">رجوع للتدريبات</a></div>
  ${foot()}`;

  let answered = 0, correct = 0;
  app.querySelectorAll(".opt").forEach(btn=>{
    btn.onclick = () => {
      const i = +btn.dataset.i, j = +btn.dataset.j;
      const card = app.querySelector(`.q-card[data-i="${i}"]`);
      if(card.dataset.done) return;
      card.dataset.done = "1";
      answered++;
      const right = qs[i].a;
      card.querySelectorAll(".opt").forEach(b=>{
        const bj = +b.dataset.j;
        if(bj===right) b.classList.add("right");
        else if(bj===j) b.classList.add("wrong");
      });
      if(j===right) correct++;
      const why = card.querySelector(".q-why");
      why.style.display = "block";
      why.innerHTML = `<b>${j===right?"صح":"مش صح"}</b> — ${esc(qs[i].why)}`;
      if(answered===qs.length){
        const pct = Math.round(correct/qs.length*100);
        const msg = pct===100 ? "كامل! ما شاء الله"
          : pct>=80 ? "ممتاز! قرّبت من الدرجة الكاملة"
          : pct>=60 ? "كويس — راجع اللي غلط وارجع تاني"
          : "محتاج ترجع للشرح وتدرب تاني، مش مشكلة";
        const prevBest = P.quiz[g]||0;
        if(correct>prevBest){ P.quiz[g]=correct; save(); }
        document.getElementById("result").innerHTML = `
          <div class="score">
            <div class="big">${correct}/${qs.length}</div>
            <div class="lbl">${msg}</div>
          </div>`;
        document.getElementById("result").scrollIntoView({behavior:"smooth",block:"center"});
      }
    };
  });
}

/* ---------------- router ---------------- */
function route(){
  const h = (location.hash||"#/").replace(/^#/,"");
  const parts = h.split("/").filter(Boolean);
  if(parts.length===0) return home();
  switch(parts[0]){
    case "lesson": return lesson(parts[1]);
    case "video": return video();
    case "grade": return grade(parts[1]);
    case "practice": return practice(parts[1], parts[2]);
    case "quiz": return quiz(parts[1]);
    default: return home();
  }
}
window.addEventListener("hashchange", ()=>{ route(); window.scrollTo(0,0); });
route();
