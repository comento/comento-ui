import Vue from 'vue';
import '@/plugins/v-tooltip'
import '@/mixins';
import '@/assets/style/base/global.scss';
import { registerStaticVendors } from '@/vendors';

// 컴포넌트가 이름으로 찾는 아이콘·datepicker 를 등록한다
registerStaticVendors(Vue);
import { addParameters } from '@storybook/vue';
import { MINIMAL_VIEWPORTS } from '@storybook/addon-viewport';

addParameters({ docs: { page: null } });

const customViewports = {
    'iphone X': {
        name: 'iphone X',
        styles: {
            width: '375px',
            height: '812px',
        },
        type: 'mobile'
    },
};

export const parameters = {
    viewport: {
        viewports: {
            ...MINIMAL_VIEWPORTS,
            ...customViewports
        }
    },
};
