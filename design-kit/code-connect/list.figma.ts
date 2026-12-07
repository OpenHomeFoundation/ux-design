// url=FIGMA_KIT_URL?node-id=90-144
// source=https://github.com/home-assistant/frontend/blob/dev/src/components/list/ha-list-base.ts
// component=ha-list-base
import figma from 'figma'
const instance = figma.selectedInstance

export default {
  example: figma.html`<ha-list-base>
  <ha-list-item-button headline="Network"></ha-list-item-button>
  <ha-list-item-button headline="Storage"></ha-list-item-button>
</ha-list-base>`,
  id: 'ha-list-base',
  metadata: { nestable: true },
}
