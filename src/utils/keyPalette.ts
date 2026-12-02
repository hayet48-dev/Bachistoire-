export interface KeyColorStyle {
  fill: string;
  stroke: string;
  text: string;
  swatchBg: string;
}

export const KEY_ITEM_PALETTE: KeyColorStyle[] = [
  { fill: '#93C5FD', stroke: '#1D4ED8', text: '#1D4ED8', swatchBg: '#2563EB' },
  { fill: '#6EE7B7', stroke: '#047857', text: '#047857', swatchBg: '#059669' },
  { fill: '#FCD34D', stroke: '#B45309', text: '#B45309', swatchBg: '#D97706' },
  { fill: '#FDA4AF', stroke: '#BE123C', text: '#BE123C', swatchBg: '#E11D48' },
  { fill: '#C4B5FD', stroke: '#6D28D9', text: '#6D28D9', swatchBg: '#7C3AED' },
  { fill: '#67E8F9', stroke: '#0E7490', text: '#0E7490', swatchBg: '#0891B2' },
  { fill: '#FDBA74', stroke: '#C2410C', text: '#C2410C', swatchBg: '#EA580C' },
  { fill: '#F9A8D4', stroke: '#BE185D', text: '#BE185D', swatchBg: '#DB2777' },
  { fill: '#BEF264', stroke: '#4D7C0F', text: '#3F6212', swatchBg: '#65A30D' },
  { fill: '#A5B4FC', stroke: '#4338CA', text: '#3730A3', swatchBg: '#4F46E5' },
  { fill: '#5EEAD4', stroke: '#0F766E', text: '#115E59', swatchBg: '#0D9488' },
  { fill: '#F0ABFC', stroke: '#A21CAF', text: '#86198F', swatchBg: '#C026D3' },
  { fill: '#FCA5A5', stroke: '#B91C1C', text: '#991B1B', swatchBg: '#DC2626' },
  { fill: '#7DD3FC', stroke: '#0369A1', text: '#075985', swatchBg: '#0284C7' },
  { fill: '#FDE047', stroke: '#A16207', text: '#854D0E', swatchBg: '#CA8A04' },
  { fill: '#D8B4FE', stroke: '#7E22CE', text: '#6B21A8', swatchBg: '#9333EA' },
  { fill: '#86EFAC', stroke: '#15803D', text: '#166534', swatchBg: '#16A34A' },
  { fill: '#FBBF24', stroke: '#9A3412', text: '#9A3412', swatchBg: '#B45309' },
];

export function getKeyColorForIndex(index: number): KeyColorStyle {
  return KEY_ITEM_PALETTE[index % KEY_ITEM_PALETTE.length];
}
