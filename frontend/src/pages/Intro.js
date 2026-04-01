import { useLocation, useNavigate } from "react-router-dom";
import "./Intro.css";

export default function Intro() {
  const location = useLocation();
  const navigate = useNavigate();

  const { name, company } = location.state || {};

  return (
    <div className="container">
      <div className="card">
        <h1>Olá, {name || "visitante"}!</h1>

        <p>Bem-vindo ao meu currículo interativo.</p>

        {company && (
          <p>
            Feliz em saber que você é da <strong>{company}</strong>
          </p>
        )}


        <button onClick={() => navigate("/sobre")}>
          Começar
        </button>
      </div>
    </div>
  );
}