'use client';

import { useState, useEffect } from 'react';
import { Code2, Eye, Loader2, Download, ChevronDown, ArrowLeft } from 'lucide-react';
import { dmSans } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { loader } from '@monaco-editor/react';
import {
  latexLanguageConfiguration,
  latexTokenProvider,
  registerLatexCompletions,
} from '@/lib/editor-config';
import { readCompileError, compileLogOf } from '@/lib/compile-error';
import { ResultBar } from '@/components/ResultBar';
import { CompileErrorModal } from '@/components/CompileErrorModal';
import { OctreeCTA } from '@/components/OctreeCTA';
import { Button } from '@/components/ui/button';
import { useTranslations, useLocale } from 'next-intl';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import type { Locale } from '@/lib/i18n/config';
import { ApiError, readApiError } from '@/lib/api-error';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });
const PDFPreview = dynamic(() => import('@/components/PDFPreview'), { ssr: false });

const DEFAULT_MATHML = `<math xmlns="http://www.w3.org/1998/Math/MathML">
  <mrow>
    <mi>x</mi>
    <mo>=</mo>
    <mfrac>
      <mrow>
        <mo>-</mo>
        <mi>b</mi>
        <mo>±</mo>
        <msqrt>
          <mrow>
            <msup>
              <mi>b</mi>
              <mn>2</mn>
            </msup>
            <mo>-</mo>
            <mn>4</mn>
            <mi>a</mi>
            <mi>c</mi>
          </mrow>
        </msqrt>
      </mrow>
      <mrow>
        <mn>2</mn>
        <mi>a</mi>
      </mrow>
    </mfrac>
  </mrow>
</math>`;

