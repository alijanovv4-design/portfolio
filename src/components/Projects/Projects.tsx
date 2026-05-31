import { useEffect, useState } from 'react';
import { useLang } from '../../context/LanguageContext';
import styles from './Projects.module.scss';

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string;
}

export const Projects = () => {
  const { t } = useLang();
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Вставлен твой точный URL: alijanovv4
    fetch('https://api.github.com/users/alijanovv4/repos')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          // Показываем все репозитории, убираем фильтр форков для надежности
          setRepos(data);
        } else {
          console.error('API вернул ошибку:', data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Ошибка при получении проектов:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="projects" className={styles.projects}>
      <h2>{t.projects.title}</h2>
      {loading ? (
        <div className={styles.loader}>Загрузка проектов...</div>
      ) : repos.length === 0 ? (
        <div className={styles.loader} style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>
          Репозитории не найдены.
        </div>
      ) : (
        <div className={styles.grid}>
          {repos.map((repo) => (
            <div key={repo.id} className={styles.card}>
              <div className={styles.cardImg}></div>
              <div className={styles.info}>
                <h3>{repo.name}</h3>
                <p>{repo.description || 'У этого проекта пока нет описания на GitHub.'}</p>
                <div className={styles.meta}>
                  <span className={styles.lang}>{repo.language || 'Web'}</span>
                  <a href={repo.html_url} target="_blank" rel="noreferrer">{t.projects.view} →</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};