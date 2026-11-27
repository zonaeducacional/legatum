import { changeLocale, locale, translate, type Locale } from './index';

export function LanguageSettings() {
  return (
    <label className="settings-row">
      <span className="lbl">{translate('Language')}</span>
      <select
        value={locale}
        onChange={(event) => changeLocale(event.target.value as Locale)}
      >
        <option value="en" lang="en">English</option>
        <option value="pt-BR" lang="pt-BR">Português (Brasil)</option>
      </select>
    </label>
  );
}
