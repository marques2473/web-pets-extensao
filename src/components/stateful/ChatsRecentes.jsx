import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "../styles/ChatsRecentes.css";
import DropDownItem from "../stateless/DropDownItem";

function ChatsRecentes({ loggedIn }) {
   const [fechado, setFechado] = useState(true);
   // const [mostrar, setMostrar] = useState(loggedIn);
   const navigate = useNavigate();
   const { pathname } = useLocation();

   function handleAbrirFechar() {
      if (fechado) {
         setFechado(false);
      } else {
         setFechado(true);
      }
      return;
   }

   // useEffect(() => {
   //    setMostrar(loggedIn);
   // }, [loggedIn]);

   return (
      <>
         {loggedIn && pathname != "/chatStub" && (
            <div className={fechado ? "chats-botao" : "chats-botao aberto"}>
               <div className="abrir-fechar-chats" onClick={handleAbrirFechar}>
                  <h2>Meus chats</h2>
                  <ChevronDown size="2rem" />
               </div>
               {!fechado && (
                  <DropDownItem
                     className="item"
                     onClick={() => {
                        navigate("/chatStub");
                     }}
                  >
                     <img
                        src="https://dwjhzltfxedvnmsohibh.supabase.co/storage/v1/object/public/pets-fotos/585c3142-71ab-4ae4-a5cb-23f7333cf7bf/1fd48c43-df66-4834-a87b-e814814895ed/bba7e4f3-8a6d-4204-9b0f-556a5702f1a3.jpg"
                        alt="foto do chat recente"
                     />
                     <div className="item-texto">
                        <div id="cima">
                           <div id="cima-nome">
                              <p>Fulano123:</p>
                              <p>Babu</p>
                           </div>
                           <p className="cima-horario">23:52</p>
                        </div>
                        <div id="chat-body">
                           <p>
                              Essa é a última mensagem que fulano enviou no chat
                              ...
                           </p>
                        </div>
                     </div>
                  </DropDownItem>
               )}
            </div>
         )}
      </>
   );
}

export default ChatsRecentes;
