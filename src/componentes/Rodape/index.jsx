import "./Rodape.css";
import { LinkedinIcon, GithubIcon } from "lucide-react";

const Rodape = () => {
  return (
    <footer className="footer">
      <section>
        <ul className="redes-sociais">
          <li className="rede">
            <a className="link" href="https://github.com/laureanotks">
              <GithubIcon />
            </a>
          </li>
          <li className="rede">
            <a
              className="link"
              href="https://www.linkedin.com/in/pedro-laureano-856611239/"
            >
              <LinkedinIcon />
            </a>
          </li>
          <li className="rede">
            <a
              className="link"
              href="https://www.instagram.com/laureanotks/?next=%2F"
            >
              <img src="../assets/ig.png" alt="Instagram" />
            </a>
          </li>
        </ul>
      </section>
      <section>
        <img src="../assets/logo.png" alt="Logo" />
      </section>
      <section>
        <p>Desenvolvido por Alura/Pedro Laureano.</p>
      </section>
    </footer>
  );
};

export default Rodape;
