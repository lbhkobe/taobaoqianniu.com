window.EVERYWHERE_ENTRY = (function (e) {
  var t = {};
  function i(a) {
    if (t[a]) return t[a].exports;
    var r = (t[a] = { i: a, l: !1, exports: {} });
    return (e[a].call(r.exports, r, r.exports, i), (r.l = !0), r.exports);
  }
  return (
    (i.m = e),
    (i.c = t),
    (i.d = function (e, t, a) {
      i.o(e, t) || Object.defineProperty(e, t, { enumerable: !0, get: a });
    }),
    (i.r = function (e) {
      ("undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    }),
    (i.t = function (e, t) {
      if ((1 & t && (e = i(e)), 8 & t)) return e;
      if (4 & t && "object" == typeof e && e && e.__esModule) return e;
      var a = Object.create(null);
      if (
        (i.r(a),
        Object.defineProperty(a, "default", { enumerable: !0, value: e }),
        2 & t && "string" != typeof e)
      )
        for (var r in e)
          i.d(
            a,
            r,
            function (t) {
              return e[t];
            }.bind(null, r),
          );
      return a;
    }),
    (i.n = function (e) {
      var t =
        e && e.__esModule
          ? function () {
              return e.default;
            }
          : function () {
              return e;
            };
      return (i.d(t, "a", t), t);
    }),
    (i.o = function (e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    }),
    (i.p = ""),
    i((i.s = 112))
  );
})([
  function (e, t, i) {
    (function (t) {
      var i = "object",
        a = function (e) {
          return e && e.Math == Math && e;
        };
      e.exports =
        a(typeof globalThis == i && globalThis) ||
        a(typeof window == i && window) ||
        a(typeof self == i && self) ||
        a(typeof t == i && t) ||
        Function("return this")();
    }).call(this, i(30));
  },
  function (e, t, i) {
    var a = i(0),
      r = i(18),
      o = i(37),
      n = i(67),
      s = a.Symbol,
      c = r("wks");
    e.exports = function (e) {
      return c[e] || (c[e] = (n && s[e]) || (n ? s : o)("Symbol." + e));
    };
  },
  function (e, t, i) {
    e.exports = i(102);
  },
  function (e, t) {
    e.exports = function (e) {
      try {
        return !!e();
      } catch (e) {
        return !0;
      }
    };
  },
  function (e, t) {
    e.exports = function (e) {
      return "object" == typeof e ? null !== e : "function" == typeof e;
    };
  },
  function (e, t) {
    var i = {}.toString;
    e.exports = function (e) {
      return i.call(e).slice(8, -1);
    };
  },
  function (e, t, i) {
    var a = i(4);
    e.exports = function (e) {
      if (!a(e)) throw TypeError(String(e) + " is not an object");
      return e;
    };
  },
  function (e, t) {
    function i(e, t, i, a, r, o, n) {
      try {
        var s = e[o](n),
          c = s.value;
      } catch (e) {
        return void i(e);
      }
      s.done ? t(c) : Promise.resolve(c).then(a, r);
    }
    e.exports = function (e) {
      return function () {
        var t = this,
          a = arguments;
        return new Promise(function (r, o) {
          var n = e.apply(t, a);
          function s(e) {
            i(n, r, o, s, c, "next", e);
          }
          function c(e) {
            i(n, r, o, s, c, "throw", e);
          }
          s(void 0);
        });
      };
    };
  },
  function (e, t, i) {
    var a = i(0),
      r = i(22).f,
      o = i(13),
      n = i(17),
      s = i(26),
      c = i(58),
      l = i(41);
    e.exports = function (e, t) {
      var i,
        u,
        h,
        d,
        m,
        p = e.target,
        v = e.global,
        f = e.stat;
      if ((i = v ? a : f ? a[p] || s(p, {}) : (a[p] || {}).prototype))
        for (u in t) {
          if (
            ((d = t[u]),
            (h = e.noTargetGet ? (m = r(i, u)) && m.value : i[u]),
            !l(v ? u : p + (f ? "." : "#") + u, e.forced) && void 0 !== h)
          ) {
            if (typeof d == typeof h) continue;
            c(d, h);
          }
          ((e.sham || (h && h.sham)) && o(d, "sham", !0), n(i, u, d, e));
        }
    };
  },
  function (e, t, i) {
    var a = i(3);
    e.exports = !a(function () {
      return (
        7 !=
        Object.defineProperty({}, "a", {
          get: function () {
            return 7;
          },
        }).a
      );
    });
  },
  function (e, t) {
    var i = {}.hasOwnProperty;
    e.exports = function (e, t) {
      return i.call(e, t);
    };
  },
  function (e, t, i) {
    var a = i(9),
      r = i(32),
      o = i(6),
      n = i(25),
      s = Object.defineProperty;
    t.f = a
      ? s
      : function (e, t, i) {
          if ((o(e), (t = n(t, !0)), o(i), r))
            try {
              return s(e, t, i);
            } catch (e) {}
          if ("get" in i || "set" in i)
            throw TypeError("Accessors not supported");
          return ("value" in i && (e[t] = i.value), e);
        };
  },
  function (e, t, i) {
    "use strict";
    e.exports = i(108);
  },
  function (e, t, i) {
    var a = i(9),
      r = i(11),
      o = i(23);
    e.exports = a
      ? function (e, t, i) {
          return r.f(e, t, o(1, i));
        }
      : function (e, t, i) {
          return ((e[t] = i), e);
        };
  },
  function (e, t, i) {
    var a = i(27),
      r = Math.min;
    e.exports = function (e) {
      return e > 0 ? r(a(e), 9007199254740991) : 0;
    };
  },
  function (e, t) {
    e.exports = function (e) {
      if ("function" != typeof e)
        throw TypeError(String(e) + " is not a function");
      return e;
    };
  },
  function (e, t) {
    e.exports = function (e) {
      if (null == e) throw TypeError("Can't call method on " + e);
      return e;
    };
  },
  function (e, t, i) {
    var a = i(0),
      r = i(18),
      o = i(13),
      n = i(10),
      s = i(26),
      c = i(35),
      l = i(36),
      u = l.get,
      h = l.enforce,
      d = String(c).split("toString");
    (r("inspectSource", function (e) {
      return c.call(e);
    }),
      (e.exports = function (e, t, i, r) {
        var c = !!r && !!r.unsafe,
          l = !!r && !!r.enumerable,
          u = !!r && !!r.noTargetGet;
        ("function" == typeof i &&
          ("string" != typeof t || n(i, "name") || o(i, "name", t),
          (h(i).source = d.join("string" == typeof t ? t : ""))),
          e !== a
            ? (c ? !u && e[t] && (l = !0) : delete e[t],
              l ? (e[t] = i) : o(e, t, i))
            : l
              ? (e[t] = i)
              : s(t, i));
      })(Function.prototype, "toString", function () {
        return ("function" == typeof this && u(this).source) || c.call(this);
      }));
  },
  function (e, t, i) {
    var a = i(0),
      r = i(26),
      o = i(34),
      n = a["__core-js_shared__"] || r("__core-js_shared__", {});
    (e.exports = function (e, t) {
      return n[e] || (n[e] = void 0 !== t ? t : {});
    })("versions", []).push({
      version: "3.1.3",
      mode: o ? "pure" : "global",
      copyright: "© 2019 Denis Pushkarev (zloirock.ru)",
    });
  },
  function (e, t, i) {
    var a = i(39),
      r = i(0),
      o = function (e) {
        return "function" == typeof e ? e : void 0;
      };
    e.exports = function (e, t) {
      return arguments.length < 2
        ? o(a[e]) || o(r[e])
        : (a[e] && a[e][t]) || (r[e] && r[e][t]);
    };
  },
  function (e, t, i) {
    "use strict";
    var a,
      r,
      o = i(91),
      n = RegExp.prototype.exec,
      s = String.prototype.replace,
      c = n,
      l =
        ((a = /a/),
        (r = /b*/g),
        n.call(a, "a"),
        n.call(r, "a"),
        0 !== a.lastIndex || 0 !== r.lastIndex),
      u = void 0 !== /()??/.exec("")[1];
    ((l || u) &&
      (c = function (e) {
        var t,
          i,
          a,
          r,
          c = this;
        return (
          u && (i = new RegExp("^" + c.source + "$(?!\\s)", o.call(c))),
          l && (t = c.lastIndex),
          (a = n.call(c, e)),
          l && a && (c.lastIndex = c.global ? a.index + a[0].length : t),
          u &&
            a &&
            a.length > 1 &&
            s.call(a[0], i, function () {
              for (r = 1; r < arguments.length - 2; r++)
                void 0 === arguments[r] && (a[r] = void 0);
            }),
          a
        );
      }),
      (e.exports = c));
  },
  function (e, t, i) {
    var a, r;
    /*!
     * JavaScript Cookie v2.2.1
     * //github.com/js-cookie/js-cookie
     *
     * Copyright 2006, 2015 Klaus Hartl & Fagner Brack
     * Released under the MIT license
     */ !(function (o) {
      if (
        (void 0 ===
          (r = "function" == typeof (a = o) ? a.call(t, i, t, e) : a) ||
          (e.exports = r),
        !0,
        (e.exports = o()),
        !!0)
      ) {
        var n = window.Cookies,
          s = (window.Cookies = o());
        s.noConflict = function () {
          return ((window.Cookies = n), s);
        };
      }
    })(function () {
      function e() {
        for (var e = 0, t = {}; e < arguments.length; e++) {
          var i = arguments[e];
          for (var a in i) t[a] = i[a];
        }
        return t;
      }
      function t(e) {
        return e.replace(/(%[0-9A-Z]{2})+/g, decodeURIComponent);
      }
      return (function i(a) {
        function r() {}
        function o(t, i, o) {
          if ("undefined" != typeof document) {
            ("number" == typeof (o = e({ path: "/" }, r.defaults, o)).expires &&
              (o.expires = new Date(1 * new Date() + 864e5 * o.expires)),
              (o.expires = o.expires ? o.expires.toUTCString() : ""));
            try {
              var n = JSON.stringify(i);
              /^[\{\[]/.test(n) && (i = n);
            } catch (e) {}
            ((i = a.write
              ? a.write(i, t)
              : encodeURIComponent(String(i)).replace(
                  /%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g,
                  decodeURIComponent,
                )),
              (t = encodeURIComponent(String(t))
                .replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent)
                .replace(/[\(\)]/g, escape)));
            var s = "";
            for (var c in o)
              o[c] &&
                ((s += "; " + c),
                !0 !== o[c] && (s += "=" + o[c].split(";")[0]));
            return (document.cookie = t + "=" + i + s);
          }
        }
        function n(e, i) {
          if ("undefined" != typeof document) {
            for (
              var r = {},
                o = document.cookie ? document.cookie.split("; ") : [],
                n = 0;
              n < o.length;
              n++
            ) {
              var s = o[n].split("="),
                c = s.slice(1).join("=");
              i || '"' !== c.charAt(0) || (c = c.slice(1, -1));
              try {
                var l = t(s[0]);
                if (((c = (a.read || a)(c, l) || t(c)), i))
                  try {
                    c = JSON.parse(c);
                  } catch (e) {}
                if (((r[l] = c), e === l)) break;
              } catch (e) {}
            }
            return e ? r[e] : r;
          }
        }
        return (
          (r.set = o),
          (r.get = function (e) {
            return n(e, !1);
          }),
          (r.getJSON = function (e) {
            return n(e, !0);
          }),
          (r.remove = function (t, i) {
            o(t, "", e(i, { expires: -1 }));
          }),
          (r.defaults = {}),
          (r.withConverter = i),
          r
        );
      })(function () {});
    });
  },
  function (e, t, i) {
    var a = i(9),
      r = i(55),
      o = i(23),
      n = i(24),
      s = i(25),
      c = i(10),
      l = i(32),
      u = Object.getOwnPropertyDescriptor;
    t.f = a
      ? u
      : function (e, t) {
          if (((e = n(e)), (t = s(t, !0)), l))
            try {
              return u(e, t);
            } catch (e) {}
          if (c(e, t)) return o(!r.f.call(e, t), e[t]);
        };
  },
  function (e, t) {
    e.exports = function (e, t) {
      return {
        enumerable: !(1 & e),
        configurable: !(2 & e),
        writable: !(4 & e),
        value: t,
      };
    };
  },
  function (e, t, i) {
    var a = i(31),
      r = i(16);
    e.exports = function (e) {
      return a(r(e));
    };
  },
  function (e, t, i) {
    var a = i(4);
    e.exports = function (e, t) {
      if (!a(e)) return e;
      var i, r;
      if (t && "function" == typeof (i = e.toString) && !a((r = i.call(e))))
        return r;
      if ("function" == typeof (i = e.valueOf) && !a((r = i.call(e)))) return r;
      if (!t && "function" == typeof (i = e.toString) && !a((r = i.call(e))))
        return r;
      throw TypeError("Can't convert object to primitive value");
    };
  },
  function (e, t, i) {
    var a = i(0),
      r = i(13);
    e.exports = function (e, t) {
      try {
        r(a, e, t);
      } catch (i) {
        a[e] = t;
      }
      return t;
    };
  },
  function (e, t) {
    var i = Math.ceil,
      a = Math.floor;
    e.exports = function (e) {
      return isNaN((e = +e)) ? 0 : (e > 0 ? a : i)(e);
    };
  },
  function (e, t, i) {
    var a = i(19);
    e.exports = a("navigator", "userAgent") || "";
  },
  function (e, t, i) {
    var a = i(99),
      r = i(100),
      o = i(101);
    e.exports = function (e, t) {
      return a(e) || r(e, t) || o();
    };
  },
  function (e, t) {
    var i;
    i = (function () {
      return this;
    })();
    try {
      i = i || new Function("return this")();
    } catch (e) {
      "object" == typeof window && (i = window);
    }
    e.exports = i;
  },
  function (e, t, i) {
    var a = i(3),
      r = i(5),
      o = "".split;
    e.exports = a(function () {
      return !Object("z").propertyIsEnumerable(0);
    })
      ? function (e) {
          return "String" == r(e) ? o.call(e, "") : Object(e);
        }
      : Object;
  },
  function (e, t, i) {
    var a = i(9),
      r = i(3),
      o = i(33);
    e.exports =
      !a &&
      !r(function () {
        return (
          7 !=
          Object.defineProperty(o("div"), "a", {
            get: function () {
              return 7;
            },
          }).a
        );
      });
  },
  function (e, t, i) {
    var a = i(0),
      r = i(4),
      o = a.document,
      n = r(o) && r(o.createElement);
    e.exports = function (e) {
      return n ? o.createElement(e) : {};
    };
  },
  function (e, t) {
    e.exports = !1;
  },
  function (e, t, i) {
    var a = i(18);
    e.exports = a("native-function-to-string", Function.toString);
  },
  function (e, t, i) {
    var a,
      r,
      o,
      n = i(56),
      s = i(0),
      c = i(4),
      l = i(13),
      u = i(10),
      h = i(57),
      d = i(38),
      m = s.WeakMap;
    if (n) {
      var p = new m(),
        v = p.get,
        f = p.has,
        S = p.set;
      ((a = function (e, t) {
        return (S.call(p, e, t), t);
      }),
        (r = function (e) {
          return v.call(p, e) || {};
        }),
        (o = function (e) {
          return f.call(p, e);
        }));
    } else {
      var T = h("state");
      ((d[T] = !0),
        (a = function (e, t) {
          return (l(e, T, t), t);
        }),
        (r = function (e) {
          return u(e, T) ? e[T] : {};
        }),
        (o = function (e) {
          return u(e, T);
        }));
    }
    e.exports = {
      set: a,
      get: r,
      has: o,
      enforce: function (e) {
        return o(e) ? r(e) : a(e, {});
      },
      getterFor: function (e) {
        return function (t) {
          var i;
          if (!c(t) || (i = r(t)).type !== e)
            throw TypeError("Incompatible receiver, " + e + " required");
          return i;
        };
      },
    };
  },
  function (e, t) {
    var i = 0,
      a = Math.random();
    e.exports = function (e) {
      return (
        "Symbol(" +
        String(void 0 === e ? "" : e) +
        ")_" +
        (++i + a).toString(36)
      );
    };
  },
  function (e, t) {
    e.exports = {};
  },
  function (e, t, i) {
    e.exports = i(0);
  },
  function (e, t, i) {
    var a = i(24),
      r = i(14),
      o = i(62),
      n = function (e) {
        return function (t, i, n) {
          var s,
            c = a(t),
            l = r(c.length),
            u = o(n, l);
          if (e && i != i) {
            for (; l > u; ) if ((s = c[u++]) != s) return !0;
          } else
            for (; l > u; u++)
              if ((e || u in c) && c[u] === i) return e || u || 0;
          return !e && -1;
        };
      };
    e.exports = { includes: n(!0), indexOf: n(!1) };
  },
  function (e, t, i) {
    var a = i(3),
      r = /#|\.prototype\./,
      o = function (e, t) {
        var i = s[n(e)];
        return i == l || (i != c && ("function" == typeof t ? a(t) : !!t));
      },
      n = (o.normalize = function (e) {
        return String(e).replace(r, ".").toLowerCase();
      }),
      s = (o.data = {}),
      c = (o.NATIVE = "N"),
      l = (o.POLYFILL = "P");
    e.exports = o;
  },
  function (e, t, i) {
    var a = i(5);
    e.exports =
      Array.isArray ||
      function (e) {
        return "Array" == a(e);
      };
  },
  function (e, t, i) {
    var a = i(16);
    e.exports = function (e) {
      return Object(a(e));
    };
  },
  function (e, t, i) {
    "use strict";
    var a = i(3);
    e.exports = function (e, t) {
      var i = [][e];
      return (
        !i ||
        !a(function () {
          i.call(
            null,
            t ||
              function () {
                throw 1;
              },
            1,
          );
        })
      );
    };
  },
  function (e, t, i) {
    var a = i(5),
      r = i(1)("toStringTag"),
      o =
        "Arguments" ==
        a(
          (function () {
            return arguments;
          })(),
        );
    e.exports = function (e) {
      var t, i, n;
      return void 0 === e
        ? "Undefined"
        : null === e
          ? "Null"
          : "string" ==
              typeof (i = (function (e, t) {
                try {
                  return e[t];
                } catch (e) {}
              })((t = Object(e)), r))
            ? i
            : o
              ? a(t)
              : "Object" == (n = a(t)) && "function" == typeof t.callee
                ? "Arguments"
                : n;
    };
  },
  function (e, t) {
    e.exports = {};
  },
  function (e, t, i) {
    var a = i(15);
    e.exports = function (e, t, i) {
      if ((a(e), void 0 === t)) return e;
      switch (i) {
        case 0:
          return function () {
            return e.call(t);
          };
        case 1:
          return function (i) {
            return e.call(t, i);
          };
        case 2:
          return function (i, a) {
            return e.call(t, i, a);
          };
        case 3:
          return function (i, a, r) {
            return e.call(t, i, a, r);
          };
      }
      return function () {
        return e.apply(t, arguments);
      };
    };
  },
  function (e, t, i) {
    var a = i(6),
      r = i(15),
      o = i(1)("species");
    e.exports = function (e, t) {
      var i,
        n = a(e).constructor;
      return void 0 === n || null == (i = a(n)[o]) ? t : r(i);
    };
  },
  function (e, t, i) {
    var a,
      r,
      o,
      n = i(0),
      s = i(3),
      c = i(5),
      l = i(47),
      u = i(85),
      h = i(33),
      d = n.location,
      m = n.setImmediate,
      p = n.clearImmediate,
      v = n.process,
      f = n.MessageChannel,
      S = n.Dispatch,
      T = 0,
      b = {},
      g = function (e) {
        if (b.hasOwnProperty(e)) {
          var t = b[e];
          (delete b[e], t());
        }
      },
      y = function (e) {
        return function () {
          g(e);
        };
      },
      C = function (e) {
        g(e.data);
      },
      w = function (e) {
        n.postMessage(e + "", d.protocol + "//" + d.host);
      };
    ((m && p) ||
      ((m = function (e) {
        for (var t = [], i = 1; arguments.length > i; ) t.push(arguments[i++]);
        return (
          (b[++T] = function () {
            ("function" == typeof e ? e : Function(e)).apply(void 0, t);
          }),
          a(T),
          T
        );
      }),
      (p = function (e) {
        delete b[e];
      }),
      "process" == c(v)
        ? (a = function (e) {
            v.nextTick(y(e));
          })
        : S && S.now
          ? (a = function (e) {
              S.now(y(e));
            })
          : f
            ? ((o = (r = new f()).port2),
              (r.port1.onmessage = C),
              (a = l(o.postMessage, o, 1)))
            : !n.addEventListener ||
                "function" != typeof postMessage ||
                n.importScripts ||
                s(w)
              ? (a =
                  "onreadystatechange" in h("script")
                    ? function (e) {
                        u.appendChild(h("script")).onreadystatechange =
                          function () {
                            (u.removeChild(this), g(e));
                          };
                      }
                    : function (e) {
                        setTimeout(y(e), 0);
                      })
              : ((a = w), n.addEventListener("message", C, !1))),
      (e.exports = { set: m, clear: p }));
  },
  function (e, t, i) {
    "use strict";
    var a = i(15),
      r = function (e) {
        var t, i;
        ((this.promise = new e(function (e, a) {
          if (void 0 !== t || void 0 !== i)
            throw TypeError("Bad Promise constructor");
          ((t = e), (i = a));
        })),
          (this.resolve = a(t)),
          (this.reject = a(i)));
      };
    e.exports.f = function (e) {
      return new r(e);
    };
  },
  function (e, t, i) {
    var a = i(104),
      r = a.shallowMerge,
      o = a.noop,
      n = a.generateIdentifier,
      s = a.getScreenSize,
      c = a.addEvent,
      l = a.removeEvent,
      u = a.getWin,
      h = a.getSpm,
      d = a.isError,
      m = a.getXPath,
      p = i(105),
      v = i(106),
      f = a.unifyErrorMsg,
      S = u(),
      T = S.document,
      b = S.navigator,
      g = S.location,
      y = !1,
      C = S.Tracker,
      w = 1,
      G = null,
      H = null,
      x = +new Date(),
      M = S.onerror;
    function A(e) {
      if (!(this instanceof A)) return new A(e);
      (!0 === (e = e || {}).hotPatch && this._hotPatch(),
        !1 !== e.global &&
          "object" == typeof S.__trackerOptions &&
          r(e, S.__trackerOptions),
        (this.global = null == e.global || !!e.global),
        (this.debug =
          e.debug || (g && g.search.indexOf("clueTrackerDebug=true") > -1)),
        this.debug && this._warn("已开启 debug 模式，请勿在生产环境使用"),
        (this.pid = e.pid),
        (this.sampleRate = e.sampleRate || 1),
        (this.uidResolver = e.uidResolver || o),
        (this.userOptions = e),
        (this.requiredFields = e.requiredFields || []),
        (this.releaseResolver = e.releaseResolver || o),
        (this.uaParser = e.uaParser || o),
        (this.beforeLog = e.beforeLog || null),
        (this.msgWhitelist = e.msgWhitelist || e.msgWhiteList || G),
        (this.urlWhitelist = e.urlWhitelist || e.urlWhiteList || H),
        (this.oncePerSession = void 0 === e.oncePerSession || e.oncePerSession),
        (this.consoleDisplay = e.consoleDisplay || !1),
        (this.ignoreScriptError = e.ignoreScriptError || !1),
        (this.resourceError = void 0 === e.resourceError || e.resourceError),
        (this.resourceErrorSampleRate = e.resourceErrorSampleRate || 1),
        (this.useSendBeacon = void 0 === e.useSendBeacon || e.useSendBeacon),
        (this.ignoredQueries = e.ignoredQueries || []),
        this.global && (S.__trackerOptions = e),
        (this._inited = !1),
        (this._tracked = []),
        (this._logWaitingQueue = []),
        (this._plugins = e.plugins || []),
        (this._pos = "0,0"),
        this._trackMousePos(),
        (this.isWeex = e.isWeex || !1),
        (this.weexFetch = e.weexFetch),
        (this.fetchCallBack = e.fetchCallBack),
        (this.noDOM = this.isWeex),
        (this.fetchProtocol = e.protocol));
    }
    ((A.noConflict = function () {
      return (S.Tracker === A && (S.Tracker = C), A);
    }),
      (A.prototype = {
        VERSION: "4.3.0",
        log: function (e, t) {
          ("object" == typeof e
            ? (t = e)
            : "string" == typeof e && r((t = t || {}), { code: 1, msg: e }),
            this._log(t));
        },
        captureMessage: function (e, t) {
          return this.log(e, t);
        },
        logError: function (e, t) {
          if (!d(e)) return this.log(e, t);
          if ((t = t || {}).c1 || t.c2 || t.c3)
            this._warn(
              "使用 tracker.logError() 时不可再传入 c1,c2,c3 字段，请求未发送",
            );
          else {
            var i = {},
              a = v(e);
            ((i.msg = e.toString()),
              (i.c1 = a[0]),
              (i.c2 = a[1]),
              (i.c3 = a[2]),
              r(i, t),
              this._log(i));
          }
        },
        captureException: function (e, t) {
          return this.logError(e, t);
        },
        logReq: function () {
          this._warn(
            "logReq() 方法已经废弃，若有需要，请使用自定义打点方式( `tracker.log()` )监控接口错误。",
          );
        },
        logPerf: function () {
          this._warn(
            "logPerf() 方法已经废弃，若有需要，请使用自定义打点方式( `tracker.log()` )监控接口错误。",
          );
        },
        config: function (e, t) {
          return (
            "string" == typeof e ? ((t = t || {}).pid = e) : (t = e),
            r(this, t, !0),
            r(this.userOptions, t, !0),
            "object" == typeof S.__trackerOptions &&
              r(S.__trackerOptions, t, !0),
            this._checkRequiredFields() && this._popWaitingQueue(),
            this
          );
        },
        _getResourceErrorSrc: function (e) {
          var t = e.src || e.href;
          if (void 0 === t) {
            var i = "object" === e.tagName.toLowerCase(),
              a =
                "clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" ===
                  e.getAttribute("classid") ||
                "application/x-shockwave-flash" === e.getAttribute("type");
            (i &&
              a &&
              (t = e.getAttribute("data") || e.getAttribute("codebase")),
              void 0 === t && (t = e.outerHTML || e.innerHTML));
          }
          return t;
        },
        onGlobalError: function () {
          if (this._plugins.length)
            for (; this._plugins.length > 0; ) {
              var e = this._plugins.pop(),
                t = e[0],
                i = e[1];
              t.apply(this, [this].concat(i));
            }
          if ((this._warn("plugin 已加载"), !T))
            return (this._warn("当前为非 web 环境，不支持报错监听"), this);
          var a = this;
          return (
            this.pid &&
              !this._inited &&
              ((S.onerror = function (e, t, i, r, o) {
                a._handleError(e, t, i, r, o);
              }),
              (this.unhandledrejectionHandler = function (e) {
                e.reason &&
                  e.reason.message &&
                  a._handleError(e.reason.message, null, null, null, e.reason);
              }),
              c(S, "unhandledrejection", this.unhandledrejectionHandler),
              this.resourceError &&
                ((this.resourceErrorHandler = function (e) {
                  if (
                    !(
                      !e.target.tagName ||
                      e.message ||
                      e.filename ||
                      e.lineno ||
                      e.colno
                    )
                  ) {
                    var t = a._getResourceErrorSrc(e.target),
                      i = e.target.tagName.toLowerCase();
                    a._log({
                      code: 4,
                      sampleRate: a.resourceErrorSampleRate,
                      msg: t + " 获取失败",
                      c1: i,
                      c2: m(e.target, 5),
                    });
                  }
                }),
                c(S, "error", this.resourceErrorHandler, !0)),
              (this._inited = !0),
              this._warn("onGlobalError 已开启")),
            this
          );
        },
        install: function () {
          return this.onGlobalError();
        },
        offGlobalError: function () {
          return (
            (this._plugins = []),
            T
              ? ((S.onerror = M),
                l(S, "unhandledrejection", this.unhandledrejectionHandler),
                this.resourceError &&
                  l(S, "error", this.resourceErrorHandler, !0),
                (this._inited = !1),
                (this._tracked = []),
                this._warn("onGlobalError 已关闭"),
                this)
              : (this._warn("当前为非 web 环境，不支持监听事件移除与状态重置"),
                this)
          );
        },
        uninstall: function () {
          return this.offGlobalError();
        },
        addPlugin: function (e) {
          var t = [].slice.call(arguments, 1);
          return (
            "function" == typeof e && this._inited
              ? e.apply(this, [this].concat(t))
              : this._plugins.push([e, t]),
            this
          );
        },
        _handleError: function (e, t, i, a, r) {
          if (M)
            try {
              M.call(this, e, t, i, a, r);
            } catch (e) {}
          ((t = t || "-"), (i = i || "-"), (a = a || "-"));
          var o = { msg: (e = f(e)), code: w };
          if (!this.ignoreScriptError || "Script error" !== e) {
            if (null != r && (1 === this.sampleRate || Math.random() < 0.1)) {
              var n = v(r);
              ((o.c1 = n[0]), (o.c2 = n[1]), (o.c3 = n[2]));
            }
            this._log(o);
          }
        },
        _handleMouseDown: function (e) {
          var t = T && T.documentElement;
          if (t && T.body) {
            var i = Math.round(
                e.pageY || e.clientY + T.body.scrollTop + t.scrollTop,
              ),
              a = Math.round(
                e.pageX || e.clientX + T.body.scrollLeft + t.scrollLeft,
              );
            ((a -= Math.max(t.clientWidth, t.offsetWidth, t.scrollWidth) / 2),
              (this._pos = String(a) + "," + String(i)));
          }
        },
        _trackMousePos: function () {
          var e = T && T.documentElement,
            t = this;
          e &&
            c(T, "mousedown", function (e) {
              t._handleMouseDown(e);
            });
        },
        getFetchProtocol: function () {
          return "http" === this.fetchProtocol
            ? "http://assets/js/mmstat/"
            : "https" === this.fetchProtocol
              ? "//assets/js/mmstat/"
              : S && T && !this.noDOM && "file:" === S.location.protocol
                ? "http://assets/js/mmstat/"
                : "//assets/js/mmstat/";
        },
        _postData: function (e) {
          var t =
              this.useSendBeacon &&
              !!(S.navigator && S.navigator.sendBeacon && S.Blob),
            i = this.getFetchProtocol() + (e.base || "fsp.1.1");
          this._warn("当前打点参数", e);
          var a = p.stringify(
            e,
            ["code", "base", "sampleRate", "oncePerSession"],
            t,
          );
          if (this.isWeex && this.weexFetch && this.weexFetch.fetch)
            if (this.fetchCallBack)
              (this.fetchCallBack(i + "?" + a),
                this._warn("当前已使用 fetchCallBack ", i + "?" + a));
            else
              try {
                (this.weexFetch.fetch({
                  method: "GET",
                  type: "json",
                  url: i + "?" + a,
                }),
                  this._warn("weex 打点请求已发出", i + "?" + a));
              } catch (e) {
                this._warn("weex fetch 发送打点请求失败");
              }
          else if (this.fetchCallBack)
            (this.fetchCallBack(i + "?" + a),
              this._warn("当前已使用 fetchCallBack ", i + "?" + a));
          else if (t)
            try {
              (S.navigator.sendBeacon(
                i,
                JSON.stringify({ gmkey: "OTHER", gokey: a, logtype: "2" }),
              ),
                this._warn("sendBeacon 打点请求已发出", {
                  gmkey: "OTHER",
                  gokey: a,
                  logtype: "2",
                }));
            } catch (t) {
              if (
                ((a = p.stringify(
                  e,
                  ["code", "base", "sampleRate", "oncePerSession"],
                  !1,
                )),
                S && T && !this.noDOM)
              )
                (((r = new Image()).src = i + "?" + a),
                  this._warn("打点请求已发出", r.src));
              else this._warn("当前非 web 环境，发送异常信息失败");
            }
          else {
            var r;
            if (S && T && !this.noDOM)
              (((r = new Image()).src = i + "?" + a),
                this._warn("打点请求已发出", r.src));
            else this._warn("当前非 web 环境，发送异常信息失败");
          }
        },
        _log: function (e) {
          if (
            ((e = e || {}).type || e.code || (e.type = 1),
            !e.type && e.code && (e.type = e.code),
            e.type === w && Math.random() > (e.sampleRate || this.sampleRate))
          )
            this._warn(
              "当前已设置采样率" +
                (e.sampleRate || this.sampleRate) +
                "，未被采集",
            );
          else if (null != e.sampleRate && Math.random() > e.sampleRate)
            this._warn(
              "当前已设置采样率" +
                (e.sampleRate || this.sampleRate) +
                "，未被采集",
            );
          else if ((e = this._enhanceOpitons(e)).pid) {
            for (var t = n(e), i = !1, a = 0; a < this._tracked.length; a++)
              if (this._tracked[a] === t) {
                i = !0;
                break;
              }
            if (
              (null == e.oncePerSession
                ? this.oncePerSession
                : e.oncePerSession) &&
              i
            )
              this._warn("当前由于 OncePerSession 策略，未被采集");
            else if (
              this.msgWhitelist &&
              null !== this.msgWhitelist.exec(e.msg)
            )
              this._warn("当前由于 msgWhitelist 过滤，未被采集");
            else if (
              this.urlWhitelist &&
              null !== this.urlWhitelist.exec(e.page)
            )
              this._warn("当前由于 urlWhitelist 过滤，未被采集");
            else {
              if ("function" == typeof this.beforeLog) {
                var r;
                try {
                  r = this.beforeLog(e);
                } catch (e) {}
                if (!1 === r)
                  return void this._warn(
                    "当前由于 beforeLog 返回 false，未被采集",
                  );
                "object" == typeof r && (e = r);
              }
              if (
                (this._tracked.push(t),
                this.consoleDisplay && this._warn(e.msg),
                !this._checkRequiredFields())
              )
                return (
                  this._pushWaitingQueue(e),
                  void this._warn(
                    "当前由于 requiredFields 未设置完成，打点请求被暂时缓存",
                  )
                );
              this._postData(e);
            }
          } else this._warn("未配置 pid，请求未发送");
        },
        _checkRequiredFields: function () {
          for (var e = 0; e < this.requiredFields.length; e++) {
            var t = this.requiredFields[e];
            if (void 0 === this.userOptions[t]) return !1;
          }
          return !0;
        },
        _popWaitingQueue: function () {
          if (this._logWaitingQueue && this._logWaitingQueue.length)
            for (var e = 0; e < this._logWaitingQueue.length; e++) {
              var t = this._logWaitingQueue[e];
              (r(t, this._enhanceOpitonsByUser(this.userOptions), !0),
                this._postData(t));
            }
          this._logWaitingQueue = [];
        },
        _pushWaitingQueue: function (e) {
          this._logWaitingQueue.push(e);
        },
        _enhanceOpitonsByUser: function (e) {
          return (
            e.uid || (e.uid = this.uidResolver()),
            e.pid || (e.pid = this.pid),
            e.rel || (e.rel = this.releaseResolver()),
            e.ua || (e.ua = this.uaParser(b ? b.userAgent : "")),
            e
          );
        },
        _enhanceOpitonsCommon: function (e) {
          return (
            ((e = this._enhanceOpitonsByUser(e)).delay = parseFloat(
              ((+new Date() - x) / 1e3).toFixed(2),
            )),
            (e.tracker_ver = this.VERSION),
            (e.patch_ver = this.PATCH_VERSION || "-"),
            e
          );
        },
        _enhanceOpitonsDOM: function (e) {
          if (!T) return e;
          (e.page || (e.page = S.location.href.split("?")[0]),
            e.query ||
              (e.query = p.stringify(
                p.parse(window.location.search),
                e.ignoredQueries,
              )),
            e.hash || (e.hash = window.location.hash),
            e.title || (e.title = T.title),
            e.spm_a || (e.spm_a = h().a),
            e.spm_b || (e.spm_b = h().b),
            e.scr || (e.scr = s()),
            (e.raw_ua = b ? b.userAgent : ""));
          var t = (T.referrer || "").split("?"),
            i = t[0],
            a =
              2 === t.length
                ? p.stringify(p.parse(t[1]), e.ignoredQueries)
                : "";
          return (
            2 === t.length && a.length > 0
              ? (e.referrer = i + "?" + a)
              : (e.referrer = i),
            (e.last_pos = this._pos),
            e
          );
        },
        _enhanceOpitons: function (e) {
          return (
            (e = this._enhanceOpitonsCommon(e)),
            (e = this._enhanceOpitonsDOM(e))
          );
        },
        _warn: function () {
          if (
            "object" == typeof S &&
            S.console &&
            "function" == typeof S.console.warn &&
            this.debug
          ) {
            var e = Array.prototype.slice.call(arguments);
            S.console.warn.apply(
              null,
              ["[Tracker Debug] " + e[0]].concat(e.slice(1)),
            );
          }
        },
        _hotPatch: function () {
          if (S && T && !this.noDOM) {
            if (y && S.__trackerPatch) return;
            y = !0;
            var e = Math.random();
            if (S.localStorage && S.localStorage.getItem) {
              var t = S.localStorage.getItem("__tracker_patch__"),
                i = +new Date();
              if (t && i - parseInt(t, 10) < 432e5) e = t;
              else {
                e = i;
                try {
                  S.localStorage.setItem("__tracker_patch__", i);
                } catch (e) {}
              }
            }
            var a = T.createElement("script");
            ((a.src = "assets/js/tracker-patch.index.js" + e),
              (a.async = !0),
              (a.crossOrigin = !0),
              (a.id = "tracker-patch"),
              (T.head || T.body).appendChild(a));
            var r = this;
            S.__trackerPatch = function () {
              return r;
            };
          }
        },
      }),
      (e.exports = A));
  },
  function (e, t) {
    function i() {
      return (
        (e.exports = i =
          Object.assign ||
          function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var i = arguments[t];
              for (var a in i)
                Object.prototype.hasOwnProperty.call(i, a) && (e[a] = i[a]);
            }
            return e;
          }),
        i.apply(this, arguments)
      );
    }
    e.exports = i;
  },
  function (e, t, i) {
    e.exports = i(110);
  },
  function (e, t, i) {
    "use strict";
    var a = i(8),
      r = i(3),
      o = i(42),
      n = i(4),
      s = i(43),
      c = i(14),
      l = i(65),
      u = i(66),
      h = i(68),
      d = i(1)("isConcatSpreadable"),
      m = !r(function () {
        var e = [];
        return ((e[d] = !1), e.concat()[0] !== e);
      }),
      p = h("concat"),
      v = function (e) {
        if (!n(e)) return !1;
        var t = e[d];
        return void 0 !== t ? !!t : o(e);
      };
    a(
      { target: "Array", proto: !0, forced: !m || !p },
      {
        concat: function (e) {
          var t,
            i,
            a,
            r,
            o,
            n = s(this),
            h = u(n, 0),
            d = 0;
          for (t = -1, a = arguments.length; t < a; t++)
            if (((o = -1 === t ? n : arguments[t]), v(o))) {
              if (d + (r = c(o.length)) > 9007199254740991)
                throw TypeError("Maximum allowed index exceeded");
              for (i = 0; i < r; i++, d++) i in o && l(h, d, o[i]);
            } else {
              if (d >= 9007199254740991)
                throw TypeError("Maximum allowed index exceeded");
              l(h, d++, o);
            }
          return ((h.length = d), h);
        },
      },
    );
  },
  function (e, t, i) {
    "use strict";
    var a = {}.propertyIsEnumerable,
      r = Object.getOwnPropertyDescriptor,
      o = r && !a.call({ 1: 2 }, 1);
    t.f = o
      ? function (e) {
          var t = r(this, e);
          return !!t && t.enumerable;
        }
      : a;
  },
  function (e, t, i) {
    var a = i(0),
      r = i(35),
      o = a.WeakMap;
    e.exports = "function" == typeof o && /native code/.test(r.call(o));
  },
  function (e, t, i) {
    var a = i(18),
      r = i(37),
      o = a("keys");
    e.exports = function (e) {
      return o[e] || (o[e] = r(e));
    };
  },
  function (e, t, i) {
    var a = i(10),
      r = i(59),
      o = i(22),
      n = i(11);
    e.exports = function (e, t) {
      for (var i = r(t), s = n.f, c = o.f, l = 0; l < i.length; l++) {
        var u = i[l];
        a(e, u) || s(e, u, c(t, u));
      }
    };
  },
  function (e, t, i) {
    var a = i(19),
      r = i(60),
      o = i(64),
      n = i(6);
    e.exports =
      a("Reflect", "ownKeys") ||
      function (e) {
        var t = r.f(n(e)),
          i = o.f;
        return i ? t.concat(i(e)) : t;
      };
  },
  function (e, t, i) {
    var a = i(61),
      r = i(63).concat("length", "prototype");
    t.f =
      Object.getOwnPropertyNames ||
      function (e) {
        return a(e, r);
      };
  },
  function (e, t, i) {
    var a = i(10),
      r = i(24),
      o = i(40).indexOf,
      n = i(38);
    e.exports = function (e, t) {
      var i,
        s = r(e),
        c = 0,
        l = [];
      for (i in s) !a(n, i) && a(s, i) && l.push(i);
      for (; t.length > c; ) a(s, (i = t[c++])) && (~o(l, i) || l.push(i));
      return l;
    };
  },
  function (e, t, i) {
    var a = i(27),
      r = Math.max,
      o = Math.min;
    e.exports = function (e, t) {
      var i = a(e);
      return i < 0 ? r(i + t, 0) : o(i, t);
    };
  },
  function (e, t) {
    e.exports = [
      "constructor",
      "hasOwnProperty",
      "isPrototypeOf",
      "propertyIsEnumerable",
      "toLocaleString",
      "toString",
      "valueOf",
    ];
  },
  function (e, t) {
    t.f = Object.getOwnPropertySymbols;
  },
  function (e, t, i) {
    "use strict";
    var a = i(25),
      r = i(11),
      o = i(23);
    e.exports = function (e, t, i) {
      var n = a(t);
      n in e ? r.f(e, n, o(0, i)) : (e[n] = i);
    };
  },
  function (e, t, i) {
    var a = i(4),
      r = i(42),
      o = i(1)("species");
    e.exports = function (e, t) {
      var i;
      return (
        r(e) &&
          ("function" != typeof (i = e.constructor) ||
          (i !== Array && !r(i.prototype))
            ? a(i) && null === (i = i[o]) && (i = void 0)
            : (i = void 0)),
        new (void 0 === i ? Array : i)(0 === t ? 0 : t)
      );
    };
  },
  function (e, t, i) {
    var a = i(3);
    e.exports =
      !!Object.getOwnPropertySymbols &&
      !a(function () {
        return !String(Symbol());
      });
  },
  function (e, t, i) {
    var a = i(3),
      r = i(1)("species");
    e.exports = function (e) {
      return !a(function () {
        var t = [];
        return (
          ((t.constructor = {})[r] = function () {
            return { foo: 1 };
          }),
          1 !== t[e](Boolean).foo
        );
      });
    };
  },
  function (e, t, i) {
    "use strict";
    var a = i(8),
      r = i(40).indexOf,
      o = i(44),
      n = [].indexOf,
      s = !!n && 1 / [1].indexOf(1, -0) < 0,
      c = o("indexOf");
    a(
      { target: "Array", proto: !0, forced: s || c },
      {
        indexOf: function (e) {
          return s
            ? n.apply(this, arguments) || 0
            : r(this, e, arguments.length > 1 ? arguments[1] : void 0);
        },
      },
    );
  },
  function (e, t, i) {
    "use strict";
    var a = i(8),
      r = i(71).left;
    a(
      { target: "Array", proto: !0, forced: i(44)("reduce") },
      {
        reduce: function (e) {
          return r(
            this,
            e,
            arguments.length,
            arguments.length > 1 ? arguments[1] : void 0,
          );
        },
      },
    );
  },
  function (e, t, i) {
    var a = i(15),
      r = i(43),
      o = i(31),
      n = i(14),
      s = function (e) {
        return function (t, i, s, c) {
          a(i);
          var l = r(t),
            u = o(l),
            h = n(l.length),
            d = e ? h - 1 : 0,
            m = e ? -1 : 1;
          if (s < 2)
            for (;;) {
              if (d in u) {
                ((c = u[d]), (d += m));
                break;
              }
              if (((d += m), e ? d < 0 : h <= d))
                throw TypeError("Reduce of empty array with no initial value");
            }
          for (; e ? d >= 0 : h > d; d += m) d in u && (c = i(c, u[d], d, l));
          return c;
        };
      };
    e.exports = { left: s(!1), right: s(!0) };
  },
  function (e, t, i) {
    var a = i(9),
      r = i(11).f,
      o = Function.prototype,
      n = o.toString,
      s = /^\s*function ([^ (]*)/;
    !a ||
      "name" in o ||
      r(o, "name", {
        configurable: !0,
        get: function () {
          try {
            return n.call(this).match(s)[1];
          } catch (e) {
            return "";
          }
        },
      });
  },
  function (e, t, i) {
    var a = i(17),
      r = i(74),
      o = Object.prototype;
    r !== o.toString && a(o, "toString", r, { unsafe: !0 });
  },
  function (e, t, i) {
    "use strict";
    var a = i(45),
      r = {};
    ((r[i(1)("toStringTag")] = "z"),
      (e.exports =
        "[object z]" !== String(r)
          ? function () {
              return "[object " + a(this) + "]";
            }
          : r.toString));
  },
  function (e, t, i) {
    "use strict";
    var a,
      r,
      o,
      n = i(8),
      s = i(34),
      c = i(0),
      l = i(39),
      u = i(76),
      h = i(77),
      d = i(78),
      m = i(4),
      p = i(15),
      v = i(79),
      f = i(5),
      S = i(80),
      T = i(84),
      b = i(48),
      g = i(49).set,
      y = i(86),
      C = i(87),
      w = i(88),
      G = i(50),
      H = i(89),
      x = i(28),
      M = i(36),
      A = i(41),
      E = i(1)("species"),
      O = "Promise",
      I = M.get,
      L = M.set,
      P = M.getterFor(O),
      D = c.Promise,
      N = c.TypeError,
      X = c.document,
      R = c.process,
      k = c.fetch,
      B = R && R.versions,
      W = (B && B.v8) || "",
      _ = G.f,
      V = _,
      U = "process" == f(R),
      F = !!(X && X.createEvent && c.dispatchEvent),
      Z = A(O, function () {
        var e = D.resolve(1),
          t = function () {},
          i = ((e.constructor = {})[E] = function (e) {
            e(t, t);
          });
        return !(
          (U || "function" == typeof PromiseRejectionEvent) &&
          (!s || e.finally) &&
          e.then(t) instanceof i &&
          0 !== W.indexOf("6.6") &&
          -1 === x.indexOf("Chrome/66")
        );
      }),
      K =
        Z ||
        !T(function (e) {
          D.all(e).catch(function () {});
        }),
      j = function (e) {
        var t;
        return !(!m(e) || "function" != typeof (t = e.then)) && t;
      },
      z = function (e, t, i) {
        if (!t.notified) {
          t.notified = !0;
          var a = t.reactions;
          y(function () {
            for (var r = t.value, o = 1 == t.state, n = 0; a.length > n; ) {
              var s,
                c,
                l,
                u = a[n++],
                h = o ? u.ok : u.fail,
                d = u.resolve,
                m = u.reject,
                p = u.domain;
              try {
                h
                  ? (o || (2 === t.rejection && $(e, t), (t.rejection = 1)),
                    !0 === h
                      ? (s = r)
                      : (p && p.enter(), (s = h(r)), p && (p.exit(), (l = !0))),
                    s === u.promise
                      ? m(N("Promise-chain cycle"))
                      : (c = j(s))
                        ? c.call(s, d, m)
                        : d(s))
                  : m(r);
              } catch (e) {
                (p && !l && p.exit(), m(e));
              }
            }
            ((t.reactions = []),
              (t.notified = !1),
              i && !t.rejection && Q(e, t));
          });
        }
      },
      Y = function (e, t, i) {
        var a, r;
        (F
          ? (((a = X.createEvent("Event")).promise = t),
            (a.reason = i),
            a.initEvent(e, !1, !0),
            c.dispatchEvent(a))
          : (a = { promise: t, reason: i }),
          (r = c["on" + e])
            ? r(a)
            : "unhandledrejection" === e &&
              w("Unhandled promise rejection", i));
      },
      Q = function (e, t) {
        g.call(c, function () {
          var i,
            a = t.value;
          if (
            q(t) &&
            ((i = H(function () {
              U
                ? R.emit("unhandledRejection", a, e)
                : Y("unhandledrejection", e, a);
            })),
            (t.rejection = U || q(t) ? 2 : 1),
            i.error)
          )
            throw i.value;
        });
      },
      q = function (e) {
        return 1 !== e.rejection && !e.parent;
      },
      $ = function (e, t) {
        g.call(c, function () {
          U ? R.emit("rejectionHandled", e) : Y("rejectionhandled", e, t.value);
        });
      },
      J = function (e, t, i, a) {
        return function (r) {
          e(t, i, r, a);
        };
      },
      ee = function (e, t, i, a) {
        t.done ||
          ((t.done = !0),
          a && (t = a),
          (t.value = i),
          (t.state = 2),
          z(e, t, !0));
      },
      te = function (e, t, i, a) {
        if (!t.done) {
          ((t.done = !0), a && (t = a));
          try {
            if (e === i) throw N("Promise can't be resolved itself");
            var r = j(i);
            r
              ? y(function () {
                  var a = { done: !1 };
                  try {
                    r.call(i, J(te, e, a, t), J(ee, e, a, t));
                  } catch (i) {
                    ee(e, a, i, t);
                  }
                })
              : ((t.value = i), (t.state = 1), z(e, t, !1));
          } catch (i) {
            ee(e, { done: !1 }, i, t);
          }
        }
      };
    (Z &&
      ((D = function (e) {
        (v(this, D, O), p(e), a.call(this));
        var t = I(this);
        try {
          e(J(te, this, t), J(ee, this, t));
        } catch (e) {
          ee(this, t, e);
        }
      }),
      ((a = function (e) {
        L(this, {
          type: O,
          done: !1,
          notified: !1,
          parent: !1,
          reactions: [],
          rejection: !1,
          state: 0,
          value: void 0,
        });
      }).prototype = u(D.prototype, {
        then: function (e, t) {
          var i = P(this),
            a = _(b(this, D));
          return (
            (a.ok = "function" != typeof e || e),
            (a.fail = "function" == typeof t && t),
            (a.domain = U ? R.domain : void 0),
            (i.parent = !0),
            i.reactions.push(a),
            0 != i.state && z(this, i, !1),
            a.promise
          );
        },
        catch: function (e) {
          return this.then(void 0, e);
        },
      })),
      (r = function () {
        var e = new a(),
          t = I(e);
        ((this.promise = e),
          (this.resolve = J(te, e, t)),
          (this.reject = J(ee, e, t)));
      }),
      (G.f = _ =
        function (e) {
          return e === D || e === o ? new r(e) : V(e);
        }),
      s ||
        "function" != typeof k ||
        n(
          { global: !0, enumerable: !0, forced: !0 },
          {
            fetch: function (e) {
              return C(D, k.apply(c, arguments));
            },
          },
        )),
      n({ global: !0, wrap: !0, forced: Z }, { Promise: D }),
      h(D, O, !1, !0),
      d(O),
      (o = l.Promise),
      n(
        { target: O, stat: !0, forced: Z },
        {
          reject: function (e) {
            var t = _(this);
            return (t.reject.call(void 0, e), t.promise);
          },
        },
      ),
      n(
        { target: O, stat: !0, forced: s || Z },
        {
          resolve: function (e) {
            return C(s && this === o ? D : this, e);
          },
        },
      ),
      n(
        { target: O, stat: !0, forced: K },
        {
          all: function (e) {
            var t = this,
              i = _(t),
              a = i.resolve,
              r = i.reject,
              o = H(function () {
                var i = p(t.resolve),
                  o = [],
                  n = 0,
                  s = 1;
                (S(e, function (e) {
                  var c = n++,
                    l = !1;
                  (o.push(void 0),
                    s++,
                    i.call(t, e).then(function (e) {
                      l || ((l = !0), (o[c] = e), --s || a(o));
                    }, r));
                }),
                  --s || a(o));
              });
            return (o.error && r(o.value), i.promise);
          },
          race: function (e) {
            var t = this,
              i = _(t),
              a = i.reject,
              r = H(function () {
                var r = p(t.resolve);
                S(e, function (e) {
                  r.call(t, e).then(i.resolve, a);
                });
              });
            return (r.error && a(r.value), i.promise);
          },
        },
      ));
  },
  function (e, t, i) {
    var a = i(17);
    e.exports = function (e, t, i) {
      for (var r in t) a(e, r, t[r], i);
      return e;
    };
  },
  function (e, t, i) {
    var a = i(11).f,
      r = i(10),
      o = i(1)("toStringTag");
    e.exports = function (e, t, i) {
      e &&
        !r((e = i ? e : e.prototype), o) &&
        a(e, o, { configurable: !0, value: t });
    };
  },
  function (e, t, i) {
    "use strict";
    var a = i(19),
      r = i(11),
      o = i(1),
      n = i(9),
      s = o("species");
    e.exports = function (e) {
      var t = a(e),
        i = r.f;
      n &&
        t &&
        !t[s] &&
        i(t, s, {
          configurable: !0,
          get: function () {
            return this;
          },
        });
    };
  },
  function (e, t) {
    e.exports = function (e, t, i) {
      if (!(e instanceof t))
        throw TypeError("Incorrect " + (i ? i + " " : "") + "invocation");
      return e;
    };
  },
  function (e, t, i) {
    var a = i(6),
      r = i(81),
      o = i(14),
      n = i(47),
      s = i(82),
      c = i(83),
      l = function (e, t) {
        ((this.stopped = e), (this.result = t));
      };
    (e.exports = function (e, t, i, u, h) {
      var d,
        m,
        p,
        v,
        f,
        S,
        T = n(t, i, u ? 2 : 1);
      if (h) d = e;
      else {
        if ("function" != typeof (m = s(e)))
          throw TypeError("Target is not iterable");
        if (r(m)) {
          for (p = 0, v = o(e.length); v > p; p++)
            if ((f = u ? T(a((S = e[p]))[0], S[1]) : T(e[p])) && f instanceof l)
              return f;
          return new l(!1);
        }
        d = m.call(e);
      }
      for (; !(S = d.next()).done; )
        if ((f = c(d, T, S.value, u)) && f instanceof l) return f;
      return new l(!1);
    }).stop = function (e) {
      return new l(!0, e);
    };
  },
  function (e, t, i) {
    var a = i(1),
      r = i(46),
      o = a("iterator"),
      n = Array.prototype;
    e.exports = function (e) {
      return void 0 !== e && (r.Array === e || n[o] === e);
    };
  },
  function (e, t, i) {
    var a = i(45),
      r = i(46),
      o = i(1)("iterator");
    e.exports = function (e) {
      if (null != e) return e[o] || e["@@iterator"] || r[a(e)];
    };
  },
  function (e, t, i) {
    var a = i(6);
    e.exports = function (e, t, i, r) {
      try {
        return r ? t(a(i)[0], i[1]) : t(i);
      } catch (t) {
        var o = e.return;
        throw (void 0 !== o && a(o.call(e)), t);
      }
    };
  },
  function (e, t, i) {
    var a = i(1)("iterator"),
      r = !1;
    try {
      var o = 0,
        n = {
          next: function () {
            return { done: !!o++ };
          },
          return: function () {
            r = !0;
          },
        };
      ((n[a] = function () {
        return this;
      }),
        Array.from(n, function () {
          throw 2;
        }));
    } catch (e) {}
    e.exports = function (e, t) {
      if (!t && !r) return !1;
      var i = !1;
      try {
        var o = {};
        ((o[a] = function () {
          return {
            next: function () {
              return { done: (i = !0) };
            },
          };
        }),
          e(o));
      } catch (e) {}
      return i;
    };
  },
  function (e, t, i) {
    var a = i(19);
    e.exports = a("document", "documentElement");
  },
  function (e, t, i) {
    var a,
      r,
      o,
      n,
      s,
      c,
      l,
      u = i(0),
      h = i(22).f,
      d = i(5),
      m = i(49).set,
      p = i(28),
      v = u.MutationObserver || u.WebKitMutationObserver,
      f = u.process,
      S = u.Promise,
      T = "process" == d(f),
      b = h(u, "queueMicrotask"),
      g = b && b.value;
    (g ||
      ((a = function () {
        var e, t;
        for (T && (e = f.domain) && e.exit(); r; ) {
          ((t = r.fn), (r = r.next));
          try {
            t();
          } catch (e) {
            throw (r ? n() : (o = void 0), e);
          }
        }
        ((o = void 0), e && e.enter());
      }),
      T
        ? (n = function () {
            f.nextTick(a);
          })
        : v && !/(iphone|ipod|ipad).*applewebkit/i.test(p)
          ? ((s = !0),
            (c = document.createTextNode("")),
            new v(a).observe(c, { characterData: !0 }),
            (n = function () {
              c.data = s = !s;
            }))
          : S && S.resolve
            ? ((l = S.resolve(void 0)),
              (n = function () {
                l.then(a);
              }))
            : (n = function () {
                m.call(u, a);
              })),
      (e.exports =
        g ||
        function (e) {
          var t = { fn: e, next: void 0 };
          (o && (o.next = t), r || ((r = t), n()), (o = t));
        }));
  },
  function (e, t, i) {
    var a = i(6),
      r = i(4),
      o = i(50);
    e.exports = function (e, t) {
      if ((a(e), r(t) && t.constructor === e)) return t;
      var i = o.f(e);
      return ((0, i.resolve)(t), i.promise);
    };
  },
  function (e, t, i) {
    var a = i(0);
    e.exports = function (e, t) {
      var i = a.console;
      i && i.error && (1 === arguments.length ? i.error(e) : i.error(e, t));
    };
  },
  function (e, t) {
    e.exports = function (e) {
      try {
        return { error: !1, value: e() };
      } catch (e) {
        return { error: !0, value: e };
      }
    };
  },
  function (e, t, i) {
    "use strict";
    var a = i(8),
      r = i(20);
    a({ target: "RegExp", proto: !0, forced: /./.exec !== r }, { exec: r });
  },
  function (e, t, i) {
    "use strict";
    var a = i(6);
    e.exports = function () {
      var e = a(this),
        t = "";
      return (
        e.global && (t += "g"),
        e.ignoreCase && (t += "i"),
        e.multiline && (t += "m"),
        e.dotAll && (t += "s"),
        e.unicode && (t += "u"),
        e.sticky && (t += "y"),
        t
      );
    };
  },
  function (e, t, i) {
    "use strict";
    var a = i(93),
      r = i(94),
      o = i(6),
      n = i(16),
      s = i(48),
      c = i(95),
      l = i(14),
      u = i(97),
      h = i(20),
      d = i(3),
      m = [].push,
      p = Math.min,
      v = !d(function () {
        return !RegExp(4294967295, "y");
      });
    a(
      "split",
      2,
      function (e, t, i) {
        var a;
        return (
          (a =
            "c" == "abbc".split(/(b)*/)[1] ||
            4 != "test".split(/(?:)/, -1).length ||
            2 != "ab".split(/(?:ab)*/).length ||
            4 != ".".split(/(.?)(.?)/).length ||
            ".".split(/()()/).length > 1 ||
            "".split(/.?/).length
              ? function (e, i) {
                  var a = String(n(this)),
                    o = void 0 === i ? 4294967295 : i >>> 0;
                  if (0 === o) return [];
                  if (void 0 === e) return [a];
                  if (!r(e)) return t.call(a, e, o);
                  for (
                    var s,
                      c,
                      l,
                      u = [],
                      d =
                        (e.ignoreCase ? "i" : "") +
                        (e.multiline ? "m" : "") +
                        (e.unicode ? "u" : "") +
                        (e.sticky ? "y" : ""),
                      p = 0,
                      v = new RegExp(e.source, d + "g");
                    (s = h.call(v, a)) &&
                    !(
                      (c = v.lastIndex) > p &&
                      (u.push(a.slice(p, s.index)),
                      s.length > 1 &&
                        s.index < a.length &&
                        m.apply(u, s.slice(1)),
                      (l = s[0].length),
                      (p = c),
                      u.length >= o)
                    );
                  )
                    v.lastIndex === s.index && v.lastIndex++;
                  return (
                    p === a.length
                      ? (!l && v.test("")) || u.push("")
                      : u.push(a.slice(p)),
                    u.length > o ? u.slice(0, o) : u
                  );
                }
              : "0".split(void 0, 0).length
                ? function (e, i) {
                    return void 0 === e && 0 === i ? [] : t.call(this, e, i);
                  }
                : t),
          [
            function (t, i) {
              var r = n(this),
                o = null == t ? void 0 : t[e];
              return void 0 !== o ? o.call(t, r, i) : a.call(String(r), t, i);
            },
            function (e, r) {
              var n = i(a, e, this, r, a !== t);
              if (n.done) return n.value;
              var h = o(e),
                d = String(this),
                m = s(h, RegExp),
                f = h.unicode,
                S =
                  (h.ignoreCase ? "i" : "") +
                  (h.multiline ? "m" : "") +
                  (h.unicode ? "u" : "") +
                  (v ? "y" : "g"),
                T = new m(v ? h : "^(?:" + h.source + ")", S),
                b = void 0 === r ? 4294967295 : r >>> 0;
              if (0 === b) return [];
              if (0 === d.length) return null === u(T, d) ? [d] : [];
              for (var g = 0, y = 0, C = []; y < d.length; ) {
                T.lastIndex = v ? y : 0;
                var w,
                  G = u(T, v ? d : d.slice(y));
                if (
                  null === G ||
                  (w = p(l(T.lastIndex + (v ? 0 : y)), d.length)) === g
                )
                  y = c(d, y, f);
                else {
                  if ((C.push(d.slice(g, y)), C.length === b)) return C;
                  for (var H = 1; H <= G.length - 1; H++)
                    if ((C.push(G[H]), C.length === b)) return C;
                  y = g = w;
                }
              }
              return (C.push(d.slice(g)), C);
            },
          ]
        );
      },
      !v,
    );
  },
  function (e, t, i) {
    "use strict";
    var a = i(13),
      r = i(17),
      o = i(3),
      n = i(1),
      s = i(20),
      c = n("species"),
      l = !o(function () {
        var e = /./;
        return (
          (e.exec = function () {
            var e = [];
            return ((e.groups = { a: "7" }), e);
          }),
          "7" !== "".replace(e, "$<a>")
        );
      }),
      u = !o(function () {
        var e = /(?:)/,
          t = e.exec;
        e.exec = function () {
          return t.apply(this, arguments);
        };
        var i = "ab".split(e);
        return 2 !== i.length || "a" !== i[0] || "b" !== i[1];
      });
    e.exports = function (e, t, i, h) {
      var d = n(e),
        m = !o(function () {
          var t = {};
          return (
            (t[d] = function () {
              return 7;
            }),
            7 != ""[e](t)
          );
        }),
        p =
          m &&
          !o(function () {
            var t = !1,
              i = /a/;
            return (
              (i.exec = function () {
                return ((t = !0), null);
              }),
              "split" === e &&
                ((i.constructor = {}),
                (i.constructor[c] = function () {
                  return i;
                })),
              i[d](""),
              !t
            );
          });
      if (!m || !p || ("replace" === e && !l) || ("split" === e && !u)) {
        var v = /./[d],
          f = i(d, ""[e], function (e, t, i, a, r) {
            return t.exec === s
              ? m && !r
                ? { done: !0, value: v.call(t, i, a) }
                : { done: !0, value: e.call(i, t, a) }
              : { done: !1 };
          }),
          S = f[0],
          T = f[1];
        (r(String.prototype, e, S),
          r(
            RegExp.prototype,
            d,
            2 == t
              ? function (e, t) {
                  return T.call(e, this, t);
                }
              : function (e) {
                  return T.call(e, this);
                },
          ),
          h && a(RegExp.prototype[d], "sham", !0));
      }
    };
  },
  function (e, t, i) {
    var a = i(4),
      r = i(5),
      o = i(1)("match");
    e.exports = function (e) {
      var t;
      return a(e) && (void 0 !== (t = e[o]) ? !!t : "RegExp" == r(e));
    };
  },
  function (e, t, i) {
    "use strict";
    var a = i(96).charAt;
    e.exports = function (e, t, i) {
      return t + (i ? a(e, t).length : 1);
    };
  },
  function (e, t, i) {
    var a = i(27),
      r = i(16),
      o = function (e) {
        return function (t, i) {
          var o,
            n,
            s = String(r(t)),
            c = a(i),
            l = s.length;
          return c < 0 || c >= l
            ? e
              ? ""
              : void 0
            : (o = s.charCodeAt(c)) < 55296 ||
                o > 56319 ||
                c + 1 === l ||
                (n = s.charCodeAt(c + 1)) < 56320 ||
                n > 57343
              ? e
                ? s.charAt(c)
                : o
              : e
                ? s.slice(c, c + 2)
                : n - 56320 + ((o - 55296) << 10) + 65536;
        };
      };
    e.exports = { codeAt: o(!1), charAt: o(!0) };
  },
  function (e, t, i) {
    var a = i(5),
      r = i(20);
    e.exports = function (e, t) {
      var i = e.exec;
      if ("function" == typeof i) {
        var o = i.call(e, t);
        if ("object" != typeof o)
          throw TypeError(
            "RegExp exec method returned something other than an Object or null",
          );
        return o;
      }
      if ("RegExp" !== a(e))
        throw TypeError("RegExp#exec called on incompatible receiver");
      return r.call(e, t);
    };
  },
  function (e, t, i) {
    var a = i(8),
      r = i(0),
      o = i(28),
      n = [].slice,
      s = function (e) {
        return function (t, i) {
          var a = arguments.length > 2,
            r = a ? n.call(arguments, 2) : void 0;
          return e(
            a
              ? function () {
                  ("function" == typeof t ? t : Function(t)).apply(this, r);
                }
              : t,
            i,
          );
        };
      };
    a(
      { global: !0, bind: !0, forced: /MSIE .\./.test(o) },
      { setTimeout: s(r.setTimeout), setInterval: s(r.setInterval) },
    );
  },
  function (e, t) {
    e.exports = function (e) {
      if (Array.isArray(e)) return e;
    };
  },
  function (e, t) {
    e.exports = function (e, t) {
      var i = [],
        a = !0,
        r = !1,
        o = void 0;
      try {
        for (
          var n, s = e[Symbol.iterator]();
          !(a = (n = s.next()).done) && (i.push(n.value), !t || i.length !== t);
          a = !0
        );
      } catch (e) {
        ((r = !0), (o = e));
      } finally {
        try {
          a || null == s.return || s.return();
        } finally {
          if (r) throw o;
        }
      }
      return i;
    };
  },
  function (e, t) {
    e.exports = function () {
      throw new TypeError(
        "Invalid attempt to destructure non-iterable instance",
      );
    };
  },
  function (e, t, i) {
    var a = (function (e) {
      "use strict";
      var t,
        i = Object.prototype,
        a = i.hasOwnProperty,
        r = "function" == typeof Symbol ? Symbol : {},
        o = r.iterator || "@@iterator",
        n = r.asyncIterator || "@@asyncIterator",
        s = r.toStringTag || "@@toStringTag";
      function c(e, t, i, a) {
        var r = t && t.prototype instanceof v ? t : v,
          o = Object.create(r.prototype),
          n = new M(a || []);
        return (
          (o._invoke = (function (e, t, i) {
            var a = u;
            return function (r, o) {
              if (a === d) throw new Error("Generator is already running");
              if (a === m) {
                if ("throw" === r) throw o;
                return E();
              }
              for (i.method = r, i.arg = o; ; ) {
                var n = i.delegate;
                if (n) {
                  var s = G(n, i);
                  if (s) {
                    if (s === p) continue;
                    return s;
                  }
                }
                if ("next" === i.method) i.sent = i._sent = i.arg;
                else if ("throw" === i.method) {
                  if (a === u) throw ((a = m), i.arg);
                  i.dispatchException(i.arg);
                } else "return" === i.method && i.abrupt("return", i.arg);
                a = d;
                var c = l(e, t, i);
                if ("normal" === c.type) {
                  if (((a = i.done ? m : h), c.arg === p)) continue;
                  return { value: c.arg, done: i.done };
                }
                "throw" === c.type &&
                  ((a = m), (i.method = "throw"), (i.arg = c.arg));
              }
            };
          })(e, i, n)),
          o
        );
      }
      function l(e, t, i) {
        try {
          return { type: "normal", arg: e.call(t, i) };
        } catch (e) {
          return { type: "throw", arg: e };
        }
      }
      e.wrap = c;
      var u = "suspendedStart",
        h = "suspendedYield",
        d = "executing",
        m = "completed",
        p = {};
      function v() {}
      function f() {}
      function S() {}
      var T = {};
      T[o] = function () {
        return this;
      };
      var b = Object.getPrototypeOf,
        g = b && b(b(A([])));
      g && g !== i && a.call(g, o) && (T = g);
      var y = (S.prototype = v.prototype = Object.create(T));
      function C(e) {
        ["next", "throw", "return"].forEach(function (t) {
          e[t] = function (e) {
            return this._invoke(t, e);
          };
        });
      }
      function w(e) {
        var t;
        this._invoke = function (i, r) {
          function o() {
            return new Promise(function (t, o) {
              !(function t(i, r, o, n) {
                var s = l(e[i], e, r);
                if ("throw" !== s.type) {
                  var c = s.arg,
                    u = c.value;
                  return u && "object" == typeof u && a.call(u, "__await")
                    ? Promise.resolve(u.__await).then(
                        function (e) {
                          t("next", e, o, n);
                        },
                        function (e) {
                          t("throw", e, o, n);
                        },
                      )
                    : Promise.resolve(u).then(
                        function (e) {
                          ((c.value = e), o(c));
                        },
                        function (e) {
                          return t("throw", e, o, n);
                        },
                      );
                }
                n(s.arg);
              })(i, r, t, o);
            });
          }
          return (t = t ? t.then(o, o) : o());
        };
      }
      function G(e, i) {
        var a = e.iterator[i.method];
        if (a === t) {
          if (((i.delegate = null), "throw" === i.method)) {
            if (
              e.iterator.return &&
              ((i.method = "return"),
              (i.arg = t),
              G(e, i),
              "throw" === i.method)
            )
              return p;
            ((i.method = "throw"),
              (i.arg = new TypeError(
                "The iterator does not provide a 'throw' method",
              )));
          }
          return p;
        }
        var r = l(a, e.iterator, i.arg);
        if ("throw" === r.type)
          return (
            (i.method = "throw"),
            (i.arg = r.arg),
            (i.delegate = null),
            p
          );
        var o = r.arg;
        return o
          ? o.done
            ? ((i[e.resultName] = o.value),
              (i.next = e.nextLoc),
              "return" !== i.method && ((i.method = "next"), (i.arg = t)),
              (i.delegate = null),
              p)
            : o
          : ((i.method = "throw"),
            (i.arg = new TypeError("iterator result is not an object")),
            (i.delegate = null),
            p);
      }
      function H(e) {
        var t = { tryLoc: e[0] };
        (1 in e && (t.catchLoc = e[1]),
          2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
          this.tryEntries.push(t));
      }
      function x(e) {
        var t = e.completion || {};
        ((t.type = "normal"), delete t.arg, (e.completion = t));
      }
      function M(e) {
        ((this.tryEntries = [{ tryLoc: "root" }]),
          e.forEach(H, this),
          this.reset(!0));
      }
      function A(e) {
        if (e) {
          var i = e[o];
          if (i) return i.call(e);
          if ("function" == typeof e.next) return e;
          if (!isNaN(e.length)) {
            var r = -1,
              n = function i() {
                for (; ++r < e.length; )
                  if (a.call(e, r)) return ((i.value = e[r]), (i.done = !1), i);
                return ((i.value = t), (i.done = !0), i);
              };
            return (n.next = n);
          }
        }
        return { next: E };
      }
      function E() {
        return { value: t, done: !0 };
      }
      return (
        (f.prototype = y.constructor = S),
        (S.constructor = f),
        (S[s] = f.displayName = "GeneratorFunction"),
        (e.isGeneratorFunction = function (e) {
          var t = "function" == typeof e && e.constructor;
          return (
            !!t &&
            (t === f || "GeneratorFunction" === (t.displayName || t.name))
          );
        }),
        (e.mark = function (e) {
          return (
            Object.setPrototypeOf
              ? Object.setPrototypeOf(e, S)
              : ((e.__proto__ = S), s in e || (e[s] = "GeneratorFunction")),
            (e.prototype = Object.create(y)),
            e
          );
        }),
        (e.awrap = function (e) {
          return { __await: e };
        }),
        C(w.prototype),
        (w.prototype[n] = function () {
          return this;
        }),
        (e.AsyncIterator = w),
        (e.async = function (t, i, a, r) {
          var o = new w(c(t, i, a, r));
          return e.isGeneratorFunction(i)
            ? o
            : o.next().then(function (e) {
                return e.done ? e.value : o.next();
              });
        }),
        C(y),
        (y[s] = "Generator"),
        (y[o] = function () {
          return this;
        }),
        (y.toString = function () {
          return "[object Generator]";
        }),
        (e.keys = function (e) {
          var t = [];
          for (var i in e) t.push(i);
          return (
            t.reverse(),
            function i() {
              for (; t.length; ) {
                var a = t.pop();
                if (a in e) return ((i.value = a), (i.done = !1), i);
              }
              return ((i.done = !0), i);
            }
          );
        }),
        (e.values = A),
        (M.prototype = {
          constructor: M,
          reset: function (e) {
            if (
              ((this.prev = 0),
              (this.next = 0),
              (this.sent = this._sent = t),
              (this.done = !1),
              (this.delegate = null),
              (this.method = "next"),
              (this.arg = t),
              this.tryEntries.forEach(x),
              !e)
            )
              for (var i in this)
                "t" === i.charAt(0) &&
                  a.call(this, i) &&
                  !isNaN(+i.slice(1)) &&
                  (this[i] = t);
          },
          stop: function () {
            this.done = !0;
            var e = this.tryEntries[0].completion;
            if ("throw" === e.type) throw e.arg;
            return this.rval;
          },
          dispatchException: function (e) {
            if (this.done) throw e;
            var i = this;
            function r(a, r) {
              return (
                (s.type = "throw"),
                (s.arg = e),
                (i.next = a),
                r && ((i.method = "next"), (i.arg = t)),
                !!r
              );
            }
            for (var o = this.tryEntries.length - 1; o >= 0; --o) {
              var n = this.tryEntries[o],
                s = n.completion;
              if ("root" === n.tryLoc) return r("end");
              if (n.tryLoc <= this.prev) {
                var c = a.call(n, "catchLoc"),
                  l = a.call(n, "finallyLoc");
                if (c && l) {
                  if (this.prev < n.catchLoc) return r(n.catchLoc, !0);
                  if (this.prev < n.finallyLoc) return r(n.finallyLoc);
                } else if (c) {
                  if (this.prev < n.catchLoc) return r(n.catchLoc, !0);
                } else {
                  if (!l)
                    throw new Error("try statement without catch or finally");
                  if (this.prev < n.finallyLoc) return r(n.finallyLoc);
                }
              }
            }
          },
          abrupt: function (e, t) {
            for (var i = this.tryEntries.length - 1; i >= 0; --i) {
              var r = this.tryEntries[i];
              if (
                r.tryLoc <= this.prev &&
                a.call(r, "finallyLoc") &&
                this.prev < r.finallyLoc
              ) {
                var o = r;
                break;
              }
            }
            o &&
              ("break" === e || "continue" === e) &&
              o.tryLoc <= t &&
              t <= o.finallyLoc &&
              (o = null);
            var n = o ? o.completion : {};
            return (
              (n.type = e),
              (n.arg = t),
              o
                ? ((this.method = "next"), (this.next = o.finallyLoc), p)
                : this.complete(n)
            );
          },
          complete: function (e, t) {
            if ("throw" === e.type) throw e.arg;
            return (
              "break" === e.type || "continue" === e.type
                ? (this.next = e.arg)
                : "return" === e.type
                  ? ((this.rval = this.arg = e.arg),
                    (this.method = "return"),
                    (this.next = "end"))
                  : "normal" === e.type && t && (this.next = t),
              p
            );
          },
          finish: function (e) {
            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
              var i = this.tryEntries[t];
              if (i.finallyLoc === e)
                return (this.complete(i.completion, i.afterLoc), x(i), p);
            }
          },
          catch: function (e) {
            for (var t = this.tryEntries.length - 1; t >= 0; --t) {
              var i = this.tryEntries[t];
              if (i.tryLoc === e) {
                var a = i.completion;
                if ("throw" === a.type) {
                  var r = a.arg;
                  x(i);
                }
                return r;
              }
            }
            throw new Error("illegal catch attempt");
          },
          delegateYield: function (e, i, a) {
            return (
              (this.delegate = { iterator: A(e), resultName: i, nextLoc: a }),
              "next" === this.method && (this.arg = t),
              p
            );
          },
        }),
        e
      );
    })(e.exports);
    try {
      regeneratorRuntime = a;
    } catch (e) {
      Function("r", "regeneratorRuntime = r")(a);
    }
  },
  function (e, t) {
    !(function (t) {
      "use strict";
      var i,
        a = Object.prototype,
        r = a.hasOwnProperty,
        o = "function" == typeof Symbol ? Symbol : {},
        n = o.iterator || "@@iterator",
        s = o.asyncIterator || "@@asyncIterator",
        c = o.toStringTag || "@@toStringTag",
        l = "object" == typeof e,
        u = t.regeneratorRuntime;
      if (u) l && (e.exports = u);
      else {
        (u = t.regeneratorRuntime = l ? e.exports : {}).wrap = g;
        var h = "suspendedStart",
          d = "suspendedYield",
          m = "executing",
          p = "completed",
          v = {},
          f = {};
        f[n] = function () {
          return this;
        };
        var S = Object.getPrototypeOf,
          T = S && S(S(I([])));
        T && T !== a && r.call(T, n) && (f = T);
        var b = (G.prototype = C.prototype = Object.create(f));
        ((w.prototype = b.constructor = G),
          (G.constructor = w),
          (G[c] = w.displayName = "GeneratorFunction"),
          (u.isGeneratorFunction = function (e) {
            var t = "function" == typeof e && e.constructor;
            return (
              !!t &&
              (t === w || "GeneratorFunction" === (t.displayName || t.name))
            );
          }),
          (u.mark = function (e) {
            return (
              Object.setPrototypeOf
                ? Object.setPrototypeOf(e, G)
                : ((e.__proto__ = G), c in e || (e[c] = "GeneratorFunction")),
              (e.prototype = Object.create(b)),
              e
            );
          }),
          (u.awrap = function (e) {
            return { __await: e };
          }),
          H(x.prototype),
          (x.prototype[s] = function () {
            return this;
          }),
          (u.AsyncIterator = x),
          (u.async = function (e, t, i, a) {
            var r = new x(g(e, t, i, a));
            return u.isGeneratorFunction(t)
              ? r
              : r.next().then(function (e) {
                  return e.done ? e.value : r.next();
                });
          }),
          H(b),
          (b[c] = "Generator"),
          (b[n] = function () {
            return this;
          }),
          (b.toString = function () {
            return "[object Generator]";
          }),
          (u.keys = function (e) {
            var t = [];
            for (var i in e) t.push(i);
            return (
              t.reverse(),
              function i() {
                for (; t.length; ) {
                  var a = t.pop();
                  if (a in e) return ((i.value = a), (i.done = !1), i);
                }
                return ((i.done = !0), i);
              }
            );
          }),
          (u.values = I),
          (O.prototype = {
            constructor: O,
            reset: function (e) {
              if (
                ((this.prev = 0),
                (this.next = 0),
                (this.sent = this._sent = i),
                (this.done = !1),
                (this.delegate = null),
                (this.method = "next"),
                (this.arg = i),
                this.tryEntries.forEach(E),
                !e)
              )
                for (var t in this)
                  "t" === t.charAt(0) &&
                    r.call(this, t) &&
                    !isNaN(+t.slice(1)) &&
                    (this[t] = i);
            },
            stop: function () {
              this.done = !0;
              var e = this.tryEntries[0].completion;
              if ("throw" === e.type) throw e.arg;
              return this.rval;
            },
            dispatchException: function (e) {
              if (this.done) throw e;
              var t = this;
              function a(a, r) {
                return (
                  (s.type = "throw"),
                  (s.arg = e),
                  (t.next = a),
                  r && ((t.method = "next"), (t.arg = i)),
                  !!r
                );
              }
              for (var o = this.tryEntries.length - 1; o >= 0; --o) {
                var n = this.tryEntries[o],
                  s = n.completion;
                if ("root" === n.tryLoc) return a("end");
                if (n.tryLoc <= this.prev) {
                  var c = r.call(n, "catchLoc"),
                    l = r.call(n, "finallyLoc");
                  if (c && l) {
                    if (this.prev < n.catchLoc) return a(n.catchLoc, !0);
                    if (this.prev < n.finallyLoc) return a(n.finallyLoc);
                  } else if (c) {
                    if (this.prev < n.catchLoc) return a(n.catchLoc, !0);
                  } else {
                    if (!l)
                      throw new Error("try statement without catch or finally");
                    if (this.prev < n.finallyLoc) return a(n.finallyLoc);
                  }
                }
              }
            },
            abrupt: function (e, t) {
              for (var i = this.tryEntries.length - 1; i >= 0; --i) {
                var a = this.tryEntries[i];
                if (
                  a.tryLoc <= this.prev &&
                  r.call(a, "finallyLoc") &&
                  this.prev < a.finallyLoc
                ) {
                  var o = a;
                  break;
                }
              }
              o &&
                ("break" === e || "continue" === e) &&
                o.tryLoc <= t &&
                t <= o.finallyLoc &&
                (o = null);
              var n = o ? o.completion : {};
              return (
                (n.type = e),
                (n.arg = t),
                o
                  ? ((this.method = "next"), (this.next = o.finallyLoc), v)
                  : this.complete(n)
              );
            },
            complete: function (e, t) {
              if ("throw" === e.type) throw e.arg;
              return (
                "break" === e.type || "continue" === e.type
                  ? (this.next = e.arg)
                  : "return" === e.type
                    ? ((this.rval = this.arg = e.arg),
                      (this.method = "return"),
                      (this.next = "end"))
                    : "normal" === e.type && t && (this.next = t),
                v
              );
            },
            finish: function (e) {
              for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var i = this.tryEntries[t];
                if (i.finallyLoc === e)
                  return (this.complete(i.completion, i.afterLoc), E(i), v);
              }
            },
            catch: function (e) {
              for (var t = this.tryEntries.length - 1; t >= 0; --t) {
                var i = this.tryEntries[t];
                if (i.tryLoc === e) {
                  var a = i.completion;
                  if ("throw" === a.type) {
                    var r = a.arg;
                    E(i);
                  }
                  return r;
                }
              }
              throw new Error("illegal catch attempt");
            },
            delegateYield: function (e, t, a) {
              return (
                (this.delegate = { iterator: I(e), resultName: t, nextLoc: a }),
                "next" === this.method && (this.arg = i),
                v
              );
            },
          }));
      }
      function g(e, t, i, a) {
        var r = t && t.prototype instanceof C ? t : C,
          o = Object.create(r.prototype),
          n = new O(a || []);
        return (
          (o._invoke = (function (e, t, i) {
            var a = h;
            return function (r, o) {
              if (a === m) throw new Error("Generator is already running");
              if (a === p) {
                if ("throw" === r) throw o;
                return L();
              }
              for (i.method = r, i.arg = o; ; ) {
                var n = i.delegate;
                if (n) {
                  var s = M(n, i);
                  if (s) {
                    if (s === v) continue;
                    return s;
                  }
                }
                if ("next" === i.method) i.sent = i._sent = i.arg;
                else if ("throw" === i.method) {
                  if (a === h) throw ((a = p), i.arg);
                  i.dispatchException(i.arg);
                } else "return" === i.method && i.abrupt("return", i.arg);
                a = m;
                var c = y(e, t, i);
                if ("normal" === c.type) {
                  if (((a = i.done ? p : d), c.arg === v)) continue;
                  return { value: c.arg, done: i.done };
                }
                "throw" === c.type &&
                  ((a = p), (i.method = "throw"), (i.arg = c.arg));
              }
            };
          })(e, i, n)),
          o
        );
      }
      function y(e, t, i) {
        try {
          return { type: "normal", arg: e.call(t, i) };
        } catch (e) {
          return { type: "throw", arg: e };
        }
      }
      function C() {}
      function w() {}
      function G() {}
      function H(e) {
        ["next", "throw", "return"].forEach(function (t) {
          e[t] = function (e) {
            return this._invoke(t, e);
          };
        });
      }
      function x(e) {
        var t;
        this._invoke = function (i, a) {
          function o() {
            return new Promise(function (t, o) {
              !(function t(i, a, o, n) {
                var s = y(e[i], e, a);
                if ("throw" !== s.type) {
                  var c = s.arg,
                    l = c.value;
                  return l && "object" == typeof l && r.call(l, "__await")
                    ? Promise.resolve(l.__await).then(
                        function (e) {
                          t("next", e, o, n);
                        },
                        function (e) {
                          t("throw", e, o, n);
                        },
                      )
                    : Promise.resolve(l).then(function (e) {
                        ((c.value = e), o(c));
                      }, n);
                }
                n(s.arg);
              })(i, a, t, o);
            });
          }
          return (t = t ? t.then(o, o) : o());
        };
      }
      function M(e, t) {
        var a = e.iterator[t.method];
        if (a === i) {
          if (((t.delegate = null), "throw" === t.method)) {
            if (
              e.iterator.return &&
              ((t.method = "return"),
              (t.arg = i),
              M(e, t),
              "throw" === t.method)
            )
              return v;
            ((t.method = "throw"),
              (t.arg = new TypeError(
                "The iterator does not provide a 'throw' method",
              )));
          }
          return v;
        }
        var r = y(a, e.iterator, t.arg);
        if ("throw" === r.type)
          return (
            (t.method = "throw"),
            (t.arg = r.arg),
            (t.delegate = null),
            v
          );
        var o = r.arg;
        return o
          ? o.done
            ? ((t[e.resultName] = o.value),
              (t.next = e.nextLoc),
              "return" !== t.method && ((t.method = "next"), (t.arg = i)),
              (t.delegate = null),
              v)
            : o
          : ((t.method = "throw"),
            (t.arg = new TypeError("iterator result is not an object")),
            (t.delegate = null),
            v);
      }
      function A(e) {
        var t = { tryLoc: e[0] };
        (1 in e && (t.catchLoc = e[1]),
          2 in e && ((t.finallyLoc = e[2]), (t.afterLoc = e[3])),
          this.tryEntries.push(t));
      }
      function E(e) {
        var t = e.completion || {};
        ((t.type = "normal"), delete t.arg, (e.completion = t));
      }
      function O(e) {
        ((this.tryEntries = [{ tryLoc: "root" }]),
          e.forEach(A, this),
          this.reset(!0));
      }
      function I(e) {
        if (e) {
          var t = e[n];
          if (t) return t.call(e);
          if ("function" == typeof e.next) return e;
          if (!isNaN(e.length)) {
            var a = -1,
              o = function t() {
                for (; ++a < e.length; )
                  if (r.call(e, a)) return ((t.value = e[a]), (t.done = !1), t);
                return ((t.value = i), (t.done = !0), t);
              };
            return (o.next = o);
          }
        }
        return { next: L };
      }
      function L() {
        return { value: i, done: !0 };
      }
    })(
      (function () {
        return this;
      })() || Function("return this")(),
    );
  },
  function (e, t, i) {
    (function (e) {
      var i = function (e) {
        return "[object Number]" === Object.prototype.toString.call(e);
      };
      ((t.isNumber = i),
        (t.isNaN = function (e) {
          return i(e) && e !== +e;
        }),
        (t.isArray = function (e) {
          return Array.isArray
            ? Array.isArray(e)
            : -1 !==
                Object.prototype.toString
                  .call(e)
                  .toUpperCase()
                  .indexOf("ARRAY");
        }),
        (t.noop = function (e) {
          return e || "";
        }),
        (t.extend = function (e, t) {
          for (var i in t) t.hasOwnProperty(i) && (e[i] = t[i]);
          return e;
        }),
        (t.shallowMerge = function (e, t, i) {
          for (var a in t)
            t.hasOwnProperty(a) && (i || void 0 === e[a]) && (e[a] = t[a]);
        }),
        (t.getSpm = function () {
          var e = "",
            i = "",
            a = window.goldlog || {},
            r = a.spmAb || a.spm_ab;
          return (
            r && t.isArray(r) && ((e = r[0]), r[1] && (i = r[1])),
            { a: e, b: i }
          );
        }),
        (t.unifyErrorMsg = function (e) {
          return /^script error\.?$/i.test(e) ? "Script error" : e;
        }),
        (t.getScreenSize = function () {
          return window.screen.width + "x" + window.screen.height;
        }),
        (t.generateIdentifier = function (e) {
          return [e.type, e.uid, e.page, e.msg || "", e.ajaxurl || ""].join(
            "_",
          );
        }));
      var a = {};
      ((t.addEvent = function (e, t, i, r) {
        e.addEventListener
          ? e.addEventListener(t, i, r || !1)
          : e.attachEvent &&
            ((a["on" + t] = function () {
              return i.call(e, window.event);
            }),
            e.attachEvent("on" + t, a["on" + t]));
      }),
        (t.removeEvent = function (e, t, i, r) {
          e.removeEventListener
            ? e.removeEventListener(t, i, r || !1)
            : e.detachEvent && e.detachEvent("on" + t, a["on" + t] || noop);
        }),
        (t.isError = function (e) {
          var t = {}.toString.call(e);
          return (
            ((function (e) {
              return "object" == typeof e && null !== e;
            })(e) &&
              "[object Error]" === t) ||
            "[object Exception]" === t ||
            e instanceof Error
          );
        }),
        (t.getXPath = function e(t, i) {
          var a = t.id ? "#" + t.id : "",
            r = t.className ? "." + t.className.split(" ").join(".") : "",
            o = t.tagName.toLowerCase();
          return t.parentNode && t.parentNode.tagName && i - 1 != 0
            ? e(t.parentNode, i - 1) + " > " + o.toLowerCase() + a + r
            : o + a + r;
        }),
        (t.getWin = function () {
          var t = !1;
          try {
            "[object process]" === e.process.toString() &&
              ((t = !0),
              e.process.versions &&
                e.process.versions.electron &&
                "renderer" === e.process.type &&
                (t = !1));
          } catch (e) {}
          var i = {};
          return (
            t ||
              (i =
                "undefined" != typeof window
                  ? window
                  : "undefined" != typeof self
                    ? self
                    : {}),
            i
          );
        }));
    }).call(this, i(30));
  },
  function (e, t) {
    function i(e) {
      return "[object Array]" === {}.toString.call(e);
    }
    t.parse = function (e) {
      var t = {};
      if ("string" != typeof e) return t;
      if (
        !(e = (e = (e || "").split("?")[1] || "")
          .replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "")
          .replace(/^(\?|#|&)/, ""))
      )
        return t;
      for (var a = e.split("&"), r = 0; r < a.length; ++r) {
        var o = a[r].replace(/\+/g, " ").split("="),
          n = o.shift(),
          s = o.length > 0 ? o.join("=") : void 0;
        ((n = decodeURIComponent(n)),
          (s = void 0 === s ? null : decodeURIComponent(s)),
          void 0 === t[n]
            ? (t[n] = s)
            : i(t[n])
              ? t[n].push(s)
              : (t[n] = [t[n], s]));
      }
      return t;
    };
    t.stringify = function (e, t, i) {
      if (!e) return "";
      t = t || [];
      var a = [];
      for (var r in e) e.hasOwnProperty(r) && a.push(r);
      var o = [];
      a = a.sort();
      for (var n = 0; n < a.length; ++n) {
        var s = e[(r = a[n])];
        if (null != s) {
          for (var c = !1, l = 0; l < t.length; ++l)
            if (t[l] === r) {
              c = !0;
              break;
            }
          c ||
            o.push(
              encodeURIComponent(r) +
                "=" +
                encodeURIComponent(
                  i ? encodeURIComponent(s) : String(s).slice(0, 512),
                ),
            );
        }
      }
      return o.join("&");
    };
  },
  function (e, t, i) {
    (function (t) {
      var i = 4096,
        a =
          /^\s*at .*? ?\(((?:file|https?|blob|chrome-extension|native|eval|<anonymous>).*?)(?::\d+)?(?::\d+)?\)?\s*$/i,
        r =
          /^\s*.*?(?:\(.*?\))?(?:^|@)((?:file|https?|blob|chrome|resource|\[native).*?)(?::\d+)?(?::\d+)?\s*$/i,
        o =
          /^\s*at (?:(?:\[object object\])?.+ )?\(?((?:file|ms-appx|https?|blob):.*?):\d+(?::\d+)?\)?\s*$/i;
      e.exports = function (e) {
        for (
          var t = ((e || {}).stack || "").split("\n"),
            n = ["", "", ""],
            s = {},
            c = 0;
          c < t.length;
          c++
        ) {
          var l = a,
            u = (t[c] || "").match(l);
          if (
            (null === u && ((l = r), (u = (t[c] || "").match(l))),
            null === u && ((l = o), (u = (t[c] || "").match(l))),
            null !== u)
          ) {
            var h = u[1],
              d = s[h];
            (void 0 === d && ((s[h] = "#" + c + "#"), (d = s[h])),
              (t[c] = t[c].replace(h, d)));
          }
        }
        if (t.length > 0) {
          t.shift();
          var m = "";
          for (c = 0; m.length + (t[c] || "").length < i && c < t.length; )
            ((m += t[c] + "\n"), c++);
          n[1] = m;
          for (var p = ""; p.length + (t[c] || "").length < i && c < t.length; )
            ((p += t[c] + "\n"), c++);
          n[2] = p;
        }
        var v = "";
        for (h in s) s.hasOwnProperty(h) && (v += h + "@" + s[h] + ";");
        return ((v = v.replace(/;$/, "")), (n[0] = v), n);
      };
    }).call(this, i(107));
  },
  function (e, t) {
    var i,
      a,
      r = (e.exports = {});
    function o() {
      throw new Error("setTimeout has not been defined");
    }
    function n() {
      throw new Error("clearTimeout has not been defined");
    }
    function s(e) {
      if (i === setTimeout) return setTimeout(e, 0);
      if ((i === o || !i) && setTimeout)
        return ((i = setTimeout), setTimeout(e, 0));
      try {
        return i(e, 0);
      } catch (t) {
        try {
          return i.call(null, e, 0);
        } catch (t) {
          return i.call(this, e, 0);
        }
      }
    }
    !(function () {
      try {
        i = "function" == typeof setTimeout ? setTimeout : o;
      } catch (e) {
        i = o;
      }
      try {
        a = "function" == typeof clearTimeout ? clearTimeout : n;
      } catch (e) {
        a = n;
      }
    })();
    var c,
      l = [],
      u = !1,
      h = -1;
    function d() {
      u &&
        c &&
        ((u = !1), c.length ? (l = c.concat(l)) : (h = -1), l.length && m());
    }
    function m() {
      if (!u) {
        var e = s(d);
        u = !0;
        for (var t = l.length; t; ) {
          for (c = l, l = []; ++h < t; ) c && c[h].run();
          ((h = -1), (t = l.length));
        }
        ((c = null),
          (u = !1),
          (function (e) {
            if (a === clearTimeout) return clearTimeout(e);
            if ((a === n || !a) && clearTimeout)
              return ((a = clearTimeout), clearTimeout(e));
            try {
              a(e);
            } catch (t) {
              try {
                return a.call(null, e);
              } catch (t) {
                return a.call(this, e);
              }
            }
          })(e));
      }
    }
    function p(e, t) {
      ((this.fun = e), (this.array = t));
    }
    function v() {}
    ((r.nextTick = function (e) {
      var t = new Array(arguments.length - 1);
      if (arguments.length > 1)
        for (var i = 1; i < arguments.length; i++) t[i - 1] = arguments[i];
      (l.push(new p(e, t)), 1 !== l.length || u || s(m));
    }),
      (p.prototype.run = function () {
        this.fun.apply(null, this.array);
      }),
      (r.title = "browser"),
      (r.browser = !0),
      (r.env = {}),
      (r.argv = []),
      (r.version = ""),
      (r.versions = {}),
      (r.on = v),
      (r.addListener = v),
      (r.once = v),
      (r.off = v),
      (r.removeListener = v),
      (r.removeAllListeners = v),
      (r.emit = v),
      (r.prependListener = v),
      (r.prependOnceListener = v),
      (r.listeners = function (e) {
        return [];
      }),
      (r.binding = function (e) {
        throw new Error("process.binding is not supported");
      }),
      (r.cwd = function () {
        return "/";
      }),
      (r.chdir = function (e) {
        throw new Error("process.chdir is not supported");
      }),
      (r.umask = function () {
        return 0;
      }));
  },
  function (e, t, i) {
    "use strict";
    /** @license React v16.8.6
     * react.production.min.js
     *
     * Copyright (c) Facebook, Inc. and its affiliates.
     *
     * This source code is licensed under the MIT license found in the
     * LICENSE file in the root directory of this source tree.
     */ var a = i(109),
      r = "function" == typeof Symbol && Symbol.for,
      o = r ? Symbol.for("react.element") : 60103,
      n = r ? Symbol.for("react.portal") : 60106,
      s = r ? Symbol.for("react.fragment") : 60107,
      c = r ? Symbol.for("react.strict_mode") : 60108,
      l = r ? Symbol.for("react.profiler") : 60114,
      u = r ? Symbol.for("react.provider") : 60109,
      h = r ? Symbol.for("react.context") : 60110,
      d = r ? Symbol.for("react.concurrent_mode") : 60111,
      m = r ? Symbol.for("react.forward_ref") : 60112,
      p = r ? Symbol.for("react.suspense") : 60113,
      v = r ? Symbol.for("react.memo") : 60115,
      f = r ? Symbol.for("react.lazy") : 60116,
      S = "function" == typeof Symbol && Symbol.iterator;
    function T(e) {
      for (
        var t = arguments.length - 1,
          i = "//reactjs.org/docs/error-decoder.html?invariant=" + e,
          a = 0;
        a < t;
        a++
      )
        i += "&args[]=" + encodeURIComponent(arguments[a + 1]);
      !(function (e, t, i, a, r, o, n, s) {
        if (!e) {
          if (((e = void 0), void 0 === t))
            e = Error(
              "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.",
            );
          else {
            var c = [i, a, r, o, n, s],
              l = 0;
            (e = Error(
              t.replace(/%s/g, function () {
                return c[l++];
              }),
            )).name = "Invariant Violation";
          }
          throw ((e.framesToPop = 1), e);
        }
      })(
        !1,
        "Minified React error #" +
          e +
          "; visit %s for the full message or use the non-minified dev environment for full errors and additional helpful warnings. ",
        i,
      );
    }
    var b = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      g = {};
    function y(e, t, i) {
      ((this.props = e),
        (this.context = t),
        (this.refs = g),
        (this.updater = i || b));
    }
    function C() {}
    function w(e, t, i) {
      ((this.props = e),
        (this.context = t),
        (this.refs = g),
        (this.updater = i || b));
    }
    ((y.prototype.isReactComponent = {}),
      (y.prototype.setState = function (e, t) {
        ("object" != typeof e && "function" != typeof e && null != e && T("85"),
          this.updater.enqueueSetState(this, e, t, "setState"));
      }),
      (y.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, "forceUpdate");
      }),
      (C.prototype = y.prototype));
    var G = (w.prototype = new C());
    ((G.constructor = w), a(G, y.prototype), (G.isPureReactComponent = !0));
    var H = { current: null },
      x = { current: null },
      M = Object.prototype.hasOwnProperty,
      A = { key: !0, ref: !0, __self: !0, __source: !0 };
    function E(e, t, i) {
      var a = void 0,
        r = {},
        n = null,
        s = null;
      if (null != t)
        for (a in (void 0 !== t.ref && (s = t.ref),
        void 0 !== t.key && (n = "" + t.key),
        t))
          M.call(t, a) && !A.hasOwnProperty(a) && (r[a] = t[a]);
      var c = arguments.length - 2;
      if (1 === c) r.children = i;
      else if (1 < c) {
        for (var l = Array(c), u = 0; u < c; u++) l[u] = arguments[u + 2];
        r.children = l;
      }
      if (e && e.defaultProps)
        for (a in (c = e.defaultProps)) void 0 === r[a] && (r[a] = c[a]);
      return {
        $$typeof: o,
        type: e,
        key: n,
        ref: s,
        props: r,
        _owner: x.current,
      };
    }
    function O(e) {
      return "object" == typeof e && null !== e && e.$$typeof === o;
    }
    var I = /\/+/g,
      L = [];
    function P(e, t, i, a) {
      if (L.length) {
        var r = L.pop();
        return (
          (r.result = e),
          (r.keyPrefix = t),
          (r.func = i),
          (r.context = a),
          (r.count = 0),
          r
        );
      }
      return { result: e, keyPrefix: t, func: i, context: a, count: 0 };
    }
    function D(e) {
      ((e.result = null),
        (e.keyPrefix = null),
        (e.func = null),
        (e.context = null),
        (e.count = 0),
        10 > L.length && L.push(e));
    }
    function N(e, t, i) {
      return null == e
        ? 0
        : (function e(t, i, a, r) {
            var s = typeof t;
            ("undefined" !== s && "boolean" !== s) || (t = null);
            var c = !1;
            if (null === t) c = !0;
            else
              switch (s) {
                case "string":
                case "number":
                  c = !0;
                  break;
                case "object":
                  switch (t.$$typeof) {
                    case o:
                    case n:
                      c = !0;
                  }
              }
            if (c) return (a(r, t, "" === i ? "." + X(t, 0) : i), 1);
            if (((c = 0), (i = "" === i ? "." : i + ":"), Array.isArray(t)))
              for (var l = 0; l < t.length; l++) {
                var u = i + X((s = t[l]), l);
                c += e(s, u, a, r);
              }
            else if (
              ((u =
                null === t || "object" != typeof t
                  ? null
                  : "function" == typeof (u = (S && t[S]) || t["@@iterator"])
                    ? u
                    : null),
              "function" == typeof u)
            )
              for (t = u.call(t), l = 0; !(s = t.next()).done; )
                c += e((s = s.value), (u = i + X(s, l++)), a, r);
            else
              "object" === s &&
                T(
                  "31",
                  "[object Object]" == (a = "" + t)
                    ? "object with keys {" + Object.keys(t).join(", ") + "}"
                    : a,
                  "",
                );
            return c;
          })(e, "", t, i);
    }
    function X(e, t) {
      return "object" == typeof e && null !== e && null != e.key
        ? (function (e) {
            var t = { "=": "=0", ":": "=2" };
            return (
              "$" +
              ("" + e).replace(/[=:]/g, function (e) {
                return t[e];
              })
            );
          })(e.key)
        : t.toString(36);
    }
    function R(e, t) {
      e.func.call(e.context, t, e.count++);
    }
    function k(e, t, i) {
      var a = e.result,
        r = e.keyPrefix;
      ((e = e.func.call(e.context, t, e.count++)),
        Array.isArray(e)
          ? B(e, a, i, function (e) {
              return e;
            })
          : null != e &&
            (O(e) &&
              (e = (function (e, t) {
                return {
                  $$typeof: o,
                  type: e.type,
                  key: t,
                  ref: e.ref,
                  props: e.props,
                  _owner: e._owner,
                };
              })(
                e,
                r +
                  (!e.key || (t && t.key === e.key)
                    ? ""
                    : ("" + e.key).replace(I, "$&/") + "/") +
                  i,
              )),
            a.push(e)));
    }
    function B(e, t, i, a, r) {
      var o = "";
      (null != i && (o = ("" + i).replace(I, "$&/") + "/"),
        N(e, k, (t = P(t, o, a, r))),
        D(t));
    }
    function W() {
      var e = H.current;
      return (null === e && T("321"), e);
    }
    var _ = {
        Children: {
          map: function (e, t, i) {
            if (null == e) return e;
            var a = [];
            return (B(e, a, null, t, i), a);
          },
          forEach: function (e, t, i) {
            if (null == e) return e;
            (N(e, R, (t = P(null, null, t, i))), D(t));
          },
          count: function (e) {
            return N(
              e,
              function () {
                return null;
              },
              null,
            );
          },
          toArray: function (e) {
            var t = [];
            return (
              B(e, t, null, function (e) {
                return e;
              }),
              t
            );
          },
          only: function (e) {
            return (O(e) || T("143"), e);
          },
        },
        createRef: function () {
          return { current: null };
        },
        Component: y,
        PureComponent: w,
        createContext: function (e, t) {
          return (
            void 0 === t && (t = null),
            ((e = {
              $$typeof: h,
              _calculateChangedBits: t,
              _currentValue: e,
              _currentValue2: e,
              _threadCount: 0,
              Provider: null,
              Consumer: null,
            }).Provider = { $$typeof: u, _context: e }),
            (e.Consumer = e)
          );
        },
        forwardRef: function (e) {
          return { $$typeof: m, render: e };
        },
        lazy: function (e) {
          return { $$typeof: f, _ctor: e, _status: -1, _result: null };
        },
        memo: function (e, t) {
          return { $$typeof: v, type: e, compare: void 0 === t ? null : t };
        },
        useCallback: function (e, t) {
          return W().useCallback(e, t);
        },
        useContext: function (e, t) {
          return W().useContext(e, t);
        },
        useEffect: function (e, t) {
          return W().useEffect(e, t);
        },
        useImperativeHandle: function (e, t, i) {
          return W().useImperativeHandle(e, t, i);
        },
        useDebugValue: function () {},
        useLayoutEffect: function (e, t) {
          return W().useLayoutEffect(e, t);
        },
        useMemo: function (e, t) {
          return W().useMemo(e, t);
        },
        useReducer: function (e, t, i) {
          return W().useReducer(e, t, i);
        },
        useRef: function (e) {
          return W().useRef(e);
        },
        useState: function (e) {
          return W().useState(e);
        },
        Fragment: s,
        StrictMode: c,
        Suspense: p,
        createElement: E,
        cloneElement: function (e, t, i) {
          null == e && T("267", e);
          var r = void 0,
            n = a({}, e.props),
            s = e.key,
            c = e.ref,
            l = e._owner;
          if (null != t) {
            (void 0 !== t.ref && ((c = t.ref), (l = x.current)),
              void 0 !== t.key && (s = "" + t.key));
            var u = void 0;
            for (r in (e.type &&
              e.type.defaultProps &&
              (u = e.type.defaultProps),
            t))
              M.call(t, r) &&
                !A.hasOwnProperty(r) &&
                (n[r] = void 0 === t[r] && void 0 !== u ? u[r] : t[r]);
          }
          if (1 === (r = arguments.length - 2)) n.children = i;
          else if (1 < r) {
            u = Array(r);
            for (var h = 0; h < r; h++) u[h] = arguments[h + 2];
            n.children = u;
          }
          return {
            $$typeof: o,
            type: e.type,
            key: s,
            ref: c,
            props: n,
            _owner: l,
          };
        },
        createFactory: function (e) {
          var t = E.bind(null, e);
          return ((t.type = e), t);
        },
        isValidElement: O,
        version: "16.8.6",
        unstable_ConcurrentMode: d,
        unstable_Profiler: l,
        __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: {
          ReactCurrentDispatcher: H,
          ReactCurrentOwner: x,
          assign: a,
        },
      },
      V = { default: _ },
      U = (V && _) || V;
    e.exports = U.default || U;
  },
  function (e, t, i) {
    "use strict";
    /*
object-assign
(c) Sindre Sorhus
@license MIT
*/ var a = Object.getOwnPropertySymbols,
      r = Object.prototype.hasOwnProperty,
      o = Object.prototype.propertyIsEnumerable;
    e.exports = (function () {
      try {
        if (!Object.assign) return !1;
        var e = new String("abc");
        if (((e[5] = "de"), "5" === Object.getOwnPropertyNames(e)[0]))
          return !1;
        for (var t = {}, i = 0; i < 10; i++)
          t["_" + String.fromCharCode(i)] = i;
        if (
          "0123456789" !==
          Object.getOwnPropertyNames(t)
            .map(function (e) {
              return t[e];
            })
            .join("")
        )
          return !1;
        var a = {};
        return (
          "abcdefghijklmnopqrst".split("").forEach(function (e) {
            a[e] = e;
          }),
          "abcdefghijklmnopqrst" === Object.keys(Object.assign({}, a)).join("")
        );
      } catch (e) {
        return !1;
      }
    })()
      ? Object.assign
      : function (e, t) {
          for (
            var i,
              n,
              s = (function (e) {
                if (null == e)
                  throw new TypeError(
                    "Object.assign cannot be called with null or undefined",
                  );
                return Object(e);
              })(e),
              c = 1;
            c < arguments.length;
            c++
          ) {
            for (var l in (i = Object(arguments[c])))
              r.call(i, l) && (s[l] = i[l]);
            if (a) {
              n = a(i);
              for (var u = 0; u < n.length; u++)
                o.call(i, n[u]) && (s[n[u]] = i[n[u]]);
            }
          }
          return s;
        };
  },
  function (e, t, i) {
    var a = i(111);
    e.exports = function (e) {
      var t,
        i,
        r = new a(e);
      if ("mobile" === r.device.type || "tablet" === r.device.type) {
        if (
          ((t = e.match(
            /(ZTE|Samsung|Motorola|HTC|Coolpad|Huawei|Lenovo|LG|Sony Ericsson|Oppo|TCL|Vivo|Sony|Meizu|Nokia)/i,
          )) &&
            ((r.device.manufacturer = t[1]),
            r.device.model &&
              r.device.model.indexOf(t[1]) >= 0 &&
              (r.device.model = r.device.model.replace(t[1], ""))),
          (t = e.match(/(iPod|iPad|iPhone)/i)))
        )
          ((r.device.manufacturer = "Apple"), (r.device.model = t[1]));
        else if (
          (t = e.match(
            /[-\s](Galaxy[\s-_]nexus|Galaxy[\s-_]\w*[\s-_]\w*|Galaxy[\s-_]\w*|SM-\w*|GT-\w*|s[cgp]h-\w*|shw-\w*|ATIV|i9070|omnia|s7568|A3000|A3009|A5000|A5009|A7000|A7009|A8000|C101|C1116|C1158|E400|E500F|E7000|E7009|G3139D|G3502|G3502i|G3508|G3508J|G3508i|G3509|G3509i|G3558|G3559|G3568V|G3586V|G3589W|G3606|G3608|G3609|G3812|G388F|G5108|G5108Q|G5109|G5306W|G5308W|G5309W|G550|G600|G7106|G7108|G7108V|G7109|G7200|G720NO|G7508Q|G7509|G8508S|G8509V|G9006V|G9006W|G9008V|G9008W|G9009D|G9009W|G9198|G9200|G9208|G9209|G9250|G9280|I535|I679|I739|I8190N|I8262|I879|I879E|I889|I9000|I9060|I9082|I9082C|I9082i|I9100|I9100G|I9108|I9128|I9128E|I9128i|I9152|I9152P|I9158|I9158P|I9158V|I9168|I9168i|I9190|I9192|I9195|I9195I|I9200|I9208|I9220|I9228|I9260|I9268|I9300|I9300i|I9305|I9308|I9308i|I939|I939D|I939i|I9500|I9502|I9505|I9507V|I9508|I9508V|I959|J100|J110|J5008|J7008|N7100|N7102|N7105|N7108|N7108D|N719|N750|N7505|N7506V|N7508V|N7509V|N900|N9002|N9005|N9006|N9008|N9008S|N9008V|N9009|N9100|N9106W|N9108V|N9109W|N9150|N916|N9200|P709|P709E|P729|S6358|S7278|S7278U|S7562C|S7562i|S7898i|b9388)[\s\)]/i,
          ))
        )
          ((r.device.manufacturer = "Samsung"),
            (r.device.model = t[1]
              .replace(/Galaxy S VI/i, "Galaxy S6")
              .replace(/Galaxy S V/i, "Galaxy S5")
              .replace(/Galaxy S IV/i, "Galaxy S4")
              .replace(/Galaxy s III/i, "Galaxy S3")
              .replace(/Galaxy S II/i, "Galaxy S2")
              .replace(/Galaxy S I/i, "Galaxy S1")
              .replace(/([a-z]+[0-9]{3})[0-9]?[a-z]*/i, "$1")));
        else if (
          r.device.manufacturer &&
          "samsung" === r.device.manufacturer.toLowerCase() &&
          r.device.model
        )
          r.device.model = r.device.model
            .replace(/Galaxy S VI/i, "Galaxy S6")
            .replace(/Galaxy S V/i, "Galaxy S5")
            .replace(/Galaxy S IV/i, "Galaxy S4")
            .replace(/Galaxy s III/i, "Galaxy S3")
            .replace(/Galaxy S II/i, "Galaxy S2")
            .replace(/Galaxy S I/i, "Galaxy S1")
            .replace(/([a-z]+[0-9]{3})[0-9]?[a-z]*/i, "$1");
        else if (
          (t = e.match(
            /(Huawei[\s-_](\w*[-_]?\w*)|\s(7D-\w*|ALE-\w*|ATH-\w*|CHE-\w*|CHM-\w*|Che1-\w*|Che2-\w*|D2-\w*|G616-\w*|G620S-\w*|G621-\w*|G660-\w*|G750-\w*|GRA-\w*|Hol-\w*|MT2-\w*|MT7-\w*|PE-\w*|PLK-\w*|SC-\w*|SCL-\w*|H60-\w*|H30-\w*)[\s\)])/i,
          ))
        )
          ((r.device.manufacturer = "Huawei"),
            t[2] ? (r.device.model = t[2]) : t[3] && (r.device.model = t[3]),
            (t = r.device.model.match(/(\w*)[\s-_]+[a-z0-9]+/i)) &&
              (r.device.model = t[1]));
        else if ((t = e.match(/;\s(mi|m1|m2|m3|m4|hm)(\s*\w*)[\s\)]/i)))
          (i = e.match(/(meitu|MediaPad)/i))
            ? ((r.device.manufacturer = i[1]), (r.device.model = ""))
            : t[2].length > 0 && !/\s/.test(t[2])
              ? (i = t[2].match(/(\d)/i)) &&
                (r.device.model = t[1] + "-" + i[1])
              : ((r.device.manufacturer = "Xiaomi"),
                t[2] && t[2].length > 0
                  ? ((t[2] = t[2].replace(/\s/, "")),
                    (r.device.model = (
                      t[1].substr(t[1].length - 2) +
                      "-" +
                      t[2]
                    ).replace(/m(\d)-/i, "MI-$1")))
                  : (r.device.model = t[1]
                      .substr(t[1].length - 2)
                      .replace(/m(\d)/i, "MI-$1")),
                /(mi|hm)(-\d)/i.test(r.device.model) &&
                  ((t = r.device.model.match(/(mi|hm)(-\ds)/i))
                    ? (r.device.model = t[1] + t[2])
                    : (t = r.device.model.match(/(mi|hm)(-\d{2})/i))
                      ? (r.device.model = t[1])
                      : (t = r.device.model.match(/(mi|hm)(-\d)[A-Z]/i)) &&
                        (r.device.model = t[1] + t[2])),
                (t = r.device.model.match(/(mi|hm)(-\dg)/i)) &&
                  (r.device.model = t[1]));
        else if (/build\/HM\d{0,7}\)/i.test(e))
          ((r.device.manufacturer = "Xiaomi"), (r.device.model = "HM"));
        else if ((t = e.match(/redmi\s?(\d+)?/i)))
          ((r.device.manufacturer = "Xiaomi"), (r.device.model = "HM-" + t[1]));
        else if (
          r.device.manufacturer &&
          "xiaomi" === r.device.manufacturer.toLowerCase() &&
          r.device.model
        )
          (t = r.device.model.match(/mi-one/i))
            ? (r.device.model = "MI-1")
            : (t = r.device.model.match(/mi-two/i))
              ? (r.device.model = "MI-2")
              : (t = r.device.model.match(/\d{6}/i))
                ? (r.device.model = "")
                : (t = r.device.model.match(/redmi/i))
                  ? (r.device.model = r.device.model
                      .toUpperCase()
                      .replace(/redmi/i, "HM"))
                  : (t = r.device.model.match(/(m\d)[\s-_](s?)/i))
                    ? (r.device.model = t[1].replace(/m/, "MI-") + t[2])
                    : (t = r.device.model.match(/(hm|mi)[\s-_](\d?)[a-rt-z]/i))
                      ? (i = r.device.model.match(
                          /(mi|hm)[\s-_](note|pad)(\d?s?)/i,
                        ))
                        ? (r.device.model = i[1] + "-" + i[2] + i[3])
                        : (r.device.model = t[2] ? t[1] + "-" + t[2] : t[1])
                      : (t = r.device.model.match(/hm/i)) &&
                        ((t = r.device.model.match(/(hm)[\s-_](\d{2})/i))
                          ? (r.device.model = "HM")
                          : (t = r.device.model.match(/(hm)[\s-_](\ds)/i))
                            ? (r.device.model = "HM-" + t[2])
                            : (t = r.device.model.match(/(hm)[\s-_](\d)[a-z]/i))
                              ? (r.device.model = "HM-" + t[2])
                              : (r.device.model = "HM"),
                        /hm-\dg/.test(r.device.model) &&
                          (r.device.model = "HM"));
        else if (
          (t = e.match(
            /(vivo[\s-_](\w*)|\s(E1\w?|E3\w?|E5\w?|V1\w?|V2\w?|S11\w?|S12\w?|S1\w?|S3\w?|S6\w?|S7\w?|S9\w?|X1\w?|X3\w?|X520\w?|X5\w?|X5Max|X5Max+|X5Pro|X5SL|X710F|X710L|Xplay|Xshot|Xpaly3S|Y11\w?|Y11i\w?|Y11i\w?|Y13\w?|Y15\w?|Y17\w?|Y18\w?|Y19\w?|Y1\w?|Y20\w?|Y22\w?|Y22i\w?|Y23\w?|Y27\w?|Y28\w?|Y29\w?|Y33\w?|Y37\w?|Y3\w?|Y613\w?|Y622\w?|Y627\w?|Y913\w?|Y923\w?|Y927\w?|Y928\w?|Y929\w?|Y937\w?)[\s\)])/i,
          ))
        )
          ((r.device.manufacturer = "Vivo"),
            (r.device.model = t[1]),
            (r.device.model = r.device.model.replace(
              /(viv[\s-_]|vivo[\s-_]|bbg[\s-_])/i,
              "",
            )),
            (t = r.device.model.match(/([a-z]+[0-9]+)i?[a-z]?[\s-_]?/i)) &&
              (r.device.model = t[1]));
        else if (
          (t = e.match(
            /(Oppo[\s-_](\w*)|\s(1100|1105|1107|3000|3005|3007|6607|A100|A103|A105|A105K|A109|A109K|A11|A113|A115|A115K|A121|A125|A127|A129|A201|A203|A209|A31|A31c|A31t|A31u|A51kc|A520|A613|A615|A617|E21W|Find|Mirror|N5110|N5117|N5207|N5209|R2010|R2017|R6007|R7005|R7007|R7c|R7t|R8000|R8007|R801|R805|R807|R809T|R8107|R8109|R811|R811W|R813T|R815T|R815W|R817|R819T|R8200|R8205|R8207|R821T|R823T|R827T|R830|R830S|R831S|R831T|R833T|R850|Real|T703|U2S|U521|U525|U529|U539|U701|U701T|U705T|U705W|X9000|X9007|X903|X905|X9070|X9077|X909|Z101|R829T)[\s\)])/i,
          ))
        )
          ((r.device.manufacturer = "Oppo"),
            t[2] ? (r.device.model = t[2]) : t[3] && (r.device.model = t[3]),
            (t = r.device.model.match(/([a-z]+[0-9]+)-?(plus)/i))
              ? (r.device.model = t[1] + "-" + t[2])
              : (t = r.device.model.match(/(\w*-?[a-z]+[0-9]+)/i)) &&
                (r.device.model = t[1]));
        else if (
          r.device.manufacturer &&
          "oppo" === r.device.manufacturer.toLowerCase() &&
          r.device.model
        )
          (t = r.device.model.match(/([a-z]+[0-9]+)-?(plus)/i))
            ? (r.device.model = t[1] + "-" + t[2])
            : (t = r.device.model.match(/(\w*-?[a-z]+[0-9]+)/i)) &&
              (r.device.model = t[1]);
        else if (
          (t = e.match(
            /(Lenovo[\s-_](\w*[-_]?\w*)|\s(A3580|A3860|A5500|A5600|A5860|A7600|A806|A800|A808T|A808T-I|A936|A938t|A788t|K30-E|K30-T|K30-W|K50-T3s|K50-T5|K80M|K910|K910e|K920|S90-e|S90-t|S90-u|S968T|X2-CU|X2-TO|Z90-3|Z90-7)[\s\)])/i,
          ))
        )
          ((r.device.manufacturer = "Lenovo"),
            t[2] ? (r.device.model = t[2]) : t[3] && (r.device.model = t[3]),
            (t = r.device.model.match(/([a-z]+[0-9]+)/i)) &&
              (r.device.model = t[1]));
        else if (
          (t = e.match(
            /(Coolpad[\s-_](\w*)|\s(7295C|7298A|7620L|8908|8085|8970L|9190L|Y80D)[\s\)])/i,
          ))
        )
          ((r.device.manufacturer = "Coolpad"),
            t[2] ? (r.device.model = t[2]) : t[3] && (r.device.model = t[3]),
            (t = r.device.model.match(/([a-z]?[0-9]+)/i)) &&
              (r.device.model = t[1]));
        else if (
          r.device.manufacturer &&
          "coolpad" === r.device.manufacturer.toLowerCase() &&
          r.device.model
        )
          (t = r.device.model.match(/([a-z]?[0-9]+)/i)) &&
            (r.device.model = t[1]);
        else if ((t = e.match(/\s(mx\d*\w*|mz-(\w*))\s(\w*)\s*\w*\s*build/i))) {
          r.device.manufacturer = "Meizu";
          var o = t[2] ? t[2] : t[1];
          t[3] ? (r.device.model = o + "-" + t[3]) : (r.device.model = o + "");
        } else
          (t = e.match(/M463C|M35\d/i))
            ? ((r.device.manufacturer = "Meizu"), (r.device.model = t[1]))
            : (t = e.match(
                  /(Htc[-_\s](\w*)|\s(601e|606w|608t|609d|610t|6160|619d|620G|626d|626s|626t|626w|709d|801e|802d|802t|802w|809D|816d|816e|816t|816v|816w|826d|826s|826t|826w|828w|901e|919d|A310e|A50AML|A510e|A620d|A620e|A620t|A810e|A9191|Aero|C620d|C620e|C620t|D316d|D516d|D516t|D516w|D820mt|D820mu|D820t|D820ts|D820u|D820us|E9pt|E9pw|E9sw|E9t|HD7S|M8Et|M8Sd|M8St|M8Sw|M8d|M8e|M8s|M8si|M8t|M8w|M9W|M9ew|Phablet|S510b|S510e|S610d|S710d|S710e|S720e|S720t|T327t|T328d|T328t|T328w|T329d|T329t|T329w|T528d|T528t|T528w|T8698|WF5w|X315e|X710e|X715e|X720d|X920e|Z560e|Z710e|Z710t|Z715e)[\s\)])/,
                ))
              ? ((r.device.manufacturer = "Htc"), (r.device.model = t[1]))
              : (t = e.match(/(Gionee[\s-_](\w*)|\s(GN\d+\w*)[\s\)])/i))
                ? ((r.device.manufacturer = "Gionee"),
                  t[2]
                    ? (r.device.model = t[2])
                    : t[3] && (r.device.model = t[3]))
                : (t = e.match(
                      /(LG[-_](\w*)|\s(D728|D729|D802|D855|D856|D857|D858|D859|E985T|F100L|F460|H778|H818|H819|P895|VW820)[\s\)])/i,
                    ))
                  ? ((r.device.manufacturer = "Lg"),
                    t[2]
                      ? (r.device.model = t[2])
                      : t[3] && (r.device.model = t[3]))
                  : (t = e.match(
                        /(Tcl[\s-_](\w*)|\s(H916T|P588L|P618L|P620M|P728M)[\s\)])/,
                      ))
                    ? ((r.device.manufacturer = "Tcl"), (r.device.model = t[1]))
                    : (t = e.match(/(V9180|N918)/i))
                      ? ((r.device.manufacturer = "Zte"),
                        (r.device.model = t[1]))
                      : r.device.manufacturer &&
                          "zte" === r.device.manufacturer.toLowerCase() &&
                          r.device.model
                        ? (t = r.device.model.match(/([a-z]?[0-9]+)/i)) &&
                          (r.device.model = t[1])
                        : (t = e.match(
                              /(UIMI\w*|umi\w*)[\s-_](\w*)\s*\w*\s*build/i,
                            ))
                          ? ((r.device.manufacturer = "Uimi"),
                            t[2]
                              ? (r.device.model = t[1] + "-" + t[2])
                              : (r.device.model = t[1] + ""))
                          : (t = e.match(/eton[\s-_](\w*)/i))
                            ? ((r.device.manufacturer = "Eton"),
                              (r.device.model = t[1]))
                            : (t = e.match(/(SM705|SM701|YQ601|YQ603)/i))
                              ? ((r.device.manufacturer = "Smartisan"),
                                (r.device.model =
                                  {
                                    SM705: "T1",
                                    SM701: "T1",
                                    YQ601: "U1",
                                    YQ603: "U1",
                                  }[t[1]] || t[1]))
                              : (t = e.match(
                                    /(Asus[\s-_](\w*)|\s(A500CG|A500KL|A501CG|A600CG|PF400CG|PF500KL|T001|X002|X003|ZC500TG|ZE550ML|ZE551ML)[\s\)])/i,
                                  ))
                                ? ((r.device.manufacturer = "Asus"),
                                  t[2]
                                    ? (r.device.model = t[2])
                                    : t[3] && (r.device.model = t[3]))
                                : (t = e.match(
                                      /(Nubia[-_\s](\w*)|(NX501|NX505J|NX506J|NX507J|NX503A|nx\d+\w*)[\s\)])/i,
                                    ))
                                  ? ((r.device.manufacturer = "Nubia"),
                                    t[2]
                                      ? (r.device.model = t[2])
                                      : t[3] && (r.device.model = t[3]))
                                  : (t = e.match(
                                        /(HT-\w*)|Haier[\s-_](\w*-?\w*)/i,
                                      ))
                                    ? ((r.device.manufacturer = "Haier"),
                                      t[1]
                                        ? (r.device.model = t[1])
                                        : t[2] && (r.device.model = t[2]))
                                    : (t = e.match(
                                          /K-Touch[\s-_](tou\s?ch\s?(\d)|\w*)/i,
                                        ))
                                      ? ((r.device.manufacturer = "K-Touch"),
                                        t[2]
                                          ? (r.device.model = "Ktouch" + t[2])
                                          : (r.device.model = t[1]))
                                      : (t = e.match(/Doov[\s-_](\w*)/i))
                                        ? ((r.device.manufacturer = "Doov"),
                                          (r.device.model = t[1]))
                                        : /koobee/i.test(e)
                                          ? (r.device.manufacturer = "koobee")
                                          : /C69/i.test(e)
                                            ? (r.device.manufacturer = "Sony")
                                            : /N787|N818S/i.test(e)
                                              ? (r.device.manufacturer =
                                                  "Haojixing")
                                              : (t = e.match(
                                                  /(hs-|Hisense[\s-_])(\w*)/i,
                                                )) &&
                                                ((r.device.manufacturer =
                                                  "Hisense"),
                                                (r.device.model = t[2]));
        (r.device.manufacturer &&
          (r.device.manufacturer =
            r.device.manufacturer.substr(0, 1).toUpperCase() +
            r.device.manufacturer.substr(1).toLowerCase()),
          r.device.model &&
            ((r.device.model = r.device.model
              .toUpperCase()
              .replace(/-+|_+|\s+/g, " ")),
            (r.device.model = r.device.model
              .match(/\s*(\w*\s*\w*)/)[1]
              .replace(/\s+/, "-")),
            "Samsung" === r.device.manufacturer
              ? (r.device.model =
                  {
                    "SCH-I95": "GT-I950",
                    "SCH-I93": "GT-I930",
                    "SCH-I86": "GT-I855",
                    "SCH-N71": "GT-N710",
                    "SCH-I73": "GT-S789",
                    "SCH-P70": "GT-I915",
                  }[r.device.model] || r.device.model)
              : "Huawei" === r.device.manufacturer &&
                (r.device.model =
                  { CHE1: "CHE", CHE2: "CHE", G620S: "G621", C8817D: "G621" }[
                    r.device.model
                  ] || r.device.model)),
          r.device.manufacturer &&
            "Xiaomi" === r.device.manufacturer &&
            ((t = r.device.model.match(/(hm|mi)-(note)/i))
              ? (r.device.model = t[1] + "-" + t[2])
              : (t = r.device.model.match(/(hm|mi)-(\ds?)/i))
                ? (r.device.model = t[1] + "-" + t[2])
                : (t = r.device.model.match(/(hm|mi)-(\d)[a-rt-z]/i)) &&
                  (r.device.model = t[1] + "-" + t[2])));
      }
      if (
        ("desktop" === r.device.type
          ? (t = /360se(?:[ \/]([\w.]+))?/i.exec(e))
            ? ((r.browser.name = "360 security Explorer"),
              (r.browser.version = { original: t[1] }))
            : (t = /the world(?:[ \/]([\w.]+))?/i.exec(e))
              ? ((r.browser.name = "the world"),
                (r.browser.version = { original: t[1] }))
              : (t = /tencenttraveler ([\w.]+)/i.exec(e))
                ? ((r.browser.name = "tencenttraveler"),
                  (r.browser.version = { original: t[1] }))
                : (t = /LBBROWSER/i.exec(e)) && (r.browser.name = "LBBROWSER")
          : ("mobile" !== r.device.type && "tablet" !== r.device.type) ||
            ((t = /BaiduHD\s+([\w.]+)/i.exec(e))
              ? ((r.browser.name = "BaiduHD"),
                (r.browser.version = { original: t[1] }))
              : (t = /360.s*aphone\s*browser\s*\(version\s*([\w.]+)\)/i.exec(e))
                ? ((r.browser.name = "360 Browser"),
                  (r.browser.version = { original: t[1] }))
                : (t = /flyflow\/([\w.]+)/i.exec(e))
                  ? ((r.browser.name = "Baidu Browser"),
                    (r.browser.version = { original: t[1] }))
                  : (t = /baiduhd ([\w.]+)/i.exec(e))
                    ? ((r.browser.name = "Baidu HD"),
                      (r.browser.version = { original: t[1] }))
                    : (t = /baidubrowser\/([\d\.]+)\s/i.exec(e))
                      ? ((r.browser.name = "baidubrowser"),
                        (r.browser.version = { original: t[1] }))
                      : (t = /LieBaoFast\/([\w.]+)/i.exec(e))
                        ? ((r.browser.name = "LieBao Fast"),
                          (r.browser.version = { original: t[1] }))
                        : (t = /LieBao\/([\w.]+)/i.exec(e))
                          ? ((r.browser.name = "LieBao"),
                            (r.browser.version = { original: t[1] }))
                          : (t = /Sogou\w+\/([0-9\.]+)/i.exec(e))
                            ? ((r.browser.name = "SogouMobileBrowser"),
                              (r.browser.version = { original: t[1] }))
                            : (t = /bdbrowser\w+\/([0-9\.]+)/i.exec(e))
                              ? ((r.browser.name = "百度国际"),
                                (r.browser.version = { original: t[1] }))
                              : "Android" === r.os.name &&
                                  /safari/i.test(e) &&
                                  (t = /chrome\/([0-9\.]+)/i.exec(e))
                                ? (i = e.match(/\s+(\w+Browser)\/?([\d\.]*)/))
                                  ? ((r.browser.name = i[1]),
                                    i[2]
                                      ? (r.browser.version = { original: i[2] })
                                      : (r.browser.version = {
                                          original: t[1],
                                        }))
                                  : ((r.browser.name = "Android Chrome"),
                                    (r.browser.version = { original: t[1] }))
                                : "Android" === r.os.name &&
                                    /safari/i.test(e) &&
                                    (t = /version\/([0-9\.]+)/i.exec(e))
                                  ? (i = e.match(/\s+(\w+Browser)\/?([\d\.]*)/))
                                    ? ((r.browser.name = i[1]),
                                      i[2]
                                        ? (r.browser.version = {
                                            original: i[2],
                                          })
                                        : (r.browser.version = {
                                            original: t[1],
                                          }))
                                    : ((r.browser.name = "Android Browser"),
                                      (r.browser.version = { original: t[1] }))
                                  : /(ipad|iphone).* applewebkit\/.* mobile/i.test(
                                      e,
                                    ) && (r.browser.name = "Safari")),
        (t = e.match(/baiduboxapp\/?([\d\.]*)/i))
          ? ((r.browser.name = "百度框"),
            t[1] && (r.browser.version = { original: t[1] }))
          : /BaiduLightAppRuntime/i.test(e)
            ? (r.browser.name = "轻应用runtime")
            : /Weibo/i.test(e)
              ? (r.browser.name = "微博")
              : /MQQ/i.test(e)
                ? (r.browser.name = "手机QQ")
                : /hao123/i.test(e) && (r.browser.name = "hao123"),
        (t = /MicroMessenger\/([\w.]+)/i.exec(e)))
      ) {
        r.browser.name = "微信";
        var n = t[1].replace(/_/g, ".");
        ((i = /(\d+\.\d+\.\d+\.\d+)/.exec(n)) && (n = i[1]),
          (r.browser.version = { original: n }));
      }
      return (
        (t = /UCBrowser\/([\w.]+)/i.exec(e)) &&
          ((r.browser.name = "UC Browser"),
          (r.browser.version = { original: t[1] })),
        (t = /OPR\/([\w.]+)/i.exec(e))
          ? ((r.browser.name = "Opera"),
            (r.browser.version = { original: t[1] }))
          : (t = /OPiOS\/([\w.]+)/i.exec(e))
            ? ((r.browser.name = "Opera"),
              (r.browser.version = { original: t[1] }))
            : /Trident\/7/i.test(e) && /rv:11/i.test(e)
              ? ((r.browser.name = "Internet Explorer"),
                (r.browser.version = { major: "11", original: "11" }))
              : /Edge\/12/i.test(e) && /Windows Phone|Windows NT/i.test(e)
                ? ((r.browser.name = "Microsoft Edge"),
                  (r.browser.version = { major: "12", original: "12" }))
                : (t = /miuibrowser\/([\w.]+)/i.exec(e)) &&
                  ((r.browser.name = "miui browser"),
                  (r.browser.version = { original: t[1] })),
        r.browser.name ||
          ((t = /Safari\/([\w.]+)/i.exec(e) && /Version/i.test(e)) &&
            (r.browser.name = "Safari")),
        r.browser.name &&
          !r.browser.version &&
          (t = /Version\/([\w.]+)/i.exec(e)) &&
          (r.browser.version = { original: t[1] }),
        "Windows" === r.os.name || /Windows/i.test(e)
          ? ((r.os.name = "Windows"),
            /NT 6.3/i.test(e)
              ? (r.os.version = { alias: "8.1", original: "8.1" })
              : (/NT 6.4/i.test(e) || /NT 10.0/i.test(e)) &&
                (r.os.version = { alias: "10", original: "10" }))
          : "Mac OS X" === r.os.name
            ? ((r.os.name = "Mac OS X"),
              (t = /Mac OS X[\s\_\-\/](\d+[\.\-\_]\d+[\.\-\_]?\d*)/i.exec(e))
                ? (r.os.version = {
                    alias: t[1].replace(/_/g, "."),
                    original: t[1].replace(/_/g, "."),
                  })
                : (r.os.version = { alias: "", original: "" }))
            : /Android/i.test(r.os.name) &&
              (t = e.match(
                /Android[\s\_\-\/i686]?[\s\_\-\/](\d+[\.\-\_]\d+[\.\-\_]?\d*)/i,
              )) &&
              (r.os.version = { alias: t[1], original: t[1] }),
        r
      );
    };
  },
  function (e, t) {
    e.exports = (function () {
      var e = {
          SAMSUNG: {
            "GT-S3370C": ["Samsung", "Corby 3G"],
            "GT-S3650": ["Samsung", "Corby"],
            "GT-S3653": ["Samsung", "Corby"],
            "GT-S3850": ["Samsung", "Corby II"],
            "GT-S5230": ["Samsung", "Star"],
            "GT-S5230W": ["Samsung", "Star"],
            "GT-S5233": ["Samsung", "Star"],
            "GT-S5260": ["Samsung", "Star II"],
            "GT-S5560": ["Samsung", "Marvel"],
            "GT-S5620": ["Samsung", "Monte"],
            "GT-S7550": ["Samsung", "Blue Earth"],
            "GT-S8000": ["Samsung", "Jet"],
            "GT-S8003": ["Samsung", "Jet"],
            "SGH-F480": ["Samsung", "Tocco"],
            "SGH-T528g": ["Samsung", "Straight Talk"],
            "GT-B3410": ["Samsung", "Star Qwerty"],
            "GT-B5310": ["Samsung", "Corby Pro"],
            "GT-B7722": ["Samsung", "Star Duos"],
            "GT-C6712": ["Samsung", "Star II Duos"],
          },
        },
        t = {
          SAMSUNG: {
            "GT- S5250": ["Samsung", "Wave 525"],
            "GT-S5250": ["Samsung", "Wave 525"],
            "GT-S5253": ["Samsung", "Wave 525"],
            "GT-S5330": ["Samsung", "Wave 533"],
            "GT-S5380": ["Samsung", "Wave Y"],
            "GT-S5380D": ["Samsung", "Wave Y"],
            "GT-S5380K": ["Samsung", "Wave Y"],
            "GT-S5750E": ["Samsung", "Wave 575"],
            "GT-S5753E": ["Samsung", "Wave 575"],
            "GT-S7230B": ["Samsung", "Wave 723"],
            "GT-S7230E": ["Samsung", "Wave 723"],
            "GT-S7233E": ["Samsung", "Wave 723"],
            "GT-S7250": ["Samsung", "Wave M"],
            "GT-S7250D": ["Samsung", "Wave M"],
            "GT-S8500": ["Samsung", "Wave"],
            "GT-S8500C": ["Samsung", "Wave"],
            "GT-S8500R": ["Samsung", "Wave"],
            "GT-S8500T": ["Samsung", "Wave"],
            "GT-S8530": ["Samsung", "Wave II"],
            "GT-S8600": ["Samsung", "Wave 3"],
            "SHW-M410": ["Samsung", "Wave 3"],
          },
        },
        i = { SAMSUNG: { "GT-I9500": ["Samsung", "GT-I9500"] } },
        a = {
          "Coolpad D508": ["Coolpad", "D508"],
          "Coolpad E600": ["Coolpad", "E600"],
          "SCH-F839": ["Samsung", "SCH-F839"],
        },
        r = {
          DX900: ["Acer", "Tempo DX900"],
          F900: ["Acer", "Tempo F900"],
          "Coolpad F800": ["Coolpad", "F800"],
          "garmin-asus-Nuvifone-M10": ["Garmin-Asus", "Nuvifone M10"],
          "HP iPAQ 510": ["HP", "iPAQ 510"],
          "HD mini T5555": ["HTC", "HD mini"],
          "HTC HD mini": ["HTC", "HD mini"],
          "HTC HD mini T5555": ["HTC", "HD mini"],
          "HTC HD2": ["HTC", "HD2"],
          "HTC HD2 T8585": ["HTC", "HD2"],
          "HD2 T8585": ["HTC", "HD2"],
          "T-Mobile LEO": ["HTC", "HD2"],
          dopodT5588: ["HTC", "Hengshan"],
          "HTC Mega-T3333": ["HTC", "Mega"],
          "HTC Snap S521": ["HTC", "Snap"],
          "HTC Touch2 T3320": ["HTC", "Touch 2"],
          "HTC Touch2 T3333": ["HTC", "Touch 2"],
          "HTC Touch2 T3335": ["HTC", "Touch 2"],
          "HTC P3700": ["HTC", "Touch Diamond"],
          "HTC Touch Diamond2 T5353": ["HTC", "Touch Diamond 2"],
          "HTC Touch HD T8282": ["HTC", "Touch HD"],
          "HTC Touch HD T8283": ["HTC", "Touch HD"],
          "HTC Touch HD2 T8585": ["HTC", "Touch HD2"],
          "HTC Touch Pro2 T7373": ["HTC", "Touch Pro 2"],
          T7380: ["HTC", "Touch Pro 2"],
          "HTC TyTN II": ["HTC", "TyTN II"],
          "GT-B7300": ["Samsung", "Omnia Lite"],
          "GT-B7610": ["Samsung", "Omnia Pro"],
          "GT-i8000": ["Samsung", "Omnia 2"],
          "GT-I8000": ["Samsung", "Omnia 2"],
          "GT-I8000U": ["Samsung", "Omnia 2"],
          M1i: ["Sony Ericsson", "M1i Aspen"],
        },
        o = {
          Acer: { Allegro: ["Acer", "Allegro"], M310: ["Acer", "Allegro"] },
          Asus: { Galaxy6: ["Asus", "Galaxy 6"] },
          DELL: { "Venue Pro": ["Dell", "Venue Pro"] },
          FujitsuToshibaMobileCommun: { IS12T: ["Fujitsu Toshiba", "IS12T"] },
          HTC: {
            "7 Mozart": ["HTC", "7 Mozart"],
            "7 Mozart T8698": ["HTC", "7 Mozart"],
            T8697: ["HTC", "7 Mozart"],
            T8698: ["HTC", "7 Mozart"],
            PD67100: ["HTC", "7 Mozart"],
            "Mozart T8698": ["HTC", "7 Mozart"],
            Mozart: ["HTC", "7 Mozart"],
            "USCCHTC-PC93100": ["HTC", "Arrive"],
            Gold: ["HTC", "Gold "],
            HD2: ["HTC", "HD2"],
            HD7: ["HTC", "HD7"],
            "HD7 T9292": ["HTC", "HD7"],
            T9295: ["HTC", "HD7"],
            T9296: ["HTC", "HD7"],
            "HD7 Infinity": ["HTC", "HD7"],
            T7575: ["HTC", "7 Pro"],
            "7 Pro T7576": ["HTC", "7 Pro"],
            mwp6985: ["HTC", "Trophy"],
            "7 Trophy T8686": ["HTC", "Trophy"],
            "7 Trophy": ["HTC", "Trophy"],
            PC40100: ["HTC", "Trophy"],
            "Touch-IT Trophy": ["HTC", "Trophy"],
            Radar: ["HTC", "Radar"],
            "Radar 4G": ["HTC", "Radar"],
            "Radar C110e": ["HTC", "Radar"],
            Mazaa: ["HTC", "Mazaa"],
            Mondrian: ["HTC", "Mondrian"],
            Schubert: ["HTC", "Schubert"],
            "7 Schubert T9292": ["HTC", "Schubert"],
            Spark: ["HTC", "Spark"],
            T8788: ["HTC", "Surround"],
            "TITAN X310e": ["HTC", "Titan"],
            X310e: ["HTC", "Titan"],
            PI39100: ["HTC", "Titan"],
            PI86100: ["HTC", "Titan II"],
            Ultimate: ["HTC", "Ultimate"],
          },
          LG: {
            GW910: ["LG", "Optimus 7"],
            "LG E-900": ["LG", "Optimus 7 E900"],
            "LG-E900": ["LG", "Optimus 7 E900"],
            "LG-E900h": ["LG", "Optimus 7 E900"],
            "LG-C900": ["LG", "Optimus 7Q"],
            "LG-C900B": ["LG", "Quantum"],
            "LG-C900k": ["LG", "Quantum"],
          },
          nokia: {
            SeaRay: ["Nokia", "Lumia 800"],
            "800C": ["Nokia", "Lumia 800"],
          },
          NOKIA: {
            710: ["Nokia", "Lumia 710"],
            "Nokia 710": ["Nokia", "Lumia 710"],
            "Lumia 710": ["Nokia", "Lumia 710"],
            "Lumia 719": ["Nokia", "Lumia 719"],
            "Lumia 800": ["Nokia", "Lumia 800"],
            800: ["Nokia", "Lumia 800"],
            "Lumia 900": ["Nokia", "Lumia 900"],
            XXX: ["Nokia", "prototype"],
          },
          SAMSUNG: {
            "GT-I8350": ["Samsung", "Omnia W"],
            "GT-I8350T": ["Samsung", "Omnia W"],
            "SGH-i677": ["Samsung", "Focus Flash"],
            "SGH-i707": ["Samsung", "Taylor"],
            "SGH-i917": ["Samsung", "Omnia 7"],
            "SGH-I917": ["Samsung", "Omnia 7"],
            "SGH-i917.": ["Samsung", "Focus"],
            "SGH-i917R": ["Samsung", "Focus"],
            "SGH-i937": ["Samsung", "Focus S"],
            OMNIA7: ["Samsung", "Omnia 7"],
            OMINA7: ["Samsung", "Omnia 7"],
            Taylor: ["Samsung", "Taylor"],
          },
          TOSHIBA: { TSUNAGI: ["Toshiba", "Tsunagi"] },
        },
        n = {
          Android: [null, null],
          "google sdk": [null, null],
          sdk: [null, null],
          generic: [null, null],
          "generic x86": [null, null],
          "amd brazos": ["AMD", "Fusionbased device"],
          "Amlogic M1 reference board": ["Amlogic", "M1 reference board"],
          AML8726M: ["Amlogic", "AML8726-Mbased device"],
          "vexpress a9": ["ARM", "Versatile Express development platform"],
          bcm7231: ["Broadcom", "BCM7231based device", "television"],
          bcm7425: ["Broadcom", "BCM7425based device", "television"],
          bcm7429: ["Broadcom", "BCM7429based device", "television"],
          "imx50 rdp": ["Freescale", "i.MX50based device"],
          "imx51 bbg": ["Freescale", "i.MX51based device"],
          "imx53 loco": ["Freescale", "i.MX53based device"],
          "imx53 mp204f3": ["Freescale", "i.MX53based device"],
          "imx53 smd": ["Freescale", "i.MX53based device"],
          "imx53 yeagle": ["Freescale", "i.MX53based device"],
          imx6q: ["Freescale", "i.MX6Qbased device"],
          "ODROID-A": ["Hardkernel", "ODROID-A developer tablet", "tablet"],
          "mfld dv10": ["Intel", "Medfieldbased device"],
          "mfld dv20": ["Intel", "Medfieldbased device"],
          "mfld lw00": ["Intel", "Medfieldbased device"],
          "mfld pr2": ["Intel", "Medfieldbased device"],
          "mfld pr3": ["Intel", "Medfieldbased device"],
          "berlin bg2": ["Marvell", "Armada 1000based device", "television"],
          "MStar Amber3": ["MStar", "Amber3based device"],
          "Konka Amber3": ["MStar", "Amber3based device"],
          mt5396: ["Mediatek", "MT5396based device", "television"],
          bird75v2: ["Mediatek", "MT6575based device"],
          "eagle75v1 2": ["Mediatek", "MT6575based device"],
          "MBX DVBT reference board (c03ref)": [
            "MXB",
            "DVBT reference board",
            "television",
          ],
          NS2816: ["Nufront", "NuSmart 2816based device"],
          Ventana: ["nVidia", "Tegra Ventana development kit"],
          Cardhu: ["nVidia", "Tegra 3based device"],
          Panda: ["Pandaboard", "Development Kit"],
          pandaboard: ["Pandaboard", "Development Kit"],
          PandaBoard: ["Pandaboard", "Development Kit"],
          MSM: ["Qualcomm", "Snapdragonbased device"],
          "msm7227 ffa": ["Qualcomm", "Snapdragon S1based device"],
          "msm7627 surf": ["Qualcomm", "Snapdragon S1based device"],
          msm7627a: ["Qualcomm", "Snapdragon S1based device"],
          "msm7627a sku1": ["Qualcomm", "Snapdragon S1based device"],
          "msm7627a sku3": ["Qualcomm", "Snapdragon S1based device"],
          "msm7630 fusion": ["Qualcomm", "Snapdragon S2based device"],
          "msm7630 surf": ["Qualcomm", "Snapdragon S2based device"],
          "msm8660 cougar": ["Qualcomm", "Snapdragon S3based device"],
          "msm8660 surf": ["Qualcomm", "Snapdragon S3based device"],
          msm8960: ["Qualcomm", "Snapdragon S4based device"],
          rk2808sdk: ["Rockchip", "RK2808based device"],
          RK2818: ["Rockchip", "RK2818based device"],
          rk2818sdk: ["Rockchip", "RK2818based device"],
          "Android-for-Rockchip-2818": ["Rockchip", "RK2818based device"],
          rk29sdk: ["Rockchip", "RK29based device"],
          Rk29sdk: ["Rockchip", "RK29based device"],
          rk30sdk: ["Rockchip", "RK30based device"],
          s3c6410: ["Samsung", "S3C6410based device"],
          smdk6410: ["Samsung", "S3C6410based device"],
          SMDKC110: ["Samsung", "Exynos 3110based device"],
          SMDKV210: ["Samsung", "Exynos 4210based device"],
          S5PV210: ["Samsung", "Exynos 4210based device"],
          "sec smdkc210": ["Samsung", "Exynos 4210based device"],
          SMDK4x12: ["Samsung", "Exynos 4212 or 4412based device"],
          smp86xx: ["Sigma", "SMP86xxbased device", "television"],
          sv8860: ["Skyviia", "SV8860based device", "television"],
          "ste u8500": ["ST Ericsson", "Novathor U8500based device"],
          "Telechips M801 Evaluation Board": [
            "Telechips",
            "M801based device",
            "television",
          ],
          "Telechips TCC8900 Evaluation Board": [
            "Telechips",
            "TCC8900based device",
            "television",
          ],
          "TCC8920 STB EV": ["Telechips", "TCC8920based device", "television"],
          OMAP: ["Texas Instruments", "OMAPbased device"],
          "OMAP SS": ["Texas Instruments", "OMAPbased device"],
          "LogicPD Zoom2": ["Texas Instruments", "OMAPbased device"],
          omap3evm: ["Texas Instruments", "OMAP3based device"],
          Omap5sevm: ["Texas Instruments", "OMAP5based device"],
          "pnx8473 kiryung": ["Trident", "PNX8473based device", "television"],
          crespo: ["Google", "Nexus S"],
          Crespo: ["Google", "Nexus S"],
          Crespo4G: ["Google", "Nexus S"],
          Passion: ["Google", "Nexus One"],
          Bravo: ["HTC", "Desire"],
          dream: ["HTC", "Dream"],
          Vogue: ["HTC", "Touch"],
          "Vendor Optimus": ["LG", "Optimus"],
          Stingray: ["Motorola", "XOOM", "tablet"],
          Wingray: ["Motorola", "XOOM", "tablet"],
          maguro: ["Samsung", "Galaxy Nexus"],
          Maguro: ["Samsung", "Galaxy Nexus"],
          "Toro-VZW": ["Samsung", "Galaxy Nexus"],
          blaze: ["Texas Instruments", "Blaze Tablet", "tablet"],
          Blaze: ["Texas Instruments", "Blaze Tablet", "tablet"],
          "Blaze Tablet": ["Texas Instruments", "Blaze Tablet", "tablet"],
          BlueStacks: ["BlueStacks", "App Player", "desktop"],
          "youwave custom": ["Youwave", "Android on PC", "desktop"],
          A100: ["Acer", "Iconia Tab A100", "tablet"],
          A101: ["Acer", "Iconia Tab A101", "tablet"],
          A200: ["Acer", "Iconia Tab A200", "tablet"],
          A500: ["Acer", "Iconia Tab A500", "tablet"],
          A501: ["Acer", "Iconia Tab A501", "tablet"],
          A510: ["Acer", "Iconia Tab A510", "tablet"],
          A511: ["Acer", "Iconia Tab A511", "tablet"],
          A700: ["Acer", "Iconia Tab A700", "tablet"],
          "Acer A800": ["Acer", "Iconia Tab A800", "tablet"],
          E110: ["Acer", "beTouch E110"],
          E120: ["Acer", "beTouch E120"],
          E130: ["Acer", "beTouch E130"],
          E140: ["Acer", "beTouch E140"],
          E210: ["Acer", "beTouch E210"],
          E310: ["Acer", "Liquid mini"],
          E320: ["Acer", "Liquid Express"],
          E330: ["Acer", "Liquid Glow"],
          E400: ["Acer", "beTouch E400"],
          G100W: ["Acer", "G100W"],
          S100: ["Acer", "Liquid"],
          S110: ["Acer", "Stream"],
          S120: ["Acer", "Liquid mt"],
          S300: ["Acer", "Iconia Smart"],
          S500: ["Acer", "CloudMobile"],
          TD600: ["Acer", "beTouch TD600"],
          Liquid: ["Acer", "Liquid"],
          "Liquid E": ["Acer", "Liquid E"],
          "Liquid Mt": ["Acer", "Liquid mt"],
          "Liquid MT": ["Acer", "Liquid mt"],
          "Liquid Metal": ["Acer", "Liquid mt"],
          Stream: ["Acer", "Stream"],
          N700: ["aigo", "N700", "tablet"],
          M801: ["aigo", "M801", "tablet"],
          Novo7: ["Ainovo", "Novo7", "tablet"],
          "Novo7 Aurora": ["Ainovo", "Novo7 Aurora", "tablet"],
          "Novo7 Advanced": ["Ainovo", "Novo7 Advanced", "tablet"],
          "Novo7 Advanced2": ["Ainovo", "Novo7 Advanced 2", "tablet"],
          "Novo7 Basic": ["Ainovo", "Novo7 Basic", "tablet"],
          "Novo7 ELF": ["Ainovo", "Novo7 Elf", "tablet"],
          "Novo7 PALADIN": ["Ainovo", "Novo7 Paladin", "tablet"],
          "Novo8 Advanced": ["Ainovo", "Novo8 Advanced", "tablet"],
          "one touch 890": ["Alcatel", "One Touch 890"],
          "one touch 890D": ["Alcatel", "One Touch 890"],
          "one touch 891": ["Alcatel", "One Touch 891"],
          "ONE TOUCH 903": ["Alcatel", "One Touch 903SHV-E170K"],
          "one touch 906": ["Alcatel", "One Touch 906"],
          "one touch 908": ["Alcatel", "One Touch 908"],
          "one touch 908F": ["Alcatel", "One Touch 908"],
          "one touch 908S": ["Alcatel", "One Touch 908"],
          "one touch 910": ["Alcatel", "One Touch 910"],
          "one touch 918": ["Alcatel", "One Touch 918"],
          "one touch 918D": ["Alcatel", "One Touch 918"],
          "ONE TOUCH 918D": ["Alcatel", "One Touch 918"],
          "one touch 918M": ["Alcatel", "One Touch 918"],
          "one touch 918N": ["Alcatel", "One Touch 918"],
          "one touch 980": ["Alcatel", "One Touch 980"],
          "one touch 980A": ["Alcatel", "One Touch 980"],
          "one touch 981A": ["Alcatel", "One Touch 981"],
          "one touch 986": ["Alcatel", "One Touch 986"],
          "one touch 990": ["Alcatel", "One Touch 990"],
          "one touch 990A": ["Alcatel", "One Touch 990"],
          "one touch 991": ["Alcatel", "One Touch 991"],
          "one touch 991D": ["Alcatel", "One Touch 991"],
          "ONE TOUCH 993": ["Alcatel", "One Touch 993"],
          "one touch 995": ["Alcatel", "One Touch 995"],
          "Telenor OneTouch": ["Alcatel", "One Touch 990"],
          "OT 918": ["Alcatel", "One Touch 918"],
          Venture: ["Alcatel", "Venture"],
          "Allwinner A10": ["AllWinner", "A10", "tablet"],
          "97FC": ["AllWinner", "A10 97FC", "tablet"],
          "Kindle Fire": ["Amazon", "Kindle Fire", "tablet"],
          "Amazon Kindle Fire": ["Amazon", "Kindle Fire", "tablet"],
          AMD120: ["AnyDATA", "AnyTAB AMD120", "tablet"],
          MW0811: ["AOC", "Breeze MW0811", "tablet"],
          "MW0821 V2.0": ["AOC", "Breeze MW0821", "tablet"],
          MW0922: ["AOC", "Breeze MW0922", "tablet"],
          "Apanda A60": ["Apanda", "A60"],
          "apanda-A60": ["Apanda", "A60"],
          A80KSC: ["Archos", "Arnova 8", "tablet"],
          AN7CG2: ["Archos", "Arnova 7", "tablet"],
          A101B: ["Archos", "Arnova 10", "tablet"],
          AN10BG2DT: ["Archos", "Arnova 10 B", "tablet"],
          AN10G2: ["Archos", "Arnova 10 G2", "tablet"],
          A32: ["Archos", "32", "media"],
          A35DE: ["Archos", "35 Smart Home Phone"],
          A43: ["Archos", "43", "media"],
          Archos5: ["Archos", "5", "media"],
          A70H: ["Archos", "7", "tablet"],
          A70HB: ["Archos", "7", "tablet"],
          A70BHT: ["Archos", "7", "tablet"],
          A70CHT: ["Archos", "7C", "tablet"],
          A70S: ["Archos", "70", "tablet"],
          A7EB: ["Archos", "70B", "tablet"],
          "ARCHOS 70it2": ["Archos", "70 IT 2", "tablet"],
          "ARCHOS 80G9": ["Archos", "80 G9", "tablet"],
          "ARCHOS 101G9": ["Archos", "101 G9", "tablet"],
          A101IT: ["Archos", "101 IT", "tablet"],
          ASTRI: ["ASTRI", "e-reader", "ereader"],
          eeepc: ["Asus", "Eee Pc"],
          "asus laptop": ["Asus", "Eee Pc"],
          ME171: ["Asus", "Eee Pad MeMO", "tablet"],
          "Slider SL101": ["Asus", "Eee Pad Slider", "tablet"],
          EPAD: ["Asus", "Eee Pad Transformer", "tablet"],
          TF101: ["Asus", "Eee Pad Transformer", "tablet"],
          "Transformer TF101": ["Asus", "Eee Pad Transformer", "tablet"],
          "Transformer TF101G": ["Asus", "Eee Pad Transformer", "tablet"],
          TF201: ["Asus", "Eee Pad Transformer Prime", "tablet"],
          "Transformer Prime TF201": [
            "Asus",
            "Eee Pad Transformer Prime",
            "tablet",
          ],
          "Transformer Prime": ["Asus", "Eee Pad Transformer Prime", "tablet"],
          "Transformer Pad TF300T": ["Asus", "Transformer Pad 300", "tablet"],
          "ASUS Transformer TF300T": ["Asus", "Transformer Pad 300", "tablet"],
          "ASUS Transformer Pad TF300T": [
            "Asus",
            "Transformer Pad 300",
            "tablet",
          ],
          "ASUS Transformer Pad TF300TG": [
            "Asus",
            "Transformer Pad 300",
            "tablet",
          ],
          "ASUS Transformer Pad TF700T": [
            "Asus",
            "Transformer Pad Infinity 700",
            "tablet",
          ],
          "ASUS Transformer Pad TF700K": [
            "Asus",
            "Transformer Pad Infinity 700",
            "tablet",
          ],
          "ASUS Transformer TF700K": [
            "Asus",
            "Transformer Pad Infinity 700",
            "tablet",
          ],
          PadFone: ["Asus", "Padfone", "tablet"],
          "OMS TTD": ["Asus", "Eee Pc T10"],
          "ASUS T20": ["Asus", "Eee Pc T20"],
          ETBW11AA: ["Asus", "Tough"],
          "AUX V900": ["AUX", "V900"],
          M910A: ["AUX", "M910"],
          "PICOpad-QGN": ["Axioo", "Picopad QGN", "tablet"],
          NOOK: ["Barnes & Noble", "NOOK", "ereader"],
          NookColor: ["Barnes & Noble", "NOOK Color", "ereader"],
          "NOOK BNRV200": ["Barnes & Noble", "NOOK Color", "ereader"],
          "NOOK BNRV300": ["Barnes & Noble", "NOOK Color", "ereader"],
          NookTablet: ["Barnes & Noble", "NOOK Tablet", "ereader"],
          "Nook Tablet": ["Barnes & Noble", "NOOK Tablet", "ereader"],
          "NOOK BNTV250": ["Barnes & Noble", "NOOK Tablet", "ereader"],
          "NOOK BNTV250A": ["Barnes & Noble", "NOOK Tablet", "ereader"],
          BNTV250: ["Barnes & Noble", "NOOK Tablet", "ereader"],
          BNTV250A: ["Barnes & Noble", "NOOK Tablet", "ereader"],
          "NOOK Slate": ["Barnes & Noble", "NOOK Tablet", "ereader"],
          "BenWee 5100": ["BenWee", "5100"],
          CA907AAC0G: ["Besta", "CA907AAC0G"],
          BM999: ["Bmorn", "BM999", "tablet"],
          V11: ["Bmorn", "V11", "tablet"],
          V99: ["Bmorn", "V99", "tablet"],
          "bq DaVinci": ["bq", "DaVinci", "tablet"],
          CT704: ["Carrefour", "CT704", "tablet"],
          CT1002: ["Carrefour", "CT1002", "tablet"],
          "Camangi-Mangrove7": ["Camangi", "Mangrove 7", "tablet"],
          WS171: ["Camangi", "WebStation", "tablet"],
          IS11CA: ["Casio", "GzOne IS11CA"],
          C771: ["Casio", "GzOne Commando"],
          "CAT NOVA": ["Cat", "NOVA", "tablet"],
          ARMM3V: ["chinaleap", "ARMM3V", "tablet"],
          "CIUS-7": ["Cisco", "Cius", "tablet"],
          "CIUS-7-AT": ["Cisco", "Cius", "tablet"],
          "CSL Spice MI300": ["CSL", "Spice MI300"],
          "CSL-MI410": ["CSL", "Spice MI410"],
          MID1024: ["Coby", "Kyros MID1024", "tablet"],
          MID1125: ["Coby", "Kyros MID1125", "tablet"],
          MID1126: ["Coby", "Kyros MID1126", "tablet"],
          MID7010: ["Coby", "Kyros MID7010", "tablet"],
          MID7012: ["Coby", "Kyros MID7012", "tablet"],
          MID7015: ["Coby", "Kyros MID7015", "tablet"],
          MID7015A: ["Coby", "Kyros MID7015", "tablet"],
          MID7016: ["Coby", "Kyros MID7016", "tablet"],
          MID7020: ["Coby", "Kyros MID7020", "tablet"],
          MID7022: ["Coby", "Kyros MID7022", "tablet"],
          MID7024: ["Coby", "Kyros MID7024", "tablet"],
          MID7025: ["Coby", "Kyros MID7025", "tablet"],
          MID7127: ["Coby", "Kyros MID7127", "tablet"],
          MID8024: ["Coby", "Kyros MID8024", "tablet"],
          MID8125: ["Coby", "Kyros MID8125", "tablet"],
          MID8127: ["Coby", "Kyros MID8127", "tablet"],
          Z71: ["Commtiva", "Z71"],
          "V-T100": ["Commtiva", "V-T100"],
          "FIH-FB0": ["Commtiva", "HD700"],
          "Coolpad D510": ["Coolpad", "D510"],
          "Coolpad 8020": ["Coolpad", "8020"],
          D530: ["Coolpad", "D530"],
          "Coolpad D530": ["Coolpad", "D530"],
          D539: ["Coolpad", "D539"],
          "Coolpad D539": ["Coolpad", "D539"],
          E239: ["Coolpad", "E239"],
          "Coolpad E239": ["Coolpad", "E239"],
          "Coolpad N930": ["Coolpad", "N930"],
          N930: ["Coolpad", "N930"],
          "Coolpad W706": ["Coolpad", "W706"],
          "Coolpad W706+": ["Coolpad", "W706"],
          "Coolpad W708": ["Coolpad", "W708"],
          W711: ["Coolpad", "W711"],
          "Coolpad 5010": ["Coolpad", "5010"],
          "Coolpad 5210": ["Coolpad", "5210"],
          "Coolpad 5820": ["Coolpad", "5820"],
          5832: ["Coolpad", "5832"],
          "Coolpad 5832": ["Coolpad", "5832"],
          5855: ["Coolpad", "5855"],
          "Coolpad 5860": ["Coolpad", "5860"],
          "Coolpad 5860+": ["Coolpad", "5860"],
          "Coolpad 5860s": ["Coolpad", "5860"],
          5860: ["Coolpad", "5860"],
          "5860A": ["Coolpad", "5860"],
          "Coolpad 5870": ["Coolpad", "5870"],
          5870: ["Coolpad", "5870"],
          "Coolpad 7005": ["Coolpad", "7005"],
          7260: ["Coolpad", "7260"],
          "Coolpad 7019": ["Coolpad", "7019"],
          "Coolpad 7260": ["Coolpad", "7260"],
          "Coolpad 8013": ["Coolpad", "8013"],
          "Coolpad 8809": ["Coolpad", "8809"],
          "Coolpad 8810": ["Coolpad", "8810"],
          8810: ["Coolpad", "8810"],
          8150: ["Coolpad", "8150"],
          "Coolpad 8150D": ["Coolpad", "8150"],
          "Coolpad 8811": ["Coolpad", "8811"],
          "Coolpad 9900": ["Coolpad", "9900"],
          "Coolpad 8050": ["Coolpad", "8050"],
          ZiiO7: ["Creative", "ZiiO 7", "tablet"],
          "ZiiLABS ZiiO7": ["Creative", "ZiiO 7", "tablet"],
          "ZiiLABS ZiiO10 ": ["Creative", "ZiiO 10", "tablet"],
          "CUBE K8GT A": ["Cube", "K8GT A", "tablet"],
          "CUBE K8GT B": ["Cube", "K8GT B", "tablet"],
          "K8GT C": ["Cube", "K8GT C", "tablet"],
          "K8GT H": ["Cube", "K8GT H", "tablet"],
          "CUBE K8GT H": ["Cube", "K8GT H", "tablet"],
          "K8GT W": ["Cube", "K8GT W", "tablet"],
          "CUBE U8GT": ["Cube", "U8GT", "tablet"],
          "CUBE U9GT": ["Cube", "U9GT", "tablet"],
          "CUBE U9GT 2": ["Cube", "U9GT 2", "tablet"],
          "Cube U9GT2": ["Cube", "U9GT 2", "tablet"],
          U9GT: ["Cube", "U9GT", "tablet"],
          "U9GT2 From moage.com": ["Cube", "U9GT 2", "tablet"],
          "N90 From moage.com": ["Cube", "U9GT 2", "tablet"],
          "U9GT S": ["Cube", "U9GT S", "tablet"],
          "U9GT S A": ["Cube", "U9GT SA", "tablet"],
          "U9GTS A": ["Cube", "U9GT SA", "tablet"],
          "U10GT 2": ["Cube", "U10GT 2", "tablet"],
          "U10GT S": ["Cube", "U10GT S", "tablet"],
          "U30GT-H": ["Cube", "U30GT H", "tablet"],
          "CUBE Q7PRO": ["Cube", "Q7 Pro", "tablet"],
          "CUBE Q7PRO J": ["Cube", "Q7 Pro", "tablet"],
          "Cydle M7 (v0005.04.03.12.ko)": ["Cydle", "M7 MultiPAD", "tablet"],
          "Dell Aero": ["Dell", "Aero"],
          "Dell M01M": ["Dell", "Mini 5", "tablet"],
          "Dell Streak": ["Dell", "Streak", "tablet"],
          "001DL": ["Dell", "Streak", "tablet"],
          "101DL": ["Dell", "Streak Pro", "tablet"],
          GS01: ["Dell", "Streak Pro", "tablet"],
          "Dell Streak Pro": ["Dell", "Streak Pro", "tablet"],
          streak7: ["Dell", "Streak 7", "tablet"],
          "Dell Streak 7": ["Dell", "Streak 7", "tablet"],
          "Dell Streak 10 Pro": ["Dell", "Streak 10 Pro", "tablet"],
          "Dell V04B": ["Dell", "Streak V04B", "tablet"],
          "Dell Venue": ["Dell", "Venue"],
          "Dell XCD35": ["Dell", "XCD35"],
          XCD35: ["Dell", "XCD35"],
          iDx7: ["Digma", "iDx7", "tablet"],
          iDx10: ["Digma", "iDx10", "tablet"],
          "iDx10 3G": ["Digma", "iDx10", "tablet"],
          DM009SH: ["Disney Mobile", "DM009SH"],
          DM010SH: ["Disney Mobile", "DM010SH"],
          DM012SH: ["Disney Mobile", "DM012SH"],
          "F-08D": ["Disney Mobile", "F-08D"],
          "P-05D": ["Disney Mobile", "P-05D"],
          "Tablet-P27": ["DracoTek", "P27 Tablet", "tablet"],
          edgejr: ["EnTourage", "Pocket eDGe", "tablet"],
          l97D: ["EPad", "l97D", "tablet"],
          M4301: ["Eston", "MID M4301", "media"],
          P10AN: ["Exper", "Easypad P10AN", "tablet"],
          "FIH-F0X": ["FIH", "F0X"],
          "Fly IQ260": ["Fly", "IQ260 BlackBird"],
          ISW11F: ["Fujitsu", "Arrows Z"],
          ISW13F: ["Fujitsu", "Arrows Z"],
          IS12F: ["Fujitsu", "Arrows ES"],
          "F-01D": ["Fujitsu", "Arrows Tab LTE", "tablet"],
          "F-03D": ["Fujitsu", "Arrows Kiss"],
          "F-05D": ["Fujitsu", "Arrows X LTE"],
          "F-07D": ["Fujitsu", "Arrows Ã�Â¼"],
          "F-10D": ["Fujitsu", "Arrows X F-10D"],
          "F-12C": ["Fujitsu", "Globetrotter"],
          f12arc: ["Fujitsu", "F12arc"],
          M532: ["Fujitsu", "Stylistic M532", "tablet"],
          Garminfone: ["Garmin-Asus", "Garminfone"],
          "Garmin-Asus A10": ["Garmin-Asus", "Nuvifone A10"],
          "Garmin-Asus A50": ["Garmin-Asus", "Nuvifone A50"],
          TPA60W: ["Gateway", "TPA60W", "tablet"],
          "Geeksphone ZERO": ["Geeksphone", "ZERO"],
          "gemei G2": ["Gemei", "G2", "tablet"],
          "Gemei G2": ["Gemei", "G2", "tablet"],
          "gemei G3": ["Gemei", "G3", "tablet"],
          "Gemei G9": ["Gemei", "G9", "tablet"],
          "GSmart G1317D": ["Gigabyte", "GSmart G1317D"],
          "Gigabyte TB100": ["Gigabyte", "TB100", "tablet"],
          GN100: ["Gionee", "GN100"],
          GN105: ["Gionee", "GN105"],
          GN106: ["Gionee", "GN106"],
          GN200: ["Gionee", "GN200"],
          GN205: ["Gionee", "GN205"],
          GN700W: ["Gionee", "GN700W"],
          GN708W: ["Gionee", "GN708W"],
          "Google Ion": ["Google", "Ion"],
          "Nexus One": ["Google", "Nexus One"],
          NexusOne: ["Google", "Nexus One"],
          "HTC Nexus One": ["Google", "Nexus One"],
          "Nexus S": ["Google", "Nexus S"],
          "Google Nexus S": ["Google", "Nexus S"],
          "Nexus S 4G": ["Google", "Nexus S 4G"],
          "Dooderbutt-4.0.3-v1": ["Google", "Nexus S 4G"],
          "Nexus 7": ["Google", "Nexus 7", "tablet"],
          "Haier HW-W910": ["Haier", "HW-W910"],
          SN10T1: ["HANNspree", "HANNSpad SN10T1", "tablet"],
          SN10T2: ["HANNspree", "HANNSpad SN10T2", "tablet"],
          HannsComb: ["HANNspree", "HANNSpad", "tablet"],
          X1: ["HCL", "ME X1", "tablet"],
          "MID Serails": ["Herotab", "C8", "tablet"],
          "MID Serials": ["Herotab", "C8", "tablet"],
          "COSMO DUO": ["Hiscreen", "Cosmo DUO", "tablet"],
          "HS-U8": ["Hisense", "U8"],
          "HS-T92": ["Hisense", "T92"],
          "HS-E860": ["Hisense", "E860"],
          "HS-E910": ["Hisense", "E910"],
          "HS-E926": ["Hisense", "E926"],
          "HS-EG900": ["Hisense", "EG900"],
          "HS-ET919": ["Hisense", "ET919"],
          EG968B: ["Hisense", "EG968B"],
          "HKPHONE H8-3G": ["HKPhone", "H8 3G"],
          "HOSIN U2": ["Hosin", "U2"],
          Touchpad: ["HP", "TouchPad", "tablet"],
          "HP Touchpad": ["HP", "TouchPad", "tablet"],
          "cm tenderloin": ["HP", "TouchPad", "tablet"],
          "aokp tenderloin": ["HP", "TouchPad", "tablet"],
          "HTC Amaze 4G": ["HTC", "Amaze 4G"],
          "HTC Ruby": ["HTC", "Amaze 4G"],
          "HTC Amaze 4G(Ruby)": ["HTC", "Amaze 4G"],
          "Amaze 4G": ["HTC", "Amaze 4G"],
          "HTC Aria": ["HTC", "Aria"],
          "HTC Aria A6380": ["HTC", "Aria"],
          "HTC Liberty A6380": ["HTC", "Aria"],
          "HTC Liberty": ["HTC", "Aria"],
          "HTC A6366": ["HTC", "Aria"],
          "HTC Bee": ["HTC", "Bee"],
          "HTC ChaCha": ["HTC", "ChaCha"],
          "HTC ChaCha A810e": ["HTC", "ChaCha"],
          "HTC ChaChaCha A810e": ["HTC", "ChaCha"],
          "HTC A810e": ["HTC", "ChaCha"],
          "HTC A9188": ["HTC", "Tianxi"],
          "HTC Bravo": ["HTC", "Desire"],
          "HTC Desire": ["HTC", "Desire"],
          "HTC Desire A8181": ["HTC", "Desire"],
          "HTC Desire A8183": ["HTC", "Desire"],
          "HTC Desire Beats A8181": ["HTC", "Desire"],
          "HTC Desire CDMA": ["HTC", "Desire"],
          "HTC Desire SMS": ["HTC", "Desire"],
          "HTC Desire S.M.S": ["HTC", "Desire"],
          "HTC Desire C": ["HTC", "Desire C"],
          "HTC DesireHD": ["HTC", "Desire HD"],
          "HTC DesireHD A9191": ["HTC", "Desire HD"],
          "HTC DesireHD A9192": ["HTC", "Desire HD"],
          "HTC Desire HD A9191": ["HTC", "Desire HD"],
          "HTC A9191": ["HTC", "Desire HD"],
          "HTC A9191 for AT&T": ["HTC", "Desire HD"],
          "HTC A9192": ["HTC", "Desire HD"],
          "HTC Desire HD": ["HTC", "Desire HD"],
          "HTC Desire HD with Beats Audio": ["HTC", "Desire HD"],
          "HTC Desire S": ["HTC", "Desire S"],
          "HTC DesireS": ["HTC", "Desire S"],
          "HTC DesiresS": ["HTC", "Desire S"],
          "HTC DesireS S510e": ["HTC", "Desire S"],
          "HTC DesireS S510b": ["HTC", "Desire S"],
          "HTC Desire S S510e": ["HTC", "Desire S"],
          "HTC S510e": ["HTC", "Desire S"],
          "HTC Desire Saga": ["HTC", "Desire S"],
          "HTC Desire V": ["HTC", "Desire V"],
          "HTC T328w": ["HTC", "Desire V"],
          "HTC Desire VC": ["HTC", "Desire VC"],
          "HTC T328d": ["HTC", "Desire VC"],
          "HTC T328t": ["HTC", "Desire VT"],
          "HTC Desire Z": ["HTC", "Desire Z"],
          "HTC DesireZ": ["HTC", "Desire Z"],
          "HTC DesireZ A7272": ["HTC", "Desire Z"],
          "HTC Desire Z A7272": ["HTC", "Desire Z"],
          "HTC Vision": ["HTC", "Desire Z"],
          "HTC A7275": ["HTC", "Desire Z"],
          "HTC Dream": ["HTC", "Dream"],
          "HTC S710d": ["HTC", "Droid Incredible 2"],
          "HTC Incredible 2": ["HTC", "Droid Incredible 2"],
          "HTC X515d": ["HTC", "EVO 3D"],
          "HTC X515m": ["HTC", "EVO 3D"],
          "HTC X515C": ["HTC", "EVO 3D"],
          "HTC Evo 3D": ["HTC", "EVO 3D"],
          "HTC EVO 3D": ["HTC", "EVO 3D"],
          "HTC EVO 3D GSM": ["HTC", "EVO 3D"],
          "HTC EVO 3D X515a": ["HTC", "EVO 3D"],
          "HTC EVO 3D GSM X515m": ["HTC", "EVO 3D"],
          "HTC EVO 3D X515m": ["HTC", "EVO 3D"],
          "HTC EVO 3D X515M": ["HTC", "EVO 3D"],
          "HTC EVO3D X515a": ["HTC", "EVO 3D"],
          "HTC EVO3D X515m": ["HTC", "EVO 3D"],
          "HTC Evo 3D X515m": ["HTC", "EVO 3D"],
          "HTC Evo 3D with Beats Audio X515m": ["HTC", "EVO 3D"],
          "HTC Evo 4G": ["HTC", "EVO 4G"],
          "HTC EVO 4G": ["HTC", "EVO 4G"],
          "HTC X515E": ["HTC", "EVO 4G+"],
          "HTC EVO 4G+ For Sprint": ["HTC", "EVO 4G+"],
          "HTC EVO 4G++ For Sprint": ["HTC", "EVO 4G+"],
          "HTC C715c": ["HTC", "EVO Design 4G"],
          "HTC Design 4G": ["HTC", "EVO Design 4G"],
          "HTC EVO design 4G": ["HTC", "EVO Design 4G"],
          "HTC EVO Design 4G": ["HTC", "EVO Design 4G"],
          "HTC Evo Shift": ["HTC", "EVO Shift"],
          "HTC EVO Shift 4G": ["HTC", "EVO Shift"],
          "HTC A310e": ["HTC", "Explorer"],
          "HTC Explorer": ["HTC", "Explorer"],
          "HTC Explorer A310b": ["HTC", "Explorer"],
          "HTC Explorer A310e": ["HTC", "Explorer"],
          "HTC P510e": ["HTC", "Flyer", "tablet"],
          "HTC Flyer": ["HTC", "Flyer", "tablet"],
          "HTC Flyer P510e": ["HTC", "Flyer", "tablet"],
          "HTC Flyer P512": ["HTC", "Flyer", "tablet"],
          "HTC Flyer P512 NA": ["HTC", "Flyer", "tablet"],
          "HTC P515E": ["HTC", "Flyer 4G", "tablet"],
          "HTC Gratia A6380": ["HTC", "Gratia"],
          "HTC HD": ["HTC", "HD"],
          "HTC HD2": ["HTC", "HD2"],
          "HTC HD2 T8585": ["HTC", "HD2"],
          "HTC HD2(Leo)": ["HTC", "HD2"],
          "HTC HD7": ["HTC", "HD7"],
          "HTC T9299+": ["HTC", "HD7"],
          "HTC HD7 for Sprint": ["HTC", "HD7"],
          "HTC HD7 4G T9299 For AT&T": ["HTC", "HD7"],
          "HTC HD7 4G T9299+ For AT&T": ["HTC", "HD7"],
          "HTC T9299+ For AT&T": ["HTC", "HD7"],
          "HTC HD7S T9399+": ["HTC", "HD7s"],
          "HTC HD7S T9899+": ["HTC", "HD7s"],
          "HTC T9899+ For AT&T": ["HTC", "HD7s"],
          "VitMod ExtraLite 1.6.5.fullodex for HTC HD7 Pro": ["HTC", "HD7 Pro"],
          "HTC Hero": ["HTC", "Hero"],
          "HTC HERO": ["HTC", "Hero"],
          "HTC Hero CDMA": ["HTC", "Hero"],
          "HTC HERO CDMA": ["HTC", "Hero"],
          "HTC HERO200": ["HTC", "Hero 200"],
          "HTC Hero S": ["HTC", "Hero S"],
          "HTC IMAGIO": ["HTC", "Imagio"],
          "HTC Incredible": ["HTC", "Incredible"],
          "HTC Incredible S710E": ["HTC", "Incredible S"],
          "HTC S710e": ["HTC", "Incredible S"],
          "HTC Incredible S": ["HTC", "Incredible S"],
          "HTC Incredible S S710e": ["HTC", "Incredible S"],
          "HTC Incredible S s710e": ["HTC", "Incredible S"],
          "HTC IncredibleS S710e": ["HTC", "Incredible S"],
          "HTC Incredible S with Beats Audio": ["HTC", "Incredible S"],
          "HTC Vivo": ["HTC", "Incredible S"],
          "HTC Innovation": ["HTC", "Innovation"],
          "HTC Inspire 4G": ["HTC", "Inspire 4G"],
          "HTC HD7 Inspire 4G For Vodafone": ["HTC", "Inspire 4G"],
          "HTC P715a": ["HTC", "Jetstream", "tablet"],
          "HTC Legend": ["HTC", "Legend"],
          "HTC Magic": ["HTC", "Magic"],
          "HTC Sapphire": ["HTC", "Magic"],
          "HTC Lexikon": ["HTC", "Merge"],
          "HTC One S": ["HTC", "One S"],
          "HTC Z520e": ["HTC", "One S"],
          "HTC One V": ["HTC", "One V"],
          "HTC T320e": ["HTC", "One V"],
          "HTC One X": ["HTC", "One X"],
          "HTC S720e": ["HTC", "One X"],
          "HTC Endeavour-LS": ["HTC", "One X"],
          "HTC One XL": ["HTC", "One XL"],
          "HTC X710a": ["HTC", "Raider 4G"],
          "HTC Raider": ["HTC", "Raider 4G"],
          "HTC Raider X710e": ["HTC", "Raider 4G"],
          "HTC Raider X710s": ["HTC", "Raider 4G"],
          "HTC Raider 4G X710e": ["HTC", "Raider 4G"],
          "HTC PH39100": ["HTC", "Raider 4G"],
          "HTC Holiday": ["HTC", "Raider 4G"],
          "HTC Velocity 4G X710s": ["HTC", "Raider 4G"],
          "HTC Rezound": ["HTC", "Rezound"],
          "HTC Rhyme S510b": ["HTC", "Rhyme"],
          "HTC S510b": ["HTC", "Rhyme"],
          "HTC Bliss": ["HTC", "Rhyme"],
          "HTC Bliss S510b": ["HTC", "Rhyme"],
          "HTC Salsa C510e": ["HTC", "Salsa"],
          "HTC C510e": ["HTC", "Salsa"],
          "HTC Z710a": ["HTC", "Sensation"],
          "HTC Z710e": ["HTC", "Sensation"],
          "HTC Z710t": ["HTC", "Sensation"],
          "HTC Sensation": ["HTC", "Sensation"],
          "HTC Sensation Z710": ["HTC", "Sensation"],
          "HTC Sensation Z710a": ["HTC", "Sensation"],
          "HTC Sensation Z710e": ["HTC", "Sensation"],
          "HTC Sensation Z710E": ["HTC", "Sensation"],
          "HTC Sensation Z710e For AT&T": ["HTC", "Sensation"],
          "HTC Sensation Z710e with Beats Audio": ["HTC", "Sensation"],
          "HTC Sensation with Beats Audio Z710e": ["HTC", "Sensation"],
          "HTC Sensation with Beats Audio": ["HTC", "Sensation"],
          "HTC Sensation Taste": ["HTC", "Sensation"],
          "HTC Pyramid": ["HTC", "Sensation"],
          "HTC Pyramid Z710a": ["HTC", "Sensation"],
          "HTC Pyramid Z710e": ["HTC", "Sensation"],
          "HTC Sensation 4G": ["HTC", "Sensation"],
          "HTC Sensation 4G with Beats Audio": ["HTC", "Sensation"],
          "HTC Sensation G14": ["HTC", "Sensation"],
          "HTC Sensation G14 for AT&T": ["HTC", "Sensation"],
          "HTC G14 sensation": ["HTC", "Sensation"],
          "HTC Z715e": ["HTC", "Sensation XE"],
          "HTC Sensation Z715e": ["HTC", "Sensation XE"],
          "HTC SensationXE Beats": ["HTC", "Sensation XE"],
          "HTC SensationXE Beats Z715a": ["HTC", "Sensation XE"],
          "HTC SensationXE Beats Z715e": ["HTC", "Sensation XE"],
          "HTC Sensation XE": ["HTC", "Sensation XE"],
          "HTC Sensation XE Z715e": ["HTC", "Sensation XE"],
          "HTC SensationXE Z715e": ["HTC", "Sensation XE"],
          "HTC Sensation XE Beats": ["HTC", "Sensation XE"],
          "HTC SensationXE with Beats Audio": ["HTC", "Sensation XE"],
          "HTC Sensation XE with Beats Audio": ["HTC", "Sensation XE"],
          "HTC Sensation XE with Beats Audio Z715a": ["HTC", "Sensation XE"],
          "HTC Sensation Juredroid XE Beats Audio": ["HTC", "Sensation XE"],
          "HTC Sensation XE with Beats Audio Z715e": ["HTC", "Sensation XE"],
          "HTC Sensation XE With Beats Audio Z715e": ["HTC", "Sensation XE"],
          "HTC Sensation 4G XE with Beats Audio": ["HTC", "Sensation XE"],
          "HTC Sensation with Beats Audio Z715e": ["HTC", "Sensation XE"],
          "HTC X315E": ["HTC", "Sensation XL"],
          "HTC SensationXL Beats X315b": ["HTC", "Sensation XL"],
          "HTC SensationXL Beats X315e": ["HTC", "Sensation XL"],
          "HTC Sensation XL with Beats Audio X315b": ["HTC", "Sensation XL"],
          "HTC Sensation XL with Beats Audio X315e": ["HTC", "Sensation XL"],
          "HTC Runnymede": ["HTC", "Sensation XL"],
          "HTC G21": ["HTC", "Sensation XL"],
          "HTC PH06130": ["HTC", "Status"],
          "HTC Status": ["HTC", "Status"],
          "HTC Tattoo": ["HTC", "Tattoo"],
          "HTC TATTOO A3288": ["HTC", "Tattoo"],
          "HTC click": ["HTC", "Tattoo"],
          "HTC X310e": ["HTC", "Titan"],
          "HTC T7373": ["HTC", "Touch Pro II"],
          "HTC ThunderBolt": ["HTC", "ThunderBolt"],
          "HTC Mecha": ["HTC", "ThunderBolt"],
          "HTC Velocity 4G": ["HTC", "Velocity 4G"],
          "HTC Wildfire": ["HTC", "Wildfire"],
          "HTC Wildfire A3333": ["HTC", "Wildfire"],
          "HTC A3366": ["HTC", "Wildfire"],
          "HTC A3380": ["HTC", "Wildfire"],
          "HTC WildfireS": ["HTC", "Wildfire S"],
          "HTC Wildfire S": ["HTC", "Wildfire S"],
          "Htc Wildfire s": ["HTC", "Wildfire S"],
          "HTC Wildfire S A510e": ["HTC", "Wildfire S"],
          "HTC Wildfire S A510b": ["HTC", "Wildfire S"],
          "HTC WildfireS A510e": ["HTC", "Wildfire S"],
          "HTC WildfireS A510b": ["HTC", "Wildfire S"],
          "htc wildfire s a510e": ["HTC", "Wildfire S"],
          "HTC Wildfire S A515c": ["HTC", "Wildfire S"],
          "HTC A510a": ["HTC", "Wildfire S"],
          "HTC A510e": ["HTC", "Wildfire S"],
          "HTC A510c": ["HTC", "Wildfire S"],
          HTCX06HT: ["HTC", "Desire"],
          "HTC A6390": ["HTC", "A6390"],
          "HTC A8180": ["HTC", "A8180"],
          "HTC PG762": ["HTC", "PG762"],
          "HTC S715e": ["HTC", "S715e"],
          "HTC S720t": ["HTC", "S720t"],
          "HTC Z510d": ["HTC", "Z510d"],
          "HTC Z560e": ["HTC", "Z560e"],
          "HTC VLE U": ["HTC", "One S"],
          "HTC VLE#U": ["HTC", "One S"],
          "HTC VIE U": ["HTC", "One S"],
          "HTC EVA UL": ["HTC", "One V"],
          "HTC ENR U": ["HTC", "One X"],
          "ENR U": ["HTC", "One X"],
          EndeavorU: ["HTC", "One X"],
          Liberty: ["HTC", "Aria"],
          Desire: ["HTC", "Desire"],
          "Desire A8181": ["HTC", "Desire"],
          "desire hd": ["HTC", "Desire HD"],
          "Desire HD": ["HTC", "Desire HD"],
          "Dedire HD": ["HTC", "Desire HD"],
          "Desire Hd (ace)": ["HTC", "Desire HD"],
          "Desire S": ["HTC", "Desire S"],
          DesireS: ["HTC", "Desire S"],
          "Desire Saga": ["HTC", "Desire S"],
          "Desire Z": ["HTC", "Desire Z"],
          Dream: ["HTC", "Dream"],
          "Droid Incredible": ["HTC", "Droid Incredible"],
          EVO: ["HTC", "EVO"],
          "Evo HD2": ["HTC", "EVO HD"],
          "Evo 3D Beats X515m": ["HTC", "EVO 3D"],
          "Evo 3D GSM": ["HTC", "EVO 3D"],
          "EVO 3D X515m": ["HTC", "EVO 3D"],
          "EVO3D X515m": ["HTC", "EVO 3D"],
          "Evo 4G": ["HTC", "EVO 4G"],
          "EVO 4G": ["HTC", "EVO 4G"],
          photon: ["HTC", "HD mini"],
          "GinDream/GinMagic": ["HTC", "Dream"],
          HD2: ["HTC", "HD2"],
          "HD7  Pro": ["HTC", "HD7 Pro"],
          Hero: ["HTC", "Hero"],
          "HERO CDMA": ["HTC", "Hero"],
          HERO200: ["HTC", "Hero 200"],
          Incredible: ["HTC", "Droid Incredible"],
          "Incredible 2": ["HTC", "Droid Incredible 2"],
          "Incredible S": ["HTC", "Incredible S"],
          "IncredibleS S710e": ["HTC", "Incredible S"],
          IncredibleS: ["HTC", "Incredible S"],
          "Inspire HD": ["HTC", "Inspire 4G"],
          "Inspire 4G": ["HTC", "Inspire 4G"],
          Legend: ["HTC", "Legend"],
          NexusHD2: ["HTC", "HD2"],
          "Nexus HD2": ["HTC", "HD2"],
          "Docomo HT-03A": ["HTC", "Magic"],
          "MIUI.us Sensation 4G": ["HTC", "Sensation 4G"],
          "SiRF Dream": ["HTC", "Dream"],
          Pyramid: ["HTC", "Sensation"],
          Sensation: ["HTC", "Sensation"],
          "Sensation Z710e": ["HTC", "Sensation"],
          "Sensation 4G": ["HTC", "Sensation"],
          "Sensation 4g": ["HTC", "Sensation"],
          "TripNiCE Pyramid": ["HTC", "Sensation"],
          "SensationXE Beats Z715e": ["HTC", "Sensation XE"],
          "SensationXL Beats X315e": ["HTC", "Sensation XL"],
          Click: ["HTC", "Tattoo"],
          Wildfire: ["HTC", "Wildfire"],
          "Wildfire S": ["HTC", "Wildfire S"],
          "Wildfire S A510e": ["HTC", "Wildfire S"],
          "Sprint APX515CKT": ["HTC", "EVO 3D"],
          "Sprint APA9292KT": ["HTC", "EVO 4G"],
          "Sprint APA7373KT": ["HTC", "EVO Shift 4G"],
          "Sprint APC715CKT": ["HTC", "EVO Design 4G"],
          A3380: ["HTC", "Wildfire"],
          A6277: ["HTC", "Hero"],
          a7272: ["HTC", "Desire Z"],
          "A7272+(HTC DesireZ)": ["HTC", "Desire Z"],
          S31HT: ["HTC", "Aria"],
          S710d: ["HTC", "Droid Incredible 2"],
          S710D: ["HTC", "Droid Incredible 2"],
          X06HT: ["HTC", "Desire"],
          "001HT": ["HTC", "Desire HD"],
          X325a: ["HTC", "One X"],
          Z520m: ["HTC", "One S"],
          Z710: ["HTC", "Sensation"],
          Z710e: ["HTC", "Sensation"],
          T9199h: ["HTC", "T9199h"],
          "HTC S610d": ["HTC", "S610d"],
          ADR6200: ["HTC", "Droid Eris"],
          ADR6300: ["HTC", "Droid Incredible"],
          ADR6325VW: ["HTC", "Merge"],
          ADR6330VW: ["HTC", "Rhyme"],
          ADR6350: ["HTC", "Droid Incredible 2"],
          ADR6400L: ["HTC", "Thunderbolt 4G"],
          "ADR6400L 4G": ["HTC", "Thunderbolt 4G"],
          "ADR6410LVW 4G": ["HTC", "Fireball"],
          ADR6425LVW: ["HTC", "Rezound"],
          "ADR6425LVW 4G": ["HTC", "Rezound"],
          "Coquettish Red": ["HTC", "Rezound"],
          PB99400: ["HTC", "Droid Incredible"],
          pcdadr6350: ["HTC", "Droid Incredible 2"],
          PC36100: ["HTC", "EVO 4G"],
          PG06100: ["HTC", "EVO Shift 4G"],
          PG41200: ["HTC", "EVO View 4G", "tablet"],
          PG86100: ["HTC", "EVO 3D"],
          PG8610000: ["HTC", "EVO 3D"],
          PH44100: ["HTC", "EVO Design 4G"],
          PJ83100: ["HTC", "One X"],
          ISW11HT: ["HTC", "EVO 4G"],
          ISW12HT: ["HTC", "EVO 3D"],
          ISW13HT: ["HTC", "J"],
          "USCCADR6275US Carrier ID 45": ["HTC", "Desire"],
          USCCADR6285US: ["HTC", "Hero S"],
          "USCCADR6325US Carrier ID 45": ["HTC", "Merge"],
          MediaPad: ["Huawei", "MediaPad", "tablet"],
          "Huawei MediaPad": ["Huawei", "MediaPad", "tablet"],
          "HUAWEI MediaPad": ["Huawei", "MediaPad", "tablet"],
          "Huawei S7-312u": ["Huawei", "MediaPad", "tablet"],
          "MediaPad 10 FHD": ["Huawei", "MediaPad", "tablet"],
          "Huawei C8500": ["Huawei", "C8500"],
          "Huawei C8500S": ["Huawei", "C8500"],
          "Huawei C8600": ["Huawei", "C8600"],
          "Huawei C8650": ["Huawei", "C8650"],
          "Huawei C8650+": ["Huawei", "C8650"],
          "Huawei C8800": ["Huawei", "IDEOS X5"],
          "Huawei C8810": ["Huawei", "Ascend G300"],
          "Huawei C8812": ["Huawei", "Ascend C8812"],
          "Huawei C8812E": ["Huawei", "Ascend C8812"],
          "Huawei C8825D": ["Huawei", "Ascend C8825D"],
          "Huawei C8860E": ["Huawei", "Honor"],
          "Huawei M835": ["Huawei", "M835"],
          "Huawei M860": ["Huawei", "Ascend"],
          "Huawei M921": ["Huawei", "M921"],
          "Huawei S8520": ["Huawei", "S8520"],
          "Huawei S8600": ["Huawei", "S8600"],
          "Huawei T8300": ["Huawei", "T8300"],
          "Huawei T8600": ["Huawei", "T8600"],
          "Huawei T8830": ["Huawei", "T8830"],
          T8830: ["Huawei", "T8830"],
          T8620: ["Huawei", "T8620"],
          "Huawei T8828": ["Huawei", "T8828"],
          "Huawei U8220": ["Huawei", "U8220"],
          "Huawei u8500": ["Huawei", "IDEOS X2"],
          "Huawei U8815": ["Huawei", "Ascend G300"],
          "Huawei U8825D": ["Huawei", "Ascend G330D"],
          "Huawei U8850": ["Huawei", "Vision"],
          "Huawei U8652": ["Huawei", "Sonic"],
          "Huawei U8800-51": ["Huawei", "IDEOS X5"],
          "Huawei U8818": ["Huawei", "Ascend G300"],
          "Huawei U9000": ["Huawei", "Ascend X"],
          "Huawei IDEOS U8500": ["Huawei", "IDEOS X2"],
          "Huawei IDEOS U8650": ["Huawei", "Sonic"],
          "Huawei IDEOS X3": ["Huawei", "IDEOS X3"],
          "Huawei Ideos X5": ["Huawei", "IDEOS X5"],
          "Huawei Ideos X5 1.12.9(ret4rt)": ["Huawei", "IDEOS X5"],
          "Huawei SONIC": ["Huawei", "Sonic"],
          "Huawei 8100-9": ["Huawei", "U8100"],
          FUSIONideos: ["Huawei", "IDEOS"],
          "Gnappo Ideos": ["Huawei", "IDEOS"],
          Ideos: ["Huawei", "IDEOS"],
          "IDEOS X5": ["Huawei", "IDEOS X5"],
          "Ideos S7": ["Huawei", "IDEOS S7", "tablet"],
          "IDEOS S7": ["Huawei", "IDEOS S7", "tablet"],
          "IDEOS S7 Slim": ["Huawei", "IDEOS S7", "tablet"],
          "Huawei S7": ["Huawei", "IDEOS S7", "tablet"],
          SONIC: ["Huawei", "Sonic"],
          "Kyivstar Aqua": ["Huawei", "Sonic"],
          "Lucky Ultra Sonic U8650": ["Huawei", "Sonic"],
          "Turkcell T20": ["Huawei", "Sonic"],
          "MTC 950": ["Huawei", "U8160"],
          "MTC 955": ["Huawei", "Sonic"],
          "MTC Evo": ["Huawei", "C8500"],
          "MTC Android": ["Huawei", "U8110"],
          S31HW: ["Huawei", "Pocket WiFi S"],
          S41HW: ["Huawei", "Pocket WiFi S II"],
          "007HW": ["Huawei", "Vision"],
          UM840: ["Huawei", "Evolution"],
          M860: ["Huawei", "Ascend"],
          M865: ["Huawei", "Ascend II"],
          M886: ["Huawei", "Glory"],
          C8150: ["Huawei", "IDEOS"],
          c8500: ["Huawei", "C8500"],
          C8500: ["Huawei", "C8500"],
          C8500S: ["Huawei", "C8500"],
          C8600: ["Huawei", "C8600"],
          c8650: ["Huawei", "C8650"],
          C8650: ["Huawei", "C8650"],
          c8800: ["Huawei", "C8800"],
          C8800: ["Huawei", "C8800"],
          c8810: ["Huawei", "Ascend G300C"],
          C8812: ["Huawei", "Ascend C8812"],
          S8600: ["Huawei", "S8600"],
          U8100: ["Huawei", "U8100"],
          U8110: ["Huawei", "U8110"],
          u8120: ["Huawei", "U8120"],
          U8120: ["Huawei", "U8120"],
          U8180: ["Huawei", "IDEOS X1"],
          U8220: ["Huawei", "Pulse"],
          U8300: ["Huawei", "U8300"],
          U8350: ["Huawei", "Boulder"],
          U8150: ["Huawei", "IDEOS"],
          U8160: ["Huawei", "U8160"],
          U8500: ["Huawei", "IDEOS X2"],
          "U8500 HiQQ": ["Huawei", "U8500 HiQQ Edition"],
          U8510: ["Huawei", "IDEOS X3"],
          u8650: ["Huawei", "Sonic"],
          U8650: ["Huawei", "Sonic"],
          "U8650-1": ["Huawei", "Sonic"],
          U8660: ["Huawei", "Sonic"],
          u8800: ["Huawei", "IDEOS X5"],
          U8800: ["Huawei", "IDEOS X5"],
          "U8800+": ["Huawei", "IDEOS X5"],
          U8800X: ["Huawei", "IDEOS X5"],
          U8800pro: ["Huawei", "IDEOS X5 Pro"],
          U8800PRO: ["Huawei", "IDEOS X5 Pro"],
          U8800Pro: ["Huawei", "IDEOS X5 Pro"],
          u8800pro: ["Huawei", "IDEOS X5 Pro"],
          "U8800 Pro": ["Huawei", "IDEOS X5 Pro"],
          U8818: ["Huawei", "Ascend G300"],
          U8850: ["Huawei", "Vision"],
          u8860: ["Huawei", "Honor"],
          U8860: ["Huawei", "Honor"],
          U9000: ["Huawei", "Ascend X"],
          U9200: ["Huawei", "Ascend P1"],
          "U9200-1": ["Huawei", "Ascend P1"],
          U9500: ["Huawei", "Ascend D1"],
          U9501L: ["Huawei", "Ascend D LTE"],
          U9510: ["Huawei", "Ascend D quad"],
          U9510E: ["Huawei", "Ascend D quad"],
          Comet: ["Huawei", "Comet"],
          GS02: ["Huawei", "Honor"],
          GS03: ["Huawei", "Ascend P1"],
          "DroniX-0.5": ["Huawei", "U8180"],
          "MTS-SP101": ["Huawei", "C8511"],
          TSP21: ["Huawei", "U8110"],
          "HYUNDAI H6": ["Hyundai", "Storm H6"],
          "iBall Slide i7011": ["iBall", "Slide i7011"],
          "NetTAB RUNE": ["IconBit", "NetTab Rune", "tablet"],
          D70W: ["Icoo", "D70W", "tablet"],
          D80: ["Icoo", "D80", "tablet"],
          "INFOBAR A01": ["iida", "INFOBAR A01"],
          M009F: ["Infotmic", "M009F"],
          AZ210A: ["Intel", "AZ210A"],
          AZ210B: ["Intel", "AZ210B"],
          AZ510: ["Intel", "AZ510"],
          greenridge: ["Intel", "Green Ridge", "tablet"],
          "INQ Cloud Touch": ["INQ", "Cloud Touch"],
          "ILT-MX100": ["iRiver", "Tab", "tablet"],
          IVIO_DE38: ["Ivio", "DE38"],
          "JY-G2": ["Jiayu", "G2"],
          "JXD S601WIFI": ["JXD", "S601 WIFI", "media"],
          A2: ["KakaTech", "A2"],
          D91: ["KK", "D91", "tablet"],
          K080: ["Kobo", "K080", "ereader"],
          A106: ["koobee", "A160"],
          "KPT A9": ["KPT", "A9"],
          "EV-S100": ["Kttech", "Take EV-S100"],
          "KM-S120": ["Kttech", "Take 2 KM-S120"],
          "KM-S200": ["TAKE", "Janus KM-S200"],
          "KM-S220": ["Kttech", "Take Tachy KM-S220"],
          "Kyobo mirasol eReader": ["Kyobo", "eReader", "ereader"],
          ISW11K: ["Kyocera", "Digno"],
          "JC-KSP8000": ["Kyocera", "Echo"],
          KSP8000: ["Kyocera", "Echo"],
          Zio: ["Kyocera", "Zio"],
          C5155: ["Kyocera", "C5155"],
          C5170: ["Kyocera", "C5170"],
          M9300: ["Kyocera", "M9300"],
          E800: ["K-Touch", "E800"],
          W606: ["K-Touch", "W606"],
          "K-Touch T619": ["K-Touch", "T619"],
          "K-Touch W619": ["K-Touch", "W619"],
          "K-Touch W650": ["K-Touch", "W650"],
          W700: ["K-Touch", "W700"],
          W800: ["K-Touch", "W800"],
          W806: ["K-Touch", "W806"],
          W808: ["K-Touch", "W808"],
          W810: ["K-Touch", "W810"],
          X900: ["Lava", "XOLO X900"],
          "Lenovo A798t": ["Lenovo", "A798t"],
          "LENOVO-Lenovo-A288t": ["Lenovo", "LePhone A288"],
          "ThinkPad Tablet": ["Lenovo", "ThinkPad Tablet", "tablet"],
          K1: ["Lenovo", "IdeaPad K1", "tablet"],
          "Ideapad S10-3T": ["Lenovo", "IdeaPad S10-3T", "tablet"],
          "S2005A-H": ["Lenovo", "S2005A"],
          "IdeaTab S2007A-D": ["Lenovo", "IdeaTab S2007A", "tablet"],
          IdeaTabV2007A: ["Lenovo", "IdeaTab V2007A", "tablet"],
          "IdeaTabV2007A-D-I": ["Lenovo", "IdeaTab V2007A", "tablet"],
          IdeaTabV2010A: ["Lenovo", "IdeaTab V2010A", "tablet"],
          "IdeaTab A2107A-H": ["Lenovo", "IdeaTab V2107A", "tablet"],
          "A1 07": ["Lenovo", "LePad", "tablet"],
          "lepad 001b": ["Lenovo", "LePad", "tablet"],
          "lepad 001n": ["Lenovo", "LePad", "tablet"],
          "3GC101": ["Lenovo", "LePhone 3GC101"],
          "Lenovo 3GC101": ["Lenovo", "LePhone 3GC101"],
          "3GW100": ["Lenovo", "LePhone 3GW100"],
          "Lenovo 3GW100": ["Lenovo", "LePhone 3GW100"],
          "3GW101": ["Lenovo", "LePhone 3GW101"],
          "Lenovo 3GW101": ["Lenovo", "LePhone 3GW101"],
          "Lephone 3GW101": ["Lenovo", "LePhone 3GW101"],
          "Lenovo A1-32AB0": ["Lenovo", "LePhone A1-32AB0"],
          "Lenovo S1-37AH0": ["Lenovo", "LePhone S1-37AH0"],
          "S1 37AHO": ["Lenovo", "LePhone S1-37AH0"],
          "Lenovo S2-38AH0": ["Lenovo", "LePhone S2-38AH0"],
          "Lenovo S2-38AT0": ["Lenovo", "LePhone S2-38AT0"],
          "Lenovo A288t": ["Lenovo", "LePhone A288"],
          "Lenovo A366t": ["Lenovo", "LePhone A366"],
          "Lenovo A390e": ["Lenovo", "LePhone A390"],
          "Lenovo A500": ["Lenovo", "LePhone A500"],
          "Lenovo A520": ["Lenovo", "LePhone A520"],
          "Lenovo A560e": ["Lenovo", "A560"],
          "Lenovo A668t": ["Lenovo", "LePhone A668"],
          "Lenovo A698t": ["Lenovo", "LePhone A698"],
          "Lenovo A750": ["Lenovo", "LePhone A750"],
          "Lenovo A780": ["Lenovo", "LePhone A780"],
          "Lenovo A789": ["Lenovo", "LePhone A789"],
          "Lenovo A790e": ["Lenovo", "LePhone A790"],
          "Lenovo P70": ["Lenovo", "LePhone P70"],
          "Lenovo P700": ["Lenovo", "LePhone P700"],
          "Lenovo S850e": ["Lenovo", "S850"],
          "Lenovo S880": ["Lenovo", "S880"],
          "Lenovo K860": ["Lenovo", "K860"],
          A30t: ["Lenovo", "A30t"],
          "Lenovo A60": ["Lenovo", "A60"],
          "Lenovo A65": ["Lenovo", "A65"],
          "Lenovo A66t": ["Lenovo", "A66t"],
          "Lenovo A68e": ["Lenovo", "A68e"],
          "Lenovo K800": ["Lenovo", "K800"],
          "IDEA TV T100": ["Lenovo", "IDEA TV", "television"],
          "IDEA TV K91": ["Lenovo", "IDEA TV", "television"],
          TC970: ["Le Pan", "TC970", "tablet"],
          LePanII: ["Le Pan", "II", "tablet"],
          "LG-C555": ["LG", "Optimus Chat"],
          "LG-C555-parrot": ["LG", "Optimus Chat"],
          "LG-C660h": ["LG", "Optimus Pro"],
          "LG-C729": ["LG", "DoublePlay"],
          "LG-C800G": ["LG", "Eclypse"],
          "LG-CX670": ["LG", "Optimus 3G"],
          "LG-E400": ["LG", "Optimus L3"],
          "LG-E400f": ["LG", "Optimus L3"],
          "LG-E510": ["LG", "Optimus Hub"],
          "LG-E510f": ["LG", "Optimus Hub"],
          "LG-E510g": ["LG", "Optimus Hub"],
          "LG-E610": ["LG", "Optimus L5"],
          "LG-E612": ["LG", "Optimus L5"],
          "LG-E612g": ["LG", "Optimus L5"],
          "LG-E615F": ["LG", "E615"],
          "LG-E617G": ["LG", "E617"],
          "LG-E720": ["LG", "Optimus Chic"],
          "LG-E720b": ["LG", "Optimus Chic"],
          "LG-E730": ["LG", "Optimus Sol"],
          "LG-E970": ["LG", "Shine"],
          "LG-F100L": ["LG", "Optimus Vu"],
          "LG-F100S": ["LG", "Optimus Vu"],
          "LG-F120K": ["LG", "Optimus LTE Tag"],
          "LG-F120L": ["LG", "Optimus LTE Tag"],
          "LG-F120S": ["LG", "Optimus LTE Tag"],
          "LG-F160K": ["LG", "Optimus LTE II"],
          "LG-F160L": ["LG", "Optimus LTE II"],
          "LG-F160S": ["LG", "Optimus LTE II"],
          "LG-F180L": ["LG", "F180L"],
          "LG-GT540": ["LG", "Optimus"],
          "LG-GT540f": ["LG", "Optimus"],
          "LG-GT540 Swift": ["LG", "Optimus"],
          "LG-GW620": ["LG", "GW620"],
          "LG-KH5200": ["LG", "Andro-1"],
          "LG-KU3700": ["LG", "Optimus One"],
          "LG-KU5400": ["LG", "PRADA 3.0"],
          "LG-KU5900": ["LG", "Optimus Black"],
          "LG-L40G": ["LG", "L40G"],
          "LG-LG855": ["LG", "Marquee"],
          "LG-LS670": ["LG", "Optimus S"],
          "LG-LS696": ["LG", "Optimus Elite"],
          "LG-LS840": ["LG", "Viper 4G"],
          "LG-LS855": ["LG", "Marquee"],
          "LG-LS860": ["LG", "'Cayenne'"],
          "LG-LS970": ["LG", "'Eclipse'"],
          "LG-LU3000": ["LG", "Optimus Mach"],
          "LG-LU3100": ["LG", "Optimus Chic"],
          "LG-LU3700": ["LG", "Optimus One"],
          "LG-LU5400": ["LG", "PRADA 3.0"],
          "LG-LU6200": ["LG", "Optimus Q2"],
          "LG-lu6200": ["LG", "Optimus Q2"],
          "LG-LU6500": ["LG", "Optimus Note"],
          "LG-LU6800": ["LG", "Optimus Big"],
          "LG-LU8300": ["LG", "Optimus Pad LTE"],
          "LG-LW690": ["LG", "Optimus C"],
          "LG-LW770": ["LG", "LW770"],
          "LG-MS690": ["LG", "Optimus M"],
          "LG-MS770": ["LG", "MS770"],
          "LG-MS840": ["LG", "Connect 4G"],
          "LG-MS910": ["LG", "Esteem"],
          "LG-MS695": ["LG", "Optimus M+"],
          "LG P350": ["LG", "Optimus Me"],
          "LG-P350": ["LG", "Optimus Me"],
          "LG-P350f": ["LG", "Optimus Me"],
          "LG-P350g": ["LG", "Optimus Me"],
          "LG-P355": ["LG", "P355"],
          "LG-P500": ["LG", "Optimus One"],
          "LG-P500h": ["LG", "Optimus One"],
          "LG-P500h-parrot": ["LG", "Optimus One"],
          "LG-P503": ["LG", "Optimus One"],
          "LG-P504": ["LG", "Optimus One"],
          "LG-P505": ["LG", "Phoenix"],
          "LG-P505R": ["LG", "Phoenix"],
          "LG-P506": ["LG", "Thrive"],
          "LG-P509": ["LG", "Optimus T"],
          "LG-P690": ["LG", "Optimus Net"],
          "LG-P693": ["LG", "P693"],
          "LG-P698": ["LG", "Optimus Net"],
          "LG-P698f": ["LG", "Optimus Net"],
          "LG-P700": ["LG", "Optimus L7"],
          "LG-P705": ["LG", "Optimus L7"],
          "LG-P705f": ["LG", "Optimus L7"],
          "LG-P705g": ["LG", "Optimus L7"],
          "LG-P708g": ["LG", "P708"],
          "LG-P720": ["LG", "Optimus Chic"],
          "LG-P720h": ["LG", "Optimus Chic"],
          "LG-P725": ["LG", "Optimus 3D Max"],
          "LG-P760": ["LG", "P760"],
          "LG-P769": ["LG", "P769"],
          "LG-P860": ["LG", "P860"],
          "LG-P870": ["LG", "P870"],
          "LG-P870F": ["LG", "P870"],
          "LG-P880": ["LG", "X3"],
          "LG-P880g": ["LG", "X3"],
          "LG-P895": ["LG", "P895"],
          "LG-P920": ["LG", "Optimus 3D"],
          "LG-P920h": ["LG", "Optimus 3D"],
          "LG-P925": ["LG", "Thrill"],
          "LG-P925g": ["LG", "Thrill"],
          "LG-P930": ["LG", "Nitro HD"],
          "LG-P936": ["LG", "Optimus LTE"],
          "LG-P940": ["LG", "PRADA 3.0"],
          "LG-P970": ["LG", "Optimus Black"],
          "LG-P970h": ["LG", "Optimus Black"],
          "LG-P990": ["LG", "Optimus 2X Speed"],
          "LG-P990h": ["LG", "Optimus 2X Speed"],
          "LG-P990hN": ["LG", "Optimus 2X Speed"],
          "LG-P990H": ["LG", "Optimus 2X Speed"],
          "LG-P993": ["LG", "Optimus 2X"],
          "LG-SU540": ["LG", "PRADA 3.0"],
          "LG-SU640": ["LG", "Optimus LTE"],
          "LG-SU660": ["LG", "Optimus 2X"],
          "LG-SU760": ["LG", "Optimus 3D"],
          "LG-SU760-Kust": ["LG", "Optimus 3D"],
          "LG-SU870": ["LG", "Optimus 3D Cube"],
          "LG-SU880": ["LG", "Optimus EX"],
          "LG-US670": ["LG", "Optimus U"],
          "LG-US730": ["LG", "US730"],
          "LG-V900": ["LG", "Optimus Pad", "tablet"],
          "LG-V905R": ["LG", "Optimus G-Slate", "tablet"],
          "LG-V909": ["LG", "Optimus G-Slate", "tablet"],
          "LG-VM670": ["LG", "Optimus V"],
          "LG-VM696": ["LG", "Optimus Elite"],
          "LG-VM701": ["LG", "Optimus Slider"],
          "LG-VS660": ["LG", "Vortex"],
          "LG-VS700": ["LG", "Enlighten"],
          "LG-VS740": ["LG", "Ally"],
          "LG-VS840": ["LG", "Connect 4G"],
          "LG-VS910": ["LG", "Revolution"],
          "lgp-970": ["LG", "Optimus Black"],
          E900: ["LG", "Optimus 7"],
          GT540: ["LG", "Optimus GT540"],
          GW620: ["LG", "GW620"],
          KU9500: ["LG", "Optimus Z"],
          LGC660: ["LG", "Optimus Pro"],
          LGL45C: ["LG", "Optimus Net"],
          LGL55C: ["LG", "Optimus Q"],
          LU2300: ["LG", "Optimus Q"],
          LS670: ["LG", "Optimus S"],
          P940: ["LG", "PRADA 3.0"],
          P990: ["LG", "Optimus 2X Speed"],
          "USCC-US730": ["LG", "US730"],
          "USCC-US760": ["LG", "Genesis"],
          VM670: ["LG", "Optimus V"],
          "VS840 4G": ["LG", "Connect 4G"],
          "VS900-4G": ["LG", "VS900"],
          "VS910 4G": ["LG", "Revolution 4G"],
          "VS920 4G": ["LG", "Spectrum 4G"],
          "VS930 4G": ["LG", "VS930"],
          "VS950 4G": ["LG", "VS950"],
          "L-01D": ["LG", "Optimus LTE"],
          "L-02D": ["LG", "PRADA phone"],
          "L-04C": ["LG", "Optimus Chat"],
          "L-05D": ["LG", "Optimus it"],
          "L-06C": ["LG", "Optimus Pad", "tablet"],
          "L-06D": ["LG", "Optimus Vu"],
          "L-07C": ["LG", "Optimus Bright"],
          "LG-Eve": ["LG", "Eve"],
          "LG-Optimus One P500": ["LG", "Optimus One"],
          "LG-Optimus 2X": ["LG", "Optimus 2X"],
          "LG-GT540 Optimus": ["LG", "Optimus"],
          "LG-Optimus Black": ["LG", "Optimus Black"],
          Ally: ["LG", "Ally"],
          Optimus: ["LG", "Optimus"],
          "Optimus Me": ["LG", "Optimus Me"],
          "optimus me p350": ["LG", "Optimus Me"],
          "Optimus 2X": ["LG", "Optimus 2X"],
          "Optimus 2x": ["LG", "Optimus 2X"],
          IS11LG: ["LG", "Optimus X"],
          Vortex: ["LG", "Vortex"],
          "LDK-ICK v1.4": ["LG", "Esteem"],
          T6: ["Malata", "Zpad T6", "tablet"],
          "Malata SMBA1002": ["Malata", "Tablet SMB-A1002", "tablet"],
          STM712HCZ: ["Mediacom", "SmartPad 712c", "tablet"],
          STM803HC: ["Mediacom", "SmartPad 810c", "tablet"],
          "Mediacom 810C": ["Mediacom", "SmartPad 810c", "tablet"],
          Smartpad810c: ["Mediacom", "SmartPad 810c", "tablet"],
          SmartPad810c: ["Mediacom", "SmartPad 810c", "tablet"],
          MP810C: ["Mediacom", "SmartPad 810c", "tablet"],
          MP907C: ["Mediacom", "SmartPad 907c", "tablet"],
          MTK6516: ["Mediatek", "MTK6516"],
          "LIFETAB S9512": ["Medion", "Lifetab S9512", "tablet"],
          "LIFETAB P9514": ["Medion", "Lifetab P9514", "tablet"],
          "MD LIFETAB P9516": ["Medion", "Lifetab P9516", "tablet"],
          "MEDION LIFE P4310": ["Medion", "Life P4310"],
          M8: ["Meizu", "M8"],
          M9: ["Meizu", "M9"],
          M040: ["Meizu", "M040"],
          "M9-unlocked": ["Meizu", "M9"],
          "meizu m9": ["Meizu", "M9"],
          "MEIZU M9": ["Meizu", "M9"],
          "MEIZU MX": ["Meizu", "MX"],
          M030: ["Meizu", "MX M030"],
          M031: ["Meizu", "MX M031"],
          M032: ["Meizu", "MX M032"],
          Slidepad: ["Memup", "Slidepad", "tablet"],
          A45: ["Micromax", "A45 Punk"],
          "Micromax A50": ["Micromax", "A50 Ninja"],
          "Micromax A60": ["Micromax", "Andro A60"],
          "Micromax A70": ["Micromax", "Andro A70"],
          "P300(Funbook)": ["Micromax", "Funbook P300", "tablet"],
          AT735: ["Moinstone", "AT735", "tablet"],
          A853: ["Motorola", "Milestone"],
          A953: ["Motorola", "Milestone 2"],
          A1680: ["Motorola", "MOTO A1680"],
          ET1: ["Motorola", "ET1 Enterprise Tablet", "tablet"],
          MB200: ["Motorola", "CLIQ"],
          MB300: ["Motorola", "BACKFLIP"],
          MB501: ["Motorola", "CLIQ XT"],
          MB502: ["Motorola", "CHARM"],
          MB511: ["Motorola", "FLIPOUT"],
          MB520: ["Motorola", "BRAVO"],
          MB525: ["Motorola", "DEFY"],
          "MB525+": ["Motorola", "DEFY"],
          "MB525 for me": ["Motorola", "DEFY"],
          MB526: ["Motorola", "DEFY+"],
          MB611: ["Motorola", "CLIQ 2"],
          MB612: ["Motorola", "XPRT"],
          MB632: ["Motorola", "PRO+"],
          MB855: ["Motorola", "PHOTON 4G"],
          MB860: ["Motorola", "ATRIX"],
          MB861: ["Motorola", "ATRIX"],
          mb861: ["Motorola", "ATRIX"],
          MB865: ["Motorola", "ATRIX 2"],
          MB870: ["Motorola", "Droid X2"],
          MB886: ["Motorola", "DINARA"],
          ME501: ["Motorola", "CLIQ XT"],
          ME511: ["Motorola", "FLIPOUT"],
          me525: ["Motorola", "MOTO ME525"],
          Me525: ["Motorola", "MOTO ME525"],
          ME525: ["Motorola", "MOTO ME525"],
          "ME525+": ["Motorola", "MOTO ME525"],
          ME600: ["Motorola", "BACKFLIP"],
          ME632: ["Motorola", "PRO+"],
          ME722: ["Motorola", "Milestone 2"],
          ME811: ["Motorola", "Droid X"],
          ME860: ["Motorola", "ATRIX"],
          ME863: ["Motorola", "Milestone 3"],
          ME865: ["Motorola", "ATRIX 2"],
          MT620: ["Motorola", "MOTO MT620"],
          MT620t: ["Motorola", "MOTO MT620"],
          MT716: ["Motorola", "MOTO MT716"],
          MT810: ["Motorola", "MOTO MT810"],
          MT870: ["Motorola", "MOTO MT870"],
          MT917: ["Motorola", "MT917"],
          MZ505: ["Motorola", "XOOM Family Edition", "tablet"],
          MZ600: ["Motorola", "XOOM 4G LTE", "tablet"],
          MZ601: ["Motorola", "XOOM 3G", "tablet"],
          MZ602: ["Motorola", "XOOM 4G LTE", "tablet"],
          MZ603: ["Motorola", "XOOM 3G", "tablet"],
          MZ604: ["Motorola", "XOOM WiFi", "tablet"],
          MZ605: ["Motorola", "XOOM 3G", "tablet"],
          MZ606: ["Motorola", "XOOM WiFi", "tablet"],
          MZ607: ["Motorola", "XOOM 2 WiFi Media Edition", "tablet"],
          MZ609: ["Motorola", "Droid XYBOARD 8.2", "tablet"],
          "MZ609 4G": ["Motorola", "Droid XYBOARD 8.2", "tablet"],
          MZ615: ["Motorola", "XOOM 2 WiFi", "tablet"],
          MZ617: ["Motorola", "Droid XYBOARD 10.1", "tablet"],
          "MZ617 4G": ["Motorola", "Droid XYBOARD 10.1", "tablet"],
          WX435: ["Motorola", "TRIUMPH WX435"],
          WX445: ["Motorola", "CITRUS WX445"],
          XT300: ["Motorola", "SPICE"],
          XT301: ["Motorola", "MOTO XT301"],
          XT311: ["Motorola", "FIRE"],
          XT316: ["Motorola", "MOTO XT316"],
          XT319: ["Motorola", "MOTO XT319"],
          XT390: ["Motorola", "MOTO XT390"],
          XT320: ["Motorola", "DEFY Mini"],
          XT321: ["Motorola", "DEFY Mini"],
          XT500: ["Motorola", "MOTO XT500"],
          "xt-500": ["Motorola", "MOTO XT500"],
          XT502: ["Motorola", "QUENCH XT5"],
          XT530: ["Motorola", "FIRE XT"],
          XT531: ["Motorola", "FIRE XT"],
          XT532: ["Motorola", "XT532"],
          XT535: ["Motorola", "DEFY"],
          XT550: ["Motorola", "XT550"],
          XT556: ["Motorola", "XT556"],
          XT603: ["Motorola", "ADMIRAL"],
          XT610: ["Motorola", "Droid Pro"],
          XT615: ["Motorola", "MOTO XT615"],
          XT626: ["Motorola", "MOTO XT626"],
          XT681: ["Motorola", "MOTO XT681"],
          XT682: ["Motorola", "Droid 3"],
          XT685: ["Motorola", "MOTO XT685"],
          XT687: ["Motorola", "ATRIX TV"],
          XT701: ["Motorola", "XT701"],
          XT702: ["Motorola", "MOTO XT702"],
          XT711: ["Motorola", "MOTO XT711"],
          XT720: ["Motorola", "Milestone"],
          XT875: ["Motorola", "Droid Bionic"],
          XT800: ["Motorola", "MOTO XT800"],
          "XT800+": ["Motorola", "MOTO XT800"],
          XT800W: ["Motorola", "MOTO Glam"],
          XT806: ["Motorola", "MOTO XT806"],
          XT860: ["Motorola", "Milestone 3"],
          XT862: ["Motorola", "Droid 3"],
          XT882: ["Motorola", "MOTO XT882"],
          XT883: ["Motorola", "Milestone 3"],
          XT889: ["Motorola", "XT889"],
          XT897: ["Motorola", "Droid 4"],
          XT901: ["Motorola", "RAZR"],
          XT910: ["Motorola", "RAZR"],
          XT910K: ["Motorola", "RAZR"],
          XT910S: ["Motorola", "RAZR"],
          "XT910 4G": ["Motorola", "RAZR"],
          XT912: ["Motorola", "Droid RAZR"],
          XT923: ["Motorola", "Droid RAZR HD"],
          XT925: ["Motorola", "Droid RAZR HD"],
          XT926: ["Motorola", "Droid RAZR"],
          "XT926 4G": ["Motorola", "Droid RAZR"],
          XT928: ["Motorola", "XT928"],
          "Atrix 2": ["Motorola", "ATRIX 2"],
          "Atrix 4g": ["Motorola", "ATRIX 4G"],
          "Atrix 4G": ["Motorola", "ATRIX 4G"],
          "Atrix 4G ME860": ["Motorola", "ATRIX 4G"],
          CLIQ: ["Motorola", "CLIQ"],
          "CLIQ XT": ["Motorola", "CLIQ XT"],
          CLIQ2: ["Motorola", "CLIQ 2"],
          Corvair: ["Motorola", "Corvair", "tablet"],
          DEFY: ["Motorola", "DEFY"],
          "Defy+": ["Motorola", "DEFY+"],
          "Defy Plus": ["Motorola", "DEFY+"],
          Devour: ["Motorola", "Devour"],
          Dext: ["Motorola", "Dext"],
          Droid: ["Motorola", "Droid"],
          DROID: ["Motorola", "Droid"],
          DROID2: ["Motorola", "Droid 2"],
          "DROID2 GLOBAL": ["Motorola", "Droid 2"],
          "DROID2 Global": ["Motorola", "Droid 2"],
          Droid2Global: ["Motorola", "Droid 2"],
          "DROID 2": ["Motorola", "Droid 2"],
          DROID3: ["Motorola", "Droid 3"],
          DROID4: ["Motorola", "Droid 4"],
          "DROID4 4G": ["Motorola", "Droid 4"],
          "DROID Pro": ["Motorola", "Droid Pro"],
          "DROID BIONIC": ["Motorola", "Droid Bionic"],
          "DROID BIONIC 4G": ["Motorola", "Droid Bionic"],
          "DROID BIONIC XT875 4G": ["Motorola", "Droid Bionic"],
          DROIDRAZR: ["Motorola", "Droid RAZR"],
          "Droid Razr": ["Motorola", "Droid RAZR"],
          "DROID RAZR": ["Motorola", "Droid RAZR"],
          "DROID RAZR 4G": ["Motorola", "Droid RAZR"],
          "DROID SPYDER": ["Motorola", "Droid RAZR"],
          "DROID RAZR HD": ["Motorola", "Droid RAZR HD"],
          "DROID RAZR HD 4G": ["Motorola", "Droid RAZR HD"],
          DroidX: ["Motorola", "Droid X"],
          DROIDX: ["Motorola", "Droid X"],
          "droid x": ["Motorola", "Droid X"],
          "Droid X": ["Motorola", "Droid X"],
          "DROID X": ["Motorola", "Droid X"],
          "DROID X2": ["Motorola", "Droid X2"],
          Electrify: ["Motorola", "Electrify"],
          "Milestone XT720": ["Motorola", "Milestone"],
          "Milestone Xt720": ["Motorola", "Milestone"],
          Milestone: ["Motorola", "Milestone"],
          "A853 Milestone": ["Motorola", "Milestone"],
          "Milestone X": ["Motorola", "Milestone X"],
          "Milestone X2": ["Motorola", "Milestone X2"],
          MotoroiX: ["Motorola", "Droid X"],
          "Moto Backflip": ["Motorola", "BACKFLIP"],
          RAZR: ["Motorola", "RAZR"],
          Triumph: ["Motorola", "TRIUMPH"],
          "Opus One": ["Motorola", "i1"],
          Photon: ["Motorola", "PHOTON"],
          "Photon 4G": ["Motorola", "PHOTON 4G"],
          XOOM: ["Motorola", "XOOM", "tablet"],
          Xoom: ["Motorola", "XOOM", "tablet"],
          "XOOM 2": ["Motorola", "XOOM 2", "tablet"],
          "XOOM 2 ME": ["Motorola", "XOOM 2", "tablet"],
          "XOOM MZ606": ["Motorola", "XOOM WiFi", "tablet"],
          ISW11M: ["Motorola", "PHOTON"],
          IS12M: ["Motorola", "RAZR"],
          MOTWX435KT: ["Motorola", "TRIUMPH"],
          "X3-Ice MIUI XT720 Memorila Classics": ["Motorola", "Milestone"],
          "NABI-A": ["Nabi", "Kids tablet", "tablet"],
          Newpad: ["Newsmy", "Newpad", "tablet"],
          "Newpad-K97": ["Newsmy", "Newpad K97", "tablet"],
          "Newpad P9": ["Newsmy", "Newpad P9", "tablet"],
          "M-PAD N8": ["Newsmy", "M-pad N8", "tablet"],
          "LT-NA7": ["NEC", "LT-NA7"],
          "N-01D": ["NEC", "MEDIAS PP N-01D"],
          "N-04C": ["NEC", "MEDIAS N-04C"],
          "N-04D": ["NEC", "MEDIAS LTE N-04D"],
          "N-05D": ["NEC", "MEDIAS ES N-05D"],
          "N-06C": ["NEC", "MEDIAS WP N-06C"],
          "N-06D": ["NEC", "MEDIAS Tab N-06D", "tablet"],
          "N-07D": ["NEC", "MEDIAS X N-07D"],
          "101N": ["NEC", "MEDIAS CH Softbank 101N"],
          IS11N: ["NEC", "MEDIAS BR IS11N"],
          "Nexian NX-A890": ["Nexian", "Journey"],
          "NX-A891": ["Nexian", "Ultra Journey"],
          M726HC: ["Nextbook", "Premium 7", "ereader"],
          NXM726HN: ["Nextbook", "Premium 7", "ereader"],
          NXM803HD: ["Nextbook", "Premium 8", "ereader"],
          DATAM803HC: ["Nextbook", "Premium 8", "ereader"],
          NXM901: ["Nextbook", "Next 3", "ereader"],
          "NGM Vanity Smart": ["NGM", "Vanity Smart"],
          "Nokia N9": ["Nokia", "N9"],
          "Nokia N900": ["Nokia", "N900"],
          Lumia800: ["Nokia", "Lumia 800"],
          "Lumia 900": ["Nokia", "Lumia 900"],
          "Notion Ink ADAM": ["Notion Ink", "ADAM", "tablet"],
          "P4D SIRIUS": ["Nvsbl", "P4D SIRIUS", "tablet"],
          "P4D Sirius": ["Nvsbl", "P4D SIRIUS", "tablet"],
          EFM710A: ["Oblio", "Mint 7x", "tablet"],
          "ODYS-Xpress": ["Odys", "Xpress", "tablet"],
          "Olivetti Olipad 100": ["Olivetti", "Olipad 100", "tablet"],
          OP110: ["Olivetti", "Olipad 110", "tablet"],
          "ONDA MID": ["Onda", "MID", "tablet"],
          VX580A: ["Onda", "VX580A", "tablet"],
          VX610A: ["Onda", "VX610A", "tablet"],
          TQ150: ["Onda", "TQ150"],
          N2T: ["ONN", "N2T", "tablet"],
          Renesas: ["Opad", "Renesas", "tablet"],
          "renesas emev": ["Opad", "Renesas", "tablet"],
          X903: ["Oppo", "Find Me X903"],
          X905: ["Oppo", "Find 3 X905"],
          R805: ["Oppo", "R805"],
          R801: ["Oppo", "R801"],
          R811: ["Oppo", "R811"],
          X909: ["Oppo", "X909"],
          OPPOR801: ["Oppo", "R801"],
          OPPOX905: ["Oppo", "Find 3 X905"],
          OPPOX907: ["Oppo", "Find 3 X907"],
          X907: ["Oppo", "Find 3 X907"],
          X9015: ["Oppo", "Find X9015"],
          OPPOX9017: ["Oppo", "Finder X9017"],
          OPPOU701: ["Oppo", "OPPOU701"],
          OPPOR807: ["Oppo", "Real R807"],
          OPPOR805: ["Oppo", "Real R805"],
          R807: ["Oppo", "Real R807"],
          OPPOT703: ["Oppo", "T703"],
          "P-01D": ["Panasonic", "P-01D"],
          "P-02D": ["Panasonic", "Lumix Phone"],
          "P-04D": ["Panasonic", "Eluga"],
          "P-07C": ["Panasonic", "P-07C"],
          dL1: ["Panasonic", "Eluga dL1"],
          "101P": ["Panasonic", "Lumix Phone"],
          "JT-H580VT": ["Panasonic", "BizPad 7", "tablet"],
          "JT-H581VT": ["Panasonic", "BizPad 10", "tablet"],
          "FZ-A1A": ["Panasonic", "Toughpad", "tablet"],
          pandigital9hr: ["Pandigital", "9HR", "tablet"],
          pandigital9hr2: ["Pandigital", "9HR2", "tablet"],
          pandigitalopc1: ["Pandigital", "OPC1", "tablet"],
          pandigitalopp1: ["Pandigital", "OPP1", "tablet"],
          pandigitalp1hr: ["Pandigital", "p1hr", "tablet"],
          "IM-A600S": ["Pantech", "SIRIUS Ã�Â±"],
          "IM-A630K": ["Pantech", "SKY Izar"],
          "IM-A690L": ["Pantech", "SKY"],
          "IM-A690S": ["Pantech", "SKY"],
          "IM-A710K": ["Pantech", "SKY Vega Xpress"],
          "IM-A720L": ["Pantech", "SKY Vega Xpress"],
          "IM-A725L": ["Pantech", "SKY Vega X+"],
          "IM-A730s": ["Pantech", "SKY Vega S"],
          "IM-A730S": ["Pantech", "SKY Vega S"],
          "IM-A750K": ["Pantech", "SKY Mirach A"],
          "IM-A760S": ["Pantech", "SKY Vega Racer"],
          "IM-A770K": ["Pantech", "SKY Vega Racer"],
          "IM-A780L": ["Pantech", "SKY Vega Racer"],
          "IM-A800S": ["Pantech", "SKY Vega LTE"],
          "IM-A810K": ["Pantech", "SKY Vega LTE M"],
          "IM-A810S": ["Pantech", "SKY Vega LTE M"],
          "IM-A820L": ["Pantech", "SKY Vega LTE EX"],
          "IM-A830K": ["Pantech", "SKY Vega Racer 2"],
          "IM-A830L": ["Pantech", "SKY Vega Racer 2"],
          "IM-A830S": ["Pantech", "SKY Vega Racer 2"],
          "IM-A840S": ["Pantech", "SKY Vega S5"],
          "IM-A850K": ["Pantech", "IM-A850K"],
          "IM-T100K": ["Pantech", "SKY Vega No. 5", "tablet"],
          IS06: ["Pantech", "SIRIUS Ã�Â±"],
          ADR8995: ["Pantech", "Breakout"],
          "ADR8995 4G": ["Pantech", "Breakout"],
          "ADR910L 4G": ["Pantech", "ADR910L"],
          PantechP4100: ["Pantech", "Element", "tablet"],
          PantechP8000: ["Pantech", "Crossover"],
          PantechP8010: ["Pantech", "P8010"],
          PantechP9060: ["Pantech", "Pocket"],
          PantechP9070: ["Pantech", "Burst"],
          "SKY IM-A600S": ["Pantech", "SIRIUS Ã�Â±"],
          "SKY IM-A630K": ["Pantech", "SKY Izar"],
          "SKY IM-A650S": ["Pantech", "SKY Vega"],
          IS11PT: ["Pantech", "Mirach IS11PT"],
          PAT712W: ["Perfeo", "PAT712W", "tablet"],
          X7G: ["Pearl", "Touchlet X7G", "tablet"],
          FWS810: ["PHICOMM", "FWS810"],
          "Philips PI5000": ["Philips", "PI5000", "tablet"],
          PI7000: ["Philips", "PI7000", "tablet"],
          "Philips W626": ["Philips", "W626"],
          "Philips W632": ["Philips", "W632"],
          MOMO: ["Ployer", "MOMO", "tablet"],
          MOMO15: ["Ployer", "MOMO15", "tablet"],
          "PocketBook A7": ["PocketBook", "A7", "tablet"],
          "PocketBook A10": ["PocketBook", "A10", "tablet"],
          "Mobii 7": ["Point Of View", "Mobii 7", "tablet"],
          PMP3384BRU: ["Prestigio", "Multipad 3384", "tablet"],
          TB07FTA: ["Positivo", "TB07FTA", "tablet"],
          "QW TB-1207": ["Qware", "Pro3", "tablet"],
          "W6HD ICS": ["Ramos", "W6HD", "tablet"],
          w10: ["Ramos", "W10", "tablet"],
          W10: ["Ramos", "W10", "tablet"],
          "w10 v2.0": ["Ramos", "W10 v2.0", "tablet"],
          "W10 V2.0": ["Ramos", "W10 v2.0", "tablet"],
          T11AD: ["Ramos", "T11AD", "tablet"],
          "T11AD.FE": ["Ramos", "T11AD", "tablet"],
          PlayBook: ["RIM", "BlackBerry PlayBook", "tablet"],
          "RBK-490": ["Ritmix", "RBK-490", "tablet"],
          A8HD: ["Saayi", "Dropad A8HD", "tablet"],
          "GT-S7568": ["Samsung", "S7568"],
          "Galaxy Nexus": ["Samsung", "Galaxy Nexus"],
          "GT-B5330": ["Samsung", "GT-B5330"],
          "GT-B5510": ["Samsung", "Galaxy Y Pro"],
          "GT-B5510B": ["Samsung", "Galaxy Y Pro"],
          "GT-B5510L": ["Samsung", "Galaxy Y Pro"],
          "GT-B5512": ["Samsung", "Galaxy Y Pro Duos"],
          "GT-B7510": ["Samsung", "Galaxy Pro"],
          "GT-B7510L": ["Samsung", "Galaxy Pro"],
          "GT-I5500": ["Samsung", "Galaxy 5"],
          "GT-I5500B": ["Samsung", "Galaxy 5"],
          "GT-I5500L": ["Samsung", "Galaxy 5"],
          "GT-I5500M": ["Samsung", "Galaxy 5"],
          "GT-I5500-MR3": ["Samsung", "Galaxy 5"],
          "GT-I5503": ["Samsung", "Galaxy 5"],
          "GT-I5508": ["Samsung", "Galaxy 5"],
          "GT-I5510": ["Samsung", "Galaxy 551"],
          "GT-I5510L": ["Samsung", "Galaxy 551"],
          "GT-I5510M": ["Samsung", "Galaxy 551"],
          "GT-I5510T": ["Samsung", "Galaxy 551"],
          "GT-I5700": ["Samsung", "Galaxy Spica"],
          "GT-I5700L": ["Samsung", "Galaxy Spica"],
          "GT-I5800": ["Samsung", "Galaxy Apollo"],
          "GT-I5800D": ["Samsung", "Galaxy Apollo"],
          "GT-I5800L": ["Samsung", "Galaxy Apollo"],
          "GT-I5801": ["Samsung", "Galaxy Apollo"],
          "GT-I6500U": ["Samsung", "Saturn"],
          "GT-I8000": ["Samsung", "Omnia 2"],
          "GT-I8150": ["Samsung", "Galaxy W"],
          "GT-I8150B": ["Samsung", "Galaxy W"],
          "GT-I8160": ["Samsung", "Galaxy Ace 2"],
          "GT-I8160L": ["Samsung", "Galaxy Ace 2"],
          "GT-I8160P": ["Samsung", "Galaxy Ace 2"],
          "GT-I8320": ["Samsung", "H1"],
          "GT-I8520": ["Samsung", "Galaxy Beam"],
          "GT-I8530": ["Samsung", "Galaxy Beam"],
          "GT-I8250": ["Samsung", "Galaxy Beam"],
          "GT-i9000": ["Samsung", "Galaxy S"],
          "GT-I9000": ["Samsung", "Galaxy S"],
          "GT-I9000B": ["Samsung", "Galaxy S"],
          "GT-I9000M": ["Samsung", "Galaxy S Vibrant"],
          "GT-I9000T": ["Samsung", "Galaxy S"],
          "GT-I9001": ["Samsung", "Galaxy S Plus"],
          "GT-I9003": ["Samsung", "Galaxy SL"],
          "GT-I9003L": ["Samsung", "Galaxy SL"],
          "GT-I9008": ["Samsung", "Galaxy S"],
          "GT-I9008L": ["Samsung", "Galaxy S"],
          "GT-I9010": ["Samsung", "Galaxy S Giorgio Armani"],
          "GT-I9018": ["Samsung", "Galaxy GT-I9018"],
          "GT-I9070": ["Samsung", "Galaxy S Advance"],
          "GT-I9070P": ["Samsung", "Galaxy S Advance"],
          "GT-I9082": ["Samsung", "Galaxy Grand DUOS"],
          "GT-I9088": ["Samsung", "Galaxy S"],
          "GT-i9100": ["Samsung", "Galaxy S II"],
          "GT-I9100": ["Samsung", "Galaxy S II"],
          "GT-I9100G": ["Samsung", "Galaxy S II"],
          "GT-I9100M": ["Samsung", "Galaxy S II"],
          "GT-I9100T": ["Samsung", "Galaxy S II"],
          "GT-I9100P": ["Samsung", "Galaxy S II"],
          "GT-I9103": ["Samsung", "Galaxy R"],
          "GT-I9108": ["Samsung", "Galaxy S II"],
          "GT-I9210": ["Samsung", "Galaxy S II LTE"],
          "GT-I9210T": ["Samsung", "Galaxy S II LTE"],
          "GT-I9220": ["Samsung", "Galaxy Note"],
          "GT-I9228": ["Samsung", "Galaxy Note"],
          "GT-I9250": ["Samsung", "Galaxy Nexus"],
          "GT-I9250 EUR XX": ["Samsung", "Galaxy Nexus"],
          "GT-I9260": ["Samsung", "Galaxy Premier"],
          "GT-I9300": ["Samsung", "Galaxy S III"],
          "GT-I9300T": ["Samsung", "Galaxy S III"],
          "GT-I9303T": ["Samsung", "Galaxy S III"],
          "GT-I9308": ["Samsung", "Galaxy S III"],
          "GT-I9500": ["Samsung", "Galaxy GT-I9500"],
          "GT-I9800": ["Samsung", "Galaxy GT-I9800"],
          "GT-N7000": ["Samsung", "Galaxy Note"],
          "GT-N7000B": ["Samsung", "Galaxy Note"],
          "GT-N7100": ["Samsung", "Galaxy Note II"],
          "GT-N7102": ["Samsung", "Galaxy Note II"],
          "GT-N8000": ["Samsung", "Galaxy Note 10.1"],
          "GT-N8010": ["Samsung", "Galaxy Note 10.1"],
          "GT-P1000": ["Samsung", "Galaxy Tab", "tablet"],
          "GT-P1000L": ["Samsung", "Galaxy Tab", "tablet"],
          "GT-P1000M": ["Samsung", "Galaxy Tab", "tablet"],
          "GT-P1000N": ["Samsung", "Galaxy Tab", "tablet"],
          "GT-P1000T": ["Samsung", "Galaxy Tab", "tablet"],
          "GT-P1000 Tablet": ["Samsung", "Galaxy Tab", "tablet"],
          "GT-P1010": ["Samsung", "Galaxy Tab", "tablet"],
          "GT-P3100": ["Samsung", "Galaxy Tab 2 (7.0)", "tablet"],
          "GT-P3100B": ["Samsung", "Galaxy Tab 2 (7.0)", "tablet"],
          "GT-P3110": ["Samsung", "Galaxy Tab 2 (7.0)", "tablet"],
          "GT-P3113": ["Samsung", "Galaxy Tab 2 (7.0)", "tablet"],
          "GT-P5100": ["Samsung", "Galaxy Tab 2 (10.1)", "tablet"],
          "GT-P5110": ["Samsung", "Galaxy Tab 2 (10.1)", "tablet"],
          "GT-P5113": ["Samsung", "Galaxy Tab 2 (10.1)", "tablet"],
          "GT-P6200": ["Samsung", "Galaxy Tab 7.0 Plus", "tablet"],
          "GT-P6200L": ["Samsung", "Galaxy Tab 7.0 Plus", "tablet"],
          "GT-P6201": ["Samsung", "Galaxy Tab 7.0 Plus N", "tablet"],
          "GT-P6210": ["Samsung", "Galaxy Tab 7.0 Plus", "tablet"],
          "GT-P6211": ["Samsung", "Galaxy Tab 7.0 Plus N", "tablet"],
          "GT-P6800": ["Samsung", "Galaxy Tab 7.7", "tablet"],
          "GT-P6810": ["Samsung", "Galaxy Tab 7.7", "tablet"],
          "GT-P7100": ["Samsung", "Galaxy Tab 10.1V", "tablet"],
          "GT-P7300": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "GT-P7300B": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "GT-P7310": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "GT-P7320": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "GT-P7320T": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "GT-P7500": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "GT-P7500D": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "GT-P7500R": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "GT-P7500V": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "GT-P7501": ["Samsung", "Galaxy Tab 10.1N", "tablet"],
          "GT-P7510": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "GT-P7511": ["Samsung", "Galaxy Tab 10.1N", "tablet"],
          "GT-S5300": ["Samsung", "Galaxy Pocket"],
          "GT-S5360": ["Samsung", "Galaxy Y"],
          "GT-S5360B": ["Samsung", "Galaxy Y"],
          "GT-S5360L": ["Samsung", "Galaxy Y"],
          "GT-S5363": ["Samsung", "Galaxy Y"],
          "GT-S5367": ["Samsung", "Galaxy Y TV"],
          "GT-S5368": ["Samsung", "GT-S5368"],
          "GT-S5369": ["Samsung", "Galaxy Y"],
          "GT-S5570": ["Samsung", "Galaxy Mini"],
          "GT-S5570B": ["Samsung", "Galaxy Mini"],
          "GT-S5570I": ["Samsung", "Galaxy Mini"],
          "GT-S5570L": ["Samsung", "Galaxy Mini"],
          "GT-S5578": ["Samsung", "Galaxy Mini"],
          "GT-S5660": ["Samsung", "Galaxy Gio"],
          "GT-S5660M": ["Samsung", "Galaxy Gio"],
          "GT-S5660V": ["Samsung", "Galaxy Gio"],
          "GT-S5670": ["Samsung", "Galaxy Fit"],
          "GT-S5670B": ["Samsung", "Galaxy Fit"],
          "GT-S5670L": ["Samsung", "Galaxy Fit"],
          "GT-S5690": ["Samsung", "Galaxy Xcover"],
          "GT-S5690L": ["Samsung", "Galaxy Xcover"],
          "GT-S5820": ["Samsung", "Galaxy Ace"],
          "GT-S5830": ["Samsung", "Galaxy Ace"],
          "GT-S5830B": ["Samsung", "Galaxy Ace"],
          "GT-S5830C": ["Samsung", "Galaxy Ace"],
          "GT-S5830D": ["Samsung", "Galaxy Ace"],
          "GT-S5830D-parrot": ["Samsung", "Galaxy Ace"],
          "GT-S5830i": ["Samsung", "Galaxy Ace"],
          "GT-S5830L": ["Samsung", "Galaxy Ace"],
          "GT-S5830M": ["Samsung", "Galaxy Ace"],
          "GT-S5830T": ["Samsung", "Galaxy Ace"],
          "GT-S5838": ["Samsung", "Galaxy Ace"],
          "GT-S5839i": ["Samsung", "Galaxy Ace"],
          "GT-S6102": ["Samsung", "Galaxy Y Duos"],
          "GT-S6102B": ["Samsung", "Galaxy Y Duos"],
          "GT-S6500": ["Samsung", "Galaxy Mini 2"],
          "GT-S6500D": ["Samsung", "Galaxy Mini 2"],
          "GT-S6702": ["Samsung", "GT-S6702"],
          "GT-S6802": ["Samsung", "Galaxy Ace Duos"],
          "GT-S7500": ["Samsung", "Galaxy Ace Plus"],
          "GT-S7500L": ["Samsung", "Galaxy Ace Plus"],
          "GT-S7500W": ["Samsung", "Galaxy Ace Plus"],
          "GT-T959": ["Samsung", "Galaxy S Vibrant"],
          "SCH-i509": ["Samsung", "Galaxy Y"],
          "SCH-i559": ["Samsung", "Galaxy Pop"],
          "SCH-i569": ["Samsung", "Galaxy Gio"],
          "SCH-i579": ["Samsung", "Galaxy Ace"],
          "SCH-i589": ["Samsung", "Galaxy Ace Duos"],
          "SCH-i705 4G": ["Samsung", "Galaxy Tab 2 (7.0)", "tablet"],
          "SCH-i809": ["Samsung", "SCH-i809"],
          "SCH-i889": ["Samsung", "Galaxy Note"],
          "SCH-i909": ["Samsung", "Galaxy S"],
          "SCH-i919": ["Samsung", "SCH-i919"],
          "SCH-i929": ["Samsung", "SCH-i929"],
          "SCH-I100": ["Samsung", "Gem"],
          "SCH-I110": ["Samsung", "Illusion"],
          "SCH-I400": ["Samsung", "Continuum"],
          "SCH-I405": ["Samsung", "Stratosphere"],
          "SCH-I405 4G": ["Samsung", "Stratosphere"],
          "SCH-I500": ["Samsung", "Fascinate"],
          "SCH-I510": ["Samsung", "Stealth V"],
          "SCH-I510 4G": ["Samsung", "Droid Charge"],
          "SCH-I515": ["Samsung", "Galaxy Nexus"],
          "SCH-I535": ["Samsung", "Galaxy S III"],
          "SCH-I535 4G": ["Samsung", "Galaxy S III"],
          "SCH-I619": ["Samsung", "SCH-I619"],
          "SCH-I699": ["Samsung", "SCH-I699"],
          "SCH-I779": ["Samsung", "SCH-I779"],
          "SCH-I800": ["Samsung", "Galaxy Tab 7.0", "tablet"],
          "SCH-I815": ["Samsung", "Galaxy Tab 7.7", "tablet"],
          "SCH-I815 4G": ["Samsung", "Galaxy Tab 7.7", "tablet"],
          "SCH-I905": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "SCH-I905 4G": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "SCH-I909": ["Samsung", "Galaxy S"],
          "SCH-I915": ["Samsung", "SCH-I915"],
          "SCH-I939": ["Samsung", "Galaxy S III"],
          "SCH-M828C": ["Samsung", "Galaxy Precedent"],
          "SCH-M828Carray(9096483449)": ["Samsung", "Galaxy Precedent"],
          "SCH-R530U": ["Samsung", "Galaxy S III"],
          "SCH-R680": ["Samsung", "Repp"],
          "SCH-R720": ["Samsung", "Admire"],
          "SCH-R730": ["Samsung", "Transfix"],
          "SCH-R760": ["Samsung", "Galaxy S II"],
          "SCH-R820": ["Samsung", "SCH-R820"],
          "SCH-R880": ["Samsung", "Acclaim"],
          "SCH-R910": ["Samsung", "Galaxy Indulge 4G"],
          "SCH-R915": ["Samsung", "Galaxy Indulge"],
          "SCH-R920": ["Samsung", "Galaxy Attain 4G"],
          "SCH-R930": ["Samsung", "Galaxy S Aviator"],
          "SCH-R940": ["Samsung", "Galaxy S Lightray"],
          "SCH-S720C": ["Samsung", "Galaxy Proclaim"],
          "SCH-S735C": ["Samsung", "SCH-S735"],
          "SCH-W899": ["Samsung", "SCH-W899"],
          "SCH-W999": ["Samsung", "SCH-W999"],
          "SGH-I547": ["Samsung", "SGH-I547"],
          "SGH-I717": ["Samsung", "Galaxy Note"],
          "SGH-I717D": ["Samsung", "Galaxy Note"],
          "SGH-I717M": ["Samsung", "Galaxy Note"],
          "SGH-I717R": ["Samsung", "Galaxy Note"],
          "SGH-I727": ["Samsung", "Galaxy S II Skyrocket"],
          "SGH-i727R": ["Samsung", "Galaxy S II"],
          "SGH-I727R": ["Samsung", "Galaxy S II"],
          "SGH-I747": ["Samsung", "Galaxy S III"],
          "SGH-I747M": ["Samsung", "Galaxy S III"],
          "SGH-I748": ["Samsung", "Galaxy S III"],
          "SGH-I757": ["Samsung", "Galaxy S II Skyrocket HD"],
          "SGH-I777": ["Samsung", "Galaxy S II"],
          "SGH-I9777": ["Samsung", "Galaxy S II"],
          "SGH-I896": ["Samsung", "Captivate"],
          "SGH-I897": ["Samsung", "Captivate"],
          "SGH-I927": ["Samsung", "Captivate Glide"],
          "SGH-I927R": ["Samsung", "Captivate Glide"],
          "SGH-I957": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "SGH-I957D": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "SGH-I957M": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "SGH-I957R": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "SGH-I987": ["Samsung", "Galaxy Tab 7.0", "tablet"],
          "SGH-I997": ["Samsung", "Infuse 4G"],
          "SGH-I997R": ["Samsung", "Infuse 4G"],
          "SGH-I9000": ["Samsung", "Galaxy S"],
          "SGH-S730G": ["Samsung", "SGH-S730"],
          "SGH-T499": ["Samsung", "Dart"],
          "SGH-T499V": ["Samsung", "Galaxy Mini"],
          "SGH-T499Y": ["Samsung", "Galaxy Mini"],
          "SGH-T589": ["Samsung", "Gravity Smart"],
          "SGH-T589R": ["Samsung", "Gravity Smart"],
          "SGH-T679": ["Samsung", "Exhibit II 4G"],
          "SGH-T679M": ["Samsung", "Exhibit II 4G"],
          "SGH-T759": ["Samsung", "Exhibit 4G"],
          "SGH-T769": ["Samsung", "Galaxy S Blaze 4G"],
          "SGH-T839": ["Samsung", "T-Mobile Sidekick"],
          "SGH-T849": ["Samsung", "Galaxy Tab 7.0", "tablet"],
          "SGH-T859": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "SGH-T869": ["Samsung", "Galaxy Tab 7.0 Plus", "tablet"],
          "SGH-T879": ["Samsung", "Galaxy Note"],
          "SGH-T959": ["Samsung", "Vibrant"],
          "SGH-T959D": ["Samsung", "Galaxy S Fascinate 3G+"],
          "SGH-T959P": ["Samsung", "Galaxy S Fascinate 4G"],
          "SGH-T959V": ["Samsung", "Galaxy S 4G"],
          "SGH-T989": ["Samsung", "Galaxy S II"],
          "SGH-T989D": ["Samsung", "Galaxy S II X"],
          "SGH-T999": ["Samsung", "Galaxy S Blaze 4G"],
          "SGH-T999V": ["Samsung", "Galaxy S Blaze 4G"],
          "SHV-E120K": ["Samsung", "Galaxy S II HD LTE"],
          "SHV-E120L": ["Samsung", "Galaxy S II HD LTE"],
          "SHV-E120S": ["Samsung", "Galaxy S II HD LTE"],
          "SHV-E110S": ["Samsung", "Galaxy S II LTE"],
          "SHV-E140S": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "SHV-E150S": ["Samsung", "Galaxy Tab 7.7", "tablet"],
          "SHV-E160K": ["Samsung", "Galaxy Note"],
          "SHV-E160L": ["Samsung", "Galaxy Note LTE"],
          "SHV-E160S": ["Samsung", "Galaxy Note LTE"],
          "SHV-E170K": ["Samsung", "SHV-E170K"],
          "SHV-E170L": ["Samsung", "SHV-E170L"],
          "SHV-E210K": ["Samsung", "Galaxy S III"],
          "SHV-E210L": ["Samsung", "Galaxy S III"],
          "SHV-E210S": ["Samsung", "Galaxy S III"],
          "SHW-M100S": ["Samsung", "Galaxy A"],
          "SHW-M110S": ["Samsung", "Galaxy S"],
          "SHW-M130L": ["Samsung", "Galaxy U"],
          "SHW-M130K": ["Samsung", "Galaxy K"],
          "SHW-M180K": ["Samsung", "Galaxy Tab", "tablet"],
          "SHW-M180L": ["Samsung", "Galaxy Tab", "tablet"],
          "SHW-M180S": ["Samsung", "Galaxy Tab", "tablet"],
          "SHW-M180W": ["Samsung", "Galaxy Tab", "tablet"],
          "SHW-M185S": ["Samsung", "Galaxy Tab", "tablet"],
          "SHW-M190S": ["Samsung", "Galaxy S Hoppin"],
          "SHW-M220L": ["Samsung", "Galaxy Neo"],
          "SHW-M240S": ["Samsung", "Galaxy Ace"],
          "SHW-M250K": ["Samsung", "Galaxy S II"],
          "SHW-M250L": ["Samsung", "Galaxy S II"],
          "SHW-M250S": ["Samsung", "Galaxy S II"],
          "SHW-M300W": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "SHW-M305W": ["Samsung", "Galaxy Tab 8.9", "tablet"],
          "SHW-M340S": ["Samsung", "Galaxy M Style"],
          "SHW-M380K": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "SHW-M380S": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "SHW-M380W": ["Samsung", "Galaxy Tab 10.1", "tablet"],
          "SHW-M440S": ["Samsung", "Galaxy S III"],
          "SMT-i9100": ["Samsung", "SMT-I9100", "tablet"],
          "SPH-D600": ["Samsung", "Conquer 4G"],
          "SPH-D700": ["Samsung", "Epic 4G"],
          "SPH-D705": ["Samsung", "Epic 4G 2"],
          "SPH-D710": ["Samsung", "Epic 4G Touch"],
          "SPH-L700": ["Samsung", "Galaxy Nexus"],
          "SPH-L710": ["Samsung", "Galaxy S III"],
          "SPH-M820": ["Samsung", "Galaxy Prevail"],
          "SPH-M820-BST": ["Samsung", "Galaxy Prevail"],
          "SPH-M580": ["Samsung", "Replenish"],
          "SPH-M900": ["Samsung", "Moment"],
          "SPH-M910": ["Samsung", "Intercept"],
          "SPH-M920": ["Samsung", "Transform"],
          "SPH-M930": ["Samsung", "Transform Ultra"],
          "SPH-M930BST": ["Samsung", "Transform Ultra"],
          "SPH-P100": ["Samsung", "Galaxy Tab", "tablet"],
          "YP-GB1": ["Samsung", "Galaxy Player", "media"],
          "YP-GB70": ["Samsung", "Galaxy Player 70", "media"],
          "YP-GB70D": ["Samsung", "Galaxy Player 70 Plus", "media"],
          "YP-GS1": ["Samsung", "Galaxy S WiFi 3.6", "media"],
          "YP-G1": ["Samsung", "Galaxy S WiFi 4.0", "media"],
          "YP-GI1": ["Samsung", "Galaxy S WiFi 4.2", "media"],
          "YP-G50": ["Samsung", "Galaxy Player", "media"],
          "YP-G70": ["Samsung", "Galaxy S WiFi 5.0", "media"],
          GT9100: ["Samsung", "Galaxy S II"],
          I897: ["Samsung", "Captivate"],
          I7500: ["Samsung", "Galaxy"],
          I9000: ["Samsung", "Galaxy S"],
          T959: ["Samsung", "Galaxy S Vibrant"],
          "Captivate-I897": ["Samsung", "Captivate"],
          Galaxy: ["Samsung", "Galaxy"],
          "Galaxy Note": ["Samsung", "Galaxy Note"],
          GalaxyS: ["Samsung", "Galaxy S"],
          "Galaxy S II": ["Samsung", "Galaxy S II"],
          "Galaxy X": ["Samsung", "Galaxy X"],
          "Galaxy Spica": ["Samsung", "Galaxy Spica"],
          "GALAXY Tab": ["Samsung", "Galaxy Tab", "tablet"],
          "GALAXY NEXUS": ["Samsung", "Galaxy Nexus"],
          Vibrantmtd: ["Samsung", "Vibrant"],
          "SC-01C": ["Samsung", "Galaxy Tab", "tablet"],
          "SC-01D": ["Samsung", "Galaxy Tab 10.1 LTE", "tablet"],
          "SC-02B": ["Samsung", "Galaxy S"],
          "SC-02C": ["Samsung", "Galaxy S II"],
          "SC-02D": ["Samsung", "Galaxy Tab 7.0 Plus", "tablet"],
          "SC-03D": ["Samsung", "Galaxy S II LTE"],
          "SC-04D": ["Samsung", "Galaxy Nexus"],
          "SC-05D": ["Samsung", "Galaxy Note LTE"],
          "SC-06D": ["Samsung", "Galaxy S III"],
          ISW11SC: ["Samsung", "Galaxy S II WiMAX"],
          "GT-S7562": ["Samsung", "GT-S7562"],
          "GT-S7562i": ["Samsung", "GT-S7562i"],
          A01SH: ["Sharp", "A01SH"],
          IS01: ["Sharp", "IS01"],
          IS03: ["Sharp", "IS03"],
          IS05: ["Sharp", "IS05"],
          IS11SH: ["Sharp", "Aquos IS11SH"],
          IS12SH: ["Sharp", "Aquos IS12SH"],
          IS13SH: ["Sharp", "Aquos IS13SH"],
          IS14SH: ["Sharp", "Aquos IS14SH"],
          ISW16SH: ["Sharp", "Aquos ISW16SH"],
          "EB-W51GJ": ["Sharp", "EB-W51GJ"],
          SBM003SH: ["Sharp", "Galapagos"],
          SBM005SH: ["Sharp", "Galapagos"],
          SBM006SH: ["Sharp", "Aquos"],
          SBM007SH: ["Sharp", "Aquos 007SH"],
          SBM009SH: ["Sharp", "Aquos 009SH"],
          SBM102SH: ["Sharp", "Aquos 102SH"],
          SBM103SH: ["Sharp", "Aquos 103SH"],
          SBM104SH: ["Sharp", "Aquos 104SH"],
          SBM107SH: ["Sharp", "Aquos 107SH"],
          SBM107SHB: ["Sharp", "Aquos 107SH"],
          "SH-01D": ["Sharp", "Aquos SH-01D"],
          "SH-02D": ["Sharp", "Aquos slider SH-02D"],
          "SH-03C": ["Sharp", "Lynx 3D"],
          "SH-06D": ["Sharp", "Aquos SH-06D"],
          "SH-09D": ["Sharp", "Aquos Zeta SH-09D"],
          "SH-10B": ["Sharp", "Lynx"],
          "SH-12C": ["Sharp", "Aquos"],
          "SH-13C": ["Sharp", "Aquos f SH-13C"],
          SH80F: ["Sharp", "Aquos SH80F"],
          SH72x8U: ["Sharp", "SH72x8U"],
          SH8118U: ["Sharp", "SH8118U"],
          SH8128U: ["Sharp", "SH8128U"],
          SH8158U: ["Sharp", "SH8158U"],
          SH8188U: ["Sharp", "SH8188U"],
          SH8268U: ["Sharp", "SH8268U"],
          "INFOBAR C01": ["Sharp", "INFOBAR C01"],
          "SPX-5": ["Simvalley", "SPX-5"],
          "SPX-5 3G": ["Simvalley", "SPX-5 3G"],
          "SmartQ G7": ["SmartQ", "G7", "tablet"],
          SmartQT7: ["SmartQ", "T7", "tablet"],
          SmartQT10: ["SmartQ", "T10", "tablet"],
          SmartQT15: ["SmartQ", "T15", "tablet"],
          SmartQT19: ["SmartQ", "T19", "tablet"],
          SmartQT20: ["SmartQ", "T20", "tablet"],
          "OMS1 6": ["Sony Ericsson", "A8i"],
          E10a: ["Sony Ericsson", "Xperia X10 Mini"],
          E10i: ["Sony Ericsson", "Xperia X10 Mini"],
          E10iv: ["Sony Ericsson", "Xperia X10 Mini"],
          E15: ["Sony Ericsson", "Xperia X8"],
          E15a: ["Sony Ericsson", "Xperia X8"],
          E15i: ["Sony Ericsson", "Xperia X8"],
          E15iv: ["Sony Ericsson", "Xperia X8"],
          "E15i-o": ["Sony Ericsson", "Xperia X8"],
          E16i: ["Sony Ericsson", "W8 Walkman"],
          LT11i: ["Sony Ericsson", "Xperia Neo V"],
          LT15: ["Sony Ericsson", "Xperia Arc"],
          LT15a: ["Sony Ericsson", "Xperia Arc"],
          LT15i: ["Sony Ericsson", "Xperia Arc"],
          LT15iv: ["Sony Ericsson", "Xperia Arc"],
          "LT15i-o": ["Sony Ericsson", "Xperia Arc"],
          LT18a: ["Sony Ericsson", "Xperia Arc S"],
          LT18i: ["Sony Ericsson", "Xperia Arc S"],
          LT18iv: ["Sony Ericsson", "Xperia Arc S"],
          "LT18i-o": ["Sony Ericsson", "Xperia Arc S"],
          LT22i: ["Sony", "Xperia P"],
          LT26i: ["Sony", "Xperia S"],
          LT26ii: ["Sony", "Xperia S"],
          "LT26i-o": ["Sony", "Xperia S"],
          LT28at: ["Sony", "Xperia Ion"],
          LT28h: ["Sony", "Xperia Ion"],
          LT28i: ["Sony", "Xperia Ion"],
          LT29i: ["Sony", "Xperia GX"],
          SonyLT29i: ["Sony", "Xperia GX"],
          SonyLT30a: ["Sony", "Xperia Mint"],
          SonyLT30p: ["Sony", "Xperia Mint"],
          MK16a: ["Sony Ericsson", "Xperia Pro"],
          MK16i: ["Sony Ericsson", "Xperia Pro"],
          MT11a: ["Sony Ericsson", "Xperia Neo V"],
          MT11i: ["Sony Ericsson", "Xperia Neo V"],
          MT11iv: ["Sony Ericsson", "Xperia Neo V"],
          "MT11i-o": ["Sony Ericsson", "Xperia Neo V"],
          MT15a: ["Sony Ericsson", "Xperia Neo"],
          MT15i: ["Sony Ericsson", "Xperia Neo"],
          MT15iv: ["Sony Ericsson", "Xperia Neo"],
          "MT15i-o": ["Sony Ericsson", "Xperia Neo"],
          MT25i: ["Sony", "Xperia Neo L"],
          MT27i: ["Sony", "Xperia Sola"],
          R800a: ["Sony Ericsson", "Xperia Play"],
          R800i: ["Sony Ericsson", "Xperia Play"],
          R800iv: ["Sony Ericsson", "Xperia Play"],
          R800at: ["Sony Ericsson", "Xperia Play"],
          R800x: ["Sony Ericsson", "Xperia Play"],
          SK17a: ["Sony Ericsson", "Xperia Mini Pro"],
          SK17i: ["Sony Ericsson", "Xperia Mini Pro"],
          SK17iv: ["Sony Ericsson", "Xperia Mini Pro"],
          "SK17i-o": ["Sony Ericsson", "Xperia Mini Pro"],
          ST15a: ["Sony Ericsson", "Xperia Mini"],
          ST15i: ["Sony Ericsson", "Xperia Mini"],
          ST17a: ["Sony Ericsson", "Xperia Active"],
          ST17i: ["Sony Ericsson", "Xperia Active"],
          ST18a: ["Sony Ericsson", "Xperia Ray"],
          ST18i: ["Sony Ericsson", "Xperia Ray"],
          ST18iv: ["Sony Ericsson", "Xperia Ray"],
          ST18av: ["Sony Ericsson", "Xperia Ray"],
          SonyST21: ["Sony", "'Tapioca'"],
          SonyST21i: ["Sony", "'Tapioca'"],
          SonyST21a2: ["Sony", "'Tapioca'"],
          ST21: ["Sony", "'Tapioca'"],
          ST21i: ["Sony", "'Tapioca'"],
          SonyST23i: ["Sony", "'Tapioca DS'"],
          ST25i: ["Sony", "Xperia U"],
          ST27i: ["Sony", "Xperia Go"],
          U20a: ["Sony Ericsson", "Xperia X10 Mini Pro"],
          U20i: ["Sony Ericsson", "Xperia X10 Mini Pro"],
          U20iv: ["Sony Ericsson", "Xperia X10 Mini Pro"],
          WT13i: ["Sony Ericsson", "Mix Walkman"],
          WT18i: ["Sony Ericsson", "Walkman"],
          WT19a: ["Sony Ericsson", "Live with Walkman"],
          WT19i: ["Sony Ericsson", "Live with Walkman"],
          WT19iv: ["Sony Ericsson", "Live with Walkman"],
          X8: ["Sony Ericsson", "Xperia X8"],
          X10: ["Sony Ericsson", "Xperia X10"],
          X10a: ["Sony Ericsson", "Xperia X10"],
          X10i: ["Sony Ericsson", "Xperia X10"],
          X10iv: ["Sony Ericsson", "Xperia X10"],
          X10S: ["Sony Ericsson", "Xperia X10"],
          X10mini: ["Sony Ericsson", "Xperia X10 Mini"],
          "X10 Mini": ["Sony Ericsson", "Xperia X10 Mini"],
          "X10 Mini Pro": ["Sony Ericsson", "Xperia X10 Mini Pro"],
          Z1i: ["Sony Ericsson", "Xperia Play"],
          S51SE: ["Sony Ericsson", "Xperia Mini"],
          IS11S: ["Sony Ericsson", "Xperia Acro"],
          IS12S: ["Sony Ericsson", "Xperia Acro HD"],
          "SO-01B": ["Sony Ericsson", "Xperia X10"],
          "SO-01C": ["Sony Ericsson", "Xperia Arc"],
          "SO-01D": ["Sony Ericsson", "Xperia Play"],
          "SO-02C": ["Sony Ericsson", "Xperia Acro"],
          "SO-02D": ["Sony Ericsson", "Xperia NX"],
          "SO-03C": ["Sony Ericsson", "Xperia Ray"],
          "SO-03D": ["Sony Ericsson", "Xperia Acro HD"],
          "SO-04D": ["Sony", "Xperia GX"],
          "SO-05D": ["Sony", "Xperia SX"],
          "XPERIA X8": ["Sony Ericsson", "Xperia X8"],
          "Xperia X8": ["Sony Ericsson", "Xperia X8"],
          "Xperia X10": ["Sony Ericsson", "Xperia X10"],
          "Xperia ray": ["Sony Ericsson", "Xperia Ray"],
          "Xperia Ray": ["Sony Ericsson", "Xperia Ray"],
          "Xperia Arc": ["Sony Ericsson", "Xperia Arc"],
          "Xperia Mini": ["Sony Ericsson", "Xperia Mini"],
          "Xperia neo": ["Sony Ericsson", "Xperia Neo"],
          "Xperia Neo": ["Sony Ericsson", "Xperia Neo"],
          "XPERIA NEO": ["Sony Ericsson", "Xperia Neo"],
          "Xperia NeoV": ["Sony Ericsson", "Xperia Neo V"],
          "Xperia Neo V": ["Sony Ericsson", "Xperia Neo V"],
          "Xperia Play": ["Sony Ericsson", "Xperia Play"],
          "Sony Ericsson Xperia X1": ["Sony Ericsson", "Xperia X1"],
          SonyHayabusa: ["Sony", "Xperia Ion"],
          Hayabusa: ["Sony", "Xperia Ion"],
          nozomi: ["Sony", "Xperia S"],
          "Sony Tablet P": ["Sony", "Tablet P", "tablet"],
          "Sony Tablet S": ["Sony", "Tablet S", "tablet"],
          "NWZ-Z1000Series": ["Sony", "Walkman Z", "media"],
          "NW-Z1000Series": ["Sony", "Walkman Z", "media"],
          "Spice Mi280": ["Spice", "Mi-280"],
          "Spice Mi300": ["Spice", "Mi-300"],
          "Spice Mi-310": ["Spice", "Mi-310"],
          "Spice Mi-425": ["Spice", "Mi-425"],
          "SPICE Mi-720": ["Spice", "Mi-720"],
          "A7272+": ["Star", "A7272+"],
          "e1109 v73 gq1002 ctp": ["Star", "X18i"],
          TS1004T: ["Surf 3Q", "TS1004T", "tablet"],
          "SYTABEX7-2": ["Sylvania", "SYTABEX7", "tablet"],
          "TCL A860": ["TCL", "A860"],
          "TCL A906": ["TCL", "A906"],
          "TCL A909": ["TCL", "A909"],
          "TCL A919": ["TCL", "A919"],
          "TCL A990": ["TCL", "A990"],
          "TCL A996": ["TCL", "A996"],
          "TCL A998": ["TCL", "A998"],
          "TCL GENESEE E708": ["TCL", "Genesee E708"],
          "A10t(5DM3)": ["Teclast", "A10T", "tablet"],
          P72: ["Teclast", "P72", "tablet"],
          P76TI: ["Teclast", "P76Ti", "tablet"],
          P81HD: ["Teclast", "P81HD", "tablet"],
          "P85(R8A1)": ["Teclast", "P85", "tablet"],
          "T720 SE": ["Teclast", "T720", "tablet"],
          "T760 from moage.com": ["Teclast", "T760", "tablet"],
          tegav2: ["Tegatech", "TEGA v2", "tablet"],
          "TM-7025": ["teXet", "TM-7025", "tablet"],
          MoFing: ["Thomson", "MoFing", "tablet"],
          Ultimate10: ["Tomtec", "Ultimate10", "tablet"],
          "Thl V7": ["THL", "V7"],
          "ThL V7": ["THL", "V7"],
          "ThL V8": ["THL", "V8"],
          "ThL V9": ["THL", "V9"],
          "ThL V11": ["THL", "V11"],
          "TSB CLOUD COMPANION;TOSHIBA AC AND AZ": [
            "Toshiba",
            "Dynabook AZ",
            "desktop",
          ],
          "TOSHIBA AC AND AZ": ["Toshiba", "Dynabook AZ", "desktop"],
          "TOSHIBA FOLIO AND A": ["Toshiba", "Folio 100", "tablet"],
          "T-01C": ["Toshiba", "Regza T-01C"],
          "T-01D": ["Toshiba", "Regza T-01D"],
          IS04: ["Toshiba", "Regza IS04"],
          IS11T: ["Toshiba", "Regza IS11T"],
          AT1S0: ["Toshiba", "Regza AT1S0"],
          Tostab03: ["Toshiba", "Regza AT100", "tablet"],
          AT100: ["Toshiba", "Regza AT100", "tablet"],
          AT200: ["Toshiba", "Regza AT200", "tablet"],
          AT470: ["Toshiba", "Regza AT470", "tablet"],
          AT570: ["Toshiba", "Regza AT570", "tablet"],
          AT830: ["Toshiba", "Regza AT830", "tablet"],
          "Folio 100": ["Toshiba", "Folio 100", "tablet"],
          folio100: ["Toshiba", "Folio 100", "tablet"],
          THRiVE: ["Toshiba", "THRiVE", "tablet"],
          "Fantastic T3": ["TWM", "Fantastic T3"],
          M70014: ["United Star Technology", "M70014", "tablet"],
          PS47: ["Velocity Micro", "Cruz PS47", "tablet"],
          T301: ["Velocity Micro", "Cruz T301", "tablet"],
          "Vibo-A688": ["FIH", "Vibo A688"],
          "Videocon-V7500": ["Videocon", "V7500"],
          GTablet: ["ViewSonic", "gTablet", "tablet"],
          GtabComb: ["ViewSonic", "gTablet", "tablet"],
          "TeamDRH ICS for GTablet": ["ViewSonic", "gTablet", "tablet"],
          ViewPad7: ["ViewSonic", "ViewPad 7", "tablet"],
          "ViewPad 10e": ["ViewSonic", "ViewPad 10e", "tablet"],
          VTAB1008: ["Vizio", "VTAB1008", "tablet"],
          VTAB3010: ["Vizio", "VTAB3010", "tablet"],
          "VOTO W5300": ["VOTO", "W5300"],
          "xPAD-70": ["WayteQ", "xPAD-70", "tablet"],
          "xTAB-70": ["WayteQ", "xTAB-70", "tablet"],
          "WellcoM-A99": ["WellcoM", "A99"],
          N12: ["Window", "N12", "tablet"],
          N12R: ["Window", "N12R", "tablet"],
          N50: ["Window", "N50", "tablet"],
          N50DT: ["Window", "N50DT", "tablet"],
          N50GT: ["Window", "N50GT", "tablet"],
          "N50GT A": ["Window", "N50GT-A", "tablet"],
          N70: ["Window", "N70", "tablet"],
          "N70 DUAL CORE": ["Window", "N70 Dual Core", "tablet"],
          N80: ["Window", "N80", "tablet"],
          N90: ["Window", "N90", "tablet"],
          "N90 DUAL CORE2 V12": ["Window", "N90 Dual Core", "tablet"],
          N612: ["Wishway", "N612"],
          "AT-AS43D": ["Wolfgang", "AT-AS43D"],
          M12: ["Wopad", "M12", "tablet"],
          WM8650: ["WonderMedia", "WM8650", "tablet"],
          "MI-ONE": ["Xiaomi", "MI-ONE"],
          "MI-ONE C1": ["Xiaomi", "MI-ONE C1"],
          "MI-ONE Plus": ["Xiaomi", "MI-ONE Plus"],
          "MI 1S": ["Xiaomi", "MI-ONE Plus"],
          "MI 1SC": ["Xiaomi", "MI-ONE 1SC"],
          "mione plus": ["Xiaomi", "MI-ONE Plus"],
          "MI-TWO": ["Xiaomi", "MI-TWO"],
          "MI 2": ["Xiaomi", "MI-TWO"],
          "MI 2S": ["Xiaomi", "MI-TWO Plus"],
          "MI 2SC": ["Xiaomi", "MI-TWO Plus"],
          Q07CL01: ["XVision", "Q07", "tablet"],
          N6: ["Yarvik", "210 Tablet", "tablet"],
          EMR1879: ["Yidong", "EMR1879", "tablet"],
          "yusun W702": ["Yusun", "W702"],
          "YX-YUSUN E80": ["Yusun", "E80"],
          zt180: ["Zenithink", "ZT-180", "tablet"],
          Jaguar7: ["ZiiLabs", "Jaguar 7", "tablet"],
          "Ziss Ranger HD": ["Ziss", "Ranger HD"],
          "ZTE Libra": ["ZTE", "Libra"],
          "ZTE-T T9": ["ZTE", "Light Tab T9", "tablet"],
          V9: ["ZTE", "Light Tab V9", "tablet"],
          "V9e+": ["ZTE", "Light Tab 2", "tablet"],
          V9A: ["ZTE", "Light Tab 2", "tablet"],
          "Light Tab 2W": ["ZTE", "Light Tab 2", "tablet"],
          "Light Tab 2": ["ZTE", "Light Tab 2", "tablet"],
          V9C: ["ZTE", "Light Tab 3", "tablet"],
          V55: ["ZTE", "Optik", "tablet"],
          Acqua: ["ZTE", "Acqua"],
          Blade: ["ZTE", "Blade"],
          "Blade-V880": ["ZTE", "Blade"],
          "ZTE-U V880": ["ZTE", "Blade"],
          "Blade-opda": ["ZTE", "Blade"],
          "ZTE-BLADE": ["ZTE", "Blade"],
          "ZTE Blade": ["ZTE", "Blade"],
          "ZTE V880": ["ZTE", "Blade"],
          "ZTE-U(V)880+": ["ZTE", "Blade"],
          V880: ["ZTE", "Blade"],
          a5: ["ZTE", "Blade"],
          Blade2: ["ZTE", "Blade 2"],
          "Blade S": ["ZTE", "Blade S"],
          X500: ["ZTE", "Score"],
          "ZTE-X500": ["ZTE", "Score"],
          Skate: ["ZTE", "Skate"],
          "ZTE Skate": ["ZTE", "Skate"],
          "ZTE-Skate": ["ZTE", "Skate"],
          "ZTE-SKATE": ["ZTE", "Skate"],
          "ZTE-V960": ["ZTE", "Skate"],
          "ZTE-U V960": ["ZTE", "Skate"],
          "ZTE Racer": ["ZTE", "Racer"],
          "ZTE-RACER": ["ZTE", "Racer"],
          "MTC 916": ["ZTE", "Racer"],
          Racer: ["ZTE", "Racer"],
          RacerII: ["ZTE", "Racer 2"],
          RACERII: ["ZTE", "Racer 2"],
          "ZTE Roamer": ["ZTE", "Roamer"],
          N860: ["ZTE", "Warp"],
          N880: ["ZTE", "Blade"],
          "ZTE-T U802": ["ZTE", "T-U802"],
          "ZTE-T U806": ["ZTE", "T-U806"],
          "ZTE-T U812": ["ZTE", "T-U812"],
          "ZTE-T U830": ["ZTE", "T-U830"],
          "ZTE-T U880": ["ZTE", "T-U880"],
          "ZTE T U880": ["ZTE", "T-U880"],
          "ZTE-TU880": ["ZTE", "T-U880"],
          "ZTE-TU900": ["ZTE", "T-U900"],
          "ZTE-T U960": ["ZTE", "T-U960"],
          "ZTE-TU960s": ["ZTE", "T-U960"],
          "ZTE-T U960s": ["ZTE", "T-U960"],
          "ZTE U N720": ["ZTE", "U-N720"],
          "ZTE-U V856": ["ZTE", "U-V856"],
          "ZTE-U V857": ["ZTE", "U-V857"],
          "ZTE-U V881": ["ZTE", "U-V881"],
          "ZTE-U X850": ["ZTE", "U-X850"],
          "ZTE-U X876": ["ZTE", "U-X876"],
          "ZTE-X876": ["ZTE", "U-X876"],
          "ZTE-C R750": ["ZTE", "C-R750"],
          "ZTE-C N600": ["ZTE", "C-N600"],
          "ZTE-C N600+": ["ZTE", "C-N600"],
          "ZTE-C N606": ["ZTE", "C-N606"],
          "ZTE-C N700": ["ZTE", "C-N700"],
          "ZTE-C N760": ["ZTE", "C-N760"],
          "ZTE-C N880": ["ZTE", "C-N880"],
          "ZTE-C N880S": ["ZTE", "C-N880"],
          "ZTE-C N880s": ["ZTE", "C-N880"],
          "ZTE-C X500": ["ZTE", "C-X500"],
          "ZTE-C X920": ["ZTE", "C-X920"],
          "ZXY-ZTE-C X920": ["ZTE", "C-X920"],
          "ZTE GV821": ["ZTE", "G-V821"],
          "ZTE N880E": ["ZTE", "N880E"],
          "ZTE-N880E": ["ZTE", "N880E"],
          "MIUI N880S": ["ZTE", "N880S"],
          "ZTE N882E": ["ZTE", "N882E"],
          "ZTE N855D": ["ZTE", "N855D"],
          "ZTE-N910": ["ZTE", "N910"],
          E810: ["ZTE", "E810"],
          u880: ["ZTE", "U880"],
          "ZTE U880E": ["ZTE", "U880E"],
          U880: ["ZTE", "U880"],
          "ZTE U970": ["ZTE", "U970"],
          "ZTE V768": ["ZTE", "V768"],
          "ZTE-V856": ["ZTE", "V856"],
          "ZTE V877b": ["ZTE", "V877"],
          "ZTE V889D": ["ZTE", "V889"],
          "ZTE-Z990": ["ZTE", "Z990"],
          ZTEU790: ["ZTE", "U790"],
          "003Z": ["ZTE", "Softbank 003Z"],
          "008Z": ["ZTE", "Softbank 008Z"],
          "009Z": ["ZTE", "Softbank Star7"],
          "i-mobile i691": ["i-Mobile", "i691"],
          "i-mobile i695": ["i-Mobile", "i695"],
          "i-mobile i858": ["i-Mobile", "i858"],
          "i-mobile 3G 8500": ["i-Mobile", "3G 8500"],
          "i-mobile I-Note": ["i-Mobile", "i-Note", "tablet"],
          "Optimus Boston": ["Optimus", "Boston"],
          "Optimus San Francisco": ["Optimus", "San Francisco"],
          "Optimus Monte Carlo": ["Optimus", "Monte Carlo"],
          "Orange Boston": ["Orange", "Boston"],
          "Orange Monte Carlo": ["Orange", "Monte Carlo"],
          "San Francisco": ["Orange", "San Francisco"],
          "San Francisco for Orange": ["Orange", "San Francisco"],
          "Orange San Francisco": ["Orange", "San Francisco"],
          MOVE: ["T-Mobile", "MOVE"],
          "T-Mobile G1": ["T-Mobile", "G1"],
          "T-Mobile G2": ["T-Mobile", "G2"],
          "T-Mobile G2 Touch": ["T-Mobile", "G2"],
          "LG-P999": ["T-Mobile", "G2x"],
          "LG-E739": ["T-Mobile", "myTouch"],
          "T-Mobile myTouch 3G": ["T-Mobile", "myTouch 3G"],
          "T-Mobile myTouch 3G Slide": ["T-Mobile", "myTouch 3G Slide"],
          "T-Mobile Espresso": ["T-Mobile", "myTouch 3G Slide"],
          "HTC myTouch 3G Slide": ["T-Mobile", "myTouch 3G Slide"],
          "T-Mobile myTouch 4G": ["T-Mobile", "myTouch 4G"],
          "HTC Glacier": ["T-Mobile", "myTouch 4G"],
          "HTC Panache": ["T-Mobile", "myTouch 4G"],
          myTouch4G: ["T-Mobile", "myTouch 4G"],
          "My Touch 4G": ["T-Mobile", "myTouch 4G"],
          "HTC Mytouch 4G": ["T-Mobile", "myTouch 4G"],
          "HTC My Touch 4G": ["T-Mobile", "myTouch 4G"],
          "HTC mytouch4g": ["T-Mobile", "myTouch 4G"],
          "HTC myTouch 4G Slide": ["T-Mobile", "myTouch 4G Slide"],
          "myTouch 4G Slide": ["T-Mobile", "myTouch 4G Slide"],
          "T-Mobile myTouch Q": ["T-Mobile", "myTouch Q"],
          "LG-C800": ["T-Mobile", "myTouch Q"],
          "Pulse Mini": ["T-Mobile", "Pulse Mini"],
          "Vodafone 845": ["Vodafone", "845 Nova"],
          "Vodafone 858": ["Vodafone", "858 Smart"],
          "Vodafone 945": ["Vodafone", "945"],
          "Vodafone Smart II": ["Vodafone", "Smart II"],
          SmartTab10: ["Vodafone", "SmartTab 10", "tablet"],
          "SCH-N719": ["Samsung", "Galaxy Note II"],
          "Coolpad 8190": ["Coolpad", "8190"],
          U705T: ["Oppo", "Ulike2"],
          "Coolpad 8020+": ["Coolpad", "8020"],
          "Huawei Y310-5000": ["Huawei", "Y310"],
          "GT-S7572": ["Samsung", "Galaxy Trend Duos II"],
          "Lenovo A278t": ["Lenovo", "A278t"],
          "Lenovo A690": ["Lenovo", "A690"],
          "GT-I8262D": ["Samsung", "LePhone I8262D"],
          "Lenovo A278t": ["Lenovo", "A278t"],
          "MI 2C": ["Xiaomi", "MI-TWO"],
          "Coolpad 8070": ["Coolpad", "8070"],
          R813T: ["Oppo", "R813T"],
          "ZTE U930": ["ZTE", "U930"],
          "Lenovo A360": ["Lenovo", "LePhone A360"],
          "SCH-N719": ["Samsung", "Galaxy Note II"],
          "Coolpad 8010": ["Coolpad", "8010"],
          "LENOVO-Lenovo-A288t": ["Lenovo", "A288t"],
          U701T: ["Oppo", "U701T"],
          ZTEU795: ["Coolpad", "U795"],
          "Haier-HT-I617": ["Haier", "I617"],
          ZTEU880s: ["ZTE", "T-U880"],
          "GT-S6352": ["Samsung", "GT-S6352"],
          "GT-S7568": ["Samsung", "GT-S7568"],
          "K-Touch T619+": ["K-Touch", "T619"],
          "MI 2A": ["Xiaomi", "MI-TWO A"],
          "GT-N7108": ["Samsung", "Galaxy Note II"],
          "K-Touch T621": ["K-Touch", "T621"],
          "LENOVO-Lenovo-A298t": ["Lenovo", "A298"],
          "Coolpad 8150": ["Coolpad", "8150"],
          "5860S": ["Coolpad", "5860"],
          ZTEU807: ["ZTE", "U807"],
          "SCH-I739": ["Samsung", "SCH-I739"],
          "SCH-I829": ["Samsung", "SCH-I829"],
          "HS-E830": ["Hisense", "E830"],
          "HS-E920": ["Hisense", "E920"],
          "Lenovo S720": ["Lenovo", "S720"],
          "MI 2C": ["Xiaomi", "MI-TWO"],
          "OPPO R813T": ["Oppo", "R813"],
          "SCH-I879": ["Samsung", "Galaxy Note"],
          "GT-S6102E": ["Samsung", "Galaxy Y Duos"],
        },
        s = {
          9600: "Bold",
          9650: "Bold",
          9700: "Bold",
          9780: "Bold",
          9790: "Bold",
          9900: "Bold",
          9930: "Bold",
          8300: "Curve",
          8310: "Curve",
          8320: "Curve",
          8330: "Curve",
          "8350i": "Curve",
          8520: "Curve",
          8530: "Curve",
          8900: "Curve",
          9220: "Curve",
          9300: "Curve",
          9330: "Curve",
          9350: "Curve",
          9360: "Curve",
          9370: "Curve",
          9380: "Curve",
          8100: "Pearl",
          8110: "Pearl",
          8120: "Pearl",
          8130: "Pearl",
          8220: "Pearl",
          8230: "Pearl",
          9100: "Pearl",
          9105: "Pearl",
          9530: "Storm",
          9550: "Storm",
          9670: "Style",
          9800: "Torch",
          9810: "Torch",
          9850: "Torch",
          9860: "Torch",
          9630: "Tour",
          9981: "Porsche P",
        },
        c = function () {
          this.initialize.apply(this, Array.prototype.slice.call(arguments));
        };
      c.prototype = {
        initialize: function (e) {
          ((this.original = e.value || null), (this.alias = e.alias || null));
        },
      };
      var l = function () {
        this.initialize.apply(this, arguments);
      };
      function u(e) {
        return (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e =
          (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e =
            (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e = (e =
              (e = void 0 === e ? "" : e).replace(/_TD$/, "")).replace(
              /_CMCC$/,
              "",
            )).replace(/_/g, " ")).replace(/^\s+|\s+$/g, "")).replace(
              /\/[^/]+$/,
              "",
            )).replace(/\/[^/]+ Android\/.*/, "")).replace(
              /^tita on /,
              "",
            )).replace(/^Android on /, "")).replace(
              /^Android for /,
              "",
            )).replace(/^ICS AOSP on /, "")).replace(
              /^Full AOSP on /,
              "",
            )).replace(/^Full Android on /, "")).replace(
              /^Full Cappuccino on /,
              "",
            )).replace(/^Full MIPS Android on /, "")).replace(
            /^Full Android/,
            "",
          )).replace(/^Acer ?/i, "")).replace(/^Iconia /, "")).replace(
            /^Ainol /,
            "",
          )).replace(/^Coolpad ?/i, "Coolpad ")).replace(
            /^ALCATEL /,
            "",
          )).replace(/^Alcatel OT-(.*)/, "one touch $1")).replace(
            /^YL-/,
            "",
          )).replace(/^Novo7 ?/i, "Novo7 ")).replace(/^GIONEE /, "")).replace(
            /^HW-/,
            "",
          )).replace(/^Huawei[ -]/i, "Huawei ")).replace(
            /^SAMSUNG[ -]/i,
            "",
          )).replace(/^SonyEricsson/, "")).replace(
          /^Lenovo Lenovo/,
          "Lenovo",
        )).replace(/^LNV-Lenovo/, "Lenovo")).replace(
          /^Lenovo-/,
          "Lenovo ",
        )).replace(/^(LG)[ _\/]/, "$1-")).replace(
          /^(HTC.*)\s(?:v|V)?[0-9.]+$/,
          "$1",
        )).replace(/^(HTC)[-\/]/, "$1 ")).replace(
          /^(HTC)([A-Z][0-9][0-9][0-9])/,
          "$1 $2",
        )).replace(/^(Motorola[\s|-])/, "")).replace(
          /^(Moto|MOT-)/,
          "",
        )).replace(/-?(orange(-ls)?|vodafone|bouygues)$/i, "")).replace(
          /http:\/\/.+$/i,
          "",
        )).replace(/^\s+|\s+$/g, ""));
      }
      function h(e) {
        var t = (e = e.toString()).split("."),
          i = t.shift();
        return parseFloat(i + "." + t.join(""));
      }
      return (
        (l.prototype = {
          initialize: function (e, t) {
            ((this.options = {
              useFeatures: (t && t.useFeatures) || !1,
              detectCamouflage: (t && t.detectCamouflage) || !0,
            }),
              (this.browser = { stock: !0, hidden: !1, channel: "" }),
              (this.engine = {}),
              (this.os = {}),
              (this.device = { type: "desktop", identified: !1 }),
              (this.camouflage = !1),
              (this.features = []),
              this.detect(e));
          },
          detect: function (l) {
            if (
              (l.match("Unix") && (this.os.name = "Unix"),
              l.match("FreeBSD") && (this.os.name = "FreeBSD"),
              l.match("OpenBSD") && (this.os.name = "OpenBSD"),
              l.match("NetBSD") && (this.os.name = "NetBSD"),
              l.match("SunOS") && (this.os.name = "Solaris"),
              l.match("Linux") &&
                ((this.os.name = "Linux"),
                l.match("CentOS") &&
                  ((this.os.name = "CentOS"),
                  (match = /CentOS\/[0-9\.\-]+el([0-9_]+)/.exec(l)) &&
                    (this.os.version = new c({
                      value: match[1].replace(/_/g, "."),
                    }))),
                l.match("Debian") && (this.os.name = "Debian"),
                l.match("Fedora") &&
                  ((this.os.name = "Fedora"),
                  (match = /Fedora\/[0-9\.\-]+fc([0-9]+)/.exec(l)) &&
                    (this.os.version = new c({ value: match[1] }))),
                l.match("Gentoo") && (this.os.name = "Gentoo"),
                l.match("Kubuntu") && (this.os.name = "Kubuntu"),
                l.match("Mandriva Linux") &&
                  ((this.os.name = "Mandriva"),
                  (match = /Mandriva Linux\/[0-9\.\-]+mdv([0-9]+)/.exec(l)) &&
                    (this.os.version = new c({ value: match[1] }))),
                l.match("Mageia") &&
                  ((this.os.name = "Mageia"),
                  (match = /Mageia\/[0-9\.\-]+mga([0-9]+)/.exec(l)) &&
                    (this.os.version = new c({ value: match[1] }))),
                l.match("Red Hat") &&
                  ((this.os.name = "Red Hat"),
                  (match = /Red Hat[^\/]*\/[0-9\.\-]+el([0-9_]+)/.exec(l)) &&
                    (this.os.version = new c({
                      value: match[1].replace(/_/g, "."),
                    }))),
                l.match("Slackware") && (this.os.name = "Slackware"),
                l.match("SUSE") && (this.os.name = "SUSE"),
                l.match("Turbolinux") && (this.os.name = "Turbolinux"),
                l.match("Ubuntu") &&
                  ((this.os.name = "Ubuntu"),
                  (match = /Ubuntu\/([0-9.]*)/.exec(l)) &&
                    (this.os.version = new c({ value: match[1] })))),
              l.match("iPhone( Simulator)?;") ||
              l.match("iPad;") ||
              l.match("iPod;") ||
              l.match(/iPhone\s*\d*s?[cp]?;/i)
                ? ((this.os.name = "iOS"),
                  (this.os.version = new c({ value: "1.0" })),
                  (match = /OS (.*) like Mac OS X/.exec(l)) &&
                    (this.os.version = new c({
                      value: match[1].replace(/_/g, "."),
                    })),
                  l.match("iPhone Simulator;")
                    ? (this.device.type = "emulator")
                    : l.match("iPod;")
                      ? ((this.device.type = "media"),
                        (this.device.manufacturer = "Apple"),
                        (this.device.model = "iPod Touch"))
                      : l.match("iPhone;") || l.match(/iPhone\s*\d*s?[cp]?;/i)
                        ? ((this.device.type = "mobile"),
                          (this.device.manufacturer = "Apple"),
                          (this.device.model = "iPhone"))
                        : ((this.device.type = "tablet"),
                          (this.device.manufacturer = "Apple"),
                          (this.device.model = "iPad")),
                  (this.device.identified = !0))
                : l.match("Mac OS X") &&
                  ((this.os.name = "Mac OS X"),
                  (match = /Mac OS X (10[0-9\._]*)/.exec(l)) &&
                    (this.os.version = new c({
                      value: match[1].replace(/_/g, "."),
                    }))),
              l.match("Windows"))
            ) {
              if (
                ((this.os.name = "Windows"),
                (match = /Windows NT ([0-9]\.[0-9])/.exec(l)))
              )
                switch (((this.os.version = h(match[1])), match[1])) {
                  case "6.2":
                    this.os.version = new c({ value: match[1], alias: "8" });
                    break;
                  case "6.1":
                    this.os.version = new c({ value: match[1], alias: "7" });
                    break;
                  case "6.0":
                    this.os.version = new c({
                      value: match[1],
                      alias: "Vista",
                    });
                    break;
                  case "5.2":
                    this.os.version = new c({
                      value: match[1],
                      alias: "Server 2003",
                    });
                    break;
                  case "5.1":
                    this.os.version = new c({ value: match[1], alias: "XP" });
                    break;
                  case "5.0":
                    this.os.version = new c({ value: match[1], alias: "2000" });
                    break;
                  default:
                    this.os.version = new c({
                      value: match[1],
                      alias: "NT " + this.os.version,
                    });
                }
              if (
                ((l.match("Windows 95") ||
                  l.match("Win95") ||
                  l.match("Win 9x 4.00")) &&
                  (this.os.version = new c({ value: "4.0", alias: "95" })),
                (l.match("Windows 98") ||
                  l.match("Win98") ||
                  l.match("Win 9x 4.10")) &&
                  (this.os.version = new c({ value: "4.1", alias: "98" })),
                (l.match("Windows ME") ||
                  l.match("WinME") ||
                  l.match("Win 9x 4.90")) &&
                  (this.os.version = new c({ value: "4.9", alias: "ME" })),
                (l.match("Windows XP") || l.match("WinXP")) &&
                  (this.os.name = new c({ value: "5.1", alias: "XP" })),
                l.match("WP7") &&
                  ((this.os.name = "Windows Phone"),
                  (this.os.version = new c({ value: "7.0", details: 2 })),
                  (this.device.type = "mobile"),
                  (this.browser.mode = "desktop")),
                (l.match("Windows CE") ||
                  l.match("WinCE") ||
                  l.match("WindowsCE")) &&
                  (l.match(" IEMobile")
                    ? ((this.os.name = "Windows Mobile"),
                      l.match(" IEMobile 8") &&
                        (this.os.version = new c({ value: "6.5", details: 2 })),
                      l.match(" IEMobile 7") &&
                        (this.os.version = new c({ value: "6.1", details: 2 })),
                      l.match(" IEMobile 6") &&
                        (this.os.version = new c({ value: "6.0", details: 2 })))
                    : ((this.os.name = "Windows CE"),
                      (match = /WindowsCEOS\/([0-9.]*)/.exec(l)) &&
                        (this.os.version = new c({
                          value: match[1],
                          details: 2,
                        })),
                      (match = /Windows CE ([0-9.]*)/.exec(l)) &&
                        (this.os.version = new c({
                          value: match[1],
                          details: 2,
                        }))),
                  (this.device.type = "mobile")),
                l.match("Windows Mobile") &&
                  ((this.os.name = "Windows Mobile"),
                  (this.device.type = "mobile")),
                (match = /WindowsMobile\/([0-9.]*)/.exec(l)) &&
                  ((this.os.name = "Windows Mobile"),
                  (this.os.version = new c({ value: match[1], details: 2 })),
                  (this.device.type = "mobile")),
                l.match("Windows Phone [0-9]") &&
                  ((this.os.name = "Windows Mobile"),
                  (this.os.version = new c({
                    value: l.match(/Windows Phone ([0-9.]*)/)[1],
                    details: 2,
                  })),
                  (this.device.type = "mobile")),
                l.match("Windows Phone OS"))
              ) {
                ((this.os.name = "Windows Phone"),
                  (this.os.version = new c({
                    value: l.match(/Windows Phone OS ([0-9.]*)/)[1],
                    details: 2,
                  })),
                  this.os.version < 7 && (this.os.name = "Windows Mobile"),
                  (match = /IEMobile\/[^;]+; ([^;]+); ([^;]+)[;|\)]/.exec(l)) &&
                    ((this.device.manufacturer = match[1]),
                    (this.device.model = match[2])),
                  (this.device.type = "mobile"));
                var d = this.device.manufacturer,
                  m = u(this.device.model);
                (void 0 !== o[d] &&
                  void 0 !== o[d][m] &&
                  ((this.device.manufacturer = o[d][m][0]),
                  (this.device.model = o[d][m][1]),
                  (this.device.identified = !0)),
                  "Microsoft" === d &&
                    "XDeviceEmulator" === m &&
                    ((this.device.manufacturer = null),
                    (this.device.model = null),
                    (this.device.type = "emulator"),
                    (this.device.identified = !0)));
              }
            }
            if (l.match("Android")) {
              if (
                ((this.os.name = "Android"),
                (this.os.version = null),
                (match =
                  /Android(?: )?(?:AllPhone_|CyanogenMod_)?(?:\/)?v?([0-9.]+)/.exec(
                    l.replace("-update", "."),
                  )) &&
                  (this.os.version = new c({ value: match[1], details: 3 })),
                l.match("Android Eclair") &&
                  (this.os.version = new c({ value: "2.0", details: 3 })),
                (this.device.type = "mobile"),
                this.os.version >= 3 && (this.device.type = "tablet"),
                this.os.version >= 4 &&
                  l.match("Mobile") &&
                  (this.device.type = "mobile"),
                (match =
                  /Eclair; (?:[a-zA-Z][a-zA-Z](?:[-_][a-zA-Z][a-zA-Z])?) Build\/([^\/]*)\//.exec(
                    l,
                  ))
                  ? (this.device.model = match[1])
                  : (match = /; ([^;]*[^;\s])\s+Build/.exec(l))
                    ? (this.device.model = match[1])
                    : (match =
                          /[a-zA-Z][a-zA-Z](?:[-_][a-zA-Z][a-zA-Z])?; ([^;]*[^;\s]);\s+Build/.exec(
                            l,
                          ))
                      ? (this.device.model = match[1])
                      : (match =
                            /\(([^;]+);U;Android\/[^;]+;[0-9]+\*[0-9]+;CTC\/2.0\)/.exec(
                              l,
                            ))
                        ? (this.device.model = match[1])
                        : (match =
                              /;\s?([^;]+);\s?[0-9]+\*[0-9]+;\s?CTC\/2.0/.exec(
                                l,
                              ))
                          ? (this.device.model = match[1])
                          : (match = /zh-cn;\s*(.*?)(\/|build)/i.exec(l))
                            ? (this.device.model = match[1])
                            : (match =
                                  /Android [^;]+; (?:[a-zA-Z][a-zA-Z](?:[-_][a-zA-Z][a-zA-Z])?; )?([^)]+)\)/.exec(
                                    l,
                                  ))
                              ? l.match(
                                  /[a-zA-Z][a-zA-Z](?:[-_][a-zA-Z][a-zA-Z])?/,
                                ) || (this.device.model = match[1])
                              : (match = /^(.+?)\/\S+/i.exec(l)) &&
                                (this.device.model = match[1]),
                this.device.model &&
                  "Android" === this.device.model.substring(0, 7) &&
                  (this.device.model = null),
                this.device.model)
              ) {
                m = u(this.device.model);
                (void 0 !== n[m] &&
                  ((this.device.manufacturer = n[m][0]),
                  (this.device.model = n[m][1]),
                  void 0 !== n[m][2] && (this.device.type = n[m][2]),
                  (this.device.identified = !0)),
                  ("Emulator" !== m &&
                    "x86 Emulator" !== m &&
                    "x86 VirtualBox" !== m &&
                    "vm" !== m) ||
                    ((this.device.manufacturer = null),
                    (this.device.model = null),
                    (this.device.type = "emulator"),
                    (this.device.identified = !0)));
              }
              (l.match("HP eStation") &&
                ((this.device.manufacturer = "HP"),
                (this.device.model = "eStation"),
                (this.device.type = "tablet"),
                (this.device.identified = !0)),
                l.match("Pre/1.0") &&
                  ((this.device.manufacturer = "Palm"),
                  (this.device.model = "Pre"),
                  (this.device.identified = !0)),
                l.match("Pre/1.1") &&
                  ((this.device.manufacturer = "Palm"),
                  (this.device.model = "Pre Plus"),
                  (this.device.identified = !0)),
                l.match("Pre/1.2") &&
                  ((this.device.manufacturer = "Palm"),
                  (this.device.model = "Pre 2"),
                  (this.device.identified = !0)),
                l.match("Pre/3.0") &&
                  ((this.device.manufacturer = "HP"),
                  (this.device.model = "Pre 3"),
                  (this.device.identified = !0)),
                l.match("Pixi/1.0") &&
                  ((this.device.manufacturer = "Palm"),
                  (this.device.model = "Pixi"),
                  (this.device.identified = !0)),
                l.match("Pixi/1.1") &&
                  ((this.device.manufacturer = "Palm"),
                  (this.device.model = "Pixi Plus"),
                  (this.device.identified = !0)),
                l.match("P160UN?A?/1.0") &&
                  ((this.device.manufacturer = "HP"),
                  (this.device.model = "Veer"),
                  (this.device.identified = !0)));
            }
            if (
              (l.match("GoogleTV") &&
                ((this.os.name = "Google TV"),
                l.match("Chrome/5.") &&
                  (this.os.version = new c({ value: "1" })),
                l.match("Chrome/11.") &&
                  (this.os.version = new c({ value: "2" })),
                (this.device.type = "television")),
              l.match("WoPhone") &&
                ((this.os.name = "WoPhone"),
                (match = /WoPhone\/([0-9\.]*)/.exec(l)) &&
                  (this.os.version = new c({ value: match[1] })),
                (this.device.type = "mobile")),
              l.match("BlackBerry") &&
                ((this.os.name = "BlackBerry OS"),
                l.match("Opera")
                  ? (this.device.model = "BlackBerry")
                  : ((match = /BlackBerry([0-9]*)\/([0-9.]*)/.exec(l)) &&
                      ((this.device.model = match[1]),
                      (this.os.version = new c({
                        value: match[2],
                        details: 2,
                      }))),
                    (match = /; BlackBerry ([0-9]*);/.exec(l)) &&
                      (this.device.model = match[1]),
                    (match = /Version\/([0-9.]*)/.exec(l)) &&
                      (this.os.version = new c({
                        value: match[1],
                        details: 2,
                      })),
                    this.os.version >= 10 && (this.os.name = "BlackBerry"),
                    void 0 !== this.device.model
                      ? void 0 !== s[this.device.model]
                        ? (this.device.model =
                            "BlackBerry " +
                            s[this.device.model] +
                            " " +
                            this.device.model)
                        : (this.device.model =
                            "BlackBerry " + this.device.model)
                      : (this.device.model = "BlackBerry")),
                (this.device.manufacturer = "RIM"),
                (this.device.type = "mobile"),
                (this.device.identified = !0)),
              l.match("RIM Tablet OS")
                ? ((this.os.name = "BlackBerry Tablet OS"),
                  (this.os.version = new c({
                    value: l.match(/RIM Tablet OS ([0-9.]*)/)[1],
                    details: 2,
                  })),
                  (this.device.manufacturer = "RIM"),
                  (this.device.model = "BlackBerry PlayBook"),
                  (this.device.type = "tablet"),
                  (this.device.identified = !0))
                : l.match("PlayBook") &&
                  (match = /Version\/(10[0-9.]*)/.exec(l)) &&
                  ((this.os.name = "BlackBerry"),
                  (this.os.version = new c({ value: match[1], details: 2 })),
                  (this.device.manufacturer = "RIM"),
                  (this.device.model = "BlackBerry PlayBook"),
                  (this.device.type = "tablet"),
                  (this.device.identified = !0)),
              l.match("(?:web|hpw)OS") &&
                ((this.os.name = "webOS"),
                (this.os.version = new c({
                  value: l.match(/(?:web|hpw)OS\/([0-9.]*)/)[1],
                })),
                l.match("tablet")
                  ? (this.device.type = "tablet")
                  : (this.device.type = "mobile"),
                (this.device.manufacturer = l.match("hpwOS") ? "HP" : "Palm"),
                l.match("Pre/1.0") && (this.device.model = "Pre"),
                l.match("Pre/1.1") && (this.device.model = "Pre Plus"),
                l.match("Pre/1.2") && (this.device.model = "Pre2"),
                l.match("Pre/3.0") && (this.device.model = "Pre3"),
                l.match("Pixi/1.0") && (this.device.model = "Pixi"),
                l.match("Pixi/1.1") && (this.device.model = "Pixi Plus"),
                l.match("P160UN?A?/1.0") && (this.device.model = "Veer"),
                l.match("TouchPad/1.0") && (this.device.model = "TouchPad"),
                (l.match("Emulator/") || l.match("Desktop/")) &&
                  ((this.device.type = "emulator"),
                  (this.device.manufacturer = null),
                  (this.device.model = null)),
                (this.device.identified = !0)),
              (l.match("Symbian") ||
                l.match("Series[ ]?60") ||
                l.match("S60")) &&
                ((this.os.name = "Series60"),
                l.match("SymbianOS/9.1") &&
                  !l.match("Series60") &&
                  (this.os.version = new c({ value: "3.0" })),
                (match = /Series60\/([0-9.]*)/.exec(l)) &&
                  (this.os.version = new c({ value: match[1] })),
                (match = /Nokia([^\/;]+)[\/|;]/.exec(l)) &&
                  "Browser" !== match[1] &&
                  ((this.device.manufacturer = "Nokia"),
                  (this.device.model = match[1]),
                  (this.device.identified = !0)),
                (match = /Vertu([^\/;]+)[\/|;]/.exec(l)) &&
                  ((this.device.manufacturer = "Vertu"),
                  (this.device.model = match[1]),
                  (this.device.identified = !0)),
                (match = /Symbian; U; ([^;]+); [a-z][a-z]\-[a-z][a-z]/i.exec(
                  l,
                )) &&
                  ((this.device.manufacturer = "Nokia"),
                  (this.device.model = match[1]),
                  (this.device.identified = !0)),
                (match = /Samsung\/([^;]*);/.exec(l)) &&
                  ((this.device.manufacturer = "Samsung"),
                  (this.device.model = match[1]),
                  (this.device.identified = !0)),
                (this.device.type = "mobile")),
              l.match("Series40") &&
                ((this.os.name = "Series40"),
                (match = /Nokia([^\/]+)\//.exec(l)) &&
                  ((this.device.manufacturer = "Nokia"),
                  (this.device.model = match[1]),
                  (this.device.identified = !0)),
                (this.device.type = "mobile")),
              l.match("MeeGo") &&
                ((this.os.name = "MeeGo"),
                (this.device.type = "mobile"),
                (match = /Nokia([^\)]+)\)/.exec(l)) &&
                  ((this.device.manufacturer = "Nokia"),
                  (this.device.model = match[1]),
                  (this.device.identified = !0))),
              l.match("Maemo") &&
                ((this.os.name = "Maemo"),
                (this.device.type = "mobile"),
                (match = /(N[0-9]+)/.exec(l)) &&
                  ((this.device.manufacturer = "Nokia"),
                  (this.device.model = match[1]),
                  (this.device.identified = !0))),
              l.match("Tizen") &&
                ((this.os.name = "Tizen"),
                (match = /Tizen[\/ ]([0-9.]*)/.exec(l)) &&
                  (this.os.version = new c({ value: match[1] })),
                (this.device.type = "mobile"),
                (match = /\(([^;]+); ([^\/]+)\//.exec(l)) &&
                  "Linux" !== match[1] &&
                  ((this.device.manufacturer = match[1]),
                  (this.device.model = match[2]),
                  void 0 !== i[this.device.manufacturer] &&
                    void 0 !== i[this.device.manufacturer][this.device.model])))
            ) {
              ((d = this.device.manufacturer), (m = u(this.device.model)));
              ((this.device.manufacturer = i[d][m][0]),
                (this.device.model = i[d][m][1]),
                (this.device.identified = !0));
            }
            if (
              l.match("[b|B]ada") &&
              ((this.os.name = "Bada"),
              (match = /[b|B]ada\/([0-9.]*)/.exec(l)) &&
                (this.os.version = new c({ value: match[1] })),
              (this.device.type = "mobile"),
              (match = /\(([^;]+); ([^\/]+)\//.exec(l)) &&
                ((this.device.manufacturer = match[1]),
                (this.device.model = u(match[2]))),
              void 0 !== t[this.device.manufacturer] &&
                void 0 !== t[this.device.manufacturer][this.device.model])
            ) {
              ((d = this.device.manufacturer), (m = u(this.device.model)));
              ((this.device.manufacturer = t[d][m][0]),
                (this.device.model = t[d][m][1]),
                (this.device.identified = !0));
            }
            if (
              (l.match(/BREW/i) || l.match("BMP; U")) &&
              ((this.os.name = "Brew"),
              (this.device.type = "mobile"),
              (match = /BREW; U; ([0-9.]*)/i.exec(l))
                ? (this.os.version = new c({ value: match[1] }))
                : (match = /;BREW\/([0-9.]*)/i.exec(l)) &&
                  (this.os.version = new c({ value: match[1] })),
              (match =
                /\(([^;]+);U;REX\/[^;]+;BREW\/[^;]+;(?:.*;)?[0-9]+\*[0-9]+;CTC\/2.0\)/.exec(
                  l,
                )) && (this.device.model = match[1]),
              this.device.model)
            ) {
              m = u(this.device.model);
              void 0 !== a[m] &&
                ((this.device.manufacturer = a[m][0]),
                (this.device.model = a[m][1]),
                (this.device.identified = !0));
            }
            if (
              (l.match(/\(MTK;/) &&
                ((this.os.name = "MTK"), (this.device.type = "mobile")),
              l.match("CrOS") &&
                ((this.os.name = "Chrome OS"), (this.device.type = "desktop")),
              l.match("Joli OS") &&
                ((this.os.name = "Joli OS"),
                (this.device.type = "desktop"),
                (match = /Joli OS\/([0-9.]*)/i.exec(l)) &&
                  (this.os.version = new c({ value: match[1] }))),
              l.match("Haiku") &&
                ((this.os.name = "Haiku"), (this.device.type = "desktop")),
              l.match("QNX") &&
                ((this.os.name = "QNX"), (this.device.type = "mobile")),
              l.match("OS/2; Warp") &&
                ((this.os.name = "OS/2 Warp"),
                (this.device.type = "desktop"),
                (match = /OS\/2; Warp ([0-9.]*)/i.exec(l)) &&
                  (this.os.version = new c({ value: match[1] }))),
              l.match("Grid OS") &&
                ((this.os.name = "Grid OS"),
                (this.device.type = "tablet"),
                (match = /Grid OS ([0-9.]*)/i.exec(l)) &&
                  (this.os.version = new c({ value: match[1] }))),
              l.match(/AmigaOS/i) &&
                ((this.os.name = "AmigaOS"),
                (this.device.type = "desktop"),
                (match = /AmigaOS ([0-9.]*)/i.exec(l)) &&
                  (this.os.version = new c({ value: match[1] }))),
              l.match(/MorphOS/i) &&
                ((this.os.name = "MorphOS"),
                (this.device.type = "desktop"),
                (match = /MorphOS ([0-9.]*)/i.exec(l)) &&
                  (this.os.version = new c({ value: match[1] }))),
              l.match("Kindle") &&
                !l.match("Fire") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Amazon"),
                (this.device.model = "Kindle"),
                (this.device.type = "ereader"),
                l.match("Kindle/2.0") && (this.device.model = "Kindle 2"),
                l.match("Kindle/3.0") &&
                  (this.device.model = "Kindle 3 or later"),
                (this.device.identified = !0)),
              l.match("nook browser") &&
                ((this.os.name = "Android"),
                (this.device.manufacturer = "Barnes & Noble"),
                (this.device.model = "NOOK"),
                (this.device.type = "ereader"),
                (this.device.identified = !0)),
              l.match("bookeen/cybook") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Bookeen"),
                (this.device.model = "Cybook"),
                (this.device.type = "ereader"),
                l.match("Orizon") && (this.device.model = "Cybook Orizon"),
                (this.device.identified = !0)),
              l.match("EBRD1101") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Sony"),
                (this.device.model = "Reader"),
                (this.device.type = "ereader"),
                (this.device.identified = !0)),
              l.match("Iriver ;") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "iRiver"),
                (this.device.model = "Story"),
                (this.device.type = "ereader"),
                l.match("EB07") && (this.device.model = "Story HD EB07"),
                (this.device.identified = !0)),
              l.match("Nintendo Wii") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Nintendo"),
                (this.device.model = "Wii"),
                (this.device.type = "gaming"),
                (this.device.identified = !0)),
              l.match("Nintendo DSi") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Nintendo"),
                (this.device.model = "DSi"),
                (this.device.type = "gaming"),
                (this.device.identified = !0)),
              l.match("Nintendo 3DS") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Nintendo"),
                (this.device.model = "3DS"),
                (this.device.type = "gaming"),
                (match = /Version\/([0-9.]*)/.exec(l)) &&
                  (this.os.version = new c({ value: match[1] })),
                (this.device.identified = !0)),
              l.match("PlayStation Portable") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Sony"),
                (this.device.model = "Playstation Portable"),
                (this.device.type = "gaming"),
                (this.device.identified = !0)),
              l.match("PlayStation Vita") &&
                ((this.os.name = ""),
                (match = /PlayStation Vita ([0-9.]*)/.exec(l)) &&
                  (this.os.version = new c({ value: match[1] })),
                (this.device.manufacturer = "Sony"),
                (this.device.model = "PlayStation Vita"),
                (this.device.type = "gaming"),
                (this.device.identified = !0)),
              l.match(/PlayStation 3/i) &&
                ((this.os.name = ""),
                (match = /PLAYSTATION 3;? ([0-9.]*)/.exec(l)) &&
                  (this.os.version = new c({ value: match[1] })),
                (this.device.manufacturer = "Sony"),
                (this.device.model = "Playstation 3"),
                (this.device.type = "gaming"),
                (this.device.identified = !0)),
              l.match("Viera") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Panasonic"),
                (this.device.model = "Smart Viera"),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              (l.match("AQUOSBrowser") || l.match("AQUOS-AS")) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Sharp"),
                (this.device.model = "Aquos TV"),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              l.match("SMART-TV") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Samsung"),
                (this.device.model = "Smart TV"),
                (this.device.type = "television"),
                (this.device.identified = !0),
                (match = /Maple([0-9]*)/.exec(l)) &&
                  (this.device.model += " " + match[1])),
              l.match("SonyDTV|SonyBDP|SonyCEBrowser") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Sony"),
                (this.device.model = "Internet TV"),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              l.match("NETTV/") &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Philips"),
                (this.device.model = "Net TV"),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              (match = /LG NetCast\.(?:TV|Media)-([0-9]*)/.exec(l)) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "LG"),
                (this.device.model = "NetCast TV " + match[1]),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              (match = /LGSmartTV/.exec(l)) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "LG"),
                (this.device.model = "Smart TV"),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              (l.match("Toshiba_?TP/") || l.match("TSBNetTV/")) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Toshiba"),
                (this.device.model = "Smart TV"),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              (match = /mbxtWebKit\/([0-9.]*)/.exec(l)) &&
                ((this.os.name = ""),
                (this.browser.name = "MachBlue XT"),
                (this.browser.version = new c({ value: match[1], details: 2 })),
                (this.device.type = "television")),
              (match = /\(ADB; ([^\)]+)\)/.exec(l)) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "ADB"),
                (this.device.model =
                  ("Unknown" !== match[1]
                    ? match[1].replace("ADB", "") + " "
                    : "") + "IPTV receiver"),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              l.match(/Mstar;OWB/) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "MStar"),
                (this.device.model = "PVR"),
                (this.device.type = "television"),
                (this.device.identified = !0),
                (this.browser.name = "Origyn Web Browser")),
              (match = /\TechniSat ([^;]+);/.exec(l)) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "TechniSat"),
                (this.device.model = match[1]),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              (match = /\Technicolor_([^;]+);/.exec(l)) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Technicolor"),
                (this.device.model = match[1]),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              (match = /Winbox Evo2/.exec(l)) &&
                ((this.os.name = ""),
                (this.device.manufacturer = "Winbox"),
                (this.device.model = "Evo2"),
                (this.device.type = "television"),
                (this.device.identified = !0)),
              (match = /^Roku\/DVP-([0-9]+)/.exec(l)))
            ) {
              switch (
                ((this.device.manufacturer = "Roku"),
                (this.device.type = "television"),
                match[1])
              ) {
                case "2000":
                  this.device.model = "HD";
                  break;
                case "2050":
                  this.device.model = "XD";
                  break;
                case "2100":
                  this.device.model = "XDS";
                  break;
                case "2400":
                  this.device.model = "LT";
                  break;
                case "3000":
                  this.device.model = "2 HD";
                  break;
                case "3050":
                  this.device.model = "2 XD";
                  break;
                case "3100":
                  this.device.model = "2 XS";
              }
              this.device.identified = !0;
            }
            if (
              (match = /HbbTV\/1.1.1 \([^;]*;\s*([^;]*)\s*;\s*([^;]*)\s*;/.exec(
                l,
              ))
            ) {
              var p = match[1].trim(),
                v = match[2].trim();
              if (!this.device.manufacturer && "" !== p && "vendorName" !== p) {
                switch (p) {
                  case "LGE":
                    this.device.manufacturer = "LG";
                    break;
                  case "TOSHIBA":
                    this.device.manufacturer = "Toshiba";
                    break;
                  case "smart":
                    this.device.manufacturer = "Smart";
                    break;
                  case "tv2n":
                    this.device.manufacturer = "TV2N";
                    break;
                  default:
                    this.device.manufacturer = p;
                }
                if (!this.device.model && "" !== v && "modelName" !== v) {
                  switch (v) {
                    case "GLOBAL_PLAT3":
                      this.device.model = "NetCast TV";
                      break;
                    case "SmartTV2012":
                      this.device.model = "Smart TV 2012";
                      break;
                    case "videoweb":
                      this.device.model = "Videoweb";
                      break;
                    default:
                      this.device.model = v;
                  }
                  ("Humax" === p &&
                    (this.device.model = this.device.model.toUpperCase()),
                    (this.device.identified = !0),
                    (this.os.name = ""));
                }
              }
              this.device.type = "television";
            }
            if (
              (l.match("InettvBrowser") && (this.device.type = "television"),
              l.match("MIDP") && (this.device.type = "mobile"),
              !this.device.model && !this.device.manufacturer)
            ) {
              var f = [];
              (l.match(/^(Mozilla|Opera)/) ||
                ((match = /^(?:MQQBrowser\/[0-9\.]+\/)?([^\s]+)/.exec(l)) &&
                  ((match[1] = match[1].replace(/_TD$/, "")),
                  (match[1] = match[1].replace(/_CMCC$/, "")),
                  (match[1] = match[1].replace(/[_ ]Mozilla$/, "")),
                  (match[1] = match[1].replace(/ Linux$/, "")),
                  (match[1] = match[1].replace(/ Opera$/, "")),
                  (match[1] = match[1].replace(/\/[0-9].*$/, "")),
                  f.push(match[1]))),
                (match = /[0-9]+x[0-9]+; ([^;]+)/.exec(l)) && f.push(match[1]),
                (match = /[0-9]+X[0-9]+ ([^;\/\(\)]+)/.exec(l)) &&
                  f.push(match[1]),
                (match = /Windows NT 5.1; ([^;]+); Windows Phone/.exec(l)) &&
                  f.push(match[1]),
                (match = /\) PPC; (?:[0-9]+x[0-9]+; )?([^;\/\(\)]+)/.exec(l)) &&
                  f.push(match[1]),
                (match = /\(([^;]+); U; Windows Mobile/.exec(l)) &&
                  f.push(match[1]),
                (match = /Vodafone\/1.0\/([^\/]+)/.exec(l)) && f.push(match[1]),
                (match = /\ ([^\s]+)$/.exec(l)) && f.push(match[1]));
              for (var S = 0; S < f.length; S++) {
                if (!this.device.model && !this.device.manufacturer) {
                  m = u(f[S]);
                  var T = !1;
                  ("Android" === this.os.name &&
                    void 0 !== n[m] &&
                    ((this.device.manufacturer = n[m][0]),
                    (this.device.model = n[m][1]),
                    void 0 !== n[m][2] && (this.device.type = n[m][2]),
                    (this.device.identified = !0),
                    (T = !0)),
                    (this.os.name &&
                      "Windows" !== this.os.name &&
                      "Windows Mobile" !== this.os.name &&
                      "Windows CE" !== this.os.name) ||
                      (void 0 !== r[m] &&
                        ((this.device.manufacturer = r[m][0]),
                        (this.device.model = r[m][1]),
                        (this.device.type = "mobile"),
                        (this.device.identified = !0),
                        "Windows Mobile" !== this.os.name &&
                          ((this.os.name = "Windows Mobile"),
                          (this.os.version = null)),
                        (T = !0))));
                }
                if (
                  !T &&
                  ((match = /^GIONEE-([^\s]+)/.exec(f[S])) &&
                    ((this.device.manufacturer = "Gionee"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    (this.device.identified = !0)),
                  (match = /^HTC_?([^\/_]+)(?:\/|_|$)/.exec(f[S])) &&
                    ((this.device.manufacturer = "HTC"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    (this.device.identified = !0)),
                  (match = /^HUAWEI-([^\/]*)/.exec(f[S])) &&
                    ((this.device.manufacturer = "Huawei"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    (this.device.identified = !0)),
                  (match = /(?:^|\()LGE?(?:\/|-|_|\s)([^\s]*)/.exec(f[S])) &&
                    ((this.device.manufacturer = "LG"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    (this.device.identified = !0)),
                  (match = /^MOT-([^\/_]+)(?:\/|_|$)/.exec(f[S])) &&
                    ((this.device.manufacturer = "Motorola"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    (this.device.identified = !0)),
                  (match = /^Motorola_([^\/_]+)(?:\/|_|$)/.exec(f[S])) &&
                    ((this.device.manufacturer = "Motorola"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    (this.device.identified = !0)),
                  (match = /^Nokia([^\/]+)(?:\/|$)/.exec(f[S])) &&
                    ((this.device.manufacturer = "Nokia"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    (this.device.identified = !0),
                    this.os.name || (this.os.name = "Series40")),
                  (match = /^SonyEricsson([^\/_]+)(?:\/|_|$)/.exec(f[S])) &&
                    ((this.device.manufacturer = "Sony Ericsson"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    (this.device.identified = !0)),
                  (match = /^SAMSUNG-([^\/_]+)(?:\/|_|$)/.exec(f[S])))
                )
                  if (
                    ((this.device.manufacturer = "Samsung"),
                    (this.device.model = u(match[1])),
                    (this.device.type = "mobile"),
                    "Bada" === this.os.name)
                  ) {
                    ((d = "SAMSUNG"), (m = u(this.device.model)));
                    void 0 !== t[d] &&
                      void 0 !== t[d][m] &&
                      ((this.device.manufacturer = t[d][m][0]),
                      (this.device.model = t[d][m][1]),
                      (this.device.identified = !0));
                  } else if ((match = /Jasmine\/([0-9.]*)/.exec(l))) {
                    var b = match[1];
                    ((d = "SAMSUNG"), (m = u(this.device.model)));
                    void 0 !== e[d] &&
                      void 0 !== e[d][m] &&
                      ((this.device.manufacturer = e[d][m][0]),
                      (this.device.model = e[d][m][1]),
                      (this.device.identified = !0),
                      (this.os.name = "Touchwiz"),
                      (this.os.version = new c({ value: "2.0" })));
                  } else if ((match = /Dolfin\/([0-9.]*)/.exec(l))) {
                    ((b = match[1]),
                      (d = "SAMSUNG"),
                      (m = u(this.device.model)));
                    if (void 0 !== t[d] && void 0 !== t[d][m])
                      switch (
                        ((this.device.manufacturer = t[d][m][0]),
                        (this.device.model = t[d][m][1]),
                        (this.device.identified = !0),
                        (this.os.name = "Bada"),
                        b)
                      ) {
                        case "2.0":
                          this.os.version = new c({ value: "1.0" });
                          break;
                        case "2.2":
                          this.os.version = new c({ value: "1.2" });
                          break;
                        case "3.0":
                          this.os.version = new c({ value: "2.0" });
                      }
                    if (void 0 !== e[d] && void 0 !== e[d][m])
                      switch (
                        ((this.device.manufacturer = e[d][m][0]),
                        (this.device.model = e[d][m][1]),
                        (this.device.identified = !0),
                        (this.os.name = "Touchwiz"),
                        b)
                      ) {
                        case "1.0":
                          this.os.version = new c({ value: "1.0" });
                          break;
                        case "1.5":
                          this.os.version = new c({ value: "2.0" });
                          break;
                        case "2.0":
                          this.os.version = new c({ value: "3.0" });
                      }
                  }
              }
            }
            if (
              ((match = /\((?:LG[-|\/])(.*) (?:Browser\/)?AppleWebkit/.exec(
                l,
              )) &&
                ((this.device.manufacturer = "LG"),
                (this.device.model = match[1]),
                (this.device.type = "mobile"),
                (this.device.identified = !0)),
              (match =
                /^Mozilla\/5.0 \((?:Nokia|NOKIA)(?:\s?)([^\)]+)\)UC AppleWebkit\(like Gecko\) Safari\/530$/.exec(
                  l,
                )) &&
                ((this.device.manufacturer = "Nokia"),
                (this.device.model = match[1]),
                (this.device.type = "mobile"),
                (this.device.identified = !0),
                (this.os.name = "Series60")),
              l.match("Safari") &&
                ("iOS" === this.os.name &&
                  ((this.browser.stock = !0),
                  (this.browser.hidden = !0),
                  (this.browser.name = "Safari"),
                  (this.browser.version = null)),
                ("Mac OS X" !== this.os.name && "Windows" !== this.os.name) ||
                  ((this.browser.name = "Safari"),
                  (this.browser.stock = "Mac OS X" === this.os.name),
                  (match = /Version\/([0-9\.]+)/.exec(l)) &&
                    (this.browser.version = new c({ value: match[1] })),
                  l.match(/AppleWebKit\/[0-9\.]+\+/) &&
                    ((this.browser.name = "WebKit Nightly Build"),
                    (this.browser.version = null)))),
              l.match("MSIE") &&
                ((this.browser.name = "Internet Explorer"),
                (l.match("IEMobile") ||
                  l.match("Windows CE") ||
                  l.match("Windows Phone") ||
                  l.match("WP7")) &&
                  (this.browser.name = "Mobile Internet Explorer"),
                (match = /MSIE ([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match(/Opera/i) &&
                ((this.browser.stock = !1),
                (this.browser.name = "Opera"),
                (match = /Opera[\/| ]([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] })),
                (match = /Version\/([0-9.]*)/.exec(l)) &&
                  (parseFloat(match[1]) >= 10
                    ? (this.browser.version = new c({ value: match[1] }))
                    : (this.browser.version = null)),
                this.browser.version &&
                  l.match("Edition Labs") &&
                  ((this.browser.version.type = "alpha"),
                  (this.browser.channel = "Labs")),
                this.browser.version &&
                  l.match("Edition Next") &&
                  ((this.browser.version.type = "alpha"),
                  (this.browser.channel = "Next")),
                l.match("Opera Tablet") &&
                  ((this.browser.name = "Opera Mobile"),
                  (this.device.type = "tablet")),
                l.match("Opera Mobi") &&
                  ((this.browser.name = "Opera Mobile"),
                  (this.device.type = "mobile")),
                (match = /Opera Mini;/.exec(l)) &&
                  ((this.browser.name = "Opera Mini"),
                  (this.browser.version = null),
                  (this.browser.mode = "proxy"),
                  (this.device.type = "mobile")),
                (match = /Opera Mini\/(?:att\/)?([0-9.]*)/.exec(l)) &&
                  ((this.browser.name = "Opera Mini"),
                  (this.browser.version = new c({
                    value: match[1],
                    details: -1,
                  })),
                  (this.browser.mode = "proxy"),
                  (this.device.type = "mobile")),
                "Opera" === this.browser.name &&
                  "mobile" === this.device.type &&
                  ((this.browser.name = "Opera Mobile"),
                  l.match(/BER/) &&
                    ((this.browser.name = "Opera Mini"),
                    (this.browser.version = null))),
                l.match("InettvBrowser") && (this.device.type = "television"),
                (l.match("Opera TV") || l.match("Opera-TV")) &&
                  ((this.browser.name = "Opera"),
                  (this.device.type = "television")),
                l.match("Linux zbov") &&
                  ((this.browser.name = "Opera Mobile"),
                  (this.browser.mode = "desktop"),
                  (this.device.type = "mobile"),
                  (this.os.name = null),
                  (this.os.version = null)),
                l.match("Linux zvav") &&
                  ((this.browser.name = "Opera Mini"),
                  (this.browser.version = null),
                  (this.browser.mode = "desktop"),
                  (this.device.type = "mobile"),
                  (this.os.name = null),
                  (this.os.version = null))),
              l.match("Firefox") &&
                ((this.browser.stock = !1),
                (this.browser.name = "Firefox"),
                (match = /Firefox\/([0-9ab.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] })),
                "alpha" === this.browser.version.type &&
                  (this.browser.channel = "Aurora"),
                "beta" === this.browser.version.type &&
                  (this.browser.channel = "Beta"),
                l.match("Fennec") && (this.device.type = "mobile"),
                l.match("Mobile; rv") && (this.device.type = "mobile"),
                l.match("Tablet; rv") && (this.device.type = "tablet"),
                ("mobile" !== this.device.type &&
                  "tablet" !== this.device.type) ||
                  (this.browser.name = "Firefox Mobile")),
              l.match("Namoroka") &&
                ((this.browser.stock = !1),
                (this.browser.name = "Firefox"),
                (match = /Namoroka\/([0-9ab.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] })),
                (this.browser.channel = "Namoroka")),
              l.match("Shiretoko") &&
                ((this.browser.stock = !1),
                (this.browser.name = "Firefox"),
                (match = /Shiretoko\/([0-9ab.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] })),
                (this.browser.channel = "Shiretoko")),
              l.match("Minefield") &&
                ((this.browser.stock = !1),
                (this.browser.name = "Firefox"),
                (match = /Minefield\/([0-9ab.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] })),
                (this.browser.channel = "Minefield")),
              l.match("Firebird") &&
                ((this.browser.stock = !1),
                (this.browser.name = "Firebird"),
                (match = /Firebird\/([0-9ab.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match("SeaMonkey") &&
                ((this.browser.stock = !1),
                (this.browser.name = "SeaMonkey"),
                (match = /SeaMonkey\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match("Netscape") &&
                ((this.browser.stock = !1),
                (this.browser.name = "Netscape"),
                (match = /Netscape[0-9]?\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match("[k|K]onqueror/") &&
                ((this.browser.name = "Konqueror"),
                (match = /[k|K]onqueror\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              (match = /(?:Chrome|CrMo|CriOS)\/([0-9.]*)/.exec(l)))
            )
              if (
                ((this.browser.stock = !1),
                (this.browser.name = "Chrome"),
                (this.browser.version = new c({ value: match[1] })),
                "Android" === this.os.name)
              )
                switch (match[1].split(".", 3).join(".")) {
                  case "16.0.912":
                    this.browser.channel = "Beta";
                    break;
                  case "18.0.1025":
                    this.browser.version.details = 1;
                    break;
                  default:
                    this.browser.channel = "Nightly";
                }
              else
                switch (match[1].split(".", 3).join(".")) {
                  case "0.2.149":
                  case "0.3.154":
                  case "0.4.154":
                  case "1.0.154":
                  case "2.0.172":
                  case "3.0.195":
                  case "4.0.249":
                  case "4.1.249":
                  case "5.0.375":
                  case "6.0.472":
                  case "7.0.517":
                  case "8.0.552":
                  case "9.0.597":
                  case "10.0.648":
                  case "11.0.696":
                  case "12.0.742":
                  case "13.0.782":
                  case "14.0.835":
                  case "15.0.874":
                  case "16.0.912":
                  case "17.0.963":
                  case "18.0.1025":
                  case "19.0.1084":
                  case "20.0.1132":
                  case "21.0.1180":
                    0 === this.browser.version.minor
                      ? (this.browser.version.details = 1)
                      : (this.browser.version.details = 2);
                    break;
                  default:
                    this.browser.channel = "Nightly";
                }
            if (
              (l.match("chromeframe") &&
                ((this.browser.stock = !1),
                (this.browser.name = "Chrome Frame"),
                (match = /chromeframe\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match("Chromium") &&
                ((this.browser.stock = !1),
                (this.browser.channel = ""),
                (this.browser.name = "Chromium"),
                (match = /Chromium\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match("BrowserNG") &&
                ((this.browser.name = "Nokia Browser"),
                (match = /BrowserNG\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({
                    value: match[1],
                    details: 3,
                    builds: !1,
                  }))),
              l.match("NokiaBrowser") &&
                ((this.browser.name = "Nokia Browser"),
                (match = /NokiaBrowser\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({
                    value: match[1],
                    details: 3,
                  }))),
              l.match("Maemo[ |_]Browser") &&
                ((this.browser.name = "MicroB"),
                (match = /Maemo[ |_]Browser[ |_]([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({
                    value: match[1],
                    details: 3,
                  }))),
              l.match("NetFront") &&
                ((this.browser.name = "NetFront"),
                (this.device.type = "mobile"),
                (match = /NetFront\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] })),
                l.match("InettvBrowser") && (this.device.type = "television")),
              l.match("Silk") &&
                l.match("Silk-Accelerated") &&
                ((this.browser.name = "Silk"),
                (match = /Silk\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({
                    value: match[1],
                    details: 2,
                  })),
                (this.device.manufacturer = "Amazon"),
                (this.device.model = "Kindle Fire"),
                (this.device.type = "tablet"),
                (this.device.identified = !0),
                "Android" !== this.os.name &&
                  ((this.os.name = "Android"), (this.os.version = null))),
              l.match("Dolfin") &&
                ((this.browser.name = "Dolfin"),
                (match = /Dolfin\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match("Iris") &&
                ((this.browser.name = "Iris"),
                (this.device.type = "mobile"),
                (this.device.model = null),
                (this.device.manufacturer = null),
                (this.os.name = "Windows Mobile"),
                (this.os.version = null),
                (match = /Iris\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] })),
                (match = / WM([0-9]) /.exec(l))
                  ? (this.os.version = new c({ value: match[1] + ".0" }))
                  : (this.browser.mode = "desktop")),
              l.match("Jasmine") &&
                ((this.browser.name = "Jasmine"),
                (match = /Jasmine\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match("Boxee") &&
                ((this.browser.name = "Boxee"),
                (this.device.type = "television"),
                (match = /Boxee\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              l.match("Espial") &&
                ((this.browser.name = "Espial"),
                (this.os.name = ""),
                (this.os.version = null),
                "television" !== this.device.type &&
                  ((this.device.type = "television"),
                  (this.device.model = null),
                  (this.device.manufacturer = null)),
                (match = /Espial\/([0-9.]*)/.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] }))),
              (match = /ANTGalio\/([0-9.]*)/.exec(l)) &&
                ((this.browser.name = "ANT Galio"),
                (this.browser.version = new c({ value: match[1], details: 3 })),
                (this.device.type = "television")),
              (match = /NX\/([0-9.]*)/.exec(l)) &&
                ((this.browser.name = "NetFront NX"),
                (this.browser.version = new c({ value: match[1], details: 2 })),
                (match = /DTV/i.exec(l))
                  ? (this.device.type = "television")
                  : (match = /mobile/i.exec(l))
                    ? (this.device.type = "mobile")
                    : (this.device.type = "desktop"),
                (this.os.name = null),
                (this.os.version = null)),
              l.match(/Obigo/i) &&
                ((this.browser.name = "Obigo"),
                (match = /Obigo\/([0-9.]*)/i.exec(l)) &&
                  (this.browser.version = new c({ value: match[1] })),
                (match = /Obigo\/([A-Z])([0-9.]*)/i.exec(l)) &&
                  ((this.browser.name = "Obigo " + match[1]),
                  (this.browser.version = new c({ value: match[2] }))),
                (match = /Obigo-([A-Z])([0-9.]*)\//i.exec(l)) &&
                  ((this.browser.name = "Obigo " + match[1]),
                  (this.browser.version = new c({ value: match[2] })))),
              l.match("UCWEB") &&
                ((this.browser.stock = !1),
                (this.browser.name = "UC Browser"),
                (match = /UCWEB([0-9]*[.][0-9]*)/.exec(l)) &&
                  (this.browser.version = new c({
                    value: match[1],
                    details: 3,
                  })),
                "Linux" === this.os.name && (this.os.name = ""),
                (this.device.type = "mobile"),
                (match = /^IUC \(U;\s?iOS ([0-9\.]+);/.exec(l)) &&
                  ((this.os.name = "iOS"),
                  (this.os.version = new c({ value: match[1] }))),
                (match =
                  /^JUC \(Linux; U; ([0-9\.]+)[^;]*; [^;]+; ([^;]*[^\s])\s*; [0-9]+\*[0-9]+\)/.exec(
                    l,
                  ))))
            ) {
              m = u(match[2]);
              ((this.os.name = "Android"),
                (this.os.version = new c({ value: match[1] })),
                void 0 !== n[m] &&
                  ((this.device.manufacturer = n[m][0]),
                  (this.device.model = n[m][1]),
                  void 0 !== n[m][2] && (this.device.type = n[m][2]),
                  (this.device.identified = !0)));
            }
            (l.match(/\) UC /) &&
              ((this.browser.stock = !1), (this.browser.name = "UC Browser")),
            (match = /UCBrowser\/([0-9.]*)/.exec(l)) &&
              ((this.browser.stock = !1),
              (this.browser.name = "UC Browser"),
              (this.browser.version = new c({ value: match[1], details: 2 }))),
            (match = /Ninesky(?:-android-mobile(?:-cn)?)?\/([0-9.]*)/.exec(
              l,
            )) &&
              ((this.browser.name = "NineSky"),
              (this.browser.version = new c({ value: match[1] })),
              "Android" !== this.os.name &&
                ((this.os.name = "Android"),
                (this.os.version = null),
                (this.device.manufacturer = null),
                (this.device.model = null))),
            (match = /Skyfire\/([0-9.]*)/.exec(l)) &&
              ((this.browser.name = "Skyfire"),
              (this.browser.version = new c({ value: match[1] })),
              (this.device.type = "mobile"),
              (this.os.name = "Android"),
              (this.os.version = null)),
            (match = /DolphinHDCN\/([0-9.]*)/.exec(l)) &&
              ((this.browser.name = "Dolphin"),
              (this.browser.version = new c({ value: match[1] })),
              (this.device.type = "mobile"),
              "Android" !== this.os.name &&
                ((this.os.name = "Android"), (this.os.version = null))),
            (match = /Dolphin\/INT/.exec(l)) &&
              ((this.browser.name = "Dolphin"), (this.device.type = "mobile")),
            (match = /(M?QQBrowser)\/([0-9.]*)/.exec(l))) &&
              ((this.browser.name = "QQ Browser"),
              (b = match[2]).match(/^[0-9][0-9]$/) && (b = b[0] + "." + b[1]),
              (this.browser.version = new c({ value: b, details: 2 })),
              (this.browser.channel = ""),
              this.os.name ||
                "QQBrowser" !== match[1] ||
                (this.os.name = "Windows"));
            (match = /(iBrowser)\/([0-9.]*)/.exec(l)) &&
              ((this.browser.name = "iBrowser"),
              (b = match[2]).match(/[0-9][0-9]/) && (b = b[0] + "." + b[1]),
              (this.browser.version = new c({ value: b, details: 2 })),
              (this.browser.channel = ""));
            ((match = /Puffin\/([0-9.]*)/.exec(l)) &&
              ((this.browser.name = "Puffin"),
              (this.browser.version = new c({ value: match[1], details: 2 })),
              (this.device.type = "mobile"),
              "Linux" === this.os.name &&
                ((this.os.name = null), (this.os.version = null))),
              l.match("360EE") &&
                ((this.browser.stock = !1),
                (this.browser.name = "360 Extreme Explorer"),
                (this.browser.version = null)),
              (match = /Midori\/([0-9.]*)/.exec(l)) &&
                ((this.browser.name = "Midori"),
                (this.browser.version = new c({ value: match[1] })),
                "Linux" !== this.os.name &&
                  ((this.os.name = "Linux"), (this.os.version = null)),
                (this.device.manufacturer = null),
                (this.device.model = null),
                (this.device.type = "desktop")));
            for (
              var g = [
                  { name: "AdobeAIR", regexp: /AdobeAIR\/([0-9.]*)/ },
                  { name: "Awesomium", regexp: /Awesomium\/([0-9.]*)/ },
                  { name: "Canvace", regexp: /Canvace Standalone\/([0-9.]*)/ },
                  { name: "Ekioh", regexp: /Ekioh\/([0-9.]*)/ },
                  { name: "JavaFX", regexp: /JavaFX\/([0-9.]*)/ },
                  { name: "GFXe", regexp: /GFXe\/([0-9.]*)/ },
                  { name: "LuaKit", regexp: /luakit/ },
                  { name: "Titanium", regexp: /Titanium\/([0-9.]*)/ },
                  { name: "OpenWebKitSharp", regexp: /OpenWebKitSharp/ },
                  { name: "Prism", regexp: /Prism\/([0-9.]*)/ },
                  { name: "Qt", regexp: /Qt\/([0-9.]*)/ },
                  { name: "QtEmbedded", regexp: /QtEmbedded/ },
                  { name: "QtEmbedded", regexp: /QtEmbedded.*Qt\/([0-9.]*)/ },
                  { name: "RhoSimulator", regexp: /RhoSimulator/ },
                  { name: "UWebKit", regexp: /UWebKit\/([0-9.]*)/ },
                  { name: "PhantomJS", regexp: /PhantomJS\/([0-9.]*)/ },
                  { name: "Google Web Preview", regexp: /Google Web Preview/ },
                  { name: "Google Earth", regexp: /Google Earth\/([0-9.]*)/ },
                  { name: "EA Origin", regexp: /Origin\/([0-9.]*)/ },
                  { name: "SecondLife", regexp: /SecondLife\/([0-9.]*)/ },
                  { name: "Valve Steam", regexp: /Valve Steam/ },
                  { name: "Songbird", regexp: /Songbird\/([0-9.]*)/ },
                  { name: "Thunderbird", regexp: /Thunderbird\/([0-9.]*)/ },
                  { name: "Abrowser", regexp: /Abrowser\/([0-9.]*)/ },
                  { name: "arora", regexp: /[Aa]rora\/([0-9.]*)/ },
                  {
                    name: "Baidu Browser",
                    regexp: /M?BaiduBrowser\/([0-9.]*)/i,
                  },
                  { name: "Camino", regexp: /Camino\/([0-9.]*)/ },
                  { name: "Canure", regexp: /Canure\/([0-9.]*)/, details: 3 },
                  { name: "CometBird", regexp: /CometBird\/([0-9.]*)/ },
                  {
                    name: "Comodo Dragon",
                    regexp: /Comodo_Dragon\/([0-9.]*)/,
                    details: 2,
                  },
                  { name: "Conkeror", regexp: /[Cc]onkeror\/([0-9.]*)/ },
                  {
                    name: "CoolNovo",
                    regexp: /(?:CoolNovo|CoolNovoChromePlus)\/([0-9.]*)/,
                    details: 3,
                  },
                  {
                    name: "ChromePlus",
                    regexp: /ChromePlus(?:\/([0-9.]*))?$/,
                    details: 3,
                  },
                  {
                    name: "Daedalus",
                    regexp: /Daedalus ([0-9.]*)/,
                    details: 2,
                  },
                  { name: "Demobrowser", regexp: /demobrowser\/([0-9.]*)/ },
                  { name: "Dooble", regexp: /Dooble(?:\/([0-9.]*))?/ },
                  { name: "DWB", regexp: /dwb(?:-hg)?(?:\/([0-9.]*))?/ },
                  { name: "Epiphany", regexp: /Epiphany\/([0-9.]*)/ },
                  { name: "FireWeb", regexp: /FireWeb\/([0-9.]*)/ },
                  { name: "Flock", regexp: /Flock\/([0-9.]*)/, details: 3 },
                  { name: "Galeon", regexp: /Galeon\/([0-9.]*)/, details: 3 },
                  { name: "Helium", regexp: /HeliumMobileBrowser\/([0-9.]*)/ },
                  { name: "iCab", regexp: /iCab\/([0-9.]*)/ },
                  { name: "Iceape", regexp: /Iceape\/([0-9.]*)/ },
                  { name: "IceCat", regexp: /IceCat ([0-9.]*)/ },
                  { name: "Iceweasel", regexp: /Iceweasel\/([0-9.]*)/ },
                  {
                    name: "InternetSurfboard",
                    regexp: /InternetSurfboard\/([0-9.]*)/,
                  },
                  { name: "Iron", regexp: /Iron\/([0-9.]*)/, details: 2 },
                  { name: "Isis", regexp: /BrowserServer/ },
                  { name: "Jumanji", regexp: /jumanji/ },
                  { name: "Kazehakase", regexp: /Kazehakase\/([0-9.]*)/ },
                  { name: "KChrome", regexp: /KChrome\/([0-9.]*)/, details: 3 },
                  { name: "K-Meleon", regexp: /K-Meleon\/([0-9.]*)/ },
                  {
                    name: "Leechcraft",
                    regexp: /Leechcraft(?:\/([0-9.]*))?/,
                    details: 2,
                  },
                  { name: "Lightning", regexp: /Lightning\/([0-9.]*)/ },
                  {
                    name: "Lunascape",
                    regexp: /Lunascape[\/| ]([0-9.]*)/,
                    details: 3,
                  },
                  {
                    name: "iLunascape",
                    regexp: /iLunascape\/([0-9.]*)/,
                    details: 3,
                  },
                  {
                    name: "Maxthon",
                    regexp: /Maxthon[\/ ]([0-9.]*)/,
                    details: 3,
                  },
                  { name: "MiniBrowser", regexp: /MiniBr?owserM\/([0-9.]*)/ },
                  {
                    name: "MiniBrowser",
                    regexp: /MiniBrowserMobile\/([0-9.]*)/,
                  },
                  { name: "MixShark", regexp: /MixShark\/([0-9.]*)/ },
                  {
                    name: "Motorola WebKit",
                    regexp: /MotorolaWebKit\/([0-9.]*)/,
                    details: 3,
                  },
                  {
                    name: "NetFront LifeBrowser",
                    regexp: /NetFrontLifeBrowser\/([0-9.]*)/,
                  },
                  {
                    name: "Netscape Navigator",
                    regexp: /Navigator\/([0-9.]*)/,
                    details: 3,
                  },
                  { name: "Odyssey", regexp: /OWB\/([0-9.]*)/ },
                  { name: "OmniWeb", regexp: /OmniWeb/ },
                  { name: "Orca", regexp: /Orca\/([0-9.]*)/ },
                  { name: "Origyn", regexp: /Origyn Web Browser/ },
                  { name: "Palemoon", regexp: /Pale[mM]oon\/([0-9.]*)/ },
                  { name: "Phantom", regexp: /Phantom\/V([0-9.]*)/ },
                  {
                    name: "Polaris",
                    regexp: /Polaris\/v?([0-9.]*)/i,
                    details: 2,
                  },
                  { name: "QtCreator", regexp: /QtCreator\/([0-9.]*)/ },
                  { name: "QtQmlViewer", regexp: /QtQmlViewer/ },
                  { name: "QtTestBrowser", regexp: /QtTestBrowser\/([0-9.]*)/ },
                  {
                    name: "QtWeb",
                    regexp: /QtWeb Internet Browser\/([0-9.]*)/,
                  },
                  { name: "QupZilla", regexp: /QupZilla\/([0-9.]*)/ },
                  { name: "Roccat", regexp: /Roccat\/([0-9]\.[0-9.]*)/ },
                  { name: "Raven for Mac", regexp: /Raven for Mac\/([0-9.]*)/ },
                  { name: "rekonq", regexp: /rekonq/ },
                  {
                    name: "RockMelt",
                    regexp: /RockMelt\/([0-9.]*)/,
                    details: 2,
                  },
                  {
                    name: "Sleipnir",
                    regexp: /Sleipnir\/([0-9.]*)/,
                    details: 3,
                  },
                  { name: "SMBrowser", regexp: /SMBrowser/ },
                  { name: "Sogou Explorer", regexp: /SE 2.X MetaSr/ },
                  {
                    name: "Snowshoe",
                    regexp: /Snowshoe\/([0-9.]*)/,
                    details: 2,
                  },
                  {
                    name: "Sputnik",
                    regexp: /Sputnik\/([0-9.]*)/i,
                    details: 3,
                  },
                  { name: "Stainless", regexp: /Stainless\/([0-9.]*)/ },
                  { name: "SunChrome", regexp: /SunChrome\/([0-9.]*)/ },
                  { name: "Surf", regexp: /Surf\/([0-9.]*)/ },
                  {
                    name: "TaoBrowser",
                    regexp: /TaoBrowser\/([0-9.]*)/,
                    details: 2,
                  },
                  {
                    name: "TaomeeBrowser",
                    regexp: /TaomeeBrowser\/([0-9.]*)/,
                    details: 2,
                  },
                  { name: "TazWeb", regexp: /TazWeb/ },
                  { name: "Viera", regexp: /Viera\/([0-9.]*)/ },
                  {
                    name: "Villanova",
                    regexp: /Villanova\/([0-9.]*)/,
                    details: 3,
                  },
                  {
                    name: "Wavelink Velocity",
                    regexp: /Wavelink Velocity Browser\/([0-9.]*)/,
                    details: 2,
                  },
                  { name: "WebPositive", regexp: /WebPositive/ },
                  { name: "WebRender", regexp: /WebRender/ },
                  { name: "Wyzo", regexp: /Wyzo\/([0-9.]*)/, details: 3 },
                  { name: "Zetakey", regexp: /Zetakey Webkit\/([0-9.]*)/ },
                  { name: "Zetakey", regexp: /Zetakey\/([0-9.]*)/ },
                ],
                y = 0;
              y < g.length;
              y++
            )
              (match = g[y].regexp.exec(l)) &&
                ((this.browser.name = g[y].name),
                (this.browser.channel = ""),
                (this.browser.stock = !1),
                match[1]
                  ? (this.browser.version = new c({
                      value: match[1],
                      details: g[y].details || null,
                    }))
                  : (this.browser.version = null));
            if (
              ((match = /WebKit\/([0-9.]*)/i.exec(l)) &&
                ((this.engine.name = "Webkit"),
                (this.engine.version = new c({ value: match[1] }))),
              (match = /Browser\/AppleWebKit([0-9.]*)/i.exec(l)) &&
                ((this.engine.name = "Webkit"),
                (this.engine.version = new c({ value: match[1] }))),
              (match = /KHTML\/([0-9.]*)/.exec(l)) &&
                ((this.engine.name = "KHTML"),
                (this.engine.version = new c({ value: match[1] }))),
              /Gecko/.exec(l) &&
                !/like Gecko/i.exec(l) &&
                ((this.engine.name = "Gecko"),
                (match = /; rv:([^\)]+)\)/.exec(l)) &&
                  (this.engine.version = new c({ value: match[1] }))),
              (match = /Presto\/([0-9.]*)/.exec(l)) &&
                ((this.engine.name = "Presto"),
                (this.engine.version = new c({ value: match[1] }))),
              (match = /Trident\/([0-9.]*)/.exec(l)) &&
                ((this.engine.name = "Trident"),
                (this.engine.version = new c({ value: match[1] })),
                "Internet Explorer" === this.browser.name &&
                  (6 === h(this.engine.version) &&
                    parseFloat(this.browser.version) < 10 &&
                    ((this.browser.version = new c({ value: "10.0" })),
                    (this.browser.mode = "compat")),
                  5 === h(this.engine.version) &&
                    parseFloat(this.browser.version) < 9 &&
                    ((this.browser.version = new c({ value: "9.0" })),
                    (this.browser.mode = "compat")),
                  4 === h(this.engine.version) &&
                    parseFloat(this.browser.version) < 8 &&
                    ((this.browser.version = new c({ value: "8.0" })),
                    (this.browser.mode = "compat"))),
                "Windows Phone" === this.os.name &&
                  5 === h(this.engine.version) &&
                  parseFloat(this.os.version) < 7.5 &&
                  (this.os.version = new c({ value: "7.5" }))),
              "Android" === this.os.name &&
                this.browser.stock &&
                (this.browser.hidden = !0),
              "iOS" === this.os.name &&
                "Opera Mini" === this.browser.name &&
                (this.os.version = null),
              "Midori" === this.browser.name &&
                "Webkit" !== this.engine.name &&
                ((this.engine.name = "Webkit"), (this.engine.version = null)),
              "television" === this.device.type &&
                "Opera" === this.browser.name)
            ) {
              switch (((this.browser.name = "Opera Devices"), !0)) {
                case this.engine.version.is("2.10"):
                  this.browser.version = new c({ value: 3.2 });
                  break;
                case this.engine.version.is("2.9"):
                  this.browser.version = new c({ value: 3.1 });
                  break;
                case this.engine.version.is("2.8"):
                  this.browser.version = new c({ value: 3 });
                  break;
                case this.engine.version.is("2.7"):
                  this.browser.version = new c({ value: 2.9 });
                  break;
                case this.engine.version.is("2.6"):
                  this.browser.version = new c({ value: 2.8 });
                  break;
                case this.engine.version.is("2.4"):
                  this.browser.version = new c({ value: 10.3 });
                  break;
                case this.engine.version.is("2.3"):
                  this.browser.version = new c({ value: 10 });
                  break;
                case this.engine.version.is("2.2"):
                  this.browser.version = new c({ value: 9.7 });
                  break;
                case this.engine.version.is("2.1"):
                  this.browser.version = new c({ value: 9.6 });
                  break;
                default:
                  this.browser.version = null;
              }
              ((this.os.name = null), (this.os.version = null));
            }
            if (this.options.detectCamouflage) {
              if (
                (match =
                  /Mac OS X 10_6_3; ([^;]+); [a-z]{2}-(?:[a-z]{2})?\)/.exec(l))
              ) {
                ((this.browser.name = ""),
                  (this.browser.version = null),
                  (this.browser.mode = "desktop"),
                  (this.os.name = "Android"),
                  (this.os.version = null),
                  (this.engine.name = "Webkit"),
                  (this.engine.version = null),
                  (this.device.model = match[1]),
                  (this.device.type = "mobile"));
                m = u(this.device.model);
                (void 0 !== n[m] &&
                  ((this.device.manufacturer = n[m][0]),
                  (this.device.model = n[m][1]),
                  void 0 !== n[m][2] && (this.device.type = n[m][2]),
                  (this.device.identified = !0)),
                  this.features.push("foundDevice"));
              }
              if (
                (match = /Linux Ventana; [a-z]{2}-[a-z]{2}; (.+) Build/.exec(l))
              ) {
                ((this.browser.name = ""),
                  (this.browser.version = null),
                  (this.browser.mode = "desktop"),
                  (this.os.name = "Android"),
                  (this.os.version = null),
                  (this.engine.name = "Webkit"),
                  (this.engine.version = null),
                  (this.device.model = match[1]),
                  (this.device.type = "mobile"));
                m = u(this.device.model);
                (void 0 !== n[m] &&
                  ((this.device.manufacturer = n[m][0]),
                  (this.device.model = n[m][1]),
                  void 0 !== n[m][2] && (this.device.type = n[m][2]),
                  (this.device.identified = !0)),
                  this.features.push("foundDevice"));
              }
              ("Safari" === this.browser.name &&
                ("iOS" !== this.os.name &&
                  /AppleWebKit\/([0-9]+.[0-9]+)/i.exec(l)[1] !==
                    /Safari\/([0-9]+.[0-9]+)/i.exec(l)[1] &&
                  (this.features.push("safariMismatch"),
                  (this.camouflage = !0)),
                "iOS" !== this.os.name ||
                  l.match(/^Mozilla/) ||
                  (this.features.push("noMozillaPrefix"),
                  (this.camouflage = !0)),
                /Version\/[0-9\.]+/.exec(l) ||
                  (this.features.push("noVersion"), (this.camouflage = !0))),
                "Chrome" === this.browser.name &&
                  (/(?:Chrome|CrMo|CriOS)\/([0-9]{1,2}\.[0-9]\.[0-9]{3,4}\.[0-9]+)/.exec(
                    l,
                  ) ||
                    (this.features.push("wrongVersion"),
                    (this.camouflage = !0))),
                this.options.useFeatures &&
                  (window.ActiveXObject &&
                    (this.features.push("trident"),
                    void 0 !== this.engine.name &&
                      "Trident" !== this.engine.name &&
                      (this.camouflage =
                        void 0 === this.browser.name ||
                        "Maxthon" !== this.browser.name)),
                  window.opera &&
                    (this.features.push("presto"),
                    void 0 !== this.engine.name &&
                      "Presto" !== this.engine.name &&
                      (this.camouflage = !0),
                    "Internet Explorer" === this.browser.name &&
                      (this.camouflage = !0)),
                  ("getBoxObjectFor" in document ||
                    "mozInnerScreenX" in window) &&
                    (this.features.push("gecko"),
                    void 0 !== this.engine.name &&
                      "Gecko" !== this.engine.name &&
                      (this.camouflage = !0),
                    "Internet Explorer" === this.browser.name &&
                      (this.camouflage = !0)),
                  ("WebKitCSSMatrix" in window ||
                    "WebKitPoint" in window ||
                    "webkitStorageInfo" in window ||
                    "webkitURL" in window) &&
                    (this.features.push("webkit"),
                    void 0 !== this.engine.name &&
                      "Webkit" !== this.engine.name &&
                      (this.camouflage = !0),
                    "Internet Explorer" === this.browser.name &&
                      (this.camouflage = !0)),
                  "Webkit" === this.engine.name &&
                    -1 === {}.toString.toString().indexOf("\n") &&
                    (this.features.push("v8"),
                    null !== this.browser &&
                      "Safari" === this.browser.name &&
                      (this.camouflage = !0)),
                  "iPad" === this.device.model &&
                    0 !== screen.width &&
                    0 !== screen.height &&
                    768 !== screen.width &&
                    1024 !== screen.height &&
                    1024 !== screen.width &&
                    768 !== screen.height &&
                    (this.features.push("sizeMismatch"),
                    (this.camouflage = !0)),
                  ("iPhone" !== this.device.model &&
                    "iPod" !== this.device.model) ||
                    (0 !== screen.width &&
                      0 !== screen.height &&
                      320 !== screen.width &&
                      480 !== screen.height &&
                      480 !== screen.width &&
                      320 !== screen.height &&
                      (this.features.push("sizeMismatch"),
                      (this.camouflage = !0))),
                  "iOS" === this.os.name &&
                    this.os.version &&
                    (this.os.version.isOlder("4.0") &&
                      "sandbox" in document.createElement("iframe") &&
                      (this.features.push("foundSandbox"),
                      (this.camouflage = !0)),
                    this.os.version.isOlder("4.2") &&
                      "WebSocket" in window &&
                      (this.features.push("foundSockets"),
                      (this.camouflage = !0)),
                    this.os.version.isOlder("5.0") &&
                      window.Worker &&
                      (this.features.push("foundWorker"),
                      (this.camouflage = !0)),
                    this.os.version.isNewer("2.1") &&
                      !window.applicationCache &&
                      (this.features.push("noAppCache"),
                      (this.camouflage = !0))),
                  "iOS" !== this.os.name &&
                    "Safari" === this.browser.name &&
                    this.browser.version &&
                    (this.browser.version.isOlder("4.0") &&
                      window.applicationCache &&
                      (this.features.push("foundAppCache"),
                      (this.camouflage = !0)),
                    this.browser.version.isOlder("4.1") &&
                      window.history &&
                      history.pushState &&
                      (this.features.push("foundHistory"),
                      (this.camouflage = !0)),
                    this.browser.version.isOlder("5.1") &&
                      document.documentElement.webkitRequestFullScreen &&
                      (this.features.push("foundFullscreen"),
                      (this.camouflage = !0)),
                    this.browser.version.isOlder("5.2") &&
                      "FileReader" in window &&
                      (this.features.push("foundFileReader"),
                      (this.camouflage = !0)))));
            }
          },
        }),
        l
      );
    })();
  },
  function (e, t, i) {
    "use strict";
    i.r(t);
    (i(54), i(69), i(70), i(72), i(73), i(75), i(90), i(92), i(98));
    var a,
      r,
      o = i(29),
      n = i.n(o),
      s = i(2),
      c = i.n(s),
      l = (i(103), i(7)),
      u = i.n(l),
      h = i(21),
      d = i.n(h),
      m = i(51),
      p = i.n(m),
      v = i(52),
      f = i.n(v),
      S = Object.defineProperty;
    function T(e) {
      return Object.keys(a).find((t) => e === a[t]);
    }
    (((r = a || (a = {}))[(r.Trace = 0)] = "Trace"),
      (r[(r.Debug = 1)] = "Debug"),
      (r[(r.Info = 2)] = "Info"),
      (r[(r.Warn = 3)] = "Warn"),
      (r[(r.Error = 4)] = "Error"),
      (r[(r.Critical = 5)] = "Critical"),
      (r[(r.None = 6)] = "None"),
      ((e, t) => S(e, "name", { value: t, configurable: !0 }))(
        T,
        "getLogLevelName",
      ));
    var b = Object.defineProperty,
      g = Object.getOwnPropertySymbols,
      y = Object.prototype.hasOwnProperty,
      C = Object.prototype.propertyIsEnumerable,
      w = (e, t, i) =>
        t in e
          ? b(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: i,
            })
          : (e[t] = i),
      G = (e, t) => {
        for (var i in t || (t = {})) y.call(t, i) && w(e, i, t[i]);
        if (g) for (var i of g(t)) C.call(t, i) && w(e, i, t[i]);
        return e;
      },
      H = (e, t, i) => (w(e, "symbol" != typeof t ? t + "" : t, i), i),
      x = Object.defineProperty;
    class M {
      constructor(e) {
        (H(this, "_topic"),
          H(this, "_level", a.Debug),
          H(this, "_metadata", {}),
          H(this, "_context", {}),
          (this._topic = e.topic),
          e.level && (this._level = e.level),
          e.metadata && (this._metadata = e.metadata));
      }
      get topic() {
        return this._topic;
      }
      get level() {
        return this._level;
      }
      set level(e) {
        this._level = e;
      }
      get metadata() {
        return this._metadata;
      }
      get context() {
        return this._context;
      }
      log(e, t, i, a) {
        const r = this.createLogEntry(e, t || "", i, a);
        return (r && this.outputEntry(r), r);
      }
      logEntry(e) {
        return (
          e &&
            ((e.context = G(G({}, this.context), e.context)),
            this.outputEntry(e)),
          e
        );
      }
      debug(e, t) {
        this.log(a.Debug, e, t);
      }
      info(e, t) {
        this.log(a.Info, e, t);
      }
      warn(e, t) {
        this.log(a.Warn, e, t);
      }
      error(e, t, i) {
        let r,
          o,
          n = i;
        (e instanceof Error
          ? ((o = e), (r = `${e.name} ${e.message}`))
          : (r = e),
          t instanceof Error ? (o = t) : (n = t),
          this.log(a.Error, r, n, o));
      }
      critical(e, t) {
        this.log(a.Critical, e, t);
      }
      createLogEntry(e, t, i, r) {
        let o;
        switch (e) {
          case "debug":
          case a.Debug:
            o = a.Debug;
            break;
          case "info":
          case a.Info:
            o = a.Info;
            break;
          case "warn":
          case a.Warn:
            o = a.Warn;
            break;
          case "error":
          case a.Error:
            o = a.Error;
            break;
          case a.None:
            return null;
          case "critical":
          case a.Critical:
            o = a.Critical;
            break;
          default:
            throw new Error(`Unknown log level of ${e}.`);
        }
        if (o < this.level) return null;
        const n = {
          timestamp: Date.now(),
          topic: this.topic,
          level: o,
          context: G({}, this.context),
          message: t,
        };
        return (i && (n.data = G({}, i)), r && (n.error = r), n);
      }
    }
    ((e, t) => x(e, "name", { value: t, configurable: !0 }))(
      M,
      "AbstractLogger",
    );
    var A = Object.defineProperty,
      E = Object.defineProperties,
      O = Object.getOwnPropertyDescriptors,
      I = Object.getOwnPropertySymbols,
      L = Object.prototype.hasOwnProperty,
      P = Object.prototype.propertyIsEnumerable,
      D = (e, t, i) =>
        t in e
          ? A(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: i,
            })
          : (e[t] = i),
      N = (e, t) => {
        for (var i in t || (t = {})) L.call(t, i) && D(e, i, t[i]);
        if (I) for (var i of I(t)) P.call(t, i) && D(e, i, t[i]);
        return e;
      },
      X = (e, t) => E(e, O(t)),
      R = (e, t, i) => (D(e, "symbol" != typeof t ? t + "" : t, i), i),
      k = Object.defineProperty;
    class B extends M {
      constructor(e) {
        (super(e),
          R(this, "transports"),
          (this.transports = [...e.transports]),
          this.transports.forEach((e) => {
            e.metadata = this.metadata;
          }));
      }
      child(e) {
        return new B(
          X(
            N(
              { topic: this.topic, level: this.level, metadata: this.metadata },
              e,
            ),
            { transports: this.transports },
          ),
        );
      }
      outputEntry(e) {
        this.transports.forEach((t) => {
          t.outputEntry(e);
        });
      }
    }
    ((e, t) => k(e, "name", { value: t, configurable: !0 }))(
      B,
      "MultiTransportLogger",
    );
    var W = Object.defineProperty;
    function _(e) {
      return new B(e);
    }
    ((e, t) => W(e, "name", { value: t, configurable: !0 }))(_, "createLogger");
    var V = U;
    function U(e) {
      var t = this;
      if (
        (t instanceof U || (t = new U()),
        (t.tail = null),
        (t.head = null),
        (t.length = 0),
        e && "function" == typeof e.forEach)
      )
        e.forEach(function (e) {
          t.push(e);
        });
      else if (arguments.length > 0)
        for (var i = 0, a = arguments.length; i < a; i++) t.push(arguments[i]);
      return t;
    }
    function F(e, t, i) {
      var a = t === e.head ? new j(i, null, t, e) : new j(i, t, t.next, e);
      return (
        null === a.next && (e.tail = a),
        null === a.prev && (e.head = a),
        e.length++,
        a
      );
    }
    function Z(e, t) {
      ((e.tail = new j(t, e.tail, null, e)),
        e.head || (e.head = e.tail),
        e.length++);
    }
    function K(e, t) {
      ((e.head = new j(t, null, e.head, e)),
        e.tail || (e.tail = e.head),
        e.length++);
    }
    function j(e, t, i, a) {
      if (!(this instanceof j)) return new j(e, t, i, a);
      ((this.list = a),
        (this.value = e),
        t ? ((t.next = this), (this.prev = t)) : (this.prev = null),
        i ? ((i.prev = this), (this.next = i)) : (this.next = null));
    }
    ((U.Node = j),
      (U.create = U),
      (U.prototype.removeNode = function (e) {
        if (e.list !== this)
          throw new Error("removing node which does not belong to this list");
        var t = e.next,
          i = e.prev;
        return (
          t && (t.prev = i),
          i && (i.next = t),
          e === this.head && (this.head = t),
          e === this.tail && (this.tail = i),
          e.list.length--,
          (e.next = null),
          (e.prev = null),
          (e.list = null),
          t
        );
      }),
      (U.prototype.unshiftNode = function (e) {
        if (e !== this.head) {
          e.list && e.list.removeNode(e);
          var t = this.head;
          ((e.list = this),
            (e.next = t),
            t && (t.prev = e),
            (this.head = e),
            this.tail || (this.tail = e),
            this.length++);
        }
      }),
      (U.prototype.pushNode = function (e) {
        if (e !== this.tail) {
          e.list && e.list.removeNode(e);
          var t = this.tail;
          ((e.list = this),
            (e.prev = t),
            t && (t.next = e),
            (this.tail = e),
            this.head || (this.head = e),
            this.length++);
        }
      }),
      (U.prototype.push = function () {
        for (var e = 0, t = arguments.length; e < t; e++) Z(this, arguments[e]);
        return this.length;
      }),
      (U.prototype.unshift = function () {
        for (var e = 0, t = arguments.length; e < t; e++) K(this, arguments[e]);
        return this.length;
      }),
      (U.prototype.pop = function () {
        if (this.tail) {
          var e = this.tail.value;
          return (
            (this.tail = this.tail.prev),
            this.tail ? (this.tail.next = null) : (this.head = null),
            this.length--,
            e
          );
        }
      }),
      (U.prototype.shift = function () {
        if (this.head) {
          var e = this.head.value;
          return (
            (this.head = this.head.next),
            this.head ? (this.head.prev = null) : (this.tail = null),
            this.length--,
            e
          );
        }
      }),
      (U.prototype.forEach = function (e, t) {
        t = t || this;
        for (var i = this.head, a = 0; null !== i; a++)
          (e.call(t, i.value, a, this), (i = i.next));
      }),
      (U.prototype.forEachReverse = function (e, t) {
        t = t || this;
        for (var i = this.tail, a = this.length - 1; null !== i; a--)
          (e.call(t, i.value, a, this), (i = i.prev));
      }),
      (U.prototype.get = function (e) {
        for (var t = 0, i = this.head; null !== i && t < e; t++) i = i.next;
        if (t === e && null !== i) return i.value;
      }),
      (U.prototype.getReverse = function (e) {
        for (var t = 0, i = this.tail; null !== i && t < e; t++) i = i.prev;
        if (t === e && null !== i) return i.value;
      }),
      (U.prototype.map = function (e, t) {
        t = t || this;
        for (var i = new U(), a = this.head; null !== a; )
          (i.push(e.call(t, a.value, this)), (a = a.next));
        return i;
      }),
      (U.prototype.mapReverse = function (e, t) {
        t = t || this;
        for (var i = new U(), a = this.tail; null !== a; )
          (i.push(e.call(t, a.value, this)), (a = a.prev));
        return i;
      }),
      (U.prototype.reduce = function (e, t) {
        var i,
          a = this.head;
        if (arguments.length > 1) i = t;
        else {
          if (!this.head)
            throw new TypeError("Reduce of empty list with no initial value");
          ((a = this.head.next), (i = this.head.value));
        }
        for (var r = 0; null !== a; r++) ((i = e(i, a.value, r)), (a = a.next));
        return i;
      }),
      (U.prototype.reduceReverse = function (e, t) {
        var i,
          a = this.tail;
        if (arguments.length > 1) i = t;
        else {
          if (!this.tail)
            throw new TypeError("Reduce of empty list with no initial value");
          ((a = this.tail.prev), (i = this.tail.value));
        }
        for (var r = this.length - 1; null !== a; r--)
          ((i = e(i, a.value, r)), (a = a.prev));
        return i;
      }),
      (U.prototype.toArray = function () {
        for (
          var e = new Array(this.length), t = 0, i = this.head;
          null !== i;
          t++
        )
          ((e[t] = i.value), (i = i.next));
        return e;
      }),
      (U.prototype.toArrayReverse = function () {
        for (
          var e = new Array(this.length), t = 0, i = this.tail;
          null !== i;
          t++
        )
          ((e[t] = i.value), (i = i.prev));
        return e;
      }),
      (U.prototype.slice = function (e, t) {
        ((t = t || this.length) < 0 && (t += this.length),
          (e = e || 0) < 0 && (e += this.length));
        var i = new U();
        if (t < e || t < 0) return i;
        (e < 0 && (e = 0), t > this.length && (t = this.length));
        for (var a = 0, r = this.head; null !== r && a < e; a++) r = r.next;
        for (; null !== r && a < t; a++, r = r.next) i.push(r.value);
        return i;
      }),
      (U.prototype.sliceReverse = function (e, t) {
        ((t = t || this.length) < 0 && (t += this.length),
          (e = e || 0) < 0 && (e += this.length));
        var i = new U();
        if (t < e || t < 0) return i;
        (e < 0 && (e = 0), t > this.length && (t = this.length));
        for (var a = this.length, r = this.tail; null !== r && a > t; a--)
          r = r.prev;
        for (; null !== r && a > e; a--, r = r.prev) i.push(r.value);
        return i;
      }),
      (U.prototype.splice = function (e, t, ...i) {
        (e > this.length && (e = this.length - 1),
          e < 0 && (e = this.length + e));
        for (var a = 0, r = this.head; null !== r && a < e; a++) r = r.next;
        var o = [];
        for (a = 0; r && a < t; a++)
          (o.push(r.value), (r = this.removeNode(r)));
        (null === r && (r = this.tail),
          r !== this.head && r !== this.tail && (r = r.prev));
        for (a = 0; a < i.length; a++) r = F(this, r, i[a]);
        return o;
      }),
      (U.prototype.reverse = function () {
        for (var e = this.head, t = this.tail, i = e; null !== i; i = i.prev) {
          var a = i.prev;
          ((i.prev = i.next), (i.next = a));
        }
        return ((this.head = t), (this.tail = e), this);
      }));
    try {
      !(function (e) {
        e.prototype[Symbol.iterator] = function* () {
          for (let e = this.head; e; e = e.next) yield e.value;
        };
      })(U);
    } catch (e) {}
    const z = V,
      Y = Symbol("max"),
      Q = Symbol("length"),
      q = Symbol("lengthCalculator"),
      $ = Symbol("allowStale"),
      J = Symbol("maxAge"),
      ee = Symbol("dispose"),
      te = Symbol("noDisposeOnSet"),
      ie = Symbol("lruList"),
      ae = Symbol("cache"),
      re = Symbol("updateAgeOnGet"),
      oe = () => 1;
    const ne = (e, t, i) => {
        const a = e[ae].get(t);
        if (a) {
          const t = a.value;
          if (se(e, t)) {
            if ((le(e, a), !e[$])) return;
          } else
            i && (e[re] && (a.value.now = Date.now()), e[ie].unshiftNode(a));
          return t.value;
        }
      },
      se = (e, t) => {
        if (!t || (!t.maxAge && !e[J])) return !1;
        const i = Date.now() - t.now;
        return t.maxAge ? i > t.maxAge : e[J] && i > e[J];
      },
      ce = (e) => {
        if (e[Q] > e[Y])
          for (let t = e[ie].tail; e[Q] > e[Y] && null !== t; ) {
            const i = t.prev;
            (le(e, t), (t = i));
          }
      },
      le = (e, t) => {
        if (t) {
          const i = t.value;
          (e[ee] && e[ee](i.key, i.value),
            (e[Q] -= i.length),
            e[ae].delete(i.key),
            e[ie].removeNode(t));
        }
      };
    class ue {
      constructor(e, t, i, a, r) {
        ((this.key = e),
          (this.value = t),
          (this.length = i),
          (this.now = a),
          (this.maxAge = r || 0));
      }
    }
    const he = (e, t, i, a) => {
      let r = i.value;
      (se(e, r) && (le(e, i), e[$] || (r = void 0)),
        r && t.call(a, r.value, r.key, e));
    };
    var de = class {
        constructor(e) {
          if (
            ("number" == typeof e && (e = { max: e }),
            e || (e = {}),
            e.max && ("number" != typeof e.max || e.max < 0))
          )
            throw new TypeError("max must be a non-negative number");
          this[Y] = e.max || 1 / 0;
          const t = e.length || oe;
          if (
            ((this[q] = "function" != typeof t ? oe : t),
            (this[$] = e.stale || !1),
            e.maxAge && "number" != typeof e.maxAge)
          )
            throw new TypeError("maxAge must be a number");
          ((this[J] = e.maxAge || 0),
            (this[ee] = e.dispose),
            (this[te] = e.noDisposeOnSet || !1),
            (this[re] = e.updateAgeOnGet || !1),
            this.reset());
        }
        set max(e) {
          if ("number" != typeof e || e < 0)
            throw new TypeError("max must be a non-negative number");
          ((this[Y] = e || 1 / 0), ce(this));
        }
        get max() {
          return this[Y];
        }
        set allowStale(e) {
          this[$] = !!e;
        }
        get allowStale() {
          return this[$];
        }
        set maxAge(e) {
          if ("number" != typeof e)
            throw new TypeError("maxAge must be a non-negative number");
          ((this[J] = e), ce(this));
        }
        get maxAge() {
          return this[J];
        }
        set lengthCalculator(e) {
          ("function" != typeof e && (e = oe),
            e !== this[q] &&
              ((this[q] = e),
              (this[Q] = 0),
              this[ie].forEach((e) => {
                ((e.length = this[q](e.value, e.key)), (this[Q] += e.length));
              })),
            ce(this));
        }
        get lengthCalculator() {
          return this[q];
        }
        get length() {
          return this[Q];
        }
        get itemCount() {
          return this[ie].length;
        }
        rforEach(e, t) {
          t = t || this;
          for (let i = this[ie].tail; null !== i; ) {
            const a = i.prev;
            (he(this, e, i, t), (i = a));
          }
        }
        forEach(e, t) {
          t = t || this;
          for (let i = this[ie].head; null !== i; ) {
            const a = i.next;
            (he(this, e, i, t), (i = a));
          }
        }
        keys() {
          return this[ie].toArray().map((e) => e.key);
        }
        values() {
          return this[ie].toArray().map((e) => e.value);
        }
        reset() {
          (this[ee] &&
            this[ie] &&
            this[ie].length &&
            this[ie].forEach((e) => this[ee](e.key, e.value)),
            (this[ae] = new Map()),
            (this[ie] = new z()),
            (this[Q] = 0));
        }
        dump() {
          return this[ie]
            .map(
              (e) =>
                !se(this, e) && {
                  k: e.key,
                  v: e.value,
                  e: e.now + (e.maxAge || 0),
                },
            )
            .toArray()
            .filter((e) => e);
        }
        dumpLru() {
          return this[ie];
        }
        set(e, t, i) {
          if ((i = i || this[J]) && "number" != typeof i)
            throw new TypeError("maxAge must be a number");
          const a = i ? Date.now() : 0,
            r = this[q](t, e);
          if (this[ae].has(e)) {
            if (r > this[Y]) return (le(this, this[ae].get(e)), !1);
            const o = this[ae].get(e).value;
            return (
              this[ee] && (this[te] || this[ee](e, o.value)),
              (o.now = a),
              (o.maxAge = i),
              (o.value = t),
              (this[Q] += r - o.length),
              (o.length = r),
              this.get(e),
              ce(this),
              !0
            );
          }
          const o = new ue(e, t, r, a, i);
          return o.length > this[Y]
            ? (this[ee] && this[ee](e, t), !1)
            : ((this[Q] += o.length),
              this[ie].unshift(o),
              this[ae].set(e, this[ie].head),
              ce(this),
              !0);
        }
        has(e) {
          if (!this[ae].has(e)) return !1;
          const t = this[ae].get(e).value;
          return !se(this, t);
        }
        get(e) {
          return ne(this, e, !0);
        }
        peek(e) {
          return ne(this, e, !1);
        }
        pop() {
          const e = this[ie].tail;
          return e ? (le(this, e), e.value) : null;
        }
        del(e) {
          le(this, this[ae].get(e));
        }
        load(e) {
          this.reset();
          const t = Date.now();
          for (let i = e.length - 1; i >= 0; i--) {
            const a = e[i],
              r = a.e || 0;
            if (0 === r) this.set(a.k, a.v);
            else {
              const e = r - t;
              e > 0 && this.set(a.k, a.v, e);
            }
          }
        }
        prune() {
          this[ae].forEach((e, t) => ne(this, t, !1));
        }
      },
      me = Object.defineProperty,
      pe = Object.defineProperties,
      ve = Object.getOwnPropertyDescriptors,
      fe = Object.getOwnPropertySymbols,
      Se = Object.prototype.hasOwnProperty,
      Te = Object.prototype.propertyIsEnumerable,
      be = (e, t, i) =>
        t in e
          ? me(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: i,
            })
          : (e[t] = i),
      ge = (e, t) => {
        for (var i in t || (t = {})) Se.call(t, i) && be(e, i, t[i]);
        if (fe) for (var i of fe(t)) Te.call(t, i) && be(e, i, t[i]);
        return e;
      },
      ye = (e, t) => pe(e, ve(t)),
      Ce = (e, t, i) => (be(e, "symbol" != typeof t ? t + "" : t, i), i),
      we = Object.defineProperty;
    ((e, t) => we(e, "name", { value: t, configurable: !0 }))(
      class {
        constructor(e) {
          (Ce(this, "_observer"),
            Ce(this, "_currentNetworkLatency", 0),
            Ce(this, "_serverDateOffset", 0),
            Ce(this, "initiators"),
            Ce(
              this,
              "cache",
              new de({ max: 100, maxAge: 3e5, updateAgeOnGet: !1 }),
            ),
            Ce(
              this,
              "watches",
              new de({
                max: 200,
                maxAge: 12e4,
                dispose: (e, t) => {
                  "function" == typeof t && t(this.getMetric(e));
                },
              }),
            ),
            (this.config = e),
            (this.initiators = this.config.initiatorType.reduce(
              (e, t) => ye(ge({}, e), { [t]: !0 }),
              {},
            )));
        }
        setServerDate(e, t) {
          const i = this.cache.get(e);
          if (i && i.latency && i.latency > 0) {
            const e = Date.now() - t.getTime() - i.latency;
            0 === this._serverDateOffset
              ? (this._serverDateOffset = e)
              : e < this._serverDateOffset && (this._serverDateOffset = e);
          }
        }
        getServerDate() {
          return new Date(Date.now() + this._serverDateOffset);
        }
        getNetworkLatency() {
          return this._currentNetworkLatency;
        }
        getMetric(e) {
          return this.cache.get(e);
        }
        watch(e, t) {
          const i = this.getMetric(e);
          i ? t(i) : this.watches.set(e, t);
        }
        start() {
          "PerformanceObserver" in window &&
            ((this._observer = new PerformanceObserver((e) => {
              try {
                for (const t of e.getEntries())
                  if (
                    t instanceof PerformanceResourceTiming &&
                    this.initiators[t.initiatorType]
                  ) {
                    const e = new URL(t.name),
                      i = this.config.requestId(e);
                    if (!i) return;
                    const a = {
                        url: t.name,
                        duration: Number(t.duration.toFixed(2)),
                        reqSize: t.encodedBodySize,
                        resSize: t.transferSize,
                        timings: [],
                      },
                      r = t.responseStart - t.requestStart;
                    if (
                      (a.timings.push({
                        name: "client_queue",
                        duration: Number(
                          (t.requestStart - t.startTime).toFixed(2),
                        ),
                      }),
                      a.timings.push({
                        name: "ttfb",
                        duration: Number(r.toFixed(2)),
                      }),
                      t.serverTiming.forEach((e) => {
                        if ("GW" === e.name) {
                          const t = Number((r - e.duration).toFixed(2)),
                            i = t / 2;
                          ((this._currentNetworkLatency = i),
                            a.timings.push({ name: "network", duration: t }),
                            (a.latency = i));
                        }
                        a.timings.push({
                          name: e.name,
                          duration: Number(e.duration.toFixed(2)),
                        });
                      }),
                      this.cache.set(i, a),
                      this.watches.has(i))
                    ) {
                      const e = this.watches.get(i);
                      ("function" == typeof e && e(a), this.watches.del(i));
                    }
                  }
              } catch (e) {}
            })),
            this._observer.observe({ buffered: !1, entryTypes: ["resource"] }));
        }
        stop() {
          (this._observer && this._observer.disconnect(), this.cache.reset());
        }
      },
      "NetworkMeasure",
    );
    var Ge = Object.defineProperty;
    ((e, t) => Ge(e, "name", { value: t, configurable: !0 }))(
      class {
        constructor(e) {
          this.logger = e;
        }
        start() {
          (window.addEventListener(
            "error",
            this.handleUncaughtError.bind(this),
          ),
            window.addEventListener(
              "unhandledrejection",
              this.handleUnhandledRejection.bind(this),
            ));
        }
        stop() {
          window.removeEventListener(
            "error",
            this.handleUncaughtError.bind(this),
          );
        }
        handleUncaughtError(e) {
          const { message: t, filename: i, lineno: a, colno: r, error: o } = e;
          (o && ((o.lineno = a), (o.colno = r), (o.filename = i)),
            this.logger.error(`UncaughtError: ${t}`, o));
        }
        handleUnhandledRejection(e) {
          const { reason: t } = e;
          if (t instanceof Error)
            this.logger.error(`UnhandledRejection: ${t.message}`, t);
          else if ("object" == typeof t)
            try {
              this.logger.error("Unhandled promise rejection", {
                reason: JSON.stringify(t),
              });
            } catch (e) {
              this.logger.error(
                "Unhandled promise rejection whit unknown reason",
              );
            }
          else this.logger.error("Unhandled promise rejection", { reason: t });
        }
      },
      "GlobalErrorMonitor",
    );
    var He = Object.defineProperty,
      xe = Object.defineProperties,
      Me = Object.getOwnPropertyDescriptors,
      Ae = Object.getOwnPropertySymbols,
      Ee = Object.prototype.hasOwnProperty,
      Oe = Object.prototype.propertyIsEnumerable,
      Ie = (e, t, i) =>
        t in e
          ? He(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: i,
            })
          : (e[t] = i),
      Le = (e, t) => {
        for (var i in t || (t = {})) Ee.call(t, i) && Ie(e, i, t[i]);
        if (Ae) for (var i of Ae(t)) Oe.call(t, i) && Ie(e, i, t[i]);
        return e;
      },
      Pe = (e, t) => xe(e, Me(t)),
      De = (e, t, i) => (Ie(e, "symbol" != typeof t ? t + "" : t, i), i),
      Ne = Object.defineProperty;
    class Xe {
      constructor(e) {
        (De(this, "logger"),
          (this.options = e),
          (this.logger = new B({
            transports: this.options.transports,
            topic: "xishu.tracing",
            level: a.Trace,
            metadata: this.options.metadata,
          })));
      }
      startSpan(e) {
        var t;
        this.logger.logEntry({
          timestamp: e.startTime.getTime(),
          level: a.Trace,
          message: "trace.span.start",
          context: Pe(Le({}, e.context), {
            spanName: e.name,
            parent: null == (t = e.context.parent) ? void 0 : t.context.spanId,
            startTime: e.startTime.toISOString(),
          }),
          data: Le({}, e.attributes),
          topic: "xishu.tracing",
        });
      }
      endSpan(e) {
        var t, i;
        this.logger.logEntry({
          timestamp: e.endTime ? e.endTime.getTime() : Date.now(),
          level: a.Trace,
          message: "trace.span.end",
          context: Pe(Le({}, e.context), {
            spanName: e.name,
            parent: null == (t = e.context.parent) ? void 0 : t.context.spanId,
            startTime: e.startTime.toISOString(),
            endTime: null == (i = e.endTime) ? void 0 : i.toISOString(),
          }),
          data: Le({}, e.attributes),
          topic: "xishu.tracing",
        });
      }
      addEvent(e, t) {
        this.logger.logEntry({
          timestamp: e.endTime ? e.endTime.getTime() : Date.now(),
          level: a.Trace,
          message: "trace.span.event",
          context: {
            traceId: e.context.traceId,
            spanId: e.context.spanId,
            spanBizId: e.context.spanBizId,
            bizId: e.context.bizId,
            bizType: e.context.bizType,
            eventName: t.name,
          },
          data: Le({}, t.attributes),
          topic: "xishu.tracing",
        });
      }
    }
    ((e, t) => Ne(e, "name", { value: t, configurable: !0 }))(
      Xe,
      "SpanLoggerProcessor",
    );
    var Re = Object.defineProperty,
      ke = (e, t) => Re(e, "name", { value: t, configurable: !0 });
    const Be = {},
      We = ke((e) => {
        if (!Be[e]) throw new Error(`Tracer ${e} not found`);
        return Be[e];
      }, "getTracer"),
      _e = ke((e, t) => {
        Be[e] = t;
      }, "setTracer");
    var Ve,
      Ue = new Uint8Array(16);
    var Fe =
      /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
    for (var Ze = [], Ke = 0; Ke < 256; ++Ke)
      Ze.push((Ke + 256).toString(16).substr(1));
    function je(e) {
      var t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        i = (
          Ze[e[t + 0]] +
          Ze[e[t + 1]] +
          Ze[e[t + 2]] +
          Ze[e[t + 3]] +
          "-" +
          Ze[e[t + 4]] +
          Ze[e[t + 5]] +
          "-" +
          Ze[e[t + 6]] +
          Ze[e[t + 7]] +
          "-" +
          Ze[e[t + 8]] +
          Ze[e[t + 9]] +
          "-" +
          Ze[e[t + 10]] +
          Ze[e[t + 11]] +
          Ze[e[t + 12]] +
          Ze[e[t + 13]] +
          Ze[e[t + 14]] +
          Ze[e[t + 15]]
        ).toLowerCase();
      if (
        !(function (e) {
          return "string" == typeof e && Fe.test(e);
        })(i)
      )
        throw TypeError("Stringified UUID is invalid");
      return i;
    }
    function ze(e, t, i) {
      var a =
        (e = e || {}).random ||
        (
          e.rng ||
          function () {
            if (
              !Ve &&
              !(Ve =
                ("undefined" != typeof crypto &&
                  crypto.getRandomValues &&
                  crypto.getRandomValues.bind(crypto)) ||
                ("undefined" != typeof msCrypto &&
                  "function" == typeof msCrypto.getRandomValues &&
                  msCrypto.getRandomValues.bind(msCrypto)))
            )
              throw new Error(
                "crypto.getRandomValues() not supported. See //github.com/uuidjs/uuid#getrandomvalues-not-supported",
              );
            return Ve(Ue);
          }
        )();
      if (((a[6] = (15 & a[6]) | 64), (a[8] = (63 & a[8]) | 128), t)) {
        i = i || 0;
        for (var r = 0; r < 16; ++r) t[i + r] = a[r];
        return t;
      }
      return je(a);
    }
    var Ye = Object.defineProperty,
      Qe = (e, t, i) => (
        ((e, t, i) =>
          t in e
            ? Ye(e, t, {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: i,
              })
            : (e[t] = i))(e, "symbol" != typeof t ? t + "" : t, i),
        i
      ),
      qe = Object.defineProperty;
    class $e {
      constructor(e, t, i) {
        (Qe(this, "context"),
          Qe(this, "startTime"),
          Qe(this, "_endTime"),
          Qe(this, "processor"),
          Qe(this, "_events", []),
          (this.name = e),
          (this.tracingContext = t),
          (this.options = i),
          (this.context = {
            spanId: ze(),
            traceId: this.tracingContext.traceId,
            bizId: this.tracingContext.bizId,
            bizType: this.tracingContext.bizType,
            spanBizId: this.options.spanBizId,
          }),
          (this.startTime = new Date()),
          (this.processor = this.tracingContext.tracer.getSpanProcessor()),
          this.processor.startSpan(this));
      }
      get spanId() {
        return this.context.spanId;
      }
      get endTime() {
        return this._endTime;
      }
      get events() {
        return this._events;
      }
      get attributes() {
        return this.options.attributes || {};
      }
      addEvent(e, t) {
        const i = { name: e, attributes: t || {}, time: new Date() };
        (this._events.push(i), this.processor.addEvent(this, i));
      }
      end() {
        ((this._endTime = new Date()), this.processor.endSpan(this));
      }
    }
    ((e, t) => qe(e, "name", { value: t, configurable: !0 }))(
      $e,
      "DefaultTraceSpan",
    );
    var Je = Object.defineProperty;
    class et {
      get name() {
        return "ShimTraceSpan";
      }
      get startTime() {
        return new Date();
      }
      get endTime() {}
      get context() {
        return {};
      }
      get attributes() {
        return {};
      }
      addEvent(e, t) {}
      end() {}
    }
    ((e, t) => Je(e, "name", { value: t, configurable: !0 }))(
      et,
      "ShimTraceSpan",
    );
    var tt = Object.defineProperty,
      it = Object.defineProperties,
      at = Object.getOwnPropertyDescriptors,
      rt = Object.getOwnPropertySymbols,
      ot = Object.prototype.hasOwnProperty,
      nt = Object.prototype.propertyIsEnumerable,
      st = (e, t, i) =>
        t in e
          ? tt(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: i,
            })
          : (e[t] = i),
      ct = (e, t) => {
        for (var i in t || (t = {})) ot.call(t, i) && st(e, i, t[i]);
        if (rt) for (var i of rt(t)) nt.call(t, i) && st(e, i, t[i]);
        return e;
      },
      lt = (e, t) => it(e, at(t)),
      ut = (e, t, i) => (st(e, "symbol" != typeof t ? t + "" : t, i), i),
      ht = Object.defineProperty;
    class dt {
      constructor(e, t, i) {
        (ut(this, "context"),
          ut(this, "spans", new Map()),
          ut(this, "spanNames", new Map()),
          ut(this, "bizSpans", new Map()),
          (this.bizId = e),
          (this.bizType = t),
          (this.context = {
            traceId: ze(),
            attributes: i.attributes || {},
            tracer: We(i.tracer || "default"),
            bizId: this.bizId,
            bizType: this.bizType,
          }));
      }
      get traceId() {
        return this.context.traceId;
      }
      startSpan(e, t) {
        const i = null == t ? void 0 : t.spanBizId;
        if (i) {
          return this.getBizSpan(e, i);
        }
        const a = new $e(e, this.context, t || {});
        return (
          this.spans.set(a.spanId, a),
          this.spanNames.set(e, [...(this.spanNames.get(e) || []), a.spanId]),
          i && this.bizSpans.set(i, a.spanId),
          a
        );
      }
      startBizSpan(e, t, i) {
        if (t) {
          return this.getBizSpan(e, t);
        }
        const a = new $e(e, this.context, lt(ct({}, i), { spanBizId: t }));
        return (
          this.spans.set(a.spanId, a),
          this.spanNames.set(e, [...(this.spanNames.get(e) || []), a.spanId]),
          t && this.bizSpans.set(t, a.spanId),
          a
        );
      }
      getSpans(e) {
        const t = this.spanNames.get(e);
        return t ? t.map((e) => this.spans.get(e)).filter((e) => !!e) : [];
      }
      getBizSpan(e, t) {
        const i = this.bizSpans.get(t);
        if (!i) return new et();
        const a = this.spans.get(i);
        return a || new et();
      }
    }
    ((e, t) => ht(e, "name", { value: t, configurable: !0 }))(
      dt,
      "DefaultTrace",
    );
    var mt = Object.defineProperty,
      pt = Object.defineProperties,
      vt = Object.getOwnPropertyDescriptors,
      ft = Object.getOwnPropertySymbols,
      St = Object.prototype.hasOwnProperty,
      Tt = Object.prototype.propertyIsEnumerable,
      bt = (e, t, i) =>
        t in e
          ? mt(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: i,
            })
          : (e[t] = i),
      gt = (e, t) => {
        for (var i in t || (t = {})) St.call(t, i) && bt(e, i, t[i]);
        if (ft) for (var i of ft(t)) Tt.call(t, i) && bt(e, i, t[i]);
        return e;
      },
      yt = (e, t) => pt(e, vt(t)),
      Ct = (e, t, i) => (bt(e, "symbol" != typeof t ? t + "" : t, i), i),
      wt = Object.defineProperty;
    class Gt {
      constructor(e, t) {
        (Ct(this, "traces", new Map()),
          Ct(this, "bizTraces", new Map()),
          Ct(this, "_spanProcessor"),
          (this.name = e),
          (this.options = t),
          (this._spanProcessor = new Xe({
            transports: this.options.transports,
            metadata: this.options.metadata,
          })));
      }
      trace(e, t, i) {
        const a = `${t}/${e}`;
        if (this.bizTraces.has(a)) {
          const e = this.bizTraces.get(a);
          return this.traces.get(e);
        }
        const r = new dt(e, t, yt(gt({}, i), { tracer: this.name }));
        return (
          this.traces.set(r.traceId, r),
          this.bizTraces.set(a, r.traceId),
          r
        );
      }
      getSpanProcessor() {
        return this._spanProcessor;
      }
    }
    ((e, t) => wt(e, "name", { value: t, configurable: !0 }))(
      Gt,
      "DefaultTracer",
    );
    var Ht = Object.defineProperty;
    ((e, t) => Ht(e, "name", { value: t, configurable: !0 }))((e, t) => {
      if (Be[e]) return Be[e];
      const i = new Gt(e, t);
      return (_e(e, i), i);
    }, "createTracer");
    var xt = i(12),
      Mt = Object.defineProperty,
      At = Object.getOwnPropertySymbols,
      Et = Object.prototype.hasOwnProperty,
      Ot = Object.prototype.propertyIsEnumerable,
      It = (e, t, i) =>
        t in e
          ? Mt(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: i,
            })
          : (e[t] = i),
      Lt = (e, t) => {
        for (var i in t || (t = {})) Et.call(t, i) && It(e, i, t[i]);
        if (At) for (var i of At(t)) Ot.call(t, i) && It(e, i, t[i]);
        return e;
      },
      Pt = Object.defineProperty,
      Dt = (e, t) => Pt(e, "name", { value: t, configurable: !0 });
    const Nt = xt.createContext(null);
    (Dt((e) => {
      const t = xt.useContext(Nt),
        i = xt.useMemo(
          () => ({
            traceId: e.traceId || ze(),
            tracer: e.tracer || (null == t ? void 0 : t.tracer),
            attributes: Lt(
              Lt({}, null == t ? void 0 : t.attributes),
              e.attributes,
            ),
          }),
          [e.attributes, null == t ? void 0 : t.attributes],
        );
      return xt.createElement(Nt.Provider, { value: i }, e.children);
    }, "TracingContextProvider"),
      Dt(() => {
        return xt.useContext(Nt);
      }, "useTracingContext"),
      Nt.Consumer);
    var Xt = Object.defineProperty,
      Rt = (e, t, i) => (
        ((e, t, i) =>
          t in e
            ? Xt(e, t, {
                enumerable: !0,
                configurable: !0,
                writable: !0,
                value: i,
              })
            : (e[t] = i))(e, "symbol" != typeof t ? t + "" : t, i),
        i
      ),
      kt = Object.defineProperty;
    class Bt {
      constructor(e) {
        (Rt(this, "level", a.Debug),
          Rt(this, "metadata", {}),
          void 0 !== e.level && (this.level = e.level));
      }
    }
    ((e, t) => kt(e, "name", { value: t, configurable: !0 }))(
      Bt,
      "AbstractTransport",
    );
    var Wt = Object.defineProperty;
    ((e, t) => Wt(e, "name", { value: t, configurable: !0 }))(
      class extends Bt {
        constructor(e = { level: a.Debug }) {
          super(e);
        }
        outputEntry(e) {
          if (e.level < this.level) return;
          const t = `[${e.topic}] ${e.message}`;
          switch (e.level) {
            case a.Debug:
              console.debug(t, e.data || "");
              break;
            case a.Info:
              console.info(t, e.data || "");
              break;
            case a.Warn:
              console.warn(t, e.data || "");
              break;
            case a.Error:
              console.error(t, e.error || "", e.data || "");
              break;
            case a.Critical:
              console.error(t, e.data || "");
          }
        }
      },
      "ConsoleTransport",
    );
    var _t = Object.defineProperty;
    class Vt extends Bt {
      constructor(e = { level: a.Debug }) {
        super(e);
      }
      outputEntry(e) {
        var t;
        if (e.level < this.level) return;
        let i = "LOG",
          r = "",
          o = console.log;
        switch (e.level) {
          case a.Debug:
            ((i = "DBG"), (r = "#4ec9b0"), (o = console.debug));
            break;
          case a.Info:
            ((i = "INF"), (r = "#1890ff"), (o = console.info));
            break;
          case a.Warn:
            ((i = "WRN"), (r = "#ff4d4f"), (o = console.warn));
            break;
          case a.Critical:
            ((i = "CRT"), (r = "#ff4d4f"), (o = console.error));
            break;
          case a.Error:
            ((i = "ERR"), (r = "#ff4d4f"), (o = console.error));
            break;
          default:
            return;
        }
        const n = new Date(e.timestamp).toLocaleTimeString(navigator.language, {
            hour12: !1,
          }),
          s = "ERR" === i || "CRT" === i || "WRN" === i,
          c = [];
        (e.message &&
          e.message !== (null == (t = e.error) ? void 0 : t.message) &&
          c.push(e.message),
          e.error && (c.length > 0 && c.push("\n"), c.push(e.error)),
          o(
            "%c%s%c%s%c%s%c%s",
            `color:#b1b1b1;margin-right:8px;${s ? "" : "margin-left: 10px"}`,
            n,
            `background-color:${r};color:black;display:inline-block;border-radius:4px;padding-left:4px;padding-right:4px;margin-right:8px;`,
            i,
            "background-color:#6cfdf3;color:black;display:inline-block;border-radius:4px;padding-left:4px;padding-right:4px;margin-right:8px;",
            e.topic,
            `color:${s ? r : "#b1b1b1"};`,
            ...c,
            e.data || "",
          ));
      }
    }
    ((e, t) => _t(e, "name", { value: t, configurable: !0 }))(
      Vt,
      "PrettyConsoleTransport",
    );
    var Ut,
      Ft,
      Zt,
      Kt = { exports: {} };
    ((Zt = {}),
      (Kt.exports = Zt),
      (Zt.parse = function (e, t) {
        for (
          var i = Zt.bin.readUshort,
            a = Zt.bin.readUint,
            r = 0,
            o = {},
            n = new Uint8Array(e),
            s = n.length - 4;
          101010256 != a(n, s);
        )
          s--;
        ((r = s), (r += 4));
        var c = i(n, (r += 4));
        i(n, (r += 2));
        var l = a(n, (r += 2)),
          u = a(n, (r += 4));
        ((r += 4), (r = u));
        for (var h = 0; h < c; h++) {
          (a(n, r),
            (r += 4),
            (r += 4),
            (r += 4),
            a(n, (r += 4)),
            (l = a(n, (r += 4))));
          var d = a(n, (r += 4)),
            m = i(n, (r += 4)),
            p = i(n, r + 2),
            v = i(n, r + 4);
          r += 6;
          var f = a(n, (r += 8));
          ((r += 4), (r += m + p + v), Zt._readLocal(n, f, o, l, d, t));
        }
        return o;
      }),
      (Zt._readLocal = function (e, t, i, a, r, o) {
        var n = Zt.bin.readUshort,
          s = Zt.bin.readUint;
        (s(e, t), n(e, (t += 4)), n(e, (t += 2)));
        var c = n(e, (t += 2));
        (s(e, (t += 2)), s(e, (t += 4)), (t += 4));
        var l = n(e, (t += 8)),
          u = n(e, (t += 2));
        t += 2;
        var h = Zt.bin.readUTF8(e, t, l);
        if (((t += l), (t += u), o)) i[h] = { size: r, csize: a };
        else {
          var d = new Uint8Array(e.buffer, t);
          if (0 == c) i[h] = new Uint8Array(d.buffer.slice(t, t + a));
          else {
            if (8 != c) throw "unknown compression method: " + c;
            var m = new Uint8Array(r);
            (Zt.inflateRaw(d, m), (i[h] = m));
          }
        }
      }),
      (Zt.inflateRaw = function (e, t) {
        return Zt.F.inflate(e, t);
      }),
      (Zt.inflate = function (e, t) {
        return (
          e[0],
          e[1],
          Zt.inflateRaw(
            new Uint8Array(e.buffer, e.byteOffset + 2, e.length - 6),
            t,
          )
        );
      }),
      (Zt.deflate = function (e, t) {
        null == t && (t = { level: 6 });
        var i = 0,
          a = new Uint8Array(50 + Math.floor(1.1 * e.length));
        ((a[i] = 120),
          (a[i + 1] = 156),
          (i += 2),
          (i = Zt.F.deflateRaw(e, a, i, t.level)));
        var r = Zt.adler(e, 0, e.length);
        return (
          (a[i + 0] = (r >>> 24) & 255),
          (a[i + 1] = (r >>> 16) & 255),
          (a[i + 2] = (r >>> 8) & 255),
          (a[i + 3] = (r >>> 0) & 255),
          new Uint8Array(a.buffer, 0, i + 4)
        );
      }),
      (Zt.deflateRaw = function (e, t) {
        null == t && (t = { level: 6 });
        var i = new Uint8Array(50 + Math.floor(1.1 * e.length)),
          a = Zt.F.deflateRaw(e, i, a, t.level);
        return new Uint8Array(i.buffer, 0, a);
      }),
      (Zt.encode = function (e, t) {
        null == t && (t = !1);
        var i = 0,
          a = Zt.bin.writeUint,
          r = Zt.bin.writeUshort,
          o = {};
        for (var n in e) {
          var s = !Zt._noNeed(n) && !t,
            c = e[n],
            l = Zt.crc.crc(c, 0, c.length);
          o[n] = {
            cpr: s,
            usize: c.length,
            crc: l,
            file: s ? Zt.deflateRaw(c) : c,
          };
        }
        for (var n in o)
          i += o[n].file.length + 30 + 46 + 2 * Zt.bin.sizeUTF8(n);
        i += 22;
        var u = new Uint8Array(i),
          h = 0,
          d = [];
        for (var n in o) {
          var m = o[n];
          (d.push(h), (h = Zt._writeHeader(u, h, n, m, 0)));
        }
        var p = 0,
          v = h;
        for (var n in o)
          ((m = o[n]), d.push(h), (h = Zt._writeHeader(u, h, n, m, 1, d[p++])));
        var f = h - v;
        return (
          a(u, h, 101010256),
          (h += 4),
          r(u, (h += 4), p),
          r(u, (h += 2), p),
          a(u, (h += 2), f),
          a(u, (h += 4), v),
          (h += 4),
          (h += 2),
          u.buffer
        );
      }),
      (Zt._noNeed = function (e) {
        var t = e.split(".").pop().toLowerCase();
        return -1 != "png,jpg,jpeg,zip".indexOf(t);
      }),
      (Zt._writeHeader = function (e, t, i, a, r, o) {
        var n = Zt.bin.writeUint,
          s = Zt.bin.writeUshort,
          c = a.file;
        return (
          n(e, t, 0 == r ? 67324752 : 33639248),
          (t += 4),
          1 == r && (t += 2),
          s(e, t, 20),
          s(e, (t += 2), 0),
          s(e, (t += 2), a.cpr ? 8 : 0),
          n(e, (t += 2), 0),
          n(e, (t += 4), a.crc),
          n(e, (t += 4), c.length),
          n(e, (t += 4), a.usize),
          s(e, (t += 4), Zt.bin.sizeUTF8(i)),
          s(e, (t += 2), 0),
          (t += 2),
          1 == r && ((t += 2), (t += 2), n(e, (t += 6), o), (t += 4)),
          (t += Zt.bin.writeUTF8(e, t, i)),
          0 == r && (e.set(c, t), (t += c.length)),
          t
        );
      }),
      (Zt.crc = {
        table: (function () {
          for (var e = new Uint32Array(256), t = 0; t < 256; t++) {
            for (var i = t, a = 0; a < 8; a++)
              1 & i ? (i = 3988292384 ^ (i >>> 1)) : (i >>>= 1);
            e[t] = i;
          }
          return e;
        })(),
        update: function (e, t, i, a) {
          for (var r = 0; r < a; r++)
            e = Zt.crc.table[255 & (e ^ t[i + r])] ^ (e >>> 8);
          return e;
        },
        crc: function (e, t, i) {
          return 4294967295 ^ Zt.crc.update(4294967295, e, t, i);
        },
      }),
      (Zt.adler = function (e, t, i) {
        for (var a = 1, r = 0, o = t, n = t + i; o < n; ) {
          for (var s = Math.min(o + 5552, n); o < s; ) r += a += e[o++];
          ((a %= 65521), (r %= 65521));
        }
        return (r << 16) | a;
      }),
      (Zt.bin = {
        readUshort: function (e, t) {
          return e[t] | (e[t + 1] << 8);
        },
        writeUshort: function (e, t, i) {
          ((e[t] = 255 & i), (e[t + 1] = (i >> 8) & 255));
        },
        readUint: function (e, t) {
          return (
            16777216 * e[t + 3] + ((e[t + 2] << 16) | (e[t + 1] << 8) | e[t])
          );
        },
        writeUint: function (e, t, i) {
          ((e[t] = 255 & i),
            (e[t + 1] = (i >> 8) & 255),
            (e[t + 2] = (i >> 16) & 255),
            (e[t + 3] = (i >> 24) & 255));
        },
        readASCII: function (e, t, i) {
          for (var a = "", r = 0; r < i; r++)
            a += String.fromCharCode(e[t + r]);
          return a;
        },
        writeASCII: function (e, t, i) {
          for (var a = 0; a < i.length; a++) e[t + a] = i.charCodeAt(a);
        },
        pad: function (e) {
          return e.length < 2 ? "0" + e : e;
        },
        readUTF8: function (e, t, i) {
          for (var a, r = "", o = 0; o < i; o++)
            r += "%" + Zt.bin.pad(e[t + o].toString(16));
          try {
            a = decodeURIComponent(r);
          } catch (a) {
            return Zt.bin.readASCII(e, t, i);
          }
          return a;
        },
        writeUTF8: function (e, t, i) {
          for (var a = i.length, r = 0, o = 0; o < a; o++) {
            var n = i.charCodeAt(o);
            if (0 == (4294967168 & n)) ((e[t + r] = n), r++);
            else if (0 == (4294965248 & n))
              ((e[t + r] = 192 | (n >> 6)),
                (e[t + r + 1] = 128 | ((n >> 0) & 63)),
                (r += 2));
            else if (0 == (4294901760 & n))
              ((e[t + r] = 224 | (n >> 12)),
                (e[t + r + 1] = 128 | ((n >> 6) & 63)),
                (e[t + r + 2] = 128 | ((n >> 0) & 63)),
                (r += 3));
            else {
              if (0 != (4292870144 & n)) throw "e";
              ((e[t + r] = 240 | (n >> 18)),
                (e[t + r + 1] = 128 | ((n >> 12) & 63)),
                (e[t + r + 2] = 128 | ((n >> 6) & 63)),
                (e[t + r + 3] = 128 | ((n >> 0) & 63)),
                (r += 4));
            }
          }
          return r;
        },
        sizeUTF8: function (e) {
          for (var t = e.length, i = 0, a = 0; a < t; a++) {
            var r = e.charCodeAt(a);
            if (0 == (4294967168 & r)) i++;
            else if (0 == (4294965248 & r)) i += 2;
            else if (0 == (4294901760 & r)) i += 3;
            else {
              if (0 != (4292870144 & r)) throw "e";
              i += 4;
            }
          }
          return i;
        },
      }),
      (Zt.F = {}),
      (Zt.F.deflateRaw = function (e, t, i, a) {
        var r = [
            [0, 0, 0, 0, 0],
            [4, 4, 8, 4, 0],
            [4, 5, 16, 8, 0],
            [4, 6, 16, 16, 0],
            [4, 10, 16, 32, 0],
            [8, 16, 32, 32, 0],
            [8, 16, 128, 128, 0],
            [8, 32, 128, 256, 0],
            [32, 128, 258, 1024, 1],
            [32, 258, 258, 4096, 1],
          ][a],
          o = Zt.F.U,
          n = Zt.F._goodIndex;
        Zt.F._hash;
        var s = Zt.F._putsE,
          c = 0,
          l = i << 3,
          u = 0,
          h = e.length;
        if (0 == a) {
          for (; c < h; )
            (s(t, l, c + (w = Math.min(65535, h - c)) == h ? 1 : 0),
              (l = Zt.F._copyExact(e, c, w, t, l + 8)),
              (c += w));
          return l >>> 3;
        }
        var d = o.lits,
          m = o.strt,
          p = o.prev,
          v = 0,
          f = 0,
          S = 0,
          T = 0,
          b = 0,
          g = 0;
        for (h > 2 && (m[(g = Zt.F._hash(e, 0))] = 0), c = 0; c < h; c++) {
          if (((b = g), c + 1 < h - 2)) {
            g = Zt.F._hash(e, c + 1);
            var y = (c + 1) & 32767;
            ((p[y] = m[g]), (m[g] = y));
          }
          if (u <= c) {
            (v > 14e3 || f > 26697) &&
              h - c > 100 &&
              (u < c && ((d[v] = c - u), (v += 2), (u = c)),
              (l = Zt.F._writeBlock(
                c == h - 1 || u == h ? 1 : 0,
                d,
                v,
                T,
                e,
                S,
                c - S,
                t,
                l,
              )),
              (v = f = T = 0),
              (S = c));
            var C = 0;
            c < h - 2 &&
              (C = Zt.F._bestMatch(e, c, p, b, Math.min(r[2], h - c), r[3]));
            var w = C >>> 16,
              G = 65535 & C;
            if (0 != C) {
              G = 65535 & C;
              var H = n((w = C >>> 16), o.of0);
              o.lhst[257 + H]++;
              var x = n(G, o.df0);
              (o.dhst[x]++,
                (T += o.exb[H] + o.dxb[x]),
                (d[v] = (w << 23) | (c - u)),
                (d[v + 1] = (G << 16) | (H << 8) | x),
                (v += 2),
                (u = c + w));
            } else o.lhst[e[c]]++;
            f++;
          }
        }
        for (
          (S == c && 0 != e.length) ||
          (u < c && ((d[v] = c - u), (v += 2), (u = c)),
          (l = Zt.F._writeBlock(1, d, v, T, e, S, c - S, t, l)),
          (v = 0),
          (f = 0),
          (v = f = T = 0),
          (S = c));
          0 != (7 & l);
        )
          l++;
        return l >>> 3;
      }),
      (Zt.F._bestMatch = function (e, t, i, a, r, o) {
        var n = 32767 & t,
          s = i[n],
          c = (n - s + 32768) & 32767;
        if (s == n || a != Zt.F._hash(e, t - c)) return 0;
        for (
          var l = 0, u = 0, h = Math.min(32767, t);
          c <= h && 0 != --o && s != n;
        ) {
          if (0 == l || e[t + l] == e[t + l - c]) {
            var d = Zt.F._howLong(e, t, c);
            if (d > l) {
              if (((u = c), (l = d) >= r)) break;
              c + 2 < d && (d = c + 2);
              for (var m = 0, p = 0; p < d - 2; p++) {
                var v = (t - c + p + 32768) & 32767,
                  f = (v - i[v] + 32768) & 32767;
                f > m && ((m = f), (s = v));
              }
            }
          }
          c += ((n = s) - (s = i[n]) + 32768) & 32767;
        }
        return (l << 16) | u;
      }),
      (Zt.F._howLong = function (e, t, i) {
        if (
          e[t] != e[t - i] ||
          e[t + 1] != e[t + 1 - i] ||
          e[t + 2] != e[t + 2 - i]
        )
          return 0;
        var a = t,
          r = Math.min(e.length, t + 258);
        for (t += 3; t < r && e[t] == e[t - i]; ) t++;
        return t - a;
      }),
      (Zt.F._hash = function (e, t) {
        return (((e[t] << 8) | e[t + 1]) + (e[t + 2] << 4)) & 65535;
      }),
      (Zt.saved = 0),
      (Zt.F._writeBlock = function (e, t, i, a, r, o, n, s, c) {
        var l,
          u,
          h,
          d,
          m,
          p,
          v,
          f,
          S,
          T = Zt.F.U,
          b = Zt.F._putsF,
          g = Zt.F._putsE;
        (T.lhst[256]++,
          (u = (l = Zt.F.getTrees())[0]),
          (h = l[1]),
          (d = l[2]),
          (m = l[3]),
          (p = l[4]),
          (v = l[5]),
          (f = l[6]),
          (S = l[7]));
        var y = 32 + (0 == ((c + 3) & 7) ? 0 : 8 - ((c + 3) & 7)) + (n << 3),
          C =
            a +
            Zt.F.contSize(T.fltree, T.lhst) +
            Zt.F.contSize(T.fdtree, T.dhst),
          w =
            a + Zt.F.contSize(T.ltree, T.lhst) + Zt.F.contSize(T.dtree, T.dhst);
        w +=
          14 +
          3 * v +
          Zt.F.contSize(T.itree, T.ihst) +
          (2 * T.ihst[16] + 3 * T.ihst[17] + 7 * T.ihst[18]);
        for (var G = 0; G < 286; G++) T.lhst[G] = 0;
        for (G = 0; G < 30; G++) T.dhst[G] = 0;
        for (G = 0; G < 19; G++) T.ihst[G] = 0;
        var H = y < C && y < w ? 0 : C < w ? 1 : 2;
        if ((b(s, c, e), b(s, c + 1, H), (c += 3), 0 == H)) {
          for (; 0 != (7 & c); ) c++;
          c = Zt.F._copyExact(r, o, n, s, c);
        } else {
          var x, M;
          if ((1 == H && ((x = T.fltree), (M = T.fdtree)), 2 == H)) {
            (Zt.F.makeCodes(T.ltree, u),
              Zt.F.revCodes(T.ltree, u),
              Zt.F.makeCodes(T.dtree, h),
              Zt.F.revCodes(T.dtree, h),
              Zt.F.makeCodes(T.itree, d),
              Zt.F.revCodes(T.itree, d),
              (x = T.ltree),
              (M = T.dtree),
              g(s, c, m - 257),
              g(s, (c += 5), p - 1),
              g(s, (c += 5), v - 4),
              (c += 4));
            for (var A = 0; A < v; A++)
              g(s, c + 3 * A, T.itree[1 + (T.ordr[A] << 1)]);
            ((c += 3 * v),
              (c = Zt.F._codeTiny(f, T.itree, s, c)),
              (c = Zt.F._codeTiny(S, T.itree, s, c)));
          }
          for (var E = o, O = 0; O < i; O += 2) {
            for (var I = t[O], L = I >>> 23, P = E + (8388607 & I); E < P; )
              c = Zt.F._writeLit(r[E++], x, s, c);
            if (0 != L) {
              var D = t[O + 1],
                N = D >> 16,
                X = (D >> 8) & 255,
                R = 255 & D;
              (g(s, (c = Zt.F._writeLit(257 + X, x, s, c)), L - T.of0[X]),
                (c += T.exb[X]),
                b(s, (c = Zt.F._writeLit(R, M, s, c)), N - T.df0[R]),
                (c += T.dxb[R]),
                (E += L));
            }
          }
          c = Zt.F._writeLit(256, x, s, c);
        }
        return c;
      }),
      (Zt.F._copyExact = function (e, t, i, a, r) {
        var o = r >>> 3;
        return (
          (a[o] = i),
          (a[o + 1] = i >>> 8),
          (a[o + 2] = 255 - a[o]),
          (a[o + 3] = 255 - a[o + 1]),
          (o += 4),
          a.set(new Uint8Array(e.buffer, t, i), o),
          r + ((i + 4) << 3)
        );
      }),
      (Zt.F.getTrees = function () {
        for (
          var e = Zt.F.U,
            t = Zt.F._hufTree(e.lhst, e.ltree, 15),
            i = Zt.F._hufTree(e.dhst, e.dtree, 15),
            a = [],
            r = Zt.F._lenCodes(e.ltree, a),
            o = [],
            n = Zt.F._lenCodes(e.dtree, o),
            s = 0;
          s < a.length;
          s += 2
        )
          e.ihst[a[s]]++;
        for (s = 0; s < o.length; s += 2) e.ihst[o[s]]++;
        for (
          var c = Zt.F._hufTree(e.ihst, e.itree, 7), l = 19;
          l > 4 && 0 == e.itree[1 + (e.ordr[l - 1] << 1)];
        )
          l--;
        return [t, i, c, r, n, l, a, o];
      }),
      (Zt.F.getSecond = function (e) {
        for (var t = [], i = 0; i < e.length; i += 2) t.push(e[i + 1]);
        return t;
      }),
      (Zt.F.nonZero = function (e) {
        for (var t = "", i = 0; i < e.length; i += 2)
          0 != e[i + 1] && (t += (i >> 1) + ",");
        return t;
      }),
      (Zt.F.contSize = function (e, t) {
        for (var i = 0, a = 0; a < t.length; a++) i += t[a] * e[1 + (a << 1)];
        return i;
      }),
      (Zt.F._codeTiny = function (e, t, i, a) {
        for (var r = 0; r < e.length; r += 2) {
          var o = e[r],
            n = e[r + 1];
          a = Zt.F._writeLit(o, t, i, a);
          var s = 16 == o ? 2 : 17 == o ? 3 : 7;
          o > 15 && (Zt.F._putsE(i, a, n, s), (a += s));
        }
        return a;
      }),
      (Zt.F._lenCodes = function (e, t) {
        for (var i = e.length; 2 != i && 0 == e[i - 1]; ) i -= 2;
        for (var a = 0; a < i; a += 2) {
          var r = e[a + 1],
            o = a + 3 < i ? e[a + 3] : -1,
            n = a + 5 < i ? e[a + 5] : -1,
            s = 0 == a ? -1 : e[a - 1];
          if (0 == r && o == r && n == r) {
            for (var c = a + 5; c + 2 < i && e[c + 2] == r; ) c += 2;
            ((l = Math.min((c + 1 - a) >>> 1, 138)) < 11
              ? t.push(17, l - 3)
              : t.push(18, l - 11),
              (a += 2 * l - 2));
          } else if (r == s && o == r && n == r) {
            for (c = a + 5; c + 2 < i && e[c + 2] == r; ) c += 2;
            var l = Math.min((c + 1 - a) >>> 1, 6);
            (t.push(16, l - 3), (a += 2 * l - 2));
          } else t.push(r, 0);
        }
        return i >>> 1;
      }),
      (Zt.F._hufTree = function (e, t, i) {
        var a = [],
          r = e.length,
          o = t.length,
          n = 0;
        for (n = 0; n < o; n += 2) ((t[n] = 0), (t[n + 1] = 0));
        for (n = 0; n < r; n++) 0 != e[n] && a.push({ lit: n, f: e[n] });
        var s = a.length,
          c = a.slice(0);
        if (0 == s) return 0;
        if (1 == s) {
          var l = a[0].lit;
          return (
            (c = 0 == l ? 1 : 0),
            (t[1 + (l << 1)] = 1),
            (t[1 + (c << 1)] = 1),
            1
          );
        }
        a.sort(function (e, t) {
          return e.f - t.f;
        });
        var u = a[0],
          h = a[1],
          d = 0,
          m = 1,
          p = 2;
        for (a[0] = { lit: -1, f: u.f + h.f, l: u, r: h, d: 0 }; m != s - 1; )
          ((u = d != m && (p == s || a[d].f < a[p].f) ? a[d++] : a[p++]),
            (h = d != m && (p == s || a[d].f < a[p].f) ? a[d++] : a[p++]),
            (a[m++] = { lit: -1, f: u.f + h.f, l: u, r: h }));
        var v = Zt.F.setDepth(a[m - 1], 0);
        for (v > i && (Zt.F.restrictDepth(c, i, v), (v = i)), n = 0; n < s; n++)
          t[1 + (c[n].lit << 1)] = c[n].d;
        return v;
      }),
      (Zt.F.setDepth = function (e, t) {
        return -1 != e.lit
          ? ((e.d = t), t)
          : Math.max(Zt.F.setDepth(e.l, t + 1), Zt.F.setDepth(e.r, t + 1));
      }),
      (Zt.F.restrictDepth = function (e, t, i) {
        var a = 0,
          r = 1 << (i - t),
          o = 0;
        for (
          e.sort(function (e, t) {
            return t.d == e.d ? e.f - t.f : t.d - e.d;
          }),
            a = 0;
          a < e.length && e[a].d > t;
          a++
        ) {
          var n = e[a].d;
          ((e[a].d = t), (o += r - (1 << (i - n))));
        }
        for (o >>>= i - t; o > 0; )
          (n = e[a].d) < t ? (e[a].d++, (o -= 1 << (t - n - 1))) : a++;
        for (; a >= 0; a--) e[a].d == t && o < 0 && (e[a].d--, o++);
        0 != o && console.log("debt left");
      }),
      (Zt.F._goodIndex = function (e, t) {
        var i = 0;
        return (
          t[16 | i] <= e && (i |= 16),
          t[8 | i] <= e && (i |= 8),
          t[4 | i] <= e && (i |= 4),
          t[2 | i] <= e && (i |= 2),
          t[1 | i] <= e && (i |= 1),
          i
        );
      }),
      (Zt.F._writeLit = function (e, t, i, a) {
        return (Zt.F._putsF(i, a, t[e << 1]), a + t[1 + (e << 1)]);
      }),
      (Zt.F.inflate = function (e, t) {
        var i = Uint8Array;
        if (3 == e[0] && 0 == e[1]) return t || new i(0);
        var a = Zt.F,
          r = a._bitsF,
          o = a._bitsE,
          n = a._decodeTiny,
          s = a.makeCodes,
          c = a.codes2map,
          l = a._get17,
          u = a.U,
          h = null == t;
        h && (t = new i((e.length >>> 2) << 3));
        for (
          var d,
            m,
            p = 0,
            v = 0,
            f = 0,
            S = 0,
            T = 0,
            b = 0,
            g = 0,
            y = 0,
            C = 0;
          0 == p;
        )
          if (((p = r(e, C, 1)), (v = r(e, C + 1, 2)), (C += 3), 0 != v)) {
            if (
              (h && (t = Zt.F._check(t, y + (1 << 17))),
              1 == v && ((d = u.flmap), (m = u.fdmap), (b = 511), (g = 31)),
              2 == v)
            ) {
              ((f = o(e, C, 5) + 257),
                (S = o(e, C + 5, 5) + 1),
                (T = o(e, C + 10, 4) + 4),
                (C += 14));
              for (var w = 0; w < 38; w += 2)
                ((u.itree[w] = 0), (u.itree[w + 1] = 0));
              var G = 1;
              for (w = 0; w < T; w++) {
                var H = o(e, C + 3 * w, 3);
                ((u.itree[1 + (u.ordr[w] << 1)] = H), H > G && (G = H));
              }
              ((C += 3 * T),
                s(u.itree, G),
                c(u.itree, G, u.imap),
                (d = u.lmap),
                (m = u.dmap),
                (C = n(u.imap, (1 << G) - 1, f + S, e, C, u.ttree)));
              var x = a._copyOut(u.ttree, 0, f, u.ltree);
              b = (1 << x) - 1;
              var M = a._copyOut(u.ttree, f, S, u.dtree);
              ((g = (1 << M) - 1),
                s(u.ltree, x),
                c(u.ltree, x, d),
                s(u.dtree, M),
                c(u.dtree, M, m));
            }
            for (;;) {
              var A = d[l(e, C) & b];
              C += 15 & A;
              var E = A >>> 4;
              if (E >>> 8 == 0) t[y++] = E;
              else {
                if (256 == E) break;
                var O = y + E - 254;
                if (E > 264) {
                  var I = u.ldef[E - 257];
                  ((O = y + (I >>> 3) + o(e, C, 7 & I)), (C += 7 & I));
                }
                var L = m[l(e, C) & g];
                C += 15 & L;
                var P = L >>> 4,
                  D = u.ddef[P],
                  N = (D >>> 4) + r(e, C, 15 & D);
                for (
                  C += 15 & D, h && (t = Zt.F._check(t, y + (1 << 17)));
                  y < O;
                )
                  ((t[y] = t[y++ - N]),
                    (t[y] = t[y++ - N]),
                    (t[y] = t[y++ - N]),
                    (t[y] = t[y++ - N]));
                y = O;
              }
            }
          } else {
            0 != (7 & C) && (C += 8 - (7 & C));
            var X = 4 + (C >>> 3),
              R = e[X - 4] | (e[X - 3] << 8);
            (h && (t = Zt.F._check(t, y + R)),
              t.set(new i(e.buffer, e.byteOffset + X, R), y),
              (C = (X + R) << 3),
              (y += R));
          }
        return t.length == y ? t : t.slice(0, y);
      }),
      (Zt.F._check = function (e, t) {
        var i = e.length;
        if (t <= i) return e;
        var a = new Uint8Array(Math.max(i << 1, t));
        return (a.set(e, 0), a);
      }),
      (Zt.F._decodeTiny = function (e, t, i, a, r, o) {
        for (var n = Zt.F._bitsE, s = Zt.F._get17, c = 0; c < i; ) {
          var l = e[s(a, r) & t];
          r += 15 & l;
          var u = l >>> 4;
          if (u <= 15) ((o[c] = u), c++);
          else {
            var h = 0,
              d = 0;
            16 == u
              ? ((d = 3 + n(a, r, 2)), (r += 2), (h = o[c - 1]))
              : 17 == u
                ? ((d = 3 + n(a, r, 3)), (r += 3))
                : 18 == u && ((d = 11 + n(a, r, 7)), (r += 7));
            for (var m = c + d; c < m; ) ((o[c] = h), c++);
          }
        }
        return r;
      }),
      (Zt.F._copyOut = function (e, t, i, a) {
        for (var r = 0, o = 0, n = a.length >>> 1; o < i; ) {
          var s = e[o + t];
          ((a[o << 1] = 0), (a[1 + (o << 1)] = s), s > r && (r = s), o++);
        }
        for (; o < n; ) ((a[o << 1] = 0), (a[1 + (o << 1)] = 0), o++);
        return r;
      }),
      (Zt.F.makeCodes = function (e, t) {
        for (
          var i, a, r, o, n = Zt.F.U, s = e.length, c = n.bl_count, l = 0;
          l <= t;
          l++
        )
          c[l] = 0;
        for (l = 1; l < s; l += 2) c[e[l]]++;
        var u = n.next_code;
        for (i = 0, c[0] = 0, a = 1; a <= t; a++)
          ((i = (i + c[a - 1]) << 1), (u[a] = i));
        for (r = 0; r < s; r += 2)
          0 != (o = e[r + 1]) && ((e[r] = u[o]), u[o]++);
      }),
      (Zt.F.codes2map = function (e, t, i) {
        for (var a = e.length, r = Zt.F.U.rev15, o = 0; o < a; o += 2)
          if (0 != e[o + 1])
            for (
              var n = o >> 1,
                s = e[o + 1],
                c = (n << 4) | s,
                l = t - s,
                u = e[o] << l,
                h = u + (1 << l);
              u != h;
            )
              ((i[r[u] >>> (15 - t)] = c), u++);
      }),
      (Zt.F.revCodes = function (e, t) {
        for (var i = Zt.F.U.rev15, a = 15 - t, r = 0; r < e.length; r += 2) {
          var o = e[r] << (t - e[r + 1]);
          e[r] = i[o] >>> a;
        }
      }),
      (Zt.F._putsE = function (e, t, i) {
        i <<= 7 & t;
        var a = t >>> 3;
        ((e[a] |= i), (e[a + 1] |= i >>> 8));
      }),
      (Zt.F._putsF = function (e, t, i) {
        i <<= 7 & t;
        var a = t >>> 3;
        ((e[a] |= i), (e[a + 1] |= i >>> 8), (e[a + 2] |= i >>> 16));
      }),
      (Zt.F._bitsE = function (e, t, i) {
        return (
          ((e[t >>> 3] | (e[1 + (t >>> 3)] << 8)) >>> (7 & t)) & ((1 << i) - 1)
        );
      }),
      (Zt.F._bitsF = function (e, t, i) {
        return (
          ((e[t >>> 3] | (e[1 + (t >>> 3)] << 8) | (e[2 + (t >>> 3)] << 16)) >>>
            (7 & t)) &
          ((1 << i) - 1)
        );
      }),
      (Zt.F._get17 = function (e, t) {
        return (
          (e[t >>> 3] | (e[1 + (t >>> 3)] << 8) | (e[2 + (t >>> 3)] << 16)) >>>
          (7 & t)
        );
      }),
      (Zt.F._get25 = function (e, t) {
        return (
          (e[t >>> 3] |
            (e[1 + (t >>> 3)] << 8) |
            (e[2 + (t >>> 3)] << 16) |
            (e[3 + (t >>> 3)] << 24)) >>>
          (7 & t)
        );
      }),
      (Zt.F.U =
        ((Ut = Uint16Array),
        (Ft = Uint32Array),
        {
          next_code: new Ut(16),
          bl_count: new Ut(16),
          ordr: [
            16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
          ],
          of0: [
            3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51,
            59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 999, 999, 999,
          ],
          exb: [
            0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4,
            4, 5, 5, 5, 5, 0, 0, 0, 0,
          ],
          ldef: new Ut(32),
          df0: [
            1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385,
            513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385,
            24577, 65535, 65535,
          ],
          dxb: [
            0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9,
            10, 10, 11, 11, 12, 12, 13, 13, 0, 0,
          ],
          ddef: new Ft(32),
          flmap: new Ut(512),
          fltree: [],
          fdmap: new Ut(32),
          fdtree: [],
          lmap: new Ut(32768),
          ltree: [],
          ttree: [],
          dmap: new Ut(32768),
          dtree: [],
          imap: new Ut(512),
          itree: [],
          rev15: new Ut(32768),
          lhst: new Ft(286),
          dhst: new Ft(30),
          ihst: new Ft(19),
          lits: new Ft(15e3),
          strt: new Ut(65536),
          prev: new Ut(32768),
        })),
      (function () {
        for (var e = Zt.F.U, t = 0; t < 32768; t++) {
          var i = t;
          ((i =
            ((4278255360 &
              (i =
                ((4042322160 &
                  (i =
                    ((3435973836 &
                      (i =
                        ((2863311530 & i) >>> 1) | ((1431655765 & i) << 1))) >>>
                      2) |
                    ((858993459 & i) << 2))) >>>
                  4) |
                ((252645135 & i) << 4))) >>>
              8) |
            ((16711935 & i) << 8)),
            (e.rev15[t] = ((i >>> 16) | (i << 16)) >>> 17));
        }
        function a(e, t, i) {
          for (; 0 != t--; ) e.push(0, i);
        }
        for (t = 0; t < 32; t++)
          ((e.ldef[t] = (e.of0[t] << 3) | e.exb[t]),
            (e.ddef[t] = (e.df0[t] << 4) | e.dxb[t]));
        (a(e.fltree, 144, 8),
          a(e.fltree, 112, 9),
          a(e.fltree, 24, 7),
          a(e.fltree, 8, 8),
          Zt.F.makeCodes(e.fltree, 9),
          Zt.F.codes2map(e.fltree, 9, e.flmap),
          Zt.F.revCodes(e.fltree, 9),
          a(e.fdtree, 32, 5),
          Zt.F.makeCodes(e.fdtree, 5),
          Zt.F.codes2map(e.fdtree, 5, e.fdmap),
          Zt.F.revCodes(e.fdtree, 5),
          a(e.itree, 19, 0),
          a(e.ltree, 286, 0),
          a(e.dtree, 30, 0),
          a(e.ttree, 320, 0));
      })());
    var jt = Object.defineProperty,
      zt = (e, t) => jt(e, "name", { value: t, configurable: !0 });
    function Yt(e) {
      let t, i, a, r;
      const o = e.length;
      let n = 0;
      for (a = 0; a < o; a++)
        (55296 == (64512 & (t = e.charCodeAt(a))) &&
          a + 1 < o &&
          56320 == (64512 & (i = e.charCodeAt(a + 1))) &&
          ((t = 65536 + ((t - 55296) << 10) + (i - 56320)), a++),
          (n += t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4));
      const s = new Uint8Array(n);
      for (r = 0, a = 0; r < n; a++)
        (55296 == (64512 & (t = e.charCodeAt(a))) &&
          a + 1 < o &&
          56320 == (64512 & (i = e.charCodeAt(a + 1))) &&
          ((t = 65536 + ((t - 55296) << 10) + (i - 56320)), a++),
          t < 128
            ? (s[r++] = t)
            : t < 2048
              ? ((s[r++] = 192 | (t >>> 6)), (s[r++] = 128 | (63 & t)))
              : t < 65536
                ? ((s[r++] = 224 | (t >>> 12)),
                  (s[r++] = 128 | ((t >>> 6) & 63)),
                  (s[r++] = 128 | (63 & t)))
                : ((s[r++] = 240 | (t >>> 18)),
                  (s[r++] = 128 | ((t >>> 12) & 63)),
                  (s[r++] = 128 | ((t >>> 6) & 63)),
                  (s[r++] = 128 | (63 & t))));
      return s;
    }
    (zt(function (...e) {
      let t = 0;
      for (const i of e) t += i.length;
      let i = 0;
      const a = new Uint8Array(t);
      for (const t of e) (a.set(t, i), (i += t.length));
      return a;
    }, "concatenate"),
      zt(Yt, "string2buffer"));
    var Qt = Object.defineProperty;
    function qt(e) {
      const t = Yt(e);
      return {
        blob: new Blob([Kt.exports.deflate(t)], {
          type: "application/octet-stream",
        }),
        rawSize: t.byteLength,
      };
    }
    ((e, t) => Qt(e, "name", { value: t, configurable: !0 }))(qt, "compress");
    var $t = Object.defineProperty;
    function Jt(e, t) {
      const i = {};
      if (!e) return i;
      const a = e;
      try {
        for (const e in a)
          a[e] && "object" == typeof a[e]
            ? (i[`${t ? `${t}.` : ""}${e}`] = JSON.stringify(a[e]))
            : (i[`${t ? `${t}.` : ""}${e}`] = String(a[e]));
      } catch (e) {}
      return i;
    }
    ((e, t) => $t(e, "name", { value: t, configurable: !0 }))(
      Jt,
      "flattenObject",
    );
    var ei = Object.defineProperty,
      ti = Object.getOwnPropertySymbols,
      ii = Object.prototype.hasOwnProperty,
      ai = Object.prototype.propertyIsEnumerable,
      ri = (e, t, i) =>
        t in e
          ? ei(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: i,
            })
          : (e[t] = i),
      oi = (e, t) => {
        for (var i in t || (t = {})) ii.call(t, i) && ri(e, i, t[i]);
        if (ti) for (var i of ti(t)) ai.call(t, i) && ri(e, i, t[i]);
        return e;
      },
      ni = (e, t, i) => (ri(e, "symbol" != typeof t ? t + "" : t, i), i),
      si = Object.defineProperty;
    class ci extends Bt {
      constructor(e) {
        (super(e),
          ni(this, "_queue", []),
          ni(this, "_slsConfig"),
          ni(this, "_flushTimer", null),
          ni(this, "_batchingInterval", 3e3),
          ni(this, "_maxBatchSize", 10),
          ni(this, "_formatter"),
          (this.options = e),
          "number" == typeof e.batchingInterval &&
            (this._batchingInterval =
              e.batchingInterval >= 0 ? e.batchingInterval : 0),
          "number" == typeof e.maxBatchSize &&
            (this._maxBatchSize = e.maxBatchSize >= 1 ? e.maxBatchSize : 1),
          (this._slsConfig = e.slsConfig),
          (this._formatter = e.formatter));
      }
      outputEntry(e) {
        e.level < this.level || this.enqueueEntry(e);
      }
      flush() {
        if (this._queue.length) {
          const e = [...this._queue];
          this._queue.splice(0, this._queue.length);
          const t = this.encloseEntries(e);
          this.postSLSMessage(t);
        }
      }
      getEndpointURL() {
        const { logstore: e, project: t, host: i } = this._slsConfig;
        return `//${t}.${i}/logstores/${e}/track`;
      }
      convertEntryToSLSLog(e) {
        const t = {
          time: `${new Date(e.timestamp).toISOString()}`,
          level: T(e.level),
          topic: e.topic,
          message: this._ensureMessageAsString(e.message),
        };
        return (
          e.data &&
            (this.options.flattenData
              ? Object.assign(t, Jt(e.data, "data"))
              : (t.data = this._ensureMessageAsString(e.data))),
          e.context && Object.assign(t, Jt(e.context)),
          e.error &&
            ((t["error.name"] = e.error.name),
            (t["error.message"] = e.error.message),
            e.error.stack && (t["error.stack"] = e.error.stack)),
          this._formatter && this._formatter(e, t),
          t
        );
      }
      enqueueEntry(e) {
        this._flushTimer &&
          (window.clearTimeout(this._flushTimer), (this._flushTimer = null));
        const t = this.convertEntryToSLSLog(e);
        (this._queue.push(t),
          this._queue.length > this._maxBatchSize
            ? this.flush()
            : (this._flushTimer = window.setTimeout(() => {
                this.flush();
              }, this._batchingInterval)));
      }
      encloseEntries(e) {
        return {
          __topic__: this.options.appName || "user",
          __source__: window.location.host,
          __logs__: e,
          __tags__: oi({}, Jt(this.metadata)),
        };
      }
      postSLSMessage(e) {
        const t = this.getEndpointURL();
        let i = JSON.stringify(e);
        const a = i.length,
          r = { "x-log-apiversion": "0.6.0", "x-log-bodyrawsize": String(a) };
        if (a > 10240) {
          r["x-log-compresstype"] = "deflate";
          const e = qt(i);
          ((i = e.blob), (r["x-log-bodyrawsize"] = String(e.rawSize)));
        }
        fetch(t, { body: i, headers: r, method: "POST" }).catch(() => {});
      }
      _ensureMessageAsString(e) {
        if ("string" == typeof e) return e;
        try {
          return JSON.stringify(e);
        } catch (e) {
          return "<TypeError> Unexcept log message type";
        }
      }
    }
    ((e, t) => si(e, "name", { value: t, configurable: !0 }))(
      ci,
      "SLSTransport",
    );
    var li = i(53),
      ui = i.n(li),
      hi = (function () {
        function e(e, t, i) {
          this._logger = void 0;
          var r = [
            new Vt({ level: a.Info }),
            new ci({ level: a.Warn, slsConfig: e }),
          ];
          if (!i.ua)
            try {
              var o = new ui.a(navigator.userAgent);
              i.ua = JSON.stringify(o);
            } catch (e) {
              console.info(e);
            }
          this._logger = _({ topic: t, transports: r, metadata: i });
        }
        var t = e.prototype;
        return (
          (t.info = function (e, t) {
            this._logger.log(a.Info, e, t);
          }),
          (t.warn = function (e, t) {
            this._logger.log(a.Warn, e, t);
          }),
          (t.error = function (e, t, i) {
            this._logger.log(a.Error, e, t, i);
          }),
          e
        );
      })(),
      di = (function () {
        function e(e, t, i) {
          (void 0 === i && (i = "prod"),
            (this.slsConfig = void 0),
            (this.topic = void 0),
            (this.env = void 0),
            (this.loggers = {}),
            (this.slsConfig = e),
            (this.topic = t),
            (this.env = i));
        }
        var t = e.prototype;
        return (
          (t.register = function (e, t) {
            this.loggers[e] ||
              (this.loggers[e] = new hi(
                this.slsConfig,
                this.topic,
                f()({}, t, {
                  url: window.location ? window.location.href : "",
                  env: this.env,
                }),
              ));
          }),
          (t.getInstance = function (e) {
            if (!this.loggers[e])
              throw new Error("[" + e + "] instance not found");
            return this.loggers[e];
          }),
          e
        );
      })();
    (i.d(t, "insertScript", function () {
      return bi;
    }),
      i.d(t, "init", function () {
        return xi;
      }));
    var mi,
      pi,
      vi = new p.a({ pid: "everywhere" }),
      fi = {
        host: "cn-wulanchabu.log.aliyuncs.com",
        project: "sh-web-log",
        logstore: "customer",
      },
      Si = (function () {
        var e = u()(
          c.a.mark(function e(t) {
            return c.a.wrap(function (e) {
              for (;;)
                switch ((e.prev = e.next)) {
                  case 0:
                    return e.abrupt(
                      "return",
                      new Promise(function (e, i) {
                        var a = new XMLHttpRequest(),
                          r =
                            "prod" === t
                              ? "//everyhelp.cdn.taobao.com/widget/queryServiceStrategy"
                              : "//pre-everyhelp.taobao.com/widget/queryServiceStrategy";
                        (a.open("get", r, !0),
                          (a.onreadystatechange = function () {
                            if (4 === a.readyState) {
                              var t = a.responseText;
                              if (200 === a.status) {
                                var o = JSON.parse(t);
                                o && o.success && o.payload
                                  ? e(o.payload)
                                  : i(
                                      "[C-1] API Error "
                                        .concat(r, " ")
                                        .concat(Si.name, " ")
                                        .concat(JSON.stringify(o)),
                                    );
                              } else
                                i(
                                  "[C-2] API Error "
                                    .concat(r, " ")
                                    .concat(Si.name, " ")
                                    .concat(JSON.stringify(t)),
                                );
                            }
                          }),
                          (a.onerror = function (e) {
                            i("[C-3] API Error ".concat(r, " ").concat(e));
                          }),
                          a.send());
                      }),
                    );
                  case 1:
                  case "end":
                    return e.stop();
                }
            }, e);
          }),
        );
        return function (t) {
          return e.apply(this, arguments);
        };
      })(),
      Ti = (function () {
        var e = u()(
          c.a.mark(function e(t) {
            return c.a.wrap(function (e) {
              for (;;)
                switch ((e.prev = e.next)) {
                  case 0:
                    return e.abrupt(
                      "return",
                      new Promise(function (e, i) {
                        var a = new XMLHttpRequest();
                        a.withCredentials = !0;
                        var r = encodeURIComponent(location.href),
                          o = "?referer=".concat(r),
                          n =
                            "prod" === t
                              ? "//everyhelp.taobao.com/version/getWidgetVersion".concat(
                                  o,
                                )
                              : "//pre-everyhelp.taobao.com/version/getWidgetVersion".concat(
                                  o,
                                );
                        (a.open("get", n, !0),
                          (a.onreadystatechange = function () {
                            if (4 === a.readyState) {
                              var t = a.responseText;
                              if (200 === a.status) {
                                var r = JSON.parse(t);
                                r && r.success && r.payload
                                  ? e(r.payload)
                                  : i(
                                      "[C-4] API Error "
                                        .concat(n, " ")
                                        .concat(JSON.stringify(r), " ")
                                        .concat(JSON.stringify(t)),
                                    );
                              } else
                                i(
                                  "[C-5] API Error "
                                    .concat(n, " ")
                                    .concat(a.status, " ")
                                    .concat(a.statusText),
                                );
                            }
                          }),
                          (a.onerror = function (e) {
                            i("[C-6] API Error ".concat(n, " ").concat(e));
                          }),
                          a.send());
                      }),
                    );
                  case 1:
                  case "end":
                    return e.stop();
                }
            }, e);
          }),
        );
        return function (t) {
          return e.apply(this, arguments);
        };
      })(),
      bi = function (e) {
        var t =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : "script";
        return new Promise(function (i, a) {
          var r = document.createElement(t);
          ((r.charset = "utf-8"),
            (r.crossOrigin = "true"),
            "script" === t && (r.src = e),
            "link" === t && ((r.rel = "stylesheet"), (r.href = e)),
            (r.onload = i),
            (r.onerror = function () {
              a("Load Error: ".concat(e));
            }),
            document.head.appendChild(r));
        });
      },
      gi = "everywhere-widget-placeholder",
      yi = function () {
        var e =
            arguments.length > 0 && void 0 !== arguments[0]
              ? arguments[0]
              : "prod",
          t = document.getElementsByClassName(gi)[0];
        t
          ? console.error && console.error("请确认万象挂件是否已被初始化过")
          : (((t = document.createElement("div")).innerHTML =
              '\n    <div class="aw-window" style="cursor: pointer">\n      <div class="aw-window__main" style="position: fixed; top: 160px; right: 10px;">\n        <div class="aw-window__avatar" style="position: relative; top: 10px; z-index: -1">\n          <img style="display: block; width: 50px" src="assets/img/TB1zXnCKVXXXXc5XVXXXXXXXXXX-50-50.png" />\n        </div>\n        <div class="content" style="width: 50px; height: 50px; line-height: 50px; background: #14a4ff; color: #fff; text-align: center; border-radius: 10px; box-shadow: 0 10px 20px rgba(0,0,0,.3)">...</div>\n      </div>\n    </div>'),
            (t.className = gi),
            document.body.appendChild(t),
            t.addEventListener("click", function () {
              wi(e);
            }));
      },
      Ci = (function () {
        var e = u()(
          c.a.mark(function e() {
            var t,
              i,
              a,
              r,
              o,
              s,
              l,
              u = arguments;
            return c.a.wrap(
              function (e) {
                for (;;)
                  switch ((e.prev = e.next)) {
                    case 0:
                      return (
                        (t = u.length > 0 && void 0 !== u[0] ? u[0] : "prod"),
                        (i = "1.0.50::everywhere"),
                        (e.prev = 2),
                        (e.next = 5),
                        Ti(t)
                      );
                    case 5:
                      ((i = e.sent), (e.next = 12));
                      break;
                    case 8:
                      ((e.prev = 8),
                        (e.t0 = e.catch(2)),
                        mi && mi.error(e.t0),
                        (c = "getWidgetVersion"),
                        (h = void 0),
                        ((h = new XMLHttpRequest()).withCredentials = !0),
                        h.open(
                          "get",
                          "//everyhelp.taobao.com/api/monitor?api=".concat(c),
                          !0,
                        ),
                        (h.onerror = function () {
                          mi && mi.error("report monitor error");
                        }),
                        h.send());
                    case 12:
                      if (
                        ((a = i.split("::")),
                        (r = n()(a, 2)),
                        (o = r[0]),
                        (s = r[1]),
                        (l = "pre" === t ? "dev." : ""),
                        (e.prev = 14),
                        "servicehall" !== s)
                      ) {
                        e.next = 20;
                        break;
                      }
                      return (
                        (e.next = 18),
                        // bi(
                        //   "//"
                        //     .concat(
                        //       l,
                        //       "g.alicdn.com/service-hall/scenario-widget/",
                        //     )
                        //     .concat(o, "/index.js"),
                        // )
                      );
                    case 18:
                      e.next = 24;
                      break;
                    case 20:
                      return (
                        (e.next = 22),
                        // bi(
                        //   "//"
                        //     .concat(
                        //       l,
                        //       "g.alicdn.com/everywhere/everywhere-widget/",
                        //     )
                        //     .concat(o, "/index.css"),
                        //   "link",
                        // )
                      );
                    case 22:
                      return (
                        (e.next = 24),
                        // bi(
                        //   "//"
                        //     .concat(
                        //       l,
                        //       "g.alicdn.com/everywhere/everywhere-widget/",
                        //     )
                        //     .concat(o, "/index.js"),
                        // )
                      );
                    case 24:
                      e.next = 29;
                      break;
                    case 26:
                      ((e.prev = 26),
                        (e.t1 = e.catch(14)),
                        mi && mi.error(e.t1));
                    case 29:
                      if (!window.EW) {
                        e.next = 33;
                        break;
                      }
                      return e.abrupt("return", window.EW);
                    case 33:
                      if (!mi) {
                        e.next = 36;
                        break;
                      }
                      return (
                        mi.error("window.EW not found"),
                        e.abrupt("return", {
                          init: console.info,
                          refresh: console.info,
                          show: console.info,
                          getContents: console.info,
                          moveTo: console.info,
                          setTheme: console.info,
                          on: console.info,
                          off: console.info,
                          openDialog: console.info,
                        })
                      );
                    case 36:
                    case "end":
                      return e.stop();
                  }
                var c, h;
              },
              e,
              null,
              [
                [2, 8],
                [14, 26],
              ],
            );
          }),
        );
        return function () {
          return e.apply(this, arguments);
        };
      })(),
      wi = (function () {
        var e = u()(
          c.a.mark(function e() {
            var t,
              i,
              a,
              r = arguments;
            return c.a.wrap(function (e) {
              for (;;)
                switch ((e.prev = e.next)) {
                  case 0:
                    return (
                      (t = r.length > 0 && void 0 !== r[0] ? r[0] : "prod"),
                      (e.next = 3),
                      Ci(t)
                    );
                  case 3:
                    ((i = e.sent),
                      pi &&
                        i &&
                        ((a =
                          document.getElementsByClassName(
                            gi,
                          )[0]).parentElement.removeChild(a),
                        i.init(pi),
                        (pi = void 0)));
                  case 5:
                  case "end":
                    return e.stop();
                }
            }, e);
          }),
        );
        return function () {
          return e.apply(this, arguments);
        };
      })(),
      Gi = (function () {
        var e = u()(
          c.a.mark(function e() {
            var t;
            return c.a.wrap(function (e) {
              for (;;)
                switch ((e.prev = e.next)) {
                  case 0:
                    return (
                      (t = [
                        "init",
                        "refresh",
                        "show",
                        "getContents",
                        "moveTo",
                        "setTheme",
                        "openDialog",
                        "on",
                        "off",
                      ].reduce(function (e, t) {
                        return (
                          (e[t] = function (e) {
                            (("init" !== t && "refresh" !== t) || (pi = e),
                              "openDialog" === t &&
                                pi &&
                                wi().then(function () {
                                  setTimeout(function () {
                                    window.EW.openDialog(e);
                                  }, 2e3);
                                }));
                          }),
                          e
                        );
                      }, {})),
                      yi(),
                      (window.EW = t),
                      e.abrupt("return", t)
                    );
                  case 5:
                  case "end":
                    return e.stop();
                }
            }, e);
          }),
        );
        return function () {
          return e.apply(this, arguments);
        };
      })(),
      Hi = function (e) {
        var t = 0,
          i = d.a.get("everywhere_service_strategy");
        if (i) {
          var a = i.split("@"),
            r = n()(a, 2),
            o = r[0],
            s = r[1];
          o === e.layerVersion && "1" === s && (t = 1);
        }
        return t;
      },
      xi = (function () {
        var e = u()(
          c.a.mark(function e(t) {
            var i, a, r, o;
            return c.a.wrap(
              function (e) {
                for (;;)
                  switch ((e.prev = e.next)) {
                    case 0:
                      return (
                        (i = "prod"),
                        void 0 === t &&
                          -1 !== location.host.indexOf("pre") &&
                          (i = "pre"),
                        (a = new di(fi, "everywhere-entry", i)).register(
                          "everywhere-entry",
                          {},
                        ),
                        (mi = a.getInstance("everywhere-entry")),
                        (e.prev = 5),
                        (e.next = 8),
                        Si(i)
                      );
                    case 8:
                      if (0 !== (r = e.sent).serviceStrategyType) {
                        e.next = 11;
                        break;
                      }
                      return e.abrupt("return", Ci(i));
                    case 11:
                      if (1 !== r.serviceStrategyType) {
                        e.next = 13;
                        break;
                      }
                      return e.abrupt("return", Gi());
                    case 13:
                      if (2 !== r.serviceStrategyType) {
                        e.next = 24;
                        break;
                      }
                      if (
                        (r.layerVersion &&
                          (window.EVERYWHERE_STRATEGY_LAYER_VERSION =
                            r.layerVersion),
                        0 !== (o = Hi(r)))
                      ) {
                        e.next = 19;
                        break;
                      }
                      return (
                        vi.log({
                          code: 19,
                          msg: "分层服务模式-serviceCode-0",
                          sampleRate: 0.01,
                          c1: JSON.stringify(r),
                          c2: d.a.get("everywhere_service_strategy"),
                        }),
                        e.abrupt("return", Ci(i))
                      );
                    case 19:
                      if (1 !== o) {
                        e.next = 24;
                        break;
                      }
                      if (
                        (vi.log({
                          code: 19,
                          msg: "分层服务模式-serviceCode-1",
                          sampleRate: 0.01,
                          c1: JSON.stringify(r),
                          c2: d.a.get("everywhere_service_strategy"),
                        }),
                        1 !== r.layerServiceStage)
                      ) {
                        e.next = 23;
                        break;
                      }
                      return e.abrupt("return", Gi());
                    case 23:
                    case 24:
                      return e.abrupt("return", Ci(i));
                    case 27:
                      return (
                        (e.prev = 27),
                        (e.t0 = e.catch(5)),
                        mi && mi.error("Unknow Error", [], e.t0),
                        e.abrupt("return", Ci(i))
                      );
                    case 31:
                    case "end":
                      return e.stop();
                  }
              },
              e,
              null,
              [[5, 27]],
            );
          }),
        );
        return function (t) {
          return e.apply(this, arguments);
        };
      })();
  },
]);
