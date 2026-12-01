import '@uninterface/backend/style.css'
import { h, ref } from 'vue'
import { ElConfigProvider, ElLink } from 'element-plus'
import { UiCard, UiLink } from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'

const unstyled = ref(false)
const app = createUiApplication({
  render: () =>
    h(ElConfigProvider, { link: { type: 'warning' } }, () => [
      h(
        'button',
        { type: 'button', onClick: () => (unstyled.value = !unstyled.value) },
        'Switch presentation',
      ),
      h('p', [
        'See the ',
        h(UiLink, { href: '#summary' }, () => h('em', 'Inline summary')),
        ' for details.',
      ]),
      h(
        UiLink,
        {
          id: 'record-link',
          color: 'primary',
          href: '#record',
          presentation: unstyled.value ? 'unstyled' : undefined,
        },
        {
          default: () => h(UiCard, { id: 'record-card' }, () => 'Open record'),
          icon: () =>
            h('span', { id: 'record-icon', 'aria-hidden': 'true' }, '→'),
        },
      ),
      h(
        ElLink,
        { href: '#summary', underline: 'hover' },
        () => 'Native summary',
      ),
      h('h2', { id: 'summary' }, 'Summary'),
      h('h2', { id: 'record' }, 'Record details'),
    ]),
})
const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
