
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
            children.concat([_c('path',{attrs:{"d":"M2 9.90428V2.09472C2 1.76627 2.29848 1.5 2.66667 1.5H9.33333C9.70152 1.5 10 1.76627 10 2.09472V9.90428C10 10.3793 9.40657 10.6626 8.96353 10.3991L6.3698 8.85657C6.14587 8.72339 5.85413 8.72339 5.6302 8.85657L3.03647 10.3991C2.59343 10.6626 2 10.3793 2 9.90428Z"}})])
          )
        }
      }
    