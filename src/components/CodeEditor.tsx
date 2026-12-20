import React, { useMemo, useRef } from 'react';
import { LessonMode } from '../types';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  mode: LessonMode;
  onRunShortcut?: () => void;
  minHeight?: number;
  ariaLabel?: string;
}

interface Token {
  type: 'plain' | 'keyword' | 'string' | 'number' | 'comment' | 'func' | 'tag' | 'attr' | 'punct';
  text: string;
}

const JS_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'while',
  'of',
  'in',
  'true',
  'false',
  'null',
  'undefined',
  'new',
  'typeof',
  'break',
  'continue',
  'switch',
  'case',
  'default',
]);

function tokenizeJS(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // String literal
    if (line[i] === '"' || line[i] === "'" || line[i] === '`') {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ type: 'string', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Number literal
    if (/[0-9]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[0-9.]/.test(line[j])) j += 1;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier or keyword
    if (/[a-zA-Z_$]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[a-zA-Z0-9_$]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      if (JS_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (line[j] === '(') {
        tokens.push({ type: 'func', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    // Punctuation
    if (/[{}()[\];,.=+\-*/%<>!&|?:]/.test(line[i])) {
      tokens.push({ type: 'punct', text: line[i] });
      i += 1;
      continue;
    }

    tokens.push({ type: 'plain', text: line[i] });
    i += 1;
  }

  return tokens;
}

function tokenizeHTML(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    if (line.startsWith('<!--', i)) {
      const end = line.indexOf('-->', i + 4);
      const slice = end === -1 ? line.slice(i) : line.slice(i, end + 3);
      tokens.push({ type: 'comment', text: slice });
      i += slice.length;
      continue;
    }

    if (line.startsWith('/*', i)) {
      const end = line.indexOf('*/', i + 2);
      const slice = end === -1 ? line.slice(i) : line.slice(i, end + 2);
      tokens.push({ type: 'comment', text: slice });
      i += slice.length;
      continue;
    }

    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length && line[j] !== quote) j += 1;
      if (j < line.length) j += 1;
      tokens.push({ type: 'string', text: line.slice(i, j) });
      i = j;
      continue;
    }

    if (line[i] === '<') {
      const closeBracket = line.indexOf('>', i + 1);
      const isClose = line[i + 1] === '/';
      let j = isClose ? i + 2 : i + 1;
      while (j < line.length && /[a-zA-Z0-9-]/.test(line[j])) j += 1;
      if (j > (isClose ? i + 2 : i + 1)) {
        tokens.push({ type: 'punct', text: isClose ? '</' : '<' });
        tokens.push({ type: 'tag', text: line.slice(isClose ? i + 2 : i + 1, j) });
        i = j;
        continue;
      }
      if (closeBracket === i + 1) {
        tokens.push({ type: 'punct', text: line.slice(i, i + 2) });
        i += 2;
        continue;
      }
    }

    if (line[i] === '>' || line.startsWith('/>', i)) {
      const step = line.startsWith('/>', i) ? 2 : 1;
      tokens.push({ type: 'punct', text: line.slice(i, i + step) });
      i += step;
      continue;
    }

    if (/[a-zA-Z-]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[a-zA-Z0-9-]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      if (line[j] === '=' || line[j] === ':') {
        tokens.push({ type: 'attr', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    if (line[i] === '#' && /[0-9a-fA-F]/.test(line[i + 1] || '')) {
      let j = i + 1;
      while (j < line.length && /[0-9a-fA-F]/.test(line[j])) j += 1;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    tokens.push({ type: 'plain', text: line[i] });
    i += 1;
  }

  return tokens;
}

export function CodeEditor({
  value,
  onChange,
  mode,
  onRunShortcut,
  minHeight = 260,
  ariaLabel = 'Code editor',
}: CodeEditorProps) {
  const preRef = useRef<HTMLPreElement | null>(null);
  const gutterRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const lines = useMemo(() => value.split('\n'), [value]);

  const highlightedLines = useMemo(() => {
    const tokenizer = mode === 'html' ? tokenizeHTML : tokenizeJS;
    return lines.map((line) => tokenizer(line));
  }, [lines, mode]);

  const syncScroll = () => {
    if (!textareaRef.current) return;
    const { scrollTop, scrollLeft } = textareaRef.current;
    if (preRef.current) {
      preRef.current.scrollTop = scrollTop;
      preRef.current.scrollLeft = scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRunShortcut?.();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange(nextValue);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  return (
    <div
      className="relative flex flex-1 w-full bg-white dark:bg-[#171A21] overflow-hidden font-mono text-[13px] leading-[1.65]"
      style={{ minHeight }}
    >
      {/* Line number gutter */}
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="w-11 shrink-0 py-4 pr-3 text-right select-none overflow-hidden border-r border-[#E5E9F0] dark:border-[#262B36] bg-[#F8FAFC] dark:bg-[#1B1F27] text-[#9CA3AF] dark:text-[#6B7280] tabular-nums"
      >
        {lines.map((_, idx) => (
          <div key={idx}>{idx + 1}</div>
        ))}
      </div>

      {/* Synchronized Highlight Layer + Editable Textarea */}
      <div className="relative flex-1 min-w-0 overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          className="absolute inset-0 m-0 py-4 px-4 overflow-hidden whitespace-pre pointer-events-none font-mono text-[13px] leading-[1.65] text-[#1F2937] dark:text-[#E5E7EB]"
        >
          {highlightedLines.map((lineTokens, lineIdx) => (
            <div key={lineIdx} className="min-h-[1.65em]">
              {lineTokens.length === 0 ? (
                ' '
              ) : (
                lineTokens.map((tok, tokIdx) =>
                  tok.type === 'plain' ? (
                    <span key={tokIdx}>{tok.text}</span>
                  ) : (
                    <span key={tokIdx} className={`tok-${tok.type}`}>
                      {tok.text}
                    </span>
                  )
                )
              )}
            </div>
          ))}
        </pre>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={syncScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          aria-label={ariaLabel}
          className="relative z-10 w-full h-full resize-none bg-transparent py-4 px-4 font-mono text-[13px] leading-[1.65] text-transparent caret-[#0067C0] dark:caret-[#4CC2FF] focus:outline-none overflow-auto whitespace-pre"
        />
      </div>
    </div>
  );
}
