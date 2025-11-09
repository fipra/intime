// Elementi del DOM
const inputSection = document.getElementById('inputSection');
const countdownSection = document.getElementById('countdownSection');
const birthDateInput = document.getElementById('birthDate');
const startButton = document.getElementById('startButton');
const resetButton = document.getElementById('resetButton');

// Elementi del countdown
const yearsElement = document.getElementById('years');
const daysElement = document.getElementById('days');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const centesimiElement = document.getElementById('centesimi');

// Elementi info
const birthInfo = document.getElementById('birthInfo');
const targetInfo = document.getElementById('targetInfo');

// Variabili globali
let countdownInterval = null;
let targetDate = null;

// Imposta la data massima all'oggi
birthDateInput.max = new Date().toISOString().split('T')[0];

// Event listeners
startButton.addEventListener('click', startCountdown);
resetButton.addEventListener('click', resetCountdown);

// Funzione per iniziare il countdown
function startCountdown() {
    const birthDate = birthDateInput.value;

    if (!birthDate) {
        alert('Per favore inserisci la tua data di nascita!');
        return;
    }

    // Calcola la data target (90 anni dopo la nascita)
    const birth = new Date(birthDate);
    targetDate = new Date(birth);
    targetDate.setFullYear(birth.getFullYear() + 90);

    // Verifica se la data target è nel futuro
    const now = new Date();
    if (targetDate <= now) {
        alert('Hai già superato i 90 anni! Il countdown non può partire.');
        return;
    }

    // Aggiorna le informazioni
    birthInfo.textContent = `Data di nascita: ${formatDate(birth)}`;
    targetInfo.textContent = `Data target (90 anni): ${formatDate(targetDate)}`;

    // Mostra la sezione countdown e nascondi l'input
    inputSection.style.display = 'none';
    countdownSection.style.display = 'block';

    // Avvia il countdown
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 10); // Aggiorna ogni 10ms per i centesimi
}

// Funzione per aggiornare il countdown
function updateCountdown() {
    const now = new Date();
    const difference = targetDate - now;

    // Se il tempo è scaduto
    if (difference <= 0) {
        clearInterval(countdownInterval);
        displayExpired();
        return;
    }

    // Calcola le unità di tempo
    const totalSeconds = Math.floor(difference / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);
    const totalYears = Math.floor(totalDays / 365);

    // Calcola i valori da visualizzare
    const years = totalYears;
    const days = totalDays % 365;
    const hours = totalHours % 24;
    const minutes = totalMinutes % 60;
    const seconds = totalSeconds % 60;
    const centesimi = Math.floor((difference % 1000) / 10);

    // Aggiorna il display
    yearsElement.textContent = padNumber(years, 3);
    daysElement.textContent = padNumber(days, 3);
    hoursElement.textContent = padNumber(hours, 2);
    minutesElement.textContent = padNumber(minutes, 2);
    secondsElement.textContent = padNumber(seconds, 2);
    centesimiElement.textContent = padNumber(centesimi, 2);
}

// Funzione per visualizzare il tempo scaduto
function displayExpired() {
    yearsElement.textContent = '000';
    daysElement.textContent = '000';
    hoursElement.textContent = '00';
    minutesElement.textContent = '00';
    secondsElement.textContent = '00';
    centesimiElement.textContent = '00';

    // Aggiungi effetto di allarme
    document.querySelector('.timer-display').style.animation = 'glow 0.5s ease-in-out infinite';
}

// Funzione per resettare il countdown
function resetCountdown() {
    // Ferma il countdown
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }

    // Reset UI
    inputSection.style.display = 'block';
    countdownSection.style.display = 'none';
    birthDateInput.value = '';
    targetDate = null;

    // Rimuovi l'animazione di allarme se presente
    document.querySelector('.timer-display').style.animation = '';
}

// Funzione per formattare un numero con zeri iniziali
function padNumber(num, size) {
    let s = num.toString();
    while (s.length < size) {
        s = '0' + s;
    }
    return s;
}

// Funzione per formattare una data
function formatDate(date) {
    const day = padNumber(date.getDate(), 2);
    const month = padNumber(date.getMonth() + 1, 2);
    const year = date.getFullYear();
    const hours = padNumber(date.getHours(), 2);
    const minutes = padNumber(date.getMinutes(), 2);

    return `${day}/${month}/${year} - ${hours}:${minutes}`;
}

// Gestione della pressione del tasto Enter nell'input della data
birthDateInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startCountdown();
    }
});

// Animazione di caricamento iniziale
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});
