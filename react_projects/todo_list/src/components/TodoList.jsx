import TodoItem from "./TodoItem";

function TodoList({ todos, deleteToDo, editToDo, editId, updateToDo }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Your Tasks</h2>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-600">
          {todos.length} Tasks
        </span>
      </div>

      <div className="space-y-3">
        {todos.map((data, idx) => {
          return (
            <TodoItem key={data.id}
              id={data.id}
              title={data.title}
              description={data.des}
              deleteToDo={deleteToDo}
              editToDo={editToDo}
              editId={editId}
              updateToDo={updateToDo} />
          );
        })}
      </div>
    </div>
  );
}

export default TodoList;


