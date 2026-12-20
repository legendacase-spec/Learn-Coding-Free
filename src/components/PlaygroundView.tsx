import { useMemo, useState } from 'react';
import { Download, Eye, Play, RotateCcw, Terminal, Trash2 } from 'lucide-react';
import { LessonMode, RunResult } from '../types';
import { PLAYGROUND_TEMPLATES } from '../data/curriculum';
import { CodeEditor } from './CodeEditor';
import { buildPreviewDocument, runJavaScriptCode } from '../utils/runner';

export function PlaygroundView() {
  const [mode, setMode] = useState<LessonMode>('js');
  const [jsCode, setJsCode] = useState(PLAYGROUND_TEMPLATES.js.code);
  const [htmlCode, setHtmlCode] = useState(PLAYGROUND_TEMPLATES.html.code);
  const [isRunning, setIsRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);

  const activeCode = mode === 'js' ? jsCode : htmlCode;
  const setActiveCode = mode === 'js' ? setJsCode : setHtmlCode;

  const previewDoc = useMemo(() => buildPreviewDocument(htmlCode), [htmlCode]);

  const handleRun = async () => {
    if (mode !== 'js') return;
    setIsRunning(true);
    try {
      const res = await runJavaScriptCode(jsCode, []);
      setResult(res);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    if (mode === 'js') {
      setJsCode(PLAYGROUND_TEMPLATES.js.code);
      setResult(null);
    } else {
      setHtmlCode(PLAYGROUND_TEMPLATES.html.code);
    }
  };

  const handleDownload = () => {
    const ext = mode === 'js' ? 'js' : 'html';
    const mime = mode === 'js' ? 'text/javascript' : 'text/html';
    const blob = new Blob([activeCode], { type: mime });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `codedesk-snippet.${ext}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC] dark:bg-[#17191E] overflow-hidden">
      {/* Toolbar */}
      <div className="h-13 shrink-0 px-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE2EC] dark:border-[#2E3440] bg-white dark:bg-[#20242C]">
        <div className="flex items-center gap-4">
          <h1 className="text-[15px] font-semibold text-[#111827] dark:text-[#F9FAFB] whitespace-nowrap">
            Playground
          </h1>

          <div
            role="tablist"
            aria-label="Playground mode"
            className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#ECEFF4] dark:bg-[#171A21] border border-[#DCE2EC] dark:border-[#2E3440]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'js'}
              onClick={() => setMode('js')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                mode === 'js'
                  ? 'bg-white dark:bg-[#2E3440] text-[#111827] dark:text-[#F9FAFB] shadow-xs'
                  : 'text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              JavaScript
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'html'}
              onClick={() => setMode('html')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                mode === 'html'
                  ? 'bg-white dark:bg-[#2E3440] text-[#111827] dark:text-[#F9FAFB] shadow-xs'
                  : 'text-[#4B5563] dark:text-[#9CA3AF] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              HTML & CSS
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownload}
            className="h-8 px-2.5 inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:bg-black/5 dark:hover:bg-white/8 hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Download</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="h-8 px-2.5 inline-flex items-center gap-1.5 rounded-md text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF] hover:bg-black/5 dark:hover:bg-white/8 hover:text-[#111827] dark:hover:text-white transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          {mode === 'js' && (
            <button
              type="button"
              onClick={handleRun}
              disabled={isRunning}
              className="h-8 px-3.5 inline-flex items-center gap-1.5 rounded-md bg-[#0067C0] hover:bg-[#005A9E] dark:bg-[#4CC2FF] dark:hover:bg-[#6CD0FF] text-white dark:text-[#0B1220] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{isRunning ? 'Running...' : 'Run'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Split Sandbox */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
        <div className="w-full lg:w-[55%] h-1/2 lg:h-full flex flex-col border-b lg:border-b-0 lg:border-r border-[#DCE2EC] dark:border-[#2E3440] overflow-hidden">
          <div className="px-4 h-9 shrink-0 flex items-center justify-between border-b border-[#E5E9F0] dark:border-[#262B36] bg-[#F8FAFC] dark:bg-[#1B1F27] text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
            <span>{mode === 'js' ? 'playground.js' : 'preview.html'}</span>
            {mode === 'js' && <span>Ctrl+Enter to run</span>}
          </div>
          <CodeEditor
            value={activeCode}
            onChange={setActiveCode}
            mode={mode}
            onRunShortcut={mode === 'js' ? handleRun : undefined}
            ariaLabel="Playground code editor"
          />
        </div>

        <div className="flex-1 min-w-0 h-1/2 lg:h-full flex flex-col bg-[#F8FAFC] dark:bg-[#1B1F27] overflow-hidden">
          <div className="px-4 h-9 shrink-0 flex items-center justify-between border-b border-[#E5E9F0] dark:border-[#262B36] text-xs font-medium text-[#4B5563] dark:text-[#9CA3AF]">
            <span className="inline-flex items-center gap-1.5">
              {mode === 'js' ? (
                <>
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Console Output</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>Live Preview</span>
                </>
              )}
            </span>

            {mode === 'js' && result && (
              <div className="flex items-center gap-3">
                <span className="font-mono tabular-nums text-[11px]">
                  {result.durationMs} ms
                </span>
                <button
                  type="button"
                  onClick={() => setResult(null)}
                  className="inline-flex items-center gap-1 text-[#6B7280] hover:text-[#111827] dark:hover:text-white"
                  aria-label="Clear console"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 min-h-0 overflow-auto">
            {mode === 'html' ? (
              <iframe
                title="Playground HTML preview"
                sandbox="allow-scripts"
                srcDoc={previewDoc}
                className="w-full h-full bg-white border-0"
              />
            ) : (
              <div className="p-4 font-mono text-[13px] space-y-1.5">
                {!result ? (
                  <p className="font-sans text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
                    Click <strong className="text-[#111827] dark:text-[#E5E7EB]">Run</strong> to execute your JavaScript and inspect output here.
                  </p>
                ) : result.error ? (
                  <p className="text-[#C42B1C] dark:text-[#FF99A4]">{result.error}</p>
                ) : result.logs.length === 0 ? (
                  <p className="font-sans text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">
                    Program finished cleanly with no console output.
                  </p>
                ) : (
                  result.logs.map((entry, idx) => (
                    <div
                      key={idx}
                      className={
                        entry.type === 'error'
                          ? 'text-[#C42B1C] dark:text-[#FF99A4]'
                          : entry.type === 'warn'
                          ? 'text-[#9D5D00] dark:text-[#FCE100]'
                          : 'text-[#1F2937] dark:text-[#E5E7EB]'
                      }
                    >
                      <span className="text-[#9CA3AF] mr-2 select-none">&gt;</span>
                      {entry.text}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
