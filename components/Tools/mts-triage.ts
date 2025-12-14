/* mts-triage.ts
   Malaysian Triage Scale (New Revised Version 2022) - logic module.
*/

export type TriageLevel = 1 | 2 | 3 | 4 | 5;

export const TIME_TO_TREATMENT_MINUTES: Record<TriageLevel, string> = {
  1: "0 minutes",
  2: "under 10 minutes",
  3: "under 30 minutes",
  4: "under 60 minutes",
  5: "under 90 minutes",
};

export type PatientGroup = "adult" | "paeds";

export type TriageMode = "primary" | "secondary" | "combined";

function minLevel(levels: Array<TriageLevel | null | undefined>): TriageLevel | null {
  const filtered = levels.filter((x): x is TriageLevel => x != null);
  if (filtered.length === 0) return null;
  return filtered.reduce((a, b) => (a < b ? a : b));
}

function clampToLevel2to5(lvl: TriageLevel): Exclude<TriageLevel, 1> {
  if (lvl === 1) return 2;
  return lvl;
}

export type SafetyFlag =
  | "COVID_PANDEMIC_INFLUENZA"
  | "TB_ACTIVE_UNTREATED"
  | "MENINGOCOCCAEMIA"
  | "CRE_MRSA_MDR"
  | "EBOLA_REEMERGING"
  | "ORGANOPHOSPHATE"
  | "CHEMICAL_EYES_ENT"
  | "HAZMAT_CHEMICAL"
  | "HAZMAT_INHALED"
  | "HAZMAT_RADIOACTIVE"
  | "AGGRESSIVE_PERSON"
  | "POTENTIALLY_VIOLENT"
  | "VIOLENT_WEAPONS";

export type SafetyAction =
  | "ISOLATION_NEG_PRESSURE_MASK_HANDHYGIENE"
  | "ISOLATION_ROOM_MASK_HANDHYGIENE"
  | "DECONTAM_REMOVE_CLOTHES_SHOWER"
  | "DECONTAM_EYE_ENT_WASHOFF"
  | "HAZMAT_INHALED_NEG_PRESSURE_EARLY_AIRWAY_ANTIDOTE"
  | "RADIATION_SURVEY_URGENT"
  | "DEESCALATE_ACTIVATE_TRAINED_TEAM_POLICE_CODE_GREY"
  | "RESTRAINT_SEDATION_HOLDING_AREA";

export function mapSafetyFlagsToActions(flags: SafetyFlag[]): SafetyAction[] {
  const out = new Set<SafetyAction>();

  for (const f of flags) {
    switch (f) {
      case "COVID_PANDEMIC_INFLUENZA":
      case "TB_ACTIVE_UNTREATED":
      case "MENINGOCOCCAEMIA":
      case "HAZMAT_INHALED":
        out.add("ISOLATION_NEG_PRESSURE_MASK_HANDHYGIENE");
        if (f === "HAZMAT_INHALED") out.add("HAZMAT_INHALED_NEG_PRESSURE_EARLY_AIRWAY_ANTIDOTE");
        break;

      case "CRE_MRSA_MDR":
      case "EBOLA_REEMERGING":
        out.add("ISOLATION_ROOM_MASK_HANDHYGIENE");
        break;

      case "ORGANOPHOSPHATE":
      case "HAZMAT_CHEMICAL":
        out.add("DECONTAM_REMOVE_CLOTHES_SHOWER");
        break;

      case "CHEMICAL_EYES_ENT":
        out.add("DECONTAM_EYE_ENT_WASHOFF");
        break;

      case "HAZMAT_RADIOACTIVE":
        out.add("DECONTAM_REMOVE_CLOTHES_SHOWER");
        out.add("RADIATION_SURVEY_URGENT");
        break;

      case "AGGRESSIVE_PERSON":
      case "POTENTIALLY_VIOLENT":
      case "VIOLENT_WEAPONS":
        out.add("DEESCALATE_ACTIVATE_TRAINED_TEAM_POLICE_CODE_GREY");
        out.add("RESTRAINT_SEDATION_HOLDING_AREA");
        break;
    }
  }

  return [...out];
}

/* ---------------------------
   PRIMARY TRIAGE (ADULT)
   ---------------------------
*/

export type AdultPrimaryInput = {
  // Critical first look - appearance
  cardiacArrest?: boolean; // Level 1
  notBreathing?: boolean; // Level 1
  majorTraumaInShock?: boolean; // Level 1
  severeRespDistress?: boolean; // Level 1
  notRespondingToCall?: boolean; // Level 1

  severeChestPain?: boolean; // Level 2
  severePain?: boolean; // Level 2
  ongoingSeizures?: boolean; // Level 2
  alteredMentalState?: boolean; // Level 2
  cannotCommunicate?: boolean; // Level 2
  cannotSitStandUnsupported?: boolean; // Level 2

  // Rapid assessment - respiratory distress
  respRequiresAssistedBreathing?: boolean; // Level 1
  spo2RoomAir?: number | null; // used vs cutoffs ( <90, 90-92, 92-94, >94 )
  respCannotSpeakOneWord?: boolean; // Level 1
  respConfusedLethargic?: boolean; // Level 1
  respShortPhrasesOnly?: boolean; // Level 2
  respAgitatedAnxious?: boolean; // Level 2
  wheezeExpRhonchiAirwayIntact?: boolean; // Level 2-3 support
  needsOxygenSupport?: boolean; // Level 3

  // Rapid assessment - shock state
  shockColdCyanosedPale?: boolean; // Level 1
  shockSevereTachyOrBrady?: boolean; // Level 1
  shockAbsentRadialPulse?: boolean; // Level 1
  shockTachyWeakPulses?: boolean; // Level 2
  shockConfused?: boolean; // Level 2
  shockSepticToxic?: boolean; // Level 2
  shockCRTgt2?: boolean; // Level 2
  shockCannotStandWalkUnsupported?: boolean; // Level 3

  // Rapid assessment - consciousness
  unresponsive?: boolean; // Level 1
  airwayUnprotected?: boolean; // Level 1
  confusedAgitatedDisoriented?: boolean; // Level 2
  obviousNeuroDeficits?: boolean; // Level 2
  abnormalPosturing?: boolean; // Level 2
  notFullyConscious?: boolean; // Level 3
  cannotSitUnsupported?: boolean; // Level 3

  // Rapid assessment - bleeding
  arterialLimbBleeding?: boolean; // Level 1
  activeUncontrolledBleeding?: boolean; // Level 1
  massiveVaginalBleed?: boolean; // Level 1

  severeFacialInjury?: boolean; // Level 2
  severePelvicInjury?: boolean; // Level 2
  activeVomitOrCoughBlood?: boolean; // Level 2
  suspectedVascularInjury?: boolean; // Level 2
  suspectedIntraAbdoBleedingEctopicAAA?: boolean; // Level 2
  compartmentSyndrome?: boolean; // Level 2

  bleedingFromFracturesOrWounds?: boolean; // Level 3
  menorrhagia?: boolean; // Level 3
  entBleeding?: boolean; // Level 3
  expandingHaematoma?: boolean; // Level 3
  knownBleedingDisorder?: boolean; // Level 3

  safetyFlags?: SafetyFlag[];
};

export type PrimaryTriageResult =
  | { disposition: "DIVERT_TO_TREATMENT_AREA"; triageLevel: 1 | 2 | 3; safetyActions: SafetyAction[] }
  | { disposition: "PROCEED_TO_SECONDARY_TRIAGE"; safetyActions: SafetyAction[] };

export function primaryTriageAdult(input: AdultPrimaryInput): PrimaryTriageResult {
  const safetyActions = mapSafetyFlagsToActions(input.safetyFlags ?? []);

  const criticalL1 =
    !!input.cardiacArrest ||
    !!input.notBreathing ||
    !!input.majorTraumaInShock ||
    !!input.severeRespDistress ||
    !!input.notRespondingToCall;

  if (criticalL1) return { disposition: "DIVERT_TO_TREATMENT_AREA", triageLevel: 1, safetyActions };

  const criticalL2 =
    !!input.severeChestPain ||
    !!input.severePain ||
    !!input.ongoingSeizures ||
    !!input.alteredMentalState ||
    !!input.cannotCommunicate ||
    !!input.cannotSitStandUnsupported;

  // Rapid assessment levels (Resp / Shock / Conscious / Bleeding)
  const respLevel = (() => {
    const s = input.spo2RoomAir;
    if (!!input.respRequiresAssistedBreathing || !!input.respCannotSpeakOneWord || !!input.respConfusedLethargic) return 1 as const;
    if (typeof s === "number" && s < 90) return 1 as const;
    if (!!input.respShortPhrasesOnly || !!input.respAgitatedAnxious) return 2 as const;
    if (typeof s === "number" && s >= 90 && s <= 92) return 2 as const;
    if (!!input.needsOxygenSupport) return 3 as const;
    if (typeof s === "number" && s > 92 && s <= 94) return 3 as const;
    return null;
  })();

  const shockLevel = (() => {
    if (!!input.shockColdCyanosedPale || !!input.shockSevereTachyOrBrady || !!input.shockAbsentRadialPulse) return 1 as const;
    if (!!input.shockTachyWeakPulses || !!input.shockConfused || !!input.shockSepticToxic || !!input.shockCRTgt2) return 2 as const;
    if (!!input.shockCannotStandWalkUnsupported) return 3 as const;
    return null;
  })();

  const consciousLevel = (() => {
    if (!!input.unresponsive || !!input.airwayUnprotected) return 1 as const;
    if (!!input.confusedAgitatedDisoriented || !!input.obviousNeuroDeficits || !!input.ongoingSeizures || !!input.abnormalPosturing) return 2 as const;
    if (!!input.notFullyConscious || !!input.cannotSitUnsupported) return 3 as const;
    return null;
  })();

  const bleedingLevel = (() => {
    if (!!input.arterialLimbBleeding || !!input.activeUncontrolledBleeding || !!input.massiveVaginalBleed) return 1 as const;
    if (
      !!input.severeFacialInjury ||
      !!input.severePelvicInjury ||
      !!input.activeVomitOrCoughBlood ||
      !!input.suspectedVascularInjury ||
      !!input.suspectedIntraAbdoBleedingEctopicAAA ||
      !!input.compartmentSyndrome
    )
      return 2 as const;
    if (
      !!input.bleedingFromFracturesOrWounds ||
      !!input.menorrhagia ||
      !!input.entBleeding ||
      !!input.expandingHaematoma ||
      !!input.knownBleedingDisorder
    )
      return 3 as const;
    return null;
  })();

  const rapidLevel = minLevel([respLevel, shockLevel, consciousLevel, bleedingLevel]);

  const finalPrimary = minLevel([criticalL2 ? 2 : null, rapidLevel]) as (1 | 2 | 3 | null);

  if (finalPrimary != null) return { disposition: "DIVERT_TO_TREATMENT_AREA", triageLevel: finalPrimary, safetyActions };

  return { disposition: "PROCEED_TO_SECONDARY_TRIAGE", safetyActions };
}

