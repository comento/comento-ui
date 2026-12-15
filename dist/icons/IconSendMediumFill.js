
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M16.5406 9.40112C17.1538 9.68912 17.1538 10.5614 16.5406 10.8494L4.14369 16.6714C3.46463 16.9903 2.75961 16.2832 3.08049 15.6051L5.28112 10.9544H8.75906C9.20089 10.9544 9.55906 10.5962 9.55906 10.1544V10.1326C9.55906 9.69078 9.20089 9.3326 8.75906 9.3326H5.29839L3.08049 4.64539C2.75961 3.96726 3.46463 3.26019 4.14369 3.5791L16.5406 9.40112Z"}})])
          )
        }
      }
    