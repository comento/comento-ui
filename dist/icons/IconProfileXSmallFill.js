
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
            children.concat([_c('circle',{attrs:{"cx":"6","cy":"3.5","r":"2"}}),_c('path',{attrs:{"d":"M2.76884 7.58291C3.54358 6.58682 4.73809 6 6 6C7.26191 6 8.45642 6.58682 9.23116 7.58291C10.1521 8.76698 9.31433 10.5 7.81428 10.5H4.18571C2.68566 10.5 1.8479 8.76698 2.76884 7.58291Z"}})])
          )
        }
      }
    