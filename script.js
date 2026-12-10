const questions = [
    { question: "vilket språk används för att strukturera webbsidor?",
      answers: ["HTML", "CSS","JavaScript","PHP"],
      type: "radio",
      correctAnswer: "HTML"  

    },
    {question: "Vad används CSS till?",
     answers:  ["Skapa strukturen på en webbsida",
    "Styla en webbsida",
    "Hantera databaser",
    "Skapa bilder"],
     type: "radio",
     correctAnswer: "Styla en webbsida"
    },
    {question: "vad används javascript till?",
     answers:  ["Hantera layout och design på webbsidor",
        "Skapa interaktivitet och dynamiskt innehåll på webbsidor",
        "Strukturera text och bilder på webbsidor",
        "Hantera webbplatsens domän och webbhotell"
     ],
     type: "radio",
     correctAnswer: "Skapa interaktivitet och dynamiskt innehåll på webbsidor" 
    },
    {
     question: "Vad används <main> till i HTML?",
     answers: ["Skapa sidans huvudinnehåll","Skapa en navigeringsmeny","Lägga till CSS","Skapa en knapp"],
     type: "radio",
     correctAnswer: "Skapa sidans huvudinnehåll"  
    },
    {
     question: "Vad betyder CSS?",
     answers: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
     type: "radio",
     correctAnswer: "Cascading Style Sheets"
    },
    {
     question: "Vilken CSS-egenskap ändrar textens färg?",
     answers: ["background", "font-size", "color", "padding"],
     type: "radio",
     correctAnswer: "color"
    },
    {
     question: "Vad används Flexbox till?",
     answers: ["Hantera databaser", "Skapa flexibla layouter", "Skriva HTML", "Optimera bilder"],
     type: "radio",
     correctAnswer: "Skapa flexibla layouter"
    },
    {
     question: "Vilka av följande CSS-egenskaper används för att styra avstånd och placering?",
     answers: ["margin", "padding", "font-size", "display"],
     type: "checkbox",
     correctAnswers: ["margin","padding","display"]
    },
    {
     question: "Vad används addEventListener() till?",
     answers: ["Skapa en array", "Lyssna efter händelser", "Ändra CSS-filer", "Ta bort HTML-element"],
     type: "radio",
     correctAnswer: "Lyssna efter händelser"
    },
    {
     question: "Vad är en array i JavaScript?",
     answers: ["En funktion", "En lista med värden", "En CSS-klass", "Ett HTML-element"],
     type: "radio",
     correctAnswer: "En lista med värden"
    },
    {
     question: "Vad gör document.querySelector()?",
     answers: ["Hämtar ett HTML-element med hjälp av en CSS-selektor", "Skapar en ny CSS-fil", "Startar en loop", "Tar bort ett element"],
     type: "radio",
     correctAnswer: "Hämtar ett HTML-element med hjälp av en CSS-selektor"
    },
    {
    question: "Vilka av dessa är ett HTML-element?(två rätt)",
    answers: ["<p>", "color", "<h1>", "padding"],
    type: "checkbox",
    correctAnswers: ["<p>","<h1>"]
    },
    {
     question: "Varför använder man alt på bilder i HTML?",
     answers: ["För att ändra bildens storlek", "För att beskriva bilden för bland annat skärmläsare", "För att lägga till en länk", "För att ändra bildens färg"],
     type: "radio",
     correctAnswer: "För att beskriva bilden för bland annat skärmläsare"
    },
    {
    question: "const används för att skapa en variabel vars värde alltid kan ändras.",
    answers: ["Sant", "Falskt"],
    type: "radio",
    correctAnswer: "Falskt"
    },
    {
    question: "alt-attributet på en bild kan hjälpa personer som använder skärmläsare att förstå bildens innehåll.",
    answers: ["Sant", "Falskt"],
    type: "radio",
    correctAnswer: "Sant"
    }
];
let currentQuestion = 0;
let correctCount = 0;
let questionResults = [];
let timeLeft = 30;
let theme = document.querySelector("#themeSwitch");
let meterFill = document.querySelector("#meter-fill");
let resultText = document.querySelector("#result-text");
let quizContainer = document.querySelector("#quiz-container");
let result = document.querySelector("#result-container");
let answers = document.querySelector("#answers");
let fragor = document.querySelector("#questions");
let nextBtn = document.querySelector("#next-question");
let fragaNumber = document.querySelector("#question-number");
let feedBack = document.querySelector("#feedback");
let reviewContainer = document.querySelector("#review-container");
let timer = document.querySelector("#timer");



theme.addEventListener("click",() => {
    document.body.classList.toggle("dark-theme");
    if(document.body.classList.contains("dark-theme")){
        theme.textContent = "ljust tema"
    }else{
        theme.textContent = "mörkt tema"
    }
})
 
let countDown;
function getCorrectAnswers(current) {
    if (current.type === "radio") {
        return [current.correctAnswer];
    } else {
        return current.correctAnswers;
    }
}

