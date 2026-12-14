// Icon 이 이름으로 찾는 아이콘 컴포넌트 목록.
// 전체 번들(main.js)은 정적 아이콘을, core 번들(core.js)은 dist/icons 의 지연 로더를 등록한다.
export const iconComponents = {};

export function registerIcons(icons) {
	Object.assign(iconComponents, icons);
}
