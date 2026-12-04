import type { ReactElement } from 'react';
import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  type DocumentProps,
} from '@react-pdf/renderer';
import { PDF_LABELS } from '../constants/i18n';
import type { CvData, CvFontFamily } from '../types/cv';
import {
  cleanBullets,
  formatContactItems,
  formatDateRange,
} from '../utils/cvFormatting';

interface HarvardCvDocumentProps {
  data: CvData;
}

function getFontVariants(fontFamily: CvFontFamily) {
  if (fontFamily === 'Helvetica') {
    return {
      regular: 'Helvetica',
      bold: 'Helvetica-Bold',
      italic: 'Helvetica-Oblique',
    };
  }
  return {
    regular: 'Times-Roman',
    bold: 'Times-Bold',
    italic: 'Times-Italic',
  };
}

function createStyles(fontFamily: CvFontFamily) {
  const fonts = getFontVariants(fontFamily);

  return StyleSheet.create({
    page: {
      fontFamily: fonts.regular,
      fontSize: 10,
      lineHeight: 1.32,
      color: '#111111',
      paddingTop: 38,
      paddingBottom: 38,
      paddingHorizontal: 44,
      backgroundColor: '#FFFFFF',
    },
    header: {
      alignItems: 'center',
      marginBottom: 8,
    },
    name: {
      fontFamily: fonts.bold,
      fontSize: 17,
      lineHeight: 1.18,
      marginBottom: 4,
      textAlign: 'center',
    },
    contactLine: {
      fontSize: 9.5,
      textAlign: 'center',
      color: '#222222',
    },
    section: {
      marginTop: 9,
    },
    sectionHeading: {
      fontFamily: fonts.bold,
      fontSize: 10.5,
      letterSpacing: 0.6,
      borderBottomWidth: 1,
      borderBottomColor: '#111111',
      paddingBottom: 2,
      marginBottom: 5,
    },
    summaryText: {
      fontSize: 9.8,
      lineHeight: 1.35,
    },
    entry: {
      marginBottom: 6,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 12,
    },
    entryTitle: {
      fontFamily: fonts.bold,
      fontSize: 10,
      flexShrink: 1,
    },
    entryRight: {
      fontSize: 9.8,
      textAlign: 'right',
      flexShrink: 0,
    },
    entrySubtitle: {
      fontFamily: fonts.italic,
      fontSize: 9.8,
      flexShrink: 1,
    },
    entryDate: {
      fontFamily: fonts.italic,
      fontSize: 9.5,
      textAlign: 'right',
      flexShrink: 0,
    },
    metaLine: {
      fontSize: 9.5,
      marginTop: 1.5,
    },
    metaLabel: {
      fontFamily: fonts.bold,
    },
    bulletList: {
      marginTop: 2.5,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 1.5,
      paddingLeft: 6,
    },
    bulletMark: {
      width: 10,
      fontSize: 9.8,
    },
    bulletText: {
      flex: 1,
      fontSize: 9.8,
      lineHeight: 1.32,
    },
    compactEntry: {
      marginBottom: 3,
    },
    inlineLabel: {
      fontFamily: fonts.bold,
    },
  });
}

type CvStyles = ReturnType<typeof createStyles>;

function BulletList({
  bullets,
  styles,
}: {
  bullets: string[];
  styles: CvStyles;
}) {
  const cleaned = cleanBullets(bullets);
  if (cleaned.length === 0) {
    return null;
  }
  return (
    <View style={styles.bulletList}>
      {cleaned.map((bullet, idx) => (
        <View key={idx} style={styles.bulletRow}>
          <Text style={styles.bulletMark}>•</Text>
          <Text style={styles.bulletText}>{bullet}</Text>
        </View>
      ))}
    </View>
  );
}

