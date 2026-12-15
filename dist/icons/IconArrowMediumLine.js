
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M10.5184 5.95802C10.2285 5.68066 9.77155 5.68066 9.48158 5.95802L3.73158 11.458C3.43226 11.7443 3.42171 12.2191 3.70802 12.5184C3.99433 12.8177 4.46909 12.8283 4.76842 12.542L10 7.53786L15.2316 12.542C15.5309 12.8283 16.0057 12.8177 16.292 12.5184C16.5783 12.2191 16.5677 11.7443 16.2684 11.458L10.5184 5.95802Z"}})])
          )
        }
      }
    