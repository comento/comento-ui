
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M8 6C8.82843 6 9.5 5.32843 9.5 4.5C9.5 3.67157 8.82843 3 8 3C7.17157 3 6.5 3.67157 6.5 4.5C6.5 5.32843 7.17157 6 8 6ZM8 7C9.38071 7 10.5 5.88071 10.5 4.5C10.5 3.11929 9.38071 2 8 2C6.61929 2 5.5 3.11929 5.5 4.5C5.5 5.88071 6.61929 7 8 7Z"}}),_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M11.2505 10.9286L11.0547 10.6348C10.3738 9.61348 9.22749 9 7.99998 9C6.77247 9 5.62618 9.61348 4.94528 10.6348L4.74942 10.9286C4.15914 11.814 4.79386 13 5.85799 13H10.142C11.2061 13 11.8408 11.814 11.2505 10.9286ZM7.99998 8C6.43812 8 4.97959 8.78058 4.11323 10.0801L3.91737 10.3739C2.88406 11.9239 3.99516 14 5.85799 14H10.142C12.0048 14 13.1159 11.9239 12.0826 10.3739L11.8867 10.0801C11.0204 8.78058 9.56184 8 7.99998 8Z"}})])
          )
        }
      }
    