/* SamisTech · conteúdo do site. Edite só aqui para trocar textos, planos, projetos e links.
   Aceita <b>, <em> (cor de destaque) e <br>. */
(function () {
  var ZAP = "5549988481095";
  function zap(t) { return "https://wa.me/" + ZAP + "?text=" + encodeURIComponent(t); }
  var GERAL = zap("Olá! Gostaria de saber mais sobre a criação do meu site.");

  window.ST = {
    zap: GERAL,
    /* Pixel da Meta do site atual. Só liga quando a página está no domínio oficial. */
    pixel: { id: "841180978881790", dominios: ["samistech.com.br", "www.samistech.com.br"] },
    menu: [["Projetos", "#projetos"], ["Como fazemos", "#como-fazemos"], ["Planos", "#planos"], ["Dúvidas", "#duvidas"]],
    menuBotao: ["Quero meu site", GERAL],

    capa: {
      titulo: "Tem alguém procurando <em>o que você vende.</em>",
      texto: "A SamisTech cria o site que essa pessoa encontra: bonito, rápido e com o seu WhatsApp a um toque.",
      botoes: [["Quero meu site", GERAL], ["Ver projetos", "#projetos"]],
      /* d = posição na foto larga, m = na foto do celular (frações); o primeiro é o que a câmera segue */
      buscas: [
        { t: "carne assada em Penha", d: [.707, .555], m: [.655, .545] },
        { t: "eletricista 24 horas", d: [.885, .835] },
        { t: "aluguel de moto", d: [.655, .385] },
        { t: "contador para MEI", d: [.6, .7], m: [.60, .70] },
        { t: "floricultura aberta agora", d: [.745, .93], m: [.665, .86] }
      ],
      meio: "Talvez na sua própria cidade.",
      legenda: "Curitiba à noite, vista da Estação Espacial Internacional. Foto: NASA."
    },

    caminho: {
      busca: "carne assada em Penha", foto: "img/projetos/assadao-m.webp",
      nota: "Simulação com o site do Assadão Santi, feito pela SamisTech.",
      resultado: ["assadaosanti.com.br", "Assadão Santi | O Mestre em Carne Assada em Penha", "Veja o cardápio e peça pelo WhatsApp."],
      conversa: ["Oi! Vi o site de vocês.", "Quero encomendar para domingo."],
      passos: [
        ["Ela pega o celular <em>e pesquisa.</em>", "É assim que as pessoas procuram quase tudo hoje. Se a sua empresa não aparece, outra aparece."],
        ["Encontra <em>a sua empresa.</em>", "Seu site já sai pronto para o Google: título, descrição e páginas leves, que ele consegue ler."],
        ["Gosta <em>do que vê.</em>", "Fotos boas e informação clara, pensadas primeiro para a tela do celular. O cadeado de segurança já vem junto."],
        ["Chama no <em>WhatsApp.</em>", "O botão fica sempre à vista e abre direto a sua conversa. Sem formulário, a qualquer hora."]
      ]
    },

    projetos: {
      titulo: "Já estão <em>no ar.</em>", texto: "Três negócios, três jeitos de vender. Role para passear por cada site.",
      itens: [
        { id: "assadao", nome: "Assadão Santi", texto: "Cardápio, preços e pedido pelo WhatsApp na mesma página.", url: "https://assadaosanti.com.br/", dom: "assadaosanti.com.br", fundo: "#C81616", cor: "#fff" },
        { id: "es", nome: "E.S Assessoria Contábil", texto: "Site institucional que passa seriedade e apresenta cada serviço.", url: "https://www.eschmitzassessoria.com.br", dom: "eschmitzassessoria.com.br", fundo: "#DCCBA6", cor: "#231C0E" },
        { id: "ximiteraa", nome: "Ximiteraa Motors", texto: "Aluguel de motos com os planos lado a lado e contato em um toque.", url: "https://ximiteraamotors.com.br/", dom: "ximiteraamotors.com.br", fundo: "#141212", cor: "#fff" }
      ],
      botao: "Abrir o site"
    },

    montagem: {
      titulo: "Do papo <em>ao ar.</em>",
      passos: [
        ["A gente conversa", "Você conta o que vende, para quem e como atende."],
        ["Desenha a estrutura", "Cada informação ganha o seu lugar, na ordem em que o cliente procura."],
        ["Coloca a sua cara", "Suas cores, suas fotos e seus textos entram em cena."],
        ["Publica", "Domínio, hospedagem e cadeado de segurança configurados por nós."]
      ],
      /* loja inventada, só para mostrar um site se montando */
      exemplo: {
        notas: ["Vendo flores e arranjos", "Entrego no bairro", "Atendo pelo WhatsApp"], dominio: "suaempresa.com.br", marca: "Sua Floricultura",
        menu: ["Buquês", "Entrega", "Contato"], titulo: "Flores frescas todo dia", texto: "Escolha o arranjo e receba em casa.", botao: "Fazer pedido", foto: "img/flores.webp",
        itens: [["Do campo", "img/flores1.webp"], ["Para presente", "img/flores2.webp"], ["Margaridas", "img/flores3.webp"]], selo: "No ar"
      }
    },

    planos: {
      titulo: "Dois planos. <em>Zero complicação.</em>",
      itens: [
        { nome: "One Page", texto: "Uma página só, com tudo em uma rolagem. Ideal para começar ou divulgar um serviço.", botao: ["Quero o One Page", zap("Tenho interesse no Plano One Page")], desenho: 1 },
        { nome: "Institucional", selo: "Mais recomendado", texto: "Até 5 páginas: Início, Sobre, Serviços, Contato e mais uma. Para quem tem mais a mostrar.", botao: ["Quero o Institucional", zap("Tenho interesse no Plano Institucional")], desenho: 5 }
      ],
      inclusoTitulo: "Nos dois, já vem:",
      incluso: ["Domínio e hospedagem", "Versão para celular e tablet", "Cadeado de segurança (SSL)", "Otimização para o Google", "Botão flutuante do WhatsApp", "Suporte técnico"],
      nota: "Cada plano tem uma taxa única de implementação. Peça os valores pelo WhatsApp."
    },

    faq: {
      titulo: "Antes de <em>chamar.</em>",
      itens: [
        ["Preciso entender de tecnologia?", "Não. Você cuida do seu negócio e a parte técnica fica com a gente, com suporte incluso."],
        ["Preciso comprar domínio e hospedagem?", "Não. Os dois já estão inclusos em qualquer um dos planos."],
        ["Quanto custa?", "Depende do plano, e há uma taxa única de implementação. Chame no WhatsApp para receber os valores."],
        ["Vocês atendem a minha cidade?", "Sim. Atendemos todo o Brasil."]
      ]
    },

    contato: {
      titulo: "Vamos colocar sua empresa <em>no ar?</em>",
      botao: ["(49) 98848-1095", GERAL], chamada: "Chame no WhatsApp", insta: ["@samistech", "https://instagram.com/samistech"]
    },
    rodape: { texto: "© 2026 SamisTech. Conectando sua presença digital.", creditos: "Fotos da Terra: NASA. Fotos de flores: StockSnap (CC0)." }
  };
})();
