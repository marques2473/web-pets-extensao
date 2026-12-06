import { useState } from "react";
import { getUser } from "../servico/getSessionServico";
import HeaderPfp from "../stateful/HeaderProfileIcon";
import "../styles/ProfileDropDown.css";

function PfpDropDown(props) {
   const [display, setDisplay] = useState("none");
   function handleClick() {
      if (display == "none") {
         setDisplay("block");
      } else {
         setDisplay("none");
      }
   }
   return (
      <button id="pfpButton">
         <div id="headerPfp" onClick={() => handleClick()}>
            <HeaderPfp />
         </div>
         <div id={display != "none" ? "pfpDropDown" : ""}>
            <div style={{ display: display }}>{props.children}</div>
         </div>
      </button>
   );
}

export default PfpDropDown;
