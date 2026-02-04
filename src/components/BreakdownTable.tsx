import { ConstructionCostResult, ConstructionCostInput } from '../logic/constructionCostCalculations';
interface Props { result: ConstructionCostResult; inputs: ConstructionCostInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const typeLabels: Record<string, string> = { commercial: 'Commercial', residential: 'Residential' };
    const sqftLabels: Record<string, string> = { small: '~1,500 sq ft', medium: '~3,500 sq ft', large: '~8,000 sq ft', very_large: '~20,000 sq ft' };
    const matLabels: Record<string, string> = { economy: 'Economy', standard: 'Standard', premium: 'Premium' };
    const labLabels: Record<string, string> = { low: 'Low Cost Area', average: 'Average Area', high: 'High Cost Area' };
    const timeLabels: Record<string, string> = { short: 'Expedited', standard: 'Standard', extended: 'Extended' };
    const permLabels: Record<string, string> = { simple: 'Simple', standard: 'Standard', complex: 'Complex' };
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Project Type</td><td style={{ textAlign: 'right' }}>{typeLabels[inputs.projectType]}</td></tr>
        <tr><td>Square Footage</td><td style={{ textAlign: 'right' }}>{sqftLabels[inputs.squareFootage]}</td></tr>
        <tr><td>Material Tier</td><td style={{ textAlign: 'right' }}>{matLabels[inputs.materialCostTier]}</td></tr>
        <tr><td>Labor Tier</td><td style={{ textAlign: 'right' }}>{labLabels[inputs.laborCostTier]}</td></tr>
        <tr><td>Timeline</td><td style={{ textAlign: 'right' }}>{timeLabels[inputs.timelineLength]}</td></tr>
        <tr><td>Permit Complexity</td><td style={{ textAlign: 'right' }}>{permLabels[inputs.permitComplexity]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Material Cost Range</td><td style={{ textAlign: 'right' }}>{fmt(result.materialCostLow)} – {fmt(result.materialCostHigh)}</td></tr>
        <tr><td>Labor Cost Range</td><td style={{ textAlign: 'right' }}>{fmt(result.laborCostLow)} – {fmt(result.laborCostHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Cost Range</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}
