const questions = [
    { q: "1. Hallar \\( a_{10} \\) si \\( a_1 = 5 \\) y \\( d = 3 \\):", options: ["32", "35", "27", "30"], correct: 0 },
    { q: "2. Si \\( a_1 = 2 \\) y \\( a_{10} = 20 \\), ¿cuál es la diferencia \\( d \\)?", options: ["1.8", "2", "3", "2.2"], correct: 1 },
    { q: "3. Hallar la suma \\( S_8 \\) si \\( a_1 = 10 \\) y \\( a_8 = 45 \\):", options: ["440", "180", "220", "55"], correct: 2 },
    { q: "4. Cantidad de términos \\( n \\) entre 7 y 43 con \\( d = 4 \\):", options: ["10", "9", "11", "12"], correct: 0 },
    { q: "5. Hallar \\( a_1 \\) si \\( a_{15} = 50 \\) y \\( d = 3 \\):", options: ["5", "11", "14", "8"], correct: 3 },
    { q: "6. ¿Cuál es la suma \\( S_{100} \\) de los números del 1 al 100?", options: ["5000", "5050", "5100", "10000"], correct: 1 },
    { q: "7. Si \\( d = -5 \\), \\( a_1 = 20 \\) y \\( a_n = -10 \\), ¿cuánto es \\( n \\)?", options: ["6", "8", "7", "5"], correct: 2 },
    { q: "8. Hallar \\( a_{12} \\) si \\( a_1 = -3 \\) y \\( d = 4 \\):", options: ["41", "45", "48", "37"], correct: 0 },
    { q: "9. Hallar \\( d \\) si \\( a_1 = 100 \\), \\( a_n = 40 \\) y \\( n = 5 \\):", options: ["-12", "15", "-10", "-15"], correct: 3 },
    { q: "10. Hallar \\( a_1 \\) si \\( S_{10} = 155 \\) y \\( a_{10} = 29 \\):", options: ["2", "5", "1", "4"], correct: 0 },
    { q: "11. Suma de los 20 primeros múltiplos de 5 (donde \\( a_1 = 5 \\)):", options: ["1000", "2100", "1050", "1100"], correct: 2 },
    { q: "12. Cantidad de términos en: 15, 12, 9, ..., -6:", options: ["7", "8", "9", "10"], correct: 1 },
    { q: "13. Hallar \\( d \\) si \\( a_1 = 12 \\), \\( n = 15 \\) y \\( S_{15} = 600 \\):", options: ["3", "5", "2", "4"], correct: 3 },
    { q: "14. Hallar \\( a_1 \\) si \\( d = 2 \\), \\( n = 30 \\) y \\( a_{30} = 70 \\):", options: ["12", "10", "14", "8"], correct: 0 },
    { q: "15. Hallar \\( a_{11} \\) si \\( a_1 = 0.5 \\), \\( d = 0.5 \\) y \\( n = 11 \\):", options: ["6", "5", "5.5", "10"], correct: 2 }
];

const container = document.getElementById('questions-container');

function initQuiz() {
    questions.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'question-block';
        div.innerHTML = `
            <p class="question-text">${item.q}</p>
            <div class="options">
                ${item.options.map((opt, i) => `
                    <label>
                        <input type="radio" name="q${index}" value="${i}"> ${opt}
                    </label>
                `).join('')}
            </div>
        `;
        container.appendChild(div);
    });
    if (window.MathJax) MathJax.typeset();
}

function calculateScore() {
    let score = 0;
    questions.forEach((item, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && parseInt(selected.value) === item.correct) {
            score++;
        }
    });

    document.getElementById('quiz-form').classList.add('hidden');
    const resultDiv = document.getElementById('result');
    resultDiv.classList.remove('hidden');
    
    const percentage = (score / questions.length) * 100;
    document.getElementById('scoreText').innerHTML = `
        Aciertos: <strong>${score} de ${questions.length}</strong><br>
        Calificación: <strong>${percentage.toFixed(0)}/100</strong>
    `;
}

window.onload = initQuiz;