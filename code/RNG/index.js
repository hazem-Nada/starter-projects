//let randomNum = Math.floor(Math.random() * 6 +1);

const rollBtn = document.getElementById("rollBtn");
const numberLabel = document.getElementById("numberLabel");
const myInput = document.getElementById("myInput");
const result = document.getElementById("result");
let randomNum = 0;
let guess;


rollBtn.onclick = function(){
    randomNum = Math.floor(Math.random() * 6 +1);
    numberLabel.textContent = randomNum;
    guess = myInput.value;
    guess = Number(guess);
    result.textContent = guess == randomNum ? 'correct' : 'incorrect';
    

}