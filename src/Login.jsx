import Header from "./components/stateless/Header";
import "./styles/Login.css";

function Login() {
   return (
      <>
         <Header />
         <div id="body">
            <h1>Fazer Login</h1>
            <form action="http://127.0.0.1:3000/auth/login" method="post">
               <input type="email" placeholder="Email" />
               <input type="password" placeholder="Senha" />
               <input type="submit" value="Entrar" />
            </form>
         </div>
      </>
   );
}

export default Login;
