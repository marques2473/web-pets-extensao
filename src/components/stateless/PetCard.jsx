import { especies } from "../servico/petsService";
import { useNavigate } from "react-router-dom";

const SITUACOES = {
   perdido: "Perdido",
   encontrado: "Encontrado",
   adocao: "Para adoção",
};

function nomeDaEspecie(pet) {
   if (pet.especie === "outro") return pet.especie_outra;
   return especies.find((e) => e.valor === pet.especie)?.rotulo ?? pet.especie;
}

function PetCard({ pet }) {
   const navigate = useNavigate();
   return (
      <div
         id="pet-card-container"
         onClick={() => {
            navigate("/telaPost", { state: { pet: pet } });
         }}
      >
         <article className="pet-card">
            {pet.fotos != null && pet.fotos.length > 0 && (
               <div className="pet-fotos">
                  {pet.fotos.map((foto) => (
                     <img
                        key={foto.id}
                        src={foto.url}
                        alt={`Foto de ${pet.nome}`}
                        loading="lazy"
                     />
                  ))}
               </div>
            )}

            <h2>{pet.nome}</h2>

            <p className="pet-especie">{nomeDaEspecie(pet)}</p>

            {pet.tem_dono && pet.nome_dono && (
               <p className="pet-especie" id="dono">
                  Dono: {pet.nome_dono}
               </p>
            )}

            {pet.descricao && <p id="descricao">{pet.descricao}</p>}

            <div className="pet-selos">
               <span className={`pet-selo pet-situacao-${pet.situacao}`}>
                  {SITUACOES[pet.situacao] ?? pet.situacao}
               </span>
               {pet.tem_dono && SITUACOES[pet.situacao] != "Perdido" ? (
                  <span className="pet-selo">"Com dono"</span>
               ) : null}
            </div>
         </article>
      </div>
   );
}

export default PetCard;
