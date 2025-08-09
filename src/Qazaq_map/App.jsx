// import { useState } from "react";

// import TodoCardList from "./TodoList";

// function App() {
//   const [tasks, setTasks] = useState([{ task: "Do homework", completed: false }]);
//   const [value, setValue] = useState("");
//   const [text, setText] = useState("");

//   return (
//     <div>
//       <input
//         type="text"
//         onChange={(e) => setValue(e.target.value)}
//       />
//       <button
//         onClick={() => {
//           setText(value);
//           setTasks([...tasks, { task: text, completed: false }]);
//         }}
//       >
//         Add
//       </button>

//       <ul>
//         {tasks.map((task, index) => {
//           return (
//             <div key={index}>
//               <li>{task.task}</li>
//               <button
//                 onClick={() => {
//                   console.log(task);
//                   setTasks(tasks.map((t, i) =>
//                     i === index ? { ...t, completed: !task.completed } : t
//                   ));
//                 }}
//               >
//                 {task.completed ? "Сделано успешно!" : "Активно"}
//               </button>
//             </div>
//           );
//         })}
//       </ul>
//     </div>
//   );
// }

// // export default App;    XS


// import React, { useState } from 'react';
// import movie from './movie';
// import './App.css';

// const initialMovies = [
//   { title: 'Интерстеллар', description: 'Фильм о путешествии в космос' },
//   { title: 'Начало', description: 'Фильм про сон и подсознание' },
//   { title: 'Матрица', description: 'Киберпанк с Нео и агентами' },
// ];

// function App() {
//   const [movies, setMovies] = useState(initialMovies);
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [search, setSearch] = useState('');

//   const handleAddMovie = (e) => {
//     e.preventDefault();
//     if (title.trim() && description.trim()) {
//       setMovies([...movies, { title, description }]);
//       setTitle('');
//       setDescription('');
//     }
//   };

//   const filteredMovies = movies.filter(
//     (m) =>
//       m.title.toLowerCase().includes(search.toLowerCase()) ||
//       m.description.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="container">
//       <h1>Кинопоиск Клон</h1>

//       <input
//         type="text"
//         placeholder="Поиск"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="search-input"
//       />

//       <form onSubmit={handleAddMovie} className="movie-form">
//         <input
//           type="text"
//           placeholder="Название фильма"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="input"
//         />
//         <textarea
//           placeholder="Описание фильма"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="textarea"
//         />
//         <button type="submit" className="button">
//           Добавить фильм
//         </button>
//       </form>

//       <div>
//         {filteredMovies.length > 0 ? (
//           filteredMovies.map((movie, i) => (
//             <Movie key={i} title={movie.title} description={movie.description} />
//           ))
//         ) : (
//           <p>Фильмы не найдены</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;


// import { useState } from "react";
// import List from './Fetchh.jsx'
// import Project3 from "./Fetchh.jsx";
// function App() {
// return(
//   <div>
//     <Fetchh/>
//   </div>
// )
// }

// export default App

// function App() {
//   return(
//     <div style={{margin: "0 auto", padding: "16px"}}>
//     <h1>Меным тапсырмалар тызымым</h1>
//     <TodoCardList/>
//     </div>
//   )
// }

// export default App;


// import React, { useState, useEffect } from 'react';

// export default function App({ goBack }) {
//   const [notes, setNotes] = useState([]);
//   const [title, setTitle] = useState('');
//   const [text, setText] = useState('');

//   useEffect(() => {
//     const saved = localStorage.getItem('notes');
//     if (saved) {
//       setNotes(JSON.parse(saved));
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem('notes', JSON.stringify(notes));
//   }, [notes]);

//   const addNote = () => {
//     if (!title.trim() && !text.trim()) return;
//     const newNote = {
//       id: Date.now(),
//       title,
//       text,
//     };
//     setNotes([newNote, ...notes]);
//     setTitle('');
//     setText('');
//   };

//   const deleteNote = (id) => {
//     setNotes(notes.filter(n => n.id !== id));
//   };

//   return (
//     <div className="notes-screen">
//       <button className="back-btn" onClick={goBack}>←</button>
//       <h1>Notes</h1>

//       <div className="new-note">
//         <input
//           placeholder="Title"
//           value={title}
//           onChange={e => setTitle(e.target.value)}
//         />
//         <textarea
//           placeholder="Text..."
//           value={text}
//           onChange={e => setText(e.target.value)}
//         />
//         <button onClick={addNote}>Add</button>
//       </div>

//       <div className="note-list">
//         {notes.map(note => (
//           <div key={note.id} className="note-card">
//             <h3>{note.title}</h3>
//             <p>{note.text}</p>
            // <button onClick={() => deleteNote(note.id)}>🗑️</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

 


// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// function App() {
// return (
//     <div>
//       <h1>Добро пожаловать!</h1>
//       <p>Это главная страница информационного сайта.</p>
//     </div>
//   );
// }


// export default App;


// import React, {useState} from "react";
// function App() {
//    return(
//     <div>
//       <h1>Контакты</h1>
//       <p>Email: info@example.com</p>
//       <p>Телефон: +7 (123) 456-78-90</p>
//     </div>
//   );
// }
// export default  App;


// import { useState } from "react";

// function App() {
//    return (
//     <div>
//       <h1>О нас</h1>
//       <p>Мы - команда профессионалов, создающих полезные сайты.</p>
//     </div>
//   );
// }
// export default App


