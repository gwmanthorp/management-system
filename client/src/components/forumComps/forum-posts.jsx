import React from "react";
import "../styles/logout-button.css"
import ForumPost from "./forum-post";

const ForumPosts = ({posts}) => {

    return (
        <div className="accordion">
            {posts.map((post) => (
                <ForumPost id={post.id} title={post.title} technical={post.technical} topic={post.topic} description={post.description} />
            ))}
        </div>
        
    );
};

export default ForumPosts
