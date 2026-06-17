import axios from "axios";    

const api = axios.create({
    baseURL: "https://studies.cs.helsinki.fi/restcountries/api",
});

// HTTP GET METHODS
export const getCountryData = async () => {
    try {
        const response = await api.get("/all");
        return response.data; 
    } catch (error) {
        console.error("Error fetching countries:", error);
        return []; 
    }
};

// HTTP GET METHOD FOR SINGLE COUNTRY
export const getCountryDetail = async (name) => {
    try {
        const response = await api.get(`/name/${name}`);
        return response.data; 
    } catch (error) {
        console.error(`Error fetching country details for ${name}:`, error);
        return null;
    }
};