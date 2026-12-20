import {
  ChapterCardData,
  DiaryCategory,
  DiaryEntry,
  DifficultyMode,
  DirectorSequenceMeta,
  GameSettings,
  PaperInspectSpec,
  TaskItem,
  TouchControlMode,
  ZoneId,
} from './types';

export const TOUCH_MODE_ORDER: TouchControlMode[] = ['auto', 'on', 'off'];

export function normalizeTouchControls(value: unknown): TouchControlMode {
  return value === 'on' || value === 'off' ? value : 'auto';
}

export const DIFFICULTY_ORDER: DifficultyMode[] = ['easy', 'normal', 'hard'];

export const DIFFICULTY_CONFIG: Record<
  DifficultyMode,
  {
    label: string;
    shortDesc: string;
    batteryDrainMult: number;
  }
> = {
  easy: {
    label: 'Relaxed',
    shortDesc: '0.6x battery drain · non-lethal scares, no game over',
    batteryDrainMult: 0.6,
  },
  normal: {
    label: 'Standard',
    shortDesc: '1.0x realistic Betamovie battery drain',
    batteryDrainMult: 1.0,
  },
  hard: {
    label: 'Extended',
    shortDesc: '1.5x brisk battery drain',
    batteryDrainMult: 1.5,
  },
};

export function normalizeDifficulty(value: unknown): DifficultyMode {
  return value === 'normal' || value === 'hard' ? value : 'easy';
}

export const STARTING_DIARY_IDS: readonly string[] = [
  'log_journal_01_oct12',
  'log_journal_02_oct14',
];

export const ENTRY_2_VO_TEXT =
  "I'm past the perimeter fence and standing in the main intake lobby. The air reeks of damp concrete and copper. I never bought a word of Mercer's story... and it makes my skin crawl knowing he walked away untouched, still working as a private neurological consultant for the state board. That blackout wasn't an accident. Mercer pulled those switches himself. Tape's rolling. Nearly five years later, Francesca still doesn't know what happened to her daughter. Whatever Mercer did in that operating theater is buried inside these walls—and I'm going to find it tonight.";

export const SEQ1_KEY_IDS = {
  WARD_01: 'key_ward_01',
  LOUNGE_117: 'key_lounge_access',
  WARD_02: 'key_ward_02',
} as const;

export const SEQ1_NOTE_IDS = {
  RECEPTION_MEMO: 'note_reception_orderly_memo',
  SECURITY_LOG: 'note_security_incident_log',
  ER_INTAKE: 'note_er_intake_38',
  OPD_CONSULT: 'note_opd_alvaro_consult',
  LAB_SUFFIX: 'note_lab_suffix_14',
  WARD1_SLIP: 'note_ward1_transfer_slip',
  MERCER_115: 'note_mercer_room115',
  WARD2_BREACH: 'log_ward02_breach',
} as const;

export const PART1B_NOTE_IDS = {
  UTILITY_KEY: 'note_utility_key',
  VISITOR_SHEET: 'note_visitor_sheet',
  LOUNGE_KEY: 'note_lounge_key',
  WARD1_LOCK: 'note_ward1_lock',
  CODE_PREFIX: 'note_code_prefix',
  CODE_SUFFIX: 'note_code_suffix',
} as const;

export const PART1C_NOTE_IDS = {
  WARD1_CHART: 'note_ward1_chart',
  WARD1_ELIZABETH_JOURNAL: 'log_journal_ward1_elizabeth',
} as const;

export const PART1D_NOTE_IDS = {
  UTILITY_KEY_ITEM: 'item_utility_key',
  LOUNGE_SURGEON_JOURNAL: 'log_journal_lounge_surgeon',
} as const;

export const PART1E_NOTE_IDS = {
  POWER_GRID_JOURNAL: 'log_journal_power_grid',
} as const;

export const PART2A_IDS = {
  SUITES_LOCK_NOTE: 'note_p2_suites_lock',
  SUITES_KEY_ITEM: 'item_suites_key',
} as const;

export const PART2B_IDS = {
  ROOM2_BATTERY: 'battery_p2_room2',
  ADMISSION_NOTE: 'note_p2_admission',
  TRANSFER_NOTE: 'note_p2_transfer',
  ALVARO_NOTE: 'note_p2_alvaro',
} as const;

export const PART2C_IDS = {
  ROOM12_KEYCARD_PICKUP: 'pickup_p2_suites_key',
  CORRIDOR_LOOP_JOURNAL: 'log_journal_corridor_loop',
} as const;

export const PART2D_IDS = {
  SUITE2_BATTERY: 'battery_p2_suite2',
  SUITE4_LOG_NOTE: 'note_p2_suite4_log',
} as const;

export const PART2A_TEXT = {
  SUITES_LOCKED_HUD: 'LOCKED — Suites Keycard Required.',
  SUITES_BLAKE_VO:
    "She wasn't in a suite from the start. Mercer kept her in Rooms 1 through 12 first. If I'm getting into Suite 4, I have to check those rooms.",
  SUITES_OBJECTIVE: 'Search Rooms 1–12 for the Suites Keycard.',
} as const;

export const PART2C_TEXT = {
  DONT_LOOK_WHISPER: "Don't look at me.",
  EXIT_OBJECTIVE: 'Unlock the Suites Main Door and investigate Suite 4.',
  JOURNAL_BODY:
    "1–12 Corridor — That hall didn't end. I passed Room 12 four times. I have the Suites keycard. Suite 4 is next.",
} as const;

export const PART2D_TEXT = {
  SUITE4_BLAKE_VO:
    'The surgery... the blackout... it all started right here. And whatever Father Alvaro left in the 2F Chapel might be the only thing that stops that surgeon.',
  CHAPEL_OBJECTIVE: 'Reach the 2F Chapel and find what Father Alvaro left behind.',
} as const;

export const ELIZABETH_WARD1_VOICE_LINE =
  "Blake... is that you? Why did you send me here? Look at what they have done to me. It hurts, Blake! And it doesn't let me go... it doesn't let any of us go.";

export const PART1D_STEALTH_TIP =
  "TIP — STAYING HIDDEN: If an entity spots you or starts chasing you, tap the Flashlight button OFF and switch on Night Vision so it can't track your beam in the dark.";

export const PART1D_HIDE_NOTICE =
  "HIDE: Get inside a locker or under a bed. Keep your Flashlight OFF and use Night Vision while hiding so he doesn't see you.";

export const PART1E_GRID_WARNING_TITLE = 'POWER RESTORED — UNSTABLE GRID';
export const PART1E_GRID_WARNING_BODY =
  'The Surgeon will return intermittently.\nWatch for sudden, rapid light flickers: you have 20 seconds to tap your Flashlight OFF and hide before he manifests.';
export const PART1E_GRID_WARNING_FULL =
  'POWER RESTORED — UNSTABLE GRID\nThe Surgeon will return intermittently.\nWatch for sudden, rapid light flickers: you have 20 seconds to tap your Flashlight OFF and hide before he manifests.';

export const PART1E_INPATIENT_VO =
  "Lights are barely holding, and that thing isn't done with me. Doesn't matter. The Patient Wing door is unlocked. Elizabeth's private room is somewhere down that hall—and I'm not leaving without the truth.";

export const WARD1_KEYPAD_CODE = '1948';
export const SECURITY_SAFE_CODE = '3814';

export const ZONE_METADATA: Record<
  ZoneId,
  { title: string; subtitle: string; tapeMarker: string }
