export const event = {
  name: 'DevConverge LATAM HER',
  description: 'Um encontro de tecnologia organizado por mulheres e aberto a todas as pessoas.',
  date: '2026-12-12', zone: 'America/Sao_Paulo',
  venue: 'Universidade Anhembi Morumbi · Unidade Mooca',
  street: 'Rua Dr. Almeida Lima, 1.134', district: 'Mooca', city: 'São Paulo',
  registration: 'https://luma.com/devconvergeher',
  linkedin: 'https://www.linkedin.com/company/java-dev-converge-latam-europe/',
  shareImage: 'https://images.lumacdn.com/event-social/44/1fb6c610-0c13-4dc8-b1f6-fa5cff047930.png'
};

export const rooms = {
  biblioteca: 'Biblioteca', palestras: 'Sala de Palestras',
  mentorias: 'Sala de Mentorias', laboratorio: 'Laboratório'
};

function person(name, account, photo, professional = '', bio = '') {
  return {name, url: 'https://www.linkedin.com/in/' + account + '/', photo: photo ? 'assets/' + photo : null, professional, bio};
}
export const speakers = {
  alaydes: person('Alaydes Morais', 'alaydesmorais', 'alaydes.jpg', "Regional Manager, Sales Engineer", "Alaydes Morais é uma nordestina apaixonada por tecnologia e comunidades, com mais de 15 anos de experiência em TI, construiu uma trajetória que combina liderança, inovação e profundidade técnica.\nAtualmente é Regional Manager de Enterprise Sales Engineers na Datadog, após liderar iniciativas estratégicas como Head of Data Center Exit and Cloud Estate Modernization e LAD Solution Advisor Leader em outra empresa.\nMestra e Doutoranda em Informática e Gestão do Conhecimento, pesquisa mineração de texto e imagens aplicadas a patentes, conectando academia e Inteligência Artificial ao mundo corporativo.\nAtua ativamente na comunidade tech como voluntária, palestrante e coordenadora de trilhas. É Community Manager do Datadog User Group Brasil e mentora em iniciativas que incentivam mais mulheres na tecnologia."),
  dalva: person('Dalva Gonçalves', 'dalva-mariana', 'dalva.jpg', "SRE Sênior", "Curiosa cosmopolita, fã de atlas e mãe de pet. SRE no Itaú, cuidando de sistemas críticos de cartão de crédito e mentora na Escola da Nuvem."),
  damiana: person('Damiana Costa', 'damianacosta', 'damiana.jpg', "Principal Engineer · Itaú Unibanco", "Engenheira de Software com mais de 20 anos de experiência em tecnologia, atuando como Principal Engineer, com foco em arquitetura de software, sistemas distribuídos e engenharia de plataformas. Mestra e doutoranda em Engenharia Elétrica e Computação, também é professora universitária e palestrante. Ao longo de sua trajetória, tem atuado na construção de soluções de alta criticidade, liderança técnica e evolução de práticas de engenharia, explorando atualmente os desafios e oportunidades da Inteligência Artificial aplicada ao desenvolvimento de software."),
  nikolly: person('Nikolly Amancio', 'nikolly-lourenco-amancio', 'nikolly.jpg', "Cloud Solution Engineer · Oracle", "Nikolly Amancio é Cloud Solution Engineer na Oracle, com foco em Inteligência Artificial Generativa e soluções em nuvem na Oracle Cloud Infrastructure (OCI). Atua no desenvolvimento de assistentes de IA e sistemas que conectam dados, automação e modelos de linguagem, utilizando RAG e bancos de dados vetoriais. Possui certificações Oracle em Cloud, IA, Ciência de Dados e Vector Search. Compartilha conhecimento por meio de palestras e iniciativas educacionais, tornando conceitos de IA, cloud e dados mais acessíveis e conectados a aplicações reais."),
  laura: person('Laura Rodrigues', 'laura-rfs', 'laura.jpg', "Profissional DevOps e arquiteta de sistemas", "Arquiteta de sistemas, Profissional DevOps e entusiasta do código com propósito."),
  matheus: person('Matheus Oliveira', 'omatheusmesmo', 'matheus.jpg', 'Senior Software Engineer', 'Contribui para projetos de código aberto no ecossistema Quarkus e ajuda profissionais Java a desenvolver aplicações nativas de nuvem.'),
  nakyta: person('Nakyta Lucca', 'nakyta-lucca', 'nakyta.jpg', "Gerente de Projetos", "Sou gestora com mais de 15 anos de experiência nas áreas de Finanças, Controladoria e Gestão, atuando na estruturação de processos, gestão de projetos, planejamento estratégico e transformação de negócios. Tenho experiência na condução de iniciativas de automação, digitalização e melhoria de processos, conectando estratégia, pessoas e resultados.\nSou formada em Relações Internacionais, mestre em Economia Política e atualmente aprofundo meus conhecimentos em Gestão de Produtos, Dados e Inteligência Artificial. Também atuo como voluntária e mentora em iniciativas de incentivo ao protagonismo feminino na tecnologia, como a WoHackers, apoiando mulheres no desenvolvimento de ideias e na participação em hackathons e ideathons."),
  daniele: person('Daniele Cardoso', 'danielecards', 'daniele.jpg', "Lead Software Engineering", "Integrante da coordenação do SouJava e Líder de Engenharia na Fiserv, atua com APIs REST em Java, gerenciamento de deploys e observabilidade com foco em garantir a estabilidade, a confiabilidade e a melhoria contínua das plataformas. \nMBA em Data Science e Analytics pela USP/ESALQ e pós-graduada em Engenharia de Software pela Universidade Católica de Brasília (UCB)."),
  monica: person('Monica Craveiro', 'mocraveirodev', 'monica.jpg', "Desenvolvedora Backend", "Carioca, ex-patinadora artística e jogadora de Roller Derby, aprendendo Libras, gamer, #TechMaromba, Dev Emocionada e de palco, costumava fazer cálculos por aí mas hoje em dia fico “só nos compiuter”, Embaixadora de algumas coisas menos de sertanejo, amante de energético, aspirante a Influencer Tech e Co-autora do livro \"Elas na Tecnologia\"."),
  vivian: person('Vivian Vito', 'vivianvito', 'vivian.jpg', "Fundadora da TDF Consult / Cofundadora da Associação Novo Horizonte", "Vivian Vito é fundadora da TDF Consult e atua há cerca de 30 anos no mercado corporativo, conectando carreira, desenvolvimento humano e negócios.\n\nPor meio de palestras, workshops, mentorias e consultorias, ajuda profissionais a reconhecerem seu valor, fortalecerem seu posicionamento e transformarem sua trajetória em novas possibilidades.\n\nEspecialista em posicionamento estratégico no LinkedIn, acredita que estar na plataforma é apenas o começo: é preciso saber como se apresentar, como se conectar e como ser lembrada.\n\nRecentemente iniciou um novo projeto sendo cofundadora de uma ONG voltada a capacitação e empregabilidade de jovens de 14 à 20 anos em situação de vulnerabilidade.")
};
export const mentors = {
  fernanda: person('Fernanda Sousa', 'leitoraincomum', 'fernanda-sousa.jpg', "Engenheira de Dados", "Também conhecida como @leitoraincomum nas redes sociais, venho da periferia da zona leste de São Paulo. Atuo como Analista de TI, mas já passei pelo desenvolvimento de software e engenharia de dados. Enquanto entusiasta de possibilidades, me organizo também com comunidades de tecnologia conectando pessoas, conhecimentos e oportunidades."),
  rosana: person('Rosana Emidio', 'rosanaemidio', 'rosana.jpg', "Engenheira de software pleno", "Desenvolvedora Front-end com 6 anos de experiência em desenvolvimento de aplicações web, atuando com tecnologias como React, Angular e React Native. Apaixonada por tecnologia e desenvolvimento de software, tenho foco na construção de interfaces intuitivas, acessíveis e escaláveis, sempre buscando aliar qualidade técnica, boas práticas e experiência do usuário. Valorizo a colaboração, o aprendizado contínuo e a troca de conhecimento, com interesse constante em arquitetura front-end e evolução profissional."),
  lia: person('Lia Lobo', 'lia-freitas', 'lia.jpg', "Analista de Software Pleno", "Desenvolvedora de Software Front-end no Itaú Unibanco, com experiência em empresas como Concrete (Accenture) e Magazine Luiza. Iniciei minha trajetória na tecnologia por meio de uma transição de carreira no final de 2019, impulsionada pela formação na Reprograma. Desde então, venho construindo minha carreira no desenvolvimento de software, unindo aprendizado contínuo, colaboração e paixão por tecnologia e inovação."),
  bruna: person('Bruna Nagai', 'brunagai', 'bruna.png', "Estagiária em Engenharia de IA", "Bruna Nagai atua hoje na área de Engenharia de Dados e Inteligência Artificial e é graduanda em Análise e Desenvolvimento de Sistemas. Antes de migrar para a tecnologia, construiu uma trajetória diversa como professora de piano, atendente de telemarketing e supervisora operacional financeiro. Apaixonada por comunidades tech, hackathons e diversidade na tecnologia, atua como mentora apoiando mulheres em início ou transição de carreira a estruturarem seus portfólios e narrativas para processos seletivos através da prática."),
  yuki: person('Yuki Tanaka', 'yt-yukitanaka', 'yuki.jpg', '', 'Integra a organização do DevConverge LATAM HER e conduz a mentoria do Ideathon pela WoHackers.')
};

