// VOICE DEBUGGING + CODE PASTE DEBUGGER - 6 LANGUAGES
const translations = {
  en: { title: "Voice Debugging", paste: "Paste Your Code Here", check: "Check & Fix Code", error: "Error Found:", fix: "Correct Code:", noError: "No Error! Your Code is Perfect!" },
  te: { title: "Voice Debugging", paste: "Nee Code Ikkada Paste Cheyi", check: "Check & Fix Cheyi", error: "Thappu Dorikindhi:", fix: "Correct Code:", noError: "Thappu Ledhu! Nee Code Perfect!" },
  hi: { title: "Voice Debugging", paste: "Apna Code Yahan Paste Karo", check: "Check & Fix Karo", error: "Galti Mili:", fix: "Sahi Code:", noError: "Koi Galti Nahi! Code Perfect Hai!" },
  ta: { title: "Voice Debugging", paste: "Ungal Code Inga Paste Pannunga", check: "Check & Fix Pannunga", error: "Thappu Kandupidikkappattadhu:", fix: "Sariyana Code:", noError: "Thappu Illai! Code Perfect!" },
  kn: { title: "Voice Debugging", paste: "Nimma Code Illi Paste Maadi", check: "Check & Fix Maadi", error: "Thappu Sikkidhe:", fix: "Sariyada Code:", noError: "Thappu Illa! Code Perfect!" },
  ml: { title: "Voice Debugging", paste: "Ningalude Code Ivide Paste Cheyyu", check: "Check & Fix Cheyyu", error: "Thappu Kittii:", fix: "Shariyaya Code:", noError: "Thappu Illa! Code Perfect!" }
};

let currentLang = 'te';

function setLang(lang){
  currentLang = lang;
  document.getElementById('mainTitle').innerText = translations[lang].title;
  document.getElementById('pasteLabel').innerText = translations[lang].paste;
  document.getElementById('checkBtn').innerText = translations[lang].check;
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('btn-'+lang).classList.add('active');
}

function checkCode(){
  let code = document.getElementById('codeInput').value;
  let resultBox = document.getElementById('result');
  let fixedCode = code;
  let errors = [];

  // 1. Bracket check
  let open = (code.match(/{/g)||[]).length;
  let close = (code.match(/}/g)||[]).length;
  if(open !== close){
    errors.push("❌ Bracket Mistake: { open ayyindhi kani } close avvaledhu");
    if(open > close) fixedCode += "\n}";
  }
  // 2. Parenthesis check
  let openP = (code.match(/\(/g)||[]).length;
  let closeP = (code.match(/\)/g)||[]).length;
  if(openP !== closeP){
    errors.push("❌ Parenthesis Mistake: ( open ayyindhi kani ) close avvaledhu");
    if(openP > closeP) fixedCode += ")";
  }
  // 3. Semicolon check - simple lines
  let lines = code.split("\n");
  let fixedLines = lines.map(line=>{
    let t = line.trim();
    if(t && !t.endsWith(";") && !t.endsWith("{") && !t.endsWith("}") && !t.includes("function") && !t.startsWith("//")){
      errors.push("⚠️ Line lo ; miss ayyindhi: " + t);
      return line + ";";
    }
    return line;
  });
  if(errors.length > 0) fixedCode = fixedLines.join("\n");

  // 4. Common spelling mistakes
  if(code.includes("consol.")){
    errors.push("❌ Spelling Mistake: consol. kadhu, console. ani rayali");
    fixedCode = fixedCode.replaceAll("consol.", "console.");
  }
  if(code.includes("funtion")){
    errors.push("❌ Spelling Mistake: funtion kadhu, function ani rayali");
    fixedCode = fixedCode.replaceAll("funtion", "function");
  }

  let t = translations[currentLang];
  if(errors.length === 0){
    resultBox.innerHTML = `<div class="success">✅ ${t.noError}</div><pre>${code}</pre>`;
  } else {
    resultBox.innerHTML = `<div class="error-box"><h3>${t.error}</h3><p>${errors.join("<br>")}</p></div><div class="fix-box"><h3>${t.fix}</h3><pre>${fixedCode}</pre><button onclick="copyCode()">Copy Correct Code</button></div>`;
    window.fixedCodeGlobal = fixedCode;
  }
}

function copyCode(){
  navigator.clipboard.writeText(window.fixedCodeGlobal);
  alert("Correct Code Copy Ayyindhi!");
}
// VOICE FUNCTION
function startVoice(){
  let voiceText = document.getElementById('voiceText');
  if(!('webkitSpeechRecognition' in window)){
    voiceText.innerText = "Sorry, ee browser lo voice work avvadu. Chrome lo open cheyi!";
    return;
  }
  let recognition = new webkitSpeechRecognition();
  recognition.lang = 'te-IN';
  recognition.onstart = function(){ voiceText.innerText = "🎤 Vinutunnanu... Cheppu!"; };
  recognition.onresult = function(event){
    let text = event.results[0][0].transcript;
    voiceText.innerText = "Nuvvu cheppindhi: " + text;
    document.getElementById('codeInput').value = text;
  };
  recognition.start();
}
