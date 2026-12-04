import { useEffect } from 'react';
import { ArrowRight, Check, MoreHorizontal } from 'lucide-react';
import { applyDocumentSeo, publicSections, publicSeo } from '../seo';
import { homeFaqs } from '../content/faq';
import { PublicHeader, PublicFooter } from './PublicChrome';
import { designAssets, publicIconSrcSet } from '../design-assets';
import { PublicPricingCards } from './PublicPricingCards';
import { launchPlans, rubles } from '../content/pricing';
import { FaqAccordion } from './FaqAccordion';

const advantages = [
  { icon: designAssets.icon.speed, title: 'Один прайс для следующих заявок', text: 'Сохраните каталог с товарами, ценами и характеристиками. Используйте его для новых КП без повторной загрузки.' },
  { icon: designAssets.icon.success, title: 'Требования видны по каждой строке', text: 'Сверьте выделенные ИИ позиции, количества и характеристики с письмом клиента до подбора.' },
  { icon: designAssets.icon.analytics, title: 'Прежние цены в истории КП', text: 'Обновляйте прайс для следующих расчётов. В сохранённых предложениях остаются товары и суммы на момент подготовки.' },
  { icon: designAssets.icon.team, title: 'PDF на бланке компании', text: 'Оформите предложение с логотипом, реквизитами и условиями продажи. Перед скачиванием проверьте PDF в предпросмотре.' },
] as const;

const steps = [
  { title: 'Загрузите товары и цены', body: 'Добавьте прайс в CSV или XLSX и проверьте данные каталога.' },
  { title: 'Получите подбор по заявке', body: 'Вставьте текст клиента. Проверьте требования, которые выделил ИИ, и подтвердите предложенные товары.' },
  { title: 'Сгенерируйте текст и скачайте КП', body: 'Добавьте условия для ИИ. Проверьте текст, товары и рассчитанные суммы. Утвердите КП и скачайте PDF.' },
] as const;

