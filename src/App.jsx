import { useState } from "react";
import { Link } from "react-router-dom";
import { getToken, getUser } from "./components/servico/getSessionServico";
import Header from "./components/stateless/Header";
import ListaPets from "./components/stateful/Lista";
import "./styles/App.css";

function App() {
   return (
      <>
         <Header />

         <div id="body">
            <ListaPets />
         </div>
      </>
   );
}

export default App;
