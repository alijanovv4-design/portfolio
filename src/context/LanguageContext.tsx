import React, { createContext, useState, useContext } from 'react';

const translations = {
  ru: {
    nav: { main: 'Главная', about: 'О себе', skills: 'Навыки', projects: 'Проекты', contact: 'Контакты' },
    // Поменяли приветствие на Абдуазим
    hero: { title: 'Привет, я Абдуазим', subtitle: 'Frontend Разработчик', button: 'Смотреть работы' },
    about: { title: 'Обо мне', text: 'Я увлеченный Frontend-разработчик. Создаю адаптивные, быстрые и современные веб-приложения с упором на чистый код и классный UX/UI.' },
    skills: { title: 'Мои Навыки' },
    projects: { title: 'Проекты из GitHub', view: 'Код на GitHub' },
    contact: { title: 'Контакты', name: 'Имя', message: 'Сообщение', send: 'Отправить' }
  },
  en: {
    nav: { main: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
    // Поменяли приветствие на Abduazim
    hero: { title: "Hi, I'm Abduazim", subtitle: 'Frontend Developer', button: 'View Projects' },
    about: { title: 'About Me', text: 'I am a passionate Frontend Developer. I build responsive, fast, and modern web applications with a focus on clean code and great UX/UI.' },
    skills: { title: 'My Skills' },
    projects: { title: 'GitHub Projects', view: 'View on GitHub' },
    contact: { title: 'Contact Me', name: 'Name', message: 'Message', send: 'Send' }
  }
};

const LanguageContext = createContext<any>(null);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<'ru' | 'en'>('ru');
  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);