import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { useState } from "react";
import "./styles/index.css";
import App from "./App.jsx";
import Login from "./Login.jsx";
import Cadastro from "./Cadastro.jsx";
import CadastroPet from "./CadastroPet.jsx";
import Perfil from "./Perfil.jsx";
import TelaPost from "./TelaPost.jsx";
import ChatExemplo from "./ChatExemplo.jsx";
import ChatsRecentes from "./components/stateful/ChatsRecentes.jsx";
import Header from "./components/stateful/Header.jsx";

const root = document.getElementById("root");

const FILTRO_INICIAL = {
   ordem: null, // opções: null | "asc" | "desc"
   situacoes: { perdido: true, encontrado: true, adocao: true },
   comDono: true,
   semDono: true,
};

function Root() {
   const [loggedIn, setLoggedIn] = useState(false);
   const [busca, setBusca] = useState("");
   const [filtro, setFiltro] = useState(FILTRO_INICIAL);

   return (
      <BrowserRouter>
         <Header
            loggedIn={loggedIn}
            setLoggedIn={setLoggedIn}

            onBuscar={setBusca}
            filtro={filtro}
            setFiltro={setFiltro}
         />
         <ChatsRecentes loggedIn={loggedIn} />
         <Routes>
            <Route path="/" element={<App busca={busca} filtro={filtro}/>} />
            <Route path="/login" element={<Login setLoggedIn={setLoggedIn}/>} />
            <Route path="/cadastro" element={<Cadastro setLoggedIn={setLoggedIn}/>} />
            <Route path="/cadastroPet" element={<CadastroPet />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/telaPost" element={<TelaPost />} />
            <Route path="/chatStub" element={<ChatExemplo />} />
         </Routes>
      </BrowserRouter>
   );
}

ReactDOM.createRoot(root).render(<Root />);
