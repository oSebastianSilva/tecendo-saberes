import Image from "next/image";

export default function Home() {
  return (
    <main className="container py-5">
      <div className="text-center mb-5">
        <header>
          <Image
            src="/ifpe.logo.svg"
            alt="logo"
            width={200}
            height={200}
            className="mx-auto mt-5 px-2 bg-white rounded-5"
          />

          <h1 className="display-4 fw-bold mt-4">
            Pesquise, conheça, preserve!
          </h1>
          <h2 className="h4 fw-light text-muted mt-2 fw-medium mb-4">
            Conectando tecnologia à preservação cultural dos povos originários.
          </h2>
          <p className="lead col-lg-8 mx-auto">
            Bem-vindo à Tecendo Saberes, uma ponte digital para o vasto universo
            das línguas, terminologias e culturas dos povos originários do
            Brasil.
          </p>
        </header>
      </div>

      <hr></hr>
      <section id="sobre" className="my-2 py-2">
        <div className="col-lg-20 mx-auto">
          <h3 className="h4 fw-bold text-success mt-5">Sobre</h3>
          <p>
            O projeto TECENDO SABERES nasceu da percepção da urgente necessidade
            de ferramentas práticas para documentar e disseminar a riqueza
            cultural dos povos originários. O Brasil é um país multiétnico, com
            uma população composta por diferentes grupos indígenas. Esses grupos
            são os mais antigos do país e representam uma parte importante de
            sua diversidade cultural. A luta pela preservação e valorização da
            cultura indígena ainda é hoje uma questão urgente e necessária para
            a construção de uma sociedade mais justa e inclusiva.
          </p>
          <h3 className="h4 fw-bold text-success mt-5">Missão</h3>
          <p>
            Promover a valorização das culturas originárias, facilitando o
            acesso ao conhecimento e incentivando práticas educacionais
            inovadoras e interculturais.
          </p>
          <h3 className="h4 fw-bold text-success mt-5">Metodologia</h3>
          <ul className="list-unstyled mt-3">
            <li className="mb-2">
              <i className="bi bi-check-circle-fill text-success me-2"></i>
              <strong>Levantamento de Requisitos:</strong> Entendendo as
              necessidades.
            </li>
            <li className="mb-2">
              <i className="bi bi-check-circle-fill text-success me-2"></i>
              <strong>Estruturação de Dados:</strong> Modelagem de um banco
              escalável.
            </li>
            <li className="mb-2">
              <i className="bi bi-check-circle-fill text-success me-2"></i>
              <strong>Desenvolvimento e Testes:</strong> Validação contínua.
            </li>
            <li className="mb-2">
              <i className="bi bi-check-circle-fill text-success me-2"></i>
              <strong>Documentação:</strong> Garantindo o uso simples e eficaz.
            </li>
          </ul>
        </div>
      </section>

      <section id="recursos" className="my-5 py-5 bg-body-secondary rounded-4">
        <div className="container">
          <h2 className="display-5 fw-bold text-center mb-3">Recursos</h2>
          <p className="lead text-center col-lg-8 mx-auto mb-5">
            Explore os repositórios, acesse a documentação técnica e o guia
            prático para começar a utilizar a API em seus projetos.
          </p>

          {/* Grid de Cards do Bootstrap */}
          <div className="row g-4 justify-content-center px-3">
            {/* Card GitHub */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center d-flex flex-column">
                  <i className="bi bi-github fs-1 text-success mb-3"></i>
                  <h5 className="card-title fw-bold">GitHub</h5>
                  <p className="card-text text-muted small">
                    Explore o código-fonte, contribua ou reporte issues.
                  </p>
                  <a
                    href="https://github.com/oSebastianSilva/tecendo-saberes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-success mt-auto"
                  >
                    Acessar Repositório
                  </a>
                </div>
              </div>
            </div>

            {/* Card Documentação */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center d-flex flex-column">
                  <i className="bi bi-journal-text fs-1 text-primary mb-3"></i>
                  <h5 className="card-title fw-bold">Documentação</h5>
                  <p className="card-text text-muted small">
                    Consulte endpoints, modelos de dados e exemplos.
                  </p>
                  <a
                    href="https://docs.google.com/document/d/1V3IHMRCf4QN29JWKr7QEm8T-o-OoaKvtMSy97KDmaIg/export?format=pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-primary mt-auto"
                  >
                    Ver Docs
                  </a>
                </div>
              </div>
            </div>

            {/* Card Guia de Uso */}
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center d-flex flex-column">
                  <i className="bi bi-compass fs-1 mb-3"></i>
                  <h5 className="card-title fw-bold">Guia de Uso</h5>
                  <p className="card-text text-muted small">
                    Passos práticos para fazer suas primeiras requisições.
                  </p>
                  <a
                    href="https://docs.google.com/document/d/17LGSKBV5PhPgJh8R30MrDOZO9mbLsaHhngVYQ3qmXIs/export?format=pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-secondary mt-auto"
                  >
                    Consultar Guia
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
