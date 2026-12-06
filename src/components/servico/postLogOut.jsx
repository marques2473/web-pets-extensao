import { getToken } from "./getSessionServico";

const postLogOut = async () => {
   const token = await getToken();
   if (!token) {
      console.log("Falha LogOut, sem token de seção")
      window.alert("Faça Login primeiro")
      return null;
   }

   console.log("log out, token:");
   console.log(token);

   try {
      const response = await fetch("http://127.0.0.1:3000/auth/logOut", {
         method: "POST",
         mode: "cors",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (!response.ok) {
         console.log("falha log out - response not ok");
         window.alert("falha log out - response not ok");
         return;
      }

      console.log("sucesso log out");
      console.log(data.message);
      window.alert(data.message);
   } catch (err) {
      console.log("#!#!#! ERRO");
      console.log(err);
      window.alert(err);
   }
};

export default postLogOut;
