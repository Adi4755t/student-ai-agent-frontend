import axios from "axios";

const api = axios.create({

    baseURL: "https://student-ai-agent-mny8.onrender.com",

    headers: {
        "Content-Type": "application/json"
    }

});

export default api;