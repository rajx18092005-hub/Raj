export type SystemCategory = 
  | 'All'
  | 'Cardiovascular'
  | 'Respiratory'
  | 'Gastrointestinal'
  | 'Neurological'
  | 'Musculoskeletal'
  | 'Urinary'
  | 'Reproductive'
  | 'Hematology'
  | 'Endocrine'
  | 'General Terms'
  | 'Surgical & Diagnostic';

export interface Morpheme {
  part: string;
  type: 'prefix' | 'root' | 'combining_form' | 'suffix';
  meaning: string;
  origin?: string; // Greek or Latin
}

export interface MedicalTerm {
  id: string;
  term: string;
  pronunciation: string;
  category: SystemCategory;
  definition: string;
  shortMeaning: string;
  breakdown: Morpheme[];
  clinicalSignificance?: string;
  nursingAlert?: string;
  normalValuesOrSigns?: string;
  examsFeatured: ('AIIMS' | 'RRB' | 'KGMU' | 'ESIC' | 'NORCET' | 'NCLEX')[];
  difficulty: 'Basic' | 'Intermediate' | 'Advanced';
  relatedTerms?: string[];
  mnemonic?: string;
}

export interface CategoryInfo {
  id: SystemCategory;
  name: string;
  icon: string;
  color: string;
  description: string;
  termCount: number;
}

export interface RootPrefixSuffixItem {
  id: string;
  type: 'prefix' | 'root' | 'suffix';
  element: string;
  meaning: string;
  examples: string[];
  origin: 'Greek' | 'Latin' | 'Greek/Latin' | 'Modern';
}

export interface ExamInfo {
  id: string;
  name: string;
  fullName: string;
  badgeColor: string;
  icon: string;
  description: string;
  targetRole: string;
  highYieldTopics: string[];
  keyTermsCount: number;
  sampleQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface EbookItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  pages: number;
  format: string;
  fileSize: string;
  coverGradient: string;
  icon: string;
  description: string;
  chapters: string[];
  previewSample: string;
}

export interface QuizQuestion {
  id: string;
  term: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: SystemCategory;
}
