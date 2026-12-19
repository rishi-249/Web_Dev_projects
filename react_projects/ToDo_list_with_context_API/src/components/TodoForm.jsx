import React, { useState } from "react";
import MyContext from "../context/MyContext";
import { useContext } from "react";


function TodoForm() {

  const data = useContext(MyContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");


  return (
    <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        
        <input
          type="text"
          placeholder="Enter your task..."
          className="flex-1 rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"

          value={title}
          onChange={(e) => setTitle(e.target.value)}

        />

        <input
          type="text"
          placeholder="Enter your Description"
          className="flex-1 rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          value={description}
          onChange={(e) => setDescription(e.target.value) }
        />

        <button className="rounded-md bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700" 
        onClick={() => {
          data.addToList({ title:title.trim(), description:description.trim() });

          setTitle("");
          setDescription("");
        }}
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default TodoForm;