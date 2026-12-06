import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "./Supabase";
import { listarPosts } from "./Pets";
import PetCard from "./PetCard";
import "./styles/ListaPets.css";

//Busca os posts no Supabase e mostra um card para cada um.
// - apenasMeus: só os pets da pessoa logada (perfil)
// - temDono:    true | false para o filtro do header (omitir = todos)

function ListaPets({ MeusPets = false, temDono }) {
   const [pets, setPets] = useState(null); // null = carregando
   const [erro, setErro] = useState("");

   useEffect(() => {
      let cancelado = false;

      async function carregar() {
         try {
            let userId;
            if (MeusPets) {
               const { data } = await supabase.auth.getUser();
               userId = data?.user?.id;
               if (!userId) {
                  if (!cancelado) setPets([]);
                  return;
               }
            }
            const posts = await listarPosts({ temDono, userId });
            if (!cancelado) setPets(posts);
         } catch {
            if (!cancelado) setErro("Não foi possível carregar os pets.");
         }
      }

      carregar();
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
            <Link to="/cadastro-pet">Cadastrar o primeiro</Link>
         </p>
      );
   }

   return (
      <div className="lista-pets">
         {pets.map((pet) => (
            <PetCard key={pet.id} pet={pet} />
         ))}
      </div>
   );
}

export default ListaPets;