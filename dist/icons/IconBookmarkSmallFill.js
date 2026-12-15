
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
            children.concat([_c('path',{attrs:{"d":"M3 3C3 2.44772 3.44772 2 4 2H12C12.5523 2 13 2.44772 13 3V13.4875C13 13.8874 12.5538 14.1255 12.2216 13.9028L8.55677 11.4464C8.21992 11.2206 7.78008 11.2206 7.44323 11.4464L3.77839 13.9028C3.44619 14.1255 3 13.8874 3 13.4875V3Z"}})])
          )
        }
      }
    