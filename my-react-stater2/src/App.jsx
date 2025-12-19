import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import NotFound from "./components/Not_Found";
import DefaultComp from "./components/DefaultComp";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import './App.css';
function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/*" element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
    </>
  );
}

export default App;