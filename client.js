window.__ModuleLoader__.load({
  id: 'dsh-cot-translation-custom',
  factory(require) {
    const React = require('react');
    const { createElement: h, useCallback, useEffect, useMemo, useRef, useState } = React;

    const ROUTE_PREFIX = '/plugins/dsh-cot-translation-custom';
    const SECTION_ID = 'cot-translation-custom';
    const STYLE_ID = 'dsh-cot-translation-custom-styles';

    const CSS_TEXT = `
      .cotc-toolbar {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        min-height: 26px;
        margin-bottom: 4px;
      }
      .cotc-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border: none;
        border-radius: 6px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        cursor: pointer;
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      .cotc-btn-toggle {
        margin-inline-start: -8px;
      }
      .cotc-btn:hover:not(:disabled) {
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
      }
      .cotc-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .cotc-spinner {
        display: inline-block;
        width: 12px;
        height: 12px;
        border: 1.5px solid var(--dsw-alias-border-l2);
        border-top-color: var(--dsw-alias-brand-primary);
        border-radius: 50%;
        animation: cotc-spin 0.85s linear infinite;
      }
      @keyframes cotc-spin {
        to { transform: rotate(360deg); }
      }
      .cotc-status-hint {
        font-size: 12px;
        color: var(--dsw-alias-label-secondary);
      }
      .cotc-status-error {
        font-size: 12px;
        color: var(--dsw-alias-state-error-primary);
      }
      .cotc-page {
        display: flex;
        flex-direction: column;
        gap: 16px;
        max-width: 760px;
        padding: 4px 0 24px;
      }
      .cotc-header {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .cotc-title {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
        line-height: 26px;
        color: var(--dsw-alias-label-primary);
      }
      .cotc-subtitle {
        margin: 0;
        font-size: 13px;
        line-height: 20px;
        color: var(--dsw-alias-label-secondary);
      }
      .cotc-switch-card {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 14px 16px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .cotc-switch-info {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .cotc-switch {
        position: relative;
        width: 38px;
        height: 22px;
        border-radius: 999px;
        border: 1px solid var(--dsw-alias-border-l2);
        background: var(--dsw-alias-bg-layer-2);
        padding: 0;
        cursor: pointer;
        flex: 0 0 auto;
        transition: background-color 120ms ease, border-color 120ms ease;
      }
      .cotc-switch[aria-checked="true"] {
        background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
        border-color: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
      }
      .cotc-switch:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .cotc-switch:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .cotc-switch-thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--dsw-alias-label-primary);
        transition: transform 120ms ease, background-color 120ms ease;
      }
      .cotc-switch[aria-checked="true"] .cotc-switch-thumb {
        transform: translateX(16px);
        background: var(--dsw-alias-label-primary-foreground, var(--dsw-alias-bg-base));
      }
      .cotc-form {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 14px 16px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .cotc-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .cotc-label-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .cotc-label {
        font-size: 13px;
        font-weight: 500;
        color: var(--dsw-alias-label-primary);
      }
      .cotc-hint {
        margin: 0;
        font-size: 12px;
        line-height: 18px;
        color: var(--dsw-alias-label-secondary);
      }
      .cotc-input,
      .cotc-select,
      .cotc-textarea {
        width: 100%;
        box-sizing: border-box;
        min-height: 34px;
        padding: 6px 10px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 8px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
      }
      .cotc-textarea {
        min-height: 68px;
        resize: vertical;
        line-height: 1.45;
      }
      .cotc-input:focus,
      .cotc-select:focus,
      .cotc-textarea:focus {
        outline: none;
        border-color: var(--dsw-alias-brand-primary);
      }
      .cotc-actions {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        padding-top: 4px;
      }
      .cotc-action-primary {
        padding: 6px 14px;
        border: 1px solid var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
        border-radius: 8px;
        background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
        color: var(--dsw-alias-label-primary-foreground, var(--dsw-alias-bg-base));
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
      }
      .cotc-action-primary:hover:not(:disabled) {
        background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
        border-color: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
      }
      .cotc-action-primary:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .cotc-action-secondary {
        padding: 6px 12px;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 8px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .cotc-action-secondary:hover:not(:disabled) {
        background: var(--dsw-alias-bg-layer-2);
      }
      .cotc-action-secondary:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .cotc-feedback {
        margin: 0;
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 12px;
        line-height: 18px;
        background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-primary);
        white-space: pre-wrap;
        word-break: break-word;
      }
      .cotc-feedback-ok {
        border-left: 3px solid var(--dsw-alias-state-success-primary);
      }
      .cotc-feedback-err {
        border-left: 3px solid var(--dsw-alias-state-error-primary);
        color: var(--dsw-alias-state-error-primary);
      }
    `;

    const I18N = {
      zh: {
        navLabel: '思考过程翻译',
        pageTitle: '思考过程翻译（自定义 LLM）',
        pageSubtitle: '使用 DeepSeek Harness 已配置的任意 LLM 模型，或 Bing / Google，按段落自动翻译展开的思考过程。',
        enableTitle: '启用思考过程翻译',
        enableDesc: '开启后自动接管展开的思考过程，并自动关闭官方插件「思考过程机器翻译」避免冲突；关闭后立即恢复原生思考过程展示。',
        enabledNow: '已开启思考过程翻译',
        enabledAutoDisabledOfficial: '已开启思考过程翻译，并已自动关闭官方插件「思考过程机器翻译」',
        disabledNow: '已关闭思考过程翻译，已恢复原生思考过程展示',
        officialStillOn: '提示：当前官方插件「思考过程机器翻译」处于开启状态；开启本功能时将自动将其关闭。',
        original: '查看原文',
        translation: '查看译文',
        translating: '翻译中…',
        failed: '翻译失败',
        notConfigured: '请先在「设置 → 思考过程翻译」中选择供应商与模型',
        retry: '重试',
        copy: '复制',
        copied: '已复制',
        codeTitle: '代码',
        wrap: '换行',
        unwrap: '不换行',
        footnotes: '脚注',
        providerLabel: '翻译来源',
        providerCustomLlm: '自定义 LLM（复用 DSH 已配置模型）',
        providerBing: 'Bing 翻译（免费）',
        providerGoogle: 'Google 翻译（免费）',
        llmProviderLabel: 'LLM 供应商',
        llmProviderPlaceholder: '请选择 DSH 已配置的供应商',
        llmModelLabel: '模型',
        llmModelPlaceholder: '请选择或输入模型 ID',
        llmModelManualHint: '如果列表中没有你想用的模型，也可以直接在下方手动输入模型 ID。',
        refreshModels: '刷新列表',
        targetLanguageLabel: '目标语言',
        targetLanguageAuto: 'auto（跟随界面语言）',
        targetLanguageHint: '支持 auto 或 BCP-47 语言标签（如 zh-CN、zh-TW、en、ja、ko）。',
        customPromptLabel: '自定义翻译指令（可选）',
        customPromptPlaceholder: '留空使用默认提示词；可用 {{targetLanguage}} 表示目标语言',
        save: '保存配置',
        saving: '保存中…',
        saved: '配置已保存并立即生效',
        savedAutoDisabledOfficial: '配置已保存并立即生效，同时已自动关闭官方插件「思考过程机器翻译」',
        test: '测试翻译',
        testing: '测试中…',
        testSuccess: '测试成功',
        loading: '正在加载插件配置与模型列表…',
        privacyHint: '展开思考过程时，思考文本会按段落发送至所选的翻译来源进行翻译；原始思考记录不会被修改。',
        noProviders: '未检测到可用的 DSH LLM 供应商，请先在「设置 → 模型」中配置至少一个模型。',
      },
      en: {
        navLabel: 'Reasoning translation',
        pageTitle: 'Reasoning translation (Custom LLM)',
        pageSubtitle: 'Translate expanded reasoning paragraphs using any LLM configured in DeepSeek Harness, or Bing / Google.',
        enableTitle: 'Enable reasoning translation',
        enableDesc: 'When enabled, takes over expanded reasoning translation and automatically disables the official "Machine translation for thinking" plugin to avoid conflicts.',
        enabledNow: 'Reasoning translation enabled',
        enabledAutoDisabledOfficial: 'Reasoning translation enabled and official "Machine translation for thinking" plugin disabled',
        disabledNow: 'Reasoning translation disabled; restored native reasoning view',
        officialStillOn: 'Note: the official "Machine translation for thinking" plugin is currently enabled and will be disabled automatically when you turn this on.',
        original: 'Show original',
        translation: 'Show translation',
        translating: 'Translating...',
        failed: 'Translation failed',
        notConfigured: 'Select a provider and model in Settings -> Reasoning translation',
        retry: 'Retry',
        copy: 'Copy',
        copied: 'Copied',
        codeTitle: 'Code',
        wrap: 'Wrap',
        unwrap: 'No wrap',
        footnotes: 'Footnotes',
        providerLabel: 'Translation source',
        providerCustomLlm: 'Custom LLM (DSH configured model)',
        providerBing: 'Bing Translate (free)',
        providerGoogle: 'Google Translate (free)',
        llmProviderLabel: 'LLM provider',
        llmProviderPlaceholder: 'Select a configured DSH provider',
        llmModelLabel: 'Model',
        llmModelPlaceholder: 'Select or enter a model ID',
        llmModelManualHint: 'If your model is not listed, you can type its exact ID below.',
        refreshModels: 'Refresh',
        targetLanguageLabel: 'Target language',
        targetLanguageAuto: 'auto (follow UI locale)',
        targetLanguageHint: 'Use auto or a BCP-47 language tag such as zh-CN, en, ja, ko.',
        customPromptLabel: 'Custom system prompt (optional)',
        customPromptPlaceholder: 'Leave blank for default; use {{targetLanguage}} for target language',
        save: 'Save settings',
        saving: 'Saving...',
        saved: 'Settings saved and applied',
        savedAutoDisabledOfficial: 'Settings saved and official "Machine translation for thinking" plugin disabled',
        test: 'Test translation',
        testing: 'Testing...',
        testSuccess: 'Test succeeded',
        loading: 'Loading settings and configured models...',
        privacyHint: 'Expanded reasoning paragraphs are sent to the selected translation source. Original session text is preserved.',
        noProviders: 'No DSH LLM providers detected. Configure a model in Settings -> Models first.',
      },
    };

    const COMMON_LANGUAGES = [
      { value: 'auto', labelZh: 'auto（跟随界面语言）', labelEn: 'auto (follow UI locale)' },
      { value: 'zh-CN', labelZh: '简体中文 (zh-CN)', labelEn: 'Simplified Chinese (zh-CN)' },
      { value: 'zh-TW', labelZh: '繁体中文 (zh-TW)', labelEn: 'Traditional Chinese (zh-TW)' },
      { value: 'en', labelZh: 'English (en)', labelEn: 'English (en)' },
      { value: 'ja', labelZh: '日本語 (ja)', labelEn: 'Japanese (ja)' },
      { value: 'ko', labelZh: '한국어 (ko)', labelEn: 'Korean (ko)' },
      { value: 'fr', labelZh: 'Français (fr)', labelEn: 'French (fr)' },
      { value: 'de', labelZh: 'Deutsch (de)', labelEn: 'German (de)' },
      { value: 'es', labelZh: 'Español (es)', labelEn: 'Spanish (es)' },
    ];

    function getStrings(localeCode) {
      return String(localeCode || '').toLowerCase().startsWith('zh') ? I18N.zh : I18N.en;
    }

    function reasoningFragments(text, running, maxTextChars) {
      const result = [];
      const separator = /\r?\n(?:[\t ]*\r?\n)+/g;
      let start = 0;
      while (true) {
        const match = separator.exec(text);
        let remaining = text.slice(start, match ? match.index : text.length);
        while (remaining.length > maxTextChars) {
          let cut = maxTextChars;
          if (/[\uD800-\uDBFF]/.test(remaining.charAt(cut - 1))) cut -= 1;
          const whitespace = remaining.slice(0, cut).search(/\s+\S*$/);
          if (whitespace > 0) cut = whitespace;
          const source = remaining.slice(0, cut);
          remaining = remaining.slice(cut);
          const suffix = (remaining.match(/^\s+/) || [''])[0];
          remaining = remaining.slice(suffix.length);
          result.push({ text: source, suffix, complete: true });
        }
        result.push({
          text: remaining,
          suffix: match ? match[0] : '',
          complete: match !== null || !running,
        });
        if (match === null) return result;
        start = match.index + match[0].length;
      }
    }

    async function apiRequest(subPath, options = {}) {
      const res = await fetch(`${ROUTE_PREFIX}${subPath}`, {
        method: options.method || 'GET',
        headers: options.body !== undefined ? { 'content-type': 'application/json' } : undefined,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
        signal: options.signal,
      });
      const data = await res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }));
      if (!res.ok || !data.ok) {
        const err = new Error(data.error || `HTTP ${res.status}`);
        err.errorCode = data.errorCode || 'REQUEST_FAILED';
        throw err;
      }
      return data;
    }

    function createStore(initial) {
      let value = initial;
      const listeners = new Set();
      return {
        get() { return value; },
        set(next) {
          value = next;
          for (const fn of listeners) fn(value);
        },
        subscribe(fn) {
          listeners.add(fn);
          return () => listeners.delete(fn);
        },
      };
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        if (typeof document !== 'undefined' && !document.getElementById(STYLE_ID)) {
          const styleEl = document.createElement('style');
          styleEl.id = STYLE_ID;
          styleEl.textContent = CSS_TEXT;
          document.head.appendChild(styleEl);
          ctx.effect(() => () => {
            styleEl.remove();
          });
        }

        const stateStore = createStore({
          loaded: false,
          config: {
            enabled: true,
            provider: 'custom-llm',
            llmProvider: '',
            llmModel: '',
            targetLanguage: 'auto',
            customPrompt: '',
          },
          officialBundleEnabled: false,
          maxTextChars: 4000,
          llmProviders: [],
        });

        let refreshInflight = null;
        function refreshHostState() {
          if (refreshInflight) return refreshInflight;
          refreshInflight = apiRequest('/state')
            .then((data) => {
              stateStore.set({
                loaded: true,
                config: {
                  enabled: data.config?.enabled !== false,
                  provider: data.config?.provider || 'custom-llm',
                  llmProvider: data.config?.llmProvider || '',
                  llmModel: data.config?.llmModel || '',
                  targetLanguage: data.config?.targetLanguage || 'auto',
                  customPrompt: data.config?.customPrompt || '',
                },
                officialBundleEnabled: Boolean(data.officialBundleEnabled),
                maxTextChars: data.maxTextChars || 4000,
                llmProviders: Array.isArray(data.llmProviders) ? data.llmProviders : [],
              });
              return data;
            })
            .catch(() => null)
            .finally(() => {
              refreshInflight = null;
            });
          return refreshInflight;
        }

        void refreshHostState();

        function useHostState() {
          const [snap, setSnap] = useState(() => stateStore.get());
          useEffect(() => {
            setSnap(stateStore.get());
            return stateStore.subscribe(setSnap);
          }, []);
          return snap;
        }

        function useActiveLocale() {
          const localeSvc = ctx.get('locale');
          const [active, setActive] = useState(() => localeSvc?.getLocale?.()?.active || navigator.language || 'zh');
          useEffect(() => {
            if (!localeSvc?.subscribe) return undefined;
            setActive(localeSvc.getLocale()?.active || 'zh');
            return localeSvc.subscribe(() => {
              setActive(localeSvc.getLocale()?.active || 'zh');
            });
          }, [localeSvc]);
          return active;
        }

        function CustomReasoningBody(props) {
          const { text, running, renderFactorySlot } = props;
          const hostState = useHostState();
          const locale = useActiveLocale();
          const t = useMemo(() => getStrings(locale), [locale]);
          const cfg = hostState.config;
          const isEnabled = cfg.enabled !== false;
          const maxTextChars = hostState.maxTextChars || 4000;
          const targetLanguage = cfg.targetLanguage === 'auto' ? locale : cfg.targetLanguage;
          const configKey = `${isEnabled}|${cfg.provider}|${cfg.llmProvider}|${cfg.llmModel}|${targetLanguage}|${cfg.customPrompt}`;
          const needsLlmConfig = cfg.provider === 'custom-llm' && (!cfg.llmProvider || !cfg.llmModel);

          const [showOriginal, setShowOriginal] = useState(false);
          const [viewState, setViewState] = useState({
            text,
            pending: false,
            failed: false,
            errorMessage: '',
          });

          const controllerRef = useRef(null);
          const cacheRef = useRef(new Map());
          const fragmentsRef = useRef([]);
          const runningQueueRef = useRef(false);
          const failedRef = useRef(false);

          const emit = useCallback((pending, failed, errorMessage = '') => {
            const assembled = fragmentsRef.current
              .map((frag) => {
                const body = frag.complete ? (cacheRef.current.get(frag.text) ?? frag.text) : frag.text;
                return body + frag.suffix;
              })
              .join('');
            setViewState({ text: assembled, pending, failed, errorMessage });
          }, []);

          const drainQueue = useCallback(async () => {
            const ctrl = controllerRef.current;
            if (!ctrl || ctrl.signal.aborted || runningQueueRef.current || failedRef.current || !isEnabled || needsLlmConfig || !hostState.loaded) {
              return;
            }
            const nextFrag = () =>
              fragmentsRef.current.find(
                (f) => f.complete && f.text.trim() !== '' && !cacheRef.current.has(f.text),
              );
            let next = nextFrag();
            if (!next) return;
            runningQueueRef.current = true;
            emit(true, false, '');
            try {
              while (next) {
                const res = await apiRequest('/translate', {
                  method: 'POST',
                  body: { text: next.text, targetLanguage },
                  signal: ctrl.signal,
                });
                if (ctrl.signal.aborted) return;
                cacheRef.current.set(next.text, res.text);
                emit(true, false, '');
                next = nextFrag();
              }
            } catch (err) {
              if (!ctrl.signal.aborted) {
                failedRef.current = true;
                emit(false, true, err?.message || t.failed);
                return;
              }
            } finally {
              runningQueueRef.current = false;
              if (!ctrl.signal.aborted && !failedRef.current) {
                emit(false, false, '');
              }
            }
          }, [emit, hostState.loaded, isEnabled, needsLlmConfig, t.failed, targetLanguage]);

          useEffect(() => {
            const ctrl = new AbortController();
            controllerRef.current = ctrl;
            cacheRef.current = new Map();
            failedRef.current = false;
            runningQueueRef.current = false;
            return () => {
              ctrl.abort();
              controllerRef.current = null;
            };
          }, [configKey, maxTextChars]);

          useEffect(() => {
            fragmentsRef.current = reasoningFragments(text, running, maxTextChars);
            emit(runningQueueRef.current, failedRef.current, '');
            void drainQueue();
          }, [text, running, maxTextChars, configKey, hostState.loaded, emit, drainQueue]);

          const handleRetry = useCallback(() => {
            failedRef.current = false;
            emit(false, false, '');
            void drainQueue();
          }, [drainQueue, emit]);

          const labels = useMemo(
            () => ({
              code: {
                copyLabel: t.copy,
                copiedLabel: t.copied,
                toolbarLabels: {
                  codeLabel: t.codeTitle,
                  wrapLabel: t.wrap,
                  unwrapLabel: t.unwrap,
                },
              },
              footnotes: t.footnotes,
            }),
            [t],
          );

          if (!isEnabled) {
            return renderFactorySlot('conversation.chat.reasoning.content', {
              text,
              running,
              labels,
            });
          }

          const effectiveOriginal = showOriginal || viewState.failed || needsLlmConfig;

          return h(
            'div',
            {
              'data-cot-translation-custom': 'true',
              'data-translation-state': viewState.failed ? 'failed' : viewState.pending ? 'pending' : 'ready',
              'data-translation-view': effectiveOriginal ? 'original' : 'translated',
            },
            h(
              'div',
              { className: 'cotc-toolbar' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'cotc-btn cotc-btn-toggle',
                  disabled: viewState.failed || needsLlmConfig,
                  onClick: () => setShowOriginal((v) => !v),
                },
                effectiveOriginal ? t.translation : t.original,
              ),
              viewState.pending &&
                h('span', { className: 'cotc-spinner', role: 'status', 'aria-label': t.translating }),
              needsLlmConfig &&
                h('span', { className: 'cotc-status-hint', role: 'status' }, t.notConfigured),
              viewState.failed &&
                h(
                  React.Fragment,
                  null,
                  h(
                    'span',
                    { className: 'cotc-status-error', role: 'status', title: viewState.errorMessage },
                    `${t.failed}${viewState.errorMessage ? `：${viewState.errorMessage}` : ''}`,
                  ),
                  h(
                    'button',
                    { type: 'button', className: 'cotc-btn', onClick: handleRetry },
                    t.retry,
                  ),
                ),
            ),
            renderFactorySlot('conversation.chat.reasoning.content', {
              text: effectiveOriginal ? text : viewState.text,
              running,
              labels,
            }),
          );
        }

        function NavIcon() {
          return h(
            'svg',
            {
              width: 16,
              height: 16,
              viewBox: '0 0 16 16',
              fill: 'none',
              'aria-hidden': true,
            },
            h('path', {
              d: 'M2.2 4.2H8.8M5.5 2.5V4.2M7.2 4.2C6.7 6.5 5.3 8.4 3 9.5M4.1 6.1C5 7.4 6.2 8.4 7.7 9.2M8.4 13.5L10.8 7.5L13.2 13.5M9.2 11.6H12.4',
              stroke: 'currentColor',
              strokeWidth: 1.4,
              strokeLinecap: 'round',
              strokeLinejoin: 'round',
            }),
          );
        }

        function CustomTranslationSettings() {
          const hostState = useHostState();
          const locale = useActiveLocale();
          const isZh = String(locale || '').toLowerCase().startsWith('zh');
          const t = useMemo(() => getStrings(locale), [locale]);

          const [enabled, setEnabled] = useState(hostState.config.enabled !== false);
          const [provider, setProvider] = useState(hostState.config.provider || 'custom-llm');
          const [llmProvider, setLlmProvider] = useState(hostState.config.llmProvider || '');
          const [llmModel, setLlmModel] = useState(hostState.config.llmModel || '');
          const [targetLanguage, setTargetLanguage] = useState(hostState.config.targetLanguage || 'auto');
          const [customPrompt, setCustomPrompt] = useState(hostState.config.customPrompt || '');

          const [toggling, setToggling] = useState(false);
          const [saving, setSaving] = useState(false);
          const [testing, setTesting] = useState(false);
          const [refreshing, setRefreshing] = useState(false);
          const [feedback, setFeedback] = useState(null);

          useEffect(() => {
            setRefreshing(true);
            void refreshHostState().finally(() => setRefreshing(false));
          }, []);

          useEffect(() => {
            if (!hostState.loaded) return;
            setEnabled(hostState.config.enabled !== false);
            setProvider(hostState.config.provider || 'custom-llm');
            setLlmProvider(hostState.config.llmProvider || '');
            setLlmModel(hostState.config.llmModel || '');
            setTargetLanguage(hostState.config.targetLanguage || 'auto');
            setCustomPrompt(hostState.config.customPrompt || '');
          }, [
            hostState.loaded,
            hostState.config.enabled,
            hostState.config.provider,
            hostState.config.llmProvider,
            hostState.config.llmModel,
            hostState.config.targetLanguage,
            hostState.config.customPrompt,
          ]);

          const selectedProviderObj = useMemo(
            () => hostState.llmProviders.find((p) => p.id === llmProvider) || null,
            [hostState.llmProviders, llmProvider],
          );
          const modelsForProvider = selectedProviderObj ? selectedProviderObj.models : [];

          const handleProviderSelect = (nextProviderId) => {
            setLlmProvider(nextProviderId);
            const found = hostState.llmProviders.find((p) => p.id === nextProviderId);
            if (found && found.models.length > 0 && !found.models.some((m) => m.id === llmModel)) {
              setLlmModel(found.models[0].id);
            }
          };

          const handleRefresh = async () => {
            setRefreshing(true);
            setFeedback(null);
            await refreshHostState();
            setRefreshing(false);
          };

          const handleToggleEnabled = async () => {
            if (toggling) return;
            const nextEnabled = !enabled;
            setToggling(true);
            setFeedback(null);
            try {
              const res = await apiRequest('/config', {
                method: 'POST',
                body: { enabled: nextEnabled },
              });
              setEnabled(res.config.enabled !== false);
              stateStore.set({
                ...stateStore.get(),
                loaded: true,
                config: res.config,
                officialBundleEnabled: Boolean(res.officialBundleEnabled),
              });
              setFeedback({
                ok: true,
                text: nextEnabled
                  ? (res.officialBundleDisabled ? t.enabledAutoDisabledOfficial : t.enabledNow)
                  : t.disabledNow,
              });
            } catch (err) {
              setFeedback({ ok: false, text: err?.message || t.failed });
            } finally {
              setToggling(false);
            }
          };

          const handleSave = async (e) => {
            e.preventDefault();
            setSaving(true);
            setFeedback(null);
            try {
              const res = await apiRequest('/config', {
                method: 'POST',
                body: {
                  enabled,
                  provider,
                  llmProvider,
                  llmModel,
                  targetLanguage: targetLanguage.trim() || 'auto',
                  customPrompt,
                },
              });
              stateStore.set({
                ...stateStore.get(),
                loaded: true,
                config: res.config,
                officialBundleEnabled: Boolean(res.officialBundleEnabled),
              });
              setFeedback({
                ok: true,
                text: res.officialBundleDisabled ? t.savedAutoDisabledOfficial : t.saved,
              });
            } catch (err) {
              setFeedback({ ok: false, text: err?.message || t.failed });
            } finally {
              setSaving(false);
            }
          };

          const handleTest = async () => {
            setTesting(true);
            setFeedback(null);
            try {
              const resolvedTarget = targetLanguage.trim() === 'auto' || !targetLanguage.trim()
                ? locale
                : targetLanguage.trim();
              const res = await apiRequest('/test', {
                method: 'POST',
                body: {
                  provider,
                  llmProvider,
                  llmModel,
                  targetLanguage: targetLanguage.trim() || 'auto',
                  resolvedTargetLanguage: resolvedTarget,
                  customPrompt,
                },
              });
              setFeedback({
                ok: true,
                text: `${t.testSuccess} (${res.latencyMs}ms)\n${res.translated}`,
              });
            } catch (err) {
              const msg = err?.errorCode === 'LLM_NOT_CONFIGURED' ? t.notConfigured : (err?.message || t.failed);
              setFeedback({ ok: false, text: msg });
            } finally {
              setTesting(false);
            }
          };

          if (!hostState.loaded && refreshing) {
            return h(
              'div',
              { className: 'cotc-page' },
              h('div', { className: 'cotc-form' }, h('p', { className: 'cotc-hint' }, t.loading)),
            );
          }

          return h(
            'div',
            { className: 'cotc-page' },
            h(
              'div',
              { className: 'cotc-header' },
              h('h2', { className: 'cotc-title' }, t.pageTitle),
              h('p', { className: 'cotc-subtitle' }, t.pageSubtitle),
            ),

            h(
              'div',
              { className: 'cotc-switch-card' },
              h(
                'div',
                { className: 'cotc-switch-info' },
                h('span', { className: 'cotc-label' }, t.enableTitle),
                h('p', { className: 'cotc-hint' }, t.enableDesc),
                !enabled && hostState.officialBundleEnabled &&
                  h('p', { className: 'cotc-hint' }, t.officialStillOn),
              ),
              h(
                'button',
                {
                  type: 'button',
                  role: 'switch',
                  'aria-checked': enabled,
                  'aria-label': t.enableTitle,
                  className: 'cotc-switch',
                  disabled: toggling,
                  onClick: handleToggleEnabled,
                },
                h('span', { className: 'cotc-switch-thumb' }),
              ),
            ),

            h(
              'form',
              { className: 'cotc-form', onSubmit: handleSave },
              h('p', { className: 'cotc-hint' }, t.privacyHint),

            h(
              'div',
              { className: 'cotc-field' },
              h('label', { className: 'cotc-label' }, t.providerLabel),
              h(
                'select',
                {
                  className: 'cotc-select',
                  value: provider,
                  onChange: (e) => setProvider(e.target.value),
                },
                h('option', { value: 'custom-llm' }, t.providerCustomLlm),
                h('option', { value: 'bing' }, t.providerBing),
                h('option', { value: 'google' }, t.providerGoogle),
              ),
            ),

            provider === 'custom-llm' &&
              h(
                React.Fragment,
                null,
                h(
                  'div',
                  { className: 'cotc-field' },
                  h(
                    'div',
                    { className: 'cotc-label-row' },
                    h('label', { className: 'cotc-label' }, t.llmProviderLabel),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'cotc-action-secondary',
                        disabled: refreshing,
                        onClick: handleRefresh,
                      },
                      refreshing ? '...' : t.refreshModels,
                    ),
                  ),
                  h(
                    'select',
                    {
                      className: 'cotc-select',
                      value: llmProvider,
                      onChange: (e) => handleProviderSelect(e.target.value),
                    },
                    h('option', { value: '' }, t.llmProviderPlaceholder),
                    llmProvider &&
                      !hostState.llmProviders.some((p) => p.id === llmProvider) &&
                      h('option', { value: llmProvider }, `${llmProvider}`),
                    ...hostState.llmProviders.map((p) =>
                      h('option', { key: p.id, value: p.id }, `${p.label} (${p.id})`),
                    ),
                  ),
                  hostState.llmProviders.length === 0 &&
                    h('p', { className: 'cotc-hint' }, t.noProviders),
                ),

                h(
                  'div',
                  { className: 'cotc-field' },
                  h('label', { className: 'cotc-label' }, t.llmModelLabel),
                  modelsForProvider.length > 0 &&
                    h(
                      'select',
                      {
                        className: 'cotc-select',
                        value: modelsForProvider.some((m) => m.id === llmModel) ? llmModel : '',
                        onChange: (e) => {
                          if (e.target.value) setLlmModel(e.target.value);
                        },
                      },
                      h('option', { value: '' }, t.llmModelPlaceholder),
                      ...modelsForProvider.map((m) =>
                        h('option', { key: m.id, value: m.id }, m.label === m.id ? m.id : `${m.label} (${m.id})`),
                      ),
                    ),
                  h('input', {
                    type: 'text',
                    className: 'cotc-input',
                    value: llmModel,
                    placeholder: t.llmModelPlaceholder,
                    onChange: (e) => setLlmModel(e.target.value),
                  }),
                  h('p', { className: 'cotc-hint' }, t.llmModelManualHint),
                ),

                h(
                  'div',
                  { className: 'cotc-field' },
                  h('label', { className: 'cotc-label' }, t.customPromptLabel),
                  h('textarea', {
                    className: 'cotc-textarea',
                    value: customPrompt,
                    placeholder: t.customPromptPlaceholder,
                    onChange: (e) => setCustomPrompt(e.target.value),
                  }),
                ),
              ),

            h(
              'div',
              { className: 'cotc-field' },
              h('label', { className: 'cotc-label' }, t.targetLanguageLabel),
              h(
                'select',
                {
                  className: 'cotc-select',
                  value: COMMON_LANGUAGES.some((l) => l.value === targetLanguage) ? targetLanguage : '__custom__',
                  onChange: (e) => {
                    if (e.target.value !== '__custom__') setTargetLanguage(e.target.value);
                  },
                },
                ...COMMON_LANGUAGES.map((l) =>
                  h('option', { key: l.value, value: l.value }, isZh ? l.labelZh : l.labelEn),
                ),
                !COMMON_LANGUAGES.some((l) => l.value === targetLanguage) &&
                  h('option', { value: '__custom__' }, targetLanguage),
              ),
              h('input', {
                type: 'text',
                className: 'cotc-input',
                value: targetLanguage,
                onChange: (e) => setTargetLanguage(e.target.value),
              }),
              h('p', { className: 'cotc-hint' }, t.targetLanguageHint),
            ),

            h(
              'div',
              { className: 'cotc-actions' },
              h(
                'button',
                { type: 'submit', className: 'cotc-action-primary', disabled: saving },
                saving ? t.saving : t.save,
              ),
              h(
                'button',
                { type: 'button', className: 'cotc-action-secondary', disabled: testing, onClick: handleTest },
                testing ? t.testing : t.test,
              ),
            ),

            feedback &&
              h(
                'div',
                { className: `cotc-feedback ${feedback.ok ? 'cotc-feedback-ok' : 'cotc-feedback-err'}` },
                feedback.text,
              ),
            ),
          );
        }

        let reasoningDispose = null;
        function syncReasoningSlot(isEnabled) {
          if (isEnabled && !reasoningDispose) {
            reasoningDispose = ctx.slots.inject('conversation.chat.reasoning.body', () =>
              ctx.slots.register(
                {
                  name: 'conversation.chat.reasoning.body',
                },
                CustomReasoningBody,
              ),
            );
          } else if (!isEnabled && reasoningDispose) {
            try {
              reasoningDispose();
            } catch {}
            reasoningDispose = null;
          }
        }

        syncReasoningSlot(stateStore.get().config.enabled !== false);
        const unsubReasoning = stateStore.subscribe((next) => {
          syncReasoningSlot(next.config?.enabled !== false);
        });
        ctx.effect(() => () => {
          unsubReasoning();
          syncReasoningSlot(false);
        });

        const getNavLabel = () => {
          const localeSvc = ctx.get('locale');
          const active = localeSvc?.getLocale?.()?.active || (typeof navigator !== 'undefined' ? navigator.language : 'zh');
          return getStrings(active).navLabel;
        };

        ctx.slots.inject('settings.section', () =>
          ctx.slots.register(
            {
              name: 'settings.section',
              id: SECTION_ID,
              order: 74,
              label: getNavLabel,
            },
            CustomTranslationSettings,
          ),
        );

        ctx.slots.inject('settings.section.icon', () =>
          ctx.slots.register(
            {
              name: 'settings.section.icon',
              id: SECTION_ID,
              order: 74,
            },
            NavIcon,
          ),
        );
      },
    };
  },
});
