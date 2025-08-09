// Login.jsx
import React, { useState } from "react";
import "./index.css";

function Login({ onLogin, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister) {
      localStorage.setItem("userEmail", email);
      localStorage.setItem("userPassword", password);
      alert("Аккаунт создан! Теперь войдите.");
      setIsRegister(false);
    } else {
      const savedEmail = localStorage.getItem("userEmail");
      const savedPassword = localStorage.getItem("userPassword");

      if (email === savedEmail && password === savedPassword) {
        alert("Вход успешный!");
        onLogin(email);
        onClose();
      } else {
        alert("Неверный логин или пароль!");
      }
    }
  };

  return (
    <div className="login-modal">
      <div className="login-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>{isRegister ? "Регистрация" : "Вход"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">
            {isRegister ? "Зарегистрироваться" : "Войти"}
          </button>
        </form>
        <p>
          {isRegister ? "Уже есть аккаунт?" : "Нет аккаунта?"}{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Войти" : "Зарегистрироваться"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;
