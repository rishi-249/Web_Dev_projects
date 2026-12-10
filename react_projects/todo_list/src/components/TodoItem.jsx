
import { useState } from "react";

function TodoItem({
  id,
  title,
  description,
  deleteToDo,
  editToDo,
  editId,
  updateToDo
}) {

  const [editTitle, setEditTitle] = useState(title);
  const [editDes, setEditDes] = useState(description);

  const isEditing = editId === id;

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm">

      {isEditing ? (

        <div className="flex gap-2">
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="flex-1 rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          />

          <input
            value={editDes}
            onChange={(e) => setEditDes(e.target.value)}
            className="flex-1 rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-blue-500"
          />

          <button
            onClick={() => updateToDo({
              title: editTitle,
              des: editDes
            })}

            className="rounded-md bg-green-500 px-3 py-1 text-sm text-white hover:bg-green-600"
          >
            Update
          </button>
        </div>

      ) : (

        <div>
          <h3 className="font-medium text-gray-800">
            {title}
          </h3>

          <p className="text-sm text-gray-500">
            {description}
          </p>
        </div>

      )}

      <div className="flex gap-2">

        {!isEditing && (
          <button
            onClick={() => editToDo(id)}
            className="rounded-md border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteToDo(id)}
          className="rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default TodoItem;














// import { useState } from "react";


// function TodoItem({ id, title, description, deleteToDo, editToDo, editId, updateToDo }) {

//   const [editTitle, setEditTitle] = useState(title);
//   const [editDes, setEditDes] = useState(description);

//   const isEditing = editId === id;


//   return (
//     <div className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm">
//       <div className="flex items-center gap-3">
//         <div>


//           {isEditing ? (

//             <div className="flex gap-2">

//               <input
//                 value={editTitle}
//                 onChange={(e) => setEditTitle(e.target.value)}
//               />

//               <input
//                 value={editDes}
//                 onChange={(e) => setEditDes(e.target.value)}
//               />

//               <button
//                 onClick={() => updateToDo({
//                   title: editTitle,
//                   des: editDes
//                 })}
//               >
//                 Update
//               </button>

//             </div>

//           ) : (

//             <div>
//               <h3>{title}</h3>
//               <p>{description}</p>
//             </div>

//           )}



//           {/* <h3 className="font-medium  text-gray-800">{title}</h3>

//           <p className="text-sm text-gray-500">{description}</p> */}
//         </div>
//       </div>

//       <div className="flex gap-2">
//         <button onClick={() => editToDo(id)}
//          className="rounded-md border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100">
//           Edit
//         </button>

//         <button onClick={() => deleteToDo(id)}
//           className="rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600">
//           Delete
//         </button>
//       </div>
//     </div>
//   );
// }

// export default TodoItem;



