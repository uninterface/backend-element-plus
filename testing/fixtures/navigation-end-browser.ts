import '@uninterface/backend/style.css'
import { h, ref } from 'vue'
import { createUiEntryControl, UiNavMenu } from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'

const entries = createUiEntryControl([
  {
    key: 'reports',
    label: 'Reports',
    description: 'Published reports',
    href: '#reports',
  },
])
const current = ref('')
const showEnd = ref(true)
const app = createUiApplication({
  render: () => [
    h(
      UiNavMenu,
      {
        control: entries,
        modelValue: current.value,
        presentation: 'vertical-tree',
        'aria-label': 'Navigation',
        onActivate: (key: string) => (current.value = key),
      },
      showEnd.value
        ? { end: () => (current.value ? [] : [h('span', '3 new')]) }
        : undefined,
    ),
    h('button', { onClick: () => (showEnd.value = false) }, 'Remove end slot'),
  ],
})
const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
