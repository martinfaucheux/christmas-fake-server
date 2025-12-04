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
          📜 CHARTE DES MÉCHANTS
        </h1>

        <div className="space-y-4 text-sm">
          <section>
            <h2 className="text-lg mb-2">Article 1 : Discrétion absolue</h2>
            <p>
              Toute opération doit être menée dans le plus grand secret. Les
              communications sont chiffrées et les lieux de rencontre changent
              régulièrement.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-2">Article 2 : Fidélité au groupe</h2>
            <p>
              La trahison est punie de l&apos;exclusion immédiate et définitive.
              La solidarité entre membres est primordiale.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-2">
              Article 3 : Protection des opérations
            </h2>
            <p>
              Tous les plans et emplacements doivent être protégés. Ne jamais
              révéler les cachettes aux personnes non autorisées.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-2">
              Article 4 : Communication sécurisée
            </h2>
            <p>
              Utiliser uniquement les canaux de communication approuvés. Pas de
              messages en clair. Toujours utiliser des codes.
            </p>
          </section>

          <section>
            <h2 className="text-lg mb-2">Article 5 : Objectif commun</h2>
            <p>
              Tous les membres travaillent pour le même but : le succès de la
              mission. Les intérêts personnels passent après ceux du groupe.
            </p>
          </section>

          <div className="mt-8 pt-4 border-t border-green-500 text-xs opacity-70">
            <p>Dernière mise à jour : 15 novembre 2025</p>
            <p>Signé : Le Conseil des Méchants</p>
          </div>
        </div>
      </div>
    </div>
  );
}
