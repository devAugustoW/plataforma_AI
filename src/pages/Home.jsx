import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const concepts = [
  {
    icon: '📋',
    title: 'ATS',
    subtitle: 'Applicant Tracking System',
    desc: 'Filtra currículos automaticamente por palavras-chave antes de chegar ao RH humano.',
  },
  {
    icon: '🧠',
    title: 'ML no RH',
    subtitle: 'Machine Learning',
    desc: 'IA aprende com contratações anteriores para prever o candidato ideal para cada vaga.',
  },
  {
    icon: '💬',
    title: 'Chatbot',
    subtitle: 'Recrutamento Digital',
    desc: 'Assistente virtual que conduz triagem inicial e entrevistas via conversa automática.',
  },
  {
    icon: '🧩',
    title: 'Perfil',
    subtitle: 'Análise Comportamental',
    desc: 'IA analisa respostas, tom de voz e linguagem para mapear o perfil comportamental.',
  },
  {
    icon: '⚖️',
    title: 'Viés',
    subtitle: 'Viés Algorítmico',
    desc: 'Quando a IA replica preconceitos humanos dos dados históricos de contratação.',
  },
];

const applications = [
  {
    num: '01',
    title: 'Triagem de Currículos',
    desc: 'IBM Watson e sistemas ATS filtram candidatos por habilidades técnicas (Python, React, SQL) antes de qualquer humano visualizar o perfil.',
    icon: '🔍',
  },
  {
    num: '02',
    title: 'Entrevistas por Vídeo com IA',
    desc: 'Plataformas como HireVue analisam expressão facial, tom de voz e vocabulário do candidato para gerar score automático.',
    icon: '🎥',
  },
  {
    num: '03',
    title: 'Matching de Vagas',
    desc: 'LinkedIn usa IA para sugerir candidatos e vagas compatíveis com base em histórico, skills e comportamento na plataforma.',
    icon: '🔗',
  },
  {
    num: '04',
    title: 'Dinâmicas Gamificadas',
    desc: 'Empresas como Unilever e grandes techs usam jogos com IA para avaliar raciocínio lógico e comportamento em grupo.',
    icon: '🎮',
  },
];

