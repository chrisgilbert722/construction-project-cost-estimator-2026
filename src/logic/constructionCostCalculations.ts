export interface ConstructionCostInput {
    projectType: 'commercial' | 'residential';
    squareFootage: 'small' | 'medium' | 'large' | 'very_large';
    materialCostTier: 'economy' | 'standard' | 'premium';
    laborCostTier: 'low' | 'average' | 'high';
    timelineLength: 'short' | 'standard' | 'extended';
    permitComplexity: 'simple' | 'standard' | 'complex';
}

export interface ConstructionCostResult {
    totalCostLow: number;
    totalCostHigh: number;
    materialCostLow: number;
    materialCostHigh: number;
    laborCostLow: number;
    laborCostHigh: number;
    avgTotalCost: number;
}

export function calculateConstructionCost(input: ConstructionCostInput): ConstructionCostResult {
    const typeAdj: Record<string, number> = { commercial: 1.25, residential: 1.0 };
    const sqftMap: Record<string, number> = { small: 1500, medium: 3500, large: 8000, very_large: 20000 };
    const matCostPerSqft: Record<string, [number, number]> = { economy: [50, 80], standard: [90, 140], premium: [160, 250] };
    const laborCostPerSqft: Record<string, [number, number]> = { low: [40, 60], average: [65, 100], high: [110, 170] };
    const timelineAdj: Record<string, number> = { short: 1.15, standard: 1.0, extended: 0.95 };
    const permitMap: Record<string, [number, number]> = { simple: [2000, 8000], standard: [10000, 30000], complex: [35000, 80000] };

    const adj = typeAdj[input.projectType] ?? 1.0;
    const sqft = sqftMap[input.squareFootage] ?? 3500;
    const [matLow, matHigh] = matCostPerSqft[input.materialCostTier] ?? [90, 140];
    const [labLow, labHigh] = laborCostPerSqft[input.laborCostTier] ?? [65, 100];
    const timeAdj = timelineAdj[input.timelineLength] ?? 1.0;
    const [permLow, permHigh] = permitMap[input.permitComplexity] ?? [10000, 30000];

    const materialCostLow = Math.round(sqft * matLow * adj * timeAdj);
    const materialCostHigh = Math.round(sqft * matHigh * adj * timeAdj);

    const laborCostLow = Math.round(sqft * labLow * adj * timeAdj);
    const laborCostHigh = Math.round(sqft * labHigh * adj * timeAdj);

    const totalCostLow = materialCostLow + laborCostLow + permLow;
    const totalCostHigh = materialCostHigh + laborCostHigh + permHigh;

    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return { totalCostLow, totalCostHigh, materialCostLow, materialCostHigh, laborCostLow, laborCostHigh, avgTotalCost };
}
