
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
            children.concat([_c('path',{attrs:{"d":"M2 7C2 5.89543 2.89543 5 4 5H15C16.1046 5 17 5.89543 17 7V17C17 18.1046 16.1046 19 15 19H4C2.89543 19 2 18.1046 2 17V7Z"}}),_c('path',{attrs:{"d":"M17 9L20.6286 7.54855C21.2855 7.28581 22 7.76957 22 8.47703V15.523C22 16.2304 21.2855 16.7142 20.6286 16.4514L17 15V9Z"}})])
          )
        }
      }
    