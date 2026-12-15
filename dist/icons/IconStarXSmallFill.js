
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
              attrs: Object.assign({"width":"12","height":"12","viewBox":"0 0 12 12","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"d":"M5.54691 1.47091C5.72645 1.08617 6.27354 1.08617 6.45309 1.47091L7.75 4.25L10.5381 4.42426C10.9837 4.45211 11.1722 5.00558 10.8362 5.29957L8.75 7.125L9.2941 10.1175C9.37232 10.5477 8.89959 10.864 8.53179 10.6276L6 9L3.46821 10.6276C3.10041 10.864 2.62768 10.5477 2.7059 10.1175L3.25 7.125L1.1638 5.29957C0.827808 5.00558 1.01628 4.45211 1.46186 4.42426L4.25 4.25L5.54691 1.47091Z"}})])
          )
        }
      }
    