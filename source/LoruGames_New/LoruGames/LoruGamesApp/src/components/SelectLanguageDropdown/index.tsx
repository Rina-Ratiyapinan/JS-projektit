import React, { useEffect } from 'react';
import { Select } from 'antd';
import { languages } from './languages';
import SingleLanguageWithFlag from './SingleLanguageWithFlag';
import RecentLanguagesOptions from './RecentLanguagesOptions';
import { FormattedMessage, getLocale} from 'umi';

type SelectLanguageDropdownProps = {
    showRecentSelections?: boolean          // Shows three most recent language selections
    onChange?: (lang: string) => void       // Callback function when language is changed
    size?: 'large' | 'middle' | 'small',
    value?: string                          // Value
}

export default function (props: SelectLanguageDropdownProps) {
    const { value, onChange } = props;
    const { showRecentSelections = false } = props;

    const getUserLanguage = () => {
        const langCode = getLocale().split('-')[0];  // Get the language code. fi-FI -> fi
        if (languages.find(l => l.code === langCode)) {     // Check if the language exists in languages
            return langCode;
        }
        return 'en';
    }
    const handleLanguageSelect = (language: any) => {
        const recentSelection = localStorage.getItem('recentLanguages');
       
        const selections = (recentSelection ? JSON.parse(recentSelection) : [])
            .filter((i: string) => i !== language)  // Filter selected language away so we don't get duplicates
            .slice(0, 2) // Slice array to size
        selections
            .unshift(language)  // Add to first

        // Store recent countries in localstorage as string
        localStorage.setItem('recentLanguages', JSON.stringify(selections));

        //console.log(language)
        
        if (onChange) onChange(language)
    }

    // if value(=language) is not set, get language from browser and change to it.
    useEffect(() => {
        if (!value && onChange) onChange(getUserLanguage())
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <Select placeholder={<FormattedMessage id="component.lorug.language.select-language" />} onChange={handleLanguageSelect}
            value={value}
            size={props.size ?? 'middle'}
            style={{ minWidth: '130px'}}
            showSearch
            filterOption={(input, option) => {
                if (!option) return false;
                // check if option's key contains search string
                // option's key = "<english name>-<native name>"
                return (option.key as string).toLowerCase().includes(input.toLowerCase())

            }}
        >
            {showRecentSelections && RecentLanguagesOptions()}
            {languages.map((l) => (
                <Select.Option key={l.name + '-'+ l.nativeName} value={l.code}>
                    <SingleLanguageWithFlag language={l} />
                </Select.Option>
            ))}
        </Select>

    )
}
