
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M21.5 5.44665H6.5V21.5509L11.9923 18.1437C13.218 17.3833 14.782 17.3833 16.0077 18.1437L21.5 21.5509V5.44665ZM6.5 3C5.11929 3 4 4.0954 4 5.44665V23.7747C4 24.739 5.08698 25.3242 5.91923 24.8079L13.3308 20.2101C13.7393 19.9567 14.2607 19.9567 14.6692 20.2101L22.0808 24.8079C22.913 25.3242 24 24.739 24 23.7747V5.44665C24 4.0954 22.8807 3 21.5 3H6.5Z"}})])
          )
        }
      }
    