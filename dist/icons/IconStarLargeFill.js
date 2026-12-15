
      export default {
        functional: true,
        render(_h, _vm) {
          const { _c, _v, data, children = [] } = _vm;

          const {
            class: classNames,
            staticClass,
            style,
            staticStyle,
            attrs = {},
            ...rest
          } = data;

          return _c(
            'svg',
            {
              class: [classNames,staticClass],
              style: [style,staticStyle],
              attrs: Object.assign({"width":"24","height":"24","viewBox":"0 0 24 24","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"d":"M11.0995 2.86542C11.4633 2.11175 12.5367 2.11175 12.9006 2.86542L15.5 8.24999L21.3487 8.98108C22.1954 9.08692 22.5291 10.1365 21.8989 10.7118L17.75 14.5L18.6686 20.5627C18.7975 21.4135 17.863 22.019 17.1391 21.5537L12 18.25L6.86088 21.5537C6.13703 22.019 5.2025 21.4135 5.33141 20.5627L6.25 14.5L2.10108 10.7118C1.4709 10.1365 1.80456 9.08692 2.65131 8.98108L8.5 8.24999L11.0995 2.86542Z"}})])
          )
        }
      }
    