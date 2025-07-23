import Link from "next/link";

export default function NotFound() {
  return (
    <div className="aligm-items-center">
      <h1>Página não encontrada.</h1>
      <p>
        A página que você tentou acessar não existe, verifique o caminho
        novamente!
      </p>
      <Link href="/">
        <p>Clique para voltar à página inicial.</p>
      </Link>
    </div>
  );
}
