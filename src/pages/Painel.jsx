import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';
import styles from './Painel.module.css';

const scoreColor = (s) => s >= 70 ? '#48BB78' : s >= 40 ? '#F6AD55' : '#FC8181';
const statusLabel = { pendente: 'Pendente', aprovado: 'Aprovado', em_analise: 'Em Análise', reprovado: 'Reprovado' };

export default function Painel() {
  const { vagas, candidatos } = useApp();

  const triados = candidatos.filter((c) => c.score !== null);
  const aprovados = candidatos.filter((c) => c.status === 'aprovado');
  const emAnalise = candidatos.filter((c) => c.status === 'em_analise');
  const reprovados = candidatos.filter((c) => c.status === 'reprovado');
  const pendentes = candidatos.filter((c) => c.status === 'pendente');

  const rankingGeral = [...triados].sort((a, b) => b.score - a.score);

  const rankingPorVaga = vagas.map((v) => {
    const candidatosDaVaga = triados
      .filter((c) => c.vagaId === v.id)
      .sort((a, b) => b.score - a.score);
    return { vaga: v, candidatos: candidatosDaVaga };
  }).filter((g) => g.candidatos.length > 0);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Painel do Recrutador</h1>
        <p className={styles.sub}>Visão geral do processo seletivo e ranking de candidatos</p>

        {/* KPIs */}
        <div className={styles.kpiGrid}>
          <div className={styles.kpiCard}>
            <span className={styles.kpiIcon}>💼</span>
            <span className={styles.kpiNum}>{vagas.length}</span>
            <span className={styles.kpiLabel}>Vagas Ativas</span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiIcon}>👥</span>
            <span className={styles.kpiNum}>{candidatos.length}</span>
            <span className={styles.kpiLabel}>Candidatos</span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiIcon}>✅</span>
            <span className={styles.kpiNum} style={{ color: '#48BB78' }}>{aprovados.length}</span>
            <span className={styles.kpiLabel}>Aprovados</span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiIcon}>🔍</span>
            <span className={styles.kpiNum} style={{ color: '#F6AD55' }}>{emAnalise.length}</span>
            <span className={styles.kpiLabel}>Em Análise</span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiIcon}>❌</span>
            <span className={styles.kpiNum} style={{ color: '#FC8181' }}>{reprovados.length}</span>
            <span className={styles.kpiLabel}>Reprovados</span>
          </div>
          <div className={styles.kpiCard}>
            <span className={styles.kpiIcon}>⏳</span>
            <span className={styles.kpiNum}>{pendentes.length}</span>
            <span className={styles.kpiLabel}>Pendentes</span>
          </div>
        </div>

        {/* Pipeline Visual */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Pipeline de Seleção</h2>
          <div className={styles.pipeline}>
            <div className={styles.pipeStep}>
              <div className={styles.pipeNum}>{candidatos.length}</div>
              <div className={styles.pipeLine} />
              <div className={styles.pipeLabel}>Total</div>
            </div>
            <div className={styles.pipeArrow}>→</div>
            <div className={styles.pipeStep}>
              <div className={styles.pipeNum}>{triados.length}</div>
              <div className={styles.pipeLine} style={{ background: 'var(--primary)' }} />
              <div className={styles.pipeLabel}>Triados por IA</div>
            </div>
            <div className={styles.pipeArrow}>→</div>
            <div className={styles.pipeStep}>
              <div className={styles.pipeNum} style={{ color: '#F6AD55' }}>{emAnalise.length}</div>
              <div className={styles.pipeLine} style={{ background: '#F6AD55' }} />
              <div className={styles.pipeLabel}>Em Análise</div>
            </div>
            <div className={styles.pipeArrow}>→</div>
            <div className={styles.pipeStep}>
              <div className={styles.pipeNum} style={{ color: '#48BB78' }}>{aprovados.length}</div>
              <div className={styles.pipeLine} style={{ background: '#48BB78' }} />
              <div className={styles.pipeLabel}>Aprovados</div>
            </div>
          </div>
        </div>

        {/* Ranking Geral */}
        {rankingGeral.length > 0 ? (
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>🏆 Ranking Geral de Candidatos</h2>
            <p className={styles.cardSub}>Candidatos ordenados por score de compatibilidade</p>
            <div className={styles.table}>
              <div className={styles.tableHeader}>
                <span>#</span>
                <span>Candidato</span>
                <span>Nível</span>
                <span>Vaga</span>
                <span>Score</span>
                <span>Status</span>
              </div>
              {rankingGeral.map((c, i) => {
                const vaga = vagas.find((v) => v.id === c.vagaId);
                return (
                  <div key={c.id} className={`${styles.tableRow} ${i === 0 ? styles.first : i === 1 ? styles.second : i === 2 ? styles.third : ''}`}>
                    <span className={styles.rankPos}>
                      {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                    </span>
                    <div className={styles.candidatoCell}>
                      <div className={styles.avatar}>{c.nome.charAt(0)}</div>
                      <div>
                        <div className={styles.candidatoName}>{c.nome}</div>
                        <div className={styles.candidatoFormacao}>{c.formacao}</div>
                      </div>
                    </div>
                    <span className={styles.nivelTag}>{c.nivel}</span>
                    <span className={styles.vagaCell}>{vaga?.cargo || '—'}</span>
                    <div className={styles.scoreCell}>
                      <div className={styles.scoreBar}>
                        <div style={{ width: `${c.score}%`, background: scoreColor(c.score), height: '100%', borderRadius: 3 }} />
                      </div>
                      <span className={styles.scoreVal} style={{ color: scoreColor(c.score) }}>{c.score}</span>
                    </div>
                    <span className={styles.statusBadge} style={{ color: scoreColor(c.score), borderColor: scoreColor(c.score) + '44', background: scoreColor(c.score) + '15' }}>
                      {statusLabel[c.status]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>🤖</span>
            <h3>Nenhuma triagem realizada</h3>
            <p>Acesse a página de Triagem IA para começar a analisar candidatos</p>
            <Link to="/triagem" className={styles.btnLink}>Ir para Triagem IA →</Link>
          </div>
        )}

        {/* Ranking por Vaga */}
        {rankingPorVaga.map(({ vaga, candidatos: cands }) => (
          <div key={vaga.id} className={styles.card}>
            <div className={styles.vagaRankHeader}>
              <div>
                <h2 className={styles.cardTitle}>{vaga.cargo}</h2>
                <p className={styles.cardSub}>{vaga.empresa} · {vaga.local}</p>
              </div>
              <span className={styles.countBadge}>{cands.length} candidato{cands.length !== 1 ? 's' : ''}</span>
            </div>
            <div className={styles.table}>
              <div className={styles.tableHeader}>
                <span>#</span>
                <span>Candidato</span>
                <span>Nível</span>
                <span>Score</span>
                <span>Status</span>
              </div>
              {cands.map((c, i) => (
                <div key={c.id} className={styles.tableRow}>
                  <span className={styles.rankPos}>{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}</span>
                  <div className={styles.candidatoCell}>
                    <div className={styles.avatar}>{c.nome.charAt(0)}</div>
                    <div>
                      <div className={styles.candidatoName}>{c.nome}</div>
                      <div className={styles.candidatoFormacao}>{c.formacao}</div>
                    </div>
                  </div>
                  <span className={styles.nivelTag}>{c.nivel}</span>
                  <div className={styles.scoreCell}>
                    <div className={styles.scoreBar}>
                      <div style={{ width: `${c.score}%`, background: scoreColor(c.score), height: '100%', borderRadius: 3 }} />
                    </div>
                    <span className={styles.scoreVal} style={{ color: scoreColor(c.score) }}>{c.score}</span>
                  </div>
                  <span className={styles.statusBadge} style={{ color: scoreColor(c.score), borderColor: scoreColor(c.score) + '44', background: scoreColor(c.score) + '15' }}>
                    {statusLabel[c.status]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
