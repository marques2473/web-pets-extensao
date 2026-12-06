import { especies } from "../servico/petsService";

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
   return (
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

         <div className="pet-selos">
            <span className={`pet-selo pet-situacao-${pet.situacao}`}>
               {SITUACOES[pet.situacao] ?? pet.situacao}
            </span>
            <span className="pet-selo">
               {pet.tem_dono ? "Com dono" : "Sem dono"}
            </span>
         </div>

         <h2>{pet.nome}</h2>
         <p className="pet-especie">{nomeDaEspecie(pet)}</p>
         {pet.tem_dono && pet.nome_dono && (
            <p className="pet-especie">Dono: {pet.nome_dono}</p>
         )}
         {pet.descricao && <p>{pet.descricao}</p>}
      </article>
   );
}

export default PetCard;