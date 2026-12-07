import { UserRound } from "lucide-react";

function Foto({ foto, id }) {
   if (foto && foto !== "null") {
      return <img className="foto" src={foto} alt="Foto de Perfil" />;
   } else
      return (
         <div className="img">
            <UserRound id={id || "icon"} />
         </div>
      );
}

export default Foto;
