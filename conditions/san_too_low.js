var day1 = document.getElementById("day1");
var day2 = document.getElementById("day2");
var day3 = document.getElementById("day3");
var day4 = document.getElementById("day4");
var day5 = document.getElementById("day5");
var back = document.getElementById("back");


day1.style.opacity = 0;
day2.style.display = "none";
day2.style.opacity = 0;
day3.style.display = "none";
day3.style.opacity = 0;
day4.style.display = "none";
day4.style.opacity = 0;
day5.style.display = "none";
day5.style.opacity = 0;

const scale = 5

let intervalID = setInterval(op_plus, 50);

var count = 0;
var i = 0;
var interval = 20;
var rate = Math.random()
var skip3 = 1

if (rate < 0.2)
    skip3 = 0

let time = []

for (let i = 0; i < scale; i++){
    time[i] = 2*i+1
}

if (skip3 === 1){
    for (let i = 2; i < scale; i++){
        time[i] = time[i] - 2
    }
}

console.log(Math.random())
function op_plus() {
    count += 1;
    if (day1.style.opacity < 1) {
        day1.style.opacity = parseFloat(day1.style.opacity) + 0.05;
    }
    if (day2.style.display === "none" && count > (time[0]+1)*interval) {
        day2.style.display = "block";
    }
    if (day2.style.opacity < 1 && count > time[1]*interval) {
        day2.style.opacity = parseFloat(day2.style.opacity) + 0.05;
    }
    if ((day3.style.display === "none" ) && count > (time[1]+1)*interval) {
        day3.style.display = "block";
    }   
    if (day3.style.opacity < 1 && count >  time[2]*interval) {
        day3.style.opacity = parseFloat(day3.style.opacity) + 0.05;
    }   
    if (day4.style.display === "none" && count > (time[2]+1)*interval) {
        day4.style.display = "block";
    }
    if (day4.style.opacity < 1 && count >  time[3]*interval) {
        day4.style.opacity = parseFloat(day4.style.opacity) + 0.05;
    }
    if (day5.style.display === "none" && count > (time[3]+1)*interval) {
        day5.style.display = "block";
    }   
    if (day5.style.opacity < 1 && count >  time[4]*interval) {
        day5.style.opacity = parseFloat(day5.style.opacity) + 0.05;
    }  
    if (count > (time[4]+1)*interval) {
        back.style.display = "block";
        back.style.margin = "auto";
    }
}

back.onclick = function() {
    window.location.href = "../index.html";
}