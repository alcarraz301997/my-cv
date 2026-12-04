import { createEmptyCv, getSampleCv } from '../constants/sampleCv';
import type { CvData, CvFontFamily, CvLanguage, PageFormat } from '../types/cv';

const STORAGE_KEY = 'harvard-cv-builder:data:v1';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is string => typeof item === 'string');
}

function asLanguage(value: unknown): CvLanguage {
  return value === 'es' ? 'es' : 'en';
}

function asPageFormat(value: unknown): PageFormat {
  return value === 'A4' ? 'A4' : 'LETTER';
}

function asFontFamily(value: unknown): CvFontFamily {
  return value === 'Helvetica' ? 'Helvetica' : 'Times-Roman';
}

export function normalizeCvData(raw: unknown): CvData {
  const fallback = createEmptyCv('en');
  if (!isRecord(raw)) {
    return fallback;
  }

  const personalRaw = isRecord(raw.personal) ? raw.personal : {};
  const visibilityRaw = isRecord(raw.visibility) ? raw.visibility : {};

  const education = Array.isArray(raw.education)
    ? raw.education.filter(isRecord).map((entry, idx) => ({
        id: asString(entry.id, `edu-${idx + 1}`),
        institution: asString(entry.institution),
        location: asString(entry.location),
        degree: asString(entry.degree),
        startDate: asString(entry.startDate),
        endDate: asString(entry.endDate),
        gpa: asString(entry.gpa),
        coursework: asString(entry.coursework),
        bullets: asStringArray(entry.bullets),
      }))
    : [];

  const experience = Array.isArray(raw.experience)
    ? raw.experience.filter(isRecord).map((entry, idx) => ({
        id: asString(entry.id, `exp-${idx + 1}`),
        organization: asString(entry.organization),
        location: asString(entry.location),
        role: asString(entry.role),
        startDate: asString(entry.startDate),
        endDate: asString(entry.endDate),
        bullets: asStringArray(entry.bullets),
      }))
    : [];

  const projects = Array.isArray(raw.projects)
    ? raw.projects.filter(isRecord).map((entry, idx) => ({
        id: asString(entry.id, `proj-${idx + 1}`),
        name: asString(entry.name),
        roleOrStack: asString(entry.roleOrStack),
        date: asString(entry.date),
        link: asString(entry.link),
        bullets: asStringArray(entry.bullets),
      }))
    : [];

  const certifications = Array.isArray(raw.certifications)
    ? raw.certifications.filter(isRecord).map((entry, idx) => ({
        id: asString(entry.id, `cert-${idx + 1}`),
        name: asString(entry.name),
        issuer: asString(entry.issuer),
        date: asString(entry.date),
        credentialId: asString(entry.credentialId),
      }))
    : [];

  const skills = Array.isArray(raw.skills)
    ? raw.skills.filter(isRecord).map((entry, idx) => ({
        id: asString(entry.id, `skill-${idx + 1}`),
        category: asString(entry.category),
        items: asString(entry.items),
      }))
    : [];

  return {
    language: asLanguage(raw.language),
    pageFormat: asPageFormat(raw.pageFormat),
    fontFamily: asFontFamily(raw.fontFamily),
    personal: {
      fullName: asString(personalRaw.fullName),
      location: asString(personalRaw.location),
      phone: asString(personalRaw.phone),
      email: asString(personalRaw.email),
      linkedin: asString(personalRaw.linkedin),
      website: asString(personalRaw.website),
      summary: asString(personalRaw.summary),
    },
    education,
    experience,
    projects,
    certifications,
    skills,
    visibility: {
      summary: typeof visibilityRaw.summary === 'boolean' ? visibilityRaw.summary : false,
      education: typeof visibilityRaw.education === 'boolean' ? visibilityRaw.education : true,
      experience: typeof visibilityRaw.experience === 'boolean' ? visibilityRaw.experience : true,
      projects: typeof visibilityRaw.projects === 'boolean' ? visibilityRaw.projects : true,
      certifications:
        typeof visibilityRaw.certifications === 'boolean' ? visibilityRaw.certifications : true,
      skills: typeof visibilityRaw.skills === 'boolean' ? visibilityRaw.skills : true,
    },
  };
}

export function loadCvData(): CvData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return getSampleCv('en');
    }
    return normalizeCvData(JSON.parse(raw));
  } catch {
    return getSampleCv('en');
  }
}

export function saveCvData(data: CvData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or private browsing errors cleanly
  }
}

export function exportCvJson(data: CvData): string {
  return JSON.stringify(data, null, 2);
}

export function parseCvJson(raw: string): CvData {
  const parsed: unknown = JSON.parse(raw);
  if (!isRecord(parsed) || !isRecord(parsed.personal)) {
    throw new Error('Invalid CV JSON structure');
  }
  return normalizeCvData(parsed);
}
