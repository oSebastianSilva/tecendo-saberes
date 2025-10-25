"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../contexts/auth.context";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();

        const token = data.access_token;

        await login(token);
        router.push("/");
      } else {
        const errorData = await res.json();
        alert(
          errorData.message ||
            "Erro ao fazer login. Verifique suas credenciais."
        );
      }
    } catch (error) {
      console.error("Erro na requisição de login:", error);
      alert("Ocorreu um erro ao tentar conectar com o servidor.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 pt-5">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-5 rounded shadow"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <h3 className="mb-4 text-center fw-bold">
          <i className="bi bi-person-lock me-2"></i>
          Fazer Login
        </h3>
        <hr />

        <div className="mb-2">
          <label htmlFor="email" className="form-label text-dark-emphasis">
            Email
          </label>
          <input
            type="email"
            className="form-control border-secondary"
            id="email"
            placeholder="Endereço de email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="form-label text-dark-emphasis">
            Senha
          </label>
          <input
            type="password"
            className="form-control border-secondary"
            id="password"
            placeholder="Sua senha de 8 dígitos"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100 mb-3">
          ENTRAR
        </button>

        <div className="d-flex justify-content-end align-items-center mb-4">
          <Link
            href="/forgot-password"
            className="text-decoration-none text-primary"
          >
            <i className="bi bi-exclamation-circle me-1"></i>
            Esqueci a senha
          </Link>
        </div>

        <p className="text-center mb-2">
          Não está registrado?{" "}
          <Link href="/register" className="text-primary text-decoration-none">
            Cadastre-se
          </Link>
        </p>
      </form>
    </div>
  );
}
