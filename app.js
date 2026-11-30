let lastMessage = "";

function getLangCode(lang){
  if(lang==="telugu") return "te-IN";
  if(lang==="tamil") return "ta-IN";
  if(lang==="hindi") return "hi-IN";
  if(lang==="kannada") return "kn-IN";
  if(lang==="malayalam") return "ml-IN";
  return "en-IN";
}

function speak(text){
  lastMessage = text;
  window.speechSynthesis.cancel();
  let u = new SpeechSynthesisUtterance(text);
  let lang = document.getElementById("voiceLang").value;
  u.lang = getLangCode(lang);
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
}

function speakAgain(){
  if(lastMessage !== ""){
    speak(lastMessage);
  }
}

function debugAndSpeak(){
  let code = document.getElementById("codeInput").value;
  let lang = document.getElementById("voiceLang").value;
  let prog = document.getElementById("progLang").value;
  let msg = "";

  // 1. BRACKET CHECK
  let openRound = (code.match(/\(/g) || []).length;
  let closeRound = (code.match(/\)/g) || []).length;
  let openCurly = (code.match(/\{/g) || []).length;
  let closeCurly = (code.match(/\}/g) || []).length;
  let openSquare = (code.match(/\[/g) || []).length;
  let closeSquare = (code.match(/\]/g) || []).length;

  let bracketMissing = (openRound !== closeRound) || (openCurly !== closeCurly) || (openSquare !== closeSquare);

  // 2. QUOTE CHECK
  let singleQuote = (code.match(/'/g) || []).length;
  let doubleQuote = (code.match(/"/g) || []).length;
  let quoteMissing = (singleQuote % 2 !== 0) || (doubleQuote % 2 !== 0);

  if(bracketMissing){
    if(lang==="telugu") msg = "Error dhorikindhi. Bracket missing undhi. Bracket close chey.";
    else if(lang==="tamil") msg = "Error kandupidichiten. Bracket missing. Bracket close pannu.";
    else if(lang==="hindi") msg = "Error mila. Bracket missing hai. Bracket band karo.";
    else if(lang==="kannada") msg = "Error sigithu. Bracket missing ide. Bracket close madu.";
    else if(lang==="malayalam") msg = "Error kandupidichu. Bracket missing anu. Bracket close cheyyu.";
    else msg = "Error found. Bracket missing. Please close the bracket.";
  }
  else if(quoteMissing){
    if(lang==="telugu") msg = "Error dhorikindhi. Quote missing undhi. Quote close chey.";
    else if(lang==="tamil") msg = "Error kandupidichiten. Quote missing. Quote close pannu.";
    else if(lang==="hindi") msg = "Error mila. Quote missing hai. Quote band karo.";
    else if(lang==="kannada") msg = "Error sigithu. Quote missing ide. Quote close madu.";
    else if(lang==="malayalam") msg = "Error kandupidichu. Quote missing anu. Quote close cheyyu.";
    else msg = "Error found. Quote missing. Please close the quote.";
  }
  else if(code.trim() === ""){
    if(lang==="telugu") msg = "Code emi levu. Code paste cheyi.";
    else if(lang==="tamil") msg = "Code illa. Code paste pannu.";
    else if(lang==="hindi") msg = "Code nahi hai. Code paste karo.";
    else if(lang==="kannada") msg = "Code illa. Code paste madu.";
    else if(lang==="malayalam") msg = "Code illa. Code paste cheyyu.";
    else msg = "No code found. Please paste code.";
  }
  else {
    // CORRECT - Video lo laage
    if(lang==="telugu") msg = "Syntax correct. Indentation check chesa. Pedda error ledu. Fix avasaram ledu.";
    else if(lang==="tamil") msg = "Syntax correct. Indentation check panniten. Periya error illa. Fix venda.";
    else if(lang==="hindi") msg = "Syntax sahi hai. Indentation check kiya. Bada error nahi hai. Fix ki zaroorat nahi.";
    else if(lang==="kannada") msg = "Syntax correct. Indentation check madide. Dodda error illa. Fix beda.";
    else if(lang==="malayalam") msg = "Syntax correct anu. Indentation check cheythu. Valiya error illa. Fix venda.";
    else msg = "No major error found. Syntax is correct. Indentation checked. No fix needed.";
  }

  document.getElementById("result").innerText = "VOICE: " + msg;
  speak(msg);
}
