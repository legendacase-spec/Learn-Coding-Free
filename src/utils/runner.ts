import { RunResult, TestCase, TestResult } from '../types';

const EXECUTION_TIMEOUT_MS = 1800;

/**
 * Runs JavaScript code inside a sandboxed hidden iframe with strict timeout protection
 * so infinite loops or DOM access cannot harm or freeze the parent application.
 */
export function runJavaScriptCode(code: string, tests: TestCase[] = []): Promise<RunResult> {
  return new Promise((resolve) => {
    const runId = `cd_run_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const startTime = performance.now();
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden', 'true');

    let settled = false;
    const cleanup = () => {
      window.removeEventListener('message', handleMessage);
      window.clearTimeout(timer);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const finish = (result: RunResult) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(result);
    };

    const handleMessage = (event: MessageEvent) => {
      if (!event.data || event.data.runId !== runId) return;
      const durationMs = Math.max(1, Math.round(performance.now() - startTime));
      finish({
        logs: event.data.logs || [],
        error: event.data.error,
        tests: event.data.tests || [],
        allPassed:
          !event.data.error &&
          (event.data.tests || []).length > 0 &&
          (event.data.tests || []).every((t: TestResult) => t.passed),
        durationMs,
      });
    };

    window.addEventListener('message', handleMessage);

    const timer = window.setTimeout(() => {
      finish({
        logs: [],
        error: 'Execution timed out after 1.8s. Check for an infinite loop.',
        tests: tests.map((t) => ({
          id: t.id,
          label: t.label,
          passed: false,
          message: 'Timed out before completing checks.',
        })),
        allPassed: false,
        durationMs: EXECUTION_TIMEOUT_MS,
      });
    }, EXECUTION_TIMEOUT_MS);

    const serializedCode = JSON.stringify(code);
    const serializedTests = JSON.stringify(tests);

    const runnerHtml = `<!doctype html>
<html>
  <head><meta charset="utf-8" /></head>
  <body>
    <script>
      (function() {
        var runId = ${JSON.stringify(runId)};
        var userCode = ${serializedCode};
        var tests = ${serializedTests};
        var logs = [];
        var errorMsg = undefined;

        function formatArg(val) {
          if (typeof val === 'string') return val;
          if (val === undefined) return 'undefined';
          if (val === null) return 'null';
          if (typeof val === 'function') return '[Function: ' + (val.name || 'anonymous') + ']';
          try {
            return JSON.stringify(val);
          } catch (e) {
            return String(val);
          }
        }

        function pushLog(type, args) {
          var text = Array.prototype.slice.call(args).map(formatArg).join(' ');
          if (logs.length < 100) {
            logs.push({ type: type, text: text });
          }
        }

        console.log = function() { pushLog('log', arguments); };
        console.warn = function() { pushLog('warn', arguments); };
        console.error = function() { pushLog('error', arguments); };
        console.info = function() { pushLog('info', arguments); };

        var testResults = [];

        try {
          var combined = userCode + '\\n;return (function(__logs, __tests) { ' +
            'var __out = []; ' +
            'for (var i = 0; i < __tests.length; i++) { ' +
            '  var __t = __tests[i]; ' +
            '  try { ' +
            '    var __res = eval(__t.check); ' +
            '    __out.push({ id: __t.id, label: __t.label, passed: Boolean(__res), message: Boolean(__res) ? "Passed" : "Condition did not match yet." }); ' +
            '  } catch (err) { ' +
            '    __out.push({ id: __t.id, label: __t.label, passed: false, message: err && err.message ? err.message : String(err) }); ' +
            '  } ' +
            '} ' +
            'return __out; ' +
            '})(__logsRef, __testsRef);';

          var fn = new Function('__logsRef', '__testsRef', combined);
          testResults = fn(logs, tests);
        } catch (err) {
          errorMsg = (err && err.name ? err.name + ': ' : '') + (err && err.message ? err.message : String(err));
          testResults = tests.map(function(t) {
            return { id: t.id, label: t.label, passed: false, message: 'Fix the error above and run again.' };
          });
        }

        parent.postMessage({
          runId: runId,
          logs: logs,
          error: errorMsg,
          tests: testResults
        }, '*');
      })();
    <\/script>
  </body>
</html>`;

    iframe.srcdoc = runnerHtml;
    document.body.appendChild(iframe);
  });
}

/**
 * Evaluates HTML/CSS code inside a sandboxed hidden iframe to run real DOM and computed style assertions.
 */
export function runHtmlChecks(htmlCode: string, tests: TestCase[]): Promise<RunResult> {
  return new Promise((resolve) => {
    const runId = `cd_html_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const startTime = performance.now();
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.position = 'fixed';
    iframe.style.width = '640px';
    iframe.style.height = '480px';
    iframe.style.left = '-9999px';
    iframe.style.top = '-9999px';
    iframe.style.visibility = 'hidden';
    iframe.setAttribute('aria-hidden', 'true');

    let settled = false;
    const cleanup = () => {
      window.removeEventListener('message', handleMessage);
      window.clearTimeout(timer);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const finish = (result: RunResult) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(result);
    };

    const handleMessage = (event: MessageEvent) => {
      if (!event.data || event.data.runId !== runId) return;
      const durationMs = Math.max(1, Math.round(performance.now() - startTime));
      const results: TestResult[] = event.data.tests || [];
      finish({
        logs: [],
        error: event.data.error,
        tests: results,
        allPassed: !event.data.error && results.length > 0 && results.every((t) => t.passed),
        durationMs,
      });
    };

    window.addEventListener('message', handleMessage);

    const timer = window.setTimeout(() => {
      finish({
        logs: [],
        error: 'Preview check timed out.',
        tests: tests.map((t) => ({ id: t.id, label: t.label, passed: false, message: 'Timed out' })),
        allPassed: false,
        durationMs: EXECUTION_TIMEOUT_MS,
      });
    }, EXECUTION_TIMEOUT_MS);

    const checkerScript = `<script>
      window.addEventListener('load', function() {
        var runId = ${JSON.stringify(runId)};
        var tests = ${JSON.stringify(tests)};
        var results = [];
        for (var i = 0; i < tests.length; i++) {
          var t = tests[i];
          try {
            var passed = Boolean(eval(t.check));
            results.push({
              id: t.id,
              label: t.label,
              passed: passed,
              message: passed ? 'Passed' : 'Requirement not matched yet.'
            });
          } catch (err) {
            results.push({
              id: t.id,
              label: t.label,
              passed: false,
              message: err && err.message ? err.message : String(err)
            });
          }
        }
        parent.postMessage({ runId: runId, tests: results }, '*');
      });
    <\/script>`;

    iframe.srcdoc = buildPreviewDocument(htmlCode, checkerScript);
    document.body.appendChild(iframe);
  });
}

export function buildPreviewDocument(htmlCode: string, injectedScript = ''): string {
  const hasHtmlTag = /<html[\s>]/i.test(htmlCode);
  if (hasHtmlTag) {
    if (injectedScript) {
      return htmlCode.includes('</body>')
        ? htmlCode.replace('</body>', `${injectedScript}</body>`)
        : `${htmlCode}\n${injectedScript}`;
    }
    return htmlCode;
  }

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        margin: 0;
        padding: 20px;
        color: #111827;
        background: #ffffff;
        line-height: 1.5;
      }
    </style>
  </head>
  <body>
    ${htmlCode}
    ${injectedScript}
  </body>
</html>`;
}
