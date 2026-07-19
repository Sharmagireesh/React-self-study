import { useMemo, useState } from "react";

export default function Use_memo() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const items = Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
  }));

  const filteredItems = useMemo(() => {
    console.log("Filtering...");

    return items.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div>
      <h2>Search Items</h2>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <ul>
        {filteredItems.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}