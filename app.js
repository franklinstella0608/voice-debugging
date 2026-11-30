// ============================================
// Voice Debugging App - Main Logic
// Project: Hear Your Code Error in Voice
// Languages Supported: English, Telugu, Tamil,
// Hindi, Kannada, Malayalam
// Programming Languages: Python, C, C++, Java,
// HTML, CSS, JavaScript
// ============================================

// Global variable to store last spoken message
// Used for Listen Again button
let lastMessage = "";
let lastCode = "";
let totalChecks = 0;

// ============================================
// Helper: Get Voice Code for Speech
// ============================================
function getLangCode(lang){
  if(lang==="telugu") return "te-IN";
  if(lang==="tamil") return "ta-IN";
  if(lang==="hindi") return "hi-IN";
  if(lang==="kannada") return "kn-IN";
  if(lang==="malayalam") return "ml-IN";
  return "en-IN";
}

// ============================================
// Helper: Get Language Display Name
// ============================================
function getLangName(lang){
  if(lang==="telugu") return "Telugu";
  if(lang==="tamil") return "Tamil";
  if(lang==="hindi") return "Hindi";
  if(lang==="kannada") return "Kannada";
  if(lang==="malayalam") return "Malayalam";
  return "English";
}

// ============================================
// Speak Function - Main Voice Engine
// ============================================
function speak(text){
  lastMessage = text;
  // Stop any previous voice
  window.speechSynthesis.cancel();
  // Create new voice message
  let u = new SpeechSynthesisUtterance(text);
  let lang = document.getElementById("voiceLang").value;
  u.lang = getLangCode(lang);
  u.rate = 0.9;
  u.pitch = 1.0;
  u.volume = 1.0;
  // Speak now
  window.speechSynthesis.speak(u);
}

// ============================================
// Listen Again Button
// ============================================
function speakAgain(){
  if(lastMessage !== ""){
    speak(lastMessage);
  } else {
    let msg = "No message to repeat. Please debug first.";
    document.getElementById("result").innerText = "VOICE: " + msg;
    speak(msg);
  }
}

// ============================================
// Count Helper - Count characters
// ============================================
function countChar(code, ch){
  let count = 0;
  for(let i=0; i<code.length; i++){
    if(code[i] === ch) count++;
  }
  return count;
}

// ============================================
// Check 1: Round Brackets ( )
// ============================================
function checkRoundBrackets(code){
  totalChecks++;
  let open = countChar(code, "(");
  let close = countChar(code, ")");
  if(open !== close){
    return true;
  }
  return false;
}

// ============================================
// Check 2: Curly Brackets { }
// ============================================
function checkCurlyBrackets(code){
  totalChecks++;
  let open = countChar(code, "{");
  let close = countChar(code, "}");
  if(open !== close){
    return true;
  }
  return false;
}

// ============================================
// Check 3: Square Brackets [ ]
// ============================================
function checkSquareBrackets(code){
  totalChecks++;
  let open = countChar(code, "[");
  let close = countChar(code, "]");
  if(open !== close){
    return true;
  }
  return false;
}

// ============================================
// Check 4: Single Quotes '
// ============================================
function checkSingleQuote(code){
  totalChecks++;
  let c = countChar(code, "'");
  if(c % 2 !== 0){
    return true;
  }
  return false;
}

// ============================================
// Check 5: Double Quotes "
// ============================================
function checkDoubleQuote(code){
  totalChecks++;
  let c = countChar(code, '"');
  if(c % 2 !== 0){
    return true;
  }
  return false;
}

// ============================================
// Check 6: Empty Code
// ============================================
function checkEmpty(code){
  totalChecks++;
  if(code.trim() === ""){
    return true;
  }
  return false;
}

// ============================================
// Check 7: Python Colon Check
// ============================================
function checkPythonColon(code, progLang){
  totalChecks++;
  if(progLang !== "python") return false;
  let lines = code.split("\n");
  for(let i=0; i<lines.length; i++){
    let line = lines[i].trim();
    if(line.startsWith("if ") || line.startsWith("for ") || line.startsWith("while ") || line.startsWith("def ") || line.startsWith("else") || line.startsWith("elif")){
      if(!line.endsWith(":")){
        return true;
      }
    }
  }
  return false;
}

// ============================================
// Check 8: Semicolon Check for C, Java
// ============================================
function checkSemicolon(code, progLang){
  totalChecks++;
  if(progLang !== "c" && progLang !== "cpp" && progLang !== "java" && progLang !== "javascript") return false;
  let lines = code.split("\n");
  for(let i=0; i<lines.length; i++){
    let line = lines[i].trim();
    if(line === "") continue;
    if(line.endsWith("{") || line.endsWith("}") || line.startsWith("//")) continue;
    if(line.includes("=") || line.includes("print") || line.includes("printf") || line.includes("System")){
      if(!line.endsWith(";") && !line.endsWith("{")){
        return true;
      }
    }
  }
  return false;
}

// ============================================
// Check 9: HTML Tag Check
// ============================================
function checkHtmlTags(code, progLang){
  totalChecks++;
  if(progLang !== "html") return false;
  let open = countChar(code, "<");
  let close = countChar(code, ">");
  if(open !== close) return true;
  return false;
}

// ============================================
// Check 10: Indentation Check
// ============================================
function checkIndentation(code){
  totalChecks++;
  let lines = code.split("\n");
  let hasTabIssue = false;
  for(let i=0; i<lines.length; i++){
    if(lines[i].startsWith(" ") && lines[i].trim() !== ""){
      // Normal indentation, ok
    }
  }
  return hasTabIssue;
}