/* ---------------------------
   SECONDARY TRIAGE (ADULT): Vitals + ECG + Glucose + Complaints
*/

export type AdultVitals = {
  sbp?: number | null;
  dbp?: number | null;
  hr?: number | null;
  rr?: number | null;
  spo2?: number | null;
  tempC?: number | null;
  gcs?: number | null;
  gcsDrop?: number | null;
  painScore?: number | null;

  // symptom flags needed for BP cutoffs / fever “appears”
  hypertensiveSymptoms?: boolean;
  mildHypertensiveSymptoms?: boolean;
  appearsSepticIll?: boolean;
  immunocompromised?: boolean;
  appearsUnwell?: boolean;
  historyOfFever?: boolean;
  noDocumentedFever?: boolean;
};

export type AdultECG = {
  wideComplexTachycardia?: boolean; // L2
  narrowComplexTachyOver150?: boolean; // L2
  bradyUnder40?: boolean; // L2
  stElevationOrDepression?: boolean; // L2

  afOver100?: boolean; // L3
  frequentEctopics?: boolean; // L3
  blocksOrSinusPauses?: boolean; // L3
  tallTentedTwaves?: boolean; // L3

  continuingChestPainNoEcgFindings?: boolean; // L3
  normalEcgNoSttChanges?: boolean; // L4
};

export type AdultGlucose = {
  mmolL?: number | null;
  symptomatic?: boolean;
};

export function secondaryVitalsAdult(v: AdultVitals): Exclude<TriageLevel, 1> | null {
  const levels: Array<TriageLevel | null> = [];

  if (typeof v.sbp === "number" && v.sbp < 90) levels.push(2);
  if (typeof v.hr === "number" && v.hr > 120) levels.push(2);
  if (typeof v.rr === "number" && v.rr > 30) levels.push(2);

  if (typeof v.sbp === "number" && typeof v.dbp === "number" && v.sbp > 220 && v.dbp > 130) {
    levels.push(v.hypertensiveSymptoms ? 2 : 3);
  }

  if (typeof v.spo2 === "number" && v.spo2 < 92) levels.push(2);
  if (typeof v.hr === "number" && v.hr >= 100 && v.hr <= 120) levels.push(3);
  if (typeof v.rr === "number" && v.rr >= 20 && v.rr <= 30) levels.push(3);
  if (typeof v.spo2 === "number" && v.spo2 >= 92 && v.spo2 <= 94) levels.push(3);

  if (typeof v.sbp === "number" && typeof v.dbp === "number" && v.sbp > 180 && v.dbp > 110) {
    levels.push(v.mildHypertensiveSymptoms ? 3 : 4);
  }

  if (typeof v.tempC === "number" && (v.tempC > 39 || v.tempC < 36)) levels.push(2);
  if (v.appearsSepticIll) levels.push(2);
  if (v.immunocompromised) levels.push(2);
  if (typeof v.painScore === "number" && v.painScore >= 8) levels.push(2);
  if (typeof v.gcs === "number" && v.gcs < 13) levels.push(2);
  if (typeof v.gcsDrop === "number" && v.gcsDrop > 2) levels.push(2);

  if (typeof v.tempC === "number" && v.tempC >= 37.5 && v.tempC <= 39) levels.push(3);
  if (typeof v.painScore === "number" && v.painScore >= 4 && v.painScore <= 7) levels.push(3);
  if (v.appearsUnwell) levels.push(3);
  if (v.historyOfFever) levels.push(3);

  if (v.noDocumentedFever) levels.push(4);

  const lvl = minLevel(levels);
  if (lvl == null) return null;
  return clampToLevel2to5(lvl);
}

export function secondaryEcgAdult(ecg: AdultECG): Exclude<TriageLevel, 1> | null {
  const levels: Array<TriageLevel | null> = [];

  if (ecg.wideComplexTachycardia) levels.push(2);
  if (ecg.narrowComplexTachyOver150) levels.push(2);
  if (ecg.bradyUnder40) levels.push(2);
  if (ecg.stElevationOrDepression) levels.push(2);

  if (ecg.afOver100) levels.push(3);
  if (ecg.frequentEctopics) levels.push(3);
  if (ecg.blocksOrSinusPauses) levels.push(3);
  if (ecg.tallTentedTwaves) levels.push(3);
  if (ecg.continuingChestPainNoEcgFindings) levels.push(3);

  if (ecg.normalEcgNoSttChanges) levels.push(4);

  const lvl = minLevel(levels);
  if (lvl == null) return null;
  return clampToLevel2to5(lvl);
}

export function secondaryGlucoseAdult(g: AdultGlucose): Exclude<TriageLevel, 1> | null {
  if (typeof g.mmolL !== "number") return null;
  const symptomatic = !!g.symptomatic;

  if ((g.mmolL < 2.5 && symptomatic) || (g.mmolL > 18 && symptomatic)) return 2;
  if ((g.mmolL < 2.5 && !symptomatic) || (g.mmolL > 18 && !symptomatic)) return 3;
  if ((g.mmolL >= 2.5 && g.mmolL <= 4.0) || (g.mmolL >= 12 && g.mmolL <= 18)) return 4;
  return 5;
}

/* ---------------------------
   COMPLAINTS LIST (ADULT) -> Levels 2-5
*/

export type ComplaintKeyAdult =
  | "ABDOMINAL_PAIN"
  | "ALLERGY_ANAPHYLAXIS"
  | "ALTERED_MENTAL_STATE"
  | "BURNS_SCALDS"
  | "CHEST_ABDO_TRAUMA"
  | "CHEST_PAIN"
  | "DEHYDRATION"
  | "DENGUE_SUSPECTED"
  | "DIARRHOEA_VOMITING"
  | "DIZZINESS_GIDDINESS_VERTIGO"
  | "EAR_ENT"
  | "ENVIRONMENTAL"
  | "EYE_VISION"
  | "FALL"
  | "FEVER"
  | "FOLLOWUP_RETURN_VISIT"
  | "GENITOURINARY"
  | "GYNAECOLOGY"
  | "HEADACHE"
  | "LETHARGY_WEAKNESS"
  | "LIMB_PAIN_SWELLING"
  | "LOW_BACK_PAIN"
  | "PALPITATIONS"
  | "PREGNANCY_EARLY_LT20W"
  | "PREGNANCY_LATE_GT20W_TO_6W_PP"
  | "PSYCHIATRIC"
  | "REFERRALS"
  | "RESPIRATORY"
  | "SCROTAL_PAIN_PENILE_TRAUMA"
  | "SEIZURES"
  | "SOB"
  | "SYNCOPE"
  | "TRAUMA_HEAD_NECK"
  | "TRAUMA_LIMB"
  | "WOUNDS_SKIN";

export type ComplaintModifierSelection = Record<string, boolean>;

export type ComplaintDefinition = {
  label: string;
  modifiers: Array<{ id: string; level: TriageLevel; text: string }>;
};

function mod(id: string, level: TriageLevel, text: string) {
  return { id, level, text };
}

