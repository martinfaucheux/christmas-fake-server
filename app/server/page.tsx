import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-black">
      <div className="text-green-500 font-mono space-y-4">
        <div className="text-xl mb-8">Vous êtes connectés</div>
        <div className="space-y-2">
          <div>
            <Link
              href="/server/charte"
              className="hover:text-green-300 underline"
            >
              📜 Charte des méchants
            </Link>
          </div>
          <div>
            <Link
              href="/server/logs"
              className="hover:text-green-300 underline"
            >
              💬 Logs des discussions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
