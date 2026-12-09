import { UserRound } from "lucide-react";
import BackButton from "./components/stateless/BackButton";
import "./styles/ChatStub.css";

function ChatExemplo() {
   return (
      <>
         <div id="chat-stub-principal">
            <BackButton />
            <div className="chat-stub-principal">
               <div className="cima">
                  <div className="pfp">
                     <UserRound size="1.75rem" />
                  </div>
                  <span className="chat-name">Fulano123</span>
               </div>

               <div className="messages">
                  <div className="msg eu">Mensagem 1 exemplo demonstrativo</div>
                  <div className="msg outro">
                     De chat com o usuário que fez o post
                  </div>
                  <div className="msg eu">
                     Mensagem 3 do exemplo demonstrativo
                  </div>
                  <div className="msg outro">
                     Essa é a última mensagem que fulano enviou no chat de vcs
                  </div>
               </div>

               <div className="chat-input">
                  <span>Mensagem...</span>
                  <div className="send">Send</div>
               </div>
            </div>
         </div>
      </>
   );
}

export default ChatExemplo;
