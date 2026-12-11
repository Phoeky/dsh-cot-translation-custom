window.__ModuleLoader__.load({
  id: 'dsh-cot-translation-custom',
  factory(require) {
    const React = require('react');
    const { createElement: h, useCallback, useEffect, useMemo, useRef, useState } = React;

    const ROUTE_PREFIX = '/plugins/dsh-cot-translation-custom';
    const SECTION_ID = 'cot-translation-custom';
    const STYLE_ID = 'dsh-cot-translation-custom-styles';
    const TRANSLATE_CONCURRENCY = 3;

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
        enableDesc: '默认开启。保存翻译来源后即可使用。如有官方翻译冲突，可重试接管。',
        enabledNow: '已开启思考过程翻译',
        enabledAutoDisabledOfficial: '已开启思考过程翻译，并已关闭官方插件「思考过程机器翻译」',
        disabledNow: '已关闭自定义思考过程翻译',
        disabledRestoredOfficial: '已关闭自定义思考过程翻译，并已恢复官方插件「思考过程机器翻译」',
        officialStillOn: '官方插件「思考过程机器翻译」正在运行。',
        officialConflict: '官方插件「思考过程机器翻译」仍处于开启状态，自定义翻译尚未接管。',
        officialStatusUnknown: '无法确认官方插件的状态，自定义翻译尚未接管。',
        restartForTakeover: '请重启 DeepSeek Harness，让官方插件停用后再使用自定义翻译。',
        retryTakeover: '重试接管',
        saveSourceFirst: '请先选择并保存翻译来源。使用自定义 LLM 时还需选择供应商和模型。',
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
        saved: '配置已保存',
        test: '测试翻译',
        testing: '测试中…',
        testSuccess: '测试成功',
        loading: '正在加载插件配置与模型列表…',
        loadFailed: '无法加载翻译配置。',
        privacyHint: '展开思考过程时，会向所选翻译来源发送正文。顶层围栏代码块留在本地，原始思考记录会保留。',
        noProviders: '未检测到可用的 DSH LLM 供应商，请先在「设置 → 模型」中配置至少一个模型。',
      },
      en: {
        navLabel: 'Reasoning translation',
        pageTitle: 'Reasoning translation (Custom LLM)',
        pageSubtitle: 'Translate expanded reasoning paragraphs using any LLM configured in DeepSeek Harness, or Bing / Google.',
        enableTitle: 'Enable reasoning translation',
        enableDesc: 'On by default. Save your translation source to get started. If the official plugin conflicts, you can retry takeover here.',
        enabledNow: 'Reasoning translation enabled',
        enabledAutoDisabledOfficial: 'Reasoning translation enabled and official "Machine translation for thinking" plugin disabled',
        disabledNow: 'Custom reasoning translation disabled',
        disabledRestoredOfficial: 'Custom reasoning translation disabled and the official plugin re-enabled',
        officialStillOn: 'The official "Machine translation for thinking" plugin is active.',
        officialConflict: 'The official "Machine translation for thinking" plugin is still enabled. Custom translation has not taken over.',
        officialStatusUnknown: 'The official plugin status could not be verified. Custom translation has not taken over.',
        restartForTakeover: 'Restart DeepSeek Harness to finish disabling the official plugin and use custom translation.',
        retryTakeover: 'Retry takeover',
        saveSourceFirst: 'Select and save a translation source first. For a custom LLM, select a provider and model.',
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
        saved: 'Settings saved',
        test: 'Test translation',
        testing: 'Testing...',
        testSuccess: 'Test succeeded',
        loading: 'Loading settings and configured models...',
        loadFailed: 'Could not load translation settings.',
        privacyHint: 'Expanded reasoning prose is sent to the selected translation source. Top-level fenced code blocks stay local. Original session text is preserved.',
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
      const lineBreak = /\r\n|\r|\n/g;
      const fenceLine = /^ {0,3}(`{3,}|~{3,})(.*)$/s;

      function appendVerbatim(value) {
        if (value) result.push({ text: value, translate: false });
      }

      function appendProse(value, complete) {
        // Keep the separators and edge whitespace outside the translation request.
        // Some providers strip them from their response.
        const paragraphs = value.split(/((?:\r\n|\r(?!\n)|\n)(?:[\t ]*(?:\r\n|\r(?!\n)|\n))+)/);
        for (let i = 0; i < paragraphs.length; i += 2) {
          const paragraph = paragraphs[i];
          const leading = paragraph.match(/^\s*/)[0];
          appendVerbatim(leading);
          let remaining = paragraph.slice(leading.length);
          while (remaining.length > maxTextChars) {
            let cut = maxTextChars;
            if (/[\uD800-\uDBFF]/.test(remaining.charAt(cut - 1))) cut -= 1;
            const whitespace = remaining.slice(0, cut).search(/\s+\S*$/);
            if (whitespace > 0) cut = whitespace;
            result.push({ text: remaining.slice(0, cut), translate: true });
            remaining = remaining.slice(cut);
            const spacing = remaining.match(/^\s*/)[0];
            appendVerbatim(spacing);
            remaining = remaining.slice(spacing.length);
          }
          const body = remaining.trimEnd();
          if (body) result.push({ text: body, translate: complete || i + 1 < paragraphs.length });
          appendVerbatim(remaining.slice(body.length));
          appendVerbatim(paragraphs[i + 1]);
        }
      }

      let proseStart = 0;
      let lineStart = 0;
      let fenceStart = 0;
      let fence = '';
      while (lineStart < text.length) {
        const breakMatch = lineBreak.exec(text);
        const lineEnd = breakMatch ? breakMatch.index : text.length;
        const nextLine = breakMatch ? lineBreak.lastIndex : text.length;
        const match = fenceLine.exec(text.slice(lineStart, lineEnd));
        if (match) {
          const [, marker, info] = match;
          if (fence) {
            if (marker[0] === fence[0] && marker.length >= fence.length && /^[\t ]*$/.test(info)) {
              appendVerbatim(text.slice(fenceStart, nextLine));
              proseStart = nextLine;
              fence = '';
            }
          } else if (marker[0] === '~' || !info.includes('`')) {
            appendProse(text.slice(proseStart, lineStart), true);
            fenceStart = lineStart;
            fence = marker;
          }
        }
        lineStart = nextLine;
      }
      if (fence) appendVerbatim(text.slice(fenceStart));
      else appendProse(text.slice(proseStart), !running);
      return result;
    }

    function translationSourceReady(config) {
      return config.provider === 'bing' || config.provider === 'google' || (
        config.provider === 'custom-llm' && Boolean(config.llmProvider?.trim() && config.llmModel?.trim())
      );
    }

    function shouldMountReasoning({ loaded, config, officialBundleEnabled, officialBundleStatusUnknown }) {
      return loaded && config.enabled === true && translationSourceReady(config) &&
        !officialBundleEnabled && !officialBundleStatusUnknown;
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
            enabled: false,
            provider: 'custom-llm',
            llmProvider: '',
            llmModel: '',
            targetLanguage: 'auto',
            customPrompt: '',
          },
          officialBundleEnabled: false,
          officialBundleStatusUnknown: false,
          takeoverNeedsRestart: false,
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
                  enabled: data.config?.enabled === true,
                  provider: data.config?.provider || 'custom-llm',
                  llmProvider: data.config?.llmProvider || '',
                  llmModel: data.config?.llmModel || '',
                  targetLanguage: data.config?.targetLanguage || 'auto',
                  customPrompt: data.config?.customPrompt || '',
                },
                officialBundleEnabled: Boolean(data.officialBundleEnabled),
                officialBundleStatusUnknown: Boolean(data.officialBundleStatusUnknown),
                takeoverNeedsRestart: Boolean(data.takeoverNeedsRestart),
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
          const active = shouldMountReasoning(hostState);
          const maxTextChars = hostState.maxTextChars;
          const targetLanguage = cfg.targetLanguage === 'auto' ? locale : cfg.targetLanguage;
          const configKey = JSON.stringify([active, cfg.provider, cfg.llmProvider, cfg.llmModel, targetLanguage, cfg.customPrompt]);

          const [showOriginal, setShowOriginal] = useState(false);
          const [viewState, setViewState] = useState({
            text,
            pending: false,
            failed: false,
            errorMessage: '',
          });

          const queueRef = useRef(null);

          const emit = useCallback((queue) => {
            if (queueRef.current !== queue) return;
            const assembled = queue.fragments
              .map((frag) => frag.translate ? (queue.cache.get(frag.text) ?? frag.text) : frag.text)
              .join('');
            setViewState({
              text: assembled,
              pending: queue.pending,
              failed: Boolean(queue.errorMessage),
              errorMessage: queue.errorMessage,
            });
          }, []);

          const drainQueue = useCallback(async (queue) => {
            if (!active || queueRef.current !== queue || queue.pending || queue.errorMessage) return;
            const claimed = new Set();
            const nextFrag = () => queue.fragments.find(
              (frag) => frag.translate && !queue.cache.has(frag.text) && !claimed.has(frag.text),
            );
            if (!nextFrag()) return;
            queue.pending = true;
            emit(queue);
            // A few workers in parallel; fragments are still assembled in document order.
            const worker = async () => {
              let next = nextFrag();
              while (next && !queue.errorMessage && queueRef.current === queue) {
                claimed.add(next.text);
                const res = await apiRequest('/translate', {
                  method: 'POST',
                  body: { text: next.text, targetLanguage },
                  signal: queue.controller.signal,
                });
                if (queueRef.current !== queue) return;
                if (typeof res.text !== 'string' || !res.text.trim()) throw new Error(t.failed);
                queue.cache.set(next.text, res.text);
                emit(queue);
                next = nextFrag();
              }
            };
            try {
              const results = await Promise.allSettled(Array.from({ length: TRANSLATE_CONCURRENCY }, worker));
              const failure = results.find((r) => r.status === 'rejected');
              if (failure && queueRef.current === queue && !queue.controller.signal.aborted) {
                queue.errorMessage = failure.reason?.message || t.failed;
              }
            } finally {
              queue.pending = false;
              emit(queue);
              // Fragments may have completed while workers were busy.
              if (!queue.errorMessage && queueRef.current === queue && nextFrag()) void drainQueue(queue);
            }
          }, [active, emit, t.failed, targetLanguage]);

          useEffect(() => {
            const queue = {
              controller: new AbortController(),
              cache: new Map(),
              fragments: [],
              pending: false,
              errorMessage: '',
            };
            queueRef.current = queue;
            return () => {
              if (queueRef.current === queue) queueRef.current = null;
              queue.controller.abort();
            };
          }, [configKey, maxTextChars]);

          useEffect(() => {
            const queue = queueRef.current;
            queue.fragments = reasoningFragments(text, running, maxTextChars);
            emit(queue);
            void drainQueue(queue);
          }, [text, running, maxTextChars, configKey, emit, drainQueue]);

          const handleRetry = useCallback(() => {
            const queue = queueRef.current;
            if (!queue || queue.pending) return;
            queue.errorMessage = '';
            emit(queue);
            void drainQueue(queue);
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

          if (!active) {
            return renderFactorySlot('conversation.chat.reasoning.content', {
              text,
              running,
              labels,
            });
          }

          return h(
            'div',
            {
              'data-cot-translation-custom': 'true',
              'data-translation-state': viewState.failed ? 'failed' : viewState.pending ? 'pending' : 'ready',
              'data-translation-view': showOriginal ? 'original' : 'translated',
            },
            h(
              'div',
              { className: 'cotc-toolbar' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'cotc-btn cotc-btn-toggle',
                  onClick: () => setShowOriginal((v) => !v),
                },
                showOriginal ? t.translation : t.original,
              ),
              viewState.pending &&
                h('span', { className: 'cotc-spinner', role: 'status', 'aria-label': t.translating }),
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
              text: showOriginal ? text : viewState.text,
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

          const enabled = hostState.config.enabled === true;
          const sourceReady = translationSourceReady(hostState.config);
          const takeoverWarning = hostState.takeoverNeedsRestart
            ? t.restartForTakeover
            : hostState.officialBundleStatusUnknown
              ? t.officialStatusUnknown
              : hostState.officialBundleEnabled && (enabled ? t.officialConflict : t.officialStillOn);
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
            setProvider(hostState.config.provider || 'custom-llm');
            setLlmProvider(hostState.config.llmProvider || '');
            setLlmModel(hostState.config.llmModel || '');
            setTargetLanguage(hostState.config.targetLanguage || 'auto');
            setCustomPrompt(hostState.config.customPrompt || '');
          }, [
            hostState.loaded,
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

          const updateConfigState = (res) => {
            stateStore.set({
              ...stateStore.get(),
              loaded: true,
              config: res.config,
              officialBundleEnabled: Boolean(res.officialBundleEnabled),
              officialBundleStatusUnknown: Boolean(res.officialBundleStatusUnknown),
              takeoverNeedsRestart: Boolean(res.takeoverNeedsRestart),
            });
          };

          const handleSetEnabled = async (nextEnabled) => {
            if (toggling || saving || refreshing || !hostState.loaded || (nextEnabled && !sourceReady)) return;
            setToggling(true);
            setFeedback(null);
            try {
              const res = await apiRequest('/config', {
                method: 'POST',
                body: { enabled: nextEnabled },
              });
              updateConfigState(res);
              // The switch card already explains any conflict or unknown status.
              if (!nextEnabled) setFeedback({ ok: true, text: res.officialBundleRestored ? t.disabledRestoredOfficial : t.disabledNow });
              else if (shouldMountReasoning(stateStore.get())) {
                setFeedback({ ok: true, text: res.officialBundleDisabled ? t.enabledAutoDisabledOfficial : t.enabledNow });
              }
            } catch (err) {
              const msg = err?.errorCode === 'LLM_NOT_CONFIGURED' ? t.saveSourceFirst : (err?.message || t.failed);
              setFeedback({ ok: false, text: msg });
            } finally {
              setToggling(false);
            }
          };

          const handleSave = async (e) => {
            e.preventDefault();
            if (saving || toggling || refreshing || !hostState.loaded) return;
            setSaving(true);
            setFeedback(null);
            try {
              const res = await apiRequest('/config', {
                method: 'POST',
                body: {
                  // Re-assert enabled so saving a ready source also completes takeover.
                  ...(hostState.config.enabled && translationSourceReady({ provider, llmProvider, llmModel }) ? { enabled: true } : {}),
                  provider,
                  llmProvider,
                  llmModel,
                  targetLanguage: targetLanguage.trim() || 'auto',
                  customPrompt,
                },
              });
              updateConfigState(res);
              setFeedback({ ok: true, text: t.saved });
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

          if (!hostState.loaded) {
            return h(
              'div',
              { className: 'cotc-page' },
              h(
                'div',
                { className: 'cotc-form' },
                h('p', { className: 'cotc-hint', role: 'status' }, refreshing ? t.loading : t.loadFailed),
                !refreshing && h('button', { type: 'button', className: 'cotc-action-secondary', onClick: handleRefresh }, t.retry),
              ),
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
                hostState.loaded && !sourceReady && h('p', { className: 'cotc-hint' }, t.saveSourceFirst),
                takeoverWarning && h('p', { className: 'cotc-hint', role: 'status' }, takeoverWarning),
                enabled && takeoverWarning && !hostState.takeoverNeedsRestart && sourceReady && h(
                  'div',
                  null,
                  h('button', {
                    type: 'button',
                    className: 'cotc-action-secondary',
                    disabled: toggling || saving || refreshing,
                    onClick: () => handleSetEnabled(true),
                  }, t.retryTakeover),
                ),
              ),
              h(
                'button',
                {
                  type: 'button',
                  role: 'switch',
                  'aria-checked': enabled,
                  'aria-label': t.enableTitle,
                  className: 'cotc-switch',
                  disabled: toggling || saving || refreshing || !hostState.loaded || (!enabled && !sourceReady),
                  onClick: () => handleSetEnabled(!enabled),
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
                        disabled: refreshing || saving || toggling,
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
                { type: 'submit', className: 'cotc-action-primary', disabled: saving || toggling || refreshing },
                saving ? t.saving : t.save,
              ),
              h(
                'button',
                { type: 'button', className: 'cotc-action-secondary', disabled: testing || saving || toggling, onClick: handleTest },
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

        syncReasoningSlot(shouldMountReasoning(stateStore.get()));
        const unsubReasoning = stateStore.subscribe((next) => {
          syncReasoningSlot(shouldMountReasoning(next));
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
