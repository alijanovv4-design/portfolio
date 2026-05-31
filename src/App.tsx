import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLang } from './context/LanguageContext';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Skills } from './components/Skills/Skills';
import { Projects } from './components/Projects/Projects';
import './styles/main.scss';

// Встраиваем секцию контактов прямо сюда, чтобы Vite не ругался на пути!
const ContactSection = () => {
  const { t } = useLang();
  return (
    <section id="contact" style={{ padding: '100px 2rem', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>{t.contact.title}</h2>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }} onSubmit={(e) => e.preventDefault()}>
        <input style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid var(--card-border)', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }} type="text" placeholder={t.contact.name} required />
        <input style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid var(--card-border)', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none' }} type="email" placeholder="Email" required />
        <textarea style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid var(--card-border)', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', outline: 'none', fontFamily: 'inherit' }} placeholder={t.contact.message} rows={5} required></textarea>
        <button style={{ padding: '1rem', backgroundColor: 'var(--accent)', color: 'white', border: 'none', fontWeight: '600', borderRadius: '10px', cursor: 'pointer' }} type="submit">{t.contact.send}</button>
      </form>
    </section>
  );
};

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Header />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ContactSection />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;