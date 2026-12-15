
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
              attrs: Object.assign({"width":"8","height":"16","viewBox":"0 0 8 16","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M7.35355 7.64645C7.54882 7.84171 7.54882 8.15829 7.35355 8.35355L3.35355 12.3536C3.15829 12.5488 2.84171 12.5488 2.64645 12.3536C2.45118 12.1583 2.45118 11.8417 2.64645 11.6464L6.29289 8L2.64645 4.35355C2.45118 4.15829 2.45118 3.84171 2.64645 3.64645C2.84171 3.45118 3.15829 3.45118 3.35355 3.64645L7.35355 7.64645Z"}})])
          )
        }
      }
    