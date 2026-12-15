/**
 * dist/icons 에 아이콘마다 ES 모듈 하나와 지연 로더 목록(index.js)을 만든다.
 * 앱 번들러(webpack)가 이 파일들을 아이콘별로 나눠, 화면에 쓰인 아이콘만 받게 하려는 것이다.
 * 각 모듈은 vue-svg-loader 와 같은 변환(svg-to-vue, svgo 없음)을 거친 함수형 컴포넌트다.
 */
const fs = require('fs');
const path = require('path');
const svgToVue = require('svg-to-vue');

const ROOT = path.resolve(__dirname, '..');
const STATIC_ICONS_PATH = path.join(ROOT, 'src/components/icon/static-icons.js');
const OUTPUT_DIR = path.join(ROOT, 'dist/icons');
const ICON_IMPORT = /^import (\w+) from '@\/(.+\.svg)\?inline';$/gm;

async function main() {
	const source = fs.readFileSync(STATIC_ICONS_PATH, 'utf8');
	const icons = [...source.matchAll(ICON_IMPORT)].map(([, name, file]) => ({ name, file }));
	if (icons.length === 0) {
		throw new Error(`아이콘 import 를 찾지 못했습니다: ${STATIC_ICONS_PATH}`);
	}

	fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
	fs.mkdirSync(OUTPUT_DIR, { recursive: true });

	for (const { name, file } of icons) {
		const svg = fs.readFileSync(path.join(ROOT, 'src', file), 'utf8');
		const component = await svgToVue(svg, { svgoConfig: false });
		const esModule = component.replace('module.exports =', 'export default');
		fs.writeFileSync(path.join(OUTPUT_DIR, `${name}.js`), esModule);
	}

	const loaders = icons.map(({ name }) => `\t${name}: () => import('./${name}.js'),`).join('\n');
	fs.writeFileSync(path.join(OUTPUT_DIR, 'index.js'), `export default {\n${loaders}\n};\n`);

	console.log(`아이콘 모듈 ${icons.length}개를 만들었습니다: ${OUTPUT_DIR}`);
}

main().catch(error => {
	console.error(error);
	process.exit(1);
});
