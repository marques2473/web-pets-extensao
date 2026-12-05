// componente cosmético que vai ter os outros componentes dentro dele, como a Seachbar, ProfileIcon, etc

import { Link } from "react-router-dom";
import "../styles/Header.css";
import ProfileIcon from "./ProfileIcon";
import SearchBar from "./Searchbar";

function Header() {
   return (
      <div id="header">
         <Link to={"/"}>
            <h1>Pets-Web</h1>
         </Link>
         <p id="search">Search Fica Aqui / Header provisório</p>
      </div>
   );
}

export default Header;
