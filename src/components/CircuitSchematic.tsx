import type { CircuitType } from '@/data/types';
import { EE_SCHEMATICS, type SchematicRenderer } from './schematics/eeSchematics';
import { PC_SCHEMATICS } from './schematics/pcSchematics';
import { LAPTOP_SCHEMATICS } from './schematics/laptopSchematics';
import { INDUSTRIAL_SCHEMATICS } from './schematics/industrialSchematics';

interface CircuitSchematicProps {
  type: CircuitType;
  sliderVal: number;
}

const SCHEMATIC_REGISTRY: Record<CircuitType, SchematicRenderer> = {
  ...EE_SCHEMATICS,
  ...PC_SCHEMATICS,
  ...LAPTOP_SCHEMATICS,
  ...INDUSTRIAL_SCHEMATICS,
};

export function CircuitSchematic({ type, sliderVal }: CircuitSchematicProps) {
  const glow = sliderVal > 60 ? '#10b981' : '#38bdf8';
  const renderFn = SCHEMATIC_REGISTRY[type];

  return (
    <div className="flex min-h-[195px] items-center justify-center rounded-xl border border-border bg-[#060b16] p-3">
      {renderFn(sliderVal, glow)}
    </div>
  );
}
