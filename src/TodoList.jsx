import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import LikeButton from "./LikeButton";

export default function TodoList(){
    let [todos, setTodos] = useState([{ task: "sample-task", id: uuidv4(), done: false}]);
    let [newTodo, setNewTodo] = useState("");
    
    let addNewTask = () => {
        setTodos([...todos, { task: newTodo, id: uuidv4(), done: false}]);
        setNewTodo("");
    };

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };
    let deleteTodo = (id) => {
        setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));
    };
    let toggleDone = (id) => {
    setTodos((prevTodos) =>
        prevTodos.map((todo) =>
            todo.id === id
                ? { ...todo, done: !todo.done }
                : todo
        )
    );
};

    return (
        <div style={{ display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: "50px",
    }}>
        <h3> TODO App</h3>
        <input placeholder="TASK TO DO" value = {newTodo} onChange={updateTodoValue}></input>
        <br></br>
        <button onClick={addNewTask}> Add Task</button>
        <br></br>
        <br></br>

        <h4> Tasks </h4>
        <ul>
            {
                todos.map((todo) => (

                <li key={todo.id}
                style = {{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "8px",
                }}>

                    <LikeButton />
                    <span style = {{textDecoration: todo.done ? "line-through": "none"}}>{todo.task}</span>
                    &nbsp;&nbsp;
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                    &nbsp;&nbsp;
                    <button onClick={() => toggleDone(todo.id)}>{todo.done ? "Undo" : "Mark as Done"}</button>
                    </li>
                 ) )
            }
        </ul>
        </div>
    )
}