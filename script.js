function contarCurtidas(likes = {}) {
  return Object.keys(likes || {}).length;
}

function normalizarMapaCurtidas(likes = null, totalCurtidas = 0, prefixo = "like") {
  if (likes && typeof likes === "object" && !Array.isArray(likes)) {
    return Object.fromEntries(
      Object.entries(likes)
        .filter(([, ativo]) => Boolean(ativo))
        .map(([usuarioId]) => [String(usuarioId), true])
    );
  }

  const total = Math.max(0, Number(totalCurtidas) || 0);

  return Array.from({ length: total }, (_, indice) => [
    `${prefixo}-simulado-${indice + 1}`,
    true
  ]).reduce((mapa, [usuarioId, ativo]) => {
    mapa[usuarioId] = ativo;
    return mapa;
  }, {});
}

class Usuario {
  constructor(id, nome, email, senha, fotoPerfil = "", cidade = "", bio = "", idade = "") {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.senha = senha;
    this.fotoPerfil = fotoPerfil;
    this.cidade = cidade;
    this.bio = bio;
    this.idade = idade;
  }
}

class Comentario {
  constructor(id, autor, texto, dataComentario, curtidas = 0, respostas = [], likes = null) {
    this.id = id;
    this.autor = autor;
    this.texto = texto;
    this.dataComentario = dataComentario;
    this.likes = normalizarMapaCurtidas(likes, curtidas, `comentario-${id}`);
    this.curtidas = contarCurtidas(this.likes);
    this.respostas = respostas;
  }
}

class Postagem {
  constructor(
    id,
    titulo,
    descricao,
    categoria,
    videoUrl,
    dicaSustentavel,
    autor,
    dataPublicacao,
    curtidas = 0,
    comentarios = [],
    fotoPerfil = "",
    tipoMidia = "video",
    imagens = null,
    passoAPasso = [],
    visualizacoes = 0,
    likes = null,
    materiais = []
  ) {
    this.id = id;
    this.titulo = titulo;
    this.descricao = descricao;
    this.categoria = categoria;
    this.videoUrl = videoUrl;
    this.dicaSustentavel = dicaSustentavel;
    this.autor = autor;
    this.dataPublicacao = dataPublicacao;
    this.likes = normalizarMapaCurtidas(likes, curtidas, `postagem-${id}`);
    this.curtidas = contarCurtidas(this.likes);
    this.comentarios = comentarios;
    this.fotoPerfil = fotoPerfil;
    this.tipoMidia = tipoMidia;
    this.tipo = tipoMidia;
    this.imagens = imagens;
    this.imagemPrincipal = imagens?.principal?.url || imagens?.projeto?.url || "";
    this.imagemMateriais = imagens?.materiais?.url || "";
    this.imagemResultado = imagens?.resultado?.url || imagens?.processo?.url || imagens?.projeto?.url || "";
    this.passoAPasso = passoAPasso;
    this.visualizacoes = visualizacoes;
    this.materiais = materiais;
  }
}

class PilhaFeed {
  constructor() {
    this.itens = [];
  }

  push(postagem) {
    this.itens.push(postagem);
  }

  pop() {
    return this.itens.pop();
  }

  peek() {
    return this.itens[this.itens.length - 1];
  }

  isEmpty() {
    return this.itens.length === 0;
  }

  getAll() {
    return [...this.itens].reverse();
  }
}

const STORAGE_KEYS = {
  usuarios: "ferramentaSustentavelUsuarios",
  usuarioLogado: "ferramentaSustentavelUsuarioLogado",
  postagens: "ferramentaSustentavelPostagensMockV8"
};

const POSTS_PER_PAGE = 6;

const categorias = [
  {
    nome: "Plástico",
    descricao: "Materiais como garrafas, embalagens e sacolas que podem ser separados para reciclagem."
  },
  {
    nome: "Papel",
    descricao: "Folhas, caixas e jornais limpos que podem retornar ao ciclo produtivo."
  },
  {
    nome: "Vidro",
    descricao: "Potes e garrafas que podem ser reutilizados ou encaminhados à coleta seletiva."
  },
  {
    nome: "Metal",
    descricao: "Latas e peças metálicas que exigem separação correta para reaproveitamento."
  },
  {
    nome: "Orgânico",
    descricao: "Restos de alimentos e folhas que podem virar adubo por meio da compostagem."
  },
  {
    nome: "Eletrônicos",
    descricao: "Aparelhos, pilhas e baterias que precisam de pontos de coleta especializados."
  },
  {
    nome: "Reutilização criativa",
    descricao: "Ideias para transformar objetos usados em soluções úteis no cotidiano."
  },
  {
    nome: "Descarte consciente",
    descricao: "Orientações para reduzir impactos ambientais e evitar contaminação."
  },

];

const autoresFeed = {
  "Bento Paulo Marcos Araújo": {
    fotoPerfil: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80",
    idade: "52 anos",
    cidade: "Pato Branco - PR",
    bio: "Professor. Incentiva atividades de educação ambiental e aproxima tecnologia do ODS 12."
  },
  "Martin Miguel Assunção": {
    fotoPerfil: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    idade: "23 anos",
    cidade: "Umuarama - PR",
    bio: "Estudante. Participa de desafios escolares sobre sustentabilidade e testa ideias em grupo."
  },
  "Anthony Caio Carlos Eduardo Lima": {
    fotoPerfil: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    idade: "18 anos",
    cidade: "São José dos Pinhais - PR",
    bio: "Maker. Gosta de protótipos, tutoriais e reaproveitamento de materiais."
  },
  "Vinicius Caio da Rosa": {
    fotoPerfil: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    idade: "40 anos",
    cidade: "Maringá - PR",
    bio: "Artesão. Valoriza acabamentos cuidadosos com materiais reaproveitados."
  },
  "Henry Marcos Vinicius Ian Mendes": {
    fotoPerfil: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    idade: "21 anos",
    cidade: "Londrina - PR",
    bio: "Estudante. Usa a comunidade para trocar ideias de trabalhos e feira de ciências."
  },
  "Anderson Calebe Raimundo Ramos": {
    fotoPerfil: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80",
    idade: "42 anos",
    cidade: "Londrina - PR",
    bio: "Pai/Mãe. Procura atividades sustentáveis para fazer com a família."
  },
  "Pedro Heitor Almada": {
    fotoPerfil: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
    idade: "31 anos",
    cidade: "Guarapuava - PR",
    bio: "Reciclador. Contribui com orientações sobre separação correta e descarte seguro."
  },
  "Iago Carlos Eduardo Yago Barros": {
    fotoPerfil: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=160&q=80",
    idade: "56 anos",
    cidade: "Guarapuava - PR",
    bio: "Ambientalista. Acompanha ações comunitárias de redução de resíduos."
  },
  "Cláudio Pedro Manoel da Mota": {
    fotoPerfil: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=160&q=80",
    idade: "30 anos",
    cidade: "Telêmaco Borba - PR",
    bio: "Ambientalista. Participa de feiras de ciências e publica experimentos com PET."
  },
  "Emanuel Theo Kevin Almeida": {
    fotoPerfil: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80",
    idade: "29 anos",
    cidade: "Arapongas - PR",
    bio: "Ambientalista. Costuma acompanhar experimentos sustentáveis e tirar dúvidas técnicas."
  },
  "Calebe Levi Bernardo Ribeiro": {
    fotoPerfil: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    idade: "51 anos",
    cidade: "Campo Largo - PR",
    bio: "Professor. Responde dúvidas de estudantes e conecta projetos ao ensino de física."
  }
};

if (typeof window !== "undefined" && Array.isArray(window.comunidadeUsuariosFeed)) {
  window.comunidadeUsuariosFeed.forEach((perfil) => {
    if (!perfil?.nome) {
      return;
    }

    autoresFeed[perfil.nome] = {
      fotoPerfil: perfil.fotoPerfil || autoresFeed[perfil.nome]?.fotoPerfil || "",
      idade: perfil.idade || autoresFeed[perfil.nome]?.idade || "",
      cidade: perfil.cidade || autoresFeed[perfil.nome]?.cidade || "",
      bio: perfil.bio || autoresFeed[perfil.nome]?.bio || ""
    };
  });
}

const criarUsuarioFeed = (nome) => {
  const perfil = autoresFeed[nome] || {};

  return new Usuario(
    nome.toLowerCase().replace(/\s+/g, "-"),
    nome,
    "",
    "",
    perfil.fotoPerfil || "",
    perfil.cidade || "",
    perfil.bio || "",
    perfil.idade || ""
  );
};

