import { useLang } from '../../context/LanguageContext';
import styles from './About.module.scss';
// Импортируем твое сохраненное фото
import myPhoto from '../../assets/me.jpg';

export const About = () => {
  const { t } = useLang();

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={styles.avatarZone}>
          {/* Отображаем фото */}
          <img src={myPhoto} alt="Abduazim" />
        </div>
        <div className={styles.textZone}>
          <h2>{t.about.title}</h2>
          <p>{t.about.text}</p>
        </div>
      </div>
    </section>
  );
};