//crea una funcion para calcular el area de un circulo 
/**
 * Calcula el área de un círculo.
 * @param {number} radio - El radio del círculo.
 * @returns {number} El área del círculo.
 *
 * @example
 * // Para calcular el área de un círculo con radio 5:
 * const area = areaCirculo(5); // area será aproximadamente 78.5398...
 */
function areaCirculo(radio) {
    return Math.PI * radio * radio;
}

//crea una funcion para calcular el area de un rectangulo
/**
 * Calcula el área de un rectángulo.
 * @param {number} base - La base del rectángulo.
 * @param {number} altura - La altura del rectángulo.
 * @returns {number} El área del rectángulo.
 *
 * @example
 * // Para calcular el área de un rectángulo con base 5 y altura 10:
 * const area = areaRectangulo(5, 10); // area será 50
 */
function areaRectangulo(base, altura) {
    return base * altura;
}

// crea una funcion para calcular el volumen de cilindro reutilizando la funcion areaCirculo
/**
 * Calcula el volumen de un cilindro.
 * @param {number} radio - El radio del cilindro.
 * @param {number} altura - La altura del cilindro.
 * @returns {number} El volumen del cilindro.
 *
 * @example
 * // Para calcular el volumen de un cilindro con radio 5 y altura 10:
 * const volumen = volumenCilindro(5, 10); // volumen será aproximadamente 785.398...
 */
function volumenCilindro(radio, altura) {
    return areaCirculo(radio) * altura;
}
//crea una funcion para calcular una derivada simple de una funcion polinomial de grado n
function derivadaPolinomial(coeficientes, grado) {
    let derivada = [];
    for (let i = 0; i < grado; i++) {
        derivada.push(coeficientes[i] * (grado - i));
    }
    return derivada;
}

// Pokedex Logic
document.addEventListener('DOMContentLoaded', () => {
    const pokedexGrid = document.getElementById('pokedex-grid');
    if (!pokedexGrid) return;

    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const pageInfo = document.getElementById('page-info');
    const modal = document.getElementById('pokemon-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalBody = document.getElementById('modal-body');

    let offset = 0;
    const limit = 20;
    let currentPokemonList = [];

    const typeColors = {
        normal: '#A8A77A',
        fire: '#EE8130',
        water: '#6390F0',
        electric: '#F7D02C',
        grass: '#7AC74C',
        ice: '#96D9D6',
        fighting: '#C22E28',
        poison: '#A33EA1',
        ground: '#E2BF65',
        flying: '#A98FF3',
        psychic: '#F95587',
        bug: '#A6B91A',
        rock: '#B6A136',
        ghost: '#735797',
        dragon: '#6F35FC',
        steel: '#B7B7CE',
        fairy: '#D685AD'
    };

    // Fetch Pokemon List
    async function fetchPokemonList() {
        try {
            pokedexGrid.innerHTML = '<div class="loader">Cargando Pokémon...</div>';
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
            const data = await response.json();

            const pokemonDetailsPromises = data.results.map(p => fetch(p.url).then(res => res.json()));
            currentPokemonList = await Promise.all(pokemonDetailsPromises);

            renderGrid(currentPokemonList);
            updatePagination(data.count);
        } catch (error) {
            console.error('Error fetching Pokemon:', error);
            pokedexGrid.innerHTML = '<p class="error">Error al cargar los Pokémon. Intenta de nuevo.</p>';
        }
    }

    // Render Grid
    function renderGrid(pokemons) {
        pokedexGrid.innerHTML = '';
        pokemons.forEach(pokemon => {
            const card = document.createElement('div');
            card.className = 'pokemon-card';
            const mainType = pokemon.types[0].type.name;
            const color = typeColors[mainType] || '#A8A77A';

            card.style.setProperty('--type-color', color);

            card.innerHTML = `
                <div class="card-header">
                    <span class="pokemon-id">#${pokemon.id.toString().padStart(3, '0')}</span>
                </div>
                <div class="card-image-container">
                    <img src="${pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}" alt="${pokemon.name}">
                </div>
                <div class="card-info">
                    <h3>${pokemon.name}</h3>
                    <div class="types">
                        ${pokemon.types.map(t => `<span class="type-badge" style="background-color: ${typeColors[t.type.name]}">${t.type.name}</span>`).join('')}
                    </div>
                </div>
            `;

            card.addEventListener('click', () => openModal(pokemon));
            pokedexGrid.appendChild(card);
        });
    }

    // Search Pokemon
    async function searchPokemon() {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) {
            offset = 0;
            fetchPokemonList();
            return;
        }

        try {
            pokedexGrid.innerHTML = '<div class="loader">Buscando...</div>';
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
            if (!response.ok) throw new Error('Pokemon not found');

            const pokemon = await response.json();
            renderGrid([pokemon]);
            pageInfo.textContent = 'Resultado de búsqueda';
            prevBtn.disabled = true;
            nextBtn.disabled = true;
        } catch (error) {
            pokedexGrid.innerHTML = '<p class="error">Pokémon no encontrado.</p>';
        }
    }

    // Open Modal
    function openModal(pokemon) {
        const mainType = pokemon.types[0].type.name;
        const color = typeColors[mainType] || '#A8A77A';

        modalBody.innerHTML = `
            <div class="modal-header-content" style="background: linear-gradient(135deg, ${color}88, ${color});">
                <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}" class="modal-image">
                <h2>${pokemon.name} <span class="modal-id">#${pokemon.id.toString().padStart(3, '0')}</span></h2>
                <div class="modal-types">
                    ${pokemon.types.map(t => `<span class="type-badge large" style="background-color: ${typeColors[t.type.name]}">${t.type.name}</span>`).join('')}
                </div>
            </div>
            <div class="modal-stats-container">
                <div class="info-row">
                    <div><strong>Altura:</strong> ${pokemon.height / 10} m</div>
                    <div><strong>Peso:</strong> ${pokemon.weight / 10} kg</div>
                </div>
                <h3>Estadísticas Base</h3>
                <div class="stats-grid">
                    ${pokemon.stats.map(stat => `
                        <div class="stat-row">
                            <span class="stat-name">${stat.stat.name}</span>
                            <div class="stat-bar-container">
                                <div class="stat-bar" style="width: ${(stat.base_stat / 255) * 100}%; background-color: ${color}"></div>
                            </div>
                            <span class="stat-value">${stat.base_stat}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close Modal
    function closeModalFunc() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Pagination
    function updatePagination(count) {
        totalPokemon = count;
        const currentPage = Math.floor(offset / limit) + 1;
        const totalPages = Math.ceil(totalPokemon / limit);

        pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;

        prevBtn.disabled = offset === 0;
        nextBtn.disabled = offset + limit >= totalPokemon;
    }

    // Event Listeners
    searchBtn.addEventListener('click', searchPokemon);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchPokemon();
    });

    prevBtn.addEventListener('click', () => {
        if (offset > 0) {
            offset -= limit;
            fetchPokemonList();
        }
    });

    nextBtn.addEventListener('click', () => {
        offset += limit;
        fetchPokemonList();
    });

    closeModal.addEventListener('click', closeModalFunc);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModalFunc();
    });

    // Initial Fetch
    fetchPokemonList();
});
