import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [vagas, setVagas] = useState([
    {
      id: 1,
      cargo: 'Desenvolvedor Full Stack',
      nivel: 'Pleno',
      skills: ['React', 'Node.js', 'SQL', 'Git'],
      descricao: 'Buscamos desenvolvedor para atuar em projetos web modernos com React e Node.js.',
      empresa: 'TechCorp Brasil',
      local: 'Recife, PE (Híbrido)',
      salario: 'R$ 8.000 – 12.000',
    },
    {
      id: 2,
      cargo: 'Analista de Dados',
      nivel: 'Júnior',
      skills: ['Python', 'SQL', 'Power BI', 'Excel'],
      descricao: 'Vaga para analista de dados focado em BI e geração de relatórios gerenciais.',
      empresa: 'DataInsight PE',
      local: 'Recife, PE (Presencial)',
      salario: 'R$ 4.000 – 6.000',
    },
    {
      id: 3,
      cargo: 'Engenheiro de Machine Learning',
      nivel: 'Sênior',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Docker', 'AWS'],
      descricao: 'Profissional experiente para desenvolver e implantar modelos de IA em produção.',
      empresa: 'AI Labs',
      local: 'Remoto',
      salario: 'R$ 18.000 – 25.000',
    },
  ]);

  const [candidatos, setCandidatos] = useState([
    {
      id: 1,
      nome: 'Maria Silva',
      email: 'maria@email.com',
      formacao: 'Análise e Desenvolvimento de Sistemas',
      nivel: 'Pleno',
      skills: ['React', 'Node.js', 'SQL', 'Python', 'Git'],
      experiencia: '3 anos em desenvolvimento web',
      linkedin: 'linkedin.com/in/mariasilva',
      score: null,
      vagaId: null,
      status: 'pendente',
    },
    {
      id: 2,
      nome: 'João Pereira',
      email: 'joao@email.com',
      formacao: 'Ciência da Computação',
      nivel: 'Júnior',
      skills: ['Python', 'SQL', 'Excel', 'Power BI'],
      experiencia: '1 ano em análise de dados',
      linkedin: 'linkedin.com/in/joaopereira',
      score: null,
      vagaId: null,
      status: 'pendente',
    },
    {
      id: 3,
      nome: 'Ana Costa',
      email: 'ana@email.com',
      formacao: 'Engenharia de Computação',
      nivel: 'Sênior',
      skills: ['Python', 'TensorFlow', 'PyTorch', 'Docker', 'AWS', 'SQL'],
      experiencia: '6 anos em machine learning e IA',
      linkedin: 'linkedin.com/in/anacosta',
      score: null,
      vagaId: null,
      status: 'pendente',
    },
  ]);

  const addVaga = (vaga) => {
    setVagas((prev) => [...prev, { ...vaga, id: Date.now() }]);
  };

  const addCandidato = (candidato) => {
    setCandidatos((prev) => [...prev, { ...candidato, id: Date.now(), score: null, vagaId: null, status: 'pendente' }]);
  };

  const calcularScore = (candidatoId, vagaId) => {
    const candidato = candidatos.find((c) => c.id === candidatoId);
    const vaga = vagas.find((v) => v.id === vagaId);
    if (!candidato || !vaga) return 0;

    const skillsMatch = candidato.skills.filter((s) =>
      vaga.skills.map((vs) => vs.toLowerCase()).includes(s.toLowerCase())
    ).length;
    const totalSkills = vaga.skills.length;
    const skillScore = Math.round((skillsMatch / totalSkills) * 70);

    const niveis = ['Estagiário', 'Júnior', 'Pleno', 'Sênior'];
    const nivelCandidato = niveis.indexOf(candidato.nivel);
    const nivelVaga = niveis.indexOf(vaga.nivel);
    const nivelScore = nivelCandidato >= nivelVaga ? 30 : Math.max(0, 30 - (nivelVaga - nivelCandidato) * 10);

    return Math.min(100, skillScore + nivelScore);
  };

  const triarCandidato = (candidatoId, vagaId) => {
    const score = calcularScore(candidatoId, vagaId);
    const status = score >= 70 ? 'aprovado' : score >= 40 ? 'em_analise' : 'reprovado';
    setCandidatos((prev) =>
      prev.map((c) => (c.id === candidatoId ? { ...c, score, vagaId, status } : c))
    );
    return score;
  };

  return (
    <AppContext.Provider value={{ vagas, candidatos, addVaga, addCandidato, triarCandidato, calcularScore }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
