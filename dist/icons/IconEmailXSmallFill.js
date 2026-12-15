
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M2 3.625L5.40001 6.17501C5.75557 6.44167 6.24446 6.44167 6.60001 6.17501L10 3.62502V8.5C10 8.77614 9.77614 9 9.5 9H2.5C2.22386 9 2 8.77614 2 8.5V3.625ZM2.83334 3H9.16669L6.00001 5.37501L2.83334 3Z"}})])
          )
        }
      }
    