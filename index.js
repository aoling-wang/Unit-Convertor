
const inputArea = document.getElementById('input-area');
const convertBtn = document.getElementById('convert-btn');
const mFtResult = document.getElementById('m-ft-result');
const ftMResult = document.getElementById('ft-m-result');
const lGalResult = document.getElementById('l-gal-result');
const galLResult = document.getElementById('gal-l-result');
const kgLbResult = document.getElementById('kg-lb-result');
const lbKgResult = document.getElementById('lb-kg-result');

convertBtn.addEventListener('click', function() {
    let inputValue = Number(inputArea.value);
    mFtResult.textContent = `${inputValue} meters = ${(inputValue * 3.28084).toFixed(3)} feet`;
    ftMResult.textContent = `${inputValue} feet = ${(inputValue / 3.28084).toFixed(3)} meters`;
    lGalResult.textContent = `${inputValue} liters = ${(inputValue * 0.264172).toFixed(3)} gallons`;
    galLResult.textContent = `${inputValue} gallons = ${(inputValue / 0.264172).toFixed(3)} liters`;
    kgLbResult.textContent = `${inputValue} kilo = ${(inputValue * 2.20462).toFixed(3)} pounds`;
    lbKgResult.textContent = `${inputValue} pounds = ${(inputValue / 2.20462).toFixed(3)} kilo`;
})