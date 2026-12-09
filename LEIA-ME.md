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

## Como colocar no ar
O app não precisa de servidor próprio. Basta hospedar os arquivos desta pasta, do mesmo jeito que o Lumi Foco:
- **GitHub Pages:** crie um repositório `pequenos-genios` e envie os arquivos. O endereço fica parecido com `https://SEU-USUARIO.github.io/pequenos-genios/`.
- **Ou Netlify:** em app.netlify.com/drop, arraste esta pasta.

## Como vender na Greenn
1. Crie o produto na Greenn com o preço de **R$ 49,90** em pagamento único.
2. Coloque o endereço do app na entrega do produto (página de obrigado ou área de membros), junto com as instruções de instalação que estão na Área dos pais, em Configurações.

**Atenção:** nesta versão, quem tiver o link consegue abrir o app. Para liberar o acesso só para quem comprou, o próximo passo é usar o mesmo esquema do Lumi Foco: login dos pais no Supabase mais um webhook da Greenn que libera o acesso vitalício quando a compra é aprovada.

## Antes de vender
- Teste em um celular Android e em um iPhone.
- Peça a um profissional de educação infantil que revise as atividades.
- Tenha **Termos de Uso** e **Política de Privacidade** publicados.
- Não prometa resultados garantidos de aprendizagem. Descreva só o que o app realmente tem.
