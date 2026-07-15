const start=document.getElementById("start");
const stop=document.getElementById("stop");
const reset=document.getElementById("reset");
const timer=document.getElementById("timer");
let time=0;
let timecount;
start.addEventListener("click",function(){
     start.disabled = true;
timecount=setInterval(() => {   time+=1;
    timer.textContent=(((Math.floor(time/3600)).toString()).padStart(2, "0")+"   :   "+((Math.floor((time%3600)/60)).toString()).padStart(2, "0")+"   :   "+(Math.floor(time%60)).toString().padStart(2, "0"));
 
}, 1000);
});
stop.addEventListener("click",function(){
clearInterval(timecount);
start.disabled=false;
})
reset.addEventListener("click",function(){
 clearInterval(timecount);

    time = 0;
    timer.textContent = "00   :   00   :   00";

    start.disabled = false;
})