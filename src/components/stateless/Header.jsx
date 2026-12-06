import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getUser } from "../servico/getSessionServico";
import "../styles/Header.css";
import PfpDropDown from "./PerfilDropDown";
import DropDownItem from "./PerfilDropDownItem";
import postLogOut from "../servico/postLogOut";

function Header() {
   const [botaoCarregando, setBotaoCarregando] = useState(false);
   const navigate = useNavigate();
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
      navigate("/");
   };

   return (
      <div id="header">
         <Link
            to={"/"}
            style={{ color: "red", textDecoration: "underline wavy green" }}
         >
            <h1>Pets-Web</h1>
         </Link>
         <p id="search">Search Fica Aqui, placeholder</p>
         <PfpDropDown>
            <DropDownItem
               className={loggedIn ? "ddElement" : "displayHide"}
               onClick={handlePerfil}
            >
               <h2>Meu Perfil</h2>
            </DropDownItem>
            <DropDownItem
               className={loggedIn ? "displayHide" : "ddElement"}
               onClick={handleLogin}
            >
               <h2>Login</h2>
            </DropDownItem>
            <DropDownItem
               className={loggedIn ? "displayHide" : "ddElement"}
               onClick={handleCadastro}
            >
               <h2>Cadastrar</h2>
            </DropDownItem>
            <DropDownItem
               className={loggedIn ? "ddElement" : "displayHide"}
               onClick={handleLogOut}
               // id={botaoCarregando ? "botaoCarregando" : ""}
            >
               <h2 style={{ color: "#f00" }}>Log Out</h2>
            </DropDownItem>
         </PfpDropDown>
      </div>
   );
}

export default Header;
