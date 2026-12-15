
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
              attrs: Object.assign({"width":"12","height":"12","viewBox":"0 0 12 12","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"d":"M4 2C2.61929 2 1.5 3.11929 1.5 4.5C1.5 8 6 10.5 6 10.5C6 10.5 10.5 8 10.5 4.5C10.5 3.11929 9.38071 2 8 2C7.1822 2 6.5 2.39267 6 2.99976C5.5 2.39267 4.8178 2 4 2Z"}})])
          )
        }
      }
    