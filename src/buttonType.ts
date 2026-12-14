import type { UiThemeColor } from '@uninterface/uninterface'

export function buttonType(color: UiThemeColor) {
  switch (color) {
    case 'secondary':
      return 'info'
    case 'primary':
    case 'success':
    case 'danger':
    case 'warning':
    case 'info':
      return color
    default:
      throw new Error(`Unsupported Element Plus theme color: ${color}`)
  }
}
