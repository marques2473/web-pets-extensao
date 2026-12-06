import { useState } from "react";
import { Link } from "react-router-dom";
import { getToken, getUser } from "./components/servico/getSessionServico";
import Header from "./components/stateless/Header";
import PetCard from "./components/stateless/PetCard";
import "./styles/App.css";
import ListaPets from "./components/stateful/Lista";
import CadastroPet from "./CadastroPet";

function App() {
   const [botaoCarregando, setBotaoCarregando] = useState(false);

   // const logOut = async () => {
   //    setBotaoCarregando(true);
   //    await postLogOut();
   //    setBotaoCarregando(false);
   // };

   const printToken = async () => {
      setBotaoCarregando(true);
      const token = await getToken();
      setBotaoCarregando(false);
      if (token) {
         console.log(token);
         window.alert(token);
      }
   };

   const printUser = async () => {
      setBotaoCarregando(true);
      const user = await getUser();
      setBotaoCarregando(false);
      if (user) {
         console.log(user);
         window.alert(JSON.stringify(user));
      }
   };

   return (
      <>
         <Header />
         {/* <PetCard pet={}></PetCard> */}
         <section id="center">
            {/* <Link to={"/login"}>
               <button type="button" className="counter">
                  <p>Tela de login</p>
               </button>
            </Link> */}
            {/* <Link to={"/cadastro"}>
               <button type="button" className="counter">
                  <p>Tela de cadastro</p>
               </button>
            </Link>
            <Link to={"/perfil"}>
               <button type="button" className="counter">
                  <p>Perfil do usuário</p>
               </button>
            </Link> */}

            <div id="body">
               <ListaPets />
            </div>

            <div>
               <Link to={"/cadastroPet"}>
                  <button type="button" className="counter">
                     <p>Cadastrar pet</p>
                  </button>
               </Link>
            </div>
            
            {/* <button
               type="button"
               className="counter"
               onClick={() => printToken()}
               disabled={botaoCarregando}
            >
               debug: print e alert "get session_token"
            </button>

            <button
               type="button"
               className="counter"
               onClick={() => printUser()}
               disabled={botaoCarregando}
            >
               debug: print e alert "get session.user"
            </button> */}

            {/* <button
               type="button"
               className="counter"
               onClick={() => logOut()}
               disabled={botaoCarregando}
            >
               Log Out
            </button> */}
         </section>

         {/* <div className="ticks"></div>

         <section id="next-steps">
            <div id="docs">
               <svg className="icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#documentation-icon"></use>
               </svg>
               <h2>Documentation</h2>
               <p>Your questions, answered</p>
            </div>
            <div id="social">
               <svg className="icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#social-icon"></use>
               </svg>
               <h2>Connect with us</h2>
               <p>Join the Vite community</p>
               <ul>
                  <li>
                     <a href="https://github.com/vitejs/vite" target="_blank">
                        <svg
                           className="button-icon"
                           role="presentation"
                           aria-hidden="true"
                        >
                           <use href="/icons.svg#github-icon"></use>
                        </svg>
                        GitHub
                     </a>
                  </li>
                  <li>
                     <a href="https://chat.vite.dev/" target="_blank">
                        <svg
                           className="button-icon"
                           role="presentation"
                           aria-hidden="true"
                        >
                           <use href="/icons.svg#discord-icon"></use>
                        </svg>
                        Discord
                     </a>
                  </li>
                  <li>
                     <a href="https://x.com/vite_js" target="_blank">
                        <svg
                           className="button-icon"
                           role="presentation"
                           aria-hidden="true"
                        >
                           <use href="/icons.svg#x-icon"></use>
                        </svg>
                        X.com
                     </a>
                  </li>
                  <li>
                     <a
                        href="https://bsky.app/profile/vite.dev"
                        target="_blank"
                     >
                        <svg
                           className="button-icon"
                           role="presentation"
                           aria-hidden="true"
                        >
                           <use href="/icons.svg#bluesky-icon"></use>
                        </svg>
                        Bluesky
                     </a>
                  </li>
               </ul>
            </div>
         </section>

         <div className="ticks"></div>
         <section id="spacer"></section> */}
      </>
   );
}

export default App;
