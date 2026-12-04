import { useEffect } from 'react';
import { applyDocumentSeo } from '../seo';
import { MarketingPage } from './MarketingShared';

export function PrivacyPage() {
  useEffect(() => applyDocumentSeo('privacy'), []);

  return <MarketingPage>
    <article className="privacy-document" aria-labelledby="privacy-title">
      <header className="privacy-intro">
        <p className="privacy-eyebrow">Документы KPDesk</p>
        <h1 id="privacy-title">Политика конфиденциальности</h1>
        <p>Обработка персональных данных пользователей KPDesk и использование данных, полученных через API Google.</p>
        <p className="privacy-updated">Редакция от 4 декабря 2026 года</p>
      </header>

      <div className="privacy-sections">
        <section aria-labelledby="privacy-operator">
          <h2 id="privacy-operator">1. Оператор персональных данных</h2>
          <p>Оператор персональных данных и разработчик сервиса — <strong>физическое лицо Федорович Роман Олегович</strong>.</p>
          <p>Наименование приложения: KPDesk. Официальный сайт: <a href="https://kpdesk.ru/">kpdesk.ru</a>.</p>
          <p>Обращения по вопросам конфиденциальности, доступа, исправления и удаления данных:
            {' '}<a href="mailto:support@kpdesk.ru">support@kpdesk.ru</a>.</p>
          <p>Политика распространяется на сайт, личный кабинет, поддержку и описанные ниже интеграции оператора.
            Условия работы с сервисом изложены в <a href="/terms">Условиях использования</a>.</p>
        </section>

        <section aria-labelledby="privacy-scope">
          <h2 id="privacy-scope">2. Назначение сервиса</h2>
          <p>KPDesk помогает отделам продаж разбирать заявки клиентов, подбирать позиции из загруженного
            прайса, рассчитывать стоимость и оформлять коммерческие предложения в PDF. Для совместной работы
            предусмотрены учётные записи, роли и приглашения сотрудников. Главная страница и настоящая
            политика предназначены для ознакомления без регистрации.</p>
        </section>

        <section aria-labelledby="privacy-data">
          <h2 id="privacy-data">3. Какие данные обрабатываются и зачем</h2>
          <ul>
            <li>Данные учётной записи, включая адрес электронной почты, идентификаторы и сведения о сессии —
              для регистрации, аутентификации, восстановления доступа и разграничения полномочий.</li>
            <li>Сведения о компании, контактных лицах, клиентах, товарах, ценах, заявках и версиях КП —
              для ведения каталога, сопоставления позиций, расчёта и формирования документов.</li>
            <li>Контактные сведения и содержание обращений в поддержку — для ответа и разрешения вопросов.</li>
            <li>Технические сведения о соединениях, запросах и ошибках — для работы, диагностики и защиты сервиса
              в пределах фактически настроенного журналирования.</li>
            <li>При использовании платных функций — сведения о заказе, сумме и статусе оплаты, необходимые
              для предоставления доступа, сверки платежей и исполнения обязательств.</li>
          </ul>
          <p>Сервис использует необходимые идентификаторы сессии и технические средства хранения состояния
            для аутентификации и работы интерфейса. Не передавайте в демонстрационную среду реальные
            персональные или конфиденциальные данные других лиц без законного основания.</p>
        </section>

        <section aria-labelledby="privacy-basis">
          <h2 id="privacy-basis">4. Правовые основания и действия с данными</h2>
          <p>Обработка осуществляется для указанных целей на применимом законном основании в соответствии
            с Федеральным законом № 152-ФЗ «О персональных данных»: исполнение договора, согласие,
            если оно необходимо, либо другое основание, предусмотренное законом. Состав операций зависит
            от функции и включает получение, запись, хранение, использование, уточнение, передачу
            уполномоченным получателям и удаление.</p>
          <p>Пользователь, передающий сведения о других лицах, должен иметь законное основание
            для их передачи. Настоящая политика не заменяет согласие, когда закон требует его отдельно.</p>
        </section>

        <section aria-labelledby="privacy-processors">
          <h2 id="privacy-processors">5. Внешние сервисы и получатели</h2>
          <p>Распознавание заявок и подготовка текста КП используют OpenRouter и модель NVIDIA Nemotron.
            Режим работы допускает реальные прайсы. С явным согласием пользователя передаются текст
            заявки, задание, названия компаний, их описание и данные выбранных товаров.
            Цены и суммы рассчитываются сервером по данным прайса. Условия обработки у поставщиков
            определяются их условиями и фактической конфигурацией. Не включайте в запросы ИИ сведения,
            не необходимые для подготовки КП.</p>
          <p>Для размещения сервиса, технической поддержки, доставки почты и обработки оплаты могут
            привлекаться соответствующие поставщики. Им передаются только сведения, необходимые для
            соответствующей операции. При использовании платёжной формы поставщика платёжные данные
            обрабатываются также по его собственной политике.</p>
          <p>Получатели КП, которым пользователь самостоятельно направляет документ или предоставляет
            ссылку, получают содержащиеся в нём сведения. Перед предоставлением доступа пользователь
            должен проверить состав документа и круг получателей.</p>
          <p>Передача за пределы Российской Федерации допускается только при наличии законного основания
            и соблюдении применимых требований к трансграничной передаче и локализации данных.</p>
        </section>

        <section aria-labelledby="privacy-google">
          <h2 id="privacy-google">6. Данные Google и Google API</h2>
          <h3>Google Sheets и Google Drive</h3>
          <p>Серверные модули KPDesk используют сервисный аккаунт Google для чтения предоставленной таблицы
            и проверки метаданных доступной папки. Разрешения: <code>https://www.googleapis.com/auth/spreadsheets.readonly</code>
            {' '}и <code>https://www.googleapis.com/auth/drive.metadata.readonly</code>. Обрабатываются идентификатор таблицы,
            значения ячеек прайса, идентификатор, название, тип папки, идентификатор общего диска и сведения
            о возможности добавления файлов. Цель — проверка структуры прайса и доступности папки.
            Модули не изменяют таблицы, не создают файлы на Google Drive и не публикуют прочитанный прайс в базе данных.</p>
          <h3>Google Ads API</h3>
          <p>Оператор оформляет доступ для внутреннего исследования ключевых слов собственных проектов.
            Цель — получение идей ключевых слов и агрегированных поисковых показателей без управления рекламными
            кампаниями, ставками или бюджетами. Доступ к Google Ads API требует отдельной авторизации и разрешений Google.
            Клиентские заявки, прайсы, КП, пароли и платёжные данные не должны передаваться в Google Ads API.</p>
          <h3>Ограниченное использование и передача</h3>
          <p>Данные, полученные через Google API, предназначены исключительно для описанных целей. Они не продаются,
            не передаются сторонним получателям для рекламы или профилирования и не направляются внешним
            поставщикам ИИ, включая OpenRouter и NVIDIA Nemotron. Использование этих данных для разработки,
            улучшения или обучения обобщённых моделей AI/ML запрещено. Обработка отдельно предоставленных пользователем
            заявок и прайсов по разделу 5 не является разрешением передавать данные, полученные через Google API.</p>
          <div lang="en" aria-labelledby="google-user-data-disclosure">
            <h3 id="google-user-data-disclosure">Google API User Data Disclosure</h3>
            <h4>Data Accessed</h4>
            <p>The implemented server-side modules use a Google service account with
              <code> spreadsheets.readonly</code> and <code>drive.metadata.readonly</code> scopes.
              They read an authorized spreadsheet ID and price-list cell values, and folder ID, name,
              MIME type, shared drive ID and canAddChildren capability. No Google user OAuth sign-in
              or Google Ads API client is implemented in the KPDesk web application.</p>
            <h4>Data Usage</h4>
            <p>The Sheets and Drive modules validate price-list structure and folder access without editing
              Google files or publishing the retrieved catalog to the database. The operator is applying for
              Google Ads API access for internal keyword research for the operator's own projects, subject
              to Google's approval; this is not a customer advertising management service.</p>
            <h4>Data Sharing &amp; AI/ML Restriction</h4>
            <p>Google API user data is not sold or shared with third parties for their own purposes and must
              never be sent to external LLM or AI providers, including OpenRouter and NVIDIA Nemotron, or used
              to develop, improve or train generalized AI/ML models. The implemented Google reader does not call an AI provider.
              KPDesk's use and transfer of information received from Google APIs to any other app will adhere to the
              {' '}<a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>,
              including the Limited Use requirements.</p>
            <h4>Data Storage, Retention &amp; Deletion</h4>
            <p>The service-account key is read from a restricted server-side file and is not sent to the browser
              or logged by the integration. Short-lived access tokens are used for authorized requests.
              The reader returns validation results without publishing Google catalog data to the database.
              Data is retained only as necessary for the stated purpose and legal obligations.
              Remove the service account's permission on the Google resource to revoke its access.
              For user-authorized Google connections, revoke access at
              {' '}<a href="https://myaccount.google.com/connections">Google Account connections</a>.
              Request access to or deletion of previously retained data at
              {' '}<a href="mailto:support@kpdesk.ru">support@kpdesk.ru</a>.</p>
          </div>
          <p>Применяются <a href="https://developers.google.com/terms">Условия использования Google API</a>,
            {' '}<a href="https://developers.google.com/google-ads/api/docs/api-policy/terms">условия Google Ads API</a>
            {' '}и <a href="https://policies.google.com/privacy">Политика конфиденциальности Google</a>.
            При изменении разрешений или целей политика обновляется до начала новой обработки.</p>
        </section>

        <section aria-labelledby="privacy-security">
          <h2 id="privacy-security">7. Хранение и защита данных</h2>
          <p>Данные учётной записи, каталога, заявок и коммерческих предложений сохраняются для работы
            пользователя и истории КП до удаления учётной записи или обоснованного запроса на удаление
            по адресу <a href="mailto:support@kpdesk.ru">support@kpdesk.ru</a>, если закон не требует дальнейшего хранения.
            Технические журналы используются для диагностики и безопасности, резервные копии — для восстановления.
            Данные в журналах и резервных копиях удаляются при их очистке или замене; запрос на удаление
            распространяется и на ранее сохранённые данные с учётом обязательных требований закона.</p>
          <p>Серверный контур предусматривает разграничение доступа по организациям и проверку полномочий.
            Серверные модули Google Sheets/Drive используют краткоживущий токен; ключ не передаётся браузеру.
            При получении доступа к Google Ads API учётные данные должны храниться отдельно и защищённо,
            а исследовательские данные — отдельно от клиентских КП.</p>
        </section>

        <section aria-labelledby="privacy-rights">
          <h2 id="privacy-rights">8. Доступ, исправление, удаление и отзыв разрешений</h2>
          <p>В установленных законом пределах вы вправе запросить информацию об обработке, исправление,
            блокирование или удаление данных и отозвать согласие. Направьте запрос на
            {' '}<a href="mailto:support@kpdesk.ru">support@kpdesk.ru</a>, указав учётную запись и суть обращения.
            Для защиты данных может потребоваться проверка полномочий заявителя.</p>
          <p>Доступ Google можно отозвать на <a href="https://myaccount.google.com/connections">странице подключений Google</a>,
            если доступ выдан через пользовательскую авторизацию. При использовании сервисного аккаунта
            доступ прекращается удалением его разрешения на соответствующий ресурс или аккаунт.
            После отзыва новые обращения к недоступному ресурсу прекращаются; удаление ранее полученных
            данных можно запросить по указанному email. Данные удаляются или обезличиваются после
            прекращения законного основания для хранения, с учётом обязательных сроков хранения
            и цикла резервного копирования. Отзыв доступа Google сам по себе не удаляет ранее импортированный
            прайс из KPDesk.</p>
        </section>

        <section aria-labelledby="privacy-changes">
          <h2 id="privacy-changes">9. Изменения политики</h2>
          <p>Актуальная редакция публикуется по адресу <a href="https://kpdesk.ru/privacy">https://kpdesk.ru/privacy</a>.
            При существенном изменении целей, получателей или разрешений обновляется текст политики;
            если это необходимо, запрашивается новое согласие до начала соответствующей обработки.</p>
        </section>
      </div>
    </article>
  </MarketingPage>;
}