const postsFake =
  typeof window !== "undefined" &&
  Array.isArray(window.postsComunidadeRealista) &&
  window.postsComunidadeRealista.length > 0
    ? window.postsComunidadeRealista
    : [
  {
    id: 1,
    tipo: "imagem",
    usuario: "Bento Paulo Marcos Araújo",
    titulo: "O foguete de PET que levou nossa turma para a final da feira",
    categoria: "Plástico",
    dataPublicacao: "2026-06-03T09:30:00",
    curtidas: 15,
    visualizacoes: 96,
    imagens: {
      materiais: {
        url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgjRZIF-s0TQFxIpVSOZg6MmHOoDUvQe0yKq3Pl0xEKmg_5Hip-TfvV7cKXuS4HqxX2YTucDj9gHAY6wtFsWWYaA1c5T20o-iQsAE9AoldxNhc6-dRzb_FPcVNzHDuZb2sAqeLmHd9j3W0/s320/20130627_175915.jpg",
        alt: "Papelão, tesoura, régua e peças usadas para montar as aletas do foguete de PET"
      },
      processo: {
        url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhq6uZt8oOvWgp2rnfDCiTARszdXkr2ETFArZb_gss-E7mKwYm137AQbwUNdQv4dApvzrvNil9WidX6aiq2akgMIkzY8QSA9suMzjK-V_sR8o9EypgODSQ79xhU5VVwjsCOx7ooLVDOY1s/s320/20130627_180709.jpg",
        alt: "Garrafas PET cortadas durante a montagem do foguete escolar"
      },
      projeto: {
        url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZquOt2pzndsVlO-DlItJDG62G7WWuiAiWhEC99ieDMJGLxUPh7O7uW0WXvpxHRzaBRh6tXNlf29rMHN4sSpzeeZdnaAiERAw_4C20nlwMuHWN4vds0n1dC1sNIlIdZsA6w54VOT0Arh8/s320/20130627_175318.jpg",
        alt: "Garrafas PET separadas para montagem final do foguete"
      }
    },
    descricao: "Apresentamos esse foguete na feira de ciências da escola. Utilizamos duas garrafas PET de 2 litros, papel cartão reaproveitado e fita para reforçar as aletas. No teste do pátio, o lançamento chegou perto de 8 metros de altura e abriu uma conversa boa sobre pressão, segurança e reaproveitamento do plástico.",
    passoAPasso: [
      "Separamos garrafas PET limpas e conferimos se não havia rachaduras.",
      "Marcamos as aletas no papelão reaproveitado antes de cortar.",
      "Testamos o encaixe das partes sem cola para ajustar o peso.",
      "Fizemos o lançamento só no pátio, com distância de segurança."
    ],
    dicaSustentavel: "Depois do teste, recolha todos os pedaços de fita e plástico; atividade sustentável também precisa terminar com descarte correto.",
    comentarios: [
      {
        id: 1,
        autor: "Martin Miguel Assunção",
        texto: "Qual tipo de cola vocês usaram nas aletas? No nosso teste a cola branca soltou antes do lançamento.",
        dataComentario: "2026-06-03T10:20:00",
        curtidas: 4,
        respostas: [
          {
            id: 101,
            autor: "Bento Paulo Marcos Araújo",
            texto: "Usamos cola quente nos pontos principais e fita por cima. Testamos cola branca, mas não segurou no plástico.",
            dataComentario: "2026-06-03T10:42:00",
            curtidas: 5
          }
        ]
      },
      {
        id: 2,
        autor: "Anthony Caio Carlos Eduardo Lima",
        texto: "Será que funciona com garrafa de 600 ml para uma turma menor?",
        dataComentario: "2026-06-03T11:05:00",
        curtidas: 3,
        respostas: [
          {
            id: 102,
            autor: "Bento Paulo Marcos Araújo",
            texto: "Funciona para demonstração, mas o voo fica mais instável. Para competição escolar, a de 2 litros ficou melhor.",
            dataComentario: "2026-06-03T11:30:00",
            curtidas: 4
          }
        ]
      },
      {
        id: 3,
        autor: "Anderson Calebe Raimundo Ramos",
        texto: "Meu filho apresentou algo parecido na escola e voltou falando de pressão da água o dia inteiro.",
        dataComentario: "2026-06-03T18:10:00",
        curtidas: 6,
        respostas: []
      }
    ]
  },
  {
    id: 2,
    tipo: "video",
    usuario: "Martin Miguel Assunção",
    titulo: "Tutorial curto: como fizemos o vaso autoirrigável da sala",
    categoria: "Plástico",
    dataPublicacao: "2026-06-06T15:20:00",
    curtidas: 47,
    visualizacoes: 418,
    videoUrl: "https://www.youtube.com/embed/ghuurDJvlCU",
    descricao: "Gravei o passo a passo no intervalo porque muita gente perguntou como a muda ficou viva no fim de semana. A base foi uma garrafa PET transparente, barbante de algodão e terra que sobrou da horta da escola.",
    dicaSustentavel: "Deixe a reserva de água tampada ou protegida para evitar sujeira e mosquitos.",
    comentarios: [
      {
        id: 1,
        autor: "Vinicius Caio da Rosa",
        texto: "Pode usar PET verde ou precisa ser transparente para acompanhar a água?",
        dataComentario: "2026-06-06T16:00:00",
        curtidas: 7,
        respostas: [
          {
            id: 101,
            autor: "Martin Miguel Assunção",
            texto: "Dá para usar PET verde, mas transparente ajudou a ver quando precisava completar a água.",
            dataComentario: "2026-06-06T16:18:00",
            curtidas: 9
          }
        ]
      },
      {
        id: 2,
        autor: "Pedro Heitor Almada",
        texto: "Aqui na associação usamos barbante em vez de fita e a água subiu bem. O segredo foi não deixar o pavio muito curto.",
        dataComentario: "2026-06-06T17:40:00",
        curtidas: 6,
        respostas: []
      },
      {
        id: 3,
        autor: "Bento Paulo Marcos Araújo",
        texto: "Boa iniciativa, Martin. Seria interessante vocês registrarem quantos dias a muda aguenta sem rega manual.",
        dataComentario: "2026-06-07T08:10:00",
        curtidas: 8,
        respostas: [
          {
            id: 102,
            autor: "Martin Miguel Assunção",
            texto: "Vamos medir nessa semana. A turma combinou de anotar todo dia antes da primeira aula.",
            dataComentario: "2026-06-07T08:35:00",
            curtidas: 5
          }
        ]
      }
    ]
  },
  {
    id: 3,
    tipo: "imagem",
    usuario: "Anthony Caio Carlos Eduardo Lima",
    titulo: "A horta vertical que montamos atrás do laboratório",
    categoria: "Plástico",
    dataPublicacao: "2026-06-08T08:45:00",
    curtidas: 112,
    visualizacoes: 980,
    imagens: {
      materiais: {
        url: "https://p2.trrsf.com/image/fget/cf/774/0/images.terra.com/2021/03/23/1930217906-passo-a-passo-de-como-fazer-horta-suspensa-com-garrafa-pet-fonte-pinterest.jpg",
        alt: "Passo a passo de corte de garrafa PET para horta suspensa"
      },
      processo: {
        url: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80",
        alt: "Fixação de vasos e plantas em estrutura vertical"
      },
      projeto: {
        url: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80",
        alt: "Alfaces crescendo em recipientes feitos com garrafas PET"
      }
    },
    descricao: "Começamos com seis garrafas PET cortadas e terminamos com uma parede de alfaces que já chama atenção de quem passa pelo corredor. O mais difícil foi nivelar os furos para a água não escorrer para um lado só.",
    passoAPasso: [
      "Cortamos as garrafas na horizontal e lixamos as bordas.",
      "Fizemos furos de drenagem com prego aquecido, sempre com supervisão.",
      "Passamos barbante nos quatro cantos para manter as garrafas alinhadas.",
      "Plantamos mudas pequenas de alface e regamos no começo da manhã."
    ],
    dicaSustentavel: "PET transparente ajuda a observar a umidade da terra, mas qualquer garrafa limpa pode ser reaproveitada.",
    comentarios: [
      {
        id: 1,
        autor: "Iago Carlos Eduardo Yago Barros",
        texto: "Quanto tempo demorou para a alface ficar desse tamanho?",
        dataComentario: "2026-06-08T09:30:00",
        curtidas: 13,
        respostas: [
          {
            id: 101,
            autor: "Anthony Caio Carlos Eduardo Lima",
            texto: "Essas fotos são depois de 23 dias. Na primeira semana quase não parecia que ia crescer.",
            dataComentario: "2026-06-08T09:52:00",
            curtidas: 16
          }
        ]
      },
      {
        id: 2,
        autor: "Anderson Calebe Raimundo Ramos",
        texto: "O vaso precisa ter furos mesmo se ficar em local coberto?",
        dataComentario: "2026-06-08T11:05:00",
        curtidas: 10,
        respostas: [
          {
            id: 102,
            autor: "Anthony Caio Carlos Eduardo Lima",
            texto: "Precisa sim. Sem furo, a água acumulou e uma muda apodreceu no nosso primeiro teste.",
            dataComentario: "2026-06-08T11:33:00",
            curtidas: 14
          }
        ]
      },
      {
        id: 3,
        autor: "Henry Marcos Vinicius Ian Mendes",
        texto: "Vou mostrar para o pessoal do grêmio. Temos uma parede vazia perto da cantina.",
        dataComentario: "2026-06-08T16:40:00",
        curtidas: 8,
        respostas: []
      }
    ]
  },
  {
    id: 4,
    tipo: "imagem",
    usuario: "Vinicius Caio da Rosa",
    titulo: "Porta-lápis de lata que virou lembrança da feira",
    categoria: "Metal",
    dataPublicacao: "2026-06-09T10:30:00",
    curtidas: 38,
    visualizacoes: 245,
    imagens: {
      materiais: {
        url: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
        alt: "Tintas, papéis decorativos, tesoura e pincéis usados no porta-lápis"
      },
      processo: {
        url: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80",
        alt: "Processo de pintura e acabamento artesanal em material reaproveitado"
      },
      projeto: {
        url: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80",
        alt: "Porta-lápis feito com latas decoradas e materiais escolares"
      }
    },
    descricao: "A gente precisava de uma lembrança barata para entregar aos visitantes da feira. Lavamos latas de milho, protegemos a borda com fita de tecido e cada grupo decorou com sobras de papel. No fim, os professores começaram a pedir para usar na sala.",
    passoAPasso: [
      "Lavamos as latas e deixamos secar de um dia para o outro.",
      "Protegemos a borda com fita de tecido antes da pintura.",
      "Usamos tinta à base de água e sobras de papel decorativo.",
      "Colocamos uma etiqueta contando de qual resíduo veio o objeto."
    ],
    dicaSustentavel: "Se a lata for usada perto de pia ou janela, passe uma camada de verniz à base de água para durar mais.",
    comentarios: [
      {
        id: 1,
        autor: "Pedro Heitor Almada",
        texto: "Essa tinta é resistente à chuva? Pensei em fazer para a área externa da associação.",
        dataComentario: "2026-06-09T11:15:00",
        curtidas: 5,
        respostas: [
          {
            id: 101,
            autor: "Vinicius Caio da Rosa",
            texto: "A tinta sozinha não segurou chuva. Para área externa, usamos verniz por cima em dois testes.",
            dataComentario: "2026-06-09T11:40:00",
            curtidas: 7
          }
        ]
      },
      {
        id: 2,
        autor: "Martin Miguel Assunção",
        texto: "Adorei a etiqueta contando a origem do material. Isso deixa o objeto com história.",
        dataComentario: "2026-06-09T12:05:00",
        curtidas: 9,
        respostas: [
          {
            id: 102,
            autor: "Vinicius Caio da Rosa",
            texto: "Foi a parte que mais chamou atenção. Muita gente perguntou de qual turma veio cada lata.",
            dataComentario: "2026-06-09T12:22:00",
            curtidas: 6
          }
        ]
      },
      {
        id: 3,
        autor: "Bento Paulo Marcos Araújo",
        texto: "Vou aproveitar essa ideia na próxima reunião pedagógica. Simples e com boa conversa ambiental.",
        dataComentario: "2026-06-09T18:10:00",
        curtidas: 4,
        respostas: []
      }
    ]
  },
  {
    id: 5,
    tipo: "video",
    usuario: "Henry Marcos Vinicius Ian Mendes",
    titulo: "Como a cantina passou a separar resíduos sem confusão",
    categoria: "Descarte consciente",
    dataPublicacao: "2026-06-09T16:50:00",
    curtidas: 84,
    visualizacoes: 736,
    videoUrl: "https://www.youtube.com/embed/1zJd9xcYl_o",
    descricao: "A gente gravou um vídeo curto porque os cartazes antigos tinham muito texto e pouca gente lia. Colocamos exemplos reais da cantina: copo sujo, embalagem limpa, guardanapo usado e garrafinha PET.",
    dicaSustentavel: "Filtro visual funciona melhor: mostre fotos dos resíduos da própria escola em vez de listas longas.",
    comentarios: [
      {
        id: 1,
        autor: "Anderson Calebe Raimundo Ramos",
        texto: "Vocês lavam as embalagens antes de jogar no reciclável ou só tiram o excesso?",
        dataComentario: "2026-06-09T17:30:00",
        curtidas: 11,
        respostas: [
          {
            id: 101,
            autor: "Henry Marcos Vinicius Ian Mendes",
            texto: "Na escola a orientação é tirar o excesso. Lavagem completa gastava muita água e atrasava a fila.",
            dataComentario: "2026-06-09T17:48:00",
            curtidas: 13
          }
        ]
      },
      {
        id: 2,
        autor: "Anthony Caio Carlos Eduardo Lima",
        texto: "Boa ideia usar exemplos da própria cantina. Aqui o pessoal sempre erra guardanapo usado.",
        dataComentario: "2026-06-09T19:12:00",
        curtidas: 8,
        respostas: []
      },
      {
        id: 3,
        autor: "Iago Carlos Eduardo Yago Barros",
        texto: "Se vocês imprimirem os exemplos em tamanho grande, dá para deixar perto das lixeiras sem virar poluição visual.",
        dataComentario: "2026-06-09T20:30:00",
        curtidas: 10,
        respostas: [
          {
            id: 102,
            autor: "Henry Marcos Vinicius Ian Mendes",
            texto: "Vamos testar isso. O vídeo ajudou, mas o aviso precisa continuar visível no dia a dia.",
            dataComentario: "2026-06-09T21:04:00",
            curtidas: 5
          }
        ]
      }
    ]
  },
  {
    id: 6,
    tipo: "imagem",
    usuario: "Anderson Calebe Raimundo Ramos",
    titulo: "Mini estufa de PET que fiz com meu filho no domingo",
    categoria: "Orgânico",
    dataPublicacao: "2026-06-10T09:40:00",
    curtidas: 73,
    visualizacoes: 522,
    imagens: {
      materiais: {
        url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
        alt: "Terra, sementes, recipiente transparente e materiais de jardinagem"
      },
      processo: {
        url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=900&q=80",
        alt: "Mudas pequenas germinando durante acompanhamento da mini estufa"
      },
      projeto: {
        url: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=900&q=80",
        alt: "Mudas verdes crescendo em recipientes reaproveitados"
      }
    },
    descricao: "Meu filho queria levar algo para a aula de Ciências e montamos uma mini estufa com uma garrafa PET transparente. Plantamos rúcula em um pote reaproveitado e combinamos de fotografar todo dia antes da escola.",
    passoAPasso: [
      "Cortamos a garrafa PET para usar a parte de cima como tampa.",
      "Colocamos pouca terra para a criança conseguir observar as raízes.",
      "Umedecemos com borrifador, sem encharcar.",
      "Abrimos a tampa alguns minutos por dia para ventilar."
    ],
    dicaSustentavel: "Use a atividade para ensinar cuidado contínuo; reaproveitar material também envolve acompanhar o resultado.",
    comentarios: [
      {
        id: 1,
        autor: "Martin Miguel Assunção",
        texto: "Quanto tempo demora para aparecer o primeiro broto?",
        dataComentario: "2026-06-10T10:05:00",
        curtidas: 12,
        respostas: [
          {
            id: 101,
            autor: "Anderson Calebe Raimundo Ramos",
            texto: "Aqui começou a aparecer no terceiro dia, bem pequeno. A rúcula foi mais rápida que o coentro.",
            dataComentario: "2026-06-10T10:26:00",
            curtidas: 14
          }
        ]
      },
      {
        id: 2,
        autor: "Bento Paulo Marcos Araújo",
        texto: "Esse registro diário rende um ótimo gráfico para trabalhar observação científica.",
        dataComentario: "2026-06-10T11:40:00",
        curtidas: 9,
        respostas: [
          {
            id: 102,
            autor: "Anderson Calebe Raimundo Ramos",
            texto: "Boa! Vou pedir para ele anotar altura e quantidade de água também.",
            dataComentario: "2026-06-10T12:05:00",
            curtidas: 6
          }
        ]
      },
      {
        id: 3,
        autor: "Vinicius Caio da Rosa",
        texto: "Meu irmão tentou com feijão e esqueceu fechado no sol. Vou mostrar essa parte da ventilação para ele.",
        dataComentario: "2026-06-10T13:18:00",
        curtidas: 8,
        respostas: []
      }
    ]
  },
  {
    id: 7,
    tipo: "video",
    usuario: "Pedro Heitor Almada",
    titulo: "Compostagem caseira depois da feira do bairro",
    categoria: "Orgânico",
    dataPublicacao: "2026-06-10T14:20:00",
    curtidas: 126,
    visualizacoes: 1184,
    videoUrl: "https://www.youtube.com/embed/tqr9ww9TTY8",
    descricao: "Depois da feira de sábado, juntamos cascas de frutas que iriam para o lixo e gravamos o começo da composteira comunitária. O vídeo mostra o que usamos de matéria seca e como evitamos cheiro forte.",
    dicaSustentavel: "Sempre cubra restos úmidos com folhas secas, serragem ou papel sem tinta para equilibrar a composteira.",
    comentarios: [
      {
        id: 1,
        autor: "Anthony Caio Carlos Eduardo Lima",
        texto: "Pode colocar borra de café todo dia ou fica forte demais?",
        dataComentario: "2026-06-10T15:02:00",
        curtidas: 15,
        respostas: [
          {
            id: 101,
            autor: "Pedro Heitor Almada",
            texto: "Pode colocar, mas em camada fina e misturada. Quando juntamos muita borra de uma vez, compactou.",
            dataComentario: "2026-06-10T15:28:00",
            curtidas: 16
          }
        ]
      },
      {
        id: 2,
        autor: "Iago Carlos Eduardo Yago Barros",
        texto: "Na praça perto de casa falta folha seca. Vocês já testaram papelão picado?",
        dataComentario: "2026-06-10T16:10:00",
        curtidas: 10,
        respostas: [
          {
            id: 102,
            autor: "Pedro Heitor Almada",
            texto: "Sim, papelão sem plastificação ajuda bastante. Só precisa picar bem para não virar uma placa dura.",
            dataComentario: "2026-06-10T16:34:00",
            curtidas: 13
          }
        ]
      },
      {
        id: 3,
        autor: "Henry Marcos Vinicius Ian Mendes",
        texto: "A associação de vocês aceita visita de escola? O grêmio queria conhecer uma composteira funcionando.",
        dataComentario: "2026-06-10T17:25:00",
        curtidas: 7,
        respostas: [
          {
            id: 103,
            autor: "Pedro Heitor Almada",
            texto: "Aceita sim. Melhor vir de manhã, quando o pessoal faz a manutenção e consegue explicar tudo.",
            dataComentario: "2026-06-10T17:50:00",
            curtidas: 11
          }
        ]
      }
    ]
  },
  {
    id: 8,
    tipo: "imagem",
    usuario: "Iago Carlos Eduardo Yago Barros",
    titulo: "Antes e depois do jardim suspenso da associação",
    categoria: "Reutilização criativa",
    dataPublicacao: "2026-06-10T19:05:00",
    curtidas: 203,
    visualizacoes: 1640,
    imagens: {
      materiais: {
        url: "https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=900&q=80",
        alt: "Cordas, substrato, ferramentas e plantas para montagem de jardim suspenso"
      },
      processo: {
        url: "https://p2.trrsf.com/image/fget/cf/774/0/images.terra.com/2021/03/23/1930217906-passo-a-passo-de-como-fazer-horta-suspensa-com-garrafa-pet-fonte-pinterest.jpg",
        alt: "Processo visual de corte e montagem de garrafa PET para vaso suspenso"
      },
      projeto: {
        url: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80",
        alt: "Jardim suspenso com vasos e plantas em área comunitária"
      }
    },
    descricao: "A entrada da associação era só uma parede sem uso. Em duas tardes, moradores trouxeram garrafas PET, corda e mudas. O resultado não ficou perfeito de primeira, mas agora as crianças passam ali e lembram quem plantou cada muda.",
    passoAPasso: [
      "Organizamos as garrafas por tamanho para deixar a parede visualmente equilibrada.",
      "Furamos a base para drenagem e reforçamos a amarração com nó duplo.",
      "Testamos a altura antes de colocar substrato, porque vaso cheio pesa mais.",
      "Marcamos uma escala de rega entre os moradores da rua."
    ],
    dicaSustentavel: "Projeto comunitário dura mais quando cada pessoa fica responsável por uma pequena parte da manutenção.",
    comentarios: [
      {
        id: 1,
        autor: "Pedro Heitor Almada",
        texto: "Essa tinta é resistente à chuva ou vocês deixaram a garrafa sem pintar?",
        dataComentario: "2026-06-10T19:40:00",
        curtidas: 18,
        respostas: [
          {
            id: 101,
            autor: "Iago Carlos Eduardo Yago Barros",
            texto: "Deixamos sem pintar onde pega chuva. Nas garrafas pintadas, usamos tinta externa e ainda vamos acompanhar.",
            dataComentario: "2026-06-10T20:05:00",
            curtidas: 16
          }
        ]
      },
      {
        id: 2,
        autor: "Vinicius Caio da Rosa",
        texto: "Aqui em casa usamos barbante ao invés de fita e segurou bem, mas só com vasos pequenos.",
        dataComentario: "2026-06-10T20:32:00",
        curtidas: 11,
        respostas: [
          {
            id: 102,
            autor: "Iago Carlos Eduardo Yago Barros",
            texto: "Boa observação. Para vaso maior, a corda grossa deu mais segurança e não marcou tanto a garrafa.",
            dataComentario: "2026-06-10T20:58:00",
            curtidas: 12
          }
        ]
      },
      {
        id: 3,
        autor: "Martin Miguel Assunção",
        texto: "Ficou com cara de lugar cuidado. Vou levar essa ideia para o clube da escola.",
        dataComentario: "2026-06-10T21:15:00",
        curtidas: 9,
        respostas: []
      }
    ]
  },
  {
    id: 9,
    tipo: "imagem",
    usuario: "Cláudio Pedro Manoel da Mota",
    titulo: "Foguete PET para feira de ciências",
    categoria: "Plástico",
    dataPublicacao: "2026-06-10T22:10:00",
    curtidas: 68,
    visualizacoes: 534,
    imagens: {
      materiais: {
        url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgjRZIF-s0TQFxIpVSOZg6MmHOoDUvQe0yKq3Pl0xEKmg_5Hip-TfvV7cKXuS4HqxX2YTucDj9gHAY6wtFsWWYaA1c5T20o-iQsAE9AoldxNhc6-dRzb_FPcVNzHDuZb2sAqeLmHd9j3W0/s320/20130627_175915.jpg",
        alt: "Materiais separados para foguete PET: garrafa, papelão, tesoura, régua e fita"
      },
      processo: {
        url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhq6uZt8oOvWgp2rnfDCiTARszdXkr2ETFArZb_gss-E7mKwYm137AQbwUNdQv4dApvzrvNil9WidX6aiq2akgMIkzY8QSA9suMzjK-V_sR8o9EypgODSQ79xhU5VVwjsCOx7ooLVDOY1s/s320/20130627_180709.jpg",
        alt: "Montagem do foguete PET durante preparação para feira de ciências"
      },
      projeto: {
        url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjZquOt2pzndsVlO-DlItJDG62G7WWuiAiWhEC99ieDMJGLxUPh7O7uW0WXvpxHRzaBRh6tXNlf29rMHN4sSpzeeZdnaAiERAw_4C20nlwMuHWN4vds0n1dC1sNIlIdZsA6w54VOT0Arh8/s320/20130627_175318.jpg",
        alt: "Foguete de garrafa PET finalizado para apresentação em feira de ciências"
      }
    },
    descricao: "Levamos este foguete de garrafa PET para a feira de ciências como demonstração de pressão e reaproveitamento de materiais. A turma montou a base com garrafas limpas, papelão reaproveitado nas aletas e testes controlados no pátio, sempre mantendo distância de segurança.",
    passoAPasso: [
      "Selecionamos garrafas PET sem rachaduras e higienizamos antes da montagem.",
      "Cortamos as aletas em papelão reaproveitado para estabilizar o voo.",
      "Fixamos as partes com reforço nas bordas e testamos o encaixe antes do lançamento.",
      "Usamos uma bomba de bicicleta comum para pressurizar o foguete com supervisão."
    ],
    dicaSustentavel: "Depois da apresentação, separe fita, papelão e garrafas para o descarte correto; experimento sustentável também precisa terminar com organização dos resíduos.",
    comentarios: [
      {
        id: 1,
        autor: "Emanuel Theo Kevin Almeida",
        texto: "Qual pressão vocês utilizaram?",
        dataComentario: "2026-06-10T22:24:00",
        curtidas: 6,
        respostas: [
          {
            id: 101,
            autor: "Cláudio Pedro Manoel da Mota",
            texto: "Utilizamos bomba de bicicleta comum.",
            dataComentario: "2026-06-10T22:31:00",
            curtidas: 8
          }
        ]
      },
      {
        id: 2,
        autor: "Calebe Levi Bernardo Ribeiro",
        texto: "Excelente atividade para ensino de física.",
        dataComentario: "2026-06-10T22:45:00",
        curtidas: 10,
        respostas: []
      }
    ]
  }
];