function showQuestion() {
    nextBtn.disabled = true;
    clearInterval(countDown);
    timeLeft = 30;
    countDown = setInterval(() =>{
    timeLeft--;
    timer.textContent = timeLeft;
    if (timeLeft <= 0) {
        clearInterval(countDown);
        const current = questions[currentQuestion];
        
        questionResults.push({
            question: questions[currentQuestion].question,
            selectedAnswers: [],
            correctAnswers: getCorrectAnswers(current),
            points: 0
        })
        currentQuestion++
        if(currentQuestion >= questions.length){
            showResult();
        }else{
            showQuestion();
        }

        
        
    }
    }, 1000);

    nextBtn.textContent = "Kontrollera svar";
    fragor.textContent = questions[currentQuestion].question;
    fragaNumber.textContent = `Fråga ${currentQuestion+1} av ${questions.length}`;
    const currentAnswers = questions[currentQuestion].answers;
    answers.innerHTML = "";
    feedBack.textContent = "";
    feedBack.classList.remove("good", "bad", "medium");

    currentAnswers.forEach((answer) => {
        const label = document.createElement("label");
        const radio = document.createElement("input");

        radio.type = questions[currentQuestion].type;
        radio.name = `question-${currentQuestion}`;
        radio.value = answer;

        label.append(radio, document.createTextNode(answer));
        answers.appendChild(label);

        radio.addEventListener("change", () => {
            nextBtn.disabled = false;
        })
    });
}

function showReview() {
    questionResults.forEach((item, index) => {
        const questionDiv = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = `Fråga ${index + 1}: ${item.question}`;

        const yourAnswer = document.createElement("p");
        yourAnswer.textContent = `Ditt svar: ${
            item.selectedAnswers.length > 0
                ? item.selectedAnswers.join(", ")
                : "Inget svar"
        }`;

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent = `Rätt svar: ${item.correctAnswers.join(", ")}`;

        const status = document.createElement("p");

        if (item.points === 1) {
            status.textContent = "Rätt!";
            status.classList.add("good");
        } else if (item.points > 0) {
            status.textContent = "Delvis rätt!";
            status.classList.add("medium");
        } else {
            status.textContent = "Fel!";
            status.classList.add("bad");
        }

        questionDiv.append(heading, yourAnswer, correctAnswer, status);
        reviewContainer.appendChild(questionDiv);
    });
}


showQuestion()

function showResult() {
    let procentCount = correctCount / questions.length * 100;
            meterFill.style.width = `${procentCount}%`;
            

            if (procentCount < 50) {
                meterFill.style.backgroundColor = "red";
            } else if (procentCount <= 75) {
                meterFill.style.backgroundColor = "orange";
            } else {
                meterFill.style.backgroundColor = "green";
            }
            showReview();

            nextBtn.disabled = true;
            quizContainer.style.display = "none";

            resultText.textContent = `Du fick ${correctCount} av ${questions.length} möjliga poäng`;

            if (procentCount < 50) {
                resultText.classList.add("bad");
                resultText.textContent += " Du blev underkänd.";
            } else if (procentCount <= 75) {
                resultText.classList.add("medium");
                resultText.textContent += " Bra jobbat!";
            } else {
                resultText.classList.add("good");
                resultText.textContent += " Riktigt bra jobbat!";
            }
}

nextBtn.addEventListener("click", () => {
    
    if (nextBtn.textContent === "Kontrollera svar") {
        const selectedAnswers = Array.from(
            answers.querySelectorAll("input:checked")
        ).map(input => input.value);
        clearInterval(countDown);

        let points = 0;

        if (questions[currentQuestion].type === "radio") {
            if (selectedAnswers[0] === questions[currentQuestion].correctAnswer) {
                points = 1;
            }
        } else{
            const correctAnswers = questions[currentQuestion].correctAnswers;

            const correctSelected = selectedAnswers.filter((answer) => {
             return correctAnswers.includes(answer);
            });

                const wrongSelected = selectedAnswers.some((answer) => {
                return !correctAnswers.includes(answer);
                });

                if (wrongSelected) {
             points = 0;
                } else {
            points = correctSelected.length / correctAnswers.length;
            }
              }
            

        correctCount += points;
        
        const current = questions[currentQuestion];

        questionResults.push({
        question: current.question,
        selectedAnswers: selectedAnswers,
        correctAnswers: getCorrectAnswers(current),
        points: points
        });

        let progress = (currentQuestion + 1) / questions.length * 100;
        meterFill.style.width = `${progress}%`;

        if (points === 1) {
            feedBack.classList.add("good");
            feedBack.textContent = "Helt rätt!";
        } else if (points > 0) {
            feedBack.classList.add("medium");
            feedBack.textContent = "Delvis rätt! Du fick poäng för rätt alternativ.";
        } else {
            feedBack.classList.add("bad");
            feedBack.textContent = "Heeeelt feeel!";
        }

        answers.querySelectorAll("input").forEach((input) => {
            input.disabled = true;
        });

        if (currentQuestion === questions.length - 1) {
            nextBtn.textContent = "Se resultat";
        } else {
            nextBtn.textContent = "Nästa fråga";
        }

    } else {
        currentQuestion++;

        if (currentQuestion >= questions.length) {
            showResult();

        } else {
            showQuestion();
        }
    }
});
