import { ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { oferta } from "@/config/oferta";
import { cn } from "@/lib/utils";

type Props = {
  texto?: string;
  className?: string;
  mostrarPreco?: boolean;
  pulsar?: boolean;
};

export const BotaoCTA = ({ texto = "QUERO MINHAS RECEITAS", className, mostrarPreco = true, pulsar = true }: Props) => (
  <div className={cn("flex w-full flex-col items-center gap-2", className)}>
    <Button
      asChild
      size="lg"
      className={cn(
        "h-auto w-full max-w-md whitespace-normal rounded-xl border-b-4 border-manjericao-escuro bg-manjericao px-6 py-4 text-base font-extrabold uppercase tracking-wide text-white shadow-[0_10px_25px_-8px_rgba(31,122,58,0.6)] transition-transform hover:-translate-y-0.5 hover:bg-manjericao sm:text-lg",
        pulsar && "animate-pulsar",
      )}
    >
      <a href={oferta.linkCheckout}>
        {texto}
        <ArrowRight className="!size-5" />
      </a>
    </Button>
    {mostrarPreco && (
      <p className="flex items-center gap-1.5 text-xs font-medium text-forno/70 sm:text-sm">
        <Lock className="size-3.5" />
        Pagamento único de R$ {oferta.preco},{oferta.precoCentavos} · Acesso imediato
      </p>
    )}
  </div>
);
