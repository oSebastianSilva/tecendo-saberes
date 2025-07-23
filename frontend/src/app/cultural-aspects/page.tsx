"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { handleAuthError } from "@/utils/authUtils";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import CulturalAspectForm from "./aspectForm";

type OriginalPeople = {
  id: number;
  name: string;
};

type CulturalAspect = {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  people: OriginalPeople[];
};

export default function CulturalAspectsPage() {
  const router = useRouter();
  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [aspects, setAspects] = useState<CulturalAspect[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mainSearchTerm, setMainSearchTerm] = useState("");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingAspect, setEditingAspect] = useState<CulturalAspect | null>(
    null
  );

  const fetchCulturalAspects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Você precisa estar logado para acessar este conteúdo.");
        setLoading(false);
        return;
      }

      const res = await fetch("http://localhost:4000/cultural-aspects", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (handleAuthError(res.status, router)) return;

      if (!res.ok) {
        let errorMessage = `Falha ao carregar aspectos culturais (Status: ${res.status})`;
        try {
          const errorData = await res.json();
          if (errorData.message) errorMessage = errorData.message;
        } catch (jsonError) {
          errorMessage = `Erro: ${res.statusText || "Resposta inesperada"}`;
          console.log("Error: ", jsonError);
        }
        throw new Error(errorMessage);
      }

      const data: CulturalAspect[] = await res.json();
      setAspects(data);
    } catch (err: unknown) {
      console.error("Erro ao carregar aspectos:", err);
      setError(
        (err instanceof Error ? err.message : String(err)) ||
          "Ocorreu um erro desconhecido ao carregar dados."
      );
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchCulturalAspects();
  }, [fetchCulturalAspects]);

  const handleDelete = async (id: number) => {
    if (
      !confirm(
        "Tem certeza que deseja deletar este aspecto? Esta ação é irreversível."
      )
    ) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Autenticação necessária.");

      const res = await fetch(`http://localhost:4000/cultural-aspects/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (handleAuthError(res.status, router)) return;

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Falha ao deletar aspecto.");
      }

      await fetchCulturalAspects();
      alert("Aspecto cultural deletado com sucesso!");
    } catch (err: unknown) {
      setError(
        (err instanceof Error ? err.message : String(err)) ||
          "Ocorreu um erro ao deletar dados."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (aspect: CulturalAspect) => {
    setEditingAspect(aspect);
    setShowCreateForm(false);
  };

  const handleSave = () => {
    setShowCreateForm(false);
    setEditingAspect(null);
    fetchCulturalAspects();
  };

  const handleCancel = () => {
    setShowCreateForm(false);
    setEditingAspect(null);
  };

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
        <p className="mt-3 fs-5">Carregando aspectos culturais...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container w-100 min-vh-100 pt-5 mt-5">
        <div className="alert alert-info shadow-sm" role="alert">
          <h4 className="alert-heading mb-3">
            <i className="bi bi-emoji-astonished me-2 fs-5"></i>
            Sessão não iniciada...
          </h4>
          <p className="mb-0">{error}</p>
          <hr className="my-2" />
          <p className="mb-0">
            Por favor, verifique sua conexão ou se você está logado. Se o
            problema persistir, tente novamente mais tarde.
          </p>
        </div>
      </div>
    );
  }

  const filteredAspects = aspects.filter(
    (aspect) =>
      aspect.name.toLowerCase().includes(mainSearchTerm.toLowerCase()) ||
      aspect.description.toLowerCase().includes(mainSearchTerm.toLowerCase())
  );

  return (
    <div className="container min-vh-100 py-5 mt-5">
      {isAdmin ? (
        <h2 className="mb-4 text-center">
          <i className="bi bi-gear-wide-connected me-3 fs-3"></i>
          Gerenciar Aspectos Culturais
        </h2>
      ) : (
        <h2 className="mb-4 text-center">Aspectos Culturais</h2>
      )}

      {/* Seção do Formulário */}
      {isAdmin && (showCreateForm || editingAspect) && (
        <CulturalAspectForm
          initialData={editingAspect}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {/* Botão de "Novo" e campo de pesquisa */}
      <div className="mt-5 d-flex justify-content-between align-items-center gap-3">
        <div className="flex-grow-1">
          {aspects.length > 0 && (
            <>
              <span className="input-group-text bg-body">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Pesquisar por nome ou descrição..."
                value={mainSearchTerm}
                onChange={(e) => setMainSearchTerm(e.target.value)}
              />
            </>
          )}
        </div>
        {isAdmin && !showCreateForm && !editingAspect && (
          <button
            className="btn btn-outline-success"
            onClick={() => {
              setShowCreateForm(true);
              setEditingAspect(null);
            }}
          >
            <i className="bi bi-plus-square me-2"></i>Novo
          </button>
        )}
      </div>

      {/* Lista de Aspectos */}
      <div className="row row-cols-1 row-cols-md-1 row-cols-lg-3 g-4 mt-2">
        {/* Mensagem para quando não há aspectos */}
        {filteredAspects.length === 0 && !loading && (
          <div className="col-12 w-100 mt-4">
            <div className="alert alert-info text-center">
              <i className="bi bi-info-circle me-2 fs-6"></i>
              {mainSearchTerm
                ? "Nenhum aspecto cultural encontrado para sua busca."
                : "Nenhum aspecto cultural cadastrado ainda."}
            </div>
          </div>
        )}

        {/* Mapeamento e exibição dos cards */}
        {filteredAspects.map((aspect) => (
          <div className="col" key={aspect.id}>
            <div className="card h-100 d-flex flex-column">
              <div className="card-body flex-grow-1">
                <a
                  href={`/cultural-aspects/${aspect.id}`}
                  className="text-decoration-none d-inline-block"
                  data-bs-toggle="tooltip"
                  title="Ver mais"
                >
                  <h5 className="card-title fw-bold m-0">{aspect.name}</h5>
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
                  <strong className="text-muted">Descrição:</strong>{" "}
                  {aspect.description}
                </p>

                {/* Seção para Povos */}
                {aspect.people.length > 0 && (
                  <div className="mt-3 border-top pt-3">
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
                      {aspect.people.map((p) => p.name).join(", ")}
                    </p>
                  </div>
                )}
              </div>

              {/* Card Footer */}
              {isAdmin && (
                <div className="card-footer text-end bg-light border-0 d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    Atualizado em:{" "}
                    {new Date(aspect.updatedAt).toLocaleDateString("pt-BR")}
                  </small>

                  <div>
                    {/* Botão de Edit */}
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      data-bs-toggle="tooltip"
                      title="Editar"
                      onClick={() => handleEditClick(aspect)}
                    >
                      <i className="bi bi-pencil-square"></i>
                    </button>
                    {/* Botão de Delete */}
                    <button
                      className="btn btn-sm btn-outline-danger"
                      data-bs-toggle="tooltip"
                      title="Deletar"
                      onClick={() => handleDelete(aspect.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