const restaurarComentariosIniciais = (comentarios = []) =>
  comentarios.map((comentario) =>
    new Comentario(
      comentario.id,
      criarUsuarioFeed(comentario.autor),
      comentario.texto,
      new Date(comentario.dataComentario),
      comentario.curtidas || 0,
      restaurarComentariosIniciais(comentario.respostas || []),
      comentario.likes || null
    )
  );

const postagensIniciais = postsFake.map((post) => {
  const autor = criarUsuarioFeed(post.usuario);

  return new Postagem(
    post.id,
    post.titulo,
    post.descricao,
    post.categoria,
    post.videoUrl || "",
    post.dicaSustentavel,
    autor,
    new Date(post.dataPublicacao),
    post.curtidas,
    restaurarComentariosIniciais(post.comentarios),
    autor.fotoPerfil,
    post.tipoMidia || post.tipo,
    post.imagens || null,
    post.passoAPasso || [],
    post.visualizacoes,
    post.likes || null,
    post.materiais || []
  );
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const screenLinks = document.querySelectorAll('a[href^="#"]');
const navLoginLink = document.querySelector("#nav-login-link");
const appScreens = document.querySelectorAll(".app-screen");
const feedPostagens = document.querySelector("#feed-postagens");
const feedPagination = document.querySelector("#feed-pagination");
const feedSearch = document.querySelector("#feed-search");
const feedCategoryFilter = document.querySelector("#feed-category-filter");
const clearFiltersButton = document.querySelector("#clear-filters-button");
const feedMessage = document.querySelector("#feed-message");
const authStatus = document.querySelector(".auth-status");
const headerUserName = document.querySelector("#header-user-name");
const logoutButton = document.querySelector("#logout-button");
const publishCard = document.querySelector(".publish-card");
const publishForm = document.querySelector("#publish-form");
const publishMessage = document.querySelector("#publish-message");
const authMessage = document.querySelector("#auth-message");
const registerForm = document.querySelector("#register-form");
const loginForm = document.querySelector("#login-form");
const authTabs = document.querySelectorAll(".auth-tab");
const authViewButtons = document.querySelectorAll("[data-auth-view]");
const passwordToggleButtons = document.querySelectorAll("[data-password-toggle]");
const loginSection = document.querySelector("#login");
const categorySelect = document.querySelector("#post-category");
const postMediaType = document.querySelector("#post-media-type");
const mediaFields = document.querySelectorAll(".media-field");
const videoUrlInput = document.querySelector("#post-video");
const imageMainInput = document.querySelector("#post-image-main");
const imageMaterialsInput = document.querySelector("#post-image-materials");
const imageResultInput = document.querySelector("#post-image-result");
const simulationActions = document.querySelector("#simulation-actions");
const clearDataButton = document.querySelector("#clear-data-button");
const publishFields = Array.from(
  publishForm.querySelectorAll("input, textarea, select")
);

let usuariosCadastrados = [];
let usuarioLogado = null;
let filtrosFeed = {
  busca: "",
  categoria: ""
};
let paginaAtualFeed = 1;
let comentariosAbertos = new Set();
let validacaoYouTubeCache = new Map();

// A pilha do feed é criada aqui. Ela passa a ser a estrutura principal que controla a ordem das postagens.
let pilhaFeed = new PilhaFeed();

const formatarData = (data) =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(data);

const formatarDataPublicacao = (data) => {
  const dataPostagem = new Date(data);
  const hoje = new Date();
  const inicioHoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  const inicioPostagem = new Date(
    dataPostagem.getFullYear(),
    dataPostagem.getMonth(),
    dataPostagem.getDate()
  );
  const diferencaDias = Math.round((inicioHoje - inicioPostagem) / 86400000);
  const horario = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(dataPostagem);

  if (diferencaDias === 0) {
    return `Hoje às ${horario}`;
  }

  if (diferencaDias === 1) {
    return `Ontem às ${horario}`;
  }

  if (diferencaDias > 1 && diferencaDias < 7) {
    return `Há ${diferencaDias} dias`;
  }

  if (diferencaDias >= 7 && diferencaDias < 14) {
    return `Há 1 semana`;
  }

  return formatarData(dataPostagem);
};

const formatarDataHora = (data) =>
  new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(data);

const carregarJson = (chave, valorPadrao) => {
  const dados = localStorage.getItem(chave);

  if (!dados) {
    return valorPadrao;
  }

  try {
    return JSON.parse(dados);
  } catch {
    return valorPadrao;
  }
};

const restaurarUsuario = (usuario) =>
  new Usuario(
    usuario.id,
    usuario.nome,
    usuario.email,
    usuario.senha || "",
    usuario.fotoPerfil || "",
    usuario.cidade || "",
    usuario.bio || "",
    usuario.idade || ""
  );

const restaurarComentario = (comentario) =>
  new Comentario(
    comentario.id,
    restaurarUsuario(comentario.autor),
    comentario.texto,
    new Date(comentario.dataComentario),
    comentario.curtidas || 0,
    (comentario.respostas || []).map(restaurarComentario),
    comentario.likes || null
  );

const restaurarPostagem = (postagem) => {
  const tipoMidia = postagem.tipoMidia || postagem.tipo || (postagem.imagens ? "imagem" : "video");
  const imagens = normalizarImagensPostagem(postagem);

  return new Postagem(
    postagem.id,
    postagem.titulo,
    postagem.descricao,
    postagem.categoria,
    postagem.videoUrl || "",
    postagem.dicaSustentavel,
    restaurarUsuario(postagem.autor),
    new Date(postagem.dataPublicacao),
    postagem.curtidas || 0,
    (postagem.comentarios || []).map(restaurarComentario),
    postagem.fotoPerfil || postagem.autor?.fotoPerfil || "",
    tipoMidia,
    imagens,
    postagem.passoAPasso || [],
    postagem.visualizacoes || 0,
    postagem.likes || null,
    postagem.materiais || []
  );
};

const salvarUsuarios = () => {
  localStorage.setItem(STORAGE_KEYS.usuarios, JSON.stringify(usuariosCadastrados));
};

const salvarPilhaFeed = () => {
  localStorage.setItem(STORAGE_KEYS.postagens, JSON.stringify(pilhaFeed.getAll()));
};

const carregarPostagensNaPilha = () => {
  const postagensSalvas = carregarJson(STORAGE_KEYS.postagens, null);
  pilhaFeed = new PilhaFeed();

  if (Array.isArray(postagensSalvas) && postagensSalvas.length > 0) {
    postagensSalvas
      .map(restaurarPostagem)
      .reverse()
      .forEach((postagem) => pilhaFeed.push(postagem));
    return;
  }

  // As postagens iniciais são inseridas na PilhaFeed com push(), da mais antiga para a mais recente.
  postagensIniciais.forEach((postagem) => pilhaFeed.push(postagem));
  salvarPilhaFeed();
};

const salvarUsuarioLogado = (usuario) => {
  usuarioLogado = usuario
    ? { id: usuario.id, nome: usuario.nome, email: usuario.email }
    : null;

  if (usuarioLogado) {
    localStorage.setItem(STORAGE_KEYS.usuarioLogado, JSON.stringify(usuarioLogado));
  } else {
    localStorage.removeItem(STORAGE_KEYS.usuarioLogado);
  }

  atualizarInterfaceAutenticacao();

  if (feedPostagens && !pilhaFeed.isEmpty()) {
    renderizarPostagens();
  }
};

const criarElemento = (tag, className, textContent) => {
  const elemento = document.createElement(tag);

  if (className) {
    elemento.className = className;
  }

  if (textContent) {
    elemento.textContent = textContent;
  }

  return elemento;
};

const obterInicialAutor = (nome) => (nome ? nome.trim().charAt(0).toUpperCase() : "?");

const obterNomeAutorPostagem = (postagem) => postagem.autor?.nome || postagem.usuario || "Estudante";

const obterFotoPerfilPostagem = (postagem) => postagem.fotoPerfil || postagem.autor?.fotoPerfil || "";

const obterTipoMidia = (postagem) =>
  postagem.tipoMidia || postagem.tipo || (postagem.imagens ? "imagem" : "video");

const criarImagemPublicacao = (url, alt) => {
  const endereco = String(url || "").trim();

  if (!endereco) {
    return null;
  }

  return {
    url: endereco,
    alt
  };
};

const normalizarImagensPostagem = (postagem = {}) => {
  const nomeAutor = obterNomeAutorPostagem(postagem);
  const imagens = postagem.imagens || {};

  return {
    materiais:
      imagens.materiais ||
      criarImagemPublicacao(
        postagem.imagemMateriais,
        `Materiais usados na publicação "${postagem.titulo}" de ${nomeAutor}`
      ),
    processo:
      imagens.processo ||
      criarImagemPublicacao(
        postagem.imagemProcesso,
        `Processo de construção da publicação "${postagem.titulo}" de ${nomeAutor}`
      ),
    principal:
      imagens.principal ||
      criarImagemPublicacao(
        postagem.imagemPrincipal,
        `Foto principal da publicação "${postagem.titulo}" de ${nomeAutor}`
      ),
    projeto:
      imagens.projeto ||
      criarImagemPublicacao(
        postagem.imagemPrincipal || postagem.imagemResultado,
        `Projeto finalizado da publicação "${postagem.titulo}" de ${nomeAutor}`
      ),
    resultado:
      imagens.resultado ||
      criarImagemPublicacao(
        postagem.imagemResultado,
        `Resultado da publicação "${postagem.titulo}" de ${nomeAutor}`
      )
  };
};

const criarBotaoInteracao = (classes, icone, texto, ariaLabel, postId) => {
  const botao = criarElemento("button", `interaction-button icon-button ${classes}`);
  const iconeElemento = criarElemento("span", "button-icon", icone);
  const textoElemento = criarElemento("span", "button-text", texto);

  botao.type = "button";
  botao.dataset.postId = String(postId);
  botao.setAttribute("aria-label", ariaLabel);
  botao.title = ariaLabel;
  botao.append(iconeElemento, textoElemento);
  return botao;
};

const obterUsuarioLogadoId = () => (usuarioLogado?.id != null ? String(usuarioLogado.id) : "");

const exigirAutenticacao = (mensagem = "Faça login para utilizar esta funcionalidade.") => {
  mostrarMensagem(feedMessage, mensagem, "error");
  mostrarMensagem(authMessage, mensagem, "error");
  destacarLogin();
  return false;
};

const usuarioCurtiu = (item) => {
  const usuarioId = obterUsuarioLogadoId();

  return Boolean(usuarioId && item.likes?.[usuarioId]);
};

const alternarCurtidaUsuario = (item) => {
  const usuarioId = obterUsuarioLogadoId();

  if (!usuarioId) {
    return null;
  }

  item.likes = normalizarMapaCurtidas(item.likes, item.curtidas, "curtida");

  if (item.likes[usuarioId]) {
    delete item.likes[usuarioId];
    item.curtidas = contarCurtidas(item.likes);
    return false;
  }

  item.likes[usuarioId] = true;
  item.curtidas = contarCurtidas(item.likes);
  return true;
};

const criarAvatarPostagem = (postagem) => {
  const nomeAutor = obterNomeAutorPostagem(postagem);
  const fotoPerfil = obterFotoPerfilPostagem(postagem);

  if (!fotoPerfil) {
    return criarElemento("span", "post-avatar post-avatar-fallback", obterInicialAutor(nomeAutor));
  }

  const avatar = document.createElement("img");
  avatar.className = "post-avatar";
  avatar.src = fotoPerfil;
  avatar.alt = `Foto de perfil de ${nomeAutor}`;
  avatar.loading = "lazy";

  avatar.addEventListener("error", () => {
    avatar.replaceWith(criarElemento("span", "post-avatar post-avatar-fallback", obterInicialAutor(nomeAutor)));
  });

  return avatar;
};

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const YOUTUBE_HOST_REGEX = /(^|\.)youtube\.com$|(^|\.)youtube-nocookie\.com$|(^|\.)youtu\.be$/;

const normalizarUrlYouTube = (videoUrl) => {
  const texto = String(videoUrl || "").trim();

  if (!texto) {
    return "";
  }

  return /^https?:\/\//i.test(texto) ? texto : `https://${texto.replace(/^\/+/, "")}`;
};

const validarHostYouTube = (hostname) =>
  YOUTUBE_HOST_REGEX.test(String(hostname || "").replace(/^www\./, "").replace(/^m\./, ""));

const limparYouTubeId = (valor) => {
  const id = String(valor || "").trim().split(/[?&#/]/)[0];

  return YOUTUBE_ID_REGEX.test(id) ? id : "";
};

const extrairYouTubeId = (videoUrl) => {
  const texto = String(videoUrl || "").trim();

  try {
    const url = new URL(normalizarUrlYouTube(texto));
    const hostname = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    const partesCaminho = url.pathname.split("/").filter(Boolean);

    if (!validarHostYouTube(hostname)) {
      return "";
    }

    if (hostname === "youtu.be") {
      return limparYouTubeId(partesCaminho[0]);
    }

    if (url.searchParams.has("v")) {
      return limparYouTubeId(url.searchParams.get("v"));
    }

    const indiceFormatoEmbed = partesCaminho.findIndex((parte) =>
      ["embed", "shorts"].includes(parte)
    );

    if (indiceFormatoEmbed >= 0) {
      return limparYouTubeId(partesCaminho[indiceFormatoEmbed + 1]);
    }
  } catch {
    return "";
  }

  return "";
};

const converterParaEmbed = (url) => {
  const videoId = extrairYouTubeId(url);

  return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
};

const urlYouTubeValida = (videoUrl) => Boolean(converterParaEmbed(videoUrl));

const converterParaWatch = (url) => {
  const videoId = extrairYouTubeId(url);

  return videoId ? `https://www.youtube.com/watch?v=${videoId}` : "";
};

const obterEstadoValidacaoYouTube = (embedUrl) => {
  const estado = validacaoYouTubeCache.get(embedUrl);

  if (estado === true) {
    return "valido";
  }

  if (estado === false) {
    return "invalido";
  }

  if (estado instanceof Promise) {
    return "pendente";
  }

  return "desconhecido";
};

const validarDisponibilidadeYouTube = (videoUrl) => {
  const embedUrl = converterParaEmbed(videoUrl);

  if (!embedUrl) {
    return Promise.resolve(false);
  }

  const estadoSalvo = validacaoYouTubeCache.get(embedUrl);

  if (estadoSalvo === true || estadoSalvo === false) {
    return Promise.resolve(estadoSalvo);
  }

  if (estadoSalvo instanceof Promise) {
    return estadoSalvo;
  }

  const watchUrl = converterParaWatch(videoUrl);
  const oEmbedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`;
  const validacao = fetch(oEmbedUrl)
    .then((resposta) => resposta.ok)
    .catch(() => false)
    .then((disponivel) => {
      validacaoYouTubeCache.set(embedUrl, disponivel);
      return disponivel;
    });

  validacaoYouTubeCache.set(embedUrl, validacao);
  return validacao;
};

const criarAvisoVideoIndisponivel = (videoUrl = "") => {
  const aviso = criarElemento("div", "video-placeholder video-unavailable");
  const icone = criarElemento("span", "media-icon", "▶");
  const titulo = criarElemento("strong", "", "Vídeo indisponível");
  const mensagem = criarElemento(
    "span",
    "media-caption",
    "Vídeo indisponível. Acesse o tutorial original ou adicione uma nova mídia."
  );

  aviso.setAttribute("role", "note");
  aviso.append(icone, titulo, mensagem);

  const watchUrl = converterParaWatch(videoUrl);

  if (watchUrl) {
    const link = criarElemento("a", "media-link", "Abrir tutorial no YouTube");

    link.href = watchUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    aviso.appendChild(link);
  }

  return aviso;
};

const criarAvisoVideoVerificando = (postagem) => {
  const aviso = criarElemento("div", "video-placeholder video-loading");
  const icone = criarElemento("span", "media-icon", "▶");
  const titulo = criarElemento("strong", "", "Verificando vídeo");
  const mensagem = criarElemento(
    "span",
    "media-caption",
    "Estamos confirmando se este tutorial pode ser incorporado com segurança."
  );

  aviso.setAttribute("role", "status");
  aviso.setAttribute("aria-live", "polite");
  aviso.append(icone, titulo, mensagem);

  validarDisponibilidadeYouTube(postagem.videoUrl).then((disponivel) => {
    if (!document.body.contains(aviso)) {
      return;
    }

    aviso.replaceWith(disponivel ? criarIframeVideo(postagem) : criarAvisoVideoIndisponivel(postagem.videoUrl));
  });

  return aviso;
};

const criarIframeVideo = (postagem) => {
  const embedUrl = converterParaEmbed(postagem.videoUrl);

  if (!embedUrl) {
    return criarAvisoVideoIndisponivel(postagem.videoUrl);
  }

  const estadoValidacao = obterEstadoValidacaoYouTube(embedUrl);

  if (estadoValidacao === "invalido") {
    return criarAvisoVideoIndisponivel(postagem.videoUrl);
  }

  if (estadoValidacao !== "valido") {
    return criarAvisoVideoVerificando(postagem);
  }

  const frameWrapper = criarElemento("div", "post-video-frame post-media");
  const iframe = document.createElement("iframe");

  iframe.src = embedUrl;
  iframe.title = `Vídeo: ${postagem.titulo}`;
  iframe.loading = "lazy";
  iframe.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  );
  iframe.setAttribute("allowfullscreen", "");
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;

  frameWrapper.appendChild(iframe);
  return frameWrapper;
};

const criarFiguraProjeto = (imagem, legenda) => {
  const figura = criarElemento("figure", "project-figure");
  const img = document.createElement("img");
  const texto = criarElemento("figcaption", "", legenda);

  img.src = imagem.url;
  img.alt = imagem.alt || "Imagem de projeto sustentável";
  img.loading = "lazy";
  img.addEventListener("error", () => {
    img.replaceWith(criarElemento("div", "image-fallback", "Imagem do projeto indisponível"));
  });

  figura.append(img, texto);
  return figura;
};

const criarGaleriaImagem = (postagem) => {
  const galeria = criarElemento("div", "post-image-gallery");
  const selo = criarElemento("span", "green-seal", "Dica Verde");
  const imagens = normalizarImagensPostagem(postagem);
  const figuras = [
    [imagens.materiais, "Materiais utilizados"],
    [imagens.processo, "Durante a montagem"],
    [imagens.principal, "Foto principal"],
    [imagens.projeto, "Projeto finalizado"],
    [imagens.resultado, "Resultado do projeto"]
  ];
  const urlsRenderizadas = new Set();

  galeria.appendChild(selo);

  figuras.forEach(([imagem, legenda]) => {
    if (!imagem?.url || urlsRenderizadas.has(imagem.url)) {
      return;
    }

    urlsRenderizadas.add(imagem.url);
    galeria.appendChild(criarFiguraProjeto(imagem, legenda));
  });

  if (urlsRenderizadas.size === 0) {
    galeria.appendChild(criarElemento("div", "image-fallback", "Imagens do projeto indisponíveis"));
  }

  return galeria;
};

const criarMidiaPostagem = (postagem) =>
  obterTipoMidia(postagem) === "imagem" ? criarGaleriaImagem(postagem) : criarIframeVideo(postagem);

const criarPassoAPasso = (passos = []) => {
  if (!passos.length) {
    return null;
  }

  const bloco = criarElemento("div", "project-steps");
  const titulo = criarElemento("strong", "", "Passo a passo");
  const lista = document.createElement("ol");

  passos.forEach((passo) => {
    const item = document.createElement("li");
    item.textContent = passo;
    lista.appendChild(item);
  });

  bloco.append(titulo, lista);
  return bloco;
};

const criarListaMateriais = (materiais = []) => {
  if (!materiais.length) {
    return null;
  }

  const bloco = criarElemento("div", "project-materials");
  const titulo = criarElemento("strong", "", "Materiais utilizados");
  const lista = document.createElement("ul");

  materiais.forEach((material) => {
    const item = document.createElement("li");
    item.textContent = material;
    lista.appendChild(item);
  });

  bloco.append(titulo, lista);
  return bloco;
};

const contarComentarios = (comentarios = []) =>
  comentarios.reduce(
    (total, comentario) => total + 1 + contarComentarios(comentario.respostas || []),
    0
  );

const mostrarMensagem = (elemento, texto, tipo = "success") => {
  elemento.textContent = texto;
  elemento.className = `form-message ${tipo}`;
};

const limparMensagem = (elemento) => {
  elemento.textContent = "";
  elemento.className = "form-message";
};

const validarEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const limparErrosFormulario = (formulario) => {
  formulario.querySelectorAll(".form-field.invalid").forEach((campoGrupo) => {
    campoGrupo.classList.remove("invalid");
  });

  formulario.querySelectorAll(".field-error").forEach((erro) => {
    erro.textContent = "";
  });

  formulario.querySelectorAll("[aria-invalid='true']").forEach((campo) => {
    campo.removeAttribute("aria-invalid");
  });
};

const mostrarErroCampo = (campoId, mensagem) => {
  const campo = document.getElementById(campoId);
  const erro = document.getElementById(`${campoId}-error`);

  if (!campo || !erro) {
    return false;
  }

  campo.setAttribute("aria-invalid", "true");
  campo.closest(".form-field")?.classList.add("invalid");
  erro.textContent = mensagem;
  return false;
};

const focarPrimeiroCampoInvalido = (formulario) => {
  const primeiroCampoInvalido = formulario.querySelector("[aria-invalid='true']");

  if (primeiroCampoInvalido) {
    primeiroCampoInvalido.focus();
  }
};

const validarFormularioLogin = () => {
  const dados = new FormData(loginForm);
  const email = dados.get("email").trim().toLowerCase();
  const senha = dados.get("senha").trim();
  let valido = true;

  limparErrosFormulario(loginForm);

  if (!email) {
    valido = mostrarErroCampo("login-email", "Informe seu e-mail.");
  } else if (!validarEmail(email)) {
    valido = mostrarErroCampo("login-email", "Informe um e-mail válido.");
  }

  if (!senha) {
    valido = mostrarErroCampo("login-password", "Informe sua senha.");
  }

  if (!valido) {
    focarPrimeiroCampoInvalido(loginForm);
  }

  return valido;
};

const validarFormularioCadastro = () => {
  const dados = new FormData(registerForm);
  const nome = dados.get("nome").trim();
  const email = dados.get("email").trim().toLowerCase();
  const senha = dados.get("senha").trim();
  const confirmarSenha = dados.get("confirmarSenha").trim();
  let valido = true;

  limparErrosFormulario(registerForm);

  if (!nome) {
    valido = mostrarErroCampo("register-name", "Informe seu nome completo.");
  }

  if (!email) {
    valido = mostrarErroCampo("register-email", "Informe seu e-mail.");
  } else if (!validarEmail(email)) {
    valido = mostrarErroCampo("register-email", "Informe um e-mail válido.");
  }

  if (!senha) {
    valido = mostrarErroCampo("register-password", "Crie uma senha.");
  } else if (senha.length < 6) {
    valido = mostrarErroCampo("register-password", "A senha deve ter no mínimo 6 caracteres.");
  }

  if (!confirmarSenha) {
    valido = mostrarErroCampo("register-password-confirm", "Confirme sua senha.");
  } else if (senha && confirmarSenha !== senha) {
    valido = mostrarErroCampo("register-password-confirm", "As senhas não coincidem.");
  }

  if (!valido) {
    focarPrimeiroCampoInvalido(registerForm);
  }

  return valido;
};

const alternarTelaAutenticacao = (modo = "login", limparFeedback = true) => {
  const mostrarCadastro = modo === "register";

  loginForm.hidden = mostrarCadastro;
  registerForm.hidden = !mostrarCadastro;
  loginForm.classList.toggle("active-auth-form", !mostrarCadastro);
  registerForm.classList.toggle("active-auth-form", mostrarCadastro);

  authTabs.forEach((botao) => {
    const ativo = botao.dataset.authView === modo;

    botao.classList.toggle("active", ativo);
    botao.setAttribute("aria-selected", String(ativo));
  });

  if (limparFeedback) {
    limparMensagem(authMessage);
  }
  limparErrosFormulario(loginForm);
  limparErrosFormulario(registerForm);
};

const redefinirBotoesSenha = () => {
  passwordToggleButtons.forEach((botao) => {
    const campo = document.getElementById(botao.dataset.passwordToggle);

    if (!campo) {
      return;
    }

    campo.type = "password";
    botao.textContent = "Mostrar";
    botao.setAttribute("aria-label", "Mostrar senha");
  });
};

const definirVisibilidadeDadosSimulados = (visivel) => {
  if (!simulationActions) {
    return;
  }

  simulationActions.hidden = !visivel;
  simulationActions.setAttribute("aria-hidden", String(!visivel));

  if (clearDataButton) {
    clearDataButton.tabIndex = visivel ? 0 : -1;
  }
};

const alternarDadosSimulados = () => {
  definirVisibilidadeDadosSimulados(Boolean(simulationActions?.hidden));
};

const obterTelaIdPorHash = (hash) => {
  const id = hash ? hash.replace("#", "") : "";
  const telaExiste = Array.from(appScreens).some((tela) => tela.id === id);

  return telaExiste ? id : null;
};

const fecharMenuMobile = () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
};

const atualizarLinkAtivo = (telaId) => {
  navItems.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${telaId}`);
  });
};

const mostrarTela = (telaId = "feed", atualizarHash = true, rolarTopo = true) => {
  const telaAlvo = obterTelaIdPorHash(`#${telaId}`) || "feed";

  appScreens.forEach((tela) => {
    const ativa = tela.id === telaAlvo;

    tela.hidden = !ativa;
    tela.setAttribute("aria-hidden", String(!ativa));
    tela.classList.toggle("active-screen", ativa);
  });

  atualizarLinkAtivo(telaAlvo);
  if (telaAlvo !== "login") {
    definirVisibilidadeDadosSimulados(false);
  }
  fecharMenuMobile();

  if (atualizarHash && window.location.hash !== `#${telaAlvo}`) {
    window.history.pushState(null, "", `#${telaAlvo}`);
  }

  if (rolarTopo) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

const destacarLogin = () => {
  mostrarTela("login");
  alternarTelaAutenticacao("login", false);
  loginSection.classList.add("highlight-login");

  window.setTimeout(() => {
    loginSection.classList.remove("highlight-login");
  }, 2200);
};

const atualizarCamposMidiaPublicacao = () => {
  const tipoSelecionado = postMediaType.value || "video";
  const visitante = !usuarioLogado;

  mediaFields.forEach((campoGrupo) => {
    const ativo = campoGrupo.dataset.mediaField === tipoSelecionado;

    campoGrupo.hidden = !ativo;
    campoGrupo.querySelectorAll("input, textarea, select").forEach((campo) => {
      campo.required = ativo;
      campo.disabled = visitante || !ativo;
    });
  });
};

const atualizarAcessoPublicacao = () => {
  const visitante = !usuarioLogado;

  publishCard.classList.toggle("locked", visitante);
  publishFields.forEach((campo) => {
    campo.disabled = visitante;
    campo.classList.toggle("locked-select", visitante && campo.tagName === "SELECT");
  });

  if (visitante) {
    mostrarMensagem(
      publishMessage,
      "Entre ou crie um cadastro para liberar a publicação de novos conteúdos.",
      "error"
    );
  } else {
    mostrarMensagem(
      publishMessage,
      `Você está publicando como ${usuarioLogado.nome}.`,
      "success"
    );
  }

  atualizarCamposMidiaPublicacao();
};

const atualizarInterfaceAutenticacao = () => {
  if (usuarioLogado) {
    authStatus.hidden = false;
    headerUserName.textContent = usuarioLogado.nome;
    headerUserName.hidden = false;
    logoutButton.hidden = false;
    navLoginLink.textContent = "Conta";
  } else {
    authStatus.hidden = true;
    headerUserName.textContent = "";
    headerUserName.hidden = true;
    logoutButton.hidden = true;
    navLoginLink.textContent = "Conta";
  }

  atualizarAcessoPublicacao();
};

const obterPostagensFiltradas = () => {
  const buscaNormalizada = filtrosFeed.busca.trim().toLowerCase();

  return pilhaFeed.getAll().filter((postagem) => {
    const passaCategoria = !filtrosFeed.categoria || postagem.categoria === filtrosFeed.categoria;
    const textoBase = [
      postagem.titulo,
      postagem.descricao,
      postagem.categoria,
      postagem.dicaSustentavel,
      ...(postagem.passoAPasso || [])
    ].join(" ").toLowerCase();
    const passaBusca = !buscaNormalizada || textoBase.includes(buscaNormalizada);

    return passaCategoria && passaBusca;
  });
};

const atualizarMensagemFeed = (quantidade) => {
  const filtrosAtivos = Boolean(filtrosFeed.busca || filtrosFeed.categoria);

  if (!filtrosAtivos) {
    limparMensagem(feedMessage);
    return;
  }

  const partes = [];

  if (filtrosFeed.categoria) {
    partes.push(`categoria "${filtrosFeed.categoria}"`);
  }

  if (filtrosFeed.busca) {
    partes.push(`busca "${filtrosFeed.busca}"`);
  }

  mostrarMensagem(
    feedMessage,
    `${quantidade} postagem(ns) encontrada(s) para ${partes.join(" e ")}.`,
    quantidade > 0 ? "success" : "error"
  );
};

const renderizarPaginacao = (totalPostagens) => {
  feedPagination.innerHTML = "";

  if (totalPostagens === 0) {
    feedPagination.hidden = true;
    return;
  }

  const totalPaginas = Math.ceil(totalPostagens / POSTS_PER_PAGE);
  feedPagination.hidden = false;

  const resumo = criarElemento(
    "span",
    "pagination-summary",
    `Página ${paginaAtualFeed} de ${totalPaginas}`
  );

  const listaBotoes = criarElemento("div", "pagination-buttons");
  const criarBotaoPagina = (rotulo, paginaDestino, classeExtra = "") => {
    const botao = criarElemento("button", `pagination-button ${classeExtra}`, rotulo);
    const paginaInvalida = paginaDestino < 1 || paginaDestino > totalPaginas;

    botao.type = "button";
    botao.dataset.page = String(paginaDestino);
    botao.disabled = paginaInvalida || paginaDestino === paginaAtualFeed;

    if (paginaDestino === paginaAtualFeed && classeExtra === "page-number") {
      botao.classList.add("active");
      botao.setAttribute("aria-current", "page");
    }

    return botao;
  };

  listaBotoes.appendChild(criarBotaoPagina("Anterior", paginaAtualFeed - 1, "pagination-nav"));

  for (let pagina = 1; pagina <= totalPaginas; pagina += 1) {
    listaBotoes.appendChild(criarBotaoPagina(String(pagina), pagina, "page-number"));
  }

  listaBotoes.appendChild(criarBotaoPagina("Próximo", paginaAtualFeed + 1, "pagination-nav"));
  feedPagination.append(resumo, listaBotoes);
};

const criarComentarioItem = (comentario, postagemId, nivel = 0) => {
  const item = criarElemento("article", "comment-item");
  const cabecalho = criarElemento("div", "comment-heading");
  const autor = criarElemento("strong", "", comentario.autor.nome);
  const data = criarElemento("small", "", formatarDataHora(comentario.dataComentario));
  const texto = criarElemento("p", "", comentario.texto);
  const meta = criarElemento("div", "comment-meta");
  const totalCurtidas = contarCurtidas(comentario.likes);
  const comentarioCurtido = usuarioCurtiu(comentario);
  const curtidas = criarElemento("span", "", `${totalCurtidas} curtidas`);
  const botaoCurtir = criarElemento(
    "button",
    `comment-like-button${comentarioCurtido ? " active" : ""}`,
    comentarioCurtido ? "Curtido" : "Curtir comentário"
  );

  botaoCurtir.type = "button";
  botaoCurtir.dataset.postId = String(postagemId);
  botaoCurtir.dataset.commentId = String(comentario.id);
  botaoCurtir.setAttribute(
    "aria-label",
    comentarioCurtido
      ? `Remover curtida do comentário de ${comentario.autor.nome}`
      : `Curtir comentário de ${comentario.autor.nome}`
  );

  if (nivel > 0) {
    item.classList.add("reply-item");
  }

  cabecalho.append(autor, data);
  meta.append(curtidas, botaoCurtir);
  item.append(cabecalho, texto, meta);

  if (comentario.respostas?.length) {
    const respostas = criarElemento("div", "comment-replies");

    comentario.respostas.forEach((resposta) => {
      respostas.appendChild(criarComentarioItem(resposta, postagemId, nivel + 1));
    });

    item.appendChild(respostas);
  }

  return item;
};

const criarPainelComentarios = (postagem) => {
  const painel = criarElemento("div", "comments-panel");
  const comentarios = postagem.comentarios || [];

  if (comentariosAbertos.has(postagem.id)) {
    painel.classList.add("open");
  }

  const lista = criarElemento("div", "comment-list");

  if (comentarios.length === 0) {
    lista.appendChild(criarElemento("p", "empty-comments", "Ainda não há comentários nesta postagem."));
  } else {
    comentarios.forEach((comentario) => {
      lista.appendChild(criarComentarioItem(comentario, postagem.id));
    });
  }

  if (!usuarioLogado) {
    const avisoLogin = criarElemento("div", "comment-login-prompt");
    const mensagem = criarElemento("p", "", "Entre na sua conta para comentar.");
    const botaoLogin = criarElemento("button", "interaction-button login-to-comment-button", "Entrar para comentar");

    botaoLogin.type = "button";
    botaoLogin.dataset.authMessage = "Faça login para participar da discussão.";
    avisoLogin.append(mensagem, botaoLogin);
    painel.append(lista, avisoLogin);
    return painel;
  }

  const formulario = criarElemento("form", "comment-form");
  formulario.dataset.postId = String(postagem.id);

  const label = criarElemento("label", "sr-only", `Novo comentário em ${postagem.titulo}`);
  const campo = document.createElement("textarea");
  const campoId = `comentario-${postagem.id}`;

  label.setAttribute("for", campoId);
  campo.id = campoId;
  campo.name = "comentario";
  campo.setAttribute("aria-label", `Novo comentário em ${postagem.titulo}`);
  campo.placeholder = "Escreva um comentário como usuário logado";
  campo.required = true;

  const botao = criarElemento("button", "interaction-button", "Comentar");
  botao.type = "submit";

  formulario.append(label, campo, botao);
  painel.append(lista, formulario);
  return painel;
};

const injetarPostsNoFeed = (posts = postsFake) => {
  posts.forEach((postagem) => {
    const nomeAutor = obterNomeAutorPostagem(postagem);
    const comentarios = postagem.comentarios || [];
    const curtidas = contarCurtidas(postagem.likes);
    const publicacaoCurtida = usuarioCurtiu(postagem);
    const card = criarElemento("article", "post-card");
    const topo = criarElemento("div", "post-topbar");
    const autor = criarElemento("div", "post-author");
    const avatar = criarAvatarPostagem(postagem);
    const autorTexto = criarElemento("div", "post-author-text");
    const nome = criarElemento("strong", "", nomeAutor);
    const data = postagem.dataPublicacao
      ? criarElemento("small", "", formatarDataPublicacao(postagem.dataPublicacao))
      : criarElemento("small", "", "Post educativo");
    const detalhesPerfil = criarElemento(
      "span",
      "profile-context",
      [
        postagem.autor?.idade,
        postagem.autor?.cidade,
        postagem.autor?.bio
      ].filter(Boolean).join(" • ")
    );
    const categoria = criarElemento("span", "card-tag", postagem.categoria);
    const midia = criarMidiaPostagem(postagem);
    const corpo = criarElemento("div", "post-body");
    const titulo = criarElemento("h3", "", postagem.titulo);
    const descricao = criarElemento("p", "", postagem.descricao);
    const materiais = criarListaMateriais(postagem.materiais);
    const passos = criarPassoAPasso(postagem.passoAPasso);
    const dica = criarElemento("div", "sustainable-tip");
    const dicaTitulo = criarElemento("strong", "", "♻️ Dica sustentável");
    const dicaTexto = criarElemento("span", "", postagem.dicaSustentavel);
    const estatisticas = criarElemento("div", "post-stats");
    const acoes = criarElemento("div", "post-actions");
    const totalComentarios = contarComentarios(comentarios);
    const visualizacoes = postagem.visualizacoes || 0;
    const botaoCurtir = criarBotaoInteracao(
      `like-button${publicacaoCurtida ? " active" : ""}`,
      publicacaoCurtida ? "♥" : "♡",
      publicacaoCurtida ? "Curtido" : "Curtir",
      publicacaoCurtida
        ? `Remover curtida da publicação ${postagem.titulo}`
        : `Curtir publicação ${postagem.titulo}`,
      postagem.id
    );
    const botaoComentarios = criarBotaoInteracao(
      "toggle-comments-button",
      "💬",
      "Comentar",
      comentariosAbertos.has(postagem.id)
        ? `Ocultar comentários de ${postagem.titulo}`
        : `Ver comentários de ${postagem.titulo}`,
      postagem.id
    );
    const botaoCompartilhar = criarBotaoInteracao(
      "share-button",
      "↗",
      "Compartilhar",
      `Compartilhar publicação ${postagem.titulo}`,
      postagem.id
    );

    autorTexto.append(nome, data);
    if (detalhesPerfil.textContent) {
      autorTexto.appendChild(detalhesPerfil);
    }
    autor.append(avatar, autorTexto);
    topo.append(autor, categoria);
    card.classList.add(`post-card-${obterTipoMidia(postagem)}`);
    corpo.append(titulo, descricao);
    if (materiais) {
      corpo.appendChild(materiais);
    }
    if (passos) {
      corpo.appendChild(passos);
    }
    dica.append(dicaTitulo, dicaTexto);
    estatisticas.append(
      criarElemento("span", "", `${curtidas} curtidas`),
      criarElemento("span", "", `${totalComentarios} comentários`),
      criarElemento("span", "", `${visualizacoes.toLocaleString("pt-BR")} visualizações`)
    );
    acoes.append(botaoCurtir, botaoComentarios, botaoCompartilhar);
    card.append(
      topo,
      midia,
      corpo,
      dica,
      estatisticas,
      acoes,
      criarPainelComentarios(postagem)
    );
    feedPostagens.appendChild(card);
  });
};

const renderizarPostagens = () => {
  const postagensFiltradas = obterPostagensFiltradas();
  const totalPostagens = postagensFiltradas.length;
  const totalPaginas = Math.max(1, Math.ceil(totalPostagens / POSTS_PER_PAGE));

  paginaAtualFeed = Math.min(Math.max(paginaAtualFeed, 1), totalPaginas);

  const inicioPagina = (paginaAtualFeed - 1) * POSTS_PER_PAGE;
  const fimPagina = inicioPagina + POSTS_PER_PAGE;
  const postagensParaRenderizar = postagensFiltradas.slice(inicioPagina, fimPagina);

  feedPostagens.innerHTML = "";

  atualizarMensagemFeed(totalPostagens);
  renderizarPaginacao(totalPostagens);

  if (postagensParaRenderizar.length === 0) {
    feedPostagens.appendChild(
      criarElemento("p", "empty-feed", "Nenhuma postagem encontrada. Limpe os filtros para voltar ao feed completo.")
    );
    return;
  }

  // O feed representa uma estrutura LIFO: a última postagem inserida na pilha fica no topo e aparece primeiro.
  // getAll() devolve as postagens da mais recente para a mais antiga; depois os filtros são aplicados sobre essa ordem.
  injetarPostsNoFeed(postagensParaRenderizar);
};

const renderizarOpcoesCategorias = () => {
  categorySelect.innerHTML = '<option value="">Selecione uma categoria</option>';
  feedCategoryFilter.innerHTML = '<option value="">Todas as categorias</option>';

  categorias.forEach((categoria) => {
    const optionPublicacao = document.createElement("option");
    optionPublicacao.value = categoria.nome;
    optionPublicacao.textContent = categoria.nome;

    const optionFiltro = document.createElement("option");
    optionFiltro.value = categoria.nome;
    optionFiltro.textContent = categoria.nome;

    categorySelect.appendChild(optionPublicacao);
    feedCategoryFilter.appendChild(optionFiltro);
  });
};

const atualizarControlesFiltro = () => {
  feedSearch.value = filtrosFeed.busca;
  feedCategoryFilter.value = filtrosFeed.categoria;
};

const limparFiltrosFeed = () => {
  filtrosFeed = {
    busca: "",
    categoria: ""
  };
  paginaAtualFeed = 1;
  atualizarControlesFiltro();
  renderizarPostagens();
};

const obterProximoIdPostagem = () => {
  if (pilhaFeed.isEmpty()) {
    return 1;
  }

  return Math.max(...pilhaFeed.getAll().map((postagem) => postagem.id)) + 1;
};

const obterProximoIdComentario = (postagem) => {
  if (postagem.comentarios.length === 0) {
    return 1;
  }

  return Math.max(...postagem.comentarios.map((comentario) => comentario.id)) + 1;
};

const encontrarPostagemPorId = (id) =>
  pilhaFeed.getAll().find((postagem) => postagem.id === id);

const encontrarComentarioPorId = (comentarios = [], id) => {
  for (const comentario of comentarios) {
    if (comentario.id === id) {
      return comentario;
    }

    const respostaEncontrada = encontrarComentarioPorId(comentario.respostas || [], id);

    if (respostaEncontrada) {
      return respostaEncontrada;
    }
  }

  return null;
};

const criarPostagemDoFormulario = () => {
  const dados = new FormData(publishForm);
  const tipoMidia = dados.get("tipoMidia") || "video";
  const titulo = dados.get("titulo").trim();
  const nomeAutor = usuarioLogado.nome;
  const videoUrl = tipoMidia === "video" ? dados.get("videoUrl").trim() : "";
  const imagens = tipoMidia === "imagem"
    ? {
        principal: criarImagemPublicacao(
          dados.get("imagemPrincipal"),
          `Foto principal da publicação "${titulo}" de ${nomeAutor}`
        ),
        materiais: criarImagemPublicacao(
          dados.get("imagemMateriais"),
          `Materiais usados na publicação "${titulo}" de ${nomeAutor}`
        ),
        resultado: criarImagemPublicacao(
          dados.get("imagemResultado"),
          `Resultado ou processo da publicação "${titulo}" de ${nomeAutor}`
        )
      }
    : null;
  const autor = new Usuario(
    usuarioLogado.id,
    nomeAutor,
    usuarioLogado.email,
    ""
  );

  return new Postagem(
    obterProximoIdPostagem(),
    titulo,
    dados.get("descricao").trim(),
    dados.get("categoria"),
    videoUrl,
    dados.get("dicaSustentavel").trim(),
    autor,
    new Date(),
    0,
    [],
    "",
    tipoMidia,
    imagens,
    [],
    0
  );
};

const criarComentario = (postagem, texto) => {
  const autor = new Usuario(usuarioLogado.id, usuarioLogado.nome, usuarioLogado.email, "");

  return new Comentario(obterProximoIdComentario(postagem), autor, texto, new Date(), 0, []);
};

const limparDadosSimulados = () => {
  const confirmarLimpeza = window.confirm(
    "Deseja limpar usuários, login, curtidas, comentários e postagens salvas?"
  );

  if (!confirmarLimpeza) {
    return;
  }

  Object.values(STORAGE_KEYS).forEach((chave) => localStorage.removeItem(chave));
  usuariosCadastrados = [];
  usuarioLogado = null;
  filtrosFeed = {
    busca: "",
    categoria: ""
  };
  paginaAtualFeed = 1;
  comentariosAbertos = new Set();
  validacaoYouTubeCache = new Map();
  publishForm.reset();
  registerForm.reset();
  loginForm.reset();
  limparErrosFormulario(registerForm);
  limparErrosFormulario(loginForm);
  redefinirBotoesSenha();
  carregarPostagensNaPilha();
  atualizarControlesFiltro();
  renderizarPostagens();
  atualizarInterfaceAutenticacao();
  mostrarMensagem(authMessage, "Dados simulados limpos. O feed voltou ao conteúdo inicial.", "success");
};

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

screenLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const telaId = obterTelaIdPorHash(link.getAttribute("href"));

    if (!telaId) {
      return;
    }

    event.preventDefault();
    mostrarTela(telaId);
  });
});

