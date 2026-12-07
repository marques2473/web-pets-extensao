import { useState } from "react";
import Header from "./components/stateful/Header";
import ListaPets from "./components/stateful/Lista";
import "./styles/App.css";

export const FILTRO_INICIAL = {
   ordem: null, // opções: null | "asc" | "desc" 
   situacoes: { perdido: true, encontrado: true, adocao: true },
   comDono: true,
   semDono: true,
};

function App() {
   const [busca, setBusca] = useState("");
   const [filtro, setFiltro] = useState(FILTRO_INICIAL);

   return (
      <>
         <Header onBuscar={setBusca} filtro={filtro} setFiltro={setFiltro} />

         <div id="body">
            <ListaPets busca={busca} filtro={filtro} />
         </div>
      </>
   );
}

export default App;