export const ADULT_COMPLAINTS: Record<ComplaintKeyAdult, ComplaintDefinition> = {
  ABDOMINAL_PAIN: {
    label: "Abdominal pain",
    modifiers: [
      mod("bleeding_pr_po", 2, "Bleeding PR or PO"),
      mod("tense_rigid_abdomen", 2, "Tense Rigid Abdomen"),
      mod("pain_8_10", 2, "Pain Score 8 - 10"),
      mod("elderly_gt65", 3, "Elderly > 65"),
      mod("pain_4_7", 3, "Pain Score 4 - 7"),
      mod("sudden_onset", 3, "Very sudden onset"),
      mod("assoc_back_pain", 3, "Associated Back Pain"),
      mod("possibly_pregnant", 3, "Possibly Pregnant"),
      mod("colicky_only", 4, "Colicky Pain only"),
      mod("vomiting_repeated", 4, "Vomiting, repeated"),
      mod("chronic_repeated_episodes", 5, "Chronic or repeated episodes"),
      mod("pain_reduced_subsided", 5, "Pain reduced / subsided"),
    ],
  },

  ALLERGY_ANAPHYLAXIS: {
    label: "Allergy / Anaphylaxis",
    modifiers: [
      mod("face_tongue_oedema", 2, "Face / Tongue oedema"),
      mod("unable_swallow", 2, "Unable to swallow"),
      mod("speaking_difficulty", 2, "Speaking difficulty"),
      mod("near_fainting", 2, "Near-fainting"),
      mod("skin_rash_blisters", 3, "Skin Rash / Blisters"),
      mod("abdominal_pain", 3, "Abdominal pain"),
      mod("vomit_diarrhoea", 3, "Vomit / Diarrhoea"),
      mod("chemical_toxin", 3, "Chemical / Toxin"),
      mod("pain_main_symptom", 4, "Pain main symptom"),
      mod("comfortable", 5, "Comfortable"),
      mod("local_swelling", 5, "Local Swelling"),
      mod("itchiness", 5, "Itchiness"),
    ],
  },

  ALTERED_MENTAL_STATE: {
    label: "Altered mental state",
    modifiers: [
      mod("associated_seizures", 2, "Associated Seizures"),
      mod("neuro_deficits", 2, "Neuro Deficits"),
      mod("agitated", 2, "Agitated"),
      mod("confused", 3, "Confused"),
      mod("glucose_lt2_5", 3, "Glucose < 2.5"),
      mod("improved", 4, "Improved"),
      mod("psychiatric_history", 4, "Psychiatric history"),
      mod("drug_use_history", 4, "Drug Use history"),
      mod("comfortable", 5, "Comfortable"),
      mod("no_current_symptoms", 5, "No current symptoms"),
    ],
  },

  BURNS_SCALDS: {
    label: "Burns / Scalds",
    modifiers: [
      mod("inhalational", 2, "Inhalational"),
      mod("lightning_related", 2, "Lightning related"),
      mod("electrical", 2, "Electrical"),
      mod("chemical", 2, "Chemical"),
      mod("facial_thermal_burns", 2, "Facial Thermal Burns"),
      mod("major_burn_area_gt15", 2, "Major Burn Area > 15%"),
      mod("major_burn_area_lt15", 3, "Major Burn area < 15%"),
      mod("hands_feet_joints_perineum", 3, "Involving hands, feet, joints, perineum"),
      mod("circumferential_burns", 3, "Circumferential burns"),
      mod("pain_main_symptom", 4, "Pain main symptom"),
      mod("none", 5, "None"),
    ],
  },

  CHEST_ABDO_TRAUMA: {
    label: "Chest / Abdo trauma",
    modifiers: [
      mod("penetrating_type", 2, "Penetrating type"),
      mod("high_velocity", 2, "High velocity"),
      mod("spo2_lt95", 2, "SpO2 < 95%"),
      mod("resp_distress", 2, "Respiratory distress"),
      mod("increased_wob", 3, "Increased work of breathing"),
      mod("likely_rib_fractures", 3, "Likely rib fractures"),
      mod("possible_pelvic_injury", 3, "Possible Pelvic Injury"),
      mod("significant_external_bruising", 3, "Significant external bruising"),
      mod("high_risk_mechanisms", 4, "High risk mechanisms"),
      mod("elderly", 4, "Elderly"),
      mod("anticoagulant_use", 4, "Anticoagulant use"),
      mod("pregnancy", 4, "Pregnancy"),
      mod("mild_symptoms", 5, "Mild symptoms"),
    ],
  },

  CHEST_PAIN: {
    label: "Chest pain",
    modifiers: [
      mod("new_onset_lt6h", 2, "New Onset < 6 H"),
      mod("arrhythmias_on_ecg", 2, "Arrhythmias on ECG"),
      mod("ongoing_chest_pain", 2, "On-going chest pain"),
      mod("profuse_sweating", 2, "Profuse sweating"),
      mod("stemi_nstemi_ua_referral", 2, "STEMI / NSTEMI / UA (referral)"),
      mod("onset_gt6h", 3, "Onset > 6 H"),
      mod("reduced_chest_pain", 3, "Reduced chest pain"),
      mod("ecg_non_conclusive", 3, "ECG non-conclusive"),
      mod("risk_assessment_high_moderate", 3, "Risk assessment high / moderate"),
      mod("persisting_mild_pain", 4, "Persisting mild pain"),
      mod("ecg_normal", 4, "ECG normal"),
      mod("risk_assessment_low", 4, "Risk assessment low"),
      mod("no_further_pain", 5, "No further pain"),
      mod("cause_unlikely_cardiac", 5, "Cause unlikely cardiac"),
      mod("ecg_normal_confirmed", 5, "ECG normal"),
    ],
  },

  DEHYDRATION: {
    label: "Dehydration",
    modifiers: [
      mod("severe_shock_altered", 2, "Severe with signs of shock and altered mental state"),
      mod("severe_dry_mm_tachy", 3, "Severe with dry mucous membranes and tachycardia"),
      mod("fully_conscious_cannot_oral", 4, "Fully conscious / Cannot take orally"),
      mod("able_take_orally", 5, "Able to take orally"),
    ],
  },

  DENGUE_SUSPECTED: {
    label: "Dengue, suspected",
    modifiers: [
      mod("fever_3_6d_lethargy_nearfaint_sbp_lt_hr_pulse_pressure_lt30", 2, "Fever onset 3 - 6 days / Lethargy / Near-fainting / SBP < HR / SBP - DBP < 30"),
      mod("fever_3_6d_abdo_pain_persistent_vomit_hct_high", 3, "Fever onset 3 - 6 days / Abdominal pain / Persistent vomiting / FBC - HCT > 45 (M); HCT > 40 (F)"),
      mod("no_warning_signs_high_risk_groups", 4, "No Warning Signs / Elderly / Pregnant / CCF / CKD / CLD / Obese / Immunocompromised"),
      mod("no_warning_signs", 5, "No Warning Signs"),
    ],
  },

  DIARRHOEA_VOMITING: {
    label: "Diarrhoea / Vomiting",
    modifiers: [
      mod("fresh_blood_pr", 2, "Fresh blood PR"),
      mod("fresh_blood_haematemesis", 2, "Fresh blood haematemesis"),
      mod("altered_consciousness", 2, "Altered consciousness"),
      mod("bloody_diarrhoea", 3, "Bloody diarrhoea"),
      mod("black_stools", 3, "Black stools"),
      mod("coffee_ground_vomitus", 3, "Coffee ground vomitus"),
      mod("anticoagulant_use", 3, "Anticoagulant use"),
      mod("persisting_vomiting", 4, "Persisting vomiting"),
      mod("unable_tolerate_orally", 4, "Unable to tolerate orally"),
      mod("single_episode", 5, "Single episode"),
      mod("small_qty", 5, "Small qty"),
      mod("stable", 5, "Stable"),
      mod("mild_symptoms", 5, "Mild Symptoms"),
      mod("tolerating_orally", 5, "Tolerating orally"),
    ],
  },

  DIZZINESS_GIDDINESS_VERTIGO: {
    label: "Dizziness / Giddiness / Vertigo",
    modifiers: [
      mod("altered_conscious_level", 2, "Altered conscious level"),
      mod("neurological_deficit", 2, "Neurological Deficit"),
      mod("visual_speech_difficulty", 3, "Visual / Speech difficulty"),
      mod("ataxia_gait_difficulty", 3, "Ataxia / Gait difficulty"),
      mod("behavioral_change", 4, "Behavioral change"),
      mod("symptoms_only", 5, "Symptoms only"),
    ],
  },

  EAR_ENT: {
    label: "Ear / ENT",
    modifiers: [
      mod("possibly_airway_obstruction", 2, "Possibly airway obstruction"),
      mod("active_nose_bleeding", 3, "Active Nose Bleeding"),
      mod("difficulty_swallowing", 3, "Difficulty Swallowing"),
      mod("tracheostomy", 3, "Tracheostomy"),
      mod("foreign_body_ent", 4, "Foreign Body ENT"),
      mod("all_other_presentations", 5, "All other presentations"),
    ],
  },

  ENVIRONMENTAL: {
    label: "Environmental",
    modifiers: [
      mod("inhalation_chemical_fumes", 2, "Inhalation of Chemical Fumes"),
      mod("high_voltage_electrical", 2, "High Voltage Electrical"),
      mod("near_drowning_post_resus", 2, "Near-drowning post-resuscitation"),
      mod("heat_stroke_temp_gt39", 2, "Heat Stroke Temp > 39"),
      mod("heat_related_injuries", 3, "Heat related injuries"),
      mod("household_electrical_injury", 3, "Household electrical injury"),
      mod("hazmat_skin_exposure_post_decon", 3, "HAZMAT Skin exposure post-decontamination"),
      mod("persisting_symptoms", 4, "Persisting symptoms"),
      mod("mild_or_recovered", 5, "Mild or recovered"),
    ],
  },

  EYE_VISION: {
    label: "Eye / Vision",
    modifiers: [
      mod("penetrating_eye_injury", 2, "Penetrating Eye Injury"),
      mod("chemical_exposure_eye", 2, "Chemical Exposure Eye"),
      mod("direct_trauma_eye", 2, "Direct Trauma Eye"),
      mod("sudden_vision_loss", 3, "Sudden Vision Loss"),
      mod("painful_red_eye", 3, "Painful Red Eye"),
      mod("foreign_body_eye", 3, "Foreign body Eye"),
      mod("post_op_lt1week", 3, "Post-op < 1 week"),
      mod("assoc_severe_headache", 3, "Associated Severe Headache"),
      mod("all_other_presentations", 5, "All other presentations"),
    ],
  },

  FALL: {
    label: "Fall",
    modifiers: [
      mod("altered_conscious_level", 2, "Altered conscious level"),
      mod("neurological_deficit", 2, "Neurological Deficit"),
      mod("limb_injury_deformity", 3, "Limb injury / deformity"),
      mod("neuro_deficit", 3, "Neuro deficit"),
      mod("vascular_injury", 3, "Vascular injury"),
      mod("gt6m_height", 3, "> 6 m height"),
      mod("gt3m_or_more_than_2x_child_height", 3, "> 3 m height or more than 2x height of child"),
      mod("pain_main_symptom", 4, "Pain main symptom"),
      mod("mobilizing_well", 5, "Mobilizing well"),
      mod("mild_symptoms", 5, "Mild symptoms"),
    ],
  },

  FEVER: {
    label: "Fever",
    modifiers: [
      mod("skin_rash_blisters", 2, "Skin Rash / Blisters"),
      mod("altered_mental_state", 2, "Altered Mental State"),
      mod("associated_seizures", 2, "Associated Seizures"),
      mod("immunocompromised", 2, "Immunocompromised"),
      mod("qsofa_sirs", 2, "QSOFA / SIRS"),
      mod("fever_gt5d_child", 3, "Fever > 5 days (child)"),
      mod("limb_joint_swelling", 3, "Limb / Joint Swelling"),
      mod("headache", 3, "Headache"),
      mod("toxin_drug_reactions", 3, "Toxin / Drug reactions"),
      mod("poor_oral_intake", 3, "Poor oral intake"),
      mod("elderly_gt65", 4, "Elderly > 65"),
      mod("not_currently_febrile", 5, "Not currently febrile"),
      mod("tolerating_orally", 5, "Tolerating orally"),
      mod("mobilizing_independently", 5, "Mobilizing independently"),
    ],
  },

  FOLLOWUP_RETURN_VISIT: {
    label: "Follow-up / Return visit",
    modifiers: [
      mod("tight_cast", 3, "Tight Cast"),
      mod("immunocompromised", 3, "Immunocompromised"),
      mod("post_chemotherapy", 3, "Post-chemotherapy"),
      mod("post_daycare_surgery", 3, "Post-daycare surgery"),
      mod("return_visit_gt2_times", 3, "Return visit > 2 times"),
      mod("recurring_worsening_symptoms", 4, "Recurring / worsening symptoms"),
    ],
  },

  GENITOURINARY: {
    label: "Genito-urinary",
    modifiers: [
      mod("severe_scrotal_pain_non_traumatic", 2, "Severe scrotal pain, non traumatic"),
      mod("frank_haematuria", 3, "Frank haematuria"),
      mod("acute_urinary_retention", 3, "Acute Urinary Retention"),
      mod("mobilizing_well", 5, "Mobilizing well"),
      mod("mild_symptoms", 5, "Mild symptoms"),
    ],
  },

  GYNAECOLOGY: {
    label: "Gynaecology",
    modifiers: [
      mod("massive_vaginal_bleeding", 2, "Massive Vaginal Bleeding"),
      mod("pain_score_gt7", 2, "Pain Score > 7"),
      mod("known_gyn_path_worsening", 3, "Known Gyn pathology with worsening symptoms"),
      mod("pain_score_gt4", 3, "Pain Score > 4"),
      mod("mobilizing_well", 5, "Mobilizing well"),
      mod("mild_symptoms", 5, "Mild symptoms"),
    ],
  },

  HEADACHE: {
    label: "Headache",
    modifiers: [
      mod("altered_mental_state", 2, "Altered mental state"),
      mod("neuro_deficits", 2, "Neuro deficits"),
      mod("pain_score_gt7", 2, "Pain Score > 7"),
      mod("sudden_onset", 2, "Sudden onset"),
      mod("assoc_neck_pain", 2, "Assoc neck pain"),
      mod("visual_speech_difficulty", 3, "Visual / Speech difficulty"),
      mod("ataxia_gait_difficulty", 3, "Ataxia / Gait difficulty"),
      mod("pain_score_gt4", 3, "Pain Score > 4"),
      mod("behavioral_change", 4, "Behavioral change"),
      mod("aura_unilateral", 4, "Aura / Unilateral"),
      mod("vomiting", 4, "Vomiting"),
      mod("associated_fever", 4, "Associated Fever"),
      mod("symptoms_only", 5, "Symptoms only"),
    ],
  },

  LETHARGY_WEAKNESS: {
    label: "Lethargy / Weakness",
    modifiers: [
      mod("airway_reflexes_lost", 2, "Airway reflexes lost"),
      mod("unable_swallow_speak", 2, "Unable to swallow, speak"),
      mod("post_exposure_drugs_bites_toxins_env", 2, "Post exposure to drugs, bites, stings, toxins, environment"),
      mod("acute_stroke_lt3h", 2, "Acute Stroke < 3 H"),
      mod("associated_syncope_breathless_fever", 3, "Associated Syncope, Breathless, Fever"),
      mod("acute_stroke_gt3h", 3, "Acute Stroke > 3 H"),
      mod("immunocompromised", 3, "Immunocompromised"),
      mod("skin_rashes_blisters", 3, "Skin rashes / blisters"),
      mod("ckd_cld", 4, "CKD / CLD"),
      mod("dehydration", 4, "Dehydration"),
      mod("elderly", 4, "Elderly"),
      mod("delirium_abnormal_behaviour", 4, "Delirium / Abnormal behaviour"),
      mod("chronic_repeated_episodes", 5, "Chronic or repeated episodes"),
      mod("obeying_commands", 5, "Obeying commands"),
    ],
  },

  LIMB_PAIN_SWELLING: {
    label: "Limb pain / swelling",
    modifiers: [
      mod("cold_painful_dusky_limb", 2, "Cold, painful, dusky limb"),
      mod("crt_gt2_pulse_not_felt", 2, "CRT > 2 sec, pulse not felt"),
      mod("generalized_oedema", 3, "Generalized oedema"),
      mod("not_able_bear_weight", 3, "Not able to bear weight"),
      mod("bilateral_ll_oedema", 4, "Bilateral lower limb oedema"),
      mod("mobilizing_well", 5, "Mobilizing well"),
      mod("mild_symptoms", 5, "Mild symptoms"),
    ],
  },

  LOW_BACK_PAIN: {
    label: "Low back pain",
    modifiers: [
      mod("associated_abdo_pain", 3, "Associated Abdo Pain"),
      mod("neuro_deficits", 3, "Neuro Deficits"),
      mod("loss_urinary_bowel_control", 3, "Loss of Urinary / Bowel control"),
      mod("colicky_pain", 4, "Colicky Pain"),
      mod("blunt_trauma", 4, "Blunt Trauma"),
      mod("fall", 4, "Fall"),
      mod("elderly", 4, "Elderly"),
      mod("chronic_symptoms", 5, "Chronic symptoms"),
      mod("no_associated_symptoms", 5, "No associated symptoms"),
    ],
  },

  PALPITATIONS: {
    label: "Palpitations",
    modifiers: [
      mod("associated_ecg_abnormalities", 2, "Associated ECG abnormalities"),
      mod("associated_vital_abnormalities", 2, "Associated vital sign abnormalities"),
      mod("ongoing_chest_pain_breathless_ams", 2, "Ongoing chest pain, breathlessness, altered mental state"),
      mod("associated_syncope_chest_pain", 3, "Associated syncope, chest pain"),
      mod("elderly_gt65", 4, "Elderly > 65"),
      mod("mild_symptoms", 5, "Mild symptoms"),
    ],
  },

  PREGNANCY_EARLY_LT20W: {
    label: "Pregnancy related (early <20 weeks)",
    modifiers: [
      mod("active_pv_bleeding", 3, "Active PV Bleeding"),
      mod("bp_gt140_90", 3, "BP > 140 / 90"),
      mod("likely_abortion", 4, "Likely Abortion"),
      mod("persistent_vomiting", 4, "Persistent Vomiting"),
      mod("urinary_symptoms", 4, "Urinary Symptoms"),
      mod("not_pregnancy_related", 5, "Not pregnancy related symptoms"),
    ],
  },

  PREGNANCY_LATE_GT20W_TO_6W_PP: {
    label: "Pregnancy related (late >20 weeks to 6 weeks post partum)",
    modifiers: [
      mod("seizures", 2, "Seizures"),
      mod("active_labour", 2, "Active Labour"),
      mod("massive_pv_bleeding", 2, "Massive PV Bleeding"),
      mod("septic_appearance", 2, "Septic appearance"),
      mod("head_neck_torso_trauma", 2, "Head / Neck / Torso Trauma"),
      mod("limb_trauma", 3, "Limb Trauma"),
      mod("active_pv_bleeding", 3, "Active PV Bleeding"),
      mod("lower_abdo_pain_cramping", 3, "Lower Abdo Pain / Cramping"),
      mod("bp_gt140_90", 3, "BP > 140 / 90"),
      mod("diagnosed_preg_complications", 3, "Diagnosed Pregnancy Complications"),
      mod("persistent_vomiting", 4, "Persistent Vomiting"),
      mod("urinary_symptoms", 4, "Urinary Symptoms"),
      mod("none", 5, "None"),
    ],
  },

  PSYCHIATRIC: {
    label: "Psychiatric",
    modifiers: [
      mod("airway_threatened", 2, "Airway threatened"),
      mod("associated_overdose", 2, "Associated overdose"),
      mod("risk_self_harm", 3, "Risk of Self-Harm"),
      mod("need_sedation", 3, "Need for Sedation"),
      mod("need_restraint", 3, "Need for Restraint"),
      mod("paeds_disruptive_behaviour", 3, "Paeds Disruptive Behaviour"),
      mod("currently_calm", 4, "Currently calm"),
      mod("non_suicidal", 4, "Non-suicidal"),
      mod("none", 5, "None"),
    ],
  },

  REFERRALS: {
    label: "Referrals",
    modifiers: [
      mod("ischaemic_limb", 2, "Ischaemic Limb"),
      mod("vascular_injuries", 2, "Vascular Injuries"),
      mod("aortic_aneurysms", 2, "Aortic Aneurysms"),
      mod("febrile_neutropenia", 2, "Febrile Neutropenia"),
    ],
  },

  RESPIRATORY: {
    label: "Respiratory",
    modifiers: [
      mod("abnormal_sounds", 2, "Abnormal sounds"),
      mod("slow_breaths_poor_effort", 2, "Slow breaths, poor respiratory effort"),
      mod("resp_distress", 2, "Respiratory distress"),
      mod("airway_foreign_body", 2, "Airway Foreign Body"),
      mod("breathless_change_voice", 2, "Breathless, Change of Voice"),
      mod("wheezing_known_asthmatic", 3, "Wheezing, known asthmatic"),
      mod("hypervent_spo2_lt98", 3, "Hyperventilation, SpO2 < 98%"),
      mod("difficulty_swallowing", 3, "Difficulty in swallowing"),
      mod("hypervent_spo2_gt98", 4, "Hyperventilation, SpO2 > 98%"),
      mod("mild_urti", 5, "Mild URTI symptoms"),
    ],
  },

  SCROTAL_PAIN_PENILE_TRAUMA: {
    label: "Scrotal pain / Penile trauma",
    modifiers: [
      mod("severe_pain_8_10", 2, "Severe Pain (8 - 10)"),
      mod("sudden_onset", 2, "Sudden Onset"),
      mod("moderate_pain_5_7", 3, "Moderate Pain (5 - 7)"),
      mod("persistent_vomiting", 3, "Persistent Vomiting"),
      mod("colicky_pain", 3, "Colicky Pain"),
      mod("likely_trauma", 4, "Likely trauma"),
      mod("mild_symptoms", 5, "Mild Symptoms"),
    ],
  },

  SEIZURES: {
    label: "Seizures",
    modifiers: [
      mod("ongoing_seizures", 2, "Ongoing seizures"),
      mod("overdose_poisoning", 2, "Overdose / Poisoning*"),
      mod("skin_rashes", 2, "Skin Rashes*"),
      mod("trauma_associated", 2, "Trauma associated"),
      mod("neck_stiffness", 2, "Neck Stiffness"),
      mod("first_episode", 3, "First episode seizure"),
      mod("persistent_post_ictal_drowsiness", 3, "Persistent Post-Ictal Drowsiness"),
      mod("sodium_glucose_abnormalities", 3, "Sodium / Glucose abnormalities"),
      mod("neuro_deficits", 3, "Neuro deficits"),
      mod("headache_fever", 3, "Headache / Fever"),
      mod("anticoagulant_use", 3, "Anticoagulant use"),
      mod("epilepsy_history", 4, "Epilepsy history"),
      mod("full_recovery", 4, "Full recovery"),
      mod("mobilizing_well", 5, "Mobilizing well"),
      mod("mild_symptoms", 5, "Mild symptoms"),
      mod("medication_review", 5, "Medication review"),
    ],
  },

  SOB: {
    label: "SOB",
    modifiers: [
      mod("stridor", 2, "Stridor"),
      mod("altered_conscious_level", 2, "Altered conscious level"),
      mod("increased_wob_tired", 2, "Increased work of breathing, tired"),
      mod("agitation_anxious", 2, "Agitation, anxious"),
      mod("ongoing_chest_pain", 2, "On-going chest pain"),
      mod("rapid_breaths", 3, "Rapid breaths"),
      mod("wheeze_exp_rhonchi_airway_intact", 3, "Wheeze, expiratory rhonchi; airway intact"),
      mod("pefr_gt250", 3, "PEFR > 250 L/min"),
      mod("mild_minimal_rr_normal_assoc_other", 4, "Mild / minimal / RR normal / Associated other symptoms"),
      mod("comfortable_rr_normal_spo2_gt98_no_other", 5, "Comfortable / RR Normal / SpO2 > 98% / No other symptoms"),
    ],
  },

  SYNCOPE: {
    label: "Syncope",
    modifiers: [
      mod("altered_conscious_level", 2, "Altered conscious level"),
      mod("neurological_deficit", 2, "Neurological Deficit"),
      mod("noted_arrhythmias", 2, "Noted arrhythmias"),
      mod("skin_purpura_rashes", 2, "Skin purpura or rashes"),
      mod("abnormal_limb_movements", 2, "Abnormal limb movements"),
      mod("improved_conscious_levels", 3, "Improved conscious levels"),
      mod("neuro_deficit_gt12h", 3, "Neuro Deficit > 12 H"),
      mod("full_recovery_no_deficits", 4, "Full recovery / No deficits"),
      mod("history_of_syncope", 5, "History of syncope"),
    ],
  },

  TRAUMA_HEAD_NECK: {
    label: "Trauma, head / neck",
    modifiers: [
      mod("penetrating_type", 2, "Penetrating type"),
      mod("high_velocity", 2, "High velocity"),
      mod("active_bleeding", 2, "Active Bleeding"),
      mod("visual_hearing_impact", 2, "Visual / Hearing Impact"),
      mod("altered_mental_state", 2, "Altered Mental State"),
      mod("scalp_wounds_only", 3, "Scalp wounds only"),
      mod("retrograde_amnesia", 3, "Retrograde amnesia"),
      mod("neck_pain", 3, "Neck pain"),
      mod("distracting_pain", 3, "Distracting pain"),
      mod("fully_conscious_brief_loc", 4, "Fully conscious / Brief LOC"),
      mod("elderly_gt65", 4, "Elderly > 65"),
      mod("mild_symptoms", 5, "Mild symptoms"),
    ],
  },

  TRAUMA_LIMB: {
    label: "Trauma, limb",
    modifiers: [
      mod("mangled_limb", 2, "Mangled Limb"),
      mod("amputation_proximal_to_wrist", 2, "Amputation proximal to wrist"),
      mod("ongoing_haemorrhage", 2, "Ongoing haemorrhage"),
      mod("proximal_long_bone_fractures", 2, "Proximal long bone fractures"),
      mod("possible_vascular_injury", 2, "Possible vascular injury"),
      mod("distal_amputation", 3, "Distal amputation"),
      mod("dislocations", 3, "Dislocations"),
      mod("open_fractures", 3, "Open fractures"),
      mod("possible_nerve_tendon_injury", 3, "Possible nerve / tendon injury"),
      mod("complications_immobilization", 3, "Complications of immobilization"),
      mod("hand_injuries", 3, "Hand injuries"),
      mod("small_bone_fractures_likely", 4, "Small bone fractures likely"),
      mod("pulses_felt", 4, "Pulses felt"),
      mod("moving_fingers_toes", 4, "Moving fingers / toes"),
      mod("mild_symptoms", 5, "Mild symptoms"),
      mod("unlikely_fractures", 5, "Unlikely fractures"),
    ],
  },

  WOUNDS_SKIN: {
    label: "Wounds / Skin",
    modifiers: [
      mod("arterial_bleeding", 2, "Arterial bleeding"),
      mod("degloving_injuries", 2, "Degloving injuries"),
      mod("multiple_penetrating", 2, "Multiple penetrating"),
      mod("burns_chemical", 2, "Burns / chemical"),
      mod("assoc_nerve_tendon_open_fractures", 3, "Associated nerve, tendon, open fractures"),
      mod("continuing_venous_bleeding", 3, "Continuing venous bleeding"),
      mod("wound_complications", 4, "Wound complications"),
      mod("surgical_complications", 4, "Surgical complications"),
      mod("new_onset_symptoms", 4, "New onset symptoms"),
      mod("mild_symptoms", 5, "Mild symptoms"),
    ],
  },
};

