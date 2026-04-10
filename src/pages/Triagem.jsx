import { useState } from 'react';
import { useApp } from '../context/AppContext';
import styles from './Triagem.module.css';

const CASOS = [
  {
    id: 1,
    titulo: 'Gestão de Conflito em Equipe',
    descricao: 'Dois membros da equipe discordam sobre a arquitetura de um novo sistema. O prazo é curto e as opiniões divergem fortemente. Como você mediaria essa situação?',
    criterios: ['Comunicação', 'Liderança', 'Resolução de Conflitos'],
  },
  {
    id: 2,
    titulo: 'Tomada de Decisão sob Pressão',
    descricao: 'Um bug crítico foi encontrado em produção 2 horas antes de uma apresentação importante para o cliente. Você é o responsável técnico. O que você faz?',
    criterios: ['Tomada de Decisão', 'Gestão de Crise', 'Comunicação'],
  },
  {
    id: 3,
    titulo: 'Priorização de Tarefas',
    descricao: 'Você tem 3 tarefas urgentes: corrigir um bug de segurança, implementar uma funcionalidade solicitada pelo CEO e revisar o código de um colega para não bloquear o time. Como prioriza?',
    criterios: ['Priorização', 'Raciocínio Lógico', 'Trabalho em Equipe'],
  },
];

function generateFeedback(score, resposta) {
  const len = resposta.trim().split(' ').length;
  const feedbacks = {
    alto: [
      'Excelente resposta! Demonstrou pensamento estruturado, capacidade de comunicação e liderança situacional.',
      'Resposta muito bem elaborada. Identificou os pontos críticos e propôs soluções práticas e eficientes.',
    ],
    medio: [
      'Boa resposta, com pontos relevantes. Poderia aprofundar a análise das consequências e apresentar um plano mais detalhado.',
      'Demonstrou compreensão do problema. Sugestão: organize a resposta em etapas claras para evidenciar seu raciocínio.',
    ],
    baixo: [
      'Resposta superficial. Procure detalhar mais as ações e justificar suas escolhas com base em dados ou experiências.',
      'A resposta precisa de mais desenvolvimento. Explore impactos, riscos e alternativas antes de decidir.',
    ],
  };

  const bonus = len < 20 ? -10 : len > 60 ? 5 : 0;
  const finalScore = Math.min(100, Math.max(0, score + bonus));

  const category = finalScore >= 70 ? 'alto' : finalScore >= 45 ? 'medio' : 'baixo';
  const list = feedbacks[category];
  return { feedback: list[Math.floor(Math.random() * list.length)], finalScore };
}

