import { useState, useEffect } from 'react';
 
export default function PostList() {
 const [posts, setPosts] = useState([]);
 const [loading, setLoading] = useState(true);
 
 useEffect(() => {
   fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
     .then(res => res.json())
     .then(data => {
       setPosts(data);
       setLoading(false);
     });
 }, []); 
 
 if (loading) return <p>Loading...</p>;
 return <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}