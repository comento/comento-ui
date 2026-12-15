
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
            children.concat([_c('circle',{attrs:{"cx":"6","cy":"6","r":"0.75"}}),_c('circle',{attrs:{"cx":"6","cy":"6","r":"0.75","transform":"rotate(90 6 6)"}}),_c('circle',{attrs:{"cx":"8.75","cy":"6","r":"0.75","transform":"rotate(90 8.75 6)"}}),_c('circle',{attrs:{"cx":"3.25","cy":"6","r":"0.75","transform":"rotate(90 3.25 6)"}})])
          )
        }
      }
    