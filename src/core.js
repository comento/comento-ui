import * as components from './components/core-index';
import { registerIcons } from './components/icon/icon-registry';
import REST_COMPONENT_NAMES from './components/rest-names';
import './mixins';
import './directives';
import './assets/style/base/global.scss';
import './assets/style/quill/quill.scss';

export { V_TOOLTIP_OPTIONS } from './plugins/v-tooltip-options';

/**
 * 아이콘·datepicker·v-tooltip·자주 안 쓰는 컴포넌트(rest)를 뺀 core 번들. 앱은 dist/lazy.js 로 쓴다.
 * lazy.js 가 아이콘 지연 로더(dist/icons)와 rest 번들 로더(dist/rest.js)를 넘긴다.
 * rest 컴포넌트는 처음 렌더링될 때 rest 번들을 받는다(scripts/generate-split-index.js).
 */
const ComponentLibrary = {
	install(Vue, { icons = {}, loadRestComponents } = {}) {
		registerIcons(icons);
		for (const componentName in components) {
			const component = components[componentName];

			Vue.component(`C${component.name}`, component);
		}
		if (loadRestComponents) {
			REST_COMPONENT_NAMES.forEach(name => {
				Vue.component(`C${name}`, () => loadRestComponents().then(module => module.default[name]));
			});
		}
	},
};

export default ComponentLibrary;
