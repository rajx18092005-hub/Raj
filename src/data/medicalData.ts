import { MedicalTerm, CategoryInfo, RootPrefixSuffixItem, ExamInfo, EbookItem, QuizQuestion } from '../types';

export const CATEGORIES_DATA: CategoryInfo[] = [
  {
    id: 'Cardiovascular',
    name: 'Cardiovascular',
    icon: '❤️',
    color: 'from-rose-500/10 to-red-500/10 text-rose-600 border-rose-200',
    description: 'Heart, blood vessels, hemodynamics and circulation terminology.',
    termCount: 28,
  },
  {
    id: 'Respiratory',
    name: 'Respiratory',
    icon: '🫁',
    color: 'from-cyan-500/10 to-blue-500/10 text-cyan-700 border-cyan-200',
    description: 'Lungs, airways, gas exchange, and breathing conditions.',
    termCount: 24,
  },
  {
    id: 'Gastrointestinal',
    name: 'Gastrointestinal',
    icon: '🩺',
    color: 'from-amber-500/10 to-orange-500/10 text-amber-700 border-amber-200',
    description: 'Digestive tract, stomach, intestines, liver, and biliary system.',
    termCount: 22,
  },
  {
    id: 'Neurological',
    name: 'Neurological',
    icon: '🧠',
    color: 'from-purple-500/10 to-indigo-500/10 text-purple-700 border-purple-200',
    description: 'Brain, spinal cord, cranial nerves, reflexes, and cognitive terms.',
    termCount: 20,
  },
  {
    id: 'Musculoskeletal',
    name: 'Musculoskeletal',
    icon: '🦴',
    color: 'from-emerald-500/10 to-teal-500/10 text-emerald-700 border-emerald-200',
    description: 'Bones, joints, ligaments, tendons, fractures, and locomotion.',
    termCount: 18,
  },
  {
    id: 'Urinary',
    name: 'Urinary / Renal',
    icon: '🧪',
    color: 'from-blue-500/10 to-indigo-500/10 text-blue-700 border-blue-200',
    description: 'Kidneys, nephrons, ureters, bladder, and renal filtration.',
    termCount: 16,
  },
  {
    id: 'Reproductive',
    name: 'Reproductive & OB/GYN',
    icon: '👶',
    color: 'from-pink-500/10 to-rose-500/10 text-pink-700 border-pink-200',
    description: 'Obstetrics, gynecology, embryology, and neonatal terminology.',
    termCount: 15,
  },
  {
    id: 'General Terms',
    name: 'General & Pathological',
    icon: '📚',
    color: 'from-slate-500/10 to-gray-500/10 text-slate-700 border-slate-200',
    description: 'Universal medical roots, directional terms, prefixes, and suffixes.',
    termCount: 35,
  },
  {
    id: 'Hematology',
    name: 'Hematology & Oncology',
    icon: '🩸',
    color: 'from-red-500/10 to-rose-500/10 text-red-700 border-red-200',
    description: 'Blood cells, coagulation, clotting cascades, and neoplasms.',
    termCount: 14,
  },
  {
    id: 'Endocrine',
    name: 'Endocrine & Metabolic',
    icon: '🧬',
    color: 'from-violet-500/10 to-fuchsia-500/10 text-violet-700 border-violet-200',
    description: 'Hormones, endocrine glands, metabolism, and feedback loops.',
    termCount: 12,
  },
  {
    id: 'Surgical & Diagnostic',
    name: 'Surgical & Diagnostic',
    icon: '🔬',
    color: 'from-teal-500/10 to-emerald-500/10 text-teal-700 border-teal-200',
    description: 'Procedures (-ectomy, -stomy, -tomy, -scopy) and diagnostic tests.',
    termCount: 20,
  }
];

