// url=FIGMA_KIT_URL?node-id=90-125
// source=https://github.com/home-assistant/frontend/blob/dev/src/components/item/ha-list-item-base.ts
// component=ha-list-item-button
import figma from 'figma'
const instance = figma.selectedInstance
const headline = instance.getString('Primary text')
const supporting = instance.getEnum('Lines', { 'One line': '', 'Two lines': instance.getString('Secondary text') })
const graphic = instance.getEnum('Graphic', { None: false, Icon: true, Avatar: true })
const meta = instance.getBoolean('Meta')
// Selected rows are options in a listbox; Focus is an interaction state, not an attribute
const tag = instance.getEnum('State', { Default: 'ha-list-item-button', Selected: 'ha-list-item-option', Focus: 'ha-list-item-button', Disabled: 'ha-list-item-button' })
const stateAttr = instance.getEnum('State', {"Default": "", "Selected": " selected", "Focus": "", "Disabled": " disabled"})

export default {
  example: figma.html`<${tag} headline="${headline}"${supporting ? ` supporting-text="${supporting}"` : ''}${stateAttr}>${graphic ? figma.html`<ha-svg-icon slot="start" .path=${'${mdiWifi}'}></ha-svg-icon>` : ''}${meta ? figma.html`<ha-svg-icon slot="end" .path=${'${mdiChevronRight}'}></ha-svg-icon>` : ''}</${tag}>`,
  id: 'ha-list-item-button',
  metadata: { nestable: true },
}
