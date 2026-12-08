import { useLocation, useNavigate } from "react-router-dom";
import { especies } from "./components/servico/petsService";
import { useState } from "react";

import Header from "./components/stateful/Header";
import BackButton from "./components/stateless/BackButton";
import "./styles/TelaPost.css";
import { MessageCircle } from "lucide-react";

function nomeDaEspecie(pet) {
   if (pet.especie === "outro") return pet.especie_outra;
   return especies.find((e) => e.valor === pet.especie)?.rotulo ?? pet.especie;
}

function TelaPost() {
   const navigate = useNavigate();
   const { state } = useLocation();
   const pet = state?.pet;
   const [h1, setH1] = useState(pet.nome || nomeDaEspecie(pet));
   return (
      <>
         <Header />
         <div id="tela-post-container">
            <BackButton />
            <div id="area-foto">
               {pet &&
                  pet.fotos != null &&
                  pet.fotos.length > 0 &&
                  pet.fotos.map((foto) => (
                     <img
                        key={foto.id}
                        src={foto.url}
                        alt={`Foto de ${pet.nome}`}
                        loading="lazy"
                     />
                  ))}
            </div>
            <div id="area-descricao">
               <h1>{h1}</h1>

               {pet.nome && <h3>{nomeDaEspecie(pet)}</h3>}

               {pet.tem_dono && pet.nome_dono && (
                  <h4>Dono(a): {pet.nome_dono}</h4>
               )}

               {pet.descricao && <p>Descrição: {pet.descricao}</p>}
            </div>
         </div>
         <div
            id="modal-chat-post"
            onClick={() => {
               navigate("/chatStub"); // é pra ser pra tela stub de chat
            }}
         >
            <MessageCircle size="2.5rem" />
            <h1>Entrar em contato</h1>
         </div>
      </>
   );
}

export default TelaPost;
