import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pb-24 pt-36">
      <div className="wrap max-w-2xl text-center">
        <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-xs font-bold uppercase text-white">
          Error 404
        </span>
        <h1 className="ravel-h mt-4 text-5xl sm:text-7xl">Compás perdido.</h1>
        <p className="mt-4 text-base text-[#100d0c]/80">
          La página que buscas no existe o todavía no se encuentra disponible. Puedes volver al
          inicio o probar nuestro recomendador de cajones e instrumentos de percusión.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn text-base">
            Volver al Inicio
          </Link>
          <Link href="/recomendador/" className="more">
            Abrir Recomendador
          </Link>
        </div>
      </div>
    </section>
  );
}
