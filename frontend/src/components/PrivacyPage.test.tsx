import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PrivacyPage } from './PrivacyPage';

function head() {
  document.head.innerHTML = [
    '<meta name="description">',
    '<meta name="robots">',
    '<meta property="og:title">',
    '<meta property="og:description">',
  ].join('');
}

describe('privacy document for a natural-person operator', () => {
  it('identifies the individual operator accurately and gives an actual contact channel', () => {
    head();
    window.history.replaceState({}, '', '/privacy');
    render(<PrivacyPage/>);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Политика конфиденциальности');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByText('физическое лицо Федорович Роман Олегович')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'support@kpdesk.ru' })[0])
      .toHaveAttribute('href', 'mailto:support@kpdesk.ru');
    expect(document.title).toMatch(/Политика конфиденциальности/);
  });

  it('discloses deletion process and real contact channels', () => {
    head();
    window.history.replaceState({}, '', '/privacy');
    render(<PrivacyPage/>);
    expect(screen.queryByText(/Проект документа/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/почтовый адрес оператора/i)).not.toBeInTheDocument();
    const contacts = screen.getAllByRole('link', { name: 'support@kpdesk.ru' });
    const emails = [...document.querySelectorAll<HTMLAnchorElement>('a[href^="mailto:"]')]
      .map(link => link.href.replace(/^mailto:/, '').toLowerCase());
    expect(new Set(emails)).toEqual(new Set(['support@kpdesk.ru']));
    expect(contacts.length).toBeGreaterThan(0);
    for (const link of contacts) expect(link).toHaveAttribute('href', 'mailto:support@kpdesk.ru');
    expect(screen.queryByText(/no-replay@kpdesk.ru|no-reply@kpdesk.ru/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/места размещения всех баз данных/i)).not.toBeInTheDocument();
    expect(screen.getByText(/учётные записи, роли и приглашения/i)).toBeInTheDocument();
    expect(screen.queryByText(/Регистрация пользователей.*в разработке/i)).not.toBeInTheDocument();
    expect(screen.getAllByText(/трансграничн/i).length).toBeGreaterThan(0);
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
    expect(screen.queryByText(/ООО|ОГРН|ИП «Федорович»/i)).not.toBeInTheDocument();
  });

  it('discloses real-catalog AI processing while keeping legal pages indexable', () => {
    head();
    render(<PrivacyPage/>);
    const disclosure = document.querySelector('[aria-labelledby="privacy-processors"]');
    expect(disclosure).toHaveTextContent('OpenRouter');
    expect(disclosure).toHaveTextContent('Nemotron');
    expect(disclosure).toHaveTextContent(/реальные прайсы/);
    expect(disclosure).toHaveTextContent(/С явным согласием пользователя/);
    expect(disclosure).toHaveTextContent(/Цены и суммы рассчитываются сервером/);
    expect(disclosure).toHaveTextContent(/трансграничной передаче/);
    expect(disclosure).not.toHaveTextContent('Groq');
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'index,follow');
  });

  it('discloses Google read scopes, limited use, revocation and planned Ads access', () => {
    head();
    render(<PrivacyPage/>);
    const section = document.querySelector('#privacy-google')?.closest('section');
    expect(section).toHaveTextContent('spreadsheets.readonly');
    expect(section).toHaveTextContent('drive.metadata.readonly');
    expect(section).toHaveTextContent('Google Ads API');
    expect(section).toHaveTextContent('Limited Use requirements');
    expect(section).toHaveTextContent('No Google user OAuth sign-in');
    expect(screen.getByRole('heading', { name: 'Google API User Data Disclosure' })).toBeInTheDocument();
    expect(section).not.toHaveTextContent('AI NCII');
    expect(screen.getByRole('link', { name: 'странице подключений Google' })).toHaveAttribute('href', 'https://myaccount.google.com/connections');
  });

  it('makes the document discoverable through the public footer on public pages', () => {
    head();
    render(<PrivacyPage/>);
    expect(screen.getAllByRole('link', { name: 'Условия использования' })[0]).toHaveAttribute('href', '/terms');
    expect(screen.getByRole('link', { name: 'Политика конфиденциальности' }))
      .toHaveAttribute('href', '/privacy');
    expect(screen.getByRole('link', { name: 'На главную' })).toHaveAttribute('href', '/');
  });
});