> = {
  first_floor: {
    title: 'Wretchwood State Hospital — First Floor (1F)',
    subtitle: 'Grand Lobby, Enclosed SE ER, Triage & Admissions, Outpatient Clinics & Utility Plant',
    tapeMarker: 'WSH-1984 // FLOOR 1F',
  },
  inpatient_wing: {
    title: 'Wretchwood State Hospital — Inpatient & Nursing Wing',
    subtitle: 'Standalone NW Wing · Rooms 1–12, Private Suites, Rehab, Family Lounge & Isolation',
    tapeMarker: 'WSH-1984 // INPATIENT',
  },
  forensic_wing: {
    title: 'Wretchwood State Hospital — Forensic Wing and Doctors Lounge',
    subtitle: 'Standalone Pavilion · Blood Bank/Stat Lab, Radiology, 8-Bed ICU, B1-East Freight Lift, Coroner & Detention',
    tapeMarker: 'WSH-1984 // DIAGNOSTIC',
  },
  second_floor: {
    title: 'Wretchwood State Hospital — Second Floor (2F)',
    subtitle: 'Hospital Chapel 208 & Office, Freight Staging Bay 202, Sleep/Neuro Suite 204, OB & Nursery, Surgical Vestibule 210 & Nursing Admin 203',
    tapeMarker: 'WSH-1984 // FLOOR 2F',
  },
  mental_ward: {
    title: 'Wretchwood State Hospital — Mental & Maternity Psych Wing (2A/2B)',
    subtitle: 'Dayroom, ECT Suite, Ward 2A, Padded Seclusion 2B & Hydrotherapy',
    tapeMarker: 'WSH-1984 // PSYCH 2A/2B',
  },
  ward_01: {
    title: 'Wretchwood State Hospital — Ward 01 Male',
    subtitle: 'South-West Wing · 8-Bed Patient Bay & Tiled Washroom',
    tapeMarker: 'WSH-1984 // WARD 01',
  },
  ward_02: {
    title: 'Wretchwood State Hospital — Ward 02 Female & Bay 7',
    subtitle: 'South-East Wing · Female Inpatient Bay & Clinical Washroom',
    tapeMarker: 'WSH-1984 // WARD 02',
  },
  prison: {
    title: 'Wretchwood State Hospital — Detention Block',
    subtitle: 'North-West Wing · Cells 1–8, Control Booth & Sanatory Wing',
    tapeMarker: 'WSH-1984 // DETENTION',
  },
  autopsy: {
    title: 'Wretchwood State Hospital — 2F Surgery Suite (OR-1 & Room Z)',
    subtitle: 'Floor 2F Operating Room 1 · Anesthesia Prep & Observation Gallery',
    tapeMarker: 'WSH-1984 // 2F OR & ROOM Z',
  },
  mortuary: {
    title: 'Wretchwood State Hospital — Sub-Level Post-Mortem Annex',
    subtitle: 'Body Intake, Autopsy & Prepare, Mortuary 01 & Cold Storage',
    tapeMarker: 'WSH-1984 // POST-MORTEM',
  },
  basement: {
    title: 'Wretchwood State Hospital — Sub-Level B1-West Boiler & Lab',
    subtitle: 'Boiler Plant, Clinical Incinerator, Central Laundry & Basement Suite',
    tapeMarker: 'WSH-1984 // BASEMENT B1-W',
  },
  basement_service: {
    title: 'Wretchwood State Hospital — Sub-Level B1-East Supply & Freight',
    subtitle: 'Staff Freight Elevator · Central Supply, Microfilm Vault & Bulkhead Doors',
    tapeMarker: 'WSH-1984 // B1-EAST',
  },
  third_floor: {
    title: 'Wretchwood State Hospital — Third Floor (3F) Executive Penthouse',
    subtitle: 'Crimson Damask Rotunda, Executive Office 301-A & Quarters, Boardroom 302, Storage 305, Medical Library 304 & Machine Room 323',
    tapeMarker: 'WSH-1984 // FLOOR 3F',
  },
  third_floor_quarters: {
    title: 'Wretchwood State Hospital — 3F Resident Staff Quarters & Canteen',
    subtitle: 'Standalone West Wing · On-Call Bunk Rooms 301–304, Shared Bath, Physicians’ Lounge & Mess Hall',
    tapeMarker: 'WSH-1984 // 3F QUARTERS',
  },
  third_floor_solarium: {
    title: 'Wretchwood State Hospital — 3F Medical Auditorium, OT & Osteology Hall',
    subtitle: 'Standalone East Wing · Tiered Lecture Amphitheater, Occupational Therapy Studio, Osteology & Skeleton Hall & Roof Stair',
    tapeMarker: 'WSH-1984 // 3F AUDITORIUM',
  },
};

export const CHAPTER_CARDS: Record<ZoneId, ChapterCardData> = {
  first_floor: {
    number: 'SEQUENCE 01 // FLOOR 1F',
    title: 'The Quarantine Threshold',
    subtitle: 'Wretchwood State Hospital · Grand Lobby, Clinics & Utility Plant',
  },
  inpatient_wing: {
    number: '1984 // INPATIENT',
    title: 'Inpatient & Private Nursing Wing',
    subtitle: 'Rooms 1–12, Private Suites, Rehab Therapy, Family Lounge & Isolation',
  },
  forensic_wing: {
    number: '1984 // DIAGNOSTIC',
    title: 'Forensic Wing and Doctors Lounge',
    subtitle: 'Blood Bank/Stat Lab, Radiology, 8-Bed ICU, B1-East Freight Lift, Coroner & Detention',
  },
  second_floor: {
    number: 'Floor 2F',
    title: 'Hospital Chapel, Surgery & Admin',
    subtitle: 'Hospital Chapel 208 & Office, Surgery Suite 210, Nursing Admin 203, Freight Staging 202, Suite 204 & OB/Nursery',
  },
  mental_ward: {
    number: 'Psych 2A/2B',
    title: 'Maternity & Seclusion Wing',
    subtitle: 'Dayroom, ECT Suite, Ward 2A, Padded Seclusion 2B & Hydrotherapy',
  },
  ward_01: {
    number: 'Ward 01',
    title: 'Ward 01 Male',
    subtitle: '8-Bed Clinical Bay & South-West Washroom',
  },
  ward_02: {
    number: 'SEQUENCE 01 COMPLETE // WARD 02',
    title: 'Ward 02 Female',
    subtitle: 'Quarantine Seal Broken · Female Inpatient Bay & Bay 7',
  },
  prison: {
    number: 'Detention',
    title: 'Detention Block',
    subtitle: 'Cells 1–8, Guard Control Booth & Sanatory Wing',
  },
  autopsy: {
    number: '2F Surgery',
    title: '2F Surgery Suite (OR-1 & Room Z)',
    subtitle: 'Floor 2F Operating Room 1 · Anesthesia Prep & Observation Gallery',
  },
  mortuary: {
    number: 'Post-Mortem Annex',
    title: 'Sub-Level Pathology & Mortuary',
    subtitle: 'Body Intake, Autopsy & Prepare, Mortuary 01 & Cold Storage',
  },
  basement: {
    number: 'Sub-Level B1-W',
    title: 'Boiler Plant & Sub-Level Lab',
    subtitle: 'Boiler Hall, Incinerator Alcove, Central Laundry & Basement Suite',
  },
  basement_service: {
    number: 'Sub-Level B1-E',
    title: 'Central Supply & Freight Annex',
    subtitle: 'Staff Freight Lift · Microfilm Vault & Sealed Bulkhead Corridor',
  },
  third_floor: {
    number: 'Floor 3F',
    title: 'Executive Penthouse & Institutional Wing',
    subtitle: 'Boardroom 302, Medical Library 304, Storage 305, Executive Office 301-A & Machine Room 323',
  },
  third_floor_quarters: {
    number: '3F West Wing',
    title: 'Resident Staff Quarters & Canteen',
    subtitle: 'On-Call Bunk Rooms 301–304, Shared Bath, Physicians’ Lounge & Mess Hall',
  },
  third_floor_solarium: {
    number: '3F East Wing',
    title: 'Medical Auditorium, OT & Osteology Hall',
    subtitle: 'Tiered Lecture Amphitheater, Occupational Therapy Studio & Comparative Skeleton Hall',
  },
};

export const LOUNGE_SURGEON_ENTRY_ID = 'log_lounge_mercer_memo';

