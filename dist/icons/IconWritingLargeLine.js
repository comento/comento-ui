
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M16 5.82843L6.90477 14.9237L6.61856 17.3312L9.02609 17.045L18.1213 7.94975L16 5.82843ZM16.7071 3.70711C16.3166 3.31658 15.6834 3.31658 15.2929 3.70711L5.24556 13.7544C5.08686 13.9131 4.98615 14.1206 4.95966 14.3435L4.48264 18.356C4.40625 18.9987 4.95109 19.5435 5.5937 19.4671L9.60625 18.9901C9.82912 18.9636 10.0366 18.8629 10.1953 18.7042L20.2426 8.65685C20.6332 8.26633 20.6332 7.63316 20.2426 7.24264L16.7071 3.70711Z"}})])
          )
        }
      }
    