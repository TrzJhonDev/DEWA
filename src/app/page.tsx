import Link from "next/link";

// Landing provisional: en la Parte 2 se convierte en la página con lista de espera.
export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center bg-[#0b1026] p-6 text-center text-[#f4efe6]">
      <div>
        <h1 className="text-5xl font-semibold tracking-[0.3em]">DEWA</h1>
        <p className="mt-4 opacity-80">Invitaciones que se abren como una película.</p>
        <Link
          href="/demo"
          className="mt-8 inline-block rounded-full border border-[#c9a24b] px-6 py-3 text-[#c9a24b]"
        >
          Ver demo
        </Link>
      </div>
    </main>
  );
}
