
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
              attrs: Object.assign({"width":"6","height":"12","viewBox":"0 0 6 12","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M5.35355 5.64645C5.54882 5.84171 5.54882 6.15829 5.35355 6.35355L2.35355 9.35355C2.15829 9.54882 1.84171 9.54882 1.64645 9.35355C1.45118 9.15829 1.45118 8.84171 1.64645 8.64645L4.29289 6L1.64645 3.35355C1.45118 3.15829 1.45118 2.84171 1.64645 2.64645C1.84171 2.45118 2.15829 2.45118 2.35355 2.64645L5.35355 5.64645Z"}})])
          )
        }
      }
    