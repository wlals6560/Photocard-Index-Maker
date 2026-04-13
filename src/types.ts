export interface Photocard {
  id: string;
  artist: string;
  album: string;
  albumType: string;
  pcType: string;
  detail: string;
}

export type BinderType = 'A4_10' | 'A5_5';

export interface BinderConfig {
  id: BinderType;
  name: string;
  widthCm: number;
  heightCm: number;
  description: string;
  columns: number;
  rows: number;
}

export const BINDER_CONFIGS: Record<BinderType, BinderConfig> = {
  A4_10: {
    id: 'A4_10',
    name: '하이하바 A4 10포켓',
    widthCm: 5.9,
    heightCm: 2.7,
    description: 'A4 10포켓 바인더용 인덱스 (5.9 x 2.7 cm)',
    columns: 3,
    rows: 9, // 3x9 = 27 items per page
  },
  A5_5: {
    id: 'A5_5',
    name: '하이하바 A5 5포켓',
    widthCm: 2.7,
    heightCm: 9.4,
    description: 'A5 5포켓 바인더용 인덱스 (2.7 x 9.4 cm)',
    columns: 7,
    rows: 2, // 7x2 = 14 items per page
  },
};