export function secondaryComplaintsAdult(
  complaint: ComplaintKeyAdult | null | undefined,
  selected: ComplaintModifierSelection
): Exclude<TriageLevel, 1> | null {
  if (!complaint) return null;
  const def = ADULT_COMPLAINTS[complaint];
  if (!def) return null;

  const levels: Array<TriageLevel | null> = [];
  for (const m of def.modifiers) {
    if (selected[m.id]) levels.push(m.level);
  }
  const lvl = minLevel(levels);
  if (lvl == null) return null;
  return clampToLevel2to5(lvl);
}

/* ---------------------------
   PAEDIATRICS: Primary + Secondary
*/

export type PaedsPrimaryInput = {
  // Appearance
  limpOrFlaccid?: boolean; // L1
  unresponsive?: boolean; // L1
  noCryVeryWeakCry?: boolean; // L1
  blankStare?: boolean; // L1
  noSpeechNoCry?: boolean; // L1

  weakLimitedMovement?: boolean; // L2
  lethargicOrUninterested?: boolean; // L2
  inconsolableAgitatedUnrelieved?: boolean; // L2
  gazeFixedToFace?: boolean; // L2
  weakCryingHighPitched?: boolean; // L2

  // Work of breathing
  snoringMuffledHoarse?: boolean; // L1
  stridorGruntingWheeze?: boolean; // L1
  difficultySwallowingDrooling?: boolean; // L1-2
  sniffingTripodUnableToWalkRefuseLieDown?: boolean; // L1
  headBobbingOrRetractions?: boolean; // L1-2
  nasalFlaringAccessoryMuscles?: boolean; // L1-2
  tachypnoeaAlone?: boolean; // L3

  // Circulation
  paleMucousMembranes?: boolean; // L1-2
  mottlingCyanosis?: boolean; // L1-2
  crtGt5?: boolean; // L1
  crtGt2?: boolean; // L2
  coldPeripheries?: boolean; // L1-2

  safetyFlags?: SafetyFlag[];
};

