import ListaPets from "./components/stateful/Lista";
import "./styles/App.css";

function App({busca, filtro}) {

   return (
      <>
         <div id="body">
            <ListaPets busca={busca} filtro={filtro} />
         </div>
      </>
   );
}

export default App;
