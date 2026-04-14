import { useState, useEffect } from "react";

// ── TEMAS ─────────────────────────────────────────────────────────────────────
const TEMAS = [
  { key:"fe",        label:"Fé",        emoji:"✝️",  color:"#C4956A" },
  { key:"forca",     label:"Força",     emoji:"💪",  color:"#E8845A" },
  { key:"paz",       label:"Paz",       emoji:"🕊️",  color:"#5A8EBD" },
  { key:"amor",      label:"Amor",      emoji:"❤️",  color:"#D4537E" },
  { key:"ansiedade", label:"Ansiedade", emoji:"🌿",  color:"#5A8E6E" },
  { key:"proposito", label:"Propósito", emoji:"🎯",  color:"#7C5C3A" },
  { key:"gratidao",  label:"Gratidão",  emoji:"🙏",  color:"#BA7517" },
  { key:"renovacao", label:"Renovação", emoji:"🌅",  color:"#7F77DD" },
  { key:"sabedoria", label:"Sabedoria", emoji:"📖",  color:"#639922" },
  { key:"provisao",  label:"Provisão",  emoji:"🌾",  color:"#8E5AC4" },
];

// ── VERSÍCULOS POR TEMA ───────────────────────────────────────────────────────
const VERSICULOS = {
  fe: [
    { v:"A fé é a certeza daquilo que esperamos e a prova das coisas que não vemos.", r:"Hebreus 11:1" },
    { v:"Se você tiver fé do tamanho de um grão de mostarda, nada será impossível para você.", r:"Mateus 17:20" },
    { v:"Confie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento.", r:"Provérbios 3:5" },
    { v:"Porque pela graça vocês são salvos, por meio da fé.", r:"Efésios 2:8" },
    { v:"Aquele que começou a boa obra em vocês vai completá-la.", r:"Filipenses 1:6" },
    { v:"O justo viverá pela fé.", r:"Romanos 1:17" },
    { v:"Sem fé é impossível agradar a Deus.", r:"Hebreus 11:6" },
    { v:"Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito.", r:"João 3:16" },
    { v:"Tudo é possível ao que crê.", r:"Marcos 9:23" },
    { v:"A sua fé o salvou.", r:"Lucas 17:19" },
  ],
  forca: [
    { v:"Tudo posso naquele que me fortalece.", r:"Filipenses 4:13" },
    { v:"Os que esperam no Senhor renovam as suas forças. Voam alto como águias.", r:"Isaías 40:31" },
    { v:"Sejam fortes e corajosos. Não tenham medo.", r:"Deuteronômio 31:6" },
    { v:"Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus.", r:"Isaías 41:10" },
    { v:"O Senhor é a minha força e o meu escudo.", r:"Salmos 28:7" },
    { v:"Porque Deus não nos deu espírito de covardia, mas de poder, de amor e de equilíbrio.", r:"2 Timóteo 1:7" },
    { v:"Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia.", r:"Salmos 46:1" },
    { v:"Eu me fortaleço e tomo coragem, pois o Senhor meu Deus está comigo.", r:"Josué 1:9" },
    { v:"O Senhor é a minha luz e a minha salvação; de quem me recearei?", r:"Salmos 27:1" },
    { v:"Na minha fraqueza, o poder de Cristo se aperfeiçoa.", r:"2 Coríntios 12:9" },
  ],
  paz: [
    { v:"A paz de Deus, que excede todo entendimento, guardará os seus corações.", r:"Filipenses 4:7" },
    { v:"Deixo-lhes a paz, a minha paz lhes dou.", r:"João 14:27" },
    { v:"O Senhor dará força ao seu povo; o Senhor abençoará o seu povo com paz.", r:"Salmos 29:11" },
    { v:"Em paz me deito e logo adormeço, pois só tu, Senhor, me fazes viver em segurança.", r:"Salmos 4:8" },
    { v:"Tu, Senhor, concedes paz perfeita aos que confiam em ti.", r:"Isaías 26:3" },
    { v:"Que o Deus da esperança os encha de toda alegria e paz.", r:"Romanos 15:13" },
    { v:"Bem-aventurados os pacificadores, pois serão chamados filhos de Deus.", r:"Mateus 5:9" },
    { v:"Alegrem-se sempre no Senhor. Novamente direi: alegrem-se!", r:"Filipenses 4:4" },
    { v:"O Senhor é o meu pastor; nada me faltará.", r:"Salmos 23:1" },
    { v:"Venham a mim todos os que estão cansados e sobrecarregados, e eu lhes darei descanso.", r:"Mateus 11:28" },
  ],
  amor: [
    { v:"O amor é paciente, o amor é bondoso. Não inveja, não se vangloria.", r:"1 Coríntios 13:4" },
    { v:"Amem uns aos outros como eu os amei.", r:"João 15:12" },
    { v:"Nós amamos porque ele nos amou primeiro.", r:"1 João 4:19" },
    { v:"Nem a morte, nem a vida... poderá nos separar do amor de Deus.", r:"Romanos 8:38-39" },
    { v:"O amor nunca falha.", r:"1 Coríntios 13:8" },
    { v:"Acima de tudo, tenham amor uns pelos outros, porque o amor cobre uma multidão de pecados.", r:"1 Pedro 4:8" },
    { v:"Deus é amor, e quem permanece no amor permanece em Deus.", r:"1 João 4:16" },
    { v:"Amarás o Senhor teu Deus de todo o teu coração.", r:"Mateus 22:37" },
    { v:"Em amor nos predestinou para sermos seus filhos adotivos.", r:"Efésios 1:5" },
    { v:"Deus demonstra seu amor por nós: Cristo morreu em nosso favor.", r:"Romanos 5:8" },
  ],
  ansiedade: [
    { v:"Não se preocupem com nada, mas em tudo apresentem seus pedidos a Deus.", r:"Filipenses 4:6" },
    { v:"Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês.", r:"1 Pedro 5:7" },
    { v:"Portanto, não se preocupem com o amanhã.", r:"Mateus 6:34" },
    { v:"Venham a mim todos os que estão cansados e sobrecarregados.", r:"Mateus 11:28" },
    { v:"Quando eu estava ansioso, tu me consolavas.", r:"Salmos 94:19" },
    { v:"Não andeis ansiosos pela vossa vida.", r:"Mateus 6:25" },
    { v:"O Senhor está perto de todos os que o invocam.", r:"Salmos 145:18" },
    { v:"Ainda que eu ande pelo vale da sombra da morte, não temerei mal algum.", r:"Salmos 23:4" },
    { v:"Não vos perturbeis nem temais.", r:"João 14:27" },
    { v:"Eu deixo a vós a paz; a minha paz vos dou.", r:"João 14:27" },
  ],
  proposito: [
    { v:"Eu sei os planos que tenho para vocês — planos de paz e não de mal.", r:"Jeremias 29:11" },
    { v:"Busquem primeiro o Reino de Deus, e todas essas coisas lhes serão acrescentadas.", r:"Mateus 6:33" },
    { v:"Deus faz todas as coisas cooperarem para o bem daqueles que o amam.", r:"Romanos 8:28" },
    { v:"Você é obra maravilhosa de Deus.", r:"Salmos 139:14" },
    { v:"Eu vim para que tenham vida, e a tenham plenamente.", r:"João 10:10" },
    { v:"Porque dele, por ele e para ele são todas as coisas.", r:"Romanos 11:36" },
    { v:"Somos feitura dele, criados em Cristo Jesus para boas obras.", r:"Efésios 2:10" },
    { v:"Tudo o que fizerem, façam de todo o coração, como para o Senhor.", r:"Colossenses 3:23" },
    { v:"Porque sou eu que conheço os planos que tenho a vosso respeito.", r:"Jeremias 29:11" },
    { v:"Pois onde estiver o seu tesouro, aí estará também o seu coração.", r:"Mateus 6:21" },
  ],
  gratidao: [
    { v:"Em tudo dai graças, porque esta é a vontade de Deus.", r:"1 Tessalonicenses 5:18" },
    { v:"Deem graças ao Senhor porque ele é bom; o seu amor dura para sempre.", r:"Salmos 107:1" },
    { v:"Este é o dia que o Senhor fez; alegremo-nos e nos regozijemos nele.", r:"Salmos 118:24" },
    { v:"Transbordem sempre em ações de graças.", r:"Colossenses 2:7" },
    { v:"Aclamem ao Senhor, toda a terra. Sirvam ao Senhor com alegria.", r:"Salmos 100:1-2" },
    { v:"Graças a Deus pelo seu dom inefável!", r:"2 Coríntios 9:15" },
    { v:"O Senhor tem feito grandes coisas por nós, e isso nos enche de alegria.", r:"Salmos 126:3" },
    { v:"Bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum de seus benefícios.", r:"Salmos 103:2" },
    { v:"Que em tudo sejais enriquecidos para toda a generosidade.", r:"2 Coríntios 9:11" },
    { v:"A graça te basta, porque o meu poder se aperfeiçoa na fraqueza.", r:"2 Coríntios 12:9" },
  ],
  renovacao: [
    { v:"Renovem-se no espírito da sua mente.", r:"Efésios 4:23" },
    { v:"Não se amoldem ao padrão deste mundo, mas transformem-se pela renovação da sua mente.", r:"Romanos 12:2" },
    { v:"As misericórdias do Senhor se renovam a cada manhã.", r:"Lamentações 3:22-23" },
    { v:"Se alguém está em Cristo, é nova criação.", r:"2 Coríntios 5:17" },
    { v:"Criai em mim, ó Deus, um coração puro.", r:"Salmos 51:10" },
    { v:"Eu farei novas todas as coisas.", r:"Apocalipse 21:5" },
    { v:"Ele nos salvou mediante o lavar regenerador e renovador do Espírito Santo.", r:"Tito 3:5" },
    { v:"Sede transformados pela renovação da vossa mente.", r:"Romanos 12:2" },
    { v:"O que é velho passou, eis que tudo se tornou novo!", r:"2 Coríntios 5:17" },
    { v:"Não vos conformeis com este século.", r:"Romanos 12:2" },
  ],
  sabedoria: [
    { v:"O temor do Senhor é o princípio da sabedoria.", r:"Provérbios 9:10" },
    { v:"Se alguém de vocês tem falta de sabedoria, peça a Deus, que dá a todos livremente.", r:"Tiago 1:5" },
    { v:"O Senhor dá a sabedoria; da sua boca procedem o conhecimento e o entendimento.", r:"Provérbios 2:6" },
    { v:"A palavra de Cristo habite em vocês ricamente, em toda a sabedoria.", r:"Colossenses 3:16" },
    { v:"A sabedoria que vem do alto é, antes de tudo, pura, depois pacífica.", r:"Tiago 3:17" },
    { v:"Filho meu, se aceitares as minhas palavras... encontrarás o conhecimento de Deus.", r:"Provérbios 2:1-5" },
    { v:"Feliz o homem que acha sabedoria.", r:"Provérbios 3:13" },
    { v:"A instrução do Senhor é a fonte da vida.", r:"Provérbios 13:14" },
    { v:"Em Cristo estão escondidos todos os tesouros da sabedoria e do conhecimento.", r:"Colossenses 2:3" },
    { v:"Aquele que anda com os sábios se tornará sábio.", r:"Provérbios 13:20" },
  ],
  provisao: [
    { v:"O meu Deus suprirá todas as suas necessidades de acordo com as suas riquezas em glória.", r:"Filipenses 4:19" },
    { v:"O Senhor é o meu pastor; nada me faltará.", r:"Salmos 23:1" },
    { v:"Não vi o justo desamparado, nem a sua descendência a mendigar pão.", r:"Salmos 37:25" },
    { v:"Dai-nos hoje o nosso pão quotidiano.", r:"Mateus 6:11" },
    { v:"Honra ao Senhor com as tuas riquezas... e os teus celeiros serão fartos.", r:"Provérbios 3:9-10" },
    { v:"Buscai as coisas do alto, onde Cristo está assentado.", r:"Colossenses 3:1" },
    { v:"Não andeis ansiosos por isso, dizendo: Que comeremos? Que beberemos?", r:"Mateus 6:31" },
    { v:"O Senhor abrirá os seus bons tesouros.", r:"Deuteronômio 28:12" },
    { v:"O bem e a misericórdia certamente me seguirão todos os dias da minha vida.", r:"Salmos 23:6" },
    { v:"Experimentai-me nisto, diz o Senhor dos Exércitos, se eu não vos abrir as janelas do céu.", r:"Malaquias 3:10" },
  ],
};

