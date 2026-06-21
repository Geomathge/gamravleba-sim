/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Calculator, 
  BookOpen, 
  PenTool, 
  Trophy,
  Settings2,
  CheckCircle2,
  XCircle,
  Monitor,
  Smartphone,
  Menu,
  X,
  Home,
  Sparkles,
  Grid,
  Square,
  Columns,
  Download
} from 'lucide-react';

type Difficulty = 'standard' | 'advanced';
type AppMode = 'visual' | 'learn' | 'learn2' | 'area_model' | 'practice' | 'test' | 'custom';
type Step = 'initial' | 'multiply_ones' | 'multiply_tens' | 'multiply_hundreds' | 'row1_ones' | 'row1_tens' | 'row1_hundreds' | 'row2_ones' | 'row2_tens' | 'row2_hundreds' | 'final';

interface Problem {
  num1: number;
  num2: number;
}

const Block = ({ color, isMobileView }: { color: string, isMobileView: boolean }) => (
  <div 
    className="rounded-[1px] shadow-sm border border-white/10" 
    style={{ 
      backgroundColor: color,
      width: isMobileView ? '4px' : '6px',
      height: isMobileView ? '4px' : '6px'
    }} 
  />
);

const TenBlock = ({ color, isMobileView }: { color: string, isMobileView: boolean }) => (
  <div className="flex flex-col gap-[1px] p-[1px] rounded-[2px] bg-black/10 border border-black/10 w-fit shadow-sm">
    {[...Array(10)].map((_, i) => (
      <div 
        key={i} 
        className="rounded-[0.5px] border-[0.5px] border-white/10"
        style={{ 
          backgroundColor: color,
          width: isMobileView ? '4px' : '6px',
          height: isMobileView ? '4px' : '6px',
        }} 
      />
    ))}
  </div>
);

const HundredBlock = ({ color, isMobileView }: { color: string, isMobileView: boolean }) => (
  <div className="grid grid-cols-10 grid-rows-10 gap-[1px] p-[1px] rounded-[4px] bg-black/10 border border-black/10 aspect-square w-fit shadow-sm">
    {[...Array(100)].map((_, i) => (
      <div 
        key={i} 
        className="rounded-[0.5px] border-[0.5px] border-white/10"
        style={{ 
          backgroundColor: color,
          width: isMobileView ? '3px' : '5px',
          height: isMobileView ? '3px' : '5px',
        }} 
      />
    ))}
  </div>
);

