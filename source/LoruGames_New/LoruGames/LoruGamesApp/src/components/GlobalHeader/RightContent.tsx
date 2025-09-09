import type { ConnectState } from '@/models/connect';
import { Badge, Button, Collapse, Modal, Tooltip } from 'antd';
import { connect } from 'dva';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ConditionalWrapper } from '@/utils/utils';
import { QuestionCircleOutlined } from '@ant-design/icons';

import AvatarDropdown from './AvatarDropdown';
import styles from './index.less';

import type { ConnectProps } from 'dva';
const { Panel } = Collapse;
export type SiderTheme = 'light' | 'dark';
export interface GlobalHeaderRightProps extends Partial<ConnectProps> {
  theme?: SiderTheme | 'realDark';
  layout: 'sidemenu' | 'topmenu';
  isGameSite?: boolean;
  hideName?: boolean;
}

const GlobalHeaderRight: React.FC<GlobalHeaderRightProps> = (props) => {
  const { hideName } = props;
  const { t } = useTranslation();
  const helpContentFAQ = [
    {
      title: t('component.globalHeader.faq.setTest.title'), //`Miten pääsen kokeilemaan kysymysettiä pelissä?`,
      content: t('component.globalHeader.faq.setTest'),
      //     `
      // 1. Opeportaalissa klikkaa vasemmalta Hae kysymyssettejä
      // 2. Valitse kysymyssetti
      // 3. Paina Seuraa tai Monista painiketta.
      //       - Valitse "Seuraa" jos haluat käyttää vain alkuperäistä settiä
      //       - Valitse "Monista" jos haluat oman muokattavan kopion setistä
      // 4. Siirry Ryhmät sivulle vasemmasta valikosta
      // 5. Klikkaa Luo ryhmä painiketta
      // 6. Anna ryhmällesi nimi, klikkaa Luo ryhmä
      // 7. Valitse luomasi ryhmä taulukosta painamalla Avaa oikeasta reunasta
      // 9. Uudella sivulla klikkaa taulukon yläpuolella olevasta Kysymyssetit välilehdestä
      // 10. Klikkaamalla haluamasi setin vasemmalla puolella olevasta laatikosta settisi tulee aktiiviseksi ryhmällesi
      // 11. Kun haluamasi setit on aktivoitu, klikkaa ryhmäkoodia liittyäksesi uuteen ryhmääsi. Ryhmäkoodi näkyy ryhmälistassa oikealla ja kysymyssetin tiedoissa sivun yläosassa
      // 12. Ota ryhmäkoodi talteen jos haluat jakaa ryhmäsi myöhemmin!
      //     Onnitellut! Ei muuta kun pelaamaan!
      // `,
    },
    {
      title: t('component.globalHeader.faq.groupJoin.title'), // `Kuinka liityn uuteen ryhmään?`,
      content: t('component.globalHeader.faq.groupJoin'),
      //     `
      // 1. Pelit sivulla klikkaa Liity ryhmään vasemmalta ylhäällä
      // 2. Syötä saamasi ryhmäkoodi, paina Liity
      //     Valmis, olet liittynyt uuteen ryhmään!

      //     Löydät itse luomasi ryhmän koodin Opeportaalin Ryhmät sivulta ryhmälistasta vasemmalta.
      //     `,
    },

    {
      title: t('component.globalHeader.faq.exercise-create.title'), //`Miten luon setin?`,
      content: t('component.globalHeader.faq.exercise-create'),
      //     `
      // 1. Opeportaalissa klikkaa vasemmalta Luo Kysymyssetti
      // 2. Täytä Kysymyssetin tiedot, vain otsikko on pakollinen
      //         - Julkisuus-valikosta voit muuttaa setin yksityiseksi, jolloin muut käyttäjät eivät näe sitä.
      //         - Voit myös lisätä tageja. Yksi tagi loppuu välilyönnillä tai pilkulla. Voit yhdistää samassa tagissa sanoja esim. _ ja - merkeillä
      // 3. Sivun alaosasta voit lisätä kysymyksiä settiin
      // 4. Lisää vähintään neljä kysymystä, täytä ainakin Kysymys ja Oikea vastaus
      //         - Voit jättää väärät vastaukset tyhjiksi jos haluat, ne täydennetään automaattisesti muiden kysymysten oikeista vastauksista
      // 5. Klikkaa Tallenna oikealta Toiminnot-kohdan alta.
      //         - Voit muokata tai poistaa kysymyksiä missä vaiheessa tahansa kun kysymys on luotu. Nämä valinnat löytyvät Toiminnot-kohdan alta
      // 6. Klikkaa Tallenna sivun alaosasta kun olet lisännyt tarpeeksi kysymyksiä.
      //     Hienoa! Kysymyssettisi on valmis. Jos et muuttanut settisi julkisuusasetuksia, se on nyt kaikkien käytettävissä Hae kysymysettejä-sivulla.`,
    },
    {
      title: t('component.globalHeader.faq.group-create.title'), //`Miten luon ryhmän?`,
      content: t('component.globalHeader.faq.group-create'),
      //      `
      // 1. Siirry "Ryhmät" sivulle.
      // 2. Klikkaa "Luo Ryhmä" painiketta.
      // 3. Anna nimi, klikkaa "Luo Ryhmä".
      //     Ryhmäsi on valmis!`,
    },
    {
      title: t('component.globalHeader.faq.exercise-edit.title'), //`Miten muokkaan kysymyssettejäni?`,
      content: t('component.globalHeader.faq.exercise-edit'),
      //     `
      // 1. Opeportaalissa valitse Omat kysymyssetit vasemmalta
      // 2. Hae listasta setti jota haluat muokata ja klikkaa oikealta Muokkaa
      //         - Voit muokata yksittäisiä kysymyksiä ja kaikkia setin tietoja
      //         - Voit myös vaihtaa kysymyksen ja oikean vastauksen paikkaa
      // 3. Tallenna muutokset kun olet valmis
      //     Hienoa, kysymyssettisi on taas pelikunnossa!`,
    },
    // {
    //   title: t( 'component.globalHeader.faq.exercise-remove.title' ), // `Miten poistan kysymyssetin?`,
    //   content: t( 'component.globalHeader.faq.exercise-remove' ),

    //   //      `props
    //   // 1. Opeportaalissa valitse Omat kysymyssetit vasemmalta
    //   // 2. Hae listasta setti jonka haluat poistaa, valitse oikealta Muokkaa ja klikkaa Julkisuus-kohdasta Yksityinen
    //   // 3. Palaa takaisin Omat kysymyssetit-osioon ja klikkaa oikealta Poista
    //   // 4. Vahvista että haluat varmasti poistaa setin, klikkaa OK.
    //   //         - Jos poistit settisi piilottamatta sitä, saat sen takaisin omalle settilistallesi Hae kysymyssettejä-osiosta kun klikkaat setin valinnan jälkeen Seuraa
    //   //     Valmis, settisi piilossa muilta käyttäjiltä ja poistettu!`,
    // },
    //{ title: `Test`, content: t( 'component.globalHeader.event.empty' ) }, // ELINA testing something
    // {title: ``, content:``},
  ];
  const { theme, layout, isGameSite } = props;
  const [isFAQVisible, setIsFAQVisible] = useState(false);

  let className = styles.right;

  if ((theme === 'dark' && layout === 'topmenu') || isGameSite) {
    className = `${styles.right}  ${styles.dark}`;
  }

  // Add safe access to window.user with error handling
  const hasValidLicense = (() => {
    try {
      return window?.user?.hasValidLicense || false;
    } catch (error) {
      console.error('Error accessing window.user.hasValidLicense:', error);
      return false;
    }
  })();

  // Add safe access to window.colors
  const tealColor = (() => {
    try {
      return window?.colors?.teal || '#00bebc';
    } catch (error) {
      console.error('Error accessing window.colors.teal:', error);
      return '#00bebc';
    }
  })();

  return (
    <ConditionalWrapper
      condition={hasValidLicense}
      wrapper={(children) => (
        <Badge.Ribbon
          text="premium"
          color="green"
          style={{
            transform: 'scale(0.7)',
            translate: '-27px -5px',
          }}
        >
          {children}{' '}
        </Badge.Ribbon>
      )}
    >
      <div className={className} style={{ paddingRight: 40 }}>
        {/* Hide FAQ button on mobile */}
        {!(window as any).isMobile && (
          <Tooltip title="FAQ">
            <div
              onClick={() => setIsFAQVisible(true)}
              className={styles.action}
              style={{
                alignSelf: 'center',
                height: '40px',
                borderRadius: '4px',
              }}
            >
              <QuestionCircleOutlined style={{ fontSize: 24, color: tealColor }} />
            </div>
          </Tooltip>
        )}
        <Modal
          title="FAQ"
          style={{ top: 8 }}
          styles={{
            body: {
              padding: 0,
            },
          }}
          centered
          open={isFAQVisible}
          width={800}
          onCancel={() => setIsFAQVisible(false)}
          footer={
            <Button key="submit" type="ghost" onClick={() => setIsFAQVisible(false)}>
              {t('component.lorug.close')}
            </Button>
          }
        >
          <Collapse accordion defaultActiveKey="0">
            {helpContentFAQ.map((row, i) => (
              <Panel style={{ whiteSpace: 'pre-wrap' }} header={row.title} key={i}>
                {row.content.trim()}
              </Panel>
            ))}
          </Collapse>
        </Modal>
        <AvatarDropdown hideName={hideName} />

        <div style={{ width: '300', position: 'relative' }}> </div>
      </div>
    </ConditionalWrapper>
  );
};

export default connect(({ settings }: ConnectState) => ({
  theme: settings.navTheme,
  layout: settings.layout,
}))(GlobalHeaderRight);
