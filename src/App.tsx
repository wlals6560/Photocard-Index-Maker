import React, { useState, useMemo } from 'react';
import { 
  Printer, 
  Layout,
  Info,
  Search,
  CheckCircle2,
  AlertCircle,
  ExternalLink
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';

import { Photocard, BinderType, BINDER_CONFIGS } from './types';
import { INITIAL_PHOTOCARDS } from './constants';
import { cn } from '@/lib/utils';

const TYPE_COLORS: Record<string, string> = {
  'PHOTOBOOK': 'text-[#E31C1C]',
  'INVENTORY': 'text-[#7C3AED]',
  'ID PASS': 'text-[#2563EB]',
  'POCA ALBUM': 'text-[#94A3B8]',
  'ALL ALBUM': 'bg-clip-text text-transparent bg-gradient-to-r from-[#E31C1C] via-[#7C3AED] to-[#2563EB]',
  'BENEFIT': 'text-[#ef4444]',
  'LUCKY DRAW': 'text-[#ec4899]',
};

// --- 출력용 상수 설정 ---
const GRID_GAP_MM = 0; // 카드 사이 간격 (칼선 하나로 합치기 위해 0으로 설정)

// --- 컴포넌트 분리 ---

const formatDetail = (detail: string, binderType: BinderType) => {
  if (binderType === 'A5_5') {
    if (detail === 'WEVERSE SHOP JP / UNIVERSAL MUSIC STORE JP') {
      return 'WEVERSE\nSHOP JP /\nUNIVERSAL\nMUSIC STORE\nJP';
    }
    if (detail === 'WEVERSE SHOP') {
      return 'WEVERSE\nSHOP';
    }
    if (detail === 'TME/QQ MUSIC') {
      return 'TME /\nQQ MUSIC';
    }
    if (detail === 'TOWER RECORDS') {
      return 'TOWER\nRECORDS';
    }
    if (detail === "'Caligo Pt.2' POP-UP in THE HYUNDAI SEOUL") {
      return "'Caligo Pt.2'\nPOP-UP in\nTHE HYUNDAI\nSEOUL";
    }
    if (detail === 'YOUTUBE SHOPPING') {
      return 'YOUTUBE\nSHOPPING';
    }
    if (detail === 'Asterum 433-10') {
      return 'Asterum\n433-10';
    }
    if (detail === 'Asterum 433-10 (길보드)') {
      return 'Asterum\n433-10\n(길보드)';
    }
  } else {
    // A4_10 (Wider layout)
    if (detail === 'WEVERSE SHOP JP / UNIVERSAL MUSIC STORE JP') {
      return 'WEVERSE SHOP JP /\nUNIVERSAL MUSIC STORE JP';
    }
    if (detail === "'Caligo Pt.2' POP-UP in THE HYUNDAI SEOUL") {
      return "'Caligo Pt.2' POP-UP\nin THE HYUNDAI SEOUL";
    }
    if (detail === 'TME/QQ MUSIC') {
      return 'TME / QQ MUSIC';
    }
  }
  return detail;
};

const formatArtistAlbum = (artist: string, album: string, binderType: BinderType) => {
  const full = `${artist} ${album}`;
  if (binderType === 'A5_5') {
    // 5-pocket narrow layout
    if (full.includes("4th Mini Album 'Caligo Pt.2'")) {
      return full.replace("4th Mini Album", "4th\nMini Album").replace("Mini Album '", "Mini Album\n'");
    }
  }
  return full;
};

// 개별 인덱스 카드
const IndexCard = ({ pc, config, binderType }: { pc: Photocard; config: any; binderType: BinderType; key?: React.Key }) => {
  const albumTypeColor = TYPE_COLORS[pc.albumType] || 'text-gray-900';
  const hasDetail = pc.detail !== '-';
  const isPopUp = pc.detail === "'Caligo Pt.2' POP-UP in THE HYUNDAI SEOUL";
  
  return (
    <div
      style={{
        width: `${config.widthCm}cm`,
        height: `${config.heightCm}cm`,
        paddingTop: '2mm',
        paddingLeft: '2mm',
        paddingRight: binderType === 'A5_5' ? '4mm' : '2mm',
        paddingBottom: binderType === 'A4_10' ? '0mm' : (binderType === 'A5_5' ? '1mm' : '2mm'),
        boxSizing: 'border-box',
        border: '0.2mm solid #D1D5DB',
        backgroundColor: 'white',
        display: 'flex',
        flexDirection: 'column',
        textAlign: 'left',
        overflow: 'visible',
      }}
    >
      <div style={{ 
        width: '100%', 
        marginBottom: binderType === 'A5_5' ? '4mm' : '1mm' 
      }}>
        <p style={{ 
          fontSize: '7.5pt', 
          lineHeight: '1.3', 
          fontWeight: binderType === 'A5_5' ? 600 : 500, 
          color: '#111827', 
          textTransform: 'uppercase',
          margin: 0,
          padding: '0.5mm 0',
          whiteSpace: 'pre-line',
          wordBreak: 'keep-all'
        }}>
          {formatArtistAlbum(pc.artist, pc.album, binderType)}
        </p>
      </div>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
        {pc.albumType !== '-' && (
          <p className={albumTypeColor} style={{ 
            fontSize: binderType === 'A5_5' ? '8pt' : '7.5pt', 
            fontWeight: binderType === 'A5_5' ? 800 : 700, 
            lineHeight: '1.4', 
            textTransform: 'uppercase',
            margin: `0 0 ${hasDetail ? '3mm' : '0'} 0`,
            padding: '0.5mm 0',
            width: 'fit-content'
          }}>
            {pc.albumType}
          </p>
        )}
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <p style={{ 
            fontSize: '7pt', 
            fontWeight: binderType === 'A5_5' ? 700 : 650, 
            lineHeight: '1.2', 
            color: '#111827', 
            textTransform: 'uppercase',
            margin: 0,
            padding: hasDetail ? '0.5mm 0 0 0' : '0.5mm 0'
          }}>
            {pc.pcType}
          </p>
          
          {hasDetail && (
            <p style={{ 
              fontSize: binderType === 'A5_5' ? '8.5pt' : '8pt', 
              fontWeight: binderType === 'A5_5' ? 700 : 650, 
              lineHeight: '1.2', 
              color: '#111827', 
              textTransform: 'uppercase',
              margin: 0,
              padding: (isPopUp && binderType === 'A5_5') ? '2mm 0 0.5mm 0' : '0.1mm 0 0.5mm 0',
              wordBreak: 'break-all',
              whiteSpace: 'pre-line'
            }}>
              {formatDetail(pc.detail, binderType)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// A4 페이지 컴포넌트
const PrintPage = ({ items, pageIndex, config, binderType }: { items: Photocard[], pageIndex: number; config: any; binderType: BinderType; key?: React.Key }) => (
  <div className="print-page">
    <div style={{ 
      display: 'grid', 
      gap: `${GRID_GAP_MM}mm`, 
      gridTemplateColumns: `repeat(${config.columns}, ${config.widthCm}cm)`,
      gridTemplateRows: `repeat(${config.rows}, ${config.heightCm}cm)`,
      justifyContent: 'start',
      alignContent: 'start'
    }}>
      {items.map((pc) => (
        <IndexCard key={pc.id} pc={pc} config={config} binderType={binderType} />
      ))}
    </div>
    {/* 페이지 번호 (화면 미리보기에서만 보임) */}
    <div className="absolute bottom-4 right-8 text-[8pt] text-gray-300 no-print">
      A4 Page {pageIndex + 1}
    </div>
  </div>
);

export default function App() {
  const processedInitialData: Photocard[] = useMemo(() => {
    return INITIAL_PHOTOCARDS.map((pc, index) => ({
      ...pc,
      id: `pc-${index}`,
    }));
  }, []);

  const [photocards] = useState<Photocard[]>(processedInitialData);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(processedInitialData.map(pc => pc.id)));
  const [binderType, setBinderType] = useState<BinderType>('A5_5');
  const [searchQuery, setSearchQuery] = useState('');
  const [isPrinting, setIsPrinting] = useState(false);

  const config = BINDER_CONFIGS[binderType];

  const filteredPhotocards = useMemo(() => {
    if (!searchQuery.trim()) return photocards;
    const query = searchQuery.toLowerCase();
    return photocards.filter(pc => 
      pc.artist?.toLowerCase().includes(query) || 
      pc.album?.toLowerCase().includes(query) || 
      pc.albumType?.toLowerCase().includes(query) || 
      pc.pcType?.toLowerCase().includes(query) ||
      pc.detail?.toLowerCase().includes(query)
    );
  }, [photocards, searchQuery]);

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const toggleSelectAll = () => {
    const currentFilteredIds = filteredPhotocards.map(pc => pc.id);
    const allFilteredSelected = currentFilteredIds.every(id => selectedIds.has(id));
    const newSelected = new Set(selectedIds);
    if (allFilteredSelected) {
      currentFilteredIds.forEach(id => newSelected.delete(id));
    } else {
      currentFilteredIds.forEach(id => newSelected.add(id));
    }
    setSelectedIds(newSelected);
  };

  const selectedPhotocards = useMemo(() => {
    return photocards.filter(pc => selectedIds.has(pc.id));
  }, [photocards, selectedIds]);

  // --- 페이지 분할 로직 (Pagination) ---
  const itemsPerPage = config.columns * config.rows;
  
  const paginatedPhotocards = useMemo(() => {
    const pages: Photocard[][] = [];
    for (let i = 0; i < selectedPhotocards.length; i += itemsPerPage) {
      pages.push(selectedPhotocards.slice(i, i + itemsPerPage));
    }
    return pages;
  }, [selectedPhotocards, itemsPerPage]);

  const handlePrint = () => {
    setIsPrinting(true);
    
    // 브라우저가 인쇄 창을 띄우기 전에 렌더링을 완료할 수 있도록 충분한 시간을 줍니다.
    setTimeout(() => {
      try {
        window.focus();
        window.print();
      } catch (e) {
        console.error("Print error:", e);
      } finally {
        setIsPrinting(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-blue-100">
      
      {/* 1. 인쇄 전용 영역 (A4 페이지 단위로 렌더링) */}
      <div className="print-area">
        {paginatedPhotocards.map((pageItems, idx) => (
          <PrintPage key={idx} items={pageItems} pageIndex={idx} config={config} binderType={binderType} />
        ))}
      </div>

      {/* 2. 화면 UI 영역 */}
      <div className="no-print">
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
                <Layout className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">Photocard Index Maker</h1>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">PLAVE 4th Mini Album 'Caligo Pt.2'</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline"
                size="sm" 
                className="hidden md:flex gap-2 border-gray-200 text-gray-600 hover:bg-gray-50"
                onClick={() => window.open(window.location.href, '_blank')}
                title="인쇄가 작동하지 않으면 새 창에서 시도하세요"
              >
                <ExternalLink className="h-4 w-4" />
                새 창에서 열기
              </Button>
              <Button 
                size="sm" 
                className="gap-2 bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-100"
                onClick={handlePrint}
                disabled={selectedPhotocards.length === 0 || isPrinting}
              >
                <Printer className="h-4 w-4" />
                {isPrinting ? '준비 중...' : '프린트 / PDF 저장'}
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto grid grid-cols-1 gap-8 p-4 lg:grid-cols-12 lg:p-8">
          {/* 왼쪽: 컨트롤 패널 */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-blue-100 bg-blue-50/30 shadow-sm">
              <CardContent className="p-4 flex gap-3">
                <AlertCircle className="h-5 w-5 text-blue-600 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-blue-900">인쇄 가이드</h4>
                  <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                    1. <b>프린트 / PDF 저장</b> 버튼을 누릅니다.<br />
                    2. 인쇄 설정에서 <b>배율: 100%</b> 또는 <b>실제 크기</b>를 선택하세요.<br />
                    3. <b>배경 그래픽 포함</b> 옵션을 체크해야 색상이 정상적으로 출력됩니다.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4">
                <CardTitle className="text-sm font-semibold uppercase tracking-wide">01 바인더 종류</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <Select value={binderType} onValueChange={(v) => setBinderType(v as BinderType)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="타입 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.values(BINDER_CONFIGS).map((c) => (
                      <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="mt-3 text-xs text-gray-500 flex items-start gap-2">
                  <Info className="h-3.5 w-3.5 mt-0.5 shrink-0 text-blue-500" />
                  {config.description}
                </p>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm">
              <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4">
                <CardTitle className="text-sm font-semibold uppercase tracking-wide">02 검색 및 필터</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input 
                    placeholder="검색..." 
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200 shadow-sm flex flex-col h-[400px]">
              <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-semibold uppercase tracking-wide">03 포토카드 선택</CardTitle>
                <Button variant="ghost" size="sm" className="h-7 text-[10px]" onClick={toggleSelectAll}>
                  {filteredPhotocards.every(pc => selectedIds.has(pc.id)) ? '해제' : '전체'}
                </Button>
              </CardHeader>
              <CardContent className="p-0 flex-1 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="divide-y divide-gray-100">
                    {filteredPhotocards.map((pc) => (
                      <div 
                        key={pc.id}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50",
                          selectedIds.has(pc.id) && "bg-blue-50/30"
                        )}
                        onClick={() => toggleSelect(pc.id)}
                      >
                        <Checkbox checked={selectedIds.has(pc.id)} />
                        <div className="flex-1 overflow-hidden">
                          <p className="truncate text-xs font-bold">
                            {pc.detail !== '-' ? pc.detail : pc.albumType} {pc.pcType}
                          </p>
                          <p className="truncate text-[10px] text-gray-500">{pc.artist} - {pc.album}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* 오른쪽: 미리보기 (A4 페이지 단위로 표시) */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="border-gray-200 shadow-sm min-h-[600px] flex flex-col">
              <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold uppercase tracking-wide">출력물 미리보기 (A4 페이지 단위)</CardTitle>
                  <div className="flex items-center gap-4 text-[10px] font-medium text-gray-400 uppercase tracking-widest">
                    <span>{paginatedPhotocards.length} Pages</span>
                    <span>{selectedPhotocards.length} Items</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 bg-gray-100/50 p-4 flex flex-col gap-8 items-center overflow-auto">
                {selectedPhotocards.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-[400px] text-gray-300">
                    <Layout className="mb-4 h-12 w-12 opacity-20" />
                    <p className="text-sm font-medium">선택된 포토카드가 없습니다</p>
                  </div>
                ) : (
                  paginatedPhotocards.map((pageItems, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">A4 Page {idx + 1}</span>
                      <div className="bg-white shadow-2xl origin-top scale-[0.35] sm:scale-[0.5] md:scale-[0.7] lg:scale-[0.85] xl:scale-100 transition-transform">
                        <PrintPage items={pageItems} pageIndex={idx} config={config} binderType={binderType} />
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
