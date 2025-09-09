export const parseSkillData = (rawData: any): ParsedSkillData => {
    const stats = {
        totalCount: 0,  // sum of all count values (skills.skillData.count)
        totalSkill: 0,  // sum all the skill values
        totalSkillData: 0, // total number of questions * users
        setTotals: {}
    };
    // Loop through every active set
    (rawData.skills as Skills[]).forEach((skillSet) => {

        // sum user's skillData (count and skill values)...
        const skillAndCountSum = skillSet.skillData.reduce((p, c) => {
            return {
                skill: p.skill + c.skill,
                count: p.count + c.count,
            }
        }, { skill: 0, count: 0 });
        if (!stats.setTotals[skillSet.exerciseId.title])
            stats.setTotals[skillSet.exerciseId.title] = { skill: 0, count: 0 }
        stats.setTotals[skillSet.exerciseId.title].skill += skillAndCountSum.skill;
        stats.setTotals[skillSet.exerciseId.title].count += skillAndCountSum.count;
        // .. and add it to stats
        stats.totalCount += skillAndCountSum.count;
        stats.totalSkill += skillAndCountSum.skill;
        stats.totalSkillData += skillSet.skillData.length;
    })
    return stats;
}