export function primaryTriagePaeds(input: PaedsPrimaryInput): PrimaryTriageResult {
  const safetyActions = mapSafetyFlagsToActions(input.safetyFlags ?? []);

  // L1 appearance flags
  const l1Appearance =
    !!input.limpOrFlaccid || !!input.unresponsive || !!input.noCryVeryWeakCry || !!input.blankStare || !!input.noSpeechNoCry;

  // L2 appearance flags
  const l2Appearance =
    !!input.weakLimitedMovement ||
    !!input.lethargicOrUninterested ||
    !!input.inconsolableAgitatedUnrelieved ||
    !!input.gazeFixedToFace ||
    !!input.weakCryingHighPitched;

  // Work of breathing & circulation
  const l1Breathing =
    !!input.snoringMuffledHoarse ||
    !!input.stridorGruntingWheeze ||
    !!input.sniffingTripodUnableToWalkRefuseLieDown ||
    !!input.crtGt5;

  const l2BreathingCirculation =
    !!input.difficultySwallowingDrooling ||
    !!input.headBobbingOrRetractions ||
    !!input.nasalFlaringAccessoryMuscles ||
    !!input.paleMucousMembranes ||
    !!input.mottlingCyanosis ||
    !!input.crtGt2 ||
    !!input.coldPeripheries;

  const l3Only = !!input.tachypnoeaAlone;

  const lvl = minLevel([
    l1Appearance ? 1 : null,
    l1Breathing ? 1 : null,
    l2Appearance ? 2 : null,
    l2BreathingCirculation ? 2 : null,
    l3Only ? 3 : null,
  ]) as (1 | 2 | 3 | null);

  if (lvl != null) return { disposition: "DIVERT_TO_TREATMENT_AREA", triageLevel: lvl, safetyActions };
  return { disposition: "PROCEED_TO_SECONDARY_TRIAGE", safetyActions };
}

export type PaedsAgeBand = "<3mo" | "3mo_to_<1y" | "1y_to_<8y" | "8y_to_<12y";

export function getPaedsAgeBand(ageMonths: number): PaedsAgeBand {
  if (ageMonths < 3) return "<3mo";
  if (ageMonths < 12) return "3mo_to_<1y";
  if (ageMonths < 96) return "1y_to_<8y";
  return "8y_to_<12y";
}

export type PaedsVitals = {
  ageMonths: number;

  rr?: number | null;
  hr?: number | null;
  sbp?: number | null;
  spo2?: number | null;
  tempC?: number | null;
  painScore?: number | null;
};