export default function Triagem() {
  const { vagas, candidatos, triarCandidato } = useApp();

  const [selectedCandidato, setSelectedCandidato] = useState('');
  const [selectedVaga, setSelectedVaga] = useState('');
  const [triagemResult, setTriagemResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const [selectedCaso, setSelectedCaso] = useState(null);
  const [resposta, setResposta] = useState('');
  const [dinamicaResult, setDinamicaResult] = useState(null);
  const [dinamicaLoading, setDinamicaLoading] = useState(false);

  const handleTriagem = () => {
    if (!selectedCandidato || !selectedVaga) return;
    setLoading(true);
    setTriagemResult(null);
    setTimeout(() => {
      const score = triarCandidato(Number(selectedCandidato), Number(selectedVaga));
      const candidato = candidatos.find((c) => c.id === Number(selectedCandidato));
      const vaga = vagas.find((v) => v.id === Number(selectedVaga));
      const skillsMatch = candidato.skills.filter((s) =>
        vaga.skills.map((vs) => vs.toLowerCase()).includes(s.toLowerCase())
      );
      const skillsMissing = vaga.skills.filter(
        (s) => !candidato.skills.map((cs) => cs.toLowerCase()).includes(s.toLowerCase())
      );
      setTriagemResult({ score, candidato, vaga, skillsMatch, skillsMissing });
      setLoading(false);
    }, 1800);
  };

  const handleDinamica = () => {
    if (!selectedCaso || !resposta.trim()) return;
    setDinamicaLoading(true);
    setDinamicaResult(null);
    setTimeout(() => {
      const base = 40 + Math.floor(Math.random() * 40);
      const { feedback, finalScore } = generateFeedback(base, resposta);
      setDinamicaResult({ feedback, score: finalScore, caso: selectedCaso });
      setDinamicaLoading(false);
    }, 2000);
  };

  const scoreColor = (s) => s >= 70 ? '#48BB78' : s >= 40 ? '#F6AD55' : '#FC8181';
  const scoreLabel = (s) => s >= 70 ? 'Aprovado' : s >= 40 ? 'Em Análise' : 'Reprovado';

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Triagem por IA</h1>
        <p className={styles.sub}>Simule a triagem automática de candidatos e dinâmicas comportamentais com IA</p>

        {/* Triagem de Compatibilidade */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardIcon}>🤖</span>
            <div>
              <h2 className={styles.cardTitle}>Análise de Compatibilidade</h2>
              <p className={styles.cardSub}>Selecione um candidato e uma vaga para calcular o score de compatibilidade</p>
            </div>
          </div>

          <div className={styles.selectRow}>
            <div className={styles.field}>
              <label>Candidato</label>
              <select value={selectedCandidato} onChange={(e) => { setSelectedCandidato(e.target.value); setTriagemResult(null); }}>
                <option value="">Selecionar candidato...</option>
                {candidatos.map((c) => (
                  <option key={c.id} value={c.id}>{c.nome} — {c.nivel}</option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label>Vaga</label>
              <select value={selectedVaga} onChange={(e) => { setSelectedVaga(e.target.value); setTriagemResult(null); }}>
                <option value="">Selecionar vaga...</option>
                {vagas.map((v) => (
                  <option key={v.id} value={v.id}>{v.cargo} — {v.empresa}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            className={styles.btnAnalyze}
            onClick={handleTriagem}
            disabled={!selectedCandidato || !selectedVaga || loading}
          >
            {loading ? (
              <span className={styles.loadingText}>
                <span className={styles.spinner} /> Analisando com IA...
              </span>
            ) : '🔍 Iniciar Triagem'}
          </button>

          {triagemResult && (
            <div className={styles.result} style={{ borderColor: scoreColor(triagemResult.score) + '66' }}>
              <div className={styles.resultHeader}>
                <div>
                  <h3 className={styles.resultTitle}>Resultado da Triagem</h3>
                  <p className={styles.resultSub}>
                    {triagemResult.candidato.nome} → {triagemResult.vaga.cargo}
                  </p>
                </div>
                <div className={styles.bigScore} style={{ color: scoreColor(triagemResult.score), borderColor: scoreColor(triagemResult.score) + '55', backgroundColor: scoreColor(triagemResult.score) + '15' }}>
                  <span className={styles.bigScoreNum}>{triagemResult.score}</span>
                  <span className={styles.bigScorePct}>/ 100</span>
                  <span className={styles.bigScoreLabel} style={{ color: scoreColor(triagemResult.score) }}>{scoreLabel(triagemResult.score)}</span>
                </div>
              </div>

              <div className={styles.scoreBar}>
                <div className={styles.scoreBarFill} style={{ width: `${triagemResult.score}%`, background: scoreColor(triagemResult.score) }} />
              </div>

              <div className={styles.breakdown}>
                <div>
                  <p className={styles.breakdownLabel}>✅ Skills compatíveis ({triagemResult.skillsMatch.length})</p>
                  <div className={styles.tagRow}>
                    {triagemResult.skillsMatch.map((s) => (
                      <span key={s} className={styles.tagGreen}>{s}</span>
                    ))}
                    {triagemResult.skillsMatch.length === 0 && <span className={styles.none}>Nenhuma</span>}
                  </div>
                </div>
                <div>
                  <p className={styles.breakdownLabel}>❌ Skills faltando ({triagemResult.skillsMissing.length})</p>
                  <div className={styles.tagRow}>
                    {triagemResult.skillsMissing.map((s) => (
                      <span key={s} className={styles.tagRed}>{s}</span>
                    ))}
                    {triagemResult.skillsMissing.length === 0 && <span className={styles.none}>Nenhuma — Perfil completo!</span>}
                  </div>
                </div>
              </div>

              <div className={styles.iaComment}>
                <span className={styles.iaLabel}>💬 Avaliação da IA</span>
                <p>
                  {triagemResult.score >= 70
                    ? `${triagemResult.candidato.nome} apresenta forte compatibilidade com a vaga de ${triagemResult.vaga.cargo}. Recomendado para próxima etapa.`
                    : triagemResult.score >= 40
                    ? `${triagemResult.candidato.nome} possui compatibilidade parcial. Pode ser considerado com treinamento nas skills faltantes.`
                    : `Perfil de ${triagemResult.candidato.nome} não atende os requisitos mínimos para esta vaga no momento.`}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Dinâmica Simulada */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardIcon}>🎮</span>
            <div>
              <h2 className={styles.cardTitle}>Simulação de Dinâmica</h2>
              <p className={styles.cardSub}>Responda um case situacional e receba feedback automático da IA</p>
            </div>
          </div>

          <div className={styles.casosGrid}>
            {CASOS.map((caso) => (
              <button
                key={caso.id}
                className={`${styles.casoCard} ${selectedCaso?.id === caso.id ? styles.casoActive : ''}`}
                onClick={() => { setSelectedCaso(caso); setResposta(''); setDinamicaResult(null); }}
              >
                <span className={styles.casoTitle}>{caso.titulo}</span>
                <div className={styles.casoCriterios}>
                  {caso.criterios.map((c) => <span key={c} className={styles.criterioTag}>{c}</span>)}
                </div>
              </button>
            ))}
          </div>

          {selectedCaso && (
            <div className={styles.casoDetail}>
              <div className={styles.casoEnunciado}>
                <p className={styles.enunciadoLabel}>📋 Case</p>
                <p className={styles.enunciadoText}>{selectedCaso.descricao}</p>
              </div>
              <div className={styles.field}>
                <label>Sua resposta</label>
                <textarea
                  value={resposta}
                  onChange={(e) => { setResposta(e.target.value); setDinamicaResult(null); }}
                  placeholder="Descreva sua abordagem de forma clara e objetiva..."
                  rows={5}
                />
                <span className={styles.wordCount}>{resposta.trim().split(/\s+/).filter(Boolean).length} palavras</span>
              </div>
              <button
                className={styles.btnAnalyze}
                onClick={handleDinamica}
                disabled={!resposta.trim() || dinamicaLoading}
              >
                {dinamicaLoading ? (
                  <span className={styles.loadingText}><span className={styles.spinner} /> IA avaliando resposta...</span>
                ) : '🧠 Avaliar com IA'}
              </button>

              {dinamicaResult && (
                <div className={styles.result} style={{ borderColor: scoreColor(dinamicaResult.score) + '66' }}>
                  <div className={styles.resultHeader}>
                    <div>
                      <h3 className={styles.resultTitle}>Feedback da IA</h3>
                      <p className={styles.resultSub}>{dinamicaResult.caso.titulo}</p>
                    </div>
                    <div className={styles.bigScore} style={{ color: scoreColor(dinamicaResult.score), borderColor: scoreColor(dinamicaResult.score) + '55', backgroundColor: scoreColor(dinamicaResult.score) + '15' }}>
                      <span className={styles.bigScoreNum}>{dinamicaResult.score}</span>
                      <span className={styles.bigScorePct}>/ 100</span>
                    </div>
                  </div>
                  <div className={styles.iaComment}>
                    <span className={styles.iaLabel}>💬 Avaliação</span>
                    <p>{dinamicaResult.feedback}</p>
                  </div>
                  <div className={styles.criteriosFeedback}>
                    {dinamicaResult.caso.criterios.map((c) => {
                      const s = Math.min(100, dinamicaResult.score + Math.floor((Math.random() - 0.5) * 30));
                      return (
                        <div key={c} className={styles.criterioItem}>
                          <span className={styles.criterioName}>{c}</span>
                          <div className={styles.criterioBar}>
                            <div style={{ width: `${s}%`, background: scoreColor(s), height: '100%', borderRadius: 3 }} />
                          </div>
                          <span className={styles.criterioScore} style={{ color: scoreColor(s) }}>{s}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