authViewButtons.forEach((botao) => {
  botao.addEventListener("click", () => {
    alternarTelaAutenticacao(botao.dataset.authView || "login");
  });
});

passwordToggleButtons.forEach((botao) => {
  botao.addEventListener("click", () => {
    const campo = document.getElementById(botao.dataset.passwordToggle);

    if (!campo) {
      return;
    }

    const senhaVisivel = campo.type === "text";

    campo.type = senhaVisivel ? "password" : "text";
    botao.textContent = senhaVisivel ? "Mostrar" : "Ocultar";
    botao.setAttribute("aria-label", senhaVisivel ? "Mostrar senha" : "Ocultar senha");
    campo.focus();
  });
});

window.addEventListener("keydown", (event) => {
  const telaLoginAtiva = loginSection.classList.contains("active-screen") && !loginSection.hidden;

  if (event.key !== "F2" || !telaLoginAtiva) {
    return;
  }

  event.preventDefault();
  alternarDadosSimulados();
});

feedSearch.addEventListener("input", (event) => {
  filtrosFeed.busca = event.target.value;
  paginaAtualFeed = 1;
  renderizarPostagens();
});

feedCategoryFilter.addEventListener("change", (event) => {
  filtrosFeed.categoria = event.target.value;
  paginaAtualFeed = 1;
  renderizarPostagens();
});