export function secondaryVitalsPaeds(v: PaedsVitals): Exclude<TriageLevel, 1> | null {
  const band = getPaedsAgeBand(v.ageMonths);
  const levels: Array<TriageLevel | null> = [];

  // RR
  if (typeof v.rr === "number") {
    if (band === "<3mo") {
      if (v.rr > 60 || v.rr < 20) levels.push(1);
      else if (v.rr > 50) levels.push(2);
      else if ((v.rr >= 45 && v.rr <= 50) || (v.rr >= 20 && v.rr <= 25)) levels.push(3);
      else if (v.rr >= 25 && v.rr <= 40) levels.push(4);
    } else if (band === "3mo_to_<1y") {
      if (v.rr > 60 || v.rr < 15) levels.push(1);
      else if (v.rr > 50) levels.push(2);
      else if ((v.rr >= 40 && v.rr <= 50) || (v.rr >= 15 && v.rr <= 20)) levels.push(3);
      else if (v.rr >= 20 && v.rr <= 40) levels.push(4);
    } else if (band === "1y_to_<8y") {
      if (v.rr > 60 || v.rr < 12) levels.push(1);
      else if (v.rr > 45) levels.push(2);
      else if ((v.rr >= 30 && v.rr <= 45) || (v.rr >= 12 && v.rr <= 20)) levels.push(3);
      else if (v.rr >= 20 && v.rr <= 30) levels.push(4);
    } else {
      if (v.rr > 60 || v.rr < 12) levels.push(1);
      else if (v.rr > 40) levels.push(2);
      else if ((v.rr >= 25 && v.rr <= 40) || (v.rr >= 12 && v.rr <= 15)) levels.push(3);
      else if (v.rr >= 15 && v.rr <= 25) levels.push(4);
    }
  }

  // HR
  if (typeof v.hr === "number") {
    if (band === "<3mo") {
      if (v.hr > 180 || v.hr < 80) levels.push(1);
      else if (v.hr >= 80 && v.hr <= 100) levels.push(2);
      else if (v.hr >= 160 && v.hr <= 180) levels.push(3);
      else if (v.hr >= 100 && v.hr <= 120) levels.push(3);
      else if (v.hr >= 120 && v.hr <= 160) levels.push(4);
    } else if (band === "3mo_to_<1y") {
      if (v.hr > 180 || v.hr < 80) levels.push(1);
      else if (v.hr >= 80 && v.hr <= 100) levels.push(2);
      else if (v.hr >= 150 && v.hr <= 180) levels.push(3);
      else if (v.hr >= 100 && v.hr <= 110) levels.push(3);
      else if (v.hr >= 110 && v.hr <= 150) levels.push(4);
    } else if (band === "1y_to_<8y") {
      if (v.hr > 180 || v.hr < 60) levels.push(1);
      else if (v.hr >= 150 && v.hr <= 180) levels.push(2);
      else if (v.hr >= 60 && v.hr <= 80) levels.push(3);
      else if (v.hr >= 130 && v.hr <= 150) levels.push(3);
      else if (v.hr >= 80 && v.hr <= 130) levels.push(4);
    } else {
      if (v.hr > 180 || v.hr < 60) levels.push(1);
      else if (v.hr >= 150 && v.hr <= 180) levels.push(2);
      else if (v.hr >= 120 && v.hr <= 150) levels.push(3);
      else if (v.hr >= 60 && v.hr <= 70) levels.push(3);
      else if (v.hr >= 70 && v.hr <= 120) levels.push(4);
    }
  }

  // SBP
  if (typeof v.sbp === "number") {
    if (v.ageMonths < 12) {
      if (v.sbp < 60) levels.push(1);
      else if (v.sbp >= 60 && v.sbp <= 70) levels.push(2);
      else if (v.sbp > 100) levels.push(3);
      else if (v.sbp >= 70 && v.sbp <= 100) levels.push(4);
    } else if (v.ageMonths < 60) {
      if (v.sbp < 70) levels.push(1);
      else if (v.sbp >= 70 && v.sbp <= 90) levels.push(2);
      else if (v.sbp > 110) levels.push(3);
      else if (v.sbp >= 90 && v.sbp <= 110) levels.push(4);
    } else {
      if (v.sbp < 80) levels.push(1);
      else if (v.sbp >= 80 && v.sbp <= 90) levels.push(2);
      else if (v.sbp > 130) levels.push(3);
      else if (v.sbp >= 90 && v.sbp <= 130) levels.push(4);
    }
  }

  // SpO2
  if (typeof v.spo2 === "number") {
    if (v.spo2 < 92) levels.push(1);
    else if (v.spo2 >= 92 && v.spo2 <= 94) levels.push(2);
    else if (v.spo2 > 94 && v.spo2 <= 96) levels.push(3);
    else if (v.spo2 > 96) levels.push(4);
  }

  // Temp (Axillary)
  if (typeof v.tempC === "number") {
    if (v.tempC > 40 || v.tempC < 36) levels.push(1);
    else if (v.tempC >= 39 && v.tempC <= 40) levels.push(2);
    else if (v.tempC >= 37.5 && v.tempC < 39) levels.push(3);
    else if (v.tempC >= 36.0 && v.tempC <= 36.5) levels.push(3);
    else if (v.tempC > 36.5 && v.tempC < 37.5) levels.push(4);
  }

  // Pain score (child >5y)
  if (typeof v.painScore === "number" && v.ageMonths >= 60) {
    if (v.painScore > 7) levels.push(1);
    else if (v.painScore > 4) levels.push(2);
    else if (v.painScore > 0) levels.push(3); // "Little pain"
    else levels.push(4); // "No pain"
  }

  const lvl = minLevel(levels);
  if (lvl == null) return null;

  // Secondary paeds typically uses Levels 1-4
  const computed = lvl;
  const isInfant = v.ageMonths < 12;
  const isUnder8 = v.ageMonths < 96;

  let adjusted: TriageLevel = computed;
  if (isInfant && adjusted > 4) adjusted = 4;
  if (isUnder8 && adjusted > 4) adjusted = 4;

  return adjusted === 5 ? 4 : (adjusted as Exclude<TriageLevel, 1>);
}

/* ---------------------------
   COMPLAINTS LIST (PAEDIATRICS)
*/

export type ComplaintKeyPaeds =
  | "ABDOMINAL_PAIN"
  | "ALLERGY_ANAPHYLAXIS"
  | "ALTERED_MENTAL_STATE"
  | "BURNS_SCALDS"
  | "CHEST_ABDO_TRAUMA"
  | "CHEST_PAIN"
  | "CRYING_INFANT"
  | "DEHYDRATION"
  | "DENGUE_SUSPECTED"
  | "DIARRHOEA_VOMITING"
  | "EAR_ENT"
  | "ENVIRONMENTAL"
  | "EYE_VISION"
  | "FALL"
  | "FEVER"
  | "FOLLOWUP_RETURN_VISIT"
  | "GAIT_ABNORMAL_NOT_MOVING_LIMBS"
  | "GENITOURINARY"
  | "HEADACHE"
  | "LETHARGY"
  | "LIMB_JOINT_PAIN_SWELLING"
  | "RESPIRATORY"
  | "SEIZURES"
  | "TRAUMA_HEAD_NECK"
  | "TRAUMA_LIMB"
  | "WOUNDS_SKIN";

