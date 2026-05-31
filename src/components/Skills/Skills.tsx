import { useLang } from '../../context/LanguageContext';
import styles from './Skills.module.scss';
 

const SKILLS_DATA = ['TypeScript', 'JavaScript', 'React', 'HTML5 / CSS3', 'SASS / SCSS', 'Three.js', 'Git / GitHub', 'REST API'];

export const Skills = () => {
  const { t } = useLang();

  return (
    <section id="skills" className={styles.skills}>
      <h2>{t.skills.title}</h2>
      <div className={styles.grid}>
        {SKILLS_DATA.map((skill, index) => (
          <div key={index} className={styles.skillCard}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills ;