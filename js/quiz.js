/* DARK MODE */
function toggleDarkMode() {
    document.body.classList.toggle('dark');
}

/* ====================== */
/*      VARIABLER         */
/* ====================== */
let playerName = "";
let score = 0;
let current = 0;

const quiz = [
    {
        question: "Hva skjer med vaskemaskinen hvis folk bruker såpe?",
        video: "../videos/videospør.mp4",  // video for dette spørsmålet
        choice: [
            "Den fungerer som normalt",
            "Den ødellegger maskinen",
            "Den lager mye skum",
            "Den smelter"
        ],
        correct: 1
    },
    {
        question: "Hva er Stortinget?",
        choice: [
            { id: 1, label: "Norges regjering" },
            { id: 2, label: "Norges parlament" },
            { id: 3, label: "Norges høyesterett" },
            { id: 4, label: "Norges kongehus" }
        ],
        correct: 1
    },
    {
        question: "Hva betyr HTML?",
        choice: [
            { id: 1, label: "Hyper Transfer Media Link" },
            { id: 2, label: ". HighText Machine Language" },
            { id: 3, label: "" },
            { id: 4, label: "HyperText Markup Language" }
        ],
        correct: 3
    },
    {   
        
        question: "Hva er sveising?",
        choice: [
            { id: 1, label: "Smelte sammen materialer" },
            { id: 2, label: "Kutte metall" },
            { id: 3, label: "Male metall" },
            { id: 4, label: "Polere metall" }
        ],
        correct: 1
    },
     {
        question: "Hva er en fagartikkel?",
        choice: [
            { id: 1, label: "En historie" },
            { id: 2, label: "En reklame" },
            { id: 3, label: "En tekst som forkalrer et faglig tema" },
            { id: 4, label: "En novelle"}
        ],
        correct: 2
    },
    {
        question: " Hva betyr begrepet algoritme i sosiale medier?",
        choice: [
            { id: 1, label: " Program som bestemmer hva brukere ser" },
            { id: 2, label: "Kameraeffekt" },
            { id: 3, label: "Filformat" },
            { id: 4, label: "Lydteknikk" }
        ],
        correct: 0
    },
    {
        question: "Hvilket system transporterer oksygen i kroppen?",
        choice: [
            { id: 1, label: "Fordøyelsessystemet" },
            { id: 2, label: "Nervesystemet" },
            { id: 3, label: "Sirkulasjonssystemet" },
            { id: 4, label: " Hormonsystemet" }
        ],
        correct: 2
    },
    {
        question: "Hva gjør en sikring i et elektrisk anlegg?",
        choice: [
            { id: 1, label: "Lager elektrisk energi" },
            { id: 2, label: "Lagrer strøm" },
            { id: 3, label: "Stopper strømmen hvis den blir for høy" },
            { id: 4, label: " Øker speningen" }
        ],
        correct: 2
    },
     {
        question: "Hva er normal kroppstemperatur hos mennesker?",
        choice: [
            { id: 1, label: "35°C" },
            { id: 2, label: "37°C" },
            { id: 3, label: "39°C" },
            { id: 4, label: "40°C" }
        ],
        correct: 1
    },
     {
        question: "Hva er sveising?",
        choice: [
            { id: 1, label: "Smelte sammen materialer" },
            { id: 2, label: "Kutte metall" },
            { id: 3, label: "Male metall" },
            { id: 4, label: "Polere metall" }
        ],
        correct: 1
    },
];
/* Hent tidligere spillere fra localStorage */
let highscores = JSON.parse(localStorage.getItem("bleikerQuizHighscores")) || [];
/* ====================== */
/*     START QUIZ         */
/* ====================== */
function startQuiz() {
    function loadQuiz() {
    const q = quiz[current];
    document.getElementById("question").textContent = q.question;

    // Håndter video
    const videoContainer = document.querySelector(".videospørsmål");
    videoContainer.innerHTML = ""; // tøm gammel video

    if (q.video) {
        videoContainer.innerHTML += `<iframe src="https://drive.google.com/file/d/1Dde54EnwfkqtQ-GwHUe_3YFK715jKeN4/preview" width="640" height="480"></iframe>`

    }

    // Lag knappene
    const btns = document.getElementById("buttons");
    btns.innerHTML = "";
    q.choice.forEach((valg, i) => {
        const b = document.createElement("button");
        b.className = "option-btn";
        b.textContent = String.fromCharCode(65 + i) + ". " + valg;
        b.onclick = () => sjekkSvar(i);
        btns.appendChild(b);
    });

    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").style.display = "none";
}
    playerName = document.getElementById("nameInput").value.trim();
    if (playerName === "") playerName = "Anonym Elev";

    document.getElementById("nameScreen").style.display = "none";
    document.getElementById("quizScreen").style.display = "block";

    document.getElementById("playerInfo").innerHTML = 
        `Spiller: <strong>${playerName}</strong> | Poeng: <strong id="scoreDisplay">0</strong>`;

    loadQuiz();
}

/* ====================== */
/*       LOAD QUIZ        */
/* ====================== */
function loadQuiz() {
    const q = quiz[current];
    document.getElementById("question").textContent = q.question;

    const btns = document.getElementById("buttons");
    btns.innerHTML = "";

    q.choice.forEach((valg, i) => {
        const b = document.createElement("button");
        b.className = "option-btn";
        b.textContent = String.fromCharCode(65 + i) + ". " + valg.label;
        b.onclick = () => sjekkSvar(i);
        btns.appendChild(b);
    });

    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").style.display = "none";
}

/* ====================== */
/*       SJekk SVAR       */
/* ====================== */
function sjekkSvar(valgt) {
    const riktig = quiz[current].correct;
    const feedback = document.getElementById("feedback");
    const knapper = document.querySelectorAll(".option-btn");

    knapper.forEach(k => k.disabled = true);

    if (valgt === riktig) {
        score += 10;
        feedback.textContent = "✅ Riktig! +10 poeng";
        feedback.style.color = "green";
        document.getElementById("scoreDisplay").textContent = score;
    } else {
        feedback.textContent = "❌ Feil!";
        feedback.style.color = "red";
    }

    document.getElementById("nextBtn").style.display = "block";
}

/* ====================== */
/*       NESTE            */
/* ====================== */
function neste() {
    current++;
    if (current < quiz.length) {
        loadQuiz();
    } else {
        showResults();
    }
}

/* ====================== */
/*     VIS RESULTATER + TABELL   */
/* ====================== */
function showResults() {
    // Lagre ny score
    highscores.push({ name: playerName, score: score });
    highscores.sort((a, b) => b.score - a.score);   // sorter høyest først
    highscores = highscores.slice(0, 10);           // behold topp 10

    localStorage.setItem("bleikerQuizHighscores", JSON.stringify(highscores));

    // Vis resultat + tabell
    let html = `
        <h2>🎉 Quizen er ferdig, ${playerName}!</h2>
        <p>Du fikk <strong>${score}</strong> poeng av ${quiz.length * 10} mulige.</p>
        <h3>🏆 Topp 10 Spillere</h3>
        <table class="highscore-table">
            <tr>
                <th>Plass</th>
                <th>Navn</th>
                <th>Poeng</th>
            </tr>
    `;

    highscores.forEach((player, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${player.name}</td>
                <td><strong>${player.score}</strong></td>
            </tr>
        `;
    });

    html += `</table>`;

    document.getElementById("quizScreen").innerHTML = html;
}

/* ====================== */
/*       START            */
/* ====================== */
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("startBtn").onclick = startQuiz;
    document.getElementById("nextBtn").onclick = neste;
});