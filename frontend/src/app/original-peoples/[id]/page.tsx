"use client";

import { useAuth } from "@/app/contexts/auth.context";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import OriginalPeopleForm from "../peopleForm";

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

export default function OriginalPeoplesDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [people, setPeople] = useState<OriginalPeople | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOriginalPeople = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:4000/original-peoples/${id}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error("Falha ao buscar povo.");
      }
      const data: OriginalPeople = await res.json();
      setPeople(data);
    } catch (err) {
      console.error("Erro ao carregar povo:", err);
      setError((err as Error).message || "Ocorreu um erro desconhecido.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchOriginalPeople();
    }
  }, [id, fetchOriginalPeople]);

  const handleDelete = async () => {
    if (!confirm("Tem certeza que deseja deletar? Esta ação é irreversível."))
      return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:4000/original-peoples/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Falha ao deletar.");
      alert("Povo originário deletado com sucesso!");
      router.push("/original-peoples");
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    fetchOriginalPeople();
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
        <p className="mt-3 fs-5">Carregando povo originário...</p>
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

  if (!people) {
    return (
      <div className="container w-100 min-vh-100 pt-5 mt-5">
        <div className="alert alert-warning text-center shadow-sm">
          Povo originário não encontrado. Pode ter sido removido ou a busca está
          incorreta.
        </div>
      </div>
    );
  }

  return (
    <div className="container w-100 min-vh-100 pt-5 mt-5">
      {/* 4. Lógica para alternar entre visualização e edição */}
      {isAdmin && isEditing ? (
        <OriginalPeopleForm
          initialData={people}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="mx-auto card shadow p-4 border-0 rounded-2">
          <div className="card-body">
            <h2 className="card-title text-primary mb-4 fw-bold">
              {people.name}
            </h2>
            <small className="text-muted">
              Atualizado em:{" "}
              {new Date(people.updatedAt).toLocaleDateString("pt-BR")}
            </small>
            <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
              População estimada (Nº):
            </h6>
            <p className="card-text fs-6">{people.estimatedPopulation}</p>
            <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
              Descrição:
            </h6>
            <p className="card-text fs-6">{people.description}</p>

            {/* Relacionamentos */}
            {people.culturalAspects.length > 0 ||
              people.languages.length > 0 ||
              people.regions.length > 0 ||
              (people.terminologies.length > 0 && (
                <div>
                  <h6 className="card-subtitle text-primary mb-2 mt-3 fw-semibold border-top pt-3">
                    Relacionamento(s):
                  </h6>

                  {people.culturalAspects.length > 0 && (
                    <>
                      <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
                        Aspecto(s) Cultural(s):
                      </h6>
                      <p className="card-text fs-6">
                        {people.culturalAspects
                          .map((aspect) => aspect.name)
                          .join(", ")}
                      </p>
                    </>
                  )}
                  {people.languages.length > 0 && (
                    <>
                      <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
                        Língua(s):
                      </h6>
                      <p className="card-text fs-6">
                        {people.languages.map((lang) => lang.name).join(", ")}
                      </p>
                    </>
                  )}
                  {people.regions.length > 0 && (
                    <>
                      <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
                        Região(ões):
                      </h6>
                      <p className="card-text fs-6">
                        {people.regions.map((region) => region.name).join(", ")}
                      </p>
                    </>
                  )}
                  {people.terminologies.length > 0 && (
                    <>
                      <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
                        Terminologia(s):
                      </h6>
                      <p className="card-text fs-6">
                        {people.terminologies
                          .map((term) => term.term)
                          .join(", ")}
                      </p>
                    </>
                  )}
                </div>
              ))}
          </div>
          <div className="card-footer bg-body border-top-0 mt-3">
            <div className="d-flex justify-content-between align-items-center mt-3">
              {isAdmin && (
                <div>
                  <button
                    className="btn btn-primary rounded-2 me-2"
                    onClick={() => setIsEditing(true)}
                  >
                    <i className="bi bi-pencil-square me-2"></i>Editar
                  </button>
                  <button
                    className="btn btn-danger rounded-2 me-2"
                    onClick={handleDelete}
                  >
                    <i className="bi bi-trash me-2"></i>Deletar
                  </button>
                </div>
              )}
              <Link
                href="/original-peoples"
                className="btn btn-outline-secondary rounded-2"
              >
                <i className="bi bi-arrow-left-square me-2"></i>Voltar
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
