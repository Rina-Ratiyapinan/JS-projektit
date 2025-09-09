import { Select } from 'antd';
import i18n from 'i18next';
import moment from 'moment';
import React, { useEffect } from 'react';

// Extend window interface for TypeScript
declare global {
  interface Window {
    utils: {
      findProperLanguage: (language: string) => string;
    };
    supportedLanguages: string[];
  }
}

interface SelectLangProps {
  className?: string;
}

const SelectLang: React.FC<SelectLangProps> = () => {
  const selectedLang = window.utils.findProperLanguage(i18n.language);

  const changeLang = (value: string): void => {
    localStorage.setItem('currentLang', value.split('-')[0]);
    location.reload();
  };

  // Add safe access to window.supportedLanguages
  const locales = (() => {
    try {
      const langs = window.supportedLanguages;
      if (!Array.isArray(langs)) {
        return ['en-US', 'fi-FI']; // fallback
      }
      return langs;
    } catch (error) {
      return ['en-US', 'fi-FI']; // fallback
    }
  })();

  const languageLabels: Record<string, string> = {
    'en-US': 'English',
    'fi-FI': 'Suomi',
    'ua-UA': 'українська',
    'es-ES': 'Español',
    'sv-SV': 'Svenska',
    'de-DE': 'Deutsch',
    'nb-NO': 'Norsk',
    'et-EE': 'Eesti keel',
    'it-IT': 'Italia',
  };

  const languageIcons: Record<string, string> = {
    'en-US': 'EN',
    'fi-FI': 'FI',
    'ua-UA': 'UA',
    'es-ES': 'ES',
    'sv-SV': 'SV',
    'de-DE': 'DE',
    'nb-NO': 'NO',
    'et-EE': 'EE',
    'it-IT': 'IT',
  };

  useEffect(() => {
    moment.locale(selectedLang);
  }, [selectedLang]);

  // Create options for Select component
  const options = locales.map((locale) => ({
    value: locale,
    label: (
      <span>
        <span
          role="img"
          aria-label={languageLabels[locale] || locale}
          style={{
            color: '#4a4a4a',
            fontSize: '16px',
          }}
        >
          {languageIcons[locale] || '🌐'}
        </span>
      </span>
    ),
  }));

  return (
    <div style={{ color: '#000000', padding: '4px', borderRadius: '10px' }}>
      <Select
        value={selectedLang}
        onChange={changeLang}
        options={options}
        style={{
          width: '80px',
          color: 'black',
          backgroundColor: '#your-desired-color',
          borderRadius: '4px',
        }}
        size="small"
        dropdownStyle={{
          backgroundColor: '#e9e9e9ff',
          border: '1px solid #c0c0c0ff',
          marginTop: '8px',
        }}
        popupClassName="language-select-dropdown"
        variant="borderless"
        placeholder={
          <span
            style={{
              color: 'black',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              role="img"
              aria-label={languageLabels[selectedLang] || selectedLang}
              style={{
                fontSize: '18px',
                color: '#4a4a4a',
                fontFamily:
                  '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Segoe UI Symbol", sans-serif',
              }}
            >
              {languageIcons[selectedLang] || '🌐'}
            </span>
          </span>
        }
        suffixIcon={null}
        getPopupContainer={(trigger) => trigger.parentElement}
        className="white-text-select"
      />
    </div>
  );
};

export default SelectLang;
