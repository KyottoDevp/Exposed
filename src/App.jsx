import { useMemo, useState } from "react";

const SITE_NAME = "Exposed Case File";

const PREVIEW_COLORS = [
  ["#6e1313", "#120505"],
  ["#7f2020", "#1a0707"],
  ["#731919", "#180808"],
  ["#8d2a2a", "#240b0b"],
  ["#5a0f0f", "#150505"],
  ["#8f2a1a", "#220909"],
  ["#6a1515", "#150505"],
  ["#812a2a", "#200909"]
];

const evidenceRecords = [
  { id: "E01", ref: "q3dvTYl.png", group: "R1" },
  { id: "E02", ref: "q3drY1n.png", group: "R1" },
  { id: "E03", ref: "q3d4S8G.png", group: "R1" },
  { id: "E04", ref: "q3dPbhQ.png", group: "R1" },
  { id: "E05", ref: "q3dPmQV.png", group: "R1" },
  { id: "E06", ref: "q3di9EP.png", group: "R1" },
  { id: "E07", ref: "q3dPyCB.png", group: "R1" },
  { id: "E08", ref: "q3did3F.png", group: "R1" },
  { id: "E09", ref: "q3diH41.png", group: "R1" },
  { id: "E10", ref: "q3di3va.png", group: "R1" },
  { id: "E11", ref: "q3di2Yg.png", group: "R1" },
  { id: "E12", ref: "q3diFyJ.png", group: "R1" },
  { id: "E13", ref: "q3difTv.png", group: "R1" },
  { id: "E14", ref: "q3dbkzu.jpg", group: "R2" },
  { id: "E15", ref: "q3db8sj.jpg", group: "R2" },
  { id: "E16", ref: "q3dbUqx.jpg", group: "R2" },
  { id: "E17", ref: "q3dbvWb.jpg", group: "R2" },
  { id: "E18", ref: "q3dbP5P.jpg", group: "R2" },
  { id: "E19", ref: "q3dbie1.jpg", group: "R2" },
  { id: "E20", ref: "q3dbsmF.jpg", group: "R2" },
  { id: "E21", ref: "q3dbQzg.jpg", group: "R2" },
  { id: "E22", ref: "q323UB9.png", group: "R3" },
  { id: "E23", ref: "q32dUjS.png", group: "R3" },
  { id: "E24", ref: "q32n0a1.png", group: "WS" },
  { id: "E25", ref: "q32nl3P.png", group: "WS" },
  { id: "E26", ref: "q32nEyg.png", group: "WS" },
  { id: "E27", ref: "q32n0a1.png", group: "WS" }
];

