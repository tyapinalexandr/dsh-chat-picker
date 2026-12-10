(() => {
// Start-page card. A chosen session opens beside the current chat.
// The card uses the guide's own capsule. Order 40 keeps the shipped
// Files, Terminal, and Browser cards first.

const NS = 'chatPicker'
const ID = '@local/dsh-chat-picker'
const KIND = 'chat-picker'

const en = {
  title: 'Chats',
  description: 'Open another chat beside this one',
  search: 'Search sessions',
  newSession: 'New chat',
  addWorkspace: 'New workspace',
  ungrouped: 'Ungrouped',
  empty: 'No sessions yet',
  noMatches: 'No matches',
  loading: 'Loading sessions\u2026',
  unavailable: 'The session list is not available',
  failed: 'Could not open that chat beside this one',
  workspaceFailed: 'Could not add that workspace',
  asideUnavailable: 'Open a chat first, then open another beside it',
  collapse: 'Collapse {name}',
  expand: 'Expand {name}',
}

const ru = {
  title: '\u0427\u0430\u0442\u044b',
  description: '\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0435\u0449\u0451 \u043e\u0434\u0438\u043d \u0447\u0430\u0442 \u0440\u044f\u0434\u043e\u043c \u0441 \u0442\u0435\u043a\u0443\u0449\u0438\u043c',
  search: '\u041f\u043e\u0438\u0441\u043a \u0441\u0435\u0441\u0441\u0438\u0439',
  newSession: '\u041d\u043e\u0432\u044b\u0439 \u0447\u0430\u0442',
  addWorkspace: '\u041d\u043e\u0432\u043e\u0435 \u043f\u0440\u043e\u0441\u0442\u0440\u0430\u043d\u0441\u0442\u0432\u043e',
  ungrouped: '\u0411\u0435\u0437 \u043f\u0440\u043e\u0441\u0442\u0440\u0430\u043d\u0441\u0442\u0432\u0430',
  empty: '\u0421\u0435\u0441\u0441\u0438\u0439 \u043f\u043e\u043a\u0430 \u043d\u0435\u0442',
  noMatches: '\u041d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u043d\u0430\u0439\u0434\u0435\u043d\u043e',
  loading: '\u0417\u0430\u0433\u0440\u0443\u0437\u043a\u0430 \u0441\u0435\u0441\u0441\u0438\u0439\u2026',
  unavailable: '\u0421\u043f\u0438\u0441\u043e\u043a \u0441\u0435\u0441\u0441\u0438\u0439 \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d',
  failed: '\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0447\u0430\u0442 \u0440\u044f\u0434\u043e\u043c',
  workspaceFailed: '\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0434\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043f\u0440\u043e\u0441\u0442\u0440\u0430\u043d\u0441\u0442\u0432\u043e',
  asideUnavailable: '\u0421\u043d\u0430\u0447\u0430\u043b\u0430 \u043e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u043e\u0441\u043d\u043e\u0432\u043d\u043e\u0439 \u0447\u0430\u0442',
  collapse: '\u0421\u0432\u0435\u0440\u043d\u0443\u0442\u044c {name}',
  expand: '\u0420\u0430\u0437\u0432\u0435\u0440\u043d\u0443\u0442\u044c {name}',
}

const CSS = [
  '.dsh-cp {',
  '  display: flex;',
  '  flex-direction: column;',
  '  box-sizing: border-box;',
  '  height: 100%;',
  '  min-height: 0;',
  '  padding: 8px 6px 12px;',
  '  color: var(--dsw-alias-label-primary);',
  '  font: inherit;',
  '}',
  '.dsh-cp-tools {',
  '  display: flex;',
  '  flex: none;',
  '  align-items: center;',
  '  gap: 6px;',
  '  margin: 0 0 8px;',
  '}',
  '.dsh-cp-search {',
  '  flex: 1 1 auto;',
  '  box-sizing: border-box;',
  '  width: 100%;',
  '  min-width: 0;',
  '  height: 32px;',
  '  margin: 0;',
  '  padding: 0 10px;',
  '  color: var(--dsw-alias-label-primary);',
  '  font: inherit;',
  '  font-size: 13px;',
  '  background: var(--dsw-alias-bg-layer-1);',
  '  border: 0.5px solid var(--dsw-alias-border-l1);',
  '  border-radius: var(--dsw-radius-md, 8px);',
  '}',
  '.dsh-cp-search::placeholder { color: var(--dsw-alias-label-tertiary); }',
  '.dsh-cp-search:focus-visible {',
  '  outline: 2px solid var(--dsw-alias-brand-primary);',
  '  outline-offset: 1px;',
  '}',
  '.dsh-cp-list, .dsh-cp-nested {',
  '  margin: 0;',
  '  padding: 0;',
  '  list-style: none;',
  '}',
  '.dsh-cp-list {',
  '  flex: 1 1 auto;',
  '  min-height: 0;',
  '  overflow: auto;',
  '}',
  '.dsh-cp-row, .dsh-cp-workspace {',
  '  display: flex;',
  '  align-items: center;',
  '  gap: 8px;',
  '  box-sizing: border-box;',
  '  width: 100%;',
  '  height: 32px;',
  '  padding: 0 8px;',
  '  color: var(--dsw-alias-label-primary);',
  '  font: inherit;',
  '  text-align: left;',
  '  background: transparent;',
  '  border: 0;',
  '  border-radius: var(--dsw-radius-md, 8px);',
  '  cursor: pointer;',
  '}',
  '.dsh-cp-head { display: flex; align-items: center; min-width: 0; }',
  '.dsh-cp-head .dsh-cp-workspace { flex: 1 1 auto; width: auto; min-width: 0; font-size: 14px; line-height: 20px; }',
  '.dsh-cp-row { font-size: 12px; line-height: 20px; }',
  '.dsh-cp-plus {',
  '  display: none;',
  '  flex: none;',
  '  align-items: center;',
  '  justify-content: center;',
  '  width: 24px;',
  '  height: 24px;',
  '  margin-right: 4px;',
  '  padding: 0;',
  '  color: var(--dsw-alias-label-tertiary);',
  '  background: transparent;',
  '  border: 0;',
  '  border-radius: var(--dsw-radius-xs, 4px);',
  '  cursor: pointer;',
  '}',
  '.dsh-cp-add {',
  '  display: inline-flex;',
  '  flex: none;',
  '  align-items: center;',
  '  justify-content: center;',
  '  width: 32px;',
  '  height: 32px;',
  '  padding: 0;',
  '  color: var(--dsw-alias-label-secondary);',
  '  background: var(--dsw-alias-bg-layer-1);',
  '  border: 0.5px solid var(--dsw-alias-border-l1);',
  '  border-radius: var(--dsw-radius-md, 8px);',
  '  cursor: pointer;',
  '}',
  '.dsh-cp-add:disabled, .dsh-cp-plus:disabled { cursor: default; opacity: 0.5; }',
  '@media (hover: hover) {',
  '  .dsh-cp-head:hover .dsh-cp-plus, .dsh-cp-head:focus-within .dsh-cp-plus { display: inline-flex; }',
  '  .dsh-cp-plus:hover, .dsh-cp-add:hover { color: var(--dsw-alias-label-primary); }',
  '}',
  '@media (hover: none) { .dsh-cp-plus { display: inline-flex; } }',
  '.dsh-cp-child { padding-inline-start: 36px; }',
  '.dsh-cp-status {',
  '  display: flex;',
  '  flex: none;',
  '  align-items: center;',
  '  justify-content: center;',
  '  width: 16px;',
  '  height: 16px;',
  '}',
  '@media (hover: hover) {',
  '  .dsh-cp-row:hover, .dsh-cp-workspace:hover {',
  '    background: var(--dsw-alias-interactive-bg-hover);',
  '  }',
  '}',
  '.dsh-cp-row[aria-current="true"], .dsh-cp-row[aria-current="true"]:hover {',
  '  background: var(--dsw-alias-interactive-bg-hover);',
  '}',
  '.dsh-cp-row:focus-visible, .dsh-cp-workspace:focus-visible {',
  '  outline: 2px solid var(--dsw-alias-brand-primary);',
  '  outline-offset: -2px;',
  '}',
  '.dsh-cp-label {',
  '  flex: 1 1 auto;',
  '  min-width: 0;',
  '  overflow: hidden;',
  '  white-space: nowrap;',
  '  text-overflow: ellipsis;',
  '}',
  '.dsh-cp-new { color: var(--dsw-alias-label-secondary); }',
  '.dsh-cp-meta, .dsh-cp-empty, .dsh-cp-notice {',
  '  margin: 8px;',
  '  color: var(--dsw-alias-label-tertiary);',
  '  font-size: 12px;',
  '  line-height: 17px;',
  '}',
  '.dsh-cp-notice { color: var(--dsw-alias-state-error-primary); }',
  '.dsh-cp-chevron {',
  '  flex: none;',
  '  color: var(--dsw-alias-label-tertiary);',
  '  transition: transform 120ms ease;',
  '}',
  '.dsh-cp-chevron[data-open="false"] { transform: rotate(-90deg); }',
  '.dsh-cp-folder { flex: none; color: var(--dsw-alias-label-secondary); }',
  '.dsh-cp-mark { color: var(--dsw-alias-label-secondary); }',
  '.dsh-cp-dot {',
  '  width: 6px;',
  '  height: 6px;',
  '  border-radius: 50%;',
  '  background: transparent;',
  '}',
  '.dsh-cp-dot[data-running="true"] { background: var(--dsw-alias-state-success-primary); }',
  '@media (prefers-reduced-motion: reduce) {',
  '  .dsh-cp-chevron { transition: none; }',
  '}',
].join('\n')

window.__ModuleLoader__.load({
  id: ID,
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const collapsed = new Set()

    function ChatGuideIcon(props) {
      const size = props.size || 26
      return h('svg', {
        className: props.className,
        width: size,
        height: size,
        viewBox: '0 0 26 26',
        'aria-hidden': true,
      },
      h('path', {
        fill: '#4f9dff',
        d: 'M5.2 5.4h13.4a2.6 2.6 0 0 1 2.6 2.6v7.2a2.6 2.6 0 0 1-2.6 2.6h-6.2l-3.8 3a.7.7 0 0 1-1.1-.6v-2.4H5.2a2.6 2.6 0 0 1-2.6-2.6V8a2.6 2.6 0 0 1 2.6-2.6z',
      }),
      h('path', {
        stroke: '#fff',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        d: 'M8.2 10.2h7.2M8.2 13.4h4.6',
      }))
    }

    function Chevron(open) {
      return h('svg', {
        className: 'dsh-cp-chevron',
        'data-open': open ? 'true' : 'false',
        width: 12,
        height: 12,
        viewBox: '0 0 12 12',
        'aria-hidden': true,
      }, h('path', {
        d: 'M2.4 4.2 6 7.8 9.6 4.2',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.4,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }))
    }

    function FolderIcon() {
      return h('svg', {
        className: 'dsh-cp-folder',
        width: 16,
        height: 16,
        viewBox: '0 0 16 16',
        'aria-hidden': true,
      }, h('path', {
        fill: 'currentColor',
        d: 'M2 4.2A1.2 1.2 0 0 1 3.2 3h3.1l1.2 1.4H12.8A1.2 1.2 0 0 1 14 5.6v6.2a1.2 1.2 0 0 1-1.2 1.2H3.2A1.2 1.2 0 0 1 2 11.8V4.2z',
      }))
    }

    function PlusIcon() {
      return h('svg', {
        className: 'dsh-cp-mark',
        width: 14,
        height: 14,
        viewBox: '0 0 14 14',
        'aria-hidden': true,
      }, h('path', {
        d: 'M7 2.2v9.6M2.2 7h9.6',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.4,
        strokeLinecap: 'round',
      }))
    }

    function ChatPicker(props) {
      const t = props.t
      const workspaces = props.useWorkspaces(state => state)
      const sessions = props.useSessions(state => state)
      const [query, setQuery] = React.useState('')
      const [notice, setNotice] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [, redraw] = React.useState(0)
      const model = buildModel(workspaces, sessions, query)
      const currentId = mainSessionId(sessions)

      function toggle(id) {
        if (collapsed.has(id)) collapsed.delete(id)
        else collapsed.add(id)
        redraw(value => value + 1)
      }

      function settle(action, failure) {
        if (busy) return
        setBusy(true)
        setNotice('')
        const finish = (opened) => {
          setBusy(false)
          if (opened === false) setNotice(t('asideUnavailable'))
        }
        try {
          const result = action()
          if (result && typeof result.then === 'function') {
            result.then(finish, () => { setBusy(false); setNotice(failure) })
          } else finish(result)
        } catch {
          setBusy(false)
          setNotice(failure)
        }
      }

      const workspaceCount = (workspaces.items || []).length
      const filtering = query.trim() !== ''
      const broken = workspaces.state === 'error' && workspaceCount === 0
      const waiting = !broken && workspaces.phase !== 'ready'

      return h('div', { className: 'dsh-cp' },
        h('div', { className: 'dsh-cp-tools' },
          h('input', {
            className: 'dsh-cp-search',
            type: 'search',
            value: query,
            placeholder: t('search'),
            'aria-label': t('search'),
            onChange: event => setQuery(event.target.value),
          }),
          h('button', {
            type: 'button',
            className: 'dsh-cp-add',
            'aria-label': t('addWorkspace'),
            title: t('addWorkspace'),
            disabled: busy,
            onClick: () => settle(async () => {
              const id = await props.addWorkspace()
              if (id) {
                collapsed.delete(id)
                redraw(value => value + 1)
              }
              return true
            }, t('workspaceFailed')),
          }, h(PlusIcon))),
        notice ? h('p', { className: 'dsh-cp-notice', role: 'status' }, notice) : null,
        waiting ? h('p', { className: 'dsh-cp-empty' }, t('loading')) : null,
        broken ? h('p', { className: 'dsh-cp-notice' }, t('unavailable')) : null,
        !waiting && !broken ? h('ul', { className: 'dsh-cp-list' },
          model.groups.map(group => {
            const open = query.trim() !== '' || !collapsed.has(group.id)
            return h('li', { key: group.id },
              h('div', { className: 'dsh-cp-head' },
                h('button', {
                  type: 'button',
                  className: 'dsh-cp-workspace',
                  'aria-expanded': open,
                  'aria-label': t(open ? 'collapse' : 'expand', { name: group.title }),
                  onClick: () => toggle(group.id),
                },
                Chevron(open),
                h(FolderIcon),
                h('span', { className: 'dsh-cp-label' }, group.title)),
                h('button', {
                  type: 'button',
                  className: 'dsh-cp-plus',
                  'aria-label': t('newSession') + ', ' + group.title,
                  title: t('newSession'),
                  disabled: busy,
                  onClick: () => settle(() => props.createAside(group.workspaceId), t('failed')),
                }, h(PlusIcon))),
              open ? h('ul', { className: 'dsh-cp-nested' },
                group.sessions.map(row => h('li', { key: row.id }, sessionButton(h, row, currentId, () => settle(() => props.openAside(row.id), t('failed'))))),
              ) : null)
          }),
          model.ungrouped.length > 0 ? h('li', { key: 'ungrouped' },
            h('div', { className: 'dsh-cp-head' },
              h('div', { className: 'dsh-cp-workspace' },
                h('span', { className: 'dsh-cp-label' }, t('ungrouped')))),
            h('ul', { className: 'dsh-cp-nested' },
              model.ungrouped.map(row => h('li', { key: row.id }, sessionButton(h, row, currentId, () => settle(() => props.openAside(row.id), t('failed'))))))
          ) : null,
          workspaceCount === 0 && model.ungrouped.length === 0 && !filtering
            ? h('li', { key: 'empty' }, h('p', { className: 'dsh-cp-empty' }, t('empty')))
            : null,
          model.groups.length === 0 && model.ungrouped.length === 0 && filtering
            ? h('li', { key: 'none' }, h('p', { className: 'dsh-cp-empty' }, t('noMatches')))
            : null,
        ) : null)
    }

    return {
      inject: ['slots', 'locale', 'sidebarRightTabs', 'sidebarRight', 'uiWorkspace', 'sessions', 'workspaces'],
      apply(ctx) {
        ctx.effect(() => installCss(CSS), 'chat-picker: css')
        ctx.effect(() => ctx.locale.register(NS, { en, ru }), 'chat-picker: locale')
        const t = ctx.locale.bind(NS)
        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: ID,
          kind: KIND,
          title: () => t('title'),
          guide: [{
            id: 'open',
            order: 40,
            title: () => t('title'),
            description: () => t('description'),
            icon: ChatGuideIcon,
          }],
        }), 'chat-picker: type')
        const openAside = (sessionId) => {
          if (ctx.sidebarRight.mounted.getSnapshot() === undefined) return false
          ctx.sidebarRight.openResource(asideAddress(sessionId), {
            kind: 'subagentchat',
            destination: 'sidebar',
          })
          return true
        }
        ctx.effect(() => ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: ID,
          locale: NS,
          inject: () => ({
            openAside,
            createAside: workspaceId => ctx.sessions.create({ workspaceId }).then(openAside),
            addWorkspace: () => ctx.uiWorkspace.pickDirectory().then(directory => {
              if (directory == null || directory === '') return null
              return ctx.workspaces.create({ path: directory }).then(workspace => workspace.workspaceId)
            }),
          }),
        }, ChatPicker)), 'chat-picker: body')
      },
    }
  },
})

