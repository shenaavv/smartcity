// Palet diambil dari mockup Figma SmartWaste (mockup_smartcity.pdf).
export const C = {
  paper: '#F2F6F3',
  ink: '#0F172A',
  muted: '#566476',
  sub: '#64748B',
  faint: '#94A3B8',
  line: '#E2E8F0',
  white: '#FFFFFF',
  green: '#16A34A',
  greenDark: '#15803D',
  greenDeep: '#14532D',
  greenSoft: '#DCFCE7',
  red: '#DC2626',
  redSoft: '#FEE2E2',
  amber: '#F59E0B',
  amberSoft: '#FEF3C7',
  amberInk: '#B45309',
  blue: '#2563EB',
  blueSoft: '#DBEAFE',
  lake: '#A9D3EA',
  lakeEdge: '#5E9EC6',
  lakeInk: '#2B6A94',
  ground: '#E4EDE2',
  park: '#CFE4C8',
  building: '#D5DED7',
  slate: '#F8FAFC',
};

export const FONT = "Jakarta, 'Noto Color Emoji', sans-serif";

// Ambang status: aman < 55%, waspada 55–79%, hampir penuh >= 80%.
export const statusColor = (p) => (p >= 80 ? C.red : p >= 55 ? C.amber : C.green);
export const statusSoft = (p) => (p >= 80 ? C.redSoft : p >= 55 ? C.amberSoft : C.greenSoft);
export const statusInk = (p) => (p >= 80 ? '#B91C1C' : p >= 55 ? C.amberInk : C.greenDark);
export const statusLabel = (p) => (p >= 80 ? 'Hampir penuh' : p >= 55 ? 'Setengah terisi' : 'Masih lega');

// Data simulasi: tiga unit prototipe (batasan proposal) di sekitar Danau Infinits ITS.
export const BINS = [
  {id: 'A', name: 'Tempat Sampah A', place: 'Tepi utara Danau Infinits', dist: '60 m', fill: 85},
  {id: 'B', name: 'Tempat Sampah B', place: 'Tepi timur Danau Infinits', dist: '140 m', fill: 62},
  {id: 'C', name: 'Tempat Sampah C', place: 'Tepi selatan Danau Infinits', dist: '210 m', fill: 24},
];
