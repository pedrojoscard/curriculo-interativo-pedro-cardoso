import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import "./Welcome.css";

export default function Welcome() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const validateName = (value) => {
    const regex = /^[A-Za-zÀ-ÿ]+(\s[A-Za-zÀ-ÿ]+)+$/;

    if (!regex.test(value)) return false;

    const invalidPatterns = ["aaa", "bbb", "ccc", "asdf", "qwerty"];
    return !invalidPatterns.some((p) =>
      value.toLowerCase().includes(p)
    );
  };

  const handleSubmit = () => {
  if (!validateName(name)) {
    setError("Digite um nome válido (nome e sobrenome)");
    return;
  }

  setError("");

  navigate("/intro", {
    state: {
      name,
      company,
      contact,
    },
  });
};

  return (
    <div className="container">
      <div className="card">
        <h1>Olá, seja bem-vindo</h1>
        <p>Esse é o meu currículo interativo</p>
        <p>Posso saber quem é você e de onde veio?</p>

        <input
          type="text"
          placeholder="Seu nome e sobrenome*"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Empresa (opcional)"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Contato - telefone / e-mail (opcional)"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />

        {error && <span className="error">{error}</span>}

        <button onClick={handleSubmit}>Entrar</button>
      </div>
    </div>
  );
}