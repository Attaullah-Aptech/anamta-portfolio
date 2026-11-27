import { Document, Link, Page, StyleSheet, Text, View, pdf } from '@react-pdf/renderer';
import { buildResume, type ResumeEntry, type ResumeSection } from './model';

/**
 * ATS-friendly PDF: single column, real (selectable) text, standard fonts,
 * plain section headings, no tables, graphics or skill bars.
 * Uses built-in Helvetica so no font files are needed and parsers read it cleanly.
 */

const INK = '#1a1a1a';
const MUTED = '#4a4a4a';
const RULE = '#9c7d42';

const s = StyleSheet.create({
  page: { paddingVertical: 40, paddingHorizontal: 46, fontFamily: 'Helvetica', fontSize: 10, color: INK, lineHeight: 1.4 },
  name: { fontFamily: 'Helvetica-Bold', fontSize: 22, lineHeight: 1.2, letterSpacing: 0.4 },
  title: { fontSize: 11.5, lineHeight: 1.3, color: MUTED, marginTop: 4 },
  contacts: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 7, fontSize: 9.5, color: MUTED },
  contact: { marginRight: 4 },
  link: { color: INK, textDecoration: 'none' },
  sep: { marginRight: 4, color: '#999' },
  section: { marginTop: 14 },
  sectionTitle: { fontFamily: 'Helvetica-Bold', fontSize: 10.5, letterSpacing: 1.2, textTransform: 'uppercase', paddingBottom: 3, borderBottomWidth: 0.8, borderBottomColor: RULE, marginBottom: 6 },
  entry: { marginBottom: 7 },
  entryHead: { flexDirection: 'row', justifyContent: 'space-between' },
  entryTitle: { fontFamily: 'Helvetica-Bold', fontSize: 10.5, flex: 1, paddingRight: 8 },
  entryDate: { fontSize: 9.5, color: MUTED },
  entrySub: { fontFamily: 'Helvetica-Oblique', color: MUTED, fontSize: 9.5, marginTop: 1 },
  bullet: { flexDirection: 'row', marginTop: 2 },
  bulletDot: { width: 10 },
  bulletText: { flex: 1 },
  skillRow: { flexDirection: 'row', marginBottom: 2.5 },
  skillCat: { fontFamily: 'Helvetica-Bold', width: 150 },
  skillItems: { flex: 1 },
});

function Entry({ e }: { e: ResumeEntry }) {
  return (
    <View style={s.entry} wrap={false}>
      <View style={s.entryHead}>
        <Text style={s.entryTitle}>{e.heading}</Text>
        {e.date ? <Text style={s.entryDate}>{e.date}</Text> : null}
      </View>
      {e.sub ? <Text style={s.entrySub}>{e.sub}</Text> : null}
      {e.bullets.map((b, i) => (
        <View key={i} style={s.bullet}>
          <Text style={s.bulletDot}>•</Text>
          <Text style={s.bulletText}>{b}</Text>
        </View>
      ))}
    </View>
  );
}

function Section({ sec }: { sec: ResumeSection }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle} minPresenceAhead={40}>
        {sec.title}
      </Text>
      {sec.kind === 'text' && <Text>{sec.text}</Text>}
      {sec.kind === 'skills' &&
        sec.skills?.map((k) => (
          <View key={k.category} style={s.skillRow}>
            <Text style={s.skillCat}>{k.category}:</Text>
            <Text style={s.skillItems}>{k.items}</Text>
          </View>
        ))}
      {sec.kind === 'entries' && sec.entries?.map((e, i) => <Entry key={i} e={e} />)}
      {sec.kind === 'list' &&
        sec.list?.map((item, i) => (
          <View key={i} style={s.bullet}>
            <Text style={s.bulletDot}>•</Text>
            <Text style={s.bulletText}>{item}</Text>
          </View>
        ))}
    </View>
  );
}

function ResumeDocument() {
  const r = buildResume();
  return (
    <Document title={`${r.name} — Resume`} author={r.name} subject={r.title} creator="Portfolio resume generator" language="en">
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{r.name}</Text>
        <Text style={s.title}>{r.title}</Text>
        <View style={s.contacts}>
          {r.contacts.map((c, i) => (
            <View key={c.label} style={{ flexDirection: 'row' }}>
              {i > 0 && <Text style={s.sep}>|</Text>}
              <Text style={s.contact}>
                {c.href ? (
                  <Link src={c.href} style={s.link}>
                    {c.text}
                  </Link>
                ) : (
                  c.text
                )}
              </Text>
            </View>
          ))}
        </View>
        {r.sections.map((sec) => (
          <Section key={sec.title} sec={sec} />
        ))}
      </Page>
    </Document>
  );
}

export function renderResumeBlob(): Promise<Blob> {
  return pdf(<ResumeDocument />).toBlob();
}
