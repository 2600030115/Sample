function updateClock(){
    const clock=document.getElementById("clock");
    if(clock)clock.textContent= newDate().toLocaleTimeString();
}
updateClock();
setInterval(updateClock,1000);