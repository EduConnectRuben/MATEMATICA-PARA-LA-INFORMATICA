const questions = [
    { q: "1. Si a1=5 y d=3, ¿cuál es el término 10?", options: ["30", "32", "35", "27"], correct: 1 },
    { q: "2. Si a1=2 y a10=20, ¿cuál es la diferencia?", options: ["1.8", "2.5", "2", "3"], correct: 2 },
    { q: "3. Suma de 8 términos donde a1=10 y a8=45:", options: ["220", "440", "180", "55"], correct: 0 },
    { q: "4. ¿Cuántos términos hay entre 7 y 43 con d=4?", options: ["9", "11", "10", "12"], correct: 2 },
    { q: "5. Hallar a1 si a15=50 y d=3:", options: ["5", "8", "11", "14"], correct: 1 },
    // Puedes agregar las 15 preguntas siguiendo este formato
];

const container = document.getElementById('questions-container');

// Cargar preguntas dinámicamente
questions.forEach((item, index) => {
    let html = `
        <div class="question-block">
            <p><strong>${item.q}</strong></p>
            <div class="options">
                ${item.options.map((opt, i) => `
                    <label>
                        <input type="radio" name="q${index}" value="${i}"> ${opt}
                    </label>
                `).join('')}
            </div>
        </div>
    `;
    container.innerHTML += html;
});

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
        Has acertado <strong>${score}</strong> de ${questions.length} preguntas.<br>
        Tu calificación es: <strong>${percentage.toFixed(2)}%</strong>
    `;
}