const tips = [
  {
    num: '1',
    title: 'Use palavras-chave técnicas no currículo',
    desc: 'ATS filtra por skills — sem as palavras certas, seu currículo nem chega ao RH.',
  },
  {
    num: '2',
    title: 'Otimize seu LinkedIn',
    desc: 'Algoritmos do LinkedIn aumentam sua visibilidade para recrutadores que buscam por habilidades.',
  },
  {
    num: '3',
    title: 'Prepare-se para chatbots',
    desc: 'Respostas objetivas e com exemplos práticos funcionam melhor com IAs entrevistadoras.',
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>FÓRUM ACADÊMICO — ADS · Faculdade Senac PE · 2026</div>
        <h1 className={styles.heroTitle}>
          IA em Processos<br />
          <span className={styles.gradient}>Seletivos e Dinâmicas</span><br />
          de Grupo
        </h1>
        <p className={styles.heroSub}>
          Como a inteligência artificial está transformando o recrutamento e seleção
        </p>
        <div className={styles.heroActions}>
          <Link to="/vagas" className={styles.btnPrimary}>Explorar Vagas</Link>
          <Link to="/triagem" className={styles.btnOutline}>Simular Triagem IA</Link>
        </div>
        <div className={styles.heroStat}>
          <div className={styles.statBox}>
            <span className={styles.statNum}>70%</span>
            <span className={styles.statLabel}>das grandes empresas já usam IA no recrutamento</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNum}>5x</span>
            <span className={styles.statLabel}>mais rápido com triagem automatizada por IA</span>
          </div>
          <div className={styles.statBox}>
            <span className={styles.statNum}>100%</span>
            <span className={styles.statLabel}>dos profissionais de TI são recrutados online</span>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.introGrid}>
            <div>
              <span className={styles.tag}>01 INTRODUÇÃO AO TEMA</span>
              <h2 className={styles.sectionTitle}>O cenário mudou</h2>
              <p className={styles.introText}>
                Empresas recebem centenas de currículos por vaga e precisam de agilidade para triagem e seleção.
                A Inteligência Artificial entrou para automatizar etapas, reduzir vieses humanos e tornar o processo
                mais eficiente — mas também traz novos desafios éticos.
              </p>
              <div className={styles.callout}>
                💡 <strong>Você já foi triado por uma IA sem saber?</strong>
              </div>
              <p className={styles.introText}>
                Nosso objetivo: mostrar como a IA atua em processos seletivos, seus impactos práticos e o que isso
                significa para quem entra no mercado de TI.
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

      {/* Concepts */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.container}>
          <span className={styles.tag}>02 CONCEITOS-CHAVE</span>
          <h2 className={styles.sectionTitle}>Princípios fundamentais</h2>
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

      {/* Applications */}
      <section className={styles.section}>
        <div className={styles.container}>
          <span className={styles.tag}>03 APLICAÇÕES PRÁTICAS</span>
          <h2 className={styles.sectionTitle}>IA na gestão de empresas de TI</h2>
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

      {/* Criticisms */}
      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.container}>
          <span className={styles.tag}>04 CRÍTICAS E LIMITAÇÕES</span>
          <h2 className={styles.sectionTitle}>O outro lado da moeda</h2>
          <div className={styles.caseBox}>
            <span className={styles.caseWarning}>⚠️ CASO REAL — AMAZON</span>
            <p className={styles.caseText}>
              A Amazon criou um sistema de triagem por IA que passou a discriminar mulheres porque aprendeu com
              um histórico de contratações majoritariamente masculino. O sistema foi desativado após causar grande repercussão.
            </p>
          </div>
          <div className={styles.criticsGrid}>
            <div className={styles.criticCard}>
              <span className={styles.criticIcon}>🤖</span>
              <h3>Falta de Humanização</h3>
              <p>A IA não capta superações pessoais, contexto de vida ou potencial não comprovado em papel.</p>
            </div>
            <div className={styles.criticCard}>
              <span className={styles.criticIcon}>🌐</span>
              <h3>Exclusão Digital</h3>
              <p>Candidatos sem acesso a tecnologia ficam em desvantagem nas plataformas digitais.</p>
            </div>
            <div className={styles.criticCard}>
              <span className={styles.criticIcon}>🔒</span>
              <h3>Privacidade de Dados</h3>
              <p>Quem garante o que as empresas fazem com dados coletados em entrevistas por IA?</p>
            </div>
            <div className={styles.criticCard}>
              <span className={styles.criticIcon}>⚖️</span>
              <h3>Dependência Excessiva</h3>
              <p>Gestores podem perder a capacidade de julgamento humano ao confiar 100% na IA.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className={styles.section}>
        <div className={styles.container}>
          <span className={styles.tag}>05 PARA QUEM ESTÁ EM ADS</span>
          <h2 className={styles.sectionTitle}>Conexão com o mundo do trabalho</h2>
          <p className={styles.tipsIntro}>
            A chance de trabalhar diretamente com ferramentas de IA no RH é altíssima — como dev, analista ou consultor.
            Entender como a IA te avalia te dá vantagem competitiva no mercado.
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
            <h2 className={styles.ctaTitle}>🚀 RecrutaAI — Simulador de Processo Seletivo</h2>
            <p className={styles.ctaDesc}>
              O app simula todas as etapas de um processo seletivo real, permitindo que recrutadores cadastrem vagas
              e candidatos, e a IA realize triagem automática com pontuação de compatibilidade.
            </p>
            <div className={styles.steps}>
              {['Cadastro de Vaga', 'Cadastro do Candidato', 'Triagem por IA', 'Simulação de Dinâmica', 'Painel do Recrutador'].map((s, i) => (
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
        <p>TIME: Rafael Barbosa, Pedro Lucas, Israel Soares, Hugo Pires, Zaion e Augusto</p>
        <p>Faculdade Senac PE · Análise e Desenvolvimento de Sistemas · 2026</p>
      </footer>
    </div>
  );
}
