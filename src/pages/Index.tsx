import type { ReactNode } from "react";
import { Check, ShieldCheck, Smartphone, Sparkles, X, Gift, Infinity as InfinityIcon, MessageCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BotaoCTA } from "@/components/vendas/BotaoCTA";
import { CapaLivro } from "@/components/vendas/CapaLivro";
import { bonus, depoimentos, dores, faq, hero, oferta, paraQuem, passos, produto } from "@/config/oferta";

const Titulo = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2 className={`text-center text-3xl font-black leading-tight text-forno sm:text-4xl ${className}`}>{children}</h2>
);

const Index = () => {
  const perguntas = oferta.mostrarGarantia ? faq : faq.filter((f) => !f.pergunta.includes("não gostar"));

  return (
    <div className="min-h-screen pb-24 sm:pb-0">
      {/* ===== Barra superior ===== */}
      <div className="faixa-italia h-1.5" />
      <div className="bg-forno px-4 py-2 text-center text-xs font-semibold tracking-wide text-creme sm:text-sm">
        🇮🇹 Receitas em PDF direto no seu WhatsApp · <span className="text-dourado">Acesso vitalício</span>
      </div>

      {/* ===== HERO ===== */}
      <section className="textura-farinha overflow-hidden">
        <div className="container grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.15fr_1fr]">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tomate px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <Sparkles className="size-3.5" /> {hero.selo}
            </span>
            <p className="mt-5 font-display text-lg font-bold italic text-casca">{oferta.nomeProduto}</p>
            <h1 className="mt-1 text-4xl font-black leading-[1.05] text-forno sm:text-5xl lg:text-6xl">
              {hero.titulo} <span className="text-tomate underline decoration-dourado decoration-4 underline-offset-4">{hero.tituloDestaque}</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-forno/80 sm:text-lg lg:mx-0">{hero.subtitulo}</p>

            <div className="my-8 lg:hidden">
              <CapaLivro />
            </div>

            <ul className="mx-auto mt-6 max-w-md space-y-3 text-left lg:mx-0">
              {hero.bullets.map((b) => (
                <li key={b.texto} className="flex items-start gap-3 rounded-lg bg-white/70 px-3 py-2.5 text-sm font-medium shadow-sm sm:text-base">
                  <span className="text-xl leading-none">{b.emoji}</span>
                  {b.texto}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-baseline justify-center gap-3 lg:justify-start">
              <span className="riscado text-lg text-forno/50">R$ {oferta.precoDe}</span>
              <span className="text-sm font-semibold text-forno/70">por apenas</span>
              <span className="font-display text-4xl font-black text-manjericao">
                R$ {oferta.preco}
                <span className="text-xl">,{oferta.precoCentavos}</span>
              </span>
            </div>
            <BotaoCTA texto={hero.cta} className="mt-4 lg:items-start" />
          </div>

          <div className="hidden lg:block">
            <CapaLivro className="w-72" />
          </div>
        </div>
      </section>

      {/* ===== DORES ===== */}
      <section className="py-14 sm:py-20">
        <div className="container max-w-3xl">
          <Titulo>{dores.titulo}</Titulo>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {dores.itens.map((d) => (
              <div key={d.texto} className="flex items-start gap-3 rounded-xl border border-casca/15 bg-white p-4 shadow-sm">
                <span className="text-2xl">{d.emoji}</span>
                <p className="font-medium">{d.texto}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-forno p-6 text-center text-creme sm:p-8">
            <p className="font-display text-2xl font-bold sm:text-3xl">{dores.virada}</p>
            <p className="font-display text-2xl font-bold italic text-dourado sm:text-3xl">{dores.viradaDestaque}</p>
            <div className="mx-auto mt-5 max-w-xl space-y-3 text-sm text-creme/85 sm:text-base">
              {dores.explicacao.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRODUTO ===== */}
      <section className="textura-farinha py-14 sm:py-20">
        <div className="container">
          <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-tomate">{produto.apresento}</p>
          <Titulo className="mt-2">{oferta.nomeProduto}</Titulo>
          <p className="mx-auto mt-4 max-w-2xl text-center text-forno/80 sm:text-lg">{produto.descricao}</p>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {produto.categorias.map((c) => (
              <div key={c.titulo} className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-casca/10 sm:p-5">
                <div className={`flex size-12 items-center justify-center rounded-xl text-2xl sm:size-14 sm:text-3xl ${c.cor}`}>{c.emoji}</div>
                <span className="mt-3 text-xs font-bold uppercase tracking-wider text-tomate">{c.quantidade}</span>
                <h3 className="mt-1 font-sans text-sm font-bold leading-snug sm:text-base">{c.titulo}</h3>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-casca">
            <span className="flex items-center gap-1.5"><Smartphone className="size-4" /> Abre no celular</span>
            <span className="flex items-center gap-1.5"><MessageCircle className="size-4" /> Entregue no WhatsApp</span>
            <span className="flex items-center gap-1.5"><InfinityIcon className="size-4" /> Acesso vitalício</span>
          </div>

          <BotaoCTA texto={`QUERO AS +100 RECEITAS POR R$ ${oferta.preco}`} className="mt-8" />
        </div>
      </section>

      {/* ===== PARA QUEM É ===== */}
      <section className="py-14 sm:py-20">
        <div className="container grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="rounded-2xl border-2 border-manjericao/30 bg-white p-6">
            <h3 className="text-2xl font-black text-manjericao">É pra você se…</h3>
            <ul className="mt-4 space-y-3">
              {paraQuem.ideal.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm sm:text-base">
                  <Check className="mt-0.5 size-5 shrink-0 rounded-full bg-manjericao p-0.5 text-white" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-tomate/25 bg-white p-6">
            <h3 className="text-2xl font-black text-tomate">Não é pra você se…</h3>
            <ul className="mt-4 space-y-3">
              {paraQuem.naoE.map((t) => (
                <li key={t} className="flex gap-2.5 text-sm sm:text-base">
                  <X className="mt-0.5 size-5 shrink-0 rounded-full bg-tomate p-0.5 text-white" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== DEPOIMENTOS (só aparece com depoimentos reais no config) ===== */}
      {depoimentos.length > 0 && (
        <section className="bg-forno py-14 text-creme sm:py-20">
          <div className="container">
            <Titulo className="!text-creme">Quem já está fazendo em casa</Titulo>
            <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
              {depoimentos.map((d) => (
                <figure key={d.nome} className="w-72 shrink-0 snap-center rounded-2xl bg-creme p-4 text-forno">
                  {d.imagem && <img src={d.imagem} alt={`Depoimento de ${d.nome}`} className="mb-3 w-full rounded-lg" loading="lazy" />}
                  <blockquote className="text-sm">“{d.texto}”</blockquote>
                  <figcaption className="mt-2 text-sm font-bold">— {d.nome}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== BÔNUS ===== */}
      <section className="textura-farinha py-14 sm:py-20">
        <div className="container">
          <p className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-tomate">
            <Gift className="size-4" /> Presente pra você
          </p>
          <Titulo className="mt-2">Garantindo hoje, você leva 5 bônus</Titulo>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bonus.map((b, i) => (
              <div key={b.titulo} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-casca/10">
                <div className={`relative flex h-28 items-center justify-center bg-gradient-to-br ${b.cor}`}>
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-forno">
                    Bônus {i + 1}
                  </span>
                  <span className="text-5xl drop-shadow">{b.emoji}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-sans text-base font-bold leading-snug">{b.titulo}</h3>
                  <p className="mt-1 text-sm text-forno/70">{b.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMO FUNCIONA ===== */}
      <section className="py-14 sm:py-20">
        <div className="container max-w-4xl">
          <Titulo>Como funciona</Titulo>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {passos.map((p) => (
              <div key={p.numero} className="text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-tomate font-display text-2xl font-black text-white shadow-lg">
                  {p.numero}
                </div>
                <h3 className="mt-3 font-sans text-lg font-bold">{p.titulo}</h3>
                <p className="mt-1 text-sm text-forno/75">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OFERTA / PREÇO ===== */}
      <section id="oferta" className="bg-forno py-14 sm:py-20">
        <div className="container max-w-lg">
          <div className="overflow-hidden rounded-3xl bg-creme shadow-2xl">
            <div className="faixa-italia h-2" />
            <div className="p-6 sm:p-8">
              <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-tomate">Tudo o que você recebe</p>
              <CapaLivro className="my-6 w-40 sm:w-44" />
              <ul className="space-y-2.5 text-sm sm:text-base">
                {produto.categorias.map((c) => (
                  <li key={c.titulo} className="flex gap-2">
                    <Check className="mt-0.5 size-5 shrink-0 text-manjericao" />
                    <span>
                      <strong>{c.quantidade === "Extra" ? "" : `${c.quantidade}: `}</strong>
                      {c.titulo}
                    </span>
                  </li>
                ))}
                {bonus.map((b) => (
                  <li key={b.titulo} className="flex gap-2">
                    <Gift className="mt-0.5 size-5 shrink-0 text-tomate" />
                    <span>
                      <strong>Bônus:</strong> {b.titulo}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border-2 border-dashed border-casca/25 bg-white p-5 text-center">
                <p className="text-sm text-forno/60">
                  De <span className="riscado font-semibold">R$ {oferta.precoDe},00</span> por apenas
                </p>
                <p className="font-display text-6xl font-black leading-none text-manjericao">
                  <span className="align-top text-2xl">R$</span>
                  {oferta.preco}
                  <span className="text-3xl">,{oferta.precoCentavos}</span>
                </p>
                <p className="mt-1 text-sm font-semibold text-forno/70">Pagamento único · não é mensalidade</p>
              </div>

              <BotaoCTA texto="QUERO A BÍBLIA DOS PÃES" className="mt-6" />

              {oferta.mostrarOrderBump && (
                <p className="mt-4 rounded-lg bg-dourado/15 px-3 py-2 text-center text-xs text-forno/80 sm:text-sm">
                  🍝 <strong>Dica:</strong> por +R$ {oferta.orderBump.preco} você leva também o <strong>{oferta.orderBump.titulo}</strong>. {oferta.orderBump.descricao}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== GARANTIA ===== */}
      {oferta.mostrarGarantia && (
        <section className="py-14 sm:py-16">
          <div className="container flex max-w-3xl flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
            <div className="relative flex size-32 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-dourado to-[#B07A1E] text-white shadow-xl ring-8 ring-dourado/20">
              <div className="text-center">
                <ShieldCheck className="mx-auto size-8" />
                <p className="font-display text-3xl font-black leading-none">{oferta.diasGarantia}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider">dias</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-black">Risco zero pra você</h2>
              <p className="mt-2 text-forno/80">
                Baixe, abra as receitas e vá pra cozinha. Se em até {oferta.diasGarantia} dias você achar que o material não é pra você, é só
                pedir e devolvemos 100% do valor. Sem perguntas.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ===== FAQ ===== */}
      <section className="textura-farinha py-14 sm:py-20">
        <div className="container max-w-2xl">
          <Titulo>Perguntas frequentes</Titulo>
          <Accordion type="single" collapsible className="mt-8 space-y-3">
            {perguntas.map((f, i) => (
              <AccordionItem key={f.pergunta} value={`item-${i}`} className="rounded-xl border-none bg-white px-5 shadow-sm">
                <AccordionTrigger className="text-left font-bold hover:no-underline">{f.pergunta}</AccordionTrigger>
                <AccordionContent className="text-base text-forno/80">{f.resposta}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ===== CTA FINAL ===== */}
      <section className="py-14 sm:py-20">
        <div className="container max-w-2xl text-center">
          <h2 className="text-3xl font-black leading-tight sm:text-4xl">
            Imagina a casa cheirando a <span className="text-tomate">pão e azeite</span> no fim da tarde.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-forno/80">
            Mais de 100 receitas, 5 bônus e acesso pra sempre, por menos do que você gasta numa ida à padaria.
          </p>
          <BotaoCTA texto="QUERO COMEÇAR HOJE" className="mt-7" />
        </div>
      </section>

      {/* ===== RODAPÉ ===== */}
      <footer className="bg-forno py-8 text-center text-xs text-creme/60">
        <div className="container space-y-1">
          <p>Dúvidas? Fale com a gente: {oferta.contatoSuporte}</p>
          <p>
            © {new Date().getFullYear()} {oferta.nomeProduto}. Produto digital em PDF. Os resultados dependem da prática de cada pessoa.
          </p>
        </div>
      </footer>

      {/* ===== CTA FIXO NO CELULAR ===== */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-casca/15 bg-creme/95 px-4 py-3 backdrop-blur sm:hidden">
        <a
          href={oferta.linkCheckout}
          className="flex items-center justify-between rounded-xl bg-manjericao px-4 py-3 font-extrabold text-white shadow-lg"
        >
          <span className="text-sm uppercase">Quero as receitas</span>
          <span className="rounded-lg bg-white/20 px-2.5 py-1 text-sm">
            R$ {oferta.preco},{oferta.precoCentavos}
          </span>
        </a>
      </div>
    </div>
  );
};

export default Index;