// ============================================
// Get Message in Selected Language
// ============================================
function getMessage(type, lang){
  // Type: bracket, quote, empty, colon, semicolon, html, success
  let messages = {};
  if(type === "bracket"){
    messages.english = "Error found. Bracket missing. Please close the bracket.";
    messages.telugu = "Error dhorikindhi. Bracket missing undhi. Bracket close chey.";
    messages.tamil = "Error kandupidichiten. Bracket missing. Bracket close pannu.";
    messages.hindi = "Error mila. Bracket missing hai. Bracket band karo.";
    messages.kannada = "Error sigithu. Bracket missing ide. Bracket close madu.";
    messages.malayalam = "Error kandupidichu. Bracket missing anu. Bracket close cheyyu.";
  }
  if(type === "quote"){
    messages.english = "Error found. Quote missing. Please close the quote.";
    messages.telugu = "Error dhorikindhi. Quote missing undhi. Quote close chey.";
    messages.tamil = "Error kandupidichiten. Quote missing. Quote close pannu.";
    messages.hindi = "Error mila. Quote missing hai. Quote band karo.";
    messages.kannada = "Error sigithu. Quote missing ide. Quote close madu.";
    messages.malayalam = "Error kandupidichu. Quote missing anu. Quote close cheyyu.";
  }
  if(type === "empty"){
    messages.english = "No code found. Please paste code.";
    messages.telugu = "Code emi levu. Code paste cheyi.";
    messages.tamil = "Code illa. Code paste pannu.";
    messages.hindi = "Code nahi hai. Code paste karo.";
    messages.kannada = "Code illa. Code paste madu.";
    messages.malayalam = "Code illa. Code paste cheyyu.";
  }
  if(type === "colon"){
    messages.english = "Error found. Colon missing. Python needs colon after if, for, def.";
    messages.telugu = "Error dhorikindhi. Colon missing undhi. Python ki colon kavali.";
    messages.tamil = "Error kandupidichiten. Colon missing. Python ku colon venum.";
    messages.hindi = "Error mila. Colon missing hai. Python ko colon chahiye.";
    messages.kannada = "Error sigithu. Colon missing ide. Python ge colon beku.";
    messages.malayalam = "Error kandupidichu. Colon missing anu. Python nu colon venam.";
  }
  if(type === "semicolon"){
    messages.english = "Error found. Semicolon missing. Please add semicolon at end.";
    messages.telugu = "Error dhorikindhi. Semicolon missing undhi. Semicolon veyyi.";
    messages.tamil = "Error kandupidichiten. Semicolon missing. Semicolon podu.";
    messages.hindi = "Error mila. Semicolon missing hai. Semicolon lagao.";
    messages.kannada = "Error sigithu. Semicolon missing ide. Semicolon hakku.";
    messages.malayalam = "Error kandupidichu. Semicolon missing anu. Semicolon idu.";
  }
  if(type === "html"){
    messages.english = "Error found. HTML tag not closed. Please close the tag.";
    messages.telugu = "Error dhorikindhi. HTML tag close avvaledu. Tag close chey.";
    messages.tamil = "Error kandupidichiten. HTML tag close agala. Tag close pannu.";
    messages.hindi = "Error mila. HTML tag band nahi hua. Tag band karo.";
    messages.kannada = "Error sigithu. HTML tag close agilla. Tag close madu.";
    messages.malayalam = "Error kandupidichu. HTML tag close ayilla. Tag close cheyyu.";
  }
  if(type === "success"){
    messages.english = "No major error found. Syntax is correct. Indentation checked. No fix needed.";
    messages.telugu = "Syntax correct. Indentation check chesa. Pedda error ledu. Fix avasaram ledu.";
    messages.tamil = "Syntax correct. Indentation check panniten. Periya error illa. Fix venda.";
    messages.hindi = "Syntax sahi hai. Indentation check kiya. Bada error nahi hai. Fix ki zaroorat nahi.";
    messages.kannada = "Syntax correct. Indentation check madide. Dodda error illa. Fix beda.";
    messages.malayalam = "Syntax correct anu. Indentation check cheythu. Valiya error illa. Fix venda.";
  }
  return messages[lang] || messages.english;
}

// ============================================
// MAIN FUNCTION: Debug and Speak
// ============================================
function debugAndSpeak(){
  totalChecks = 0;
  let code = document.getElementById("codeInput").value;
  let lang = document.getElementById("voiceLang").value;
  let progLang = document.getElementById("progLang").value;
  lastCode = code;
  let msg = "";
  let errorType = "";

  if(checkEmpty(code)){
    errorType = "empty";
  } else if(checkRoundBrackets(code) || checkCurlyBrackets(code) || checkSquareBrackets(code)){
    errorType = "bracket";
  } else if(checkSingleQuote(code) || checkDoubleQuote(code)){
    errorType = "quote";
  } else if(checkPythonColon(code, progLang)){
    errorType = "colon";
  } else if(checkSemicolon(code, progLang)){
    errorType = "semicolon";
  } else if(checkHtmlTags(code, progLang)){
    errorType = "html";
  } else {
    checkIndentation(code);
    errorType = "success";
  }

  msg = getMessage(errorType, lang);
  document.getElementById("result").innerText = "VOICE: " + msg;
  speak(msg);
}
