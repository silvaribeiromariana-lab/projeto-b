const questions = [
      {
        title: "Quais assuntos mais despertam sua curiosidade?",
        hint: "Escolha a alternativa que mais representa você.",
        options: [
          ["Tecnologia e inovação", "Computadores, aplicativos, jogos e novas ideias."],
          ["Saúde e qualidade de vida", "Corpo humano, bem-estar e cuidado com pessoas."],
          ["Sociedade e comunicação", "Comportamento, escrita, história e relações humanas."],
          ["Negócios e organização", "Empreendedorismo, planejamento e resultados."]
        ]
      },
      {
        title: "Que tipo de atividade você prefere?",
        hint: "Pense no que gostaria de fazer no dia a dia.",
        options: [
          ["Resolver problemas", "Investigar situações e encontrar soluções."],
          ["Ajudar e orientar pessoas", "Escutar, ensinar, cuidar ou apoiar."],
          ["Criar e comunicar", "Produzir conteúdo, desenhar ou apresentar ideias."],
          ["Planejar e liderar", "Organizar tarefas, projetos e equipes."]
        ]
      },
      {
        title: "Qual habilidade você gostaria de desenvolver?",
        hint: "Não precisa ser algo que você já domina.",
        options: [
          ["Raciocínio lógico", "Analisar informações e pensar de forma estruturada."],
          ["Empatia e escuta", "Compreender necessidades e trabalhar em equipe."],
          ["Criatividade", "Imaginar possibilidades e comunicar ideias."],
          ["Liderança e organização", "Tomar decisões e coordenar projetos."]
        ]
      },
      {
        title: "Em qual ambiente você se imagina trabalhando?",
        hint: "Considere diferentes possibilidades de rotina.",
        options: [
          ["Computador ou laboratório", "Ambiente técnico, digital ou de pesquisa."],
          ["Clínica, hospital ou escola", "Contato direto com pessoas."],
          ["Estúdio, agência ou produção", "Ambiente criativo e dinâmico."],
          ["Empresa ou negócio próprio", "Projetos, equipes e decisões."]
        ]
      },
      {
        title: "O que é mais importante em uma profissão para você?",
        hint: "Escolha sua prioridade neste momento.",
        options: [
          ["Aprender sempre", "Ter desafios e desenvolver conhecimentos."],
          ["Fazer diferença na vida das pessoas", "Contribuir para a sociedade."],
          ["Ter liberdade para criar", "Transformar ideias em projetos."],
          ["Ter oportunidades de crescimento", "Construir uma carreira com possibilidades."]
        ]
      },
      {
        title: "Como você prefere aprender algo novo?",
        hint: "Isso ajuda a pensar em cursos e experiências para começar.",
        options: [
          ["Praticando e testando", "Projetos, experiências e desafios."],
          ["Estudando e pesquisando", "Leitura, aulas e investigação."],
          ["Criando algo", "Portfólio, projetos autorais e experimentação."],
          ["Trabalhando em grupo", "Troca de ideias e atividades colaborativas."]
        ]
      }
    ];

    const careers = [
      {
        name:"Desenvolvedor(a) de Software", area:"Tecnologia",
        activities:"Criar, testar e manter sites, aplicativos e sistemas; resolver problemas por meio de programação.",
        skills:"Lógica, criatividade, atenção aos detalhes, persistência e colaboração.",
        study:"Cursos de lógica de programação, JavaScript ou Python. Graduações possíveis: Ciência da Computação, Engenharia de Software ou Sistemas de Informação.",
        market:"Pode atuar em empresas de tecnologia, bancos, indústrias, órgãos públicos ou como profissional independente. A demanda e as oportunidades variam conforme experiência e especialização.",
        tags:["Tecnologia e inovação","Resolver problemas","Raciocínio lógico","Computador ou laboratório","Aprender sempre","Praticando e testando"]
      },
      {
        name:"Analista de Dados", area:"Tecnologia e negócios",
        activities:"Organizar e analisar dados, identificar padrões e apresentar informações que apoiem decisões.",
        skills:"Raciocínio lógico, curiosidade, organização, comunicação e atenção.",
        study:"Comece por Excel ou planilhas, estatística básica, SQL e ferramentas de visualização. Graduações possíveis: Estatística, Ciência de Dados, Sistemas de Informação ou áreas relacionadas.",
        market:"Atua em empresas de diversos setores, como comércio, saúde, finanças e tecnologia. O conhecimento de dados pode ser útil em muitas áreas.",
        tags:["Tecnologia e inovação","Resolver problemas","Raciocínio lógico","Computador ou laboratório","Aprender sempre","Estudando e pesquisando","Ter oportunidades de crescimento"]
      },
      {
        name:"Psicólogo(a)", area:"Saúde e comportamento humano",
        activities:"Estudar comportamento e emoções, realizar avaliações e oferecer acompanhamento psicológico dentro das áreas de atuação.",
        skills:"Empatia, escuta, ética, comunicação e pensamento crítico.",
        study:"Graduação em Psicologia e registro profissional para exercer a profissão no Brasil. Cursos complementares dependem da área escolhida.",
        market:"Pode trabalhar em clínicas, hospitais, escolas, organizações, instituições públicas e projetos sociais. As possibilidades dependem da formação e da região.",
        tags:["Saúde e qualidade de vida","Ajudar e orientar pessoas","Empatia e escuta","Clínica, hospital ou escola","Fazer diferença na vida das pessoas","Estudando e pesquisando","Trabalhando em grupo"]
      },
      {
        name:"Professor(a)", area:"Educação",
        activities:"Planejar aulas, ensinar conteúdos, acompanhar a aprendizagem e desenvolver atividades educativas.",
        skills:"Comunicação, paciência, organização, criatividade e domínio do conteúdo.",
        study:"Licenciatura na área em que deseja ensinar, como Matemática, História, Letras ou Biologia. Formação pedagógica faz parte do percurso.",
        market:"Pode atuar em escolas públicas e particulares, cursos, projetos educativos e produção de materiais didáticos.",
        tags:["Sociedade e comunicação","Ajudar e orientar pessoas","Empatia e escuta","Clínica, hospital ou escola","Fazer diferença na vida das pessoas","Trabalhando em grupo"]
      },
      {
        name:"Designer", area:"Design e comunicação",
        activities:"Criar identidades visuais, interfaces, materiais gráficos e soluções visuais para comunicar ideias.",
        skills:"Criatividade, repertório visual, comunicação, atenção aos detalhes e abertura a feedback.",
        study:"Cursos de design gráfico, UX/UI e ferramentas de criação. Graduações possíveis: Design, Design Gráfico ou áreas relacionadas.",
        market:"Pode atuar em agências, empresas, estúdios, equipes de produto digital ou como profissional independente.",
        tags:["Sociedade e comunicação","Criar e comunicar","Criatividade","Estúdio, agência ou produção","Ter liberdade para criar","Criando algo"]
      },
      {
        name:"Jornalista", area:"Comunicação",
        activities:"Apurar informações, entrevistar pessoas, verificar fatos e produzir reportagens, textos, vídeos ou podcasts.",
        skills:"Escrita, curiosidade, pensamento crítico, ética e comunicação.",
        study:"Graduação em Jornalismo e cursos de escrita, produção audiovisual e comunicação digital.",
        market:"Pode trabalhar em veículos de comunicação, produtoras, assessorias, empresas e projetos independentes.",
        tags:["Sociedade e comunicação","Criar e comunicar","Criatividade","Estúdio, agência ou produção","Ter liberdade para criar","Estudando e pesquisando"]
      },
      {
        name:"Administrador(a)", area:"Gestão e negócios",
        activities:"Planejar processos, acompanhar resultados, organizar recursos e apoiar decisões de uma organização.",
        skills:"Organização, comunicação, análise, liderança e resolução de problemas.",
        study:"Graduação em Administração ou cursos técnicos e livres em gestão, finanças e projetos.",
        market:"Pode atuar em empresas de diferentes setores, organizações públicas, terceiro setor ou empreender.",
        tags:["Negócios e organização","Planejar e liderar","Liderança e organização","Empresa ou negócio próprio","Ter oportunidades de crescimento","Trabalhando em grupo"]
      },
      {
        name:"Empreendedor(a)", area:"Negócios e inovação",
        activities:"Identificar necessidades, desenvolver produtos ou serviços, planejar um negócio e acompanhar sua operação.",
        skills:"Iniciativa, planejamento, criatividade, comunicação e capacidade de aprender com desafios.",
        study:"Não existe uma única graduação obrigatória. Cursos de gestão, finanças, marketing e planejamento podem ajudar.",
        market:"Pode criar um negócio próprio ou desenvolver projetos dentro de empresas. Os resultados envolvem riscos e dependem de planejamento e contexto.",
        tags:["Negócios e organização","Planejar e liderar","Liderança e organização","Empresa ou negócio próprio","Ter oportunidades de crescimento","Criando algo"]
      },
      {
        name:"Enfermeiro(a)", area:"Saúde",
        activities:"Prestar cuidados, acompanhar pacientes, orientar famílias e atuar com equipes multiprofissionais.",
        skills:"Empatia, responsabilidade, atenção, comunicação e trabalho em equipe.",
        study:"Graduação em Enfermagem e registro no conselho profissional. Cursos de especialização podem ampliar possibilidades.",
        market:"Pode atuar em hospitais, unidades de saúde, clínicas, atendimento domiciliar, pesquisa e gestão em saúde.",
        tags:["Saúde e qualidade de vida","Ajudar e orientar pessoas","Empatia e escuta","Clínica, hospital ou escola","Fazer diferença na vida das pessoas","Trabalhando em grupo"]
      },
      {
        name:"Engenheiro(a)", area:"Engenharia",
        activities:"Projetar, desenvolver e melhorar produtos, estruturas, processos ou sistemas, conforme a especialidade.",
        skills:"Matemática, raciocínio lógico, análise, criatividade e trabalho em equipe.",
        study:"Graduação em Engenharia na especialidade desejada. Matemática, física e projetos práticos são boas bases.",
        market:"Pode atuar em indústrias, construção, tecnologia, energia, consultoria e pesquisa. As oportunidades variam conforme a especialidade.",
        tags:["Tecnologia e inovação","Resolver problemas","Raciocínio lógico","Computador ou laboratório","Aprender sempre","Ter oportunidades de crescimento"]
      }
    ];

    let current = 0;
    const answers = Array(questions.length).fill(null);
    const titleEl = document.getElementById("questionTitle");
    const hintEl = document.getElementById("questionHint");
    const optionsEl = document.getElementById("options");
    const nextBtn = document.getElementById("nextBtn");
    const backBtn = document.getElementById("backBtn");
    const errorEl = document.getElementById("error");

    function renderQuestion() {
      const q = questions[current];
      titleEl.textContent = q.title;
      hintEl.textContent = q.hint;
      document.getElementById("stepLabel").textContent = `Pergunta ${current + 1} de ${questions.length}`;
      const percent = Math.round(((current + 1) / questions.length) * 100);
      document.getElementById("stepPercent").textContent = `${percent}%`;
      document.getElementById("progressBar").style.width = `${percent}%`;
      optionsEl.innerHTML = "";
      q.options.forEach(([label, description], index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option" + (answers[current] === index ? " selected" : "");
        btn.innerHTML = `<span>${label}</span><small>${description}</small>`;
        btn.setAttribute("aria-pressed", answers[current] === index ? "true" : "false");
        btn.addEventListener("click", () => {
          answers[current] = index;
          errorEl.textContent = "";
          renderQuestion();
        });
        optionsEl.appendChild(btn);
      });
      backBtn.disabled = current === 0;
      nextBtn.disabled = answers[current] === null;
      nextBtn.textContent = current === questions.length - 1 ? "Ver sugestões" : "Próxima";
      errorEl.textContent = "";
    }

    function showResults() {
      const selectedLabels = answers.map((answer, i) => questions[i].options[answer][0]);
      const scored = careers.map(career => {
        const score = career.tags.reduce((total, tag) => total + (selectedLabels.includes(tag) ? 1 : 0), 0);
        return {...career, score};
      }).sort((a,b) => b.score - a.score);
      const best = scored.slice(0, 3);
      document.getElementById("profile").innerHTML = selectedLabels.map(x => `<span class="chip">${x}</span>`).join("");
      document.getElementById("careerList").innerHTML = best.map((c, i) => `
        <article class="career">
          <div class="career-head"><div><h3>${i + 1}. ${c.name}</h3><div class="area">${c.area}</div></div><div class="match">${c.score} de 6 afinidades</div></div>
          <p><strong>Principais atividades:</strong> ${c.activities}</p>
          <p><strong>Habilidades necessárias:</strong> ${c.skills}</p>
          <p><strong>Formação e cursos:</strong> ${c.study}</p>
          <p><strong>Mercado de trabalho:</strong> ${c.market}</p>
        </article>`).join("");
      document.getElementById("quiz").classList.add("hidden");
      document.getElementById("results").classList.remove("hidden");
    }

    nextBtn.addEventListener("click", () => {
      if (answers[current] === null) { errorEl.textContent = "Selecione uma opção para continuar."; return; }
      if (current < questions.length - 1) { current++; renderQuestion(); }
      else showResults();
    });
    backBtn.addEventListener("click", () => { if (current > 0) { current--; renderQuestion(); } });
    document.getElementById("restartBtn").addEventListener("click", () => {
      current = 0; answers.fill(null);
      document.getElementById("results").classList.add("hidden");
      document.getElementById("quiz").classList.remove("hidden");
      renderQuestion();
    });
    document.getElementById("printBtn").addEventListener("click", () => window.print());
    renderQuestion();
