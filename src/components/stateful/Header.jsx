import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { getUser } from "../servico/getSessionServico";
import { Search } from "lucide-react";
import "../styles/Header.css";
import PfpDropDown from "./HeaderDropDown";
import DropDownItem from "../stateless/HeaderDropDownItem";
import postLogOut from "../servico/postLogOut";
import Filtro from "./HeaderFiltro";

function Header({ onBuscar = () => {} }) {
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
               <DropDownItem className="ddElement">
                  <h3>Item 1 filtro</h3>
               </DropDownItem>
               <DropDownItem className="ddElement">
                  <h3>Item 2 filtro</h3>
               </DropDownItem>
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
