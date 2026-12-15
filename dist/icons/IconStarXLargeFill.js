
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
            children.concat([_c('path',{attrs:{"d":"M13.0952 2.42274C13.4555 1.65714 14.5445 1.65714 14.9048 2.42274L18 9L25.0826 9.76985C25.9246 9.86137 26.2787 10.8928 25.6704 11.4822L20.75 16.25L21.9098 23.7889C22.0413 24.6433 21.0999 25.2507 20.3756 24.7788L14 20.625L7.62443 24.7788C6.90011 25.2507 5.95872 24.6433 6.09017 23.7889L7.25 16.25L2.32957 11.4821C1.72132 10.8928 2.07539 9.86137 2.9174 9.76985L10 9L13.0952 2.42274Z"}})])
          )
        }
      }
    