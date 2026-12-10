import React, { useState } from "react";
const App = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={ () => {
        setCount(count + 1);
      }}>Add</button>

      {count}
      
      <button onClick={ () => {
        setCount(count - 1);
      }}>Minus</button>
    </div>
  )
}
export default App;










































// import React, { useState } from "react";

// const App = () => {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <button onClick={() => {
//         setCount(count + 1);
//       }}
//       >Plush</button>
//       {count}
//       <button onClick={() => {
//         setCount(count - 1);
//       }}
//       >Minus</button>
//     </div>
//   )
// }
// export default App;





// import React, { useState } from "react";

// const App = () => {

//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <button onClick={ () => {
//         setCount(count + 1);
//       }
//       } 
//       >Plush</button>

//       {count}

//       <button onClick={ () => {
//         setCount(count - 1);
//       }
//       }
//       >Minus</button>
//     </div>
//   )
// }
// export default App;






//                           project -> print String Value By React


// import React, { useState } from "react";

// function App() {

//   const [name, setName] = useState("");

//   return (
//     <div>
//       <input 
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />
//       <h1>{name}</h1>
//     </div>
//   );
// }

// export default App;