function makePreview(label, colorA, colorB) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 540'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='${colorA}'/>
        <stop offset='100%' stop-color='${colorB}'/>
      </linearGradient>
    </defs>
    <rect width='900' height='540' fill='url(#g)'/>
    <circle cx='730' cy='90' r='130' fill='rgba(255,255,255,0.08)'/>
    <circle cx='160' cy='430' r='180' fill='rgba(0,0,0,0.15)'/>
    <rect x='64' y='72' rx='14' ry='14' width='772' height='72' fill='rgba(0,0,0,0.34)'/>
    <text x='92' y='119' fill='white' font-family='Arial' font-size='38' font-weight='700'>Sensitive Evidence</text>
    <text x='92' y='197' fill='rgba(255,255,255,0.92)' font-family='Arial' font-size='33' font-weight='700'>${label}</text>
    <text x='92' y='256' fill='rgba(255,255,255,0.9)' font-family='Arial' font-size='28'>Click reveal to inspect preview</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const content = {
  pt: {
    localeLabel: "PT-BR",
    badge: "Painel completo PT/EN",
    title: "Denuncia comunitaria - versao publica extensa",
    subtitle:
      "Documento em formato de dossie para organizar alegacoes, contexto e referencias tecnicas de evidencia.",
    legalNote:
      "Este painel apresenta alegacoes coletadas pela comunidade. O objetivo e facilitar encaminhamento formal e preservar contexto para analise oficial.",
    warningTitle: "Aviso de conteudo sensivel",
    warningText:
      "Esta pagina contem descricao de fatos potencialmente perturbadores. Miniaturas de evidencia ficam censuradas por padrao, com exibicao sob clique.",
    identityTitle: "Identidade citada (protegida por padrao)",
    identityText:
      "Para reduzir exposicao publica, os campos abaixo permanecem censurados. Clique no proprio nome para alternar entre ocultar e revelar.",
    revealIdentity: "Clique para revelar",
    hideIdentity: "Clique para ocultar",
    identityFields: [
      {
        key: "handle",
        label: "Usuario mencionado",
        masked: "@a*********",
        revealed: "@usuario-citado"
      },
      {
        key: "name",
        label: "Nome mencionado",
        masked: "N******* V******** d** S****** R****",
        revealed: "Identidade nominal reservada em anexo privado"
      }
    ],
    summaryTitle: "Sumario",
    summaryItems: [
      "Alegacoes de inducao/manipulacao e aproximacao sexual envolvendo menores.",
      "Alegacoes de interacoes sexuais online no ambiente do servidor.",
      "Inconsistencia de idades declaradas: 15, 16, 17 e 25 em conversas distintas.",
      "Preocupacoes sobre possivel estelionato e uso indevido de doacoes do projeto.",
      "Escopo focado em topicos considerados mais relevantes para encaminhamento."
    ],
    cards: [
      {
        title: "Motivo do arquivo",
        text:
          "Registrar de forma estruturada por que integrantes decidiram se afastar do projeto, preservando cronologia e rastreabilidade dos relatos."
      },
      {
        title: "Periodo analisado",
        text:
          "Conjunto de relatos e registros acumulados ao longo de aproximadamente quatro meses de convivencia comunitaria."
      },
      {
        title: "Modelo editorial",
        text:
          "Texto extenso, linguagem revisada e separacao por blocos: contexto, relatos, referencia de provas e encaminhamento recomendado."
      },
      {
        title: "Tratamento de risco",
        text:
          "Conteudo sensivel permanece censurado por padrao nesta versao publica; o pacote integral deve ser usado apenas em canal formal."
      }
    ],
    narrativeSections: [
      {
        title: "Declaracao inicial",
        paragraphs: [
          "Gostaria de esclarecer o motivo pelo qual o usuario citado abandonou o projeto. Ao longo de aproximadamente quatro meses, reunimos evidencias relacionadas a condutas inadequadas envolvendo menor de idade, incluindo indicios de aliciamento.",
          "Tambem observamos que o usuario informou idades diferentes para pessoas diferentes, o que comprometeu a credibilidade dele perante a comunidade. Em conversas distintas, ele afirmou ter 15, 16, 17 e ate 25 anos.",
          "No momento, nao foi possivel confirmar a idade real. Ainda assim, os relatos apontam para a necessidade de cuidado maximo e encaminhamento formal em vez de confronto informal no servidor."
        ]
      },
      {
        title: "Doacoes e transparencia",
        paragraphs: [
          "Ha preocupacao registrada sobre possivel estelionato e uso indevido de doacoes. Segundo os relatos, existia um bot para solicitar dinheiro com indicacao de que os valores seriam destinados ao projeto.",
          "No entanto, parte da comunidade alega que os valores teriam sido direcionados exclusivamente para uso pessoal, sem transparencia, sem prestacao de contas e sem trilha clara de governanca.",
          "Tambem foi relatado que parte do dinheiro poderia ter sido usada para despesas pessoais, como passagens para viagens, em vez de investimento no servidor e na infraestrutura do projeto."
        ]
      },
      {
        title: "Recorte do documento",
        paragraphs: [
          "Este arquivo foi organizado para tratar apenas os topicos mais relevantes nesta fase: seguranca de menores, conduta dentro do servidor e fluxo de recursos financeiros.",
          "Outros materiais existem, mas foram preservados fora da versao publica para evitar revitimizacao, exposicao indevida e disseminacao de conteudo sensivel."
        ]
      }
    ],
    reportsTitle: "Relatos detalhados",
    reportEvidenceLabel: "Arquivos relacionados",
    reports: [
      {
        id: "R1",
        title: "Primeiro relato",
        paragraphs: [
          "Segundo o relato recebido, o usuario mencionado assumiu relacao com uma garota de 14 anos dentro do servidor. Apos cerca de um mes de web-namoro, a vitima encerrou a relacao ao desconfiar que a idade informada era falsa.",
          "No mesmo bloco, ha mencoes de envio de conteudo sexual e tentativas de inducao para envio de fotos intimas. Por seguranca, qualquer descricao explicita foi suprimida nesta versao publica.",
          "Tambem foi reportada tentativa de apagar rastros de conversa em grupo privado. As capturas de tela foram preservadas por registro automatico e associadas aos codigos de evidencia deste documento."
        ],
        evidence: ["E01", "E02", "E03", "E04", "E05", "E06", "E07", "E08", "E09", "E10", "E11", "E12", "E13"]
      },
      {
        id: "R2",
        title: "Segundo relato",
        paragraphs: [
          "Outro relato aponta que o mesmo usuario iniciou web-namoro com outra crianca de 14 anos, declarando idade de 16 anos. Em seguida, teria enviado mensagens de teor sexual e feito insistencia para obter endereco residencial.",
          "A vitima recusou o pedido. Ainda assim, segundo o depoimento, houve insistencia repetida. Depois, a relacao foi encerrada quando ocorreu envio de material sexual nao solicitado.",
          "As evidencias desse bloco foram agrupadas como lote separado para facilitar validacao cronologica e verificacao cruzada por autoridades."
        ],
        evidence: ["E14", "E15", "E16", "E17", "E18", "E19", "E20", "E21"]
      },
      {
        id: "R3",
        title: "Terceiro relato",
        paragraphs: [
          "Ha ainda um caso em que o usuario teria declarado estar sob efeito de substancias e teria admitido ter feito \"coisas\" com uma crianca de 13 anos, segundo as mensagens apresentadas pelos denunciantes.",
          "Pela gravidade do relato, esse bloco deve ser tratado com prioridade em qualquer encaminhamento formal e sempre com protecao de dados das possiveis vitimas menores."
        ],
        evidence: ["E22", "E23"]
      },
      {
        id: "WS",
        title: "Relato complementar - web-sexo no servidor",
        paragraphs: [
          "Tambem foi reportado comportamento sexualizado dentro do proprio servidor comunitario, novamente com mencao de menores de idade no ambiente de interacao.",
          "A comunidade informa que existem outras capturas alem das listadas aqui, mas este arquivo publica apenas um recorte considerado suficiente para triagem inicial."
        ],
        evidence: ["E24", "E25", "E26", "E27"]
      }
    ],
    protocolTitle: "Protocolo avancado de evidencia digital",
    protocolSteps: [
      "Preservar arquivos originais sem edicao e registrar hash SHA-256 de cada item.",
      "Anotar data, hora, fuso horario e contexto de cada captura de tela.",
      "Exportar conversas completas para evitar perda de contexto em recortes isolados.",
      "Manter cadeia de custodia com identificador unico para cada arquivo.",
      "Compartilhar conteudo sensivel apenas com plataforma, conselho tutelar e policia.",
      "Evitar publicacao aberta de material intimo ou de possiveis menores."
    ],
    imageTitle: "Galeria de evidencia (censurada por padrao)",
    imageNote:
      "Cada cartao abaixo representa um arquivo citado no texto. O link completo fica reservado no pacote privado para envio formal.",
    reveal: "Revelar imagem",
    hide: "Ocultar imagem",
    sourceText: "Referencia do arquivo",
    sourceNote: "Link integral preservado fora da versao publica.",
    groupNames: {
      R1: "Primeiro relato",
      R2: "Segundo relato",
      R3: "Terceiro relato",
      WS: "Web-sexo no servidor"
    },
    ctaTitle: "Encaminhamento recomendado",
    ctaItems: [
      "Registrar denuncia na plataforma onde os fatos aconteceram, anexando os codigos de evidencia.",
      "Formalizar boletim de ocorrencia com copia integra do pacote tecnico privado.",
      "Acionar canais de emergencia locais em caso de risco imediato para menor.",
      "Manter backup criptografado e acesso restrito aos arquivos sensiveis."
    ],
    footer: "Template de denuncia comunitaria"
  },
  en: {
    localeLabel: "EN",
    badge: "Full PT/EN panel",
    title: "Community report - extended public version",
    subtitle:
      "Dossier-style page to organize allegations, context, and technical evidence references.",
    legalNote:
      "This panel presents community allegations. The purpose is to support formal reporting and preserve context for official analysis.",
    warningTitle: "Sensitive content warning",
    warningText:
      "This page includes potentially disturbing allegations. Evidence thumbnails are censored by default and shown only on click.",
    identityTitle: "Named identity (protected by default)",
    identityText:
      "To reduce public exposure, the fields below remain censored. Click directly on the name field to toggle reveal/hide.",
    revealIdentity: "Click to reveal",
    hideIdentity: "Click to hide",
    identityFields: [
      {
        key: "handle",
        label: "Mentioned account",
        masked: "@a*********",
        revealed: "@mentioned-user"
      },
      {
        key: "name",
        label: "Mentioned full name",
        masked: "N******* V******** d** S****** R****",
        revealed: "Full identity reserved in private annex"
      }
    ],
    summaryTitle: "Summary",
    summaryItems: [
      "Allegations of inducement/manipulation and sexual approach involving minors.",
      "Allegations of sexual online interactions inside server spaces.",
      "Inconsistent age claims: 15, 16, 17, and 25 in separate conversations.",
      "Concerns about possible fraud and misuse of project donations.",
      "Scope focused on the most relevant topics for formal escalation."
    ],
    cards: [
      {
        title: "File objective",
        text:
          "Create a structured record of why team members left the project while preserving timeline and evidence traceability."
      },
      {
        title: "Time window",
        text:
          "Collection of reports and records gathered during approximately four months of community activity."
      },
      {
        title: "Editorial model",
        text:
          "Extended text, reviewed language, and separation into context, reports, evidence references, and escalation steps."
      },
      {
        title: "Risk handling",
        text:
          "Sensitive material remains censored by default in this public version; full packets are meant for formal channels only."
      }
    ],
    narrativeSections: [
      {
        title: "Opening statement",
        paragraphs: [
          "This report explains why the mentioned user left the project. Over roughly four months, the community collected evidence related to inappropriate conduct involving a minor, including indications of grooming.",
          "The same user allegedly provided different ages to different people, which seriously affected credibility. In separate conversations, the declared ages were 15, 16, 17, and even 25.",
          "At this time, the real age remains unconfirmed. Even so, the reports indicate a high-risk scenario that requires formal escalation rather than informal conflict inside the server."
        ]
      },
      {
        title: "Donations and transparency concerns",
        paragraphs: [
          "A separate concern involves possible fraud and misuse of donations. According to reports, a bot was used to request money with the claim that funds would support the project.",
          "Community members allege that funds may have been redirected to personal use, with no clear transparency, no accountability trail, and no formal reporting of expenses.",
          "There are also allegations that part of the money may have been used for personal travel rather than server operation and infrastructure development."
        ]
      },
      {
        title: "Document scope",
        paragraphs: [
          "This file focuses on the most relevant topics at this stage: minor safety allegations, conduct inside the server, and project-fund handling.",
          "Additional material exists but remains outside the public version to reduce revictimization risk, unnecessary exposure, and spread of sensitive content."
        ]
      }
    ],
    reportsTitle: "Detailed reports",
    reportEvidenceLabel: "Related files",
    reports: [
      {
        id: "R1",
        title: "First report",
        paragraphs: [
          "According to the statement, the mentioned user entered an online relationship with a 14-year-old girl in the server. After about one month, the victim ended the relationship due to suspicion that the declared age was false.",
          "The same report includes allegations of sexual content being sent and inducement attempts requesting intimate material. Explicit details are suppressed in this public version.",
          "There is also a claim of attempted message cleanup in a private group. Screenshots were preserved through automated logging and linked to evidence IDs in this file."
        ],
        evidence: ["E01", "E02", "E03", "E04", "E05", "E06", "E07", "E08", "E09", "E10", "E11", "E12", "E13"]
      },
      {
        id: "R2",
        title: "Second report",
        paragraphs: [
          "Another report states that the same user started online dating with a different 14-year-old child while claiming to be 16. The account alleges sexual messages and repeated attempts to obtain residential address details.",
          "The victim refused. According to the report, pressure persisted, and the relationship ended after unsolicited explicit material was sent.",
          "Evidence in this block is grouped separately to support chronological verification and official review."
        ],
        evidence: ["E14", "E15", "E16", "E17", "E18", "E19", "E20", "E21"]
      },
      {
        id: "R3",
        title: "Third report",
        paragraphs: [
          "A third case alleges that the user said he was under the influence and admitted having done \"things\" with a 13-year-old child, based on the provided messages.",
          "Given the severity, this block should be prioritized in any formal escalation and handled with strict data protection for possible minor victims."
        ],
        evidence: ["E22", "E23"]
      },
      {
        id: "WS",
        title: "Supplementary report - web-sex inside the server",
        paragraphs: [
          "There are also allegations of sexualized behavior inside the community server, again with minors mentioned in the interaction context.",
          "The community reports additional captures beyond the list below, but this public file includes only a subset for initial triage."
        ],
        evidence: ["E24", "E25", "E26", "E27"]
      }
    ],
    protocolTitle: "Advanced digital evidence protocol",
    protocolSteps: [
      "Keep original files unedited and register SHA-256 hash for each item.",
      "Record date, time, timezone, and context for every screenshot.",
      "Export full conversations to avoid context loss from isolated snippets.",
      "Maintain chain-of-custody with a unique identifier per file.",
      "Share sensitive content only with platform safety teams and police.",
      "Avoid open publication of intimate material or possible minor content."
    ],
    imageTitle: "Evidence gallery (censored by default)",
    imageNote:
      "Each card below represents one file cited in the report. Full links are kept in the private package for formal submission.",
    reveal: "Reveal image",
    hide: "Hide image",
    sourceText: "Original file reference",
    sourceNote: "Full link preserved outside the public version.",
    groupNames: {
      R1: "First report",
      R2: "Second report",
      R3: "Third report",
      WS: "Web-sex in server"
    },
    ctaTitle: "Recommended escalation",
    ctaItems: [
      "File a report on the platform where incidents happened, attaching evidence IDs.",
      "Open a police report with the full private technical package.",
      "Use local emergency channels immediately if a minor is currently at risk.",
      "Keep encrypted backups and strictly restricted access to sensitive files."
    ],
    footer: "Community reporting template"
  }
};

