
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M9.99767 9.5C12.0675 9.5 13.7454 7.82107 13.7454 5.75C13.7454 3.67893 12.0675 2 9.99767 2C7.92787 2 6.24996 3.67893 6.24996 5.75C6.24996 7.82107 7.92787 9.5 9.99767 9.5ZM9.99767 3.5C11.2382 3.5 12.2454 4.5065 12.2454 5.75C12.2454 6.9935 11.2382 8 9.99767 8C8.75716 8 7.74996 6.9935 7.74996 5.75C7.74996 4.5065 8.75716 3.5 9.99767 3.5ZM15.7636 13.5676C13.0107 9.47633 6.98931 9.4771 4.23843 13.5697C2.96862 15.4589 4.3224 18 6.59865 18H13.4042C15.6813 18 17.0349 15.4569 15.7636 13.5676ZM14.5191 14.405C15.1202 15.2982 14.4799 16.5 13.4042 16.5H6.59865C5.52302 16.5 4.8833 15.2992 5.48334 14.4065C7.63985 11.1982 12.3607 11.1972 14.5191 14.405Z"}})])
          )
        }
      }
    