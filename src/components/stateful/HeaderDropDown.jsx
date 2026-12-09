import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getToken, getUser } from "../servico/getSessionServico";
import Foto from "../stateless/GetPfp";

function PfpDropDown(props) {
   const [avatarUrl, setAvatarUrl] = useState(localStorage.getItem("pfp"));
   const [display, setDisplay] = useState("none");
   const { pathname } = useLocation();

   const clearPfp = () => {
      localStorage.setItem("pfp", null);
      setAvatarUrl(null);
   };

   async function getAvatar() {
      const usuario = await getUser();
      if (!usuario) return clearPfp();
      try {
         const token = await getToken();
         if (!token) return clearPfp();
         const resp = await fetch(`http://127.0.0.1:3000/perfil`, {
            headers: { Authorization: `Bearer ${token}` },
         });
         if (!resp.ok) return clearPfp();
         const data = await resp.json();
         setAvatarUrl(data.avatarUrl ?? null);
         localStorage.setItem("pfp", data.avatarUrl ?? null);
      } catch (e) {
         console.log("Header Pfp: usuario não logado");
      }
   }

   useEffect(() => {
      getAvatar();
      // }, [pathname, props.loggedIn]); // teste
   }, [props.loggedIn]);

   function handleClick() {
      if (display == "none") {
         setDisplay("block");
      } else {
         setDisplay("none");
      }
   }

   return (
      <div>
         <div
            id="drop-down-button"
            onClick={() => handleClick()}
            style={
               display == "block"
                  ? { outline: "2px solid var(--accent-border)" }
                  : {}
            }
         >
            <Foto foto={avatarUrl} />
         </div>
         <div id={display != "none" ? "drop-down-box" : ""}>
            <div style={{ display: display }} onClick={() => handleClick()}>
               {props.children}
            </div>
         </div>
      </div>
   );
}

export default PfpDropDown;
