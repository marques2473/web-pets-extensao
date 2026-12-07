import { useState } from "react";
import HeaderPfp from "../stateful/HeaderProfileIcon";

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
            <HeaderPfp />
         </div>
         <div id={display != "none" ? "pfpDropDown" : ""}>
            <div style={{ display: display }}>{props.children}</div>
         </div>
      </div>
   );
}

export default PfpDropDown;
