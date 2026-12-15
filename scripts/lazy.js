/**
 * 앱 번들러(webpack)에서 쓰는 comento-ui 진입점. dist/ 에 그대로 복사된다.
 * core 번들에 없는 아이콘·vue2-datepicker·v-tooltip·자주 안 쓰는 컴포넌트(rest)를 앱 번들러가 따로 나눠, 필요할 때 받게 한다.
 * 사용: import ComentoUI from 'comento-ui/dist/lazy'; Vue.use(ComentoUI);
 */
import ComentoUICore, { V_TOOLTIP_OPTIONS } from './comento-ui-core.common.js';
import './comento-ui-core.css';
import icons from './icons/index.js';

const loadDatePicker = () =>
	Promise.all([import('vue2-datepicker'), import('vue2-datepicker/locale/ko')]).then(([module]) => module.default);

export default {
	install(Vue) {
		Vue.use(ComentoUICore, { icons, loadRestComponents: () => import('./rest.js') });
		Vue.component('CuiVendorDatePicker', loadDatePicker);
		// c-tooltip·c-popover 가 쓰는 v-popover. 처음 받을 때 v-tooltip 을 설치해 설정을 적용한다
		Vue.component('VPopover', () =>
			import('v-tooltip').then(module => {
				Vue.use(module.default, V_TOOLTIP_OPTIONS);
				return module.VPopover;
			}),
		);
	},
};
