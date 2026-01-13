import { useState } from "react";

const TablaMultiplicar = () => {
  const [numero, setNumero] = useState("");
  const [limite, setLimite] = useState("");

  return (
    <div>
      <h2>Tabla de multiplicar</h2>

      <input
        type="number"
        placeholder="Número"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
      />

      <input
        type="number"
        placeholder="Límite"
        value={limite}
        onChange={(e) => setLimite(e.target.value)}
      />

      <ul>
        {numero > 0 &&
          limite > 0 &&
          Array.from({ length: limite }, (_, i) => (
            <li key={i}>
              {numero} x {i + 1} = {numero * (i + 1)}
            </li>
          ))}
      </ul>
    </div>
  );
};

export default TablaMultiplicar;
