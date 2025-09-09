import React, { useEffect } from 'react';
import { getLocale, history } from 'umi';

export default () => {
  const selectedLang = window.utils.findProperLanguage(getLocale());
  const pdfLink = `${window.urls.storagePDF}${selectedLang}_USPrivacyLawCompliance.pdf`;

  useEffect(() => {
    document.location.replace(pdfLink);
  }, []);
  return null;
};