export const PAPER_INSPECT_SPECS: Record<string, PaperInspectSpec> = {
  [SEQ1_NOTE_IDS.RECEPTION_MEMO]: {
    entryId: SEQ1_NOTE_IDS.RECEPTION_MEMO,
    code: 'MEMO 106',
    header: 'WRETCHWOOD STATE HOSPITAL · NIGHT SHIFT TRANSFER SLIP',
    title: 'Utility Key Placement Memo',
    subtitle: 'Triage & Admissions Desk · Room 106',
    date: '1979-10-17 · 01:40 AM',
    author: 'Orderly M. Miller',
    frontBody: [
      'Per Superintendent Mercer’s lockdown order, the Power & Utility Plant (Room 118-A) has been deadbolted so nobody restarts the diesel generator before morning.',
      'I took the East Utility Brass Key during my rounds and locked it inside a supply drawer in one of the ground-floor wards—Ward 01 Male or Ward 02 Female.',
      'The emergency bulbs blew while I was bolting the corridor doors. My hands were shaking so badly I cannot remember which ward I left the key in.',
    ],
    frontHandwrittenNote:
      'Check Ward 01 or Ward 02 first. If both ward doors are bolted, spare keys are locked inside Security Office (Rm 103) Key Safe.',
    backTitle: 'SCRIBBLED ON REVERSE',
    backBody: [
      'Night Supervisor split the Security Safe 4-digit code after the panic:',
      '• First 2 digits: ER Trauma Intake desk (Room ER-105, South-East Lobby).',
      '• Last 2 digits: Blood & X-Ray Lab (Room 111, North-West Outpatient wing).',
      'Spare NiCd batteries were left in ER Bay 2 & the Clinic.',
    ],
    stampText: 'QUARANTINE HOLD',
  },
  [SEQ1_NOTE_IDS.SECURITY_LOG]: {
    entryId: SEQ1_NOTE_IDS.SECURITY_LOG,
    code: 'SEC 103',
    header: 'WRETCHWOOD SECURITY POST · ROOM 103 LOGBOOK',
    title: 'Security Safe & Lockdown Log',
    subtitle: 'Security & Information Office · Room 103',
    date: '1979-10-17 · 02:15 AM',
    author: 'Officer D. Callahan',
    frontBody: [
      'All exterior lobby and ambulance doors chained from the inside under State Health Quarantine Order #79-14.',
      'The Ward 01 Male Brass Key is secured inside the east wall Key Safe. Combination was split into two halves [ __ - __ ] across Floor 1F clinical logs:',
      '• Prefix (Digits 1–2): Filed on the Emergency Intake clipboard inside Room ER-105.',
      '• Suffix (Digits 3–4): Filed on the stat requisition inside Blood & X-Ray Lab (Room 111).',
    ],
    frontHandwrittenNote:
      'Key Safe code format: [ER Prefix] + [Blood Lab Suffix]. Open the safe on the Security wall once you have all 4 digits.',
    backTitle: 'WATCH COMMAND ADDENDUM',
    backBody: [
      '02:30 AM — Screaming reported from Ward 02 Female before the lights failed.',
      'Dr. Mercer personally sealed Ward 02 Female with a heavy quarantine deadbolt and carried the Ward 02 Key toward his Consultation Office (Room 115) or the Doctors’ Lounge (Room 117).',
    ],
    stampText: 'RESTRICTED ACCESS',
  },
  [SEQ1_NOTE_IDS.ER_INTAKE]: {
    entryId: SEQ1_NOTE_IDS.ER_INTAKE,
    code: 'ER-105',
    header: 'EMERGENCY DEPARTMENT · TRIAGE & RESUSCITATION LOG',
    title: 'ER Trauma Intake — Safe Prefix',
    subtitle: 'Emergency Department · Room ER-105',
    date: '1979-10-16 · 22:40 PM',
    author: 'Charge Nurse R. Alvarez',
    frontBody: [
      'PATIENT: VANCE, ELIZABETH (AGE 12). Brought through Trauma Bay 2 for cranial dressing saturation prior to transfer to 2F Operating Room 1.',
      'Patient exhibited extreme strength, snapped leather wrist restraints, and spoke fluent Latin phrases despite total absence of prior instruction.',
      'Security Safe Prefix (FIRST 2 DIGITS):  3  -  8',
      'Stat toxicology requisition with the LAST 2 DIGITS was sent to Outpatient Blood & X-Ray Lab (Room 111).',
    ],
    frontHandwrittenNote:
      'Safe Prefix = 38. Left an unused NiCd lantern cell on the instrument tray in Trauma Bay 2.',
    backTitle: 'NIGHT NURSE MARGIN NOTE',
    backBody: [
      'While waiting in Bay 2 she stared straight at the ceiling vents and kept whispering: "Marbas... non discedam."',
      'Whatever Mercer cut out of her head upstairs, nobody on night shift would step back behind the Bay 2 curtain after 23:00.',
    ],
    stampText: 'CODE PREFIX: 38',
  },
  [SEQ1_NOTE_IDS.OPD_CONSULT]: {
    entryId: SEQ1_NOTE_IDS.OPD_CONSULT,
    code: 'OPD 107',
    header: 'OUTPATIENT EXAM SUITE · CLINICAL INCIDENT MEMO',
    title: 'Chaplain Alvaro Triage Note',
    subtitle: 'OPD Exam Suite · Room 107',
    date: '1979-10-15 · 16:20 PM',
    author: 'Dr. H. Vance, M.D.',
    frontBody: [
      'Treated Father Alvaro Mendez for a depressed temporal laceration after he visited Elizabeth Vance without Superintendent Mercer’s clearance.',
      'Before losing consciousness, Father Alvaro insisted the child’s condition was spiritual—not neurological—and pleaded with staff to keep Ward 02 Female sealed until his leather ritual diary could be brought down from Chapel 208.',
      'For Security Safe clearance, confirm the last two digits at Blood & X-Ray Lab (Room 111) across the concourse.',
    ],
    frontHandwrittenNote:
      'Left a spare camcorder-compatible NiCd battery pack in the exam room cabinet beside the curtains.',
    backTitle: 'PRIVATE OBSERVATION',
    backBody: [
      'Mercer forbade any clergy from stepping onto the surgical wing. He wants Elizabeth’s file buried before the state board asks why a 12-year-old was scheduled for an undocumented craniotomy.',
    ],
  },
  [SEQ1_NOTE_IDS.LAB_SUFFIX]: {
    entryId: SEQ1_NOTE_IDS.LAB_SUFFIX,
    code: 'LAB 111',
    header: 'OUTPATIENT BLOOD & X-RAY LAB · STAT REQUISITION',
    title: 'Toxicology Log & Safe Suffix',
    subtitle: 'Blood & X-Ray Lab · Room 111',
    date: '1979-10-16 · 23:55 PM',
    author: 'Dr. E. Marlowe, M.D.',
    frontBody: [
      'Specimen #79-EV: Dark emesis & CSF smear negative for bacterial or viral pathogens; slides show dense iron-oxide crystallization.',
      'All routine diagnostics halted by Superintendent Mercer.',
      'Security Office Key Safe Suffix (LAST 2 DIGITS):  1  -  4',
      'Enter combined code [ 3 8 1 4 ] at the Security Office Key Safe (Room 103) to recover the Ward 01 Male Brass Key.',
    ],
    frontHandwrittenNote:
      'Safe Suffix = 14. Full Security Key Safe Code = 3814. Spare battery pack left on the stainless prep table.',
    backTitle: 'X-RAY ARCHIVE NOTE',
    backBody: [
      'Elizabeth’s cranial X-rays were pulled from the lightbox and carried to 2F Surgery.',
      'If the Utility Plant key isn’t in Ward 01 Male, check the Ward 01 duty desk—Orderly Miller panicked during the quarantine sweep.',
    ],
    stampText: 'CODE SUFFIX: 14',
  },
  [SEQ1_NOTE_IDS.WARD1_SLIP]: {
    entryId: SEQ1_NOTE_IDS.WARD1_SLIP,
    code: 'WARD 01',
    header: 'WARD 01 MALE · NIGHT NURSING DESK',
    title: 'Ward 01 Key Relocation Slip',
    subtitle: 'Ward 01 Male · Duty Desk',
    date: '1979-10-17 · 02:40 AM',
    author: 'Night Nurse K. Greer',
    frontBody: [
      'To Morning Maintenance: Do NOT waste time tearing apart Ward 01 Male—the East Utility Plant Brass Key is NO LONGER HERE.',
      'Orderly Miller grabbed it during the quarantine siren and stashed it inside Ward 02 Female (Bay 7) right before Dr. Mercer bolted the east ward doors.',
      'Dr. Mercer took the Ward 02 Quarantine Key back to his Consultation Room (Room 115) and locked the Doctors’ Lounge (Room 117) behind him.',
    ],
    frontHandwrittenNote:
      'Check Dr. Mercer’s office (Room 115) on the north clinical row for his Doctors’ Lounge Key, then search Room 117.',
    backTitle: 'WASHROOM WARNING',
    backBody: [
      'If you hear a stall door rattling in Ward 1 Bathrooms (Room 119), step out and keep your lamp low. Do not linger in the dark.',
    ],
    stampText: 'RELOCATED TO WARD 02',
  },
  [SEQ1_NOTE_IDS.MERCER_115]: {
    entryId: SEQ1_NOTE_IDS.MERCER_115,
    code: 'RM 115',
    header: 'DR. A. MERCER, M.D. · CONSULTATION SUITE 115',
    title: 'Mercer Quarantine Directive',
    subtitle: 'Doctor Room 4 · Cardiology / Admin',
    date: '1979-10-16 · 22:50 PM',
    author: 'Dr. A. Mercer, M.D.',
    frontBody: [
      'I have sealed Ward 02 Female under emergency quarantine. The Ward 02 Quarantine Key is stored inside the Doctors’ Lounge (Room 117) Pantry Keybox so no floor orderly re-opens the east wing tonight.',
      'My brass Lounge Key is left on this desk for the attending surgical team.',
      'Proceed north through the Rear Doctor Foyer to Room 117 (Doctors’ Lounge) when ready.',
    ],
    frontHandwrittenNote:
      'Lounge Key is on this desk. Ward 02 Key is inside the Room 117 Pantry Keybox.',
    backTitle: 'WARNING — ROOM 117',
    backBody: [
      'Dr. Halvorsen collapsed on the West leather sofa in the Doctors’ Lounge after the craniotomy.',
      'Whatever you do inside Room 117, watch the West sofa if the power trips.',
    ],
    stampText: 'LOUNGE KEY ATTACHED',
  },
  [LOUNGE_SURGEON_ENTRY_ID]: {
    entryId: LOUNGE_SURGEON_ENTRY_ID,
    code: 'FILE 117-A',
    header: 'SUPERINTENDENT DIRECTIVE · ROOM 117 DOCTORS’ LOUNGE',
    title: 'Emergency Surgical Transfer Directive',
    subtitle: 'Doctors’ Lounge Desk · Room 117',
    date: '1979-10-16 · 23:00 PM',
    author: 'Dr. H. Mercer, Superintendent',
    frontBody: [
      'MEMORANDUM TO ON-CALL STAFF — ROOM 117 DOCTORS’ LOUNGE',
      'Effective 23:00 tonight, Floor 1F main lighting bus and sub-level relays will be dropped manually during the Elizabeth Vance recovery transfer to 2F OR-1. No floor nurse or orderly is to enter the operating gallery or question the power cut.',
      'Dr. K. Halvorsen (Chief Attending Surgeon) has not slept since the craniotomy and remains sedated on the West sofa. If the overhead fixtures trip, DO NOT TURN AROUND toward the West sofa and DO NOT stay inside Room 117—leave the lounge immediately.',
    ],
    frontHandwrittenNote:
      'Pantry Keybox (SE wall beside exit) has been released — grab the Ward 02 Quarantine Key and RUN!',
    backTitle: 'POSTSCRIPT',
    backBody: [
      'Ward 02 Female double doors (East Corridor) unlock with the Ward 02 Quarantine Key.',
    ],
    stampText: 'BLACKOUT PROTOCOL',
  },
  [PART1B_NOTE_IDS.UTILITY_KEY]: {
    entryId: PART1B_NOTE_IDS.UTILITY_KEY,
    code: 'MEMO 106',
    header: 'MAINTENANCE LOG — OCT 1979 (Internal Memo)',
    title: 'Maintenance Log: Oct 1979',
    subtitle: 'Reception · Triage & Admissions',
    date: 'OCT 1979',
    author: 'Arthur Pendelton, Chief Plant Engineer',
    frontBody: [
      'MAINTENANCE LOG — OCT 1979 (Internal Memo)',
      'From: Arthur Pendelton, Chief Plant Engineer',
      'To: Night Shift Maintenance',
      "Dr. Mercer ordered the main breaker room sealed after the east wing blackout. He pulled the spare Utility Plant key off my hook and told me to lock it inside Locker #4 in the Doctor's Lounge until the board finishes their 'review.' If the generators trip again, don't ask me why we're running this whole asylum on one padlocked fuse box.",
    ],
    stampText: 'INTERNAL MEMO',
  },
  [PART1B_NOTE_IDS.VISITOR_SHEET]: {
    entryId: PART1B_NOTE_IDS.VISITOR_SHEET,
    code: 'LOG 106',
    header: 'WRETCHWOOD STATE HOSPITAL · RECEPTION',
    title: 'Visitor Sign-In Sheet',
    subtitle: 'Reception Window Clipboard',
    frontBody: [
      'F. — Visiting E. (Ward Wing) — Escorted by Fr. Alvaro Mendez.',
    ],
  },
  [PART1B_NOTE_IDS.LOUNGE_KEY]: {
    entryId: PART1B_NOTE_IDS.LOUNGE_KEY,
    code: 'NOTE 117',
    header: "DOCTOR'S LOUNGE DOOR NOTE",
    title: "Doctor's Lounge Door Note",
    subtitle: "Posted at Doctor's Lounge Entrance",
    frontBody: [
      'To whoever gets stuck closing up tonight—',
      "Dr. Jameson bolted out of Ward 1 when the screaming started and took the Doctor's Lounge key in his coat pocket. Last I saw, he tossed his clipboard and ring on the back desk inside Ward 1 when they called the code black. Get it there. I'm not stepping back in that room.",
    ],
  },
  [PART1B_NOTE_IDS.WARD1_LOCK]: {
    entryId: PART1B_NOTE_IDS.WARD1_LOCK,
    code: 'ORDER W1',
    header: 'PER ORDER OF SUPERINTENDENT MERCER',
    title: 'Ward 1 Security Notice',
    subtitle: 'Ward 1 Entrance',
    frontBody: [
      'PER ORDER OF SUPERINTENDENT MERCER:',
      'Effective immediately, Ward 1 remains sealed behind a split-code lock. No clergy, family, or floor orderlies permitted.',
      '— First two digits: Security Room (first door beside the elevator).',
      "— Last two digits: Nurse's Station ledger.",
    ],
    stampText: 'SEALED ORDER',
  },
  [PART1B_NOTE_IDS.CODE_PREFIX]: {
    entryId: PART1B_NOTE_IDS.CODE_PREFIX,
    code: 'SEC 19',
    header: 'WRETCHWOOD SECURITY POST · DUTY LOG',
    title: 'Security Duty Log (19)',
    subtitle: 'Security Room · Beside Elevator',
    date: '10/18/79 · 23:14',
    frontBody: [
      'SHIFT PASS — WARD 1 (PREFIX): 19',
      "Reminder: Pair with Nurse's Station suffix before opening.",
      '10/18/79 — 23:14: Main breaker dropped. Town grid reads NORMAL on outside relay. Mercer went down to the utility corridor alone five minutes earlier. Not logging this in the master book.',
    ],
    stampText: 'PREFIX: 19',
  },
  [PART1B_NOTE_IDS.CODE_SUFFIX]: {
    entryId: PART1B_NOTE_IDS.CODE_SUFFIX,
    code: 'NUR 48',
    header: "NURSE'S STATION · SHIFT CARD",
    title: "Nurse's Shift Card (48)",
    subtitle: "Nurse's Station Ledger",
    frontBody: [
      'WARD 1 (SUFFIX): 48',
      'Dr. Mercer took E. into recovery at 19:00. Nobody allowed past the observation glass. She came back with gauze soaked straight through. Father Alvaro keeps asking for her chart—told him Mercer burned the duplicates. He said: "If you hear her speaking in tongues, do not answer. It is not the girl."',
    ],
    stampText: 'SUFFIX: 48',
  },
  [PART1C_NOTE_IDS.WARD1_CHART]: {
    entryId: PART1C_NOTE_IDS.WARD1_CHART,
    code: 'CHART 79',
    header: 'WARD 1 CLINICAL CHART FRAGMENT',
    title: 'Torn Patient Chart Fragment (Oct 1979)',
    subtitle: 'Ward 1 Far-End Desk',
    date: 'Oct 1979',
    frontBody: [
      'Patient restraint broken — Class IV glass laceration to Chaplain A. Mendez. Immediate neuro-surgical intervention approved by Dr. Mercer.',
    ],
    stampText: 'FRAGMENT',
  },
  [PART2A_IDS.SUITES_LOCK_NOTE]: {
    entryId: PART2A_IDS.SUITES_LOCK_NOTE,
    code: 'TRANS 79',
    header: 'INPATIENT CARE WING · INTERNAL TRANSFER NOTICE',
    title: 'Patient Transfer Notice',
    subtitle: 'Posted Beside Suites 1–4 Main Door',
    date: '1979-10',
    author: 'Dr. A. Mercer, M.D.',
    frontBody: [
      'INTERNAL TRANSFER — OCT 1979',
      'Patient: Elizabeth Franklin (Ref: General Wing)',
      'Moved from Rooms 1–12 to Isolation Suite 4 per order of Dr. Mercer. Suites wing remains sealed under Master Keycard access. Return card to Room 12 desk log after intake transfer.',
    ],
    stampText: 'MASTER KEYCARD REQUIRED',
  },
  [PART2B_IDS.ADMISSION_NOTE]: {
    entryId: PART2B_IDS.ADMISSION_NOTE,
    code: 'ADM 1-4',
    header: 'GENERAL PATIENT WING · INTAKE LEDGER',
    title: 'Admission Log: Rooms 1–4',
    subtitle: 'Found on Room 3 Nightstand',
    author: 'Superintendent Directive',
    frontBody: [
      'Intake: Elizabeth Franklin — Admitted by cousin (Blake W. referral). Primary contact: Francesca Franklin.',
      'Superintendent Directive: NO CLERGY. NO FAMILY OBSERVATION. Patient reports intrusive voices; monitor hourly.',
    ],
    stampText: 'NO CLERGY',
  },
  [PART2B_IDS.TRANSFER_NOTE]: {
    entryId: PART2B_IDS.TRANSFER_NOTE,
    code: 'NURSE 7',
    header: 'GENERAL PATIENT WING · NIGHT SHIFT LOG',
    title: "Night Nurse's Shift Note",
    subtitle: 'Found on Room 7 Nightstand',
    frontBody: [
      'Third night in a row the patients in Rooms 10 and 11 complained about two different voices speaking from Room 12 at 3:00 AM. One sounded like a scared girl. The other spoke Latin. Dr. Mercer cleared the hallway himself at dawn and ordered her moved to Suite 4.',
    ],
    stampText: 'ROOM 12 · 03:00 AM',
  },
  [PART2B_IDS.ALVARO_NOTE]: {
    entryId: PART2B_IDS.ALVARO_NOTE,
    code: 'RM 10',
    header: 'TORN PERSONAL NOTE · CHAPLAIN A. MENDEZ',
    title: "Father Alvaro's Torn Note",
    subtitle: 'Found on Room 10 Nightstand',
    author: 'Fr. Alvaro Mendez',
    frontBody: [
      "Francesca begged me to bless her during visiting hours. I didn't attempt an exorcism—I only prayed beside her bed. She tore straight through the leather restraint, screamed 'Sine me, sacerdos!' and 'Non discedam!', and shattered the water glass against my skull. If you're reading this, Mercer isn't hiding an illness in Suite 4. He's hiding what answered back.",
    ],
    stampText: 'NON DISCEDAM',
  },
  [PART2D_IDS.SUITE4_LOG_NOTE]: {
    entryId: PART2D_IDS.SUITE4_LOG_NOTE,
    code: 'SUITE 4',
    header: 'ISOLATION SUITE 4 · PRE-OP DIRECTIVE',
    title: "Mercer's Pre-Op Note: Suite 4",
    subtitle: 'Found on Suite 4 Desk',
    author: 'Dr. A. Mercer, M.D.',
    frontBody: [
      "Subject transferred to Suite 4 prior to cranial procedure. Observation glass sealed. Backup breaker isolation scheduled for 23:14. 2F Chapel remains locked—chaplain's effects sealed upstairs.",
    ],
    stampText: '23:14 ISOLATION',
  },
};

