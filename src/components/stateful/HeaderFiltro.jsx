import { useState } from "react";
import { Funnel } from "lucide-react";

function Filtro(props) {
   const [display, setDisplay] = useState("none");

   function handleClick() {
      if (display == "none") {
         setDisplay("block");
      } else {
         setDisplay("none");
      }
   }

   return (
      <div id="filtro">
         <div
            id="filtro"
            onClick={() => handleClick()}
            style={display == "block" ? { color: "var(--accent)" } : {}}
         >
            <Funnel />
         </div>
         <div id={display != "none" ? "drop-down-box" : ""}>
            <div style={{ display: display }}>{props.children}</div>
         </div>
      </div>
   );
}

export default Filtro;
