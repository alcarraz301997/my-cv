import type { CvLanguage } from '../types/cv';

export interface PdfSectionLabels {
  summary: string;
  education: string;
  experience: string;
  projects: string;
  certifications: string;
  skills: string;
  gpaPrefix: string;
  courseworkPrefix: string;
  credentialPrefix: string;
}

export interface UiLabels {
  appTitle: string;
  appSubtitle: string;
  privacyBadge: string;
  loadSample: string;
  clearAll: string;
  exportJson: string;
  importJson: string;
  downloadCompletePdf: string;
  downloadCvOnly: string;
  generatingPdf: string;
  editorTab: string;
  previewTab: string;
  settingsTitle: string;
  languageLabel: string;
  pageFormatLabel: string;
  fontLabel: string;
  fontSerif: string;
  fontSans: string;
  sections: {
    personal: string;
    education: string;
    experience: string;
    projects: string;
    certifications: string;
    skills: string;
    attachments: string;
  };
  fields: {
    fullName: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    website: string;
    summary: string;
    showSummary: string;
    showSection: string;
    institution: string;
    degree: string;
    startDate: string;
    endDate: string;
    gpa: string;
    coursework: string;
    organization: string;
    role: string;
    projectName: string;
    roleOrStack: string;
    date: string;
    link: string;
    certName: string;
    issuer: string;
    credentialId: string;
    skillCategory: string;
    skillItems: string;
    bullets: string;
    bulletPlaceholder: string;
  };
  actions: {
    addEducation: string;
    addExperience: string;
    addProject: string;
    addCertification: string;
    addSkillGroup: string;
    addBullet: string;
    remove: string;
    moveUp: string;
    moveDown: string;
  };
  attachments: {
    title: string;
    description: string;
    dropzoneTitle: string;
    dropzoneHint: string;
    selectFiles: string;
    emptyState: string;
    totalPagesSuffix: string;
    sessionNote: string;
    unsupportedError: string;
    corruptError: string;
    pageSingular: string;
    pagePlural: string;
  };
  preview: {
    title: string;
    cvPagesLabel: string;
    attachedPagesLabel: string;
    totalOutputLabel: string;
    refreshHint: string;
    errorFallback: string;
    confirmClear: string;
    importError: string;
  };
}

export const PDF_LABELS: Record<CvLanguage, PdfSectionLabels> = {
  en: {
    summary: 'PROFESSIONAL SUMMARY',
    education: 'EDUCATION',
    experience: 'EXPERIENCE',
    projects: 'PROJECTS & LEADERSHIP',
    certifications: 'CERTIFICATIONS & AWARDS',
    skills: 'SKILLS & LANGUAGES',
    gpaPrefix: 'GPA',
    courseworkPrefix: 'Relevant Coursework',
    credentialPrefix: 'ID',
  },
  es: {
    summary: 'PERFIL PROFESIONAL',
    education: 'EDUCACIÓN',
    experience: 'EXPERIENCIA PROFESIONAL',
    projects: 'PROYECTOS Y LIDERAZGO',
    certifications: 'CERTIFICACIONES Y RECONOCIMIENTOS',
    skills: 'HABILIDADES E IDIOMAS',
    gpaPrefix: 'Promedio',
    courseworkPrefix: 'Cursos Relevantes',
    credentialPrefix: 'ID',
  },
};

