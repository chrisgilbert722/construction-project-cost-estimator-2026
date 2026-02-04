import { ConstructionCostResult } from '../logic/constructionCostCalculations';
interface Props { result: ConstructionCostResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Total Project Cost Range</h2>
        <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
        <div className="hero-label">Informational estimate only — not a contractor bid or guarantee</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.materialCostLow)} – {fmt(result.materialCostHigh)}</div><div className="stat-label">Material Cost</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.laborCostLow)} – {fmt(result.laborCostHigh)}</div><div className="stat-label">Labor Cost</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalCost)}</div><div className="stat-label">Avg Total Cost</div></div>
        </div></div>);
}
