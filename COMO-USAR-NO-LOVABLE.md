# Página de vendas: A Bíblia dos Pães Italianos

Projeto em React + Vite + TypeScript + Tailwind + shadcn/ui, o mesmo padrão que o Lovable usa.

## 1. Antes de subir: edite só este arquivo

`src/config/oferta.ts` guarda toda a copy, os preços e os links:

| Campo | O que colocar |
| --- | --- |
| `linkCheckout` | Link do checkout (Kiwify, Hotmart, Cakto...) **ou** link do WhatsApp do funil Leona (`https://wa.me/55DDDNUMERO?text=...`). Todos os botões usam esse link. |
| `preco` / `precoDe` | `12` / `47` (funil de R$ 12). Para testar o de R$ 10: `10` / `37`. |
| `mostrarOrderBump` | `true` se o checkout tiver o Macarrão no Pote por +R$ 2. |
| `mostrarGarantia` | Deixe `true` só se você devolve o dinheiro em 7 dias. |
| `depoimentos` | Vazio = a seção some. Coloque **só prints reais e autorizados** de clientes. |
| `contatoSuporte` | Seu e-mail de suporte. |

## 2. Como levar pro Lovable

### Opção A — via GitHub (a mais segura, copia tudo igual)

1. No Lovable, crie um projeto novo (pode ser em branco).
2. Conecte o projeto ao GitHub (botão **GitHub → Connect**). O Lovable cria um repositório.
3. Clone esse repositório no seu PC e copie para dentro dele estes arquivos deste projeto:
   - `src/config/oferta.ts`
   - `src/components/vendas/BotaoCTA.tsx`
   - `src/components/vendas/CapaLivro.tsx`
   - `src/pages/Index.tsx` (substitui o do Lovable)
   - `src/index.css` (substitui, ou junte o bloco `@layer components`)
   - `tailwind.config.ts` (substitui, ou junte as cores, fontes e animações)
   - no `index.html`, as 3 linhas de fontes do Google (Inter + Playfair Display), o `<title>` e o `lang="pt-BR"`
4. **Não** copie `src/components/ui/`: o Lovable já tem o `button` e o `accordion` do shadcn.
5. Faça commit e push. O Lovable puxa sozinho e a página aparece.

### Opção B — direto no chat do Lovable

Cole este prompt no Lovable e, logo depois, cole o conteúdo de cada arquivo quando ele pedir (ou edite em **Code / Dev Mode**):

```
Crie uma página de vendas de uma página só, mobile-first, em português, para o e-book
"A Bíblia dos Pães Italianos". Vou te passar o código pronto: crie exatamente estes
arquivos com o conteúdo que eu colar, sem mudar a copy:
- src/config/oferta.ts
- src/components/vendas/BotaoCTA.tsx
- src/components/vendas/CapaLivro.tsx
- src/pages/Index.tsx
Use os componentes shadcn button e accordion que já existem no projeto.
Adicione ao tailwind.config.ts as cores: creme #FBF6EE, farinha #F3E9D8, casca #7A3E1D,
forno #2B1A12, tomate #C8362B, manjericao #1F7A3A, manjericao-escuro #16602C, dourado #E2A93B;
as fontes display "Playfair Display" e sans "Inter"; e a animação "pulsar"
(scale 1 → 1.03 → 1 em 2.2s, infinita). Importe as duas fontes do Google Fonts no index.html.
Adicione ao index.css as classes .faixa-italia, .textura-farinha e .riscado que eu vou colar.
```

## 3. Rodar no seu PC (opcional)

```
npm install
npm run dev
```

Abre em http://localhost:8080.

## 4. Ordem das seções (modelo da página de referência)

1. Barra superior (entrega no WhatsApp + acesso vitalício)
2. Hero: promessa, capa, 4 benefícios, preço ancorado (R$ 47 → R$ 12) e botão
3. Dores ("Já aconteceu com você?") + virada ("Você não é ruim na cozinha...")
4. Apresentação do produto: as 6 categorias + botão
5. É pra você / Não é pra você
6. Depoimentos (só aparece quando houver depoimentos reais)
7. 5 bônus
8. Como funciona (3 passos)
9. Bloco da oferta: tudo o que recebe, preço, botão e dica do order bump
10. Garantia de 7 dias
11. Perguntas frequentes
12. Fechamento ("Imagina a casa cheirando a pão e azeite...") + botão
13. Botão fixo no rodapé do celular

## 5. De onde veio a copy

- **Funil Leona "RECEITAS PÃO ITALIANO 1"**: as 5 categorias × 20 receitas + sanduíches, os 5 bônus, R$ 47 → R$ 12, entrega em PDF no WhatsApp, acesso vitalício, o link de backup no Drive e o order bump do Macarrão no Pote.
- **Planilha "Ângulos de copy"**: dor/agitação (1), erro invisível (5), paradoxo da farinha (9), frustração com vídeo (14), custo oculto (12), injustiça (20), mecanismo do descanso (22), nova categoria (46), objeção respondida (49), identidade (51), anti-venda (50) e futuro projetado (35).
- Os ângulos marcados como "Precisa de prova" ou "Só se a condição existir" na planilha (depoimentos, escassez, prazo, números de clientes) **ficaram de fora** de propósito.
