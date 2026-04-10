import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo}>
          <span className={styles.logoIcon}>🤖</span>
          <span>Recruta<span className={styles.ai}>AI</span></span>
        </NavLink>
        <div className={styles.links}>
          <NavLink to="/" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link} end>
            Início
          </NavLink>
          <NavLink to="/vagas" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
            Vagas
          </NavLink>
          <NavLink to="/candidatos" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
            Candidatos
          </NavLink>
          <NavLink to="/triagem" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
            Triagem IA
          </NavLink>
          <NavLink to="/painel" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>
            Painel
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
