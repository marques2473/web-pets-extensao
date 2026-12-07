import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getUser } from "../servico/getSessionServico";
import "../styles/Header.css";
import PfpDropDown from "./HeaderDropDown";
import DropDownItem from "../stateless/HeaderDropDownItem";
import postLogOut from "../servico/postLogOut";
import Filtro from "./HeaderFiltro";
import { Search } from "lucide-react";

const SITUACOES_FILTRO = [
   { valor: "perdido", rotulo: "Perdido" },
   { valor: "encontrado", rotulo: "Encontrado" },
   { valor: "adocao", rotulo: "Para adoção" },
];

const FILTRO_PADRAO = {
   ordem: null,
   situacoes: { perdido: true, encontrado: true, adocao: true },
   comDono: true,
   semDono: true,
};

function Header({
   onBuscar = () => {},
   filtro = FILTRO_PADRAO,
   setFiltro = () => {},
}) {
   const [botaoCarregando, setBotaoCarregando] = useState(false);
   const [textoBusca, setTextoBusca] = useState("");
   const navigate = useNavigate();
   const location = useLocation();
   const [loggedIn, setLoggedIn] = useState(false);

   useEffect(() => {
      async function setUsuario() {
         const usuario = await getUser();
         if (usuario == null) console.log("Header pfp/dd: não logado");
         else {
            console.log("Header pfp/dd: logado com sucesso");
            setLoggedIn(true);
         }
      }
      setUsuario();
   }, []);

   const handleRegAnimal = () => {
      if (botaoCarregando) return;
      navigate("/cadastroPet");
   };
   const handleLogin = () => {
      if (botaoCarregando) return;
      navigate("/login");
   };
   const handleCadastro = async () => {
      if (botaoCarregando) return;
      navigate("/cadastro");
   };
   const handlePerfil = () => {
      console.log(loggedIn);
      if (botaoCarregando) return;
      navigate("/perfil");
   };

   const handleLogOut = async () => {
      if (botaoCarregando) return;
      setBotaoCarregando(true);
      await postLogOut();
      setLoggedIn(false);
      setBotaoCarregando(false);
      localStorage.setItem("pfp", null);
      navigate("/");
   };

   const handleBuscar = () => {
      onBuscar(textoBusca.trim());
   };

   // --- filtros ---
   function toggleOrdem(novaOrdem) {
      setFiltro((f) => ({
         ...f,
         ordem: f.ordem === novaOrdem ? null : novaOrdem,
      }));
   }

   function toggleSituacao(valor) {
      setFiltro((f) => ({
         ...f,
         situacoes: { ...f.situacoes, [valor]: !f.situacoes[valor] },
      }));
   }

   function toggleComDono() {
      setFiltro((f) => ({ ...f, comDono: !f.comDono }));
   }

   function toggleSemDono() {
      setFiltro((f) => ({ ...f, semDono: !f.semDono }));
   }

   return (
      <div id="header">
         <Link
            to={"/"}
            style={{ color: "red", textDecoration: "underline wavy green" }}
         >
            <h1>Pets-Web</h1>
         </Link>

         <div id="search">
            <Filtro>
               <div className="filtro-grupo">
                  <p>Ordenar por nome</p>
                  <label>
                     <input
                        type="checkbox"
                        checked={filtro.ordem === "asc"}
                        onChange={() => toggleOrdem("asc")}
                     />
                     A - Z
                  </label>
                  <label>
                     <input
                        type="checkbox"
                        checked={filtro.ordem === "desc"}
                        onChange={() => toggleOrdem("desc")}
                     />
                     Z - A
                  </label>
               </div>

               <div className="filtro-grupo">
                  <p>Situação</p>
                  {SITUACOES_FILTRO.map((s) => (
                     <label key={s.valor}>
                        <input
                           type="checkbox"
                           checked={!!filtro.situacoes[s.valor]}
                           onChange={() => toggleSituacao(s.valor)}
                        />
                        {s.rotulo}
                     </label>
                  ))}
               </div>

               <div className="filtro-grupo">
                  <p>Dono</p>
                  <label>
                     <input
                        type="checkbox"
                        checked={filtro.comDono}
                        onChange={toggleComDono}
                     />
                     Com dono
                  </label>
                  <label>
                     <input
                        type="checkbox"
                        checked={filtro.semDono}
                        onChange={toggleSemDono}
                     />
                     Sem dono
                  </label>
               </div>
            </Filtro>
            <input
               id="search-input"
               type="text"
               value={textoBusca}
               onChange={(e) => setTextoBusca(e.target.value)}
               onKeyDown={(e) => {
                  handleBuscar();
               }}
               placeholder="Pesquisar pets..."
            />
            <div id="filtro" onClick={handleBuscar}>
               <Search />
            </div>
         </div>

         {location.pathname != "/cadastroPet" && (
            <div id="regAnimal" onClick={() => handleRegAnimal()}>
               <p>Registrar Animal</p>
            </div>
         )}

         <PfpDropDown loggedIn={loggedIn}>
            <DropDownItem
               className={loggedIn ? "ddElement" : "displayHide"}
               onClick={handlePerfil}
            >
               <h3>Meu Perfil</h3>
            </DropDownItem>
            <DropDownItem
               className={loggedIn ? "displayHide" : "ddElement"}
               onClick={handleLogin}
            >
               <h3>Login</h3>
            </DropDownItem>
            <DropDownItem
               className={loggedIn ? "displayHide" : "ddElement"}
               onClick={handleCadastro}
            >
               <h3>Cadastrar</h3>
            </DropDownItem>
            <DropDownItem
               className={loggedIn ? "ddElement" : "displayHide"}
               onClick={handleLogOut}
            >
               <h3 style={{ color: "#f00" }}>Log Out</h3>
            </DropDownItem>
         </PfpDropDown>
      </div>
   );
}

export default Header;
