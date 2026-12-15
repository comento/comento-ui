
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14ZM8 15C11.866 15 15 11.866 15 8C15 4.13401 11.866 1 8 1C4.13401 1 1 4.13401 1 8C1 11.866 4.13401 15 8 15Z"}}),_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M10.3536 7.64645C10.5488 7.84171 10.5488 8.15829 10.3536 8.35355L7.35355 11.3536C7.15829 11.5488 6.84171 11.5488 6.64645 11.3536C6.45118 11.1583 6.45118 10.8417 6.64645 10.6464L9.29289 8L6.64645 5.35355C6.45118 5.15829 6.45118 4.84171 6.64645 4.64645C6.84171 4.45118 7.15829 4.45118 7.35355 4.64645L10.3536 7.64645Z"}})])
          )
        }
      }
    