/**
 * @param {unknown} sessions
 */
/** Address of a root Session opened as a chat beside the current one. */
function asideAddress(sessionId) {
  return 'dsh-resource://subagentchat/session/' + encodeURIComponent(sessionId)
}

function mainSessionId(sessions) {
  const byId = sessions && sessions.byId
  if (!byId) return undefined
  for (const row of Object.values(byId)) {
    const count = row && row.retainedBy && row.retainedBy.mainView
    if (count > 0) return row.id
  }
  return undefined
}

/**
 * @param {string} id
 * @param {Record<string, { origin?: string, blank?: boolean }>} byId
 * @param {Set<string>} archived
 */
function listedSession(id, byId, archived) {
  if (archived.has(id)) return false
  const row = byId[id]
  if (!row || row.origin === 'subagent' || row.blank === true) return false
  return true
}

/**
 * @param {{ title?: string, displayTitle?: string, id: string }} row
 */
function sessionLabel(row) {
  return row.displayTitle || row.title || row.id
}

/**
 * @param {string} path
 */
function pathTail(path) {
  const parts = String(path || '').split(/[/\\]/).filter(Boolean)
  return parts.length > 0 ? parts[parts.length - 1] : ''
}

/**
 * @param {{ title?: string, path?: string, workspaceId: string }} workspace
 */
