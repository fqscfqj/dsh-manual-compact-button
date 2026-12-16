window.__ModuleLoader__.load({
  id: 'dsh-manual-compact-button',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'manualCompactButton';
    const dictionaries = {
      en: {
        used: 'Context used', aria: '{percent} of context used', system: 'System prompt', tools: 'Tool definitions', messages: 'Conversation',
        compact: 'Compact conversation', working: 'Compacting…', idle: 'Available when the conversation is idle',
        notReady: 'The session is not ready', denied: 'This conversation is read-only',
        missing: 'The /compact command is not available in this session', done: 'Compaction finished', failed: 'Compaction failed',
      },
      zh: {
        used: '上下文已用', aria: '上下文已用 {percent}', system: '系统提示词', tools: '工具定义', messages: '对话消息',
        compact: '压缩对话', working: '正在压缩…', idle: '会话空闲时可压缩', notReady: '会话尚未就绪',
        denied: '当前会话为只读', missing: '当前会话没有可用的 /compact 命令', done: '压缩完成', failed: '压缩失败',
      },
    };
    const css = [
      // Native ContextMeter has no child slot. Hide only its dock-local span,
      // and only while this replacement is mounted; unloading restores it.
      '[data-composer-dock]:has(.dsh-mcb-root) > span:last-child:not(.dsh-mcb-root):has(button[aria-haspopup="dialog"]){display:none}',
      '.dsh-mcb-root{display:inline-flex;flex:none}',
      '.dsh-mcb-live{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}',
      '.dsh-mcb-busy{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-brand-primary);animation:dsh-mcb-pulse 1.2s ease-in-out infinite}',
      '@keyframes dsh-mcb-pulse{50%{opacity:.35}}',
      '@media(prefers-reduced-motion:reduce){.dsh-mcb-busy{animation:none}}',
      '.dsh-mcb-trigger{display:inline-flex;align-items:center;gap:6px;flex:none;padding:1px 8px;border:none;border-radius:var(--dsw-radius-sm);background:transparent;color:var(--dsw-alias-label-tertiary);font-family:inherit;font-size:calc(var(--dsh-content-font-size-secondary,13px) - 1px);font-weight:400;font-variant-numeric:tabular-nums;line-height:calc(20px + var(--dsh-content-font-delta-secondary,0px));white-space:nowrap;cursor:pointer}',
      '.dsh-mcb-trigger[aria-expanded=true]{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary)}',
      '@media(hover:hover){.dsh-mcb-trigger:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary)}}',
      '.dsh-mcb-track{fill:none;stroke:var(--dsw-alias-border-l3);stroke-width:2}',
      '.dsh-mcb-fill{fill:none;stroke:var(--dsw-alias-label-tertiary);stroke-width:2;stroke-linecap:round}',
      '.dsh-mcb-panel{position:fixed;z-index:1100;box-sizing:border-box;width:min(264px,calc(100vw - 24px));padding:12px;border:0;border-radius:var(--dsw-radius-lg);background:var(--dsw-specific-menu);backdrop-filter:var(--dsw-menu-backdrop-filter);--dsw-elevation-stroke-color:var(--dsw-alias-border-l1);box-shadow:var(--dsw-elevation-prominent);font-size:12px;line-height:20px;color:var(--dsw-alias-label-secondary);cursor:default;max-width:calc(100vw - 24px);max-height:calc(100dvh - 12px - max(12px,var(--dsh-frame-overlay-top,12px)));overflow-x:hidden;overflow-y:auto;--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2);position-area:none;top:max(12px,var(--dsh-frame-overlay-top,12px));bottom:calc(anchor(top) + 8px);left:anchor(left);right:12px;position-try-fallbacks:--dsh-mcb-window,--dsh-mcb-opposite,--dsh-mcb-wide-opposite,--dsh-mcb-tall,--dsh-mcb-viewport;align-self:end;justify-self:start;height:fit-content;min-height:0;margin:0}',
      '.dsh-mcb-header{display:flex;align-items:center;gap:6px}',
      '.dsh-mcb-figures{margin-left:auto;font-weight:500;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary)}',
      '.dsh-mcb-percent{font-weight:500;color:var(--dsw-alias-label-primary)}',
      '.dsh-mcb-headline{color:var(--dsw-alias-label-tertiary)}',
      '.dsh-mcb-headline:empty{display:none}',
      '.dsh-mcb-bar{display:flex;gap:1px;margin:10px 0 12px;height:4px;border-radius:999px;corner-shape:round;background:var(--dsw-alias-interactive-bg-hover);overflow:hidden}',
      '.dsh-mcb-segment{flex:none;min-width:2px;height:100%;border-radius:1px;background:var(--meter-tint,var(--dsw-alias-label-tertiary))}',
      '.dsh-mcb-swatch{display:inline-block;margin-right:6px;width:8px;height:8px;border-radius:2px;background:var(--meter-tint);vertical-align:baseline}',
      '.dsh-mcb-system{--meter-tint:var(--dsw-alias-chart-system)}',
      '.dsh-mcb-tools{--meter-tint:var(--dsw-alias-chart-tools)}',
      '.dsh-mcb-messages{--meter-tint:var(--dsw-alias-chart-messages)}',
      '.dsh-mcb-rows{margin:6px 0 0}',
      '.dsh-mcb-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:2px 0}',
      '.dsh-mcb-row dt{color:var(--dsw-alias-label-secondary)}',
      '.dsh-mcb-row dd{margin:0;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-primary)}',
      '@position-try --dsh-mcb-window{position-area:none;top:max(12px,var(--dsh-frame-overlay-top,12px));bottom:calc(anchor(top) + 8px);left:12px;right:12px;margin:0;align-self:safe end;justify-self:safe end}',
      '@position-try --dsh-mcb-opposite{top:calc(anchor(bottom) + 8px);bottom:12px;align-self:start}',
      '@position-try --dsh-mcb-wide-opposite{top:calc(anchor(bottom) + 8px);bottom:12px;left:12px;right:12px;align-self:start;justify-self:safe end}',
      '@position-try --dsh-mcb-tall{position-area:none;top:max(12px,var(--dsh-frame-overlay-top,12px));bottom:12px;left:anchor(left);right:12px;margin:0;align-self:safe start;justify-self:start}',
      '@position-try --dsh-mcb-viewport{position-area:none;inset:max(12px,var(--dsh-frame-overlay-top,12px)) 12px 12px;margin:0;align-self:safe start;justify-self:safe end}',
      '.dsh-mcb-action{margin-top:10px;font-family:inherit}',
      '.dsh-mcb-button{display:flex;align-items:center;justify-content:center;gap:7px;box-sizing:border-box;width:100%;min-height:32px;padding:5px 12px;border:1px solid var(--dsw-alias-border-l2);border-radius:5px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;font-weight:500;line-height:20px;cursor:pointer}',
      '@media(hover:hover){.dsh-mcb-button:hover:not([aria-disabled=true]){background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-label-secondary)}}',
      '.dsh-mcb-button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}',
      '.dsh-mcb-button[aria-disabled=true]{cursor:not-allowed;color:var(--dsw-alias-label-secondary);opacity:.6}',
      '.dsh-mcb-note{margin:6px 0 0;overflow-wrap:anywhere;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}',
      '.dsh-mcb-error{color:var(--dsw-alias-state-error-primary)}',
      '.dsh-mcb-progress{height:2px;overflow:hidden;border-radius:2px;margin-top:8px;background:var(--dsw-alias-bg-layer-2)}',
      '.dsh-mcb-progress:after{content:"";display:block;width:35%;height:100%;background:var(--dsw-alias-brand-primary);animation:dsh-mcb-progress 1.2s ease-in-out infinite}',
      '@keyframes dsh-mcb-progress{from{transform:translateX(-100%)}to{transform:translateX(390%)}}',
      '@media(prefers-reduced-motion:reduce){.dsh-mcb-progress:after{animation:none;width:100%}}',
    ].join('\n');

    function formatTokens(value) {
      const scaled = n => String(n >= 100 ? Math.round(n) : Math.round(n * 10) / 10);
      return value < 1000 ? String(value) : value < 1e6 ? `${scaled(value / 1000)}K` : `${scaled(value / 1e6)}M`;
    }

    function ContextMeter(props) {
      const { useProjection, useDocumentPortal, t } = props;
      const pressure = useProjection('contextPressure');
      const breakdown = useProjection('contextBreakdown');
      const operation = props.useOperation(s => s);
      const [open, setOpen] = React.useState(false);
      const root = React.useRef(null), panel = React.useRef(null), trigger = React.useRef(null);
      const Portal = useDocumentPortal();
      const id = React.useId();
      const anchorName = `--dsh-mcb-${id.replace(/[^\w-]/g, '')}`;
      const used = pressure?.projectedTokens ?? pressure?.pressureTokens;
      const capacity = pressure?.contextWindow;
      const available = Number.isFinite(used) && Number.isFinite(capacity) && capacity > 0;
      const percent = available ? Math.max(0, Math.min(100, Math.round(used / capacity * 100))) : 0;
      React.useEffect(() => { if (!available) setOpen(false); }, [available]);
      React.useEffect(() => {
        if (!open) return;
        const doc = root.current.ownerDocument;
        const outside = e => { if (!root.current?.contains(e.target) && !panel.current?.contains(e.target)) setOpen(false); };
        const escape = e => {
          if (e.key !== 'Escape') return;
          if (panel.current?.contains(doc.activeElement)) trigger.current?.focus({ preventScroll: true });
          setOpen(false);
        };
        doc.addEventListener('pointerdown', outside, true);
        doc.addEventListener('keydown', escape, true);
        return () => { doc.removeEventListener('pointerdown', outside, true); doc.removeEventListener('keydown', escape, true); };
      }, [open]);
      // Enter/Space moves focus into our own action. Pointer opening does not
      // draw a focus ring or disturb the native popover's appearance.
      const keyboardOpen = React.useRef(false);
      React.useEffect(() => {
        if (open && keyboardOpen.current) panel.current?.querySelector('button')?.focus({ preventScroll: true });
      }, [open]);
      if (!available) return null;
      const rows = [
        { key: 'systemTokens', label: 'system', color: 'system' },
        { key: 'toolsTokens', label: 'tools', color: 'tools' },
        { key: 'messageTokens', label: 'messages', color: 'messages' },
      ];
      const total = breakdown ? rows.reduce((sum, row) => sum + breakdown[row.key], 0) : 0;
      const parts = total > 0 ? rows.map(row => ({ ...row, width: percent * breakdown[row.key] / total }))
        : [{ key: 'total', width: percent }];
      const marker = '\u0000';
      const [before = '', after = ''] = t('aria', { percent: marker }).split(marker).map(value => value.trim());
      return h('span', { className: 'dsh-mcb-root', ref: root, style: { anchorName } },
        h('style', null, css),
        h('span', { className: 'dsh-mcb-live', role: 'status', 'aria-live': 'polite', 'aria-atomic': true },
          operation.busy ? t('working') : operation.notice ? (operation.notice.key ? t(operation.notice.key) : operation.notice.text) : ''),
        h('button', {
          type: 'button', className: 'dsh-mcb-trigger', ref: trigger, title: t('aria', { percent: `${percent}%` }),
          'aria-label': `${t('aria', { percent: `${percent}%` })}${operation.busy ? ` · ${t('working')}` : ''}`,
          'aria-busy': operation.busy, 'aria-haspopup': 'dialog', 'aria-expanded': open,
          'aria-controls': open ? id : undefined,
          onClick: e => { keyboardOpen.current = e.detail === 0; setOpen(value => !value); },
        }, h('svg', { viewBox: '0 0 14 14', width: 14, height: 14, 'aria-hidden': true },
          h('circle', { className: 'dsh-mcb-track', cx: 7, cy: 7, r: 5.5 }),
          h('circle', { className: 'dsh-mcb-fill', cx: 7, cy: 7, r: 5.5,
            strokeDasharray: `${2 * Math.PI * 5.5 * percent / 100} ${2 * Math.PI * 5.5}`, transform: 'rotate(-90 7 7)' }),
        ), h('span', null, `${percent}%`), operation.busy && h('span', { className: 'dsh-mcb-busy', 'aria-hidden': true })),
        open && h(Portal, null, h('div', {
          ref: panel, id, className: 'dsh-mcb-panel', style: { positionAnchor: anchorName }, role: 'dialog', 'aria-label': t('used'),
        },
          h('div', { className: 'dsh-mcb-header' },
            h('span', { className: 'dsh-mcb-headline' }, before), h('span', { className: 'dsh-mcb-percent' }, `${percent}%`),
            h('span', { className: 'dsh-mcb-headline' }, after),
            h('span', { className: 'dsh-mcb-figures' }, `~${formatTokens(used)} / ${formatTokens(capacity)}`)),
          h('div', { className: 'dsh-mcb-bar', 'aria-hidden': true }, parts.filter(part => part.width > 0).map(part => h('div', {
            key: part.key, className: `dsh-mcb-segment${part.color ? ` dsh-mcb-${part.color}` : ''}`, style: { width: `${part.width}%` },
          }))),
          breakdown && h('dl', { className: 'dsh-mcb-rows' }, rows.map(row => h('div', { className: 'dsh-mcb-row', key: row.key },
            h('dt', null, h('span', { className: `dsh-mcb-swatch dsh-mcb-${row.color}`, 'aria-hidden': true }), t(row.label)),
            h('dd', null, `~${formatTokens(breakdown[row.key])}`)))),
          h(CompactButton, props),
        )),
      );
    }

    function CompactButton({ useSession, useAccess, useOperation, executeCompact, t }) {
      const running = useSession(s => s.running);
      const ready = useSession(s => s.openState === 'open' && !s.removed && !s.subagent);
      const pending = useSession(s => s.pendingSubmissions.length > 0);
      const access = useAccess('commands/execute');
      // The operation source survives closing this popover, but belongs to the
      // plugin's lifetime. No summary algorithm or Session history is duplicated.
      const operation = useOperation(s => s);
      const reason = !ready ? t('notReady') : !access ? t('denied') : running || pending ? t('idle') : null;
      return h('div', { className: 'dsh-mcb-action' },
        h('style', null, css),
        h('button', {
          type: 'button', className: 'dsh-mcb-button', 'aria-disabled': operation.busy || !!reason,
          title: reason || '/compact', 'aria-busy': operation.busy,
          onClick: () => { if (!reason && !operation.busy) void executeCompact(); },
        }, operation.busy ? t('working') : t('compact')),
        operation.busy && h('div', { className: 'dsh-mcb-progress', role: 'progressbar', 'aria-label': t('working') }),
        reason && !operation.busy && h('p', { className: 'dsh-mcb-note' }, reason),
        h('div', null,
          operation.busy ? h('p', { className: 'dsh-mcb-note' }, t('working')) : operation.notice && h('p', {
            className: `dsh-mcb-note${operation.notice.error ? ' dsh-mcb-error' : ''}`,
          }, operation.notice.key ? t(operation.notice.key) : operation.notice.text)),
      );
    }

    function createOperation(execute) {
      let state = { busy: false, notice: null };
      let disposed = false;
      const listeners = new Set();
      const publish = next => {
        if (disposed) return;
        state = next;
        for (const listener of listeners) listener();
      };
      return {
        getSnapshot: () => state,
        subscribe: listener => { listeners.add(listener); return () => listeners.delete(listener); },
        dispose: () => { disposed = true; listeners.clear(); },
        async run() {
          if (disposed || state.busy) return;
          publish({ busy: true, notice: null });
          try {
            const response = await execute();
            if (!response.ok) throw new Error(response.error.message || response.error.code);
            const result = response.value?.result;
            publish({ busy: false, notice: result ? {
              error: result.kind === 'error', ...(result.text ? { text: result.text } : { key: 'done' }),
            } : { error: true, key: 'missing' } });
          } catch (error) {
            publish({ busy: false, notice: { error: true,
              ...(error instanceof Error ? { text: error.message } : { key: 'failed' }),
            } });
          }
        },
      };
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.commands'],
      apply(ctx) {
        const operations = new Map();
        ctx.effect(() => () => { for (const operation of operations.values()) operation.dispose(); operations.clear(); });
        ctx.effect(() => ctx.locale.register(NS, dictionaries));
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock', id: 'manual-compact-button', order: 1001, locale: NS,
          inject: sessionId => {
            if (!operations.has(sessionId)) operations.set(sessionId,
              createOperation(() => ctx.remote.commands.execute(sessionId, '/compact', [])));
            const operation = operations.get(sessionId);
            return { hooks: { operation }, executeCompact: () => operation.run() };
          },
        }, ContextMeter));
      },
    };
  },
});
