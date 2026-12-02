export interface Projeto {
  slug: string;
  nome: string;
  tipo: "Web" | "App" | "Automação";
  ano: number;
  problema: string;
  solucao: string;
  resultado: string;
  stack: string[];
  status: "No ar" | "Em uso" | "Em desenvolvimento";
  imagem: string;
  video?: string;
  linkOnline?: string;
  linkGithub?: string;
}

export const projetos: Projeto[] = [
  {
    slug: "nossacozinha",
    nome: "NossaCozinha",
    tipo: "Web",
    ano: 2026,
    problema:
      "O youtuber queria crescer, ter mais visualizações e contar com um espaço próprio e mais profissional, como uma rede social só dele, onde o público pudesse ver suas receitas. Elas estavam espalhadas pelos vídeos, e para conferir um ingrediente era preciso achar o vídeo e o trecho certo.",
    solucao:
      "Site com as receitas em texto, separadas por categoria e com busca. Quem cria uma conta, inclusive com o Google, pode salvar as favoritas e comentar. Em um painel, o youtuber cadastra receitas, categorias e utensílios com link de afiliado. A IA preenche a receita a partir da transcrição do vídeo, sem precisar digitar tudo.",
    resultado:
      "O site passa de 1.000 acessos por dia e virou um espaço do próprio canal, onde o público salva e comenta as receitas. Quem vai cozinhar encontra o que procura pela busca e segue o texto, sem precisar pausar e voltar o vídeo. Publicar uma receita também dá menos trabalho, porque o texto já vem preenchido.",
    stack: ["Next.js", "Supabase", "Tailwind CSS"],
    status: "No ar",
    imagem: "/projetos/nossa-cozinha.webp",
    video: "/projetos/nossa-cozinha.mp4",
    linkOnline: "https://nossacozinha.com.br",
  },
  {
    slug: "metaqsms",
    nome: "MetaQSMS",
    tipo: "Web",
    ano: 2026,
    problema:
      "A empresa precisava reunir e divulgar seus serviços de QSMS (qualidade, segurança, meio ambiente e saúde) em um site com domínio próprio. Como ela oferece de aluguel de equipamentos a treinamentos e projetos, o cliente precisava encontrar cada opção com facilidade.",
    solucao:
      "Site com páginas para aluguel de equipamentos, treinamentos, serviços, projetos e terceirização. O catálogo de equipamentos é separado por área, e a página de treinamentos destaca as normas regulamentadoras (NRs) atendidas. Os itens do catálogo têm um botão de orçamento que abre o WhatsApp com a mensagem pronta.",
    resultado:
      "O cliente vê tudo o que a empresa oferece em um só lugar e pede orçamento em poucos cliques, sem escrever a mensagem do zero. A empresa já recebe o contato sabendo qual item ou serviço ele procura, e a conversa começa direto pelo orçamento. O domínio próprio também dá uma imagem mais profissional à marca.",
    stack: ["Astro", "Tailwind CSS"],
    status: "No ar",
    imagem: "/projetos/metaqsms.webp",
    video: "/projetos/metaqsms.mp4",
    linkOnline: "https://metaqsms.com.br",
  },
  {
    slug: "app-de-orcamentos",
    nome: "App de orçamentos",
    tipo: "Web",
    ano: 2025,
    problema:
      "Nas carpintarias, os orçamentos eram feitos à mão, um por um. Era preciso escrever os itens, somar os valores e montar o documento de novo para cada cliente, o que tomava muito tempo.",
    solucao:
      "App em que o orçamento é preenchido direto na folha, com itens, preços, desconto, forma de pagamento e observações. Ele soma os valores, divide as páginas e gera um PDF igual ao que aparece na tela. No celular, o PDF já abre a opção de compartilhar. O histórico separa os orçamentos por cliente e tem busca por nome, e o rascunho não se perde se a página for recarregada.",
    resultado:
      "Usado por diferentes carpintarias, o app acabou com o trabalho de somar valores e montar cada orçamento à mão. O cliente recebe um PDF padronizado com a logo da empresa, que pode ser enviado direto do celular. Também ficou mais fácil achar um orçamento antigo e mudar só o necessário, sem começar do zero.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "PostgreSQL",
      "jsPDF",
    ],
    status: "Em uso",
    imagem: "/projetos/app-de-orcamentos.webp",
    video: "/projetos/app-de-orcamentos.mp4",
    linkGithub: "https://github.com/GustavoGrunwald/CarpintariaSaoFrancisco",
  },
  {
    slug: "aestheticcar",
    nome: "AestheticCar",
    tipo: "Web",
    ano: 2026,
    problema:
      "A empresa de estética automotiva precisava de um site com a mesma identidade de luxo da marca. Como o serviço é muito visual, as fotos e o acabamento dos carros tinham que ser o centro da página.",
    solucao:
      "Site escuro, com letras grandes e fotos em destaque, montado como uma revista. Os textos e as imagens aparecem com animações durante a rolagem, que é suave. A galeria tem filtros e abre as fotos em tela cheia, e um comparador de antes e depois pode ser arrastado para os lados. O botão de agendamento leva ao WhatsApp.",
    resultado:
      "O site impressiona desde a primeira tela, com o carro surgindo do fundo escuro ao lado de letras enormes. As fotos e animações dão a cada seção cara de revista de carros de luxo. No antes e depois, o cliente vê a diferença do serviço com as próprias mãos. A marca passa a ter um site tão caprichado quanto o serviço que vende.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Motion", "Lenis"],
    status: "No ar",
    imagem: "/projetos/aestheticcar.webp",
    video: "/projetos/aestheticcar.mp4",
  },
  {
    slug: "brainchallenge",
    nome: "BrainChallenge",
    tipo: "Automação",
    ano: 2026,
    problema:
      "Cada vídeo de quiz era montado à mão e postado separadamente em cada rede. Era preciso criar as perguntas, gravar a narração, editar e publicar, e repetir tudo no vídeo seguinte. Isso dificultava postar todos os dias.",
    solucao:
      "Automação que cria vídeos verticais de quiz em inglês. A IA escreve cinco perguntas, da mais fácil à mais difícil, e o sistema troca as repetidas, checa as respostas, gera a narração e monta o vídeo. Depois, publica no YouTube e no Facebook nos horários agendados. Um painel mostra a agenda, o histórico, as publicações e o custo estimado de cada vídeo.",
    resultado:
      "Acabou o trabalho de montar e postar vídeo por vídeo. Com 4 vídeos programados por dia, as páginas recebem conteúdo novo sem depender de postagem manual. A troca de perguntas repetidas mantém o conteúdo variado, e o painel ajuda a controlar os gastos com IA.",
    stack: ["Python", "YouTube API", "Facebook API"],
    status: "Em uso",
    imagem: "/projetos/brainchallenge.webp",
    video: "/projetos/brainchallenge.mp4",
    linkOnline: "https://www.facebook.com/BrainChallengee",
  },
  {
    slug: "auctionmotors",
    nome: "AuctionMotors",
    tipo: "Web",
    ano: 2026,
    problema:
      "Projeto acadêmico do IFPR sobre leilões de veículos controlados à mão, um processo lento e sujeito a erros. Era difícil acompanhar os lances, respeitar o prazo e saber quem tinha vencido.",
    solucao:
      "Sistema web em que o usuário anuncia veículos e dá lances nos de outras pessoas. Cada lance precisa ser maior que o atual, e ninguém pode dar lance no próprio veículo. O sistema também evita conflitos quando dois lances chegam ao mesmo tempo. No fim do prazo, ele encerra o leilão e registra o vencedor. Os usuários recebem notificações, e os relatórios e comprovantes saem em PDF.",
    resultado:
      "Os lances ficam registrados, e o sistema mostra quem venceu e por quanto, sem controle manual. Quem participa é avisado quando seu lance é superado e quando o leilão termina, sem precisar conferir toda hora. O relatório e o comprovante saem prontos em PDF, sem precisar juntar os dados de cada leilão.",
    stack: ["Laravel", "PHP", "SQLite"],
    status: "Em uso",
    imagem: "/projetos/auctionmotors.webp",
    video: "/projetos/auctionmotors.mp4",
    linkGithub: "https://github.com/AndriwArtista/AuctionMotors",
  },
  {
    slug: "pollapp",
    nome: "PollApp",
    tipo: "Web",
    ano: 2026,
    problema:
      "Projeto acadêmico para criar enquetes com votação em tempo real. Em uma página comum, quem já está com a enquete aberta só vê os votos novos quando recarrega a tela.",
    solucao:
      "App em que cada pessoa entra com um nome, cria enquetes com várias opções e vota nas dos outros. O front-end em React e o servidor em Node.js ficam conectados por WebSocket. Assim, cada nova enquete ou voto é enviado na hora a quem está conectado, com o nome de quem votou e a opção escolhida.",
    resultado:
      "Os participantes acompanham cada voto na hora e sabem quem votou em quê. Ninguém precisa ficar recarregando a página para ver se algo mudou. Com duas janelas abertas, dá para ver o voto feito em uma aparecer na outra.",
    stack: ["React", "Tailwind CSS", "Node.js", "WebSocket"],
    status: "No ar",
    imagem: "/projetos/pollapp.webp",
    video: "/projetos/pollapp.mp4",
    linkGithub: "https://github.com/GustavoGrunwald/poll-app-websocket",
  },
];