export function createHarvardCvDocument(
  data: CvData
): ReactElement<DocumentProps> {
  const labels = PDF_LABELS[data.language];
  const styles = createStyles(data.fontFamily);
  const contactItems = formatContactItems(data.personal);

  const visibleEducation = data.visibility.education
    ? data.education.filter((e) => e.institution.trim() || e.degree.trim())
    : [];
  const visibleExperience = data.visibility.experience
    ? data.experience.filter((e) => e.organization.trim() || e.role.trim())
    : [];
  const visibleProjects = data.visibility.projects
    ? data.projects.filter((p) => p.name.trim() || p.roleOrStack.trim())
    : [];
  const visibleCertifications = data.visibility.certifications
    ? data.certifications.filter((c) => c.name.trim() || c.issuer.trim())
    : [];
  const visibleSkills = data.visibility.skills
    ? data.skills.filter((s) => s.category.trim() || s.items.trim())
    : [];
  const showSummary =
    data.visibility.summary && data.personal.summary.trim().length > 0;

  return (
    <Document
      title={data.personal.fullName.trim() || 'Harvard CV'}
      author={data.personal.fullName.trim() || undefined}
      creator="Harvard CV Builder"
    >
      <Page size={data.pageFormat} style={styles.page}>
        <View style={styles.header}>
          {data.personal.fullName.trim() ? (
            <Text style={styles.name}>{data.personal.fullName.trim()}</Text>
          ) : null}
          {contactItems.length > 0 ? (
            <Text style={styles.contactLine}>{contactItems.join('  |  ')}</Text>
          ) : null}
        </View>

        {showSummary ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{labels.summary}</Text>
            <Text style={styles.summaryText}>{data.personal.summary.trim()}</Text>
          </View>
        ) : null}

        {visibleEducation.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{labels.education}</Text>
            {visibleEducation.map((edu) => {
              const dateRange = formatDateRange(edu.startDate, edu.endDate);
              return (
                <View key={edu.id} style={styles.entry} wrap={false}>
                  <View style={styles.row}>
                    <Text style={styles.entryTitle}>{edu.institution.trim()}</Text>
                    {edu.location.trim() ? (
                      <Text style={styles.entryRight}>{edu.location.trim()}</Text>
                    ) : null}
                  </View>
                  {edu.degree.trim() || dateRange ? (
                    <View style={styles.row}>
                      <Text style={styles.entrySubtitle}>{edu.degree.trim()}</Text>
                      {dateRange ? (
                        <Text style={styles.entryDate}>{dateRange}</Text>
                      ) : null}
                    </View>
                  ) : null}
                  {edu.gpa.trim() ? (
                    <Text style={styles.metaLine}>
                      <Text style={styles.metaLabel}>{labels.gpaPrefix}: </Text>
                      {edu.gpa.trim()}
                    </Text>
                  ) : null}
                  {edu.coursework.trim() ? (
                    <Text style={styles.metaLine}>
                      <Text style={styles.metaLabel}>{labels.courseworkPrefix}: </Text>
                      {edu.coursework.trim()}
                    </Text>
                  ) : null}
                  <BulletList bullets={edu.bullets} styles={styles} />
                </View>
              );
            })}
          </View>
        ) : null}

        {visibleExperience.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{labels.experience}</Text>
            {visibleExperience.map((exp) => {
              const dateRange = formatDateRange(exp.startDate, exp.endDate);
              return (
                <View key={exp.id} style={styles.entry}>
                  <View style={styles.row}>
                    <Text style={styles.entryTitle}>{exp.organization.trim()}</Text>
                    {exp.location.trim() ? (
                      <Text style={styles.entryRight}>{exp.location.trim()}</Text>
                    ) : null}
                  </View>
                  {exp.role.trim() || dateRange ? (
                    <View style={styles.row}>
                      <Text style={styles.entrySubtitle}>{exp.role.trim()}</Text>
                      {dateRange ? (
                        <Text style={styles.entryDate}>{dateRange}</Text>
                      ) : null}
                    </View>
                  ) : null}
                  <BulletList bullets={exp.bullets} styles={styles} />
                </View>
              );
            })}
          </View>
        ) : null}

        {visibleProjects.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{labels.projects}</Text>
            {visibleProjects.map((proj) => (
              <View key={proj.id} style={styles.entry}>
                <View style={styles.row}>
                  <Text style={styles.entryTitle}>
                    {proj.name.trim()}
                    {proj.link.trim() ? ` (${proj.link.trim()})` : ''}
                  </Text>
                  {proj.date.trim() ? (
                    <Text style={styles.entryRight}>{proj.date.trim()}</Text>
                  ) : null}
                </View>
                {proj.roleOrStack.trim() ? (
                  <Text style={styles.entrySubtitle}>{proj.roleOrStack.trim()}</Text>
                ) : null}
                <BulletList bullets={proj.bullets} styles={styles} />
              </View>
            ))}
          </View>
        ) : null}

        {visibleCertifications.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{labels.certifications}</Text>
            {visibleCertifications.map((cert) => (
              <View key={cert.id} style={styles.compactEntry}>
                <View style={styles.row}>
                  <Text style={{ fontSize: 9.8, flexShrink: 1 }}>
                    <Text style={styles.inlineLabel}>{cert.name.trim()}</Text>
                    {cert.issuer.trim() ? ` — ${cert.issuer.trim()}` : ''}
                    {cert.credentialId.trim()
                      ? ` (${labels.credentialPrefix}: ${cert.credentialId.trim()})`
                      : ''}
                  </Text>
                  {cert.date.trim() ? (
                    <Text style={styles.entryRight}>{cert.date.trim()}</Text>
                  ) : null}
                </View>
              </View>
            ))}
          </View>
        ) : null}

        {visibleSkills.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionHeading}>{labels.skills}</Text>
            {visibleSkills.map((skill) => (
              <View key={skill.id} style={styles.compactEntry}>
                <Text style={{ fontSize: 9.8, lineHeight: 1.32 }}>
                  {skill.category.trim() ? (
                    <Text style={styles.inlineLabel}>{skill.category.trim()}: </Text>
                  ) : null}
                  {skill.items.trim()}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}

export function HarvardCvDocument({ data }: HarvardCvDocumentProps) {
  return createHarvardCvDocument(data);
}