export default function MathMLToLatex() {
  const t = useTranslations('toolsSpecific.mathmlToLatex');
  const tTools = useTranslations('tools');
  const tCommon = useTranslations('common');
  const locale = useLocale() as Locale;
  
  const [mathmlInput, setMathmlInput] = useState<string>(DEFAULT_MATHML);
  const [latexCode, setLatexCode] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'code' | 'preview'>('code');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isCompiling, setIsCompiling] = useState(false);
  const [lastCompiledLatex, setLastCompiledLatex] = useState<string>('');
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [compileError, setCompileError] = useState<string>('');
  const [compileLog, setCompileLog] = useState<string>('');
  const [showCompileErrorModal, setShowCompileErrorModal] = useState(false);

  useEffect(() => {
    loader.init().then((monaco) => {
      monaco.languages.register({ id: 'latex' });
      monaco.languages.setLanguageConfiguration('latex', latexLanguageConfiguration);
      monaco.languages.setMonarchTokensProvider('latex', latexTokenProvider);
      registerLatexCompletions(monaco);
    });
  }, []);

  const convertMathML = async () => {
    if (!mathmlInput.trim()) return;
    
    setIsProcessing(true);
    setError('');
    setLatexCode(''); // Clear previous content

    try {
      const response = await fetch('/api/convert-mathml', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mathml: mathmlInput }),
      });

      if (!response.ok) throw await readApiError(response, t('failedToConvert'));

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error('No response body');

      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedText += chunk;
        setLatexCode(accumulatedText);
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : t('failedToConvert'));
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const compileLatex = async (latex: string) => {
    if (lastCompiledLatex === latex && previewUrl) return;

    setIsCompiling(true);
    setCompileError('');
    try {
      const response = await fetch('/api/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latex }),
      });

      if (!response.ok) {
        throw await readCompileError(response, tTools('failedToCompile'));
      }

      const data = await response.json();
      setPreviewUrl(data.previewUrl || data.pdfUrl || '');
      setLastCompiledLatex(latex);
    } catch (err) {
      console.error('Compilation error:', err);
      setPreviewUrl('');
      setLastCompiledLatex('');
      const fallbackMessage =
        err instanceof Error ? err.message : tTools('failedToCompile');
      setCompileError(fallbackMessage);
      setCompileLog(compileLogOf(err));
      setShowCompileErrorModal(true);
    } finally {
      setIsCompiling(false);
    }
  };

  useEffect(() => {
    if (latexCode && activeTab === 'preview' && !isProcessing) {
      compileLatex(latexCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [latexCode, activeTab, isProcessing]);

  const exportAsLatex = () => {
    const blob = new Blob([latexCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.tex';
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const exportAsPDF = async () => {
    if (!previewUrl) return;
    
    const base64Data = previewUrl.split(',')[1];
    const binaryData = atob(base64Data);
    const bytes = new Uint8Array(binaryData.length);
    for (let i = 0; i < binaryData.length; i++) {
      bytes[i] = binaryData.charCodeAt(i);
    }
    
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.pdf';
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  return (
    <div className={cn("min-h-screen bg-gray-50", dmSans.className)}>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-12">
        {/* testing purposes only */}
        {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
          <LanguageSwitcher currentLocale={locale} />
        </div> */}
        <div className="mb-6 lg:mb-12">
          <div className="relative flex flex-col items-start justify-center gap-4 mb-3 lg:flex-row">
            <Link href="/" className="lg:absolute left-0 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm font-medium">{tCommon('backToTools')}</span>
            </Link>
            <h1 className="self-center text-center text-2xl sm:text-4xl font-light text-gray-900">{t('title')}</h1>
          </div>
          <p className="text-base sm:text-lg text-gray-600 text-center">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="flex flex-col">
            <div className="mb-4 lg:mb-6 lg:h-[72px] flex flex-col justify-start">
              <div className="mb-2 flex items-center gap-3">
                <span className="inline-flex items-center rounded-md bg-orange-50 px-3 py-1.5 text-sm font-medium text-orange-900 border border-orange-200">
                  {tTools('input')}
                </span>
                <h2 className="text-xl font-medium text-gray-900">{t('inputLabel')}</h2>
              </div>
              <p className="text-sm text-gray-600">
                {t('inputHint')}
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl h-64 sm:h-[520px] w-full flex flex-col overflow-hidden">
              <div className="flex-1 overflow-hidden">
                <Editor
                  height="100%"
                  language="xml"
                  value={mathmlInput}
                  onChange={(value) => setMathmlInput(value || '')}
                  theme="vs-light"
                  options={{
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    fontSize: 14,
                    lineNumbers: 'on',
                    wordWrap: 'on',
                    padding: { top: 16, bottom: 16 },
                  }}
                />
              </div>
            </div>

            <Button
              onClick={convertMathML}
              disabled={isProcessing || !mathmlInput.trim()}
              variant="gradient"
              size="lg"
              className="mt-2 w-full"
            >
              {isProcessing ? t('converting') : t('convertToLatex')}
            </Button>

            {error && (
              <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-4">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}
          </div>

          {/* Output Section */}
          <div className="flex flex-col max-sm:[&>[data-cta-placement]]:flex-col">
            <div className="mb-4 lg:mb-6 lg:h-[72px] flex flex-col justify-start">
              <div className="mb-2 flex items-center gap-3">
                <span className="inline-flex items-center rounded-md bg-green-50 px-3 py-1.5 text-sm font-medium text-green-900 border border-green-200">
                  {tTools('output')}
                </span>
                <h2 className="text-xl font-medium text-gray-900">{t('outputLabel')}</h2>
              </div>
              <p className="text-sm text-gray-600">
                {t('readyToUse')}
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl h-80 sm:h-[520px] w-full flex flex-col overflow-hidden">
              <div className="border-b border-gray-200 flex-shrink-0">
                <div className="flex flex-wrap gap-1 px-2 pt-2 sm:px-6 sm:pt-4">
                  <button
                    onClick={() => setActiveTab('code')}
                    className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === 'code'
                        ? 'border-gray-900 text-gray-900'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Code2 className="h-4 w-4" />
                    {tTools('codeTab')}
                  </button>
                  <button
                    onClick={(e) => {
                      if (isCompiling || isProcessing) {
                        e.preventDefault();
                        return;
                      }
                      setActiveTab('preview');
                    }}
                    disabled={isCompiling || isProcessing}
                    className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === 'preview'
                        ? 'border-blue-600 text-gray-900 bg-blue-50'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    } ${(isCompiling || isProcessing) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <Eye className="h-4 w-4" />
                    {tTools('previewTab')}
                    {isProcessing && (
                      <span className="text-xs text-gray-400">({t('converting')})</span>
                    )}
                    {!isProcessing && isCompiling && (
                      <span className="text-xs text-gray-400">({tTools('compilingLatex')})</span>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-2 sm:p-6 flex-1 flex flex-col overflow-hidden">
                {!latexCode && isProcessing ? (
                  <div className="flex items-center justify-center flex-1">
                    <div className="text-center">
                      <Loader2 className="mx-auto h-12 w-12 text-blue-500 animate-spin mb-4" />
                      <p className="text-gray-600">{t('convertingToLatex')}</p>
                    </div>
                  </div>
                ) : latexCode ? (
                  activeTab === 'code' ? (
                    <div className="flex-1 overflow-hidden rounded-lg relative">
                      <Editor
                        height="100%"
                        language="latex"
                        value={latexCode}
                        theme="vs-light"
                        options={{
                          readOnly: true,
                          minimap: { enabled: false },
                          scrollBeyondLastLine: false,
                          fontSize: 14,
                          lineNumbers: 'on',
                          wordWrap: 'on',
                          padding: { top: 8, bottom: 8 },
                        }}
                      />
                      {isProcessing && (
                        <div className="absolute top-2 right-2 flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md text-sm shadow-sm">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {t('converting')}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex-1 overflow-hidden rounded-lg">
                      {isCompiling ? (
                        <div className="flex items-center justify-center h-full">
                          <div className="text-center">
                            <Loader2 className="mx-auto h-8 w-8 text-blue-500 animate-spin mb-2" />
                            <p className="text-sm text-gray-600">Generating preview...</p>
                          </div>
                        </div>
                      ) : previewUrl ? (
                        <PDFPreview pdfUrl={previewUrl} />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <p className="text-gray-400">Preview will appear here...</p>
                        </div>
                      )}
                    </div>
                  )
                ) : (
                  <div className="flex items-center justify-center flex-1">
                    <p className="text-gray-400">{t('convertedLatexWillAppear')}</p>
                  </div>
                )}
              </div>
            </div>

            {latexCode && !isProcessing && (
              <ResultBar latex={latexCode} tool="mathml-to-latex" title="MathML to LaTeX result">
                <div className="relative">
                  <button
                    onClick={() => setShowExportMenu(!showExportMenu)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-900 text-base font-medium rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm"
                  >
                    <Download className="h-5 w-5" />
                    {tCommon('export')}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  
                  {showExportMenu && (
                    <div className="absolute bottom-full mb-2 right-0 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-[160px] z-10">
                      <button
                        onClick={exportAsLatex}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        {tTools('exportAsLatex')}
                      </button>
                      <button
                        onClick={exportAsPDF}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        {tTools('exportAsPdf')}
                      </button>
                    </div>
                  )}
                </div>
              </ResultBar>
            )}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16">
          <OctreeCTA source="tools:mathml-to-latex" />
        </div>
      </div>

      <CompileErrorModal
        isOpen={showCompileErrorModal}
        errorMessage={compileError}
        errorLog={compileLog}
        latex={latexCode}
        onClose={() => setShowCompileErrorModal(false)}
        source="tools:mathml-to-latex"
        title={t('title')}
      />
    </div>
  );
} 