// import React from "react";
// import "./index.css";
// import Qazaqmap from "./Qazaqmap.jsx";

// const places = [
//   {
//     name: "Лесное көлі (Көлсай-3)",
//     region: "Жетісу облысы",
//     description: "Тыныш, биік таулы орман ішінде орналасқан көл. Туристер аз келеді.",
//     image: "https://tengrinews.kz/userdata/u187/2020-09/resize/d2fa1c1d6da8a037ad209a3605dbecad.jpeg",
//     coordinates: { lat: 42.939, lng: 78.315 }
//   },
//   {
//     name: "Торайғыр көлі",
//     region: "Баянауыл, Павлодар обл.",
//     description: "Торайғыр ауылы маңындағы тау көлі, ерекше тыныштық мекені.",
//     image: "https://upload.wikimedia.org/wikipedia/commons/8/88/Bayanaul_National_Reserve_Park_Toraigyr_Lake.jpg",
//     coordinates: { lat: 50.696, lng: 75.872 }
//   },
//   {
//     name: "Марқа көл",
//     region: "ШҚО, Марқакөл ұлттық паркі",
//     description: "Қазақстанның шығысындағы ең таза әрі ерекше көлдердің бірі.",
//     image: "https://kz24.news/wp-content/uploads/2025/01/markakolskiy-zapovednik.jpg",
//     coordinates: { lat: 48.616, lng: 86.546 }
//   },
//   {
//     name: "Арасан өзені",
//     region: "Жетісу Алатауы",
//     description: "Қазақстанның ең таза әрі ерекше өзендердін бірі.",
//     image: "https://visiteast.kz/assets/files/reki/arasan%20(3).jpg",
//     coordinates: { lat: 48.616, lng: 86.546 }
//   },
//    {
//     name: "Сусінген өзені",
//     region: "Түркістан облысы,Қаратау жотасы",
//     description: "Қазақстаның тамаша табиғатынын қасында орналасқан өзен.",
//     image: "https://static.tildacdn.pro/tild6462-6139-4637-a631-353961643935/2024-06-19_10-09-09-.JPG",
//     coordinates: { lat: 48.616, lng: 86.546 }
//   },
//      {
//     name: "Тентек өзені",
//     region: "Алтай,ШҚО",
//     description: "Бұл жердін ауасы мен табиғаты тамсандырады.",
//     image: "https://kz24.news/wp-content/uploads/2025/01/markakolskiy-zapovednik.jpg",
//     coordinates: { lat: 48.616, lng: 86.546 }
//   },
//     {
//     name: "Бөкен өзені",
//     region: "Қарағанды облысы",
//     description: "Ерекше тамаша өзендердін бірі.",
//     image: "https://visiteast.kz/assets/files/reki/arasan%20(3).jpg",
//     coordinates: { lat: 48.616, lng: 86.546 }
//   },
//    {
//     name: "Күршім өзені",
//     region: "ШҚО",
//     description: "Өте ыңғайлы,табиғаты мол өзен.",
//     image: "https://photocdn.photogoroda.com/source2/cn1894/r2105/c2107/41033336.jpg?v=20171213112136",
//     coordinates: { lat: 48.616, lng: 86.546 }
//   },


// ];

// function App() {
//   return (
//     <div className="container">
//       <header>
//         <h1>Әсем Жерлер</h1>
//         <p>Қазақстандағы танымал емес, бірақ керемет табиғи жерлер</p>
//       </header>

//       <section id="places">
//         <h2>Көлдер мен өзендер</h2>
//         {places.map((place, index) => (
//           <div className="place-card" key={index}>
//             <img src={place.image} alt={place.name} className="place-img" />
//             <div className="place-info">
//               <h3>{place.name}</h3>
//               <p><strong>Өңірі:</strong> {place.region}</p>
//               <p>{place.description}</p>
//               <Qazaqmap coordinates={place.coordinates} />
//             </div>
//           </div>
//         ))}
//       </section>

//       <footer>
//         <p>© 2025 Әсем Жерлер | Байланыс: @Hukfw🔥</p>
//       </footer>
//     </div>
//   );
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import NavBar from "./components/NavBar";
// import Home from "./pages/Home";
// import Auyldar from "./pages/Auyldar";
// import Tauar from "./pages/Tauar";
// import Orman from "./pages/Orman";

// function App() {
//   return (
//     <Router>
//       <NavBar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/auyldar" element={<Auyldar />} />
//         <Route path="/tauar" element={<Tauar />} />
//         <Route path="/orman" element={<Orman />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Auyldar from "./Auyldar";
import Colder from "./Colder";
import Login from "./Login";
import NavBar from "./NavBar";
import Chat from "./Chat";

function App() {
  const [user, setUser] = useState(localStorage.getItem("userEmail") || null);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <Router>
      {user && <NavBar />}
      {!user && !showLogin && (
        <div style={{ padding: "20px", textAlign: "center" }}>
          <button onClick={() => setShowLogin(true)}>Вход</button>
        </div>
      )}
      {showLogin && !user && (
        <Login onLogin={(email) => setUser(email)} onClose={() => setShowLogin(false)} />
      )}
      {user && (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auyldar" element={<Auyldar />} />
          <Route path="/colder" element={<Colder />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;