export const organizers = [
  person('Cilene Danta', 'cilenedanta', 'cilene-danta.jpg', '', 'Escreve sobre liderança em engenharia de software e compartilha conhecimento sobre carreira em tecnologia na comunidade Café em Código.'),
  person('Jackeline Nascimento', 'jackelinenascimento', 'jackeline-nascimento.jpg', '', 'Engenheira de software backend e criadora do Leitura Dev. Trabalha com sistemas distribuídos e escreve sobre arquitetura de software e modernização de sistemas legados.'),
  person('Joana Raquel', 'joana-raquel-de-castro-almeida', 'joana-raquel.jpg', '', 'Profissional de qualidade de software com experiência em testes de APIs, é líder na comunidade Mulheres na Tech. Criou o Meetup Tech SP para divulgar eventos e conectar a comunidade de tecnologia.'),
  person('Monica Hillman', 'monicamhillman', 'monica-hillman.jpg', '', 'Palestrante em eventos de tecnologia, aproxima a HostGator de comunidades de desenvolvimento e compartilha aplicações práticas de inteligência artificial.'),
  {...mentors.yuki, bio: 'Gestora de produtos, fundou a WoHackers para ampliar a participação de meninas e mulheres em hackathons e outras competições de tecnologia.'}
];

export const organizations = {
  connect: {name:'Connect Byte', logo:'connect-byte.png', url:'https://www.connect-byte.org/'},
  bugado: {name:'Café Bugado', logo:'cafe-bugado.png', url:'https://cafebugado.com.br/'},
  mulheres: {name:'Mulheres na Tech', logo:'mulheres-na-tech.jpg', url:'https://www.linkedin.com/in/mulheres-na-tech-a71986428/'},
  leitura: {name:'Leitura Dev', logo:'leitura-dev-completo.png', url:'https://leitura.dev/'},
  codigo: {name:'Café em Código', logo:'cafe-em-codigo-assinatura-claro.svg', url:'https://cafeemcodigo.com.br/'},
  wohackers: {name:'WoHackers', logo:'wohackers.png', url:'https://www.linkedin.com/company/wohackers/'},
  estatidados: {name:'Estatidados', logo:'estatidados.png', url:'https://estatidados.com.br/'},
  estatistica: {name:'Comunidade de Estatística do Professor Thiago Marques', logo:'comunidade-estatistica.jpeg'},
  casadocodigo: {name:'Casa do Código', logo:'casa-do-codigo.svg', url:'https://www.casadocodigo.com.br/'},
  ibm: {name:'IBM', logo:'ibm.svg', url:'https://www.ibm.com/br-pt'},
  linuxtips: {name:'LinuxTips', logo:'linuxtips.png', dark:true, url:'https://linuxtips.io/'},
  lovable: {name:'Lovable', logo:'lovable.svg', url:'https://lovable.dev/pt-br/home'},
  dasa: {name:'Dasa', logo:'dasa.png', url:'https://dasa.com.br/'},
  anhembi: {name:'Universidade Anhembi Morumbi', logo:'anhembi-morumbi.svg', url:'https://landing.anhembi.br/'},
  humasynk: {name:'HumaSynk', logo:'humasynk.png', dark:true, url:'https://www.humasynk.com/'},
  oracle: {name:'Oracle', logo:'logo-oracle.svg', url:'https://www.oracle.com/br/'},
  tlc: {name:'Tech Leads Club', logo:'tech-leads-club.png', url:'https://www.techleads.club/'},
  estilo: {name:'Estilo de TI', logo:'estilo-de-ti.svg', url:'https://estilodeti.com.br/'},   velocity: {name:'Velocity', logo:'velocity.png', url:'https://studiovelocity.com.br/'},
  gupy: {name:'Gupy', logo:'gupy.png', url:'https://www.gupy.io/'},
  hostgator: {name:'HostGator', logo:'hostgator.png', url:'https://www.hostgator.com.br/'},
  comtech: {name:'3dcomtech', logo:'comtech.png', dark:true, url:'https://www.3dcomtech.com.br/'},
  novatec: {name:'Novatec', logo:'novatec.png', url:'https://novatec.com.br/'}
};
export const communities = ['bugado','codigo','connect','leitura','tlc','wohackers','mulheres','estatidados','estatistica'];
export const supporters = ['comtech','anhembi','casadocodigo','estilo','gupy','hostgator','humasynk','ibm','linuxtips','novatec','oracle','velocity','lovable','dasa'];
export const talks = {
    "rosana":  {
                   "title":  "Arquitetura Front-end na prática: construindo aplicações escaláveis e sustentáveis",
                   "summary":  "Esta mentoria aborda os principais conceitos e desafios da arquitetura de software no desenvolvimento Front-end, explorando como estruturar aplicações de forma organizada, escalável e sustentável ao longo do tempo.\nA partir de conceitos fundamentais de arquitetura, serão explorados princípios como Separation of Concerns, Single Responsibility Principle, baixo acoplamento e alta coesão, além de estratégias de organização de projetos, componentização e separação de responsabilidades.\nO objetivo é apresentar uma visão prática e técnica sobre como tomar decisões arquiteturais conscientes, entendendo que uma boa arquitetura não significa adicionar complexidade, mas construir soluções adequadas às necessidades do projeto e preparadas para evoluir."
               },
    "fernanda":  {
                     "title":  "Carreira em tech não é linha reta (e tudo bem): e se eu quiser mudar de área?",
                     "summary":  "Na tecnologia, é comum ouvir que o ideal é escolher uma área cedo e seguir nela. Na prática, quase nunca trajetória é linear e assim como podemos transicionar de outras áreas, podemos fazer o mesmo nesse mundo vasto que é a área tech. Interesses podem mudar no mesmo passo que a própria tecnologia e isso não significa regredir ou voltar ao ponto inicial. Vamos falar um pouco sobre como descobrir maneiras de escolher novos caminhos sem ignorar a experiência que já temos?"
                 },
    "dalva":  {
                  "title":  "Alert Fatigue na era da IA - Como reduzir incidentes recorrentes",
                  "summary":  "Como podemos evoluir de uma observabilidade focada em detectar e reagir a falhas para uma engenharia de confiabilidade capaz de aprender com incidentes anteriores, testar hipóteses e reduzir sua recorrência utilizando IA."
              },
    "alaydes":  {
                    "title":  "Sim, Eu Posso: Como Assumir o Protagonismo da Minha Carreira em Tecnologia",
                    "summary":  "Ser mulher na tecnologia é enfrentar desafios, romper barreiras e, muitas vezes, precisar acreditar em si mesma antes que outros reconheçam o seu potencial. Nesta palestra, vamos conversar sobre como direcionar a carreira com mais clareza, transformar inseguranças em movimento, fortalecer a autoconfiança e aproveitar oportunidades sem esperar estar “100% pronta”. Um encontro para mulheres que desejam ocupar seu espaço, fazer escolhas conscientes e construir uma trajetória profissional com coragem, propósito e protagonismo."
                },
    "laura":  {
                  "title":  "O Loop de Reconciliação: Como o Kubernetes Garante o \"Estado Desejado\"",
                  "summary":  "O Loop de Reconciliação é o motor central do Kubernetes responsável pelo modelo de infraestrutura declarativa e pela capacidade de autocura (self-healing). Em vez de receber ordens diretas e sequenciais (imperativas), o Kubernetes funciona com base no estado desejado."
              },
    "nikolly":  {
                    "title":  "Do Prompt à Especificação: dominando SDD com Codex e Claude Code",
                    "summary":  "Você já pediu para uma inteligência artificial desenvolver alguma funcionalidade e recebeu algo completamente diferente do que imaginava?\n\nCom ferramentas como Codex e Claude Code, desenvolver software com inteligência artificial está cada vez mais acessível. Mas como garantir que esses agentes compreendam nossas necessidades e produzam resultados alinhados às nossas expectativas?\n\nNesta palestra, vamos explorar desde os fundamentos de um bom prompt até os conceitos de Spec-Driven Development (SDD), uma abordagem que utiliza especificações para orientar o desenvolvimento de software.\n\nDe forma prática e acessível, vamos aprender como estruturar instruções claras, entender quando uma especificação é necessária, conhecer modelos de especificação e descobrir como orientar agentes de programação com mais eficiência.\n\nO objetivo é mostrar que desenvolver com IA vai muito além de pedir código: é saber comunicar, planejar e validar o que realmente queremos construir."
                },
    "lia":  {
                "title":  "Workflow de desenvolvimento com IA no front end"
            },
    "damiana":  {
                    "title":  "O Código Não é Mais o Seu Principal Problema",
                    "summary":  "A IA já consegue gerar funções, testes e até aplicações inteiras. Mas será que isso significa que estamos construindo software melhor?"
                },
    "matheus":  {
                    "title":  "IBM Bob: A Nova Era do Desenvolvimento Guiado por Inteligência Artificial",
                    "summary":  "O workshop aborda o IBM Bob no contexto do desenvolvimento guiado por inteligência artificial."
                },
    "daniele":  {
                    "title":  "Java em produção: o que acontece depois do deploy?",
                    "summary":  "A partir de uma visão prática da engenharia de software, vamos além do desenvolvimento e discutiremos os desafios que surgem quando uma aplicação chega à produção: observabilidade, confiabilidade, engenharia de plataforma e operação."
                },
    "nakyta":  {
                   "title":  "Você já fez pitch — só talvez não chame isso de pitch.",
                   "summary":  "Pitch não é algo exclusivo de startups, hackathons ou apresentações comerciais. No dia a dia, estamos constantemente apresentando ideias, defendendo projetos, propondo soluções e comunicando nossas competências. Nesta palestra, vamos explorar como estruturar um pitch, selecionar as informações mais relevantes, adaptar o discurso ao público e despertar interesse em pouco tempo. Afinal, não se trata de falar tudo, mas de saber o que vale a pena dizer para fazer o outro querer saber mais."
               },
    "monica":  {
                   "title":  "Server Sent Events: Seu código já faz tempo real, você só não sabia",
                   "summary":  "Sabe aquele grupo de avisos do WhatsApp em que só a admin fala e todo mundo só reage? Essa é a arquitetura de muita feature \"tempo real\" por aí: notificações, status de pedido, placar ao vivo, barra de progresso. Mesmo assim, a gente sai correndo pro WebSocket ou fica fazendo polling a cada segundo, perguntando \"já chegou?\" pro servidor igual o burro do Shrek.\n\nNesta palestra vamos conhecer o Server-Sent Events (SSE), um padrão HTTP que existe há mais de 15 anos, já vem pronto em todo navegador e funciona com o backend que você já tem. Vamos entender o protocolo (id, event, data, retry e Last-Event-ID), montar um endpoint do zero e encarar as armadilhas que aparecem quando isso vai pra produção: buffers que seguram a resposta, proxies que não deixam o stream passar, timeouts, clientes que já foram embora e conexões que prendem recursos do servidor. Tudo com demo ao vivo, em que a plateia entra no grupo pelo celular. Os exemplos usam PHP, mas os conceitos valem pra qualquer linguagem."
               },
    "vivian":  {
                   "title":  "Carreira \u0026 LinkedIn: como se posicionar e ser lembrada",
                   "summary":  "Ter experiência é importante - ter conhecimento também. Mas, em um mercado cada vez mais conectado, saber comunicar quem você é, o que faz e o valor que pode entregar também faz parte da construção da carreira.\n\nNesta palestra, vamos conversar sobre carreira, posicionamento profissional, networking e LinkedIn, mostrando como utilizar a plataforma de forma estratégica - seja para buscar uma oportunidade, mudar de carreira, fortalecer sua trajetória profissional, empreender ou ampliar sua rede de contatos.\n\nUma conversa prática para entender como pequenos ajustes na forma como você se apresenta podem mudar a maneira como o mercado percebe você e aumentar suas possibilidades de conexão e oportunidades."
               },
    "bruna":  {
                  "title":  "Em transição de carreira para tech? Como usar hackathons para construir portfólio e se destacar nas entrevistas",
                  "summary":  "Muitas pessoas em início de carreira ou transição para tecnologia travam na hora das entrevistas por acreditarem que não têm experiência prática suficiente para mostrar. Nesta sessão, vamos conversar sobre como os hackathons funcionam como um verdadeiro acelerador de carreira: muito além de competir ou codar rápido, participar de desafios práticos desenvolve trabalho em equipe, resolução de problemas sob prazo, comunicação e entrega de valor real. Você vai aprender como empacotar a experiência de um hackathon (mesmo sem ganhar ou sem ser especialista técnico) em cases concretos de portfólio e histórias estratégicas para responder às perguntas mais difíceis dos recrutadores e gestores."
              }
};

