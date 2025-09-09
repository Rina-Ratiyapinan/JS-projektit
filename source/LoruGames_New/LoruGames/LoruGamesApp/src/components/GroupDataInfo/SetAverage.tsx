import React from 'react';
import StatsCard from "./StatsCard";

type SetAverageProps = {
    data: AvgSkills['data']['0'] | AvgSkills['data'],
    findBest?: boolean
}
/**
 * ### Displays the best average of a given set. If multiple sets 
 * are given, picks one at random
 */
export default function SetAverage({ data, findBest = true }: SetAverageProps) {

    let set: AvgSkills['data']['0'];
    // If prop data = object, use that
    if (data.constructor.name === 'Object' && data.length > 0) {
        set = data as AvgSkills['data']['0'];
    } 
    // Else if array is passed to props, pick one at random
    else if (data.constructor.name === 'Array' && data.length > 0) {
        const len = data.length as number;
        set = data[ Math.floor((Math.random() * len)) ];
    }
    else return null;

    const TheBest: { name: string, avgSkill: number | undefined } = { name: '', avgSkill: undefined }
    // Find the best average
    for (const [key, value] of Object.entries(set)) {
        if (typeof value !== 'object') continue; // to filter out the title key
        // If better player found
        const diff = value.avgSkill - (TheBest.avgSkill || 0);
        if (!TheBest.avgSkill || (findBest && diff > 0) || (!findBest && diff < 0)) {
            TheBest.avgSkill = value.avgSkill
            TheBest.name = key
        }
    }
    if (!TheBest.avgSkill) return null;
    return (
        <StatsCard hardCodedTitle={`${findBest ? 'Paras' : 'Huonoin'} KA @ ${set.title}`} value={TheBest.name + ' / ' + TheBest.avgSkill} large/>
    )
}