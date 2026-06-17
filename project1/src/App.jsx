// import { useState } from "react";

// function app() {
// const [count, setCount] = useState(0);

// return (
// <div style={{ textAlign: "center", marginTop: "50px" }}>
// <h1>useState Counter</h1>

//   <h2>{count}</h2>

//   <button onClick={() => setCount(count + 1)}>
//     + Increase
//   </button>

//   <button onClick={() => setCount(count - 1)}>
//     - Decrease
//   </button>
// </div>
// );
// }



// function app() {
// const [name, setName] = useState("");

// return (
// <div>
// <h1>Live Input</h1>

//   <input
//     type="text"
//     placeholder="Enter name"
//     onChange={(e) => setName(e.target.value)}
//   />

//   <h2>Hello, {name}</h2>
// </div>
// );
// }



// function app() {
// const [show, setShow] = useState(true);

// return (
// <div>
// <h1>Toggle Example</h1>

//   <button onClick={() => setShow(!show)}>
//     Toggle
//   </button>

//   {show && <h2>Hello React </h2>}
// </div>
// );
// }





// function app() {
// const [like, setLike] = useState(0);

// return (
// <div>
// <h1>Like System</h1>

//   <h2>Likes: {like}</h2>

//   <button onClick={() => setLike(like + 1)}>
//      Like
//   </button>
// </div>
// );
// }


// function app(){
//   const [count, setCount]=useState(0);
  
//   const Increase = ()=> {
//     setCount(count+1);
//   };

//   const decrease = ()=> {
//     setCount(count - 1);
//   };

//   const reset = ()=> {
//     setCount(0);

//   };

//   return(
//     <div style={{textAlign: "center", marginTop: "50px"}}>
//       <h1>Counter App </h1>
//       <h2>Counter Value: {count}</h2>
//       <button onClick={Increase}>+ Increase</button>
//       <button onClick={decrease}style={{marginLeft: "10px"}}>-Decrease</button>
      
//     <button onClick={reset}style={{marginLeft: "10px"}}>Reset</button>
//     </div>
//   );

// }

//   function app() {
//   const [number, setNumber] = useState(0);

//   return (
//     <>
//       <h1>{number}</h1>
//       <button onClick={() => {
//         setNumber(number + 1);
//         setNumber(number + 1);
//         setNumber(number + 1);
//       }}>+3</button>
//     </>
//   );
// }


// let initialArtists = [
//   { id: 0, name: 'Marta Colvin Andrade' },
//   { id: 1, name: 'Lamidi Olonade Fakeye'},
//   { id: 2, name: 'Louise Nevelson'},
// ];

//  function app() {
//   const [artists, setArtists] = useState(
//     initialArtists
//   );

//   return (
//     <>
//       <h1>Inspiring sculptors:</h1>
//       <ul>
//         {artists.map(artist => (
//           <li key={artist.id}>
//             {artist.name}{' '}
//             <button onClick={() => {
//               setArtists(
//                 artists.filter(a =>
//                   a.id !== artist.id
//                 )
//               );
//             }}>
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }


// import "./app.css";

// function app() {

// const [email, setEmail] = useState("");
// const [password, setPassword] = useState("");
// const [message, setMessage] = useState("");

// const handleLogin = (e) => {
// e.preventDefault();

// if (email === "" || password === "") {
//   setMessage("❌ Please fill all fields");
// } else {
//   setMessage("✅ Login Successful");
// }
// };

// return (
// <div className="login-container">

//   <form className="login-form" onSubmit={handleLogin}>
//     <h2>Login Page</h2>

//     <input
//       type="email"
//       placeholder="Enter Email"
//       value={email}
//       onChange={(e) => setEmail(e.target.value)}
//     />

//     <input
//       type="password"
//       placeholder="Enter Password"
//       value={password}
//       onChange={(e) => setPassword(e.target.value)}
//     />

//     <button type="submit">Login</button>

//     {message && <p className="message">{message}</p>}
//   </form>
// </div>
// );
// }



// function Card({id, imageUrl, name, info, price, removeTour}) {

// const[readmore, setReadmore] = useState(false);

