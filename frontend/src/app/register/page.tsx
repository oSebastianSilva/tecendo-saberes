"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../contexts/auth.context";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, birthdate, password }),
      });

      if (res.ok) {
        const data = await res.json();

        login(data.access_token);
        router.push("/");
      } else {
        const errorData = await res.json();
        alert(errorData.message || "Erro ao registrar usuário.");
      }
    } catch (error) {
      console.error("Erro no registro:", error);
      alert("Ocorreu um erro de conexão ao tentar registrar.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 pt-5">
      <form
        onSubmit={handleSubmit}
        className="p-5 rounded shadow"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <h2 className="text-center mb-4 fw-bold">
          <i className="bi bi-person-add me-2"></i>
          Criar Conta
        </h2>
        <hr />

        <div className="mb-2">
          <label htmlFor="name" className="form-label text-dark-emphasis">
            Nome
          </label>
          <input
            type="text"
            className="form-control border-secondary"
            placeholder="Seu nome de usuário"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-2">
          <label htmlFor="email" className="form-label text-dark-emphasis">
            Email
          </label>
          <input
            type="email"
            className="form-control border-secondary"
            placeholder="Endereço de email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-2">
          <label htmlFor="date" className="form-label text-dark-emphasis">
            Data de nascimento
          </label>
          <input
            type="date"
            className="form-control border-secondary"
            value={birthdate}
            placeholder="Data de nascimento"
            onChange={(e) => setBirthdate(e.target.value)}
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
            placeholder="Sua senha de 8 dígitos"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100 mb-3">
          REGISTRAR
        </button>

        <p className="text-center">
          Já possui uma conta?{" "}
          <Link href="/login" className="text-primary text-decoration-none">
            Faça login
          </Link>
        </p>
      </form>
    </div>
  );
}
