import '@uninterface/backend/style.css'
import { ElIcon, ElInputNumber } from 'element-plus'
import { Minus, Plus } from '@element-plus/icons-vue'
import {
  createUiFieldControl,
  createUiNumberCodec,
  UiField,
  UiNumberInput,
  UiStrategy,
  uiControlSize,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { h } from 'vue'

const options = new URLSearchParams(location.search)
const size = options.get('size')
const mode = options.get('mode') === 'dark' ? 'dark' : 'light'
const level = size === 'small' ? -1 : size === 'large' ? 1 : 0
const max = options.has('atMax') ? 2 : 3
const codec = createUiNumberCodec({ locale: 'en-US', min: 1, max })
const fields = {
  stack: createUiFieldControl(2, codec),
  split: createUiFieldControl(2, codec),
}
const app = createUiApplication(
  {
    render: () =>
      h(
        'main',
        { style: { inlineSize: '220px' } },
        h(UiStrategy, { use: uiControlSize(level) }, () =>
          (['stack', 'split'] as const).map((variant) =>
            h('section', { 'data-testid': variant }, [
              h(UiField, { field: fields[variant], label: 'Quantity' }, () =>
                h(UiNumberInput, { variant }),
              ),
              h('div', { 'data-testid': 'native' }, [
                h(
                  ElInputNumber,
                  {
                    modelValue: 2,
                    min: 1,
                    max,
                    size:
                      size === 'small' || size === 'large' ? size : 'default',
                    style: { inlineSize: '100%' },
                    controlsPosition: variant === 'stack' ? 'right' : '',
                  },
                  variant === 'stack'
                    ? {
                        'increase-icon': () => h(ElIcon, () => h(Plus)),
                        'decrease-icon': () => h(ElIcon, () => h(Minus)),
                      }
                    : undefined,
                ),
              ]),
            ]),
          ),
        ),
      ),
  },
  { colorMode: { document, preference: mode } },
)
const host = document.body.appendChild(document.createElement('div'))
void app.ui.ready.then(() => app.mount(host))
