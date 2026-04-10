import { useState } from 'react';
import { useApp } from '../context/AppContext';
import styles from './Vagas.module.css';

const SKILLS_OPTIONS = [
  'React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'Java', 'C#', 'PHP',
  'SQL', 'PostgreSQL', 'MongoDB', 'Docker', 'Kubernetes', 'AWS', 'Git',
  'TypeScript', 'TensorFlow', 'PyTorch', 'Power BI', 'Excel',
];

const NIVEL_OPTIONS = ['Estagiário', 'Júnior', 'Pleno', 'Sênior'];

const INITIAL_FORM = {
  cargo: '', nivel: 'Júnior', skills: [], descricao: '', empresa: '', local: '', salario: '',
};

export default function Vagas() {
  const { vagas, addVaga } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [search, setSearch] = useState('');

  const toggleSkill = (skill) => {
    setForm((f) => ({
      ...f,
      skills: f.skills.includes(skill) ? f.skills.filter((s) => s !== skill) : [...f.skills, skill],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.cargo || !form.empresa || form.skills.length === 0) return;
    addVaga(form);
    setForm(INITIAL_FORM);
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setShowForm(false); }, 2000);
  };

  const filtered = vagas.filter((v) =>
    v.cargo.toLowerCase().includes(search.toLowerCase()) ||
    v.empresa.toLowerCase().includes(search.toLowerCase()) ||
    v.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Vagas Disponíveis</h1>
            <p className={styles.sub}>{vagas.length} vaga{vagas.length !== 1 ? 's' : ''} cadastrada{vagas.length !== 1 ? 's' : ''}</p>
          </div>
          <button className={styles.btnAdd} onClick={() => setShowForm((v) => !v)}>
            {showForm ? '✕ Fechar' : '+ Nova Vaga'}
          </button>
        </div>

        {showForm && (
          <form className={styles.form} onSubmit={handleSubmit}>
            <h2 className={styles.formTitle}>Cadastrar Nova Vaga</h2>
            {submitted && <div className={styles.success}>✅ Vaga cadastrada com sucesso!</div>}
            <div className={styles.formGrid}>
              <div className={styles.field}>
                <label>Cargo *</label>
                <input value={form.cargo} onChange={(e) => setForm({ ...form, cargo: e.target.value })} placeholder="Ex: Desenvolvedor React" required />
              </div>
              <div className={styles.field}>
                <label>Empresa *</label>
                <input value={form.empresa} onChange={(e) => setForm({ ...form, empresa: e.target.value })} placeholder="Ex: TechCorp Brasil" required />
              </div>
              <div className={styles.field}>
                <label>Nível</label>
                <select value={form.nivel} onChange={(e) => setForm({ ...form, nivel: e.target.value })}>
                  {NIVEL_OPTIONS.map((n) => <option key={n}>{n}</option>)}
                </select>
              </div>
              <div className={styles.field}>
                <label>Local</label>
                <input value={form.local} onChange={(e) => setForm({ ...form, local: e.target.value })} placeholder="Ex: Recife, PE (Híbrido)" />
              </div>
              <div className={styles.field}>
                <label>Faixa Salarial</label>
                <input value={form.salario} onChange={(e) => setForm({ ...form, salario: e.target.value })} placeholder="Ex: R$ 6.000 – 10.000" />
              </div>
            </div>
            <div className={styles.field}>
              <label>Descrição</label>
              <textarea value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} placeholder="Descreva a vaga..." rows={3} />
            </div>
            <div className={styles.field}>
              <label>Skills Requeridas * <span className={styles.hint}>({form.skills.length} selecionadas)</span></label>
              <div className={styles.skillsGrid}>
                {SKILLS_OPTIONS.map((s) => (
                  <button type="button" key={s} className={`${styles.skillBtn} ${form.skills.includes(s) ? styles.skillActive : ''}`} onClick={() => toggleSkill(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" className={styles.btnSubmit}>Cadastrar Vaga</button>
          </form>
        )}

        <div className={styles.searchRow}>
          <input
            className={styles.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍  Buscar por cargo, empresa ou skill..."
          />
        </div>

        <div className={styles.vagasGrid}>
          {filtered.map((v) => (
            <div key={v.id} className={styles.vagaCard}>
              <div className={styles.vagaHeader}>
                <div>
                  <h3 className={styles.vagaCargo}>{v.cargo}</h3>
                  <span className={styles.vagaEmpresa}>{v.empresa}</span>
                </div>
                <span className={`${styles.nivelBadge} ${styles[v.nivel?.toLowerCase()]}`}>{v.nivel}</span>
              </div>
              <p className={styles.vagaDesc}>{v.descricao}</p>
              <div className={styles.vagaMeta}>
                {v.local && <span>📍 {v.local}</span>}
                {v.salario && <span>💰 {v.salario}</span>}
              </div>
              <div className={styles.skills}>
                {v.skills.map((s) => <span key={s} className={styles.skillTag}>{s}</span>)}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className={styles.empty}>Nenhuma vaga encontrada para "{search}"</div>
          )}
        </div>
      </div>
    </div>
  );
}
