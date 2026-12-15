import DatePicker from 'vue2-datepicker';
import 'vue2-datepicker/locale/ko';

import staticIcons from './components/icon/static-icons';
import { registerIcons } from './components/icon/icon-registry';

/**
 * 전체 번들(main.js)과 storybook 에서 쓰는 무거운 의존성을 바로 등록한다.
 * 앱에서 나눠 받을 때는 dist/lazy.js 가 같은 이름으로 지연 등록한다.
 * v-tooltip(v-popover)은 src/plugins/v-tooltip.js 가 등록한다.
 */
export function registerStaticVendors(Vue) {
	registerIcons(staticIcons);
	Vue.component('CuiVendorDatePicker', DatePicker);
}
