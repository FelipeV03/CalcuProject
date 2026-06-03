import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { formatearMoneda } from './pricing';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 11,
    fontFamily: 'Helvetica',
    color: '#1a1a1a',
  },
  header: {
    marginBottom: 30,
    borderBottom: '2px solid #2563eb',
    paddingBottom: 15,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
    color: '#6b7280',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 10,
    color: '#1f2937',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 6,
    borderBottom: '1px solid #e5e7eb',
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottom: '2px solid #d1d5db',
    backgroundColor: '#f9fafb',
  },
  col1: { width: '40%', paddingRight: 8 },
  col2: { width: '20%', textAlign: 'center' },
  col3: { width: '20%', textAlign: 'center' },
  col4: { width: '20%', textAlign: 'right' },
  bold: { fontFamily: 'Helvetica-Bold' },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  infoLabel: {
    width: 120,
    fontFamily: 'Helvetica-Bold',
    color: '#6b7280',
  },
  infoValue: {
    flex: 1,
  },
  summaryBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f0f9ff',
    borderRadius: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingTop: 8,
    borderTop: '2px solid #2563eb',
  },
  totalLabel: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    color: '#2563eb',
  },
  totalValue: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    color: '#2563eb',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 9,
    color: '#9ca3af',
    borderTop: '1px solid #e5e7eb',
    paddingTop: 10,
  },
});

const complejidadLabels = { baja: 'Baja', media: 'Media', alta: 'Alta' };

export function CotizacionPDF({ proyecto, presupuesto }) {
  const fecha = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Cotizacion de Proyecto</Text>
          <Text style={styles.subtitle}>Fecha: {fecha}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Datos del Proyecto</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Proyecto:</Text>
            <Text style={styles.infoValue}>{proyecto.nombre || 'Sin nombre'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Cliente:</Text>
            <Text style={styles.infoValue}>{proyecto.cliente || 'Sin especificar'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Tipo:</Text>
            <Text style={styles.infoValue}>{proyecto.tipoProyecto || 'Sin especificar'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Tarifa por hora:</Text>
            <Text style={styles.infoValue}>{formatearMoneda(proyecto.tarifaPorHora)}/hr</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Desglose de Funcionalidades</Text>
          <View style={styles.headerRow}>
            <Text style={[styles.col1, styles.bold]}>Funcionalidad</Text>
            <Text style={[styles.col2, styles.bold]}>Complejidad</Text>
            <Text style={[styles.col3, styles.bold]}>Horas</Text>
            <Text style={[styles.col4, styles.bold]}>Subtotal</Text>
          </View>
          {presupuesto.desglose.map((item, i) => (
            <View style={styles.row} key={i}>
              <Text style={styles.col1}>{item.nombre}</Text>
              <Text style={styles.col2}>{complejidadLabels[item.complejidad] || item.complejidad}</Text>
              <Text style={styles.col3}>{item.horas}h</Text>
              <Text style={styles.col4}>{formatearMoneda(item.subtotal)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.summaryBox}>
          <View style={styles.summaryRow}>
            <Text>Total de horas:</Text>
            <Text style={styles.bold}>{presupuesto.totalHoras}h</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Subtotal:</Text>
            <Text>{formatearMoneda(presupuesto.subtotal)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text>Margen ({presupuesto.margenPorcentaje}%):</Text>
            <Text>{formatearMoneda(presupuesto.montoMargen)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalValue}>{formatearMoneda(presupuesto.total)}</Text>
          </View>
        </View>

        <Text style={styles.footer}>
          Cotizacion generada con Calculadora de Presupuestos
        </Text>
      </Page>
    </Document>
  );
}
