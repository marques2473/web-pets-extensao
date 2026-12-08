import { UserRound } from "lucide-react";
import Header from "./components/stateful/Header";
import BackButton from "./components/stateless/BackButton";
import "./styles/ChatStub.css";

function ChatStub() {
   return (
      <>
         <Header />
         <div id="chat-stub-principal">
            <BackButton />
            <div className="chat-stub-principal">
               <div className="cima">
                  <div className="pfp">
                     <UserRound size="1.75rem" />
                  </div>
                  <span className="chat-name">FulanoDeTal</span>
               </div>

               <div className="messages">
                  <div className="msg them">
                     Mensagem 1 exemplo demonstrativo
                  </div>
                  <div className="msg me">
                     De chat com o usuário que fez o post
                  </div>
                  <div className="msg them">
                     Mensagem 3 do exemplo demonstrativo
                  </div>
                  <div className="msg me">mensagem 4</div>
               </div>

               <div className="chat-input">
                  asdasfas
                  <span>Mensagem...</span>
                  <div className="send">Send</div>
               </div>
            </div>
         </div>
      </>
   );
}

export default ChatStub;
