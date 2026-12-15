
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
            children.concat([_c('path',{attrs:{"d":"M3.5 3.5C3.5 2.94772 3.94772 2.5 4.5 2.5H15.5C16.0523 2.5 16.5 2.94772 16.5 3.5V17.0757C16.5 17.473 16.0589 17.7116 15.7264 17.4942L10.5472 14.1078C10.2148 13.8904 9.7852 13.8904 9.45275 14.1078L4.27362 17.4942C3.94107 17.7116 3.5 17.473 3.5 17.0757V3.5Z"}})])
          )
        }
      }
    