export const MEDICAL_TERMS_DATA: MedicalTerm[] = [
  {
    id: 'tachycardia',
    term: 'Tachycardia',
    pronunciation: 'tak-i-KAHR-dee-uh',
    category: 'Cardiovascular',
    definition: 'An abnormally rapid resting heart rate, typically defined in adults as a pulse exceeding 100 beats per minute (bpm).',
    shortMeaning: 'Abnormally fast heart rate (>100 bpm)',
    breakdown: [
      { part: 'tachy-', type: 'prefix', meaning: 'rapid / fast', origin: 'Greek (tachys)' },
      { part: 'cardi', type: 'root', meaning: 'heart', origin: 'Greek (kardia)' },
      { part: '-ia', type: 'suffix', meaning: 'condition or state', origin: 'Greek/Latin' }
    ],
    clinicalSignificance: 'Can be physiological (fever, exercise, pain, anxiety) or pathological (supraventricular tachycardia, ventricular tachycardia, hypovolemia, thyroid storm).',
    nursingAlert: 'Assess hemodynamic stability: check blood pressure, level of consciousness, and attach 12-lead ECG immediately if symptomatic with palpitations.',
    normalValuesOrSigns: 'Normal resting adult heart rate: 60 - 100 bpm.',
    examsFeatured: ['AIIMS', 'NORCET', 'RRB', 'ESIC'],
    difficulty: 'Basic',
    relatedTerms: ['Bradycardia', 'Arrhythmia', 'Palpitation', 'Sinus Tachycardia'],
    mnemonic: 'TACHY = Tachometer fast needle!'
  },
  {
    id: 'bradycardia',
    term: 'Bradycardia',
    pronunciation: 'bray-di-KAHR-dee-uh',
    category: 'Cardiovascular',
    definition: 'An abnormally slow resting heart rate, in adults typically under 60 beats per minute.',
    shortMeaning: 'Abnormally slow heart rate (<60 bpm)',
    breakdown: [
      { part: 'brady-', type: 'prefix', meaning: 'slow', origin: 'Greek (bradys)' },
      { part: 'cardi', type: 'root', meaning: 'heart', origin: 'Greek (kardia)' },
      { part: '-ia', type: 'suffix', meaning: 'condition or state', origin: 'Greek/Latin' }
    ],
    clinicalSignificance: 'Normal in well-conditioned athletes, but can indicate sick sinus syndrome, heart block, digoxin toxicity, or severe hypothermia/hypothyroidism.',
    nursingAlert: 'Check for signs of hypoperfusion (dizziness, diaphoresis, syncope). Have Atropine sulfate ready for symptomatic bradycardia.',
    normalValuesOrSigns: 'Normal adult heart rate: 60 - 100 bpm. Severe if <45 bpm.',
    examsFeatured: ['AIIMS', 'KGMU', 'RRB', 'NCLEX'],
    difficulty: 'Basic',
    relatedTerms: ['Tachycardia', 'Asystole', 'Heart Block', 'Atropine'],
    mnemonic: 'BRADY = Brady the sloth moves slowly.'
  },
  {
    id: 'dyspnea',
    term: 'Dyspnea',
    pronunciation: 'disp-NEE-uh',
    category: 'Respiratory',
    definition: 'Subjective experience of breathing discomfort and difficulty or labored respiration that varies in intensity.',
    shortMeaning: 'Difficult, labored, or painful breathing',
    breakdown: [
      { part: 'dys-', type: 'prefix', meaning: 'difficult / abnormal / painful', origin: 'Greek' },
      { part: '-pnea', type: 'suffix', meaning: 'breathing / respiration', origin: 'Greek (pnoia)' }
    ],
    clinicalSignificance: 'Cardinal sign of cardiopulmonary diseases including asthma, COPD, pulmonary embolism, congestive heart failure, and pneumothorax.',
    nursingAlert: 'Place patient in high Fowler position, assess pulse oximetry (SpO2), administer supplemental oxygen as prescribed, and auscultate lung fields.',
    normalValuesOrSigns: 'Normal adult respiratory rate (Eupnea): 12 - 20 breaths/min.',
    examsFeatured: ['AIIMS', 'NORCET', 'ESIC', 'KGMU'],
    difficulty: 'Basic',
    relatedTerms: ['Orthopnea', 'Tachypnea', 'Bradypnea', 'Apnea', 'Eupnea'],
    mnemonic: 'DYS = Discomfort, PNEA = Pulmonary air'
  },
  {
    id: 'hypertension',
    term: 'Hypertension',
    pronunciation: 'hahy-per-TEN-shuhn',
    category: 'Cardiovascular',
    definition: 'A persistent elevation of systemic arterial blood pressure, defined clinically as systolic BP >= 130 mmHg or diastolic BP >= 80 mmHg.',
    shortMeaning: 'High blood pressure (persistently elevated)',
    breakdown: [
      { part: 'hyper-', type: 'prefix', meaning: 'above / excessive / high', origin: 'Greek' },
      { part: 'tens', type: 'root', meaning: 'pressure / tension / stretched', origin: 'Latin (tendere)' },
      { part: '-ion', type: 'suffix', meaning: 'action / condition / process', origin: 'Latin' }
    ],
    clinicalSignificance: 'Known as the "silent killer". Leading risk factor for stroke (CVA), myocardial infarction, chronic kidney disease, and heart failure.',
    nursingAlert: 'Screen for target organ damage: fundoscopic examination, serum creatinine, proteinuria, and ECG for left ventricular hypertrophy.',
    normalValuesOrSigns: 'Normal BP: < 120/80 mmHg. Stage 1 HTN: 130-139 / 80-89 mmHg.',
    examsFeatured: ['AIIMS', 'RRB', 'ESIC', 'KGMU'],
    difficulty: 'Basic',
    relatedTerms: ['Hypotension', 'Prehypertension', 'Atherosclerosis', 'Antihypertensive'],
    mnemonic: 'HYPER = High energy, TENSION = Vessel pressure'
  },
  {
    id: 'gastritis',
    term: 'Gastritis',
    pronunciation: 'ga-STRAHY-tis',
    category: 'Gastrointestinal',
    definition: 'Inflammation, irritation, or erosion of the mucosal lining of the stomach.',
    shortMeaning: 'Inflammation of the stomach mucosa',
    breakdown: [
      { part: 'gastr/o', type: 'root', meaning: 'stomach', origin: 'Greek (gaster)' },
      { part: '-itis', type: 'suffix', meaning: 'inflammation', origin: 'Greek' }
    ],
    clinicalSignificance: 'Common causes include Helicobacter pylori infection, frequent NSAID use, alcohol misuse, and physiological stress.',
    nursingAlert: 'Advise patient to avoid NSAIDs, spicy foods, caffeine, and tobacco. Monitor for melena or hematemesis suggesting upper GI bleeding.',
    normalValuesOrSigns: 'Stomach pH is normally 1.5 - 3.5 (highly acidic).',
    examsFeatured: ['AIIMS', 'RRB', 'ESIC'],
    difficulty: 'Basic',
    relatedTerms: ['Gastroenteritis', 'Peptic Ulcer', 'Hematemesis', 'Endoscopy'],
  },
  {
    id: 'apnea',
    term: 'Apnea',
    pronunciation: 'AP-nee-uh',
    category: 'Respiratory',
    definition: 'Temporary suspension or absence of breathing, lasting typically for 10 seconds or longer.',
    shortMeaning: 'Temporary cessation of breathing',
    breakdown: [
      { part: 'a-', type: 'prefix', meaning: 'without / absence of / not', origin: 'Greek' },
      { part: '-pnea', type: 'suffix', meaning: 'breathing', origin: 'Greek (pnoia)' }
    ],
    clinicalSignificance: 'Seen in Obstructive Sleep Apnea (OSA), premature infants (apnea of prematurity), and Cheyne-Stokes breathing preceding cardiac arrest.',
    nursingAlert: 'Continuous pulse oximetry and apnea monitoring in neonates and post-anesthesia patients. CPAP therapy is primary for OSA.',
    normalValuesOrSigns: 'Apnea >20 seconds in neonates is pathological and requires tactile stimulation or resuscitation.',
    examsFeatured: ['AIIMS', 'NORCET', 'KGMU'],
    difficulty: 'Basic',
    relatedTerms: ['Dyspnea', 'Bradypnea', 'CPAP', 'Hypoxemia'],
  },
  {
    id: 'dyspepsia',
    term: 'Dyspepsia',
    pronunciation: 'dis-PEP-see-uh',
    category: 'Gastrointestinal',
    definition: 'Persistent or recurrent symptoms of indigestion, upper abdominal pain, bloating, or early satiety.',
    shortMeaning: 'Indigestion / upset stomach',
    breakdown: [
      { part: 'dys-', type: 'prefix', meaning: 'bad / painful / disordered', origin: 'Greek' },
      { part: 'peps', type: 'root', meaning: 'digestion', origin: 'Greek (pepsis)' },
      { part: '-ia', type: 'suffix', meaning: 'condition', origin: 'Greek' }
    ],
    clinicalSignificance: 'Associated with GERD, peptic ulcer disease, gastric cancer, and functional dyspepsia.',
    nursingAlert: 'Look for "alarm features": unintentional weight loss, progressive dysphagia, recurrent vomiting, anemia.',
    normalValuesOrSigns: 'Digestive enzyme Pepsin breaks proteins in gastric juice.',
    examsFeatured: ['RRB', 'ESIC'],
    difficulty: 'Basic',
    relatedTerms: ['Gastritis', 'GERD', 'Eructation', 'Pyrosis'],
  },
  {
    id: 'hemiplegia',
    term: 'Hemiplegia',
    pronunciation: 'hem-i-PLEE-jee-uh',
    category: 'Neurological',
    definition: 'Complete paralysis affecting one vertical half or side of the human body.',
    shortMeaning: 'Total paralysis of one side of body',
    breakdown: [
      { part: 'hemi-', type: 'prefix', meaning: 'half / one side', origin: 'Greek' },
      { part: '-plegia', type: 'suffix', meaning: 'paralysis / stroke', origin: 'Greek (plege)' }
    ],
    clinicalSignificance: 'Most frequently caused by cerebrovascular accident (ischemic or hemorrhagic stroke), brain trauma, or cerebral palsy.',
    nursingAlert: 'Fall precautions, passive range-of-motion exercises to prevent contractures, skin breakdown prevention on paralyzed side, and aspiration risk screening.',
    normalValuesOrSigns: 'Contralateral to the cerebral hemisphere lesion due to pyramidal decussation.',
    examsFeatured: ['AIIMS', 'NORCET', 'KGMU', 'RRB'],
    difficulty: 'Intermediate',
    relatedTerms: ['Hemiparesis', 'Paraplegia', 'Quadriplegia', 'CVA', 'Aphasia'],
    mnemonic: 'HEMI = Half side, PLEGIA = Paralyzed completely'
  },
  {
    id: 'aphasia',
    term: 'Aphasia',
    pronunciation: 'uh-FAY-zhee-uh',
    category: 'Neurological',
    definition: 'An acquired impairment of language comprehension, formulation, or production due to localized brain injury.',
    shortMeaning: 'Loss of ability to speak or understand speech',
    breakdown: [
      { part: 'a-', type: 'prefix', meaning: 'without / lack of', origin: 'Greek' },
      { part: '-phasia', type: 'suffix', meaning: 'speech / expression', origin: 'Greek (phasis)' }
    ],
    clinicalSignificance: 'Types include Broca’s (expressive/motor), Wernicke’s (receptive/fluent sensory), and Global aphasia.',
    nursingAlert: 'Speak in simple, direct sentences; allow extra time for responses; use communication boards; maintain direct eye contact and do not shout.',
    normalValuesOrSigns: 'Broca area is in dominant frontal lobe (expressive); Wernicke in superior temporal lobe (receptive).',
    examsFeatured: ['AIIMS', 'NORCET', 'KGMU', 'NCLEX'],
    difficulty: 'Intermediate',
    relatedTerms: ['Dysphasia', 'Dysarthria', 'Apraxia', 'Ataxia'],
  },
  {
    id: 'nephrolithiasis',
    term: 'Nephrolithiasis',
    pronunciation: 'nef-roh-li-THY-uh-sis',
    category: 'Urinary',
    definition: 'The formation and presence of crystalline mineral calculi (kidney stones) in the renal pelvis and calyces.',
    shortMeaning: 'Presence of kidney stones',
    breakdown: [
      { part: 'nephr/o', type: 'root', meaning: 'kidney', origin: 'Greek (nephros)' },
      { part: 'lith', type: 'root', meaning: 'stone / calculus', origin: 'Greek (lithos)' },
      { part: '-iasis', type: 'suffix', meaning: 'abnormal condition / process', origin: 'Greek' }
    ],
    clinicalSignificance: 'Presents as excruciating spasmodic renal colic radiating to groin/flank, microscopic or gross hematuria, nausea, and dysuria.',
    nursingAlert: 'Strain all urine to catch stone fragments for pathology/chemical analysis; administer IV hydration and analgesics (ketorolac / opioids).',
    normalValuesOrSigns: '80% of calculi are calcium oxalate or calcium phosphate.',
    examsFeatured: ['AIIMS', 'RRB', 'ESIC', 'KGMU'],
    difficulty: 'Intermediate',
    relatedTerms: ['Urolithiasis', 'Hydronephrosis', 'Hematuria', 'Lithotripsy'],
  },
  {
    id: 'hematuria',
    term: 'Hematuria',
    pronunciation: 'hee-muh-TOOR-ee-uh',
    category: 'Urinary',
    definition: 'The presence of red blood cells in the urine, either visible macroscopically (gross) or detected by urinalysis/microscopy (microscopic).',
    shortMeaning: 'Blood in the urine',
    breakdown: [
      { part: 'hemat/o', type: 'combining_form', meaning: 'blood', origin: 'Greek (haima)' },
      { part: '-uria', type: 'suffix', meaning: 'urination / urine condition', origin: 'Greek (ouron)' }
    ],
    clinicalSignificance: 'Can indicate UTI, glomerulonephritis, nephrolithiasis, bladder neoplasm, benign prostatic hyperplasia, or renal trauma.',
    nursingAlert: 'Painless gross hematuria in older adults is high clinical suspicion for bladder malignancy until ruled out.',
    normalValuesOrSigns: 'Normal urine: < 3 RBCs per high-power field (HPF).',
    examsFeatured: ['AIIMS', 'RRB', 'NORCET', 'ESIC'],
    difficulty: 'Basic',
    relatedTerms: ['Proteinuria', 'Pyuria', 'Oliguria', 'Anuria'],
  },
  {
    id: 'oliguria',
    term: 'Oliguria',
    pronunciation: 'ol-i-GYOOR-ee-uh',
    category: 'Urinary',
    definition: 'A clinically deficient urine output, defined in adults as less than 400 mL per 24 hours (or <0.5 mL/kg/hour for >6 hours).',
    shortMeaning: 'Abnormally low urine output (<400 mL/day)',
    breakdown: [
      { part: 'olig/o', type: 'prefix', meaning: 'few / scanty / deficient', origin: 'Greek (oligos)' },
      { part: '-uria', type: 'suffix', meaning: 'urine / urination', origin: 'Greek' }
    ],
    clinicalSignificance: 'Key indicator of Acute Kidney Injury (AKI), severe dehydration, septic shock, hypovolemia, or urinary tract obstruction.',
    nursingAlert: 'Notify physician immediately if hourly urine output drops below 30 mL/hr for 2 consecutive hours in an adult.',
    normalValuesOrSigns: 'Normal adult daily urine output: 800 - 2,000 mL/24h (approx 1 - 2 L/day).',
    examsFeatured: ['AIIMS', 'NORCET', 'KGMU', 'ESIC'],
    difficulty: 'Intermediate',
    relatedTerms: ['Anuria', 'Polyuria', 'Dysuria', 'Hematuria'],
  },
  {
    id: 'osteomyelitis',
    term: 'Osteomyelitis',
    pronunciation: 'os-tee-oh-mahy-uh-LAHY-tis',
    category: 'Musculoskeletal',
    definition: 'A severe, progressive bacterial or fungal infection and inflammation of bone and its marrow cavity.',
    shortMeaning: 'Infection & inflammation of bone and marrow',
    breakdown: [
      { part: 'oste/o', type: 'root', meaning: 'bone', origin: 'Greek (osteon)' },
      { part: 'myel/o', type: 'root', meaning: 'marrow / spinal cord', origin: 'Greek (myelos)' },
      { part: '-itis', type: 'suffix', meaning: 'inflammation', origin: 'Greek' }
    ],
    clinicalSignificance: 'Most commonly caused by Staphylococcus aureus through hematogenous seeding, open fractures, or diabetic foot ulcers.',
    nursingAlert: 'Requires long-term IV antibiotics (4-6 weeks via PICC line). Monitor ESR and CRP inflammatory markers, wound drainage, and fever spikes.',
    normalValuesOrSigns: 'Bone scan or MRI is more sensitive than plain X-ray in early acute phase (<10-14 days).',
    examsFeatured: ['AIIMS', 'RRB', 'ESIC'],
    difficulty: 'Intermediate',
    relatedTerms: ['Osteoarthritis', 'Osteoporosis', 'Arthroscopy', 'Debridement'],
  },
  {
    id: 'arthroplasty',
    term: 'Arthroplasty',
    pronunciation: 'AHR-throh-plas-tee',
    category: 'Musculoskeletal',
    definition: 'Surgical reconstruction or total replacement of a diseased, damaged, or arthritic synovial joint with a prosthetic implant.',
    shortMeaning: 'Surgical replacement/reconstruction of a joint',
    breakdown: [
      { part: 'arthr/o', type: 'root', meaning: 'joint', origin: 'Greek (arthron)' },
      { part: '-plasty', type: 'suffix', meaning: 'surgical repair / plastic reconstruction', origin: 'Greek (plastos)' }
    ],
    clinicalSignificance: 'Commonly performed for end-stage osteoarthritis of hip (Total Hip Arthroplasty - THA) and knee (Total Knee Arthroplasty - TKA).',
    nursingAlert: 'Post-op THA precautions: do NOT bend hip beyond 90 degrees, do NOT cross legs (use abduction pillow), initiate DVT prophylaxis.',
    normalValuesOrSigns: 'Physical therapy ambulation often starts on post-op Day 0 or 1.',
    examsFeatured: ['AIIMS', 'NORCET', 'KGMU'],
    difficulty: 'Intermediate',
    relatedTerms: ['Arthritis', 'Arthroscopy', 'Arthrocentesis', 'Prosthesis'],
  },
  {
    id: 'amenorrhea',
    term: 'Amenorrhea',
    pronunciation: 'ay-men-oh-REE-uh',
    category: 'Reproductive',
    definition: 'The absence or suppression of normal menstrual discharge in a female of reproductive age.',
    shortMeaning: 'Absence of menstrual periods',
    breakdown: [
      { part: 'a-', type: 'prefix', meaning: 'without / negative', origin: 'Greek' },
      { part: 'men/o', type: 'root', meaning: 'month / menses', origin: 'Greek (men)' },
      { part: '-rrhea', type: 'suffix', meaning: 'flow / discharge', origin: 'Greek (rhoia)' }
    ],
    clinicalSignificance: 'Primary (never menstruated by age 15) vs Secondary (cessation for >=3 cycles or 6 months). Most common physiological cause is pregnancy.',
    nursingAlert: 'Always perform beta-hCG pregnancy test first in secondary amenorrhea before starting invasive diagnostics.',
    normalValuesOrSigns: 'Normal menstrual cycle length: 21 to 35 days.',
    examsFeatured: ['AIIMS', 'NORCET', 'RRB', 'ESIC'],
    difficulty: 'Basic',
    relatedTerms: ['Dysmenorrhea', 'Menorrhagia', 'Oligomenorrhea', 'Gravida'],
  },
  {
    id: 'gravida',
    term: 'Gravida / Para',
    pronunciation: 'GRAV-i-duh',
    category: 'Reproductive',
    definition: 'Gravida refers to a pregnant woman or total number of confirmed pregnancies; Para refers to number of births beyond viability (20 or 24 weeks).',
    shortMeaning: 'Number of pregnancies (Gravida) and births (Para)',
    breakdown: [
      { part: 'gravid', type: 'root', meaning: 'heavy / pregnant', origin: 'Latin (gravidus)' },
      { part: 'par/o', type: 'root', meaning: 'to bear / give birth', origin: 'Latin (parere)' }
    ],
    clinicalSignificance: 'GTPAL scoring (Gravida, Term, Preterm, Abortions, Living children) is fundamental obstetrical documentation.',
    nursingAlert: 'In GTPAL notation: Twins count as 1 pregnancy (Gravida) and 1 birth event (Para), but 2 Living children.',
    normalValuesOrSigns: 'Primigravida = first pregnancy; Nulligravida = never pregnant; Multigravida = multiple pregnancies.',
    examsFeatured: ['AIIMS', 'NORCET', 'KGMU', 'RRB'],
    difficulty: 'Intermediate',
    relatedTerms: ['Primigravida', 'Multipara', 'Nullipara', 'GTPAL'],
  },
  {
    id: 'thrombocytopenia',
    term: 'Thrombocytopenia',
    pronunciation: 'throm-boh-sy-toh-PEE-nee-uh',
    category: 'Hematology',
    definition: 'A clinical condition characterized by an abnormally low number of blood platelets (thrombocytes) in circulating blood.',
    shortMeaning: 'Low platelet count (<150,000/μL)',
    breakdown: [
      { part: 'thromb/o', type: 'root', meaning: 'clot', origin: 'Greek (thrombos)' },
      { part: 'cyt/o', type: 'root', meaning: 'cell', origin: 'Greek (kytos)' },
      { part: '-penia', type: 'suffix', meaning: 'deficiency / lack / decrease', origin: 'Greek (penia)' }
    ],
    clinicalSignificance: 'Causes include ITP, TTP, chemotherapy bone marrow suppression, dengue fever, and heparin-induced thrombocytopenia (HIT).',
    nursingAlert: 'Bleeding precautions: use soft toothbrush, avoid IM injections, no rectal thermometers, monitor for petechiae, ecchymosis, and epistaxis.',
    normalValuesOrSigns: 'Normal platelet count: 150,000 - 450,000 /μL. Spontaneous bleeding risk when <20,000 /μL.',
    examsFeatured: ['AIIMS', 'NORCET', 'RRB', 'ESIC'],
    difficulty: 'Intermediate',
    relatedTerms: ['Thrombocytosis', 'Leukopenia', 'Pancytopenia', 'Petechiae'],
  },
  {
    id: 'pancytopenia',
    term: 'Pancytopenia',
    pronunciation: 'pan-sy-toh-PEE-nee-uh',
    category: 'Hematology',
    definition: 'Marked reduction in all three major cellular elements of blood: red blood cells (anemia), white blood cells (leukopenia), and platelets (thrombocytopenia).',
    shortMeaning: 'Deficiency of all 3 blood cell types (RBC, WBC, Platelets)',
    breakdown: [
      { part: 'pan-', type: 'prefix', meaning: 'all / entire / whole', origin: 'Greek' },
      { part: 'cyt/o', type: 'root', meaning: 'cell', origin: 'Greek' },
      { part: '-penia', type: 'suffix', meaning: 'deficiency', origin: 'Greek' }
    ],
    clinicalSignificance: 'Classic manifestation of aplastic anemia, bone marrow infiltration (leukemia, myelodysplastic syndrome), or severe hypersplenism.',
    nursingAlert: 'Triad risk: severe fatigue (anemia), opportunistic infections (neutropenia - reverse isolation needed), and life-threatening hemorrhages (thrombocytopenia).',
    normalValuesOrSigns: 'Bone marrow biopsy confirms hypocellular vs hypercellular marrow.',
    examsFeatured: ['AIIMS', 'NORCET', 'KGMU'],
    difficulty: 'Advanced',
    relatedTerms: ['Aplastic Anemia', 'Leukopenia', 'Anemia', 'Bone Marrow Biopsy'],
  },
  {
    id: 'hypoglycemia',
    term: 'Hypoglycemia',
    pronunciation: 'hahy-poh-glahy-SEE-mee-uh',
    category: 'Endocrine',
    definition: 'An abnormally low concentration of glucose (sugar) in the bloodstream, typically <70 mg/dL (3.9 mmol/L).',
    shortMeaning: 'Low blood sugar level (<70 mg/dL)',
    breakdown: [
      { part: 'hypo-', type: 'prefix', meaning: 'below / under / deficient', origin: 'Greek' },
      { part: 'glyc/o', type: 'root', meaning: 'glucose / sugar / sweet', origin: 'Greek (glykys)' },
      { part: '-emia', type: 'suffix', meaning: 'blood condition', origin: 'Greek (haima)' }
    ],
    clinicalSignificance: 'Common in diabetic patients taking insulin or sulfonylureas. Symptoms: diaphoresis, tremors, tachycardia, confusion, seizure, coma.',
    nursingAlert: 'Rule of 15: Give 15g fast-acting carbohydrate (e.g. 4 oz fruit juice), recheck blood glucose in 15 minutes. If unconscious, give IV 50% Dextrose (D50W) or IM Glucagon.',
    normalValuesOrSigns: 'Normal fasting blood glucose: 70 - 99 mg/dL. Hypoglycemia alert threshold: < 70 mg/dL.',
    examsFeatured: ['AIIMS', 'RRB', 'ESIC', 'KGMU'],
    difficulty: 'Basic',
    relatedTerms: ['Hyperglycemia', 'Glycosuria', 'Diabetic Ketoacidosis', 'Glucagon'],
    mnemonic: 'Cold & Clammy, need some Candy (Hypo); Warm & Dry, Sugar High (Hyper)'
  },
  {
    id: 'cholecystectomy',
    term: 'Cholecystectomy',
    pronunciation: 'koh-luh-sis-TEK-tuh-mee',
    category: 'Surgical & Diagnostic',
    definition: 'Surgical excision and removal of the gallbladder, performed laparoscopically or via open laparotomy.',
    shortMeaning: 'Surgical removal of the gallbladder',
    breakdown: [
      { part: 'chol/e', type: 'root', meaning: 'bile / gall', origin: 'Greek (chole)' },
      { part: 'cyst/o', type: 'root', meaning: 'bladder / sac', origin: 'Greek (kystis)' },
      { part: '-ectomy', type: 'suffix', meaning: 'surgical removal / excision', origin: 'Greek (ektome)' }
    ],
    clinicalSignificance: 'Indicated for symptomatic cholelithiasis (gallstones), acute cholecystitis, biliary dyskinesia, or gallbladder polyps.',
    nursingAlert: 'Advise low-fat diet postoperatively during bile adjustment period; monitor T-tube drainage (if open procedure) for color and volume (500-1000 mL/day initially).',
    normalValuesOrSigns: 'Laparoscopic is gold standard with shorter hospital stay (1 day) vs open (2-4 days).',
    examsFeatured: ['AIIMS', 'NORCET', 'RRB', 'ESIC'],
    difficulty: 'Intermediate',
    relatedTerms: ['Cholelithiasis', 'Cholecystitis', 'Cholangiogram', 'Laparoscopy'],
  },
  {
    id: 'laparotomy',
    term: 'Laparotomy',
    pronunciation: 'lap-uh-ROT-uh-mee',
    category: 'Surgical & Diagnostic',
    definition: 'A large surgical incision through the abdominal wall to gain access and visualize the peritoneal cavity.',
    shortMeaning: 'Surgical incision into abdominal cavity',
    breakdown: [
      { part: 'lapar/o', type: 'root', meaning: 'abdomen / abdominal wall', origin: 'Greek (lapara)' },
      { part: '-tomy', type: 'suffix', meaning: 'process of cutting / incision', origin: 'Greek (tome)' }
    ],
    clinicalSignificance: 'Exploratory laparotomy is done in acute abdomen trauma, internal hemoperitoneum, peritonitis, or unconfirmed bowel perforations.',
    nursingAlert: 'Monitor surgical dressing for dehiscence or evisceration. Auscultate for return of bowel sounds and passage of flatus before advancing diet.',
    normalValuesOrSigns: 'Contrast with -ectomy (removal) and -stomy (creating an opening).',
    examsFeatured: ['AIIMS', 'RRB', 'KGMU'],
    difficulty: 'Basic',
    relatedTerms: ['Laparoscopy', 'Gastrostomy', 'Colostomy', 'Dehiscence'],
  },
  {
    id: 'cyanosis',
    term: 'Cyanosis',
    pronunciation: 'sy-uh-NOH-sis',
    category: 'Respiratory',
    definition: 'A bluish or purplish discoloration of the skin and mucous membranes resulting from deficient oxygenation of blood (deoxygenated hemoglobin > 5 g/dL).',
    shortMeaning: 'Bluish skin discoloration from oxygen lack',
    breakdown: [
      { part: 'cyan/o', type: 'root', meaning: 'blue / dark blue', origin: 'Greek (kyanos)' },
      { part: '-osis', type: 'suffix', meaning: 'abnormal condition / disease process', origin: 'Greek' }
    ],
    clinicalSignificance: 'Central cyanosis (lips, tongue, core) indicates hypoxemia or congenital cyanotic heart disease; Peripheral cyanosis (fingertips, toes) often reflects vasoconstriction or cold exposure.',
    nursingAlert: 'Immediate oxygen administration, check airway patency, arterial blood gas (ABG), and verify SpO2. In dark-skinned patients, inspect conjunctiva and oral buccal mucosa.',
    normalValuesOrSigns: 'Normally arterial oxygen saturation (SaO2) is 95% - 100%.',
    examsFeatured: ['AIIMS', 'NORCET', 'ESIC', 'RRB'],
    difficulty: 'Basic',
    relatedTerms: ['Hypoxia', 'Hypoxemia', 'Clubbing', 'Erythema'],
  },
  {
    id: 'hydrocephalus',
    term: 'Hydrocephalus',
    pronunciation: 'hahy-droh-SEF-uh-luhs',
    category: 'Neurological',
    definition: 'An abnormal accumulation of cerebrospinal fluid (CSF) within the brain ventricles, leading to increased intracranial pressure (ICP).',
    shortMeaning: 'Excess fluid accumulation inside the brain ventricles',
    breakdown: [
      { part: 'hydr/o', type: 'root', meaning: 'water / fluid', origin: 'Greek (hydor)' },
      { part: 'cephal/o', type: 'root', meaning: 'head / brain', origin: 'Greek (kephale)' },
      { part: '-us', type: 'suffix', meaning: 'noun ending / condition', origin: 'Latin' }
    ],
    clinicalSignificance: 'In infants causes bulging anterior fontanelle, sunset eyes sign, and expanding head circumference. In adults causes triad of gait ataxia, urinary incontinence, and dementia (Normal Pressure Hydrocephalus - NPH).',
    nursingAlert: 'Measure daily head circumference in pediatric wards. Monitor for shunt malfunction / infection (Ventriculoperitoneal - VP shunt).',
    normalValuesOrSigns: 'Normal adult total CSF volume: 125 - 150 mL; CSF opening pressure: 70 - 200 mmH2O.',
    examsFeatured: ['AIIMS', 'NORCET', 'KGMU'],
    difficulty: 'Advanced',
    relatedTerms: ['Microcephaly', 'Encephalitis', 'Meningitis', 'VP Shunt'],
  },
  {
    id: 'cardiomegaly',
    term: 'Cardiomegaly',
    pronunciation: 'kahr-dee-oh-MEG-uh-lee',
    category: 'Cardiovascular',
    definition: 'Abnormal enlargement of the heart muscle or chambers, seen on chest X-ray as a cardiothoracic ratio exceeding 0.50 (50%).',
    shortMeaning: 'Abnormal enlargement of the heart',
    breakdown: [
      { part: 'cardi/o', type: 'root', meaning: 'heart', origin: 'Greek (kardia)' },
      { part: '-megaly', type: 'suffix', meaning: 'enlargement', origin: 'Greek (megas)' }
    ],
    clinicalSignificance: 'Result of chronic hypertension, dilated cardiomyopathy, valvular regurgitation/stenosis, or ischemic cardiomyopathy.',
    nursingAlert: 'Assess for signs of congestive heart failure: bilateral ankle edema, jugular venous distention (JVD), S3 gallop, and orthopnea.',
    normalValuesOrSigns: 'Normal Cardiothoracic Ratio (CTR) on PA chest radiograph is <= 0.50.',
    examsFeatured: ['AIIMS', 'RRB', 'ESIC'],
    difficulty: 'Intermediate',
    relatedTerms: ['Hepatomegaly', 'Splenomegaly', 'Cardiomyopathy', 'Hypertrophy'],
  }
];

