import axios from "axios";

const api = axios.create({

       baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",

    timeout: 10000

});

// Automatically attach JWT Token
api.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token");

        if (token) {

            config.headers.Authorization = `Bearer ${token}`;

        }

        return config;

    },

    (error) => Promise.reject(error)

);

// Handle Unauthorized Response
api.interceptors.response.use(

    (response) => response,

    (error) => {

        const isLoginRequest = error.config?.url?.endsWith("/users/login");

        if (error.response?.status === 401 && !isLoginRequest) {

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            window.location.href = "/";

        }

        return Promise.reject(error);

    }

);

export default api;
