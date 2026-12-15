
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
              attrs: Object.assign({"width":"36","height":"36","viewBox":"0 0 36 36","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M9.21758 29.1132L29.9541 19.2711C31.0153 18.7674 31.0153 17.2326 29.9541 16.7289L9.21758 6.88683C8.04558 6.33056 6.83312 7.57335 7.38917 8.76098L11 16.5H17C17.7617 16.5 18.25 17.2254 18.25 18.0001C18.25 18.7747 17.7617 19.5 17 19.5H11L7.38917 27.239C6.83312 28.4267 8.04557 29.6694 9.21758 29.1132Z"}})])
          )
        }
      }
    