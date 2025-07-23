"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { handleAuthError } from "@/utils/authUtils";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type OriginalPeople = {
  id: number;
  name: string;
};

type Terminology = {
  id: number;
  term: string;
};

type Language = {
  id: number;
  name: string;
  active: string;
  speakers: number;
  createdAt: string;
  updatedAt: string;
  people: OriginalPeople[];
  terminologies: Terminology[];
};

interface LanguageFormState {
  name: string;
  active: string;
  speakers: number;
  peopleIds: number[];
  terminologiesIds: number[];
}

interface LanguageFormProps {
  initialData?: Language | null;
  onSave: () => void;
  onCancel: () => void;
}

export default function LanguageForm({
  initialData,
  onSave,
  onCancel,
}: LanguageFormProps) {
  const router = useRouter();
  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [formState, setFormState] = useState<LanguageFormState>({
    name: initialData?.name || "",
    active: initialData?.active || "",
    speakers: initialData?.speakers || 0,
    peopleIds: initialData?.people.map((p) => p.id) || [],
    terminologiesIds: initialData?.terminologies.map((t) => t.id) || [],
  });

  const [availablePeople, setAvailablePeople] = useState<OriginalPeople[]>([]);
  const [peopleSearchTerm, setPeopleSearchTerm] = useState("");

  const [availableTerminologies, setAvailableTerminologies] = useState<
    Terminology[]
  >([]);
  const [terminologySearchTerm, setTerminologySearchTerm] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRelatedData = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      // Buscar Povos
      const peopleRes = await fetch("http://localhost:4000/original-peoples", {
        headers,
      });

      if (handleAuthError(peopleRes.status, router)) return;
      if (peopleRes.ok) {
        setAvailablePeople(await peopleRes.json());
      } else {
        console.error("Falha ao carregar povos:", await peopleRes.text());
      }

      // Buscar Terminologias
      const termRes = await fetch("http://localhost:4000/terminologies", {
        headers,
      });

      if (handleAuthError(termRes.status, router)) return;
      if (termRes.ok) {
        setAvailableTerminologies(await termRes.json());
      } else {
        console.error("Falha ao carregar terminologias:", await termRes.text());
      }
    } catch (err) {
      console.error("Erro na busca de dados relacionados:", err);
    }
  }, [router]);

  useEffect(() => {
    fetchRelatedData();
  }, [fetchRelatedData]);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "people" | "term"
  ) => {
    const id = parseInt(e.target.value, 10);

    const keyMap = {
      people: "peopleIds",
      term: "terminologiesIds",
    } as const;

    const key = keyMap[type];

    setFormState((prev) => {
      const currentIds = prev[key];
      const newIds = e.target.checked
        ? [...currentIds, id]
        : currentIds.filter((item) => item !== id);

      return {
        ...prev,
        [key]: newIds,
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const isEditing = !!initialData;
    const url = isEditing
      ? `http://localhost:4000/languages/${initialData.id}`
      : "http://localhost:4000/languages";
    const method = isEditing ? "PATCH" : "POST";

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Autenticação necessária.");

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formState),
      });

      if (!res.ok) throw new Error(await res.text());

      alert(`Língua ${isEditing ? "atualizada" : "criada"} com sucesso!`);
      onSave();
    } catch (err: unknown) {
      setError(
        (err instanceof Error ? err.message : String(err)) ||
          "Ocorreu um erro ao cadastrar dados. " + error
      );
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin) return null;

  const filteredPeople = availablePeople
    .filter((name) =>
      name.name.toLowerCase().includes(peopleSearchTerm.toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  const filteredTerminology = availableTerminologies
    .filter((term) =>
      term.term.toLowerCase().includes(terminologySearchTerm.toLowerCase())
    )
    .sort((a, b) => a.term.localeCompare(b.term));

  return (
    <div className="card shadow mt-5 mb-5 border rounded-1">
      <div className="card-body p-0">
        <div className="bg-primary p-3 rounded-top-1">
          <h4 className="card-title text-center text-white m-0 fs-5">
            <i className="bi bi-pencil-square me-2"></i>
            {initialData ? "Editar Língua" : "Nova Língua"}
          </h4>
        </div>
        <form className="p-4 mt-1 m-2" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label
              htmlFor="name"
              className="form-label fw-semibold text-muted ms-1"
            >
              Nome
            </label>
            <input
              type="text"
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="name"
              name="name"
              placeholder="Ex: Pankará..."
              value={formState.name}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="mb-3 form-check form-check-inline p-0">
            <label className="form-label d-block fw-semibold text-muted ms-1">
              Atividade da língua
            </label>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                id="active"
                name="active"
                value="active"
                checked={formState.active === "active"}
                onChange={handleFormChange}
              />
              <label htmlFor="active" className="form-check-label">
                Ativa
              </label>
            </div>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                id="inactive"
                name="active"
                value="inactive"
                checked={formState.active === "inactive"}
                onChange={handleFormChange}
              />
              <label htmlFor="inactive" className="form-check-label">
                Inativa
              </label>
            </div>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                id="unknown"
                name="active"
                value="unknown"
                checked={formState.active === "unknown"}
                onChange={handleFormChange}
              />
              <label htmlFor="unknown" className="form-check-label">
                Não sei
              </label>
            </div>
          </div>

          <div className="mb-4">
            <label
              htmlFor="speakers"
              className="form-label fw-semibold text-muted ms-1"
            >
              Nº de falantes (Estimativa)
            </label>
            <input
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="speakers"
              name="speakers"
              min={0}
              value={formState.speakers}
              onChange={handleFormChange}
              required
            ></input>
          </div>

          {/* Seção de Relacionamento - Bloco Principal */}
          <div className="row mb-4">
            {/* Bloco Povos */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold text-muted mb-2 ms-1">
                Vincular Povo(s) Originário(s) (Opcional)
              </label>
              <div className="p-3 border rounded-3 shadow-sm">
                {availablePeople.length === 0 ? (
                  <p className="text-info fst-italic m-0">
                    <i className="bi bi-info-circle me-1"></i>
                    Ainda não há povos originários registrados para vincular.
                  </p>
                ) : (
                  <>
                    {/* Campo de busca */}
                    <div className="input-group mb-3">
                      <span className="input-group-text bg-body">
                        <i className="bi bi-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control shadow-none"
                        placeholder="Pesquisar povo..."
                        value={peopleSearchTerm}
                        onChange={(e) => setPeopleSearchTerm(e.target.value)}
                      />
                    </div>

                    <p className="text-muted fw-semibold mb-2">
                      Povos Originários:
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      {filteredPeople.map((people) => (
                        <div className="form-check" key={people.id}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`people-${people.id}`}
                            value={people.id}
                            checked={formState.peopleIds.includes(people.id)}
                            onChange={(e) => handleCheckboxChange(e, "people")}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`people-${people.id}`}
                          >
                            {people.name}
                          </label>
                        </div>
                      ))}
                      {filteredPeople.length === 0 && (
                        <p className="text-muted fst-italic m-0">
                          Nenhum povo originário encontrado com esse nome.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Bloco Terminologias */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold text-muted mb-2 ms-1">
                Vincular Terminologia(s) (Opcional)
              </label>
              <div className="p-3 border rounded-3 shadow-sm">
                {availableTerminologies.length === 0 ? (
                  <p className="text-info fst-italic m-0">
                    <i className="bi bi-info-circle me-1"></i>
                    Ainda não há terminologias registradas para vincular.
                  </p>
                ) : (
                  <>
                    {/* Campo de busca */}
                    <div className="input-group mb-3">
                      <span className="input-group-text bg-body">
                        <i className="bi bi-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control shadow-none"
                        placeholder="Pesquisar terminologia..."
                        value={terminologySearchTerm}
                        onChange={(e) =>
                          setTerminologySearchTerm(e.target.value)
                        }
                      />
                    </div>

                    <p className="text-muted fw-semibold mb-2">
                      Terminologias:
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      {filteredTerminology.map((term) => (
                        <div className="form-check" key={term.id}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`term-${term.id}`}
                            value={term.id}
                            checked={formState.terminologiesIds.includes(
                              term.id
                            )}
                            onChange={(e) => handleCheckboxChange(e, "term")}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`term-${term.id}`}
                          >
                            {term.term}
                          </label>
                        </div>
                      ))}
                      {filteredTerminology.length === 0 && (
                        <p className="text-muted fst-italic m-0">
                          Nenhuma terminologia encontrada com esse nome.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-2">
            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={onCancel}
            >
              <i className="bi bi-x-square me-2"></i>Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-outline-primary"
              disabled={loading}
            >
              <i className="bi bi-save me-2"></i>
              {loading
                ? "Salvando..."
                : initialData
                ? "Salvar Alterações"
                : "Cadastrar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
