const API_URL = 'https://catfact.ninja/breeds';

export async function getBreeds(page = 1) {
    try {
        const response = await fetch(`${API_URL}?page=${page}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching breeds:', error);
        return null;
    }
}

export async function getAllBreeds() {
    try {
        // Fetching a large number to get all breeds. 
        // The API seems to have around 98 breeds, so 500 should be safe.
        const response = await fetch(`${API_URL}?limit=500`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data.data; // The API returns { data: [...] }
    } catch (error) {
        console.error('Error fetching all breeds:', error);
        return [];
    }
}
