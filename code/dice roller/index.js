


function rollDice() {
    const numOfDice = document.getElementById('numOfDice').value;
    const diceResults = document.getElementById('diceResults');
    const diceImages = document.getElementById('diceImages');
    const values = [];
    const images = [];
    for (let i = 0; i < numOfDice; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        values.push(roll);
        images.push(`<img src ="images/${roll}.png">`)
    }
    diceResults.textContent = `dice : ${values.join(', ')}`;
    diceImages.innerHTML = images.join('');
}