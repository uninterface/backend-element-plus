import '@uninterface/backend/style.css'
import { UiContent } from '@uninterface/uninterface'
import { createApp, h } from 'vue'

const host = document.body.appendChild(document.createElement('main'))
createApp({
  render: () => [
    h(UiContent, { 'data-testid': 'ordinary' }, () => 'Ordinary content'),
    h(
      UiContent,
      { inset: 'spacious', 'data-testid': 'spacious' },
      () => 'Spacious content',
    ),
    h('div', { style: { height: '220px' } }, [
      h(
        UiContent,
        {
          inset: 'spacious',
          height: 'full',
          scroll: 'vertical',
          'aria-label': 'Spacious scroll region',
        },
        () => h('div', { style: { height: '400px' } }, 'Scrollable content'),
      ),
    ]),
  ],
}).mount(host)
