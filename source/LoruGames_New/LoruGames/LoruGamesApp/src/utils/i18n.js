//import { addLocaleData } from "formatjs";
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import de from '../locales/de-DE';
import en from '../locales/en-US';
import es from '../locales/es-ES';
import fi from '../locales/fi-FI';
import br from '../locales/pt-BR';
import sv from '../locales/sv-SV';
import ua from '../locales/ua-UA';
import cn from '../locales/zh-CN';
import tw from '../locales/zh-TW';
import nb from '../locales/nb-NO';
import et from '../locales/et-EE';
import it from '../locales/it-IT';
//addLocaleData([{ ...en }, { ...zh }]);

//console.log(en);

const previousLang = localStorage?.getItem('currentLang');

export default (lang) => {
  const lng = lang;
  i18n
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
      resources: {
        de: {
          translation: {
            ...de,
          },
        },
        en: {
          translation: {
            ...en,
          },
        },
        es: {
          translation: {
            ...es,
          },
        },
        fi: {
          translation: {
            ...fi,
          },
        },
        br: {
          translation: {
            ...br,
          },
        },
        sv: {
          translation: {
            ...sv,
          },
        },
        ua: {
          translation: {
            ...ua,
          },
        },
        cn: {
          translation: {
            ...cn,
          },
        },

        nb: {
          translation: {
            ...nb,
          },
        },
        it: {
          translation: {
            ...it,
          },
        },
        et: {
          translation: {
            ...et,
          },
        },
        tw: {
          translation: {
            ...tw,
          },
          
        },
      },
      lng: previousLang || lng,
      fallbackLng: 'en',

      interpolation: {
        escapeValue: false,
      },
    });

  /* const { t } = useTranslation();
  return (
    <div>
      <h2>Yay! Welcome to umi!</h2>
      <p>
        To get started, edit <code>pages/index.tsx</code> and save to reload.
      </p>
      <div className="App">
        <p>{t('Welcome')}</p>
        <p>{t('app.settings.binding.alipay')}</p>
      </div>
    </div>
  ); */
};
