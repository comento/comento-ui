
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
              attrs: Object.assign({"width":"24","height":"24","viewBox":"0 0 24 24","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M12 9C13.1046 9 14 8.10457 14 7C14 5.89543 13.1046 5 12 5C10.8954 5 10 5.89543 10 7C10 8.10457 10.8954 9 12 9ZM12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z"}}),_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M16.7098 16.6703L16.5547 16.4376C15.5394 14.9147 13.8303 14 12 14C10.1697 14 8.46055 14.9147 7.44529 16.4376L7.29018 16.6703C6.62629 17.6661 7.34016 19 8.53701 19H15.463C16.6598 19 17.3737 17.6661 16.7098 16.6703ZM12 12C9.50102 12 7.16738 13.2489 5.78119 15.3282L5.62608 15.5609C4.07611 17.8858 5.74277 21 8.53701 21H15.463C18.2572 21 19.9239 17.8858 18.3739 15.5609L18.2188 15.3282C16.8326 13.2489 14.499 12 12 12Z"}})])
          )
        }
      }
    