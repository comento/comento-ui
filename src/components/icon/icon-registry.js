// Icon 이 이름으로 찾는 아이콘 컴포넌트 목록.
// 전체 번들(main.js)은 정적 아이콘을, core 번들(core.js)은 dist/icons 의 지연 로더를 등록한다.
// core 와 rest 번들은 따로 빌드되어 이 모듈을 각자 가지므로, 같은 목록을 보도록 전역 객체에 둔다.
const REGISTRY_KEY = '__COMENTO_UI_ICON_COMPONENTS__';
const root = typeof globalThis !== 'undefined' ? globalThis : window;

export const iconComponents = root[REGISTRY_KEY] || (root[REGISTRY_KEY] = {});

export function registerIcons(icons) {
	Object.assign(iconComponents, icons);
}