export const PAEDS_COMPLAINTS: Record<ComplaintKeyPaeds, ComplaintDefinition> = {
  ABDOMINAL_PAIN: {
    label: "Abdominal pain",
    modifiers: [
      mod("lethargy", 1, "Lethargy"),
      mod("toxic_appearance", 1, "Toxic appearance"),
      mod("bleeding_pr_po", 1, "Bleeding PR or PO"),
      mod("bilious_faeculent_vomiting", 1, "Bilious / Faeculent Vomiting"),
      mod("red_currant_jelly_stools", 1, "Red Currant Jelly stools"),
      mod("not_passing_stool_flatus", 1, "Not passing stool / flatus"),
      mod("abdominal_mass", 1, "Abdominal Mass"),
      mod("jaundiced", 1, "Jaundiced"),
      mod("febrile", 2, "Febrile"),
      mod("projectile_vomiting", 2, "Projectile Vomiting"),
      mod("severe_pain_gt7", 2, "Severe Pain > 7"),
      mod("colicky_pain", 3, "Colicky Pain"),
      mod("urinary_symptoms", 3, "Urinary symptoms"),
      mod("pain_score_gt4", 3, "Pain Score > 4"),
      mod("moderate_dehydration", 3, "Moderate dehydration"),
      mod("intermittent", 4, "Intermittent"),
      mod("active", 4, "Active"),
      mod("taking_orally", 4, "Taking Orally"),
    ],
  },

  ALLERGY_ANAPHYLAXIS: {
    label: "Allergy / Anaphylaxis",
    modifiers: [
      mod("stridor", 1, "Stridor"),
      mod("face_tongue_oedema", 1, "Face / Tongue oedema"),
      mod("unable_swallow", 1, "Unable to swallow"),
      mod("speaking_difficulty", 1, "Speaking difficulty"),
      mod("near_fainting", 1, "Near-fainting"),
      mod("skin_rash_blisters", 2, "Skin Rash / Blisters"),
      mod("abdominal_pain", 2, "Abdominal pain"),
      mod("vomit_diarrhoea", 2, "Vomit / Diarrhoea"),
      mod("chemical_toxin_cbrne", 2, "Chemical / Toxin / CBRNE"),
      mod("hornet_stings", 2, "Hornet stings"),
      mod("severe_pain_gt7", 2, "Severe Pain > 7"),
      mod("pain_main_symptom", 3, "Pain main symptom"),
      mod("pain_score_gt4", 3, "Pain Score > 4"),
      mod("comfortable", 4, "Comfortable"),
      mod("local_swelling", 4, "Local Swelling"),
      mod("itchiness", 4, "Itchiness"),
    ],
  },

  ALTERED_MENTAL_STATE: {
    label: "Altered mental state",
    modifiers: [
      mod("associated_seizures", 1, "Associated Seizures"),
      mod("neuro_deficits", 1, "Neuro Deficits"),
      mod("lethargy", 1, "Lethargy"),
      mod("agitated", 1, "Agitated"),
      mod("confused", 2, "Confused"),
      mod("glucose_low_neonates_lt2_6_paeds_lt4_0", 2, "Glucose low (Neonates < 2.6, Paeds < 4.0)"),
      mod("improved", 3, "Improved"),
      mod("previous_neuro_disorder", 3, "Previous history of Neuro disorder"),
      mod("comfortable", 4, "Comfortable"),
      mod("no_current_symptoms", 4, "No current symptoms"),
    ],
  },

  BURNS_SCALDS: {
    label: "Burns / Scalds",
    modifiers: [
      mod("inhalational", 1, "Inhalational"),
      mod("lightning_related", 1, "Lightning related"),
      mod("electrical", 1, "Electrical"),
      mod("chemical", 1, "Chemical"),
      mod("facial_thermal_burns", 1, "Facial Thermal Burns"),
      mod("major_burn_area_gt10", 1, "Major Burn Area > 10%"),
      mod("hands_feet_joints_perineum", 2, "Involving hands, feet, joints, perineum"),
      mod("circumferential_burns", 2, "Circumferential burns"),
      mod("severe_pain_gt7", 2, "Severe Pain > 7"),
      mod("burns_lt10_bsa", 3, "Burns < 10% BSA"),
      mod("pain_score_gt4", 3, "Pain Score > 4"),
      mod("sunburns_only", 4, "Sunburns only"),
    ],
  },

  CHEST_ABDO_TRAUMA: {
    label: "Chest / Abdo trauma",
    modifiers: [
      mod("penetrating_type", 1, "Penetrating type"),
      mod("high_velocity", 1, "High velocity"),
      mod("spo2_lt95", 1, "SpO2 < 95%"),
      mod("resp_distress", 1, "Respiratory distress"),
      mod("increased_wob", 2, "Increased work of breathing"),
      mod("likely_rib_fractures", 2, "Likely rib fractures"),
      mod("possible_pelvic_injury", 2, "Possible Pelvic Injury"),
      mod("significant_external_bruising", 2, "Significant external bruising"),
      mod("high_risk_mechanisms", 3, "High risk mechanisms"),
      mod("bleeding_disorders", 3, "Bleeding Disorders"),
      mod("mild_symptoms", 4, "Mild symptoms"),
      mod("low_risk_mechanisms", 4, "Low-risk mechanisms"),
    ],
  },

  CHEST_PAIN: {
    label: "Chest pain",
    modifiers: [
      mod("new_onset", 1, "New Onset"),
      mod("ongoing_chest_pain", 1, "Ongoing chest pain"),
      mod("near_fainting", 1, "Near fainting"),
      mod("respiratory_distress", 1, "Respiratory Distress"),
      mod("associated_fever", 2, "Associated Fever"),
      mod("associated_lethargy", 2, "Associated Lethargy"),
      mod("localized_trauma_blunt", 3, "Localized Trauma, blunt"),
      mod("low_risk_mechanism", 3, "Low risk mechanism"),
    ],
  },

  CRYING_INFANT: {
    label: "Crying infant",
    modifiers: [
      mod("unresponsive_lethargic", 1, "Unresponsive / Lethargic"),
      mod("not_feeding", 1, "Not feeding"),
      mod("floppy_weak_cry", 1, "Floppy / weak cry"),
      mod("cold_peripheries", 1, "Cold peripheries"),
      mod("temp_gt38", 1, "Temp > 38"),
      mod("skin_rashes", 1, "Skin rashes*"),
      mod("inconsolable_on_arrival_by_parents", 2, "Inconsolable on arrival by parents"),
      mod("inappropriate_history", 2, "Inappropriate history"),
      mod("prolonged_crying_gt2h", 2, "Prolonged crying > 2 H"),
      mod("intermittent_episodes", 3, "Intermittent episodes"),
      mod("afebrile", 3, "Afebrile"),
      mod("warm_peripheries", 3, "Warm peripheries"),
      mod("feeding_normally", 3, "Feeding normally"),
      mod("active", 4, "Active"),
      mod("comfortable", 4, "Comfortable"),
    ],
  },

  DEHYDRATION: {
    label: "Dehydration",
    modifiers: [
      mod("severe_shock_altered", 1, "Severe with signs of shock and altered mental state"),
      mod("severe_dry_mm_tachy", 2, "Severe with dry mucous membranes and tachycardia"),
      mod("fully_conscious_cannot_oral", 3, "Fully conscious / Cannot take orally"),
      mod("able_take_orally", 4, "Able to take orally"),
    ],
  },

  DENGUE_SUSPECTED: {
    label: "Dengue, suspected",
    modifiers: [
      mod("fever_3_6d_lethargy_nearfaint_resp_distress_shock", 1, "Fever onset 3 - 6 days / Lethargy / Near-fainting / Respiratory Distress / Shock"),
      mod("fever_3_6d_abdo_pain_persistent_vomit_interfacility_transfers", 2, "Fever onset 3 - 6 days / Abdominal pain / Persistent vomiting / Inter-facility transfers"),
      mod("no_warning_signs_chronic_diseases_referred_cases_infants_lt1y", 3, "No Warning Signs / Underlying chronic diseases / Referred cases / Infants < 1 year"),
      mod("no_warning_signs_no_comorbids", 4, "No Warning Signs / No co-morbids"),
    ],
  },

  DIARRHOEA_VOMITING: {
    label: "Diarrhoea / Vomiting",
    modifiers: [
      mod("fresh_blood_pr", 1, "Fresh blood PR"),
      mod("fresh_blood_haematemesis", 1, "Fresh blood haematemesis"),
      mod("altered_consciousness", 1, "Altered consciousness"),
      mod("bilious_faeculent_vomiting", 1, "Bilious / Faeculent Vomiting"),
      mod("bloody_diarrhoea", 2, "Bloody diarrhoea"),
      mod("black_stools", 2, "Black stools"),
      mod("coffee_ground_vomitus", 2, "Coffee ground vomitus"),
      mod("anticoagulant_use", 2, "Anticoagulant use"),
      mod("persisting_vomiting", 3, "Persisting vomiting"),
      mod("unable_tolerate_orally", 3, "Unable to tolerate orally"),
      mod("single_episode", 4, "Single episode"),
      mod("small_qty", 4, "Small qty"),
      mod("stable", 4, "Stable"),
      mod("mild_symptoms", 4, "Mild Symptoms"),
      mod("tolerating_orally", 4, "Tolerating orally"),
    ],
  },

  EAR_ENT: {
    label: "Ear / ENT",
    modifiers: [
      mod("possibly_airway_obstruction", 1, "Possibly airway obstruction"),
      mod("respiratory_distress", 1, "Respiratory Distress"),
      mod("active_nose_bleeding", 2, "Active Nose Bleeding"),
      mod("difficulty_swallowing", 2, "Difficulty Swallowing"),
      mod("tracheostomy", 2, "Tracheostomy"),
      mod("severe_pain_gt7", 2, "Severe Pain > 7"),
      mod("hoarse_voice", 2, "Hoarse Voice"),
      mod("foreign_body_ent", 3, "Foreign Body ENT"),
      mod("pain_score_gt4", 3, "Pain Score > 4"),
      mod("all_other_presentations", 4, "All other presentations"),
    ],
  },

  ENVIRONMENTAL: {
    label: "Environmental",
    modifiers: [
      mod("inhalation_chemical_fumes", 1, "Inhalation of Chemical Fumes"),
      mod("near_drowning_post_resus", 1, "Near-drowning post-resuscitation"),
      mod("heat_stroke_temp_gt39", 1, "Heat Stroke Temp > 39"),
      mod("lethargy", 1, "Lethargy"),
      mod("heat_related_injuries", 2, "Heat related injuries"),
      mod("any_electrical_exposure", 2, "Any electrical exposure"),
      mod("hazmat_skin_exposure_post_decon", 2, "HAZMAT Skin exposure post-decontamination"),
      mod("persisting_symptoms", 3, "Persisting symptoms"),
      mod("mild_or_recovered", 4, "Mild or recovered"),
    ],
  },

  EYE_VISION: {
    label: "Eye / Vision",
    modifiers: [
      mod("penetrating_eye_injury", 1, "Penetrating Eye Injury"),
      mod("chemical_exposure_eye", 1, "Chemical Exposure Eye"),
      mod("direct_trauma_eye", 1, "Direct Trauma Eye"),
      mod("sudden_vision_loss", 2, "Sudden Vision Loss"),
      mod("painful_red_eye", 2, "Painful Red Eye"),
      mod("foreign_body_eye", 2, "Foreign body Eye"),
      mod("associated_severe_headache", 2, "Associated Severe Headache"),
      mod("all_other_presentations", 4, "All other presentations"),
    ],
  },

  FALL: {
    label: "Fall",
    modifiers: [
      mod("altered_conscious_level", 1, "Altered conscious level"),
      mod("neurological_deficit", 1, "Neurological Deficit"),
      mod("limb_injury_deformity", 2, "Limb injury / deformity"),
      mod("vascular_injury", 2, "Vascular injury"),
      mod("gt3m_or_more_than_2x_child_height", 2, "> 3 m height or more than 2x height of child"),
      mod("pain_score_gt7", 2, "Pain Score > 7"),
      mod("pain_main_symptom", 3, "Pain main symptom"),
      mod("pain_score_gt4", 3, "Pain Score > 4"),
      mod("mobilizing_well", 4, "Mobilizing well"),
      mod("mild_symptoms", 4, "Mild symptoms"),
    ],
  },

  FEVER: {
    label: "Fever",
    modifiers: [
      mod("skin_rash_blisters", 1, "Skin Rash / Blisters"),
      mod("altered_mental_state", 1, "Altered Mental State"),
      mod("lethargic_toxic", 1, "Lethargic / TOxic"),
      mod("associated_seizures", 1, "Associated Seizures"),
      mod("immunocompromised", 1, "Immunocompromised"),
      mod("qsofa_sirs", 1, "QSOFA / SIRS"),
      mod("severe_dehydration", 1, "Severe dehydration"),
      mod("respiratory_distress", 1, "Respiratory Distress"),
      mod("fever_gt5d_child", 2, "Fever > 5 days (child)"),
      mod("limb_joint_swelling", 2, "Limb / Joint Swelling"),
      mod("headache", 2, "Headache"),
      mod("toxin_drug_reactions", 2, "Toxin / Drug reactions"),
      mod("infant_lt3months", 2, "Infant < 3 months"),
      mod("poor_oral_intake", 3, "Poor oral intake"),
      mod("moderate_dehydration", 3, "Moderate dehydration"),
      mod("not_currently_febrile", 4, "Not currently febrile"),
      mod("not_dehydrated", 4, "Not dehydrated"),
      mod("tolerating_orally", 4, "Tolerating orally"),
      mod("mobilizing_independently", 4, "Mobilizing independently"),
    ],
  },

  FOLLOWUP_RETURN_VISIT: {
    label: "Follow-up / Return visit",
    modifiers: [
      mod("tight_cast", 2, "Tight Cast"),
      mod("immunocompromised", 2, "Immunocompromised"),
      mod("post_chemotherapy", 2, "Post-chemotherapy"),
      mod("post_daycare_surgery", 3, "Post-daycare surgery"),
      mod("return_visit_2_times", 3, "Return visit 2 times"),
      mod("recurring_worsening_symptoms", 3, "Recurring / worsening symptoms"),
      mod("any_return_visit_any_healthcare_facility", 4, "Any return visit to any healthcare facility"),
    ],
  },

  GAIT_ABNORMAL_NOT_MOVING_LIMBS: {
    label: "Gait abnormal / Not moving limbs",
    modifiers: [
      mod("altered_conscious_level", 1, "Altered conscious level"),
      mod("neurological_deficit", 1, "Neurological Deficit"),
      mod("neck_stiffness", 1, "Neck stiffness"),
      mod("painful_limb_or_joint", 2, "Painful Limb or Joint"),
      mod("associated_fever", 2, "Associated Fever"),
      mod("dusky_colour", 2, "Dusky colour"),
      mod("crt_gt2", 2, "CRT > 2 secs"),
      mod("unilateral_weakness", 3, "Unilateral weakness"),
      mod("intermittent_episodes", 4, "Intermittent episodes"),
      mod("afebrile", 4, "Afebrile"),
      mod("warm_peripheries", 4, "Warm peripheries"),
    ],
  },

  GENITOURINARY: {
    label: "Genito-urinary",
    modifiers: [
      mod("severe_scrotal_pain_non_traumatic_lt6h", 1, "Severe scrotal pain, non traumatic (< 6 Hours)"),
      mod("frank_haematuria", 2, "Frank haematuria"),
      mod("abnormal_coloured_urine", 2, "Abnormal coloured urine"),
      mod("penile_scrotal_swelling_painless", 3, "Penile / Scrotal swelling, painless"),
      mod("mobilizing_well", 4, "Mobilizing well"),
      mod("mild_symptoms", 4, "Mild symptoms"),
    ],
  },

  HEADACHE: {
    label: "Headache",
    modifiers: [
      mod("altered_mental_state", 1, "Altered mental state"),
      mod("neuro_deficits", 1, "Neuro deficits"),
      mod("pain_score_gt7", 1, "Pain Score > 7"),
      mod("sudden_onset", 1, "Sudden onset"),
      mod("assoc_neck_pain", 1, "Assoc neck pain"),
      mod("visual_speech_difficulty", 2, "Visual / Speech difficulty"),
      mod("ataxia_gait_difficulty", 2, "Ataxia / Gait difficulty"),
      mod("pain_score_gt4", 2, "Pain Score > 4"),
      mod("behavioral_change", 3, "Behavioral change"),
      mod("aura_unilateral", 3, "Aura / Unilateral"),
      mod("vomiting", 3, "Vomiting"),
      mod("associated_fever", 3, "Associated Fever"),
      mod("symptoms_only", 4, "Symptoms only"),
    ],
  },

  LETHARGY: {
    label: "Lethargy",
    modifiers: [
      mod("airway_reflexes_lost", 1, "Airway reflexes lost"),
      mod("unable_swallow_speak", 1, "Unable to swallow, speak"),
      mod("post_exposure_drugs_bites_toxins_env", 1, "Post exposure to drugs, bites, stings, toxins, environment"),
      mod("associated_syncope_breathless_fever", 2, "Associated Syncope, Breathless, Fever"),
      mod("features_dehydration", 2, "Features dehydration"),
      mod("underlying_chronic_diseases", 2, "Underlying chronic diseases"),
      mod("skin_rashes_blisters", 2, "Skin rashes / blisters"),
      mod("vomiting_profuse_diarrhoea_moderate_dehydration", 3, "Vomiting / profuse diarrhoea; moderate dehydration"),
      mod("any_comorbids", 3, "Any co-morbids"),
      mod("chronic_repeated_episodes", 4, "Chronic or repeated episodes"),
      mod("no_dehydration", 4, "No dehydration"),
      mod("obeying_commands", 4, "Obeying commands"),
    ],
  },

  LIMB_JOINT_PAIN_SWELLING: {
    label: "Limb / Joint pain / swelling",
    modifiers: [
      mod("cold_painful_dusky_limb", 1, "Cold, painful, dusky limb"),
      mod("crt_gt2_pulse_not_felt", 1, "CRT > 2 sec, pulse not felt"),
      mod("generalized_oedema", 2, "Generalized oedema"),
      mod("not_able_bear_weight_limited_rom", 2, "Not able to bear weight / Limited ROM"),
      mod("inflammed_joint", 2, "Inflammed joint"),
      mod("associated_fever", 2, "Associated Fever"),
      mod("bilateral_ll_oedema", 3, "Bilateral LL oedema"),
      mod("tender_swelling", 3, "Tender swelling"),
      mod("mobilizing_well", 4, "Mobilizing well"),
      mod("mild_symptoms", 4, "Mild symptoms"),
    ],
  },

  RESPIRATORY: {
    label: "Respiratory",
    modifiers: [
      mod("abnormal_sounds", 1, "Abnormal Sounds"),
      mod("incessant_cough", 1, "Incessant Cough"),
      mod("cyanotic", 1, "Cyanotic"),
      mod("unable_swallow", 1, "Unable to swallow"),
      mod("foreign_body_airway", 1, "Foreign body (Airway)"),
      mod("tripod_position", 1, "Tripod position"),
      mod("previous_intubation_icu", 1, "Previous Intubation / ICU care"),
      mod("swallowed_foreign_body", 2, "Swallowed foreign body"),
      mod("overdose_drugs_allergy_injury_linked", 2, "Overdose, Drugs, Allergy, Injury-linked"),
      mod("poor_feeding", 2, "Poor feeding"),
      mod("mild_urti_tolerating_orally", 3, "Mild URTI symptoms / Tolerating orally"),
      mod("none", 4, "None"),
    ],
  },

  SEIZURES: {
    label: "Seizures",
    modifiers: [
      mod("ongoing_seizures", 1, "Ongoing seizures"),
      mod("overdose_poisoning", 1, "Overdose / Poisoning*"),
      mod("skin_rashes", 1, "Skin Rashes*"),
      mod("trauma_associated", 1, "Trauma associated"),
      mod("neck_stiffness", 1, "Neck Stiffness"),
      mod("persistent_post_ictal_drowsiness", 2, "Persistent Post-Ictal Drowsiness"),
      mod("na_glucose_abnormalities", 2, "Na / Glucose abnormalities"),
      mod("neuro_deficits", 2, "Neuro deficits"),
      mod("headache_fever", 2, "Headache / Fever"),
      mod("anticoagulant_use", 2, "Anticoagulant use"),
      mod("first_episode", 3, "First episode seizure"),
      mod("epilepsy_history", 3, "Epilepsy history"),
      mod("full_recovery", 3, "Full recovery"),
      mod("mobilizing_well", 4, "Mobilizing well"),
      mod("mild_symptoms", 4, "Mild symptoms"),
      mod("medication_review", 4, "Medication review"),
    ],
  },

  TRAUMA_HEAD_NECK: {
    label: "Trauma, head / neck",
    modifiers: [
      mod("penetrating_type", 1, "Penetrating type"),
      mod("high_velocity", 1, "High velocity"),
      mod("active_bleeding", 1, "Active Bleeding"),
      mod("visual_hearing_impact", 1, "Visual / Hearing Impact"),
      mod("altered_mental_state", 1, "Altered Mental State"),
      mod("scalp_wounds_only", 2, "Scalp wounds only"),
      mod("retrograde_amnesia", 2, "Retrograde amnesia"),
      mod("neck_pain", 2, "Neck pain"),
      mod("distracting_pain", 2, "Distracting pain"),
      mod("fully_conscious", 3, "Fully conscious"),
      mod("brief_loc_only", 3, "Brief LOC only"),
      mod("no_symptoms", 4, "No symptoms"),
    ],
  },

  TRAUMA_LIMB: {
    label: "Trauma, limb",
    modifiers: [
      mod("mangled_limb", 1, "Mangled Limb"),
      mod("amputation_proximal_to_wrist", 1, "Amputation proximal to wrist"),
      mod("ongoing_haemorrhage", 1, "Ongoing haemorrhage"),
      mod("proximal_long_bone_fractures", 1, "Proximal long bone fractures"),
      mod("possible_vascular_injury", 1, "Possible vascular injury"),
      mod("distal_amputation", 2, "Distal amputation"),
      mod("dislocations", 2, "Dislocations"),
      mod("open_fractures", 2, "Open fractures"),
      mod("possible_nerve_tendon_injury", 2, "Possible nerve / tendon injury"),
      mod("complications_immobilization", 2, "Complications of immobilization"),
      mod("hand_injuries", 2, "Hand injuries"),
      mod("small_bone_fractures_likely", 3, "Small bone fractures likely"),
      mod("pulses_felt", 3, "Pulses felt"),
      mod("moving_fingers_toes", 3, "Moving fingers / toes"),
      mod("mild_symptoms", 4, "Mild symptoms"),
      mod("unlikely_fractures", 4, "Unlikely fractures"),
    ],
  },

  WOUNDS_SKIN: {
    label: "Wounds / Skin",
    modifiers: [
      mod("arterial_bleeding", 1, "Arterial bleeding"),
      mod("degloving_injuries", 1, "Degloving injuries"),
      mod("multiple_penetrating", 1, "multiple penetrating"),
      mod("burns_chemical", 1, "burns / chemical"),
      mod("assoc_nerve_tendon_open_fractures", 2, "associated nerve, tendon, open fractures"),
      mod("continuing_venous_bleeding", 2, "continuing venous bleeding"),
      mod("wound_complications", 3, "wound complications"),
      mod("surgical_complications", 3, "surgical complications"),
      mod("new_symptoms", 3, "new symptoms"),
      mod("mild_symptoms", 4, "Mild symptoms"),
    ],
  },
};

