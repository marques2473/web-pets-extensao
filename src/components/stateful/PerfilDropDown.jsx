import { useState, useEffect } from "react";
import { getToken, getUser } from "../servico/getSessionServico";
import Foto from "../stateless/GetFotoPerfil";

function PfpDropDown(props) {
   const [avatarUrl, setAvatarUrl] = useState(localStorage.getItem("pfp"));
   const [display, setDisplay] = useState("none");

   async function getAvatar() {
      const usuario = await getUser();
      if (!usuario) {
         return;
      }
      try {
         const token = await getToken();
         if (!token) {
            localStorage.setItem("pfp", null);
            return;
         }
         const resp = await fetch(`http://127.0.0.1:3000/perfil`, {
            headers: { Authorization: `Bearer ${token}` },
         });
         if (!resp.ok) return;
         const data = await resp.json();
         if (data.avatarUrl) setAvatarUrl(data.avatarUrl);
         localStorage.setItem("pfp", data.avatarUrl);
      } catch (e) {
         console.log("Header Pfp: usuario não logado");
      }
   }

   useEffect(() => {
      getAvatar();
   }, []);

   function handleClick() {
      // getAvatar();
      if (display == "none") {
         setDisplay("block");
      } else {
         setDisplay("none");
      }
   }

   return (
      <div id="pfpButton">
         <div
            id="headerPfp"
            onClick={() => handleClick()}
            style={
               display == "block"
                  ? { outline: "2px solid var(--accent-border)" }
                  : {}
            }
         >
            <Foto foto={avatarUrl} />
         </div>
         <div id={display != "none" ? "pfpDropDown" : ""}>
            <div style={{ display: display }}>{props.children}</div>
         </div>
      </div>
   );
}

export default PfpDropDown;
