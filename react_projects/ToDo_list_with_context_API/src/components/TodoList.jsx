import TodoItem from "./TodoItem";
import MyContext from "../context/MyContext";
import { useContext } from "react";

function TodoList() {

  const data = useContext(MyContext);
  // console.log(data)

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Your Tasks</h2>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600">
          {data.list.length} Tasks
        </span>
      </div>

      <div className="space-y-3">

      {data.list.map((item) => {

        return (
          <TodoItem 
        key={item.id}
        id={item.id}
        title={item.title}
        description={item.description}
        />
        )

      })}



      </div>
    </div>
  );
}

export default TodoList;