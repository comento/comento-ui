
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
            children.concat([_c('path',{attrs:{"d":"M18.75 7.75C18.75 10.3734 16.6234 12.5 14 12.5C11.3766 12.5 9.25 10.3734 9.25 7.75C9.25 5.12665 11.3766 3 14 3C16.6234 3 18.75 5.12665 18.75 7.75Z"}}),_c('path',{attrs:{"d":"M6.57123 18.0162C8.21156 15.5101 11.0048 14 14 14C16.9952 14 19.7884 15.5101 21.4288 18.0162L21.9479 18.8094C23.6892 21.4697 21.7807 25 18.6011 25H9.39886C6.21935 25 4.31076 21.4697 6.05205 18.8094L6.57123 18.0162Z"}})])
          )
        }
      }
    