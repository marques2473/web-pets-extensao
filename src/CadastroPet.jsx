import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./components/stateless/Header";
import { criarPost, especies } from "./components/servico/petsService";
import "./styles/Login.css";
import "./styles/CadastroPet.css";

const fotos_max = 5;
const tamanho_max = 5; //5 mB
const foto_valida = ["image/jpeg", "image/png", "image/webp"];

const categorias = {
   situacao: "",
   nome: "",
   especie: "",
   especieOutra: "",
   descricao: "",
   temDono: false,
   nomeDono: "",
};

function CadastroPet() {
   const navigate = useNavigate();
   const [form, setForm] = useState(categorias);
   const [fotos, setFotos] = useState([]);
   const [previews, setPreviews] = useState([]);
   const [erro, setErro] = useState("");
   const [enviando, setEnviando] = useState(false);

   // miniaturas das fotos escolhidas (e limpeza da memória quando mudam)
   useEffect(() => {
      const urls = fotos.map((foto) => URL.createObjectURL(foto));
      setPreviews(urls);
      return () => urls.forEach((url) => URL.revokeObjectURL(url));
   }, [fotos]);

   function handleChange(event) {
      const { name, value, type, checked } = event.target;
      setForm((atual) => ({
         ...atual,
         [name]: type === "checkbox" ? checked : value,
      }));
   }

   function handleFotos(event) {
      const escolhidas = [...event.target.files];
      event.target.value = ""; // permite escolher o mesmo arquivo de novo

      const validas = escolhidas.filter(
         (f) => foto_valida.includes(f.type) && f.size <= tamanho_max * 1024 * 1024,
      );
      const total = [...fotos, ...validas].slice(0, fotos_max);

      if (validas.length < escolhidas.length) {
         setErro(`Só são aceitas fotos JPG, PNG ou WEBP de até ${tamanho_max} MB.`);
      } else if (fotos.length + validas.length > fotos_max) {
         setErro(`Você pode enviar no máximo ${fotos_max} fotos.`);
      } else {
         setErro("");
      }
      setFotos(total);
   }

   function removerFoto(indice) {
      setFotos((atual) => atual.filter((_, i) => i !== indice));
   }

   async function handleSubmit(event) {
      event.preventDefault();
      setEnviando(true);
      setErro("");

      try {
         await criarPost({ dados: form, fotos });
         navigate("/perfil");
      } catch (e) {
         setErro(e.message || "Não foi possível cadastrar o pet.");
         setEnviando(false);
      }
   }

   return (
      <>
         <Header />
         <div id="body" className="pet-page">
            <h1>Cadastrar pet</h1>

            {erro && (
               <p className="aviso aviso-erro" role="alert">
                  {erro}
               </p>
            )}

            <form className="pet-form" onSubmit={handleSubmit}>
               <div className="linha">
                  <div className="campo">
                     <label htmlFor="nome">Nome</label>
                     <input
                        id="nome"
                        name="nome"
                        type="text"
                        value={form.nome}
                        onChange={handleChange}
                        required
                     />
                  </div>

                  <div className="campo">
                     <label htmlFor="especie">Espécie</label>
                     <select
                        id="especie"
                        name="especie"
                        value={form.especie}
                        onChange={handleChange}
                        required
                     >
                        <option value="" disabled>
                           Selecione
                        </option>
                        {especies.map((e) => (
                           <option key={e.valor} value={e.valor}>
                              {e.rotulo}
                           </option>
                        ))}
                     </select>
                  </div>
               </div>

               {form.especie === "outro" && (
                  <div className="campo">
                     <label htmlFor="especieOutra">Qual espécie?</label>
                     <input
                        id="especieOutra"
                        name="especieOutra"
                        type="text"
                        value={form.especieOutra}
                        onChange={handleChange}
                        required
                     />
                  </div>
               )}

               <div className="campo">
                  <label htmlFor="situacao">Status</label>
                  <select
                     id="situacao"
                     name="situacao"
                     value={form.situacao}
                     onChange={handleChange}
                     required
                  >
                     <option value="" disabled>
                        Selecione
                     </option>
                     <option value="perdido">Perdi meu pet</option>
                     <option value="encontrado">Encontrei um pet</option>
                     <option value="adocao">Disponível para adoção</option>
                  </select>
               </div>

               <div className="campo">
                  <label htmlFor="descricao">Descrição</label>
                  <textarea
                     id="descricao"
                     name="descricao"
                     rows="4"
                     placeholder="Cor, marcas, coleira, onde foi visto..."
                     value={form.descricao}
                     onChange={handleChange}
                  />
               </div>

               <label className="check">
                  <input
                     type="checkbox"
                     name="temDono"
                     checked={form.temDono}
                     onChange={handleChange}
                  />
                  Este pet tem dono
               </label>

               {form.temDono && (
                  <div className="campo">
                     <label htmlFor="nomeDono">Nome do dono</label>
                     <input
                        id="nomeDono"
                        name="nomeDono"
                        type="text"
                        value={form.nomeDono}
                        onChange={handleChange}
                     />
                  </div>
               )}

               <div className="campo">
                  <label htmlFor="fotos">
                     Fotos (até {fotos_max}, JPG, PNG ou WEBP, {tamanho_max} MB cada)
                  </label>
                  <input
                     id="fotos"
                     type="file"
                     accept={foto_valida.join(",")}
                     multiple
                     onChange={handleFotos}
                     disabled={fotos.length >= fotos_max}
                  />
               </div>

               {previews.length > 0 && (
                  <ul className="previews">
                     {previews.map((url, i) => (
                        <li key={url}>
                           <img src={url} alt={`Foto ${i + 1} escolhida`} />
                           <button
                              type="button"
                              onClick={() => removerFoto(i)}
                              aria-label={`Remover foto ${i + 1}`}
                           >
                              Remover
                           </button>
                        </li>
                     ))}
                  </ul>
               )}

               <input
                  type="submit"
                  value={enviando ? "Enviando..." : "Cadastrar pet"}
                  disabled={enviando}
               />
            </form>
         </div>
      </>
   );
}

export default CadastroPet;