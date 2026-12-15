// core 번들(앱 번들러용)은 쓰는 앱(comento-nuxt)의 지원 브라우저에 맞춰 변환하고 폴리필을 넣지 않는다.
// 폴리필은 앱이 자기 대상 브라우저에 맞춰 넣는다(라이브러리 관례). 전체 번들(comento-ui.common/umd)은 기존 설정 그대로다.
const CORE_BUNDLE_OPTIONS = {
	useBuiltIns: false,
	targets: {
		browsers:
			'> 1%, last 2 versions, not dead, not ie > 0, not op_mini all, not kaios > 0, ios_saf >= 16, safari >= 16',
	},
	// 쓰는 앱이 webpack 4 라 이 문법은 대상 브라우저와 상관없이 변환한다(이 저장소 babel 버전의 플러그인 이름)
	include: [
		'proposal-optional-chaining',
		'proposal-nullish-coalescing-operator',
		'proposal-logical-assignment-operators',
		'proposal-numeric-separator',
	],
};

module.exports = {
	presets: [['@vue/cli-plugin-babel/preset', process.env.COMENTO_UI_NO_POLYFILL ? CORE_BUNDLE_OPTIONS : {}]],
};