export const DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: 'log_journal_01_oct12',
    code: 'ENTRY 01',
    category: 'log',
    title: 'Entry 1 — October 12, 1984',
    date: '1984-10-12',
    handwritten: true,
    pageBreakAfterParagraph: 3,
    signature: '— 1984 October 12',
    body: [
      "I probably shouldn't be taking this assignment on my own, yet here I am packing my gear.",
      'On paper, my editor is sending me to Wretchwood State Hospital to write a retrospective on the 1979 quarantine, covering the alleged possessions and the sudden outbreak that forced the state to seal the place shut. In truth, I volunteered so I could finally find out what happened to Elizabeth. It has been five years, and the guilt still eats at me.',
      "I was the one who recommended Wretchwood to my cousin Francesca. I swore her daughter was dealing with a severe mental illness, not a demon, and promised she could still get spiritual support there. Superintendent Dr. Mercer banned any religious interference with her care, so Francesca quietly pulled aside Father Alvaro, the hospital's own chaplain, and begged him to check on Elizabeth during regular visiting hours. He wasn't even trying to perform an exorcism, he simply stood by her bedside and started praying. That alone set her off. Francesca told me Elizabeth screamed _\"Sine me, sacerdos!\"_ and _\"Non discedam!\"_, pure Latin she never studied, before ripping through a restraint and smashing a heavy glass into Alvaro's skull, putting him in a coma for a week. I still don't know if she was truly possessed or not, but I will always regret not listening to Francesca when she begged me.",
      'Mercer claimed his own treatments would cure her, yet she only grew more violent until he talked Francesca into signing off on an experimental brain surgery. Elizabeth came out with her head wrapped in blood-soaked gauze, and nobody was allowed near the observation glass.',
      'The very next night, the entire hospital suddenly lost power, though the lights in town never even flickered. By the time the backup generators kicked on twenty minutes later, her recovery room was empty. Mercer blamed an internal electrical fault and claimed the anesthesia and pitch dark triggered a panicked flight response, insisting she ripped out her IVs, slipped past the night crew, and ran into the woods. Police and search dogs combed the treeline for days and found nothing.',
      'The next morning, patients started vomiting black bile, and the psychiatric wings erupted into nonstop screaming. Nobody could identify the pathogen, so the health department condemned the building and welded the gates shut.',
    ],
  },
  {
    id: 'log_journal_02_oct14',
    code: 'ENTRY 02',
    category: 'log',
    title: 'Entry 2 — October 13, 1984 (8:00 PM)',
    subtitle: 'Inside Wretchwood State Hospital',
    date: '1984-10-13',
    zone: 'first_floor',
    handwritten: true,
    animateOnFirstReveal: true,
    body: [
      "I'm past the perimeter fence and standing in the main intake lobby. The air reeks of damp concrete and copper.",
      "I never bought a word of Mercer's story... and it makes my skin crawl knowing he walked away untouched, still working as a private neurological consultant for the state board. That blackout wasn't an accident. Mercer pulled those switches himself.",
      "Tape's rolling. Nearly five years later, Francesca still doesn't know what happened to her daughter. Whatever Mercer did in that operating theater is buried inside these walls—and I'm going to find it tonight.",
    ],
  },
  {
    id: SEQ1_NOTE_IDS.RECEPTION_MEMO,
    code: 'MEMO 106',
    category: 'log',
    title: 'Night Orderly Key Transfer Memo',
    subtitle: 'Triage & Admissions Desk · Room 106',
    author: 'Orderly M. Miller',
    date: '1979-10-17',
    zone: 'first_floor',
    clueHighlight: 'Utility Plant key was hidden in Ward 01 or Ward 02; spare ward keys inside Security (Rm 103) Key Safe.',
    body: [
      'Per Superintendent Mercer’s lockdown order, the Power & Utility Plant (Room 118-A) was deadbolted and the East Utility Key stashed inside either Ward 01 Male or Ward 02 Female—Miller panicked in the dark and forgot which ward.',
      'Reverse side notes the Security Office (Room 103) Key Safe holds spare ward keys, with its 4-digit code split between ER Intake (ER-105) and Blood & X-Ray Lab (Room 111).',
    ],
  },
  {
    id: SEQ1_NOTE_IDS.SECURITY_LOG,
    code: 'SEC 103',
    category: 'log',
    title: 'Security Desk Incident Log',
    subtitle: 'Security & Information Office · Room 103',
    author: 'Officer D. Callahan',
    date: '1979-10-17',
    zone: 'first_floor',
    clueHighlight: 'Key Safe code = [ER-105 Prefix] + [Room 111 Lab Suffix]. Ward 02 sealed by Dr. Mercer.',
    body: [
      'All exterior gates chained. The Ward 01 Male Brass Key is secured inside the Room 103 wall Key Safe under a split 4-digit combination.',
      'First two digits were logged at Emergency Intake (ER-105); last two digits were sent to Blood & X-Ray Lab (Room 111). Watch notes Dr. Mercer sealed Ward 02 Female and retreated toward Room 115 / Room 117.',
    ],
  },
  {
    id: SEQ1_NOTE_IDS.ER_INTAKE,
    code: 'ER-105',
    category: 'log',
    title: 'ER Trauma Intake — Safe Prefix (38)',
    subtitle: 'Emergency Department · Room ER-105',
    author: 'Charge Nurse R. Alvarez',
    date: '1979-10-16',
    zone: 'first_floor',
    clueHighlight: 'Security Safe First 2 Digits: 38 · Elizabeth whispered "Marbas... non discedam."',
    body: [
      'Elizabeth Vance (12) passed through Trauma Bay 2 at 22:40 with blood-soaked cranial gauze before transfer to 2F OR-1. She snapped leather restraints and whispered Latin toward the vents.',
      'Security Safe Prefix (First 2 Digits): 38. Remaining two digits logged in Outpatient Blood & X-Ray Lab (Room 111).',
    ],
  },
  {
    id: SEQ1_NOTE_IDS.OPD_CONSULT,
    code: 'OPD 107',
    category: 'log',
    title: 'OPD Chaplain Triage Note',
    subtitle: 'OPD Exam Suite · Room 107',
    author: 'Dr. H. Vance, M.D.',
    date: '1979-10-15',
    zone: 'first_floor',
    clueHighlight: 'Father Alvaro warned staff to keep Ward 02 sealed until his ritual diary was recovered from 2F Chapel.',
    body: [
      'Father Alvaro Mendez was treated here after Elizabeth fractured his skull during bedside prayer. Before losing consciousness, he insisted the entity inside her was demonic and begged staff to retrieve his diary from 2F Chapel 208.',
    ],
  },
  {
    id: SEQ1_NOTE_IDS.LAB_SUFFIX,
    code: 'LAB 111',
    category: 'log',
    title: 'Blood & X-Ray Lab — Safe Suffix (14)',
    subtitle: 'Outpatient Blood Lab · Room 111',
    author: 'Dr. E. Marlowe, M.D.',
    date: '1979-10-16',
    zone: 'first_floor',
    clueHighlight: 'Security Safe Last 2 Digits: 14 · Full Safe Code: 3814 (Room 103).',
    body: [
      'Black bile smears showed non-biological iron crystallization. Routine lab diagnostics suspended by Dr. Mercer.',
      'Security Office Key Safe Suffix (Last 2 Digits): 14. Combined code 3814 unlocks the Ward 01 Male key safe in Security (Room 103).',
    ],
  },
  {
    id: SEQ1_NOTE_IDS.WARD1_SLIP,
    code: 'WARD 01',
    category: 'log',
    title: 'Ward 01 Key Relocation Slip',
    subtitle: 'Ward 01 Male · Duty Desk',
    author: 'Night Nurse K. Greer',
    date: '1979-10-17',
    zone: 'ward_01',
    clueHighlight: 'Utility Key moved to Ward 02 Female Bay 7 · Check Dr. Mercer’s Room 115 for Lounge 117 access.',
    body: [
      'The East Utility Plant Key is not in Ward 01 Male. Orderly Miller stashed it inside Ward 02 Female (Bay 7) right before Dr. Mercer deadbolted Ward 02.',
      'Mercer carried the Ward 02 Quarantine Key into the Doctors’ Lounge (Room 117) and left his spare Lounge Key on his desk in Consultation Room 115.',
    ],
  },
  {
    id: SEQ1_NOTE_IDS.MERCER_115,
    code: 'RM 115',
    category: 'log',
    title: 'Dr. Mercer Desk Memo',
    subtitle: 'Consultation Room 115 (Doctor Room 4)',
    author: 'Dr. A. Mercer, M.D.',
    date: '1979-10-16',
    zone: 'first_floor',
    clueHighlight: 'Take Doctors’ Lounge Key from Room 115 desk -> recover Ward 02 Key inside Room 117.',
    body: [
      'Mercer sealed Ward 02 Female and locked its quarantine key inside the Doctors’ Lounge (Room 117) Pantry Keybox prior to the 23:00 blackout transfer.',
    ],
  },
  {
    id: LOUNGE_SURGEON_ENTRY_ID,
    code: 'FILE 117-A',
    category: 'log',
    title: 'Emergency Surgical Transfer Directive',
    subtitle: 'Doctors’ Lounge Desk · Room 117',
    author: 'Dr. H. Mercer, Superintendent',
    date: '1979-10-16',
    zone: 'first_floor',
    clueHighlight: 'Do not wake the resident surgeon seated in Room 117 after lights out.',
    body: [
      'MEMORANDUM TO ON-CALL STAFF — ROOM 117 DOCTORS’ LOUNGE',
      'Effective 23:00 tonight, Floor 1F main lighting bus and sub-level relays will be dropped manually during the Elizabeth Vance recovery transfer to 2F OR-1. No floor nurse or orderly is to enter the operating gallery or question the power cut.',
      'Dr. K. Halvorsen (Chief Attending Surgeon) has not slept since the craniotomy and remains sedated in the Doctors’ Lounge. If the overhead fixtures trip, DO NOT TURN AROUND toward the West sofa and DO NOT stay inside Room 117—leave the lounge immediately.',
    ],
  },
  {
    id: 'item_ward01_key',
    code: 'KEY 01',
    category: 'item',
    title: 'Ward 01 Male Brass Key',
    subtitle: 'Recovered from Security Key Safe (Room 103)',
    zone: 'first_floor',
    caption: 'Heavy stamped brass mortise key tagged "WARD 01 MALE".',
    body: [
      'Recovered from the coded Security Key Safe in Room 103 using split combination 3814.',
      'Unlocks the double sage doors into Ward 01 Male along the West Outpatient Corridor.',
    ],
  },
  {
    id: 'item_lounge_key',
    code: 'KEY 117',
    category: 'item',
    title: 'Doctors’ Lounge Key (Room 117)',
    subtitle: 'Recovered from Dr. Mercer’s Desk (Room 115)',
    zone: 'first_floor',
    caption: 'Engraved brass staff key belonging to Dr. A. Mercer.',
    body: [
      'Found on Dr. Mercer’s consultation desk in Room 115.',
      'Unlocks the walnut double doors of Doctors’ Lounge & Staff Suite (Room 117) at the north end of the Rear Doctor Foyer.',
    ],
  },
  {
    id: 'item_ward02_key',
    code: 'KEY 02',
    category: 'item',
    title: 'Ward 02 Female Quarantine Key',
    subtitle: 'Recovered from Room 117 Pantry Keybox',
    zone: 'first_floor',
    caption: 'Red-tagged quarantine deadbolt key for Ward 02 Female.',
    body: [
      'Snatched from the magnetic Pantry Keybox inside Room 117 as Floor 1F dropped into blackout.',
      'Unlocks the sealed East Corridor double doors leading into Ward 02 Female.',
    ],
  },
  {
    id: SEQ1_NOTE_IDS.WARD2_BREACH,
    code: 'ENTRY 03',
    category: 'log',
    title: 'Entry 3 — Inside Ward 02 Female',
    subtitle: 'Sequence 1 Complete · Ward 02 Threshold',
    date: '1984-10-14',
    zone: 'ward_02',
    handwritten: true,
    body: [
      "The quarantine deadbolt finally gave way. I'm inside Ward 02 Female now, though every hair on my neck is standing straight up.",
      "The power across Floor 1F is completely dead after what happened in the Doctors' Lounge, and my camcorder battery is the only thing keeping the dark off my back. Somewhere in these female bays—Bay 7—Orderly Miller hid the key to the Utility Plant.",
      "If that thing in the surgical coat was Dr. Halvorsen... or whatever Marbas turned him into... it knows I'm inside the hospital now.",
    ],
  },
  {
    id: PART1B_NOTE_IDS.UTILITY_KEY,
    code: 'MEMO 106',
    category: 'log',
    title: 'Maintenance Log: Oct 1979',
    subtitle: 'Reception · Internal Memo',
    author: 'Arthur Pendelton, Chief Plant Engineer',
    date: '1979-10-18',
    zone: 'first_floor',
    clueHighlight: "Spare Utility Plant key locked inside Locker #4 in the Doctor's Lounge.",
    body: [
      'MAINTENANCE LOG — OCT 1979 (Internal Memo)',
      'From: Arthur Pendelton, Chief Plant Engineer · To: Night Shift Maintenance',
      "Dr. Mercer ordered the main breaker room sealed after the east wing blackout. He pulled the spare Utility Plant key off my hook and told me to lock it inside Locker #4 in the Doctor's Lounge until the board finishes their 'review.' If the generators trip again, don't ask me why we're running this whole asylum on one padlocked fuse box.",
    ],
  },
  {
    id: PART1B_NOTE_IDS.VISITOR_SHEET,
    code: 'LOG 106',
    category: 'log',
    title: 'Visitor Sign-In Sheet',
    subtitle: 'Reception Window Clipboard',
    zone: 'first_floor',
    body: [
      'F. — Visiting E. (Ward Wing) — Escorted by Fr. Alvaro Mendez.',
    ],
  },
  {
    id: PART1B_NOTE_IDS.LOUNGE_KEY,
    code: 'NOTE 117',
    category: 'log',
    title: "Doctor's Lounge Door Note",
    subtitle: "Doctor's Lounge Entrance",
    zone: 'first_floor',
    clueHighlight: "Dr. Jameson left the Doctor's Lounge key on the back desk inside Ward 1.",
    body: [
      'To whoever gets stuck closing up tonight—',
      "Dr. Jameson bolted out of Ward 1 when the screaming started and took the Doctor's Lounge key in his coat pocket. Last I saw, he tossed his clipboard and ring on the back desk inside Ward 1 when they called the code black. Get it there. I'm not stepping back in that room.",
    ],
  },
  {
    id: PART1B_NOTE_IDS.WARD1_LOCK,
    code: 'ORDER W1',
    category: 'log',
    title: 'Ward 1 Security Notice',
    subtitle: 'Ward 1 Entrance',
    author: 'Superintendent Mercer',
    zone: 'first_floor',
    clueHighlight: "Split code: First two digits in Security Room · Last two digits in Nurse's Station.",
    body: [
      'PER ORDER OF SUPERINTENDENT MERCER:',
      'Effective immediately, Ward 1 remains sealed behind a split-code lock. No clergy, family, or floor orderlies permitted.',
      "— First two digits: Security Room (first door beside the elevator).\n— Last two digits: Nurse's Station ledger.",
    ],
  },
  {
    id: PART1B_NOTE_IDS.CODE_PREFIX,
    code: 'SEC 19',
    category: 'log',
    title: 'Security Duty Log (19)',
    subtitle: 'Security Room · First Door Beside Elevator',
    date: '1979-10-18',
    zone: 'first_floor',
    clueHighlight: "Ward 1 Prefix: 19 · Pair with Nurse's Station suffix.",
    body: [
      'SHIFT PASS — WARD 1 (PREFIX): 19',
      "Reminder: Pair with Nurse's Station suffix before opening.",
      '10/18/79 — 23:14: Main breaker dropped. Town grid reads NORMAL on outside relay. Mercer went down to the utility corridor alone five minutes earlier. Not logging this in the master book.',
    ],
  },
  {
    id: PART1B_NOTE_IDS.CODE_SUFFIX,
    code: 'NUR 48',
    category: 'log',
    title: "Nurse's Shift Card (48)",
    subtitle: "Nurse's Station Ledger",
    zone: 'first_floor',
    clueHighlight: 'Ward 1 Suffix: 48 · Combined Passcode: 1948.',
    body: [
      'WARD 1 (SUFFIX): 48',
      'Dr. Mercer took E. into recovery at 19:00. Nobody allowed past the observation glass. She came back with gauze soaked straight through. Father Alvaro keeps asking for her chart—told him Mercer burned the duplicates. He said: "If you hear her speaking in tongues, do not answer. It is not the girl."',
    ],
  },
  {
    id: PART1C_NOTE_IDS.WARD1_CHART,
    code: 'CHART 79',
    category: 'log',
    title: 'Torn Patient Chart Fragment (Oct 1979)',
    subtitle: 'Ward 1 Far-End Desk',
    date: '1979-10',
    zone: 'ward_01',
    body: [
      'Patient restraint broken — Class IV glass laceration to Chaplain A. Mendez. Immediate neuro-surgical intervention approved by Dr. Mercer.',
    ],
  },
  {
    id: PART1C_NOTE_IDS.WARD1_ELIZABETH_JOURNAL,
    code: 'WARD 01',
    category: 'log',
    title: 'Ward 1 — Elizabeth',
    subtitle: 'Journal Entry · Ward 1',
    date: '1984-10-14',
    zone: 'ward_01',
    handwritten: true,
    body: [
      'Ward 1 — She was right behind me. Bandages soaked through. She called my name.',
    ],
  },
  {
    id: PART1D_NOTE_IDS.UTILITY_KEY_ITEM,
    code: 'KEY 118',
    category: 'item',
    title: 'Utility Plant Key',
    subtitle: "Recovered from Locker #4 · Doctor's Lounge",
    zone: 'first_floor',
    caption: 'Heavy brass auxiliary key stamped for the Utility Plant (Room 118-A).',
    body: [
      "Retrieved from Locker #4 inside the Doctor's Lounge.",
      'Unlocks the Utility Plant doors off the main lobby and east service corridor.',
    ],
  },
  {
    id: PART1D_NOTE_IDS.LOUNGE_SURGEON_JOURNAL,
    code: 'LOUNGE',
    category: 'log',
    title: "Doctor's Lounge — The Surgeon",
    subtitle: "Journal Entry · Doctor's Lounge",
    date: '1984-10-14',
    zone: 'first_floor',
    handwritten: true,
    body: [
      "That thing in the surgical coat came off the sofa after I pulled the Utility Plant key from Locker #4. When I killed my Flashlight, switched to Night Vision, and held my breath inside the dark, it paused right outside—then drifted backward, lifted off the floor, and vanished in static.",
      'Remember this if it hunts me again: kill the Flashlight immediately and use Night Vision when chased.',
    ],
  },
  {
    id: PART1E_NOTE_IDS.POWER_GRID_JOURNAL,
    code: 'UTILITY',
    category: 'log',
    title: 'Utility Plant — Unstable Grid',
    subtitle: 'Journal Entry · Utility Plant',
    date: '1984-10-14',
    zone: 'first_floor',
    handwritten: true,
    body: [
      'Cranked the diesel generator back online, though the grid is unstable and keeps surging. The Surgeon is stalking these halls intermittently now—when the overhead lights start flashing rapidly, I only have 20 seconds to cut my Flashlight and hide before he manifests.',
    ],
  },
  {
    id: PART2A_IDS.SUITES_LOCK_NOTE,
    code: 'TRANS 79',
    category: 'log',
    title: 'Patient Transfer Notice',
    subtitle: 'Suites 1–4 Main Door · Inpatient Wing',
    author: 'Dr. Mercer',
    date: '1979-10',
    zone: 'inpatient_wing',
    clueHighlight: 'Master Keycard returned to Room 12 desk log after intake transfer.',
    body: [
      'INTERNAL TRANSFER — OCT 1979',
      'Patient: Elizabeth Franklin (Ref: General Wing)',
      'Moved from Rooms 1–12 to Isolation Suite 4 per order of Dr. Mercer. Suites wing remains sealed under Master Keycard access. Return card to Room 12 desk log after intake transfer.',
    ],
  },
  {
    id: PART2B_IDS.ADMISSION_NOTE,
    code: 'ADM 1-4',
    category: 'log',
    title: 'Admission Log: Rooms 1–4',
    subtitle: 'Room 3 · Inpatient Wing',
    author: 'Superintendent Directive',
    zone: 'inpatient_wing',
    clueHighlight: 'NO CLERGY. NO FAMILY OBSERVATION.',
    body: [
      'Intake: Elizabeth Franklin — Admitted by cousin (Blake W. referral). Primary contact: Francesca Franklin.',
      'Superintendent Directive: NO CLERGY. NO FAMILY OBSERVATION. Patient reports intrusive voices; monitor hourly.',
    ],
  },
  {
    id: PART2B_IDS.TRANSFER_NOTE,
    code: 'NURSE 7',
    category: 'log',
    title: "Night Nurse's Shift Note",
    subtitle: 'Room 7 · Inpatient Wing',
    zone: 'inpatient_wing',
    clueHighlight: 'Two different voices speaking from Room 12 at 3:00 AM.',
    body: [
      'Third night in a row the patients in Rooms 10 and 11 complained about two different voices speaking from Room 12 at 3:00 AM. One sounded like a scared girl. The other spoke Latin. Dr. Mercer cleared the hallway himself at dawn and ordered her moved to Suite 4.',
    ],
  },
  {
    id: PART2B_IDS.ALVARO_NOTE,
    code: 'RM 10',
    category: 'log',
    title: "Father Alvaro's Torn Note",
    subtitle: 'Room 10 · Inpatient Wing',
    author: 'Fr. Alvaro Mendez',
    zone: 'inpatient_wing',
    clueHighlight: "Mercer isn't hiding an illness in Suite 4. He's hiding what answered back.",
    body: [
      "Francesca begged me to bless her during visiting hours. I didn't attempt an exorcism—I only prayed beside her bed. She tore straight through the leather restraint, screamed 'Sine me, sacerdos!' and 'Non discedam!', and shattered the water glass against my skull. If you're reading this, Mercer isn't hiding an illness in Suite 4. He's hiding what answered back.",
    ],
  },
  {
    id: PART2A_IDS.SUITES_KEY_ITEM,
    code: 'KEY S1-4',
    category: 'item',
    title: 'Suites Master Keycard',
    subtitle: 'Recovered from Room 12 · Inpatient Wing',
    zone: 'inpatient_wing',
    caption: 'Laminated master access card for Private Nursing Suites 1–4.',
    body: [
      'Recovered from the desk log nightstand inside Room 12.',
      'Unlocks the Suites 1–4 Main Door off the Inpatient Wing concourse.',
    ],
  },
  {
    id: PART2C_IDS.CORRIDOR_LOOP_JOURNAL,
    code: 'RM 1-12',
    category: 'log',
    title: '1–12 Corridor',
    subtitle: 'Journal Entry · Inpatient Wing',
    date: '1984-10-14',
    zone: 'inpatient_wing',
    handwritten: true,
    body: [PART2C_TEXT.JOURNAL_BODY],
  },
  {
    id: PART2D_IDS.SUITE4_LOG_NOTE,
    code: 'SUITE 4',
    category: 'log',
    title: "Mercer's Pre-Op Note: Suite 4",
    subtitle: 'Suite 4 Desk · Inpatient Wing',
    author: 'Dr. Mercer',
    zone: 'inpatient_wing',
    clueHighlight: "2F Chapel remains locked—chaplain's effects sealed upstairs.",
    body: [
      "Subject transferred to Suite 4 prior to cranial procedure. Observation glass sealed. Backup breaker isolation scheduled for 23:14. 2F Chapel remains locked—chaplain's effects sealed upstairs.",
    ],
  },
];

