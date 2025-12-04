import Link from "next/link";

export default function Charte() {
  return (
    <div className="min-h-screen bg-black text-green-500 font-mono p-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/server"
          className="hover:text-green-300 underline mb-4 inline-block"
        >
          ← Retour
        </Link>

        <h1 className="text-2xl mb-6 border-b border-green-500 pb-2">
          CHARTE DES MÉCHANTS
        </h1>

        <div className="space-y-4 text-sm">
          <section>
            <h2 className="text-lg mb-2">Article 1 : Notre but</h2>
            <p>Être le plus méchant possible.</p>
          </section>

          <section>
            <h2 className="text-lg mb-2">Article 2 : Haine de Noël</h2>
            <p>
              Nous détestons Noël et tout ce qui s'y rapporte. Pas de pitié pour
              les lutins, les rennes ou le Père Noël.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
