import React, { useState, useEffect } from "react";
import postsAPI from "../api/postsAPI";
import "./Posts.css";

function Posts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchPosts = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await postsAPI.getAllPosts();
            setPosts(response.data.slice(0, 10));
        } catch (err) {
            setError("Failed to load posts. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className="posts-page">
                <div className="loader-wrapper">
                    <div className="spinner"></div>
                    <p>Loading posts...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="posts-page">
                <div className="error-box">
                    <p>{error}</p>
                    <button onClick={fetchPosts}>Retry</button>
                </div>
            </div>
        );
    }

    return (
        <div className="posts-page">
            <h2>Posts from API</h2>
            <p className="source-note">
                Data fetched from {process.env.REACT_APP_API_URL}
            </p>
            <div className="posts-grid">
                {posts.map((post) => (
                    <div key={post.id} className="post-card">
                        <span className="post-id">#{post.id}</span>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Posts;