export const UI_LABELS: Record<CvLanguage, UiLabels> = {
  en: {
    appTitle: 'Harvard CV Builder',
    appSubtitle: 'ATS-friendly selectable PDF + certificate merger in your browser',
    privacyBadge: '100% Client-Side · Private',
    loadSample: 'Load Sample',
    clearAll: 'Clear All',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    downloadCompletePdf: 'Download Full PDF',
    downloadCvOnly: 'CV Only',
    generatingPdf: 'Building PDF...',
    editorTab: 'Editor',
    previewTab: 'Live Preview',
    settingsTitle: 'Document Settings',
    languageLabel: 'Language (UI & CV)',
    pageFormatLabel: 'Page Size',
    fontLabel: 'Typography',
    fontSerif: 'Classic Serif (Times)',
    fontSans: 'Clean Sans (Helvetica)',
    sections: {
      personal: 'Contact & Header',
      education: 'Education',
      experience: 'Experience',
      projects: 'Projects & Leadership',
      certifications: 'Certifications (Listed in CV)',
      skills: 'Skills & Languages',
      attachments: 'Certificate Files (Appended After CV)',
    },
    fields: {
      fullName: 'Full Name',
      location: 'City, Country',
      phone: 'Phone',
      email: 'Email',
      linkedin: 'LinkedIn',
      website: 'GitHub / Portfolio',
      summary: 'Professional Summary (optional in Harvard format)',
      showSummary: 'Include summary section',
      showSection: 'Include section',
      institution: 'University / Institution',
      degree: 'Degree / Program',
      startDate: 'Start Date',
      endDate: 'End Date / Expected',
      gpa: 'GPA / Honors (optional)',
      coursework: 'Relevant Coursework (optional)',
      organization: 'Company / Organization',
      role: 'Job Title / Role',
      projectName: 'Project or Activity Name',
      roleOrStack: 'Role / Tech Stack',
      date: 'Date / Period',
      link: 'URL (optional)',
      certName: 'Certificate / Award Title',
      issuer: 'Issuing Organization',
      credentialId: 'Credential ID (optional)',
      skillCategory: 'Category',
      skillItems: 'Skills (comma-separated)',
      bullets: 'Key Achievements / Responsibilities',
      bulletPlaceholder: 'Start with a strong action verb and quantify impact...',
    },
    actions: {
      addEducation: 'Add Education',
      addExperience: 'Add Experience',
      addProject: 'Add Project',
      addCertification: 'Add Certification',
      addSkillGroup: 'Add Skill Group',
      addBullet: 'Add Bullet',
      remove: 'Remove',
      moveUp: 'Move up',
      moveDown: 'Move down',
    },
    attachments: {
      title: 'Attached Certificate Documents',
      description:
        'Upload PDFs or images (PNG, JPG). They will be appended in this exact order after the last page of your Harvard CV.',
      dropzoneTitle: 'Drop certificate files here or click to browse',
      dropzoneHint: 'Supports PDF, PNG, and JPG files · Processed locally on your device',
      selectFiles: 'Select Files',
      emptyState: 'No certificates attached yet. Your download will contain only the Harvard CV.',
      totalPagesSuffix: 'pages appended after CV',
      sessionNote:
        'CV text saves automatically in localStorage. Uploaded certificate binaries remain in browser memory for this session.',
      unsupportedError: 'Unsupported file format. Please upload PDF, PNG, or JPG files.',
      corruptError: 'Could not read one or more files. Verify the PDF/image is not password-protected or damaged.',
      pageSingular: 'page',
      pagePlural: 'pages',
    },
    preview: {
      title: 'Harvard CV Live Preview',
      cvPagesLabel: 'CV',
      attachedPagesLabel: 'Certificates',
      totalOutputLabel: 'Total PDF',
      refreshHint: 'Updates automatically as you type. Text in the exported PDF is 100% selectable (ATS-ready).',
      errorFallback: 'Unable to render preview right now. Check your inputs or download directly.',
      confirmClear: 'Clear all CV fields? Attached files will also be removed.',
      importError: 'Invalid JSON backup file. Please select a file exported from Harvard CV Builder.',
    },
  },
  es: {
    appTitle: 'Generador de CV Harvard',
    appSubtitle: 'PDF seleccionable compatible con ATS + unión de certificados en tu navegador',
    privacyBadge: '100% Local · Sin Servidor',
    loadSample: 'Cargar Ejemplo',
    clearAll: 'Limpiar Todo',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    downloadCompletePdf: 'Descargar PDF Completo',
    downloadCvOnly: 'Solo CV',
    generatingPdf: 'Generando PDF...',
    editorTab: 'Editor',
    previewTab: 'Vista Previa',
    settingsTitle: 'Configuración del Documento',
    languageLabel: 'Idioma (Interfaz y CV)',
    pageFormatLabel: 'Tamaño de Hoja',
    fontLabel: 'Tipografía',
    fontSerif: 'Serif Clásica (Times)',
    fontSans: 'Sans Limpia (Helvetica)',
    sections: {
      personal: 'Datos de Contacto',
      education: 'Educación',
      experience: 'Experiencia Profesional',
      projects: 'Proyectos y Liderazgo',
      certifications: 'Certificaciones (Texto en CV)',
      skills: 'Habilidades e Idiomas',
      attachments: 'Archivos de Certificados (Adjuntos al Final)',
    },
    fields: {
      fullName: 'Nombre Completo',
      location: 'Ciudad, País',
      phone: 'Teléfono',
      email: 'Correo Electrónico',
      linkedin: 'LinkedIn',
      website: 'GitHub / Portafolio',
      summary: 'Perfil Profesional (opcional en formato Harvard)',
      showSummary: 'Incluir perfil profesional',
      showSection: 'Incluir sección',
      institution: 'Universidad / Institución',
      degree: 'Título / Programa',
      startDate: 'Fecha Inicio',
      endDate: 'Fecha Fin / Esperada',
      gpa: 'Promedio / Honores (opcional)',
      coursework: 'Cursos Relevantes (opcional)',
      organization: 'Empresa / Organización',
      role: 'Cargo / Puesto',
      projectName: 'Nombre del Proyecto o Actividad',
      roleOrStack: 'Rol / Tecnologías',
      date: 'Fecha / Periodo',
      link: 'Enlace (opcional)',
      certName: 'Nombre del Certificado o Reconocimiento',
      issuer: 'Entidad Emisora',
      credentialId: 'ID de Credencial (opcional)',
      skillCategory: 'Categoría',
      skillItems: 'Habilidades (separadas por coma)',
      bullets: 'Logros y Responsabilidades',
      bulletPlaceholder: 'Comienza con un verbo de acción y cuantifica el impacto...',
    },
    actions: {
      addEducation: 'Agregar Educación',
      addExperience: 'Agregar Experiencia',
      addProject: 'Agregar Proyecto',
      addCertification: 'Agregar Certificación',
      addSkillGroup: 'Agregar Grupo',
      addBullet: 'Agregar Viñeta',
      remove: 'Eliminar',
      moveUp: 'Subir',
      moveDown: 'Bajar',
    },
    attachments: {
      title: 'Certificados Adjuntos',
      description:
        'Sube tus certificados en PDF o imagen (PNG, JPG). Se anexarán en este orden exacto después de la última página de tu CV Harvard.',
      dropzoneTitle: 'Arrastra tus certificados aquí o haz clic para seleccionarlos',
      dropzoneHint: 'Soporta PDF, PNG y JPG · Procesado localmente en tu dispositivo',
      selectFiles: 'Seleccionar Archivos',
      emptyState: 'Aún no hay certificados adjuntos. La descarga incluirá únicamente el CV Harvard.',
      totalPagesSuffix: 'páginas anexadas después del CV',
      sessionNote:
        'Los campos de texto se guardan automáticamente en localStorage. Los archivos subidos permanecen en memoria durante esta sesión.',
      unsupportedError: 'Formato no compatible. Sube archivos PDF, PNG o JPG.',
      corruptError: 'No se pudo leer uno o más archivos. Verifica que el PDF o imagen no esté dañado ni protegido con contraseña.',
      pageSingular: 'página',
      pagePlural: 'páginas',
    },
    preview: {
      title: 'Vista Previa CV Harvard',
      cvPagesLabel: 'CV',
      attachedPagesLabel: 'Certificados',
      totalOutputLabel: 'PDF Total',
      refreshHint: 'Se actualiza mientras escribes. El texto del PDF exportado es 100% seleccionable (apto para ATS).',
      errorFallback: 'No se pudo renderizar la vista previa en este momento. Revisa tus datos o descarga directamente.',
      confirmClear: '¿Limpiar todos los campos del CV? También se quitarán los archivos adjuntos.',
      importError: 'Archivo JSON inválido. Selecciona un respaldo exportado desde esta aplicación.',
    },
  },
};