// ── PLANOS DE LEITURA ─────────────────────────────────────────────────────────
const READING_PLANS = [
  { id:"nt90",      nome:"Novo Testamento em 90 dias", desc:"Mateus a Apocalipse em 3 meses",       emoji:"📖", total:90,  color:"#C4956A" },
  { id:"biblia1ano",nome:"Bíblia Completa em 1 Ano",   desc:"AT + NT, ~3 capítulos por dia",        emoji:"📚", total:365, color:"#5A8E6E" },
  { id:"salmos30",  nome:"Salmos em 30 dias",           desc:"Todos os 150 salmos em um mês",        emoji:"🎵", total:30,  color:"#7F77DD" },
  { id:"proverbios",nome:"Provérbios em 31 dias",       desc:"Um capítulo por dia do mês",           emoji:"💡", total:31,  color:"#BA7517" },
  { id:"evangelhos",nome:"Os 4 Evangelhos em 60 dias",  desc:"Mateus, Marcos, Lucas e João",         emoji:"✝️", total:60,  color:"#D4537E" },
  { id:"profeticos",nome:"Livros Proféticos em 45 dias",desc:"Isaías, Jeremias e os profetas menores",emoji:"🔥",total:45,  color:"#E8845A" },
];

// Todos os versículos em lista flat para verso do dia
const ALL_VERSES = Object.entries(VERSICULOS).flatMap(([tema, vs]) =>
  vs.map(v => ({ ...v, tema }))
);