function workspaceTitle(workspace) {
  const title = String(workspace.title || '').trim()
  return title || pathTail(workspace.path) || workspace.workspaceId
}

/**
 * @param {{ items?: readonly { workspaceId: string, title?: string, path?: string, sessionIds?: readonly string[] }[], archivedSessionIds?: readonly string[], phase?: string, state?: string }} workspaces
 * @param {{ ids?: readonly string[], byId?: Record<string, { id: string, displayTitle?: string, title?: string, origin?: string, blank?: boolean, running?: boolean }> }} sessions
 * @param {string} query
 */
function buildModel(workspaces, sessions, query) {
  const byId = (sessions && sessions.byId) || {}
  const archived = new Set((workspaces && workspaces.archivedSessionIds) || [])
  const needle = query.trim().toLocaleLowerCase()
  const accounted = new Set()
  const groups = []
  for (const workspace of (workspaces && workspaces.items) || []) {
    const title = workspaceTitle(workspace)
    const memberIds = workspace.sessionIds || []
    for (const id of memberIds) accounted.add(id)
    const rows = []
    for (const id of memberIds) {
      if (!listedSession(id, byId, archived)) continue
      const row = byId[id]
      rows.push({ id, label: sessionLabel(row), running: row.running === true })
    }
    const workspaceMatch = needle === '' || title.toLocaleLowerCase().includes(needle)
    const matched = workspaceMatch
      ? rows
      : rows.filter(row => row.label.toLocaleLowerCase().includes(needle))
    if (!workspaceMatch && matched.length === 0) continue
    groups.push({
      id: workspace.workspaceId,
      workspaceId: workspace.workspaceId,
      title,
      sessions: matched,
    })
  }
  const ungrouped = []
  for (const id of (sessions && sessions.ids) || []) {
    if (accounted.has(id) || !listedSession(id, byId, archived)) continue
    const row = byId[id]
    const label = sessionLabel(row)
    if (needle !== '' && !label.toLocaleLowerCase().includes(needle)) continue
    ungrouped.push({ id, label, running: row.running === true })
  }
  return { groups, ungrouped }
}

/** @param {string} css */
function installCss(css) {
  const tag = document.createElement('style')
  tag.dataset.pluginCss = ID
  tag.textContent = css
  document.head.appendChild(tag)
  return () => { tag.remove() }
}

function sessionButton(h, row, currentId, onClick) {
  return h('button', {
    type: 'button',
    className: 'dsh-cp-row dsh-cp-child',
    'aria-current': row.id === currentId ? 'true' : undefined,
    onClick,
  },
  h('span', { className: 'dsh-cp-status' }, h('span', {
    className: 'dsh-cp-dot',
    'data-running': row.running ? 'true' : 'false',
  })),
  h('span', { className: 'dsh-cp-label' }, row.label))
}
})()
