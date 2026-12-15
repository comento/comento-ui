// core 번들에 없는 컴포넌트(rest). 등록 이름 → 컴포넌트. dist/rest.js 가 이 번들과 CSS 를 함께 내보낸다.
// 전역 mixin·directive 는 core 가 등록하므로 여기서는 가져오지 않는다.
export { default } from './components/rest-index';
