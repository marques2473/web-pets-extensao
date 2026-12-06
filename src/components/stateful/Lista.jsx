import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listarPosts } from "../servico/petsService";
import PetCard from "../stateless/PetCard";
import "../styles/Lista.css";

// Busca os posts no back-end e mostra um card para cada um.
// MeusPets: só os pets da pessoa logada (os que ela cadastrou)
// temDono: true / false para o filtro do header (omitir = todos)

function ListaPets({ MeusPets = false, temDono }) {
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
   if (pets === null) return <p className="lista-vazia">Carregando...</p>;

   if (pets.length === 0) {
      return (
         <p className="lista-vazia">
            Nenhum pet cadastrado ainda.{" "}
            <Link to="/cadastroPet">Cadastrar o primeiro</Link>
         </p>
      );
   }

   console.log("pets")
   console.log(pets)
   console.log("pets.length")
   console.log(pets.length)
   return (
      <div className="lista-pets">
         {pets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
         ))}
      </div>
   );
}

export default ListaPets;
