import React, { useEffect, useState } from "react";

function Post() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="d-flex justify-content-center my-3 ">
      {posts.length > 0 ? (
        <div>
          {posts.map((post) => (
            <div key={post.id} className="post-card fade-in mb-4">
              <div className="d-flex my-2">
                <img
                  className="dp rounded-circle"
                  src={post.user.profile_pic}
                  alt="Profile"
                />
                <h5 className="ms-2">{post.user.username}</h5>
              </div>
              <img className="image" src={post.image} alt="Post" />
              <div className="my-2">
                <i className="bi bi-heart me-2"></i>
                <i className="bi bi-chat me-2"></i>
                <i className="bi bi-send"></i>
              </div>
              <b>{post.likes} Likes</b>
              <p>{post.caption}</p>
            </div>
          ))}
        </div>
      ) : (
        <div>Loading posts...</div>
      )}
    </div>
  );
}

export default Post;
