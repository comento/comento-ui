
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M6 4.5C6.55228 4.5 7 4.05228 7 3.5C7 2.94772 6.55228 2.5 6 2.5C5.44772 2.5 5 2.94772 5 3.5C5 4.05228 5.44772 4.5 6 4.5ZM6 5.5C7.10457 5.5 8 4.60457 8 3.5C8 2.39543 7.10457 1.5 6 1.5C4.89543 1.5 4 2.39543 4 3.5C4 4.60457 4.89543 5.5 6 5.5Z"}}),_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M4.18565 9.5H7.81423C8.47177 9.5 8.85817 8.73226 8.44174 8.19686C7.85559 7.44323 6.95185 7 5.99994 7C5.04803 7 4.14429 7.44323 3.55814 8.19685C3.14171 8.73226 3.52812 9.5 4.18565 9.5ZM5.99994 6C4.73803 6 3.54352 6.58682 2.76879 7.58291C1.84784 8.76698 2.68561 10.5 4.18565 10.5H7.81423C9.31428 10.5 10.152 8.76698 9.2311 7.58291C8.45636 6.58682 7.26185 6 5.99994 6Z"}})])
          )
        }
      }
    