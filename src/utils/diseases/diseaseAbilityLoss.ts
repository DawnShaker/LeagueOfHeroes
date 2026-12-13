import type { AbilityLossDialect, DiseaseAbility } from '../../types/diseases/disease';

/** Diagnostic rules for the manual catalog, not an edit to a saved hero or resource ledger. */
export interface AbilityLossState {
    baseScore: number;
    temporaryLoss: number;
    permanentLoss: number;
}
function validate(state: AbilityLossState, dialect: AbilityLossDialect): void {
    if (!['dnd3', 'pf1'].includes(dialect) || !Number.isInteger(state.baseScore) || state.baseScore < 1 || state.baseScore > 30 ||
        !Number.isInteger(state.temporaryLoss) || state.temporaryLoss < 0 || state.temporaryLoss > 1000000 ||
        !Number.isInteger(state.permanentLoss) || state.permanentLoss < 0 || state.permanentLoss > state.baseScore ||
        (dialect === 'dnd3' && state.temporaryLoss + state.permanentLoss > state.baseScore))
        throw new Error('Некорректный учёт повреждения характеристики.');
}
const modifier = (score: number) => Math.floor((score - 10) / 2);

export function convertedAbilityLoss(state: AbilityLossState, dialect: AbilityLossDialect, ability: DiseaseAbility) {
    validate(state, dialect);
    const scoreAfterDrain = state.baseScore - state.permanentLoss;
    const score = dialect === 'dnd3' ? scoreAfterDrain - state.temporaryLoss : scoreAfterDrain;
    const temporaryPenalty = dialect === 'pf1' ? Math.floor(state.temporaryLoss / 2) : modifier(scoreAfterDrain) - modifier(score);
    const permanentPenalty = modifier(state.baseScore) - modifier(scoreAfterDrain);
    const depleted = dialect === 'dnd3' ? score === 0 : state.temporaryLoss >= scoreAfterDrain;
    const condition = !depleted ? null : ability === 'con' ? 'dead' : dialect === 'dnd3' && (ability === 'str' || ability === 'dex') ? 'paralyzed' : 'unconscious';
    return { score, scoreAfterDrain, temporaryPenalty, permanentPenalty, modifierPenalty: temporaryPenalty + permanentPenalty, condition } as const;
}

/** A failed secondary save changes ONE point into drain; it never adds a point. */
export function applyAbilityDiseaseDamage(state: AbilityLossState, dialect: AbilityLossDialect, rolled: number, drainOne = false) {
    validate(state, dialect);
    if (!Number.isInteger(rolled) || rolled < 0 || rolled > 1000)
        throw new Error('Величина повреждения должна быть целым числом 0–1000.');
    const applied = dialect === 'dnd3' ? Math.min(rolled, state.baseScore - state.temporaryLoss - state.permanentLoss) : rolled;
    const permanent = drainOne && applied > 0 ? Math.min(1, state.baseScore - state.permanentLoss) : 0;
    const next = { ...state, temporaryLoss: state.temporaryLoss + applied - permanent, permanentLoss: state.permanentLoss + permanent };
    validate(next, dialect);
    return { state: next, applied, temporaryAdded: applied - permanent, permanentAdded: permanent };
}

/** One daily recovery allowance PER ABILITY, not once for every disease. */
export function recoverTemporaryAbilityLoss(state: AbilityLossState, dialect: AbilityLossDialect, infected: boolean): AbilityLossState {
    validate(state, dialect);
    if (dialect === 'pf1' && infected) return { ...state };
    return { ...state, temporaryLoss: Math.max(0, state.temporaryLoss - 1) };
}

/** This restores the chosen ability only; ending an infection is a separate operation. */
export function restoreConvertedAbility(state: AbilityLossState): AbilityLossState {
    validate(state, 'pf1');
    return { ...state, temporaryLoss: 0, permanentLoss: 0 };
}

export function constitutionAbilityHpLoss(maximumBefore: number, hitDice: number, modifierPenalty: number): number {
    if (!Number.isInteger(maximumBefore) || maximumBefore < 0 || maximumBefore > 1000000 ||
        !Number.isInteger(hitDice) || hitDice < 1 || hitDice > 1000 || !Number.isInteger(modifierPenalty) || modifierPenalty < 0)
        throw new Error('Для расчёта нужны максимум хитов, число Костей Хитов и неотрицательный штраф.');
    const newMaximum = Math.max(Math.min(maximumBefore, hitDice), maximumBefore - hitDice * modifierPenalty);
    return maximumBefore - newMaximum;
}
