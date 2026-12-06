import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/index.css";
import App from "./App.jsx";
import Login from "./Login.jsx";
import Cadastro from "./Cadastro.jsx";


const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
   <BrowserRouter>
      <Routes>
         <Route path="/" element={<App />} />
         <Route path="/login" element={<Login />} />
         <Route path="/cadastro" element={<Cadastro />} />

      </Routes>
   </BrowserRouter>,
);
