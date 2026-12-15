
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
            children.concat([_c('path',{attrs:{"d":"M4 5C4 3.89543 4.89543 3 6 3H18C19.1046 3 20 3.89543 20 5V19.9821C20 20.7704 19.1304 21.2488 18.4646 20.8267L12.5354 17.0683C12.2085 16.8611 11.7915 16.8611 11.4646 17.0683L5.53538 20.8267C4.86958 21.2488 4 20.7704 4 19.9821V5Z"}})])
          )
        }
      }
    