clearFiltersButton.addEventListener("click", limparFiltrosFeed);

postMediaType.addEventListener("change", atualizarCamposMidiaPublicacao);

feedPagination.addEventListener("click", (event) => {
  const botaoPagina = event.target.closest("[data-page]");

  if (!botaoPagina || botaoPagina.disabled) {
    return;
  }

  paginaAtualFeed = Number(botaoPagina.dataset.page);
  renderizarPostagens();
  document.querySelector(".feed-section").scrollIntoView({ behavior: "smooth", block: "start" });
});

feedPostagens.addEventListener("click", (event) => {
  const botaoCurtir = event.target.closest(".like-button");
  const botaoComentarios = event.target.closest(".toggle-comments-button");
  const botaoCompartilhar = event.target.closest(".share-button");
  const botaoCurtirComentario = event.target.closest(".comment-like-button");
  const botaoEntrarParaComentar = event.target.closest(".login-to-comment-button");

  if (botaoCurtir) {
    if (!usuarioLogado) {
      exigirAutenticacao();
      return;
    }

    const postagem = encontrarPostagemPorId(Number(botaoCurtir.dataset.postId));

    if (!postagem) {
      return;
    }

    const curtidaAtiva = alternarCurtidaUsuario(postagem);
    salvarPilhaFeed();
    renderizarPostagens();
    mostrarMensagem(
      feedMessage,
      curtidaAtiva ? "Curtido." : "Curtida removida.",
      "success"
    );
    return;
  }

  if (botaoCurtirComentario) {
    if (!usuarioLogado) {
      exigirAutenticacao();
      return;
    }

    const postagem = encontrarPostagemPorId(Number(botaoCurtirComentario.dataset.postId));
    const comentario = postagem
      ? encontrarComentarioPorId(postagem.comentarios, Number(botaoCurtirComentario.dataset.commentId))
      : null;

    if (!comentario) {
      return;
    }

    const curtidaAtiva = alternarCurtidaUsuario(comentario);
    salvarPilhaFeed();
    renderizarPostagens();
    mostrarMensagem(
      feedMessage,
      curtidaAtiva ? "Comentário curtido." : "Curtida removida do comentário.",
      "success"
    );
    return;
  }

  if (botaoEntrarParaComentar) {
    exigirAutenticacao(botaoEntrarParaComentar.dataset.authMessage || "Faça login para participar da discussão.");
    return;
  }

  if (botaoComentarios) {
    const postagemId = Number(botaoComentarios.dataset.postId);

    if (comentariosAbertos.has(postagemId)) {
      comentariosAbertos.delete(postagemId);
    } else {
      comentariosAbertos.add(postagemId);
    }

    renderizarPostagens();
    return;
  }

  if (botaoCompartilhar) {
    const postagem = encontrarPostagemPorId(Number(botaoCompartilhar.dataset.postId));

    if (!postagem) {
      return;
    }

    mostrarMensagem(feedMessage, `Compartilhamento simulado para "${postagem.titulo}".`, "success");
  }
});

