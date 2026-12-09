# Pequenos Gênios

App educativo para crianças de **4 a 8 anos**. Funciona no navegador do celular, do tablet e do computador, pode ser **instalado como app** e abre **sem internet** depois de instalado.

## O que tem no app
- **6 áreas:** Mundo das Letras, Mundo dos Números, Desafio da Memória, Pequenos Desafios, Arte e Criatividade e Minhas Conquistas.
- **22 atividades:**
  - **Letras:** Alfabeto Interativo, Letra Inicial, Vogais e Consoantes, Juntando Sílabas, Complete a Palavra e Monte a Palavra.
  - **Números:** Vamos Contar, Somar é Fácil, Quantos Sobram?, Mais ou Menos, Formas Geométricas e Qual Número Falta?
  - **Memória:** Encontre os Pares, Memorize as Figuras e Encontre o Diferente.
  - **Desafios:** Complete o Padrão, Qual Não Combina?, O Que Mudou? e Quebra-Cabeça.
  - **Arte:** Desenho Livre, Livro de Colorir (4 desenhos) e Cores.
- **As perguntas mudam a cada partida.** O app sorteia as perguntas, então a criança não decora as respostas.
- **3 níveis de dificuldade.** O nível inicial depende da idade. Cada atividade sobe de nível sozinha quando a criança acerta tudo de primeira.
- **Gamificação:** cada acerto de primeira vale uma ⭐. Acertar 4 de 5 dá uma 🏅. Os títulos vão de "Pequeno Explorador" a "Gênio Mestre". Errar não tira pontos: aparece uma dica e a criança tenta de novo.
- **Voz:** o app lê as perguntas em voz alta, para quem ainda não sabe ler. Para ouvir de novo, toque no 🔊.
- **Área dos pais (com PIN):**
  - progresso por área e histórico das atividades;
  - tempo de uso no dia;
  - limite de tempo diário;
  - liga e desliga sons e voz;
  - perfil da criança;
  - apagar progresso;
  - página de privacidade.
- **Privacidade:** os dados ficam só no aparelho, sem anúncios, sem chat e sem contato com outras pessoas.

## Arquivos
| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro |
| `manifest.webmanifest`, `sw.js` | Permitem instalar o app e usar sem internet |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Ícones do app |

O ícone foi gerado a partir de `../pequenos-genios-produto/icone.html`.

## Endereço do app
**https://thiagolima1709-afk.github.io/pequenos-genios/**

Fica no GitHub Pages, repositório `thiagolima1709-afk/pequenos-genios`. Toda alteração enviada com `git push` atualiza o site em cerca de 1 minuto.

## Como a venda funciona
```
Cliente compra na Greenn (R$ 49,90)  ──►  Greenn avisa o servidor (webhook)
                                                     │
                     Supabase grava "compra paga" para aquele e-mail
                                                     ▼
Cliente cria a conta no app com o MESMO e-mail  ──►  app libera o acesso vitalício
```
- Usa **o mesmo projeto Supabase do Lumi Foco**, mas com tabela e função separadas: `compras_pequenos_genios` e `pg-greenn-webhook`. Comprar um app não libera o outro.
- As contas de login são compartilhadas entre os dois apps. Quem tem conta no Lumi Foco entra no Pequenos Gênios com o mesmo e-mail e senha, mas só usa o app se tiver comprado.
- Reembolso ou chargeback na Greenn **bloqueiam** o acesso automaticamente.
- Sem internet, o app continua abrindo para quem já foi liberado naquele aparelho.
- O token secreto e a URL do webhook estão em `Downloads\PEQUENOS-GENIOS-SEGREDOS.txt`. Esse arquivo fica fora do GitHub.

## Passo a passo para começar a vender

### 1. Supabase (uma vez só)
1. **Tabela:** em SQL Editor, cole `supabase/schema.sql` e clique em **Run**.
2. **Função:** em Edge Functions, clique em **Deploy a new function** e escolha **Via Editor**.
   - Nome: `pg-greenn-webhook`.
   - Cole o conteúdo de `supabase/functions/pg-greenn-webhook/index.ts`.
   - Desligue **Verify JWT** (a Greenn não manda login; a proteção é o token).
   - Clique em **Deploy**.
3. **Segredo:** em Edge Functions, abra **Secrets**, crie `PG_WEBHOOK_TOKEN` e use como valor o token do arquivo de segredos.

### 2. Greenn
1. Crie o produto **Pequenos Gênios** com uma oferta de **R$ 49,90** em pagamento único.
2. **Página de obrigado:** `https://thiagolima1709-afk.github.io/pequenos-genios/#/obrigado`
3. **Webhook:** vá em Produtos > ⚙️ > Entrega e integrações > + Adicionar entrega > Webhook.
   - Cole a URL que está no arquivo de segredos.
   - Ligue os eventos de **Venda**: paga, reembolsada e chargeback.
   - Use o webhook de teste do painel para conferir.
4. Copie o **link do checkout** e coloque em `CONFIG.checkout` no `index.html`. Assim o botão "Comprar" aparece no app.
   - Coloque também o seu contato em `CONFIG.suporte`.
5. Opcional: crie no Supabase o segredo `PG_PRODUCT_IDS` com o id do produto, para aceitar só ele.

### 3. Testar
- Faça uma compra com cupom de 100% ou com o menor valor possível.
- Crie a conta no app com o mesmo e-mail e veja o acesso liberar.

## Aba Admin
Sua conta admin (a mesma do Lumi Foco) vê a aba **🛠️ Admin** na Área dos pais. Por ela você:
- vê todas as compras;
- **libera** o acesso de um e-mail na mão (por exemplo, quando o Pix caiu mas o aviso da Greenn não chegou);
- **bloqueia** um acesso.

Para trocar a senha de um cliente que esqueceu, use a aba Admin do Lumi Foco. As contas são as mesmas.

## Recuperação de senha
O e-mail de "esqueci a senha" do Supabase não chega aos clientes no plano grátis (veja o LEIA-ME do Lumi Foco). Por isso, a tela de login manda falar com o suporte, e você troca a senha pela aba Admin do Lumi Foco.

## Antes de vender
- Teste em um celular Android e em um iPhone.
- Peça a um profissional de educação infantil que revise as atividades.
- Tenha **Termos de Uso** e **Política de Privacidade** publicados.
- Não prometa resultados garantidos de aprendizagem. Descreva só o que o app realmente tem.

## Página de vendas

- Endereço: https://thiagolima1709-afk.github.io/pequenos-genios/vendas/ (use este link nos anúncios).
- Arquivo: `vendas/index.html`; prints das telas em `vendas/img/`.
- Pixel da Meta: cole o ID em `META_PIXEL_ID` no fim de `vendas/index.html` e publique. A página registra PageView e InitiateCheckout (clique em comprar) e repassa os parâmetros do anúncio (utm, fbclid) para o checkout.
