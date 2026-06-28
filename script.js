const careers = [
    {
        title: "Programmerer",
        description: "Utvikler programvare og applikasjoner. Løser problemer gjennom koding og teknologi.",
        emoji: "💻"
    },
    {
        title: "Sykepleier",
        description: "Gir medisinsk omsorg og hjelp til pasienter i sykehus og institusjoner.",
        emoji: "🏥"
    },
    {
        title: "Lærer",
        description: "Underviser elever og hjelper dem med å utvikle kunnskaper og ferdigheter.",
        emoji: "📚"
    },
    {
        title: "Arkitekt",
        description: "Designer bygninger og arbeidsplasser med fokus på funksjon og estetikk.",
        emoji: "🏗️"
    },
    {
        title: "Grafisk designer",
        description: "Lager visuelt design for digitale og trykket mediauer.",
        emoji: "🎨"
    },
    {
        title: "Elektroingeniør",
        description: "Arbeider med elektriske systemer, elektronikk og kraftproduksjon.",
        emoji: "⚡"
    },
    {
        title: "Journalist",
        description: "Innhenter informasjon og lager nyhetsreportasjer for media.",
        emoji: "📰"
    },
    {
        title: "Veterinær",
        description: "Gir medisinske tjenester til dyr og arbeider for deres helse.",
        emoji: "🐾"
    },
    {
        title: "Kokk",
        description: "Tilbereder og lager mat i restauranter, kaker eller institusjonelle kjøkkener.",
        emoji: "👨‍🍳"
    },
    {
        title: "Psykolog",
        description: "Hjelper mennesker med psykiske og emosjonelle utfordringer.",
        emoji: "🧠"
    }
];

let currentCareerIndex = 0;
let responses = {
    interessert: [],
    kanskje: [],
    "ikke interessert": []
};

function loadCareer() {
    if (currentCareerIndex < careers.length) {
        const career = careers[currentCareerIndex];
        document.getElementById('careerTitle').textContent = career.title;
        document.getElementById('careerDescription').textContent = career.description;
        document.getElementById('careerEmoji').textContent = career.emoji;
        document.getElementById('current').textContent = currentCareerIndex + 1;
        document.getElementById('total').textContent = careers.length;
    }
}

function respondToCareer(response) {
    const career = careers[currentCareerIndex];
    responses[response].push(career.title);
    
    currentCareerIndex++;
    
    if (currentCareerIndex < careers.length) {
        loadCareer();
    } else {
        showResults();
    }
}

function showResults() {
    document.querySelector('.card').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';
    
    // Populer interessert lista
    const interestedList = document.getElementById('interestedList');
    if (responses.interessert.length === 0) {
        interestedList.innerHTML = '<li>Ingen yrker valgt</li>';
    } else {
        responses.interessert.forEach(career => {
            const li = document.createElement('li');
            li.textContent = career;
            interestedList.appendChild(li);
        });
    }
    
    // Populer kanskje lista
    const maybeList = document.getElementById('maybeList');
    if (responses.kanskje.length === 0) {
        maybeList.innerHTML = '<li>Ingen yrker valgt</li>';
    } else {
        responses.kanskje.forEach(career => {
            const li = document.createElement('li');
            li.textContent = career;
            maybeList.appendChild(li);
        });
    }
    
    // Populer ikke interessert lista
    const notInterestedList = document.getElementById('notInterestedList');
    if (responses['ikke interessert'].length === 0) {
        notInterestedList.innerHTML = '<li>Ingen yrker valgt</li>';
    } else {
        responses['ikke interessert'].forEach(career => {
            const li = document.createElement('li');
            li.textContent = career;
            notInterestedList.appendChild(li);
        });
    }
}

function restartQuiz() {
    currentCareerIndex = 0;
    responses = {
        interessert: [],
        kanskje: [],
        "ikke interessert": []
    };
    
    document.querySelector('.card').style.display = 'block';
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('interestedList').innerHTML = '';
    document.getElementById('maybeList').innerHTML = '';
    document.getElementById('notInterestedList').innerHTML = '';
    
    loadCareer();
}

// Start ved lasting
loadCareer();