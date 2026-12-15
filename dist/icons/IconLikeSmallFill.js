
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
              attrs: Object.assign({"width":"16","height":"16","viewBox":"0 0 16 16","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"d":"M5.27273 2.5C3.46525 2.5 2 3.97746 2 5.8C2 9.5 8 13.5 8 13.5C8 13.5 14 9.5 14 5.8C14 3.97746 12.5348 2.5 10.7273 2.5C9.58892 2.5 8.58632 3.08603 8 3.97522C7.41368 3.08603 6.41108 2.5 5.27273 2.5Z"}})])
          )
        }
      }
    