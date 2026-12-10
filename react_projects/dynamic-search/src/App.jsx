import React, { useEffect, useRef, useState } from "react";

const App = () => {
  const [query, setQuery] = useState("");
  const [suggestion, setSuggestions] = useState([]);
  async function getData() {
    const trimmedQuery = query.trim();
    if(trimmedQuery.length === 0) return;

    let apiData = await fetch(`https://dummyjson.com/products/search?q=${trimmedQuery}`,);
    let jsonData = await apiData.json();
    console.log(jsonData);
    setSuggestions(jsonData.products);
  }
  let timerId = useRef(null);
  useEffect(function(){
    // console.log("timerId ", timerId);
    if(timerId.current){
      clearTimeout(timerId.current);
    }
    timerId.current = setTimeout(() => {
      getData();
    }, (300));

  }, [query])


  return (
    <div>
      <input onChange={(e) => {
        setQuery(e.target.value);
      }} type="text" className="input" />
      <div className="suggestion">
        {suggestion.map((pObj) => {
          return <p key={pObj.id}>{pObj.title} {pObj.price} {"$"} </p>
        })}
      </div>
    </div>
  )
}
export default App;














// import React, { useEffect, useRef, useState } from "react";
// const App = () => {

//   const [query, setQuery] = useState("");
//   const [suggestion, setSuggestions] = useState([]);

//   async function getData() {
//     const trimmedQuery = query.trim();
//     if(trimmedQuery == 0) return;
//     let apiData = await fetch(`https://dummyjson.com/products/search?q=${trimmedQuery}`,);
//     let jsonData = await apiData.json();
//     console.log(jsonData);
//     setSuggestions(jsonData.products);
//   }

//   let timerId = useRef(null);
//   useEffect(function(){
//     console.log("timerId ", timerId);
//     if(timerId.current){
//       clearTimeout(timerId.current);
//     }
//     timerId.current = setTimeout(() => {
//         getData();
//       }, 300);
//   },[query]);

//   return (
//     <div>
//       {console.log(query)}
//       <input onChange={(e) => {
//         setQuery(e.target.value);
//       }}
//       value={query}
//       type="text" />
//       <div className="suggestion">
//         {suggestion.map((pObj) => {
//           return <p key={pObj.id}>{pObj.title}</p>
//         })}
//       </div>
//     </div>
//   )
// }
// export default App;



// import React, { useEffect, useRef, useState } from "react";

// const App = () => {
//   const [query, setQuery] = useState("");
//   const [suggestion, setSuggestions] = useState([]);

//   async function getData() {
//     const trimmedQuery = query.trim();
//     if(trimmedQuery.length === 0) return;

//     console.log("api called",trimmedQuery);
//     let apiData = await fetch(`https://dummyjson.com/products/search?q=${trimmedQuery}`,
//     );
//     let jsonData = await apiData.json();
//     console.log(jsonData);
//     setSuggestions(jsonData.products)
//   }

//   let timerId = useRef(null);
//   useEffect(function(){

//     console.log("timerId", timerId)
//     if(timerId.current){
//       clearTimeout(timerId.current);
//     }
//     timerId.current = setTimeout(() => {
//       getData();
//     }, 300);

//   },[query]
// );

//   return (
//     <div>
//       {console.log(query)}
//       <input onChange={(e) => {
//         setQuery(e.target.value);
//       }} type="text" value={query}/>

//       <div className="suggestion">
//         {suggestion.map((pObj) => {
//           return <p key={pObj.id}> {pObj.title} {", "} {pObj.price} {"$"}</p>
//         })}
//       </div>
//     </div>
//   )
// }
// export default App;












// import React, { useEffect, useRef, useState } from "react";

// const App = () => {
//   const [query, setQuery] = useState("");
//   const [suggestions, setSuggestions] = useState([]);

//   async function getData() {
//     const trimmedQuery = query.trim();
//     if (trimmedQuery.length === 0) {
//       // setSuggestions([]);
//       return
//     };

//     console.log("api called", trimmedQuery);
//     let apiData = await fetch(
//       `https://dummyjson.com/products/search?q=${trimmedQuery}`,
//     );
//     let jsonData = await apiData.json();
//     console.log(jsonData);
//     setSuggestions(jsonData.products);
//   }

//   let timerId = useRef(null);
//   useEffect(
//     function () {
//       console.log("timerId", timerId);
//       if (timerId.current) {
//         clearTimeout(timerId.current);
//       }
//       timerId.current = setTimeout(() => {
//         getData();
//       }, 300);
//     },
//     [query],
//   );

//   return (
//     <div>
//       <input
//         onChange={(e) => {
//           setQuery(e.target.value);
//         }}
//         value={query}
//         type="text"
        
//       />
//       <div className="suggestionBox">
//         {suggestions.map((pObj) => {
//           return <p key={pObj.id}> {pObj.title}{", "}{pObj.price}{" $"} </p>;
//         })}
//       </div>
//     </div>
//   );
// };

// export default App;







// import React, { useEffect, useState } from "react";
// const App = () => {

//   const [query, setQuery] = useState("");

//   async function getData() {
//     const trimmedQuery = query.trim();
//     if(trimmedQuery == 0) return;
//     let apiData = await fetch(`https://dummyjson.com/products/search?q=${trimmedQuery}`,);
//     let jsonData = await apiData.json();
//     console.log(jsonData);
//   }
//   useEffect(function(){
//     getData();
//   },[query]);

//   return (
//     <div>
//       {console.log(query)}
//       <input onChange={(e) => {
//         setQuery(e.target.value);
//       }}
//       value={query}
//       type="text" />
//       <div className="suggestion"></div>
//     </div>
//   )
// }
// export default App;