import { ConstructionCostInput } from '../logic/constructionCostCalculations';
interface Props { inputs: ConstructionCostInput; setInputs: (i: ConstructionCostInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const set = <K extends keyof ConstructionCostInput>(key: K, value: ConstructionCostInput[K]) => setInputs({ ...inputs, [key]: value });
    return (<div className="card"><div className="input-grid">
        <div className="input-group"><label>Project Type</label><select value={inputs.projectType} onChange={e => set('projectType', e.target.value as ConstructionCostInput['projectType'])}><option value="commercial">Commercial</option><option value="residential">Residential</option></select></div>
        <div className="input-group"><label>Square Footage</label><select value={inputs.squareFootage} onChange={e => set('squareFootage', e.target.value as ConstructionCostInput['squareFootage'])}><option value="small">Small (~1,500 sq ft)</option><option value="medium">Medium (~3,500 sq ft)</option><option value="large">Large (~8,000 sq ft)</option><option value="very_large">Very Large (~20,000 sq ft)</option></select></div>
        <div className="input-group"><label>Material Cost Tier</label><select value={inputs.materialCostTier} onChange={e => set('materialCostTier', e.target.value as ConstructionCostInput['materialCostTier'])}><option value="economy">Economy</option><option value="standard">Standard</option><option value="premium">Premium</option></select></div>
        <div className="input-group"><label>Labor Cost Tier</label><select value={inputs.laborCostTier} onChange={e => set('laborCostTier', e.target.value as ConstructionCostInput['laborCostTier'])}><option value="low">Low Cost Area</option><option value="average">Average Cost Area</option><option value="high">High Cost Area</option></select></div>
        <div className="input-group"><label>Timeline Length</label><select value={inputs.timelineLength} onChange={e => set('timelineLength', e.target.value as ConstructionCostInput['timelineLength'])}><option value="short">Expedited</option><option value="standard">Standard</option><option value="extended">Extended</option></select></div>
        <div className="input-group"><label>Permit Complexity</label><select value={inputs.permitComplexity} onChange={e => set('permitComplexity', e.target.value as ConstructionCostInput['permitComplexity'])}><option value="simple">Simple</option><option value="standard">Standard</option><option value="complex">Complex</option></select></div>
    </div></div>);
}
