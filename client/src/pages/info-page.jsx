import React, { useState, useEffect, useCallback } from 'react';
import { useUser } from '../context/UserContext';
import Navbar from "../components/navbar";
import Dropdown from "../components/dropdown-menu"; // Import Dropdown component
import KnowledgeModal from '../components/modals/knowledge-system-modal';
import ForumPosts from "../components/forumComps/forum-posts";
import forumPostsData from "../data/forum-posts.json";
import "./styles/info-page.css";

const InfoPage = () => {
    //retrieve level
    const { level } = useUser();

    const [technicalFilter, setTechnicalFilter] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("");
    const [filteredPosts, setFilteredPosts] = useState([]);
    const [categories, setCategories] = useState([]);

    //function to load forum-posts data into local storage
    const initializeForumPosts = () => {
        if (!localStorage.getItem("forumPosts")) {
            localStorage.setItem("forumPosts", JSON.stringify(forumPostsData));
        }
    };

    const handleAddPost = (newPost) => {
        // Get current forum posts from local storage
        const existingPosts = JSON.parse(localStorage.getItem("forumPosts")) || [];

        //copy posts array and add new post to it before re-saving
        const updatedPosts = [...existingPosts, newPost];
        localStorage.setItem("forumPosts", JSON.stringify(updatedPosts));
        filterPosts(updatedPosts); //refresh filtered posts
    };

    //save categories from local storage or default categories if none are saved on mount
    useEffect(() => {
        const storedCategories = JSON.parse(localStorage.getItem("categories")) || ["Printing", "Database", "Standards", "Admin", "Programming"];
        setCategories(storedCategories);
    }, []);

    //function to add a new category
    const handleAddCategory = (newCategory) => {
        //avoid duplicated categorys
        if (!categories.includes(newCategory)) {
            const updatedCategories = [...categories, newCategory];
            localStorage.setItem("categories", JSON.stringify(updatedCategories));
            setCategories(updatedCategories);
        }
    };

    const filterPosts = useCallback((posts) => {
        const filtered = posts.filter(post => {
            const matchesTechnical = technicalFilter === "" || post.technical === (technicalFilter === "Technical");
            const matchesCategory = categoryFilter === "" || post.topic === categoryFilter;
            const correctLevel = post.role === "u" || level === "m";
            return matchesTechnical && matchesCategory && correctLevel;
        });
        setFilteredPosts(filtered);
    }, [technicalFilter, categoryFilter, level]);

    //filter data based on filters on mount or when filteredPosts change
    useEffect(() => {
        initializeForumPosts();
        const storedData = JSON.parse(localStorage.getItem("forumPosts"));
        if (Array.isArray(storedData)) {
            filterPosts(storedData);
        } else {
            console.error("Error parsing local storage data");
            //dont use filters if theres an error
            setFilteredPosts(forumPostsData);
        }
    }, [filterPosts]);

    //update filteredPosts when filters change
    useEffect(() => {
        const storedData = JSON.parse(localStorage.getItem("forumPosts")) || [];
        filterPosts(storedData);
    }, [technicalFilter, categoryFilter, filterPosts]);

    return (
        <div className='info-page-body'>
            <div>
                <div className='filler-div'></div>
                <div className="sticky-nav">
                    <Navbar />
                    <div className='page-header'>
                    <h1>Knowledge System</h1>
                    <div className="filter-wrapper">
                        <Dropdown
                            options={["Technical", "Non-Technical"]}
                            onChange={setTechnicalFilter}
                            defaultOptionLabel="Technicality"
                            className="filter-dropdown"
                        />
                        <Dropdown
                            options={categories}
                            onChange={setCategoryFilter}
                            defaultOptionLabel="Category"
                            className="filter-dropdown"
                        />
                    </div>
                    </div>
                </div>
                <KnowledgeModal onSave={handleAddPost} handleAddCategory={handleAddCategory} categoryOptions={categories} />
            </div>
            <div>
                <div className="section-wrapper">
                    <ForumPosts posts={filteredPosts} />
                </div>
            </div>
        </div>
    );
};

export default InfoPage;