export function PublicHome() {
  useEffect(() => applyDocumentSeo('public'), []);
  return <div className="public-page">
    <PublicHeader />
    <main>
      <section className="public-hero" aria-labelledby="public-h1">
        <div className="public-hero-copy">
          <h1 id="public-h1"><span>{publicSeo.headingLines[0]}</span>{' '}
            <span>{publicSeo.headingLines[1]}</span>{' '}<span>{publicSeo.headingLines[2]}</span></h1>
          <p>{publicSeo.lead}</p>
          <div className="public-hero-cta">
            <a className="button button-primary" href="/demo">Попробовать демо <ArrowRight size={18} aria-hidden="true"/></a>
            <a className="button button-white" href="#how">Как это работает</a>
          </div>
          <ul className="public-proof">
            <li><Check size={18} aria-hidden="true"/> Цены из вашего прайса</li>
            <li><Check size={18} aria-hidden="true"/> Автоматический расчёт</li>
            <li><Check size={18} aria-hidden="true"/> PDF с логотипом компании</li>
          </ul>
        </div>
        <img className="public-hero-art" src={designAssets.publicHero}
          srcSet="/assets/hero/01_hero_main-480w.avif 480w, /assets/hero/01_hero_main-800w.avif 800w, /assets/hero/01_hero_main.avif 1448w"
          sizes="(max-width: 850px) 90vw, 55vw"
          alt="Иллюстрация редактора заявки и коммерческого предложения KPDesk"
          width={1448} height={1086} decoding="async"/>
      </section>

      <section className="public-advantages" aria-label="Подготовка коммерческого предложения">
        <h2 className="sr-only">Что получает отдел продаж</h2>
        {advantages.map(({ icon, title, text }) =>
          <article className="public-advantage" key={title}>
            <span className="public-icon"><img src={icon} srcSet={publicIconSrcSet(icon)} sizes="48px" alt="" width={48} height={48} loading="lazy"/></span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </article>)}
      </section>

      <section className="public-section public-feature-section" id="features">
        <h2>{publicSections[0].heading}</h2>
        <p className="public-section-lead">Отдельно проверьте требования, позиции и условия продажи. В итоговом документе клиент увидит состав предложения, цену и реквизиты компании.</p>
        <div className="public-feature-grid">
          {publicSections[0].items.map(({ heading, body }, index) => {
            const icon = [
              designAssets.icon.createQuote, designAssets.icon.database,
              designAssets.icon.settings, designAssets.icon.team,
            ][index];
            return <article className="public-feature-card" key={heading}>
              {icon && <span className="public-icon"><img src={icon} srcSet={publicIconSrcSet(icon)} sizes="48px" alt="" width={48} height={48} loading="lazy"/></span>}
              <h3>{heading}</h3><p>{body}</p>
            </article>;
          })}
        </div>
      </section>

      <section className="public-section public-how-section" id="how">
        <h2>Как собрать первое КП</h2>
        <ol className="public-step-grid">
          {steps.map(({title,body}, index) =>
            <li className="public-step" key={title}>
              <span className="public-step-index">{index+1}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>)}
        </ol>
        <img className="public-how-illustration" src={designAssets.offerStack}
          srcSet="/assets/hero/12_hero_offer_stack-480w.avif 480w, /assets/hero/12_hero_offer_stack-800w.avif 800w, /assets/hero/12_hero_offer_stack.avif 1672w"
          sizes="(max-width: 850px) 90vw, 70vw"
          alt="Иллюстрация документов коммерческого предложения"
          width={1672} height={941} loading="lazy"/>
      </section>

      <section className="public-section" id="integrations">
        <h2>Прайсы Excel, CSV и выгрузки из 1С</h2>
        <p className="public-section-lead">Названия, характеристики и цены берутся из вашего каталога. Загрузите CSV или Excel (.xlsx) в формате KPDesk; для данных из 1С или CRM подготовьте совместимую выгрузку. Используйте каталог в следующих предложениях и обновляйте его при смене цен.</p>
        <div className="public-integration-grid">
          {[
            ['1С', '1c', 'Выгрузка в CSV/XLSX'],
            ['Битрикс24', 'bitrix24', 'Через выгрузку товаров'],
            ['amoCRM', 'amocrm-display', 'Таблица товаров'],
            ['Excel', 'microsoft-excel-display', 'Импорт прайса'],
            ['Google Диск', 'google-drive', 'Через скачанный файл'],
          ].map(([name, asset, description]) => <div key={name}>
            <span className="brand-logo-frame"><img src={'/assets/brands/' + asset + '.svg'} alt={'Логотип ' + name} width={128} height={48} loading="lazy"/></span>
            <span><strong>{name}</strong><small>{description}</small></span>
          </div>)}
          <div><span className="brand-logo-frame brand-logo-frame-other"><MoreHorizontal size={28} aria-hidden="true"/></span><span><strong>Другие системы</strong><small>Совместимый CSV/XLSX</small></span></div>
        </div>
      </section>

      <section className="public-section public-pricing-section" id="pricing" aria-labelledby="home-pricing-title">
        <h2 id="home-pricing-title">Тарифы на 30 дней для вашей команды</h2>
        <p>От {rubles(launchPlans[0].priceRub)} за 30 дней для всей организации. <a href="/pricing">Сравнить тарифы</a>.</p>
        <PublicPricingCards />
      </section>

      <section className="public-section public-faq-section" id="faq" aria-labelledby="home-faq-title">
        <h2 id="home-faq-title">Частые вопросы о прайсах и подготовке КП</h2>
        <p className="public-section-lead">Как подготовить прайс, проверить подбор и текст ИИ, утвердить предложение и скачать PDF.</p>
        <FaqAccordion items={homeFaqs} name="kpdesk-home-faq" className="public-faq-list" itemClassName="public-faq-item" />
        <p className="public-faq-more"><a href="/faq" className="public-faq-more-link">Все вопросы и ответы</a></p>
      </section>

      <section className="public-section" aria-labelledby="home-google-purpose">
        <h2 id="home-google-purpose">KPDesk и использование Google API</h2>
        <p className="public-section-lead">KPDesk помогает отделам продаж разбирать заявки, подбирать товары из прайсов, рассчитывать стоимость и готовить коммерческие предложения. Серверные модули Google Sheets и Google Drive предназначены для проверки структуры предоставленного прайса и метаданных папки с доступом только на чтение через сервисный аккаунт. Отдельная цель оператора при оформлении доступа к Google Ads API — исследование ключевых слов собственных проектов, а не управление рекламой клиентов. Данные из Google API не предназначены для передачи внешним ИИ. Подробнее — в <a href="/privacy">политике конфиденциальности</a> и <a href="/terms">условиях использования</a>.</p>
      </section>

      <section className="public-end-cta">
        <div><h2>Соберите КП по своей заявке</h2>
          <p>Загрузите прайс и заявку, проверьте товары и суммы — сохраните предложение в PDF.</p></div>
        <div className="marketing-cta-next"><div className="marketing-cta-actions">
          <a href="/app" className="button button-white">Открыть кабинет <ArrowRight size={18} aria-hidden="true"/></a>
          <a href="/demo" className="button button-outline-light">Попробовать демо</a>
        </div><ul className="public-cta-proof">
          <li><Check size={15} aria-hidden="true"/>Цены из вашего прайса</li>
          <li><Check size={15} aria-hidden="true"/>Расчёт и PDF</li>
        </ul></div>
      </section>
    </main>
    <PublicFooter />
  </div>;
}
