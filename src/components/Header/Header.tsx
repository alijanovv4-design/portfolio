import { useLang } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Globe } from 'lucide-react';
import styles from './Header.module.scss';

export const Header = () => {
  const { t, lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={styles.header}>
      {/* Теперь здесь твое имя большими буквами */}
      <div className={styles.logo}>ABDUAZIM.DEV</div>
      <nav>
        <ul className={styles.navList}>
          <li><a href="#main">{t.nav.main}</a></li>
          <li><a href="#about">{t.nav.about}</a></li>
          <li><a href="#skills">{t.nav.skills}</a></li>
          <li><a href="#projects">{t.nav.projects}</a></li>
          <li><a href="#contact">{t.nav.contact}</a></li>
        </ul>
      </nav>
      <div className={styles.controls}>
        <button onClick={() => setLang(lang === 'ru' ? 'en' : 'ru')} className={styles.iconBtn}>
          <Globe size={20} />
          <span>{lang.toUpperCase()}</span>
        </button>
        <button onClick={toggleTheme} className={styles.iconBtn}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </header>
  );
};
export default Header;