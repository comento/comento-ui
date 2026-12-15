// 앱 번들러가 rest 번들(JS·CSS)을 한 청크로 받게 하는 진입점. dist/ 에 그대로 복사된다(scripts/lazy.js 가 import 한다).
import './comento-ui-rest.css';

export { default } from './comento-ui-rest.common.js';
