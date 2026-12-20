interface MatchBreakdown {
    mutualSkillMatch: number;
    categoryOverlap: number;
    availabilityCompat: number;
    experienceCompat: number;
    trustScore: number;
}
export interface MatchResult {
    user: any;
    score: number;
    breakdown: MatchBreakdown;
    matchReasons: string[];
}
export declare function getMatchesForUser(userId: string, page?: number, limit?: number, filters?: Record<string, any>): Promise<{
    results: MatchResult[];
    total: number;
}>;
export declare function getMatchScore(userAId: string, userBId: string): Promise<MatchResult | null>;
export {};
//# sourceMappingURL=matching.service.d.ts.map