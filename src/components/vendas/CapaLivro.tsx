import { cn } from "@/lib/utils";

/** Capa do e-book feita em CSS. Para usar a capa real, troque por <img src="/imagens/capa.png" />. */
export const CapaLivro = ({ className }: { className?: string }) => (
  <div className={cn("relative mx-auto w-56 sm:w-64", className)} style={{ perspective: "1200px" }}>
    <div
      className="relative aspect-[3/4] rounded-r-lg rounded-l-sm shadow-[18px_22px_40px_-12px_rgba(43,26,18,0.55)]"
      style={{ transform: "rotateY(-14deg)", transformStyle: "preserve-3d" }}
    >
      {/* lombada */}
      <div className="absolute inset-y-0 left-0 w-3 rounded-l-sm bg-black/25" />
      <div className="flex h-full flex-col overflow-hidden rounded-r-lg rounded-l-sm bg-gradient-to-br from-[#8B4A22] via-casca to-[#4A2410] p-5 text-creme">
        <div className="faixa-italia mb-4 h-1.5 w-16 rounded-full" />
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-dourado">+100 receitas</p>
        <h3 className="mt-2 font-poppins text-[1.65rem] font-black leading-[1.05] sm:text-3xl">
          A Bíblia
          <span className="block text-lg font-bold italic text-dourado sm:text-xl">dos</span>
          Pães Italianos
        </h3>
        <div className="mt-auto flex items-end justify-between">
          <span className="text-5xl drop-shadow-lg sm:text-6xl">🥖</span>
          <span className="rounded bg-creme/15 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider">PDF</span>
        </div>
      </div>
    </div>
  </div>
);
