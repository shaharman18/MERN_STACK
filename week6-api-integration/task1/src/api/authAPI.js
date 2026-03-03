import axiosInstance from "./axiosInstance";

const authAPI = {
    login: (email, password) => {
        return axiosInstance.post(
            `${process.env.REACT_APP_AUTH_API_URL}/auth/login`,
            { email, password }
        );
    },

    register: (name, email, password) => {
        return axiosInstance.post(
            `${process.env.REACT_APP_AUTH_API_URL}/auth/register`,
            { name, email, password }
        );
    },

    getProfile: () => {
        return axiosInstance.get(
            `${process.env.REACT_APP_AUTH_API_URL}/auth/profile`
        );
    }
};

export default authAPI;
