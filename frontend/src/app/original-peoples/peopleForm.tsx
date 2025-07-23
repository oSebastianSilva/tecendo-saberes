"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { handleAuthError } from "@/utils/authUtils";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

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
  aspects: CulturalAspect[];
  languages: Language[];
  regions: Region[];
  terminologies: Terminology[];
};

interface OriginalPeopleFormState {
  name: string;
  description: string;
  estimatedPopulation: number;
  aspectsIds: number[];
  languagesIds: number[];
  regionsIds: number[];
  terminologiesIds: number[];
}

interface OriginalPeopleFormProps {
  initialData?: OriginalPeople | null;
  onSave: () => void;
  onCancel: () => void;
}

export default function OriginalPeopleForm({
  initialData,
  onSave,
  onCancel,
}: OriginalPeopleFormProps) {
  const router = useRouter();
  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [formState, setFormState] = useState<OriginalPeopleFormState>({
    name: initialData?.name || "",
    estimatedPopulation: initialData?.estimatedPopulation || 0,
    description: initialData?.description || "",
    aspectsIds: initialData?.aspects.map((a) => a.id) || [],
    languagesIds: initialData?.languages.map((l) => l.id) || [],
    regionsIds: initialData?.regions.map((r) => r.id) || [],
    terminologiesIds: initialData?.terminologies.map((t) => t.id) || [],
  });

  const [availableAspects, setAvailableAspects] = useState<CulturalAspect[]>(
    []
  );
  const [aspectSearchTerm, setAspectSearchTerm] = useState("");

  const [availableLanguages, setAvailableLanguages] = useState<Language[]>([]);
  const [languageSearchTerm, setLanguageSearchTerm] = useState("");

  const [availableRegions, setAvailableRegions] = useState<Region[]>([]);
  const [regionSearchTerm, setRegionSearchTerm] = useState("");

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

      // Buscar Aspectos Culturais
      const aspectRes = await fetch("http://localhost:4000/cultural-aspects", {
        headers,
      });

      if (handleAuthError(aspectRes.status, router)) return;
      if (aspectRes.ok) {
        setAvailableAspects(await aspectRes.json());
      } else {
        console.error(
          "Falha ao carregar aspectos culturais:",
          await aspectRes.text()
        );
      }

      // Buscar Línguas
      const langRes = await fetch("http://localhost:4000/languages", {
        headers,
      });

      if (handleAuthError(langRes.status, router)) return;
      if (langRes.ok) {
        setAvailableLanguages(await langRes.json());
      } else {
        console.error("Falha ao carregar línguas:", await langRes.text());
      }

      // Buscar Regiões
      const regionRes = await fetch("http://localhost:4000/regions", {
        headers,
      });

      if (handleAuthError(regionRes.status, router)) return;
      if (regionRes.ok) {
        setAvailableRegions(await regionRes.json());
      } else {
        console.error("Falha ao carregar regiões:", await regionRes.text());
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
    type: "aspect" | "lang" | "region" | "term"
  ) => {
    const id = parseInt(e.target.value, 10);

    const keyMap = {
      aspect: "aspectsIds",
      lang: "languagesIds",
      region: "regionsIds",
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
      ? `http://localhost:4000/original-peoples/${initialData.id}`
      : "http://localhost:4000/original-peoples";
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

      alert(
        `Povo originário ${isEditing ? "atualizado" : "criado"} com sucesso!`
      );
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

  const filteredAspects = availableAspects
    .filter((name) =>
      name.name.toLowerCase().includes(aspectSearchTerm.toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  const filteredLanguage = availableLanguages
    .filter((name) =>
      name.name.toLowerCase().includes(aspectSearchTerm.toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  const filteredRegion = availableRegions
    .filter((name) =>
      name.name.toLowerCase().includes(aspectSearchTerm.toLowerCase())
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
            {initialData ? "Editar Povo Originário" : "Novo Povo Originário"}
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

          <div className="mb-3">
            <label
              htmlFor="estimatedPopulation"
              className="form-label fw-semibold text-muted ms-1"
            >
              População (Nº) (Estimativa)
            </label>
            <input
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="estimatedPopulation"
              name="estimatedPopulation"
              min={0}
              value={formState.estimatedPopulation}
              onChange={handleFormChange}
              required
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
              placeholder="Características do povo originário..."
              value={formState.description}
              onChange={handleFormChange}
              required
            ></textarea>
          </div>

          {/* Seção de Relacionamento - Bloco Principal */}
          <div className="row mb-4">
            {/* Bloco Aspectos */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold text-muted mb-2 ms-1">
                Vincular Aspecto(s) Cultural(is) (Opcional)
              </label>
              <div className="p-3 border rounded-3 shadow-sm">
                {availableAspects.length === 0 ? (
                  <p className="text-info fst-italic m-0">
                    <i className="bi bi-info-circle me-1"></i>
                    Ainda não há aspectos culturais registrados para vincular.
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
                        placeholder="Pesquisar aspecto..."
                        value={aspectSearchTerm}
                        onChange={(e) => setAspectSearchTerm(e.target.value)}
                      />
                    </div>

                    <p className="text-muted fw-semibold mb-2">
                      Aspectos Culturais:
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      {filteredAspects.map((aspect) => (
                        <div className="form-check" key={aspect.id}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`aspect-${aspect.id}`}
                            value={aspect.id}
                            checked={formState.aspectsIds.includes(aspect.id)}
                            onChange={(e) => handleCheckboxChange(e, "aspect")}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`aspect-${aspect.id}`}
                          >
                            {aspect.name}
                          </label>
                        </div>
                      ))}
                      {filteredAspects.length === 0 && (
                        <p className="text-muted fst-italic m-0">
                          Nenhum aspecto cultural encontrado com esse nome.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Bloco Línguas */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold text-muted mb-2 ms-1">
                Vincular Língua(s) (Opcional)
              </label>
              <div className="p-3 border rounded-3 shadow-sm">
                {availableLanguages.length === 0 ? (
                  <p className="text-info fst-italic m-0">
                    <i className="bi bi-info-circle me-1"></i>
                    Ainda não há línguas registradas para vincular.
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
                        placeholder="Pesquisar língua..."
                        value={languageSearchTerm}
                        onChange={(e) => setLanguageSearchTerm(e.target.value)}
                      />
                    </div>

                    <p className="text-muted fw-semibold mb-2">Línguas:</p>
                    <div className="d-flex flex-wrap gap-3">
                      {filteredLanguage.map((lang) => (
                        <div className="form-check" key={lang.id}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`lang-${lang.id}`}
                            value={lang.id}
                            checked={formState.languagesIds.includes(lang.id)}
                            onChange={(e) => handleCheckboxChange(e, "lang")}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`lang-${lang.id}`}
                          >
                            {lang.name}
                          </label>
                        </div>
                      ))}
                      {filteredLanguage.length === 0 && (
                        <p className="text-muted fst-italic m-0">
                          Nenhuma língua encontrada com esse nome.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Bloco Região */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold text-muted mb-2 ms-1">
                Vincular Região(s) (Opcional)
              </label>
              <div className="p-3 border rounded-3 shadow-sm">
                {availableRegions.length === 0 ? (
                  <p className="text-info fst-italic m-0">
                    <i className="bi bi-info-circle me-1"></i>
                    Ainda não há regiões registradas para vincular.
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
                        placeholder="Pesquisar região..."
                        value={regionSearchTerm}
                        onChange={(e) => setRegionSearchTerm(e.target.value)}
                      />
                    </div>

                    <p className="text-muted fw-semibold mb-2">Regiões:</p>
                    <div className="d-flex flex-wrap gap-3">
                      {filteredRegion.map((region) => (
                        <div className="form-check" key={region.id}>
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id={`region-${region.id}`}
                            value={region.id}
                            checked={formState.regionsIds.includes(region.id)}
                            onChange={(e) => handleCheckboxChange(e, "region")}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`region-${region.id}`}
                          >
                            {region.name}
                          </label>
                        </div>
                      ))}
                      {filteredRegion.length === 0 && (
                        <p className="text-muted fst-italic m-0">
                          Nenhuma região encontrada com esse nome.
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
