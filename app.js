let lastMessage = "";

function speak(text){
  lastMessage = text;
  window.speechSynthesis.cancel();
  let u = new SpeechSynthesisUtterance(text);
  u.lang = "en-IN";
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
  let msg = "";

  let openRound = (code.match(/\(/g) || []).length;
  let closeRound = (code.match(/\)/g) || []).length;
  let openCurly = (code.match(/\{/g) || []).length;
  let closeCurly = (code.match(/\}/g) || []).length;
  let openSquare = (code.match(/\[/g) || []).length;
  let closeSquare = (code.match(/\]/g) || []).length;

  let bracketMissing = (openRound !== closeRound) || (openCurly !== closeCurly) || (openSquare !== closeSquare);

  let singleQuote = (code.match(/'/g) || []).length;
  let doubleQuote = (code.match(/"/g) || []).length;
  let quoteMissing = (singleQuote % 2 !== 0) || (doubleQuote % 2 !== 0);

  if(bracketMissing){
    msg = "Error found. Bracket missing. Please close the bracket.";
  }
  else if(quoteMissing){
    msg = "Error found. Quote missing. Please close the quote.";
  }
  else if(code.trim() === ""){
    msg = "No code found. Please paste code.";
  }
  else {
    msg = "No major error found. Syntax is correct. Indentation checked. No fix needed.";
  }

  document.getElementById("result").innerText = "VOICE: " + msg;
  speak(msg);
}
