"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { handleAuthError } from "@/utils/authUtils";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type OriginalPeople = { id: number; name: string };

type Region = {
  id: number;
  name: string;
  description: string;
  state: string;
  municipalities: string;
  geographicReference: string;
  biome: string;
  createdAt: string;
  updatedAt: string;
  people: OriginalPeople[];
};

interface RegionFormState {
  name: string;
  description: string;
  state: string;
  municipalities: string;
  geographicReference: string;
  biome: string;
  peopleIds: number[];
}

interface RegionFormProps {
  initialData?: Region | null;
  onSave: () => void;
  onCancel: () => void;
}

const brazilianStates = [
  "Acre",
  "Alagoas",
  "Amapá",
  "Amazonas",
  "Bahia",
  "Ceará",
  "Distrito Federal",
  "Espírito Santo",
  "Goiás",
  "Maranhão",
  "Mato Grosso",
  "Mato Grosso do Sul",
  "Minas Gerais",
  "Pará",
  "Paraíba",
  "Paraná",
  "Pernambuco",
  "Piauí",
  "Rio de Janeiro",
  "Rio Grande do Norte",
  "Rio Grande do Sul",
  "Rondônia",
  "Roraima",
  "Santa Catarina",
  "São Paulo",
  "Sergipe",
  "Tocantins",
].sort();

export default function RegionForm({
  initialData,
  onSave,
  onCancel,
}: RegionFormProps) {
  const router = useRouter();
  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [formState, setFormState] = useState<RegionFormState>({
    name: initialData?.name || "",
    description: initialData?.description || "",
    state: initialData?.state || "",
    municipalities: initialData?.municipalities || "",
    geographicReference: initialData?.geographicReference || "",
    biome: initialData?.biome || "",
    peopleIds: initialData?.people.map((p) => p.id) || [],
  });

  const [availablePeople, setAvailablePeople] = useState<OriginalPeople[]>([]);
  const [peopleSearchTerm, setPeopleSearchTerm] = useState("");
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

      // Buscar Povos Originários
      const peopleRes = await fetch("http://localhost:4000/original-peoples", {
        headers,
      });

      if (handleAuthError(peopleRes.status, router)) return;
      if (peopleRes.ok) {
        setAvailablePeople(await peopleRes.json());
      } else {
        console.error(
          "Falha ao carregar povos originários:",
          await peopleRes.text()
        );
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

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const id = parseInt(e.target.value, 10);

    setFormState((prev) => ({
      ...prev,
      peopleIds: e.target.checked
        ? [...prev.peopleIds, id]
        : prev.peopleIds.filter((item) => item !== id),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const isEditing = !!initialData;

    const url = isEditing
      ? `http://localhost:4000/regions/${initialData.id}`
      : "http://localhost:4000/regions";

    const method = isEditing ? "PATCH" : "POST";

    // Trata campos vazios para enviar null ao backend
    const payload = {
      ...formState,
      geographicReference: formState.geographicReference || null,
      biome: formState.biome || null,
    };

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Autenticação necessária.");

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(await res.text());

      alert(`Região ${isEditing ? "atualizada" : "criada"} com sucesso!`);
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

  return (
    <div className="card shadow mt-5 mb-5 border rounded-1">
      <div className="card-body p-0">
        <div className="bg-primary p-3 rounded-top-1">
          <h4 className="card-title text-center text-white m-0 fs-5">
            <i className="bi bi-pencil-square me-2"></i>
            {initialData ? "Editar Região" : "Nova Região"}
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
              placeholder="Ex: Itaparica..."
              value={formState.name}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="mb-3">
            <label
              htmlFor="state"
              className="form-label fw-semibold text-muted ms-1"
            >
              Estado
            </label>
            <select
              className="form-select rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="state"
              name="state"
              value={formState.state}
              onChange={handleSelectChange}
              required
            >
              <option value="" disabled>
                Selecione um Estado...
              </option>
              {brazilianStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label
              htmlFor="municipalities"
              className="form-label fw-semibold text-muted ms-1"
            >
              Município(s)
            </label>
            <input
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="municipalities"
              name="municipalities"
              placeholder="Cite municípios próximos..."
              value={formState.municipalities}
              onChange={handleFormChange}
              required
            ></input>
          </div>

          <div className="mb-3">
            <label
              htmlFor="geographicReference"
              className="form-label fw-semibold text-muted ms-1"
            >
              Referência Geográfica (Opcional)
            </label>
            <input
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="geographicReference"
              name="geographicReference"
              placeholder="Descreva alguma característica do lugar..."
              value={formState.geographicReference}
              onChange={handleFormChange}
            ></input>
          </div>

          <div className="mb-3">
            <label
              htmlFor="biome"
              className="form-label fw-semibold text-muted ms-1"
            >
              Bioma (Opcional)
            </label>
            <input
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="biome"
              name="biome"
              placeholder="Ex: Caatinga..."
              value={formState.biome}
              onChange={handleFormChange}
            ></input>
          </div>

          <div className="mb-4">
            <label
              htmlFor="description"
              className="form-label fw-semibold text-muted ms-1"
            >
              Descrição
            </label>
            <textarea
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="description"
              name="description"
              rows={2}
              placeholder="Características da região..."
              value={formState.description}
              onChange={handleFormChange}
              required
            ></textarea>
          </div>

          {/* Seção de Relacionamento - Bloco Principal */}
          <div className="row mb-4">
            {/* Bloco Povos Originários */}
            <div className="mb-4">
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
                      <span className="input-group-text">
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
                      {filteredPeople.map((person) => (
                        <div className="form-check" key={person.id}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`person-${person.id}`}
                            value={person.id}
                            checked={formState.peopleIds.includes(person.id)}
                            onChange={(e) => handleCheckboxChange(e)}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`person-${person.id}`}
                          >
                            {person.name}
                          </label>
                        </div>
                      ))}
                      {filteredPeople.length === 0 && (
                        <p className="text-muted fst-italic m-0">
                          Nenhum povo encontrado com esse nome.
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
