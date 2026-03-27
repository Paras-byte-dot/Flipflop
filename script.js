// === COIN FLIP LOGIC ===
let flips = 0;
let headsCount = 0;
let tailsCount = 0;

const coin = document.getElementById('coin');
const flipBtn = document.getElementById('flip-button');
const resetBtn = document.getElementById('reset-button');
const resultText = document.getElementById('result-text');
const headsCounter = document.getElementById('heads-count');
const tailsCounter = document.getElementById('tails-count');

flipBtn.addEventListener('click', () => {
    flipBtn.disabled = true;
    
    resultText.textContent = "Flipping...";
    resultText.style.opacity = 0.5;
    resultText.style.transform = "scale(0.9)";
    
    flips++;
    
    const result = Math.floor(Math.random() * 2);
    const isHeads = result === 0;
    
    const spinSpins = 5 * 360; 
    const currentBaseRotation = flips * spinSpins;
    const finalRotation = currentBaseRotation + (isHeads ? 0 : 180);
    
    coin.style.transform = `rotateY(${finalRotation}deg)`;
    
    setTimeout(() => {
        if (isHeads) {
            headsCount++;
            headsCounter.textContent = headsCount;
            resultText.textContent = "It's Heads!";
        } else {
            tailsCount++;
            tailsCounter.textContent = tailsCount;
            resultText.textContent = "It's Tails!";
        }
        
        resultText.style.opacity = 1;
        resultText.style.transform = "scale(1.1)";
        setTimeout(() => {
            resultText.style.transform = "scale(1)";
        }, 300);
        
        flipBtn.disabled = false;
    }, 3000); 
});

resetBtn.addEventListener('click', () => {
    flips = 0;
    headsCount = 0;
    tailsCount = 0;
    
    headsCounter.textContent = "0";
    tailsCounter.textContent = "0";
    resultText.textContent = "Ready to flip!";
    
    coin.style.transition = 'none';
    coin.style.transform = `rotateY(0deg)`;
    
    setTimeout(() => {
        coin.style.transition = 'transform 3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    }, 50);
});


// === DICE ROLL LOGIC ===
let totalRolls = 0;
let diceSum = 0;
let currentX = -15; // match initial CSS
let currentY = 15;  // match initial CSS

const dice = document.getElementById('dice');
const rollBtn = document.getElementById('roll-button');
const resetDiceBtn = document.getElementById('reset-dice-button');
const diceResultText = document.getElementById('dice-result-text');
const rollsCounter = document.getElementById('rolls-count');
const totalSumCounter = document.getElementById('total-sum');

rollBtn.addEventListener('click', () => {
    rollBtn.disabled = true;
    
    diceResultText.textContent = "Rolling...";
    diceResultText.style.opacity = 0.5;
    diceResultText.style.transform = "scale(0.9)";
    
    totalRolls++;
    
    const result = Math.floor(Math.random() * 6) + 1;
    let targetX = 0, targetY = 0;
    
    // Rotate matrix backwards to show the specific face towards the user
    switch (result) {
        case 1: targetX = 0; targetY = 0; break;       // Front
        case 6: targetX = 180; targetY = 0; break;     // Back (or 0, 180)
        case 3: targetX = 0; targetY = -90; break;     // Right
        case 4: targetX = 0; targetY = 90; break;      // Left
        case 2: targetX = -90; targetY = 0; break;     // Top
        case 5: targetX = 90; targetY = 0; break;      // Bottom
    }
    
    // Calculate full extra spins multiple of 360 to advance continuous rolls
    // We add arbitrary multiple 360s (e.g. 1080 = 3 turns)
    const extraSpinsX = (Math.floor(Math.random() * 2) + 2) * 360; // 2 to 3 spins X
    const extraSpinsY = (Math.floor(Math.random() * 2) + 2) * 360; // 2 to 3 spins Y
    
    // Snap current baseline to nearest 360 to avoid winding down, then add new target + extra spin
    const baseX = Math.floor(currentX / 360) * 360;
    const baseY = Math.floor(currentY / 360) * 360;
    
    currentX = baseX + targetX + extraSpinsX;
    currentY = baseY + targetY + extraSpinsY;
    
    dice.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg)`;
    
    setTimeout(() => {
        diceSum += result;
        rollsCounter.textContent = totalRolls;
        totalSumCounter.textContent = diceSum;
        diceResultText.textContent = `You rolled a ${result}!`;
        
        diceResultText.style.opacity = 1;
        diceResultText.style.transform = "scale(1.1)";
        setTimeout(() => {
            diceResultText.style.transform = "scale(1)";
        }, 300);
        
        rollBtn.disabled = false;
    }, 2500); // Matches CSS transition time
});

resetDiceBtn.addEventListener('click', () => {
    totalRolls = 0;
    diceSum = 0;
    currentX = -15;
    currentY = 15;
    
    rollsCounter.textContent = "0";
    totalSumCounter.textContent = "0";
    diceResultText.textContent = "Ready to roll!";
    
    dice.style.transition = 'none';
    dice.style.transform = `rotateX(${currentX}deg) rotateY(${currentY}deg)`;
    
    setTimeout(() => {
        dice.style.transition = 'transform 2.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    }, 50);
});
