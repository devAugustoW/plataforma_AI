import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const concepts = [
  {
    icon: '🔍',
    title: 'Triagem Inteligente',
    subtitle: 'Análise automatizada',
    desc: 'Nossa IA analisa currículos e compara competências com os requisitos da vaga em segundos.',
  },
  {
    icon: '🎯',
    title: 'Matching de Perfis',
    subtitle: 'Compatibilidade precisa',
    desc: 'Algoritmo que cruza habilidades, experiência e nível profissional para encontrar o candidato ideal.',
  },
  {
    icon: '📊',
    title: 'Painel em Tempo Real',
    subtitle: 'Visão completa do processo',
    desc: 'Acompanhe rankings, scores e o pipeline de seleção em um painel centralizado e intuitivo.',
  },
  {
    icon: '🧩',
    title: 'Dinâmicas com IA',
    subtitle: 'Avaliação comportamental',
    desc: 'Simulações de cases reais com feedback automático sobre comunicação, liderança e tomada de decisão.',
  },
  {
    icon: '🛡️',
    title: 'Ética e Transparência',
    subtitle: 'IA responsável',
    desc: 'Comprometidos com processos justos, sem viés algorítmico e com total transparência nos critérios.',
  },
];

const applications = [
  {
    num: '01',
    title: 'Cadastre sua Vaga',
    desc: 'Defina o cargo, as skills necessárias, o nível de experiência e os detalhes da oportunidade em poucos cliques.',
    icon: '📋',
  },
  {
    num: '02',
    title: 'Receba Candidatos',
    desc: 'Candidatos se inscrevem informando suas competências, formação e experiência profissional.',
    icon: '👥',
  },
  {
    num: '03',
    title: 'Triagem Automática',
    desc: 'A IA calcula o score de compatibilidade entre cada candidato e a vaga, gerando um ranking objetivo.',
    icon: '🤖',
  },
  {
    num: '04',
    title: 'Acompanhe pelo Painel',
    desc: 'Visualize aprovados, reprovados e candidatos em análise com métricas claras para tomar a melhor decisão.',
    icon: '📊',
  },
];

