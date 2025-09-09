import request from '@/utils/request';
import { AutoComplete } from 'antd';
import React, { useEffect, useState } from 'react';

type AutoCompleteInputProps = {
    placeholder: string,
    endPoint: string,       // API endpoint
    delayTime?: number,
    textMinLength?: number,
    onChange?: (val: string) => void,    // Callback when value changes, needed for Form.Item
    value?: string,                      // Default value, needed for Form.Item
}
const AutoCompleteInput = ({ placeholder, endPoint, delayTime = 500, textMinLength = 3, onChange, value = '' }: AutoCompleteInputProps) => {
    const [suggestions, setSuggestions] = useState<{ value: string }[]>([]);
    const [timerId, setTimerId] = useState<undefined | NodeJS.Timeout>();

    const handleTextChange = (newValue: string) => {

        if (onChange) onChange(newValue);

        if (newValue.length < textMinLength) return;
        // If timer active/waiting, clear it
        if (timerId) clearTimeout(timerId);
        const tid = setTimeout(async () => {
            try {
                const result = await request.get(`${endPoint}${newValue}`)
                if (result.status !== 404) {
                    setSuggestions(result);
                }
            } catch (e) {
                setSuggestions([]);
            }
        }, delayTime)
        setTimerId(tid);
    }
    useEffect(() => {
        return () => { if (timerId) clearTimeout(timerId) }
    })
    return (
            <AutoComplete placeholder={placeholder} options={suggestions} onChange={handleTextChange} defaultValue={value} />
    )
};

export default AutoCompleteInput;