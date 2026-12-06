import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Header.css";
import PfpDropDown from "./ProfileDropDown";
import DropDownElement from "./ProfileDropDownElement";
import postLogOut from "../servico/postLogOut";

function Header() {
   const [botaoCarregando, setBotaoCarregando] = useState(false);
   const navigate = useNavigate();
   const [loggedIn, setLoggedIn] = useState("");

   const handleLogin = () => {
      if (botaoCarregando) return;
      navigate("/login");
   };
   const handleCadastro = async () => {
      if (botaoCarregando) return;
      navigate("/cadastro");
   };
   const handlePerfil = () => {
      if (botaoCarregando) return;
      navigate("/perfil");
   };

   const handleLogOut = async () => {
      if (botaoCarregando) return;
      setBotaoCarregando(true);
      await postLogOut();
      setBotaoCarregando(false);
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
            <DropDownElement className="ddElement" onClick={handlePerfil}>
               <h2>Meu Perfil</h2>
            </DropDownElement>
            <DropDownElement
               className="ddElement"
               onClick={handleLogin}
               style={{ display: "none" }}
            >
               <h2>Login</h2>
            </DropDownElement>
            <DropDownElement className="ddElement" onClick={handleCadastro}>
               <h2>Cadastrar</h2>
            </DropDownElement>
            <DropDownElement className="ddElement" onClick={handleLogOut}>
               <h2 style={{ color: "#f00" }}>Log Out</h2>
            </DropDownElement>
         </PfpDropDown>
      </div>
   );
}

export default Header;
