import Colaborador from "../Colaborador";
import "./Time.css";

function Times(props) {
  const corPrimaria = props.corPrimaria
  
  return props.colaboradores.length > 0 ? (
    <section className="time" style={{ backgroundColor: props.corSecundaria }}>
      <h3 style={{ borderColor: corPrimaria }}>{props.nome}</h3>

      <div className="colaboradores">
        {props.colaboradores.map((colaborador) => (
          <Colaborador
            key={colaborador.nome}
            nome={colaborador.nome}
            cargo={colaborador.cargo}
            imagem={colaborador.imagem}
            corPrimaria={corPrimaria}
          />
        ))}
      </div>
    </section>
  ) : (
    ""
  );
}

export default Times;