feedPostagens.addEventListener("submit", (event) => {
  const formularioComentario = event.target.closest(".comment-form");

  if (!formularioComentario) {
    return;
  }

  event.preventDefault();

  if (!usuarioLogado) {
    exigirAutenticacao("Faça login para participar da discussão.");
    return;
  }

  const postagem = encontrarPostagemPorId(Number(formularioComentario.dataset.postId));
  const campoComentario = formularioComentario.querySelector("textarea");
  const textoComentario = campoComentario.value.trim();

  if (!postagem || !textoComentario) {
    mostrarMensagem(feedMessage, "Digite um comentário antes de enviar.", "error");
    return;
  }

  postagem.comentarios.push(criarComentario(postagem, textoComentario));
  comentariosAbertos.add(postagem.id);
  salvarPilhaFeed();
  renderizarPostagens();
  mostrarMensagem(feedMessage, "Comentário salvo com sucesso.", "success");
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  limparMensagem(authMessage);

  if (!validarFormularioCadastro()) {
    return;
  }

  const dados = new FormData(registerForm);
  const nome = dados.get("nome").trim();
  const email = dados.get("email").trim().toLowerCase();
  const senha = dados.get("senha").trim();
  const emailJaCadastrado = usuariosCadastrados.some(
    (usuario) => usuario.email.toLowerCase() === email
  );

  if (emailJaCadastrado) {
    mostrarErroCampo("register-email", "Este e-mail já está cadastrado.");
    mostrarMensagem(authMessage, "Este e-mail já está cadastrado. Faça login para continuar.", "error");
    document.querySelector("#register-email").focus();
    return;
  }

  const novoUsuario = new Usuario(Date.now(), nome, email, senha);
  usuariosCadastrados.push(novoUsuario);
  salvarUsuarios();
  salvarUsuarioLogado(novoUsuario);
  registerForm.reset();
  loginForm.reset();
  limparErrosFormulario(registerForm);
  limparErrosFormulario(loginForm);
  redefinirBotoesSenha();
  mostrarMensagem(authMessage, "Conta criada com sucesso.", "success");
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  limparMensagem(authMessage);

  if (!validarFormularioLogin()) {
    return;
  }

  const dados = new FormData(loginForm);
  const email = dados.get("email").trim().toLowerCase();
  const senha = dados.get("senha").trim();
  const usuarioEncontrado = usuariosCadastrados.find(
    (usuario) => usuario.email.toLowerCase() === email && usuario.senha === senha
  );

  if (!usuarioEncontrado) {
    mostrarErroCampo("login-password", "E-mail ou senha incorretos.");
    mostrarMensagem(authMessage, "E-mail ou senha incorretos.", "error");
    document.querySelector("#login-password").focus();
    return;
  }

  salvarUsuarioLogado(usuarioEncontrado);
  loginForm.reset();
  limparErrosFormulario(loginForm);
  redefinirBotoesSenha();
  mostrarMensagem(authMessage, "Login realizado com sucesso.", "success");
});

