import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, getToken } from "./components/servico/getSessionServico";
import "./styles/Perfil.css";
import fotoPerfil from "./assets/fotoPerfil.jpg";
import Header from "./components/stateless/Header";
import EditarFoto from "./components/stateless/PerfilEditarFoto";
import Foto from "./components/stateless/PerfilGetFoto";

const serverURL = "http://127.0.0.1:3000";

function PerfilUsuario() {
   const [user, setUser] = useState(null);
   const [username, setUsername] = useState("Usuário");
   const [avatarUrl, setAvatarUrl] = useState(null);
   const [editandoPerfil, setEditandoPerfil] = useState(false);
   const [btnEditarPerfilStr, setBtnEditarPerfilStr] =
      useState("Editar Perfil");

   const [enviandoFoto, setEnviandoFoto] = useState(false);
   const [erro, setErro] = useState("");
   const inputFotoRef = useRef(null);

   const navigate = useNavigate();

   useEffect(() => {
      async function carregarPag() {
         const usuario = await getUser();

         if (!usuario) {
            navigate("/");
            return;
         }

         setUser(usuario);
         setUsername(usuario.user_metadata?.username ?? "Usuário");

         try {
            const token = await getToken();
            if (!token) return;
            const resp = await fetch(`http://127.0.0.1:3000/perfil`, {
               headers: { Authorization: `Bearer ${token}` },
            });
            if (!resp.ok) return;
            const data = await resp.json();
            if (data.avatarUrl) setAvatarUrl(data.avatarUrl);
         } catch (e) {
            console.log("erro ao buscar perfil", e);
         }
      }
      carregarPag();
   }, [navigate]);

   async function enviarFoto(file) {
      setErro("");
      setEnviandoFoto(true);
      try {
         const token = await getToken();
         if (!token) throw new Error("Sessão expirada. Faça login novamente.");

         const corpo = new FormData();
         corpo.append("foto", file);

         const resp = await fetch(`http://127.0.0.1:3000/perfil/uploadFoto`, {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
            body: corpo,
         });

         const data = await resp.json().catch(() => ({}));
         if (!resp.ok) throw new Error(data.error || "Erro ao enviar foto.");

         setAvatarUrl(data.avatarUrl);
      } catch (e) {
         setErro(e.message);
      } finally {
         setEnviandoFoto(false);
      }
   }

   function handleArquivoChange(event) {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      if (!file.type.startsWith("image/")) {
         setErro("Envie um arquivo de imagem.");
         return;
      }
      enviarFoto(file);
   }

   const handleEditProfile = () => {
      if (!editandoPerfil) {
         setEditandoPerfil(true);
         setBtnEditarPerfilStr("Salvar Mudanças");
      } else {
         setEditandoPerfil(false);
         setBtnEditarPerfilStr("Editar Perfil");
      }
   };

   return (
      <>
         <Header />

         {/* Hidden file input — triggered by EditarFoto when in edit mode */}
         <input
            ref={inputFotoRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleArquivoChange}
         />

         <div className="pagina-perfil">
            <div className="perfil-usuario">
               <div className="foto-perfil-container">
                  {/* fallback to bundled default when no avatar is saved */}
                  <Foto foto={avatarUrl || fotoPerfil} />
                  <EditarFoto
                     editando={editandoPerfil}
                     onClick={() => {
                        if (enviandoFoto) return;
                        if (!editandoPerfil) {
                           setErro(
                              "Clique em 'Editar Perfil' para trocar a foto.",
                           );
                           return;
                        }
                        inputFotoRef.current?.click();
                     }}
                  />
               </div>
               <h2>{username}</h2>
               <p>{user?.email}</p>
               <button
                  className={editandoPerfil ? "btnEditando" : ""}
                  onClick={handleEditProfile}
               >
                  {btnEditarPerfilStr}
               </button>
               {enviandoFoto && <p>Enviando foto…</p>}
               {erro && <p className="aviso aviso-erro">{erro}</p>}
            </div>

            <main className="pet-posts">
               <h2 className="titulo-secao">Animais Registrados</h2>
            </main>
         </div>
      </>
   );
}

export default PerfilUsuario;
