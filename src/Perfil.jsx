import { useState, useEffect } from "react";
import { getUser } from "./components/servico/getSessionServico";
import "./styles/Perfil.css";
import fotoPerfil from "./assets/fotoPerfil.jpg";
import Header from "./components/stateless/Header";
import { useNavigate } from "react-router-dom";

function PerfilUsuario() {
   const [user, setUser] = useState("");
   const navigate = useNavigate();

   useEffect(() => {
      async function setUsuario() {
         const usuario = await getUser();
         console.log(usuario);
         if (usuario == null) navigate("/");
         setUser(usuario);
      }
      setUsuario();
   }, []);

   const [usuario, setUsuario] = useState({
      nome: "Suzani Preta",
      email: "Suzani.Preta@email.com",
      foto: fotoPerfil,
   });
   const handleChange = () => {
      alert("Você clicou no botão de editar perfil.");
   };

   const petPost = [
      {
         id: 1,
         nome: "Cachorro",
         descricao: "Cachorro encontrado no parque",
         data: "2023-10-01",
         imagem:
            "https://images.unsplash.com/photo-1587300005605-6ee1c2a8b425?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
      },
      {
         id: 2,
         nome: "Gato",
         descricao: "Gato encontrado em rua",
         data: "2023-10-02",
         imagem:
            "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
      },
      {
         id: 3,
         nome: "Coelho",
         descricao: "Coelho encontrado em jardim",
         data: "2023-10-03",
         imagem:
            "https://images.unsplash.com/photo-1617196038821-5c9d1c5e4f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
      },
   ];

   return (
      <>
         <Header />
         <div className="pagina-perfil">
            <div className="perfil-usuario">
               <img
                  src={usuario.foto}
                  alt="Foto de Perfil"
                  className="foto-perfil"
               />
               <h2>{usuario.nome}</h2>
               <p>{user.email}</p>
               <button onClick={handleChange}>Editar Perfil</button>
            </div>

            <main className="pet-posts">
               <h2 className="titulo-secao">Animais Registrados</h2>
               <div className="pet-grid">
                  {petPost.map((pet) => (
                     <div key={pet.id} className="pet-card">
                        <img src={pet.imagem} alt={pet.nome} />
                        <h3>{pet.nome}</h3>
                        <p>{pet.descricao}</p>
                        <span className="data">Encontrado em: {pet.data}</span>
                     </div>
                  ))}
                  {/* adicionar novo post vai ser removido pq o header tem uma função assim */}
                  <div
                     className="pet-card add-post-card"
                     onClick={() =>
                        alert("Você clicou para adicionar um novo post.")
                     }
                  >
                     <span className="add-post-icon">+</span>
                     <p>Adicionar Novo Post</p>
                  </div>
               </div>
            </main>
         </div>
      </>
   );
}

export default PerfilUsuario;
