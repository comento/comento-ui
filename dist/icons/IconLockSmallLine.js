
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M4 5C4 2.79086 5.79086 1 8 1C10.2091 1 12 2.79086 12 5V5.5H11V5C11 3.34315 9.65685 2 8 2C6.34315 2 5 3.34315 5 5V5.5H4V5Z"}}),_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M12.5 6H3.5L3.5 14H12.5V6ZM3.5 5C2.94772 5 2.5 5.44772 2.5 6V14C2.5 14.5523 2.94771 15 3.5 15H12.5C13.0523 15 13.5 14.5523 13.5 14V6C13.5 5.44772 13.0523 5 12.5 5H3.5Z"}}),_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M7.99994 8.5C8.27608 8.5 8.49994 8.72386 8.49994 9V11C8.49994 11.2761 8.27608 11.5 7.99994 11.5C7.7238 11.5 7.49994 11.2761 7.49994 11V9C7.49994 8.72386 7.7238 8.5 7.99994 8.5Z"}})])
          )
        }
      }
    