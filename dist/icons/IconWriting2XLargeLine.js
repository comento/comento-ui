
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
              attrs: Object.assign({"width":"36","height":"36","viewBox":"0 0 36 36","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M24.5 8.53553L10.3579 22.6777L9.76861 26.8025L13.8934 26.2132L28.0355 12.0711L24.5 8.53553ZM25.9142 6.41421C25.1332 5.63317 23.8668 5.63317 23.0858 6.41421L8.47225 21.0278C8.16625 21.3337 7.96776 21.7307 7.90656 22.1591L7.19945 27.1089C7.01089 28.4288 8.14226 29.5602 9.4622 29.3716L14.4119 28.6645C14.8403 28.6033 15.2373 28.4048 15.5433 28.0988L30.1569 13.4853C30.9379 12.7042 30.9379 11.4379 30.1569 10.6569L25.9142 6.41421Z"}})])
          )
        }
      }
    