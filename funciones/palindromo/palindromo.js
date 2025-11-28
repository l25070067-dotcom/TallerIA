document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('textInput');
    const button = document.getElementById('checkBtn');
    const resultDiv = document.getElementById('result');

    // Función para verificar si es palíndromo
    const isPalindrome = (str) => {
        // Normalizar: eliminar acentos, convertir a minúsculas y quitar caracteres no alfanuméricos
        const normalized = str
            .toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Quitar acentos
            .replace(/[^a-z0-9]/g, ''); // Mantener solo letras y números

        if (normalized.length === 0) return false;

        const reversed = normalized.split('').reverse().join('');
        return normalized === reversed;
    };

    const checkPalindrome = () => {
        const text = input.value.trim();

        resultDiv.className = ''; // Reset classes
        resultDiv.classList.add('show');

        if (!text) {
            resultDiv.textContent = 'Por favor, ingresa un texto.';
            resultDiv.classList.add('empty-input');
            return;
        }

        if (isPalindrome(text)) {
            resultDiv.textContent = `"${text}" es un palíndromo.`;
            resultDiv.classList.add('is-palindrome');
        } else {
            resultDiv.textContent = `"${text}" no es un palíndromo.`;
            resultDiv.classList.add('not-palindrome');
        }
    };

    // Event Listeners
    button.addEventListener('click', checkPalindrome);

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkPalindrome();
        }
    });
});
