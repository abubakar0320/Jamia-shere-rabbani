/* Jamia Sher-e-Rabbani AI assistant. Local knowledge base built from this
   website's own data (admissions.php, challan.php, contact.php, about.php).
   No API key and no paid service: answers come from the site data below. */
(function () {
  var COURSES = [
    ["Hafiz Course", "Comprehensive Quran memorization program", 3000, 12000, 2500, 1500, ["hafiz", "hifz", "quran yaad", "memorization"]],
    ["Tajveed-o-qirat Course", "Master the art of Quranic recitation", 3500, 13000, 2500, 1500, ["tajveed", "tajweed", "qirat", "tilawat"]],
    ["Matwasita (middle) Course", "Foundation Islamic studies", 4000, 14000, 2800, 1800, ["matwasita", "mutawassita", "middle"]],
    ["Amma Part 1 Course (Matric)", "Basic Islamic education - Part 1", 4500, 15000, 3000, 2000, ["amma part 1", "amma 1"]],
    ["Amma Part 2 Course (Matric)", "Advanced Islamic education - Part 2", 4500, 15000, 3000, 2000, ["amma part 2", "amma 2"]],
    ["Amma Khasosi Course (Matric)", "Specialized Islamic studies", 5000, 16000, 3200, 2200, ["amma khasosi", "amma khasoosi"]],
    ["Khasa Part 1 Course", "Intermediate Islamic studies - Part 1", 5500, 17000, 3500, 2500, ["khasa part 1", "khasa 1"]],
    ["Khasa Part 2 Course (F.A)", "Advanced Islamic studies - Part 2", 5500, 17000, 3500, 2500, ["khasa part 2", "khasa 2"]],
    ["Khasa Khasosi Course (F.A)", "Specialized advanced studies", 1500, 2500, 1000, 500, ["khasa khasosi", "khasa khasoosi"]],
    ["Alia Part 1 Course", "Higher Islamic education - Part 1", 6500, 20000, 4000, 3000, ["alia part 1", "alia 1"]],
    ["Alia Part 2 Course (B.A)", "Bachelor level Islamic studies", 6500, 20000, 4000, 3000, ["alia part 2", "alia 2"]],
    ["Almia Part 1 Course", "Advanced scholarly program - Part 1", 7000, 22000, 4500, 3500, ["almia part 1", "almia 1", "aalimia 1"]],
    ["Almia Part 2 Course (M.A Arabic & Islamyat)", "Masters in Arabic & Islamic Studies", 7000, 22000, 4500, 3500, ["almia part 2", "almia 2", "aalimia 2"]],
    ["Almia Khasosi Part 1 Course", "Specialized scholarly program - Part 1", 7500, 24000, 5000, 4000, ["almia khasosi 1", "almia khasosi part 1"]],
    ["Almia Khasosi Part 2 Course (M.A Arabic & Islamyat)", "Advanced Masters program", 7500, 24000, 5000, 4000, ["almia khasosi 2", "almia khasosi part 2"]],
    ["Takhassus Part 1 Course", "Specialization program - Part 1", 8000, 25000, 5500, 4500, ["takhassus 1", "takhassus part 1"]],
    ["Takhassus Part 2 Course", "Final specialization program", 8000, 25000, 5500, 4500, ["takhassus 2", "takhassus part 2"]]
  ];
  var CONTACT = "Jamia Sher-e-Rabbani, Mananwala, District Sheikhupura, Punjab, Pakistan. Phone: Dr. Farooq Ali +92-314-4081516, Dr. Hafiz Muhammad Ahmad +92-328-4381312 / +92-332-8364368, Abu Bakar +92-309-7354874. Email: jamiashererabbani@gmail.com";
  var HOURS = "Office hours: Monday to Saturday 9:00 AM to 4:00 PM, Friday 9:00 AM to 1:00 PM, Sunday closed.";
  function money(n) { return "Rs " + n.toLocaleString("en-PK"); }
  function feeText(c) {
    var total = c[2] + c[3] + c[4] + c[5];
    return c[0] + " ki fee: Admission fee " + money(c[2]) + ", Tuition fee " + money(c[3]) +
      ", Exam fee " + money(c[4]) + ", Library fee " + money(c[5]) + ". Total " + money(total) + ".";
  }
  function courseList() {
    return "Jamia mein ye courses chal rahe hain: " + COURSES.map(function (c) { return c[0]; }).join(", ") +
      ". Kisi course ki fee ya detail chahiye to course ka naam likh dein.";
  }
  function answer(raw) {
    var q = " " + raw.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ") + " ";
    function has() { for (var i = 0; i < arguments.length; i++) if (q.indexOf(arguments[i]) !== -1) return true; return false; }
    var found = null;
    COURSES.forEach(function (c) { c[6].forEach(function (k) { if (q.indexOf(k) !== -1) found = c; }); });
    if (has("assalam", "salam", "hello", "hi ")) return "Wa alaikum assalam! Main Jamia Sher-e-Rabbani ka assistant hoon. Admissions, courses, fees, timings ya contact, jo poochna hai pooch lein.";
    if (found && has("fee", "fees", "paisa", "paise", "kitni", "kitna", "cost", "challan")) return feeText(found);
    if (found) return found[0] + ": " + found[1] + ". " + feeText(found) + " Admission ke liye online form admissions page par hai.";
    if (has("fee", "fees", "challan", "paisa")) return "Har course ki fee alag hai. Course ka naam likhein, maslan Hafiz course ki fee, to poori detail bata dunga. " + courseList();
    if (has("admission", "dakhla", "apply", "form", "document", "requirement", "shart")) return "Admissions open hain tamam programs mein. Online admission form website ke admissions page par hai. Zaroori documents: mukammal admission form, pehle ki taleemi sanadain (educational certificates), student ID card ki copy aur walid ke CNIC ki copy, aur recent passport size tasaveer. Mazeed rehnumai ke liye rabta karein: " + CONTACT;
    if (has("course", "program", "class", "parhai", "taleem", "study", "subjects")) return courseList();
    if (has("timing", "time", "hours", "khulta", "band", "office", "waqt")) return HOURS;
    if (has("contact", "phone", "number", "rabta", "email", "address", "pata", "location", "kahan")) return CONTACT + " " + HOURS;
    if (has("result", "results", "marks", "grade", "roll")) return "Result dekhne ke liye website ke results page par apna CNIC ya Roll Number likh kar search karein.";
    if (has("exam", "imtihan", "date sheet", "schedule")) return "Examinations ki maloomat website ke examinations page par hain, registration aur examination periods wahin diye gaye hain. Result ke liye results page par CNIC ya Roll Number se search karein.";
    if (has("download", "form download", "syllabus", "notes")) return "Documents aur forms website ke downloads page se mil sakte hain.";
    if (has("about", "jamia kya", "history", "mission", "vision", "kab bana", "since")) return "Jamia Sher-e-Rabbani Mananwala 2020 se islami taleem mein masroof hai. Mission quality Islamic education hai jo riwayati islami ilm ko jadeed taleemi tareeqon ke saath jodti hai, taake aise ulama tayyar hon jo aaj ke daur mein ummat ki khidmat kar saken. " + courseList();
    if (has("shukriya", "thank", "jazak")) return "JazakAllah khairan! Koi aur sawal ho to pooch lein.";
    return "Maazrat, is sawal ka jawab website ki maloomat mein nahi mila. Admissions, courses, fees, timings ya contact ke baare mein pooch lein, ya seedha rabta karein: " + CONTACT;
  }
  window.JamiaChatbot = { answer: answer, courses: COURSES };

  var style = document.createElement("style");
  style.textContent =
    "#jamia-bot-btn{position:fixed;right:18px;bottom:18px;z-index:9999;background:#15803d;color:#fff;border:none;border-radius:999px;padding:13px 20px;font:600 15px system-ui;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}" +
    "#jamia-bot{position:fixed;right:18px;bottom:76px;z-index:9999;width:min(360px,92vw);height:480px;max-height:75vh;background:#fff;border-radius:16px;box-shadow:0 16px 48px rgba(0,0,0,.3);display:none;flex-direction:column;overflow:hidden;font-family:system-ui}" +
    "#jamia-bot.open{display:flex}" +
    "#jamia-bot header{background:#15803d;color:#fff;padding:14px 16px;font-weight:700}" +
    "#jamia-bot header small{display:block;font-weight:400;opacity:.9}" +
    "#jamia-bot-msgs{flex:1;overflow-y:auto;padding:14px;background:#f0fdf4}" +
    ".jb-msg{max-width:85%;padding:9px 12px;border-radius:14px;margin:0 0 9px;font-size:14px;line-height:1.45;white-space:pre-wrap}" +
    ".jb-bot{background:#fff;border:1px solid #bbf7d0}.jb-user{background:#15803d;color:#fff;margin-left:auto}" +
    "#jamia-bot form{display:flex;gap:8px;padding:10px;border-top:1px solid #e5e7eb}" +
    "#jamia-bot input{flex:1;border:1px solid #d1d5db;border-radius:999px;padding:10px 14px;font-size:14px}" +
    "#jamia-bot form button{background:#15803d;color:#fff;border:none;border-radius:999px;padding:10px 16px;cursor:pointer;font-weight:600}";
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.id = "jamia-bot-btn"; btn.textContent = "💬 Sawal poochain";
  var box = document.createElement("div");
  box.id = "jamia-bot";
  box.innerHTML = "<header>Jamia Sher-e-Rabbani Assistant<small>Admissions, courses aur fees ke jawab</small></header>" +
    "<div id='jamia-bot-msgs'></div>" +
    "<form><input id='jamia-bot-input' placeholder='Apna sawal likhein...' autocomplete='off'><button type='submit'>Bhejein</button></form>";
  document.body.appendChild(btn); document.body.appendChild(box);
  var msgs = box.querySelector("#jamia-bot-msgs");
  function add(text, who) {
    var d = document.createElement("div");
    d.className = "jb-msg " + (who === "user" ? "jb-user" : "jb-bot");
    d.textContent = text; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  }
  add("Assalam-o-Alaikum! Main Jamia Sher-e-Rabbani ka assistant hoon. Admissions, courses, fees, timings ya contact, jo poochna hai pooch lein.", "bot");
  btn.onclick = function () { box.classList.toggle("open"); box.querySelector("input").focus(); };
  box.querySelector("form").onsubmit = function (e) {
    e.preventDefault();
    var input = box.querySelector("input"), text = input.value.trim();
    if (!text) return;
    add(text, "user"); input.value = "";
    setTimeout(function () { add(answer(text), "bot"); }, 250);
  };
})();
