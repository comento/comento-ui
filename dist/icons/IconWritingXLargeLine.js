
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M22.4428 8.77298L19.636 5.92305L8.07422 17.3097L7.62037 20.4571L10.9053 20.1357L22.4428 8.77298ZM23.8461 10.1979L11.8044 22.0573L6.54598 22.5718C5.90024 22.6349 5.36624 22.076 5.45885 21.4338L6.0947 17.0243C6.15708 16.5917 6.35944 16.1914 6.67084 15.8848L18.2326 4.49809C19.0196 3.72302 20.2859 3.73268 21.061 4.51967L23.8677 7.3696C24.6428 8.15658 24.6331 9.42287 23.8461 10.1979Z"}})])
          )
        }
      }
    