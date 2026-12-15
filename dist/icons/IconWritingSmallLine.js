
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
              attrs: Object.assign({"width":"16","height":"17","viewBox":"0 0 16 17","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"fill-rule":"evenodd","clip-rule":"evenodd","d":"M12.8358 5.74997L10.75 3.66418L3.19975 11.2145L2.90178 13.5982L5.28554 13.3003L12.8358 5.74997ZM5.40957 14.2925L2.38792 14.6702C2.06439 14.7107 1.78932 14.4356 1.82977 14.1121L2.20747 11.0904C2.23506 10.8698 2.3354 10.6646 2.49264 10.5074L10.0429 2.95708C10.4334 2.56655 11.0666 2.56655 11.4571 2.95708L13.5429 5.04286C13.9334 5.43339 13.9334 6.06655 13.5429 6.45708L5.99264 14.0074C5.8354 14.1646 5.63023 14.2649 5.40957 14.2925Z"}})])
          )
        }
      }
    