export const ROOT_ELEMENTS: RootPrefixSuffixItem[] = [
  // Prefixes
  { id: 'p1', type: 'prefix', element: 'Tachy-', meaning: 'Fast, rapid', examples: ['Tachycardia', 'Tachypnea'], origin: 'Greek' },
  { id: 'p2', type: 'prefix', element: 'Brady-', meaning: 'Slow', examples: ['Bradycardia', 'Bradypnea'], origin: 'Greek' },
  { id: 'p3', type: 'prefix', element: 'Hyper-', meaning: 'Above, excessive, elevated', examples: ['Hypertension', 'Hyperglycemia', 'Hypertrophy'], origin: 'Greek' },
  { id: 'p4', type: 'prefix', element: 'Hypo-', meaning: 'Below, deficient, low', examples: ['Hypotension', 'Hypoglycemia', 'Hypoxia'], origin: 'Greek' },
  { id: 'p5', type: 'prefix', element: 'Dys-', meaning: 'Difficult, painful, abnormal', examples: ['Dyspnea', 'Dysphagia', 'Dysuria', 'Dyspepsia'], origin: 'Greek' },
  { id: 'p6', type: 'prefix', element: 'A- / An-', meaning: 'Without, lack of, absence', examples: ['Apnea', 'Anuria', 'Aphasia', 'Anemia'], origin: 'Greek' },
  { id: 'p7', type: 'prefix', element: 'Poly-', meaning: 'Many, excessive', examples: ['Polyuria', 'Polydipsia', 'Polycythemia'], origin: 'Greek' },
  { id: 'p8', type: 'prefix', element: 'Oligo-', meaning: 'Few, scanty, little', examples: ['Oliguria', 'Oligospermia', 'Oligomenorrhea'], origin: 'Greek' },
  { id: 'p9', type: 'prefix', element: 'Hemi-', meaning: 'Half, one-sided', examples: ['Hemiplegia', 'Hemicolectomy', 'Hemianopia'], origin: 'Greek' },
  { id: 'p10', type: 'prefix', element: 'Pan-', meaning: 'All, entire, whole', examples: ['Pancytopenia', 'Pandemic', 'Pancreatitis'], origin: 'Greek' },
  
  // Roots
  { id: 'r1', type: 'root', element: 'Cardi/o', meaning: 'Heart', examples: ['Cardiology', 'Cardiomegaly', 'Cardiomyopathy'], origin: 'Greek' },
  { id: 'r2', type: 'root', element: 'Gastr/o', meaning: 'Stomach', examples: ['Gastritis', 'Gastrectomy', 'Gastroenterology'], origin: 'Greek' },
  { id: 'r3', type: 'root', element: 'Nephr/o / Ren/o', meaning: 'Kidney', examples: ['Nephrology', 'Nephrectomy', 'Renal'], origin: 'Greek/Latin' },
  { id: 'r4', type: 'root', element: 'Pneum/o / Pulmon/o', meaning: 'Lungs, air, breath', examples: ['Pneumonia', 'Pneumothorax', 'Pulmonary'], origin: 'Greek/Latin' },
  { id: 'r5', type: 'root', element: 'Neur/o', meaning: 'Nerve, nervous system', examples: ['Neurology', 'Neuropathy', 'Neuritis'], origin: 'Greek' },
  { id: 'r6', type: 'root', element: 'Hepat/o', meaning: 'Liver', examples: ['Hepatitis', 'Hepatomegaly', 'Hepatotoxicity'], origin: 'Greek' },
  { id: 'r7', type: 'root', element: 'Oste/o', meaning: 'Bone', examples: ['Osteomyelitis', 'Osteoporosis', 'Osteotomy'], origin: 'Greek' },
  { id: 'r8', type: 'root', element: 'Dermat/o', meaning: 'Skin', examples: ['Dermatitis', 'Dermatology', 'Dermatome'], origin: 'Greek' },
  { id: 'r9', type: 'root', element: 'Hemat/o / Hem/o', meaning: 'Blood', examples: ['Hematuria', 'Hematology', 'Hemoglobin'], origin: 'Greek' },
  { id: 'r10', type: 'root', element: 'Encephal/o', meaning: 'Brain', examples: ['Encephalitis', 'Encephalopathy', 'Electroencephalogram'], origin: 'Greek' },

  // Suffixes
  { id: 's1', type: 'suffix', element: '-itis', meaning: 'Inflammation', examples: ['Gastritis', 'Hepatitis', 'Appendicitis', 'Nephritis'], origin: 'Greek' },
  { id: 's2', type: 'suffix', element: '-ectomy', meaning: 'Surgical excision, removal', examples: ['Appendectomy', 'Cholecystectomy', 'Nephrectomy'], origin: 'Greek' },
  { id: 's3', type: 'suffix', element: '-stomy', meaning: 'Creating a new surgical opening', examples: ['Colostomy', 'Tracheostomy', 'Ileostomy'], origin: 'Greek' },
  { id: 's4', type: 'suffix', element: '-tomy', meaning: 'Incision, cutting into', examples: ['Laparotomy', 'Craniotomy', 'Phlebotomy'], origin: 'Greek' },
  { id: 's5', type: 'suffix', element: '-algia', meaning: 'Pain, aching', examples: ['Neuralgia', 'Myalgia', 'Arthralgia', 'Cephalalgia'], origin: 'Greek' },
  { id: 's6', type: 'suffix', element: '-megaly', meaning: 'Abnormal enlargement', examples: ['Cardiomegaly', 'Hepatomegaly', 'Splenomegaly'], origin: 'Greek' },
  { id: 's7', type: 'suffix', element: '-pnea', meaning: 'Breathing, respiration', examples: ['Dyspnea', 'Apnea', 'Tachypnea', 'Orthopnea'], origin: 'Greek' },
  { id: 's8', type: 'suffix', element: '-uria', meaning: 'Urine, urination condition', examples: ['Hematuria', 'Oliguria', 'Polyuria', 'Anuria'], origin: 'Greek' },
  { id: 's9', type: 'suffix', element: '-penia', meaning: 'Deficiency, low count', examples: ['Leukopenia', 'Thrombocytopenia', 'Neutropenia'], origin: 'Greek' },
  { id: 's10', type: 'suffix', element: '-scopy', meaning: 'Visual examination with instrument', examples: ['Endoscopy', 'Colonoscopy', 'Bronchoscopy'], origin: 'Greek' }
];

