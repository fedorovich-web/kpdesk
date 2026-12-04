import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { designAssets } from '../design-assets';
import { MobileNavigation } from './MobileNavigation';
import { hasActivePublicSession } from '../public-session';

export function PublicHeader() {
  const [authenticated, setAuthenticated] = useState(false);
  useEffect(() => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (['/', '/index.html', '/privacy', '/terms'].includes(path)) return;
    let active = true;
    void hasActivePublicSession().then(value => { if (active) setAuthenticated(value); });
    return () => { active = false; };
  }, []);
  return <header className="public-header">
    <a className="public-logo" href="/" aria-label="KPDesk — главная">
      <img src={designAssets.logo} alt="KPDesk" width={203} height={52}/>
    </a>
    <nav className="public-nav" aria-label="Основная навигация">
      <a href="/features" aria-current={window.location.pathname === '/features' ? 'page' : undefined}>Возможности</a>
      <a href="/how-it-works" aria-current={window.location.pathname === '/how-it-works' ? 'page' : undefined}>Как это работает</a>
      <a href="/integrations" aria-current={window.location.pathname === '/integrations' ? 'page' : undefined}>Прайсы и данные</a>
      <a href="/pricing" aria-current={window.location.pathname === '/pricing' ? 'page' : undefined}>Тарифы</a>
      <a href="/faq" aria-current={window.location.pathname === '/faq' ? 'page' : undefined}>Вопросы и ответы</a>
    </nav>
    <div className="public-header-actions">
      <a className="button button-white" href={authenticated ? "/app" : "/auth/login"}>
        {authenticated ? "Личный кабинет" : "Войти"}</a>
      <a className="button button-primary public-header-cta" href="/app">
        Создать КП <ArrowRight size={18} aria-hidden="true"/>
      </a>
    </div>
    <MobileNavigation links={[
      { href: '/features', label: 'Возможности', current: window.location.pathname === '/features' },
      { href: '/how-it-works', label: 'Как это работает', current: window.location.pathname === '/how-it-works' },
      { href: '/integrations', label: 'Прайсы и данные', current: window.location.pathname === '/integrations' },
      { href: '/pricing', label: 'Тарифы', current: window.location.pathname === '/pricing' },
      { href: '/faq', label: 'Вопросы и ответы', current: window.location.pathname === '/faq' },
      { href: '/demo', label: 'Посмотреть демо', current: false },
      { href: authenticated ? '/app' : '/auth/login', label: authenticated ? 'Личный кабинет' : 'Войти',
        current: !authenticated && window.location.pathname === '/auth/login' },
    ]} action={{ href: '/app', label: 'Создать КП' }}/>
  </header>;
}

export function PublicFooter() {
  return <footer className="public-footer">
    <div className="public-footer-brand">
      <a href="/" aria-label="На главную"><img src={designAssets.logo} alt="KPDesk" width={203} height={52}/></a>
      <p>ИИ разбирает заявку и пишет текст КП. KPDesk подбирает товары из вашего прайса, считает стоимость и собирает PDF для проверки и утверждения.</p>
      <small className="public-copyright copyright">© 2026 KPDesk</small>
    </div>
    <nav aria-label="Разделы продукта" className="public-footer-column">
      <h2>Продукт</h2>
      <a href="/features">Возможности</a>
      <a href="/how-it-works">Как это работает</a>
      <a href="/integrations">Прайсы и данные</a>
      <a href="/pricing">Тарифы</a>
    </nav>
    <nav aria-label="Помощь и ресурсы" className="public-footer-column">
      <h2>Помощь</h2>
      <a href="/faq">Вопросы и ответы</a>
      <a href="mailto:support@kpdesk.ru">support@kpdesk.ru</a>
      <a href="/demo">Интерактивное демо</a>
    </nav>
    <div className="public-footer-column">
      <h2>Документы</h2>
      <a href="/privacy">Политика конфиденциальности</a>
      <a href="/terms">Условия использования</a>
      <p>Онлайн-сервис для подготовки коммерческих предложений.</p>
    </div>
    <span className="public-footer-language" lang="ru">Русский</span>
  </footer>;
}