const tips = [
  {
    num: '1',
    title: 'Processos mais rápidos e objetivos',
    desc: 'Reduza o tempo de triagem de dias para minutos, sem perder a qualidade na seleção dos candidatos.',
  },
  {
    num: '2',
    title: 'Decisões baseadas em dados',
    desc: 'Scores de compatibilidade e rankings eliminam achismos e trazem transparência para cada etapa.',
  },
  {
    num: '3',
    title: 'Experiência justa para o candidato',
    desc: 'Critérios claros e padronizados garantem que todo candidato seja avaliado pelas mesmas competências.',
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Recrutamento<br />
          <span className={styles.gradient}>inteligente</span> para quem<br />
          valoriza pessoas
        </h1>
        <p className={styles.heroSub}>
          A RecrutaAI conecta empresas e talentos com triagem automatizada, matching de competências e um processo seletivo mais ágil, justo e transparente.
        </p>
        <div className={styles.heroActions}>
          <Link to="/vagas" className={styles.btnPrimary}>Explorar Vagas</Link>
          <Link to="/triagem" className={styles.btnOutline}>Iniciar Triagem</Link>
        </div>
        <div className={styles.heroStat}>
          <div className={styles.statBox}>
            <span className={styles.statNum}>IA</span>
            <span className={styles.statLabel}>triagem automatizada com score de compatibilidade</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNum}>5x</span>
            <span className={styles.statLabel}>mais rápido do que processos manuais de seleção</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNum}>100%</span>
            <span className={styles.statLabel}>transparente nos critérios de avaliação</span>
          </div>
        </div>
      </section>

      {/* Quem Somos */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div>
              <span className={styles.tag}>SOBRE NÓS</span>
              <h2 className={styles.sectionTitle}>Quem somos</h2>
              <p className={styles.introText}>
                A RecrutaAI é uma plataforma de recrutamento e seleção que utiliza inteligência artificial
                para tornar processos seletivos mais eficientes, justos e acessíveis — tanto para empresas
                quanto para candidatos.
              </p>
              <div className={styles.callout}>
                💡 <strong>Nossa missão: conectar talentos às oportunidades certas com tecnologia e transparência.</strong>
              </div>
              <p className={styles.introText}>
                Acreditamos que a tecnologia deve servir às pessoas. Por isso, combinamos automação inteligente
                com critérios claros e auditáveis, garantindo que cada candidato seja avaliado de forma justa
                e que recrutadores tomem decisões baseadas em dados concretos.
              </p>
            </div>
            <div className={styles.introVisual}>
              <div className={styles.floatingCard}>
                <span className={styles.fcIcon}>🤖</span>
                <span className={styles.fcTitle}>IA Ativa</span>
                <span className={styles.fcSub}>Analisando 847 currículos...</span>
                <div className={styles.fcBar}><div className={styles.fcBarFill} style={{width:'72%'}} /></div>
                <span className={styles.fcPct}>72% concluído</span>
              </div>
              <div className={`${styles.floatingCard} ${styles.fcSmall}`}>
                <span className={styles.fcIcon}>✅</span>
                <span className={styles.fcTitle}>63 aprovados</span>
              </div>
              <div className={`${styles.floatingCard} ${styles.fcSmallRight}`}>
                <span className={styles.fcIcon}>⏱️</span>
                <span className={styles.fcTitle}>Tempo economizado: 14h</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.container}>
          <span className={styles.tag}>DIFERENCIAIS</span>
          <h2 className={styles.sectionTitle}>Por que a RecrutaAI é diferente</h2>
          <div className={styles.conceptsGrid}>
            {concepts.map((c) => (
              <div key={c.title} className={styles.conceptCard}>
                <span className={styles.conceptIcon}>{c.icon}</span>
                <h3 className={styles.conceptTitle}>{c.title}</h3>
                <span className={styles.conceptSub}>{c.subtitle}</span>
                <p className={styles.conceptDesc}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className={styles.section}>
        <div className={styles.container}>
          <span className={styles.tag}>COMO FUNCIONA</span>
          <h2 className={styles.sectionTitle}>Seu processo seletivo em 4 etapas</h2>
          <div className={styles.appGrid}>
            {applications.map((a) => (
              <div key={a.num} className={styles.appCard}>
                <div className={styles.appHeader}>
                  <span className={styles.appNum}>{a.num}</span>
                  <span className={styles.appIcon}>{a.icon}</span>
                </div>
                <h3 className={styles.appTitle}>{a.title}</h3>
                <p className={styles.appDesc}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nosso Compromisso */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.container}>
          <span className={styles.tag}>NOSSO COMPROMISSO</span>
          <h2 className={styles.sectionTitle}>Tecnologia com responsabilidade</h2>
          <div className={styles.criticsGrid}>
            <div className={styles.criticCard}>
              <span className={styles.criticIcon}>🤖</span>
              <h3>IA Responsável</h3>
              <p>Nossos algoritmos são auditáveis e projetados para evitar vieses discriminatórios nas avaliações.</p>
            </div>
            <div className={styles.criticCard}>
              <span className={styles.criticIcon}>🌐</span>
              <h3>Inclusão Digital</h3>
              <p>Interface acessível e intuitiva para que qualquer candidato participe do processo sem barreiras.</p>
            </div>
            <div className={styles.criticCard}>
              <span className={styles.criticIcon}>🔒</span>
              <h3>Proteção de Dados</h3>
              <p>Seus dados são tratados com total segurança e utilizados exclusivamente para o processo seletivo.</p>
            </div>
            <div className={styles.criticCard}>
              <span className={styles.criticIcon}>⚖️</span>
              <h3>Decisão Humana Final</h3>
              <p>A IA apoia e agiliza, mas a palavra final é sempre do recrutador — tecnologia a serviço das pessoas.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Por que a RecrutaAI */}
      <section className={styles.section}>
        <div className={styles.container}>
          <span className={styles.tag}>VANTAGENS</span>
          <h2 className={styles.sectionTitle}>Por que escolher a RecrutaAI</h2>
          <p className={styles.tipsIntro}>
            Seja você recrutador ou candidato, nossa plataforma foi pensada para tornar cada etapa do processo seletivo mais clara, rápida e justa.
          </p>
          <div className={styles.tipsGrid}>
            {tips.map((t) => (
              <div key={t.num} className={styles.tipCard}>
                <div className={styles.tipNum}>{t.num}</div>
                <div>
                  <h3 className={styles.tipTitle}>{t.title}</h3>
                  <p className={styles.tipDesc}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <h2 className={styles.ctaTitle}>Comece agora com a RecrutaAI</h2>
            <p className={styles.ctaDesc}>
              Cadastre vagas, receba candidatos e deixe a IA cuidar da triagem. Acompanhe todo o processo
              seletivo em um painel completo com scores, rankings e status em tempo real.
            </p>
            <div className={styles.steps}>
              {['Cadastro de Vaga', 'Inscrição do Candidato', 'Triagem por IA', 'Dinâmica Comportamental', 'Painel do Recrutador'].map((s, i) => (
                <div key={s} className={styles.step}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <span className={styles.stepLabel}>{s}</span>
                </div>
              ))}
            </div>
            <div className={styles.ctaActions}>
              <Link to="/vagas" className={styles.btnPrimary}>Começar agora</Link>
              <Link to="/painel" className={styles.btnOutline}>Ver painel</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>RecrutaAI &middot; Recrutamento inteligente</p>
        <p>&copy; 2026 RecrutaAI. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