export interface Sequence1ProgressContext {
  collectedDiaryIds: ReadonlySet<string>;
  unlockedDoors: ReadonlySet<string>;
  solvedPuzzles: ReadonlySet<string>;
  inventoryKeys: ReadonlySet<string>;
  sequence1Flags: ReadonlySet<string>;
  sequence1Completed: boolean;
  directorsPass: boolean;
  hasSuitesKey?: boolean;
  hasCrucifix?: boolean;
}

export function buildSequence1Tasks(ctx: Sequence1ProgressContext): TaskItem[] {
  if (ctx.directorsPass) {
    return [
      {
        id: 'task_director',
        title: 'Director’s Pass Active — Full Hospital Access',
        detail: 'All Sequence 1 doors, lifts, and archives are unlocked for free inspection.',
        status: 'done',
      },
    ];
  }

  const triedUtility = ctx.sequence1Flags.has('tried_utility');
  const readUtilityMemo = ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.UTILITY_KEY);
  const readLoungeNote = ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.LOUNGE_KEY);
  const readWard1Notice = ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.WARD1_LOCK);
  const readPrefix = ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.CODE_PREFIX);
  const readSuffix = ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.CODE_SUFFIX);
  const unlockedWard1 =
    ctx.unlockedDoors.has('door_ward1_enter') || ctx.solvedPuzzles.has('keypad_ward1');
  const gotLoungeKey =
    ctx.inventoryKeys.has(SEQ1_KEY_IDS.LOUNGE_117) || ctx.unlockedDoors.has('swing_doctors_lounge');
  const gotUtilityKey =
    ctx.inventoryKeys.has('key_utility_plant') ||
    ctx.inventoryKeys.has(PART1D_NOTE_IDS.UTILITY_KEY_ITEM) ||
    ctx.collectedDiaryIds.has(PART1D_NOTE_IDS.UTILITY_KEY_ITEM);
  const loungeSurgeonResolved = ctx.sequence1Flags.has('part1d_surgeon_resolved');
  const powerRestored = ctx.sequence1Flags.has('part1e_power_restored');
  const inpatientUnlocked =
    ctx.sequence1Flags.has('part1e_inpatient_unlocked') || ctx.sequence1Completed;

  const hasSuitesKey = Boolean(
    ctx.hasSuitesKey || ctx.inventoryKeys.has(PART2A_IDS.SUITES_KEY_ITEM)
  );
  const readSuitesTransferNotice = ctx.collectedDiaryIds.has(PART2A_IDS.SUITES_LOCK_NOTE);
  const triedSuitesDoor = ctx.sequence1Flags.has('part2a_tried_suites_door');

  const readSuite4Log = ctx.collectedDiaryIds.has(PART2D_IDS.SUITE4_LOG_NOTE);

  const tasks: TaskItem[] = [];

  if (readSuite4Log) {
    tasks.push({
      id: 'task_reach_chapel_2f',
      title: PART2D_TEXT.CHAPEL_OBJECTIVE,
      detail: "Dr. Mercer sealed Father Alvaro's effects inside the 2F Chapel.",
      status: ctx.hasCrucifix ? 'done' : 'active',
    });
  }

  if (hasSuitesKey) {
    tasks.push({
      id: 'task_unlock_suites_main',
      title: PART2C_TEXT.EXIT_OBJECTIVE,
      detail: readSuite4Log
        ? "Recovered Mercer's Pre-Op Note inside Suite 4."
        : 'Suites Master Keycard recovered from Room 12 — unlock the Suites 1–4 Main Door.',
      status: readSuite4Log ? 'done' : 'active',
    });
  }

  if (readSuitesTransferNotice || triedSuitesDoor || hasSuitesKey) {
    tasks.push({
      id: 'task_suites_keycard',
      title: PART2A_TEXT.SUITES_OBJECTIVE,
      detail: hasSuitesKey
        ? 'Suites Keycard acquired — unlock Suites 1–4 Main Door.'
        : 'Master Keycard was logged to the Room 12 desk after Elizabeth’s transfer to Isolation Suite 4.',
      status: hasSuitesKey ? 'done' : 'active',
    });
  }

  if (inpatientUnlocked) {
    tasks.push({
      id: 'task_patient_wing',
      title: "Enter the Patient Wing and locate Elizabeth's private patient room.",
      detail: 'The magnetic bolt on the Patient Wing entrance released when power returned.',
      status: readSuitesTransferNotice || hasSuitesKey ? 'done' : 'active',
    });
  }

  tasks.push({
    id: 'task_utility_power',
    title:
      loungeSurgeonResolved || powerRestored
        ? 'Unlock the Utility Plant and restore the generators.'
        : 'Restore power at the Utility Plant.',
    detail: powerRestored
      ? 'Utility Plant generator restored — interior grid is online.'
      : gotUtilityKey
        ? 'Utility Plant Key recovered — unlock the Utility Plant and crank the main generator.'
        : triedUtility
          ? 'Utility Plant door is locked — Auxiliary Key required. Check Reception.'
          : 'Check the Utility Plant door off the main lobby.',
    status: powerRestored ? 'done' : 'active',
  });

  if (readUtilityMemo || readLoungeNote || readWard1Notice || unlockedWard1 || gotLoungeKey || gotUtilityKey) {
    tasks.push({
      id: 'task_lounge_locker4',
      title: gotLoungeKey
        ? "Return to the Doctor's Lounge and unlock Locker #4."
        : "Find the Utility Plant key in Locker #4 (Doctor's Lounge).",
      detail: gotUtilityKey
        ? 'Utility Plant Key recovered from Locker #4.'
        : gotLoungeKey
          ? "Doctor's Lounge key recovered — return to the Doctor's Lounge and unlock Locker #4."
          : "Maintenance Log places the spare Utility Plant key inside Locker #4 in the Doctor's Lounge.",
      status: gotUtilityKey ? 'done' : 'active',
    });
  }

  if (readLoungeNote || readWard1Notice || unlockedWard1 || gotLoungeKey) {
    tasks.push({
      id: 'task_ward1_lounge_key',
      title: "Retrieve the Doctor's Lounge key from Ward 1.",
      detail: gotLoungeKey
        ? "Recovered Doctor's Lounge key."
        : unlockedWard1
          ? "Ward 1 unlocked — find Dr. Jameson's clipboard and key ring on the back desk."
          : 'Ward 1 is locked behind a 4-digit keypad.',
      status: gotLoungeKey ? 'done' : 'active',
    });
  }

  if (readWard1Notice || readPrefix || readSuffix || unlockedWard1) {
    tasks.push({
      id: 'task_ward1_passcode',
      title: "Find the 4-digit passcode for Ward 1 (Security Room & Nurse's Station).",
      detail: unlockedWard1
        ? 'Ward 1 keypad unlocked (1948).'
        : readPrefix && readSuffix
          ? 'Code assembled: 1948 — enter it on the Ward 1 keypad.'
          : `Split digits: Security Room (${readPrefix ? '19' : '??'}) + Nurse's Station (${readSuffix ? '48' : '??'}).`,
      status: unlockedWard1 ? 'done' : 'active',
    });
  }

  return tasks;
}

