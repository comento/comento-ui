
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
              attrs: Object.assign({"width":"16","height":"16","viewBox":"0 0 16 16","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M10.7838 8.41131C11.0721 8.2285 11.0721 7.7715 10.7838 7.5887L3.64865 3.06434C3.36036 2.88154 3 3.11004 3 3.47564V12.5244C3 12.89 3.36036 13.1185 3.64865 12.9357L10.7838 8.41131ZM13 3.41667C13 3.18655 12.7761 3 12.5 3C12.2239 3 12 3.18655 12 3.41667V12.5833C12 12.8135 12.2239 13 12.5 13C12.7761 13 13 12.8135 13 12.5833V3.41667Z"}})])
          )
        }
      }
    