"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { FormEvent, useCallback, useEffect, useState } from "react";

interface UserProfile {
  name: string;
  email: string;
}

export default function ProfilePage() {
  const { userRole, updateUsername } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UserProfile>({
    name: "",
    email: "",
  });

  const [originalData, setOriginalData] = useState<UserProfile>({
    name: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [passwordData, setPasswordData] = useState({ newPassword: "" });
  const [error, setError] = useState<string | null>(null);
  const getErrorMessage = async (response: Response) => {
    try {
      const errorData = await response.json();

      const message = Array.isArray(errorData.message)
        ? errorData.message.join(", ")
        : errorData.message;

      return message || "Ocorreu um erro desconhecido.";
    } catch {
      return response.statusText || "Erro na comunicação com o servidor.";
    }
  };

  const fetchUserData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    const token = localStorage.getItem("token");

    if (!token) {
      setIsLoading(false);
      setError(
        "Token de autenticação não encontrado. Por favor, faça login novamente."
      );
      return;
    }

    try {
      const response = await fetch("http://localhost:4000/users/profile/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        const errorMessage = await getErrorMessage(response);
        throw new Error(errorMessage);
      }

      const data = await response.json();
      setFormData({ name: data.name, email: data.email });
      setOriginalData({ name: data.name, email: data.email });
    } catch (err: unknown) {
      console.error("Erro ao carregar perfil:", err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({ newPassword: e.target.value });
  };

  const handleCancel = () => {
    setFormData(originalData);
    setIsEditing(false);
    setPasswordData({ newPassword: "" });
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      const updateData: Partial<UserProfile & { password?: string }> = {
        name: formData.name,
        email: formData.email,
      };

      if (passwordData.newPassword) {
        if (passwordData.newPassword.length < 8) {
          alert("A nova senha deve ter no mínimo 8 caracteres.");
          return;
        }

        updateData.password = passwordData.newPassword;
      }

      const response = await fetch("http://localhost:4000/users/profile/me", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updateData),
      });

      if (!response.ok) {
        const errorMessage = await getErrorMessage(response);
        throw new Error(errorMessage);
      }

      updateUsername(formData.name);
      setOriginalData(formData);
      alert("Perfil atualizado com sucesso!");
    } catch (err: unknown) {
      console.error("Erro ao atualizar o perfil:", err);
      alert(
        `Erro ao atualizar: ${err instanceof Error ? err.message : String(err)}`
      );
    } finally {
      setPasswordData({ newPassword: "" });
      setIsEditing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="container d-flex flex-column align-items-center justify-content-center vh-100 text-primary">
        <div
          className="spinner-border"
          role="status"
          style={{ width: "3rem", height: "3rem" }}
        >
          <span className="visually-hidden">Carregando...</span>
        </div>
        <p className="mt-3 fs-5">Carregando perfil...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container d-flex flex-column justify-content-center align-items-center min-vh-100 text-center px-3">
        <div
          className="alert alert-warning shadow rounded-4 p-5 w-100"
          style={{ maxWidth: "600px" }}
        >
          <div className="mb-3">
            <i className="bi bi-exclamation-diamond-fill fs-1 text-warning"></i>
          </div>
          <h3 className="fw-bold mb-3">Ocorreu um erro inesperado...</h3>
          <p className="text-muted mb-4">
            Não foi possível carregar as informações no momento. Verifique sua
            conexão ou tente novamente mais tarde.
          </p>
          <div className="border rounded-3 p-3 text-start">
            <p className="mb-0 small text-muted">
              <strong>Detalhes técnicos:</strong> {error}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container w-100 min-vh-100 pt-5 my-5">
      <div className="mx-auto card shadow p-4 border-0 rounded-2">
        <div className="card-body">
          <div className="card border-0">
            <form onSubmit={handleFormSubmit}>
              <div className="card-header bg-body d-flex justify-content-between align-items-center border-0 p-0 mb-4">
                <h2 className="text-primary mb-0">
                  <i className="bi bi-person-fill-gear me-3 fs-3"></i>
                  Minha Conta
                </h2>
              </div>

              <div className="card-body p-0">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">
                    Nome de usuário
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email
                  </label>

                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                  />
                </div>

                {userRole === "ADMIN" && (
                  <div className="mb-3">
                    <label htmlFor="role" className="form-label">
                      Cargo
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      id="role"
                      value="Administrador"
                      disabled
                    />
                  </div>
                )}

                {isEditing && (
                  <>
                    <hr className="my-4" />

                    <h5 className="mb-2">Alterar Senha</h5>

                    <p className="small text-danger">
                      <i className="bi bi-info-circle me-1"></i>
                      Preencha o campo abaixo apenas se desejar alterar sua
                      senha.
                    </p>

                    <div className="mb-3">
                      <label htmlFor="newPassword" className="form-label">
                        Nova senha
                      </label>

                      <input
                        type="password"
                        className="form-control"
                        id="newPassword"
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        minLength={8}
                      />
                    </div>
                  </>
                )}
              </div>

              {isEditing && (
                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={handleCancel}
                  >
                    <i className="bi bi-x-square me-2"></i>Cancelar
                  </button>

                  <button type="submit" className="btn btn-outline-primary">
                    <i className="bi bi-save me-2"></i>Salvar Alterações
                  </button>
                </div>
              )}

              {!isEditing && (
                <button
                  type="button"
                  className="btn btn-primary mt-3"
                  onClick={() => setIsEditing(true)}
                >
                  <i className="bi bi-pencil-square me-1"></i>Editar
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
