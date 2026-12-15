/**
 * core 번들(앱 번들러용)을 두 덩어리로 나누는 목록을 만든다.
 * - core-index.js: 앱 첫 화면(레이아웃·헤더·주요 목록 페이지)에서 쓰는 컴포넌트. 앱 시작 때 등록한다
 * - rest-index.js: 그 밖의 컴포넌트. dist/rest.js 로 따로 빌드해, 앱이 처음 쓸 때 받는다
 * - rest-names.js: rest 컴포넌트의 등록 이름(core 가 지연 로더를 미리 등록하는 데 쓴다)
 * 전체 번들(main.js)은 이 목록과 상관없이 components/index.js 로 모두 등록한다.
 */
const fs = require('fs');
const path = require('path');

// comento-nuxt 레이아웃·@comento/common-components 헤더·푸터, /job-questions·/community/lounge·/class/pt 에서
// 렌더링되는 컴포넌트(2026-12-15 확인). 이 목록 밖의 컴포넌트는 첫 사용 때 rest 번들을 받는다.
const CORE_COMPONENT_NAMES = [
	'AlarmList',
	'AlarmListItem',
	'Alert',
	'AlertModal',
	'Avatar',
	'Badge',
	'BasicModal',
	'BottomDrawer',
	'Box',
	'Button',
	'Chip',
	'Divider',
	'Dropdown',
	'EduCard',
	'EmptyBox',
	'FullscreenModal',
	'Header',
	'Icon',
	'IconButton',
	'IconRating',
	'List',
	'ListItem',
	'Logo',
	'Modal',
	'NarrowButton',
	'NewCol',
	'NewGrid',
	'NewRow',
	'Popover',
	'RatingGroup',
	'SearchInput',
	'SearchTopBar',
	'Select',
	'SideDrawer',
	'SubHeader',
	'Swiper',
	'Tabs',
	'TextRating',
	'Toast',
	'TopBar',
	'Typography',
	'WithFormModal',
];

const componentsDir = path.resolve(__dirname, '../src/components');
const indexSource = fs.readFileSync(path.join(componentsDir, 'index.js'), 'utf8');
const entries = [...indexSource.matchAll(/^import (\w+) from '\.\/([^']+)';$/gm)].map(([, variable, file]) => {
	const sfc = fs.readFileSync(path.join(componentsDir, file), 'utf8');
	const name = (sfc.match(/^\tname: '([^']+)'/m) || [])[1];
	if (!name) {
		throw new Error(`${file} 에서 컴포넌트 name 을 찾지 못했다`);
	}
	return { variable, file, name };
});

const unknown = CORE_COMPONENT_NAMES.filter(name => !entries.some(entry => entry.name === name));
if (unknown.length > 0) {
	throw new Error(`CORE_COMPONENT_NAMES 에 없는 컴포넌트가 있다: ${unknown.join(', ')}`);
}

const core = entries.filter(entry => CORE_COMPONENT_NAMES.includes(entry.name));
const rest = entries.filter(entry => !CORE_COMPONENT_NAMES.includes(entry.name));
const header = '// scripts/generate-split-index.js 가 만든 파일이다. 직접 고치지 않는다.\n';
const imports = list => list.map(({ variable, file }) => `import ${variable} from './${file}';`).join('\n');

fs.writeFileSync(
	path.join(componentsDir, 'core-index.js'),
	`${header}${imports(core)}\n\nexport {\n${core.map(({ variable }) => `\t${variable},`).join('\n')}\n};\n`,
);
fs.writeFileSync(
	path.join(componentsDir, 'rest-index.js'),
	`${header}${imports(rest)}\n\nexport default {\n${rest
		.map(({ variable, name }) => (name === variable ? `\t${name},` : `\t${name}: ${variable},`))
		.join('\n')}\n};\n`,
);
fs.writeFileSync(
	path.join(componentsDir, 'rest-names.js'),
	`${header}export default [\n${rest.map(({ name }) => `\t'${name}',`).join('\n')}\n];\n`,
);
console.log(`core ${core.length}개, rest ${rest.length}개`);
