"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { FormEvent, useCallback, useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  role: "ADMIN" | "USER";
  dateBirth?: string;
}

interface PendingRequest {
  id: number;
  user: {
    name: string;
    email: string;
  };
}

interface CurrentUser extends Partial<User> {
  password?: string;
  dateBirth?: string;
}

export default function ManageUsersPage() {
  const { userRole, userId: loggedInAdminId } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Estados dos modais
  const [showEditModal, setShowEditModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentUser, setCurrentUser] = useState<CurrentUser>({});
  const [showResetModal, setShowResetModal] = useState(false);
  const [userToReset, setUserToReset] = useState<Partial<User>>({});
  const [newPassword, setNewPassword] = useState("");

  const [pendingRequests, setPendingRequests] = useState<PendingRequest[]>([]);
  const [showPendingModal, setShowPendingModal] = useState(false);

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

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    const token = localStorage.getItem("token");
    try {
      const response = await fetch("http://localhost:4000/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const errorMessage = await getErrorMessage(response);
        throw new Error(errorMessage);
      }
      const data = await response.json();
      setUsers(data);
    } catch (err: unknown) {
      console.error("Erro ao carregar usuários:", err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchPendingResets = async () => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(
        "http://localhost:4000/password-reset/requests",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setPendingRequests(data);
      }
    } catch (error) {
      console.error("Falha ao buscar resets pendentes:", error);
    }
  };

  useEffect(() => {
    if (userRole === "ADMIN") {
      fetchUsers();
      fetchPendingResets();
    }
  }, [userRole, fetchUsers]);

  const handleOpenEditModal = (userToEdit?: User) => {
    setIsEditMode(!!userToEdit);
    setCurrentUser(userToEdit || { role: "USER", dateBirth: "" });
    setShowEditModal(true);
  };
  const handleCloseEditModal = () => setShowEditModal(false);

  const handleOpenResetModal = (user: User) => {
    setUserToReset(user);
    setNewPassword("");
    setShowResetModal(true);
  };
  const handleCloseResetModal = () => setShowResetModal(false);

  const handleSaveUser = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    try {
      let response;
      if (isEditMode) {
        const updateData: Partial<CurrentUser> = {
          name: currentUser.name,
          email: currentUser.email,
          dateBirth: currentUser.dateBirth,
        };
        if (currentUser.id !== loggedInAdminId) {
          updateData.role = currentUser.role;
        }

        response = await fetch(
          `http://localhost:4000/users/${currentUser.id}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(updateData),
          }
        );
      } else {
        const createData = {
          name: currentUser.name,
          email: currentUser.email,
          password: currentUser.password,
          dateBirth: currentUser.dateBirth,
        };
        response = await fetch("http://localhost:4000/users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(createData),
        });
      }
      if (!response.ok) {
        const errorMessage = await getErrorMessage(response);
        throw new Error(errorMessage);
      }
      alert(`Usuário ${isEditMode ? "atualizado" : "criado"} com sucesso!`);
      fetchUsers();
      handleCloseEditModal();
    } catch (err: unknown) {
      console.error("Erro ao salvar usuário:", err);
      alert(`Erro: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const handleResetPassword = async (e: FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!newPassword || newPassword.length < 8) {
      alert("A nova senha deve ter no mínimo 8 caracteres.");
      return;
    }
    try {
      const response = await fetch(
        `http://localhost:4000/users/${userToReset.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ password: newPassword }),
        }
      );
      if (!response.ok) {
        const errorMessage = await getErrorMessage(response);
        throw new Error(errorMessage);
      }

      const requestToComplete = pendingRequests.find(
        (req) => req.user.email === userToReset.email
      );

      if (requestToComplete) {
        await fetch(
          `http://localhost:4000/password-reset/complete/${requestToComplete.id}`,
          {
            method: "PATCH",
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        fetchPendingResets();
      }

      alert(`Senha do usuário ${userToReset.name} resetada com sucesso!`);
      handleCloseResetModal();
    } catch (err: unknown) {
      console.error("Erro ao resetar senha:", err);
      alert(`Erro: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
      const token = localStorage.getItem("token");
      try {
        const response = await fetch(`http://localhost:4000/users/${userId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) {
          const errorMessage = await getErrorMessage(response);
          throw new Error(errorMessage);
        }
        alert("Usuário excluído com sucesso!");
        fetchUsers();
      } catch (err: unknown) {
        console.error("Erro ao excluir usuário:", err);
        setError(err instanceof Error ? err.message : String(err));
      }
    }
  };

  const filteredUsers = users.filter((user) =>
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (userRole !== "ADMIN") {
    return (
      <div className="container d-flex flex-column justify-content-center align-items-center min-vh-100 text-center px-3">
        <div
          className="alert alert-danger shadow rounded-4 p-5 w-100"
          style={{ maxWidth: "600px" }}
        >
          <div className="mb-3">
            <i className="bi bi-exclamation-diamond-fill fs-1 text-danger"></i>
          </div>
          <h3 className="fw-bold mb-3">Acesso Negado!</h3>
          <p className="text-muted mb-4">
            Você não tem permissão para acessar esse recurso.
          </p>
        </div>
      </div>
    );
  }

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
        <p className="mt-3 fs-5">Carregando usuários...</p>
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
    <div className="container mt-5 pt-5 mb-5">
      <h2 className="mb-4 text-center">
        <i className="bi bi-gear-wide-connected me-3 fs-3"></i>
        Gerenciar Usuários
      </h2>

      {pendingRequests.length > 0 && (
        <div
          className="alert alert-warning d-flex align-items-center justify-content-between mb-4 py-2 px-3"
          role="alert"
        >
          <div className="d-flex align-items-center">
            <i className="bi bi-person-exclamation fs-4 me-2"></i>
            <div>
              Há <strong>{pendingRequests.length} pedido(s)</strong> de reset de
              senha pendente(s).
            </div>
          </div>
          <button
            className="btn btn-sm btn-warning"
            onClick={() => setShowPendingModal(true)}
          >
            <i className="bi bi-eye-fill me-2"></i>Solicitações
          </button>
        </div>
      )}

      {showPendingModal && (
        <div
          className="modal show d-block"
          tabIndex={-1}
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-warning">
                <h5 className="modal-title text-dark">
                  Solicitações Pendentes
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowPendingModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                {pendingRequests.length > 0 ? (
                  <ul className="list-group">
                    {pendingRequests.map((req) => (
                      <li
                        key={req.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        <div>
                          <strong>{req.user.name}</strong>
                          <br />
                          <small className="text-muted">{req.user.email}</small>
                        </div>
                        <button
                          className="btn btn-sm btn-outline-primary p-2"
                          onClick={() => {
                            const userToReset = users.find(
                              (u) => u.email === req.user.email
                            );
                            if (userToReset) {
                              handleOpenResetModal(userToReset);
                              setShowPendingModal(false);
                            } else {
                              alert(
                                "Usuário não encontrado na lista. Tente recarregar a página."
                              );
                            }
                          }}
                        >
                          <i className="bi bi-exclamation-square me-2"></i>
                          Resetar
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-center text-muted">
                    Nenhuma solicitação pendente.
                  </p>
                )}
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPendingModal(false)}
                >
                  <i className="bi bi-x-square me-2"></i>
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="d-flex justify-content-between align-items-center mb-4 gap-3">
        <div className="flex-grow-1">
          <input
            type="text"
            className="form-control"
            placeholder="Pesquisar por email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button
          className="btn btn-outline-success"
          onClick={() => handleOpenEditModal()}
        >
          <i className="bi bi-plus-square me-2"></i>Novo
        </button>
      </div>
      {filteredUsers.length > 0 ? (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nome de Usuário</th>
                    <th>Email</th>
                    <th>Cargo</th>
                    <th className="text-center">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span
                          className={`badge ${
                            user.role === "ADMIN"
                              ? "bg-success"
                              : "bg-secondary"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => handleOpenEditModal(user)}
                          title="Editar Usuário"
                        >
                          <i className="bi bi-pencil-square"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-warning me-2"
                          onClick={() => handleOpenResetModal(user)}
                          title="Resetar Senha"
                        >
                          <i className="bi bi-key"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteUser(user.id)}
                          title="Excluir Usuário"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center text-muted py-5">
          <i className="bi bi-person-x fs-1"></i>
          <h4 className="mt-3">Nenhum usuário encontrado</h4>
          <p>
            Tente ajustar os termos da sua busca ou adicione um novo usuário.
          </p>
        </div>
      )}
      {showEditModal && (
        <div
          className="modal show d-block"
          tabIndex={-1}
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <form onSubmit={handleSaveUser}>
                <div className="modal-header bg-primary">
                  <h5 className="modal-title text-white">
                    {isEditMode ? "Editar Usuário" : "Adicionar Novo Usuário"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={handleCloseEditModal}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">
                      Nome de Usuário
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      value={currentUser.name || ""}
                      onChange={(e) =>
                        setCurrentUser({ ...currentUser, name: e.target.value })
                      }
                      required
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
                      value={currentUser.email || ""}
                      onChange={(e) =>
                        setCurrentUser({
                          ...currentUser,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="dateBirth" className="form-label">
                      Data de Nascimento
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="dateBirth"
                      value={currentUser.dateBirth || ""}
                      onChange={(e) =>
                        setCurrentUser({
                          ...currentUser,
                          dateBirth: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                  {!isEditMode && (
                    <>
                      <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                          Senha
                        </label>
                        <input
                          type="password"
                          className="form-control"
                          id="password"
                          onChange={(e) =>
                            setCurrentUser({
                              ...currentUser,
                              password: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                    </>
                  )}
                  {isEditMode && (
                    <div className="mb-3">
                      <label htmlFor="role" className="form-label">
                        Cargo
                      </label>
                      <select
                        className="form-select"
                        id="role"
                        value={currentUser.role || "USER"}
                        onChange={(e) =>
                          setCurrentUser({
                            ...currentUser,
                            role: e.target.value as User["role"],
                          })
                        }
                        disabled={currentUser.id === loggedInAdminId}
                      >
                        <option value="USER">Usuário</option>
                        <option value="ADMIN">Administrador</option>
                      </select>
                      {currentUser.id === loggedInAdminId && (
                        <div className="form-text text-muted fst-italic mt-2 ms-1">
                          <i className="bi bi-info-circle me-1"></i>Você não
                          pode alterar seu próprio cargo.
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={handleCloseEditModal}
                  >
                    <i className="bi bi-x-square me-2"></i>Cancelar
                  </button>
                  <button type="submit" className="btn btn-outline-primary">
                    <i className="bi bi-save me-2"></i>
                    {isEditMode ? "Salvar Alterações" : "Criar Usuário"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      {showResetModal && (
        <div
          className="modal show d-block"
          tabIndex={-1}
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <form onSubmit={handleResetPassword}>
                <div className="modal-header bg-danger">
                  <h5 className="modal-title text-white">Resetar Senha</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={handleCloseResetModal}
                  ></button>
                </div>
                <div className="modal-body">
                  <p>
                    Você está resetando a senha do usuário:{" "}
                    <strong>{userToReset.name}</strong>
                    <br />
                    Email: <strong>{userToReset.email}</strong>
                  </p>
                  <hr />
                  <div className="mb-3">
                    <label htmlFor="newPassword" className="form-label">
                      Digite a nova senha:
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="newPassword"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      minLength={8}
                    />
                    <p className="text-danger mt-3">
                      <i className="bi bi-info-circle me-1"></i>
                      <strong>ATENÇÃO:</strong> Você deve informar a nova senha
                      ao usuário. Entre em contato através do email ou busque
                      outros meios.
                    </p>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={handleCloseResetModal}
                  >
                    <i className="bi bi-x-square me-2"></i>Cancelar
                  </button>
                  <button type="submit" className="btn btn-outline-warning">
                    <i className="bi bi-save me-2"></i>Aplicar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
