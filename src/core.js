import * as components from './components';
import { registerIcons } from './components/icon/icon-registry';
import './mixins';
import './directives';
import './assets/style/base/global.scss';
import './assets/style/quill/quill.scss';

export { V_TOOLTIP_OPTIONS } from './plugins/v-tooltip-options';

/**
 * 아이콘·datepicker·v-tooltip 을 뺀 core 번들. 앱은 dist/lazy.js 로 쓴다.
 * lazy.js 가 아이콘 지연 로더(dist/icons)를 넘기고, CuiVendorDatePicker·VPopover 를 필요할 때 받도록 등록한다.
 */
const ComponentLibrary = {
	install(Vue, { icons = {} } = {}) {
		registerIcons(icons);
		for (const componentName in components) {
			const component = components[componentName];

			Vue.component(`C${component.name}`, component);
		}
	},
};

export default ComponentLibrary;
