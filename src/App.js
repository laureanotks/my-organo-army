import { useState } from "react";
import Banner from "./componentes/Banner";
import Form from "./componentes/Form";
import Times from "./componentes/Times";
import Rodape from "./componentes/Rodape";

function App() {
  const times = [
    {
      nome: "Alfa",
      corPrimaria: "#ca2310ff",
      corSecundaria: "#F2F2F2",
    },
    {
      nome: "Bravo",
      corPrimaria: "#00538aff",
      corSecundaria: "#ffffffff",
    },
    {
      nome: "Delta",
      corPrimaria: "#c8a000ff",
      corSecundaria: "#F2F2F2",
    },
    {
      nome: "Echo",
      corPrimaria: "#00943eff",
      corSecundaria: "ffffffff",
    },
  ];

  const [colaboradores, setColaboradores] = useState([]);

  const aoNovoColaboradorAdicionado = (colaborador) => {
    console.log(colaborador);
    setColaboradores([...colaboradores, colaborador]);
  };

  return (
    <div className="App">
      <Banner />
      <Form
        times={times.map((time) => time.nome)}
        aoNovoColaboradorCadastrado={aoNovoColaboradorAdicionado}
      />
      {times.map((time) => (
        <Times
          key={time.nome}
          nome={time.nome}
          corPrimaria={time.corPrimaria}
          corSecundaria={time.corSecundaria}
          colaboradores={colaboradores.filter(
            (colaborador) => colaborador.time === time.nome
          )}
        />
      ))}
      <Rodape />
    </div>
  );
}

export default App;
