const API_URL = 'https://rickandmortyapi.com/api/character';

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsGrid = document.getElementById('resultsGrid');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageInfo = document.getElementById('pageInfo');

let currentPage = 1;
let currentSearch = '';
let totalPages = 1;

// Función principal para obtener personajes
async function fetchCharacters(page = 1, name = '') {
    try {
        let url = `${API_URL}?page=${page}`;
        if (name) {
            url += `&name=${encodeURIComponent(name)}`;
        }

        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                resultsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; font-size: 1.5rem;">No se encontraron personajes.</p>';
                pageInfo.textContent = '-';
                prevBtn.disabled = true;
                nextBtn.disabled = true;
                return;
            }
            throw new Error('Error al obtener datos');
        }

        const data = await response.json();

        renderCards(data.results);
        updatePagination(data.info, page);

    } catch (error) {
        console.error('Error:', error);
        resultsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: red;">Ocurrió un error al cargar los datos.</p>';
    }
}

// Función para renderizar las tarjetas
function renderCards(characters) {
    resultsGrid.innerHTML = '';

    characters.forEach(character => {
        const card = document.createElement('div');
        card.className = 'card';

        // Determinar color del estado
        const statusClass = `status-${character.status}`;

        card.innerHTML = `
            <img src="${character.image}" alt="${character.name}">
            <div class="card-content">
                <h2>${character.name}</h2>
                <div class="status">
                    <span class="status-icon ${statusClass}"></span>
                    ${character.status} - ${character.species}
                </div>
                <div>
                    <div class="info-label">Última ubicación conocida:</div>
                    <div class="info-value">${character.location.name}</div>
                </div>
                 <div>
                    <div class="info-label">Especie:</div>
                    <div class="info-value">${character.species}</div>
                </div>
            </div>
        `;

        resultsGrid.appendChild(card);
    });
}

// Función para actualizar la paginación
function updatePagination(info, page) {
    currentPage = page;
    totalPages = info.pages;

    pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;

    prevBtn.disabled = !info.prev;
    nextBtn.disabled = !info.next;
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    currentSearch = searchInput.value.trim();
    currentPage = 1;
    fetchCharacters(currentPage, currentSearch);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        currentSearch = searchInput.value.trim();
        currentPage = 1;
        fetchCharacters(currentPage, currentSearch);
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        fetchCharacters(currentPage - 1, currentSearch);
    }
});

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages) {
        fetchCharacters(currentPage + 1, currentSearch);
    }
});

// Carga inicial
fetchCharacters();
