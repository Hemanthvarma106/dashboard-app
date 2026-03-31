import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get("https://dummyjson.com/posts")
      .then((res) => setPosts(res.data.posts))
      .catch(() => alert("Error loading posts"));
  }, []);

  return (
    <div>
      <h2>Fake API Posts</h2>
      {posts.map((p) => (
        <div key={p.id}>
          <h4>{p.title}</h4>
          <p>{p.body}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;