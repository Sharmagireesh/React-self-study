import { useRef, useState } from "react";

export default function Useref_act() {
  const [name, setName] = useState("");
  const nameRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "") {
      nameRef.current.focus();
      return;
    }

    alert("Form Submitted Successfully!");
  }
  

  return (
    <form onSubmit={handleSubmit}>
      <label>Name:</label>
      <input ref={nameRef} type="text" placeholder="Enter Name" value={name} onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}