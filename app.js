const screens = [...document.querySelectorAll(".screen")];
const navs = [...document.querySelectorAll(".nav")];
function go(id){
  screens.forEach(s=>s.classList.toggle("active",s.id===id));
  navs.forEach(n=>n.classList.toggle("active",n.dataset.go===id));
  if(id!=="vision") stopCamera();
}
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));

const video=document.getElementById("cameraPreview");
const placeholder=document.getElementById("cameraPlaceholder");
const cameraButton=document.getElementById("cameraButton");
const cameraLabel=document.getElementById("cameraLabel");
let stream=null;
async function startCamera(){
  if(!navigator.mediaDevices?.getUserMedia){
    alert("এই ব্রাউজার/ঠিকানায় Camera API পাওয়া যাচ্ছে না। HTTPS ওয়েবসাইটে খুলে আবার চেষ্টা করো।");return;
  }
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"},audio:false});
    video.srcObject=stream;video.style.display="block";placeholder.style.display="none";
    cameraLabel.textContent="CAMERA ON";cameraButton.textContent="Stop Camera";
  }catch(e){alert("ক্যামেরা চালু করা যায়নি। Browser permission এবং HTTPS সংযোগ পরীক্ষা করো।");}
}
function stopCamera(){
  if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
  video.srcObject=null;video.style.display="none";placeholder.style.display="flex";
  cameraLabel.textContent="CAMERA OFF";cameraButton.textContent="Start Camera";
}
cameraButton.addEventListener("click",()=>stream?stopCamera():startCamera());
window.addEventListener("pagehide",stopCamera);

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatLog = document.getElementById("chatLog");

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const value = chatInput.value.trim();
  if (!value) return;

  const user = document.createElement("div");
  user.className = "bubble user";
  user.textContent = value;
  chatLog.append(user);

  chatInput.value = "";

  const reply = document.createElement("div");
  reply.className = "bubble ai";
  reply.textContent = "নেহা ভাবছে...";
  chatLog.append(reply);
  chatLog.scrollTop = chatLog.scrollHeight;

  try {
    const response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: value })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "উত্তর পাওয়া যায়নি");
    }

    reply.textContent = data.reply || "নেহা কোনো উত্তর পাঠায়নি।";

  } catch (error) {
    reply.textContent = "দুঃখিত, নেহার সঙ্গে সংযোগ হচ্ছে না। " + error.message;
  }

  chatLog.scrollTop = chatLog.scrollHeight;
});
const mem1=document.getElementById("memoryToggle"),mem2=document.getElementById("memoryToggle2"),memState=document.getElementById("memoryState");
function syncMemory(source){const v=source.checked;mem1.checked=v;mem2.checked=v;memState.textContent=v?"Memory is enabled on this prototype.":"Memory is disabled on this prototype."}
mem1.addEventListener("change",()=>syncMemory(mem1));mem2.addEventListener("change",()=>syncMemory(mem2));
const voiceButton=document.getElementById("voiceButton");
voiceButton.addEventListener("click",()=>{
 const active=voiceButton.dataset.active!=="1";voiceButton.dataset.active=active?"1":"0";
 voiceButton.textContent=active?"Stop Voice Demo":"Start Voice Demo";
 document.getElementById("voiceTitle").textContent=active?"Voice Demo Active":"Voice Assistant";
 document.getElementById("voiceStatus").textContent=active?"এটি ডেমো অবস্থা; এখনো মাইক্রোফোন বা AI voice সংযুক্ত নয়।":"ভয়েস ফিচারটি তোমার অনুমতি নিয়ে চালু হবে।";
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
