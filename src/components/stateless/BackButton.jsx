import { useNavigate } from "react-router-dom";
import "../styles/BackButton.css";
import { ChevronLeft } from "lucide-react";

function BackButton() {
   const navigate = useNavigate();
   
   return (
      <div
         id="back-button"
         onClick={() => {
            navigate(-1)
         }}
      >
         <ChevronLeft size={"2.5rem"} />
      </div>
   );
}

export default BackButton;