// const description = readmore ? info: `${info.substring(0,200)}....`;
                    

// function readmoreHandler(){
//     setReadmore(!readmore);
// }
// return (
// <div className='card'>

//     <img src={imageUrl} className="image" />

//     <div className='tour-info'>
//         <div className='tour-details'>
//             <h4 className='tour-price'>$ {price}</h4>
//             <h4 className='tour-name'>{name}</h4>
//         </div>
//         <div className='description'>
//             {description}
//             <span className='read-more' onClick={readmoreHandler}>
//                 {readmore ? `show less` : `read more` }
//             </span>
//         </div>
//     </div>

//     <button className='btn-red' onClick={() => removeTour(id)}>
//         Not Interested
//     </button>
// </div>
// );
// }




// function App() {

// const[tours, setTours] = useState(data)

// function removeTour(id){
//     const newTours = tours.filter(tour => tour.id !== id);
//     setTours(newTours);
// } 

// if(tours.length === 0){
//   return(
//     <div className="refresh">
//         <h2>No tour Left</h2>
//         <button className="btn-white" onClick={() => setTours(data)}>
//           Refresh
//         </button>
//     </div>
//   )
// }
// return (
// <div className="app">
// <Tours tours={tours} removeTour={removeTour}></Tours>
// </div>
// );
// }

// export default App;

// import { useState, useEffect } from "react";

// function App() {
// const [count, setCount] = useState(0);

// useEffect(() => {
// console.log("Count Updated:", count);
// }, [count]);

// return (

//    <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>Count: {count}</h1>

//   <button onClick={() => setCount(count + 1)}>
//     Increase
//   </button>
// </div>
// );
// }

// import { useState, useEffect } from 'react';
// import { createRoot } from 'react-dom/client';

// function Timer() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     let timer = setTimeout(() => {
//       setCount((count) => count + 1);
//     }, 1000);

//     return () => clearTimeout(timer)
//   }, []);

//   return <h1>I've rendered {count} times!</h1>;
// }

// createRoot(document.getElementById('root')).render(
//   <Timer />
// );



// function Counter() {
//   const [count, setCount] = useState(0);
//   const [calculation, setCalculation] = useState(0);

//   useEffect(() => {
//     setCalculation(() => count * 2);
//   }, [count]); // <- add the count variable here

//   return (
//     <>
//       <p>Count: {count}</p>
//       <button onClick={() => setCount((c) => c + 1)}>+</button>
//       <p>Calculation: {calculation}</p>
//     </>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <Counter />
// );



// function App({ src, isPlaying }) {
//   const ref = useRef(null);

//   useEffect(() => {
//     if (isPlaying) {
//       console.log('Calling video.play()');
//       ref.current.play();
//     } else {
//       console.log('Calling video.pause()');
//       ref.current.pause();
//     }
//   });

//   return <video ref={ref} src={src} loop playsInline />;
// }

// export default function App() {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [text, setText] = useState('');
//   return (
//     <>
//       <input value={text} onChange={e => setText(e.target.value)} />
//       <button onClick={() => setIsPlaying(!isPlaying)}>
//         {isPlaying ? 'Pause' : 'Play'}
//       </button>
//       <VideoPlayer
//         isPlaying={isPlaying}
//         src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
//       />
//     </>
//   );
// }

// export default App;



// import { useState, useEffect } from "react";

// function App() {
// const [users, setUsers] = useState([]);

// useEffect(() => {
// fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())
// .then(data => setUsers(data));
// }, []);

// return (
// <ul>
// {users.map(user => (
// <li key={user.id}>{user.name}</li>
// ))}
// </ul>
// );
// }

// export default App;


import { useState, useEffect } from "react";

function App() {
const [dogs, setDogs] = useState([]);

useEffect(() => {
fetch("https://dog.ceo/api/breeds/image/random/5")
.then((res) => res.json())
.then((data) => setDogs(data.message));
}, []);

return (
<div>
<h2>Dog Images</h2>

  {dogs.map((dog, index) => (
    <img
      key={index}
      src={dog}
      alt="Dog"
      width="200"
    />
  ))}
</div>
);
}

export default App;