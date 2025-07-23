"use client";

import { useAuth } from "@/app/contexts/auth.context";
import { handleAuthError } from "@/utils/authUtils";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type Language = { id: number; name: string };

type OriginalPeople = { id: number; name: string };

type Terminology = {
  id: number;
  term: string;
  definition: string;
  context: string;
  languages: Language[];
  people: OriginalPeople[];
};

interface TerminologyFormState {
  term: string;
  definition: string;
  context: string;
  languageIds: number[];
  peopleIds: number[];
}

interface TerminologyFormProps {
  initialData?: Terminology | null;
  onSave: () => void;
  onCancel: () => void;
}

export default function TerminologyForm({
  initialData,
  onSave,
  onCancel,
}: TerminologyFormProps) {
  const router = useRouter();
  const { userRole } = useAuth();
  const isAdmin = userRole === "ADMIN";

  const [formState, setFormState] = useState<TerminologyFormState>({
    term: initialData?.term || "",
    definition: initialData?.definition || "",
    context: initialData?.context || "",
    languageIds: initialData?.languages.map((lang) => lang.id) || [],
    peopleIds: initialData?.people.map((p) => p.id) || [],
  });

  const [availableLanguages, setAvailableLanguages] = useState<Language[]>([]);
  const [availablePeople, setAvailablePeople] = useState<OriginalPeople[]>([]);
  const [languageSearchTerm, setLanguageSearchTerm] = useState("");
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

      // Buscar línguas
      const langRes = await fetch("http://localhost:4000/languages", {
        headers,
      });

      if (handleAuthError(langRes.status, router)) return;
      if (langRes.ok) {
        setAvailableLanguages(await langRes.json());
      } else {
        console.error("Falha ao carregar línguas:", await langRes.text());
      }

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

  const handleCheckboxChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "language" | "people"
  ) => {
    const id = parseInt(e.target.value, 10);
    const key = type === "language" ? "languageIds" : "peopleIds";
    setFormState((prev) => ({
      ...prev,
      [key]: e.target.checked
        ? [...prev[key], id]
        : prev[key].filter((item) => item !== id),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const isEditing = !!initialData;
    const url = isEditing
      ? `http://localhost:4000/terminologies/${initialData.id}`
      : "http://localhost:4000/terminologies";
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

      alert(`Terminologia ${isEditing ? "atualizada" : "criada"} com sucesso!`);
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

  const filteredLanguage = availableLanguages
    .filter((lang) =>
      lang.name.toLowerCase().includes(languageSearchTerm.toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name));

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
            {initialData ? "Editar Terminologia" : "Nova Terminologia"}
          </h4>
        </div>
        <form className="p-4 mt-1 m-2" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label
              htmlFor="term"
              className="form-label fw-semibold text-muted ms-1"
            >
              Termo
            </label>
            <input
              type="text"
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="term"
              name="term"
              placeholder="Ex: Eita..."
              value={formState.term}
              onChange={handleFormChange}
              required
            />
          </div>
          <div className="mb-3">
            <label
              htmlFor="definition"
              className="form-label fw-semibold text-muted ms-1"
            >
              Definição
            </label>
            <textarea
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="definition"
              name="definition"
              rows={2}
              placeholder="Significação do termo..."
              value={formState.definition}
              onChange={handleFormChange}
              required
            ></textarea>
          </div>
          <div className="mb-4">
            <label
              htmlFor="context"
              className="form-label fw-semibold text-muted ms-1"
            >
              Contexto
            </label>
            <textarea
              className="form-control form-control-lg rounded-2 py-2 px-3 fs-6 shadow-sm"
              id="context"
              name="context"
              rows={2}
              placeholder="Circunstância na qual o termo se aplica..."
              value={formState.context}
              onChange={handleFormChange}
              required
            ></textarea>
          </div>

          {/* Seção de Relacionamento - Bloco Principal */}
          <div className="row mb-4">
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
                        placeholder="Pesquisar línguas..."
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
                            checked={formState.languageIds.includes(lang.id)}
                            onChange={(e) =>
                              handleCheckboxChange(e, "language")
                            }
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

            {/* Bloco Povos Originários */}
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
                            onChange={(e) => handleCheckboxChange(e, "people")}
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
