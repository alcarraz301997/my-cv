import type { CvData, CvLanguage } from '../types/cv';

export function createEmptyCv(language: CvLanguage = 'en'): CvData {
  return {
    language,
    pageFormat: 'LETTER',
    fontFamily: 'Times-Roman',
    personal: {
      fullName: '',
      location: '',
      phone: '',
      email: '',
      linkedin: '',
      website: '',
      summary: '',
    },
    education: [],
    experience: [],
    projects: [],
    certifications: [],
    skills: [],
    visibility: {
      summary: false,
      education: true,
      experience: true,
      projects: true,
      certifications: true,
      skills: true,
    },
  };
}

export function getSampleCv(language: CvLanguage = 'en'): CvData {
  if (language === 'es') {
    return {
      language: 'es',
      pageFormat: 'LETTER',
      fontFamily: 'Times-Roman',
      personal: {
        fullName: 'Valeria Mendoza Rojas',
        location: 'Bogotá, Colombia',
        phone: '+57 300 555 0194',
        email: 'valeria.mendoza@ejemplo.com',
        linkedin: 'linkedin.com/in/valeria-mendoza',
        website: 'github.com/valeriamendoza',
        summary:
          'Ingeniera de Software con 4 años de experiencia diseñando aplicaciones web escalables en TypeScript, React y Node.js.',
      },
      education: [
        {
          id: 'edu-1',
          institution: 'Universidad Nacional de Colombia',
          location: 'Bogotá, Colombia',
          degree: 'Pregrado en Ingeniería de Sistemas y Computación',
          startDate: 'Ago 2018',
          endDate: 'Jun 2023',
          gpa: '4.4 / 5.0',
          coursework: 'Estructuras de Datos, Bases de Datos, Sistemas Distribuidos',
          bullets: [
            'Beca de Excelencia Académica durante 4 semestres consecutivos.',
          ],
        },
      ],
      experience: [
        {
          id: 'exp-1',
          organization: 'Andes Cloud Labs',
          location: 'Remoto',
          role: 'Desarrolladora Full Stack Semi-Senior',
          startDate: 'Jul 2023',
          endDate: 'Actualidad',
          bullets: [
            'Lideré la migración del panel de facturación a React y TypeScript, reduciendo el tiempo de carga inicial en 42%.',
            'Diseñé servicios REST en Node.js con validación de esquemas y pruebas automatizadas que elevaron la cobertura al 89%.',
            'Mentoricé a 3 desarrolladores junior mediante revisiones de código semanales y guías de arquitectura.',
          ],
        },
        {
          id: 'exp-2',
          organization: 'FinTech Soluciones',
          location: 'Bogotá, Colombia',
          role: 'Desarrolladora Frontend Junior',
          startDate: 'Ene 2022',
          endDate: 'Jun 2023',
          bullets: [
            'Construí formularios multipaso accesibles con validación en tiempo real para más de 15,000 usuarios mensuales.',
            'Reduje los errores reportados en producción en 30% tras estandarizar componentes reutilizables.',
          ],
        },
      ],
      projects: [
        {
          id: 'proj-1',
          name: 'OpenInvoice CLI',
          roleOrStack: 'Creadora · TypeScript, Node.js',
          date: '2024',
          link: 'github.com/valeriamendoza/openinvoice',
          bullets: [
            'Herramienta de línea de comandos para generar facturas electrónicas y exportar reportes PDF automatizados.',
          ],
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'AWS Certified Developer – Associate',
          issuer: 'Amazon Web Services',
          date: 'Nov 2024',
          credentialId: 'AWS-DEV-90421',
        },
      ],
      skills: [
        {
          id: 'skill-1',
          category: 'Lenguajes y Frameworks',
          items: 'TypeScript, JavaScript, React, Node.js, Python, SQL',
        },
        {
          id: 'skill-2',
          category: 'Herramientas y Nube',
          items: 'Git, Docker, PostgreSQL, AWS, Vitest, GitHub Actions',
        },
        {
          id: 'skill-3',
          category: 'Idiomas',
          items: 'Español (Nativo), Inglés (C1 Avanzado)',
        },
      ],
      visibility: {
        summary: false,
        education: true,
        experience: true,
        projects: true,
        certifications: true,
        skills: true,
      },
    };
  }

  return {
    language: 'en',
    pageFormat: 'LETTER',
    fontFamily: 'Times-Roman',
    personal: {
      fullName: 'Jordan Alex Rivera',
      location: 'Cambridge, MA',
      phone: '+1 (617) 555-0148',
      email: 'jordan.rivera@example.com',
      linkedin: 'linkedin.com/in/jordanrivera',
      website: 'github.com/jordanrivera',
      summary:
        'Software Engineer with 4+ years of experience building accessible web applications and resilient backend services.',
    },
    education: [
      {
        id: 'edu-1',
        institution: 'Harvard University Extension School',
        location: 'Cambridge, MA',
        degree: 'Bachelor of Liberal Arts in Computer Science',
        startDate: 'Sep 2019',
        endDate: 'May 2023',
        gpa: '3.85 / 4.00',
        coursework: 'Data Structures & Algorithms, Distributed Systems, Databases',
        bullets: [
          'Dean’s List Academic Achievement Award for four consecutive terms.',
        ],
      },
    ],
    experience: [
      {
        id: 'exp-1',
        organization: 'Northstar Systems Inc.',
        location: 'Boston, MA',
        role: 'Software Engineer II',
        startDate: 'Jun 2023',
        endDate: 'Present',
        bullets: [
          'Architected a client-side document workflow in TypeScript and React, cutting invoice processing latency by 45%.',
          'Implemented automated integration test suites with Vitest, increasing critical path coverage from 54% to 91%.',
          'Collaborated with product designers to ship an accessible form engine serving 25,000+ monthly active users.',
        ],
      },
      {
        id: 'exp-2',
        organization: 'Beacon Analytics',
        location: 'Remote',
        role: 'Junior Frontend Engineer',
        startDate: 'May 2022',
        endDate: 'May 2023',
        bullets: [
          'Built interactive reporting dashboards and CSV/PDF exporters for enterprise operations teams.',
          'Reduced bundle size by 28% through route-level code splitting and dependency audits.',
        ],
      },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'CivicTransit Tracker',
        roleOrStack: 'Lead Maintainer · TypeScript, React, GTFS',
        date: '2024',
        link: 'github.com/jordanrivera/civictransit',
        bullets: [
          'Developed an offline-capable transit schedule viewer used by 1,200+ daily commuters.',
        ],
      },
    ],
    certifications: [
      {
        id: 'cert-1',
        name: 'AWS Certified Developer – Associate',
        issuer: 'Amazon Web Services',
        date: 'Oct 2024',
        credentialId: 'AWS-DVA-48210',
      },
    ],
    skills: [
      {
        id: 'skill-1',
        category: 'Languages & Frameworks',
        items: 'TypeScript, JavaScript, React, Node.js, Python, SQL',
      },
      {
        id: 'skill-2',
        category: 'Tools & Infrastructure',
        items: 'Git, Docker, PostgreSQL, AWS, Vitest, GitHub Actions',
      },
      {
        id: 'skill-3',
        category: 'Languages',
        items: 'English (Native), Spanish (Professional Working Proficiency)',
      },
    ],
    visibility: {
      summary: false,
      education: true,
      experience: true,
      projects: true,
      certifications: true,
      skills: true,
    },
  };
}
