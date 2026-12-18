import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CapaLivro } from "@/components/vendas/CapaLivro";
import { cn } from "@/lib/utils";
import {
  blocoPreco,
  bonus,
  bonusIntro,
  conseguirFazer,
  ctaDepoisFaq,
  exemplos,
  faixaDepoimentos,
  faq,
  garantia,
  hero,
  levaJunto,
  oferta,
  paraQuem,
  printsClientes,
} from "@/config/oferta";

/* ---------- Botões (os dois estilos da referência) ---------- */

/** Botão vermelho arredondado de 2 linhas (hero). */
const BotaoHero = () => (
  <a
    href={oferta.linkCheckout}
    className="inline-flex flex-col items-center rounded-full bg-[#E5322D] px-10 py-3.5 text-white shadow-[0_14px_30px_-10px_rgba(229,50,45,0.7)] transition hover:-translate-y-0.5 hover:bg-[#d02a25]"
  >
    <span className="font-poppins text-lg font-extrabold sm:text-xl">{hero.ctaLinha1}</span>
    <span className="font-poppins text-sm font-semibold">
      R${oferta.preco} - pagamento único
    </span>
  </a>
);

/** Botão verde retangular com borda inferior escura (demais seções). */
const BotaoVerde = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <a
    href={oferta.linkCheckout}
    className={cn(
      "block rounded-lg border-b-4 border-[#0f6b30] bg-[#16A34A] px-6 py-4 text-center font-poppins text-base font-black uppercase leading-snug text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#139443] sm:text-lg",
      className,
    )}
  >
    {children}
  </a>
);

/** Mostra a imagem se existir; senão, o desenho provisório. */
const Imagem = ({ src, alt, fallback, className = "" }: { src: string; alt: string; fallback: ReactNode; className?: string }) =>
  src ? <img src={src} alt={alt} className={className} loading="lazy" /> : <>{fallback}</>;

const coresBeneficio: Record<string, string> = {
  cinza: "bg-[#EDEBE6] border-[#DCD8CF]",
  rosa: "bg-[#F6E3E3] border-[#EBCACA]",
  laranja: "bg-[#FCE6C8] border-[#F3D3A6]",
  verde: "bg-[#E6F0D8] border-[#CFE0B8]",
};

/** Carrossel nativo com setas (igual ao da referência). */
const Carrossel = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mover = (dir: number) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="relative">
      <div ref={ref} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {children}
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button aria-label="Anterior" onClick={() => mover(-1)} className="flex size-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm">
          <ArrowLeft className="size-4" />
        </button>
        <button aria-label="Próximo" onClick={() => mover(1)} className="flex size-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm">
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
};

