document.addEventListener('DOMContentLoaded', function() {
    const calcBtn = document.getElementById('calcBtn');
    calcBtn.addEventListener('click', addDivToSequence);
});

function calculate() {
    console.log('Calculando...');
}

function addDivToSequence() {
    const numberInput = document.getElementById('numberInput');
    const sequenceContainer = document.getElementById('sequenceContainer');

    if (!numberInput || !sequenceContainer) {
        console.log('Elements not found');
        return;
    }

    const num = parseInt(numberInput.value);

    if (num >= 25) {
        console.log('Number must be less than 25');
        return;
    }

    sequenceContainer.innerHTML = '';

    let counter = 1;

    function addNextLine() {
        if (counter <= num) {
            const result = num * counter;
            sequenceContainer.innerHTML += `<div>${num} x ${counter} = ${result}</div>`;
            counter++;
            setTimeout(addNextLine, 0);
        }
    }

    addNextLine();
}

