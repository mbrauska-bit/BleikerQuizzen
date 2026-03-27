// ======================
//  Velkomstmelding
// ======================
function setWelcomeMessage() {
    const welcome = document.getElementById("welcome");
    if (!welcome) return;
    const hour = new Date().getHours();
    if (hour < 12) {
        welcome.textContent = "God morgen!";
    } else if (hour < 18) {
        welcome.textContent = "God dag!";
    } else {
        welcome.textContent = "God kveld!";
    }
}

// ======================
//  Klokke
// ======================
function updateClock() {
    const clock = document.getElementById("clock");
    if (!clock) return;
    const now = new Date();
    clock.textContent = "Klokken er: " + now.toLocaleTimeString('no-NO');
}
// ======================
//  Dark mode
// ======================
function toggleDarkMode() {
    document.body.classList.toggle('dark');
}
// ======================
//  Start alt når siden er lastet
// ======================
document.addEventListener("DOMContentLoaded", () => {
    setWelcomeMessage();
    updateClock();
    // Oppdater klokken hvert sekund
    setInterval(updateClock, 1000);
});
function spillvideo(){
    const video=document.getElementById("minvideo");
    if(video===paused){
        video.play();
    }else{
        video.pause();
    }
}
function setupKontaktRame(){
   const form=document.getElementById("kontaktform");
   if(!form)return;
   form.addEventListener("submit",(e)=>{
   const status=document.getElementById("formStyle");
   if (status){
    status.textContent="Sender melding";
    status.style.color="blue";
   }
   });
}