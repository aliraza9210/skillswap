import { User } from '../models/User.model';
import { Availability } from '../models/Availability.model';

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

const EXPERIENCE_ORDER = ['beginner', 'intermediate', 'advanced', 'expert'];

function calcMutualSkillMatch(
  userATeach: string[],
  userALearn: string[],
  userBTeach: string[],
  userBLearn: string[]
): { score: number; reasons: string[]; teachNames: string[]; learnNames: string[] } {
  const reasons: string[] = [];

  // A → B direction: A can teach what B wants to learn
  const aTeachIds = new Set(userATeach.map(String));
  const bLearnIds = new Set(userBLearn.map(String));
  const aToBMatches = [...aTeachIds].filter((id) => bLearnIds.has(id));

  // B → A direction: B can teach what A wants to learn
  const bTeachIds = new Set(userBTeach.map(String));
  const aLearnIds = new Set(userALearn.map(String));
  const bToAMatches = [...bTeachIds].filter((id) => aLearnIds.has(id));

  const aToB = aLearnIds.size > 0 ? bToAMatches.length / aLearnIds.size : 0;
  const bToA = bLearnIds.size > 0 ? aToBMatches.length / bLearnIds.size : 0;

  const score = (aToB + bToA) / 2;
  return { score, reasons, teachNames: aToBMatches, learnNames: bToAMatches };
}

function calcExperienceCompat(expA?: string, expB?: string): number {
  if (!expA || !expB) return 0.5; // neutral
  const idxA = EXPERIENCE_ORDER.indexOf(expA);
  const idxB = EXPERIENCE_ORDER.indexOf(expB);
  const diff = Math.abs(idxA - idxB);
  // Complementary levels (e.g., advanced teaching beginner) = good match
  if (diff === 0) return 0.7; // same level = decent
  if (diff === 1) return 1.0; // adjacent = best
  if (diff === 2) return 0.8;
  return 0.6;
}

function calcTrustScore(
  ratingA: number,
  completedA: number,
  ratingB: number,
  completedB: number
): number {
  const normalizedRating = ((ratingA + ratingB) / 2) / 5;
  const normalizedCompleted = Math.min((completedA + completedB) / 20, 1);
  return normalizedRating * 0.6 + normalizedCompleted * 0.4;
}

function calcAvailabilityCompat(
  scheduleA?: any[],
  scheduleB?: any[]
): number {
  if (!scheduleA?.length || !scheduleB?.length) return 0.5;

  const daysA = new Set(
    scheduleA.filter((s) => s.isAvailable && s.slots.length > 0).map((s) => s.day)
  );
  const daysB = new Set(
    scheduleB.filter((s) => s.isAvailable && s.slots.length > 0).map((s) => s.day)
  );

  const sharedDays = [...daysA].filter((d) => daysB.has(d)).length;
  const totalDays = new Set([...daysA, ...daysB]).size;

  return totalDays > 0 ? sharedDays / totalDays : 0.5;
}

export async function getMatchesForUser(
  userId: string,
  page = 1,
  limit = 20,
  filters: Record<string, any> = {}
): Promise<{ results: MatchResult[]; total: number }> {
  const currentUser = await User.findById(userId)
    .populate('skillsTeach', '_id name category')
    .populate('skillsLearn', '_id name category');

  if (!currentUser) return { results: [], total: 0 };

  const currentAvailability = await Availability.findOne({ user: userId });

  // Build query: exclude self, suspended, inactive
  const query: Record<string, any> = {
    _id: { $ne: userId },
    isActive: true,
    isSuspended: false,
    isProfileComplete: true,
  };

  if (filters.experience) query['profile.experience'] = filters.experience;
  if (filters.minRating) query['stats.rating'] = { $gte: Number(filters.minRating) };
  if (filters.language) query['profile.languages'] = filters.language;
  if (filters.verified) query['verification.email'] = true;

  const candidateUsers = await User.find(query)
    .populate('skillsTeach', '_id name category')
    .populate('skillsLearn', '_id name category')
    .limit(200) // score top 200, then paginate
    .lean();

  const currentTeachIds = (currentUser.skillsTeach as any[]).map((s) => String(s._id));
  const currentLearnIds = (currentUser.skillsLearn as any[]).map((s) => String(s._id));

  const scored: MatchResult[] = [];

  for (const candidate of candidateUsers) {
    const candidateTeachIds = (candidate.skillsTeach as any[]).map((s) => String(s._id));
    const candidateLearnIds = (candidate.skillsLearn as any[]).map((s) => String(s._id));

    const { score: mutualScore, teachNames, learnNames } = calcMutualSkillMatch(
      currentTeachIds,
      currentLearnIds,
      candidateTeachIds,
      candidateLearnIds
    );

    // Skip if no overlap at all
    if (mutualScore === 0 && teachNames.length === 0 && learnNames.length === 0) continue;

    const candidateAvail = await Availability.findOne({ user: candidate._id }).lean();

    const breakdown: MatchBreakdown = {
      mutualSkillMatch: mutualScore,
      categoryOverlap: 0.5, // simplified — full implementation would check category IDs
      availabilityCompat: calcAvailabilityCompat(
        currentAvailability?.schedule,
        candidateAvail?.schedule
      ),
      experienceCompat: calcExperienceCompat(
        currentUser.profile.experience,
        (candidate as any).profile.experience
      ),
      trustScore: calcTrustScore(
        currentUser.stats.rating,
        currentUser.stats.completedExchanges,
        (candidate as any).stats.rating,
        (candidate as any).stats.completedExchanges
      ),
    };

    const totalScore = Math.round(
      breakdown.mutualSkillMatch * 50 +
        breakdown.categoryOverlap * 15 +
        breakdown.availabilityCompat * 15 +
        breakdown.experienceCompat * 10 +
        breakdown.trustScore * 10
    );

    // Build human-readable reasons
    const reasons: string[] = [];
    const currentTeachNames = (currentUser.skillsTeach as any[]).map((s) => s.name);
    const currentLearnNames = (currentUser.skillsLearn as any[]).map((s) => s.name);
    const candTeachNames = (candidate.skillsTeach as any[]).map((s) => s.name);
    const candLearnNames = (candidate.skillsLearn as any[]).map((s) => s.name);

    const youTeachTheyWant = currentTeachNames.filter((n) => candLearnNames.includes(n));
    const theyTeachYouWant = candTeachNames.filter((n) => currentLearnNames.includes(n));

    for (const skill of youTeachTheyWant) {
      reasons.push(`✓ You can teach ${skill}`);
      reasons.push(`✓ They want to learn ${skill}`);
    }
    for (const skill of theyTeachYouWant) {
      reasons.push(`✓ They can teach ${skill}`);
      reasons.push(`✓ You want to learn ${skill}`);
    }

    scored.push({
      user: candidate,
      score: Math.min(100, totalScore),
      breakdown,
      matchReasons: reasons,
    });
  }

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  const total = scored.length;
  const start = (page - 1) * limit;
  const results = scored.slice(start, start + limit);

  return { results, total };
}

export async function getMatchScore(
  userAId: string,
  userBId: string
): Promise<MatchResult | null> {
  const { results } = await getMatchesForUser(userAId, 1, 500);
  return results.find((r) => String(r.user._id) === userBId) || null;
}
