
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M3.33333 8.79303L4.8906 7.8669C5.5624 7.46736 6.4376 7.46736 7.1094 7.8669L8.66667 8.79304V2.68944H3.33333V8.79303ZM2 2.09472V9.90428C2 10.3793 2.59343 10.6626 3.03647 10.3991L5.6302 8.85657C5.85413 8.72339 6.14587 8.72339 6.3698 8.85657L8.96353 10.3991C9.40657 10.6626 10 10.3793 10 9.90428V2.09472C10 1.76627 9.70152 1.5 9.33333 1.5H2.66667C2.29848 1.5 2 1.76627 2 2.09472Z"}})])
          )
        }
      }
    