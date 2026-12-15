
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
            children.concat([_c('rect',{attrs:{"x":"1","y":"3.50003","width":"11","height":"9","rx":"1"}}),_c('path',{attrs:{"d":"M11 5.81253L14.3441 4.71524C14.6674 4.60915 15 4.85003 15 5.19032V10.8097C15 11.15 14.6674 11.3909 14.3441 11.2848L11 10.1875V5.81253Z"}})])
          )
        }
      }
    