export function getSequence1ObjectiveWhisper(ctx: Sequence1ProgressContext): string {
  if (ctx.directorsPass) {
    return 'Director’s Pass active · Explore all wings freely or open your Notebook.';
  }
  const hasSuitesKey = Boolean(
    ctx.hasSuitesKey || ctx.inventoryKeys.has(PART2A_IDS.SUITES_KEY_ITEM)
  );
  if (ctx.collectedDiaryIds.has(PART2D_IDS.SUITE4_LOG_NOTE)) {
    return PART2D_TEXT.CHAPEL_OBJECTIVE;
  }
  if (hasSuitesKey) {
    return PART2C_TEXT.EXIT_OBJECTIVE;
  }
  if (
    !hasSuitesKey &&
    (ctx.collectedDiaryIds.has(PART2A_IDS.SUITES_LOCK_NOTE) ||
      ctx.sequence1Flags.has('part2a_tried_suites_door'))
  ) {
    return PART2A_TEXT.SUITES_OBJECTIVE;
  }
  if (ctx.sequence1Flags.has('part1e_inpatient_unlocked') || ctx.sequence1Completed) {
    return "Enter the Patient Wing and locate Elizabeth's private patient room.";
  }
  if (
    ctx.sequence1Flags.has('part1d_surgeon_resolved') ||
    ctx.sequence1Flags.has('part1e_power_restored')
  ) {
    return 'Unlock the Utility Plant and restore the generators.';
  }
  if (
    ctx.inventoryKeys.has(SEQ1_KEY_IDS.LOUNGE_117) ||
    ctx.unlockedDoors.has('swing_doctors_lounge')
  ) {
    return "Return to the Doctor's Lounge and unlock Locker #4.";
  }
  if (ctx.unlockedDoors.has('door_ward1_enter') || ctx.solvedPuzzles.has('keypad_ward1')) {
    return "Retrieve the Doctor's Lounge key from Ward 1.";
  }
  if (ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.WARD1_LOCK)) {
    const hasPrefix = ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.CODE_PREFIX);
    const hasSuffix = ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.CODE_SUFFIX);
    if (hasPrefix && hasSuffix) {
      return 'Unlock Ward 1 keypad with passcode 1948.';
    }
    return "Find the 4-digit passcode for Ward 1 (Security Room & Nurse's Station).";
  }
  if (ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.LOUNGE_KEY)) {
    return "Retrieve the Doctor's Lounge key from Ward 1.";
  }
  if (ctx.collectedDiaryIds.has(PART1B_NOTE_IDS.UTILITY_KEY)) {
    return "Find the Utility Plant key in Locker #4 (Doctor's Lounge).";
  }
  return 'Restore power at the Utility Plant.';
}

