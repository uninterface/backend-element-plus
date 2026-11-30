import '@uninterface/backend/style.css'
import { ElConfigProvider, ElForm } from 'element-plus'
import {
  UiBadge,
  UiField,
  UiStrategy,
  UiTextInput,
  createUiFieldControl,
  uiControlSize,
  uiControlSizeQuery,
  type UiControlSize,
} from '@uninterface/uninterface'
import { createUiApplication } from '@uninterface/uninterface/setup'
import { h, ref } from 'vue'

const options = new URLSearchParams(location.search)
const configured = options.get('size')
const size =
  configured === 'small' || configured === 'large' ? configured : 'default'
const formSize = options.get('formSize') === 'large' ? 'large' : 'small'
const fieldSize = uiControlSize(formSize === 'small' ? 2 : -2, {
  scope: { targets: ['field'] },
})
const fieldStrategyActive = ref(false)
const step = ref<UiControlSize>()
const field = createUiFieldControl('')
const badge = (id: string, callerSize?: string) =>
  h(
    UiBadge,
    {
      color: 'warning',
      variant: 'soft',
      'data-testid': id,
      ...(callerSize === undefined ? {} : { 'data-badge-size': callerSize }),
    },
    () => 'Waiting',
  )
const fieldWithBadge = (id: string) =>
  h(UiField, { field, label: 'Record name' }, () => [
    h(UiTextInput),
    h(UiStrategy, { block: uiControlSizeQuery }, () => badge(id)),
  ])

const host = document.body.appendChild(document.createElement('main'))
const app = createUiApplication({
  render: () =>
    h(ElConfigProvider, { size }, () => [
      h(
        UiStrategy,
        { use: step.value === undefined ? [] : uiControlSize(step.value) },
        () => [badge('reference'), badge('authored', 'small')],
      ),
      h(
        'button',
        { type: 'button', onClick: () => (step.value = 2) },
        'Use large',
      ),
      h(
        'button',
        { type: 'button', onClick: () => (step.value = undefined) },
        'Use configured size',
      ),
      fieldWithBadge('ordinary-field'),
      h(
        UiStrategy,
        {
          use: uiControlSize(size === 'small' ? 2 : -2, {
            scope: { targets: ['field'] },
          }),
        },
        () => fieldWithBadge('strategy-sized-field'),
      ),
      h(UiStrategy, { use: uiControlSize(0) }, () => badge('explicit-zero')),
      h(
        'button',
        {
          type: 'button',
          onClick: () =>
            (fieldStrategyActive.value = !fieldStrategyActive.value),
        },
        'Toggle field size strategy',
      ),
      h(ElForm, { size: formSize, 'data-testid': 'native-form' }, () =>
        h(UiStrategy, { use: fieldStrategyActive.value ? fieldSize : [] }, () =>
          fieldWithBadge('native-form-badge'),
        ),
      ),
    ]),
})
void app.ui.ready.then(() => app.mount(host))
