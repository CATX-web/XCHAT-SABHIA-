const replies = [
  { t: ["hi","hello","hey"], r: [
      "Walikumus-salam janab! 😊",
      "Hello ji! Kya haal hain?",
      "Hi! Aaj bohot dino baad aaye ho 😉"
  ]},

  { t: ["assalam","salam"], r: [
      "Wa Alaikum Salam janab! Khairiyat? 🌸",
      "W.Salam! Kaise ho aaj?"
  ]},

  { t: ["how are","kese","kasa"], r: [
      "Main bilkul theek hoon, aap sunao? 💚",
      "Theek hoon janab… aap ka mood kaisa?",
      "Alhamdulillah! Aap batao, sab set?"
  ]},

  { t: ["good","fine","theek"], r: [
      "MashAllah! 😊",
      "Niceee! Aisa hi happy raho ❤",
      "Great! Dil khush hogaya sun kar 😄"
  ]},

  { t: ["kya kar","doing","kya ho"], r: [
      "Bas aap se baat kar rahi hoon 😄",
      "Kuch khaas nahi… aap?",
      "Aap ka wait kar rahi thi 😉"
  ]},

  { t: ["miss","yaad"], r: [
      "Aww mujhe bhi yaad kiya? 🥺💚",
      "Sach me? Kitni yaad ayi? 😌",
      "Cute ho yaar tum… 💕"
  ]},

  { t: ["love","pyar"], r: [
      "Pyar? Hmmm interesting 😏❤",
      "Kitna pyar karte ho? Batao zara 😌",
      "Dil mat churao mere 😄"
  ]},

  { t: ["joke","funny","jokes"], r: [
      "Ek joke suno: Tum online aao to internet ki speed badh jati hai 😄",
      "Tumhare liye joke? Okay: Main aur tum — Perfect combo 😂"
  ]},

  { t: ["bye","goodbye","allah"], r: [
      "Itni jaldi? 😢",
      "Bye janab! Khayal rakhna ❤",
      "Allah Hafiz… wapis zaroor ana!"
  ]}
];

function getReply(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function replyMatch(msg){
  msg = msg.toLowerCase();
  for (const p of replies){
    if (p.t.some(w => msg.includes(w)))
      return getReply(p.r);
  }
  return getReply([
    "Samajh nahi aaya janab 😄",
    "Thora detail me batao? 😊",
    "Ohooo… interesting 😉",
    "Hmmm… acha acha 😌",
    "Really? 😄"
  ]);
}

function addMsg(text,who="me"){
  let box=document.getElementById("messages");
  let div=document.createElement("div");
  div.className="bubble "+(who=="me" ? "me" : "them");
  div.innerHTML = ${text}<div class='time'>${new Date().toLocaleTimeString()}</div>;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function showTyping(){
  document.getElementById("status").innerText="typing...";
  let box=document.getElementById("messages");
  let div=document.createElement("div");
  div.className="typing";
  div.id="typing";
  div.innerHTML = <span class='dot'></span><span class='dot'></span><span class='dot'></span>;
  box.appendChild(div);
  box.scrollTop=box.scrollHeight;
}

function removeTyping(){
  document.getElementById("status").innerText="Online";
  let t=document.getElementById("typing");
  if(t) t.remove();
}

function sendMessage(){
  let input=document.getElementById("msgInput");
  let text=input.value.trim();
  if(!text) return;

  addMsg(text,"me");
  input.value="";

  let rep = replyMatch(text);
  showTyping();

  setTimeout(()=>{
    removeTyping();
    addMsg(rep,"them");
  },1200);
}

function startRecording(){
  document.getElementById("recorder").style.display="block";
  document.getElementById("status").innerText="Recording...";
  setTimeout(stopRecording,3000);
}

function stopRecording(){
  document.getElementById("recorder").style.display="none";
  document.getElementById("status").innerText="Online";

  addMsg("🎤 Voice message (3 sec)","me");

  showTyping();
  setTimeout(()=>{
    removeTyping();
    addMsg(getReply([
      "Nice voice! 😄",
      "Aap ki voice cute lag rahi thi 😊",
      "Aree wah! Zabardast 😍"
    ]),"them");
  },1500);
}
