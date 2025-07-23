"use client";

import { useAuth } from "@/app/contexts/auth.context";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import RegionForm from "../regionForm";

type OriginalPeople = { id: number; name: string };

type Region = {
  id: number;
  name: string;
  description: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  people: OriginalPeople[];
};

export default function RegionDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [region, setRegion] = useState<Region | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRegion = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Você precisa estar logado para ver esta região.");
        return;
      }
      const res = await fetch(`http://localhost:4000/regions/${id}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error("Falha ao buscar região.");
      }
      const data: Region = await res.json();
      setRegion(data);
    } catch (err) {
      console.error("Erro ao carregar região:", err);
      setError((err as Error).message || "Ocorreu um erro desconhecido.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchRegion();
    }
  }, [id, fetchRegion]);

  const handleDelete = async () => {
    if (!confirm("Tem certeza que deseja deletar? Esta ação é irreversível."))
      return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:4000/regions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Falha ao deletar.");
      alert("Região deletada com sucesso!");
      router.push("/regions");
    } catch (err) {
      alert((err as Error).message);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    fetchRegion();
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
        <p className="mt-3 fs-5">Carregando região...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container w-100 min-vh-100 pt-5 mt-5">
        <div className="alert alert-danger text-center shadow-sm" role="alert">
          <h4 className="alert-heading">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>Ops! Algo
            deu errado.
          </h4>
          <p className="mb-0">{error}</p>
          <hr className="my-2" />
          <p className="mb-0">
            Por favor, verifique sua conexão ou se você está logado. Se o
            problema persistir, tente novamente mais tarde.
          </p>
          {error.includes("logado") && (
            <Link href="/login" className="btn btn-primary mt-3">
              Fazer login
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (!region) {
    return (
      <div className="container w-100 min-vh-100 pt-5 mt-5">
        <div className="alert alert-warning text-center shadow-sm">
          Região não encontrada. Pode ter sido removido ou a busca está
          incorreta.
        </div>
      </div>
    );
  }

  return (
    <div className="container w-100 min-vh-100 pt-5 mt-5">
      {/* 4. Lógica para alternar entre visualização e edição */}
      {isAdmin && isEditing ? (
        <RegionForm
          initialData={region}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <div className="mx-auto card shadow p-4 border-0 rounded-2">
          <div className="card-body">
            <h2 className="card-title text-primary mb-4 fw-bold">
              {region.name}
            </h2>
            <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
              Localidade:
            </h6>
            <p className="card-text fs-6">{region.location}</p>
            <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
              Descrição:
            </h6>
            <p className="card-text fs-6">{region.description}</p>

            {/* Relacionamento Povos */}
            {region.people.length > 0 && (
              <div>
                <h6 className="card-subtitle text-primary mb-2 mt-3 fw-semibold border-top pt-3">
                  Relacionamento:
                </h6>
                <h6 className="card-subtitle text-muted mb-2 mt-3 fw-bold">
                  Povo(s):
                </h6>
                <p className="card-text fs-6">
                  {region.people.map((p) => p.name).join(", ")}
                </p>
              </div>
            )}
          </div>
          <div className="card-footer bg-body border-top-0 mt-3">
            {isAdmin && (
              <div className="d-flex justify-content-between align-items-center mt-3">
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

                <Link
                  href="/regions"
                  className="btn btn-outline-dark rounded-2"
                >
                  <i className="bi bi-arrow-left-square me-2"></i>Voltar
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
