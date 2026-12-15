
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
              attrs: Object.assign({"width":"10","height":"20","viewBox":"0 0 10 20","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M4.03033 4.46967C3.73744 4.17678 3.26256 4.17678 2.96967 4.46967C2.67678 4.76256 2.67678 5.23744 2.96967 5.53033L7.43934 10L2.96967 14.4697C2.67678 14.7626 2.67678 15.2374 2.96967 15.5303C3.26256 15.8232 3.73744 15.8232 4.03033 15.5303L9.03033 10.5303C9.32322 10.2374 9.32322 9.76256 9.03033 9.46967L4.03033 4.46967Z"}})])
          )
        }
      }
    