const Index = () => {
  const perguntas = oferta.mostrarGarantia ? faq : faq.filter((f) => f.pergunta !== "Existe risco?");
  const economia = Number(oferta.precoDe) - Number(oferta.preco);
  const desconto = Math.round((economia / Number(oferta.precoDe)) * 100);

  return (
    <div className="min-h-screen bg-[#FDF3E1] font-inter text-[#1B1B1F]">
      {/* 1. BARRA DO TOPO */}
      <div className="bg-gradient-to-r from-[#E5322D] via-[#F06A2B] to-[#F7B733] px-4 py-3 text-center font-poppins text-xs font-bold uppercase text-white sm:text-sm">
        {oferta.barraTopo}
      </div>

      {/* 2. HERO */}
      <section className="relative overflow-hidden px-5 pb-14 pt-8 sm:pt-12">
        <div aria-hidden className="pointer-events-none absolute -left-16 top-40 text-[160px] opacity-15 sm:text-[220px]">🌾</div>
        <div aria-hidden className="pointer-events-none absolute -right-10 top-24 text-[140px] opacity-15 sm:text-[200px]">🫒</div>

        <div className="relative mx-auto max-w-2xl text-center">
          <p className="font-poppins text-2xl font-bold text-[#E5322D] sm:text-4xl">{hero.acima}</p>
          <h1 className="mt-1 font-poppins text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{hero.titulo}</h1>
          <p className="mx-auto mt-5 max-w-xl font-inter text-base font-semibold text-black/50 sm:text-lg">{hero.subtitulo}</p>

          <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
            {hero.beneficios.map((b) => (
              <div key={b.texto} className={`flex items-center gap-3 rounded-lg border px-4 py-3.5 text-left text-sm font-semibold ${coresBeneficio[b.cor]}`}>
                <span className="text-2xl">{b.emoji}</span>
                {b.texto}
              </div>
            ))}
          </div>

          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium uppercase tracking-wide text-black/45">
            {hero.entrega.map((e, i) => (
              <span key={e} className="flex items-center gap-3">
                {i === 0 && <span className="rounded-sm bg-[#4CAF50] px-1 text-[10px] text-white">✓</span>}
                {e}
                {i < hero.entrega.length - 1 && <span>•</span>}
              </span>
            ))}
          </p>

          <div className="mt-10">
            <BotaoHero />
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-xl bg-white/70 px-6 py-6 text-base shadow-md sm:text-lg">{hero.descricaoCard}</div>

          <div className="relative mx-auto mt-12 w-64 sm:w-80">
            <span className="absolute -right-4 -top-3 z-10 rotate-3 rounded-md bg-[#E5322D] px-3 py-1 font-poppins text-xs font-extrabold uppercase text-white shadow">
              +100 receitas
            </span>
            <Imagem
              src={hero.imagemCapa}
              alt={oferta.nomeProduto}
              className="w-full rounded-2xl border-4 border-[#3b1d12] shadow-2xl"
              fallback={<CapaLivro className="w-full" />}
            />
          </div>
        </div>
      </section>

      {/* 3. IDEAL PARA / NÃO É PARA */}
      <section className="bg-gradient-to-b from-[#FDF3E1] to-[#EAF1D6] px-5 pb-16">
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-black/5 bg-white/60 p-6 backdrop-blur">
            <h3 className="font-poppins text-lg font-extrabold">Esse conteúdo é ideal para:</h3>
            <ul className="mt-4 space-y-3">
              {paraQuem.ideal.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-black/75">
                  <Check className="mt-0.5 size-5 shrink-0 rounded bg-[#4CAF50] p-0.5 text-white" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-black/5 bg-white/60 p-6 backdrop-blur">
            <h3 className="font-poppins text-lg font-extrabold">Não é para:</h3>
            <ul className="mt-4 space-y-3">
              {paraQuem.naoE.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-black/75">
                  <X className="mt-0.5 size-5 shrink-0 text-[#F0506E]" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. FAIXA DE DEPOIMENTOS (só com depoimentos reais) */}
      {faixaDepoimentos.length > 0 && (
        <div className="overflow-hidden border-y border-[#cfe3d3] bg-[#E3F1E6] py-3">
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
            {[...faixaDepoimentos, ...faixaDepoimentos].map((d, i) => (
              <span key={i} className="text-[15px]">
                <span className="text-[#2E7D32]">★★★★★</span> {d.texto} - {d.nome}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 5. CARROSSEL DE EXEMPLOS */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-poppins text-2xl font-extrabold leading-tight sm:text-4xl">{exemplos.titulo}</h2>
          <div className="mx-auto mt-8 max-w-2xl">
            <Carrossel>
              {exemplos.itens.map((e) => (
                <div key={e.nome} className="w-[70%] shrink-0 snap-center rounded-xl border border-black/10 bg-white p-2 shadow-sm sm:w-[46%]">
                  <div className="relative overflow-hidden rounded-lg">
                    <Imagem
                      src={e.imagem}
                      alt={e.nome}
                      className="aspect-square w-full object-cover"
                      fallback={
                        <div className="flex aspect-square w-full items-center justify-center bg-gradient-to-br from-[#F7D9A8] via-[#EDBB7A] to-[#B9763B] text-8xl">{e.emoji}</div>
                      }
                    />
                    <span className="absolute inset-x-4 bottom-3 rounded-full border-2 border-[#FFE08A] bg-gradient-to-b from-[#FF9A1F] to-[#F06A00] py-1.5 text-center font-poppins text-sm font-black text-white shadow-lg">
                      {e.nome}
                    </span>
                  </div>
                </div>
              ))}
            </Carrossel>
          </div>
        </div>
      </section>

      {/* 6. O QUE VOCÊ VAI CONSEGUIR FAZER */}
      <section className="bg-[#EEF4F7] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-poppins text-2xl font-black tracking-tight sm:text-4xl">{conseguirFazer.titulo}</h2>
          <p className="mt-3 text-center text-lg text-black/55">{conseguirFazer.subtitulo}</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-5">
            {conseguirFazer.itens.map((item) => (
              <div key={item} className="flex items-center gap-4 rounded-lg bg-white px-4 py-4 shadow-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F1E4FD]">
                  <Check className="size-4 text-[#9333EA]" />
                </span>
                <span className="text-[17px] font-semibold leading-snug">{item}</span>
              </div>
            ))}
            <div className="flex items-center gap-4 rounded-lg bg-[#9333EA] px-4 py-4 text-white shadow-sm">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/25">
                <Check className="size-4" />
              </span>
              <span className="text-[17px] font-bold">{conseguirFazer.destaque}</span>
            </div>
          </div>
          <div className="mt-5 sm:max-w-[calc(33.333%-0.85rem)]">
            <BotaoVerde>{conseguirFazer.cta}</BotaoVerde>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="bg-[#F6F6F6] px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-poppins text-3xl font-bold sm:text-4xl">
            <span className="text-[#F0506E]">?</span> Perguntas Frequentes (FAQ)
          </h2>
          <Accordion type="single" collapsible className="mt-10 space-y-4">
            {perguntas.map((f, i) => (
              <AccordionItem key={f.pergunta} value={`p${i}`} className="rounded-lg border border-black/5 bg-[#F1F1F1] px-6">
                <AccordionTrigger className="text-left font-poppins text-[15px] font-semibold hover:no-underline sm:text-base">
                  {i + 1}. {f.pergunta}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] text-black/70">{f.resposta}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <BotaoVerde className="mx-auto mt-10 max-w-2xl py-5 text-xl sm:text-2xl">{ctaDepoisFaq}</BotaoVerde>
        </div>
      </section>

      {/* 8. PRINTS DE CLIENTES (só com prints reais) */}
      {printsClientes.length > 0 && (
        <section className="bg-[#F6F6F6] px-5 pb-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-poppins text-2xl font-extrabold uppercase sm:text-4xl">
              O que as clientes dizem sobre {oferta.nomeProduto}
            </h2>
            <div className="mt-8">
              <Carrossel>
                {printsClientes.map((p) => (
                  <div key={p.imagem} className="w-[80%] shrink-0 snap-center rounded-xl border border-[#F3C9C9] bg-white p-2 sm:w-[48%]">
                    <img src={p.imagem} alt={`Mensagem de ${p.nome}`} className="w-full rounded-lg" loading="lazy" />
                  </div>
                ))}
              </Carrossel>
            </div>
          </div>
        </section>
      )}

      {/* 9 a 12: GARANTIA, BÔNUS, PREÇO */}
      <section className="bg-gradient-to-br from-[#FBE7E4] via-[#FBF3E6] to-[#E6F0F5] px-5 py-16">
        <div className="mx-auto max-w-5xl space-y-8">
          {/* 9. GARANTIA */}
          {oferta.mostrarGarantia && (
            <div className="rounded-xl border-2 border-[#4CAF50] bg-[#D7E3C8] px-6 py-10 text-center">
              <Imagem
                src={garantia.imagemSelo}
                alt={`Garantia de ${oferta.diasGarantia} dias`}
                className="mx-auto w-full max-w-md"
                fallback={
                  <div className="mx-auto flex size-48 flex-col items-center justify-center rounded-full border-[10px] border-[#E9B949] bg-gradient-to-b from-[#1F6B34] to-[#134B23] text-white shadow-xl sm:size-56">
                    <span className="text-[#F5D36B]">★★★★★</span>
                    <span className="font-poppins text-6xl font-black leading-none">{oferta.diasGarantia}</span>
                    <span className="font-poppins text-xl font-extrabold">DIAS</span>
                    <span className="mt-1 rounded bg-[#E9B949] px-2 py-0.5 font-poppins text-[11px] font-extrabold text-[#134B23]">GARANTIA TOTAL</span>
                  </div>
                }
              />
              <p className="mx-auto mt-6 max-w-2xl font-semibold">{garantia.texto}</p>
              <p className="mt-4 font-semibold">{garantia.fechamento}</p>
            </div>
          )}

          {/* 10. FAIXA AMARELA + BÔNUS GRANDES */}
          <div className="rounded-xl bg-[#FACC15] px-6 py-6 text-center shadow-md">
            <p className="font-poppins text-xl font-extrabold uppercase sm:text-3xl">{bonusIntro.faixa}</p>
          </div>
          <h2 className="text-center font-poppins text-2xl font-extrabold uppercase sm:text-3xl">{bonusIntro.subtitulo}</h2>

          {bonus.map((b, i) => (
            <div
              key={b.titulo}
              className={`rounded-xl px-6 py-9 text-center shadow-md ${b.textoEscuro ? "text-[#1B1B1F]" : "text-white"}`}
              style={{ backgroundColor: b.fundo }}
            >
              <div className="text-4xl">🎁</div>
              <p className="mt-1 font-poppins text-3xl font-extrabold">Bônus {i + 1}</p>
              <h3 className="mt-1 font-poppins text-xl font-bold sm:text-2xl">{b.titulo}</h3>
              <p className={`mx-auto mt-3 max-w-xl text-base sm:text-lg ${b.textoEscuro ? "text-black/80" : "text-white/90"}`}>{b.texto}</p>
              <div className="mx-auto mt-7 w-52 sm:w-64">
                <Imagem
                  src={b.imagem}
                  alt={b.titulo}
                  className="w-full rounded-md shadow-2xl"
                  fallback={
                    <div className="flex aspect-[3/4] w-full flex-col justify-between rounded-r-md rounded-l-sm border-l-8 border-black/30 bg-gradient-to-br from-[#2B1A12] to-[#5B3420] p-4 text-left text-white shadow-2xl">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-[#F5D36B]">Bônus {i + 1}</span>
                      <span className="font-poppins text-xl font-black leading-tight">{b.titulo}</span>
                      <span className="text-6xl">{b.emoji}</span>
                    </div>
                  }
                />
              </div>
            </div>
          ))}

          {/* 11. E AINDA LEVA JUNTO */}
          <h2 className="pt-2 text-center font-poppins text-2xl font-extrabold uppercase sm:text-3xl">E ainda leva junto</h2>
          <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
            {levaJunto.map((l) => (
              <div key={l.titulo} className="rounded-xl bg-white p-5 text-center shadow-sm">
                <Imagem
                  src={l.imagem}
                  alt={l.titulo}
                  className="mx-auto h-48 object-contain"
                  fallback={<div className="mx-auto flex h-40 w-32 items-center justify-center rounded-md bg-gradient-to-br from-[#F7D9A8] to-[#C98B3B] text-6xl shadow-lg">{l.emoji}</div>}
                />
                <p className="mt-3 font-poppins text-xs font-semibold">{l.rotulo}</p>
                <p className="font-poppins text-base font-bold">{l.titulo}</p>
              </div>
            ))}
          </div>

          {/* 12. BLOCO DE PREÇO */}
          <div className="rounded-xl border-2 border-[#B91C1C] bg-[#DC2626] px-5 py-9 text-center text-white shadow-xl sm:px-10">
            <p className="font-poppins text-2xl font-extrabold sm:text-3xl">{blocoPreco.titulo}</p>
            <p className="mt-1 font-poppins text-2xl font-bold sm:text-3xl">
              <span className="line-through decoration-2 opacity-90">De R${oferta.precoDe}</span> por apenas
            </p>
            <p className="font-poppins text-6xl font-black text-[#FDE047] sm:text-7xl">
              R${oferta.preco},{oferta.precoCentavos}!
            </p>
            <div className="mt-6 rounded-lg border-4 border-[#FACC15] bg-[#FDE047] px-4 py-5 font-poppins text-lg font-extrabold leading-snug text-black sm:text-2xl">
              Você está economizando R${economia},00,
              <br />
              ou seja, <span className="text-[#DC2626] sm:text-3xl">{desconto}% de desconto</span> para garantir
              <br className="hidden sm:block" /> a Bíblia completa
            </div>
            <BotaoVerde className="mx-auto mt-8 max-w-4xl rounded-xl border-4 border-[#0f6b30] py-6 text-lg sm:text-2xl">{blocoPreco.cta}</BotaoVerde>
          </div>
        </div>
      </section>

      {/* 13. SUPORTE */}
      <footer className="border-t border-black/10 bg-[#FAFAFA] px-5 py-10 text-center">
        <p className="font-semibold">Suporte e Atendimento</p>
        <p className="mt-2 text-black/60">{oferta.suporte.email}</p>
        <p className="mt-2 text-sm text-black/55">{oferta.suporte.horario}</p>
        <p className="mt-1 text-sm text-black/55">{oferta.suporte.prazo}</p>
      </footer>
    </div>
  );
};

export default Index;
