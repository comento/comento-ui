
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M2.5 7.5C2.22386 7.5 2 7.72386 2 8C2 8.27614 2.22386 8.5 2.5 8.5H12.2929L9.14645 11.6464C8.95118 11.8417 8.95118 12.1583 9.14645 12.3536C9.34171 12.5488 9.65829 12.5488 9.85355 12.3536L13.8536 8.35355C14.0488 8.15829 14.0488 7.84171 13.8536 7.64645L9.85355 3.64645C9.65829 3.45118 9.34171 3.45118 9.14645 3.64645C8.95118 3.84171 8.95118 4.15829 9.14645 4.35355L12.2929 7.5H2.5Z"}})])
          )
        }
      }
    