function updateClock(){
const now=new Date();
document.getElementById("clock").textContent=now.toLocaleTimeString();
}
setInterval(updateClock,1000);
updateClock();
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}