// Esse arquivo é pra fazer a comunicação com o backend

const API_URL = "http://127.0.0.1:3000"; // mesmo endereço usado no Login.jsx

// Lista predefinida de espécies (usada no formulário e nos cards).
// "outro" libera um campo de texto no formulário.
export const especies = [
  { valor: "cachorro", rotulo: "Cachorro" },
  { valor: "gato", rotulo: "Gato" },
  { valor: "outro", rotulo: "Outro" },
];

// o Login.jsx guarda o token com esta chave
const pegarToken = () => localStorage.getItem("token_secao");

async function lerErro(resposta, padrao) {
  const corpo = await resposta.json().catch(() => ({}));
  return new Error(corpo.error ?? padrao);
}

// temDono: true | false (filtro Com dono / Sem dono); omitir = todos
// meus: true => só os pets da pessoa logada
export async function listarPosts({ temDono, meus = false } = {}) {
  const params = new URLSearchParams();
  if (temDono !== undefined) params.set("temDono", String(temDono));

  const headers = {};
  if (meus) {
    const token = pegarToken();
    if (!token) return []; // sem login, não há "meus pets"
    headers.Authorization = `Bearer ${token}`;
  }

  const rota = meus ? "/pets/meus" : "/pets";
  const resposta = await fetch(`${API_URL}${rota}?${params}`, { headers });
  if (!resposta.ok) throw await lerErro(resposta, "Erro ao listar os pets.");
  return resposta.json();
}

export async function criarPost({ dados, fotos }) {
  const token = pegarToken();
  if (!token)
    throw new Error("Você precisa estar logado para cadastrar um pet.");

  // FormData leva texto e arquivos juntos. Não defina Content-Type:
  // o navegador faz isso sozinho.
  const corpo = new FormData();
  Object.entries(dados).forEach(([campo, valor]) =>
    corpo.append(campo, String(valor)),
  );
  fotos.forEach((foto) => corpo.append("fotos", foto));

  const resposta = await fetch(`${API_URL}/pets`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: corpo,
  });
  if (!resposta.ok)
    throw await lerErro(resposta, "Não foi possível cadastrar o pet.");
  return resposta.json();
}
