import { useLang } from '../../context/LanguageContext';
import { Background3D } from './Background3D';
import styles from './Hero.module.scss';

export const Hero = () => {
  const { t } = useLang();

  return (
    <section id="main" className={styles.hero}>
      <Background3D />
      <div className={styles.content}>
        <h1>{t.hero.title}</h1>
        <p>{t.hero.subtitle}</p>
        <a href="#projects" className={styles.btn}>{t.hero.button}</a>
      </div>
    </section>
  );
};

export default Hero;