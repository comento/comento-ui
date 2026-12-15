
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
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M10 1.5C14.6944 1.5 18.5 5.30558 18.5 10C18.5 14.6944 14.6944 18.5 10 18.5C5.30558 18.5 1.5 14.6944 1.5 10C1.5 5.30558 5.30558 1.5 10 1.5ZM13.2803 7.78033C13.5732 7.48744 13.5732 7.01256 13.2803 6.71967C12.9874 6.42678 12.5126 6.42678 12.2197 6.71967L10 8.93934L7.78033 6.71967C7.48744 6.42678 7.01256 6.42678 6.71967 6.71967C6.42678 7.01256 6.42678 7.48744 6.71967 7.78033L8.93934 10L6.71967 12.2197C6.42678 12.5126 6.42678 12.9874 6.71967 13.2803C7.01256 13.5732 7.48744 13.5732 7.78033 13.2803L10 11.0607L12.2197 13.2803C12.5126 13.5732 12.9874 13.5732 13.2803 13.2803C13.5732 12.9874 13.5732 12.5126 13.2803 12.2197L11.0607 10L13.2803 7.78033Z"}})])
          )
        }
      }
    