const VisualModel = ({ n1, n2, step, isMobileView }: { n1: number, n2: number, step: Step, isMobileView: boolean }) => {
  const h1 = Math.floor(n1 / 100);
  const t1 = Math.floor((n1 % 100) / 10);
  const o1 = n1 % 10;

  // Logic to decide whether to show multiplied blocks or just the breakdown
  const isLargeDigit = (d: number) => d >= 5;
  const shouldMultiplyBlocks = n2 <= 5 && !(isLargeDigit(h1) && isLargeDigit(n2)) && !(isLargeDigit(t1) && isLargeDigit(n2)) && !(isLargeDigit(o1) && isLargeDigit(n2));

  const renderBreakdown = (showLabels = false) => (
    <div className="flex justify-center gap-8 md:gap-12">
      {h1 > 0 && (
        <div className="flex flex-col items-center gap-2">
          {showLabels && <div className="text-xl font-black text-[#4CAF50]">{h1}00</div>}
          <div className="grid grid-cols-2 gap-2">
            {[...Array(h1)].map((_, i) => (
              <div key={`h-${i}`}>
                <HundredBlock color="#4CAF50" isMobileView={isMobileView} />
              </div>
            ))}
          </div>
        </div>
      )}
      {t1 > 0 && (
        <div className="flex flex-col items-center gap-2">
          {showLabels && <div className="text-xl font-black text-[#2196F3]">{t1}0</div>}
          <div className="flex gap-1">
            {[...Array(t1)].map((_, i) => (
              <div key={`t-${i}`}>
                <TenBlock color="#2196F3" isMobileView={isMobileView} />
              </div>
            ))}
          </div>
        </div>
      )}
      {o1 > 0 && (
        <div className="flex flex-col items-center gap-2">
          {showLabels && <div className="text-xl font-black text-[#FF9800]">{o1}</div>}
          <div className="grid grid-cols-5 gap-1">
            {[...Array(o1)].map((_, i) => (
              <div key={`o-${i}`}>
                <Block color="#FF9800" isMobileView={isMobileView} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="bg-white/50 p-6 md:p-8 rounded-[32px] border border-white shadow-xl backdrop-blur-sm w-full max-w-4xl overflow-x-auto">
        <div className="flex flex-col gap-8">
          {shouldMultiplyBlocks && step !== 'initial' ? (
            <div className="flex flex-col gap-4">
              {[...Array(n2)].map((_, i) => (
                <motion.div 
                  key={`row-${i}`} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col gap-4"
                >
                  {i > 0 && <div className="w-full h-[1px] bg-slate-200 border-t border-dashed border-slate-300" />}
                  <div className="flex items-center gap-4">
                    <div className="text-xs font-bold text-slate-400 w-8">#{i + 1}</div>
                    {renderBreakdown(i === 0)}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col gap-8"
            >
              {/* Top Number Breakdown */}
              {renderBreakdown(true)}
            </motion.div>
          )}

          {/* Multiplication Steps */}
          <div className="flex flex-col gap-4">
            <AnimatePresence>
              {(() => {
                let currentStepNum = 1;
                const steps = [];

                if ((step === 'multiply_ones' || step === 'multiply_tens' || step === 'multiply_hundreds' || step === 'final') && (o1 > 0 || n1 === 0)) {
                  steps.push(
                    <motion.div 
                      key="step-ones"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#FF9800] flex items-center justify-center text-white font-bold">{currentStepNum++}</div>
                        <span className="font-bold text-slate-600">{n2} × {o1} = </span>
                      </div>
                      <span className="text-2xl font-black text-[#FF9800]">{o1 * n2}</span>
                    </motion.div>
                  );
                }

                if ((step === 'multiply_tens' || step === 'multiply_hundreds' || step === 'final') && t1 > 0) {
                  steps.push(
                    <motion.div 
                      key="step-tens"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#2196F3] flex items-center justify-center text-white font-bold">{currentStepNum++}</div>
                        <span className="font-bold text-slate-600">{n2} × {t1 * 10} = </span>
                      </div>
                      <span className="text-2xl font-black text-[#2196F3]">{t1 * 10 * n2}</span>
                    </motion.div>
                  );
                }

                if ((step === 'multiply_hundreds' || step === 'final') && h1 > 0) {
                  steps.push(
                    <motion.div 
                      key="step-hundreds"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#4CAF50] flex items-center justify-center text-white font-bold">{currentStepNum++}</div>
                        <span className="font-bold text-slate-600">{n2} × {h1 * 100} = </span>
                      </div>
                      <span className="text-2xl font-black text-[#4CAF50]">{h1 * 100 * n2}</span>
                    </motion.div>
                  );
                }

                if (step === 'final') {
                  steps.push(
                    <motion.div 
                      key="step-final"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-4 flex items-center justify-between bg-[#00BFA5] p-6 rounded-2xl shadow-lg text-white"
                    >
                      <span className="text-lg font-bold">ჯამი:</span>
                      <span className="text-4xl font-black">{n1 * n2}</span>
                    </motion.div>
                  );
                }

                return steps;
              })()}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PastelColor {
  id: string;
  name: string;
  fill: string;
  stroke: string;
  text: string;
  darkText: string;
}

const pastelColorsList: PastelColor[] = [
  { id: 'blue', name: 'ცისფერი', fill: '#E0F2FE', stroke: '#0284C7', text: '#0369A1', darkText: '#0C4A6E' },
  { id: 'green', name: 'მწვანე', fill: '#DCFCE7', stroke: '#16A34A', text: '#15803D', darkText: '#064E3B' },
  { id: 'red', name: 'მოწითალო', fill: '#FEE2E2', stroke: '#DC2626', text: '#B91C1C', darkText: '#7F1D1D' },
  { id: 'orange', name: 'ნარინჯისფერი', fill: '#FFEDD5', stroke: '#EA580C', text: '#C2410C', darkText: '#7C2D12' },
  { id: 'yellow', name: 'ყვითელი', fill: '#FEF9C3', stroke: '#CA8A04', text: '#A16207', darkText: '#713F12' }
];

const getPastelColor = (id: string): PastelColor => {
  return pastelColorsList.find(c => c.id === id) || pastelColorsList[0];
};

const AreaModelWorkspace = ({ isMobileView }: { isMobileView: boolean }) => {
  const [subMode, setSubMode] = useState<'single_split' | 'grid' | 'area'>('single_split');
  const [showNumbers, setShowNumbers] = useState<boolean>(true);
  const [showInnerAreas, setShowInnerAreas] = useState<boolean>(false);
  const [showOuterDimensions, setShowOuterDimensions] = useState<boolean>(true);
  
  const [num1Str, setNum1Str] = useState<string>('12');
  const [num2Str, setNum2Str] = useState<string>('19');

  const [renderedN1, setRenderedN1] = useState<number>(12);
  const [renderedN2, setRenderedN2] = useState<number>(19);

  const [isGenerated, setIsGenerated] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // States for single_split mode
  const [num2SplitType, setNum2SplitType] = useState<'add' | 'sub'>('sub');
  const [num2SplitA, setNum2SplitA] = useState<number>(20);
  const [num2SplitB, setNum2SplitB] = useState<number>(1);
  const [splitColorA, setSplitColorA] = useState<string>('blue');
  const [splitColorB, setSplitColorB] = useState<string>('yellow');
  const [isSplitSeparated, setIsSplitSeparated] = useState<boolean>(false);

  const formatNumber = (num: number) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  const renderCellFormula = (
    x: number,
    y: number,
    w: number,
    h: number,
    fact1: number | string,
    fact2: number | string,
    result: number,
    rightBoundaryOfCanvas: number,
    textColor: string,
    subtractedText: boolean = false,
    withWhiteBg: boolean = false,
  ) => {
    if (subMode === 'area') {
      if (!showInnerAreas) return null;
    } else {
      if (!showNumbers) return null;
    }

    const formattedRes = formatNumber(result);
    const factorLine = (fact2 === "" || fact2 === undefined)
      ? `${fact1}`
      : `${fact1} × ${fact2}`;

    const equationStr = `${factorLine} = ${formattedRes}`;

    const fitsInternal = subMode === 'area'
      ? true
      : subtractedText 
        ? (w >= 90 && h >= 35)
        : (w >= 90 && h >= 25);

    if (fitsInternal) {
      if (subtractedText) {
        if (withWhiteBg) {
          const pillW = Math.max(w - 6, 120);
          return (
            <g>
              <rect 
                x={x + w / 2 - pillW / 2} 
                y={y + h / 2 - 20} 
                width={pillW} 
                height={40} 
                fill="white" 
                fillOpacity={0.88} 
                rx={subMode === 'area' ? 0 : 6} 
              />
              <text
                x={x + w / 2}
                y={y + h / 2 - 4}
                textAnchor="middle"
                fill={textColor}
                fontSize={12}
                fontWeight="black"
              >
                აკლდება:
              </text>
              <text
                x={x + w / 2}
                y={y + h / 2 + 13}
                textAnchor="middle"
                fill={textColor}
                fontSize={12}
                fontWeight="black"
              >
                {factorLine} = {formattedRes}
              </text>
            </g>
          );
        } else {
          return (
            <g>
              <text
                x={x + w / 2}
                y={y + h / 2 - 4}
                textAnchor="middle"
                fill={textColor}
                fontSize={12}
                fontWeight="black"
              >
                აკლდება:
              </text>
              <text
                x={x + w / 2}
                y={y + h / 2 + 13}
                textAnchor="middle"
                fill={textColor}
                fontSize={12}
                fontWeight="black"
              >
                {factorLine} = {formattedRes}
              </text>
            </g>
          );
        }
      } else {
        if (withWhiteBg) {
          let calculatedFontSize = 13;
          if (subMode === 'area') {
            calculatedFontSize = Math.max(9, Math.min(13, w / 8.5));
          }
          const pillW = Math.min(w - 6, 98);
          return (
            <g>
              <rect 
                x={x + w / 2 - pillW / 2} 
                y={y + h / 2 - 10} 
                width={pillW} 
                height={20} 
                fill="white" 
                fillOpacity={0.88} 
                rx={subMode === 'area' ? 0 : 6} 
              />
              <text
                x={x + w / 2}
                y={y + h / 2 + 5}
                textAnchor="middle"
                fill={textColor}
                fontSize={calculatedFontSize}
                fontWeight="black"
              >
                {factorLine} = {formattedRes}
              </text>
            </g>
          );
        } else {
          let calculatedFontSize = 13;
          if (subMode === 'area') {
            calculatedFontSize = Math.max(9, Math.min(13, w / 8.5));
          }
          return (
            <text
              x={x + w / 2}
              y={y + h / 2 + 5}
              textAnchor="middle"
              fill={textColor}
              fontSize={calculatedFontSize}
              fontWeight="black"
            >
              {factorLine} = {formattedRes}
            </text>
          );
        }
      }
    } else {
      const textX = rightBoundaryOfCanvas + 30;
      const arrowStartX = rightBoundaryOfCanvas + 22;
      const arrowEndX = rightBoundaryOfCanvas + 2;
      const arrowY = y + h / 2;

      return (
        <g>
          <path
            d={`M ${arrowStartX} ${arrowY} L ${arrowEndX} ${arrowY} M ${arrowEndX + 6} ${arrowY - 4} L ${arrowEndX} ${arrowY} L ${arrowEndX + 6} ${arrowY + 4}`}
            stroke={textColor}
            strokeWidth={1.8}
            fill="none"
          />
          {subtractedText ? (
            <>
              <text
                x={textX}
                y={arrowY - 4}
                textAnchor="start"
                fill={textColor}
                fontSize={13}
                fontWeight="black"
              >
                აკლდება:
              </text>
              <text
                x={textX}
                y={arrowY + 13}
                textAnchor="start"
                fill={textColor}
                fontSize={13}
                fontWeight="black"
              >
                {factorLine} = {formattedRes}
              </text>
            </>
          ) : (
            <text
              x={textX}
              y={arrowY + 5}
              textAnchor="start"
              fill={textColor}
              fontSize={13}
              fontWeight="black"
            >
              {equationStr}
            </text>
          )}
        </g>
      );
    }
  };

  const handlePreset = (n1: number, n2: number) => {
    setNum1Str(n1.toString());
    setNum2Str(n2.toString());
    setRenderedN1(n1);
    setRenderedN2(n2);
    setIsGenerated(true);
    setErrorMsg(null);
    setIsSplitSeparated(false);
  };

  const handleDownloadImage = () => {
    let svgId = '';
    let modeName = '';
    if (subMode === 'single_split') {
      svgId = 'model-single-split-svg';
      modeName = 'single-split';
    } else if (subMode === 'grid') {
      svgId = 'model-grid-svg';
      modeName = 'grid-model';
    } else if (subMode === 'area') {
      svgId = 'model-area-svg';
      modeName = 'area-model';
    }

    const svgElement = document.getElementById(svgId);
    if (!svgElement) {
      alert('ვერ მოიძებნა მოდელის ნახაზი');
      return;
    }

    try {
      const serializer = new XMLSerializer();
      let svgString = serializer.serializeToString(svgElement);
      
      if (!svgString.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
        svgString = svgString.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
      }

      const viewBoxAttr = svgElement.getAttribute('viewBox');
      let width = 600;
      let height = 400;
      if (viewBoxAttr) {
        const parts = viewBoxAttr.split(/[\s,]+/);
        if (parts.length === 4) {
          width = parseFloat(parts[2]) * 2;
          height = parseFloat(parts[3]) * 2;
        }
      }

      svgString = svgString.replace(/width="[^"]+"/, `width="${width}"`);
      svgString = svgString.replace(/height="[^"]+"/, `height="${height}"`);

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Fill background as white to avoid black background in JPG
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      const img = new Image();
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const blobUrl = URL.createObjectURL(svgBlob);

      img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(blobUrl);

        try {
          const jpegUrl = canvas.toDataURL('image/jpeg', 0.95);
          const link = document.createElement('a');
          link.download = `model-${renderedN1}x${renderedN2}-${modeName}.jpg`;
          link.href = jpegUrl;
          link.click();
        } catch (downloadErr) {
          // Fallback to png which has better browser sandboxing support if canvas was tainted
          const link = document.createElement('a');
          link.download = `model-${renderedN1}x${renderedN2}-${modeName}.png`;
          link.href = blobUrl;
          link.click();
        }
      };

      img.onerror = () => {
        alert('ჩამოტვირთვისას მოხდა შეცდომა');
      };

      img.src = blobUrl;
    } catch (err) {
      console.error(err);
      alert('ჩამოტვირთვა ვერ მოხერხდა: ' + err);
    }
  };

  const handleBuild = () => {
    setErrorMsg(null);
    const n1 = parseInt(num1Str);
    const n2 = parseInt(num2Str);

    if (isNaN(n1) || isNaN(n2) || n1 <= 0 || n2 <= 0) {
      setErrorMsg('გთხოვთ შეიყვანოთ დადებითი მთელი რიცხვები');
      setIsGenerated(false);
      return;
    }

    if (subMode === 'single_split') {
      if (n1 > 40 || n2 > 40) {
        setErrorMsg('საწყის რეჟიმში რიცხვები არ უნდა აღემატებოდეს 40-ს');
        setIsGenerated(false);
        return;
      }
    } else if (subMode === 'grid') {
      if (n1 > 40 || n2 > 40) {
        setErrorMsg('უჯრებიან რეჟიმში რიცხვები არ უნდა აღემატებოდეს 40-ს');
        setIsGenerated(false);
        return;
      }
    } else {
      if (n1 > 9999 || n2 > 9999) {
        setErrorMsg('ფართობის რეჟიმში რიცხვები არ უნდა აღემატებოდეს 9999-ს');
        setIsGenerated(false);
        return;
      }
    }

    setRenderedN1(n1);
    setRenderedN2(n2);
    setIsGenerated(true);
    setIsSplitSeparated(false);
  };

  const getDefaultsForSplit = (num: number, type: 'add' | 'sub') => {
    if (type === 'add') {
      if (num <= 10) {
        const a = Math.floor(num / 2) || 1;
        return [a, num - a];
      } else {
        const a = Math.floor(num / 10) * 10;
        return [a, num - a];
      }
    } else {
      if (num < 10) {
        return [10, 10 - num];
      } else {
        const roundedUp = Math.ceil(num / 10) * 10;
        if (roundedUp === num) {
          return [num + 10, 10];
        }
        return [roundedUp, roundedUp - num];
      }
    }
  };

  useEffect(() => {
    const [defA, defB] = getDefaultsForSplit(renderedN2, num2SplitType);
    setNum2SplitA(defA);
    setNum2SplitB(defB);
    setIsSplitSeparated(false);
  }, [renderedN2, num2SplitType]);

  const handleSplitAChange = (valStr: string) => {
    const val = parseInt(valStr);
    if (isNaN(val) || val <= 0) return;
    if (num2SplitType === 'add') {
      if (val >= renderedN2) return;
      setNum2SplitA(val);
      setNum2SplitB(renderedN2 - val);
    } else {
      if (val <= renderedN2) return;
      setNum2SplitA(val);
      setNum2SplitB(val - renderedN2);
    }
    setIsSplitSeparated(false);
  };

  const handleSplitBChange = (valStr: string) => {
    const val = parseInt(valStr);
    if (isNaN(val) || val < 0) return;
    if (num2SplitType === 'add') {
      if (val >= renderedN2 || val === 0) return;
      setNum2SplitB(val);
      setNum2SplitA(renderedN2 - val);
    } else {
      setNum2SplitB(val);
      setNum2SplitA(renderedN2 + val);
    }
    setIsSplitSeparated(false);
  };

  const handleSubModeChange = (mode: 'single_split' | 'grid' | 'area') => {
    setSubMode(mode);
    setErrorMsg(null);
    setIsSplitSeparated(false);
    if (mode === 'single_split') {
      setNum1Str('12');
      setNum2Str('19');
      setRenderedN1(12);
      setRenderedN2(19);
    } else if (mode === 'grid') {
      setNum1Str('15');
      setNum2Str('12');
      setRenderedN1(15);
      setRenderedN2(12);
    } else {
      setNum1Str('125');
      setNum2Str('34');
      setRenderedN1(125);
      setRenderedN2(34);
    }
    setIsGenerated(true);
  };

  const W = renderedN1;
  const H = renderedN2;
  const W_tens = W >= 10 ? Math.floor(W / 10) * 10 : 0;
  const W_ones = W % 10;
  const H_tens = H >= 10 ? Math.floor(H / 10) * 10 : 0;
  const H_ones = H % 10;

  const gridScale = useMemo(() => {
    return Math.min(380 / W, 290 / H, 18);
  }, [W, H]);

  const getExpandedDigits = (num: number) => {
    const digits = num.toString().split('').map(Number);
    const len = digits.length;
    return digits
      .map((digit, index) => {
        const placeValue = Math.pow(10, len - 1 - index);
        const val = digit * placeValue;
        return { value: val, label: val.toString() };
      })
      .filter(item => item.value > 0);
  };

  const parts1 = useMemo(() => getExpandedDigits(renderedN1), [renderedN1]);
  const parts2 = useMemo(() => getExpandedDigits(renderedN2), [renderedN2]);

  const getColWidth = (val: number) => {
    if (val >= 1000) return 110;
    if (val >= 100) return 90;
    if (val >= 10) return 75;
    return 65;
  };
  const getRowHeight = (val: number) => {
    if (val >= 1000) return 80;
    if (val >= 100) return 70;
    if (val >= 10) return 60;
    return 50;
  };

  const colWidths = useMemo(() => parts1.map(p => getColWidth(p.value)), [parts1]);
  const rowHeights = useMemo(() => parts2.map(p => getRowHeight(p.value)), [parts2]);

  const areaGridWidth = useMemo(() => colWidths.reduce((a, b) => a + b, 0), [colWidths]);
  const areaGridHeight = useMemo(() => rowHeights.reduce((a, b) => a + b, 0), [rowHeights]);

  const colors = [
    { bg: 'bg-sky-50', border: 'border-sky-300', text: 'text-sky-700', svgFill: '#F0F9FF', svgStroke: '#38BDF8', color: 'bg-sky-500' },
    { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-700', svgFill: '#FEF3C7', svgStroke: '#FBBF24', color: 'bg-amber-500' },
    { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-700', svgFill: '#ECFDF5', svgStroke: '#34D399', color: 'bg-emerald-500' },
    { bg: 'bg-purple-50', border: 'border-purple-300', text: 'text-purple-700', svgFill: '#FAF5FF', svgStroke: '#C084FC', color: 'bg-purple-500' },
    { bg: 'bg-rose-50', border: 'border-rose-300', text: 'text-rose-700', svgFill: '#FFF1F2', svgStroke: '#FB7185', color: 'bg-rose-500' },
    { bg: 'bg-indigo-50', border: 'border-indigo-300', text: 'text-indigo-700', svgFill: '#EEF2FF', svgStroke: '#818CF8', color: 'bg-indigo-500' }
  ];

  const getCellColor = (r: number, c: number) => {
    return colors[(r * 3 + c) % colors.length];
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <div className="bg-white p-6 md:p-8 rounded-[32px] border border-slate-100 shadow-xl w-full max-w-4xl text-left">
        
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center mb-8 border-b border-slate-100 pb-6">
          <div className="flex bg-slate-100 p-1.5 rounded-2xl w-full sm:w-auto overflow-x-auto">
            <button
              onClick={() => handleSubModeChange('single_split')}
              className={`flex-1 sm:flex-initial py-3 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                subMode === 'single_split' 
                  ? 'bg-white text-[#2C7A7B] shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Columns size={16} />
              საწყისი დაშლა
            </button>
            <button
              onClick={() => handleSubModeChange('grid')}
              className={`flex-1 sm:flex-initial py-3 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                subMode === 'grid' 
                  ? 'bg-white text-[#2C7A7B] shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Grid size={16} />
              უჯრებიანი მოდელი
            </button>
            <button
              onClick={() => handleSubModeChange('area')}
              className={`flex-1 sm:flex-initial py-3 px-6 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                subMode === 'area' 
                  ? 'bg-white text-[#2C7A7B] shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Square size={16} />
              ფართობის მოდელი
            </button>
          </div>
          <div className="text-xs text-slate-400 font-bold max-w-[280px] text-center sm:text-right mt-2 sm:mt-0">
            {subMode === 'single_split'
              ? 'დაშალე მხოლოდ სიგრძე (შეკრებით ან გამოკლებით), სიგანე უცვლელია'
              : subMode === 'grid' 
                ? 'გამრავლების ვიზუალური დაყოფა მცირე უჯრებად (მაქს. 40 × 40)' 
                : 'საშუალო და დიდი რიცხვების ფართობის მოდელად დაყოფა'
            }
          </div>
        </div>

        <div className="flex flex-col gap-4 bg-slate-50 p-6 rounded-[24px] border border-slate-100 mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between w-full">
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <div className="flex flex-col gap-1.5 w-full sm:w-36">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">რიცხვი 1 (სიგანე)</label>
                <input 
                  type="number" 
                  min={1}
                  max={subMode === 'single_split' ? 40 : subMode === 'grid' ? 40 : 9999}
                  value={num1Str}
                  onChange={e => {
                    setNum1Str(e.target.value);
                    setIsGenerated(false);
                  }}
                  className="w-full p-3.5 rounded-xl border-2 border-slate-200 focus:border-[#38B2AC] bg-white outline-none font-black text-center text-lg shadow-sm"
                  placeholder={subMode === 'single_split' ? "1-40" : subMode === 'grid' ? "1-40" : "1-9999"}
                />
              </div>
              <span className="text-3xl font-black text-slate-300 mt-0 sm:mt-4">×</span>
              <div className="flex flex-col gap-1.5 w-full sm:w-36">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">რიცხვი 2 (სიგრძე)</label>
                <input 
                  type="number" 
                  min={1}
                  max={subMode === 'single_split' ? 40 : subMode === 'grid' ? 40 : 9999}
                  value={num2Str}
                  onChange={e => {
                    setNum2Str(e.target.value);
                    setIsGenerated(false);
                  }}
                  className="w-full p-3.5 rounded-xl border-2 border-slate-200 focus:border-[#38B2AC] bg-white outline-none font-black text-center text-lg shadow-sm"
                  placeholder={subMode === 'single_split' ? "1-40" : subMode === 'grid' ? "1-40" : "1-9999"}
                />
              </div>
              
              <button 
                onClick={handleBuild} 
                className="w-full sm:w-auto mt-0 sm:mt-4 px-8 py-3.5 bg-[#38B2AC] hover:bg-[#2C7A7B] text-white rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer whitespace-nowrap"
              >
                მოდელის აგება ⚡
              </button>
            </div>

            <div className="flex flex-col gap-2 w-full md:w-auto text-left">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 text-left">სავარჯიშო მაგალითები:</div>
              <div className="flex flex-wrap gap-2 justify-start">
                {subMode === 'single_split' ? (
                  [
                    { n1: 12, n2: 19 },
                    { n1: 19, n2: 12 },
                    { n1: 8, n2: 15 },
                    { n1: 15, n2: 12 }
                  ].map((preset, i) => (
                    <button
                      key={i}
                      onClick={() => handlePreset(preset.n1, preset.n2)}
                      className="px-4 py-2 bg-white hover:bg-teal-50 hover:border-teal-300 border border-slate-200 text-[#2C7A7B] font-bold text-xs rounded-lg transition-all shadow-sm cursor-pointer"
                    >
                      {preset.n1} × {preset.n2}
                    </button>
                  ))
                ) : subMode === 'grid' ? (
                  [
                    { n1: 12, n2: 15 },
                    { n1: 24, n2: 18 },
                    { n1: 8, n2: 6 },
                    { n1: 35, n2: 25 }
                  ].map((preset, i) => (
                    <button
                      key={i}
                      onClick={() => handlePreset(preset.n1, preset.n2)}
                      className="px-4 py-2 bg-white hover:bg-teal-50 hover:border-teal-300 border border-slate-200 text-[#2C7A7B] font-bold text-xs rounded-lg transition-all shadow-sm cursor-pointer"
                    >
                      {preset.n1} × {preset.n2}
                    </button>
                  ))
                ) : (
                  [
                    { n1: 125, n2: 34 },
                    { n1: 452, n2: 12 },
                    { n1: 1234, n2: 56 },
                    { n1: 68, n2: 45 }
                  ].map((preset, i) => (
                    <button
                      key={i}
                      onClick={() => handlePreset(preset.n1, preset.n2)}
                      className="px-4 py-2 bg-white hover:bg-teal-50 hover:border-teal-300 border border-slate-200 text-[#2C7A7B] font-bold text-xs rounded-lg transition-all shadow-sm cursor-pointer"
                    >
                      {preset.n1} × {preset.n2}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {subMode === 'single_split' && isGenerated && (
            <div className="w-full mt-2 p-5 bg-white rounded-2xl border border-slate-100 shadow-inner flex flex-col gap-5">
              <div className="flex flex-col md:flex-row gap-6 justify-between items-center">
                <div className="flex flex-col gap-2.5 w-full md:w-auto">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">
                    ⚙️ როგორ გსურთ დაიშალოს სიგრძე ({renderedN2}):
                  </div>
                  <div className="flex gap-2 bg-slate-100 p-1 rounded-xl self-start">
                    <button
                      onClick={() => setNum2SplitType('add')}
                      className={`py-2 px-4 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                        num2SplitType === 'add' ? 'bg-[#38B2AC] text-white' : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      შეკრებით (+)
                    </button>
                    <button
                      onClick={() => setNum2SplitType('sub')}
                      className={`py-2 px-4 rounded-lg font-bold text-xs transition-all cursor-pointer ${
                        num2SplitType === 'sub' ? 'bg-[#38B2AC] text-white' : 'text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      გამოკლებით (-)
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto justify-start md:justify-end">
                  {num2SplitType === 'add' ? (
                    <>
                      <div className="flex flex-col gap-1 w-24 text-left">
                        <label className="text-[10px] font-bold text-slate-400">შესაკრები A</label>
                        <input
                          type="number"
                          min={1}
                          max={renderedN2 - 1}
                          value={num2SplitA}
                          onChange={e => handleSplitAChange(e.target.value)}
                          className="w-full p-2.5 rounded-lg border-2 border-slate-200 text-center font-bold text-sm bg-slate-50 focus:bg-white focus:border-[#38B2AC]"
                        />
                      </div>
                      <span className="text-xl font-bold text-slate-400 mt-4">+</span>
                      <div className="flex flex-col gap-1 w-24 text-left">
                        <label className="text-[10px] font-bold text-slate-400">შესაკრები B</label>
                        <input
                          type="number"
                          min={1}
                          max={renderedN2 - 1}
                          value={num2SplitB}
                          onChange={e => handleSplitBChange(e.target.value)}
                          className="w-full p-2.5 rounded-lg border-2 border-slate-200 text-center font-bold text-sm bg-slate-50 focus:bg-white focus:border-[#38B2AC]"
                        />
                      </div>
                      <span className="text-xl font-bold text-slate-400 mt-4">=</span>
                      <div className="flex flex-col gap-1 w-20 text-left">
                        <label className="text-[10px] font-bold text-slate-440">სიგრძე</label>
                        <div className="w-full p-2.5 rounded-lg border border-teal-100 bg-teal-50/70 text-[#2C7A7B] font-black text-center text-sm">
                          {renderedN2}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col gap-1 w-24 text-left">
                        <label className="text-[10px] font-bold text-slate-400">საკლები A</label>
                        <input
                          type="number"
                          min={renderedN2 + 1}
                          value={num2SplitA}
                          onChange={e => handleSplitAChange(e.target.value)}
                          className="w-full p-2.5 rounded-lg border-2 border-slate-200 text-center font-bold text-sm bg-slate-50 focus:bg-white focus:border-[#38B2AC]"
                        />
                      </div>
                      <span className="text-xl font-bold text-slate-400 mt-4">-</span>
                      <div className="flex flex-col gap-1 w-24 text-left">
                        <label className="text-[10px] font-bold text-slate-400">მაკლები B</label>
                        <input
                          type="number"
                          min={1}
                          value={num2SplitB}
                          onChange={e => handleSplitBChange(e.target.value)}
                          className="w-full p-2.5 rounded-lg border-2 border-slate-200 text-center font-bold text-sm bg-slate-50 focus:bg-white focus:border-[#38B2AC]"
                        />
                      </div>
                      <span className="text-xl font-bold text-slate-400 mt-4">=</span>
                      <div className="flex flex-col gap-1 w-20 text-left">
                        <label className="text-[10px] font-bold text-slate-440">სიგრძე</label>
                        <div className="w-full p-2.5 rounded-lg border border-teal-100 bg-teal-50/70 text-[#2C7A7B] font-black text-center text-sm">
                          {renderedN2}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {isGenerated && (
            <div className="w-full mt-2 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 justify-between items-stretch">
              <div className="flex flex-col gap-1.5 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">
                  🎨 აირჩიე ნაწილის ფერი A ({num2SplitType === 'add' ? num2SplitA : num2SplitA}):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {pastelColorsList.map(c => (
                    <button
                      key={c.id}
                      onClick={() => setSplitColorA(c.id)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        splitColorA === c.id 
                          ? 'bg-slate-50 border-slate-400 ring-2 ring-slate-400/20' 
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="w-3 h-3 rounded border" style={{ backgroundColor: c.fill, borderColor: c.stroke }} />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">
                  🎨 აირჩიე ნაწილის ფერი B ({num2SplitType === 'add' ? num2SplitB : `-${num2SplitB}`}):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {pastelColorsList.map(c => (
                    <button
                      key={c.id}
                      onClick={() => setSplitColorB(c.id)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        splitColorB === c.id 
                          ? 'bg-slate-50 border-slate-400 ring-2 ring-slate-400/20' 
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="w-3 h-3 rounded border" style={{ backgroundColor: c.fill, borderColor: c.stroke }} />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="my-4 p-4.5 bg-red-50 text-red-600 rounded-2xl border border-red-100 font-bold text-sm text-center">
            ⚠️ {errorMsg}
          </div>
        )}

        <div className="mt-8 flex flex-col items-center w-full">
          <AnimatePresence mode="wait">
            {!isGenerated ? (
              <motion.div 
                key="empty-prompt"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-12 border-4 border-dashed border-slate-200 rounded-[32px] flex flex-col items-center justify-center text-center max-w-md w-full"
              >
                <div className="w-16 h-16 bg-[#38B2AC]/10 rounded-full flex items-center justify-center text-[#38B2AC] mb-4">
                  <Calculator size={32} />
                </div>
                <h4 className="font-extrabold text-slate-700 text-lg mb-2">რიცხვები ჩაწერილია</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-bold">
                  მოდელის ასაგებად და უჯრების სანახავად დააჭირეთ ლურჯ ღილაკს: <strong>„მოდელის აგება ⚡“</strong>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`rendered-model-${subMode}-${renderedN1}-${renderedN2}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="w-full flex flex-col items-center"
              >
                <div className="bg-[#FAFDFD] p-5 md:p-8 rounded-[32px] border border-[#CBD5E1]/40 shadow-sm w-full flex justify-center items-center overflow-x-auto">
                  {subMode === 'single_split' ? (
                    (() => {
                      const startX = 75;
                      const startY = 75;
                      const H = renderedN1;
                      const W = renderedN2;
                      
                      const maxW = num2SplitType === 'add' ? W : Math.max(W, num2SplitA);
                      const scale = Math.min(380 / maxW, 250 / H, 18);
                      
                      const gap = isSplitSeparated ? 24 : 0; 
                      
                      const totalHeight = startY + H * scale + 45;
                      const rightBoundary = num2SplitType === 'add'
                        ? startX + (num2SplitA + num2SplitB) * scale
                        : startX + W * scale + gap + num2SplitB * scale;

                      const addOutside = (num2SplitA * scale < 90) || (num2SplitB * scale < 90) || (H * scale < 25);
                      const subOutside = (W * scale < 90) || (num2SplitB * scale < 155) || (H * scale < 25);
                      const hasOutside = num2SplitType === 'add' ? addOutside : subOutside;

                      const totalWidth = rightBoundary + (hasOutside ? 165 : 45);

                      const colorA = getPastelColor(splitColorA);
                      const colorB = getPastelColor(splitColorB);

                      return (
                        <svg 
                          id="model-single-split-svg"
                          width="100%" 
                          height="100%" 
                          viewBox={`0 0 ${totalWidth} ${totalHeight}`} 
                          className="max-w-[500px] h-auto drop-shadow-md select-none font-sans"
                        >
                          {!showNumbers && (
                            <style>{`
                              #model-single-split-svg text { display: none !important; }
                            `}</style>
                          )}
                          {num2SplitType === 'add' ? (
                            <>
                              {/* Left split rectangle (Width: num2SplitA) */}
                              <rect 
                                x={startX} 
                                y={startY} 
                                width={num2SplitA * scale} 
                                height={H * scale} 
                                fill={colorA.fill} 
                                stroke={colorA.stroke} 
                                strokeWidth={2}
                              />

                              {/* Left rectangle internal grid lines */}
                              {[...Array(num2SplitA - 1)].map((_, i) => {
                                const cx = startX + (i + 1) * scale;
                                return (
                                  <line
                                    key={`grid-v-a-${i}`}
                                    x1={cx}
                                    y1={startY}
                                    x2={cx}
                                    y2={startY + H * scale}
                                    stroke="#94A3B8"
                                    strokeWidth={0.8}
                                    strokeDasharray="2,2"
                                  />
                                );
                              })}
                              {[...Array(H - 1)].map((_, i) => {
                                const cy = startY + (i + 1) * scale;
                                return (
                                  <line
                                    key={`grid-h-a-${i}`}
                                    x1={startX}
                                    y1={cy}
                                    x2={startX + num2SplitA * scale}
                                    y2={cy}
                                    stroke="#94A3B8"
                                    strokeWidth={0.8}
                                    strokeDasharray="2,2"
                                  />
                                );
                              })}

                              {renderCellFormula(
                                startX,
                                startY,
                                num2SplitA * scale,
                                H * scale,
                                H,
                                num2SplitA,
                                H * num2SplitA,
                                startX + (num2SplitA + num2SplitB) * scale,
                                colorA.darkText,
                                false,
                                true
                              )}

                              {/* Top bracket for A */}
                              <line x1={startX + 1} y1={startY - 15} x2={startX + num2SplitA * scale - 1} y2={startY - 15} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX + 1} y1={startY - 15} x2={startX + 1} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX + num2SplitA * scale - 1} y1={startY - 15} x2={startX + num2SplitA * scale - 1} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                              <text x={startX + (num2SplitA * scale) / 2} y={startY - 22} textAnchor="middle" fill="#2D3748" fontSize={11} fontWeight="black">{num2SplitA}</text>

                              {/* Right split rectangle (Width: num2SplitB) directly side-by-side (gap=0) */}
                              <rect 
                                x={startX + num2SplitA * scale} 
                                y={startY} 
                                width={num2SplitB * scale} 
                                height={H * scale} 
                                fill={colorB.fill} 
                                stroke={colorB.stroke} 
                                strokeWidth={2}
                              />

                              {/* Right rectangle internal grid lines */}
                              {[...Array(num2SplitB - 1)].map((_, i) => {
                                const cx = startX + num2SplitA * scale + (i + 1) * scale;
                                return (
                                  <line
                                    key={`grid-v-b-${i}`}
                                    x1={cx}
                                    y1={startY}
                                    x2={cx}
                                    y2={startY + H * scale}
                                    stroke="#94A3B8"
                                    strokeWidth={0.8}
                                    strokeDasharray="2,2"
                                  />
                                );
                              })}
                              {[...Array(H - 1)].map((_, i) => {
                                const cy = startY + (i + 1) * scale;
                                return (
                                  <line
                                    key={`grid-h-b-${i}`}
                                    x1={startX + num2SplitA * scale}
                                    y1={cy}
                                    x2={startX + (num2SplitA + num2SplitB) * scale}
                                    y2={cy}
                                    stroke="#94A3B8"
                                    strokeWidth={0.8}
                                    strokeDasharray="2,2"
                                  />
                                );
                              })}

                              {/* Partition division line exactly at the border */}
                              <line 
                                x1={startX + num2SplitA * scale} 
                                y1={startY} 
                                x2={startX + num2SplitA * scale} 
                                y2={startY + H * scale} 
                                stroke="#4A5568" 
                                strokeWidth={2}
                              />

                              {renderCellFormula(
                                startX + num2SplitA * scale,
                                startY,
                                num2SplitB * scale,
                                H * scale,
                                H,
                                num2SplitB,
                                H * num2SplitB,
                                startX + (num2SplitA + num2SplitB) * scale,
                                colorB.darkText,
                                false,
                                true
                              )}

                              {/* Top bracket for B */}
                              <line x1={startX + num2SplitA * scale + 1} y1={startY - 15} x2={startX + (num2SplitA + num2SplitB) * scale - 1} y2={startY - 15} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX + num2SplitA * scale + 1} y1={startY - 15} x2={startX + num2SplitA * scale + 1} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX + (num2SplitA + num2SplitB) * scale - 1} y1={startY - 15} x2={startX + (num2SplitA + num2SplitB) * scale - 1} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                              <text x={startX + num2SplitA * scale + (num2SplitB * scale) / 2} y={startY - 22} textAnchor="middle" fill="#2D3748" fontSize={11} fontWeight="black">{num2SplitB}</text>

                              {/* Combined top bracket showing total W */}
                              <line x1={startX} y1={startY - 38} x2={startX + (num2SplitA + num2SplitB) * scale} y2={startY - 38} stroke="#2C7A7B" strokeWidth={2.5} />
                              <line x1={startX} y1={startY - 38} x2={startX} y2={startY - 32} stroke="#2C7A7B" strokeWidth={2.5} />
                              <line x1={startX + (num2SplitA + num2SplitB) * scale} y1={startY - 38} x2={startX + (num2SplitA + num2SplitB) * scale} y2={startY - 32} stroke="#2C7A7B" strokeWidth={2.5} />
                              <text x={startX + ((num2SplitA + num2SplitB) * scale) / 2} y={startY - 45} textAnchor="middle" fill="#2C7A7B" fontSize={14} fontWeight="black">{W}</text>
                            </>
                          ) : (
                            <>
                              {/* Subtraction splitting mode */}
                              {/* Active main portion (Width: W = A - B) */}
                              <rect 
                                x={startX} 
                                y={startY} 
                                width={W * scale} 
                                height={H * scale} 
                                fill={colorA.fill} 
                                stroke={colorA.stroke} 
                                strokeWidth={2}
                              />

                              {/* Left rectangle internal grid lines */}
                              {[...Array(W - 1)].map((_, i) => {
                                const cx = startX + (i + 1) * scale;
                                return (
                                  <line
                                    key={`sub-grid-v-a-${i}`}
                                    x1={cx}
                                    y1={startY}
                                    x2={cx}
                                    y2={startY + H * scale}
                                    stroke="#94A3B8"
                                    strokeWidth={0.8}
                                    strokeDasharray="2,2"
                                  />
                                );
                              })}
                              {[...Array(H - 1)].map((_, i) => {
                                const cy = startY + (i + 1) * scale;
                                return (
                                  <line
                                    key={`sub-grid-h-a-${i}`}
                                    x1={startX}
                                    y1={cy}
                                    x2={startX + W * scale}
                                    y2={cy}
                                    stroke="#94A3B8"
                                    strokeWidth={0.8}
                                    strokeDasharray="2,2"
                                  />
                                );
                              })}

                              {!isSplitSeparated ? (
                                renderCellFormula(
                                  startX,
                                  startY,
                                  W * scale,
                                  H * scale,
                                  H,
                                  W,
                                  H * W,
                                  rightBoundary,
                                  colorA.darkText,
                                  false,
                                  true
                                )
                              ) : (
                                renderCellFormula(
                                  startX,
                                  startY,
                                  W * scale,
                                  H * scale,
                                  `${H}(${num2SplitA} - ${num2SplitB})`,
                                  "",
                                  H * W,
                                  rightBoundary,
                                  colorA.darkText,
                                  false,
                                  true
                                )
                              )}

                              {/* Top bracket for active part (W) */}
                              <line x1={startX + 1} y1={startY - 15} x2={startX + W * scale - 1} y2={startY - 15} stroke="#4A5568" strokeWidth={2.5} />
                              <line x1={startX + 1} y1={startY - 15} x2={startX + 1} y2={startY - 8} stroke="#4A5568" strokeWidth={2.5} />
                              <line x1={startX + W * scale - 1} y1={startY - 15} x2={startX + W * scale - 1} y2={startY - 8} stroke="#4A5568" strokeWidth={2.5} />
                              <text x={startX + (W * scale) / 2} y={startY - 22} textAnchor="middle" fill="#2D3748" fontSize={14} fontWeight="black">{W}</text>

                              {/* Subtracted portion (Width: num2SplitB) with gap pulling it apart! */}
                              <g opacity={1.0}>
                                <rect 
                                  x={startX + W * scale + gap} 
                                  y={startY} 
                                  width={num2SplitB * scale} 
                                  height={H * scale} 
                                  fill={colorB.fill} 
                                  stroke={colorB.stroke} 
                                  strokeWidth={2}
                                />

                                {/* Subtracted internal grid lines */}
                                {[...Array(num2SplitB - 1)].map((_, i) => {
                                  const cx = startX + W * scale + gap + (i + 1) * scale;
                                  return (
                                     <line
                                       key={`sub-grid-v-b-${i}`}
                                       x1={cx}
                                       y1={startY}
                                       x2={cx}
                                       y2={startY + H * scale}
                                       stroke="#94A3B8"
                                       strokeWidth={0.8}
                                       strokeDasharray="2,2"
                                     />
                                   );
                                 })}
                                 {[...Array(H - 1)].map((_, i) => {
                                   const cy = startY + (i + 1) * scale;
                                   return (
                                     <line
                                       key={`sub-grid-h-b-${i}`}
                                       x1={startX + W * scale + gap}
                                       x2={startX + W * scale + gap + num2SplitB * scale}
                                       y1={cy}
                                       y2={cy}
                                       stroke="#94A3B8"
                                       strokeWidth={0.8}
                                       strokeDasharray="2,2"
                                     />
                                   );
                                 })}

                                 {renderCellFormula(
                                   startX + W * scale + gap,
                                   startY,
                                   num2SplitB * scale,
                                   H * scale,
                                   H,
                                   num2SplitB,
                                   H * num2SplitB,
                                   rightBoundary,
                                   colorB.darkText,
                                   true,
                                   true
                                 )}
                              </g>

                              {/* Top bracket for subtracted part (B) */}
                              <line x1={startX + W * scale + gap + 1} y1={startY - 15} x2={startX + (W + num2SplitB) * scale + gap - 1} y2={startY - 15} stroke={isSplitSeparated ? colorB.stroke : "#E53E3E"} strokeWidth={2.5} />
                              <line x1={startX + W * scale + gap + 1} y1={startY - 15} x2={startX + W * scale + gap + 1} y2={startY - 8} stroke={isSplitSeparated ? colorB.stroke : "#E53E3E"} strokeWidth={2.5} />
                              <line x1={startX + (W + num2SplitB) * scale + gap - 1} y1={startY - 15} x2={startX + (W + num2SplitB) * scale + gap - 1} y2={startY - 8} stroke={isSplitSeparated ? colorB.stroke : "#E53E3E"} strokeWidth={2.5} />
                              <text x={startX + W * scale + gap + (num2SplitB * scale) / 2} y={startY - 22} textAnchor="middle" fill={isSplitSeparated ? colorB.text : "#E53E3E"} fontSize={14} fontWeight="black">{num2SplitB}</text>

                              {/* Large bottom bracket showing the original full parent length (A) */}
                              <line x1={startX} y1={startY + H * scale + 15} x2={startX + (W + num2SplitB) * scale + gap} y2={startY + H * scale + 15} stroke="#2C7A7B" strokeWidth={2.5} />
                              <line x1={startX} y1={startY + H * scale + 15} x2={startX} y2={startY + H * scale + 8} stroke="#2C7A7B" strokeWidth={2.5} />
                              <line x1={startX + (W + num2SplitB) * scale + gap} y1={startY + H * scale + 15} x2={startX + (W + num2SplitB) * scale + gap} y2={startY + H * scale + 8} stroke="#2C7A7B" strokeWidth={2.5} />
                              <text x={startX + ((W + num2SplitB) * scale + gap) / 2} y={startY + H * scale + 30} textAnchor="middle" fill="#2C7A7B" fontSize={14} fontWeight="black">საწყისი სიგრძე: {num2SplitA}</text>
                            </>
                          )}

                          {/* Standard left bracket for Height H (num1) */}
                          <line x1={startX - 15} y1={startY + 1} x2={startX - 15} y2={startY + H * scale - 1} stroke="#4A5568" strokeWidth={2.5} />
                          <line x1={startX - 15} y1={startY + 1} x2={startX - 7} y2={startY + 1} stroke="#4A5568" strokeWidth={2.5} />
                          <line x1={startX - 15} y1={startY + H * scale - 1} x2={startX - 7} y2={startY + H * scale - 1} stroke="#4A5568" strokeWidth={2.5} />
                          <text x={startX - 24} y={startY + (H * scale) / 2 + 5} textAnchor="end" fill="#2D3748" fontSize={14} fontWeight="black">{H}</text>
                        </svg>
                      );
                    })()
                  ) : subMode === 'grid' ? (
                    (() => {
                      const startX = 65;
                      const startY = 65;
                      const showLeftCol = W_tens > 0;
                      const showRightCol = W_ones > 0;
                      const showTopRow = H_tens > 0;
                      const showBottomRow = H_ones > 0;

                      const rightBoundary = startX + W * gridScale;
                      let hasOutside = false;
                      if (showLeftCol && showTopRow && (W_tens * gridScale < 90 || H_tens * gridScale < 25)) hasOutside = true;
                      if (showRightCol && showTopRow && (W_ones * gridScale < 90 || H_tens * gridScale < 25)) hasOutside = true;
                      if (showLeftCol && showBottomRow && (W_tens * gridScale < 90 || H_ones * gridScale < 25)) hasOutside = true;
                      if (showRightCol && showBottomRow && (W_ones * gridScale < 90 || H_ones * gridScale < 25)) hasOutside = true;

                      const totalWidth = rightBoundary + (hasOutside ? 165 : 45);
                      const totalHeight = startY + H * gridScale + 45;

                      return (
                        <svg 
                          id="model-grid-svg"
                          width="100%" 
                          height="100%" 
                          viewBox={`0 0 ${totalWidth} ${totalHeight}`} 
                          className="max-w-[410px] h-auto drop-shadow-md select-none font-sans"
                        >
                          {!showNumbers && (
                            <style>{`
                              #model-grid-svg text { display: none !important; }
                            `}</style>
                          )}
                          {showLeftCol && showTopRow && (
                            <rect 
                              x={startX} 
                              y={startY} 
                              width={W_tens * gridScale} 
                              height={H_tens * gridScale} 
                              fill="#EBF8FF" 
                              stroke="#90CDF4" 
                              strokeWidth={1.5}
                            />
                          )}
                          {showRightCol && showTopRow && (
                            <rect 
                              x={startX + W_tens * gridScale} 
                              y={startY} 
                              width={W_ones * gridScale} 
                              height={H_tens * gridScale} 
                              fill="#FEFCBF" 
                              stroke="#F6E05E" 
                              strokeWidth={1.5}
                            />
                          )}
                          {showLeftCol && showBottomRow && (
                            <rect 
                              x={startX} 
                              y={startY + H_tens * gridScale} 
                              width={W_tens * gridScale} 
                              height={H_ones * gridScale} 
                              fill="#E6FFFA" 
                              stroke="#81E6D9" 
                              strokeWidth={1.5}
                            />
                          )}
                          {showRightCol && showBottomRow && (
                            <rect 
                              x={startX + W_tens * gridScale} 
                              y={startY + H_tens * gridScale} 
                              width={W_ones * gridScale} 
                              height={H_ones * gridScale} 
                              fill="#EBF4FF" 
                              stroke="#BEE3F8" 
                              strokeWidth={1.5}
                            />
                          )}

                          {[...Array(W - 1)].map((_, i) => {
                            const colIdx = i + 1;
                            const isSplit = colIdx === W_tens;
                            return (
                              <line
                                key={`v-${colIdx}`}
                                x1={startX + colIdx * gridScale}
                                y1={startY}
                                x2={startX + colIdx * gridScale}
                                y2={startY + H * gridScale}
                                stroke={isSplit ? "#2C5282" : "#94A3B8"}
                                strokeWidth={isSplit ? 2.5 : 0.8}
                                strokeDasharray={isSplit ? "0" : "2,2"}
                              />
                            );
                          })}

                          {[...Array(H - 1)].map((_, i) => {
                            const rowIdx = i + 1;
                            const isSplit = rowIdx === H_tens;
                            return (
                              <line
                                key={`h-${rowIdx}`}
                                x1={startX}
                                y1={startY + rowIdx * gridScale}
                                x2={startX + W * gridScale}
                                y2={startY + rowIdx * gridScale}
                                stroke={isSplit ? "#2C5282" : "#94A3B8"}
                                strokeWidth={isSplit ? 2.5 : 0.8}
                                strokeDasharray={isSplit ? "0" : "2,2"}
                              />
                            );
                          })}

                          <rect 
                            x={startX} 
                            y={startY} 
                            width={W * gridScale} 
                            height={H * gridScale} 
                            fill="none" 
                            stroke="#4A5568" 
                            strokeWidth={2.5} 
                          />

                          {showLeftCol && (
                            <>
                              <line x1={startX + 1} y1={startY - 15} x2={startX + W_tens * gridScale - 1} y2={startY - 15} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX + 1} y1={startY - 15} x2={startX + 1} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX + W_tens * gridScale - 1} y1={startY - 15} x2={startX + W_tens * gridScale - 1} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                              <text x={startX + (W_tens * gridScale) / 2} y={startY - 22} textAnchor="middle" fill="#2D3748" fontSize={11} fontWeight="black">{W_tens}</text>
                            </>
                          )}
                          {showRightCol && (
                            <>
                              <line x1={startX + W_tens * gridScale + 1} y1={startY - 15} x2={startX + W * gridScale - 1} y2={startY - 15} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX + W_tens * gridScale + 1} y1={startY - 15} x2={startX + W_tens * gridScale + 1} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX + W * gridScale - 1} y1={startY - 15} x2={startX + W * gridScale - 1} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                              <text x={startX + W_tens * gridScale + (W_ones * gridScale) / 2} y={startY - 22} textAnchor="middle" fill="#2D3748" fontSize={11} fontWeight="black">{W_ones}</text>
                            </>
                          )}
                          <line x1={startX} y1={startY - 38} x2={startX + W * gridScale} y2={startY - 38} stroke="#2C7A7B" strokeWidth={2} />
                          <line x1={startX} y1={startY - 38} x2={startX} y2={startY - 32} stroke="#2C7A7B" strokeWidth={2} />
                          <line x1={startX + W * gridScale} y1={startY - 38} x2={startX + W * gridScale} y2={startY - 32} stroke="#2C7A7B" strokeWidth={2} />
                          <text x={startX + (W * gridScale) / 2} y={startY - 45} textAnchor="middle" fill="#2C7A7B" fontSize={13} fontWeight="black">{W}</text>

                          {showTopRow && (
                            <>
                              <line x1={startX - 15} y1={startY + 1} x2={startX - 15} y2={startY + H_tens * gridScale - 1} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX - 15} y1={startY + 1} x2={startX - 10} y2={startY + 1} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX - 15} y1={startY + H_tens * gridScale - 1} x2={startX - 10} y2={startY + H_tens * gridScale - 1} stroke="#4A5568" strokeWidth={1.5} />
                              <text x={startX - 22} y={startY + (H_tens * gridScale) / 2 + 3} textAnchor="end" fill="#2D3748" fontSize={11} fontWeight="black">{H_tens}</text>
                            </>
                          )}
                          {showBottomRow && (
                            <>
                              <line x1={startX - 15} y1={startY + H_tens * gridScale + 1} x2={startX - 15} y2={startY + H * gridScale - 1} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX - 15} y1={startY + H_tens * gridScale + 1} x2={startX - 10} y2={startY + H_tens * gridScale + 1} stroke="#4A5568" strokeWidth={1.5} />
                              <line x1={startX - 15} y1={startY + H * gridScale - 1} x2={startX - 10} y2={startY + H * gridScale - 1} stroke="#4A5568" strokeWidth={1.5} />
                              <text x={startX - 22} y={startY + H_tens * gridScale + (H_ones * gridScale) / 2 + 3} textAnchor="end" fill="#2D3748" fontSize={11} fontWeight="black">{H_ones}</text>
                            </>
                          )}
                          <line x1={startX - 38} y1={startY} x2={startX - 38} y2={startY + H * gridScale} stroke="#2C7A7B" strokeWidth={2} />
                          <line x1={startX - 38} y1={startY} x2={startX - 32} y2={startY} stroke="#2C7A7B" strokeWidth={2} />
                          <line x1={startX - 38} y1={startY + H * gridScale} x2={startX - 32} y2={startY + H * gridScale} stroke="#2C7A7B" strokeWidth={2} />
                          <text x={startX - 45} y={startY + (H * gridScale) / 2 + 4} textAnchor="middle" transform={`rotate(-90, ${startX - 45}, ${startY + (H * gridScale) / 2})`} fill="#2C7A7B" fontSize={13} fontWeight="black">{H}</text>

                          {showLeftCol && showTopRow && renderCellFormula(
                            startX,
                            startY,
                            W_tens * gridScale,
                            H_tens * gridScale,
                            H_tens,
                            W_tens,
                            W_tens * H_tens,
                            rightBoundary,
                            "#1A365D",
                            false,
                            true
                          )}

                          {showRightCol && showTopRow && renderCellFormula(
                            startX + W_tens * gridScale,
                            startY,
                            W_ones * gridScale,
                            H_tens * gridScale,
                            H_tens,
                            W_ones,
                            W_ones * H_tens,
                            rightBoundary,
                            "#975A16",
                            false,
                            true
                          )}

                          {showLeftCol && showBottomRow && renderCellFormula(
                            startX,
                            startY + H_tens * gridScale,
                            W_tens * gridScale,
                            H_ones * gridScale,
                            H_ones,
                            W_tens,
                            W_tens * H_ones,
                            rightBoundary,
                            "#1C3D32",
                            false,
                            true
                          )}

                          {showRightCol && showBottomRow && renderCellFormula(
                            startX + W_tens * gridScale,
                            startY + H_tens * gridScale,
                            W_ones * gridScale,
                            H_ones * gridScale,
                            H_ones,
                            W_ones,
                            W_ones * H_ones,
                            rightBoundary,
                            "#1A365D",
                            false,
                            true
                          )}
                        </svg>
                      );
                    })()
                  ) : (
                    (() => {
                      const startX = 75;
                      const startY = 75;
                      const rightBoundary = startX + areaGridWidth;
                      let hasOutside = false;
                      {
                        let currY = startY;
                        for (let r = 0; r < parts2.length; r++) {
                          const currentH = rowHeights[r];
                          let currX = startX;
                          for (let c = 0; c < parts1.length; c++) {
                            const currentW = colWidths[c];
                            if (currentW < 90 || currentH < 25) {
                              hasOutside = true;
                            }
                            currX += currentW;
                          }
                          currY += currentH;
                        }
                      }
                      const totalWidth = rightBoundary + (hasOutside ? 165 : 45);
                      const totalHeight = startY + areaGridHeight + 45;

                      return (
                        <svg 
                          id="model-area-svg"
                          width="100%" 
                          height="100%" 
                          viewBox={`0 0 ${totalWidth} ${totalHeight}`} 
                          className="max-w-[500px] h-auto drop-shadow-md select-none font-sans"
                        >
                          {(() => {
                            let currY = startY;
                            const rects = [];

                            for (let r = 0; r < parts2.length; r++) {
                              const rVal = parts2[r].value;
                              const rLabel = parts2[r].label;
                              const currentH = rowHeights[r];

                              let currX = startX;
                              for (let c = 0; c < parts1.length; c++) {
                                const cVal = parts1[c].value;
                                const cLabel = parts1[c].label;
                                const currentW = colWidths[c];
                                const cellStyle = getCellColor(r, c);

                                rects.push(
                                  <g key={`rect-${r}-${c}`}>
                                    <rect 
                                      x={currX} 
                                      y={currY} 
                                      width={currentW} 
                                      height={currentH} 
                                      fill={cellStyle.svgFill} 
                                      stroke={cellStyle.svgStroke} 
                                      strokeWidth={2}
                                    />
                                    {renderCellFormula(
                                      currX,
                                      currY,
                                      currentW,
                                      currentH,
                                      rLabel,
                                      cLabel,
                                      cVal * rVal,
                                      rightBoundary,
                                      "#1A202C",
                                      false,
                                      true
                                    )}
                                  </g>
                                );

                                currX += currentW;
                              }
                              currY += currentH;
                            }
                            return rects;
                          })()}

                          {(() => {
                            let currX = startX;
                            const topBrackets = [];
                            for (let c = 0; c < parts1.length; c++) {
                              const label = parts1[c].label;
                              const w = colWidths[c];
                              topBrackets.push(
                                <g key={`tb-${c}`}>
                                  <line x1={currX + 2} y1={startY - 15} x2={currX + w - 2} y2={startY - 15} stroke="#4A5568" strokeWidth={1.5} />
                                  <line x1={currX + 2} y1={startY - 15} x2={currX + 2} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                                  <line x1={currX + w - 2} y1={startY - 15} x2={currX + w - 2} y2={startY - 10} stroke="#4A5568" strokeWidth={1.5} />
                                  {showOuterDimensions && (
                                    <text x={currX + w / 2} y={startY - 22} textAnchor="middle" fill="#4A5568" fontSize={11} fontWeight="black">{label}</text>
                                  )}
                                </g>
                              );
                              currX += w;
                            }
                            return topBrackets;
                          })()}
                          <line x1={startX} y1={startY - 38} x2={startX + areaGridWidth} y2={startY - 38} stroke="#2C7A7B" strokeWidth={2.5} />
                          <line x1={startX} y1={startY - 38} x2={startX} y2={startY - 32} stroke="#2C7A7B" strokeWidth={2.5} />
                          <line x1={startX + areaGridWidth} y1={startY - 38} x2={startX + areaGridWidth} y2={startY - 32} stroke="#2C7A7B" strokeWidth={2.5} />
                          {showOuterDimensions && (
                            <text x={startX + areaGridWidth / 2} y={startY - 45} textAnchor="middle" fill="#2C7A7B" fontSize={14} fontWeight="black">{renderedN1}</text>
                          )}

                          {(() => {
                            let currY = startY;
                            const leftBrackets = [];
                            for (let r = 0; r < parts2.length; r++) {
                              const label = parts2[r].label;
                              const h = rowHeights[r];
                              leftBrackets.push(
                                <g key={`lb-${r}`}>
                                  <line x1={startX - 15} y1={currY + 2} x2={startX - 15} y2={currY + h - 2} stroke="#4A5568" strokeWidth={1.5} />
                                  <line x1={startX - 15} y1={currY + 2} x2={startX - 10} y2={currY + 2} stroke="#4A5568" strokeWidth={1.5} />
                                  <line x1={startX - 15} y1={currY + h - 2} x2={startX - 10} y2={currY + h - 2} stroke="#4A5568" strokeWidth={1.5} />
                                  {showOuterDimensions && (
                                    <text x={startX - 22} y={currY + h / 2 + 3} textAnchor="end" fill="#4A5568" fontSize={11} fontWeight="black">{label}</text>
                                  )}
                                </g>
                              );
                              currY += h;
                            }
                            return leftBrackets;
                          })()}
                          <line x1={startX - 38} y1={startY} x2={startX - 38} y2={startY + areaGridHeight} stroke="#2C7A7B" strokeWidth={2.5} />
                          <line x1={startX - 38} y1={startY} x2={startX - 32} y2={startY} stroke="#2C7A7B" strokeWidth={2.5} />
                          <line x1={startX - 38} y1={startY + areaGridHeight} x2={startX - 32} y2={startY + areaGridHeight} stroke="#2C7A7B" strokeWidth={2.5} />
                          {showOuterDimensions && (
                            <text x={startX - 45} y={startY + areaGridHeight / 2 + 4} textAnchor="middle" transform={`rotate(-90, ${startX - 45}, ${startY + areaGridHeight / 2})`} fill="#2C7A7B" fontSize={14} fontWeight="black">{renderedN2}</text>
                          )}
                        </svg>
                      );
                    })()
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3 w-full">
                  {subMode === 'single_split' && (
                    <div>
                      {!isSplitSeparated ? (
                        <button
                          onClick={() => setIsSplitSeparated(true)}
                          className="flex items-center gap-2 py-3 px-6 bg-[#38B2AC] hover:bg-[#319795] text-white font-extrabold rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 text-sm"
                          id="split-next-btn"
                        >
                          <span>შემდეგი (გამოყოფა) ➡️</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => setIsSplitSeparated(false)}
                          className="flex items-center gap-2 py-2.5 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl border border-slate-200 hover:border-slate-300 transition-all cursor-pointer text-xs"
                          id="split-combine-btn"
                        >
                          <span>🔄 შეერთება ორმხრივად</span>
                        </button>
                      )}
                    </div>
                  )}

                  <button
                    onClick={handleDownloadImage}
                    className="flex items-center gap-2 py-3 px-6 bg-[#38B2AC] hover:bg-[#319795] text-white font-extrabold rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 text-sm"
                    id="download-model-btn"
                    title="ჩამოტვირთე მოდელი სურათად"
                  >
                    <Download size={16} />
                    <span>ნახაზის ჩამოტვირთვა (JPG) 📥</span>
                  </button>
                </div>

                {/* რიცხვების ჩვენება ჩამრთველი */}
                <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  {subMode === 'area' ? (
                    <>
                      <label className="inline-flex items-center gap-2.5 cursor-pointer text-slate-700 hover:text-slate-950 transition-colors py-2.5 px-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-black shadow-sm select-none">
                        <input 
                          type="checkbox" 
                          id="toggle-show-inner-areas"
                          checked={showInnerAreas}
                          onChange={(e) => setShowInnerAreas(e.target.checked)}
                          className="w-4 h-4 text-[#38B2AC] bg-white border-slate-300 rounded focus:ring-[#38B2AC] focus:ring-2 accent-[#38B2AC] cursor-pointer"
                        />
                        <span>🔢 შიდა ფართობების (გამოთვლების) ჩვენება</span>
                      </label>

                      <label className="inline-flex items-center gap-2.5 cursor-pointer text-slate-700 hover:text-slate-950 transition-colors py-2.5 px-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-black shadow-sm select-none">
                        <input 
                          type="checkbox" 
                          id="toggle-show-outer-dimensions"
                          checked={showOuterDimensions}
                          onChange={(e) => setShowOuterDimensions(e.target.checked)}
                          className="w-4 h-4 text-[#38B2AC] bg-white border-slate-300 rounded focus:ring-[#38B2AC] focus:ring-2 accent-[#38B2AC] cursor-pointer"
                        />
                        <span>📏 გვერდების დანაყოფების (ზომების) ჩვენება</span>
                      </label>
                    </>
                  ) : (
                    <label className="inline-flex items-center gap-2.5 cursor-pointer text-slate-700 hover:text-slate-950 transition-colors py-2 px-4 bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-2xl text-xs font-black shadow-sm select-none">
                      <input 
                        type="checkbox" 
                        id="toggle-show-numbers"
                        checked={showNumbers}
                        onChange={(e) => setShowNumbers(e.target.checked)}
                        className="w-4 h-4 text-[#38B2AC] bg-white border-slate-300 rounded focus:ring-[#38B2AC] focus:ring-2 accent-[#38B2AC] cursor-pointer"
                      />
                      <span>🔢 რიცხვების ჩვენება ნახაზზე</span>
                    </label>
                  )}
                </div>

                <div className="mt-8 bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm w-full text-left">
                  <h4 className="font-extrabold text-[#234E52] text-md mb-4 flex items-center gap-2">
                    <Sparkles size={18} className="text-[#38B2AC]" />
                    ნაბიჯ-ნაბიჯ გამოთვლა:
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-3">
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                        <div className="text-[10px] text-slate-400 font-black mb-1.5 uppercase">
                          {subMode === 'single_split' ? 'დავშალოთ მხოლოდ ერთი თანამამრავლი:' : 'თანამამრავლების დაშლა:'}
                        </div>
                        <div className="font-extrabold text-[#2C7A7B] text-sm flex flex-col gap-1.5">
                          <div>
                            {subMode === 'single_split' ? (
                              <span>• {renderedN1} (არ დავშალოთ)</span>
                            ) : (
                              <span>
                                • {renderedN1} = {subMode === 'grid' 
                                  ? `${W_tens} + ${W_ones}` 
                                  : parts1.map(p => p.label).join(' + ')
                                }
                              </span>
                            )}
                          </div>
                          <div>
                            • {renderedN2} = {subMode === 'single_split'
                              ? num2SplitType === 'add'
                                ? `${num2SplitA} + ${num2SplitB}`
                                : `${num2SplitA} - ${num2SplitB}`
                              : subMode === 'grid' 
                                ? `${H_tens} + ${H_ones}` 
                                : parts2.map(p => p.label).join(' + ')
                            }
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                        <div className="text-[10px] text-slate-400 font-black mb-2 uppercase">
                          {subMode === 'area' ? 'შუა ნაწილების ფართობები:' : 'უჯრების რაოდენობა:'}
                        </div>
                        <div className="flex flex-col gap-2">
                          {subMode === 'single_split' ? (
                            (() => {
                              const colorAObj = getPastelColor(splitColorA);
                              const colorBObj = getPastelColor(splitColorB);
                              return num2SplitType === 'add' ? (
                                <>
                                  <div className="flex items-center gap-2 text-xs font-bold">
                                    <span className="w-2.5 h-2.5 rounded border" style={{ backgroundColor: colorAObj.fill, borderColor: colorAObj.stroke }} />
                                    <span>{renderedN1} × {num2SplitA} = <strong>{renderedN1 * num2SplitA}</strong></span>
                                  </div>
                                  <div className="flex items-center gap-2 text-xs font-bold">
                                    <span className="w-2.5 h-2.5 rounded border" style={{ backgroundColor: colorBObj.fill, borderColor: colorBObj.stroke }} />
                                    <span>{renderedN1} × {num2SplitB} = <strong>{renderedN1 * num2SplitB}</strong></span>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="flex items-center gap-2 text-xs font-bold">
                                    <span className="w-2.5 h-2.5 rounded border" style={{ backgroundColor: colorAObj.fill, borderColor: colorAObj.stroke }} />
                                    <span>{renderedN1} × {num2SplitA} = <strong>{renderedN1 * num2SplitA}</strong></span>
                                  </div>
                                  <div className="flex items-center gap-2 text-xs font-bold text-red-600">
                                    <span className="w-2.5 h-2.5 rounded border border-dashed" style={{ backgroundColor: colorBObj.fill, borderColor: colorBObj.stroke }} />
                                    <span>აკლდება: {renderedN1} × {num2SplitB} = <strong>{renderedN1 * num2SplitB}</strong></span>
                                  </div>
                                </>
                              );
                            })()
                          ) : subMode === 'grid' ? (
                            <>
                              {W_tens > 0 && H_tens > 0 && (
                                <div className="flex items-center gap-2 text-xs font-bold">
                                  <span className="w-2.5 h-2.5 rounded bg-sky-500" />
                                  <span>{H_tens} × {W_tens} = <strong>{H_tens * W_tens}</strong></span>
                                </div>
                              )}
                              {W_ones > 0 && H_tens > 0 && (
                                <div className="flex items-center gap-2 text-xs font-bold">
                                  <span className="w-2.5 h-2.5 rounded bg-yellow-400" />
                                  <span>{H_tens} × {W_ones} = <strong>{H_tens * W_ones}</strong></span>
                                </div>
                              )}
                              {W_tens > 0 && H_ones > 0 && (
                                <div className="flex items-center gap-2 text-xs font-bold">
                                  <span className="w-2.5 h-2.5 rounded bg-teal-400" />
                                  <span>{H_ones} × {W_tens} = <strong>{H_ones * W_tens}</strong></span>
                                </div>
                              )}
                              {W_ones > 0 && H_ones > 0 && (
                                <div className="flex items-center gap-2 text-xs font-bold">
                                  <span className="w-2.5 h-2.5 rounded bg-blue-400" />
                                  <span>{H_ones} × {W_ones} = <strong>{H_ones * W_ones}</strong></span>
                                </div>
                              )}
                            </>
                          ) : (
                            parts2.flatMap((rPart, rIndex) => 
                              parts1.map((cPart, cIndex) => {
                                const product = cPart.value * rPart.value;
                                const cellTheme = getCellColor(rIndex, cIndex);
                                return (
                                  <div key={`part-${rIndex}-${cIndex}`} className="flex items-center gap-2 text-xs font-bold">
                                    <span className={`w-2.5 h-2.5 rounded ${cellTheme.color}`} />
                                    <span>{rPart.label} × {cPart.label} = <strong>{formatNumber(product)}</strong></span>
                                  </div>
                                );
                              })
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-[#E6FFFA] to-white p-5 rounded-2.5xl border border-[#B2F5EA] flex flex-col justify-between shadow-sm">
                      <div>
                        <div className="text-[10px] font-black text-teal-800 uppercase tracking-widest mb-3">სრული ფართობის ჯამი:</div>
                        
                        <div className="flex flex-col gap-1.5 font-bold text-[#234E52] text-xs mb-4 bg-white/60 p-3.5 rounded-xl border border-teal-100">
                          {subMode === 'single_split' ? (
                            num2SplitType === 'add' ? (
                              <>
                                {renderedN1 * num2SplitA} + {renderedN1 * num2SplitB} =
                              </>
                            ) : (
                              <>
                                {renderedN1 * num2SplitA} - {renderedN1 * num2SplitB} =
                              </>
                            )
                          ) : subMode === 'grid' ? (
                            <>
                              {[
                                W_tens > 0 && H_tens > 0 ? W_tens * H_tens : null,
                                W_ones > 0 && H_tens > 0 ? W_ones * H_tens : null,
                                W_tens > 0 && H_ones > 0 ? W_tens * H_ones : null,
                                W_ones > 0 && H_ones > 0 ? W_ones * H_ones : null
                              ]
                                .filter(v => v !== null)
                                .join(' + ')
                              } = 
                            </>
                          ) : (
                            <>
                              {parts2.flatMap(r => parts1.map(c => c.value * r.value)).join(' + ')} =
                            </>
                          )}
                        </div>
                      </div>

                      <div className="bg-[#2C7A7B] text-white p-4.5 rounded-2xl flex items-center justify-between shadow-md">
                        <span className="text-xs font-black uppercase">პასუხი შერწყმით:</span>
                        <span className="text-2xl font-black">{formatNumber(renderedN1 * renderedN2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>('learn');
  const [difficulty, setDifficulty] = useState<Difficulty>('standard');
  const [visualExampleIndex, setVisualExampleIndex] = useState(0);
  const [step, setStep] = useState<Step>('initial');
  const [problem, setProblem] = useState<Problem>(() => ({ num1: 123, num2: 4 }));
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [partialAnswers, setPartialAnswers] = useState<string[][]>([[], []]);
  const [carryAnswers, setCarryAnswers] = useState<Record<string, string>>({});
  const [testScore, setTestScore] = useState(0);
  const [testCount, setTestCount] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isSolved, setIsSolved] = useState(false);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [customInput, setCustomInput] = useState({ n1: '', n2: '' });
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 1024);
  const [showCarriesOnFinal, setShowCarriesOnFinal] = useState(true);

  // New state variables for Cover page, Collapsible Sidebar menu & Practice sequence counting
  const [showCover, setShowCover] = useState(true);
  const [practiceProblemIndex, setPracticeProblemIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 1024;
      setIsMobileView(isMobile);
      // Automatically keep sidebar open only on desktop
      setIsSidebarOpen(!isMobile);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (step === 'final') {
      setShowCarriesOnFinal(true);
      const timer = setTimeout(() => setShowCarriesOnFinal(false), 2000);
      return () => clearTimeout(timer);
    } else {
      setShowCarriesOnFinal(true);
    }
  }, [step]);

  const formatNumber = (num: number) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  const generateProblem = (mode: AppMode, diff: Difficulty, nextPracticeIndex?: number) => {
    let n1, n2;
    const currentPracticeIndex = nextPracticeIndex !== undefined ? nextPracticeIndex : practiceProblemIndex;

    if (mode === 'visual') {
      // Progression: 
      // 0: 1-digit by 1-digit (n2 <= 5)
      // 1-3: 2-digit (n1 < 40) by 1-digit (n2 <= 5)
      // 4+: 3-digit (ranges) by 1-digit (2-5)
      if (visualExampleIndex === 0) {
        n1 = Math.floor(Math.random() * 9) + 1;
        n2 = Math.floor(Math.random() * 5) + 1; // 1-5
      } else if (visualExampleIndex >= 1 && visualExampleIndex <= 3) {
        n1 = Math.floor(Math.random() * 30) + 10; // 10-39
        n2 = Math.floor(Math.random() * 5) + 1; // 1-5
      } else {
        const ranges = [[100, 150], [200, 250], [300, 350]];
        const range = ranges[Math.floor(Math.random() * ranges.length)];
        n1 = Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
        n2 = Math.floor(Math.random() * 5) + 1; // 1-5
      }
      setVisualExampleIndex(prev => prev + 1);
    } else if (mode === 'learn') {
      // Learn - 1: 3-digit by 1-digit
      n1 = Math.floor(Math.random() * 899) + 100;
      n2 = Math.floor(Math.random() * 8) + 2; // 2 to 9
    } else if (mode === 'learn2') {
      // Learn - 2: 3-digit by 2-digit
      n1 = Math.floor(Math.random() * 899) + 100;
      n2 = Math.floor(Math.random() * 89) + 10; // 10 to 99
    } else if (mode === 'area_model') {
      n1 = 15;
      n2 = 12;
    } else if (mode === 'practice') {
      // Practice mode: after 4 standard single-digit multipliers, show 2 two-digit multipliers!
      const cycleIndex = currentPracticeIndex % 6; // 0, 1, 2, 3 are single-digit. 4, 5 are double-digit
      if (cycleIndex < 4) {
        if (diff === 'standard') {
          n1 = Math.floor(Math.random() * 899) + 100; // 3-digit
          n2 = Math.floor(Math.random() * 8) + 2;   // 1-digit (2 to 9)
        } else {
          n1 = Math.floor(Math.random() * 89999) + 1000; // 4-5 digit
          n2 = Math.floor(Math.random() * 8) + 2;      // 1-digit (2 to 9)
        }
      } else {
        if (diff === 'standard') {
          // 2 pieces of two-digit multiplication
          n1 = Math.floor(Math.random() * 89) + 10;  // 2-digit
          n2 = Math.floor(Math.random() * 89) + 10;  // 2-digit multiplier
        } else {
          n1 = Math.floor(Math.random() * 89999) + 1000; // 4-5 digit
          n2 = Math.floor(Math.random() * 89) + 10;     // 2-digit multiplier
        }
      }
    } else {
      // Standard: 3-digit by 1-digit
      // Advanced: 4-5 digit by 1-digit or 2-digit
      if (diff === 'standard') {
        n1 = Math.floor(Math.random() * 899) + 100;
        n2 = Math.floor(Math.random() * 8) + 2;
      } else {
        const roll = Math.random();
        if (roll < 0.5) {
          // 4-5 digit by 1-digit
          n1 = Math.floor(Math.random() * 89999) + 1000;
          n2 = Math.floor(Math.random() * 8) + 2;
        } else {
          // 4-5 digit by 2-digit
          n1 = Math.floor(Math.random() * 89999) + 1000;
          n2 = Math.floor(Math.random() * 89) + 10;
        }
      }
    }
    setProblem({ num1: n1, num2: n2 });
    setStep('initial');
    setUserAnswers([]);
    setPartialAnswers([[], []]);
    setCarryAnswers({});
    setAttempts(0);
    setIsSolved(false);
    setShowFeedback(null);
  };

  const handleModeChange = (mode: AppMode) => {
    setAppMode(mode);
    if (mode === 'visual') setVisualExampleIndex(0);
    if (mode === 'practice') {
      setPracticeProblemIndex(0);
      generateProblem(mode, difficulty, 0);
    } else {
      generateProblem(mode, difficulty);
    }
    if (mode === 'test') {
      setTestScore(0);
      setTestCount(0);
    }
    // Close sidebar on mobile after selecting a mode
    if (isMobileView) {
      setIsSidebarOpen(false);
    }
  };

  const applyCustomProblem = () => {
    const n1 = parseInt(customInput.n1);
    const n2 = parseInt(customInput.n2);
    if (!isNaN(n1) && !isNaN(n2)) {
      const result = n1 * n2;
      if (result.toString().length <= 8) {
        setProblem({ num1: n1, num2: n2 });
        setStep('initial');
        setUserAnswers([]);
        setCarryAnswers({});
        setShowFeedback(null);
      } else {
        alert("პასუხი არ უნდა აღემატებოდეს 8 ნიშნას");
      }
    }
  };

  const handleDifficultyChange = (diff: Difficulty) => {
    setDifficulty(diff);
    generateProblem(appMode, diff);
  };

  const num1Digits = useMemo(() => problem.num1.toString().split('').map(Number), [problem]);
  const num2Digits = useMemo(() => problem.num2.toString().split('').map(Number), [problem]);
  const resultDigits = useMemo(() => (problem.num1 * problem.num2).toString().split('').map(Number), [problem]);

  const calculatedCarriesOnes = useMemo(() => {
    const c: number[] = [];
    let carry = 0;
    const digits = [...num1Digits].reverse();
    const multiplier = problem.num2 > 9 ? num2Digits[num2Digits.length - 1] : problem.num2;
    for (let i = 0; i < digits.length; i++) {
      const prod = digits[i] * multiplier + carry;
      carry = Math.floor(prod / 10);
      c.push(carry);
    }
    return c;
  }, [num1Digits, problem.num2, num2Digits]);

  const calculatedCarriesTens = useMemo(() => {
    if (problem.num2 <= 9) return [];
    const c: number[] = [];
    let carry = 0;
    const digits = [...num1Digits].reverse();
    const multiplier = num2Digits[num2Digits.length - 2];
    for (let i = 0; i < digits.length; i++) {
      const prod = digits[i] * multiplier + carry;
      carry = Math.floor(prod / 10);
      c.push(carry);
    }
    return c;
  }, [num1Digits, problem.num2, num2Digits]);

  // Long multiplication logic for UI
  const partialProducts = useMemo(() => {
    const products: number[] = [];
    for (let i = num2Digits.length - 1; i >= 0; i--) {
      products.push(problem.num1 * num2Digits[i] * Math.pow(10, num2Digits.length - 1 - i));
    }
    return products;
  }, [problem, num1Digits, num2Digits]);

  const getDigitColor = (index: number, total: number) => {
    const pos = total - 1 - index;
    if (pos === 0) return '#FF9800';
    if (pos === 1) return '#2196F3';
    if (pos === 2) return '#4CAF50';
    if (pos === 3) return '#9C27B0';
    if (pos === 4) return '#1A237E';
    return '#607D8B';
  };

  const getLearnExplanation = () => {
    const d1 = num1Digits;
    const d2 = num2Digits;
    const n2 = problem.num2;

    if (step === 'initial') return `დავიწყოთ ${problem.num1} × ${n2}-ის გამოთვლა ქვეშმიწერით.`;
    if (step === 'final') return "გამრავლება დასრულებულია! შევკრიბოთ მიღებული შედეგები.";

    if (n2 <= 9) {
      const idxMap: Record<string, number> = { multiply_ones: 0, multiply_tens: 1, multiply_hundreds: 2 };
      const idx = idxMap[step];
      if (idx === undefined) return '';
      
      const val = d1[d1.length - 1 - idx] || 0;
      const carryIn = idx > 0 ? calculatedCarriesOnes[idx - 1] : 0;
      const prod = val * n2;
      const total = prod + carryIn;
      const write = total % 10;
      const carryOut = Math.floor(total / 10);

      let text = `${val} × ${n2} = ${prod}.`;
      if (carryIn > 0) text = `${val} × ${n2} = ${prod}. ${prod} + ${carryIn} (დამახსოვრებული) = ${total}.`;
      
      const isLast = idx === d1.length - 1;
      if (isLast) {
        text += ` ვწერთ ${total}-ს.`;
      } else {
        if (carryOut > 0) text += ` ვწერთ ${write}-ს, ვიმახსოვრებთ ${carryOut}-ს.`;
        else text += ` ვწერთ ${write}-ს.`;
      }
      return text;
    } else {
      const mOnes = d2[d2.length - 1];
      const mTens = d2[d2.length - 2];

      if (step.startsWith('row1_')) {
        const idxMap: Record<string, number> = { row1_ones: 0, row1_tens: 1, row1_hundreds: 2 };
        const idx = idxMap[step];
        const val = d1[d1.length - 1 - idx] || 0;
        const carryIn = idx > 0 ? calculatedCarriesOnes[idx - 1] : 0;
        const prod = val * mOnes;
        const total = prod + carryIn;
        const isLast = idx === d1.length - 1;
        
        let text = `პირველი სტრიქონი (ვამრავლებთ ${mOnes}-ზე): ${val} × ${mOnes} = ${prod}.`;
        if (carryIn > 0) text += ` ${prod} + ${carryIn} = ${total}.`;
        text += isLast ? ` ვწერთ ${total}-ს.` : ` ვწერთ ${total % 10}-ს, ვიმახსოვრებთ ${Math.floor(total / 10)}-ს.`;
        return text;
      }
      if (step.startsWith('row2_')) {
        const idxMap: Record<string, number> = { row2_ones: 0, row2_tens: 1, row2_hundreds: 2 };
        const idx = idxMap[step];
        const val = d1[d1.length - 1 - idx] || 0;
        const carryIn = idx > 0 ? calculatedCarriesTens[idx - 1] : 0;
        const prod = val * mTens;
        const total = prod + carryIn;
        const isLast = idx === d1.length - 1;

        let text = `მეორე სტრიქონი (ვამრავლებთ ${mTens}-ზე): ${val} × ${mTens} = ${prod}.`;
        if (carryIn > 0) text += ` ${prod} + ${carryIn} = ${total}.`;
        text += isLast ? ` ვწერთ ${total}-ს.` : ` ვწერთ ${total % 10}-ს, ვიმახსოვრებთ ${Math.floor(total / 10)}-ს.`;
        if (idx === 0) text += ` (ვწერთ ათეულების ქვეშ, ამიტომ ბოლოში ვამატებთ 0-ს)`;
        return text;
      }
    }
    return '';
  };

  const getPartialRowString = (rowIdx: number) => {
    const full = (problem.num1 * num2Digits[num2Digits.length - 1 - rowIdx]).toString();
    if (step === 'final') return full;
    
    const prefix = rowIdx === 0 ? 'row1_' : 'row2_';
    if (!step.startsWith(prefix)) {
      if (rowIdx === 0 && (step.startsWith('row2_') || step === 'final')) return full;
      return '';
    }

    const stepIdxMap: Record<string, number> = { ones: 0, tens: 1, hundreds: 2 };
    const part = step.split('_')[1];
    const currentIdx = stepIdxMap[part];
    
    if (currentIdx >= num1Digits.length - 1) return full;
    return full.slice(-(currentIdx + 1));
  };

  const checkAnswer = () => {
    const fullAnswer = userAnswers.join('');
    const correctAnswer = (problem.num1 * problem.num2).toString();
    
    let isCorrect = fullAnswer === correctAnswer;

    // For 2-digit multipliers, also check partial products if in practice mode
    if (appMode === 'practice' && problem.num2 > 9) {
      const p1 = partialAnswers[0].join('');
      const p2 = partialAnswers[1].join('');
      const correctP1 = (problem.num1 * num2Digits[num2Digits.length - 1]).toString();
      const correctP2 = (problem.num1 * num2Digits[num2Digits.length - 2]).toString();
      if (p1 !== correctP1 || p2 !== correctP2) {
        isCorrect = false;
      }
    }
    
    if (isCorrect) {
      setShowFeedback('correct');
      if (appMode === 'test') setTestScore(s => s + 1);
      if (appMode === 'practice') {
        setTimeout(() => {
          setIsSolved(true);
          setPracticeProblemIndex(prev => {
            const nextIdx = prev + 1;
            generateProblem(appMode, difficulty, nextIdx);
            return nextIdx;
          });
        }, 1500);
      }
    } else {
      setAttempts(prev => prev + 1);
      setShowFeedback('wrong');
      if (attempts >= 2) {
        setUserAnswers(correctAnswer.split(''));
        if (problem.num2 > 9) {
          const correctP1 = (problem.num1 * num2Digits[num2Digits.length - 1]).toString();
          const correctP2 = (problem.num1 * num2Digits[num2Digits.length - 2]).toString();
          setPartialAnswers([correctP1.split(''), correctP2.split('')]);
        }
      }
    }

    if (appMode === 'test') {
      setTestCount(c => c + 1);
      setTimeout(() => generateProblem(appMode, difficulty), 1500);
    }

    setTimeout(() => setShowFeedback(null), 1000);
  };

  // Sidebar contents modular renderer
  const renderSidebarContents = (isCondensed: boolean = false) => {
    return (
      <div className="flex flex-col h-full flex-grow text-slate-700">
        <nav className="flex-grow space-y-8">
          
          {/* Quick Home / Cover Option */}
          <div>
            {!isCondensed && <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3 px-2">ნავიგაცია</div>}
            <button
              onClick={() => setShowCover(true)}
              className={`w-full rounded-2xl transition-all cursor-pointer flex items-center justify-center border border-dashed p-3 ${
                isCondensed ? 'text-[#38B2AC] hover:bg-[#38B2AC]/15 border-transparent bg-teal-50/50' : 'text-slate-600 hover:bg-slate-100 border-slate-300 gap-3 bg-slate-50'
              }`}
              title="გარეკანზე დაბრუნება"
            >
              <Home size={18} className="text-[#38B2AC]" />
              {!isCondensed && <span className="font-bold text-xs uppercase tracking-wider text-[#2C7A7B]">გარეკანი / აღწერა</span>}
            </button>
          </div>

          {!isCondensed && (
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 px-2">ეკრანის რეჟიმი</div>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-200/50 rounded-2xl">
                <button
                  onClick={() => setIsMobileView(false)}
                  className={`py-3 font-bold rounded-xl transition-all text-xs flex items-center justify-center gap-2 ${
                    !isMobileView ? 'bg-white shadow-sm text-[#2C7A7B]' : 'text-slate-500'
                  }`}
                >
                  <Monitor size={14} />
                  კომპიუტერი
                </button>
                <button
                  onClick={() => setIsMobileView(true)}
                  className={`py-3 font-bold rounded-xl transition-all text-xs flex items-center justify-center gap-2 ${
                    isMobileView ? 'bg-white shadow-sm text-[#2C7A7B]' : 'text-slate-500'
                  }`}
                >
                  <Smartphone size={14} />
                  მობილური
                </button>
              </div>
            </div>
          )}

          <div>
            {!isCondensed && <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 px-2">რეჟიმები</div>}
            <ul className={`grid gap-3 ${isCondensed ? 'grid-cols-1' : (!isMobileView ? 'grid-cols-1' : 'grid-cols-2')}`}>
              {[
                { id: 'visual', icon: Monitor, label: 'ვიზუალური', desc: 'მოდელები' },
                { id: 'learn', icon: BookOpen, label: 'ნაბიჯ-ნაბიჯ 1', desc: 'ერთნიშნაზე' },
                { id: 'learn2', icon: BookOpen, label: 'ნაბიჯ-ნაბიჯ 2', desc: 'ორნიშნაზე' },
                { id: 'area_model', icon: Grid, label: 'მართკუთხ. მოდელი', desc: 'გამრავლებისთვის' },
                { id: 'practice', icon: PenTool, label: 'ვარჯიში', desc: 'დამოუკიდებლად' },
                { id: 'test', icon: Trophy, label: 'ტესტი', desc: 'გამოცდა' },
                { id: 'custom', icon: Calculator, label: 'კალკულატორი', desc: 'შენი მაგალითი' },
              ].map((m) => (
                <li
                  key={m.id}
                  onClick={() => handleModeChange(m.id as AppMode)}
                  title={isCondensed ? `${m.label} (${m.desc})` : undefined}
                  className={`rounded-2xl transition-all cursor-pointer flex items-center border-[#E2E8F0] border-2 ${
                    isCondensed ? 'justify-center p-3 w-12 h-12 mx-auto' : 'gap-4 p-4'
                  } ${
                    appMode === m.id
                      ? 'bg-white border-[#38B2AC] shadow-md'
                      : 'border-transparent hover:bg-white/50 text-slate-500'
                  }`}
                >
                  <m.icon size={isCondensed ? 20 : 24} className={appMode === m.id ? 'text-[#38B2AC]' : 'text-slate-400'} />
                  {!isCondensed && (
                    <div className="text-left">
                      <div className={`font-bold text-sm ${appMode === m.id ? 'text-[#2C7A7B]' : ''}`}>{m.label}</div>
                      <div className="text-[10px] opacity-60">{m.desc}</div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {!isCondensed && (
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4 px-2">სირთულე</div>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-200/50 rounded-2xl">
                <button
                  onClick={() => handleDifficultyChange('standard')}
                  className={`py-3 font-bold rounded-xl transition-all text-xs ${
                    difficulty === 'standard' ? 'bg-white shadow-sm text-[#2C7A7B]' : 'text-slate-500'
                  }`}
                >
                  სტანდარტული
                </button>
                <button
                  onClick={() => handleDifficultyChange('advanced')}
                  className={`py-3 font-bold rounded-xl transition-all text-xs ${
                    difficulty === 'advanced' ? 'bg-white shadow-sm text-[#2C7A7B]' : 'text-slate-500'
                  }`}
                >
                  დიდი რიცხვები
                </button>
              </div>
            </div>
          )}
        </nav>

        {appMode === 'test' && !isCondensed && (
          <div className="mt-auto bg-[#38B2AC]/10 p-6 rounded-3xl border border-[#38B2AC]/20 bg-slate-50/50">
            <div className="text-[10px] font-black text-[#2C7A7B] uppercase tracking-widest mb-2 text-center">შედეგი</div>
            <div className="text-3xl font-black text-[#2C7A7B] text-center">{testScore} / {testCount}</div>
          </div>
        )}
      </div>
    );
  };

  // Rendering the Cover/Landing Page first if showCover is true
  if (showCover) {
    const menuCards = [
      {
        id: 'visual',
        icon: Monitor,
        color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        label: 'ვიზუალური მოდელები',
        desc: 'რიცხვების ფერადი ბლოკებით წარმოდგენა და გამრავლების ნაბიჯების ვიზუალური გააზრება.'
      },
      {
        id: 'learn',
        icon: BookOpen,
        color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        label: 'ნაბიჯ-ნაბიჯ გამრავლება 1',
        desc: 'ერთნიშნა რიცხვზე გამრავლება'
      },
      {
        id: 'learn2',
        icon: Sparkles,
        color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        label: 'ნაბიჯ-ნაბიჯ გამრავლება 2',
        desc: 'ორნიშნა რიცხვზე გამრავლება'
      },
      {
        id: 'area_model',
        icon: Grid,
        color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        label: 'მართკუთხედის მოდელი გამრავლებისთვის',
        desc: 'გამრავლების თვისებების ვიზუალიზაცია'
      },
      {
        id: 'practice',
        icon: PenTool,
        color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        label: 'დამოუკიდებელი ვარჯიში',
        desc: 'შეავსე უჯრები დამოუკიდებლად, ჩაწერე ნაშთები და ბოლომდე გამოთვალე სწორი პასუხი.'
      },
      {
        id: 'test',
        icon: Trophy,
        color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        label: 'ტესტირება და შეფასება',
        desc: 'გაიარე დროზე ორიენტირებული ტესტი, დააგროვე ქულები და შეამოწმე შენი ცოდნა.'
      },
      {
        id: 'custom',
        icon: Calculator,
        color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        label: 'კალკულატორი და დაფა',
        desc: 'შეიყვანე ნებისმიერი შენი სასურველი რიცხვები და ნახე მათი ბიჯობრივი გამოთვლა.'
      }
    ];

    return (
      <div className="min-h-screen bg-[#0d9488] flex flex-col items-center justify-start py-12 px-4 md:px-8 font-sans text-slate-800 overflow-y-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl w-full flex flex-col items-center relative overflow-hidden my-4"
        >
          {/* Main Welcome Header Text (Styled in elegant cursive white italic) */}
          <h1 className="text-3xl md:text-5xl font-black text-center text-white italic tracking-wide mb-2 leading-snug">
            მოგესალმებით მათემატიკის სამყაროში
          </h1>
          <p className="text-teal-100/90 font-bold text-center text-xs md:text-sm mb-6 uppercase tracking-wider">
            აირჩიეთ რეჟიმი:
          </p>

          {/* Device Viewport Selector Segmented Controls (Centred pill glass box) */}
          <div className="flex items-center gap-1.5 p-1.5 bg-[#0c857a]/50 border border-teal-500/20 rounded-full backdrop-blur-md mb-10 max-w-md w-fit shadow-md">
            <button
              onClick={() => setIsMobileView(false)}
              className={`px-6 py-2.5 font-bold rounded-full transition-all text-xs md:text-sm flex items-center gap-2 cursor-pointer ${
                !isMobileView ? 'bg-white text-[#0d9488] shadow-sm' : 'text-white hover:bg-white/10'
              }`}
            >
              <Monitor size={16} />
              კომპიუტერი
            </button>
            <button
              onClick={() => setIsMobileView(true)}
              className={`px-6 py-2.5 font-bold rounded-full transition-all text-xs md:text-sm flex items-center gap-2 cursor-pointer ${
                isMobileView ? 'bg-white text-[#0d9488] shadow-sm' : 'text-white hover:bg-white/10'
              }`}
            >
              <Smartphone size={16} />
              მობილური
            </button>
          </div>

          {/* Card Grid Container Frame (Transparent layout wrapper to leave only the green background) */}
          <div className="w-full">
            {/* Interactive Menu Grid */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {menuCards.map((feat, i) => (
                <motion.button 
                  key={feat.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  whileHover={{ scale: 1.015, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    handleModeChange(feat.id as AppMode);
                    setShowCover(false);
                    if (!isMobileView) {
                      setIsSidebarOpen(true);
                    }
                  }}
                  className={`p-3.5 rounded-[20px] bg-white border border-transparent hover:border-teal-500/10 text-left flex items-center justify-between gap-3 cursor-pointer group transition-all duration-200 shadow-sm hover:shadow-md w-full`}
                >
                  <div className="flex items-center gap-3">
                    {/* Pastel icon container */}
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-teal-100/10 ${feat.color}`}>
                      <feat.icon size={20} className="group-hover:scale-110 transition-transform duration-200" />
                    </div>
                    {/* Content block */}
                    <div className="flex flex-col">
                      <h3 className="font-extrabold text-[#0d9488] text-sm md:text-base group-hover:text-teal-700 transition-colors leading-snug">
                        {feat.label}
                      </h3>
                      <p className="text-[11px] text-black mt-0.5 leading-normal font-black">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                  {/* Right hand direction arrow */}
                  <ChevronRight size={18} className="text-[#0d9488] group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-[#E6FFFA] via-[#F0FAF7] to-[#EBFBFA] flex flex-col items-center justify-center p-0 font-sans text-[#2D3748] ${!isMobileView ? 'md:p-4' : ''}`}>
      
      {/* Mobile Drawer Navigation overlay */}
      <AnimatePresence>
        {isMobileView && isSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />
            {/* Drawer Container */}
            <motion.aside 
              key="mobile-nav-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-0 left-0 bottom-0 w-[300px] bg-[#F7FAFC] shadow-2xl z-50 p-6 flex flex-col border-r border-[#EDF2F7] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="font-black text-[#2C7A7B] text-xl flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#38B2AC] rounded-lg flex items-center justify-center text-white shadow">
                    <Calculator size={18} />
                  </div>
                  ელექტრონული დაფა
                </div>
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
                >
                  <X size={24} />
                </button>
              </div>
              
              {renderSidebarContents(false)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className={`w-full bg-white shadow-2xl overflow-hidden grid ${
        !isMobileView 
          ? 'max-w-[1240px] min-h-[800px] rounded-[40px] border-8 border-white grid-cols-[auto_1fr]' 
          : 'min-h-screen grid-cols-1'
      }`}>
        
        {/* Desktop Sidebar Panel */}
        {!isMobileView && (
          <aside className={`bg-[#F7FAFC] border-[#EDF2F7] flex flex-col border-r-2 p-6 transition-all duration-300 shrink-0 ${isSidebarOpen ? 'w-[320px]' : 'w-[90px] items-center'}`}>
            <div className={`font-black text-[#2C7A7B] flex items-center gap-3 ${isSidebarOpen ? 'text-2xl mb-12' : 'text-xl mb-12 flex-col'}`}>
              <div className="w-10 h-10 bg-[#38B2AC] rounded-xl flex items-center justify-center text-white shadow-lg shrink-0">
                <Calculator size={24} />
              </div>
              {isSidebarOpen && <span>ელექტრონული დაფა</span>}
            </div>

            {renderSidebarContents(!isSidebarOpen)}
          </aside>
        )}

        {/* Main Content */}
        <main className={`flex flex-col items-center justify-start relative ${!isMobileView ? 'p-10' : 'p-4'}`}>
          
          {/* Main Top Header Toolbar */}
          <div className="w-full flex items-center justify-between mb-8 pb-4 border-b border-slate-100 gap-4">
            {!isMobileView ? (
              <button
                onClick={() => setIsSidebarOpen(prev => !prev)}
                className="flex items-center gap-2 px-3.5 py-2 hover:bg-slate-100 rounded-xl text-slate-600 hover:text-[#2C7A7B] transition-all font-black text-xs border border-slate-200 shadow-sm cursor-pointer whitespace-nowrap bg-white"
                title={isSidebarOpen ? "მენიუს დაკეცვა" : "მენიუს გაშლა"}
              >
                <Menu size={16} />
                <span>{isSidebarOpen ? "მენიუს დაკეცვა" : "მენიუს გაშლა"}</span>
              </button>
            ) : (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2 hover:bg-slate-100 rounded-xl text-[#2C7A7B] transition-all font-black text-sm border border-slate-200 shadow-sm cursor-pointer whitespace-nowrap bg-white"
                title="მენიუ"
              >
                <Menu size={18} />
                <span>მენიუ</span>
              </button>
            )}

            <div className="text-xs text-slate-500 font-extrabold bg-[#E6FFFA] text-[#2C7A7B] border border-teal-100 px-4 py-1.5 rounded-full uppercase tracking-wider hidden sm:block">
              რეჟიმი: {
                appMode === 'visual' ? 'ვიზუალური მოდელები' :
                appMode === 'learn' ? 'ნაბიჯ-ნაბიჯ გამრავლება 1 (ერთნიშნა რიცხვზე)' :
                appMode === 'learn2' ? 'ნაბიჯ-ნაბიჯ გამრავლება 2 (ორნიშნა რიცხვზე)' :
                appMode === 'area_model' ? 'მართკუთხედის მოდელი გამრავლებისთვის' :
                appMode === 'practice' ? 'დამოუკიდებელი ვარჯიში' :
                appMode === 'test' ? 'ტესტირება' : 'კალკულატორი'
              }
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowCover(true)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 hover:bg-slate-100 rounded-xl text-[#2C7A7B] transition-all text-xs font-black border border-slate-200 shadow-sm bg-white cursor-pointer whitespace-nowrap"
                title="ინსტრუქცია / გარეკანი"
              >
                <Home size={14} />
                <span>გარეკანი</span>
              </button>
            </div>
          </div>
          
          {/* Header/Explanation */}
          <div className="w-full max-w-3xl mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${appMode}-${step}-${problem.num1}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-center p-5 rounded-3xl font-bold shadow-sm border ${
                  (appMode === 'visual' || appMode === 'area_model') ? 'bg-white border-[#38B2AC] text-slate-700' : 'bg-[#38B2AC] border-[#2C7A7B] text-white'
                }`}
              >
                {appMode === 'practice' ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center text-xs text-teal-950 font-black tracking-normal uppercase bg-[#E6FFFA]/50 p-2.5 rounded-xl border border-[#38B2AC]/40">
                      <span>მაგალითი {practiceProblemIndex + 1}</span>
                      <span className="bg-[#2C7A7B] text-white px-3 py-1 rounded-lg text-[10px] tracking-wide font-black">
                        { (practiceProblemIndex % 6) < 4 ? 'გამრავლება ერთნიშნაზე' : 'გამრავლება ორნიშნაზე ⚡' }
                      </span>
                    </div>
                    <div className="w-full bg-[#E6FFFA]/75 rounded-full h-2 overflow-hidden border border-[#38B2AC]/20">
                      <div 
                        className="bg-[#2C7A7B] h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(( (practiceProblemIndex % 6) + 1 ) / 6) * 100}%` }}
                      />
                    </div>
                    <div className="text-xs opacity-90 font-bold">
                      { (practiceProblemIndex % 6) < 4 
                        ? 'შეავსე უჯრები დამოუკიდებლად და შეამოწმე 3-ნიშნა რიცხვის ერთნიშნაზე გამრავლება.' 
                        : 'მიმდინარეობს ორნიშნა რიცხვის გამრავლება ორნიშნაზე (4 მაგალითის შემდეგ)! შეავსე შუალედური მწკრივები.' }
                    </div>
                  </div>
                ) : appMode === 'visual' ? (
                  <div className="flex flex-col gap-3">
                    <div className="text-sm opacity-80">
                      ვამრავლებთ {problem.num2}-ზე, ესე იგი ვიღებთ {problem.num2}-ჯერ
                    </div>
                    <div className="text-3xl font-black text-[#2C7A7B]">
                      {problem.num2} × {problem.num1} = ?
                    </div>
                  </div>
                ) : appMode === 'area_model' ? (
                  <div className="flex flex-col gap-1.5">
                    <div className="text-3xl font-black text-[#2C7A7B]">
                      მართკუთხედის მოდელი გამრავლებისთვის (გამრავლების თვისებების ვიზუალიზაცია) 📐
                    </div>
                    <div className="text-xs opacity-80 text-slate-600 font-bold mt-1 max-w-2xl mx-auto">
                      გამოსახეთ გამრავლება გეომეტრიულად! დაყავით სიგრძე და სიგანე ერთეულებად, ათეულებად ან ასეულებად ფართობის შესასწავლად.
                    </div>
                  </div>
                ) : (
                  <div className="text-sm leading-relaxed">
                    {getLearnExplanation()}
                  </div>
                )}
                {appMode === 'test' && "გამოთვალე სწრაფად და ზუსტად! ჩაწერე ციფრები შესაბამის უჯრებში."}
                {appMode === 'custom' && "შეიყვანე შენი სასურველი რიცხვები გამოთვლის ალგორითმის სანახავად."}
              </motion.div>
            </AnimatePresence>
          </div>

          {appMode === 'area_model' ? (
            <AreaModelWorkspace isMobileView={isMobileView} />
          ) : appMode === 'visual' ? (
            <VisualModel n1={problem.num1} n2={problem.num2} step={step} isMobileView={isMobileView} />
          ) : (
            <div className="flex flex-col items-center gap-8 w-full max-w-3xl">
              {appMode === 'custom' && (
                <div className="flex gap-4 items-end bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase">რიცხვი 1</label>
                    <input 
                      type="number" 
                      value={customInput.n1}
                      onChange={e => setCustomInput(p => ({ ...p, n1: e.target.value }))}
                      className="w-32 p-3 rounded-xl border-2 border-slate-100 focus:border-[#38B2AC] outline-none font-bold text-center text-lg"
                    />
                  </div>
                  <span className="text-3xl font-black text-slate-300 mb-2">×</span>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase">რიცხვი 2</label>
                    <input 
                      type="number" 
                      value={customInput.n2}
                      onChange={e => setCustomInput(p => ({ ...p, n2: e.target.value }))}
                      className="w-32 p-3 rounded-xl border-2 border-slate-100 focus:border-[#38B2AC] outline-none font-bold text-center text-lg"
                    />
                  </div>
                  <button onClick={applyCustomProblem} className="bg-[#38B2AC] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#2C7A7B] transition-all shadow-sm cursor-pointer">ჩაწერა</button>
                </div>
              )}

              {/* Long Multiplication UI */}
              <div className={`relative flex flex-col items-end ${!isMobileView ? 'scale-110' : 'scale-90'} my-4`}>
                {/* Carry Boxes */}
                <div className="flex gap-4 mb-2 pr-2">
                  {[...Array(num1Digits.length)].map((_, i) => {
                    const carryIdx = num1Digits.length - i;
                    let displayValue = carryAnswers[`${carryIdx}`] || '';
                    
                    if (appMode === 'learn' || appMode === 'learn2') {
                      displayValue = '';
                      if (problem.num2 <= 9) {
                        const carryVal = calculatedCarriesOnes[carryIdx - 1];
                        if (carryVal > 0) {
                          if (step === 'multiply_ones' && carryIdx === 1) displayValue = carryVal.toString();
                          if (step === 'multiply_tens' && carryIdx <= 2) displayValue = carryVal.toString();
                          if (step === 'multiply_hundreds' && carryIdx <= 3) displayValue = carryVal.toString();
                          if (step === 'final' && showCarriesOnFinal) displayValue = carryVal.toString();
                        }
                      } else {
                        // 2-digit multiplier
                        if (step.startsWith('row1_')) {
                          const stepIdxMap: Record<string, number> = { row1_ones: 1, row1_tens: 2, row1_hundreds: 3 };
                          const currentIdx = stepIdxMap[step];
                          if (carryIdx <= currentIdx) {
                            const carryVal = calculatedCarriesOnes[carryIdx - 1];
                            if (carryVal > 0) displayValue = carryVal.toString();
                          }
                        } else if (step.startsWith('row2_')) {
                          const stepIdxMap: Record<string, number> = { row2_ones: 1, row2_tens: 2, row2_hundreds: 3 };
                          const currentIdx = stepIdxMap[step];
                          if (carryIdx <= currentIdx) {
                            const carryVal = calculatedCarriesTens[carryIdx - 1];
                            if (carryVal > 0) displayValue = carryVal.toString();
                          }
                        } else if (step === 'final') {
                          displayValue = '';
                        }
                      }
                    }

                    // Carry box should only appear if a carry is needed at this position
                    let shouldShowBox = false;
                    if (problem.num2 <= 9) {
                      shouldShowBox = (calculatedCarriesOnes[carryIdx - 1] || 0) > 0;
                    } else {
                      // For 2-digit, check both partial products carries
                      shouldShowBox = (calculatedCarriesOnes[carryIdx - 1] || 0) > 0 || (calculatedCarriesTens[carryIdx - 1] || 0) > 0;
                    }

                    const isVisible = (appMode === 'learn' || appMode === 'learn2') ? !!displayValue : (shouldShowBox);
                    
                    // Highlight active carry box in learn mode
                    let isActive = false;
                    if (appMode === 'learn' || appMode === 'learn2') {
                      if (problem.num2 <= 9) {
                        const idxMap: Record<string, number> = { multiply_ones: 1, multiply_tens: 2, multiply_hundreds: 3 };
                        isActive = idxMap[step] === carryIdx;
                      } else {
                        const stepIdxMap: Record<string, number> = { ones: 1, tens: 2, hundreds: 3 };
                        const part = step.split('_')[1];
                        isActive = stepIdxMap[part] === carryIdx;
                      }
                    }

                    return (
                      <div key={`carry-${i}`} className={`w-12 h-10 border-2 border-dashed rounded-lg flex items-center justify-center transition-all ${isVisible ? 'border-[#38B2AC] bg-[#E6FFFA]' : 'border-transparent bg-transparent'} ${isActive ? 'animate-pulse ring-2 ring-[#38B2AC]' : ''}`}>
                        <input 
                          type="text" 
                          maxLength={1}
                          value={displayValue}
                          readOnly={appMode === 'learn' || appMode === 'learn2'}
                          onChange={e => setCarryAnswers(p => ({ ...p, [`${carryIdx}`]: e.target.value.replace(/[^0-9]/g, '') }))}
                          className={`w-full h-full text-center bg-transparent outline-none font-bold text-[#38B2AC] ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                          placeholder={(appMode === 'learn' || appMode === 'learn2') ? '' : '+'}
                        />
                      </div>
                    );
                  })}
                  <div className="w-12" /> {/* Empty space above ones digit */}
                </div>

                <div className="flex flex-col items-end gap-2 pr-2">
                  <div className="flex gap-4 text-6xl font-black tracking-tighter">
                    {num1Digits.map((d, i) => (
                      <div key={i} className="w-12 text-center" style={{ color: getDigitColor(i, num1Digits.length) }}>{d}</div>
                    ))}
                  </div>
                  <div className="flex gap-4 text-6xl font-black tracking-tighter relative">
                    <span className="absolute -left-16 text-slate-300">×</span>
                    {num2Digits.map((d, i) => (
                      <div key={i} className="w-12 text-center" style={{ color: getDigitColor(i + (num1Digits.length - num2Digits.length), num1Digits.length) }}>{d}</div>
                    ))}
                  </div>
                </div>

                <div className="w-[calc(100%+40px)] h-2 bg-slate-800 rounded-full my-4" />

                {/* Result Row */}
                <div className="flex flex-col items-end gap-2">
                  {problem.num2 > 9 ? (
                    <div className="flex flex-col items-end gap-2">
                      {(appMode === 'learn' || appMode === 'learn2') ? (
                        <AnimatePresence>
                          {(step.startsWith('row1_') || step.startsWith('row2_') || step === 'final') && (
                            <motion.div
                              key="row1-partial-container"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex gap-4 text-4xl font-black text-slate-600"
                            >
                              {getPartialRowString(0).split('').map((d, i) => (
                                <div key={`row1-d-${i}`} className="w-12 text-center">{d}</div>
                              ))}
                            </motion.div>
                          )}
                          {(step.startsWith('row2_') || step === 'final') && (
                            <motion.div
                              key="row2-partial-container"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="flex gap-4 text-4xl font-black text-slate-600"
                            >
                              {getPartialRowString(1).split('').map((d, i) => (
                                <div key={`row2-d-${i}`} className="w-12 text-center">{d}</div>
                              ))}
                              <div className="w-12 text-center text-slate-300">0</div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      ) : (
                        <div className="flex flex-col items-end gap-2">
                          {/* First Partial Product Row */}
                          <div className="flex gap-4">
                            {[...Array((problem.num1 * num2Digits[num2Digits.length - 1]).toString().length)].map((_, i) => (
                              <input
                                key={`p1-${i}`}
                                type="text"
                                maxLength={1}
                                value={partialAnswers[0][i] || ''}
                                onChange={e => {
                                  const n = [...partialAnswers];
                                  n[0][i] = e.target.value.replace(/[^0-9]/g, '');
                                  setPartialAnswers(n);
                                }}
                                className="w-12 h-14 rounded-xl border-2 border-slate-200 focus:border-[#38B2AC] outline-none text-center text-2xl font-black bg-slate-50"
                              />
                            ))}
                          </div>
                          {/* Second Partial Product Row (Shifted) */}
                          <div className="flex gap-4">
                            {[...Array((problem.num1 * num2Digits[num2Digits.length - 2]).toString().length)].map((_, i) => (
                              <input
                                key={`p2-${i}`}
                                type="text"
                                maxLength={1}
                                value={partialAnswers[1][i] || ''}
                                onChange={e => {
                                  const n = [...partialAnswers];
                                  n[1][i] = e.target.value.replace(/[^0-9]/g, '');
                                  setPartialAnswers(n);
                                }}
                                className="w-12 h-14 rounded-xl border-2 border-slate-200 focus:border-[#38B2AC] outline-none text-center text-2xl font-black bg-slate-50"
                              />
                            ))}
                            <div className="w-12 text-center text-3xl font-black text-slate-300 flex items-center justify-center">0</div>
                          </div>
                        </div>
                      )}

                      {((appMode !== 'learn' && appMode !== 'learn2') || step === 'final') && (
                        <>
                          <div className="w-[calc(100%+40px)] h-1 bg-slate-400 rounded-full my-1" />
                          <div className="flex gap-4">
                            {resultDigits.map((d, i) => (
                              (appMode === 'learn' || appMode === 'learn2') ? (
                                <div key={`learn-final-digit-${i}`} className="w-12 text-center text-6xl font-black" style={{ color: getDigitColor(i, resultDigits.length) }}>{d}</div>
                              ) : (
                                <input
                                  key={`practice-final-digit-${i}`}
                                  type="text"
                                  maxLength={1}
                                  value={userAnswers[i] || ''}
                                  onChange={e => {
                                    const n = [...userAnswers];
                                    n[i] = e.target.value.replace(/[^0-9]/g, '');
                                    setUserAnswers(n);
                                  }}
                                  className="w-14 h-16 rounded-2xl border-2 border-slate-200 focus:border-[#38B2AC] outline-none text-center text-4xl font-black bg-slate-50"
                                />
                              )
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="flex gap-4 min-h-[80px]">
                      {(appMode === 'learn' || appMode === 'learn2') ? (
                        <div className="flex gap-4">
                          {resultDigits.map((d, i) => {
                            const pos = resultDigits.length - 1 - i;
                            let show = false;
                            if (step === 'multiply_ones' && pos === 0) show = true;
                            if (step === 'multiply_tens' && pos <= 1) show = true;
                            if (step === 'multiply_hundreds' && pos <= 2) show = true;
                            if (step === 'final') show = true;

                            // Also handle multi-digit steps for the final sum
                            if (step.startsWith('row1_')) show = false;
                            if (step.startsWith('row2_')) show = false;

                            return (
                              <div key={`result-column-${i}`} className="w-12 h-16 relative flex items-center justify-center">
                                <AnimatePresence>
                                  {show && (
                                    <motion.div
                                      key={`result-digit-${i}`}
                                      initial={{ opacity: 0, y: 20 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: -20 }}
                                      className="absolute inset-0 flex items-center justify-center text-6xl font-black"
                                      style={{ color: getDigitColor(i, resultDigits.length) }}
                                    >
                                      {d}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="flex gap-4">
                          {resultDigits.map((_, i) => (
                            <input
                              key={`practice-input-${i}`}
                              type="text"
                              maxLength={1}
                              value={userAnswers[i] || ''}
                              onChange={e => {
                                const n = [...userAnswers];
                                n[i] = e.target.value.replace(/[^0-9]/g, '');
                                setUserAnswers(n);
                              }}
                              className="w-14 h-16 rounded-2xl border-2 border-slate-200 focus:border-[#38B2AC] outline-none text-center text-4xl font-black bg-slate-50 focus:bg-white transition-all"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Feedback Overlay */}
          <AnimatePresence>
            {showFeedback && (
              <motion.div 
                key="feedback-overlay"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/90 backdrop-blur-sm flex items-center justify-center z-50 rounded-[40px]"
              >
                <div className="text-center">
                  {showFeedback === 'correct' ? (
                    <><CheckCircle2 size={120} className="text-green-500 mx-auto mb-4" /><div className="text-4xl font-black text-green-600">სწორია!</div></>
                  ) : (
                    <><XCircle size={120} className="text-red-500 mx-auto mb-4" /><div className="text-4xl font-black text-red-600">სცადე თავიდან</div></>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls */}
          {appMode !== 'area_model' && (
            <div className="mt-12 flex gap-6">
              {(appMode === 'learn' || appMode === 'learn2' || appMode === 'visual') ? (
                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      const getFlow = () => {
                        if (appMode === 'visual') return ['initial', 'multiply_ones', 'multiply_tens', 'multiply_hundreds', 'final'];
                        if (problem.num2 <= 9) {
                          const steps: Step[] = ['initial'];
                          if (num1Digits.length >= 1) steps.push('multiply_ones');
                          if (num1Digits.length >= 2) steps.push('multiply_tens');
                          if (num1Digits.length >= 3) steps.push('multiply_hundreds');
                          steps.push('final');
                          return steps;
                        } else {
                          const steps: Step[] = ['initial'];
                          if (num1Digits.length >= 1) steps.push('row1_ones');
                          if (num1Digits.length >= 2) steps.push('row1_tens');
                          if (num1Digits.length >= 3) steps.push('row1_hundreds');
                          if (num1Digits.length >= 1) steps.push('row2_ones');
                          if (num1Digits.length >= 2) steps.push('row2_tens');
                          if (num1Digits.length >= 3) steps.push('row2_hundreds');
                          steps.push('final');
                          return steps;
                        }
                      };
                      const flow = getFlow();
                      const currentIdx = flow.indexOf(step);
                      if (currentIdx > 0) setStep(flow[currentIdx - 1] as Step);
                    }}
                    disabled={step === 'initial'}
                    className="px-10 py-4 bg-slate-800 hover:bg-slate-900 text-white rounded-full font-bold shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-30 cursor-pointer"
                  >
                    უკან
                  </button>
                  <button 
                    onClick={() => {
                      if (step === 'final') generateProblem(appMode, difficulty);
                      else {
                        const getFlow = () => {
                          if (appMode === 'visual') return ['initial', 'multiply_ones', 'multiply_tens', 'multiply_hundreds', 'final'];
                          if (problem.num2 <= 9) {
                            const steps: Step[] = ['initial'];
                            if (num1Digits.length >= 1) steps.push('multiply_ones');
                            if (num1Digits.length >= 2) steps.push('multiply_tens');
                            if (num1Digits.length >= 3) steps.push('multiply_hundreds');
                            steps.push('final');
                            return steps;
                          } else {
                            const steps: Step[] = ['initial'];
                            if (num1Digits.length >= 1) steps.push('row1_ones');
                            if (num1Digits.length >= 2) steps.push('row1_tens');
                            if (num1Digits.length >= 3) steps.push('row1_hundreds');
                            if (num1Digits.length >= 1) steps.push('row2_ones');
                            if (num1Digits.length >= 2) steps.push('row2_tens');
                            if (num1Digits.length >= 3) steps.push('row2_hundreds');
                            steps.push('final');
                            return steps;
                          }
                        };
                        const flow = getFlow();
                        const currentIdx = flow.indexOf(step);
                        if (currentIdx < flow.length - 1) setStep(flow[currentIdx + 1] as Step);
                      }
                    }}
                    className="px-10 py-4 bg-[#FFD54F] hover:bg-[#FFCA28] text-slate-800 rounded-full font-bold shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    {step === 'final' ? 'ახალი' : 'შემდეგი'}
                  </button>
                </div>
              ) : (
                <button 
                  onClick={checkAnswer}
                  className="px-16 py-5 bg-[#38B2AC] hover:bg-[#2C7A7B] text-white rounded-full font-bold shadow-xl hover:scale-105 active:scale-95 transition-all text-xl cursor-pointer font-black"
                >
                  შემოწმება
                </button>
              )}
              <button 
                onClick={() => {
                  if (appMode === 'practice') {
                    const nextIdx = practiceProblemIndex; // stay on same cycle index to give new numbers
                    generateProblem(appMode, difficulty, nextIdx);
                  } else {
                    generateProblem(appMode, difficulty);
                  }
                }}
                className="p-4 bg-slate-100 text-slate-600 rounded-full hover:bg-slate-200 transition-all shadow-md cursor-pointer"
                title="ახალი რიცხვები"
              >
                <RotateCcw size={28} />
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
