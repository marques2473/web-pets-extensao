import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./styles/index.css";
import App from "./App.jsx";
import Login from "./Login.jsx";
import Cadastro from "./Cadastro.jsx";
import CadastroPet from "./CadastroPet.jsx";
import Perfil from "./Perfil.jsx";
import TelaPost from "./TelaPost.jsx";
import ChatStub from "./ChatStub.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
   <BrowserRouter>
      <Routes>
         <Route path="/" element={<App />} />
         <Route path="/login" element={<Login />} />
         <Route path="/cadastro" element={<Cadastro />} />
         <Route path="/cadastroPet" element={<CadastroPet />} />
         <Route path="/perfil" element={<Perfil />} />
         <Route path="/telaPost" element={<TelaPost />} />
         <Route path="/chatStub" element={<ChatStub />} />
      </Routes>
   </BrowserRouter>,
);
