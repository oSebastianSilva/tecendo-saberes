"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    setIsError(false);

    try {
      const response = await fetch(
        "http://localhost:4000/password-reset/request",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Ocorreu um erro ao processar a solicitação."
        );
      }

      setMessage(data.message);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      setMessage(errorMessage);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 pt-5">
      <div>
        <div className="shadow border-0">
          <div className="p-5">
            <h2 className="text-danger text-center mb-4">
              <i className="bi bi-person-lock me-2"></i>Recuperar Senha
            </h2>
            <hr />
            <p className="text-center text-muted mb-1">
              Digite seu e-mail abaixo. Se ele estiver cadastrado em nosso
              sistema, uma notificação será enviada a um administrador.
            </p>
            <p className="text-muted fst-italic">
              <i className="bi bi-info-circle me-1"></i>
              Você poderá alterar a sua nova senha na opção{" "}
              <strong>Minha Conta</strong>.
            </p>

            {!message ? (
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Seu email de cadastro
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-danger w-100 mt-3"
                  disabled={isLoading}
                >
                  {isLoading ? "Enviando..." : "Solicitar Reset"}
                </button>
              </form>
            ) : (
              <div
                className={`alert ${
                  isError ? "alert-danger" : "alert-success"
                }`}
              >
                {message}
              </div>
            )}

            <div className="text-center mt-4">
              <Link href="/login" className="text-decoration-none">
                <i className="bi bi-arrow-left-square me-2"></i>
                Voltar para a página de Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
