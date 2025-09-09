
type ParsedSkillData = {
    totalCount: number,
    totalSkill: number,
    totalSkillData: number,
    setTotals: Record<string, {
            count: number,
            value: number,
        }>
}
interface AvgSkills {
    count: number,
    data: [
        {
            [key: string]: {
                avgSkill: number,
                totalCount: number,
                viewedPerc: number,
            },
            title: string
        }
    ],
    users: string[],
}
interface Skills {
    id: string;
    userId: {
        _id: string;
        fullName: string;
        email: string;
    };
    exerciseId: {
        _id: string;
        title: string;
    };
    skillData: {
        id: number;
        skill: number;
        count: number;
    }[];
    updatedAt: Date;
}
