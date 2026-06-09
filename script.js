document.addEventListener('DOMContentLoaded', () => {
    const maxNumbersInput = document.getElementById('max-numbers');
    const currentNumberDisplay = document.getElementById('current-number');
    const btnDraw = document.getElementById('btn-draw');
    const btnReset = document.getElementById('btn-reset');
    const drawnCountDisplay = document.getElementById('drawn-count');
    const totalCountDisplay = document.getElementById('total-count');
    const sequenceList = document.getElementById('sequence-list');
    const themeCheckbox = document.getElementById('checkbox');
    const themeLabel = id('theme-label');

    let maxNumbers = parseInt(maxNumbersInput.value) || 150;
    let availableNumbers = [];
    let drawnNumbers = [];


    themeCheckbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.body.classList.remove('dark-theme');
            themeLabel.textContent = '☀️';
        } else {
            document.body.classList.add('dark-theme');
            themeLabel.textContent = '🌙';
        }
    });


    function initGame() {
        maxNumbers = parseInt(maxNumbersInput.value) || 150;
        availableNumbers = Array.from({ length: maxNumbers }, (_, i) => i + 1);
        drawnNumbers = [];
        currentNumberDisplay.textContent = '-';
        sequenceList.innerHTML = '';
        updateStats();
        generateBoard();
    }

    function generateBoard() {
        const columns = { 'B': id('col-B'), 'I': id('col-I'), 'N': id('col-N'), 'G': id('col-G'), 'O': id('col-O') };
        Object.values(columns).forEach(c => c.innerHTML = '');
        for (let i = 1; i <= maxNumbers; i++) {
            const letter = getLetter(i, maxNumbers);
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${i}`;
            cell.textContent = i;
            columns[letter].appendChild(cell);
        }
    }

    function drawNumber() {
        if (availableNumbers.length === 0) return alert('Fim do Jogo!');

        document.querySelectorAll('.cell.latest').forEach(c => c.classList.remove('latest'));

        const idx = Math.floor(Math.random() * availableNumbers.length);
        const num = availableNumbers.splice(idx, 1)[0];
        drawnNumbers.push(num);

        const letter = getLetter(num, maxNumbers);
        currentNumberDisplay.textContent = num;

        const li = document.createElement('li');
        li.innerHTML = `<span>${letter} ${num}</span> <small>${drawnNumbers.length}º</small>`;
        sequenceList.prepend(li);

        const cell = id(`cell-${num}`);
        cell.classList.add('drawn', 'latest');
        cell.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        updateStats();
    }

    function getLetter(n, t) {
        const r = t / 5;
        if (n <= r) return 'B';
        if (n <= r * 2) return 'I';
        if (n <= r * 3) return 'N';
        if (n <= r * 4) return 'G';
        return 'O';
    }

    function updateStats() {
        drawnCountDisplay.textContent = drawnNumbers.length;
        totalCountDisplay.textContent = maxNumbers;
    }

    function id(name) { return document.getElementById(name); }

    btnDraw.addEventListener('click', drawNumber);
    btnReset.addEventListener('click', () => confirm('Reiniciar?') && initGame());
    maxNumbersInput.addEventListener('change', initGame);

    initGame();
});