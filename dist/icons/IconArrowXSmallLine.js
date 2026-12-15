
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M5.64645 3.64645C5.84171 3.45118 6.15829 3.45118 6.35355 3.64645L9.85355 7.14645C10.0488 7.34171 10.0488 7.65829 9.85355 7.85355C9.65829 8.04882 9.34171 8.04882 9.14645 7.85355L6 4.70711L2.85355 7.85355C2.65829 8.04882 2.34171 8.04882 2.14645 7.85355C1.95118 7.65829 1.95118 7.34171 2.14645 7.14645L5.64645 3.64645Z"}})])
          )
        }
      }
    