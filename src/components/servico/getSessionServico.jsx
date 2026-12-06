const getToken = async () => {
   const session = await getSession();
   if (session) return session.access_token;
};

const getUser = async () => {
   const session = await getSession();
   if (session) return session.user;
   else return null;
};

const getSession = async () => {
   try {
      const response = await fetch("http://127.0.0.1:3000/auth/getSession", {
         method: "GET",
         mode: "cors",
         headers: { "Content-Type": "application/json" },
      });

      const data = await response.json();

      if (!response.ok) {
         console.log("falha ao resgatar seção - response not ok");
         window.alert("falha ao resgatar seção - response not ok");
         return null;
      }

      if (data.data.session == null) {
         console.log("Não há seção, faça Login primeiro");
         // window.alert("Não há seção, faça Login primeiro");
         return null;
      }

      const session = data.data.session;

      console.log(session);
      console.log(data.message);
      return session;
   } catch (error) {
      console.log("#!#!#! ERRO em getSession");
      console.log(error);
      window.alert(error);
   }
};

export { getToken, getUser };

export default getSession;