export function findDiaryEntry(entryId: string): DiaryEntry | undefined {
  return DIARY_ENTRIES.find((entry) => entry.id === entryId);
}

export type NotebookViewTab = 'journal' | 'evidence';

export function getDiaryEntriesByTab(
  collectedIds: ReadonlySet<string> | string[],
  tab: NotebookViewTab
): DiaryEntry[] {
  const idSet = collectedIds instanceof Set ? collectedIds : new Set(collectedIds);
  if (tab === 'journal') {
    return DIARY_ENTRIES.filter((entry) => idSet.has(entry.id) && entry.id.startsWith('log_journal_'));
  }
  return DIARY_ENTRIES.filter((entry) => idSet.has(entry.id) && !entry.id.startsWith('log_journal_'));
}

export function getDiaryEntriesByCategory(
  collectedIds: ReadonlySet<string> | string[],
  category: DiaryCategory
): DiaryEntry[] {
  const idSet = collectedIds instanceof Set ? collectedIds : new Set(collectedIds);
  return DIARY_ENTRIES.filter((entry) => entry.category === category && idSet.has(entry.id));
}

export function getDiaryCategoryCounts(
  collectedIds: ReadonlySet<string> | string[]
): Record<DiaryCategory, number> {
  const idSet = collectedIds instanceof Set ? collectedIds : new Set(collectedIds);
  const counts: Record<DiaryCategory, number> = {
    log: 0,
    map: 0,
    picture: 0,
    item: 0,
  };
  for (const entry of DIARY_ENTRIES) {
    if (idSet.has(entry.id)) {
      counts[entry.category] += 1;
    }
  }
  return counts;
}

