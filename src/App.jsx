import Header from "./components/stateful/Header";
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
