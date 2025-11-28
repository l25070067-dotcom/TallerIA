// Cuida a Taco - Tamagotchi simple app

// State variables (0-100)
const taco = {
    hambre: 50,
    energia: 80,
    felicidad: 60,
};

// Create a status container at top of body
const statusContainer = document.createElement('div');
statusContainer.id = 'taco-status';
statusContainer.style.cssText = `
    margin: 20px auto;
    padding: 20px;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(8px);
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    max-width: 400px;
    text-align: center;
    color: #fff;
    font-family: 'Segoe UI', Tahoma, sans-serif;
`;

document.body.prepend(statusContainer);

function tacoPiensa() {
    if (taco.hambre > 70) return '¡Dame comida ya!';
    if (taco.energia < 30) return 'Estoy cansado';
    if (taco.felicidad > 80) return '¡Estoy feliz!';
    return 'Estoy bien';
}

function renderTacoStatus() {
    const { hambre, energia, felicidad } = taco;
    const thought = tacoPiensa();
    statusContainer.innerHTML = `
        <h2>🐾 Taco</h2>
        <p>Hambre: ${hambre}%</p>
        <p>Energia: ${energia}%</p>
        <p>Felicidad: ${felicidad}%</p>
        <p><em>"${thought}"</em></p>
        <button onclick="alimentar()" style="margin:5px;">🍲 Alimentar</button>
        <button onclick="jugar()" style="margin:5px;">⚽ Jugar</button>
        <button onclick="descansar()" style="margin:5px;">💤 Descansar</button>
    `;
}

function alimentar() {
    taco.hambre = Math.max(0, taco.hambre - 30);
    taco.felicidad = Math.min(100, taco.felicidad + 10);
    renderTacoStatus();
}

function jugar() {
    taco.felicidad = Math.min(100, taco.felicidad + 20);
    taco.energia = Math.max(0, taco.energia - 15);
    renderTacoStatus();
}

function descansar() {
    taco.energia = Math.min(100, taco.energia + 30);
    taco.hambre = Math.min(100, taco.hambre + 5);
    renderTacoStatus();
}

// Simulate time passing every 5 seconds
setInterval(() => {
    taco.hambre = Math.min(100, taco.hambre + 1);
    taco.energia = Math.max(0, taco.energia - 1);
    // happiness drifts toward 50
    if (taco.felicidad > 50) taco.felicidad--;
    else if (taco.felicidad < 50) taco.felicidad++;
    renderTacoStatus();
}, 5000);

// Initial render when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    renderTacoStatus();
});
