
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M14 10.5C15.5188 10.5 16.75 9.26878 16.75 7.75C16.75 6.23122 15.5188 5 14 5C12.4812 5 11.25 6.23122 11.25 7.75C11.25 9.26878 12.4812 10.5 14 10.5ZM14 12.5C16.6234 12.5 18.75 10.3734 18.75 7.75C18.75 5.12665 16.6234 3 14 3C11.3766 3 9.25 5.12665 9.25 7.75C9.25 10.3734 11.3766 12.5 14 12.5Z"}}),_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M20.2745 19.9047L19.7554 19.1115C18.4845 17.1699 16.3205 16 14 16C11.6795 16 9.51546 17.1699 8.24463 19.1115L7.72546 19.9047C6.85481 21.2348 7.8091 23 9.39886 23H18.6011C20.1909 23 21.1452 21.2348 20.2745 19.9047ZM14 14C11.0048 14 8.21156 15.5101 6.57123 18.0162L6.05205 18.8094C4.31076 21.4697 6.21935 25 9.39886 25H18.6011C21.7807 25 23.6892 21.4697 21.9479 18.8094L21.4288 18.0162C19.7884 15.5101 16.9952 14 14 14Z"}})])
          )
        }
      }
    