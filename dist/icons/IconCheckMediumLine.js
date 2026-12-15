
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
              attrs: Object.assign({"width":"20","height":"20","viewBox":"0 0 20 20","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M17.0303 6.03033C17.3232 5.73744 17.3232 5.26256 17.0303 4.96967C16.7374 4.67678 16.2626 4.67678 15.9697 4.96967L8.02865 12.9107L4.05748 8.49828C3.78038 8.19039 3.30617 8.16543 2.99828 8.44253C2.6904 8.71962 2.66544 9.19384 2.94254 9.50172L7.08999 14.11C7.56908 14.6423 8.39658 14.6641 8.90299 14.1577L17.0303 6.03033Z"}})])
          )
        }
      }
    