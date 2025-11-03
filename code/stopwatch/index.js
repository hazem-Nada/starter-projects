const display = document.getElementById('display');
let timer = null;
let elapsedTime = 0;
let startTime = 0;
let isRunning = false;

function start(){

    if (!isRunning) {
        isRunning = true;
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update, 10);
    }
}
function stop(){
    isRunning = false;
}
function reset(){
    isRunning = false;
    display.textContent =
        `00:00:00.00`;
    elapsedTime = 0;
}
function update(){
    if(isRunning){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor(elapsedTime / (1000 * 60)) % 60;
    let seconds = Math.floor(elapsedTime / 1000) % 60;
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);
    hours = hours.toString().padStart(2, '0');
    minutes = minutes.toString().padStart(2, '0');
    seconds = seconds.toString().padStart(2, '0');
    milliseconds = milliseconds.toString().padStart(2, '0');

    display.textContent =
        `${(hours)}:${(minutes)}:${(seconds)}.${(milliseconds)}`;
    }
    else{
        clearInterval(timer);
    }
}