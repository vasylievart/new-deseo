import axios from 'axios';



export const HereFetchSuggestions = async (searchQuery: string, apiKey: string) => {

    if (searchQuery.length < 3) return [];

    const url = `https://geocode.search.hereapi.com/v1/geocode?q=${encodeURIComponent(
        searchQuery
    )}&apiKey=${apiKey}`;

    try {
        const response = await axios.get(url);
        const data = response.data;

        if (data.items.length > 0) {
            return data.items;
        } else {
            return [];
        }
    } catch (error) {
        console.error('Error fetching suggestions:', error);
        throw new Error('Failed to fetch address suggestions');
    }
};
