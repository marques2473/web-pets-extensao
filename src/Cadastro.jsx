import Header from "./components/stateless/Header";
import "./styles/Login.css";

function Cadastro() {
   return (
      <>
         <Header />
         <div id="body">
            <h1>Fazer Cadastro</h1>
            <form action="http://127.0.0.1:3000/auth/register" method="post">
               <input type="email" id="email" name="email" placeholder="Email" />
               <input type="password" id="password" name="password" placeholder="Senha" />
               <input type="submit" value="Cadastrar" />
            </form>
         </div>
      </>
   );
}

export default Cadastro;
