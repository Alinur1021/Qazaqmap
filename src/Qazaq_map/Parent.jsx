import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Auyldar from "./Auyldar";
import Tauar from "./Tauar";
import NavBar from "./NavBar";
import Orman from "./Orman";
import Colder from './Colder'

function Parent() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auyldar" element={<Auyldar />} />
        <Route path="/tauar" element={<Tauar />} />
        <Route path="/orman" element={<Orman />} />
        <Route path="/colder" element={<Colder/>}/>
        {/* <Route path="/chat" element={<Chat/>}/> */}
      </Routes>
    </Router>
  );
}

export default Parent;
