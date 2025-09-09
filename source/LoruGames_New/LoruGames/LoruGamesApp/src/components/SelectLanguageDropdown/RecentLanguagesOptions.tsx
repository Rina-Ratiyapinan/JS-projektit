import React from 'react';
import { Select } from "antd";
import SingleLanguageWithFlag from './SingleLanguageWithFlag';

import { languages } from "./languages";
import type { Language } from './languages';

const RecentLanguagesOptions = () => {
    const recent = localStorage.getItem('recentLanguages');
    if (!recent) return null;
    const recentList = JSON.parse(recent)
        .filter((l: any) => l)
        .map((code: any) => {
            return languages.find(language => language.code === code)
        }) as Language[]
    return (
        <>
            {recentList.map((lang, i) => {
                if (!lang?.code) return '';
                return (
                    <Select.Option 
                        key={lang.code+'fav'}
                        value={lang.code}
                        style={ i == recentList.length-1 ? { borderBottom: '1px solid lightgray', marginBottom: 10} : undefined }
                    >
                        <SingleLanguageWithFlag language={lang} />
                    </Select.Option>
                )
            })}
        </>
    )
}
export default RecentLanguagesOptions;