export const EXAMS_DATA: ExamInfo[] = [
  {
    id: 'aiims',
    name: 'AIIMS NORCET',
    fullName: 'Nursing Officer Recruitment Common Eligibility Test',
    badgeColor: 'bg-blue-600 text-white',
    icon: '🏥',
    description: 'Premier national entrance for Nursing Officers across all AIIMS institutes across India. High focus on clinical nursing terminology, pharmacology prefixes, and emergency protocols.',
    targetRole: 'Nursing Officer / Sister Grade-II',
    highYieldTopics: ['Cardiovascular & ECG Terms', 'Critical Care & Ventilator Modes', 'Surgical Suffixes (-stomy vs -ectomy)', 'Obstetrical GTPAL & FHR Terminology'],
    keyTermsCount: 450,
    sampleQuestion: {
      question: 'Which term accurately describes an abnormally slow respiratory rate below 10 breaths/min in an adult?',
      options: ['Bradypnea', 'Tachypnea', 'Dyspnea', 'Orthopnea'],
      correctIndex: 0,
      explanation: 'Brady- means slow and -pnea means breathing. Bradypnea is defined as adult respiratory rate < 10-12 breaths per minute.'
    }
  },
  {
    id: 'rrb',
    name: 'RRB Staff Nurse',
    fullName: 'Railway Recruitment Board Staff Nurse Examination',
    badgeColor: 'bg-emerald-600 text-white',
    icon: '🚆',
    description: 'Competitive railway medical recruitment focusing on general medical terminology, infection control terms, basic anatomy/physiology roots, and first aid.',
    targetRole: 'Staff Nurse (Level-7)',
    highYieldTopics: ['Communicable Disease Terminology', 'Anatomy Roots (Gastr-, Nephr-, Pulmon-)', 'Emergency & Triage Categories', 'Diagnostic Suffixes'],
    keyTermsCount: 380,
    sampleQuestion: {
      question: 'The presence of fresh blood in vomitus is clinically designated as:',
      options: ['Hemoptysis', 'Hematemesis', 'Melena', 'Hematuria'],
      correctIndex: 1,
      explanation: 'Hematemesis (Hemat- = blood, -emesis = vomiting) is the vomiting of blood. Hemoptysis is coughing up blood from airways.'
    }
  },
  {
    id: 'kgmu',
    name: 'KGMU Recruitment',
    fullName: 'King George’s Medical University Nursing Exam',
    badgeColor: 'bg-purple-600 text-white',
    icon: '🏛️',
    description: 'State medical university examination testing in-depth clinical terminology, diagnostic imaging terms, neurology signs, and surgical instruments.',
    targetRole: 'Nursing Officer & Senior Nurse',
    highYieldTopics: ['Neurological Signs & Reflexes', 'Renal Clearance & AKI Terminology', 'Pediatric Milestones & Congenital Terms', 'Fluid & Electrolyte Suffixes'],
    keyTermsCount: 320,
    sampleQuestion: {
      question: 'The term "Nephrolithiasis" refers to:',
      options: ['Inflammation of the kidney', 'Formation of kidney stones', 'Surgical removal of kidney', 'Dilation of renal pelvis'],
      correctIndex: 1,
      explanation: 'Nephr/o (kidney) + lith (stone) + -iasis (condition) = presence of kidney stones.'
    }
  },
  {
    id: 'esic',
    name: 'ESIC Nursing Officer',
    fullName: 'Employees’ State Insurance Corporation Medical Staff',
    badgeColor: 'bg-amber-600 text-white',
    icon: '🛡️',
    description: 'Central government hospital recruitment focusing on community health terms, occupational health terminology, and maternal-child health.',
    targetRole: 'ESIC Staff Nurse / Nursing Superintendent',
    highYieldTopics: ['Occupational Disease Terms (Pneumoconiosis)', 'OBG & Gravidity Terminology', 'Drug Formulations & Routes', 'Wound Terminology (-plasty)'],
    keyTermsCount: 290,
    sampleQuestion: {
      question: 'Which suffix designates the surgical creation of an artificial external opening?',
      options: ['-ectomy', '-stomy', '-tomy', '-plasty'],
      correctIndex: 1,
      explanation: '-stomy designates creating a new permanent or temporary opening (e.g., Colostomy, Tracheostomy).'
    }
  }
];

