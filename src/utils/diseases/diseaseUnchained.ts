import type { DiseaseTrackProfile } from '../../types/diseases/disease';

export interface DiseaseTrackState { stage: number; streak: number }
function validate(profile: DiseaseTrackProfile, state: DiseaseTrackState): void {
    if (!['physical', 'mental', 'dual', 'leprosy'].includes(profile.track) || !Number.isInteger(profile.dc) || profile.dc < 1 ||
        ![2, 3, null].includes(profile.cureSuccesses) || profile.startStage !== (profile.track === 'dual' ? 2 : 1) ||
        profile.endStage !== (profile.track === 'leprosy' ? 3 : 7) || !Number.isInteger(profile.intervalMinutes) || profile.intervalMinutes < 1 ||
        !Number.isInteger(state.stage) || state.stage < 0 || state.stage > profile.endStage ||
        (profile.track === 'dual' && state.stage === 1) || !Number.isInteger(state.streak) || state.streak < 0 ||
        state.streak >= (profile.cureSuccesses ?? 1) || ((state.stage === 0 || state.stage === profile.endStage) && state.streak !== 0))
        throw new Error('Некорректный профиль или состояние шкалы Unchained.');
}
/** Pure diagnostic transition. The website keeps these tracks manual. */
export function stepDiseaseTrack(profile: DiseaseTrackProfile, state: DiseaseTrackState, success: boolean): DiseaseTrackState {
    validate(profile, state);
    if (state.stage === 0 || state.stage === profile.endStage) return { ...state };
    if (!success) return { stage: Math.min(profile.endStage, state.stage + 1), streak: 0 };
    if (profile.cureSuccesses === null) return { ...state };
    const streak = state.streak + 1;
    if (streak < profile.cureSuccesses) return { stage: state.stage, streak };
    const previous = profile.track === 'dual' && state.stage === 2 ? 0 : state.stage - 1;
    return { stage: previous, streak: 0 };
}

/** Both translated physical and mental weakened penalize Constitution saves by 2. */
export function diseaseTrackSavePenalty(profile: DiseaseTrackProfile, stage: number): number {
    validate(profile, { stage, streak: 0 });
    return profile.track !== 'leprosy' && stage >= 2 ? 2 : 0;
}
