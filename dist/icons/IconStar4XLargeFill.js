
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
              attrs: Object.assign({"width":"48","height":"48","viewBox":"0 0 48 48","fill":"black","xmlns":"http://www.w3.org/2000/svg"}, attrs),
              ...rest,
            },
            children.concat([_c('path',{attrs:{"d":"M22.1984 6.73652C22.9258 5.22799 25.0742 5.22798 25.8015 6.73652L30.75 17L42.2206 18.072C43.9613 18.2347 44.6701 20.3953 43.364 21.5575L35 29L36.8122 40.5981C37.0786 42.3034 35.205 43.5227 33.7537 42.5886L24 36.3103L14.2463 42.5886C12.795 43.5227 10.9213 42.3034 11.1878 40.5981L13 29L4.63595 21.5575C3.32987 20.3953 4.03865 18.2347 5.77936 18.072L17.25 17L22.1984 6.73652Z"}})])
          )
        }
      }
    