export const EBOOKS_DATA: EbookItem[] = [
  {
    id: 'handbook-vol1',
    title: 'Complete Medical Terminology Handbook for Nurses',
    subtitle: 'System-by-System Word Roots, Combining Forms & Clinical Mnemonics',
    category: 'Core Curriculum',
    pages: 148,
    format: 'PDF Quick-Guide',
    fileSize: '4.8 MB',
    coverGradient: 'from-blue-700 via-indigo-800 to-slate-900',
    icon: '📘',
    description: 'The ultimate quick-reference compendium containing over 800 high-yield medical terms broken down by root, prefix, and suffix with audio phonetics and nursing intervention alerts.',
    chapters: [
      'Chapter 1: Anatomical Foundations & Directional Terms',
      'Chapter 2: Cardiovascular & Hemodynamics Terminology',
      'Chapter 3: Respiratory & Blood Gas Terminology',
      'Chapter 4: Gastrointestinal, Hepatic & Biliary Roots',
      'Chapter 5: Renal, Urinary & Fluid Balance Glossary',
      'Chapter 6: Neurological & Mental Health Terms',
      'Chapter 7: Surgical & Diagnostic Suffixes Master Table'
    ],
    previewSample: `### CHAPTER 2: CARDIOVASCULAR TERMINOLOGY
**Core Root:** Cardi/o, Cor/o (Heart), Vascul/o, Angi/o (Vessel), Phleb/o, Ven/o (Vein), Arter/o (Artery)

1. **Cardiomegaly**: Enlargement of the cardiac silhouette (CTR > 0.50).
   - *Nursing Tip:* Monitor daily weights, I/O chart, and assess lower extremity pitting edema.
2. **Atherosclerosis**: Ather/o (fatty plaque) + scler/o (hardening) + -osis (condition).
   - *High-Yield AIIMS Note:* Leading cause of coronary artery disease (CAD).
3. **Endocarditis**: Infection of the inner endothelial lining of heart valves.
   - *Sign:* Janeway lesions, Osler nodes, splinter hemorrhages in nailbeds.`
  },
  {
    id: 'norcet-speed-notes',
    title: 'AIIMS NORCET High-Yield Terminology Booster',
    subtitle: 'Repeated Questions, Golden Points & Spotter Glossary (2020-2026)',
    category: 'Exam Revision',
    pages: 96,
    format: 'Exam Cheat-Sheet',
    fileSize: '3.2 MB',
    coverGradient: 'from-cyan-700 via-teal-800 to-blue-950',
    icon: '⚡',
    description: 'Targeted revision booklet designed specifically for AIIMS NORCET candidates. Features 250 high-frequency terms tested in previous Nursing Officer recruitment exams.',
    chapters: [
      'Module 1: Top 50 Confusing Suffixes (-stomy vs -tomy vs -ectomy)',
      'Module 2: Diagnostic & Laboratory Terminology (Oliguria, Azotemia)',
      'Module 3: Obstetrics & Neonatal Formulas (GTPAL, APGAR, Lochia)',
      'Module 4: Pharmacology Prefixes & Drug Suffixes (-olol, -pril, -statin)',
      'Module 5: NORCET High-Yield Rapid Fire Mock Terms'
    ],
    previewSample: `### HIGH-YIELD NORCET GOLDEN POINTS
- **Hemoptysis**: Blood in sputum (Respiratory source - bright red & alkaline)
- **Hematemesis**: Blood in vomit (GI source - coffee ground & acidic)
- **Hematochezia**: Fresh red blood per rectum (Lower GI bleed)
- **Melena**: Dark, tarry, foul-smelling stool (Upper GI bleed with digested blood)`
  },
  {
    id: 'nursing-prefixes-chart',
    title: 'Medical Prefix & Suffix Pocket Flash Guide',
    subtitle: '150 Essential Morphemes to Decode Any Medical Word Instantly',
    category: 'Pocket Reference',
    pages: 64,
    format: 'Pocket Guide',
    fileSize: '2.1 MB',
    coverGradient: 'from-amber-600 via-orange-700 to-slate-900',
    icon: '📙',
    description: 'Pocket-sized morpheme decoding sheet. Learn how to break down any unknown medical term in seconds by separating prefix + root + suffix.',
    chapters: [
      'Section 1: Number & Quantity Prefixes (Uni-, Bi-, Poly-, Oligo-)',
      'Section 2: Color Prefixes (Cyan/o, Leuk/o, Erythr/o, Melan/o)',
      'Section 3: Speed & Position Prefixes (Tachy-, Brady-, Sub-, Retro-)',
      'Section 4: Pathological Suffixes (-itis, -oma, -megaly, -pathy)',
      'Section 5: Surgical Action Suffixes (-plasty, -pexy, -rrhaphy)'
    ],
    previewSample: `### COLOR CODED MORPHEMES
- **Cyan/o** = Blue (Cyanosis: bluish discoloration from hypoxia)
- **Erythr/o** = Red (Erythrocyte: red blood cell)
- **Leuk/o** = White (Leukocyte: white blood cell; Leukoplakia)
- **Melan/o** = Black (Melanoma: black tumor of melanin cells; Melena)
- **Jaund/o / Xanth/o** = Yellow (Xanthoma: yellowish fat deposit)`
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    term: 'Tachycardia',
    question: 'What is the clinical definition of Tachycardia in an adult patient at rest?',
    options: [
      'Heart rate below 60 beats per minute',
      'Heart rate above 100 beats per minute',
      'Irregular rhythm with normal rate',
      'Absence of heart electrical activity'
    ],
    correctIndex: 1,
    explanation: 'Tachy- means rapid and -cardia means heart. Tachycardia is adult heart rate exceeding 100 bpm.',
    category: 'Cardiovascular'
  },
  {
    id: 'q2',
    term: 'Dyspnea',
    question: 'A patient reporting subjective difficulty and shortness of breath is experiencing:',
    options: [
      'Dyspnea',
      'Apnea',
      'Eupnea',
      'Hyperpnea'
    ],
    correctIndex: 0,
    explanation: 'Dys- (difficult/painful) + -pnea (breathing) = Dyspnea (shortness of breath).',
    category: 'Respiratory'
  },
  {
    id: 'q3',
    term: 'Cholecystectomy',
    question: 'The surgical procedure ending in "-ectomy" in "Cholecystectomy" indicates:',
    options: [
      'Incision into the gallbladder',
      'Visual examination of the gallbladder',
      'Surgical removal/excision of the gallbladder',
      'Creating a new opening into the colon'
    ],
    correctIndex: 2,
    explanation: 'Chole- (bile) + cyst (bladder) + -ectomy (surgical excision/removal).',
    category: 'Surgical & Diagnostic'
  },
  {
    id: 'q4',
    term: 'Hematuria',
    question: 'The presence of red blood cells in the urine is termed:',
    options: [
      'Proteinuria',
      'Hematuria',
      'Glycosuria',
      'Pyuria'
    ],
    correctIndex: 1,
    explanation: 'Hemat/o (blood) + -uria (urine condition) = Hematuria.',
    category: 'Urinary'
  },
  {
    id: 'q5',
    term: 'Thrombocytopenia',
    question: 'What does the suffix "-penia" in Thrombocytopenia signify?',
    options: [
      'Abnormal increase or excess',
      'Deficiency, decrease, or low count',
      'Inflammatory reaction',
      'Malignant transformation'
    ],
    correctIndex: 1,
    explanation: '-penia denotes deficiency or lack. Thrombocytopenia is a low platelet count (<150,000/μL).',
    category: 'Hematology'
  },
  {
    id: 'q6',
    term: 'Hemiplegia',
    question: 'Complete paralysis affecting one vertical half of the body is called:',
    options: [
      'Paraplegia',
      'Quadriplegia',
      'Hemiplegia',
      'Monoplegia'
    ],
    correctIndex: 2,
    explanation: 'Hemi- (half) + -plegia (paralysis) = Hemiplegia (paralysis of one side of the body).',
    category: 'Neurological'
  }
];
