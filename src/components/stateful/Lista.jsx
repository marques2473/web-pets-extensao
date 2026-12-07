import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listarPosts, especies } from "../servico/petsService";
import PetCard from "../stateless/PetCard";
import "../styles/Lista.css";

// Busca os posts no back-end e mostra um card para cada um.
// MeusPets: só os pets da pessoa logada (os que ela cadastrou)
// temDono: true / false para o filtro do header (omitir = todos)

function nomeDaEspecie(pet) {
   if (pet.especie === "outro") return pet.especie_outra ?? "";
   return (
      especies.find((e) => e.valor === pet.especie)?.rotulo ?? pet.especie ?? ""
   );
}

function ListaPets({ MeusPets = false, temDono, busca = "" }) {
   const [pets, setPets] = useState(null); // null = carregando
   const [erro, setErro] = useState("");

   useEffect(() => {
      let cancelado = false;
      setPets(null);
      setErro("");

      listarPosts({ temDono, meus: MeusPets })
         .then((posts) => {
            if (!cancelado) setPets(posts);
         })
         .catch((e) => {
            if (!cancelado) setErro(e.message);
         });

      return () => {
         cancelado = true;
      };
   }, [MeusPets, temDono]);

   if (erro) return <p className="lista-vazia">{erro}</p>;
   if (pets === null) return <p className="lista-vazia"></p>;

   if (pets.length === 0) {
      return (
         <p className="lista-vazia">
            Nenhum pet cadastrado ainda.{" "}
            <Link to="/cadastroPet">Cadastrar o primeiro</Link>
         </p>
      );
   }

   const termo = busca.trim().toLowerCase();

   const filtrados =
      termo === ""
         ? pets
         : pets.filter((pet) => {
              const campos = [
                 pet.nome,
                 pet.descricao,
                 pet.especie_outra,
                 pet.nome_dono,
                 nomeDaEspecie(pet),
              ];
              return campos.some((c) =>
                 (c ?? "").toString().toLowerCase().includes(termo),
              );
           });

   if (filtrados.length === 0) {
      return (
         <p className="lista-vazia">Nenhum pet encontrado para "{busca}".</p>
      );
   }

   return (
      <div className="lista-pets">
         {filtrados.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
         ))}
      </div>
   );
}

export default ListaPets;
