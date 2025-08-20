/*

setTimeout is used to delay the execution of a function.
This code sets a timer that will execute a function after 2 seconds.


let cl=setTimeout(function(){
    console.log("This message is displayed after 2 seconds");
},2000);
*/


//this is a simple example of using setTimeout to delay a message.
// then clearTimeout is used to cancel the timer before it executes.
// The message will not be displayed because the timer is cleared.
let cl=setTimeout(function(){
    console.log("This message is displayed after 2 seconds");
},2000);

clearTimeout(cl);

//this is an example of using setInterval to repeatedly execute a function.
// The function will log a message to the console every 2 seconds.
// The interval can be cleared using clearInterval.
// In this case, the interval is cleared immediately after it is set,
let ci=setInterval(function(){
    console.log("this message will display every 2 seconds");
},2000);

clearInterval(ci);

let start = document.getElementById("start");
let stop = document.getElementById("stop");
let counter = document.getElementById("counter");

let c1; 
let count = 10; 

start.addEventListener("click", function () {
    count = 10;
    counter.textContent = count;
    clearInterval(c1); 
    c1 = setInterval(function () {
        if (count > 1) {
            count--;
            counter.textContent = count;
        } else {
            clearInterval(c1);
            counter.textContent = "0";
        }
    }, 1000);
});

stop.addEventListener("click",function(){
    clearInterval(c1);
    count=10;
    counter.textContent=count;
});