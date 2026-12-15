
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
            children.concat([_c('path',{attrs:{"d":"M6.59091 3C4.33156 3 2.5 4.90911 2.5 7.26411C2.5 11.2539 7.72304 15.5136 9.45178 16.8142C9.78101 17.0619 10.219 17.0619 10.5482 16.8142C12.277 15.5136 17.5 11.2539 17.5 7.26411C17.5 4.90911 15.6684 3 13.4091 3C11.9862 3 10.7329 3.75724 10 4.90621C9.2671 3.75724 8.01385 3 6.59091 3Z"}})])
          )
        }
      }
    