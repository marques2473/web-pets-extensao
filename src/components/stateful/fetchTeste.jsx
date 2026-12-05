import { useState, useEffect } from "react";

export default function teste() {
  const [dadosTeste, setDadosTeste] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:3000/")
      .then((response) => response.json())
      .then((data) => setDadosTeste(data));
  }, []);

  return <h1>{dadosTeste}</h1>;
}
