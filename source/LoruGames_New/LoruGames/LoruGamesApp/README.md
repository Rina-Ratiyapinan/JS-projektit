### Ohjeet backend repossa

### ---

### ---

Google cloud SDK

Backendin esimerkki/malli: project is based on a realworld (repo)[https://github.com/gothinkster/node-express-realworld-example-app] Some things hasn't been changed since: tests/\* routes/profiles & tags

-Package.json tiedosto sisältää kaikki komennot

# Miten pääsee alkuun

backend ja frontend projektikansioiden täytyy olla samassa kansiossa (vierekkäin)

Molempien kansioiden sisällä on suoritettava komento: (install) npm i

Vaihtoehdot:

1 Käynnistetään back end ja frontend lokaalisti. -Tee molemmissa kansioissa: (ensin backend) npm run dev -käynnistää lokaaliversion (backend repon täytyy olla samassa parent hakemistossa apin kanssa)

Helpompi: 2 Käynnistetään lokaalisti vain frontend (käyttää backendin verkkoversiota) npm run app -käynnistä frontendin kohdalla lokaaliversion, joka hakee dataa google cloud serveriltä

# Miten tehdään Deployment

seuraava komento vaatii (Google Cloud SDK)[https://cloud.google.com/sdk] asennusta STAGING npm run deploy-stg -frontend repossa buildaa ja deployaa loruplay2 stg projektiin, jonne pääsyä on rajattu GCP palomuuriissa

npm run deploy -frontendin kohdalla buildaa, siirtää tiedostot backend public kansioon, ja käynnistää backendin siirto Google App Engineen, sama komento on käytettävissä backendin kohdalla

Miksi / Tavoitteet: Loru Games Oy:n tulee pystyä kehittämään alustaa eteenpäin vaikka avainhenkilöitä poistuisi tai vaihtuisi.

Jevgeniltä: Miikalle pää oikeudet kaikkiin repositoreihin ja pilviin.

Backend: Onko siihen käytetty templatea? Mitä templateja. Linkit. https://github.com/gothinkster/node-express-realworld-example-app Miten backendistä päivitetään uusi versio?

Database: MongoDB, mistä löytyy GCloudissa? MongoDB pyörii Mongon omassa GCloudissa

Front: Mikä template? Linkki. https://pro.ant.design/ Mitä muita valmiita komponentteja on käytetty. Linkit. Slack palautekomponentti -> backendiin ja sieltä slackiin

# Koodin formatointi

Asenna vscode extensionit: Prettier ja Eslint sekä import sorter Lisää VScode asetuksiin (mene json moodessa): { "editor.formatOnSave" : true, "[typescript]": { "editor.defaultFormatter": "esbenp.prettier-vscode", }, }

import sorter asetuksin laita: Remove Unused Default Imports ja Remove Unused Imports

React JS pääosassa Typescript osaaminen plussaa Kaavio:

# Ant Design Pro

This project is initialized with [Ant Design Pro](https://pro.ant.design). Follow is the quick guide for how to use.

## Environment Prepare

Install `node_modules`:

```bash
npm install
```

or

```bash
yarn
```

## Provided Scripts

Ant Design Pro provides some useful script to help you quick start and build with web project, code style check and test.

Scripts provided in `package.json`. It's safe to modify or add additional script:

### Start project

```bash
npm start
```

### Build project

```bash
npm run build
```

### Check code style

```bash
npm run lint
```

You can also use script to auto fix some lint error:

```bash
npm run lint:fix
```

### Test code

```bash
npm test
```

## More

You can view full document on our [official website](https://pro.ant.design). And welcome any feedback in our [github](https://github.com/ant-design/ant-design-pro).
