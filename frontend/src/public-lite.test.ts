import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { enhancePublicHome } from './public-lite';

afterEach(() => {
  document.body.replaceChildren();
  document.body.style.overflow = '';
  vi.restoreAllMocks();
});

function fixture(path = '/') {
  document.body.innerHTML = `<div id="root" data-ssr-route="${path}">
    <header class="public-header">
      <a class="public-logo" href="/"><img src="/assets/logo.avif" alt="KPDesk"/></a>
      <div class="public-header-actions"><a href="/auth/login">Войти</a></div>
      <nav class="public-nav">
        <a href="/features">Возможности</a>
        <a href="/pricing">Тарифы</a>
      </nav>
      <button type="button" class="mobile-menu-toggle" aria-label="Открыть меню"
        aria-controls="_R_2_" aria-expanded="false">Меню</button>
    </header></div>`;
  enhancePublicHome();
}

describe('prerendered homepage progressive enhancement', () => {
  it.each(['/', '/privacy', '/terms'])('never probes auth on %s and keeps login as a link', async path => {
    const request = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ status: 401 } as Response);
    fixture(path);
    await Promise.resolve();
    expect(request).not.toHaveBeenCalled();
    expect(document.querySelector('.public-header-actions a')).toHaveAttribute('href', '/auth/login');
    expect(document.querySelector('.mobile-drawer-links a[href="/auth/login"]')).toHaveTextContent('Войти');
  });

  it('preserves the menu semantics, locks scrolling and closes on Escape', () => {
    fixture();
    const trigger = screen.getByRole('button', { name: 'Открыть меню' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(trigger);
    const dialog = screen.getByRole('dialog', { name: 'Меню навигации' });
    expect(dialog).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(document.body.style.overflow).toBe('hidden');
    expect(dialog).toHaveAttribute('id', '_R_2_');
    expect(screen.getByRole('navigation', { name: 'Мобильное меню' }))
      .toHaveTextContent('Возможности');
    expect(screen.getByRole('link', { name: 'Создать КП' })).toHaveAttribute('href', '/app');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(document.body.style.overflow).toBe('');
    expect(document.querySelector('.mobile-drawer-layer')).toHaveAttribute('aria-hidden', 'true');
  });

  it('traps keyboard focus and closes using its visible controls', () => {
    fixture();
    fireEvent.click(screen.getByRole('button', { name: 'Открыть меню' }));
    const close = screen.getByRole('button', { name: 'Закрыть меню' });
    const last = screen.getByRole('link', { name: 'support@kpdesk.ru' });
    last.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(close).toHaveFocus();
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(last).toHaveFocus();
    fireEvent.click(screen.getByRole('button', { name: 'Закрыть меню вне панели' }));
    expect(screen.getByRole('button', { name: 'Открыть меню' }))
      .toHaveAttribute('aria-expanded', 'false');
  });
});