export const SAVE_STORAGE_KEY = 'wretchwood_state_hospital_save_v2';
export const SETTINGS_STORAGE_KEY = 'wretchwood_state_hospital_settings_v1';
export const DIRECTORS_PASS_STORAGE_KEY = 'wretchwood_directors_pass_v1';
export const ENTRY_2_WRITTEN_STORAGE_KEY = 'wretchwood_entry2_written_v1';
export const DIRECTORS_PASS_CODE = 'paranormal';

export const DEFAULT_SETTINGS: GameSettings = {
  difficulty: 'easy',
  touchControls: 'auto',
  masterVolume: 0.85,
  mouseSensitivity: 1.0,
  vhsGrain: 0.55,
  reducedFlash: false,
  showControlsHint: true,
  rawVisuals: false,
  realisticShadows: false,
};

export const DIRECTOR_SEQUENCES: readonly DirectorSequenceMeta[] = [
  { id: 'opening_prologue', group: 'part1', label: 'Opening Intro', hint: '1F Lobby' },
  { id: 'part1b_reception', group: 'part1', label: 'Reception & Notes', hint: 'Part 1B' },
  { id: 'part1c_ward1_elizabeth', group: 'part1', label: 'Ward 01 Elizabeth', hint: 'Part 1C' },
  { id: 'part1d_lounge_blackout', group: 'part1', label: 'Lounge Blackout', hint: 'Part 1D' },
  { id: 'part1e_utility_generator', group: 'part1', label: 'Utility Generator', hint: 'Part 1E' },
  { id: 'part2a_inpatient_arrival', group: 'part2', label: 'Inpatient Arrival', hint: 'Part 2A' },
  { id: 'part2b_loop_1', group: 'part2', label: 'Corridor Loop 1', hint: 'Rooms 1–4' },
  { id: 'part2b_loop_2', group: 'part2', label: 'Corridor Loop 2', hint: 'Rooms 5–8' },
  { id: 'part2b_loop_3', group: 'part2', label: 'Corridor Loop 3', hint: 'Rooms 9–11' },
  { id: 'part2c_loop_4_room12', group: 'part2', label: 'Loop 4 · Room 12', hint: 'Keycard' },
  { id: 'part2c_dont_look_back', group: 'part2', label: "Don't Look Back", hint: 'Part 2C' },
  { id: 'part2d_suite4_isolation', group: 'part2', label: 'Suites & Isolation 4', hint: 'Part 2D' },
  { id: 'scare_elizabeth_room12', group: 'scares', label: 'Room 12 Elizabeth', hint: 'Loop 2' },
  { id: 'scare_ceiling_surgeon', group: 'scares', label: 'Ceiling Surgeon', hint: 'Loop 3' },
];
