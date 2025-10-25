"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { handleAuthError } from "@/utils/authUtils";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import OriginalPeopleForm from "./peopleForm";

type CulturalAspect = {
  id: number;
  name: string;
};

type Language = {
  id: number;
  name: string;
};

type Region = {
  id: number;
  name: string;
};

type Terminology = {
  id: number;
  term: string;
};

type OriginalPeople = {
  id: number;
  name: string;
  description: string;
  estimatedPopulation: number;
  createdAt: string;
  updatedAt: string;
  culturalAspects: CulturalAspect[];
  languages: Language[];
  regions: Region[];
  terminologies: Terminology[];
};

export default function OriginalPeoplesPage() {
  const router = useRouter();
  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [peoples, setPeoples] = useState<OriginalPeople[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mainSearchTerm, setMainSearchTerm] = useState("");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingPeople, setEditingPeople] = useState<OriginalPeople | null>(
    null
  );

  const fetchOriginalPeoples = useCallback(async () => {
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

      const res = await fetch("http://localhost:4000/original-peoples", {
        headers,
        cache: "no-store",
      });

      if (!res.ok) {
        let errorMessage = `Falha ao carregar povos originários (Status: ${res.status})`;
        try {
          const errorData = await res.json();
          if (errorData.message) errorMessage = errorData.message;
        } catch (jsonError) {
          errorMessage = `Erro: ${res.statusText || "Resposta inesperada"}`;
          console.log("Error: ", jsonError);
        }
        throw new Error(errorMessage);
      }

      const data: OriginalPeople[] = await res.json();
      setPeoples(data);
    } catch (err: unknown) {
      console.error("Erro ao carregar povos originários:", err);
      setError(
        (err instanceof Error ? err.message : String(err)) ||
          "Ocorreu um erro desconhecido ao carregar dados."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOriginalPeoples();
  }, [fetchOriginalPeoples]);

  const handleDelete = async (id: number) => {
    if (
      !confirm(
        "Tem certeza que deseja deletar este povo originário? Esta ação é irreversível."
      )
    ) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Autenticação necessária.");

      const res = await fetch(`http://localhost:4000/original-peoples/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (handleAuthError(res.status, router)) return;

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(
          errorData.message || "Falha ao deletar povo originário."
        );
      }

      await fetchOriginalPeoples();
      alert("Povo originário deletado com sucesso!");
    } catch (err: unknown) {
      setError(
        (err instanceof Error ? err.message : String(err)) ||
          "Ocorreu um erro ao deletar dados."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (people: OriginalPeople) => {
    setEditingPeople(people);
    setShowCreateForm(false);
  };

  const handleSave = () => {
    setShowCreateForm(false);
    setEditingPeople(null);
    fetchOriginalPeoples();
  };

  const handleCancel = () => {
    setShowCreateForm(false);
    setEditingPeople(null);
  };

  const filteredPeoples = peoples.filter(
    (people) =>
      people.name.toLowerCase().includes(mainSearchTerm.toLowerCase()) ||
      people.description.toLowerCase().includes(mainSearchTerm.toLowerCase())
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
        <p className="mt-3 fs-5">Carregando povos originários...</p>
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
          Gerenciar Povos Originários
        </h2>
      ) : (
        <h2 className="mb-4 text-center">Povos Originários</h2>
      )}

      {/* Seção do Formulário */}
      {isAdmin && (showCreateForm || editingPeople) && (
        <OriginalPeopleForm
          initialData={editingPeople}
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
            placeholder="Pesquisar por nome ou descrição..."
            value={mainSearchTerm}
            onChange={(e) => setMainSearchTerm(e.target.value)}
          />
        </div>
        {isAdmin && !showCreateForm && !editingPeople && (
          <button
            className="btn btn-outline-success"
            onClick={() => {
              setShowCreateForm(true);
              setEditingPeople(null);
            }}
          >
            <i className="bi bi-plus-square me-2"></i>Novo
          </button>
        )}
      </div>

      {/* Lista de Povos */}
      <div className="row row-cols-1 row-cols-md-1 row-cols-lg-3 g-4 mt-2">
        {/* Mensagem para quando não há povos */}
        {filteredPeoples.length === 0 && !loading && (
          <div className="col-12 w-100 text-muted">
            {mainSearchTerm ? (
              <div className="text-center py-4">
                <i className="bi bi-question-square fs-1"></i>
                <h4 className="mt-3">Nenhum povo originário encontrado.</h4>
                <p>Tente ajustar os termos da sua busca se necessário.</p>
              </div>
            ) : (
              <div className="text-center py-4">
                <i className="bi bi-exclamation-square fs-1"></i>
                <h4 className="mt-3">
                  Nenhum povo originário cadastrado ainda.
                </h4>
                <p>Novos serão adicionados em breve.</p>
              </div>
            )}
          </div>
        )}

        {/* Mapeamento e exibição dos cards */}
        {filteredPeoples.map((people) => (
          <div className="col" key={people.id}>
            <div className="card h-100 d-flex flex-column">
              <div className="card-body flex-grow-1">
                <a
                  href={`/original-peoples/${people.id}`}
                  className="text-decoration-none d-inline-block"
                  data-bs-toggle="tooltip"
                  title="Ver mais"
                >
                  <h5 className="card-title fw-bold m-0">{people.name}</h5>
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
                  <strong className="text-muted">
                    População estimada (Nº):
                  </strong>{" "}
                  {people.estimatedPopulation}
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
                  <strong className="text-muted">Descrição:</strong>{" "}
                  {people.description}
                </p>

                {/* Seção para Relações */}
                {(people.culturalAspects.length > 0 ||
                  people.languages.length > 0 ||
                  people.regions.length > 0 ||
                  people.terminologies.length > 0) && (
                  <div className="mt-3 border-top pt-3">
                    {people.culturalAspects.length > 0 && (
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
                        <strong className="text-muted">
                          Aspectos culturais:
                        </strong>{" "}
                        {people.culturalAspects
                          .map((aspect) => aspect.name)
                          .join(", ")}
                      </p>
                    )}
                    {people.languages.length > 0 && (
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
                        {people.languages.map((lang) => lang.name).join(", ")}
                      </p>
                    )}
                    {people.regions.length > 0 && (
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
                        <strong className="text-muted">Regiões:</strong>{" "}
                        {people.regions.map((region) => region.name).join(", ")}
                      </p>
                    )}
                    {people.terminologies.length > 0 && (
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
                        <strong className="text-muted">Terminologias:</strong>{" "}
                        {people.terminologies
                          .map((term) => term.term)
                          .join(", ")}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Card Footer */}
              <div className="card-footer text-end border-0 d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  Atualizado em:{" "}
                  {new Date(people.updatedAt).toLocaleDateString("pt-BR")}
                </small>
                {isAdmin && (
                  <div>
                    {/* Botão de Edit */}
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      data-bs-toggle="tooltip"
                      title="Editar"
                      onClick={() => handleEditClick(people)}
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>
                    {/* Botão de Delete */}
                    <button
                      className="btn btn-sm btn-outline-danger"
                      data-bs-toggle="tooltip"
                      title="Deletar"
                      onClick={() => handleDelete(people.id)}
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
