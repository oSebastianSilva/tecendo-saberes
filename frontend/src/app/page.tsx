import Image from "next/image";

export default function Home() {
  return (
    <div className="d-flex min-vh-100 justify-content-center pt-5 ms-5 me-5 mt-3">
      <div className="text-center mw-75">
        <Image
          src="/ifpe.logo.svg"
          alt="logo"
          width={200}
          height={200}
          className="mt-5"
        />
        <div className="mt-3 m-5 w-75 mx-auto text-center">
          <h1 className="fs-2">Pesquise, conheça, preserve!</h1>
          <p className="fs-6 mt-3">
            Acesse povos originários, línguas, terminologias culturais e muito
            mais! Tecendo Saberes: Conexões entre Tecnologia e a Preservação da
            Cultura dos Povos Originários, um projeto que busca promover a
            valorização das línguas e terminologias dos povos originários
            brasileiros.
          </p>
        </div>
      </div>
    </div>
  );
}
