import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { UiLabels } from '../constants/i18n';
import type {
  CertificationEntry,
  CvData,
  EducationEntry,
  ExperienceEntry,
  ProjectEntry,
  SectionVisibility,
  SkillGroup,
} from '../types/cv';
import { createId, reorderItem } from '../utils/cvFormatting';
import { BulletListEditor } from './BulletListEditor';
import { EntryControls } from './EntryControls';
import { SectionCard } from './SectionCard';

interface CvFormEditorProps {
  data: CvData;
  labels: UiLabels;
  onChange: (next: CvData) => void;
}

type SectionKey =
  | 'personal'
  | 'education'
  | 'experience'
  | 'projects'
  | 'certifications'
  | 'skills';

export function CvFormEditor({ data, labels, onChange }: CvFormEditorProps) {
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    personal: true,
    education: true,
    experience: true,
    projects: false,
    certifications: false,
    skills: true,
  });

  const toggleSection = (key: SectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const setVisibility = (key: keyof SectionVisibility, visible: boolean) => {
    onChange({
      ...data,
      visibility: { ...data.visibility, [key]: visible },
    });
  };

  const updatePersonal = (field: keyof CvData['personal'], value: string) => {
    onChange({
      ...data,
      personal: { ...data.personal, [field]: value },
    });
  };

  const updateListEntry = <T extends { id: string }>(
    listKey: 'education' | 'experience' | 'projects' | 'certifications' | 'skills',
    index: number,
    patch: Partial<T>
  ) => {
    const currentList = data[listKey] as unknown as T[];
    const nextList = currentList.map((item, i) =>
      i === index ? { ...item, ...patch } : item
    );
    onChange({ ...data, [listKey]: nextList });
  };

  const moveListEntry = <T,>(
    listKey: 'education' | 'experience' | 'projects' | 'certifications' | 'skills',
    index: number,
    direction: 'up' | 'down'
  ) => {
    const currentList = data[listKey] as unknown as T[];
    onChange({
      ...data,
      [listKey]: reorderItem(currentList, index, direction),
    });
  };

  const removeListEntry = <T,>(
    listKey: 'education' | 'experience' | 'projects' | 'certifications' | 'skills',
    index: number
  ) => {
    const currentList = data[listKey] as unknown as T[];
    onChange({
      ...data,
      [listKey]: currentList.filter((_, i) => i !== index),
    });
  };

  const addEducation = () => {
    const next: EducationEntry = {
      id: createId('edu'),
      institution: '',
      location: '',
      degree: '',
      startDate: '',
      endDate: '',
      gpa: '',
      coursework: '',
      bullets: [''],
    };
    onChange({ ...data, education: [...data.education, next] });
    setOpenSections((prev) => ({ ...prev, education: true }));
  };

  const addExperience = () => {
    const next: ExperienceEntry = {
      id: createId('exp'),
      organization: '',
      location: '',
      role: '',
      startDate: '',
      endDate: '',
      bullets: [''],
    };
    onChange({ ...data, experience: [...data.experience, next] });
    setOpenSections((prev) => ({ ...prev, experience: true }));
  };

  const addProject = () => {
    const next: ProjectEntry = {
      id: createId('proj'),
      name: '',
      roleOrStack: '',
      date: '',
      link: '',
      bullets: [''],
    };
    onChange({ ...data, projects: [...data.projects, next] });
    setOpenSections((prev) => ({ ...prev, projects: true }));
  };

  const addCertification = () => {
    const next: CertificationEntry = {
      id: createId('cert'),
      name: '',
      issuer: '',
      date: '',
      credentialId: '',
    };
    onChange({ ...data, certifications: [...data.certifications, next] });
    setOpenSections((prev) => ({ ...prev, certifications: true }));
  };

  const addSkillGroup = () => {
    const next: SkillGroup = {
      id: createId('skill'),
      category: '',
      items: '',
    };
    onChange({ ...data, skills: [...data.skills, next] });
    setOpenSections((prev) => ({ ...prev, skills: true }));
  };

  return (
    <div className="editor-stack">
      <div className="settings-bar">
        <div className="setting-group">
          <label className="field-label" htmlFor="cv-lang">
            {labels.languageLabel}
          </label>
          <select
            id="cv-lang"
            className="input"
            value={data.language}
            onChange={(event) =>
              onChange({
                ...data,
                language: event.target.value === 'es' ? 'es' : 'en',
              })
            }
          >
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>

        <div className="setting-group">
          <label className="field-label" htmlFor="cv-page-format">
            {labels.pageFormatLabel}
          </label>
          <select
            id="cv-page-format"
            className="input"
            value={data.pageFormat}
            onChange={(event) =>
              onChange({
                ...data,
                pageFormat: event.target.value === 'A4' ? 'A4' : 'LETTER',
              })
            }
          >
            <option value="LETTER">US Letter (8.5 × 11 in)</option>
            <option value="A4">A4 (210 × 297 mm)</option>
          </select>
        </div>

        <div className="setting-group">
          <label className="field-label" htmlFor="cv-font">
            {labels.fontLabel}
          </label>
          <select
            id="cv-font"
            className="input"
            value={data.fontFamily}
            onChange={(event) =>
              onChange({
                ...data,
                fontFamily:
                  event.target.value === 'Helvetica' ? 'Helvetica' : 'Times-Roman',
              })
            }
          >
            <option value="Times-Roman">{labels.fontSerif}</option>
            <option value="Helvetica">{labels.fontSans}</option>
          </select>
        </div>
      </div>

      <SectionCard
        title={labels.sections.personal}
        isOpen={openSections.personal}
        onToggleOpen={() => toggleSection('personal')}
      >
        <div className="grid-2">
          <label className="field">
            <span className="field-label">{labels.fields.fullName}</span>
            <input
              type="text"
              className="input"
              value={data.personal.fullName}
              onChange={(e) => updatePersonal('fullName', e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field-label">{labels.fields.location}</span>
            <input
              type="text"
              className="input"
              value={data.personal.location}
              onChange={(e) => updatePersonal('location', e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field-label">{labels.fields.phone}</span>
            <input
              type="text"
              className="input"
              value={data.personal.phone}
              onChange={(e) => updatePersonal('phone', e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field-label">{labels.fields.email}</span>
            <input
              type="email"
              className="input"
              value={data.personal.email}
              onChange={(e) => updatePersonal('email', e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field-label">{labels.fields.linkedin}</span>
            <input
              type="text"
              className="input"
              value={data.personal.linkedin}
              onChange={(e) => updatePersonal('linkedin', e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field-label">{labels.fields.website}</span>
            <input
              type="text"
              className="input"
              value={data.personal.website}
              onChange={(e) => updatePersonal('website', e.target.value)}
            />
          </label>
        </div>

        <div className="summary-box">
          <label className="visibility-toggle">
            <input
              type="checkbox"
              checked={data.visibility.summary}
              onChange={(e) => setVisibility('summary', e.target.checked)}
            />
            <span>{labels.fields.showSummary}</span>
          </label>
          {data.visibility.summary ? (
            <label className="field">
              <span className="field-label">{labels.fields.summary}</span>
              <textarea
                className="input textarea"
                rows={3}
                value={data.personal.summary}
                onChange={(e) => updatePersonal('summary', e.target.value)}
              />
            </label>
          ) : null}
        </div>
      </SectionCard>

      <SectionCard
        title={labels.sections.education}
        isOpen={openSections.education}
        onToggleOpen={() => toggleSection('education')}
        count={data.education.length}
        visible={data.visibility.education}
        onToggleVisible={(v) => setVisibility('education', v)}
        visibleLabel={labels.fields.showSection}
      >
        <div className="entries-list">
          {data.education.map((edu, index) => (
            <div key={edu.id} className="entry-card">
              <div className="entry-card-top">
                <span className="entry-index">#{index + 1}</span>
                <EntryControls
                  index={index}
                  total={data.education.length}
                  onMove={(dir) => moveListEntry('education', index, dir)}
                  onRemove={() => removeListEntry('education', index)}
                  moveUpLabel={labels.actions.moveUp}
                  moveDownLabel={labels.actions.moveDown}
                  removeLabel={labels.actions.remove}
                />
              </div>
              <div className="grid-2">
                <label className="field">
                  <span className="field-label">{labels.fields.institution}</span>
                  <input
                    type="text"
                    className="input"
                    value={edu.institution}
                    onChange={(e) =>
                      updateListEntry<EducationEntry>('education', index, {
                        institution: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.location}</span>
                  <input
                    type="text"
                    className="input"
                    value={edu.location}
                    onChange={(e) =>
                      updateListEntry<EducationEntry>('education', index, {
                        location: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.degree}</span>
                  <input
                    type="text"
                    className="input"
                    value={edu.degree}
                    onChange={(e) =>
                      updateListEntry<EducationEntry>('education', index, {
                        degree: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.gpa}</span>
                  <input
                    type="text"
                    className="input"
                    value={edu.gpa}
                    onChange={(e) =>
                      updateListEntry<EducationEntry>('education', index, {
                        gpa: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.startDate}</span>
                  <input
                    type="text"
                    className="input"
                    value={edu.startDate}
                    onChange={(e) =>
                      updateListEntry<EducationEntry>('education', index, {
                        startDate: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.endDate}</span>
                  <input
                    type="text"
                    className="input"
                    value={edu.endDate}
                    onChange={(e) =>
                      updateListEntry<EducationEntry>('education', index, {
                        endDate: e.target.value,
                      })
                    }
                  />
                </label>
              </div>
              <label className="field">
                <span className="field-label">{labels.fields.coursework}</span>
                <input
                  type="text"
                  className="input"
                  value={edu.coursework}
                  onChange={(e) =>
                    updateListEntry<EducationEntry>('education', index, {
                      coursework: e.target.value,
                    })
                  }
                />
              </label>
              <BulletListEditor
                label={labels.fields.bullets}
                placeholder={labels.fields.bulletPlaceholder}
                addLabel={labels.actions.addBullet}
                removeLabel={labels.actions.remove}
                bullets={edu.bullets}
                onChange={(bullets) =>
                  updateListEntry<EducationEntry>('education', index, { bullets })
                }
              />
            </div>
          ))}
        </div>
        <button type="button" className="btn-secondary btn-add" onClick={addEducation}>
          <Plus size={16} />
          <span>{labels.actions.addEducation}</span>
        </button>
      </SectionCard>

      <SectionCard
        title={labels.sections.experience}
        isOpen={openSections.experience}
        onToggleOpen={() => toggleSection('experience')}
        count={data.experience.length}
        visible={data.visibility.experience}
        onToggleVisible={(v) => setVisibility('experience', v)}
        visibleLabel={labels.fields.showSection}
      >
        <div className="entries-list">
          {data.experience.map((exp, index) => (
            <div key={exp.id} className="entry-card">
              <div className="entry-card-top">
                <span className="entry-index">#{index + 1}</span>
                <EntryControls
                  index={index}
                  total={data.experience.length}
                  onMove={(dir) => moveListEntry('experience', index, dir)}
                  onRemove={() => removeListEntry('experience', index)}
                  moveUpLabel={labels.actions.moveUp}
                  moveDownLabel={labels.actions.moveDown}
                  removeLabel={labels.actions.remove}
                />
              </div>
              <div className="grid-2">
                <label className="field">
                  <span className="field-label">{labels.fields.organization}</span>
                  <input
                    type="text"
                    className="input"
                    value={exp.organization}
                    onChange={(e) =>
                      updateListEntry<ExperienceEntry>('experience', index, {
                        organization: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.location}</span>
                  <input
                    type="text"
                    className="input"
                    value={exp.location}
                    onChange={(e) =>
                      updateListEntry<ExperienceEntry>('experience', index, {
                        location: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.role}</span>
                  <input
                    type="text"
                    className="input"
                    value={exp.role}
                    onChange={(e) =>
                      updateListEntry<ExperienceEntry>('experience', index, {
                        role: e.target.value,
                      })
                    }
                  />
                </label>
                <div className="grid-2-tight">
                  <label className="field">
                    <span className="field-label">{labels.fields.startDate}</span>
                    <input
                      type="text"
                      className="input"
                      value={exp.startDate}
                      onChange={(e) =>
                        updateListEntry<ExperienceEntry>('experience', index, {
                          startDate: e.target.value,
                        })
                      }
                    />
                  </label>
                  <label className="field">
                    <span className="field-label">{labels.fields.endDate}</span>
                    <input
                      type="text"
                      className="input"
                      value={exp.endDate}
                      onChange={(e) =>
                        updateListEntry<ExperienceEntry>('experience', index, {
                          endDate: e.target.value,
                        })
                      }
                    />
                  </label>
                </div>
              </div>
              <BulletListEditor
                label={labels.fields.bullets}
                placeholder={labels.fields.bulletPlaceholder}
                addLabel={labels.actions.addBullet}
                removeLabel={labels.actions.remove}
                bullets={exp.bullets}
                onChange={(bullets) =>
                  updateListEntry<ExperienceEntry>('experience', index, { bullets })
                }
              />
            </div>
          ))}
        </div>
        <button type="button" className="btn-secondary btn-add" onClick={addExperience}>
          <Plus size={16} />
          <span>{labels.actions.addExperience}</span>
        </button>
      </SectionCard>

      <SectionCard
        title={labels.sections.projects}
        isOpen={openSections.projects}
        onToggleOpen={() => toggleSection('projects')}
        count={data.projects.length}
        visible={data.visibility.projects}
        onToggleVisible={(v) => setVisibility('projects', v)}
        visibleLabel={labels.fields.showSection}
      >
        <div className="entries-list">
          {data.projects.map((proj, index) => (
            <div key={proj.id} className="entry-card">
              <div className="entry-card-top">
                <span className="entry-index">#{index + 1}</span>
                <EntryControls
                  index={index}
                  total={data.projects.length}
                  onMove={(dir) => moveListEntry('projects', index, dir)}
                  onRemove={() => removeListEntry('projects', index)}
                  moveUpLabel={labels.actions.moveUp}
                  moveDownLabel={labels.actions.moveDown}
                  removeLabel={labels.actions.remove}
                />
              </div>
              <div className="grid-2">
                <label className="field">
                  <span className="field-label">{labels.fields.projectName}</span>
                  <input
                    type="text"
                    className="input"
                    value={proj.name}
                    onChange={(e) =>
                      updateListEntry<ProjectEntry>('projects', index, {
                        name: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.date}</span>
                  <input
                    type="text"
                    className="input"
                    value={proj.date}
                    onChange={(e) =>
                      updateListEntry<ProjectEntry>('projects', index, {
                        date: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.roleOrStack}</span>
                  <input
                    type="text"
                    className="input"
                    value={proj.roleOrStack}
                    onChange={(e) =>
                      updateListEntry<ProjectEntry>('projects', index, {
                        roleOrStack: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.link}</span>
                  <input
                    type="text"
                    className="input"
                    value={proj.link}
                    onChange={(e) =>
                      updateListEntry<ProjectEntry>('projects', index, {
                        link: e.target.value,
                      })
                    }
                  />
                </label>
              </div>
              <BulletListEditor
                label={labels.fields.bullets}
                placeholder={labels.fields.bulletPlaceholder}
                addLabel={labels.actions.addBullet}
                removeLabel={labels.actions.remove}
                bullets={proj.bullets}
                onChange={(bullets) =>
                  updateListEntry<ProjectEntry>('projects', index, { bullets })
                }
              />
            </div>
          ))}
        </div>
        <button type="button" className="btn-secondary btn-add" onClick={addProject}>
          <Plus size={16} />
          <span>{labels.actions.addProject}</span>
        </button>
      </SectionCard>

      <SectionCard
        title={labels.sections.certifications}
        isOpen={openSections.certifications}
        onToggleOpen={() => toggleSection('certifications')}
        count={data.certifications.length}
        visible={data.visibility.certifications}
        onToggleVisible={(v) => setVisibility('certifications', v)}
        visibleLabel={labels.fields.showSection}
      >
        <div className="entries-list">
          {data.certifications.map((cert, index) => (
            <div key={cert.id} className="entry-card">
              <div className="entry-card-top">
                <span className="entry-index">#{index + 1}</span>
                <EntryControls
                  index={index}
                  total={data.certifications.length}
                  onMove={(dir) => moveListEntry('certifications', index, dir)}
                  onRemove={() => removeListEntry('certifications', index)}
                  moveUpLabel={labels.actions.moveUp}
                  moveDownLabel={labels.actions.moveDown}
                  removeLabel={labels.actions.remove}
                />
              </div>
              <div className="grid-2">
                <label className="field">
                  <span className="field-label">{labels.fields.certName}</span>
                  <input
                    type="text"
                    className="input"
                    value={cert.name}
                    onChange={(e) =>
                      updateListEntry<CertificationEntry>('certifications', index, {
                        name: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.issuer}</span>
                  <input
                    type="text"
                    className="input"
                    value={cert.issuer}
                    onChange={(e) =>
                      updateListEntry<CertificationEntry>('certifications', index, {
                        issuer: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.date}</span>
                  <input
                    type="text"
                    className="input"
                    value={cert.date}
                    onChange={(e) =>
                      updateListEntry<CertificationEntry>('certifications', index, {
                        date: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.credentialId}</span>
                  <input
                    type="text"
                    className="input"
                    value={cert.credentialId}
                    onChange={(e) =>
                      updateListEntry<CertificationEntry>('certifications', index, {
                        credentialId: e.target.value,
                      })
                    }
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="btn-secondary btn-add"
          onClick={addCertification}
        >
          <Plus size={16} />
          <span>{labels.actions.addCertification}</span>
        </button>
      </SectionCard>

      <SectionCard
        title={labels.sections.skills}
        isOpen={openSections.skills}
        onToggleOpen={() => toggleSection('skills')}
        count={data.skills.length}
        visible={data.visibility.skills}
        onToggleVisible={(v) => setVisibility('skills', v)}
        visibleLabel={labels.fields.showSection}
      >
        <div className="entries-list">
          {data.skills.map((skill, index) => (
            <div key={skill.id} className="entry-card">
              <div className="entry-card-top">
                <span className="entry-index">#{index + 1}</span>
                <EntryControls
                  index={index}
                  total={data.skills.length}
                  onMove={(dir) => moveListEntry('skills', index, dir)}
                  onRemove={() => removeListEntry('skills', index)}
                  moveUpLabel={labels.actions.moveUp}
                  moveDownLabel={labels.actions.moveDown}
                  removeLabel={labels.actions.remove}
                />
              </div>
              <div className="grid-2">
                <label className="field">
                  <span className="field-label">{labels.fields.skillCategory}</span>
                  <input
                    type="text"
                    className="input"
                    value={skill.category}
                    onChange={(e) =>
                      updateListEntry<SkillGroup>('skills', index, {
                        category: e.target.value,
                      })
                    }
                  />
                </label>
                <label className="field">
                  <span className="field-label">{labels.fields.skillItems}</span>
                  <input
                    type="text"
                    className="input"
                    value={skill.items}
                    onChange={(e) =>
                      updateListEntry<SkillGroup>('skills', index, {
                        items: e.target.value,
                      })
                    }
                  />
                </label>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="btn-secondary btn-add" onClick={addSkillGroup}>
          <Plus size={16} />
          <span>{labels.actions.addSkillGroup}</span>
        </button>
      </SectionCard>
    </div>
  );
}
