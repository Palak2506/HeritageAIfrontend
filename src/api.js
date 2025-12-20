import axios from "axios";
console.log("API BASE UR:", import.meta.env.VITE_API_URL);

const API = axios.create({
    baseURL:import.meta.env.VITE_API_URL, 
    headers:{
        "Content-Type":"application/json",
    },
});

export default API;