import Header from "./components/stateful/Header";
import "./styles/Login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import BackButton from "./components/stateless/BackButton";

function Cadastro() {
   const [botaoCarregando, setBotaoCarregando] = useState(false);
   const [username, setUsername] = useState("");
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const navigate = useNavigate();

   // notas sobre o handle abaixo em Login.jsx
   const handleCadastro = async (e) => {
      try {
         const response = await fetch("http://127.0.0.1:3000/auth/register", {
            method: "POST",
            mode: "cors", // necessário pra fazer a comunicação por portas diferentes (front: 5173, back: 3000). CORS é implementado no back-end (index.js).
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, email, password }),
         });

         const data = await response.json();

         if (!response.ok) {
            console.log("falha no cadastro !!1! - response not ok");
            window.alert(JSON.stringify(data));
            return;
         }

         localStorage.setItem("token_secao", data.token);
         localStorage.setItem("user", JSON.stringify(data.user));

         console.log("token:");
         console.log(data.token);
         console.log("user:");
         console.log(JSON.stringify(data.user));

         setBotaoCarregando(false);
         window.alert(data.message);
         navigate("/");
      } catch (err) {
         console.log("#!#!#! ERRO");
         console.log(JSON.stringify({ email, password }));
         console.log({ email, password });
         console.log(err);
         setBotaoCarregando(false);
         window.alert(err);
      }
   };

   const handleCadastroButton = () => {
      setBotaoCarregando(true);
      handleCadastro();
   };

   return (
      <>
         <Header />
         <div id="body">
            <BackButton />

            <h1>Fazer Cadastro</h1>

            <form action={handleCadastroButton}>
               <input
                  type="username"
                  id="username"
                  name="username"
                  placeholder="Nome de usuário único"
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  required
               />
               <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  required
               />
               <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Senha"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  required
               />
               <input
                  type="submit"
                  value="Entrar"
                  style={{ cursor: botaoCarregando ? "wait" : "pointer" }}
               />
            </form>
         </div>
      </>
   );
}

export default Cadastro;
