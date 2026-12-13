export type MaterialKind = 'disease' | 'curse' | 'parasite' | 'affliction' | 'generator' | 'track' | 'event' | 'template';
export type ProgressionMode = 'manual' | 'stages' | 'successes' | 'cumulative' | 'failures' | 'scale' | 'timer';
export type CheckTrigger = 'manual' | 'interval' | 'rest';
export interface DiseaseMechanics {
    mode: ProgressionMode;
    trigger: CheckTrigger;
    intervalMinutes: number | null;
    dc: number | null;
    target: number;
    failureHpDice: string | null;
    effectIntervalMinutes: number | null;
    effectDice: string | null;
    effectLabel: string;
    /** Absent in older journals, where a periodic effect always dealt damage. */
    effectKind?: 'max-hp';
}
export interface DiseaseEntry {
    initialStage?: number;
    id: string;
    index: number;
    name: string;
    nameRu: string;
    aliases: string[];
    family: string;
    sourceGroup: string;
    infection: string;
    incubation: string;
    effects: string;
    progression: string;
    treatment: string;
    status: string;
    kind: MaterialKind;
    transmissionTags: string[];
    impactTags: string[];
    progressionTags: string[];
    treatmentTags: string[];
    pace: string;
    infectionDc: number | null;
    relatedIds: string[];
    readiness: 'prepared' | 'review';
    questions: string[];
    mechanics: DiseaseMechanics;
    sourceIndex: DiseaseSourceIndex;
    conversion?: DiseaseConversion;
}
export type DiseaseTextFields = Pick<DiseaseEntry, 'infection' | 'incubation' | 'effects' | 'progression' | 'treatment' | 'status'>;
export interface DiseaseConversionSource {
    id: string;
    edition: string;
    url: string;
    locator: string;
    summary: string;
}
export interface DiseaseDcConversion {
    purpose: string;
    method: 'reference-profile' | 'pf2-author-calculator' | 'design';
    sourceDc: number | null;
    targetDc: number;
    sourceBonus?: number;
    targetBonus?: number;
    note: string;
}
export interface DiseaseConversion {
    version: string;
    reviewedOn: string;
    target: '5.5e / 2024';
    source: DiseaseConversionSource;
    changes: string[];
    ruleIds: string[];
    dc: DiseaseDcConversion[];
    previousAdaptation: DiseaseTextFields;
    abilityLoss?: AbilityDiseaseProfile;
    variantId?: string;
    track?: DiseaseTrackProfile;
    fourELevel?: FourELevelProfile;
}
export interface FourELevelProfile {
    level: number;
    levelOf: 'source' | 'patient';
    check: 'rest' | 'turn';
    minLevel?: number;
    formula?: 'source-level' | 'two-thirds-source-level' | 'sun';
    /** Worms of Kyuss keeps checking even on its highest stage. */
    recurringFinalStage?: 2;
    usesTier?: true;
    /** Penalty to Constitution saves at both intermediate stages. */
    savePenalty: 0 | 2;
}
/** Manual Unchained variant; never combined with the Core ability-loss profile. */
export interface DiseaseTrackProfile {
    track: 'physical' | 'mental' | 'dual' | 'leprosy';
    dc: number;
    intervalMinutes: number;
    cureSuccesses: 2 | 3 | null;
    startStage: 1 | 2;
    endStage: 3 | 7;
}
export type DiseaseAbility = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';
export type AbilityLossDialect = 'dnd3' | 'pf1';
export interface AbilityDiseaseProfile {
    dialect: AbilityLossDialect;
    damage: { ability: DiseaseAbility; dice: string }[];
    infectionDc: number;
    progressionDc: number;
    intervalMinutes: number;
    onsetEffect: 'automatic-damage' | 'saving-throw';
    cureSuccesses: 2 | 3 | null;
    cureMagic: 'restoration' | 'paired-curse-and-disease';
    drainOnSecondaryFailure?: DiseaseAbility;
    blindnessThreshold?: 2 | 3;
    fatigue?: boolean;
    ghoulAfterDeath?: boolean;
}
export type DiseaseSourceStatus = 'confirmed' | 'bibliography' | 'candidate' | 'unresolved';
export interface DiseaseSourceBook {
    id: string;
    title: string;
    code: string;
    edition: string;
    kind: 'book' | 'magazine' | 'article' | 'novel' | 'game';
    issue?: string;
}
export interface DiseaseSourceReference {
    bookId: string;
    status: Exclude<DiseaseSourceStatus, 'unresolved'>;
    scope: 'name' | 'lore' | 'creature' | 'spell' | 'rules';
    locator: string | null;
    evidenceUrl: string;
    note: string;
}
export interface DiseaseSourceIndex {
    status: DiseaseSourceStatus;
    references: DiseaseSourceReference[];
    note: string;
    checkedOn: string;
}
export interface LocalDiseaseCharacter {
    id: string;
    name: string;
    notes: string;
}
export type CasePhase = 'incubation' | 'active' | 'recovered' | 'closed' | 'exposure';
export interface CaseState {
    mechanics: DiseaseMechanics;
    onsetAt: number;
    phase: CasePhase;
    stage: number;
    successes: number;
    failures: number;
    scale: number;
    damage: number;
    hpLoss: number;
    exhaustion: number;
    nextCheckAt: number | null;
    nextEffectAt: number | null;
    lastRestAt: number | null;
    pendingRestAt: number | null;
}
export interface DiseaseCaseEvent {
    id: string;
    at: number;
    kind: string;
    text: string;
    before: CaseState | null;
}
export interface LocalDiseaseCase extends CaseState {
    id: string;
    characterId: string;
    diseaseId: string;
    snapshot: {
        initialStage?: number;
        name: string;
        nameEn: string;
        infection: string;
        effects: string;
        progression: string;
        treatment: string;
        version: string;
        variantId?: string;
    };
    exposedAt: number;
    visibility: 'hidden' | 'symptoms' | 'diagnosis';
    contagious: 'unknown' | 'yes' | 'no';
    notes: string;
    events: DiseaseCaseEvent[];
}
export interface DiseaseWorkspaceStore {
    schemaVersion: 1;
    revision: number;
    title: string;
    minute: number;
    characters: LocalDiseaseCharacter[];
    cases: LocalDiseaseCase[];
    favorites: string[];
}
export interface DueDiseaseEvent {
    caseId: string;
    kind: 'onset' | 'check' | 'effect' | 'timer' | 'rest' | 'warning';
    at: number;
    label: string;
}
