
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
            children.concat([_c('path',{attrs:{"d":"M14.7634 25.5C16.894 22.7107 22.75 14.7034 22.75 10.75C22.75 5.91751 18.8325 2 14 2C9.16751 2 5.25 5.91751 5.25 10.75C5.25 14.7034 11.106 22.7107 13.2366 25.5C13.6252 26.0087 14.3748 26.0087 14.7634 25.5ZM14 14.75C12.067 14.75 10.5 13.183 10.5 11.25C10.5 9.317 12.067 7.75 14 7.75C15.933 7.75 17.5 9.317 17.5 11.25C17.5 13.183 15.933 14.75 14 14.75Z"}})])
          )
        }
      }
    