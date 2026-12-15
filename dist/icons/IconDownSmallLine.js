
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M8.5 2.5C8.5 2.22386 8.27614 2 8 2C7.72386 2 7.5 2.22386 7.5 2.5V12.2929L4.35355 9.14645C4.15829 8.95118 3.84171 8.95118 3.64645 9.14645C3.45118 9.34171 3.45118 9.65829 3.64645 9.85355L7.64645 13.8536C7.84171 14.0488 8.15829 14.0488 8.35355 13.8536L12.3536 9.85355C12.5488 9.65829 12.5488 9.34171 12.3536 9.14645C12.1583 8.95118 11.8417 8.95118 11.6464 9.14645L8.5 12.2929V2.5Z"}})])
          )
        }
      }
    