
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
            children.concat([_c('path',{attrs:{"d":"M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"}}),_c('path',{attrs:{"d":"M5.78119 15.3282C7.16738 13.2489 9.50102 12 12 12C14.499 12 16.8326 13.2489 18.2188 15.3282L18.3739 15.5609C19.9239 17.8858 18.2572 21 15.463 21H8.53701C5.74277 21 4.07611 17.8858 5.62608 15.5609L5.78119 15.3282Z"}})])
          )
        }
      }
    