import { ImageUp } from "lucide-react";

function EditarFoto({ editando, onClick }) {
   if (editando == true)
      return (
         <div className="editFotoContainer" onClick={onClick}>
            <div className="editFotoOverlay">
               <ImageUp
                  stroke="var(--bg)"
                  strokeWidth={"4px"}
                  className="editFotoIcon"
               />
               <ImageUp className="editFotoIcon" />
            </div>
         </div>
      );
   else return null;
}

export default EditarFoto;
