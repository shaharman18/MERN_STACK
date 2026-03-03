import axiosInstance from "./axiosInstance";

const postsAPI = {
    getAllPosts: () => {
        return axiosInstance.get("/posts");
    },

    getPostById: (id) => {
        return axiosInstance.get(`/posts/${id}`);
    },

    createPost: (data) => {
        return axiosInstance.post("/posts", data);
    },

    updatePost: (id, data) => {
        return axiosInstance.put(`/posts/${id}`, data);
    },

    deletePost: (id) => {
        return axiosInstance.delete(`/posts/${id}`);
    }
};

export default postsAPI;
