"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { handleAuthError } from "@/utils/authUtils";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import TerminologyForm from "./terminologyForm";

type Language = {
  id: number;
  name: string;
};

type OriginalPeople = {
  id: number;
  name: string;
};

type Terminology = {
  id: number;
  term: string;
  definition: string;
  context: string;
  createdAt: string;
  updatedAt: string;
  languages: Language[];
  people: OriginalPeople[];
};

export default function TerminologiesPage() {
  const router = useRouter();
  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [terminologies, setTerminologies] = useState<Terminology[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mainSearchTerm, setMainSearchTerm] = useState("");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTerminology, setEditingTerminology] =
    useState<Terminology | null>(null);

  const fetchTerminologies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");

      const headers: HeadersInit = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const res = await fetch("http://localhost:4000/terminologies", {
        headers,
        cache: "no-store",
      });

      if (!res.ok) {
        let errorMessage = `Falha ao carregar terminologias (Status: ${res.status})`;
        try {
          const errorData = await res.json();
          if (errorData.message) errorMessage = errorData.message;
        } catch (jsonError) {
          errorMessage = `Erro: ${res.statusText || "Resposta inesperada"}`;
          console.log("Error: ", jsonError);
        }
        throw new Error(errorMessage);
      }

      const data: Terminology[] = await res.json();
      setTerminologies(data);
    } catch (err: unknown) {
      console.error("Erro ao carregar terminologias:", err);
      setError(
        (err instanceof Error ? err.message : String(err)) ||
          "Ocorreu um erro desconhecido ao carregar dados."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTerminologies();
  }, [fetchTerminologies]);

  const handleDelete = async (id: number) => {
    if (
      !confirm(
        "Tem certeza que deseja deletar esta terminologia? Esta ação é irreversível."
      )
    ) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Autenticação necessária.");

      const res = await fetch(`http://localhost:4000/terminologies/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      // A verificação de autenticação AINDA É NECESSÁRIA AQUI
      if (handleAuthError(res.status, router)) return;

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Falha ao deletar terminologia.");
      }

      await fetchTerminologies();
      alert("Terminologia deletada com sucesso!");
    } catch (err: unknown) {
      setError(
        (err instanceof Error ? err.message : String(err)) ||
          "Ocorreu um erro ao deletar dados."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (terminology: Terminology) => {
    setEditingTerminology(terminology);
    setShowCreateForm(false);
  };

  const handleSave = () => {
    setShowCreateForm(false);
    setEditingTerminology(null);
    fetchTerminologies();
  };

  const handleCancel = () => {
    setShowCreateForm(false);
    setEditingTerminology(null);
  };

  const filteredTerminologies = terminologies.filter(
    (terminology) =>
      terminology.term.toLowerCase().includes(mainSearchTerm.toLowerCase()) ||
      terminology.definition
        .toLowerCase()
        .includes(mainSearchTerm.toLowerCase()) ||
      terminology.context.toLowerCase().includes(mainSearchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="container d-flex flex-column align-items-center justify-content-center vh-100 text-primary">
        <div
          className="spinner-border"
          role="status"
          style={{ width: "3rem", height: "3rem" }}
        >
          <span className="visually-hidden">Carregando...</span>
        </div>
        <p className="mt-3 fs-5">Carregando terminologias...</p>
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
    <div className="container min-vh-100 py-5 mt-5">
      {isAdmin ? (
        <h2 className="mb-4 text-center">
          <i className="bi bi-gear-wide-connected me-3 fs-3"></i>
          Gerenciar Terminologias
        </h2>
      ) : (
        <h2 className="mb-4 text-center">Terminologias</h2>
      )}

      {/* Seção do Formulário */}
      {isAdmin && (showCreateForm || editingTerminology) && (
        <TerminologyForm
          initialData={editingTerminology}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {/* Botão de "Novo" e campo de pesquisa */}
      <div className="mt-5 d-flex justify-content-between align-items-center gap-3">
        <div className="flex-grow-1">
          <input
            type="text"
            className="form-control"
            placeholder="Pesquisar por termo, definição ou contexto..."
            value={mainSearchTerm}
            onChange={(e) => setMainSearchTerm(e.target.value)}
          />
        </div>
        {isAdmin && !showCreateForm && !editingTerminology && (
          <button
            className="btn btn-outline-success"
            onClick={() => {
              setShowCreateForm(true);
              setEditingTerminology(null);
            }}
          >
            <i className="bi bi-plus-square me-2"></i>Novo
          </button>
        )}
      </div>

      {/* Lista de Terminologias */}
      <div className="row row-cols-1 row-cols-md-1 row-cols-lg-3 g-4 mt-2">
        {/* Mensagem para quando não há terminologias */}
        {filteredTerminologies.length === 0 && !loading && (
          <div className="col-12 w-100 text-muted">
            {mainSearchTerm ? (
              <div className="text-center py-4">
                <i className="bi bi-question-square fs-1"></i>
                <h4 className="mt-3">Nenhuma terminologia encontrada.</h4>
                <p>Tente ajustar os termos da sua busca se necessário.</p>
              </div>
            ) : (
              <div className="text-center py-4">
                <i className="bi bi-exclamation-square fs-1"></i>
                <h4 className="mt-3">Nenhuma terminologia cadastrada ainda.</h4>
                <p>Novos serão adicionados em breve.</p>
              </div>
            )}
          </div>
        )}

        {/* Mapeamento e exibição dos cards */}
        {filteredTerminologies.map((terminology) => (
          <div className="col" key={terminology.id}>
            <div className="card h-100 d-flex flex-column">
              <div className="card-body flex-grow-1">
                <a
                  href={`/terminologies/${terminology.id}`}
                  className="text-decoration-none d-inline-block"
                  data-bs-toggle="tooltip"
                  title="Ver mais"
                >
                  <h5 className="card-title fw-bold m-0">{terminology.term}</h5>
                </a>

                <p
                  className="card-text text-muted small mt-3"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  <strong className="text-muted">Definição:</strong>{" "}
                  {terminology.definition}
                </p>

                <p
                  className="card-text text-muted small"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  <strong className="text-muted">Contexto:</strong>{" "}
                  {terminology.context}
                </p>

                {/* Seção para Línguas e Povos */}
                {(terminology.languages.length > 0 ||
                  terminology.people.length > 0) && (
                  <div className="mt-3 border-top pt-3">
                    {terminology.languages.length > 0 && (
                      <p
                        className="card-text text-muted small"
                        style={{
                          display: "-webkit-box",
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        <strong className="text-muted">Línguas:</strong>{" "}
                        {terminology.languages
                          .map((lang) => lang.name)
                          .join(", ")}
                      </p>
                    )}
                    {terminology.people.length > 0 && (
                      <p
                        className="card-text text-muted small mb-0"
                        style={{
                          display: "-webkit-box",
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        <small className="text-muted">Povos:</small>{" "}
                        {terminology.people.map((p) => p.name).join(", ")}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="card-footer text-end border-0 d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  Atualizado em:{" "}
                  {new Date(terminology.updatedAt).toLocaleDateString("pt-BR")}
                </small>
                {isAdmin && (
                  <div>
                    {/* Botão de Edit */}
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      data-bs-toggle="tooltip"
                      title="Editar"
                      onClick={() => handleEditClick(terminology)}
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>
                    {/* Botão de Delete */}
                    <button
                      className="btn btn-sm btn-outline-danger"
                      data-bs-toggle="tooltip"
                      title="Deletar"
                      onClick={() => handleDelete(terminology.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
