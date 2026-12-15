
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
            children.concat([_c('path',{attrs:{"d":"M4 5.44665C4 4.0954 5.11929 3 6.5 3H21.5C22.8807 3 24 4.0954 24 5.44665V23.7747C24 24.739 22.913 25.3242 22.0808 24.8079L14.6692 20.2101C14.2607 19.9567 13.7393 19.9567 13.3308 20.2101L5.91923 24.8079C5.08698 25.3242 4 24.739 4 23.7747V5.44665Z"}})])
          )
        }
      }
    