function App() {
  const [lang, setLang] = useState("pt");
  const [revealedImages, setRevealedImages] = useState({});
  const [revealedIdentity, setRevealedIdentity] = useState({
    handle: false,
    name: false
  });
  const t = useMemo(() => content[lang], [lang]);

  function toggleImage(id) {
    setRevealedImages((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleIdentity(key) {
    setRevealedIdentity((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  return (
    <div className="page">
      <div className="ambient" aria-hidden="true" />

      <header className="hero">
        <div className="hero-top">
          <span className="badge">{t.badge}</span>
          <div className="toggle" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={lang === "pt" ? "active" : ""}
              onClick={() => setLang("pt")}
            >
              PT
            </button>
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
        </div>

        <p className="site-name">{SITE_NAME}</p>
        <h1>{t.title}</h1>
        <p className="subtitle">{t.subtitle}</p>
        <p className="legal">{t.legalNote}</p>
      </header>

      <section className="identity">
        <h2>{t.identityTitle}</h2>
        <p>{t.identityText}</p>

        <div className="identity-grid">
          {t.identityFields.map((field) => {
            const isOpen = Boolean(revealedIdentity[field.key]);

            return (
              <button
                type="button"
                key={field.key}
                className={`identity-chip ${isOpen ? "revealed" : ""}`}
                onClick={() => toggleIdentity(field.key)}
              >
                <span className="identity-label">{field.label}</span>
                <span className="identity-value">{isOpen ? field.revealed : field.masked}</span>
                <small>{isOpen ? t.hideIdentity : t.revealIdentity}</small>
              </button>
            );
          })}
        </div>
      </section>

      <section className="warning">
        <h2>{t.warningTitle}</h2>
        <p>{t.warningText}</p>
      </section>

      <section className="summary">
        <h2>{t.summaryTitle}</h2>
        <ul>
          {t.summaryItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <main className="grid">
        {t.cards.map((card) => (
          <article className="card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </main>

      <section className="details">
        {t.narrativeSections.map((block) => (
          <article className="detail-card" key={block.title}>
            <h3>{block.title}</h3>
            {block.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
        ))}
      </section>

      <section className="reports">
        <h2>{t.reportsTitle}</h2>

        {t.reports.map((report) => (
          <article className="report-card" key={report.id}>
            <h3>{report.title}</h3>
            {report.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <p className="evidence-title">{t.reportEvidenceLabel}</p>
            <ul className="evidence-tags">
              {report.evidence.map((fileId) => (
                <li key={`${report.id}-${fileId}`}>{fileId}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="protocol">
        <h2>{t.protocolTitle}</h2>
        <ol>
          {t.protocolSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="images">
        <h2>{t.imageTitle}</h2>
        <p>{t.imageNote}</p>

        <div className="image-grid">
          {evidenceRecords.map((item, index) => {
            const isOpen = Boolean(revealedImages[item.id]);
            const [colorA, colorB] = PREVIEW_COLORS[index % PREVIEW_COLORS.length];
            const previewSrc = makePreview(`${item.id} - ${item.ref}`, colorA, colorB);

            return (
              <article className="image-card" key={item.id}>
                <div className={`sensitive-media ${isOpen ? "revealed" : ""}`}>
                  <img src={previewSrc} alt={`${item.id} preview`} loading="lazy" />
                  {!isOpen ? <span className="veil">SENSITIVE / CENSORED</span> : null}
                </div>

                <p>
                  {item.id} - {t.groupNames[item.group]}
                </p>
                <span>
                  {t.sourceText}: {item.ref}
                </span>

                <div className="image-actions">
                  <button type="button" onClick={() => toggleImage(item.id)}>
                    {isOpen ? t.hide : t.reveal}
                  </button>
                  <small>{t.sourceNote}</small>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="cta">
        <h2>{t.ctaTitle}</h2>
        <ul>
          {t.ctaItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <footer>
        <small>
          {t.footer} - {new Date().getFullYear()} - {t.localeLabel}
        </small>
      </footer>
    </div>
  );
}

export default App;
