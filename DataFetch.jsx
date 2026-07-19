import { useEffect, useState } from "react";
import "./App.css";

export default function DataFetch() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers();
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  async function fetchUsers() {
    setLoading(true);

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();

      setUsers(data);

      const result = data.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
      );

      setFilteredUsers(result);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  }

  return (
    <div className="container">
      <h2>User Search</h2>

      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      {loading ? (
        <div className="spinner"></div>
      ) : filteredUsers.length === 0 ? (
        <h3>No results found</h3>
      ) : (
        filteredUsers.map((user) => (
          <div key={user.id} className="card">
            <h4>{user.name}</h4>
            <p>{user.email}</p>
          </div>
        ))
      )}
    </div>
  );
}