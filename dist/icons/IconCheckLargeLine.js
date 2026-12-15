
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M20.2071 6.29289C20.5976 6.68342 20.5976 7.31658 20.2071 7.70711L10.2071 17.7071C9.81658 18.0976 9.18342 18.0976 8.79289 17.7071L3.29289 12.2071C2.90237 11.8166 2.90237 11.1834 3.29289 10.7929C3.68342 10.4024 4.31658 10.4024 4.70711 10.7929L9.5 15.5858L18.7929 6.29289C19.1834 5.90237 19.8166 5.90237 20.2071 6.29289Z"}})])
          )
        }
      }
    