logoutButton.addEventListener("click", () => {
  salvarUsuarioLogado(null);
  mostrarMensagem(authMessage, "Você saiu da sua conta.", "success");
});

publishForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!usuarioLogado) {
    mostrarMensagem(publishMessage, "Você precisa estar logado para publicar conteúdo.", "error");
    mostrarMensagem(authMessage, "Faça login ou crie um cadastro para publicar no feed.", "error");
    destacarLogin();
    return;
  }

  const dados = new FormData(publishForm);
  const tipoMidia = dados.get("tipoMidia") || "video";

  if (tipoMidia === "video" && !urlYouTubeValida(dados.get("videoUrl"))) {
    mostrarMensagem(publishMessage, "Informe uma URL válida do YouTube.", "error");
    videoUrlInput.focus();
    return;
  }

  if (tipoMidia === "video") {
    const videoDisponivel = await validarDisponibilidadeYouTube(dados.get("videoUrl"));

    if (!videoDisponivel) {
      mostrarMensagem(publishMessage, "Informe uma URL válida do YouTube.", "error");
      videoUrlInput.focus();
      return;
    }
  }

  const novaPostagem = criarPostagemDoFormulario();
  // Toda nova publicação usa push(), entrando no topo da pilha e respeitando a regra LIFO.
  pilhaFeed.push(novaPostagem);
  salvarPilhaFeed();
  limparFiltrosFeed();
  publishForm.reset();
  atualizarCamposMidiaPublicacao();
  mostrarMensagem(publishMessage, "Conteúdo publicado no feed com sucesso.", "success");
  mostrarTela("feed", true, false);
  window.setTimeout(() => {
    document.querySelector(".feed-section").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 0);
});

clearDataButton.addEventListener("click", limparDadosSimulados);

window.addEventListener("popstate", () => {
  mostrarTela(obterTelaIdPorHash(window.location.hash) || "feed", false);
});

window.addEventListener("load", () => {
  usuariosCadastrados = carregarJson(STORAGE_KEYS.usuarios, []);
  usuarioLogado = carregarJson(STORAGE_KEYS.usuarioLogado, null);
  carregarPostagensNaPilha();
  renderizarOpcoesCategorias();
  atualizarControlesFiltro();
  renderizarPostagens();
  atualizarInterfaceAutenticacao();
  definirVisibilidadeDadosSimulados(false);
  mostrarTela(obterTelaIdPorHash(window.location.hash) || "feed", false, false);
});