function session(start, end, room, types, title, personId, note) {
  return {id: (room || 'geral') + '-' + start.replace(':',''), start, end, room, types: types.split('/'), title, personId, note};
}
export const activities = [
  session('09:00','09:30',null,'Recepção/Intervalo','Credenciamento e café de boas-vindas'),
  session('09:30','10:00','biblioteca','Abertura/Ideathon','Abertura e instruções para a dinâmica do Ideathon'),
  session('10:00','10:50','biblioteca','Palestra',null,'alaydes'),
  session('10:00','10:50','palestras','Palestra',null,'nikolly'),
  session('10:00','10:50','mentorias','Mentoria',null,'lia'),
  {
    ...session('10:00','12:00','laboratorio','Workshop','Acenda seu Natal: um workshop de eletrônica e soldagem'),
    organization:'connect', capacity:20,
    description: [
      'Nesse workshop prático de duas horas, você terá contato com conceitos básicos de eletrônica e soldagem supervisionada, utilizando componentes simples, como LED, resistor, fios e bateria.',
      'Não é necessário ter experiência prévia em eletrônica. A proposta é aprender fazendo!'
    ]
  },
  session('11:00','11:50','biblioteca','Palestra',null,'damiana'),
  session('11:00','11:50','palestras','Palestra',null,'dalva'),
  session('11:00','11:50','mentorias','Mentoria',null,'bruna'),
  session('12:00','13:00',null,'Intervalo','Almoço'),
  session('13:00','13:50','biblioteca','Palestra',null,'daniele'),
  session('13:00','13:50','palestras','Workshop',null,'matheus'),
  session('13:00','13:50','mentorias','Mentoria',null,'rosana'),
  session('14:00','14:50','biblioteca','Palestra',null,'nakyta'),
  session('14:00','14:50','palestras','Palestra',null,'monica'),
  session('14:00','14:50','mentorias','Mentoria/Ideathon','Mentoria do Ideathon · WoHackers','yuki'),
  session('14:50','15:10',null,'Intervalo','Pausa para o café'),
  session('15:10','16:00','biblioteca','Palestra',null,'laura'),
  session('15:10','16:00','palestras','Palestra',null,'vivian'),
  session('15:10','16:00','mentorias','Mentoria',null,'fernanda'),
  session('16:00','16:30','biblioteca','Ideathon','Apresentação do Ideathon e Premiações'),
  session('16:30','17:30','biblioteca','Encerramento','Sorteios e encerramento')
];
