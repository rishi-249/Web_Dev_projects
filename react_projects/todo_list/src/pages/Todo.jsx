import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import { useState, useEffect } from "react";

function Todo() {
  // const [todos, setTodos] = useState([]);

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);



  const [editId, setEditId] = useState(null);

  function addTodo(todo) {
    // console.log(todo);

    const newToDo = {
      id: Date.now(),
      title: todo.title,
      des: todo.des
    }

    setTodos([...todos, newToDo]);
    // console.log(todos);
  }

  function deleteToDo(id) {
    setTodos(todos.filter((task) => task.id !== id));
  }

  function editToDo(id) {
    setEditId(id);
  }


  function updateToDo(updatedTodo) {

    setTodos(
      todos.map((task) => {
        if (task.id === editId) {
          return {
            ...task,
            title: updatedTodo.title,
            des: updatedTodo.des
          };
        }

        return task;
      })
    );

    setEditId(null);
  }


  console.log(todos);
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">My Todo App</h1>

          <p className="mt-2 text-gray-500">Manage your daily tasks</p>
        </div>

        <TodoForm addTodo={addTodo} />

        <TodoList todos={todos}
          deleteToDo={deleteToDo}
          editToDo={editToDo}
          editId={editId}
          updateToDo={updateToDo}
        />


      </div>
    </div>
  );
}

export default Todo;


