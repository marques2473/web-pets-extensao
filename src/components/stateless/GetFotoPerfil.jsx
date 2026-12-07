import { UserRound } from "lucide-react";

function Foto({ foto }) {
   if (foto && foto !== "null") {
      return <img className="foto" src={foto} alt="Foto de Perfil" />;
   } else
      return (
         <div className="img">
            <UserRound id="placeholderPfp" />
         </div>
      );
}

export default Foto;
