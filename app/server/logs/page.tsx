import Link from "next/link";

export default function Logs() {
  return (
    <div className="min-h-screen bg-black text-green-500 font-mono p-8">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/server"
          className="hover:text-green-300 underline mb-4 inline-block"
        >
          ← Retour
        </Link>

        <h1 className="text-2xl mb-6 border-b border-green-500 pb-2">
          LOGS DES DISCUSSIONS
        </h1>

        <div className="space-y-4 text-sm">
          <div className="text-xs opacity-70 mb-4">
            Canal sécurisé #operation-noel | Chiffrement AES-256
          </div>

          <div className="space-y-3">
            <div className="border-l-2 border-green-700 pl-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs opacity-70">[03/12/2025 22:14]</span>
                <span className="text-green-400">@Mechant1</span>
              </div>
              <p className="mt-1">
                Les elfes sont sous contrôle. Y en a un qui m'a l'ai de fouiller
                partout. Est ce que j'intervient ?
              </p>
            </div>

            <div className="border-l-2 border-green-700 pl-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs opacity-70">[03/12/2025 22:16]</span>
                <span className="text-green-400">@Mechant2</span>
              </div>
              <p className="mt-1">
                Non pas pour le moment. De toutes façons ça sera bientôt
                terminé.
              </p>
            </div>

            <div className="border-l-2 border-green-700 pl-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs opacity-70">[03/12/2025 22:14]</span>
                <span className="text-green-400">@Mechant1</span>
              </div>
              <p className="mt-1">
                D'accord. Tiens moi au courant dès que le colis arrive.
              </p>
            </div>

            <div className="border-l-2 border-green-700 pl-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs opacity-70">[03/12/2025 22:16]</span>
                <span className="text-green-400">@Mechant2</span>
              </div>
              <p className="mt-1">Affirmatif. J'ai reçu le colis ce matin.</p>
            </div>

            <div className="border-l-2 border-green-700 pl-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs opacity-70">[03/12/2025 22:18]</span>
                <span className="text-green-400">@Mechant1</span>
              </div>
              <p className="mt-1">
                Parfait. Où l&apos;as-tu mis ? C&apos;est sécurisé ?
              </p>
            </div>

            <div className="border-l-2 border-green-700 pl-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs opacity-70">[03/12/2025 22:19]</span>
                <span className="text-green-400">@Mechant2</span>
              </div>
              <p className="mt-1">
                Oui, ne t&apos;inquiète pas. Le colis est sous la table à
                manger. Personne ne regarde jamais là-bas.
              </p>
            </div>

            <div className="border-l-2 border-green-700 pl-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs opacity-70">[03/12/2025 22:21]</span>
                <span className="text-green-400">@Mechant1</span>
              </div>
              <p className="mt-1">
                Excellent choix ! La phase 2 peut commencer demain.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
