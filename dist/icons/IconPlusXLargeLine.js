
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
              attrs: Object.assign({"width":"28","height":"28","viewBox":"0 0 28 28","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M13 4C13 3.44772 13.4477 3 14 3C14.5523 3 15 3.44772 15 4V13H24C24.5523 13 25 13.4477 25 14C25 14.5523 24.5523 15 24 15H15V24C15 24.5523 14.5523 25 14 25C13.4477 25 13 24.5523 13 24V15L4 15C3.44772 15 3 14.5523 3 14C3 13.4477 3.44772 13 4 13L13 13V4Z"}})])
          )
        }
      }
    