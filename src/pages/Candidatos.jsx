import { useState } from 'react';
import { useApp } from '../context/AppContext';
import styles from './Candidatos.module.css';

const SKILLS_OPTIONS = [
  'React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'Java', 'C#', 'PHP',
  'SQL', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS', 'Git',
  'TypeScript', 'TensorFlow', 'PyTorch', 'Power BI', 'Excel',
];

const NIVEL_OPTIONS = ['Estagiário', 'Júnior', 'Pleno', 'Sênior'];

const INITIAL_FORM = {
  nome: '', email: '', formacao: '', nivel: 'Júnior', skills: [], experiencia: '', linkedin: '',
};

const STATUS_LABEL = {
  pendente: { label: 'Pendente', color: '#8892B0' },
  aprovado: { label: 'Aprovado', color: '#48BB78' },
  em_analise: { label: 'Em Análise', color: '#F6AD55' },
  reprovado: { label: 'Reprovado', color: '#FC8181' },
};

export default function Candidatos() {
  const { candidatos, addCandidato } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('todos');

  const toggleSkill = (skill) => {
    setForm((f) => ({
      ...f,
      skills: f.skills.includes(skill) ? f.skills.filter((s) => s !== skill) : [...f.skills, skill],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nome || !form.email || form.skills.length === 0) return;
    addCandidato(form);
    setForm(INITIAL_FORM);
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setShowForm(false); }, 2000);
  };

  const filtered = candidatos.filter((c) => {
    const matchSearch = c.nome.toLowerCase().includes(search.toLowerCase()) ||
      c.formacao?.toLowerCase().includes(search.toLowerCase()) ||
      c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = filterStatus === 'todos' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Candidatos</h1>
            <p className={styles.sub}>{candidatos.length} candidato{candidatos.length !== 1 ? 's' : ''} cadastrado{candidatos.length !== 1 ? 's' : ''}</p>
          </div>
          <button className={styles.btnAdd} onClick={() => setShowForm((v) => !v)}>
            {showForm ? '✕ Fechar' : '+ Novo Candidato'}
          </button>
        </div>

        {showForm && (
          <form className={styles.form} onSubmit={handleSubmit}>
            <h2 className={styles.formTitle}>Cadastrar Candidato</h2>
            {submitted && <div className={styles.success}>✅ Candidato cadastrado com sucesso!</div>}
            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label>Nome Completo *</label>
                <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} placeholder="Ex: João da Silva" required />
              </div>
              <div className={styles.field}>
                <label>E-mail *</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="joao@email.com" required />
              </div>
              <div className={styles.field}>
                <label>Formação</label>
                <input value={form.formacao} onChange={(e) => setForm({ ...form, formacao: e.target.value })} placeholder="Ex: Análise e Desenvolvimento de Sistemas" />
              </div>
              <div className={styles.field}>
                <label>Nível</label>
                <select value={form.nivel} onChange={(e) => setForm({ ...form, nivel: e.target.value })}>
                  {NIVEL_OPTIONS.map((n) => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className={styles.field}>
                <label>LinkedIn</label>
                <input value={form.linkedin} onChange={(e) => setForm({ ...form, linkedin: e.target.value })} placeholder="linkedin.com/in/seuperfil" />
              </div>
            </div>
            <div className={styles.field}>
              <label>Experiência Profissional</label>
              <textarea value={form.experiencia} onChange={(e) => setForm({ ...form, experiencia: e.target.value })} placeholder="Descreva sua experiência..." rows={3} />
            </div>
            <div className={styles.field}>
              <label>Skills *  <span className={styles.hint}>({form.skills.length} selecionadas)</span></label>
              <div className={styles.skillsGrid}>
                {SKILLS_OPTIONS.map((s) => (
                  <button type="button" key={s} className={`${styles.skillBtn} ${form.skills.includes(s) ? styles.skillActive : ''}`} onClick={() => toggleSkill(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" className={styles.btnSubmit}>Cadastrar Candidato</button>
          </form>
        )}

        <div className={styles.filters}>
          <input
            className={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍  Buscar candidato..."
          />
          <div className={styles.statusFilter}>
            {['todos', 'pendente', 'aprovado', 'em_analise', 'reprovado'].map((s) => (
              <button key={s} className={`${styles.filterBtn} ${filterStatus === s ? styles.filterActive : ''}`} onClick={() => setFilterStatus(s)}>
                {s === 'todos' ? 'Todos' : STATUS_LABEL[s]?.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.candidatosGrid}>
          {filtered.map((c) => {
            const st = STATUS_LABEL[c.status] || STATUS_LABEL.pendente;
            return (
              <div key={c.id} className={styles.candidatoCard}>
                <div className={styles.cardTop}>
                  <div className={styles.avatar}>{c.nome.charAt(0).toUpperCase()}</div>
                  <div className={styles.cardInfo}>
                    <h3 className={styles.cardName}>{c.nome}</h3>
                    <span className={styles.cardFormacao}>{c.formacao || 'Formação não informada'}</span>
                    <div className={styles.cardMeta}>
                      <span className={styles.nivelTag}>{c.nivel}</span>
                      <span className={styles.statusTag} style={{ color: st.color, borderColor: st.color + '44', backgroundColor: st.color + '15' }}>
                        {st.label}
                      </span>
                    </div>
                  </div>
                  {c.score !== null && (
                    <div className={styles.scoreCircle} style={{ background: c.score >= 70 ? 'rgba(72,187,120,0.15)' : c.score >= 40 ? 'rgba(246,173,85,0.15)' : 'rgba(252,129,129,0.15)', borderColor: c.score >= 70 ? '#48BB78' : c.score >= 40 ? '#F6AD55' : '#FC8181', color: c.score >= 70 ? '#48BB78' : c.score >= 40 ? '#F6AD55' : '#FC8181' }}>
                      <span className={styles.scoreNum}>{c.score}</span>
                      <span className={styles.scorePct}>pts</span>
                    </div>
                  )}
                </div>
                {c.experiencia && (
                  <p className={styles.cardExp}>{c.experiencia}</p>
                )}
                <div className={styles.skills}>
                  {c.skills.map((s) => <span key={s} className={styles.skillTag}>{s}</span>)}
                </div>
                {c.linkedin && (
                  <span className={styles.linkedin}>🔗 {c.linkedin}</span>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className={styles.empty}>Nenhum candidato encontrado.</div>
          )}
        </div>
      </div>
    </div>
  );
}