export function secondaryComplaintsPaeds(
  complaint: ComplaintKeyPaeds | null | undefined,
  selected: ComplaintModifierSelection
): TriageLevel | null {
  if (!complaint) return null;
  const def = PAEDS_COMPLAINTS[complaint];
  if (!def) return null;

  const levels: Array<TriageLevel | null> = [];
  for (const m of def.modifiers) {
    if (selected[m.id]) levels.push(m.level as TriageLevel);
  }
  const lvl = minLevel(levels);
  if (lvl == null) return null;
  return lvl;
}

/* ---------------------------
   TOP-LEVEL TRIAGE (Combined)
*/

export type CombinedTriageInput =
  | {
      group: "adult";
      mode?: TriageMode;
      primary: AdultPrimaryInput;
      vitals?: AdultVitals;
      ecg?: AdultECG;
      glucose?: AdultGlucose;
      complaint?: ComplaintKeyAdult | null;
      complaintModifiers?: ComplaintModifierSelection;
    }
  | {
      group: "paeds";
      mode?: TriageMode;
      primary: PaedsPrimaryInput;
      vitals?: PaedsVitals;
      complaint?: ComplaintKeyPaeds | null;
      complaintModifiers?: ComplaintModifierSelection;
    };

export type TriageResult = {
  triageLevel: TriageLevel;
  disposition: string;
  safetyActions: SafetyAction[];
  notes: string[];
};

export function calculateTriage(input: CombinedTriageInput): TriageResult {
  const notes: string[] = [];
  let primaryRes: PrimaryTriageResult;

  // 1. Primary Triage
  if (input.group === "adult") {
    primaryRes = primaryTriageAdult(input.primary);
  } else {
    primaryRes = primaryTriagePaeds(input.primary);
  }

  const safetyActions = new Set<SafetyAction>(primaryRes.safetyActions);

  if (primaryRes.disposition === "DIVERT_TO_TREATMENT_AREA" && primaryRes.triageLevel) {
     notes.push("Triaged by Primary Assessment (Critical/Rapid).");
     return {
       triageLevel: primaryRes.triageLevel,
       disposition: "RED ZONE / YELLOW ZONE (per level)",
       safetyActions: [...safetyActions],
       notes
     };
  }

  // 2. Secondary Triage (if not stopped by Primary)
  // Default to 5 (Green) if nothing found
  let secondaryLevel: TriageLevel = 5;
  const secondaryLevels: TriageLevel[] = [];

  if (input.group === "adult") {
    if (input.vitals) {
       const lvl = secondaryVitalsAdult(input.vitals);
       if (lvl) secondaryLevels.push(lvl);
    }
    if (input.ecg) {
      const lvl = secondaryEcgAdult(input.ecg);
      if (lvl) secondaryLevels.push(lvl);
    }
    if (input.glucose) {
      const lvl = secondaryGlucoseAdult(input.glucose);
      if (lvl) secondaryLevels.push(lvl);
    }
    if (input.complaint && input.complaintModifiers) {
      const lvl = secondaryComplaintsAdult(input.complaint, input.complaintModifiers);
      if (lvl) secondaryLevels.push(lvl);
    }
  } else {
    // Paeds
    if (input.vitals) {
      const lvl = secondaryVitalsPaeds(input.vitals);
      if (lvl) secondaryLevels.push(lvl);
    }
    if (input.complaint && input.complaintModifiers) {
      const lvl = secondaryComplaintsPaeds(input.complaint, input.complaintModifiers);
      if (lvl) secondaryLevels.push(lvl);
    }
  }

  const calculatedSecondary = minLevel(secondaryLevels);
  if (calculatedSecondary) {
    secondaryLevel = calculatedSecondary;
    notes.push("Triaged by Secondary Assessment (Vitals/Complaint).");
  } else {
    notes.push("No specific secondary triggers found. Defaulting to Green Zone.");
  }

  return {
    triageLevel: secondaryLevel,
    disposition: secondaryLevel <= 2 ? "RED ZONE" : (secondaryLevel === 3 ? "YELLOW ZONE" : "GREEN ZONE"),
    safetyActions: [...safetyActions],
    notes
  };
}
