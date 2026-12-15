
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M18 5H6V18.1643L10.3939 15.3791C11.3744 14.7575 12.6256 14.7575 13.6061 15.3791L18 18.1643V5ZM6 3C4.89543 3 4 3.89543 4 5V19.9821C4 20.7704 4.86958 21.2488 5.53538 20.8267L11.4646 17.0683C11.7915 16.8611 12.2085 16.8611 12.5354 17.0683L18.4646 20.8267C19.1304 21.2488 20 20.7704 20 19.9821V5C20 3.89543 19.1046 3 18 3H6Z"}})])
          )
        }
      }
    