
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
              attrs: Object.assign({"width":"14","height":"28","viewBox":"0 0 14 28","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M12.7071 13.2929C13.0976 13.6834 13.0976 14.3166 12.7071 14.7071L5.20711 22.2071C4.81658 22.5976 4.18342 22.5976 3.79289 22.2071C3.40237 21.8166 3.40237 21.1834 3.79289 20.7929L10.5858 14L3.79289 7.20711C3.40237 6.81658 3.40237 6.18342 3.79289 5.79289C4.18342 5.40237 4.81658 5.40237 5.20711 5.79289L12.7071 13.2929Z"}})])
          )
        }
      }
    