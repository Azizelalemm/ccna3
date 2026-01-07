document.addEventListener('DOMContentLoaded', () => {
    const quizContainer = document.getElementById('quiz-container');
    const scoreDisplay = document.getElementById('score');
    const totalAnsweredDisplay = document.getElementById('total-answered');
    const progressBar = document.getElementById('progress-bar');
    const header = document.querySelector('header');

    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    const closeBtn = document.querySelector('.close-modal');

    let score = 0;
    let answeredCount = 0;

    function renderQuestions() {
        const questionsToRender = window.allQuestions || (typeof allQuestions !== 'undefined' ? allQuestions : null);

        if (!questionsToRender) {
            console.error("No questions found! Make sure questions.js is loaded correctly.");
            if (quizContainer) {
                quizContainer.innerHTML = '<div class="error-msg">⚠️ لم يتم العثور على الأسئلة. تأكد من تحميل ملف questions.js بشكل صحيح.</div>';
            }
            return;
        }

        questionsToRender.forEach((q, index) => {
            const card = document.createElement('div');
            card.className = 'question-card';
            card.style.animationDelay = `${index * 0.1}s`;
            card.dataset.id = index;
            card.dataset.selections = JSON.stringify([]);

            const qNum = document.createElement('span');
            qNum.className = 'question-num';
            qNum.innerText = `Question ${index + 1}`;

            const qText = document.createElement('p');
            qText.className = 'question-text';
            qText.innerText = q.question;

            card.appendChild(qNum);
            card.appendChild(qText);

            // Add Image if exists
            if (q.image) {
                const imgContainer = document.createElement('div');
                imgContainer.className = 'exhibit-container';
                const img = document.createElement('img');
                img.src = q.image;
                img.className = 'exhibit-img';
                imgContainer.appendChild(img);

                imgContainer.addEventListener('click', () => {
                    if (modal && modalImg) {
                        modal.style.display = 'flex';
                        modalImg.src = q.image;
                    }
                });

                card.appendChild(imgContainer);
            }

            const optionsList = document.createElement('div');
            optionsList.className = 'options-list';

            q.options.forEach((opt, optIdx) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.innerText = opt;
                optionDiv.dataset.idx = optIdx;

                optionDiv.addEventListener('click', () => {
                    handleSelection(optionDiv, q, card);
                });

                optionsList.appendChild(optionDiv);
            });

            const explanationBox = document.createElement('div');
            explanationBox.className = 'explanation-box';
            explanationBox.innerHTML = `<h4>Explanation</h4><p>${q.explanation || "No explanation available."}</p>`;

            card.appendChild(optionsList);
            card.appendChild(explanationBox);

            quizContainer.appendChild(card);
        });

        // Toggle Header Visibility: Show at start, then hide
        if (header) {
            header.classList.remove('header-hidden');
            setTimeout(() => {
                if (answeredCount < questionsToRender.length) {
                    header.classList.add('header-hidden');
                }
            }, 3000);
        }
    }

    // Modal close events
    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = 'none';
    }
    if (modal) {
        modal.onclick = (e) => {
            if (e.target !== modalImg) modal.style.display = 'none';
        };
    }

    function handleSelection(selectedOption, question, card) {
        if (card.classList.contains('answered')) return;

        let selections = JSON.parse(card.dataset.selections);

        let targetCount = 1;
        if (question.correct) {
            targetCount = question.correct.length;
        } else if (question.answer) {
            const correctAnswersText = question.answer.includes('&&') ?
                question.answer.split('&&').map(s => s.trim()) :
                [question.answer];
            targetCount = correctAnswersText.length;
        }

        const optIdx = parseInt(selectedOption.dataset.idx);

        // Toggle selection
        if (selections.includes(optIdx)) {
            selections = selections.filter(i => i !== optIdx);
            selectedOption.classList.remove('selected');
        } else {
            if (selections.length < targetCount) {
                selections.push(optIdx);
                selectedOption.classList.add('selected');
            }
        }

        card.dataset.selections = JSON.stringify(selections);

        // Evaluate if selection is complete
        if (selections.length === targetCount) {
            const questionsToRender = window.allQuestions || (typeof allQuestions !== 'undefined' ? allQuestions : []);
            evaluateCard(card, question, selections, questionsToRender.length);
        }
    }

    function evaluateCard(card, question, selections, totalQCount) {
        card.classList.add('answered');
        answeredCount++;
        if (totalAnsweredDisplay) totalAnsweredDisplay.innerText = answeredCount;

        const allOptions = card.querySelectorAll('.option');
        let allCorrect = true;

        // Determine correct indices
        let correctIndices = [];
        if (question.correct) {
            correctIndices = question.correct;
        } else if (question.answer) {
            const correctAnswersText = question.answer.includes('&&') ?
                question.answer.split('&&').map(s => s.trim()) :
                [question.answer];

            question.options.forEach((opt, idx) => {
                if (correctAnswersText.some(ans => opt.trim() === ans || opt.toLowerCase().includes(ans.toLowerCase()))) {
                    correctIndices.push(idx);
                }
            });
        }

        const selectedCorrectCount = selections.filter(idx => correctIndices.includes(idx)).length;
        const reflectsSelection = selections.length === correctIndices.length && selectedCorrectCount === correctIndices.length;

        allOptions.forEach(opt => {
            const idx = parseInt(opt.dataset.idx);
            opt.classList.remove('selected');

            if (correctIndices.includes(idx)) {
                opt.classList.add('correct');
            } else if (selections.includes(idx)) {
                opt.classList.add('wrong');
                allCorrect = false;
            }
        });

        if (selectedCorrectCount < correctIndices.length) {
            allCorrect = false;
        }

        if (allCorrect && reflectsSelection) {
            score++;
            if (scoreDisplay) {
                scoreDisplay.innerText = score;
                scoreDisplay.classList.add('score-bump');
                setTimeout(() => scoreDisplay.classList.remove('score-bump'), 400);
            }
        }

        // Show explanation
        const explanation = card.querySelector('.explanation-box');
        if (explanation) explanation.style.display = 'block';

        // Update progress bar
        if (progressBar) progressBar.style.width = `${(answeredCount / totalQCount) * 100}%`;

        // Check if finished
        if (answeredCount === totalQCount) {
            if (header) {
                header.classList.remove('header-hidden');
                const statsContainer = header.querySelector('.stats');
                if (statsContainer) statsContainer.classList.add('quiz-finished');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    }

    // Scroll Listener for Sticky Header
    window.addEventListener('scroll', () => {
        if (!header) return;
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    renderQuestions();
});
