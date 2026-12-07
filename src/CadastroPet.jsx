import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./components/stateful/Header";
import { criarPost, especies } from "./components/servico/petsService";
import "./styles/Login.css";
import "./styles/CadastroPet.css";
import BackButton from "./components/stateless/BackButton";

const fotos_max = 5;
const tamanho_max = 5; //5 mB
const foto_valida = ["image/jpeg", "image/png", "image/webp"];

// Keys are the actual `posts` column names (snake_case).
// `temNome` is intentionally the only camelCase key: it is UI-only and
// stripped before sending.
const categorias = {
   situacao: "encontrado",
   temNome: false,
   nome: "",
   especie: "",
   especie_outra: "", // trocado de especieOutra pra especie_outra pra seguir a padronização de nome de tabela
   descricao: "",
   tem_dono: false, // trocado tb
   nome_dono: "", // trocado tb
};

function CadastroPet() {
   const navigate = useNavigate();
   const [form, setForm] = useState(categorias);
   const [fotos, setFotos] = useState([]);
   const [previews, setPreviews] = useState([]);
   const [erro, setErro] = useState("");
   const [enviando, setEnviando] = useState(false);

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
      event.target.value = "";

      const validas = escolhidas.filter(
         (f) =>
            foto_valida.includes(f.type) && f.size <= tamanho_max * 1024 * 1024,
      );
      const total = [...fotos, ...validas].slice(0, fotos_max);

      if (validas.length < escolhidas.length) {
         setErro(`Apenas fotos JPG, PNG e WEBP de até ${tamanho_max} MB`);
      } else if (fotos.length + validas.length > fotos_max) {
         setErro(`Só pode enviar no máximo ${fotos_max} fotos`);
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
         const dados = { ...form };
         delete dados.temNome; // serve só pra ui
         if (dados.especie !== "outro") delete dados.especie_outra;
         if (!dados.tem_dono) delete dados.nome_dono; // deleta pra chegar "literalmente nulo", pq se chegar "null" dá erro
         if (!dados.descricao) delete dados.descricao;
         if (dados.especie === "outro" && !dados.especie_outra?.trim()) {
            throw new Error("Informe qual é a espécie");
         }

         await criarPost({ dados, fotos });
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
            <BackButton />
            <h1>Cadastrar pet</h1>

            {erro && (
               <p className="aviso aviso-erro" role="alert">
                  {erro}
               </p>
            )}

            <form className="pet-form" onSubmit={handleSubmit}>
               <label className="check">
                  <input
                     type="checkbox"
                     name="temNome"
                     checked={form.temNome}
                     onChange={handleChange}
                  />
                  Este pet tem nome
               </label>

               <div className="linha">
                  {form.temNome && (
                     <div className="campo">
                        {/* id/htmlFor fixed: was "nomeDono" (copy-paste) */}
                        <label htmlFor="nome">Nome do pet</label>
                        <input
                           id="nome"
                           name="nome"
                           type="text"
                           value={form.nome}
                           onChange={handleChange}
                        />
                     </div>
                  )}

                  <div className="campo">
                     <label htmlFor="especie">Espécie</label>
                     <select
                        id="especie"
                        name="especie"
                        value={form.especie}
                        onChange={handleChange}
                        required
                     >
                        <option value="" hidden>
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

               <label className="check">
                  <input
                     type="checkbox"
                     name="tem_dono"
                     checked={form.tem_dono}
                     onChange={handleChange}
                  />
                  Este pet tem dono
               </label>

               <div className="linha">
                  {form.tem_dono && (
                     <div className="campo">
                        <label htmlFor="nome_dono">Nome do dono</label>
                        <input
                           id="nome_dono"
                           name="nome_dono"
                           type="text"
                           value={form.nome_dono}
                           onChange={handleChange}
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
                        <option value="" hidden>
                           Selecione
                        </option>
                        <option value="perdido">Perdi meu pet</option>
                        <option value="encontrado">
                           Encontrei o pet de alguém
                        </option>
                        <option value="adocao">Disponível para adoção</option>
                     </select>
                  </div>
               </div>

               {form.especie === "outro" && (
                  <div className="campo">
                     <label htmlFor="especie_outra">Qual espécie?</label>
                     <input
                        id="especie_outra"
                        name="especie_outra"
                        type="text"
                        value={form.especie_outra}
                        onChange={handleChange}
                        required
                     />
                  </div>
               )}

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

               <div className="campo">
                  <label htmlFor="fotos">
                     Fotos (até {fotos_max}, JPG, PNG ou WEBP, {tamanho_max} MB
                     cada)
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
