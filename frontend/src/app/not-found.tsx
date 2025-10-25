import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center min-vh-100 text-center px-3">
      <div
        className="alert alert shadow rounded-4 p-5 w-100"
        style={{ maxWidth: "600px" }}
      >
        <div className="mb-3">
          <i className="bi bi-door-closed fs-1"></i>
        </div>
        <h3 className="fw-bold mb-3">Página não encontrada.</h3>
        <p className="text-muted mb-4">
          A página que você tentou acessar não existe, verifique o caminho e
          tente novamente.
        </p>
        <Link href="/" className="btn btn-success">
          <p className="m-0 p-0">
            <i className="bi bi-arrow-left-square me-2"></i>
            Página Inicial
          </p>
        </Link>
      </div>
    </div>
  );
}
