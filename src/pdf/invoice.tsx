import { Document, Font, Page, StyleSheet, Text, View, pdf } from '@react-pdf/renderer';
import type { InvoiceDoc } from '../domain/rules';
import inter400 from './fonts/Inter-400.ttf?url';
import inter600 from './fonts/Inter-600.ttf?url';
import ext400 from './fonts/InterExt-400.ttf?url';
import ext600 from './fonts/InterExt-600.ttf?url';
import manrope700 from './fonts/Manrope-700.ttf?url';

Font.register({ family: 'Inter', fonts: [{ src: inter400, fontWeight: 400 }, { src: inter600, fontWeight: 600 }] });
// The rupee sign and accented letters live in Inter's extended file.
Font.register({ family: 'InterExt', fonts: [{ src: ext400, fontWeight: 400 }, { src: ext600, fontWeight: 600 }] });
Font.register({ family: 'Manrope', src: manrope700, fontWeight: 700 });
Font.registerHyphenationCallback(word => [word]);

const INK = '#17233F', SLATE = '#55627A', LINE = '#E4E9F1', TEXT = ['Inter', 'InterExt'], HEAD = ['Manrope', 'InterExt'];
const s = StyleSheet.create({
  page: { padding: 48, fontFamily: TEXT, fontSize: 10, lineHeight: 1.5, color: INK }, row: { flexDirection: 'row', justifyContent: 'space-between' }, head: { fontFamily: HEAD, fontWeight: 700, fontSize: 16, lineHeight: 1.35 }, muted: { color: SLATE }, bold: { fontWeight: 600 },
  facts: { flexDirection: 'row', gap: 14, marginTop: 28, marginBottom: 22 }, lines: { borderTopWidth: 1.2, borderTopColor: INK }, line: { flexDirection: 'row', gap: 14, paddingVertical: 10, borderBottomWidth: 0.8, borderBottomColor: LINE }, pair: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: 7 },
  foot: { marginTop: 26, paddingTop: 13, borderTopWidth: 0.8, borderTopColor: LINE },
});
const Pair = ({ label, value }: { label: string; value: string }) => <View style={s.pair}><Text style={s.muted}>{label}</Text><Text>{value}</Text></View>;
const Fact = ({ label, value, sub, grow }: { label: string; value: string; sub?: string; grow: number }) => <View style={{ flexGrow: grow, flexBasis: 0 }}><Text style={s.muted}>{label}</Text><Text style={s.bold}>{value}</Text>{!!sub && <Text>{sub}</Text>}</View>;

function Paper({ x }: { x: InvoiceDoc }) {
  return (
    <Document title={`Invoice ${x.id}`} author={x.workspace} language="en-GB">
      <Page size="A4" style={s.page}>
        <View style={s.row}>
          <View style={{ maxWidth: '68%' }}><Text style={s.head}>{x.workspace}</Text>{!!x.address && <Text style={s.muted}>{x.address}</Text>}{x.hasGstin && <Text style={s.muted}>GSTIN {x.gstin}</Text>}</View>
          <View style={{ alignItems: 'flex-end' }}><Text style={s.head}>Invoice</Text><Text style={s.muted}>{x.id}</Text></View>
        </View>
        <View style={s.facts}><Fact label="Billed to" value={x.who} sub={x.email} grow={1.7} /><Fact label="Issued" value={x.issued} grow={1} /><Fact label="Due" value={x.due} grow={1} /></View>
        <View style={s.lines}>{x.rows.map((r, i) => (
          <View key={i} style={s.line} wrap={false}>
            <View style={{ flexGrow: 1, flexBasis: 0 }}><Text style={s.bold}>{r.title}</Text>{!!r.detail && <Text style={s.muted}>{r.detail}</Text>}</View>
            <Text style={s.muted}>{r.qty}</Text><View style={{ width: 84, alignItems: 'flex-end' }}><Text style={s.bold}>{r.amount}</Text></View>
          </View>))}</View>
        {x.hasTax && <><Pair label="Subtotal" value={x.subtotal} /><Pair label={x.gstLabel} value={x.gst} /></>}
        {x.part && <><Pair label="Invoice total" value={x.total} /><Pair label="Paid so far" value={x.received} /></>}
        <View style={[s.row, { alignItems: 'center', paddingTop: 14 }]} wrap={false}><Text style={[s.bold, { fontSize: 12 }]}>{x.paid ? 'Paid in full' : x.leftLabel}</Text><Text style={[s.head, { fontSize: 19 }]}>{x.big}</Text></View>
        <View style={s.foot} wrap={false}>
          <Text style={s.muted}>{x.terms}</Text>
          {x.hasBank && <><Text style={{ marginTop: 6 }}>{[x.accountName, x.bank].filter(Boolean).join(', ')}</Text><Text>Account {x.accountNumber}{x.ifsc ? `, IFSC ${x.ifsc}` : ''}</Text></>}
          {x.hasUpi && <Text>UPI {x.upi}</Text>}
        </View>
      </Page>
    </Document>
  );
}
export const invoicePdf = (x: InvoiceDoc): Promise<Blob> => pdf(<Paper x={x} />).toBlob();