const getDayIndex = () => {
  const d = new Date();
  return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5);
};

const getVerseOfDay = () => ALL_VERSES[getDayIndex() % ALL_VERSES.length];

// ── STORAGE ───────────────────────────────────────────────────────────────────
const store = {
  get: (k, d) => { try { const v = localStorage.getItem("dv_" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("dv_" + k, JSON.stringify(v)); } catch {} },
};

// ── COMPONENT ─────────────────────────────────────────────────────────────────
export default function DevocionalOS() {
  const [tab, setTab]           = useState("hoje");
  const [diario, setDiario]     = useState(() => store.get("diario", {}));
  const [oracoes, setOracoes]   = useState(() => store.get("oracoes", []));
  const [planoAtivo, setPlanoAtivo] = useState(() => store.get("planoAtivo", null));
  const [planoProgresso, setPlanoProgresso] = useState(() => store.get("planoProgresso", {}));
  const [temaFiltro, setTemaFiltro] = useState(null);
  const [novaOracao, setNovaOracao] = useState("");
  const [expandedVerse, setExpandedVerse] = useState(null);

  const today = new Date().toISOString().slice(0, 10);
  const verseOfDay = getVerseOfDay();

  useEffect(() => store.set("diario", diario), [diario]);
  useEffect(() => store.set("oracoes", oracoes), [oracoes]);
  useEffect(() => store.set("planoAtivo", planoAtivo), [planoAtivo]);
  useEffect(() => store.set("planoProgresso", planoProgresso), [planoProgresso]);

  // Oração helpers
  const addOracao = () => {
    if (!novaOracao.trim()) return;
    setOracoes(p => [{ id: Date.now(), texto: novaOracao.trim(), status: "pedindo", data: today, dataResposta: null }, ...p]);
    setNovaOracao("");
  };
  const updateStatus = (id, status) =>
    setOracoes(p => p.map(o => o.id === id ? { ...o, status, dataResposta: status === "respondido" ? today : o.dataResposta } : o));
  const deleteOracao = (id) => setOracoes(p => p.filter(o => o.id !== id));

  // Plano helpers
  const prog = (id) => planoProgresso[id] || 0;
  const markRead = (id, total) => {
    if (prog(id) < total) setPlanoProgresso(p => ({ ...p, [id]: prog(id) + 1 }));
  };
  const resetPlan = (id) => setPlanoProgresso(p => ({ ...p, [id]: 0 }));

  // Styles
  const BG   = "#F5EFE0";
  const CARD = "rgba(255,255,255,0.72)";
  const TEXT = "#2C2422";
  const GOLD = "#C4956A";
  const MUTED= "#9A8070";
  const WARM = "#7C5C3A";

  const card  = { background:CARD, borderRadius:16, padding:"16px 18px", marginBottom:12, boxShadow:"0 1px 4px rgba(44,36,34,0.06)" };
  const label = { fontSize:10, fontWeight:700, color:MUTED, textTransform:"uppercase", letterSpacing:"0.7px", marginBottom:8, display:"block" };
  const verse = { fontFamily:"'Playfair Display',Georgia,serif", fontSize:16, color:TEXT, lineHeight:1.65, fontStyle:"italic", margin:0 };
  const inp   = { width:"100%", background:"rgba(255,255,255,0.85)", border:`1.5px solid rgba(196,149,106,0.3)`, borderRadius:10, padding:"10px 12px", fontSize:14, color:TEXT, outline:"none", boxSizing:"border-box", fontFamily:"inherit" };
  const btn   = (bg=GOLD, fg="#fff") => ({ background:bg, color:fg, border:"none", borderRadius:10, padding:"10px 16px", fontSize:13, fontWeight:600, cursor:"pointer", transition:"opacity 0.15s" });

  const NAV = [
    { key:"hoje",   label:"Hoje",   emoji:"🌅" },
    { key:"oracao", label:"Oração", emoji:"🙏" },
    { key:"plano",  label:"Plano",  emoji:"📖" },
    { key:"temas",  label:"Temas",  emoji:"🗺️" },
    { key:"diario", label:"Diário", emoji:"📔" },
  ];

  const STATUS_COLOR = { pedindo:"#5A8EBD", andamento:"#C4956A", respondido:"#5A8E6E" };
  const STATUS_LABEL = { pedindo:"🙏 Pedindo", andamento:"⏳ Em andamento", respondido:"✅ Respondido" };

  return (
    <div style={{ minHeight:"100dvh", background:`linear-gradient(160deg,${BG} 0%,#EDE4D0 100%)`, fontFamily:"system-ui,-apple-system,sans-serif", paddingBottom:80 }}>

      {/* ── TOP BAR ── */}
      <div style={{ padding:"18px 20px 8px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div>
          <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:22, color:TEXT, fontWeight:700, margin:0 }}>Devocional OS</h1>
          <p style={{ fontSize:11, color:MUTED, margin:0 }}>
            {new Date().toLocaleDateString("pt-BR", { weekday:"long", day:"numeric", month:"long" })}
          </p>
        </div>
        <span style={{ fontSize:30 }}>✝️</span>
      </div>

      <div style={{ padding:"8px 16px" }}>

        {/* ════ HOJE ════ */}
        {tab === "hoje" && (
          <>
            {/* Verso do dia */}
            <div style={{ ...card, background:"linear-gradient(135deg,rgba(196,149,106,0.14),rgba(196,149,106,0.04))", border:`1.5px solid rgba(196,149,106,0.28)` }}>
              <span style={label}>✨ Versículo do dia</span>
              <p style={verse}>"{verseOfDay.v}"</p>
              <p style={{ fontSize:13, color:GOLD, fontWeight:700, marginTop:8, marginBottom:8 }}>— {verseOfDay.r}</p>
              <span style={{ display:"inline-block", fontSize:10, fontWeight:700, color:GOLD, background:"rgba(196,149,106,0.12)", borderRadius:6, padding:"3px 10px" }}>
                {TEMAS.find(t => t.key === verseOfDay.tema)?.emoji} {TEMAS.find(t => t.key === verseOfDay.tema)?.label}
              </span>
            </div>

            {/* Reflexão do dia */}
            <div style={card}>
              <span style={label}>📔 Minha reflexão de hoje</span>
              <textarea
                placeholder="O que este versículo fala ao seu coração hoje?"
                value={diario[today] || ""}
                onChange={e => setDiario(p => ({ ...p, [today]: e.target.value }))}
                style={{ ...inp, minHeight:96, resize:"vertical", lineHeight:1.55 }}
              />
            </div>

            {/* 3 Gratidões */}
            <div style={card}>
              <span style={label}>🙏 3 gratidões de hoje</span>
              {[0, 1, 2].map(i => (
                <input
                  key={i}
                  placeholder={`Gratidão ${i + 1}...`}
                  value={diario[`${today}_g${i}`] || ""}
                  onChange={e => setDiario(p => ({ ...p, [`${today}_g${i}`]: e.target.value }))}
                  style={{ ...inp, marginBottom: i < 2 ? 8 : 0 }}
                />
              ))}
            </div>

            {/* Intenção espiritual */}
            <div style={card}>
              <span style={label}>🎯 Intenção espiritual do dia</span>
              <input
                placeholder="Como você quer viver sua fé hoje?"
                value={diario[`${today}_int`] || ""}
                onChange={e => setDiario(p => ({ ...p, [`${today}_int`]: e.target.value }))}
                style={inp}
              />
            </div>
          </>
        )}

        {/* ════ ORAÇÃO ════ */}
        {tab === "oracao" && (
          <>
            <div style={card}>
              <span style={label}>➕ Novo pedido de oração</span>
              <textarea
                placeholder="Escreva seu pedido..."
                value={novaOracao}
                onChange={e => setNovaOracao(e.target.value)}
                style={{ ...inp, minHeight:72, resize:"vertical", marginBottom:10 }}
              />
              <button onClick={addOracao} style={btn()}>Adicionar pedido</button>
            </div>

            {/* Stats */}
            {oracoes.length > 0 && (
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8, marginBottom:12 }}>
                {[
                  { label:"Pedindo",      count:oracoes.filter(o => o.status === "pedindo").length,   color:"#5A8EBD" },
                  { label:"Em andamento", count:oracoes.filter(o => o.status === "andamento").length, color:GOLD },
                  { label:"Respondidos",  count:oracoes.filter(o => o.status === "respondido").length,color:"#5A8E6E" },
                ].map((s, i) => (
                  <div key={i} style={{ ...card, textAlign:"center", padding:"12px 8px", marginBottom:0 }}>
                    <div style={{ fontSize:22, fontWeight:700, color:s.color }}>{s.count}</div>
                    <div style={{ fontSize:10, color:MUTED }}>{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {oracoes.length === 0 && (
              <div style={{ ...card, textAlign:"center", color:MUTED, padding:"36px 20px" }}>
                <div style={{ fontSize:36, marginBottom:10 }}>🙏</div>
                <p style={{ margin:0, lineHeight:1.5 }}>Nenhum pedido ainda.<br/>Adicione sua primeira oração acima.</p>
              </div>
            )}

            {oracoes.map(o => (
              <div key={o.id} style={{ ...card, borderLeft:`3px solid ${STATUS_COLOR[o.status]}` }}>
                <div style={{ display:"flex", alignItems:"flex-start", gap:8, marginBottom:6 }}>
                  <p style={{ margin:0, fontSize:14, color:TEXT, lineHeight:1.55, flex:1 }}>{o.texto}</p>
                  <button onClick={() => deleteOracao(o.id)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:18, color:MUTED, padding:0, flexShrink:0 }}>×</button>
                </div>
                <div style={{ fontSize:11, color:MUTED, marginBottom:10 }}>
                  {new Date(o.data + "T12:00").toLocaleDateString("pt-BR")}
                  {o.dataResposta ? ` → respondido em ${new Date(o.dataResposta + "T12:00").toLocaleDateString("pt-BR")}` : ""}
                </div>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                  {["pedindo", "andamento", "respondido"].map(st => (
                    <button key={st} onClick={() => updateStatus(o.id, st)} style={{
                      fontSize:11, fontWeight:600, padding:"5px 10px", borderRadius:8, border:"none", cursor:"pointer",
                      background: o.status === st ? STATUS_COLOR[st] : "rgba(196,149,106,0.1)",
                      color: o.status === st ? "#fff" : WARM,
                    }}>
                      {STATUS_LABEL[st]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}

        {/* ════ PLANO ════ */}
        {tab === "plano" && (
          <>
            <div style={{ ...card, background:"linear-gradient(135deg,rgba(90,142,110,0.10),rgba(90,142,110,0.03))", border:"1.5px solid rgba(90,142,110,0.20)" }}>
              <span style={label}>📖 Planos de leitura bíblica</span>
              <p style={{ fontSize:12, color:WARM, margin:0 }}>Marque cada dia lido para avançar no plano. Progresso salvo automaticamente.</p>
            </div>

            {READING_PLANS.map(plan => {
              const p = prog(plan.id);
              const pct = Math.round((p / plan.total) * 100);
              const done = p >= plan.total;
              const active = planoAtivo === plan.id;
              return (
                <div key={plan.id} style={{ ...card, borderLeft: active ? `3px solid ${plan.color}` : "3px solid transparent" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                    <span style={{ fontSize:26 }}>{plan.emoji}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:14, fontWeight:700, color:TEXT }}>{plan.nome}</div>
                      <div style={{ fontSize:11, color:MUTED }}>{plan.desc}</div>
                    </div>
                    {active && <span style={{ fontSize:10, fontWeight:700, color:plan.color, background:"rgba(196,149,106,0.1)", borderRadius:6, padding:"2px 8px" }}>ATIVO</span>}
                  </div>
                  <div style={{ background:"rgba(196,149,106,0.15)", borderRadius:6, height:10, overflow:"hidden", marginBottom:8 }}>
                    <div style={{ height:"100%", borderRadius:6, background:plan.color, width:`${pct}%`, transition:"width 0.4s" }} />
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:WARM, marginBottom:10 }}>
                    <span>{p} / {plan.total} dias</span>
                    <span style={{ fontWeight:700 }}>{pct}%</span>
                  </div>
                  {done ? (
                    <div style={{ textAlign:"center", padding:"8px 0", fontSize:15, color:plan.color, fontWeight:700 }}>🎉 Plano concluído! Glória a Deus!</div>
                  ) : (
                    <div style={{ display:"flex", gap:8 }}>
                      {!active && <button onClick={() => setPlanoAtivo(plan.id)} style={{ ...btn(plan.color), flex:1, padding:"9px" }}>Iniciar plano</button>}
                      {active && <button onClick={() => markRead(plan.id, plan.total)} style={{ ...btn("#5A8E6E"), flex:1, padding:"9px" }}>✓ Marcar hoje como lido</button>}
                      {p > 0 && <button onClick={() => resetPlan(plan.id)} style={{ background:"none", border:"1.5px solid rgba(196,149,106,0.3)", borderRadius:10, padding:"9px 14px", fontSize:12, color:MUTED, cursor:"pointer" }}>Zerar</button>}
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}

        {/* ════ TEMAS ════ */}
        {tab === "temas" && !temaFiltro && (
          <>
            <div style={card}>
              <span style={label}>🗺️ Versículos por tema</span>
              <p style={{ fontSize:12, color:WARM, margin:0 }}>Encontre a Palavra certa para cada momento da sua vida.</p>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:10 }}>
              {TEMAS.map(t => (
                <button key={t.key} onClick={() => { setTemaFiltro(t.key); setExpandedVerse(null); }} style={{
                  background:CARD, borderRadius:14, padding:"18px 14px", border:"none", cursor:"pointer", textAlign:"left",
                  boxShadow:"0 1px 4px rgba(44,36,34,0.06)",
                }}>
                  <div style={{ fontSize:30, marginBottom:8 }}>{t.emoji}</div>
                  <div style={{ fontSize:14, fontWeight:700, color:TEXT }}>{t.label}</div>
                  <div style={{ fontSize:11, color:MUTED, marginTop:3 }}>{VERSICULOS[t.key].length} versículos</div>
                </button>
              ))}
            </div>
          </>
        )}

        {tab === "temas" && temaFiltro && (
          <>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
              <button onClick={() => setTemaFiltro(null)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:22, color:GOLD, padding:0 }}>←</button>
              <div>
                <h2 style={{ margin:0, fontSize:18, color:TEXT, fontFamily:"'Playfair Display',Georgia,serif" }}>
                  {TEMAS.find(t => t.key === temaFiltro)?.emoji} {TEMAS.find(t => t.key === temaFiltro)?.label}
                </h2>
                <p style={{ margin:0, fontSize:11, color:MUTED }}>{VERSICULOS[temaFiltro].length} versículos</p>
              </div>
            </div>
            {VERSICULOS[temaFiltro].map((v, i) => {
              const isOpen = expandedVerse === i;
              return (
                <div key={i} style={{ ...card, cursor:"pointer", borderLeft:`3px solid ${TEMAS.find(t=>t.key===temaFiltro)?.color}` }} onClick={() => setExpandedVerse(isOpen ? null : i)}>
                  <p style={{ ...verse, fontSize:14, margin:0 }}>"{v.v}"</p>
                  <p style={{ fontSize:12, color:GOLD, fontWeight:700, marginTop:6, marginBottom:0 }}>— {v.r}</p>
                  {isOpen && (
                    <div style={{ marginTop:12, paddingTop:12, borderTop:"1px solid rgba(196,149,106,0.18)" }}>
                      <p style={{ fontSize:12, color:WARM, margin:"0 0 8px" }}>Minha reflexão sobre este versículo:</p>
                      <textarea
                        placeholder="Escreva sua reflexão..."
                        value={diario[`v_${temaFiltro}_${i}`] || ""}
                        onChange={e => setDiario(p => ({ ...p, [`v_${temaFiltro}_${i}`]: e.target.value }))}
                        onClick={e => e.stopPropagation()}
                        style={{ ...inp, minHeight:72, resize:"vertical" }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}

        {/* ════ DIÁRIO ════ */}
        {tab === "diario" && (
          <>
            <div style={card}>
              <span style={label}>📔 Diário espiritual</span>
              <p style={{ fontSize:12, color:WARM, margin:0 }}>Suas reflexões diárias — salvas automaticamente no seu dispositivo.</p>
            </div>
            {Object.entries(diario)
              .filter(([k, v]) => !k.includes("_") && typeof v === "string" && v.trim())
              .sort(([a], [b]) => b.localeCompare(a))
              .slice(0, 60)
              .map(([date, texto]) => (
                <div key={date} style={card}>
                  <div style={{ fontSize:11, color:GOLD, fontWeight:700, marginBottom:8 }}>
                    {new Date(date + "T12:00:00").toLocaleDateString("pt-BR", { weekday:"long", day:"numeric", month:"long", year:"numeric" })}
                  </div>
                  <p style={{ margin:0, fontSize:14, color:TEXT, lineHeight:1.6, whiteSpace:"pre-wrap" }}>{texto}</p>
                  {diario[`${date}_int`] && (
                    <div style={{ marginTop:10, paddingTop:10, borderTop:"1px solid rgba(196,149,106,0.15)" }}>
                      <span style={{ fontSize:10, color:MUTED, fontWeight:700 }}>INTENÇÃO DO DIA  </span>
                      <span style={{ fontSize:12, color:WARM }}>{diario[`${date}_int`]}</span>
                    </div>
                  )}
                </div>
              ))
            }
            {Object.keys(diario).filter(k => !k.includes("_") && diario[k]?.trim()).length === 0 && (
              <div style={{ ...card, textAlign:"center", color:MUTED, padding:"40px 20px" }}>
                <div style={{ fontSize:40, marginBottom:10 }}>📔</div>
                <p style={{ margin:0, lineHeight:1.6 }}>Nenhuma reflexão ainda.<br/>Comece escrevendo algo na aba Hoje.</p>
              </div>
            )}
          </>
        )}

      </div>

      {/* ── BOTTOM NAV ── */}
      <nav style={{ position:"fixed", bottom:0, left:0, right:0, background:"rgba(245,239,224,0.97)", borderTop:"1px solid rgba(196,149,106,0.18)", display:"flex", justifyContent:"space-around", padding:"8px 0 calc(8px + env(safe-area-inset-bottom))", backdropFilter:"blur(12px)", zIndex:100 }}>
        {NAV.map(n => (
          <button key={n.key} onClick={() => setTab(n.key)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2, padding:"4px 10px", background:"none", border:"none", cursor:"pointer", opacity: tab === n.key ? 1 : 0.42 }}>
            <span style={{ fontSize:20 }}>{n.emoji}</span>
            <span style={{ fontSize:10, color: tab === n.key ? GOLD : WARM, fontWeight: tab === n.key ? 700 : 400 }}>{n.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
