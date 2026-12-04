export type CvLanguage = 'en' | 'es';

export type PageFormat = 'LETTER' | 'A4';

export type CvFontFamily = 'Times-Roman' | 'Helvetica';

export interface PersonalInfo {
  fullName: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  website: string;
  summary: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  location: string;
  degree: string;
  startDate: string;
  endDate: string;
  gpa: string;
  coursework: string;
  bullets: string[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  location: string;
  role: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  roleOrStack: string;
  date: string;
  link: string;
  bullets: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string;
}

export interface SectionVisibility {
  summary: boolean;
  education: boolean;
  experience: boolean;
  projects: boolean;
  certifications: boolean;
  skills: boolean;
}

export interface CvData {
  language: CvLanguage;
  pageFormat: PageFormat;
  fontFamily: CvFontFamily;
  personal: PersonalInfo;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  skills: SkillGroup[];
  visibility: SectionVisibility;
}

export type SupportedCertificateMime =
  | 'application/pdf'
  | 'image/png'
  | 'image/jpeg';

export interface CertificateAttachment {
  id: string;
  name: string;
  mimeType: SupportedCertificateMime;
  sizeBytes: number;
  bytes: Uint8Array;
  pageCount: number;
}
