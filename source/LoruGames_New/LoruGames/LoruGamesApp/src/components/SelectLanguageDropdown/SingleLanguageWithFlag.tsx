import React from 'react';
import type { Language } from "./languages";
const SingleLanguageWithFlag = ({ language }: { language: Language }) => {
    return (
        <>
            <span>{language.name}</span>
        </>
    );
}
export default SingleLanguageWithFlag;