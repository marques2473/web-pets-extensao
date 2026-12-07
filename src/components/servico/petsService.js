import { getToken } from "./getSessionServico";

const API_URL = "http://127.0.0.1:3000";

export const especies = [
   { valor: "cachorro", rotulo: "Cachorro" },
   { valor: "gato", rotulo: "Gato" },
   { valor: "passaro", rotulo: "Pássaro" },
   { valor: "outro", rotulo: "Outro..." },
];

async function lerErro(resposta, padrao) {
   const corpo = await resposta.json().catch(() => ({}));
   return new Error(corpo.error ?? padrao);
}

export async function listarPosts({ temDono, meus = false } = {}) {
   const params = new URLSearchParams();
   if (temDono !== undefined) params.set("temDono", String(temDono));

   const headers = {};
   if (meus) {
      const token = await getToken();
      if (!token) return [];
      headers.Authorization = `Bearer ${token}`;
   }

   const rota = meus ? "meusPets" : "";
   const resposta = await fetch(`http://127.0.0.1:3000/pets/${rota}?${params}`, {
      headers,
   });
   if (!resposta.ok) throw await lerErro(resposta, "Erro ao listar os pets.");
   return resposta.json();
}

export async function criarPost({ dados, fotos }) {
   const token = await getToken();
   if (!token)
      throw new Error("Você precisa estar logado para cadastrar um pet.");

   const corpo = new FormData();
   Object.entries(dados).forEach(([campo, valor]) =>
      corpo.append(campo, String(valor)),
   );
   fotos.forEach((foto) => corpo.append("fotos", foto));

   const resposta = await fetch(`http://127.0.0.1:3000/pets/registrar`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: corpo,
   });
   if (!resposta.ok)
      throw await lerErro(resposta, "Não foi possível cadastrar o pet.");
   return resposta.json();
}
