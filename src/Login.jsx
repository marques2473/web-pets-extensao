import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "./components/stateless/Header";
import "./styles/Login.css";

function Login() {
   const [carregando, setCarregando] = useState(false);
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const navigate = useNavigate();

   // handleLogin é um "semi" controlador, que basicamente faz uma chamada ao back-end com o email e a senha q a pessoa colocou,
   // e pega os dados retornados do back-end e salva eles pra poder usar o token
   // nota: o token será usado no middleware de todas as outras chamadas ao back-end que não forem login ou cadastro
   const handleLogin = async (e) => {
      try {
         const response = await fetch("http://127.0.0.1:3000/auth/login", {
            method: "POST",
            mode: "cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
         });

         const data = await response.json();

         if (!response.ok) {
            console.log("falha no login !!1! - response not ok");
            window.alert(JSON.stringify(data));
            return;
         }

         localStorage.setItem("token_secao", data.token);
         localStorage.setItem("user", JSON.stringify(data.user));

         console.log("token:");
         console.log(data.token);
         console.log("user:");
         console.log(JSON.stringify(data.user));

         window.alert(data.message);
         navigate("/");
      } catch (err) {
         console.log("#!#!#! ERRO");
         console.log(JSON.stringify({ email, password }));
         console.log({ email, password });
         console.log(err);
         window.alert(err);
      }
   };

   const handleLoginButton = async () => {
      setCarregando(true);
      await handleLogin();
      setCarregando(false);
   };

   return (
      <>
         <Header />
         <div id="body">
            <h1>Fazer Login</h1>
            <form action={handleLoginButton}>
               <input
                  id="email"
                  name="email"
                  placeholder="Email ou nome de usuário"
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
                  // class={carregando ? "botaoCarregando" : ""} // altera mouse enquanto ele carrega, n funciona
               />
            </form>
         </div>
      </>
   );
}

export default Login;
