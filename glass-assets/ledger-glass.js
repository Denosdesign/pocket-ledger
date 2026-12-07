// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var ee = Array.isArray;
	function S() {}
	var C = {
		H: null,
		A: null,
		T: null,
		S: null
	}, w = Object.prototype.hasOwnProperty;
	function te(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ne(e, t) {
		return te(e.type, t, e.props);
	}
	function T(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function re(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var E = /\/+/g;
	function D(e, t) {
		return typeof e == "object" && e && e.key != null ? re("" + e.key) : t.toString(36);
	}
	function ie(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(S, S) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function O(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, O(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + D(e, 0) : a, ee(o) ? (i = "", c != null && (i = c.replace(E, "$&/") + "/"), O(o, r, i, "", function(e) {
			return e;
		})) : o != null && (T(o) && (o = ne(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(E, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ee(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + D(a, u), c += O(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + D(a, u++), c += O(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return O(ie(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function k(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return O(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ae(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var A = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, j = {
		map: k,
		forEach: function(e, t, n) {
			k(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return k(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return k(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!T(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = j, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return C.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !w.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return te(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) w.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return te(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = T, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ae
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = C.T, n = {};
		C.T = n;
		try {
			var r = e(), i = C.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(S, A);
		} catch (e) {
			A(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), C.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return C.H.useCacheRefresh();
	}, e.use = function(e) {
		return C.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return C.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return C.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return C.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return C.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return C.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return C.H.useEffectEvent(e);
	}, e.useId = function() {
		return C.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return C.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return C.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return C.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return C.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return C.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return C.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return C.H.useRef(e);
	}, e.useState = function(e) {
		return C.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return C.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return C.H.useTransition();
	}, e.version = "19.2.8";
})), u = /* @__PURE__ */ o(((e, t) => {
	process.env.NODE_ENV !== "production" && (function() {
		function n(e, t) {
			Object.defineProperty(a.prototype, e, { get: function() {
				console.warn("%s(...) is deprecated in plain JavaScript React classes. %s", t[0], t[1]);
			} });
		}
		function r(e) {
			return typeof e != "object" || !e ? null : (e = de && e[de] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function i(e, t) {
			e = (e = e.constructor) && (e.displayName || e.name) || "ReactClass";
			var n = e + "." + t;
			fe[n] || (console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", t, e), fe[n] = !0);
		}
		function a(e, t, n) {
			this.props = e, this.context = t, this.refs = me, this.updater = n || pe;
		}
		function o() {}
		function s(e, t, n) {
			this.props = e, this.context = t, this.refs = me, this.updater = n || pe;
		}
		function c() {}
		function l(e) {
			return "" + e;
		}
		function u(e) {
			try {
				l(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var n = t.error, r = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return n.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", r), l(e);
			}
		}
		function d(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === _e ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case j: return "Fragment";
				case oe: return "Profiler";
				case M: return "StrictMode";
				case F: return "Suspense";
				case ce: return "SuspenseList";
				case ue: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case A: return "Portal";
				case se: return e.displayName || "Context";
				case N: return (e._context.displayName || "Context") + ".Consumer";
				case P:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case le: return t = e.displayName || null, t === null ? d(e.type) || "Memo" : t;
				case I:
					t = e._payload, e = e._init;
					try {
						return d(e(t));
					} catch {}
			}
			return null;
		}
		function f(e) {
			if (e === j) return "<>";
			if (typeof e == "object" && e && e.$$typeof === I) return "<...>";
			try {
				var t = d(e);
				return t ? "<" + t + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function p() {
			var e = R.A;
			return e === null ? null : e.getOwner();
		}
		function m() {
			return Error("react-stack-top-frame");
		}
		function h(e) {
			if (ve.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function g(e, t) {
			function n() {
				be || (be = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function _() {
			var e = d(this.type);
			return xe[e] || (xe[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function v(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: ae,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: _
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function y(e, t) {
			return t = v(e.type, t, e.props, e._owner, e._debugStack, e._debugTask), e._store && (t._store.validated = e._store.validated), t;
		}
		function b(e) {
			x(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === I && (e._payload.status === "fulfilled" ? x(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function x(e) {
			return typeof e == "object" && !!e && e.$$typeof === ae;
		}
		function ee(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}
		function S(e, t) {
			return typeof e == "object" && e && e.key != null ? (u(e.key), ee("" + e.key)) : t.toString(36);
		}
		function C(e) {
			switch (e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
				default: switch (typeof e.status == "string" ? e.then(c, c) : (e.status = "pending", e.then(function(t) {
					e.status === "pending" && (e.status = "fulfilled", e.value = t);
				}, function(t) {
					e.status === "pending" && (e.status = "rejected", e.reason = t);
				})), e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
				}
			}
			throw e;
		}
		function w(e, t, n, i, a) {
			var o = typeof e;
			(o === "undefined" || o === "boolean") && (e = null);
			var s = !1;
			if (e === null) s = !0;
			else switch (o) {
				case "bigint":
				case "string":
				case "number":
					s = !0;
					break;
				case "object": switch (e.$$typeof) {
					case ae:
					case A:
						s = !0;
						break;
					case I: return s = e._init, w(s(e._payload), t, n, i, a);
				}
			}
			if (s) {
				s = e, a = a(s);
				var c = i === "" ? "." + S(s, 0) : i;
				return ge(a) ? (n = "", c != null && (n = c.replace(we, "$&/") + "/"), w(a, t, n, "", function(e) {
					return e;
				})) : a != null && (x(a) && (a.key != null && (s && s.key === a.key || u(a.key)), n = y(a, n + (a.key == null || s && s.key === a.key ? "" : ("" + a.key).replace(we, "$&/") + "/") + c), i !== "" && s != null && x(s) && s.key == null && s._store && !s._store.validated && (n._store.validated = 2), a = n), t.push(a)), 1;
			}
			if (s = 0, c = i === "" ? "." : i + ":", ge(e)) for (var l = 0; l < e.length; l++) i = e[l], o = c + S(i, l), s += w(i, t, n, o, a);
			else if (l = r(e), typeof l == "function") for (l === e.entries && (B || console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), B = !0), e = l.call(e), l = 0; !(i = e.next()).done;) i = i.value, o = c + S(i, l++), s += w(i, t, n, o, a);
			else if (o === "object") {
				if (typeof e.then == "function") return w(C(e), t, n, i, a);
				throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
			}
			return s;
		}
		function te(e, t, n) {
			if (e == null) return e;
			var r = [], i = 0;
			return w(e, r, "", "", function(e) {
				return t.call(n, e, i++);
			}), r;
		}
		function ne(e) {
			if (e._status === -1) {
				var t = e._ioInfo;
				t != null && (t.start = t.end = performance.now()), t = e._result;
				var n = t();
				if (n.then(function(t) {
					if (e._status === 0 || e._status === -1) {
						e._status = 1, e._result = t;
						var r = e._ioInfo;
						r != null && (r.end = performance.now()), n.status === void 0 && (n.status = "fulfilled", n.value = t);
					}
				}, function(t) {
					if (e._status === 0 || e._status === -1) {
						e._status = 2, e._result = t;
						var r = e._ioInfo;
						r != null && (r.end = performance.now()), n.status === void 0 && (n.status = "rejected", n.reason = t);
					}
				}), t = e._ioInfo, t != null) {
					t.value = n;
					var r = n.displayName;
					typeof r == "string" && (t.name = r);
				}
				e._status === -1 && (e._status = 0, e._result = n);
			}
			if (e._status === 1) return t = e._result, t === void 0 && console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?", t), "default" in t || console.error("lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))", t), t.default;
			throw e._result;
		}
		function T() {
			var e = R.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		function re() {
			R.asyncTransitions--;
		}
		function E(e) {
			if (De === null) try {
				var n = ("require" + Math.random()).slice(0, 7);
				De = (t && t[n]).call(t, "timers").setImmediate;
			} catch {
				De = function(e) {
					!1 === Ee && (Ee = !0, typeof MessageChannel > "u" && console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
					var t = new MessageChannel();
					t.port1.onmessage = e, t.port2.postMessage(void 0);
				};
			}
			return De(e);
		}
		function D(e) {
			return 1 < e.length && typeof AggregateError == "function" ? AggregateError(e) : e[0];
		}
		function ie(e, t) {
			t !== Oe - 1 && console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), Oe = t;
		}
		function O(e, t, n) {
			var r = R.actQueue;
			if (r !== null) {
				if (r.length !== 0) try {
					k(r), E(function() {
						return O(e, t, n);
					});
					return;
				} catch (e) {
					R.thrownErrors.push(e);
				}
				else R.actQueue = null;
			}
			0 < R.thrownErrors.length ? (r = D(R.thrownErrors), R.thrownErrors.length = 0, n(r)) : t(e);
		}
		function k(e) {
			if (!Ae) {
				Ae = !0;
				var t = 0;
				try {
					for (; t < e.length; t++) {
						var n = e[t];
						do {
							R.didUsePromise = !1;
							var r = n(!1);
							if (r !== null) {
								if (R.didUsePromise) {
									e[t] = n, e.splice(0, t);
									return;
								}
								n = r;
							} else break;
						} while (1);
					}
					e.length = 0;
				} catch (n) {
					e.splice(0, t + 1), R.thrownErrors.push(n);
				} finally {
					Ae = !1;
				}
			}
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var ae = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), M = Symbol.for("react.strict_mode"), oe = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), se = Symbol.for("react.context"), P = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), ce = Symbol.for("react.suspense_list"), le = Symbol.for("react.memo"), I = Symbol.for("react.lazy"), ue = Symbol.for("react.activity"), de = Symbol.iterator, fe = {}, pe = {
			isMounted: function() {
				return !1;
			},
			enqueueForceUpdate: function(e) {
				i(e, "forceUpdate");
			},
			enqueueReplaceState: function(e) {
				i(e, "replaceState");
			},
			enqueueSetState: function(e) {
				i(e, "setState");
			}
		}, L = Object.assign, me = {};
		Object.freeze(me), a.prototype.isReactComponent = {}, a.prototype.setState = function(e, t) {
			if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
			this.updater.enqueueSetState(this, e, t, "setState");
		}, a.prototype.forceUpdate = function(e) {
			this.updater.enqueueForceUpdate(this, e, "forceUpdate");
		};
		var he = {
			isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
			replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
		};
		for (Me in he) he.hasOwnProperty(Me) && n(Me, he[Me]);
		o.prototype = a.prototype, he = s.prototype = new o(), he.constructor = s, L(he, a.prototype), he.isPureReactComponent = !0;
		var ge = Array.isArray, _e = Symbol.for("react.client.reference"), R = {
			H: null,
			A: null,
			T: null,
			S: null,
			actQueue: null,
			asyncTransitions: 0,
			isBatchingLegacy: !1,
			didScheduleLegacyUpdate: !1,
			didUsePromise: !1,
			thrownErrors: [],
			getCurrentStack: null,
			recentlyCreatedOwnerStacks: 0
		}, ve = Object.prototype.hasOwnProperty, ye = console.createTask ? console.createTask : function() {
			return null;
		};
		he = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var be, z, xe = {}, Se = he.react_stack_bottom_frame.bind(he, m)(), Ce = ye(f(m)), B = !1, we = /\/+/g, Te = typeof reportError == "function" ? reportError : function(e) {
			if (typeof window == "object" && typeof window.ErrorEvent == "function") {
				var t = new window.ErrorEvent("error", {
					bubbles: !0,
					cancelable: !0,
					message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
					error: e
				});
				if (!window.dispatchEvent(t)) return;
			} else if (typeof process == "object" && typeof process.emit == "function") {
				process.emit("uncaughtException", e);
				return;
			}
			console.error(e);
		}, Ee = !1, De = null, Oe = 0, ke = !1, Ae = !1, je = typeof queueMicrotask == "function" ? function(e) {
			queueMicrotask(function() {
				return queueMicrotask(e);
			});
		} : E;
		he = Object.freeze({
			__proto__: null,
			c: function(e) {
				return T().useMemoCache(e);
			}
		});
		var Me = {
			map: te,
			forEach: function(e, t, n) {
				te(e, function() {
					t.apply(this, arguments);
				}, n);
			},
			count: function(e) {
				var t = 0;
				return te(e, function() {
					t++;
				}), t;
			},
			toArray: function(e) {
				return te(e, function(e) {
					return e;
				}) || [];
			},
			only: function(e) {
				if (!x(e)) throw Error("React.Children.only expected to receive a single React element child.");
				return e;
			}
		};
		e.Activity = ue, e.Children = Me, e.Component = a, e.Fragment = j, e.Profiler = oe, e.PureComponent = s, e.StrictMode = M, e.Suspense = F, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = R, e.__COMPILER_RUNTIME = he, e.act = function(e) {
			var t = R.actQueue, n = Oe;
			Oe++;
			var r = R.actQueue = t === null ? [] : t, i = !1;
			try {
				var a = e();
			} catch (e) {
				R.thrownErrors.push(e);
			}
			if (0 < R.thrownErrors.length) throw ie(t, n), e = D(R.thrownErrors), R.thrownErrors.length = 0, e;
			if (typeof a == "object" && a && typeof a.then == "function") {
				var o = a;
				return je(function() {
					i || ke || (ke = !0, console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
				}), { then: function(e, a) {
					i = !0, o.then(function(i) {
						if (ie(t, n), n === 0) {
							try {
								k(r), E(function() {
									return O(i, e, a);
								});
							} catch (e) {
								R.thrownErrors.push(e);
							}
							if (0 < R.thrownErrors.length) {
								var o = D(R.thrownErrors);
								R.thrownErrors.length = 0, a(o);
							}
						} else e(i);
					}, function(e) {
						ie(t, n), 0 < R.thrownErrors.length && (e = D(R.thrownErrors), R.thrownErrors.length = 0), a(e);
					});
				} };
			}
			var s = a;
			if (ie(t, n), n === 0 && (k(r), r.length !== 0 && je(function() {
				i || ke || (ke = !0, console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"));
			}), R.actQueue = null), 0 < R.thrownErrors.length) throw e = D(R.thrownErrors), R.thrownErrors.length = 0, e;
			return { then: function(e, t) {
				i = !0, n === 0 ? (R.actQueue = r, E(function() {
					return O(s, e, t);
				})) : e(s);
			} };
		}, e.cache = function(e) {
			return function() {
				return e.apply(null, arguments);
			};
		}, e.cacheSignal = function() {
			return null;
		}, e.captureOwnerStack = function() {
			var e = R.getCurrentStack;
			return e === null ? null : e();
		}, e.cloneElement = function(e, t, n) {
			if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
			var r = L({}, e.props), i = e.key, a = e._owner;
			if (t != null) {
				var o;
				a: {
					if (ve.call(t, "ref") && (o = Object.getOwnPropertyDescriptor(t, "ref").get) && o.isReactWarning) {
						o = !1;
						break a;
					}
					o = t.ref !== void 0;
				}
				for (s in o && (a = p()), h(t) && (u(t.key), i = "" + t.key), t) !ve.call(t, s) || s === "key" || s === "__self" || s === "__source" || s === "ref" && t.ref === void 0 || (r[s] = t[s]);
			}
			var s = arguments.length - 2;
			if (s === 1) r.children = n;
			else if (1 < s) {
				o = Array(s);
				for (var c = 0; c < s; c++) o[c] = arguments[c + 2];
				r.children = o;
			}
			for (r = v(e.type, i, r, a, e._debugStack, e._debugTask), i = 2; i < arguments.length; i++) b(arguments[i]);
			return r;
		}, e.createContext = function(e) {
			return e = {
				$$typeof: se,
				_currentValue: e,
				_currentValue2: e,
				_threadCount: 0,
				Provider: null,
				Consumer: null
			}, e.Provider = e, e.Consumer = {
				$$typeof: N,
				_context: e
			}, e._currentRenderer = null, e._currentRenderer2 = null, e;
		}, e.createElement = function(e, t, n) {
			for (var r = 2; r < arguments.length; r++) b(arguments[r]);
			r = {};
			var i = null;
			if (t != null) for (c in z || !("__self" in t) || "key" in t || (z = !0, console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")), h(t) && (u(t.key), i = "" + t.key), t) ve.call(t, c) && c !== "key" && c !== "__self" && c !== "__source" && (r[c] = t[c]);
			var a = arguments.length - 2;
			if (a === 1) r.children = n;
			else if (1 < a) {
				for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
				Object.freeze && Object.freeze(o), r.children = o;
			}
			if (e && e.defaultProps) for (c in a = e.defaultProps, a) r[c] === void 0 && (r[c] = a[c]);
			i && g(r, typeof e == "function" ? e.displayName || e.name || "Unknown" : e);
			var c = 1e4 > R.recentlyCreatedOwnerStacks++;
			return v(e, i, r, p(), c ? Error("react-stack-top-frame") : Se, c ? ye(f(e)) : Ce);
		}, e.createRef = function() {
			var e = { current: null };
			return Object.seal(e), e;
		}, e.forwardRef = function(e) {
			e != null && e.$$typeof === le ? console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof e == "function" ? e.length !== 0 && e.length !== 2 && console.error("forwardRef render functions accept exactly two parameters: props and ref. %s", e.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.") : console.error("forwardRef requires a render function but was given %s.", e === null ? "null" : typeof e), e != null && e.defaultProps != null && console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");
			var t = {
				$$typeof: P,
				render: e
			}, n;
			return Object.defineProperty(t, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return n;
				},
				set: function(t) {
					n = t, e.name || e.displayName || (Object.defineProperty(e, "name", { value: t }), e.displayName = t);
				}
			}), t;
		}, e.isValidElement = x, e.lazy = function(e) {
			e = {
				_status: -1,
				_result: e
			};
			var t = {
				$$typeof: I,
				_payload: e,
				_init: ne
			}, n = {
				name: "lazy",
				start: -1,
				end: -1,
				value: null,
				owner: null,
				debugStack: Error("react-stack-top-frame"),
				debugTask: console.createTask ? console.createTask("lazy()") : null
			};
			return e._ioInfo = n, t._debugInfo = [{ awaited: n }], t;
		}, e.memo = function(e, t) {
			e ?? console.error("memo: The first argument must be a component. Instead received: %s", e === null ? "null" : typeof e), t = {
				$$typeof: le,
				type: e,
				compare: t === void 0 ? null : t
			};
			var n;
			return Object.defineProperty(t, "displayName", {
				enumerable: !1,
				configurable: !0,
				get: function() {
					return n;
				},
				set: function(t) {
					n = t, e.name || e.displayName || (Object.defineProperty(e, "name", { value: t }), e.displayName = t);
				}
			}), t;
		}, e.startTransition = function(e) {
			var t = R.T, n = {};
			n._updatedFibers = /* @__PURE__ */ new Set(), R.T = n;
			try {
				var r = e(), i = R.S;
				i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && (R.asyncTransitions++, r.then(re, re), r.then(c, Te));
			} catch (e) {
				Te(e);
			} finally {
				t === null && n._updatedFibers && (e = n._updatedFibers.size, n._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")), t !== null && n.types !== null && (t.types !== null && t.types !== n.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), t.types = n.types), R.T = t;
			}
		}, e.unstable_useCacheRefresh = function() {
			return T().useCacheRefresh();
		}, e.use = function(e) {
			return T().use(e);
		}, e.useActionState = function(e, t, n) {
			return T().useActionState(e, t, n);
		}, e.useCallback = function(e, t) {
			return T().useCallback(e, t);
		}, e.useContext = function(e) {
			var t = T();
			return e.$$typeof === N && console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"), t.useContext(e);
		}, e.useDebugValue = function(e, t) {
			return T().useDebugValue(e, t);
		}, e.useDeferredValue = function(e, t) {
			return T().useDeferredValue(e, t);
		}, e.useEffect = function(e, t) {
			return e ?? console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"), T().useEffect(e, t);
		}, e.useEffectEvent = function(e) {
			return T().useEffectEvent(e);
		}, e.useId = function() {
			return T().useId();
		}, e.useImperativeHandle = function(e, t, n) {
			return T().useImperativeHandle(e, t, n);
		}, e.useInsertionEffect = function(e, t) {
			return e ?? console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"), T().useInsertionEffect(e, t);
		}, e.useLayoutEffect = function(e, t) {
			return e ?? console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"), T().useLayoutEffect(e, t);
		}, e.useMemo = function(e, t) {
			return T().useMemo(e, t);
		}, e.useOptimistic = function(e, t) {
			return T().useOptimistic(e, t);
		}, e.useReducer = function(e, t, n) {
			return T().useReducer(e, t, n);
		}, e.useRef = function(e) {
			return T().useRef(e);
		}, e.useState = function(e) {
			return T().useState(e);
		}, e.useSyncExternalStore = function(e, t, n) {
			return T().useSyncExternalStore(e, t, n);
		}, e.useTransition = function() {
			return T().useTransition();
		}, e.version = "19.2.8", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), d = /* @__PURE__ */ o(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? l() : u();
})), f = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, ee || (ee = !0, T());
			else {
				var t = n(l);
				t !== null && D(x, t.startTime - e);
			}
		}
	}
	var ee = !1, S = -1, C = 5, w = -1;
	function te() {
		return g ? !0 : !(e.unstable_now() - w < C);
	}
	function ne() {
		if (g = !1, ee) {
			var t = e.unstable_now();
			w = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(S), S = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && te());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && D(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? T() : ee = !1;
			}
		}
	}
	var T;
	if (typeof y == "function") T = function() {
		y(ne);
	};
	else if (typeof MessageChannel < "u") {
		var re = new MessageChannel(), E = re.port2;
		re.port1.onmessage = ne, T = function() {
			E.postMessage(null);
		};
	} else T = function() {
		_(ne, 0);
	};
	function D(t, n) {
		S = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : C = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(S), S = -1) : h = !0, D(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, ee || (ee = !0, T()))), r;
	}, e.unstable_shouldYield = te, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), p = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t() {
			if (x = !1, w) {
				var t = e.unstable_now();
				T = t;
				var n = !0;
				try {
					a: {
						y = !1, b && (b = !1, S(te), te = -1), v = !0;
						var a = _;
						try {
							b: {
								for (o(t), g = r(p); g !== null && !(g.expirationTime > t && c());) {
									var u = g.callback;
									if (typeof u == "function") {
										g.callback = null, _ = g.priorityLevel;
										var d = u(g.expirationTime <= t);
										if (t = e.unstable_now(), typeof d == "function") {
											g.callback = d, o(t), n = !0;
											break b;
										}
										g === r(p) && i(p), o(t);
									} else i(p);
									g = r(p);
								}
								if (g !== null) n = !0;
								else {
									var f = r(m);
									f !== null && l(s, f.startTime - t), n = !1;
								}
							}
							break a;
						} finally {
							g = null, _ = a, v = !1;
						}
						n = void 0;
					}
				} finally {
					n ? re() : w = !1;
				}
			}
		}
		function n(e, t) {
			var n = e.length;
			e.push(t);
			a: for (; 0 < n;) {
				var r = n - 1 >>> 1, i = e[r];
				if (0 < a(i, t)) e[r] = t, e[n] = i, n = r;
				else break a;
			}
		}
		function r(e) {
			return e.length === 0 ? null : e[0];
		}
		function i(e) {
			if (e.length === 0) return null;
			var t = e[0], n = e.pop();
			if (n !== t) {
				e[0] = n;
				a: for (var r = 0, i = e.length, o = i >>> 1; r < o;) {
					var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
					if (0 > a(c, n)) l < i && 0 > a(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
					else if (l < i && 0 > a(u, n)) e[r] = u, e[l] = n, r = l;
					else break a;
				}
			}
			return t;
		}
		function a(e, t) {
			var n = e.sortIndex - t.sortIndex;
			return n === 0 ? e.id - t.id : n;
		}
		function o(e) {
			for (var t = r(m); t !== null;) {
				if (t.callback === null) i(m);
				else if (t.startTime <= e) i(m), t.sortIndex = t.expirationTime, n(p, t);
				else break;
				t = r(m);
			}
		}
		function s(e) {
			if (b = !1, o(e), !y) {
				if (r(p) !== null) y = !0, w || (w = !0, re());
				else {
					var t = r(m);
					t !== null && l(s, t.startTime - e);
				}
			}
		}
		function c() {
			return x ? !0 : !(e.unstable_now() - T < ne);
		}
		function l(t, n) {
			te = ee(function() {
				t(e.unstable_now());
			}, n);
		}
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error()), e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
			var u = performance;
			e.unstable_now = function() {
				return u.now();
			};
		} else {
			var d = Date, f = d.now();
			e.unstable_now = function() {
				return d.now() - f;
			};
		}
		var p = [], m = [], h = 1, g = null, _ = 3, v = !1, y = !1, b = !1, x = !1, ee = typeof setTimeout == "function" ? setTimeout : null, S = typeof clearTimeout == "function" ? clearTimeout : null, C = typeof setImmediate < "u" ? setImmediate : null, w = !1, te = -1, ne = 5, T = -1;
		if (typeof C == "function") var re = function() {
			C(t);
		};
		else if (typeof MessageChannel < "u") {
			var E = new MessageChannel(), D = E.port2;
			E.port1.onmessage = t, re = function() {
				D.postMessage(null);
			};
		} else re = function() {
			ee(t, 0);
		};
		e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
			e.callback = null;
		}, e.unstable_forceFrameRate = function(e) {
			0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ne = 0 < e ? Math.floor(1e3 / e) : 5;
		}, e.unstable_getCurrentPriorityLevel = function() {
			return _;
		}, e.unstable_next = function(e) {
			switch (_) {
				case 1:
				case 2:
				case 3:
					var t = 3;
					break;
				default: t = _;
			}
			var n = _;
			_ = t;
			try {
				return e();
			} finally {
				_ = n;
			}
		}, e.unstable_requestPaint = function() {
			x = !0;
		}, e.unstable_runWithPriority = function(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 3:
				case 4:
				case 5: break;
				default: e = 3;
			}
			var n = _;
			_ = e;
			try {
				return t();
			} finally {
				_ = n;
			}
		}, e.unstable_scheduleCallback = function(t, i, a) {
			var o = e.unstable_now();
			switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, t) {
				case 1:
					var c = -1;
					break;
				case 2:
					c = 250;
					break;
				case 5:
					c = 1073741823;
					break;
				case 4:
					c = 1e4;
					break;
				default: c = 5e3;
			}
			return c = a + c, t = {
				id: h++,
				callback: i,
				priorityLevel: t,
				startTime: a,
				expirationTime: c,
				sortIndex: -1
			}, a > o ? (t.sortIndex = a, n(m, t), r(p) === null && t === r(m) && (b ? (S(te), te = -1) : b = !0, l(s, a - o))) : (t.sortIndex = c, n(p, t), y || v || (y = !0, w || (w = !0, re()))), t;
		}, e.unstable_shouldYield = c, e.unstable_wrapCallback = function(e) {
			var t = _;
			return function() {
				var n = _;
				_ = t;
				try {
					return e.apply(this, arguments);
				} finally {
					_ = n;
				}
			};
		}, typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), m = /* @__PURE__ */ o(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? f() : p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = d();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = c(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = c(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.8";
})), g = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t() {}
		function n(e) {
			return "" + e;
		}
		function r(e, t, r) {
			var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			try {
				n(i);
				var a = !1;
			} catch {
				a = !0;
			}
			return a && (console.error("The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", typeof Symbol == "function" && Symbol.toStringTag && i[Symbol.toStringTag] || i.constructor.name || "Object"), n(i)), {
				$$typeof: u,
				key: i == null ? null : "" + i,
				children: e,
				containerInfo: t,
				implementation: r
			};
		}
		function i(e, t) {
			if (e === "font") return "";
			if (typeof t == "string") return t === "use-credentials" ? t : "";
		}
		function a(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : "something with type \"" + typeof e + "\"";
		}
		function o(e) {
			return e === null ? "`null`" : e === void 0 ? "`undefined`" : e === "" ? "an empty string" : typeof e == "string" ? JSON.stringify(e) : typeof e == "number" ? "`" + e + "`" : "something with type \"" + typeof e + "\"";
		}
		function s() {
			var e = f.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var c = d(), l = {
			d: {
				f: t,
				r: function() {
					throw Error("Invalid form element. requestFormReset must be passed a form that was rendered by React.");
				},
				D: t,
				C: t,
				L: t,
				m: t,
				X: t,
				S: t,
				M: t
			},
			p: 0,
			findDOMNode: null
		}, u = Symbol.for("react.portal"), f = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, e.createPortal = function(e, t) {
			var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
			if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error("Target container is not a DOM element.");
			return r(e, t, null, n);
		}, e.flushSync = function(e) {
			var t = f.T, n = l.p;
			try {
				if (f.T = null, l.p = 2, e) return e();
			} finally {
				f.T = t, l.p = n, l.d.f() && console.error("flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.");
			}
		}, e.preconnect = function(e, t) {
			typeof e == "string" && e ? t != null && typeof t != "object" ? console.error("ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.", o(t)) : t != null && typeof t.crossOrigin != "string" && console.error("ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.", a(t.crossOrigin)) : console.error("ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e)), typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, l.d.C(e, t));
		}, e.prefetchDNS = function(e) {
			if (typeof e != "string" || !e) console.error("ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e));
			else if (1 < arguments.length) {
				var t = arguments[1];
				typeof t == "object" && t.hasOwnProperty("crossOrigin") ? console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", o(t)) : console.error("ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.", o(t));
			}
			typeof e == "string" && l.d.D(e);
		}, e.preinit = function(e, t) {
			if (typeof e == "string" && e ? typeof t != "object" || !t ? console.error("ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.", o(t)) : t.as !== "style" && t.as !== "script" && console.error("ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are \"style\" and \"script\".", o(t.as)) : console.error("ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.", a(e)), typeof e == "string" && t && typeof t.as == "string") {
				var n = t.as, r = i(n, t.crossOrigin), s = typeof t.integrity == "string" ? t.integrity : void 0, c = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
				n === "style" ? l.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
					crossOrigin: r,
					integrity: s,
					fetchPriority: c
				}) : n === "script" && l.d.X(e, {
					crossOrigin: r,
					integrity: s,
					fetchPriority: c,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0
				});
			}
		}, e.preinitModule = function(e, t) {
			var n = "";
			if (typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + a(t) + "." : t && "as" in t && t.as !== "script" && (n += " The `as` option encountered was " + o(t.as) + "."), n) console.error("ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s", n);
			else switch (n = t && typeof t.as == "string" ? t.as : "script", n) {
				case "script": break;
				default: n = o(n), console.error("ReactDOM.preinitModule(): Currently the only supported \"as\" type for this function is \"script\" but received \"%s\" instead. This warning was generated for `href` \"%s\". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)", n, e);
			}
			typeof e == "string" && (typeof t == "object" && t ? (t.as == null || t.as === "script") && (n = i(t.as, t.crossOrigin), l.d.M(e, {
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			})) : t ?? l.d.M(e));
		}, e.preload = function(e, t) {
			var n = "";
			if (typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), typeof t != "object" || !t ? n += " The `options` argument encountered was " + a(t) + "." : typeof t.as == "string" && t.as || (n += " The `as` option encountered was " + a(t.as) + "."), n && console.error("ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel=\"preload\" as=\"...\" />` tag.%s", n), typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
				n = t.as;
				var r = i(n, t.crossOrigin);
				l.d.L(e, n, {
					crossOrigin: r,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					type: typeof t.type == "string" ? t.type : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
					referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
					imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
					imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
					media: typeof t.media == "string" ? t.media : void 0
				});
			}
		}, e.preloadModule = function(e, t) {
			var n = "";
			typeof e == "string" && e || (n += " The `href` argument encountered was " + a(e) + "."), t !== void 0 && typeof t != "object" ? n += " The `options` argument encountered was " + a(t) + "." : t && "as" in t && typeof t.as != "string" && (n += " The `as` option encountered was " + a(t.as) + "."), n && console.error("ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel=\"modulepreload\" as=\"...\" />` tag.%s", n), typeof e == "string" && (t ? (n = i(t.as, t.crossOrigin), l.d.m(e, {
				as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
				crossOrigin: n,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0
			})) : l.d.m(e));
		}, e.requestFormReset = function(e) {
			l.d.r(e);
		}, e.unstable_batchedUpdates = function(e, t) {
			return e(t);
		}, e.useFormState = function(e, t, n) {
			return s().useFormState(e, t, n);
		}, e.useFormStatus = function() {
			return s().useHostTransitionStatus();
		}, e.version = "19.2.8", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), _ = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") {
			if (process.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	process.env.NODE_ENV === "production" ? (n(), t.exports = h()) : t.exports = g();
})), v = /* @__PURE__ */ o(((e) => {
	var t = m(), n = d(), r = _();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function f(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = f(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var p = Object.assign, h = Symbol.for("react.element"), g = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), ee = Symbol.for("react.consumer"), S = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), te = Symbol.for("react.suspense_list"), ne = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), re = Symbol.for("react.activity"), E = Symbol.for("react.memo_cache_sentinel"), D = Symbol.iterator;
	function ie(e) {
		return typeof e != "object" || !e ? null : (e = D && e[D] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var O = Symbol.for("react.client.reference");
	function k(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === O ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case w: return "Suspense";
			case te: return "SuspenseList";
			case re: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case S: return e.displayName || "Context";
			case ee: return (e._context.displayName || "Context") + ".Consumer";
			case C:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case ne: return t = e.displayName || null, t === null ? k(e.type) || "Memo" : t;
			case T:
				t = e._payload, e = e._init;
				try {
					return k(e(t));
				} catch {}
		}
		return null;
	}
	var ae = Array.isArray, A = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, oe = [], N = -1;
	function se(e) {
		return { current: e };
	}
	function P(e) {
		0 > N || (e.current = oe[N], oe[N] = null, N--);
	}
	function F(e, t) {
		N++, oe[N] = e.current, e.current = t;
	}
	var ce = se(null), le = se(null), I = se(null), ue = se(null);
	function de(e, t) {
		switch (F(I, t), F(le, e), F(ce, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Jd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Jd(t), e = Yd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		P(ce), F(ce, e);
	}
	function fe() {
		P(ce), P(le), P(I);
	}
	function pe(e) {
		e.memoizedState !== null && F(ue, e);
		var t = ce.current, n = Yd(t, e.type);
		t !== n && (F(le, e), F(ce, n));
	}
	function L(e) {
		le.current === e && (P(ce), P(le)), ue.current === e && (P(ue), rp._currentValue = M);
	}
	var me, he;
	function ge(e) {
		if (me === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			me = t && t[1] || "", he = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + me + e + he;
	}
	var _e = !1;
	function R(e, t) {
		if (!e || _e) return "";
		_e = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			_e = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? ge(n) : "";
	}
	function ve(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return ge(e.type);
			case 16: return ge("Lazy");
			case 13: return e.child !== t && t !== null ? ge("Suspense Fallback") : ge("Suspense");
			case 19: return ge("SuspenseList");
			case 0:
			case 15: return R(e.type, !1);
			case 11: return R(e.type.render, !1);
			case 1: return R(e.type, !0);
			case 31: return ge("Activity");
			default: return "";
		}
	}
	function ye(e) {
		try {
			var t = "", n = null;
			do
				t += ve(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var be = Object.prototype.hasOwnProperty, z = t.unstable_scheduleCallback, xe = t.unstable_cancelCallback, Se = t.unstable_shouldYield, Ce = t.unstable_requestPaint, B = t.unstable_now, we = t.unstable_getCurrentPriorityLevel, Te = t.unstable_ImmediatePriority, Ee = t.unstable_UserBlockingPriority, De = t.unstable_NormalPriority, Oe = t.unstable_LowPriority, ke = t.unstable_IdlePriority, Ae = t.log, je = t.unstable_setDisableYieldValue, Me = null, Ne = null;
	function Pe(e) {
		if (typeof Ae == "function" && je(e), Ne && typeof Ne.setStrictMode == "function") try {
			Ne.setStrictMode(Me, e);
		} catch {}
	}
	var Fe = Math.clz32 ? Math.clz32 : Re, Ie = Math.log, Le = Math.LN2;
	function Re(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ie(e) / Le | 0) | 0;
	}
	var ze = 256, Be = 262144, Ve = 4194304;
	function He(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function Ue(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = He(n))) : i = He(o) : i = He(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = He(n))) : i = He(o)) : i = He(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function V(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function We(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function Ge() {
		var e = Ve;
		return Ve <<= 1, !(Ve & 62914560) && (Ve = 4194304), e;
	}
	function Ke(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function qe(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Je(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Fe(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Ye(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Ye(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Fe(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function Xe(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Fe(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Ze(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Qe(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Qe(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function $e(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function et() {
		var e = j.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : yp(e.type)) : e;
	}
	function tt(e, t) {
		var n = j.p;
		try {
			return j.p = e, t();
		} finally {
			j.p = n;
		}
	}
	var nt = Math.random().toString(36).slice(2), rt = "__reactFiber$" + nt, it = "__reactProps$" + nt, at = "__reactContainer$" + nt, ot = "__reactEvents$" + nt, st = "__reactListeners$" + nt, ct = "__reactHandles$" + nt, lt = "__reactResources$" + nt, ut = "__reactMarker$" + nt;
	function dt(e) {
		delete e[rt], delete e[it], delete e[ot], delete e[st], delete e[ct];
	}
	function ft(e) {
		var t = e[rt];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[at] || n[rt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = vf(e); e !== null;) {
					if (n = e[rt]) return n;
					e = vf(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function pt(e) {
		if (e = e[rt] || e[at]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function mt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function ht(e) {
		var t = e[lt];
		return t ||= e[lt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function gt(e) {
		e[ut] = !0;
	}
	var _t = /* @__PURE__ */ new Set(), vt = {};
	function yt(e, t) {
		bt(e, t), bt(e + "Capture", t);
	}
	function bt(e, t) {
		for (vt[e] = t, e = 0; e < t.length; e++) _t.add(t[e]);
	}
	var xt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), St = {}, Ct = {};
	function wt(e) {
		return be.call(Ct, e) ? !0 : be.call(St, e) ? !1 : xt.test(e) ? Ct[e] = !0 : (St[e] = !0, !1);
	}
	function Tt(e, t, n) {
		if (wt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, "" + n);
			}
		}
	}
	function Et(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Dt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function Ot(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function kt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function At(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function jt(e) {
		if (!e._valueTracker) {
			var t = kt(e) ? "checked" : "value";
			e._valueTracker = At(e, t, "" + e[t]);
		}
	}
	function Mt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = kt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function Nt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Pt = /[\n"\\]/g;
	function Ft(e) {
		return e.replace(Pt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function It(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ot(t)) : e.value !== "" + Ot(t) && (e.value = "" + Ot(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Rt(e, o, Ot(n)) : Rt(e, o, Ot(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Ot(s) : e.removeAttribute("name");
	}
	function Lt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				jt(e);
				return;
			}
			n = n == null ? "" : "" + Ot(n), t = t == null ? n : "" + Ot(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), jt(e);
	}
	function Rt(e, t, n) {
		t === "number" && Nt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function zt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Ot(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Bt(e, t, n) {
		t != null && (t = "" + Ot(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Ot(n);
	}
	function Vt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ae(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Ot(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), jt(e);
	}
	function Ht(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Ut = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Wt(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Ut.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Gt(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && Wt(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && Wt(e, o, t[o]);
	}
	function Kt(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var qt = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Jt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Yt(e) {
		return Jt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Xt() {}
	var Zt = null;
	function Qt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var $t = null, en = null;
	function tn(e) {
		var t = pt(e);
		if (t && (e = t.stateNode)) {
			var n = e[it] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (It(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Ft("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[it] || null;
								if (!a) throw Error(i(90));
								It(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Mt(r);
					}
					break a;
				case "textarea":
					Bt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && zt(e, !!n.multiple, t, !1);
			}
		}
	}
	var nn = !1;
	function rn(e, t, n) {
		if (nn) return e(t, n);
		nn = !0;
		try {
			return e(t);
		} finally {
			if (nn = !1, ($t !== null || en !== null) && (Tu(), $t && (t = $t, e = en, en = $t = null, tn(t), e))) for (t = 0; t < e.length; t++) tn(e[t]);
		}
	}
	function an(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[it] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var on = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, sn = !1;
	if (on) try {
		var cn = {};
		Object.defineProperty(cn, "passive", { get: function() {
			sn = !0;
		} }), window.addEventListener("test", cn, cn), window.removeEventListener("test", cn, cn);
	} catch {
		sn = !1;
	}
	var ln = null, un = null, dn = null;
	function fn() {
		if (dn) return dn;
		var e, t = un, n = t.length, r, i = "value" in ln ? ln.value : ln.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return dn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function pn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function mn() {
		return !0;
	}
	function hn() {
		return !1;
	}
	function gn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? mn : hn, this.isPropagationStopped = hn, this;
		}
		return p(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = mn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = mn);
			},
			persist: function() {},
			isPersistent: mn
		}), t;
	}
	var _n = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, vn = gn(_n), yn = p({}, _n, {
		view: 0,
		detail: 0
	}), bn = gn(yn), xn, Sn, Cn, wn = p({}, yn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Fn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Cn && (Cn && e.type === "mousemove" ? (xn = e.screenX - Cn.screenX, Sn = e.screenY - Cn.screenY) : Sn = xn = 0, Cn = e), xn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Sn;
		}
	}), Tn = gn(wn), En = gn(p({}, wn, { dataTransfer: 0 })), Dn = gn(p({}, yn, { relatedTarget: 0 })), On = gn(p({}, _n, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), kn = gn(p({}, _n, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), An = gn(p({}, _n, { data: 0 })), jn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Mn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Nn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Pn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Nn[e]) ? !!t[e] : !1;
	}
	function Fn() {
		return Pn;
	}
	var In = gn(p({}, yn, {
		key: function(e) {
			if (e.key) {
				var t = jn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = pn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Mn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Fn,
		charCode: function(e) {
			return e.type === "keypress" ? pn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? pn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Ln = gn(p({}, wn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Rn = gn(p({}, yn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Fn
	})), zn = gn(p({}, _n, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Bn = gn(p({}, wn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Vn = gn(p({}, _n, {
		newState: 0,
		oldState: 0
	})), Hn = [
		9,
		13,
		27,
		32
	], Un = on && "CompositionEvent" in window, Wn = null;
	on && "documentMode" in document && (Wn = document.documentMode);
	var Gn = on && "TextEvent" in window && !Wn, Kn = on && (!Un || Wn && 8 < Wn && 11 >= Wn), qn = " ", Jn = !1;
	function Yn(e, t) {
		switch (e) {
			case "keyup": return Hn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Xn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Zn = !1;
	function Qn(e, t) {
		switch (e) {
			case "compositionend": return Xn(t);
			case "keypress": return t.which === 32 ? (Jn = !0, qn) : null;
			case "textInput": return e = t.data, e === qn && Jn ? null : e;
			default: return null;
		}
	}
	function $n(e, t) {
		if (Zn) return e === "compositionend" || !Un && Yn(e, t) ? (e = fn(), dn = un = ln = null, Zn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Kn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var er = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function tr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!er[e.type] : t === "textarea";
	}
	function nr(e, t, n, r) {
		$t ? en ? en.push(r) : en = [r] : $t = r, t = Md(t, "onChange"), 0 < t.length && (n = new vn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var rr = null, ir = null;
	function ar(e) {
		Td(e, 0);
	}
	function or(e) {
		if (Mt(mt(e))) return e;
	}
	function sr(e, t) {
		if (e === "change") return t;
	}
	var cr = !1;
	if (on) {
		var lr;
		if (on) {
			var ur = "oninput" in document;
			if (!ur) {
				var dr = document.createElement("div");
				dr.setAttribute("oninput", "return;"), ur = typeof dr.oninput == "function";
			}
			lr = ur;
		} else lr = !1;
		cr = lr && (!document.documentMode || 9 < document.documentMode);
	}
	function fr() {
		rr && (rr.detachEvent("onpropertychange", pr), ir = rr = null);
	}
	function pr(e) {
		if (e.propertyName === "value" && or(ir)) {
			var t = [];
			nr(t, ir, e, Qt(e)), rn(ar, t);
		}
	}
	function mr(e, t, n) {
		e === "focusin" ? (fr(), rr = t, ir = n, rr.attachEvent("onpropertychange", pr)) : e === "focusout" && fr();
	}
	function hr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return or(ir);
	}
	function gr(e, t) {
		if (e === "click") return or(t);
	}
	function _r(e, t) {
		if (e === "input" || e === "change") return or(t);
	}
	function vr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var yr = typeof Object.is == "function" ? Object.is : vr;
	function br(e, t) {
		if (yr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!be.call(t, i) || !yr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function xr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Sr(e, t) {
		var n = xr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = xr(n);
		}
	}
	function Cr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Cr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function wr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Nt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Nt(e.document);
		}
		return t;
	}
	function Tr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Er = on && "documentMode" in document && 11 >= document.documentMode, Dr = null, Or = null, kr = null, Ar = !1;
	function jr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Ar || Dr == null || Dr !== Nt(r) || (r = Dr, "selectionStart" in r && Tr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), kr && br(kr, r) || (kr = r, r = Md(Or, "onSelect"), 0 < r.length && (t = new vn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Dr)));
	}
	function Mr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Nr = {
		animationend: Mr("Animation", "AnimationEnd"),
		animationiteration: Mr("Animation", "AnimationIteration"),
		animationstart: Mr("Animation", "AnimationStart"),
		transitionrun: Mr("Transition", "TransitionRun"),
		transitionstart: Mr("Transition", "TransitionStart"),
		transitioncancel: Mr("Transition", "TransitionCancel"),
		transitionend: Mr("Transition", "TransitionEnd")
	}, Pr = {}, Fr = {};
	on && (Fr = document.createElement("div").style, "AnimationEvent" in window || (delete Nr.animationend.animation, delete Nr.animationiteration.animation, delete Nr.animationstart.animation), "TransitionEvent" in window || delete Nr.transitionend.transition);
	function Ir(e) {
		if (Pr[e]) return Pr[e];
		if (!Nr[e]) return e;
		var t = Nr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Fr) return Pr[e] = t[n];
		return e;
	}
	var Lr = Ir("animationend"), Rr = Ir("animationiteration"), zr = Ir("animationstart"), Br = Ir("transitionrun"), Vr = Ir("transitionstart"), Hr = Ir("transitioncancel"), Ur = Ir("transitionend"), Wr = /* @__PURE__ */ new Map(), Gr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Gr.push("scrollEnd");
	function Kr(e, t) {
		Wr.set(e, t), yt(t, [e]);
	}
	var qr = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Jr = [], Yr = 0, H = 0;
	function Xr() {
		for (var e = Yr, t = H = Yr = 0; t < e;) {
			var n = Jr[t];
			Jr[t++] = null;
			var r = Jr[t];
			Jr[t++] = null;
			var i = Jr[t];
			Jr[t++] = null;
			var a = Jr[t];
			if (Jr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ei(n, i, a);
		}
	}
	function Zr(e, t, n, r) {
		Jr[Yr++] = e, Jr[Yr++] = t, Jr[Yr++] = n, Jr[Yr++] = r, H |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Qr(e, t, n, r) {
		return Zr(e, t, n, r), ti(e);
	}
	function $r(e, t) {
		return Zr(e, null, null, t), ti(e);
	}
	function ei(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Fe(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ti(e) {
		if (50 < gu) throw gu = 0, _u = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ni = {};
	function ri(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ii(e, t, n, r) {
		return new ri(e, t, n, r);
	}
	function ai(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function oi(e, t) {
		var n = e.alternate;
		return n === null ? (n = ii(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function si(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function ci(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") ai(e) && (s = 1);
		else if (typeof e == "string") s = Jf(e, n, ce.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case re: return e = ii(31, n, t, a), e.elementType = re, e.lanes = o, e;
			case y: return li(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = ii(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case w: return e = ii(13, n, t, a), e.elementType = w, e.lanes = o, e;
			case te: return e = ii(19, n, t, a), e.elementType = te, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case S:
						s = 10;
						break a;
					case ee:
						s = 9;
						break a;
					case C:
						s = 11;
						break a;
					case ne:
						s = 14;
						break a;
					case T:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ii(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function li(e, t, n, r) {
		return e = ii(7, e, r, t), e.lanes = n, e;
	}
	function ui(e, t, n) {
		return e = ii(6, e, null, t), e.lanes = n, e;
	}
	function di(e) {
		var t = ii(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function fi(e, t, n) {
		return t = ii(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var pi = /* @__PURE__ */ new WeakMap();
	function mi(e, t) {
		if (typeof e == "object" && e) {
			var n = pi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ye(t)
			}, pi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ye(t)
		};
	}
	var hi = [], gi = 0, _i = null, vi = 0, yi = [], bi = 0, xi = null, Si = 1, Ci = "";
	function wi(e, t) {
		hi[gi++] = vi, hi[gi++] = _i, _i = e, vi = t;
	}
	function Ti(e, t, n) {
		yi[bi++] = Si, yi[bi++] = Ci, yi[bi++] = xi, xi = e;
		var r = Si;
		e = Ci;
		var i = 32 - Fe(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Fe(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Si = 1 << 32 - Fe(t) + i | n << i | r, Ci = a + e;
		} else Si = 1 << a | n << i | r, Ci = e;
	}
	function Ei(e) {
		e.return !== null && (wi(e, 1), Ti(e, 1, 0));
	}
	function Di(e) {
		for (; e === _i;) _i = hi[--gi], hi[gi] = null, vi = hi[--gi], hi[gi] = null;
		for (; e === xi;) xi = yi[--bi], yi[bi] = null, Ci = yi[--bi], yi[bi] = null, Si = yi[--bi], yi[bi] = null;
	}
	function Oi(e, t) {
		yi[bi++] = Si, yi[bi++] = Ci, yi[bi++] = xi, Si = t.id, Ci = t.overflow, xi = e;
	}
	var ki = null, Ai = null, ji = !1, Mi = null, Ni = !1, Pi = Error(i(519));
	function Fi(e) {
		throw Vi(mi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Pi;
	}
	function Ii(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[rt] = e, t[it] = r, n) {
			case "dialog":
				K("cancel", t), K("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				K("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Cd.length; n++) K(Cd[n], t);
				break;
			case "source":
				K("error", t);
				break;
			case "img":
			case "image":
			case "link":
				K("error", t), K("load", t);
				break;
			case "details":
				K("toggle", t);
				break;
			case "input":
				K("invalid", t), Lt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				K("invalid", t);
				break;
			case "textarea": K("invalid", t), Vt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Rd(t.textContent, n) ? (r.popover != null && (K("beforetoggle", t), K("toggle", t)), r.onScroll != null && K("scroll", t), r.onScrollEnd != null && K("scrollend", t), r.onClick != null && (t.onclick = Xt), t = !0) : t = !1, t || Fi(e, !0);
	}
	function Li(e) {
		for (ki = e.return; ki;) switch (ki.tag) {
			case 5:
			case 31:
			case 13:
				Ni = !1;
				return;
			case 27:
			case 3:
				Ni = !0;
				return;
			default: ki = ki.return;
		}
	}
	function Ri(e) {
		if (e !== ki) return !1;
		if (!ji) return Li(e), ji = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Xd(e.type, e.memoizedProps)), n = !n), n && Ai && Fi(e), Li(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Ai = _f(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Ai = _f(e);
		} else t === 27 ? (t = Ai, af(e.type) ? (e = gf, gf = null, Ai = e) : Ai = t) : Ai = ki ? hf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function zi() {
		Ai = ki = null, ji = !1;
	}
	function Bi() {
		var e = Mi;
		return e !== null && (nu === null ? nu = e : nu.push.apply(nu, e), Mi = null), e;
	}
	function Vi(e) {
		Mi === null ? Mi = [e] : Mi.push(e);
	}
	var Hi = se(null), Ui = null, Wi = null;
	function Gi(e, t, n) {
		F(Hi, t._currentValue), t._currentValue = n;
	}
	function Ki(e) {
		e._currentValue = Hi.current, P(Hi);
	}
	function qi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ji(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), qi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), qi(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function Yi(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					yr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === ue.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [rp] : e.push(rp));
			}
			a = a.return;
		}
		e !== null && Ji(t, e, n, r), t.flags |= 262144;
	}
	function Xi(e) {
		for (e = e.firstContext; e !== null;) {
			if (!yr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Zi(e) {
		Ui = e, Wi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Qi(e) {
		return ea(Ui, e);
	}
	function $i(e, t) {
		return Ui === null && Zi(e), ea(e, t);
	}
	function ea(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Wi === null) {
			if (e === null) throw Error(i(308));
			Wi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Wi = Wi.next = t;
		return n;
	}
	var ta = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, na = t.unstable_scheduleCallback, ra = t.unstable_NormalPriority, ia = {
		$$typeof: S,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function aa() {
		return {
			controller: new ta(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function oa(e) {
		e.refCount--, e.refCount === 0 && na(ra, function() {
			e.controller.abort();
		});
	}
	var sa = null, U = 0, W = 0, ca = null;
	function la(e, t) {
		if (sa === null) {
			var n = sa = [];
			U = 0, W = _d(), ca = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return U++, t.then(ua, ua), t;
	}
	function ua() {
		if (--U === 0 && sa !== null) {
			ca !== null && (ca.status = "fulfilled");
			var e = sa;
			sa = null, W = 0, ca = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function da(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var fa = A.S;
	A.S = function(e, t) {
		au = B(), typeof t == "object" && t && typeof t.then == "function" && la(e, t), fa !== null && fa(e, t);
	};
	var pa = se(null);
	function ma() {
		var e = pa.current;
		return e === null ? Bl.pooledCache : e;
	}
	function ha(e, t) {
		t === null ? F(pa, pa.current) : F(pa, t.pool);
	}
	function ga() {
		var e = ma();
		return e === null ? null : {
			parent: ia._currentValue,
			pool: e
		};
	}
	var _a = Error(i(460)), va = Error(i(474)), ya = Error(i(542)), ba = { then: function() {} };
	function xa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Sa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Xt, Xt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ea(e), e;
			default:
				if (typeof t.status == "string") t.then(Xt, Xt);
				else {
					if (e = Bl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Ea(e), e;
				}
				throw wa = t, _a;
		}
	}
	function Ca(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (wa = e, _a) : e;
		}
	}
	var wa = null;
	function Ta() {
		if (wa === null) throw Error(i(459));
		var e = wa;
		return wa = null, e;
	}
	function Ea(e) {
		if (e === _a || e === ya) throw Error(i(483));
	}
	var Da = null, Oa = 0;
	function ka(e) {
		var t = Oa;
		return Oa += 1, Da === null && (Da = []), Sa(Da, e, t);
	}
	function Aa(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function ja(e, t) {
		throw t.$$typeof === h ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Ma(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = oi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = ui(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === T && Ca(i) === t.type) ? (t = a(t, n.props), Aa(t, n), t.return = e, t) : (t = ci(n.type, n.key, n.props, null, e.mode, r), Aa(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = fi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = li(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = ui("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case g: return n = ci(t.type, t.key, t.props, null, e.mode, n), Aa(n, t), n.return = e, n;
					case v: return t = fi(t, e.mode, n), t.return = e, t;
					case T: return t = Ca(t), f(e, t, n);
				}
				if (ae(t) || ie(t)) return t = li(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ka(t), n);
				if (t.$$typeof === S) return f(e, $i(e, t), n);
				ja(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case g: return n.key === i ? l(e, t, n, r) : null;
					case v: return n.key === i ? u(e, t, n, r) : null;
					case T: return n = Ca(n), p(e, t, n, r);
				}
				if (ae(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ka(n), r);
				if (n.$$typeof === S) return p(e, t, $i(e, n), r);
				ja(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case g: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case T: return r = Ca(r), m(e, t, n, r, i);
				}
				if (ae(r) || ie(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ka(r), i);
				if (r.$$typeof === S) return m(e, t, n, $i(t, r), i);
				ja(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), ji && wi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return ji && wi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), ji && wi(i, h), l;
		}
		function _(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), ji && wi(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return ji && wi(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), ji && wi(a, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === y && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case g:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === y) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === T && Ca(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Aa(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === y ? (c = li(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = ci(o.type, o.key, o.props, null, e.mode, c), Aa(c, o), c.return = e, e = c);
						}
						return s(e);
					case v:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = fi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case T: return o = Ca(o), b(e, r, o, c);
				}
				if (ae(o)) return h(e, r, o, c);
				if (ie(o)) {
					if (l = ie(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), _(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, ka(o), c);
				if (o.$$typeof === S) return b(e, r, $i(e, o), c);
				ja(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = ui(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Oa = 0;
				var i = b(e, t, n, r);
				return Da = null, i;
			} catch (t) {
				if (t === _a || t === ya) throw t;
				var a = ii(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Na = Ma(!0), Pa = Ma(!1), Fa = !1;
	function Ia(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function La(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ra(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function za(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, zl & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ti(e), ei(e, null, n), t;
		}
		return Zr(e, r, t, n), ti(e);
	}
	function Ba(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Xe(e, n);
		}
	}
	function Va(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Ha = !1;
	function Ua() {
		if (Ha) {
			var e = ca;
			if (e !== null) throw e;
		}
	}
	function Wa(e, t, n, r) {
		Ha = !1;
		var i = e.updateQueue;
		Fa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, m = f !== s.lane;
				if (m ? (Hl & f) === f : (r & f) === f) {
					f !== 0 && f === W && (Ha = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var h = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (h = g.payload, typeof h == "function") {
									d = h.call(_, d, f);
									break a;
								}
								d = h;
								break a;
							case 3: h.flags = h.flags & -65537 | 128;
							case 0:
								if (h = g.payload, f = typeof h == "function" ? h.call(_, d, f) : h, f == null) break a;
								d = p({}, d, f);
								break a;
							case 2: Fa = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, m && (e.flags |= 8192), m = i.callbacks, m === null ? i.callbacks = [f] : m.push(f));
				} else m = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = m, c = d) : u = u.next = m, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					m = s, s = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Xl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Ga(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Ka(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ga(n[e], t);
	}
	var qa = se(null), Ja = se(0);
	function Ya(e, t) {
		e = Jl, F(Ja, e), F(qa, t), Jl = e | t.baseLanes;
	}
	function Xa() {
		F(Ja, Jl), F(qa, qa.current);
	}
	function Za() {
		Jl = Ja.current, P(qa), P(Ja);
	}
	var Qa = se(null), $a = null;
	function eo(e) {
		var t = e.alternate;
		F(ao, ao.current & 1), F(Qa, e), $a === null && (t === null || qa.current !== null || t.memoizedState !== null) && ($a = e);
	}
	function to(e) {
		F(ao, ao.current), F(Qa, e), $a === null && ($a = e);
	}
	function no(e) {
		e.tag === 22 ? (F(ao, ao.current), F(Qa, e), $a === null && ($a = e)) : ro(e);
	}
	function ro() {
		F(ao, ao.current), F(Qa, Qa.current);
	}
	function io(e) {
		P(Qa), $a === e && ($a = null), P(ao);
	}
	var ao = se(0);
	function oo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || ff(n) || pf(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var so = 0, G = null, co = null, lo = null, uo = !1, fo = !1, po = !1, mo = 0, ho = 0, go = null, _o = 0;
	function vo() {
		throw Error(i(321));
	}
	function yo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!yr(e[n], t[n])) return !1;
		return !0;
	}
	function bo(e, t, n, r, i, a) {
		return so = a, G = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, A.H = e === null || e.memoizedState === null ? Ls : Rs, po = !1, a = n(r, i), po = !1, fo && (a = So(t, n, r, i)), xo(e), a;
	}
	function xo(e) {
		A.H = Is;
		var t = co !== null && co.next !== null;
		if (so = 0, lo = co = G = null, uo = !1, ho = 0, go = null, t) throw Error(i(300));
		e === null || tc || (e = e.dependencies, e !== null && Xi(e) && (tc = !0));
	}
	function So(e, t, n, r) {
		G = e;
		var a = 0;
		do {
			if (fo && (go = null), ho = 0, fo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, lo = co = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			A.H = zs, o = t(n, r);
		} while (fo);
		return o;
	}
	function Co() {
		var e = A.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Ao(t) : t, e = e.useState()[0], (co === null ? null : co.memoizedState) !== e && (G.flags |= 1024), t;
	}
	function wo() {
		var e = mo !== 0;
		return mo = 0, e;
	}
	function To(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Eo(e) {
		if (uo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			uo = !1;
		}
		so = 0, lo = co = G = null, fo = !1, ho = mo = 0, go = null;
	}
	function Do() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return lo === null ? G.memoizedState = lo = e : lo = lo.next = e, lo;
	}
	function Oo() {
		if (co === null) {
			var e = G.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = co.next;
		var t = lo === null ? G.memoizedState : lo.next;
		if (t !== null) lo = t, co = e;
		else {
			if (e === null) throw G.alternate === null ? Error(i(467)) : Error(i(310));
			co = e, e = {
				memoizedState: co.memoizedState,
				baseState: co.baseState,
				baseQueue: co.baseQueue,
				queue: co.queue,
				next: null
			}, lo === null ? G.memoizedState = lo = e : lo = lo.next = e;
		}
		return lo;
	}
	function ko() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Ao(e) {
		var t = ho;
		return ho += 1, go === null && (go = []), e = Sa(go, e, t), t = G, (lo === null ? t.memoizedState : lo.next) === null && (t = t.alternate, A.H = t === null || t.memoizedState === null ? Ls : Rs), e;
	}
	function jo(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Ao(e);
			if (e.$$typeof === S) return Qi(e);
		}
		throw Error(i(438, String(e)));
	}
	function Mo(e) {
		var t = null, n = G.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = G.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ko(), G.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = E;
		return t.index++, n;
	}
	function No(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Po(e) {
		return Fo(Oo(), co, e);
	}
	function Fo(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (so & f) === f : (Hl & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === W && (d = !0);
					else if ((so & p) === p) {
						u = u.next, p === W && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, G.lanes |= p, Xl |= p;
					f = u.action, po && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, G.lanes |= f, Xl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !yr(o, e.memoizedState) && (tc = !0, d && (n = ca, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Io(e) {
		var t = Oo(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			yr(o, t.memoizedState) || (tc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Lo(e, t, n) {
		var r = G, a = Oo(), o = ji;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !yr((co || a).memoizedState, n);
		if (s && (a.memoizedState = n, tc = !0), a = a.queue, cs(Bo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || lo !== null && lo.memoizedState.tag & 1) {
			if (r.flags |= 2048, rs(9, { destroy: void 0 }, zo.bind(null, r, a, n, t), null), Bl === null) throw Error(i(349));
			o || so & 127 || Ro(r, t, n);
		}
		return n;
	}
	function Ro(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = G.updateQueue, t === null ? (t = ko(), G.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function zo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Vo(t) && Ho(e);
	}
	function Bo(e, t, n) {
		return n(function() {
			Vo(t) && Ho(e);
		});
	}
	function Vo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !yr(e, n);
		} catch {
			return !0;
		}
	}
	function Ho(e) {
		var t = $r(e, 2);
		t !== null && bu(t, e, 2);
	}
	function Uo(e) {
		var t = Do();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), po) {
				Pe(!0);
				try {
					n();
				} finally {
					Pe(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: No,
			lastRenderedState: e
		}, t;
	}
	function Wo(e, t, n, r) {
		return e.baseState = n, Fo(e, co, typeof r == "function" ? r : No);
	}
	function Go(e, t, n, r, a) {
		if (Ns(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			A.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Ko(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Ko(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = A.T, o = {};
			A.T = o;
			try {
				var s = n(i, r), c = A.S;
				c !== null && c(o, s), qo(e, t, s);
			} catch (n) {
				Yo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), A.T = a;
			}
		} else try {
			a = n(i, r), qo(e, t, a);
		} catch (n) {
			Yo(e, t, n);
		}
	}
	function qo(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Jo(e, t, n);
		}, function(n) {
			return Yo(e, t, n);
		}) : Jo(e, t, n);
	}
	function Jo(e, t, n) {
		t.status = "fulfilled", t.value = n, Xo(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ko(e, n)));
	}
	function Yo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Xo(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Xo(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Zo(e, t) {
		return t;
	}
	function Qo(e, t) {
		if (ji) {
			var n = Bl.formState;
			if (n !== null) {
				a: {
					var r = G;
					if (ji) {
						if (Ai) {
							b: {
								for (var i = Ai, a = Ni; i.nodeType !== 8;) if (!a || (i = hf(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Ai = hf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Fi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Do(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Zo,
			lastRenderedState: t
		}, n.queue = r, n = As.bind(null, G, r), r.dispatch = n, r = Uo(!1), a = Ms.bind(null, G, !1, r.queue), r = Do(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Go.bind(null, G, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function $o(e) {
		return es(Oo(), co, e);
	}
	function es(e, t, n) {
		if (t = Fo(e, t, Zo)[0], e = Po(No)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Ao(t);
		} catch (e) {
			throw e === _a ? ya : e;
		}
		else r = t;
		t = Oo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (G.flags |= 2048, rs(9, { destroy: void 0 }, ts.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function ts(e, t) {
		e.action = t;
	}
	function ns(e) {
		var t = Oo(), n = co;
		if (n !== null) return es(t, n, e);
		Oo(), t = t.memoizedState, n = Oo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function rs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = G.updateQueue, t === null && (t = ko(), G.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function is() {
		return Oo().memoizedState;
	}
	function as(e, t, n, r) {
		var i = Do();
		G.flags |= e, i.memoizedState = rs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function os(e, t, n, r) {
		var i = Oo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		co !== null && r !== null && yo(r, co.memoizedState.deps) ? i.memoizedState = rs(t, a, n, r) : (G.flags |= e, i.memoizedState = rs(1 | t, a, n, r));
	}
	function ss(e, t) {
		as(8390656, 8, e, t);
	}
	function cs(e, t) {
		os(2048, 8, e, t);
	}
	function ls(e) {
		G.flags |= 4;
		var t = G.updateQueue;
		if (t === null) t = ko(), G.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function us(e) {
		var t = Oo().memoizedState;
		return ls({
			ref: t,
			nextImpl: e
		}), function() {
			if (zl & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ds(e, t) {
		return os(4, 2, e, t);
	}
	function fs(e, t) {
		return os(4, 4, e, t);
	}
	function ps(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ms(e, t, n) {
		n = n == null ? null : n.concat([e]), os(4, 4, ps.bind(null, t, e), n);
	}
	function hs() {}
	function gs(e, t) {
		var n = Oo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && yo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function _s(e, t) {
		var n = Oo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && yo(t, r[1])) return r[0];
		if (r = e(), po) {
			Pe(!0);
			try {
				e();
			} finally {
				Pe(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function vs(e, t, n) {
		return n === void 0 || so & 1073741824 && !(Hl & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = yu(), G.lanes |= e, Xl |= e, n);
	}
	function ys(e, t, n, r) {
		return yr(n, t) ? n : qa.current === null ? !(so & 42) || so & 1073741824 && !(Hl & 261930) ? (tc = !0, e.memoizedState = n) : (e = yu(), G.lanes |= e, Xl |= e, t) : (e = vs(e, n, r), yr(e, t) || (tc = !0), e);
	}
	function bs(e, t, n, r, i) {
		var a = j.p;
		j.p = a !== 0 && 8 > a ? a : 8;
		var o = A.T, s = {};
		A.T = s, Ms(e, !1, t, n);
		try {
			var c = i(), l = A.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? js(e, t, da(c, r), vu(e)) : js(e, t, r, vu(e));
		} catch (n) {
			js(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, vu());
		} finally {
			j.p = a, o !== null && s.types !== null && (o.types = s.types), A.T = o;
		}
	}
	function xs() {}
	function Ss(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Cs(e).queue;
		bs(e, a, t, M, n === null ? xs : function() {
			return ws(e), n(r);
		});
	}
	function Cs(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: M,
			baseState: M,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: No,
				lastRenderedState: M
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: No,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function ws(e) {
		var t = Cs(e);
		t.next === null && (t = e.alternate.memoizedState), js(e, t.next.queue, {}, vu());
	}
	function Ts() {
		return Qi(rp);
	}
	function Es() {
		return Oo().memoizedState;
	}
	function Ds() {
		return Oo().memoizedState;
	}
	function Os(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = vu();
					e = Ra(n);
					var r = za(t, e, n);
					r !== null && (bu(r, t, n), Ba(r, t, n)), t = { cache: aa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ks(e, t, n) {
		var r = vu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ns(e) ? Ps(t, n) : (n = Qr(e, t, n, r), n !== null && (bu(n, e, r), Fs(n, t, r)));
	}
	function As(e, t, n) {
		js(e, t, n, vu());
	}
	function js(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Ns(e)) Ps(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, yr(s, o)) return Zr(e, t, i, 0), Bl === null && Xr(), !1;
			} catch {}
			if (n = Qr(e, t, i, r), n !== null) return bu(n, e, r), Fs(n, t, r), !0;
		}
		return !1;
	}
	function Ms(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: _d(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ns(e)) {
			if (t) throw Error(i(479));
		} else t = Qr(e, n, r, 2), t !== null && bu(t, e, 2);
	}
	function Ns(e) {
		var t = e.alternate;
		return e === G || t !== null && t === G;
	}
	function Ps(e, t) {
		fo = uo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Fs(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Xe(e, n);
		}
	}
	var Is = {
		readContext: Qi,
		use: jo,
		useCallback: vo,
		useContext: vo,
		useEffect: vo,
		useImperativeHandle: vo,
		useLayoutEffect: vo,
		useInsertionEffect: vo,
		useMemo: vo,
		useReducer: vo,
		useRef: vo,
		useState: vo,
		useDebugValue: vo,
		useDeferredValue: vo,
		useTransition: vo,
		useSyncExternalStore: vo,
		useId: vo,
		useHostTransitionStatus: vo,
		useFormState: vo,
		useActionState: vo,
		useOptimistic: vo,
		useMemoCache: vo,
		useCacheRefresh: vo
	};
	Is.useEffectEvent = vo;
	var Ls = {
		readContext: Qi,
		use: jo,
		useCallback: function(e, t) {
			return Do().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Qi,
		useEffect: ss,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), as(4194308, 4, ps.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return as(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			as(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Do();
			t = t === void 0 ? null : t;
			var r = e();
			if (po) {
				Pe(!0);
				try {
					e();
				} finally {
					Pe(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Do();
			if (n !== void 0) {
				var i = n(t);
				if (po) {
					Pe(!0);
					try {
						n(t);
					} finally {
						Pe(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ks.bind(null, G, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Do();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Uo(e);
			var t = e.queue, n = As.bind(null, G, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: hs,
		useDeferredValue: function(e, t) {
			return vs(Do(), e, t);
		},
		useTransition: function() {
			var e = Uo(!1);
			return e = bs.bind(null, G, e.queue, !0, !1), Do().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = G, a = Do();
			if (ji) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Bl === null) throw Error(i(349));
				Hl & 127 || Ro(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ss(Bo.bind(null, r, o, e), [e]), r.flags |= 2048, rs(9, { destroy: void 0 }, zo.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Do(), t = Bl.identifierPrefix;
			if (ji) {
				var n = Ci, r = Si;
				n = (r & ~(1 << 32 - Fe(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = mo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = _o++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Ts,
		useFormState: Qo,
		useActionState: Qo,
		useOptimistic: function(e) {
			var t = Do();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ms.bind(null, G, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Mo,
		useCacheRefresh: function() {
			return Do().memoizedState = Os.bind(null, G);
		},
		useEffectEvent: function(e) {
			var t = Do(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (zl & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Rs = {
		readContext: Qi,
		use: jo,
		useCallback: gs,
		useContext: Qi,
		useEffect: cs,
		useImperativeHandle: ms,
		useInsertionEffect: ds,
		useLayoutEffect: fs,
		useMemo: _s,
		useReducer: Po,
		useRef: is,
		useState: function() {
			return Po(No);
		},
		useDebugValue: hs,
		useDeferredValue: function(e, t) {
			return ys(Oo(), co.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Po(No)[0], t = Oo().memoizedState;
			return [typeof e == "boolean" ? e : Ao(e), t];
		},
		useSyncExternalStore: Lo,
		useId: Es,
		useHostTransitionStatus: Ts,
		useFormState: $o,
		useActionState: $o,
		useOptimistic: function(e, t) {
			return Wo(Oo(), co, e, t);
		},
		useMemoCache: Mo,
		useCacheRefresh: Ds
	};
	Rs.useEffectEvent = us;
	var zs = {
		readContext: Qi,
		use: jo,
		useCallback: gs,
		useContext: Qi,
		useEffect: cs,
		useImperativeHandle: ms,
		useInsertionEffect: ds,
		useLayoutEffect: fs,
		useMemo: _s,
		useReducer: Io,
		useRef: is,
		useState: function() {
			return Io(No);
		},
		useDebugValue: hs,
		useDeferredValue: function(e, t) {
			var n = Oo();
			return co === null ? vs(n, e, t) : ys(n, co.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Io(No)[0], t = Oo().memoizedState;
			return [typeof e == "boolean" ? e : Ao(e), t];
		},
		useSyncExternalStore: Lo,
		useId: Es,
		useHostTransitionStatus: Ts,
		useFormState: ns,
		useActionState: ns,
		useOptimistic: function(e, t) {
			var n = Oo();
			return co === null ? (n.baseState = e, [e, n.queue.dispatch]) : Wo(n, co, e, t);
		},
		useMemoCache: Mo,
		useCacheRefresh: Ds
	};
	zs.useEffectEvent = us;
	function Bs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : p({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Vs = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = vu(), i = Ra(r);
			i.payload = t, n != null && (i.callback = n), t = za(e, i, r), t !== null && (bu(t, e, r), Ba(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = vu(), i = Ra(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = za(e, i, r), t !== null && (bu(t, e, r), Ba(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = vu(), r = Ra(n);
			r.tag = 2, t != null && (r.callback = t), t = za(e, r, n), t !== null && (bu(t, e, n), Ba(t, e, n));
		}
	};
	function Hs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !br(n, r) || !br(i, a) : !0;
	}
	function Us(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Vs.enqueueReplaceState(t, t.state, null);
	}
	function Ws(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = p({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Gs(e) {
		qr(e);
	}
	function Ks(e) {
		console.error(e);
	}
	function qs(e) {
		qr(e);
	}
	function Js(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ys(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Xs(e, t, n) {
		return n = Ra(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Js(e, t);
		}, n;
	}
	function Zs(e) {
		return e = Ra(e), e.tag = 3, e;
	}
	function Qs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Ys(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Ys(t, n, r), typeof i != "function" && (cu === null ? cu = /* @__PURE__ */ new Set([this]) : cu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function $s(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Yi(t, n, a, !0), n = Qa.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return $a === null ? Mu() : n.alternate === null && Yl === 0 && (Yl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Zu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Zu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Zu(e, r, a), Mu(), !1;
		}
		if (ji) return t = Qa.current, t === null ? (r !== Pi && (t = Error(i(423), { cause: r }), Vi(mi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = mi(r, n), a = Xs(e.stateNode, r, a), Va(e, a), Yl !== 4 && (Yl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Pi && (e = Error(i(422), { cause: r }), Vi(mi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = mi(o, n), tu === null ? tu = [o] : tu.push(o), Yl !== 4 && (Yl = 2), t === null) return !0;
		r = mi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Xs(n.stateNode, r, e), Va(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (cu === null || !cu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Zs(a), Qs(a, e, n, r), Va(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var ec = Error(i(461)), tc = !1;
	function nc(e, t, n, r) {
		t.child = e === null ? Pa(t, null, n, r) : Na(t, e.child, n, r);
	}
	function rc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Zi(t), r = bo(e, t, n, o, a, i), s = wo(), e !== null && !tc ? (To(e, t, i), Dc(e, t, i)) : (ji && s && Ei(t), t.flags |= 1, nc(e, t, r, i), t.child);
	}
	function ic(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ai(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ac(e, t, a, r, i)) : (e = ci(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Oc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? br : n, n(o, r) && e.ref === t.ref) return Dc(e, t, i);
		}
		return t.flags |= 1, e = oi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function ac(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (br(a, r) && e.ref === t.ref) {
				if (tc = !1, t.pendingProps = r = a, Oc(e, i)) e.flags & 131072 && (tc = !0);
				else return t.lanes = e.lanes, Dc(e, t, i);
			}
		}
		return pc(e, t, n, r, i);
	}
	function oc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return cc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ha(t, a === null ? null : a.cachePool), a === null ? Xa() : Ya(t, a), no(t);
			else return r = t.lanes = 536870912, cc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ha(t, null), Xa(), ro(t)) : (ha(t, a.cachePool), Ya(t, a), ro(t), t.memoizedState = null);
		return nc(e, t, i, n), t.child;
	}
	function sc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function cc(e, t, n, r, i) {
		var a = ma();
		return a = a === null ? null : {
			parent: ia._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ha(t, null), Xa(), no(t), e !== null && Yi(e, t, r, !0), t.childLanes = i, null;
	}
	function lc(e, t) {
		return t = Sc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function uc(e, t, n) {
		return Na(t, e.child, null, n), e = lc(t, t.pendingProps), e.flags |= 2, io(t), t.memoizedState = null, e;
	}
	function dc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (ji) {
				if (r.mode === "hidden") return e = lc(t, r), t.lanes = 536870912, sc(null, e);
				if (to(t), (e = Ai) ? (e = df(e, Ni), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: xi === null ? null : {
						id: Si,
						overflow: Ci
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = di(e), n.return = t, t.child = n, ki = t, Ai = null)) : e = null, e === null) throw Fi(t);
				return t.lanes = 536870912, null;
			}
			return lc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (to(t), a) {
				if (t.flags & 256) t.flags &= -257, t = uc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (tc || Yi(e, t, n, !1), a = (n & e.childLanes) !== 0, tc || a) {
				if (r = Bl, r !== null && (s = Ze(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, $r(e, s), bu(r, e, s), ec;
				Mu(), t = uc(e, t, n);
			} else e = o.treeContext, Ai = hf(s.nextSibling), ki = t, ji = !0, Mi = null, Ni = !1, e !== null && Oi(t, e), t = lc(t, r), t.flags |= 4096;
			return t;
		}
		return e = oi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function fc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function pc(e, t, n, r, i) {
		return Zi(t), n = bo(e, t, n, r, void 0, i), r = wo(), e !== null && !tc ? (To(e, t, i), Dc(e, t, i)) : (ji && r && Ei(t), t.flags |= 1, nc(e, t, n, i), t.child);
	}
	function mc(e, t, n, r, i, a) {
		return Zi(t), t.updateQueue = null, n = So(t, r, n, i), xo(e), r = wo(), e !== null && !tc ? (To(e, t, a), Dc(e, t, a)) : (ji && r && Ei(t), t.flags |= 1, nc(e, t, n, a), t.child);
	}
	function hc(e, t, n, r, i) {
		if (Zi(t), t.stateNode === null) {
			var a = ni, o = n.contextType;
			typeof o == "object" && o && (a = Qi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Vs, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ia(t), o = n.contextType, a.context = typeof o == "object" && o ? Qi(o) : ni, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Bs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Vs.enqueueReplaceState(a, a.state, null), Wa(t, r, a, i), Ua(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Ws(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ni, typeof u == "object" && u && (o = Qi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Us(t, a, r, o), Fa = !1;
			var f = t.memoizedState;
			a.state = f, Wa(t, r, a, i), Ua(), l = t.memoizedState, s || f !== l || Fa ? (typeof d == "function" && (Bs(t, n, d, r), l = t.memoizedState), (c = Fa || Hs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, La(e, t), o = t.memoizedProps, u = Ws(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ni, typeof l == "object" && l && (c = Qi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Us(t, a, r, c), Fa = !1, f = t.memoizedState, a.state = f, Wa(t, r, a, i), Ua();
			var p = t.memoizedState;
			o !== d || f !== p || Fa || e !== null && e.dependencies !== null && Xi(e.dependencies) ? (typeof s == "function" && (Bs(t, n, s, r), p = t.memoizedState), (u = Fa || Hs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Xi(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, fc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Na(t, e.child, null, i), t.child = Na(t, null, n, i)) : nc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Dc(e, t, i), e;
	}
	function gc(e, t, n, r) {
		return zi(), t.flags |= 256, nc(e, t, n, r), t.child;
	}
	var _c = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function vc(e) {
		return {
			baseLanes: e,
			cachePool: ga()
		};
	}
	function yc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= $l), e;
	}
	function bc(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(ao.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (ji) {
				if (a ? eo(t) : ro(t), (e = Ai) ? (e = df(e, Ni), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: xi === null ? null : {
						id: Si,
						overflow: Ci
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = di(e), n.return = t, t.child = n, ki = t, Ai = null)) : e = null, e === null) throw Fi(t);
				return pf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (ro(t), a = t.mode, c = Sc({
				mode: "hidden",
				children: c
			}, a), r = li(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = vc(n), r.childLanes = yc(e, s, n), t.memoizedState = _c, sc(null, r)) : (eo(t), xc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (eo(t), t.flags &= -257, t = Cc(e, t, n)) : t.memoizedState === null ? (ro(t), c = r.fallback, a = t.mode, r = Sc({
				mode: "visible",
				children: r.children
			}, a), c = li(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Na(t, e.child, null, n), r = t.child, r.memoizedState = vc(n), r.childLanes = yc(e, s, n), t.memoizedState = _c, t = sc(null, r)) : (ro(t), t.child = e.child, t.flags |= 128, t = null);
			else if (eo(t), pf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Vi({
					value: r,
					source: null,
					stack: null
				}), t = Cc(e, t, n);
			} else if (tc || Yi(e, t, n, !1), s = (n & e.childLanes) !== 0, tc || s) {
				if (s = Bl, s !== null && (r = Ze(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, $r(e, r), bu(s, e, r), ec;
				ff(c) || Mu(), t = Cc(e, t, n);
			} else ff(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, Ai = hf(c.nextSibling), ki = t, ji = !0, Mi = null, Ni = !1, e !== null && Oi(t, e), t = xc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (ro(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = oi(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = li(c, a, n, null), c.flags |= 2) : c = oi(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, sc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = vc(n) : (a = c.cachePool, a === null ? a = ga() : (l = ia._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = yc(e, s, n), t.memoizedState = _c, sc(e.child, r)) : (eo(t), n = e.child, e = n.sibling, n = oi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function xc(e, t) {
		return t = Sc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Sc(e, t) {
		return e = ii(22, e, null, t), e.lanes = 0, e;
	}
	function Cc(e, t, n) {
		return Na(t, e.child, null, n), e = xc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function wc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), qi(e.return, t, n);
	}
	function Tc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Ec(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ao.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, F(ao, o), nc(e, t, r, n), r = ji ? vi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && wc(e, n, t);
			else if (e.tag === 19) wc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && oo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Tc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && oo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Tc(t, !0, n, null, a, r);
				break;
			case "together":
				Tc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Dc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Xl |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (Yi(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = oi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = oi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Oc(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Xi(e)));
	}
	function kc(e, t, n) {
		switch (t.tag) {
			case 3:
				de(t, t.stateNode.containerInfo), Gi(t, ia, e.memoizedState.cache), zi();
				break;
			case 27:
			case 5:
				pe(t);
				break;
			case 4:
				de(t, t.stateNode.containerInfo);
				break;
			case 10:
				Gi(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, to(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (eo(t), e = Dc(e, t, n), e === null ? null : e.sibling) : bc(e, t, n) : (eo(t), t.flags |= 128, null);
				eo(t);
				break;
			case 19:
				var i = !!(e.flags & 128);
				if (r = (n & t.childLanes) !== 0, r ||= (Yi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Ec(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), F(ao, ao.current), r) break;
				return null;
			case 22: return t.lanes = 0, oc(e, t, n, t.pendingProps);
			case 24: Gi(t, ia, e.memoizedState.cache);
		}
		return Dc(e, t, n);
	}
	function Ac(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) tc = !0;
			else {
				if (!Oc(e, n) && !(t.flags & 128)) return tc = !1, kc(e, t, n);
				tc = !!(e.flags & 131072);
			}
		} else tc = !1, ji && t.flags & 1048576 && Ti(t, vi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ca(t.elementType), t.type = e, typeof e == "function") ai(e) ? (r = Ws(e, r), t.tag = 1, t = hc(null, t, e, r, n)) : (t.tag = 0, t = pc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === C) {
								t.tag = 11, t = rc(null, t, e, r, n);
								break a;
							}
							if (a === ne) {
								t.tag = 14, t = ic(null, t, e, r, n);
								break a;
							}
						}
						throw t = k(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return pc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Ws(r, t.pendingProps), hc(e, t, r, a, n);
			case 3:
				a: {
					if (de(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, La(e, t), Wa(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Gi(t, ia, r), r !== o.cache && Ji(t, [ia], n, !0), Ua(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = gc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = mi(Error(i(424)), t), Vi(a), t = gc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Ai = hf(e.firstChild), ki = t, ji = !0, Mi = null, Ni = !0, n = Pa(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (zi(), r === a) {
							t = Dc(e, t, n);
							break a;
						}
						nc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return fc(e, t), e === null ? (n = Ff(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : ji || (n = t.type, e = t.pendingProps, r = qd(I.current).createElement(n), r[rt] = t, r[it] = e, Vd(r, n, e), gt(r), t.stateNode = r) : t.memoizedState = Ff(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return pe(t), e === null && ji && (r = t.stateNode = yf(t.type, t.pendingProps, I.current), ki = t, Ni = !0, a = Ai, af(t.type) ? (gf = a, Ai = hf(r.firstChild)) : Ai = a), nc(e, t, t.pendingProps.children, n), fc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && ji && ((a = r = Ai) && (r = lf(r, t.type, t.pendingProps, Ni), r === null ? a = !1 : (t.stateNode = r, ki = t, Ai = hf(r.firstChild), Ni = !1, a = !0)), a || Fi(t)), pe(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Xd(a, o) ? r = null : s !== null && Xd(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = bo(e, t, Co, null, null, n), rp._currentValue = a), fc(e, t), nc(e, t, r, n), t.child;
			case 6: return e === null && ji && ((e = n = Ai) && (n = uf(n, t.pendingProps, Ni), n === null ? e = !1 : (t.stateNode = n, ki = t, Ai = null, e = !0)), e || Fi(t)), null;
			case 13: return bc(e, t, n);
			case 4: return de(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Na(t, null, r, n) : nc(e, t, r, n), t.child;
			case 11: return rc(e, t, t.type, t.pendingProps, n);
			case 7: return nc(e, t, t.pendingProps, n), t.child;
			case 8: return nc(e, t, t.pendingProps.children, n), t.child;
			case 12: return nc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Gi(t, t.type, r.value), nc(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, Zi(t), a = Qi(a), r = r(a), t.flags |= 1, nc(e, t, r, n), t.child;
			case 14: return ic(e, t, t.type, t.pendingProps, n);
			case 15: return ac(e, t, t.type, t.pendingProps, n);
			case 19: return Ec(e, t, n);
			case 31: return dc(e, t, n);
			case 22: return oc(e, t, n, t.pendingProps);
			case 24: return Zi(t), r = Qi(ia), e === null ? (a = ma(), a === null && (a = Bl, o = aa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Ia(t), Gi(t, ia, a)) : ((e.lanes & n) !== 0 && (La(e, t), Wa(t, null, null, n), Ua()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Gi(t, ia, r), r !== a.cache && Ji(t, [ia], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Gi(t, ia, r))), nc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function jc(e) {
		e.flags |= 4;
	}
	function Mc(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (ku()) e.flags |= 8192;
				else throw wa = ba, va;
			}
		} else e.flags &= -16777217;
	}
	function Nc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Yf(t)) {
			if (ku()) e.flags |= 8192;
			else throw wa = ba, va;
		}
	}
	function Pc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ge(), e.lanes |= t, eu |= t);
	}
	function Fc(e, t) {
		if (!ji) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Ic(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Lc(e, t, n) {
		var r = t.pendingProps;
		switch (Di(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Ic(t), null;
			case 1: return Ic(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Ki(ia), fe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ri(t) ? jc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Bi())), Ic(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (jc(t), o === null ? (Ic(t), Mc(t, a, null, r, n)) : (Ic(t), Nc(t, o))) : o ? o === e.memoizedState ? (Ic(t), t.flags &= -16777217) : (jc(t), Ic(t), Nc(t, o)) : (e = e.memoizedProps, e !== r && jc(t), Ic(t), Mc(t, a, e, r, n)), null;
			case 27:
				if (L(t), n = I.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && jc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Ic(t), null;
					}
					e = ce.current, Ri(t) ? Ii(t, e) : (e = yf(a, r, n), t.stateNode = e, jc(t));
				}
				return Ic(t), null;
			case 5:
				if (L(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && jc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Ic(t), null;
					}
					if (o = ce.current, Ri(t)) Ii(t, o);
					else {
						var s = qd(I.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[rt] = t, o[it] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Vd(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && jc(t);
					}
				}
				return Ic(t), Mc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && jc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = I.current, Ri(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = ki, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[rt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Rd(e.nodeValue, n)), e || Fi(t, !0);
					} else e = qd(e).createTextNode(r), e[rt] = t, t.stateNode = e;
				}
				return Ic(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ri(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[rt] = t;
						} else zi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Ic(t), e = !1;
					} else n = Bi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (io(t), t) : (io(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Ic(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Ri(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[rt] = t;
						} else zi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Ic(t), a = !1;
					} else a = Bi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (io(t), t) : (io(t), null);
				}
				return io(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Pc(t, t.updateQueue), Ic(t), null);
			case 4: return fe(), e === null && Od(t.stateNode.containerInfo), Ic(t), null;
			case 10: return Ki(t.type), Ic(t), null;
			case 19:
				if (P(ao), r = t.memoizedState, r === null) return Ic(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) Fc(r, !1);
					else {
						if (Yl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = oo(e), o !== null) {
								for (t.flags |= 128, Fc(r, !1), e = o.updateQueue, t.updateQueue = e, Pc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) si(n, e), n = n.sibling;
								return F(ao, ao.current & 1 | 2), ji && wi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && B() > ou && (t.flags |= 128, a = !0, Fc(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = oo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Pc(t, e), Fc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !ji) return Ic(t), null;
						} else 2 * B() - r.renderingStartTime > ou && n !== 536870912 && (t.flags |= 128, a = !0, Fc(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Ic(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = B(), e.sibling = null, n = ao.current, F(ao, a ? n & 1 | 2 : n & 1), ji && wi(t, r.treeForkCount), e);
			case 22:
			case 23: return io(t), Za(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Ic(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ic(t), n = t.updateQueue, n !== null && Pc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && P(pa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Ki(ia), Ic(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Rc(e, t) {
		switch (Di(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Ki(ia), fe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return L(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (io(t), t.alternate === null) throw Error(i(340));
					zi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (io(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					zi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return P(ao), null;
			case 4: return fe(), null;
			case 10: return Ki(t.type), null;
			case 22:
			case 23: return io(t), Za(), e !== null && P(pa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Ki(ia), null;
			case 25: return null;
			default: return null;
		}
	}
	function zc(e, t) {
		switch (Di(t), t.tag) {
			case 3:
				Ki(ia), fe();
				break;
			case 26:
			case 27:
			case 5:
				L(t);
				break;
			case 4:
				fe();
				break;
			case 31:
				t.memoizedState !== null && io(t);
				break;
			case 13:
				io(t);
				break;
			case 19:
				P(ao);
				break;
			case 10:
				Ki(t.type);
				break;
			case 22:
			case 23:
				io(t), Za(), e !== null && P(pa);
				break;
			case 24: Ki(ia);
		}
	}
	function Bc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Xu(t, t.return, e);
		}
	}
	function Vc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Xu(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Xu(t, t.return, e);
		}
	}
	function Hc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Ka(t, n);
			} catch (t) {
				Xu(e, e.return, t);
			}
		}
	}
	function Uc(e, t, n) {
		n.props = Ws(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Xu(e, t, n);
		}
	}
	function Wc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Xu(e, t, n);
		}
	}
	function Gc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Xu(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Xu(e, t, n);
			}
			else n.current = null;
		}
	}
	function Kc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Xu(e, e.return, t);
		}
	}
	function qc(e, t, n) {
		try {
			var r = e.stateNode;
			Hd(r, e.type, n, t), r[it] = t;
		} catch (t) {
			Xu(e, e.return, t);
		}
	}
	function Jc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && af(e.type) || e.tag === 4;
	}
	function Yc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Jc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && af(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Xc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Xt));
		else if (r !== 4 && (r === 27 && af(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Xc(e, t, n), e = e.sibling; e !== null;) Xc(e, t, n), e = e.sibling;
	}
	function Zc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && af(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Zc(e, t, n), e = e.sibling; e !== null;) Zc(e, t, n), e = e.sibling;
	}
	function Qc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Vd(t, r, n), t[rt] = e, t[it] = n;
		} catch (t) {
			Xu(e, e.return, t);
		}
	}
	var $c = !1, el = !1, tl = !1, nl = typeof WeakSet == "function" ? WeakSet : Set, rl = null;
	function il(e, t) {
		if (e = e.containerInfo, Gd = fp, e = wr(e), Tr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (Kd = {
			focusedElem: e,
			selectionRange: n
		}, fp = !1, rl = t; rl !== null;) if (t = rl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, rl = e;
		else for (; rl !== null;) {
			switch (t = rl, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Ws(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Xu(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) cf(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								cf(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, rl = e;
				break;
			}
			rl = t.return;
		}
	}
	function al(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				bl(e, n), r & 4 && Bc(5, n);
				break;
			case 1:
				if (bl(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Xu(n, n.return, e);
					}
					else {
						var i = Ws(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Xu(n, n.return, e);
						}
					}
				}
				r & 64 && Hc(n), r & 512 && Wc(n, n.return);
				break;
			case 3:
				if (bl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Ka(e, t);
					} catch (e) {
						Xu(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Qc(n);
			case 26:
			case 5:
				bl(e, n), t === null && r & 4 && Kc(n), r & 512 && Wc(n, n.return);
				break;
			case 12:
				bl(e, n);
				break;
			case 31:
				bl(e, n), r & 4 && dl(e, n);
				break;
			case 13:
				bl(e, n), r & 4 && fl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = ed.bind(null, n), mf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || $c, !r) {
					t = t !== null && t.memoizedState !== null || el, i = $c;
					var a = el;
					$c = r, (el = t) && !a ? Sl(e, n, !!(n.subtreeFlags & 8772)) : bl(e, n), $c = i, el = a;
				}
				break;
			case 30: break;
			default: bl(e, n);
		}
	}
	function ol(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, ol(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && dt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var sl = null, cl = !1;
	function ll(e, t, n) {
		for (n = n.child; n !== null;) ul(e, t, n), n = n.sibling;
	}
	function ul(e, t, n) {
		if (Ne && typeof Ne.onCommitFiberUnmount == "function") try {
			Ne.onCommitFiberUnmount(Me, n);
		} catch {}
		switch (n.tag) {
			case 26:
				el || Gc(n, t), ll(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				el || Gc(n, t);
				var r = sl, i = cl;
				af(n.type) && (sl = n.stateNode, cl = !1), ll(e, t, n), bf(n.stateNode), sl = r, cl = i;
				break;
			case 5: el || Gc(n, t);
			case 6:
				if (r = sl, i = cl, sl = null, ll(e, t, n), sl = r, cl = i, sl !== null) {
					if (cl) try {
						(sl.nodeType === 9 ? sl.body : sl.nodeName === "HTML" ? sl.ownerDocument.body : sl).removeChild(n.stateNode);
					} catch (e) {
						Xu(n, t, e);
					}
					else try {
						sl.removeChild(n.stateNode);
					} catch (e) {
						Xu(n, t, e);
					}
				}
				break;
			case 18:
				sl !== null && (cl ? (e = sl, of(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Rp(e)) : of(sl, n.stateNode));
				break;
			case 4:
				r = sl, i = cl, sl = n.stateNode.containerInfo, cl = !0, ll(e, t, n), sl = r, cl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Vc(2, n, t), el || Vc(4, n, t), ll(e, t, n);
				break;
			case 1:
				el || (Gc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Uc(n, t, r)), ll(e, t, n);
				break;
			case 21:
				ll(e, t, n);
				break;
			case 22:
				el = (r = el) || n.memoizedState !== null, ll(e, t, n), el = r;
				break;
			default: ll(e, t, n);
		}
	}
	function dl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Rp(e);
			} catch (e) {
				Xu(t, t.return, e);
			}
		}
	}
	function fl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Rp(e);
		} catch (e) {
			Xu(t, t.return, e);
		}
	}
	function pl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new nl()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nl()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function ml(e, t) {
		var n = pl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = td.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function hl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (af(c.type)) {
							sl = c.stateNode, cl = !1;
							break a;
						}
						break;
					case 5:
						sl = c.stateNode, cl = !1;
						break a;
					case 3:
					case 4:
						sl = c.stateNode.containerInfo, cl = !0;
						break a;
				}
				c = c.return;
			}
			if (sl === null) throw Error(i(160));
			ul(o, s, a), sl = null, cl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) _l(t, e), t = t.sibling;
	}
	var gl = null;
	function _l(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				hl(t, e), vl(e), r & 4 && (Vc(3, e, e.return), Bc(3, e), Vc(5, e, e.return));
				break;
			case 1:
				hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), r & 64 && $c && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = gl;
				if (hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								a: {
									r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
									b: switch (r) {
										case "title":
											o = a.getElementsByTagName("title")[0], (!o || o[ut] || o[rt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Vd(o, r, n), o[rt] = e, gt(o), r = o;
											break a;
										case "link":
											var s = Kf("link", "href", a).get(r + (n.href || ""));
											if (s) {
												for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = a.createElement(r), Vd(o, r, n), a.head.appendChild(o);
											break;
										case "meta":
											if (s = Kf("meta", "content", a).get(r + (n.content || ""))) {
												for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = a.createElement(r), Vd(o, r, n), a.head.appendChild(o);
											break;
										default: throw Error(i(468, r));
									}
									o[rt] = e, gt(o), r = o;
								}
								e.stateNode = r;
							} else qf(a, e.type, e.stateNode);
						} else e.stateNode = Vf(a, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && qc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? qf(a, e.type, e.stateNode) : Vf(a, r, e.memoizedProps));
				}
				break;
			case 27:
				hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), n !== null && r & 4 && qc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						Ht(a, "");
					} catch (t) {
						Xu(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, qc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (tl = !0);
				break;
			case 6:
				if (hl(t, e), vl(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Xu(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Gf = null, a = gl, gl = q(t.containerInfo), hl(t, e), gl = a, vl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Rp(t.containerInfo);
				} catch (t) {
					Xu(e, e.return, t);
				}
				tl && (tl = !1, yl(e));
				break;
			case 4:
				r = gl, gl = q(e.stateNode.containerInfo), hl(t, e), vl(e), gl = r;
				break;
			case 12:
				hl(t, e), vl(e);
				break;
			case 31:
				hl(t, e), vl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 13:
				hl(t, e), vl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (iu = B()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = $c, d = el;
				if ($c = u || a, el = d || l, hl(t, e), el = d, $c = u, vl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || $c || el || xl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Xu(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								Xu(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? sf(m, !0) : sf(l.stateNode, !1);
							} catch (e) {
								Xu(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, ml(e, n))));
				break;
			case 19:
				hl(t, e), vl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: hl(t, e), vl(e);
		}
	}
	function vl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Jc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						Zc(e, Yc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Ht(o, ""), n.flags &= -33), Zc(e, Yc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Xc(e, Yc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Xu(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function yl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			yl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function bl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) al(e, t.alternate, t), t = t.sibling;
	}
	function xl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Vc(4, t, t.return), xl(t);
					break;
				case 1:
					Gc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Uc(t, t.return, n), xl(t);
					break;
				case 27: bf(t.stateNode);
				case 26:
				case 5:
					Gc(t, t.return), xl(t);
					break;
				case 22:
					t.memoizedState === null && xl(t);
					break;
				case 30:
					xl(t);
					break;
				default: xl(t);
			}
			e = e.sibling;
		}
	}
	function Sl(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Sl(i, a, n), Bc(4, a);
					break;
				case 1:
					if (Sl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Xu(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ga(c[i], s);
						} catch (e) {
							Xu(r, r.return, e);
						}
					}
					n && o & 64 && Hc(a), Wc(a, a.return);
					break;
				case 27: Qc(a);
				case 26:
				case 5:
					Sl(i, a, n), n && r === null && o & 4 && Kc(a), Wc(a, a.return);
					break;
				case 12:
					Sl(i, a, n);
					break;
				case 31:
					Sl(i, a, n), n && o & 4 && dl(i, a);
					break;
				case 13:
					Sl(i, a, n), n && o & 4 && fl(i, a);
					break;
				case 22:
					a.memoizedState === null && Sl(i, a, n), Wc(a, a.return);
					break;
				case 30: break;
				default: Sl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Cl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && oa(n));
	}
	function wl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && oa(e));
	}
	function Tl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) El(e, t, n, r), t = t.sibling;
	}
	function El(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Tl(e, t, n, r), i & 2048 && Bc(9, t);
				break;
			case 1:
				Tl(e, t, n, r);
				break;
			case 3:
				Tl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && oa(e)));
				break;
			case 12:
				if (i & 2048) {
					Tl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Xu(t, t.return, e);
					}
				} else Tl(e, t, n, r);
				break;
			case 31:
				Tl(e, t, n, r);
				break;
			case 13:
				Tl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? Tl(e, t, n, r) : (a._visibility |= 2, Dl(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? Tl(e, t, n, r) : Ol(e, t), i & 2048 && Cl(o, t);
				break;
			case 24:
				Tl(e, t, n, r), i & 2048 && wl(t.alternate, t);
				break;
			default: Tl(e, t, n, r);
		}
	}
	function Dl(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Dl(a, o, s, c, i), Bc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Dl(a, o, s, c, i)) : u._visibility & 2 ? Dl(a, o, s, c, i) : Ol(a, o), i && l & 2048 && Cl(o.alternate, o);
					break;
				case 24:
					Dl(a, o, s, c, i), i && l & 2048 && wl(o.alternate, o);
					break;
				default: Dl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Ol(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Ol(n, r), i & 2048 && Cl(r.alternate, r);
					break;
				case 24:
					Ol(n, r), i & 2048 && wl(r.alternate, r);
					break;
				default: Ol(n, r);
			}
			t = t.sibling;
		}
	}
	var kl = 8192;
	function Al(e, t, n) {
		if (e.subtreeFlags & kl) for (e = e.child; e !== null;) jl(e, t, n), e = e.sibling;
	}
	function jl(e, t, n) {
		switch (e.tag) {
			case 26:
				Al(e, t, n), e.flags & kl && e.memoizedState !== null && Xf(n, gl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Al(e, t, n);
				break;
			case 3:
			case 4:
				var r = gl;
				gl = q(e.stateNode.containerInfo), Al(e, t, n), gl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = kl, kl = 16777216, Al(e, t, n), kl = r) : Al(e, t, n));
				break;
			default: Al(e, t, n);
		}
	}
	function Ml(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Nl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				rl = r, Il(r, e);
			}
			Ml(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Pl(e), e = e.sibling;
	}
	function Pl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Nl(e), e.flags & 2048 && Vc(9, e, e.return);
				break;
			case 3:
				Nl(e);
				break;
			case 12:
				Nl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Fl(e)) : Nl(e);
				break;
			default: Nl(e);
		}
	}
	function Fl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				rl = r, Il(r, e);
			}
			Ml(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Vc(8, t, t.return), Fl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Fl(t));
					break;
				default: Fl(t);
			}
			e = e.sibling;
		}
	}
	function Il(e, t) {
		for (; rl !== null;) {
			var n = rl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Vc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: oa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, rl = r;
			else a: for (n = e; rl !== null;) {
				r = rl;
				var i = r.sibling, a = r.return;
				if (ol(r), r === n) {
					rl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, rl = i;
					break a;
				}
				rl = a;
			}
		}
	}
	var Ll = {
		getCacheForType: function(e) {
			var t = Qi(ia), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Qi(ia).controller.signal;
		}
	}, Rl = typeof WeakMap == "function" ? WeakMap : Map, zl = 0, Bl = null, Vl = null, Hl = 0, Ul = 0, Wl = null, Gl = !1, Kl = !1, ql = !1, Jl = 0, Yl = 0, Xl = 0, Zl = 0, Ql = 0, $l = 0, eu = 0, tu = null, nu = null, ru = !1, iu = 0, au = 0, ou = Infinity, su = null, cu = null, lu = 0, uu = null, du = null, fu = 0, pu = 0, mu = null, hu = null, gu = 0, _u = null;
	function vu() {
		return zl & 2 && Hl !== 0 ? Hl & -Hl : A.T === null ? et() : _d();
	}
	function yu() {
		if ($l === 0) {
			if (!(Hl & 536870912) || ji) {
				var e = Be;
				Be <<= 1, !(Be & 3932160) && (Be = 262144), $l = e;
			} else $l = 536870912;
		}
		return e = Qa.current, e !== null && (e.flags |= 32), $l;
	}
	function bu(e, t, n) {
		(e === Bl && (Ul === 2 || Ul === 9) || e.cancelPendingCommit !== null) && (Du(e, 0), wu(e, Hl, $l, !1)), qe(e, n), zl & 2 && e === Bl || (e === Bl && (!(zl & 2) && (Zl |= n), Yl === 4 && wu(e, Hl, $l, !1)), ld(e));
	}
	function xu(e, t, n) {
		if (zl & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || V(e, t), a = r ? Fu(e, t) : Nu(e, t, !0), o = r;
		do {
			if (a === 0) {
				Kl && !r && wu(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Cu(n)) a = Nu(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = tu;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Du(c, s).flags |= 256), s = Nu(c, s, !1), s !== 2) {
								if (ql && !l) {
									c.errorRecoveryDisabledLanes |= o, Zl |= o, a = 4;
									break a;
								}
								o = nu, nu = a, o !== null && (nu === null ? nu = o : nu.push.apply(nu, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Du(e, 0), wu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							wu(r, t, $l, !Gl);
							break a;
						case 2:
							nu = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = iu + 300 - B(), 10 < a)) {
						if (wu(r, t, $l, !Gl), Ue(r, 0, !0) !== 0) break a;
						fu = t, r.timeoutHandle = $d(Su.bind(null, r, n, nu, su, ru, t, $l, Zl, eu, Gl, o, "Throttled", -0, 0), a);
						break a;
					}
					Su(r, n, nu, su, ru, t, $l, Zl, eu, Gl, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		ld(e);
	}
	function Su(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Xt
			}, jl(t, a, d);
			var m = (a & 62914560) === a ? iu - B() : (a & 4194048) === a ? au - B() : 0;
			if (m = Qf(d, m), m !== null) {
				fu = a, e.cancelPendingCommit = m(Hu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), wu(e, a, o, !l);
				return;
			}
		}
		Hu(e, t, a, n, r, i, o, s, c);
	}
	function Cu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!yr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function wu(e, t, n, r) {
		t &= ~Ql, t &= ~Zl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Fe(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Ye(e, n, t);
	}
	function Tu() {
		return zl & 6 ? !0 : (ud(0, !1), !1);
	}
	function Eu() {
		if (Vl !== null) {
			if (Ul === 0) var e = Vl.return;
			else e = Vl, Wi = Ui = null, Eo(e), Da = null, Oa = 0, e = Vl;
			for (; e !== null;) zc(e.alternate, e), e = e.return;
			Vl = null;
		}
	}
	function Du(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, ef(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), fu = 0, Eu(), Bl = e, Vl = n = oi(e.current, null), Hl = t, Ul = 0, Wl = null, Gl = !1, Kl = V(e, t), ql = !1, eu = $l = Ql = Zl = Xl = Yl = 0, nu = tu = null, ru = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Fe(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Jl = t, Xr(), n;
	}
	function Ou(e, t) {
		G = null, A.H = Is, t === _a || t === ya ? (t = Ta(), Ul = 3) : t === va ? (t = Ta(), Ul = 4) : Ul = t === ec ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Wl = t, Vl === null && (Yl = 1, Js(e, mi(t, e.current)));
	}
	function ku() {
		var e = Qa.current;
		return e === null ? !0 : (Hl & 4194048) === Hl ? $a === null : (Hl & 62914560) === Hl || Hl & 536870912 ? e === $a : !1;
	}
	function Au() {
		var e = A.H;
		return A.H = Is, e === null ? Is : e;
	}
	function ju() {
		var e = A.A;
		return A.A = Ll, e;
	}
	function Mu() {
		Yl = 4, Gl || (Hl & 4194048) !== Hl && Qa.current !== null || (Kl = !0), !(Xl & 134217727) && !(Zl & 134217727) || Bl === null || wu(Bl, Hl, $l, !1);
	}
	function Nu(e, t, n) {
		var r = zl;
		zl |= 2;
		var i = Au(), a = ju();
		(Bl !== e || Hl !== t) && (su = null, Du(e, t)), t = !1;
		var o = Yl;
		a: do
			try {
				if (Ul !== 0 && Vl !== null) {
					var s = Vl, c = Wl;
					switch (Ul) {
						case 8:
							Eu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Qa.current === null && (t = !0);
							var l = Ul;
							if (Ul = 0, Wl = null, zu(e, s, c, l), n && Kl) {
								o = 0;
								break a;
							}
							break;
						default: l = Ul, Ul = 0, Wl = null, zu(e, s, c, l);
					}
				}
				Pu(), o = Yl;
				break;
			} catch (t) {
				Ou(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Wi = Ui = null, zl = r, A.H = i, A.A = a, Vl === null && (Bl = null, Hl = 0, Xr()), o;
	}
	function Pu() {
		for (; Vl !== null;) Lu(Vl);
	}
	function Fu(e, t) {
		var n = zl;
		zl |= 2;
		var r = Au(), a = ju();
		Bl !== e || Hl !== t ? (su = null, ou = B() + 500, Du(e, t)) : Kl = V(e, t);
		a: do
			try {
				if (Ul !== 0 && Vl !== null) {
					t = Vl;
					var o = Wl;
					b: switch (Ul) {
						case 1:
							Ul = 0, Wl = null, zu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (xa(o)) {
								Ul = 0, Wl = null, Ru(t);
								break;
							}
							t = function() {
								Ul !== 2 && Ul !== 9 || Bl !== e || (Ul = 7), ld(e);
							}, o.then(t, t);
							break a;
						case 3:
							Ul = 7;
							break a;
						case 4:
							Ul = 5;
							break a;
						case 7:
							xa(o) ? (Ul = 0, Wl = null, Ru(t)) : (Ul = 0, Wl = null, zu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Vl.tag) {
								case 26: s = Vl.memoizedState;
								case 5:
								case 27:
									var c = Vl;
									if (s ? Yf(s) : c.stateNode.complete) {
										Ul = 0, Wl = null;
										var l = c.sibling;
										if (l !== null) Vl = l;
										else {
											var u = c.return;
											u === null ? Vl = null : (Vl = u, Bu(u));
										}
										break b;
									}
							}
							Ul = 0, Wl = null, zu(e, t, o, 5);
							break;
						case 6:
							Ul = 0, Wl = null, zu(e, t, o, 6);
							break;
						case 8:
							Eu(), Yl = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Iu();
				break;
			} catch (t) {
				Ou(e, t);
			}
		while (1);
		return Wi = Ui = null, A.H = r, A.A = a, zl = n, Vl === null ? (Bl = null, Hl = 0, Xr(), Yl) : 0;
	}
	function Iu() {
		for (; Vl !== null && !Se();) Lu(Vl);
	}
	function Lu(e) {
		var t = Ac(e.alternate, e, Jl);
		e.memoizedProps = e.pendingProps, t === null ? Bu(e) : Vl = t;
	}
	function Ru(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = mc(n, t, t.pendingProps, t.type, void 0, Hl);
				break;
			case 11:
				t = mc(n, t, t.pendingProps, t.type.render, t.ref, Hl);
				break;
			case 5: Eo(t);
			default: zc(n, t), t = Vl = si(t, Jl), t = Ac(n, t, Jl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Bu(e) : Vl = t;
	}
	function zu(e, t, n, r) {
		Wi = Ui = null, Eo(t), Da = null, Oa = 0;
		var i = t.return;
		try {
			if ($s(e, i, t, n, Hl)) {
				Yl = 1, Js(e, mi(n, e.current)), Vl = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Vl = i, t;
			Yl = 1, Js(e, mi(n, e.current)), Vl = null;
			return;
		}
		t.flags & 32768 ? (ji || r === 1 ? e = !0 : Kl || Hl & 536870912 ? e = !1 : (Gl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Vu(t, e)) : Bu(t);
	}
	function Bu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Vu(t, Gl);
				return;
			}
			e = t.return;
			var n = Lc(t.alternate, t, Jl);
			if (n !== null) {
				Vl = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Vl = t;
				return;
			}
			Vl = t = e;
		} while (t !== null);
		Yl === 0 && (Yl = 5);
	}
	function Vu(e, t) {
		do {
			var n = Rc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Vl = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Vl = e;
				return;
			}
			Vl = e = n;
		} while (e !== null);
		Yl = 6, Vl = null;
	}
	function Hu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			qu();
		while (lu !== 0);
		if (zl & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= H, Je(e, n, o, s, c, l), e === Bl && (Vl = Bl = null, Hl = 0), du = t, uu = e, fu = n, pu = o, mu = a, hu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, nd(De, function() {
				return Ju(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = A.T, A.T = null, a = j.p, j.p = 2, s = zl, zl |= 4;
				try {
					il(e, t, n);
				} finally {
					zl = s, j.p = a, A.T = r;
				}
			}
			lu = 1, Uu(), Wu(), Gu();
		}
	}
	function Uu() {
		if (lu === 1) {
			lu = 0;
			var e = uu, t = du, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = A.T, A.T = null;
				var r = j.p;
				j.p = 2;
				var i = zl;
				zl |= 4;
				try {
					_l(t, e);
					var a = Kd, o = wr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && Cr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Tr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Sr(s, h), v = Sr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					fp = !!Gd, Kd = Gd = null;
				} finally {
					zl = i, j.p = r, A.T = n;
				}
			}
			e.current = t, lu = 2;
		}
	}
	function Wu() {
		if (lu === 2) {
			lu = 0;
			var e = uu, t = du, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = A.T, A.T = null;
				var r = j.p;
				j.p = 2;
				var i = zl;
				zl |= 4;
				try {
					al(e, t.alternate, t);
				} finally {
					zl = i, j.p = r, A.T = n;
				}
			}
			lu = 3;
		}
	}
	function Gu() {
		if (lu === 4 || lu === 3) {
			lu = 0, Ce();
			var e = uu, t = du, n = fu, r = hu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? lu = 5 : (lu = 0, du = uu = null, Ku(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (cu = null), $e(n), t = t.stateNode, Ne && typeof Ne.onCommitFiberRoot == "function") try {
				Ne.onCommitFiberRoot(Me, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = A.T, i = j.p, j.p = 2, A.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					A.T = t, j.p = i;
				}
			}
			fu & 3 && qu(), ld(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === _u ? gu++ : (gu = 0, _u = e) : gu = 0, ud(0, !1);
		}
	}
	function Ku(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, oa(t)));
	}
	function qu() {
		return Uu(), Wu(), Gu(), Ju();
	}
	function Ju() {
		if (lu !== 5) return !1;
		var e = uu, t = pu;
		pu = 0;
		var n = $e(fu), r = A.T, a = j.p;
		try {
			j.p = 32 > n ? 32 : n, A.T = null, n = mu, mu = null;
			var o = uu, s = fu;
			if (lu = 0, du = uu = null, fu = 0, zl & 6) throw Error(i(331));
			var c = zl;
			if (zl |= 4, Pl(o.current), El(o, o.current, s, n), zl = c, ud(0, !1), Ne && typeof Ne.onPostCommitFiberRoot == "function") try {
				Ne.onPostCommitFiberRoot(Me, o);
			} catch {}
			return !0;
		} finally {
			j.p = a, A.T = r, Ku(e, t);
		}
	}
	function Yu(e, t, n) {
		t = mi(n, t), t = Xs(e.stateNode, t, 2), e = za(e, t, 2), e !== null && (qe(e, 2), ld(e));
	}
	function Xu(e, t, n) {
		if (e.tag === 3) Yu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Yu(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (cu === null || !cu.has(r))) {
					e = mi(n, e), n = Zs(2), r = za(t, n, 2), r !== null && (Qs(n, r, t, e), qe(r, 2), ld(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Zu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Rl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (ql = !0, i.add(n), e = Qu.bind(null, e, t, n), t.then(e, e));
	}
	function Qu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Bl === e && (Hl & n) === n && (Yl === 4 || Yl === 3 && (Hl & 62914560) === Hl && 300 > B() - iu ? !(zl & 2) && Du(e, 0) : Ql |= n, eu === Hl && (eu = 0)), ld(e);
	}
	function $u(e, t) {
		t === 0 && (t = Ge()), e = $r(e, t), e !== null && (qe(e, t), ld(e));
	}
	function ed(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), $u(e, n);
	}
	function td(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), $u(e, n);
	}
	function nd(e, t) {
		return z(e, t);
	}
	var rd = null, id = null, ad = !1, od = !1, sd = !1, cd = 0;
	function ld(e) {
		e !== id && e.next === null && (id === null ? rd = id = e : id = id.next = e), od = !0, ad || (ad = !0, gd());
	}
	function ud(e, t) {
		if (!sd && od) {
			sd = !0;
			do
				for (var n = !1, r = rd; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Fe(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, hd(r, a));
						} else a = Hl, a = Ue(r, r === Bl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || V(r, a) || (n = !0, hd(r, a));
					}
					r = r.next;
				}
			while (n);
			sd = !1;
		}
	}
	function dd() {
		fd();
	}
	function fd() {
		od = ad = !1;
		var e = 0;
		cd !== 0 && Qd() && (e = cd);
		for (var t = B(), n = null, r = rd; r !== null;) {
			var i = r.next, a = pd(r, t);
			a === 0 ? (r.next = null, n === null ? rd = i : n.next = i, i === null && (id = n)) : (n = r, (e !== 0 || a & 3) && (od = !0)), r = i;
		}
		lu !== 0 && lu !== 5 || ud(e, !1), cd !== 0 && (cd = 0);
	}
	function pd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Fe(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = We(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Bl, n = Hl, n = Ue(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Ul === 2 || Ul === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && xe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || V(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && xe(r), $e(n)) {
				case 2:
				case 8:
					n = Ee;
					break;
				case 32:
					n = De;
					break;
				case 268435456:
					n = ke;
					break;
				default: n = De;
			}
			return r = md.bind(null, e), n = z(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && xe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function md(e, t) {
		if (lu !== 0 && lu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (qu() && e.callbackNode !== n) return null;
		var r = Hl;
		return r = Ue(e, e === Bl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (xu(e, r, t), pd(e, B()), e.callbackNode != null && e.callbackNode === n ? md.bind(null, e) : null);
	}
	function hd(e, t) {
		if (qu()) return null;
		xu(e, t, !0);
	}
	function gd() {
		nf(function() {
			zl & 6 ? z(Te, dd) : fd();
		});
	}
	function _d() {
		if (cd === 0) {
			var e = W;
			e === 0 && (e = ze, ze <<= 1, !(ze & 261888) && (ze = 256)), cd = e;
		}
		return cd;
	}
	function vd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Yt("" + e);
	}
	function yd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function bd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = vd((i[it] || null).action), o = r.submitter;
			o && (t = (t = o[it] || null) ? vd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new vn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (cd !== 0) {
								var e = o ? yd(i, o) : new FormData(i);
								Ss(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? yd(i, o) : new FormData(i), Ss(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var xd = 0; xd < Gr.length; xd++) {
		var Sd = Gr[xd];
		Kr(Sd.toLowerCase(), "on" + (Sd[0].toUpperCase() + Sd.slice(1)));
	}
	Kr(Lr, "onAnimationEnd"), Kr(Rr, "onAnimationIteration"), Kr(zr, "onAnimationStart"), Kr("dblclick", "onDoubleClick"), Kr("focusin", "onFocus"), Kr("focusout", "onBlur"), Kr(Br, "onTransitionRun"), Kr(Vr, "onTransitionStart"), Kr(Hr, "onTransitionCancel"), Kr(Ur, "onTransitionEnd"), bt("onMouseEnter", ["mouseout", "mouseover"]), bt("onMouseLeave", ["mouseout", "mouseover"]), bt("onPointerEnter", ["pointerout", "pointerover"]), bt("onPointerLeave", ["pointerout", "pointerover"]), yt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), yt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), yt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), yt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), yt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), yt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Cd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), wd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Cd));
	function Td(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						qr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						qr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function K(e, t) {
		var n = t[ot];
		n === void 0 && (n = t[ot] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (kd(t, e, 2, !1), n.add(r));
	}
	function Ed(e, t, n) {
		var r = 0;
		t && (r |= 4), kd(n, e, r, t);
	}
	var Dd = "_reactListening" + Math.random().toString(36).slice(2);
	function Od(e) {
		if (!e[Dd]) {
			e[Dd] = !0, _t.forEach(function(t) {
				t !== "selectionchange" && (wd.has(t) || Ed(t, !1, e), Ed(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Dd] || (t[Dd] = !0, Ed("selectionchange", !1, t));
		}
	}
	function kd(e, t, n, r) {
		switch (yp(t)) {
			case 2:
				var i = pp;
				break;
			case 8:
				i = mp;
				break;
			default: i = hp;
		}
		n = i.bind(null, t, n, e), i = void 0, !sn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Ad(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = ft(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		rn(function() {
			var r = a, i = Qt(n), s = [];
			a: {
				var c = Wr.get(e);
				if (c !== void 0) {
					var l = vn, u = e;
					switch (e) {
						case "keypress": if (pn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = In;
							break;
						case "focusin":
							u = "focus", l = Dn;
							break;
						case "focusout":
							u = "blur", l = Dn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Dn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Tn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = En;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Rn;
							break;
						case Lr:
						case Rr:
						case zr:
							l = On;
							break;
						case Ur:
							l = zn;
							break;
						case "scroll":
						case "scrollend":
							l = bn;
							break;
						case "wheel":
							l = Bn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = kn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Ln;
							break;
						case "toggle":
						case "beforetoggle": l = Vn;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = an(m, p), g != null && d.push(jd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Zt && (u = n.relatedTarget || n.fromElement) && (ft(u) || u[at])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? ft(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = Tn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Ln, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : mt(l), h = u == null ? c : mt(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, ft(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Nd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Pd(s, c, l, d, !1), u !== null && f !== null && Pd(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? mt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = sr;
					else if (tr(c)) {
						if (cr) v = _r;
						else {
							v = hr;
							var y = mr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Kt(r.elementType) && (v = sr) : v = gr;
					if (v &&= v(e, r)) {
						nr(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && Rt(c, "number", c.value);
				}
				switch (y = r ? mt(r) : window, e) {
					case "focusin":
						(tr(y) || y.contentEditable === "true") && (Dr = y, Or = r, kr = null);
						break;
					case "focusout":
						kr = Or = Dr = null;
						break;
					case "mousedown":
						Ar = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Ar = !1, jr(s, n, i);
						break;
					case "selectionchange": if (Er) break;
					case "keydown":
					case "keyup": jr(s, n, i);
				}
				var b;
				if (Un) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else Zn ? Yn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Kn && n.locale !== "ko" && (Zn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Zn && (b = fn()) : (ln = i, un = "value" in ln ? ln.value : ln.textContent, Zn = !0)), y = Md(r, x), 0 < y.length && (x = new An(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Xn(n), b !== null && (x.data = b)))), (b = Gn ? Qn(e, n) : $n(e, n)) && (x = Md(r, "onBeforeInput"), 0 < x.length && (y = new An("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), bd(s, e, r, n, i);
			}
			Td(s, t);
		});
	}
	function jd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Md(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = an(e, n), i != null && r.unshift(jd(e, i, a)), i = an(e, t), i != null && r.push(jd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Nd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Pd(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = an(n, a), l != null && o.unshift(jd(n, l, c))) : i || (l = an(n, a), l != null && o.push(jd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Fd = /\r\n?/g, Id = /\u0000|\uFFFD/g;
	function Ld(e) {
		return (typeof e == "string" ? e : "" + e).replace(Fd, "\n").replace(Id, "");
	}
	function Rd(e, t) {
		return t = Ld(t), Ld(e) === t;
	}
	function zd(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Ht(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Ht(e, "" + r);
				break;
			case "className":
				Et(e, "class", r);
				break;
			case "tabIndex":
				Et(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Et(e, n, r);
				break;
			case "style":
				Gt(e, r, o);
				break;
			case "data": if (t !== "object") {
				Et(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Yt("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && zd(e, t, "name", a.name, a, null), zd(e, t, "formEncType", a.formEncType, a, null), zd(e, t, "formMethod", a.formMethod, a, null), zd(e, t, "formTarget", a.formTarget, a, null)) : (zd(e, t, "encType", a.encType, a, null), zd(e, t, "method", a.method, a, null), zd(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Yt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Xt);
				break;
			case "onScroll":
				r != null && K("scroll", e);
				break;
			case "onScrollEnd":
				r != null && K("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = Yt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				K("beforetoggle", e), K("toggle", e), Tt(e, "popover", r);
				break;
			case "xlinkActuate":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Dt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Dt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Dt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Dt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Tt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = qt.get(n) || n, Tt(e, n, r));
		}
	}
	function Bd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Gt(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? Ht(e, r) : (typeof r == "number" || typeof r == "bigint") && Ht(e, "" + r);
				break;
			case "onScroll":
				r != null && K("scroll", e);
				break;
			case "onScrollEnd":
				r != null && K("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Xt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!vt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[it] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Tt(e, n, r);
			}
		}
	}
	function Vd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				K("error", e), K("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: zd(e, t, o, s, n, null);
					}
				}
				a && zd(e, t, "srcSet", n.srcSet, n, null), r && zd(e, t, "src", n.src, n, null);
				return;
			case "input":
				K("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: zd(e, t, r, d, n, null);
					}
				}
				Lt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in K("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: zd(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && zt(e, !!r, n, !0) : zt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in K("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: zd(e, t, s, c, n, null);
				}
				Vt(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: zd(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				K("beforetoggle", e), K("toggle", e), K("cancel", e), K("close", e);
				break;
			case "iframe":
			case "object":
				K("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Cd.length; r++) K(Cd[r], e);
				break;
			case "image":
				K("error", e), K("load", e);
				break;
			case "details":
				K("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": K("error", e), K("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: zd(e, t, u, r, n, null);
				}
				return;
			default: if (Kt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Bd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && zd(e, t, c, r, n, null));
	}
	function Hd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || zd(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && zd(e, t, p, m, r, f);
					}
				}
				It(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || zd(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && zd(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? zt(e, !!n, n ? [] : "", !1) : zt(e, !!n, t, !0)) : zt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: zd(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && zd(e, t, s, a, r, o);
				}
				Bt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: zd(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: zd(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && zd(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: zd(e, t, u, p, r, m);
				}
				return;
			default: if (Kt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Bd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Bd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && zd(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || zd(e, t, f, p, r, m);
	}
	function Ud(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Wd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Ud(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Ud(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Gd = null, Kd = null;
	function qd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Jd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Yd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Xd(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Zd = null;
	function Qd() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== Zd && (Zd = e, !0) : (Zd = null, !1);
	}
	var $d = typeof setTimeout == "function" ? setTimeout : void 0, ef = typeof clearTimeout == "function" ? clearTimeout : void 0, tf = typeof Promise == "function" ? Promise : void 0, nf = typeof queueMicrotask == "function" ? queueMicrotask : tf === void 0 ? $d : function(e) {
		return tf.resolve(null).then(e).catch(rf);
	};
	function rf(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function af(e) {
		return e === "head";
	}
	function of(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Rp(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") bf(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, bf(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[ut] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && bf(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Rp(t);
	}
	function sf(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function cf(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					cf(n), dt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function lf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[ut]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = hf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function uf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = hf(e.nextSibling), e === null)) return null;
		return e;
	}
	function df(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = hf(e.nextSibling), e === null)) return null;
		return e;
	}
	function ff(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function pf(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function mf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function hf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var gf = null;
	function _f(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return hf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function vf(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function yf(e, t, n) {
		switch (t = qd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function bf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		dt(e);
	}
	var xf = /* @__PURE__ */ new Map(), Sf = /* @__PURE__ */ new Set();
	function q(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Cf = j.d;
	j.d = {
		f: wf,
		r: Tf,
		D: Of,
		C: kf,
		L: Af,
		m: jf,
		X: Nf,
		S: Mf,
		M: Pf
	};
	function wf() {
		var e = Cf.f(), t = Tu();
		return e || t;
	}
	function Tf(e) {
		var t = pt(e);
		t !== null && t.tag === 5 && t.type === "form" ? ws(t) : Cf.r(e);
	}
	var Ef = typeof document > "u" ? null : document;
	function Df(e, t, n) {
		var r = Ef;
		if (r && typeof t == "string" && t) {
			var i = Ft(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), Sf.has(i) || (Sf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Vd(t, "link", e), gt(t), r.head.appendChild(t)));
		}
	}
	function Of(e) {
		Cf.D(e), Df("dns-prefetch", e, null);
	}
	function kf(e, t) {
		Cf.C(e, t), Df("preconnect", e, t);
	}
	function Af(e, t, n) {
		Cf.L(e, t, n);
		var r = Ef;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Ft(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Ft(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Ft(n.imageSizes) + "\"]")) : i += "[href=\"" + Ft(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = If(e);
					break;
				case "script": a = Bf(e);
			}
			xf.has(a) || (e = p({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), xf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Lf(a)) || t === "script" && r.querySelector(J(a)) || (t = r.createElement("link"), Vd(t, "link", e), gt(t), r.head.appendChild(t)));
		}
	}
	function jf(e, t) {
		Cf.m(e, t);
		var n = Ef;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Ft(r) + "\"][href=\"" + Ft(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Bf(e);
			}
			if (!xf.has(a) && (e = p({
				rel: "modulepreload",
				href: e
			}, t), xf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(J(a))) return;
				}
				r = n.createElement("link"), Vd(r, "link", e), gt(r), n.head.appendChild(r);
			}
		}
	}
	function Mf(e, t, n) {
		Cf.S(e, t, n);
		var r = Ef;
		if (r && e) {
			var i = ht(r).hoistableStyles, a = If(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Lf(a))) s.loading = 5;
				else {
					e = p({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = xf.get(a)) && Uf(e, n);
					var c = o = r.createElement("link");
					gt(c), Vd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Hf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Nf(e, t) {
		Cf.X(e, t);
		var n = Ef;
		if (n && e) {
			var r = ht(n).hoistableScripts, i = Bf(e), a = r.get(i);
			a || (a = n.querySelector(J(i)), a || (e = p({
				src: e,
				async: !0
			}, t), (t = xf.get(i)) && Wf(e, t), a = n.createElement("script"), gt(a), Vd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Pf(e, t) {
		Cf.M(e, t);
		var n = Ef;
		if (n && e) {
			var r = ht(n).hoistableScripts, i = Bf(e), a = r.get(i);
			a || (a = n.querySelector(J(i)), a || (e = p({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = xf.get(i)) && Wf(e, t), a = n.createElement("script"), gt(a), Vd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Ff(e, t, n, r) {
		var a = (a = I.current) ? q(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = If(n.href), n = ht(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = If(n.href);
					var o = ht(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Lf(e))) && !o._p && (s.instance = o, s.state.loading = 5), xf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, xf.set(e, n), o || zf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Bf(n), n = ht(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function If(e) {
		return "href=\"" + Ft(e) + "\"";
	}
	function Lf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Rf(e) {
		return p({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function zf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Vd(t, "link", n), gt(t), e.head.appendChild(t));
	}
	function Bf(e) {
		return "[src=\"" + Ft(e) + "\"]";
	}
	function J(e) {
		return "script[async]" + e;
	}
	function Vf(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Ft(n.href) + "\"]");
				if (r) return t.instance = r, gt(r), r;
				var a = p({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), gt(r), Vd(r, "style", a), Hf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = If(n.href);
				var o = e.querySelector(Lf(a));
				if (o) return t.state.loading |= 4, t.instance = o, gt(o), o;
				r = Rf(n), (a = xf.get(a)) && Uf(r, a), o = (e.ownerDocument || e).createElement("link"), gt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Vd(o, "link", r), t.state.loading |= 4, Hf(o, n.precedence, e), t.instance = o;
			case "script": return o = Bf(n.src), (a = e.querySelector(J(o))) ? (t.instance = a, gt(a), a) : (r = n, (a = xf.get(o)) && (r = p({}, n), Wf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), gt(a), Vd(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Hf(r, n.precedence, e));
		return t.instance;
	}
	function Hf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Uf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Wf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Gf = null;
	function Kf(e, t, n) {
		if (Gf === null) {
			var r = /* @__PURE__ */ new Map(), i = Gf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Gf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[ut] || a[rt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function qf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Jf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Yf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = If(r.href), a = t.querySelector(Lf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = $f.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, gt(a);
					return;
				}
				a = t.ownerDocument || t, r = Rf(r), (i = xf.get(i)) && Uf(r, i), a = a.createElement("link"), gt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Vd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = $f.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Zf = 0;
	function Qf(e, t) {
		return e.stylesheets && e.count === 0 && tp(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && tp(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Zf === 0 && (Zf = 62500 * Wd());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && tp(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Zf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function $f() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) tp(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var ep = null;
	function tp(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ep = /* @__PURE__ */ new Map(), t.forEach(np, e), ep = null, $f.call(e));
	}
	function np(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ep.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ep.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = $f.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var rp = {
		$$typeof: S,
		Provider: null,
		Consumer: null,
		_currentValue: M,
		_currentValue2: M,
		_threadCount: 0
	};
	function ip(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ke(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ke(0), this.hiddenUpdates = Ke(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ap(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ip(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ii(3, null, null, t), e.current = a, a.stateNode = e, t = aa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ia(a), e;
	}
	function op(e) {
		return e ? (e = ni, e) : ni;
	}
	function sp(e, t, n, r, i, a) {
		i = op(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ra(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = za(e, r, t), n !== null && (bu(n, e, t), Ba(n, e, t));
	}
	function cp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function lp(e, t) {
		cp(e, t), (e = e.alternate) && cp(e, t);
	}
	function up(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = $r(e, 67108864);
			t !== null && bu(t, e, 67108864), lp(e, 67108864);
		}
	}
	function dp(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = vu();
			t = Qe(t);
			var n = $r(e, t);
			n !== null && bu(n, e, t), lp(e, t);
		}
	}
	var fp = !0;
	function pp(e, t, n, r) {
		var i = A.T;
		A.T = null;
		var a = j.p;
		try {
			j.p = 2, hp(e, t, n, r);
		} finally {
			j.p = a, A.T = i;
		}
	}
	function mp(e, t, n, r) {
		var i = A.T;
		A.T = null;
		var a = j.p;
		try {
			j.p = 8, hp(e, t, n, r);
		} finally {
			j.p = a, A.T = i;
		}
	}
	function hp(e, t, n, r) {
		if (fp) {
			var i = gp(r);
			if (i === null) Ad(e, t, r, _p, n), Op(e, r);
			else if (Ap(i, e, t, n, r)) r.stopPropagation();
			else if (Op(e, r), t & 4 && -1 < Dp.indexOf(e)) {
				for (; i !== null;) {
					var a = pt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = He(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Fe(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									ld(a), !(zl & 6) && (ou = B() + 500, ud(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = $r(a, 2), s !== null && bu(s, a, 2), Tu(), lp(a, 2);
					}
					if (a = gp(r), a === null && Ad(e, t, r, _p, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Ad(e, t, r, null, n);
		}
	}
	function gp(e) {
		return e = Qt(e), vp(e);
	}
	var _p = null;
	function vp(e) {
		if (_p = null, e = ft(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return _p = e, null;
	}
	function yp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (we()) {
				case Te: return 2;
				case Ee: return 8;
				case De:
				case Oe: return 32;
				case ke: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var bp = !1, xp = null, Sp = null, Cp = null, wp = /* @__PURE__ */ new Map(), Tp = /* @__PURE__ */ new Map(), Ep = [], Dp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Op(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				xp = null;
				break;
			case "dragenter":
			case "dragleave":
				Sp = null;
				break;
			case "mouseover":
			case "mouseout":
				Cp = null;
				break;
			case "pointerover":
			case "pointerout":
				wp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": Tp.delete(t.pointerId);
		}
	}
	function kp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = pt(t), t !== null && up(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ap(e, t, n, r, i) {
		switch (t) {
			case "focusin": return xp = kp(xp, e, t, n, r, i), !0;
			case "dragenter": return Sp = kp(Sp, e, t, n, r, i), !0;
			case "mouseover": return Cp = kp(Cp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return wp.set(a, kp(wp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, Tp.set(a, kp(Tp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function jp(e) {
		var t = ft(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, tt(e.priority, function() {
							dp(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, tt(e.priority, function() {
							dp(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Mp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = gp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Zt = r, n.target.dispatchEvent(r), Zt = null;
			} else return t = pt(n), t !== null && up(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Np(e, t, n) {
		Mp(e) && n.delete(t);
	}
	function Pp() {
		bp = !1, xp !== null && Mp(xp) && (xp = null), Sp !== null && Mp(Sp) && (Sp = null), Cp !== null && Mp(Cp) && (Cp = null), wp.forEach(Np), Tp.forEach(Np);
	}
	function Fp(e, n) {
		e.blockedOn === n && (e.blockedOn = null, bp || (bp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Pp)));
	}
	var Ip = null;
	function Lp(e) {
		Ip !== e && (Ip = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Ip === e && (Ip = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (vp(r || n) === null) continue;
					break;
				}
				var a = pt(n);
				a !== null && (e.splice(t, 3), t -= 3, Ss(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Rp(e) {
		function t(t) {
			return Fp(t, e);
		}
		xp !== null && Fp(xp, e), Sp !== null && Fp(Sp, e), Cp !== null && Fp(Cp, e), wp.forEach(t), Tp.forEach(t);
		for (var n = 0; n < Ep.length; n++) {
			var r = Ep[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ep.length && (n = Ep[0], n.blockedOn === null);) jp(n), n.blockedOn === null && Ep.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[it] || null;
			if (typeof a == "function") o || Lp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[it] || null) s = o.formAction;
					else if (vp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Lp(n);
			}
		}
	}
	function zp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Bp(e) {
		this._internalRoot = e;
	}
	Vp.prototype.render = Bp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		sp(n, vu(), e, t, null, null);
	}, Vp.prototype.unmount = Bp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			sp(e.current, 2, null, e, null, null), Tu(), t[at] = null;
		}
	};
	function Vp(e) {
		this._internalRoot = e;
	}
	Vp.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = et();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ep.length && t !== 0 && t < Ep[n].priority; n++);
			Ep.splice(n, 0, e), n === 0 && jp(e);
		}
	};
	var Hp = n.version;
	if (Hp !== "19.2.8") throw Error(i(527, Hp, "19.2.8"));
	j.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : f(e), e = e === null ? null : e.stateNode, e;
	};
	var Up = {
		bundleType: 0,
		version: "19.2.8",
		rendererPackageName: "react-dom",
		currentDispatcherRef: A,
		reconcilerVersion: "19.2.8"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Wp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Wp.isDisabled && Wp.supportsFiber) try {
			Me = Wp.inject(Up), Ne = Wp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Gs, s = Ks, c = qs;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ap(e, 1, !1, null, null, n, r, null, o, s, c, zp), e[at] = t.current, Od(e), new Bp(t);
	}, e.hydrateRoot = function(e, t, n) {
		if (!a(e)) throw Error(i(299));
		var r = !1, o = "", s = Gs, c = Ks, l = qs, u = null;
		return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (l = n.onRecoverableError), n.formState !== void 0 && (u = n.formState)), t = ap(e, 1, !0, t, n ?? null, r, o, u, s, c, l, zp), t.context = op(null), n = t.current, r = vu(), r = Qe(r), o = Ra(r), o.callback = null, za(n, o, r), n = r, t.current.lanes = n, qe(t, n), ld(t), e[at] = t.current, Od(e), new Vp(t);
	}, e.version = "19.2.8";
})), y = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e, t) {
			for (e = e.memoizedState; e !== null && 0 < t;) e = e.next, t--;
			return e;
		}
		function n(e, t, r, i) {
			if (r >= t.length) return i;
			var a = t[r], o = Bf(e) ? e.slice() : q({}, e);
			return o[a] = n(e[a], t, r + 1, i), o;
		}
		function r(e, t, n) {
			if (t.length !== n.length) console.warn("copyWithRename() expects paths of the same length");
			else {
				for (var r = 0; r < n.length - 1; r++) if (t[r] !== n[r]) {
					console.warn("copyWithRename() expects paths to be the same except for the deepest key");
					return;
				}
				return i(e, t, n, 0);
			}
		}
		function i(e, t, n, r) {
			var a = t[r], o = Bf(e) ? e.slice() : q({}, e);
			return r + 1 === t.length ? (o[n[r]] = o[a], Bf(o) ? o.splice(a, 1) : delete o[a]) : o[a] = i(e[a], t, n, r + 1), o;
		}
		function a(e, t, n) {
			var r = t[n], i = Bf(e) ? e.slice() : q({}, e);
			return n + 1 === t.length ? (Bf(i) ? i.splice(r, 1) : delete i[r], i) : (i[r] = a(e[r], t, n + 1), i);
		}
		function o() {
			return !1;
		}
		function s() {
			return null;
		}
		function c() {
			console.error("Do not call Hooks inside useEffect(...), useMemo(...), or other built-in Hooks. You can only call Hooks at the top level of your React function. For more information, see https://react.dev/link/rules-of-hooks");
		}
		function l() {
			console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
		}
		function u() {}
		function f() {}
		function p(e) {
			var t = [];
			return e.forEach(function(e) {
				t.push(e);
			}), t.sort().join(", ");
		}
		function h(e, t, n, r) {
			return new ur(e, t, n, r);
		}
		function g(e, t) {
			e.context === kg && (qd(e.current, 2, t, e, null, null), Qc());
		}
		function v(e, t) {
			if (Ag !== null) {
				var n = t.staleFamilies;
				t = t.updatedFamilies, wl(), lr(e.current, t, n), Qc();
			}
		}
		function y(e) {
			Ag = e;
		}
		function b(e) {
			return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
		}
		function x(e) {
			var t = e, n = e;
			if (e.alternate) for (; t.return;) t = t.return;
			else {
				e = t;
				do
					t = e, t.flags & 4098 && (n = t.return), e = t.return;
				while (e);
			}
			return t.tag === 3 ? n : null;
		}
		function ee(e) {
			if (e.tag === 13) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function S(e) {
			if (e.tag === 31) {
				var t = e.memoizedState;
				if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
			}
			return null;
		}
		function C(e) {
			if (x(e) !== e) throw Error("Unable to find node on an unmounted component.");
		}
		function w(e) {
			var t = e.alternate;
			if (!t) {
				if (t = x(e), t === null) throw Error("Unable to find node on an unmounted component.");
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var i = n.return;
				if (i === null) break;
				var a = i.alternate;
				if (a === null) {
					if (r = i.return, r !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (i.child === a.child) {
					for (a = i.child; a;) {
						if (a === n) return C(i), e;
						if (a === r) return C(i), t;
						a = a.sibling;
					}
					throw Error("Unable to find node on an unmounted component.");
				}
				if (n.return !== r.return) n = i, r = a;
				else {
					for (var o = !1, s = i.child; s;) {
						if (s === n) {
							o = !0, n = i, r = a;
							break;
						}
						if (s === r) {
							o = !0, r = i, n = a;
							break;
						}
						s = s.sibling;
					}
					if (!o) {
						for (s = a.child; s;) {
							if (s === n) {
								o = !0, n = a, r = i;
								break;
							}
							if (s === r) {
								o = !0, r = a, n = i;
								break;
							}
							s = s.sibling;
						}
						if (!o) throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
					}
				}
				if (n.alternate !== r) throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
			}
			if (n.tag !== 3) throw Error("Unable to find node on an unmounted component.");
			return n.stateNode.current === n ? e : t;
		}
		function te(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e;
			for (e = e.child; e !== null;) {
				if (t = te(e), t !== null) return t;
				e = e.sibling;
			}
			return null;
		}
		function ne(e) {
			return typeof e != "object" || !e ? null : (e = Rf && e[Rf] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function T(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === zf ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case Ef: return "Fragment";
				case Of: return "Profiler";
				case Df: return "StrictMode";
				case Mf: return "Suspense";
				case Nf: return "SuspenseList";
				case If: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case Tf: return "Portal";
				case Af: return e.displayName || "Context";
				case kf: return (e._context.displayName || "Context") + ".Consumer";
				case jf:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case Pf: return t = e.displayName || null, t === null ? T(e.type) || "Memo" : t;
				case Ff:
					t = e._payload, e = e._init;
					try {
						return T(e(t));
					} catch {}
			}
			return null;
		}
		function re(e) {
			return typeof e.tag == "number" ? E(e) : typeof e.name == "string" ? e.name : null;
		}
		function E(e) {
			var t = e.type;
			switch (e.tag) {
				case 31: return "Activity";
				case 24: return "Cache";
				case 9: return (t._context.displayName || "Context") + ".Consumer";
				case 10: return t.displayName || "Context";
				case 18: return "DehydratedFragment";
				case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
				case 7: return "Fragment";
				case 26:
				case 27:
				case 5: return t;
				case 4: return "Portal";
				case 3: return "Root";
				case 6: return "Text";
				case 16: return T(t);
				case 8: return t === Df ? "StrictMode" : "Mode";
				case 22: return "Offscreen";
				case 12: return "Profiler";
				case 21: return "Scope";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 25: return "TracingMarker";
				case 1:
				case 0:
				case 14:
				case 15:
					if (typeof t == "function") return t.displayName || t.name || null;
					if (typeof t == "string") return t;
					break;
				case 29:
					if (t = e._debugInfo, t != null) {
						for (var n = t.length - 1; 0 <= n; n--) if (typeof t[n].name == "string") return t[n].name;
					}
					if (e.return !== null) return E(e.return);
			}
			return null;
		}
		function D(e) {
			return { current: e };
		}
		function ie(e, t) {
			0 > Gf ? console.error("Unexpected pop.") : (t !== Wf[Gf] && console.error("Unexpected Fiber popped."), e.current = Uf[Gf], Uf[Gf] = null, Wf[Gf] = null, Gf--);
		}
		function O(e, t, n) {
			Gf++, Uf[Gf] = e.current, Wf[Gf] = n, e.current = t;
		}
		function k(e) {
			return e === null && console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."), e;
		}
		function ae(e, t) {
			O(Jf, t, e), O(qf, e, e), O(Kf, null, e);
			var n = t.nodeType;
			switch (n) {
				case 9:
				case 11:
					n = n === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? Pu(t) : US;
					break;
				default: if (n = t.tagName, t = t.namespaceURI) t = Pu(t), t = Fu(t, n);
				else switch (n) {
					case "svg":
						t = WS;
						break;
					case "math":
						t = GS;
						break;
					default: t = US;
				}
			}
			n = n.toLowerCase(), n = Mt(null, n), n = {
				context: t,
				ancestorInfo: n
			}, ie(Kf, e), O(Kf, n, e);
		}
		function A(e) {
			ie(Kf, e), ie(qf, e), ie(Jf, e);
		}
		function j() {
			return k(Kf.current);
		}
		function M(e) {
			e.memoizedState !== null && O(Yf, e, e);
			var t = k(Kf.current), n = e.type, r = Fu(t.context, n);
			n = Mt(t.ancestorInfo, n), r = {
				context: r,
				ancestorInfo: n
			}, t !== r && (O(qf, e, e), O(Kf, r, e));
		}
		function oe(e) {
			qf.current === e && (ie(Kf, e), ie(qf, e)), Yf.current === e && (ie(Yf, e), bC._currentValue = yC);
		}
		function N() {}
		function se() {
			if (Xf === 0) {
				Zf = console.log, Qf = console.info, $f = console.warn, ep = console.error, tp = console.group, np = console.groupCollapsed, rp = console.groupEnd;
				var e = {
					configurable: !0,
					enumerable: !0,
					value: N,
					writable: !0
				};
				Object.defineProperties(console, {
					info: e,
					log: e,
					warn: e,
					error: e,
					group: e,
					groupCollapsed: e,
					groupEnd: e
				});
			}
			Xf++;
		}
		function P() {
			if (Xf--, Xf === 0) {
				var e = {
					configurable: !0,
					enumerable: !0,
					writable: !0
				};
				Object.defineProperties(console, {
					log: q({}, e, { value: Zf }),
					info: q({}, e, { value: Qf }),
					warn: q({}, e, { value: $f }),
					error: q({}, e, { value: ep }),
					group: q({}, e, { value: tp }),
					groupCollapsed: q({}, e, { value: np }),
					groupEnd: q({}, e, { value: rp })
				});
			}
			0 > Xf && console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
		}
		function F(e) {
			var t = Error.prepareStackTrace;
			if (Error.prepareStackTrace = void 0, e = e.stack, Error.prepareStackTrace = t, e.startsWith("Error: react-stack-top-frame\n") && (e = e.slice(29)), t = e.indexOf("\n"), t !== -1 && (e = e.slice(t + 1)), t = e.indexOf("react_stack_bottom_frame"), t !== -1 && (t = e.lastIndexOf("\n", t)), t !== -1) e = e.slice(0, t);
			else return "";
			return e;
		}
		function ce(e) {
			if (ip === void 0) try {
				throw Error();
			} catch (e) {
				var t = e.stack.trim().match(/\n( *(at )?)/);
				ip = t && t[1] || "", ap = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
			}
			return "\n" + ip + e + ap;
		}
		function le(e, t) {
			if (!e || op) return "";
			var n = sp.get(e);
			if (n !== void 0) return n;
			op = !0, n = Error.prepareStackTrace, Error.prepareStackTrace = void 0;
			var r = null;
			r = J.H, J.H = null, se();
			try {
				var i = { DetermineComponentFrameRoot: function() {
					try {
						if (t) {
							var n = function() {
								throw Error();
							};
							if (Object.defineProperty(n.prototype, "props", { set: function() {
								throw Error();
							} }), typeof Reflect == "object" && Reflect.construct) {
								try {
									Reflect.construct(n, []);
								} catch (e) {
									var r = e;
								}
								Reflect.construct(e, [], n);
							} else {
								try {
									n.call();
								} catch (e) {
									r = e;
								}
								e.call(n.prototype);
							}
						} else {
							try {
								throw Error();
							} catch (e) {
								r = e;
							}
							(n = e()) && typeof n.catch == "function" && n.catch(function() {});
						}
					} catch (e) {
						if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
					}
					return [null, null];
				} };
				i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
				var a = Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot, "name");
				a && a.configurable && Object.defineProperty(i.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
				var o = i.DetermineComponentFrameRoot(), s = o[0], c = o[1];
				if (s && c) {
					var l = s.split("\n"), u = c.split("\n");
					for (o = a = 0; a < l.length && !l[a].includes("DetermineComponentFrameRoot");) a++;
					for (; o < u.length && !u[o].includes("DetermineComponentFrameRoot");) o++;
					if (a === l.length || o === u.length) for (a = l.length - 1, o = u.length - 1; 1 <= a && 0 <= o && l[a] !== u[o];) o--;
					for (; 1 <= a && 0 <= o; a--, o--) if (l[a] !== u[o]) {
						if (a !== 1 || o !== 1) do
							if (a--, o--, 0 > o || l[a] !== u[o]) {
								var d = "\n" + l[a].replace(" at new ", " at ");
								return e.displayName && d.includes("<anonymous>") && (d = d.replace("<anonymous>", e.displayName)), typeof e == "function" && sp.set(e, d), d;
							}
						while (1 <= a && 0 <= o);
						break;
					}
				}
			} finally {
				op = !1, J.H = r, P(), Error.prepareStackTrace = n;
			}
			return l = (l = e ? e.displayName || e.name : "") ? ce(l) : "", typeof e == "function" && sp.set(e, l), l;
		}
		function I(e, t) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return ce(e.type);
				case 16: return ce("Lazy");
				case 13: return e.child !== t && t !== null ? ce("Suspense Fallback") : ce("Suspense");
				case 19: return ce("SuspenseList");
				case 0:
				case 15: return le(e.type, !1);
				case 11: return le(e.type.render, !1);
				case 1: return le(e.type, !0);
				case 31: return ce("Activity");
				default: return "";
			}
		}
		function ue(e) {
			try {
				var t = "", n = null;
				do {
					t += I(e, n);
					var r = e._debugInfo;
					if (r) for (var i = r.length - 1; 0 <= i; i--) {
						var a = r[i];
						if (typeof a.name == "string") {
							var o = t;
							a: {
								var s = a.name, c = a.env, l = a.debugLocation;
								if (l != null) {
									var u = F(l), d = u.lastIndexOf("\n"), f = d === -1 ? u : u.slice(d + 1);
									if (f.indexOf(s) !== -1) {
										var p = "\n" + f;
										break a;
									}
								}
								p = ce(s + (c ? " [" + c + "]" : ""));
							}
							t = o + p;
						}
					}
					n = e, e = e.return;
				} while (e);
				return t;
			} catch (e) {
				return "\nError generating stack: " + e.message + "\n" + e.stack;
			}
		}
		function de(e) {
			return (e = e ? e.displayName || e.name : "") ? ce(e) : "";
		}
		function fe() {
			if (cp === null) return null;
			var e = cp._debugOwner;
			return e == null ? null : re(e);
		}
		function pe() {
			if (cp === null) return "";
			var e = cp;
			try {
				var t = "";
				switch (e.tag === 6 && (e = e.return), e.tag) {
					case 26:
					case 27:
					case 5:
						t += ce(e.type);
						break;
					case 13:
						t += ce("Suspense");
						break;
					case 19:
						t += ce("SuspenseList");
						break;
					case 31:
						t += ce("Activity");
						break;
					case 30:
					case 0:
					case 15:
					case 1:
						e._debugOwner || t !== "" || (t += de(e.type));
						break;
					case 11: e._debugOwner || t !== "" || (t += de(e.type.render));
				}
				for (; e;) if (typeof e.tag == "number") {
					var n = e;
					e = n._debugOwner;
					var r = n._debugStack;
					if (e && r) {
						var i = F(r);
						i !== "" && (t += "\n" + i);
					}
				} else if (e.debugStack != null) {
					var a = e.debugStack;
					(e = e.owner) && a && (t += "\n" + F(a));
				} else break;
				var o = t;
			} catch (e) {
				o = "\nError generating stack: " + e.message + "\n" + e.stack;
			}
			return o;
		}
		function L(e, t, n, r, i, a, o) {
			var s = cp;
			me(e);
			try {
				return e !== null && e._debugTask ? e._debugTask.run(t.bind(null, n, r, i, a, o)) : t(n, r, i, a, o);
			} finally {
				me(s);
			}
			throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.");
		}
		function me(e) {
			J.getCurrentStack = e === null ? null : pe, lp = !1, cp = e;
		}
		function he(e) {
			return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
		}
		function ge(e) {
			try {
				return _e(e), !1;
			} catch {
				return !0;
			}
		}
		function _e(e) {
			return "" + e;
		}
		function R(e, t) {
			if (ge(e)) return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t, he(e)), _e(e);
		}
		function ve(e, t) {
			if (ge(e)) return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t, he(e)), _e(e);
		}
		function ye(e) {
			if (ge(e)) return console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.", he(e)), _e(e);
		}
		function be(e) {
			if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") return !1;
			var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
			if (t.isDisabled) return !0;
			if (!t.supportsFiber) return console.error("The installed version of React DevTools is too old and will not work with the current version of React. Please update React DevTools. https://react.dev/link/react-devtools"), !0;
			try {
				wp = t.inject(e), Tp = t;
			} catch (e) {
				console.error("React instrumentation encountered an error: %o.", e);
			}
			return !!t.checkDCE;
		}
		function z(e) {
			if (typeof Sp == "function" && Cp(e), Tp && typeof Tp.setStrictMode == "function") try {
				Tp.setStrictMode(wp, e);
			} catch (e) {
				Ep || (Ep = !0, console.error("React instrumentation encountered an error: %o", e));
			}
		}
		function xe(e) {
			return e >>>= 0, e === 0 ? 32 : 31 - (kp(e) / Ap | 0) | 0;
		}
		function Se(e) {
			var t = e & 42;
			if (t !== 0) return t;
			switch (e & -e) {
				case 1: return 1;
				case 2: return 2;
				case 4: return 4;
				case 8: return 8;
				case 16: return 16;
				case 32: return 32;
				case 64: return 64;
				case 128: return 128;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072: return e & 261888;
				case 262144:
				case 524288:
				case 1048576:
				case 2097152: return e & 3932160;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432: return e & 62914560;
				case 67108864: return 67108864;
				case 134217728: return 134217728;
				case 268435456: return 268435456;
				case 536870912: return 536870912;
				case 1073741824: return 0;
				default: return console.error("Should have found matching lanes. This is a bug in React."), e;
			}
		}
		function Ce(e, t, n) {
			var r = e.pendingLanes;
			if (r === 0) return 0;
			var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
			e = e.warmLanes;
			var s = r & 134217727;
			return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Se(n))) : i = Se(o) : i = Se(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Se(n))) : i = Se(o)) : i = Se(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
		}
		function B(e, t) {
			return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
		}
		function we(e, t) {
			switch (e) {
				case 1:
				case 2:
				case 4:
				case 8:
				case 64: return t + 250;
				case 16:
				case 32:
				case 128:
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152: return t + 5e3;
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432: return -1;
				case 67108864:
				case 134217728:
				case 268435456:
				case 536870912:
				case 1073741824: return -1;
				default: return console.error("Should have found matching lanes. This is a bug in React."), -1;
			}
		}
		function Te() {
			var e = Np;
			return Np <<= 1, !(Np & 62914560) && (Np = 4194304), e;
		}
		function Ee(e) {
			for (var t = [], n = 0; 31 > n; n++) t.push(e);
			return t;
		}
		function De(e, t) {
			e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
		}
		function Oe(e, t, n, r, i, a) {
			var o = e.pendingLanes;
			e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
			var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
			for (n = o & ~n; 0 < n;) {
				var u = 31 - Op(n), d = 1 << u;
				s[u] = 0, c[u] = -1;
				var f = l[u];
				if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
					var p = f[u];
					p !== null && (p.lane &= -536870913);
				}
				n &= ~d;
			}
			r !== 0 && ke(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
		}
		function ke(e, t, n) {
			e.pendingLanes |= t, e.suspendedLanes &= ~t;
			var r = 31 - Op(t);
			e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
		}
		function Ae(e, t) {
			var n = e.entangledLanes |= t;
			for (e = e.entanglements; n;) {
				var r = 31 - Op(n), i = 1 << r;
				i & t | e[r] & t && (e[r] |= t), n &= ~i;
			}
		}
		function je(e, t) {
			var n = t & -t;
			return n = n & 42 ? 1 : Me(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
		}
		function Me(e) {
			switch (e) {
				case 2:
					e = 1;
					break;
				case 8:
					e = 4;
					break;
				case 32:
					e = 16;
					break;
				case 256:
				case 512:
				case 1024:
				case 2048:
				case 4096:
				case 8192:
				case 16384:
				case 32768:
				case 65536:
				case 131072:
				case 262144:
				case 524288:
				case 1048576:
				case 2097152:
				case 4194304:
				case 8388608:
				case 16777216:
				case 33554432:
					e = 128;
					break;
				case 268435456:
					e = 134217728;
					break;
				default: e = 0;
			}
			return e;
		}
		function Ne(e, t, n) {
			if (Dp) for (e = e.pendingUpdatersLaneMap; 0 < n;) {
				var r = 31 - Op(n), i = 1 << r;
				e[r].add(t), n &= ~i;
			}
		}
		function Pe(e, t) {
			if (Dp) for (var n = e.pendingUpdatersLaneMap, r = e.memoizedUpdaters; 0 < t;) {
				var i = 31 - Op(t);
				e = 1 << i, i = n[i], 0 < i.size && (i.forEach(function(e) {
					var t = e.alternate;
					t !== null && r.has(t) || r.add(e);
				}), i.clear()), t &= ~e;
			}
		}
		function Fe(e) {
			return e &= -e, Pp !== 0 && Pp < e ? Fp !== 0 && Fp < e ? e & 134217727 ? Ip : Lp : Fp : Pp;
		}
		function Ie() {
			var e = Vf.p;
			return e === 0 ? (e = window.event, e === void 0 ? Ip : af(e.type)) : e;
		}
		function Le(e, t) {
			var n = Vf.p;
			try {
				return Vf.p = e, t();
			} finally {
				Vf.p = n;
			}
		}
		function Re(e) {
			delete e[zp], delete e[Bp], delete e[Hp], delete e[Up], delete e[Wp];
		}
		function ze(e) {
			var t = e[zp];
			if (t) return t;
			for (var n = e.parentNode; n;) {
				if (t = n[Vp] || n[zp]) {
					if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = hd(e); e !== null;) {
						if (n = e[zp]) return n;
						e = hd(e);
					}
					return t;
				}
				e = n, n = e.parentNode;
			}
			return null;
		}
		function Be(e) {
			if (e = e[zp] || e[Vp]) {
				var t = e.tag;
				if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
			}
			return null;
		}
		function Ve(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
			throw Error("getNodeFromInstance: Invalid argument.");
		}
		function He(e) {
			var t = e[Gp];
			return t ||= e[Gp] = {
				hoistableStyles: /* @__PURE__ */ new Map(),
				hoistableScripts: /* @__PURE__ */ new Map()
			}, t;
		}
		function Ue(e) {
			e[Kp] = !0;
		}
		function V(e, t) {
			We(e, t), We(e + "Capture", t);
		}
		function We(e, t) {
			Jp[e] && console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), Jp[e] = t;
			var n = e.toLowerCase();
			for (Yp[n] = e, e === "onDoubleClick" && (Yp.ondblclick = e), e = 0; e < t.length; e++) qp.add(t[e]);
		}
		function Ge(e, t) {
			Xp[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
		}
		function Ke(e) {
			return up.call($p, e) ? !0 : up.call(Qp, e) ? !1 : Zp.test(e) ? $p[e] = !0 : (Qp[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
		}
		function qe(e, t, n) {
			if (Ke(t)) {
				if (!e.hasAttribute(t)) {
					switch (typeof n) {
						case "symbol":
						case "object": return n;
						case "function": return n;
						case "boolean": if (!1 === n) return n;
					}
					return n === void 0 ? void 0 : null;
				}
				return e = e.getAttribute(t), e === "" && !0 === n || (R(n, t), e === "" + n ? n : e);
			}
		}
		function Je(e, t, n) {
			if (Ke(t)) {
				if (n === null) e.removeAttribute(t);
				else {
					switch (typeof n) {
						case "undefined":
						case "function":
						case "symbol":
							e.removeAttribute(t);
							return;
						case "boolean":
							var r = t.toLowerCase().slice(0, 5);
							if (r !== "data-" && r !== "aria-") {
								e.removeAttribute(t);
								return;
							}
					}
					R(n, t), e.setAttribute(t, "" + n);
				}
			}
		}
		function Ye(e, t, n) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(t);
						return;
				}
				R(n, t), e.setAttribute(t, "" + n);
			}
		}
		function Xe(e, t, n, r) {
			if (r === null) e.removeAttribute(n);
			else {
				switch (typeof r) {
					case "undefined":
					case "function":
					case "symbol":
					case "boolean":
						e.removeAttribute(n);
						return;
				}
				R(r, n), e.setAttributeNS(t, n, "" + r);
			}
		}
		function Ze(e) {
			switch (typeof e) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined": return e;
				case "object": return ye(e), e;
				default: return "";
			}
		}
		function Qe(e) {
			var t = e.type;
			return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
		}
		function $e(e, t, n) {
			var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
			if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
				var i = r.get, a = r.set;
				return Object.defineProperty(e, t, {
					configurable: !0,
					get: function() {
						return i.call(this);
					},
					set: function(e) {
						ye(e), n = "" + e, a.call(this, e);
					}
				}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
					getValue: function() {
						return n;
					},
					setValue: function(e) {
						ye(e), n = "" + e;
					},
					stopTracking: function() {
						e._valueTracker = null, delete e[t];
					}
				};
			}
		}
		function et(e) {
			if (!e._valueTracker) {
				var t = Qe(e) ? "checked" : "value";
				e._valueTracker = $e(e, t, "" + e[t]);
			}
		}
		function tt(e) {
			if (!e) return !1;
			var t = e._valueTracker;
			if (!t) return !0;
			var n = t.getValue(), r = "";
			return e && (r = Qe(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
		}
		function nt(e) {
			if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
			try {
				return e.activeElement || e.body;
			} catch {
				return e.body;
			}
		}
		function rt(e) {
			return e.replace(em, function(e) {
				return "\\" + e.charCodeAt(0).toString(16) + " ";
			});
		}
		function it(e, t) {
			t.checked === void 0 || t.defaultChecked === void 0 || nm || (console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", fe() || "A component", t.type), nm = !0), t.value === void 0 || t.defaultValue === void 0 || tm || (console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", fe() || "A component", t.type), tm = !0);
		}
		function at(e, t, n, r, i, a, o, s) {
			e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? (R(o, "type"), e.type = o) : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ze(t)) : e.value !== "" + Ze(t) && (e.value = "" + Ze(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : st(e, o, Ze(n)) : st(e, o, Ze(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? (R(s, "name"), e.name = "" + Ze(s)) : e.removeAttribute("name");
		}
		function ot(e, t, n, r, i, a, o, s) {
			if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (R(a, "type"), e.type = a), t != null || n != null) {
				if (!(a !== "submit" && a !== "reset" || t != null)) {
					et(e);
					return;
				}
				n = n == null ? "" : "" + Ze(n), t = t == null ? n : "" + Ze(t), s || t === e.value || (e.value = t), e.defaultValue = t;
			}
			r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (R(o, "name"), e.name = o), et(e);
		}
		function st(e, t, n) {
			t === "number" && nt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
		}
		function ct(e, t) {
			t.value ?? (typeof t.children == "object" && t.children !== null ? xf.Children.forEach(t.children, function(e) {
				e == null || typeof e == "string" || typeof e == "number" || typeof e == "bigint" || im || (im = !0, console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."));
			}) : t.dangerouslySetInnerHTML == null || am || (am = !0, console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))), t.selected == null || rm || (console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), rm = !0);
		}
		function lt() {
			var e = fe();
			return e ? "\n\nCheck the render method of `" + e + "`." : "";
		}
		function ut(e, t, n, r) {
			if (e = e.options, t) {
				t = {};
				for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
				for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
			} else {
				for (n = "" + Ze(n), t = null, i = 0; i < e.length; i++) {
					if (e[i].value === n) {
						e[i].selected = !0, r && (e[i].defaultSelected = !0);
						return;
					}
					t !== null || e[i].disabled || (t = e[i]);
				}
				t !== null && (t.selected = !0);
			}
		}
		function dt(e, t) {
			for (e = 0; e < sm.length; e++) {
				var n = sm[e];
				if (t[n] != null) {
					var r = Bf(t[n]);
					t.multiple && !r ? console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n, lt()) : !t.multiple && r && console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n, lt());
				}
			}
			t.value === void 0 || t.defaultValue === void 0 || om || (console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"), om = !0);
		}
		function ft(e, t) {
			t.value === void 0 || t.defaultValue === void 0 || cm || (console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components", fe() || "A component"), cm = !0), t.children != null && t.value == null && console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
		}
		function pt(e, t, n) {
			t != null && (t = "" + Ze(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Ze(n);
		}
		function mt(e, t, n, r) {
			if (t == null) {
				if (r != null) {
					if (n != null) throw Error("If you supply `defaultValue` on a <textarea>, do not pass children.");
					if (Bf(r)) {
						if (1 < r.length) throw Error("<textarea> can only have at most one child.");
						r = r[0];
					}
					n = r;
				}
				n ??= "", t = n;
			}
			n = Ze(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), et(e);
		}
		function ht(e, t) {
			return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? ht(e.children[0], t) : e;
		}
		function gt(e) {
			return "  " + "  ".repeat(e);
		}
		function _t(e) {
			return "+ " + "  ".repeat(e);
		}
		function vt(e) {
			return "- " + "  ".repeat(e);
		}
		function yt(e) {
			switch (e.tag) {
				case 26:
				case 27:
				case 5: return e.type;
				case 16: return "Lazy";
				case 31: return "Activity";
				case 13: return "Suspense";
				case 19: return "SuspenseList";
				case 0:
				case 15: return e = e.type, e.displayName || e.name || null;
				case 11: return e = e.type.render, e.displayName || e.name || null;
				case 1: return e = e.type, e.displayName || e.name || null;
				default: return null;
			}
		}
		function bt(e, t) {
			return lm.test(e) ? (e = JSON.stringify(e), e.length > t - 2 ? 8 > t ? "{\"...\"}" : "{" + e.slice(0, t - 7) + "...\"}" : "{" + e + "}") : e.length > t ? 5 > t ? "{\"...\"}" : e.slice(0, t - 3) + "..." : e;
		}
		function xt(e, t, n) {
			var r = 120 - 2 * n;
			if (t === null) return _t(n) + bt(e, r) + "\n";
			if (typeof t == "string") {
				for (var i = 0; i < t.length && i < e.length && t.charCodeAt(i) === e.charCodeAt(i); i++);
				return i > r - 8 && 10 < i && (e = "..." + e.slice(i - 8), t = "..." + t.slice(i - 8)), _t(n) + bt(e, r) + "\n" + vt(n) + bt(t, r) + "\n";
			}
			return gt(n) + bt(e, r) + "\n";
		}
		function St(e) {
			return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(e, t) {
				return t;
			});
		}
		function Ct(e, t) {
			switch (typeof e) {
				case "string": return e = JSON.stringify(e), e.length > t ? 5 > t ? "\"...\"" : e.slice(0, t - 4) + "...\"" : e;
				case "object":
					if (e === null) return "null";
					if (Bf(e)) return "[...]";
					if (e.$$typeof === wf) return (t = T(e.type)) ? "<" + t + ">" : "<...>";
					var n = St(e);
					if (n === "Object") {
						for (var r in n = "", t -= 2, e) if (e.hasOwnProperty(r)) {
							var i = JSON.stringify(r);
							if (i !== "\"" + r + "\"" && (r = i), t -= r.length - 2, i = Ct(e[r], 15 > t ? t : 15), t -= i.length, 0 > t) {
								n += n === "" ? "..." : ", ...";
								break;
							}
							n += (n === "" ? "" : ",") + r + ":" + i;
						}
						return "{" + n + "}";
					}
					return n;
				case "function": return (t = e.displayName || e.name) ? "function " + t : "function";
				default: return String(e);
			}
		}
		function wt(e, t) {
			return typeof e != "string" || lm.test(e) ? "{" + Ct(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? "\"...\"" : "\"" + e.slice(0, t - 5) + "...\"" : "\"" + e + "\"";
		}
		function Tt(e, t, n) {
			var r = 120 - n.length - e.length, i = [], a;
			for (a in t) if (t.hasOwnProperty(a) && a !== "children") {
				var o = wt(t[a], 120 - n.length - a.length - 1);
				r -= a.length + o.length + 2, i.push(a + "=" + o);
			}
			return i.length === 0 ? n + "<" + e + ">\n" : 0 < r ? n + "<" + e + " " + i.join(" ") + ">\n" : n + "<" + e + "\n" + n + "  " + i.join("\n" + n + "  ") + "\n" + n + ">\n";
		}
		function Et(e, t, n) {
			var r = "", i = q({}, t), a;
			for (a in e) if (e.hasOwnProperty(a)) {
				delete i[a];
				var o = 120 - 2 * n - a.length - 2, s = Ct(e[a], o);
				t.hasOwnProperty(a) ? (o = Ct(t[a], o), r += _t(n) + a + ": " + s + "\n", r += vt(n) + a + ": " + o + "\n") : r += _t(n) + a + ": " + s + "\n";
			}
			for (var c in i) i.hasOwnProperty(c) && (e = Ct(i[c], 120 - 2 * n - c.length - 2), r += vt(n) + c + ": " + e + "\n");
			return r;
		}
		function Dt(e, t, n, r) {
			var i = "", a = /* @__PURE__ */ new Map();
			for (l in n) n.hasOwnProperty(l) && a.set(l.toLowerCase(), l);
			if (a.size === 1 && a.has("children")) i += Tt(e, t, gt(r));
			else {
				for (var o in t) if (t.hasOwnProperty(o) && o !== "children") {
					var s = 120 - 2 * (r + 1) - o.length - 1, c = a.get(o.toLowerCase());
					if (c !== void 0) {
						a.delete(o.toLowerCase());
						var l = t[o];
						c = n[c];
						var u = wt(l, s);
						s = wt(c, s), typeof l == "object" && l && typeof c == "object" && c && St(l) === "Object" && St(c) === "Object" && (2 < Object.keys(l).length || 2 < Object.keys(c).length || -1 < u.indexOf("...") || -1 < s.indexOf("...")) ? i += gt(r + 1) + o + "={{\n" + Et(l, c, r + 2) + gt(r + 1) + "}}\n" : (i += _t(r + 1) + o + "=" + u + "\n", i += vt(r + 1) + o + "=" + s + "\n");
					} else i += gt(r + 1) + o + "=" + wt(t[o], s) + "\n";
				}
				a.forEach(function(e) {
					if (e !== "children") {
						var t = 120 - 2 * (r + 1) - e.length - 1;
						i += vt(r + 1) + e + "=" + wt(n[e], t) + "\n";
					}
				}), i = i === "" ? gt(r) + "<" + e + ">\n" : gt(r) + "<" + e + "\n" + i + gt(r) + ">\n";
			}
			return e = n.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (a = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (a = "" + t), i += xt(a, "" + e, r + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (i = e == null ? i + xt("" + t, null, r + 1) : i + xt("" + t, void 0, r + 1)), i;
		}
		function Ot(e, t) {
			var n = yt(e);
			if (n === null) {
				for (n = "", e = e.child; e;) n += Ot(e, t), e = e.sibling;
				return n;
			}
			return gt(t) + "<" + n + ">\n";
		}
		function kt(e, t) {
			var n = ht(e, t);
			if (n !== e && (e.children.length !== 1 || e.children[0] !== n)) return gt(t) + "...\n" + kt(n, t + 1);
			n = "";
			var r = e.fiber._debugInfo;
			if (r) for (var i = 0; i < r.length; i++) {
				var a = r[i].name;
				typeof a == "string" && (n += gt(t) + "<" + a + ">\n", t++);
			}
			if (r = "", i = e.fiber.pendingProps, e.fiber.tag === 6) r = xt(i, e.serverProps, t), t++;
			else if (a = yt(e.fiber), a !== null) {
				if (e.serverProps === void 0) {
					r = t;
					var o = 120 - 2 * r - a.length - 2, s = "";
					for (l in i) if (i.hasOwnProperty(l) && l !== "children") {
						var c = wt(i[l], 15);
						if (o -= l.length + c.length + 2, 0 > o) {
							s += " ...";
							break;
						}
						s += " " + l + "=" + c;
					}
					r = gt(r) + "<" + a + s + ">\n", t++;
				} else e.serverProps === null ? (r = Tt(a, i, _t(t)), t++) : typeof e.serverProps == "string" ? console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React.") : (r = Dt(a, i, e.serverProps, t), t++);
			}
			var l = "";
			for (i = e.fiber.child, a = 0; i && a < e.children.length;) o = e.children[a], o.fiber === i ? (l += kt(o, t), a++) : l += Ot(i, t), i = i.sibling;
			for (i && 0 < e.children.length && (l += gt(t) + "...\n"), i = e.serverTail, e.serverProps === null && t--, e = 0; e < i.length; e++) a = i[e], l = typeof a == "string" ? l + (vt(t) + bt(a, 120 - 2 * t) + "\n") : l + Tt(a.type, a.props, vt(t));
			return n + r + l;
		}
		function At(e) {
			try {
				return "\n\n" + kt(e, 0);
			} catch {
				return "";
			}
		}
		function jt(e, t, n) {
			for (var r = t, i = null, a = 0; r;) r === e && (a = 0), i = {
				fiber: r,
				children: i === null ? [] : [i],
				serverProps: r === t ? n : r === e ? null : void 0,
				serverTail: [],
				distanceFromLeaf: a
			}, a++, r = r.return;
			return i === null ? "" : At(i).replaceAll(/^[+-]/gm, ">");
		}
		function Mt(e, t) {
			var n = q({}, e || mm), r = { tag: t };
			return dm.indexOf(t) !== -1 && (n.aTagInScope = null, n.buttonTagInScope = null, n.nobrTagInScope = null), fm.indexOf(t) !== -1 && (n.pTagInButtonScope = null), um.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (n.listItemTagAutoclosing = null, n.dlItemTagAutoclosing = null), n.current = r, t === "form" && (n.formTag = r), t === "a" && (n.aTagInScope = r), t === "button" && (n.buttonTagInScope = r), t === "nobr" && (n.nobrTagInScope = r), t === "p" && (n.pTagInButtonScope = r), t === "li" && (n.listItemTagAutoclosing = r), (t === "dd" || t === "dt") && (n.dlItemTagAutoclosing = r), t === "#document" || t === "html" ? n.containerTagInScope = null : n.containerTagInScope ||= r, e !== null || t !== "#document" && t !== "html" && t !== "body" ? !0 === n.implicitRootScope && (n.implicitRootScope = !1) : n.implicitRootScope = !0, n;
		}
		function Nt(e, t, n) {
			switch (t) {
				case "select": return e === "hr" || e === "option" || e === "optgroup" || e === "script" || e === "template" || e === "#text";
				case "optgroup": return e === "option" || e === "#text";
				case "option": return e === "#text";
				case "tr": return e === "th" || e === "td" || e === "style" || e === "script" || e === "template";
				case "tbody":
				case "thead":
				case "tfoot": return e === "tr" || e === "style" || e === "script" || e === "template";
				case "colgroup": return e === "col" || e === "template";
				case "table": return e === "caption" || e === "colgroup" || e === "tbody" || e === "tfoot" || e === "thead" || e === "style" || e === "script" || e === "template";
				case "head": return e === "base" || e === "basefont" || e === "bgsound" || e === "link" || e === "meta" || e === "title" || e === "noscript" || e === "noframes" || e === "style" || e === "script" || e === "template";
				case "html":
					if (n) break;
					return e === "head" || e === "body" || e === "frameset";
				case "frameset": return e === "frame";
				case "#document": if (!n) return e === "html";
			}
			switch (e) {
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t !== "h1" && t !== "h2" && t !== "h3" && t !== "h4" && t !== "h5" && t !== "h6";
				case "rp":
				case "rt": return pm.indexOf(t) === -1;
				case "caption":
				case "col":
				case "colgroup":
				case "frameset":
				case "frame":
				case "tbody":
				case "td":
				case "tfoot":
				case "th":
				case "thead":
				case "tr": return t == null;
				case "head": return n || t === null;
				case "html": return n && t === "#document" || t === null;
				case "body": return n && (t === "#document" || t === "html") || t === null;
			}
			return !0;
		}
		function Pt(e, t) {
			switch (e) {
				case "address":
				case "article":
				case "aside":
				case "blockquote":
				case "center":
				case "details":
				case "dialog":
				case "dir":
				case "div":
				case "dl":
				case "fieldset":
				case "figcaption":
				case "figure":
				case "footer":
				case "header":
				case "hgroup":
				case "main":
				case "menu":
				case "nav":
				case "ol":
				case "p":
				case "section":
				case "summary":
				case "ul":
				case "pre":
				case "listing":
				case "table":
				case "hr":
				case "xmp":
				case "h1":
				case "h2":
				case "h3":
				case "h4":
				case "h5":
				case "h6": return t.pTagInButtonScope;
				case "form": return t.formTag || t.pTagInButtonScope;
				case "li": return t.listItemTagAutoclosing;
				case "dd":
				case "dt": return t.dlItemTagAutoclosing;
				case "button": return t.buttonTagInScope;
				case "a": return t.aTagInScope;
				case "nobr": return t.nobrTagInScope;
			}
			return null;
		}
		function Ft(e, t) {
			for (; e;) {
				switch (e.tag) {
					case 5:
					case 26:
					case 27: if (e.type === t) return e;
				}
				e = e.return;
			}
			return null;
		}
		function It(e, t) {
			t ||= mm;
			var n = t.current;
			if (t = (n = Nt(e, n && n.tag, t.implicitRootScope) ? null : n) ? null : Pt(e, t), t = n || t, !t) return !0;
			var r = t.tag;
			if (t = String(!!n) + "|" + e + "|" + r, hm[t]) return !1;
			hm[t] = !0;
			var i = (t = cp) ? Ft(t.return, r) : null, a = t !== null && i !== null ? jt(i, t, null) : "", o = "<" + e + ">";
			return n ? (n = "", r === "table" && e === "tr" && (n += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error("In HTML, %s cannot be a child of <%s>.%s\nThis will cause a hydration error.%s", o, r, n, a)) : console.error("In HTML, %s cannot be a descendant of <%s>.\nThis will cause a hydration error.%s", o, r, a), t && (e = t.return, i === null || e === null || i === e && e._debugOwner === t._debugOwner || L(i, function() {
				console.error("<%s> cannot contain a nested %s.\nSee this log for the ancestor stack trace.", r, o);
			})), !1;
		}
		function Lt(e, t, n) {
			if (n || Nt("#text", t, !1)) return !0;
			if (n = "#text|" + t, hm[n]) return !1;
			hm[n] = !0;
			var r = (n = cp) ? Ft(n, t) : null;
			return n = n !== null && r !== null ? jt(r, n, n.tag === 6 ? null : { children: null }) : "", /\S/.test(e) ? console.error("In HTML, text nodes cannot be a child of <%s>.\nThis will cause a hydration error.%s", t, n) : console.error("In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.\nThis will cause a hydration error.%s", t, n), !1;
		}
		function Rt(e, t) {
			if (t) {
				var n = e.firstChild;
				if (n && n === e.lastChild && n.nodeType === 3) {
					n.nodeValue = t;
					return;
				}
			}
			e.textContent = t;
		}
		function zt(e) {
			return e.replace(xm, function(e, t) {
				return t.toUpperCase();
			});
		}
		function Bt(e, t, n) {
			var r = t.indexOf("--") === 0;
			r || (-1 < t.indexOf("-") ? Cm.hasOwnProperty(t) && Cm[t] || (Cm[t] = !0, console.error("Unsupported style property %s. Did you mean %s?", t, zt(t.replace(bm, "ms-")))) : ym.test(t) ? Cm.hasOwnProperty(t) && Cm[t] || (Cm[t] = !0, console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?", t, t.charAt(0).toUpperCase() + t.slice(1))) : !Sm.test(n) || wm.hasOwnProperty(n) && wm[n] || (wm[n] = !0, console.error("Style property values shouldn't contain a semicolon. Try \"%s: %s\" instead.", t, n.replace(Sm, ""))), typeof n == "number" && (isNaN(n) ? Tm || (Tm = !0, console.error("`NaN` is an invalid value for the `%s` css style property.", t)) : isFinite(n) || Em || (Em = !0, console.error("`Infinity` is an invalid value for the `%s` css style property.", t)))), n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Dm.has(t) ? t === "float" ? e.cssFloat = n : (ve(n, t), e[t] = ("" + n).trim()) : e[t] = n + "px";
		}
		function Vt(e, t, n) {
			if (t != null && typeof t != "object") throw Error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			if (t && Object.freeze(t), e = e.style, n != null) {
				if (t) {
					var r = {};
					if (n) {
						for (var i in n) if (n.hasOwnProperty(i) && !t.hasOwnProperty(i)) for (var a = gm[i] || [i], o = 0; o < a.length; o++) r[a[o]] = i;
					}
					for (var s in t) if (t.hasOwnProperty(s) && (!n || n[s] !== t[s])) for (i = gm[s] || [s], a = 0; a < i.length; a++) r[i[a]] = s;
					for (var c in s = {}, t) for (i = gm[c] || [c], a = 0; a < i.length; a++) s[i[a]] = c;
					for (var l in c = {}, r) if (i = r[l], (a = s[l]) && i !== a && (o = i + "," + a, !c[o])) {
						c[o] = !0, o = console;
						var u = t[i];
						o.error.call(o, "%s a style property during rerender (%s) when a conflicting property is set (%s) can lead to styling bugs. To avoid this, don't mix shorthand and non-shorthand properties for the same value; instead, replace the shorthand with separate values.", u == null || typeof u == "boolean" || u === "" ? "Removing" : "Updating", i, a);
					}
				}
				for (var d in n) !n.hasOwnProperty(d) || t != null && t.hasOwnProperty(d) || (d.indexOf("--") === 0 ? e.setProperty(d, "") : d === "float" ? e.cssFloat = "" : e[d] = "");
				for (var f in t) l = t[f], t.hasOwnProperty(f) && n[f] !== l && Bt(e, f, l);
			} else for (r in t) t.hasOwnProperty(r) && Bt(e, r, t[r]);
		}
		function Ht(e) {
			if (e.indexOf("-") === -1) return !1;
			switch (e) {
				case "annotation-xml":
				case "color-profile":
				case "font-face":
				case "font-face-src":
				case "font-face-uri":
				case "font-face-format":
				case "font-face-name":
				case "missing-glyph": return !1;
				default: return !0;
			}
		}
		function Ut(e) {
			return Am.get(e) || e;
		}
		function Wt(e, t) {
			if (up.call(Nm, t) && Nm[t]) return !0;
			if (Fm.test(t)) {
				if (e = "aria-" + t.slice(4).toLowerCase(), e = Mm.hasOwnProperty(e) ? e : null, e == null) return console.error("Invalid ARIA attribute `%s`. ARIA attributes follow the pattern aria-* and must be lowercase.", t), Nm[t] = !0;
				if (t !== e) return console.error("Invalid ARIA attribute `%s`. Did you mean `%s`?", t, e), Nm[t] = !0;
			}
			if (Pm.test(t)) {
				if (e = t.toLowerCase(), e = Mm.hasOwnProperty(e) ? e : null, e == null) return Nm[t] = !0, !1;
				t !== e && (console.error("Unknown ARIA attribute `%s`. Did you mean `%s`?", t, e), Nm[t] = !0);
			}
			return !0;
		}
		function Gt(e, t) {
			var n = [], r;
			for (r in t) Wt(e, r) || n.push(r);
			t = n.map(function(e) {
				return "`" + e + "`";
			}).join(", "), n.length === 1 ? console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e) : 1 < n.length && console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
		}
		function Kt(e, t, n, r) {
			if (up.call(Lm, t) && Lm[t]) return !0;
			var i = t.toLowerCase();
			if (i === "onfocusin" || i === "onfocusout") return console.error("React uses onFocus and onBlur instead of onFocusIn and onFocusOut. All React events are normalized to bubble, so onFocusIn and onFocusOut are not needed/supported by React."), Lm[t] = !0;
			if (typeof n == "function" && (e === "form" && t === "action" || e === "input" && t === "formAction" || e === "button" && t === "formAction")) return !0;
			if (r != null) {
				if (e = r.possibleRegistrationNames, r.registrationNameDependencies.hasOwnProperty(t)) return !0;
				if (r = e.hasOwnProperty(i) ? e[i] : null, r != null) return console.error("Invalid event handler property `%s`. Did you mean `%s`?", t, r), Lm[t] = !0;
				if (Rm.test(t)) return console.error("Unknown event handler property `%s`. It will be ignored.", t), Lm[t] = !0;
			} else if (Rm.test(t)) return zm.test(t) && console.error("Invalid event handler property `%s`. React events use the camelCase naming convention, for example `onClick`.", t), Lm[t] = !0;
			if (Bm.test(t) || Vm.test(t)) return !0;
			if (i === "innerhtml") return console.error("Directly setting property `innerHTML` is not permitted. For more information, lookup documentation on `dangerouslySetInnerHTML`."), Lm[t] = !0;
			if (i === "aria") return console.error("The `aria` attribute is reserved for future use in React. Pass individual `aria-` attributes instead."), Lm[t] = !0;
			if (i === "is" && n != null && typeof n != "string") return console.error("Received a `%s` for a string attribute `is`. If this is expected, cast the value to a string.", typeof n), Lm[t] = !0;
			if (typeof n == "number" && isNaN(n)) return console.error("Received NaN for the `%s` attribute. If this is expected, cast the value to a string.", t), Lm[t] = !0;
			if (jm.hasOwnProperty(i)) {
				if (i = jm[i], i !== t) return console.error("Invalid DOM property `%s`. Did you mean `%s`?", t, i), Lm[t] = !0;
			} else if (t !== i) return console.error("React does not recognize the `%s` prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase `%s` instead. If you accidentally passed it from a parent component, remove it from the DOM element.", t, i), Lm[t] = !0;
			switch (t) {
				case "dangerouslySetInnerHTML":
				case "children":
				case "style":
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref": return !0;
				case "innerText":
				case "textContent": return !0;
			}
			switch (typeof n) {
				case "boolean": switch (t) {
					case "autoFocus":
					case "checked":
					case "multiple":
					case "muted":
					case "selected":
					case "contentEditable":
					case "spellCheck":
					case "draggable":
					case "value":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
					case "allowFullScreen":
					case "async":
					case "autoPlay":
					case "controls":
					case "default":
					case "defer":
					case "disabled":
					case "disablePictureInPicture":
					case "disableRemotePlayback":
					case "formNoValidate":
					case "hidden":
					case "loop":
					case "noModule":
					case "noValidate":
					case "open":
					case "playsInline":
					case "readOnly":
					case "required":
					case "reversed":
					case "scoped":
					case "seamless":
					case "itemScope":
					case "capture":
					case "download":
					case "inert": return !0;
					default: return i = t.toLowerCase().slice(0, 5), i === "data-" || i === "aria-" || (n ? console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.", n, t, t, n, t) : console.error("Received `%s` for a non-boolean attribute `%s`.\n\nIf you want to write it to the DOM, pass a string instead: %s=\"%s\" or %s={value.toString()}.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", n, t, t, n, t, t, t), Lm[t] = !0);
				}
				case "function":
				case "symbol": return Lm[t] = !0, !1;
				case "string": if (n === "false" || n === "true") {
					switch (t) {
						case "checked":
						case "selected":
						case "multiple":
						case "muted":
						case "allowFullScreen":
						case "async":
						case "autoPlay":
						case "controls":
						case "default":
						case "defer":
						case "disabled":
						case "disablePictureInPicture":
						case "disableRemotePlayback":
						case "formNoValidate":
						case "hidden":
						case "loop":
						case "noModule":
						case "noValidate":
						case "open":
						case "playsInline":
						case "readOnly":
						case "required":
						case "reversed":
						case "scoped":
						case "seamless":
						case "itemScope":
						case "inert": break;
						default: return !0;
					}
					console.error("Received the string `%s` for the boolean attribute `%s`. %s Did you mean %s={%s}?", n, t, n === "false" ? "The browser will interpret it as a truthy value." : "Although this works, it will not work as expected if you pass the string \"false\".", t, n), Lm[t] = !0;
				}
			}
			return !0;
		}
		function qt(e, t, n) {
			var r = [], i;
			for (i in t) Kt(e, i, t[i], n) || r.push(i);
			t = r.map(function(e) {
				return "`" + e + "`";
			}).join(", "), r.length === 1 ? console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e) : 1 < r.length && console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
		}
		function Jt(e) {
			return Hm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
		}
		function Yt() {}
		function Xt(e) {
			return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
		}
		function Zt(e) {
			var t = Be(e);
			if (t && (e = t.stateNode)) {
				var n = e[Bp] || null;
				a: switch (e = t.stateNode, t.type) {
					case "input":
						if (at(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
							for (n = e; n.parentNode;) n = n.parentNode;
							for (R(t, "name"), n = n.querySelectorAll("input[name=\"" + rt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
								var r = n[t];
								if (r !== e && r.form === e.form) {
									var i = r[Bp] || null;
									if (!i) throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
									at(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
								}
							}
							for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && tt(r);
						}
						break a;
					case "textarea":
						pt(e, n.value, n.defaultValue);
						break a;
					case "select": t = n.value, t != null && ut(e, !!n.multiple, t, !1);
				}
			}
		}
		function Qt(e, t, n) {
			if (Km) return e(t, n);
			Km = !0;
			try {
				return e(t);
			} finally {
				if (Km = !1, (Wm !== null || Gm !== null) && (Qc(), Wm && (t = Wm, e = Gm, Gm = Wm = null, Zt(t), e))) for (t = 0; t < e.length; t++) Zt(e[t]);
			}
		}
		function $t(e, t) {
			var n = e.stateNode;
			if (n === null) return null;
			var r = n[Bp] || null;
			if (r === null) return null;
			n = r[t];
			a: switch (t) {
				case "onClick":
				case "onClickCapture":
				case "onDoubleClick":
				case "onDoubleClickCapture":
				case "onMouseDown":
				case "onMouseDownCapture":
				case "onMouseMove":
				case "onMouseMoveCapture":
				case "onMouseUp":
				case "onMouseUpCapture":
				case "onMouseEnter":
					(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
					break a;
				default: e = !1;
			}
			if (e) return null;
			if (n && typeof n != "function") throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
			return n;
		}
		function en() {
			if (Qm) return Qm;
			var e, t = Zm, n = t.length, r, i = "value" in Xm ? Xm.value : Xm.textContent, a = i.length;
			for (e = 0; e < n && t[e] === i[e]; e++);
			var o = n - e;
			for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
			return Qm = i.slice(e, 1 < r ? 1 - r : void 0);
		}
		function tn(e) {
			var t = e.keyCode;
			return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
		}
		function nn() {
			return !0;
		}
		function rn() {
			return !1;
		}
		function an(e) {
			function t(t, n, r, i, a) {
				for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
				return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? nn : rn, this.isPropagationStopped = rn, this;
			}
			return q(t.prototype, {
				preventDefault: function() {
					this.defaultPrevented = !0;
					var e = this.nativeEvent;
					e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = nn);
				},
				stopPropagation: function() {
					var e = this.nativeEvent;
					e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = nn);
				},
				persist: function() {},
				isPersistent: nn
			}), t;
		}
		function on(e) {
			var t = this.nativeEvent;
			return t.getModifierState ? t.getModifierState(e) : (e = gh[e]) ? !!t[e] : !1;
		}
		function sn() {
			return on;
		}
		function cn(e, t) {
			switch (e) {
				case "keyup": return Ch.indexOf(t.keyCode) !== -1;
				case "keydown": return t.keyCode !== wh;
				case "keypress":
				case "mousedown":
				case "focusout": return !0;
				default: return !1;
			}
		}
		function ln(e) {
			return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
		}
		function un(e, t) {
			switch (e) {
				case "compositionend": return ln(t);
				case "keypress": return t.which === kh ? (jh = !0, Ah) : null;
				case "textInput": return e = t.data, e === Ah && jh ? null : e;
				default: return null;
			}
		}
		function dn(e, t) {
			if (Mh) return e === "compositionend" || !Th && cn(e, t) ? (e = en(), Qm = Zm = Xm = null, Mh = !1, e) : null;
			switch (e) {
				case "paste": return null;
				case "keypress":
					if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
						if (t.char && 1 < t.char.length) return t.char;
						if (t.which) return String.fromCharCode(t.which);
					}
					return null;
				case "compositionend": return Oh && t.locale !== "ko" ? null : t.data;
				default: return null;
			}
		}
		function fn(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t === "input" ? !!Nh[e.type] : t === "textarea";
		}
		function pn(e) {
			if (!qm) return !1;
			e = "on" + e;
			var t = e in document;
			return t ||= (t = document.createElement("div"), t.setAttribute(e, "return;"), typeof t[e] == "function"), t;
		}
		function mn(e, t, n, r) {
			Wm ? Gm ? Gm.push(r) : Gm = [r] : Wm = r, t = su(t, "onChange"), 0 < t.length && (n = new eh("onChange", "change", null, n, r), e.push({
				event: n,
				listeners: t
			}));
		}
		function hn(e) {
			eu(e, 0);
		}
		function gn(e) {
			if (tt(Ve(e))) return e;
		}
		function _n(e, t) {
			if (e === "change") return t;
		}
		function vn() {
			Ph && (Ph.detachEvent("onpropertychange", yn), Fh = Ph = null);
		}
		function yn(e) {
			if (e.propertyName === "value" && gn(Fh)) {
				var t = [];
				mn(t, Fh, e, Xt(e)), Qt(hn, t);
			}
		}
		function bn(e, t, n) {
			e === "focusin" ? (vn(), Ph = t, Fh = n, Ph.attachEvent("onpropertychange", yn)) : e === "focusout" && vn();
		}
		function xn(e) {
			if (e === "selectionchange" || e === "keyup" || e === "keydown") return gn(Fh);
		}
		function Sn(e, t) {
			if (e === "click") return gn(t);
		}
		function Cn(e, t) {
			if (e === "input" || e === "change") return gn(t);
		}
		function wn(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		function Tn(e, t) {
			if (Lh(e, t)) return !0;
			if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
			var n = Object.keys(e), r = Object.keys(t);
			if (n.length !== r.length) return !1;
			for (r = 0; r < n.length; r++) {
				var i = n[r];
				if (!up.call(t, i) || !Lh(e[i], t[i])) return !1;
			}
			return !0;
		}
		function En(e) {
			for (; e && e.firstChild;) e = e.firstChild;
			return e;
		}
		function Dn(e, t) {
			var n = En(e);
			e = 0;
			for (var r; n;) {
				if (n.nodeType === 3) {
					if (r = e + n.textContent.length, e <= t && r >= t) return {
						node: n,
						offset: t - e
					};
					e = r;
				}
				a: {
					for (; n;) {
						if (n.nextSibling) {
							n = n.nextSibling;
							break a;
						}
						n = n.parentNode;
					}
					n = void 0;
				}
				n = En(n);
			}
		}
		function On(e, t) {
			return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? On(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
		}
		function kn(e) {
			e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
			for (var t = nt(e.document); t instanceof e.HTMLIFrameElement;) {
				try {
					var n = typeof t.contentWindow.location.href == "string";
				} catch {
					n = !1;
				}
				if (n) e = t.contentWindow;
				else break;
				t = nt(e.document);
			}
			return t;
		}
		function An(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
		}
		function jn(e, t, n) {
			var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
			Hh || zh == null || zh !== nt(r) || (r = zh, "selectionStart" in r && An(r) ? r = {
				start: r.selectionStart,
				end: r.selectionEnd
			} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
				anchorNode: r.anchorNode,
				anchorOffset: r.anchorOffset,
				focusNode: r.focusNode,
				focusOffset: r.focusOffset
			}), Vh && Tn(Vh, r) || (Vh = r, r = su(Bh, "onSelect"), 0 < r.length && (t = new eh("onSelect", "select", null, t, n), e.push({
				event: t,
				listeners: r
			}), t.target = zh)));
		}
		function Mn(e, t) {
			var n = {};
			return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
		}
		function Nn(e) {
			if (Wh[e]) return Wh[e];
			if (!Uh[e]) return e;
			var t = Uh[e], n;
			for (n in t) if (t.hasOwnProperty(n) && n in Gh) return Wh[e] = t[n];
			return e;
		}
		function Pn(e, t) {
			$h.set(e, t), V(t, [e]);
		}
		function Fn(e) {
			for (var t = sg, n = 0; n < e.length; n++) {
				var r = e[n];
				if (typeof r == "object" && r) {
					if (Bf(r) && r.length === 2 && typeof r[0] == "string") {
						if (t !== sg && t !== ug) return cg;
						t = ug;
					} else return cg;
				} else {
					if (typeof r == "function" || typeof r == "string" && 50 < r.length || t !== sg && t !== lg) return cg;
					t = lg;
				}
			}
			return t;
		}
		function In(e, t, n, r) {
			for (var i in e) up.call(e, i) && i[0] !== "_" && Ln(i, e[i], t, n, r);
		}
		function Ln(e, t, n, r, i) {
			switch (typeof t) {
				case "object":
					if (t === null) {
						t = "null";
						break;
					}
					if (t.$$typeof === wf) {
						var a = T(t.type) || "…", o = t.key;
						t = t.props;
						var s = Object.keys(t), c = s.length;
						if (o == null && c === 0) {
							t = "<" + a + " />";
							break;
						}
						if (3 > r || c === 1 && s[0] === "children" && o == null) {
							t = "<" + a + " … />";
							break;
						}
						for (var l in n.push([i + "\xA0\xA0".repeat(r) + e, "<" + a]), o !== null && Ln("key", o, n, r + 1, i), e = !1, t) l === "children" ? t.children != null && (!Bf(t.children) || 0 < t.children.length) && (e = !0) : up.call(t, l) && l[0] !== "_" && Ln(l, t[l], n, r + 1, i);
						n.push(["", e ? ">…</" + a + ">" : "/>"]);
						return;
					}
					if (a = Object.prototype.toString.call(t), a = a.slice(8, a.length - 1), a === "Array") {
						if (l = Fn(t), l === lg || l === sg) {
							t = JSON.stringify(t);
							break;
						}
						if (l === ug) {
							for (n.push([i + "\xA0\xA0".repeat(r) + e, ""]), e = 0; e < t.length; e++) a = t[e], Ln(a[0], a[1], n, r + 1, i);
							return;
						}
					}
					if (a === "Promise") {
						if (t.status === "fulfilled") {
							if (a = n.length, Ln(e, t.value, n, r, i), n.length > a) {
								n = n[a], n[1] = "Promise<" + (n[1] || "Object") + ">";
								return;
							}
						} else if (t.status === "rejected" && (a = n.length, Ln(e, t.reason, n, r, i), n.length > a)) {
							n = n[a], n[1] = "Rejected Promise<" + n[1] + ">";
							return;
						}
						n.push(["\xA0\xA0".repeat(r) + e, "Promise"]);
						return;
					}
					a === "Object" && (l = Object.getPrototypeOf(t)) && typeof l.constructor == "function" && (a = l.constructor.name), n.push([i + "\xA0\xA0".repeat(r) + e, a === "Object" ? 3 > r ? "" : "…" : a]), 3 > r && In(t, n, r + 1, i);
					return;
				case "function":
					t = t.name === "" ? "() => {}" : t.name + "() {}";
					break;
				case "string":
					t = t === og ? "…" : JSON.stringify(t);
					break;
				case "undefined":
					t = "undefined";
					break;
				case "boolean":
					t = t ? "true" : "false";
					break;
				default: t = String(t);
			}
			n.push([i + "\xA0\xA0".repeat(r) + e, t]);
		}
		function Rn(e, t, n, r) {
			var i = !0;
			for (o in e) o in t || (n.push([dg + "\xA0\xA0".repeat(r) + o, "…"]), i = !1);
			for (var a in t) if (a in e) {
				var o = e[a], s = t[a];
				if (o !== s) {
					if (r === 0 && a === "children") i = "\xA0\xA0".repeat(r) + a, n.push([dg + i, "…"], [fg + i, "…"]);
					else {
						if (!(3 <= r)) {
							if (typeof o == "object" && typeof s == "object" && o !== null && s !== null && o.$$typeof === s.$$typeof) {
								if (s.$$typeof === wf) {
									if (o.type === s.type && o.key === s.key) {
										o = T(s.type) || "…", i = "\xA0\xA0".repeat(r) + a, o = "<" + o + " … />", n.push([dg + i, o], [fg + i, o]), i = !1;
										continue;
									}
								} else {
									var c = Object.prototype.toString.call(o), l = Object.prototype.toString.call(s);
									if (c === l && (l === "[object Object]" || l === "[object Array]")) {
										c = [pg + "\xA0\xA0".repeat(r) + a, l === "[object Array]" ? "Array" : ""], n.push(c), l = n.length, Rn(o, s, n, r + 1) ? l === n.length && (c[1] = "Referentially unequal but deeply equal objects. Consider memoization.") : i = !1;
										continue;
									}
								}
							} else if (typeof o == "function" && typeof s == "function" && o.name === s.name && o.length === s.length && (c = Function.prototype.toString.call(o), l = Function.prototype.toString.call(s), c === l)) {
								o = s.name === "" ? "() => {}" : s.name + "() {}", n.push([pg + "\xA0\xA0".repeat(r) + a, o + " Referentially unequal function closure. Consider memoization."]);
								continue;
							}
						}
						Ln(a, o, n, r, dg), Ln(a, s, n, r, fg);
					}
					i = !1;
				}
			} else n.push([fg + "\xA0\xA0".repeat(r) + a, "…"]), i = !1;
			return i;
		}
		function zn(e) {
			_g = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 2080374784 ? "Idle" : "Other";
		}
		function Bn(e, t, n, r) {
			mg && (bg.start = t, bg.end = n, yg.color = "warning", yg.tooltipText = r, yg.properties = null, (e = e._debugTask) ? e.run(performance.measure.bind(performance, r, bg)) : performance.measure(r, bg));
		}
		function Vn(e, t, n) {
			Bn(e, t, n, "Reconnect");
		}
		function Hn(e, t, n, r, i) {
			var a = E(e);
			if (a !== null && mg) {
				var o = e.alternate, s = e.actualDuration;
				if (o === null || o.child !== e.child) for (var c = e.child; c !== null; c = c.sibling) s -= c.actualDuration;
				r = .5 > s ? r ? "tertiary-light" : "primary-light" : 10 > s ? r ? "tertiary" : "primary" : 100 > s ? r ? "tertiary-dark" : "primary-dark" : "error";
				var l = e.memoizedProps;
				s = e._debugTask, l !== null && o !== null && o.memoizedProps !== l ? (c = [xg], l = Rn(o.memoizedProps, l, c, 0), 1 < c.length && (l && !vg && (o.lanes & i) === 0 && 100 < e.actualDuration ? (vg = !0, c[0] = Cg, yg.color = "warning", yg.tooltipText = Sg) : (yg.color = r, yg.tooltipText = a), yg.properties = c, bg.start = t, bg.end = n, s == null ? performance.measure("​" + a, bg) : s.run(performance.measure.bind(performance, "​" + a, bg)))) : s == null ? console.timeStamp(a, t, n, hg, void 0, r) : s.run(console.timeStamp.bind(console, a, t, n, hg, void 0, r));
			}
		}
		function Un(e, t, n, r) {
			if (mg) {
				var i = E(e);
				if (i !== null) {
					for (var a = null, o = [], s = 0; s < r.length; s++) {
						var c = r[s];
						a == null && c.source !== null && (a = c.source._debugTask), c = c.value, o.push(["Error", typeof c == "object" && c && typeof c.message == "string" ? String(c.message) : String(c)]);
					}
					e.key !== null && Ln("key", e.key, o, 0, ""), e.memoizedProps !== null && In(e.memoizedProps, o, 0, ""), a ??= e._debugTask, e = {
						start: t,
						end: n,
						detail: { devtools: {
							color: "error",
							track: hg,
							tooltipText: e.tag === 13 ? "Hydration failed" : "Error boundary caught an error",
							properties: o
						} }
					}, a ? a.run(performance.measure.bind(performance, "​" + i, e)) : performance.measure("​" + i, e);
				}
			}
		}
		function Wn(e, t, n, r, i) {
			if (i !== null) {
				if (mg) {
					var a = E(e);
					if (a !== null) {
						r = [];
						for (var o = 0; o < i.length; o++) {
							var s = i[o].value;
							r.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
						}
						e.key !== null && Ln("key", e.key, r, 0, ""), e.memoizedProps !== null && In(e.memoizedProps, r, 0, ""), t = {
							start: t,
							end: n,
							detail: { devtools: {
								color: "error",
								track: hg,
								tooltipText: "A lifecycle or effect errored",
								properties: r
							} }
						}, (e = e._debugTask) ? e.run(performance.measure.bind(performance, "​" + a, t)) : performance.measure("​" + a, t);
					}
				}
			} else a = E(e), a !== null && mg && (i = 1 > r ? "secondary-light" : 100 > r ? "secondary" : 500 > r ? "secondary-dark" : "error", (e = e._debugTask) ? e.run(console.timeStamp.bind(console, a, t, n, hg, void 0, i)) : console.timeStamp(a, t, n, hg, void 0, i));
		}
		function Gn(e, t, n, r) {
			if (mg && !(t <= e)) {
				var i = (n & 738197653) === n ? "tertiary-dark" : "primary-dark";
				n = (n & 536870912) === n ? "Prepared" : (n & 201326741) === n ? "Hydrated" : "Render", r ? r.run(console.timeStamp.bind(console, n, e, t, _g, gg, i)) : console.timeStamp(n, e, t, _g, gg, i);
			}
		}
		function Kn(e, t, n, r) {
			!mg || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Prewarm", e, t, _g, gg, n)) : console.timeStamp("Prewarm", e, t, _g, gg, n));
		}
		function qn(e, t, n, r) {
			!mg || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Suspended", e, t, _g, gg, n)) : console.timeStamp("Suspended", e, t, _g, gg, n));
		}
		function Jn(e, t, n, r, i, a) {
			if (mg && !(t <= e)) {
				n = [];
				for (var o = 0; o < r.length; o++) {
					var s = r[o].value;
					n.push(["Recoverable Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "primary-dark",
						track: _g,
						trackGroup: gg,
						tooltipText: i ? "Hydration Failed" : "Recovered after Error",
						properties: n
					} }
				}, a ? a.run(performance.measure.bind(performance, "Recovered", e)) : performance.measure("Recovered", e);
			}
		}
		function Yn(e, t, n, r) {
			!mg || t <= e || (r ? r.run(console.timeStamp.bind(console, "Errored", e, t, _g, gg, "error")) : console.timeStamp("Errored", e, t, _g, gg, "error"));
		}
		function Xn(e, t, n, r) {
			!mg || t <= e || (r ? r.run(console.timeStamp.bind(console, n, e, t, _g, gg, "secondary-light")) : console.timeStamp(n, e, t, _g, gg, "secondary-light"));
		}
		function Zn(e, t, n, r, i) {
			if (mg && !(t <= e)) {
				for (var a = [], o = 0; o < n.length; o++) {
					var s = n[o].value;
					a.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
				}
				e = {
					start: e,
					end: t,
					detail: { devtools: {
						color: "error",
						track: _g,
						trackGroup: gg,
						tooltipText: r ? "Remaining Effects Errored" : "Commit Errored",
						properties: a
					} }
				}, i ? i.run(performance.measure.bind(performance, "Errored", e)) : performance.measure("Errored", e);
			}
		}
		function Qn(e, t, n) {
			!mg || t <= e || (n ? n.run(console.timeStamp.bind(console, "Animating", e, t, _g, gg, "secondary-dark")) : console.timeStamp("Animating", e, t, _g, gg, "secondary-dark"));
		}
		function $n() {
			for (var e = Dg, t = Og = Dg = 0; t < e;) {
				var n = Eg[t];
				Eg[t++] = null;
				var r = Eg[t];
				Eg[t++] = null;
				var i = Eg[t];
				Eg[t++] = null;
				var a = Eg[t];
				if (Eg[t++] = null, r !== null && i !== null) {
					var o = r.pending;
					o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
				}
				a !== 0 && rr(n, i, a);
			}
		}
		function er(e, t, n, r) {
			Eg[Dg++] = e, Eg[Dg++] = t, Eg[Dg++] = n, Eg[Dg++] = r, Og |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
		}
		function tr(e, t, n, r) {
			return er(e, t, n, r), ir(e);
		}
		function nr(e, t) {
			return er(e, null, null, t), ir(e);
		}
		function rr(e, t, n) {
			e.lanes |= n;
			var r = e.alternate;
			r !== null && (r.lanes |= n);
			for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & wg || (i = !0)), e = a, a = a.return;
			return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Op(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
		}
		function ir(e) {
			if (Kx > Gx) throw Zx = Kx = 0, Qx = qx = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
			Zx > Xx && (Zx = 0, Qx = null, console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.")), e.alternate === null && e.flags & 4098 && Il(e);
			for (var t = e, n = t.return; n !== null;) t.alternate === null && t.flags & 4098 && Il(e), t = n, n = t.return;
			return t.tag === 3 ? t.stateNode : null;
		}
		function ar(e) {
			if (Ag === null) return e;
			var t = Ag(e);
			return t === void 0 ? e : t.current;
		}
		function or(e) {
			if (Ag === null) return e;
			var t = Ag(e);
			return t === void 0 ? e != null && typeof e.render == "function" && (t = ar(e.render), e.render !== t) ? (t = {
				$$typeof: jf,
				render: t
			}, e.displayName !== void 0 && (t.displayName = e.displayName), t) : e : t.current;
		}
		function sr(e, t) {
			if (Ag === null) return !1;
			var n = e.elementType;
			t = t.type;
			var r = !1, i = typeof t == "object" && t ? t.$$typeof : null;
			switch (e.tag) {
				case 1:
					typeof t == "function" && (r = !0);
					break;
				case 0:
					(typeof t == "function" || i === Ff) && (r = !0);
					break;
				case 11:
					(i === jf || i === Ff) && (r = !0);
					break;
				case 14:
				case 15:
					(i === Pf || i === Ff) && (r = !0);
					break;
				default: return !1;
			}
			return !!(r && (e = Ag(n), e !== void 0 && e === Ag(t)));
		}
		function cr(e) {
			Ag !== null && typeof WeakSet == "function" && (jg === null && (jg = /* @__PURE__ */ new WeakSet()), jg.add(e));
		}
		function lr(e, t, n) {
			do {
				var r = e, i = r.alternate, a = r.child, o = r.sibling, s = r.tag;
				r = r.type;
				var c = null;
				switch (s) {
					case 0:
					case 15:
					case 1:
						c = r;
						break;
					case 11: c = r.render;
				}
				if (Ag === null) throw Error("Expected resolveFamily to be set during hot reload.");
				var l = !1;
				if (r = !1, c !== null && (c = Ag(c), c !== void 0 && (n.has(c) ? r = !0 : t.has(c) && (s === 1 ? r = !0 : l = !0))), jg !== null && (jg.has(e) || i !== null && jg.has(i)) && (r = !0), r && (e._debugNeedsRemount = !0), (r || l) && (i = nr(e, 2), i !== null && qc(i, e, 2)), a === null || r || lr(a, t, n), o === null) break;
				e = o;
			} while (1);
		}
		function ur(e, t, n, r) {
			this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, Lg || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
		}
		function dr(e) {
			return e = e.prototype, !(!e || !e.isReactComponent);
		}
		function fr(e, t) {
			var n = e.alternate;
			switch (n === null ? (n = h(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n._debugOwner = e._debugOwner, n._debugStack = e._debugStack, n._debugTask = e._debugTask, n._debugHookTypes = e._debugHookTypes, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null, n.actualDuration = -0, n.actualStartTime = -1.1), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n.selfBaseDuration = e.selfBaseDuration, n.treeBaseDuration = e.treeBaseDuration, n._debugInfo = e._debugInfo, n._debugNeedsRemount = e._debugNeedsRemount, n.tag) {
				case 0:
				case 15:
					n.type = ar(e.type);
					break;
				case 1:
					n.type = ar(e.type);
					break;
				case 11: n.type = or(e.type);
			}
			return n;
		}
		function pr(e, t) {
			e.flags &= 65011714;
			var n = e.alternate;
			return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, e.selfBaseDuration = n.selfBaseDuration, e.treeBaseDuration = n.treeBaseDuration), e;
		}
		function mr(e, t, n, r, i, a) {
			var o = 0, s = e;
			if (typeof e == "function") dr(e) && (o = 1), s = ar(s);
			else if (typeof e == "string") o = j(), o = Ld(e, n, o) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
			else a: switch (e) {
				case If: return t = h(31, n, t, i), t.elementType = If, t.lanes = a, t;
				case Ef: return gr(n.children, i, a, t);
				case Df:
					o = 8, i |= Pg, i |= Fg;
					break;
				case Of: return e = n, r = i, typeof e.id != "string" && console.error("Profiler must specify an \"id\" of type `string` as a prop. Received the type `%s` instead.", typeof e.id), t = h(12, e, t, r | Ng), t.elementType = Of, t.lanes = a, t.stateNode = {
					effectDuration: 0,
					passiveEffectDuration: 0
				}, t;
				case Mf: return t = h(13, n, t, i), t.elementType = Mf, t.lanes = a, t;
				case Nf: return t = h(19, n, t, i), t.elementType = Nf, t.lanes = a, t;
				default:
					if (typeof e == "object" && e) switch (e.$$typeof) {
						case Af:
							o = 10;
							break a;
						case kf:
							o = 9;
							break a;
						case jf:
							o = 11, s = or(s);
							break a;
						case Pf:
							o = 14;
							break a;
						case Ff:
							o = 16, s = null;
							break a;
					}
					s = "", (e === void 0 || typeof e == "object" && e && Object.keys(e).length === 0) && (s += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? n = "null" : Bf(e) ? n = "array" : e !== void 0 && e.$$typeof === wf ? (n = "<" + (T(e.type) || "Unknown") + " />", s = " Did you accidentally export a JSX literal instead of a component?") : n = typeof e, (o = r ? re(r) : null) && (s += "\n\nCheck the render method of `" + o + "`."), o = 29, n = Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (n + "." + s)), s = null;
			}
			return t = h(o, n, t, i), t.elementType = e, t.type = s, t.lanes = a, t._debugOwner = r, t;
		}
		function hr(e, t, n) {
			return t = mr(e.type, e.key, e.props, e._owner, t, n), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
		}
		function gr(e, t, n, r) {
			return e = h(7, e, r, t), e.lanes = n, e;
		}
		function _r(e, t, n) {
			return e = h(6, e, null, t), e.lanes = n, e;
		}
		function vr(e) {
			var t = h(18, null, null, Y);
			return t.stateNode = e, t;
		}
		function yr(e, t, n) {
			return t = h(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
				containerInfo: e.containerInfo,
				pendingChildren: null,
				implementation: e.implementation
			}, t;
		}
		function br(e, t) {
			if (typeof e == "object" && e) {
				var n = Rg.get(e);
				return n === void 0 ? (t = {
					value: e,
					source: t,
					stack: ue(t)
				}, Rg.set(e, t), t) : n;
			}
			return {
				value: e,
				source: t,
				stack: ue(t)
			};
		}
		function xr(e, t) {
			Dr(), zg[Bg++] = Hg, zg[Bg++] = Vg, Vg = e, Hg = t;
		}
		function Sr(e, t, n) {
			Dr(), Ug[Wg++] = Kg, Ug[Wg++] = qg, Ug[Wg++] = Gg, Gg = e;
			var r = Kg;
			e = qg;
			var i = 32 - Op(r) - 1;
			r &= ~(1 << i), n += 1;
			var a = 32 - Op(t) + i;
			if (30 < a) {
				var o = i - i % 5;
				a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Kg = 1 << 32 - Op(t) + i | n << i | r, qg = a + e;
			} else Kg = 1 << a | n << i | r, qg = e;
		}
		function Cr(e) {
			Dr(), e.return !== null && (xr(e, 1), Sr(e, 1, 0));
		}
		function wr(e) {
			for (; e === Vg;) Vg = zg[--Bg], zg[Bg] = null, Hg = zg[--Bg], zg[Bg] = null;
			for (; e === Gg;) Gg = Ug[--Wg], Ug[Wg] = null, qg = Ug[--Wg], Ug[Wg] = null, Kg = Ug[--Wg], Ug[Wg] = null;
		}
		function Tr() {
			return Dr(), Gg === null ? null : {
				id: Kg,
				overflow: qg
			};
		}
		function Er(e, t) {
			Dr(), Ug[Wg++] = Kg, Ug[Wg++] = qg, Ug[Wg++] = Gg, Kg = t.id, qg = t.overflow, Gg = e;
		}
		function Dr() {
			Xg || console.error("Expected to be hydrating. This is a bug in React. Please file an issue.");
		}
		function Or(e, t) {
			if (e.return === null) {
				if (Qg === null) Qg = {
					fiber: e,
					children: [],
					serverProps: void 0,
					serverTail: [],
					distanceFromLeaf: t
				};
				else {
					if (Qg.fiber !== e) throw Error("Saw multiple hydration diff roots in a pass. This is a bug in React.");
					Qg.distanceFromLeaf > t && (Qg.distanceFromLeaf = t);
				}
				return Qg;
			}
			var n = Or(e.return, t + 1).children;
			return 0 < n.length && n[n.length - 1].fiber === e ? (n = n[n.length - 1], n.distanceFromLeaf > t && (n.distanceFromLeaf = t), n) : (t = {
				fiber: e,
				children: [],
				serverProps: void 0,
				serverTail: [],
				distanceFromLeaf: t
			}, n.push(t), t);
		}
		function kr() {
			Xg && console.error("We should not be hydrating here. This is a bug in React. Please file a bug.");
		}
		function Ar(e, t) {
			Zg || (e = Or(e, 0), e.serverProps = null, t !== null && (t = fd(t), e.serverTail.push(t)));
		}
		function jr(e) {
			var t = 1 < arguments.length && arguments[1] !== void 0 && arguments[1], n = "", r = Qg;
			throw r !== null && (Qg = null, n = At(r)), Lr(br(Error("Hydration failed because the server rendered " + (t ? "text" : "HTML") + " didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\nhttps://react.dev/link/hydration-mismatch" + n), e)), t_;
		}
		function Mr(e) {
			var t = e.stateNode, n = e.type, r = e.memoizedProps;
			switch (t[zp] = e, t[Bp] = r, uu(n, r), n) {
				case "dialog":
					tu("cancel", t), tu("close", t);
					break;
				case "iframe":
				case "object":
				case "embed":
					tu("load", t);
					break;
				case "video":
				case "audio":
					for (n = 0; n < fS.length; n++) tu(fS[n], t);
					break;
				case "source":
					tu("error", t);
					break;
				case "img":
				case "image":
				case "link":
					tu("error", t), tu("load", t);
					break;
				case "details":
					tu("toggle", t);
					break;
				case "input":
					Ge("input", r), tu("invalid", t), it(t, r), ot(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
					break;
				case "option":
					ct(t, r);
					break;
				case "select":
					Ge("select", r), tu("invalid", t), dt(t, r);
					break;
				case "textarea": Ge("textarea", r), tu("invalid", t), ft(t, r), mt(t, r.value, r.defaultValue, r.children);
			}
			n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || gu(t.textContent, n) ? (r.popover != null && (tu("beforetoggle", t), tu("toggle", t)), r.onScroll != null && tu("scroll", t), r.onScrollEnd != null && tu("scrollend", t), r.onClick != null && (t.onclick = Yt), t = !0) : t = !1, t || jr(e, !0);
		}
		function Nr(e) {
			for (Jg = e.return; Jg;) switch (Jg.tag) {
				case 5:
				case 31:
				case 13:
					e_ = !1;
					return;
				case 27:
				case 3:
					e_ = !0;
					return;
				default: Jg = Jg.return;
			}
		}
		function Pr(e) {
			if (e !== Jg) return !1;
			if (!Xg) return Nr(e), Xg = !0, !1;
			var t = e.tag, n;
			if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Iu(e.type, e.memoizedProps)), n = !n), n && Yg) {
				for (n = Yg; n;) {
					var r = Or(e, 0), i = fd(n);
					r.serverTail.push(i), n = i.type === "Suspense" ? md(n) : dd(n.nextSibling);
				}
				jr(e);
			}
			if (Nr(e), t === 13) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				Yg = md(e);
			} else if (t === 31) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				Yg = md(e);
			} else t === 27 ? (t = Yg, qu(e.type) ? (e = nC, nC = null, Yg = e) : Yg = t) : Yg = Jg ? dd(e.stateNode.nextSibling) : null;
			return !0;
		}
		function Fr() {
			Yg = Jg = null, Zg = Xg = !1;
		}
		function Ir() {
			var e = $g;
			return e !== null && (mx === null ? mx = e : mx.push.apply(mx, e), $g = null), e;
		}
		function Lr(e) {
			$g === null ? $g = [e] : $g.push(e);
		}
		function Rr() {
			var e = Qg;
			if (e !== null) {
				Qg = null;
				for (var t = At(e); 0 < e.children.length;) e = e.children[0];
				L(e.fiber, function() {
					console.error("A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\n%s%s", "https://react.dev/link/hydration-mismatch", t);
				});
			}
		}
		function zr() {
			o_ = a_ = null, s_ = !1;
		}
		function Br(e, t, n) {
			O(n_, t._currentValue, e), t._currentValue = n, O(r_, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== i_ && console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = i_;
		}
		function Vr(e, t) {
			e._currentValue = n_.current;
			var n = r_.current;
			ie(r_, t), e._currentRenderer = n, ie(n_, t);
		}
		function Hr(e, t, n) {
			for (; e !== null;) {
				var r = e.alternate;
				if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
				e = e.return;
			}
			e !== n && console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
		}
		function Ur(e, t, n, r) {
			var i = e.child;
			for (i !== null && (i.return = e); i !== null;) {
				var a = i.dependencies;
				if (a !== null) {
					var o = i.child;
					a = a.firstContext;
					a: for (; a !== null;) {
						var s = a;
						a = i;
						for (var c = 0; c < t.length; c++) if (s.context === t[c]) {
							a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), Hr(a.return, n, e), r || (o = null);
							break a;
						}
						a = s.next;
					}
				} else if (i.tag === 18) {
					if (o = i.return, o === null) throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
					o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Hr(o, n, e), o = null;
				} else o = i.child;
				if (o !== null) o.return = i;
				else for (o = i; o !== null;) {
					if (o === e) {
						o = null;
						break;
					}
					if (i = o.sibling, i !== null) {
						i.return = o.return, o = i;
						break;
					}
					o = o.return;
				}
				i = o;
			}
		}
		function Wr(e, t, n, r) {
			e = null;
			for (var i = t, a = !1; i !== null;) {
				if (!a) {
					if (i.flags & 524288) a = !0;
					else if (i.flags & 262144) break;
				}
				if (i.tag === 10) {
					var o = i.alternate;
					if (o === null) throw Error("Should have a current fiber. This is a bug in React.");
					if (o = o.memoizedProps, o !== null) {
						var s = i.type;
						Lh(i.pendingProps.value, o.value) || (e === null ? e = [s] : e.push(s));
					}
				} else if (i === Yf.current) {
					if (o = i.alternate, o === null) throw Error("Should have a current fiber. This is a bug in React.");
					o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [bC] : e.push(bC));
				}
				i = i.return;
			}
			e !== null && Ur(t, e, n, r), t.flags |= 262144;
		}
		function Gr(e) {
			for (e = e.firstContext; e !== null;) {
				if (!Lh(e.context._currentValue, e.memoizedValue)) return !0;
				e = e.next;
			}
			return !1;
		}
		function Kr(e) {
			a_ = e, o_ = null, e = e.dependencies, e !== null && (e.firstContext = null);
		}
		function qr(e) {
			return s_ && console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."), Yr(a_, e);
		}
		function Jr(e, t) {
			return a_ === null && Kr(e), Yr(e, t);
		}
		function Yr(e, t) {
			var n = t._currentValue;
			if (t = {
				context: t,
				memoizedValue: n,
				next: null
			}, o_ === null) {
				if (e === null) throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
				o_ = t, e.dependencies = {
					lanes: 0,
					firstContext: t,
					_debugThenableState: null
				}, e.flags |= 524288;
			} else o_ = o_.next = t;
			return n;
		}
		function H() {
			return {
				controller: new c_(),
				data: /* @__PURE__ */ new Map(),
				refCount: 0
			};
		}
		function Xr(e) {
			e.controller.signal.aborted && console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React."), e.refCount++;
		}
		function Zr(e) {
			e.refCount--, 0 > e.refCount && console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React."), e.refCount === 0 && l_(u_, function() {
				e.controller.abort();
			});
		}
		function Qr(e, t, n) {
			e & 127 ? 0 > E_ && (E_ = f_(), D_ = p_(t), k_ = t, n != null && (A_ = E(n)), (Vb & (Mb | Nb)) !== jb && (w_ = !0, O_ = m_), e = zu(), t = Ru(), e !== N_ || t !== M_ ? N_ = -1.1 : t !== null && (O_ = m_), j_ = e, M_ = t) : e & 4194048 && 0 > L_ && (L_ = f_(), z_ = p_(t), B_ = t, n != null && (V_ = E(n)), 0 > I_) && (e = zu(), t = Ru(), (e !== W_ || t !== U_) && (W_ = -1.1), H_ = e, U_ = t);
		}
		function $r(e) {
			if (0 > E_) {
				E_ = f_(), D_ = e._debugTask == null ? null : e._debugTask, (Vb & (Mb | Nb)) !== jb && (O_ = m_);
				var t = zu(), n = Ru();
				t !== N_ || n !== M_ ? N_ = -1.1 : n !== null && (O_ = m_), j_ = t, M_ = n;
			}
			0 > L_ && (L_ = f_(), z_ = e._debugTask == null ? null : e._debugTask, 0 > I_) && (e = zu(), t = Ru(), (e !== W_ || t !== U_) && (W_ = -1.1), H_ = e, U_ = t);
		}
		function ei() {
			var e = x_;
			return x_ = 0, e;
		}
		function ti(e) {
			var t = x_;
			return x_ = e, t;
		}
		function ni(e) {
			var t = x_;
			return x_ += e, t;
		}
		function ri() {
			Z = X = -1.1;
		}
		function ii() {
			var e = X;
			return X = -1.1, e;
		}
		function ai(e) {
			0 <= e && (X = e);
		}
		function oi() {
			var e = S_;
			return S_ = -0, e;
		}
		function si(e) {
			0 <= e && (S_ = e);
		}
		function ci() {
			var e = C_;
			return C_ = null, e;
		}
		function li() {
			var e = w_;
			return w_ = !1, e;
		}
		function ui(e) {
			b_ = f_(), 0 > e.actualStartTime && (e.actualStartTime = b_);
		}
		function di(e) {
			if (0 <= b_) {
				var t = f_() - b_;
				e.actualDuration += t, e.selfBaseDuration = t, b_ = -1;
			}
		}
		function fi(e) {
			if (0 <= b_) {
				var t = f_() - b_;
				e.actualDuration += t, b_ = -1;
			}
		}
		function pi() {
			if (0 <= b_) {
				var e = f_(), t = e - b_;
				b_ = -1, x_ += t, S_ += t, Z = e;
			}
		}
		function mi(e) {
			C_ === null && (C_ = []), C_.push(e), y_ === null && (y_ = []), y_.push(e);
		}
		function hi() {
			b_ = f_(), 0 > X && (X = b_);
		}
		function gi(e) {
			for (var t = e.child; t;) e.actualDuration += t.actualDuration, t = t.sibling;
		}
		function _i(e, t) {
			if (ev === null) {
				var n = ev = [];
				tv = 0, nv = Yl(), rv = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return tv++, t.then(vi, vi), t;
		}
		function vi() {
			if (--tv === 0 && (-1 < L_ || (I_ = -1.1), ev !== null)) {
				rv !== null && (rv.status = "fulfilled");
				var e = ev;
				ev = null, nv = 0, rv = null;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
		}
		function yi(e, t) {
			var n = [], r = {
				status: "pending",
				value: null,
				reason: null,
				then: function(e) {
					n.push(e);
				}
			};
			return e.then(function() {
				r.status = "fulfilled", r.value = t;
				for (var e = 0; e < n.length; e++) (0, n[e])(t);
			}, function(e) {
				for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
			}), r;
		}
		function bi() {
			var e = av.current;
			return e === null ? Hb.pooledCache : e;
		}
		function xi(e, t) {
			t === null ? O(av, av.current, e) : O(av, t.pool, e);
		}
		function Si() {
			var e = bi();
			return e === null ? null : {
				parent: d_._currentValue,
				pool: e
			};
		}
		function Ci() {
			return {
				didWarnAboutUncachedPromise: !1,
				thenables: []
			};
		}
		function wi(e) {
			return e = e.status, e === "fulfilled" || e === "rejected";
		}
		function Ti(e, t, n) {
			J.actQueue !== null && (J.didUsePromise = !0);
			var r = e.thenables;
			if (n = r[n], n === void 0 ? r.push(t) : n !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.")), t.then(Yt, Yt), t = n), t._debugInfo === void 0) {
				e = performance.now(), r = t.displayName;
				var i = {
					name: typeof r == "string" ? r : "Promise",
					start: e,
					end: e,
					value: t
				};
				t._debugInfo = [{ awaited: i }], t.status !== "fulfilled" && t.status !== "rejected" && (e = function() {
					i.end = performance.now();
				}, t.then(e, e));
			}
			switch (t.status) {
				case "fulfilled": return t.value;
				case "rejected": throw e = t.reason, Oi(e), e;
				default:
					if (typeof t.status == "string") t.then(Yt, Yt);
					else {
						if (e = Hb, e !== null && 100 < e.shellSuspendCounter) throw Error("An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
						e = t, e.status = "pending", e.then(function(e) {
							if (t.status === "pending") {
								var n = t;
								n.status = "fulfilled", n.value = e;
							}
						}, function(e) {
							if (t.status === "pending") {
								var n = t;
								n.status = "rejected", n.reason = e;
							}
						});
					}
					switch (t.status) {
						case "fulfilled": return t.value;
						case "rejected": throw e = t.reason, Oi(e), e;
					}
					throw Rv = t, zv = !0, Pv;
			}
		}
		function Ei(e) {
			try {
				return Nv(e);
			} catch (e) {
				throw typeof e == "object" && e && typeof e.then == "function" ? (Rv = e, zv = !0, Pv) : e;
			}
		}
		function Di() {
			if (Rv === null) throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
			var e = Rv;
			return Rv = null, zv = !1, e;
		}
		function Oi(e) {
			if (e === Pv || e === Iv) throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
		}
		function ki(e) {
			var t = Hv;
			return e != null && (Hv = t === null ? e : t.concat(e)), t;
		}
		function Ai() {
			var e = Hv;
			if (e != null) {
				for (var t = e.length - 1; 0 <= t; t--) if (e[t].name != null) {
					var n = e[t].debugTask;
					if (n != null) return n;
				}
			}
			return null;
		}
		function ji(e, t, n) {
			for (var r = Object.keys(e.props), i = 0; i < r.length; i++) {
				var a = r[i];
				if (a !== "children" && a !== "key") {
					t === null && (t = hr(e, n.mode, 0), t._debugInfo = Hv, t.return = n), L(t, function(e) {
						console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", e);
					}, a);
					break;
				}
			}
		}
		function Mi(e) {
			var t = Vv;
			return Vv += 1, Bv === null && (Bv = Ci()), Ti(Bv, e, t);
		}
		function Ni(e, t) {
			t = t.props.ref, e.ref = t === void 0 ? null : t;
		}
		function Pi(e, t) {
			throw t.$$typeof === Cf ? Error("A React Element from an older version of React was rendered. This is not supported. It can happen if:\n- Multiple copies of the \"react\" package is used.\n- A library pre-bundled an old copy of \"react\" or \"react/jsx-runtime\".\n- A compiler tries to \"inline\" JSX instead of using the runtime.") : (e = Object.prototype.toString.call(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
		}
		function Fi(e, t) {
			var n = Ai();
			n === null ? Pi(e, t) : n.run(Pi.bind(null, e, t));
		}
		function Ii(e, t) {
			var n = E(e) || "Component";
			Kv[n] || (Kv[n] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  root.render(%s)", t, t, t) : console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  <%s>{%s}</%s>", t, t, n, t, n));
		}
		function Li(e, t) {
			var n = Ai();
			n === null ? Ii(e, t) : n.run(Ii.bind(null, e, t));
		}
		function Ri(e, t) {
			var n = E(e) || "Component";
			qv[n] || (qv[n] = !0, t = String(t), e.tag === 3 ? console.error("Symbols are not valid as a React child.\n  root.render(%s)", t) : console.error("Symbols are not valid as a React child.\n  <%s>%s</%s>", n, t, n));
		}
		function zi(e, t) {
			var n = Ai();
			n === null ? Ri(e, t) : n.run(Ri.bind(null, e, t));
		}
		function Bi(e) {
			function t(t, n) {
				if (e) {
					var r = t.deletions;
					r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
				}
			}
			function n(n, r) {
				if (!e) return null;
				for (; r !== null;) t(n, r), r = r.sibling;
				return null;
			}
			function r(e) {
				for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
				return t;
			}
			function i(e, t) {
				return e = fr(e, t), e.index = 0, e.sibling = null, e;
			}
			function a(t, n, r) {
				return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
			}
			function o(t) {
				return e && t.alternate === null && (t.flags |= 67108866), t;
			}
			function s(e, t, n, r) {
				return t === null || t.tag !== 6 ? (t = _r(n, e.mode, r), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Hv, t) : (t = i(t, n), t.return = e, t._debugInfo = Hv, t);
			}
			function c(e, t, n, r) {
				var a = n.type;
				return a === Ef ? (t = u(e, t, n.props.children, r, n.key), ji(n, t, e), t) : t !== null && (t.elementType === a || sr(t, n) || typeof a == "object" && a && a.$$typeof === Ff && Ei(a) === t.type) ? (t = i(t, n.props), Ni(t, n), t.return = e, t._debugOwner = n._owner, t._debugInfo = Hv, t) : (t = hr(n, e.mode, r), Ni(t, n), t.return = e, t._debugInfo = Hv, t);
			}
			function l(e, t, n, r) {
				return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = yr(n, e.mode, r), t.return = e, t._debugInfo = Hv, t) : (t = i(t, n.children || []), t.return = e, t._debugInfo = Hv, t);
			}
			function u(e, t, n, r, a) {
				return t === null || t.tag !== 7 ? (t = gr(n, e.mode, r, a), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Hv, t) : (t = i(t, n), t.return = e, t._debugInfo = Hv, t);
			}
			function d(e, t, n) {
				if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = _r("" + t, e.mode, n), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Hv, t;
				if (typeof t == "object" && t) {
					switch (t.$$typeof) {
						case wf: return n = hr(t, e.mode, n), Ni(n, t), n.return = e, e = ki(t._debugInfo), n._debugInfo = Hv, Hv = e, n;
						case Tf: return t = yr(t, e.mode, n), t.return = e, t._debugInfo = Hv, t;
						case Ff:
							var r = ki(t._debugInfo);
							return t = Ei(t), e = d(e, t, n), Hv = r, e;
					}
					if (Bf(t) || ne(t)) return n = gr(t, e.mode, n, null), n.return = e, n._debugOwner = e, n._debugTask = e._debugTask, e = ki(t._debugInfo), n._debugInfo = Hv, Hv = e, n;
					if (typeof t.then == "function") return r = ki(t._debugInfo), e = d(e, Mi(t), n), Hv = r, e;
					if (t.$$typeof === Af) return d(e, Jr(e, t), n);
					Fi(e, t);
				}
				return typeof t == "function" && Li(e, t), typeof t == "symbol" && zi(e, t), null;
			}
			function p(e, t, n, r) {
				var i = t === null ? null : t.key;
				if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
				if (typeof n == "object" && n) {
					switch (n.$$typeof) {
						case wf: return n.key === i ? (i = ki(n._debugInfo), e = c(e, t, n, r), Hv = i, e) : null;
						case Tf: return n.key === i ? l(e, t, n, r) : null;
						case Ff: return i = ki(n._debugInfo), n = Ei(n), e = p(e, t, n, r), Hv = i, e;
					}
					if (Bf(n) || ne(n)) return i === null ? (i = ki(n._debugInfo), e = u(e, t, n, r, null), Hv = i, e) : null;
					if (typeof n.then == "function") return i = ki(n._debugInfo), e = p(e, t, Mi(n), r), Hv = i, e;
					if (n.$$typeof === Af) return p(e, t, Jr(e, n), r);
					Fi(e, n);
				}
				return typeof n == "function" && Li(e, n), typeof n == "symbol" && zi(e, n), null;
			}
			function m(e, t, n, r, i) {
				if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
				if (typeof r == "object" && r) {
					switch (r.$$typeof) {
						case wf: return n = e.get(r.key === null ? n : r.key) || null, e = ki(r._debugInfo), t = c(t, n, r, i), Hv = e, t;
						case Tf: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
						case Ff:
							var a = ki(r._debugInfo);
							return r = Ei(r), t = m(e, t, n, r, i), Hv = a, t;
					}
					if (Bf(r) || ne(r)) return n = e.get(n) || null, e = ki(r._debugInfo), t = u(t, n, r, i, null), Hv = e, t;
					if (typeof r.then == "function") return a = ki(r._debugInfo), t = m(e, t, n, Mi(r), i), Hv = a, t;
					if (r.$$typeof === Af) return m(e, t, n, Jr(t, r), i);
					Fi(t, r);
				}
				return typeof r == "function" && Li(t, r), typeof r == "symbol" && zi(t, r), null;
			}
			function g(e, t, n, r) {
				if (typeof n != "object" || !n) return r;
				switch (n.$$typeof) {
					case wf:
					case Tf:
						f(e, t, n);
						var i = n.key;
						if (typeof i != "string") break;
						if (r === null) {
							r = /* @__PURE__ */ new Set(), r.add(i);
							break;
						}
						if (!r.has(i)) {
							r.add(i);
							break;
						}
						L(t, function() {
							console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", i);
						});
						break;
					case Ff: n = Ei(n), g(e, t, n, r);
				}
				return r;
			}
			function _(i, o, s, c) {
				for (var l = null, u = null, f = null, h = o, _ = o = 0, v = null; h !== null && _ < s.length; _++) {
					h.index > _ ? (v = h, h = null) : v = h.sibling;
					var y = p(i, h, s[_], c);
					if (y === null) {
						h === null && (h = v);
						break;
					}
					l = g(i, y, s[_], l), e && h && y.alternate === null && t(i, h), o = a(y, o, _), f === null ? u = y : f.sibling = y, f = y, h = v;
				}
				if (_ === s.length) return n(i, h), Xg && xr(i, _), u;
				if (h === null) {
					for (; _ < s.length; _++) h = d(i, s[_], c), h !== null && (l = g(i, h, s[_], l), o = a(h, o, _), f === null ? u = h : f.sibling = h, f = h);
					return Xg && xr(i, _), u;
				}
				for (h = r(h); _ < s.length; _++) v = m(h, i, _, s[_], c), v !== null && (l = g(i, v, s[_], l), e && v.alternate !== null && h.delete(v.key === null ? _ : v.key), o = a(v, o, _), f === null ? u = v : f.sibling = v, f = v);
				return e && h.forEach(function(e) {
					return t(i, e);
				}), Xg && xr(i, _), u;
			}
			function v(i, o, s, c) {
				if (s == null) throw Error("An iterable object provided no iterator.");
				for (var l = null, u = null, f = o, h = o = 0, _ = null, v = null, y = s.next(); f !== null && !y.done; h++, y = s.next()) {
					f.index > h ? (_ = f, f = null) : _ = f.sibling;
					var b = p(i, f, y.value, c);
					if (b === null) {
						f === null && (f = _);
						break;
					}
					v = g(i, b, y.value, v), e && f && b.alternate === null && t(i, f), o = a(b, o, h), u === null ? l = b : u.sibling = b, u = b, f = _;
				}
				if (y.done) return n(i, f), Xg && xr(i, h), l;
				if (f === null) {
					for (; !y.done; h++, y = s.next()) f = d(i, y.value, c), f !== null && (v = g(i, f, y.value, v), o = a(f, o, h), u === null ? l = f : u.sibling = f, u = f);
					return Xg && xr(i, h), l;
				}
				for (f = r(f); !y.done; h++, y = s.next()) _ = m(f, i, h, y.value, c), _ !== null && (v = g(i, _, y.value, v), e && _.alternate !== null && f.delete(_.key === null ? h : _.key), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _);
				return e && f.forEach(function(e) {
					return t(i, e);
				}), Xg && xr(i, h), l;
			}
			function y(e, r, a, s) {
				if (typeof a == "object" && a && a.type === Ef && a.key === null && (ji(a, null, e), a = a.props.children), typeof a == "object" && a) {
					switch (a.$$typeof) {
						case wf:
							var c = ki(a._debugInfo);
							a: {
								for (var l = a.key; r !== null;) {
									if (r.key === l) {
										if (l = a.type, l === Ef) {
											if (r.tag === 7) {
												n(e, r.sibling), s = i(r, a.props.children), s.return = e, s._debugOwner = a._owner, s._debugInfo = Hv, ji(a, s, e), e = s;
												break a;
											}
										} else if (r.elementType === l || sr(r, a) || typeof l == "object" && l && l.$$typeof === Ff && Ei(l) === r.type) {
											n(e, r.sibling), s = i(r, a.props), Ni(s, a), s.return = e, s._debugOwner = a._owner, s._debugInfo = Hv, e = s;
											break a;
										}
										n(e, r);
										break;
									}
									t(e, r), r = r.sibling;
								}
								a.type === Ef ? (s = gr(a.props.children, e.mode, s, a.key), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = Hv, ji(a, s, e), e = s) : (s = hr(a, e.mode, s), Ni(s, a), s.return = e, s._debugInfo = Hv, e = s);
							}
							return e = o(e), Hv = c, e;
						case Tf:
							a: {
								for (c = a, a = c.key; r !== null;) {
									if (r.key === a) {
										if (r.tag === 4 && r.stateNode.containerInfo === c.containerInfo && r.stateNode.implementation === c.implementation) {
											n(e, r.sibling), s = i(r, c.children || []), s.return = e, e = s;
											break a;
										}
										n(e, r);
										break;
									}
									t(e, r), r = r.sibling;
								}
								s = yr(c, e.mode, s), s.return = e, e = s;
							}
							return o(e);
						case Ff: return c = ki(a._debugInfo), a = Ei(a), e = y(e, r, a, s), Hv = c, e;
					}
					if (Bf(a)) return c = ki(a._debugInfo), e = _(e, r, a, s), Hv = c, e;
					if (ne(a)) {
						if (c = ki(a._debugInfo), l = ne(a), typeof l != "function") throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
						var u = l.call(a);
						return u === a ? (e.tag !== 0 || Object.prototype.toString.call(e.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(u) !== "[object Generator]") && (Wv || console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."), Wv = !0) : a.entries !== l || Uv || (console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), Uv = !0), e = v(e, r, u, s), Hv = c, e;
					}
					if (typeof a.then == "function") return c = ki(a._debugInfo), e = y(e, r, Mi(a), s), Hv = c, e;
					if (a.$$typeof === Af) return y(e, r, Jr(e, a), s);
					Fi(e, a);
				}
				return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (c = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), s = i(r, c), s.return = e, e = s) : (n(e, r), s = _r(c, e.mode, s), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = Hv, e = s), o(e)) : (typeof a == "function" && Li(e, a), typeof a == "symbol" && zi(e, a), n(e, r));
			}
			return function(e, t, n, r) {
				var i = Hv;
				Hv = null;
				try {
					Vv = 0;
					var a = y(e, t, n, r);
					return Bv = null, a;
				} catch (t) {
					if (t === Pv || t === Iv) throw t;
					var o = h(29, t, null, e.mode);
					o.lanes = r, o.return = e;
					var s = o._debugInfo = Hv;
					if (o._debugOwner = e._debugOwner, o._debugTask = e._debugTask, s != null) {
						for (var c = s.length - 1; 0 <= c; c--) if (typeof s[c].stack == "string") {
							o._debugOwner = s[c], o._debugTask = s[c].debugTask;
							break;
						}
					}
					return o;
				} finally {
					Hv = i;
				}
			};
		}
		function Vi(e, t) {
			var n = Bf(e);
			return e = !n && typeof ne(e) == "function", n || e ? (n = n ? "array" : "iterable", console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", n, t, n), !1) : !0;
		}
		function Hi(e) {
			e.updateQueue = {
				baseState: e.memoizedState,
				firstBaseUpdate: null,
				lastBaseUpdate: null,
				shared: {
					pending: null,
					lanes: 0,
					hiddenCallbacks: null
				},
				callbacks: null
			};
		}
		function Ui(e, t) {
			e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
				baseState: e.baseState,
				firstBaseUpdate: e.firstBaseUpdate,
				lastBaseUpdate: e.lastBaseUpdate,
				shared: e.shared,
				callbacks: null
			});
		}
		function Wi(e) {
			return {
				lane: e,
				tag: Xv,
				payload: null,
				callback: null,
				next: null
			};
		}
		function Gi(e, t, n) {
			var r = e.updateQueue;
			if (r === null) return null;
			if (r = r.shared, ny === r && !ty) {
				var i = E(e);
				console.error("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.\n\nPlease update the following component: %s", i), ty = !0;
			}
			return (Vb & Mb) === jb ? (er(e, r, t, n), ir(e)) : (i = r.pending, i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ir(e), rr(e, null, n), t);
		}
		function Ki(e, t, n) {
			if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, Ae(e, n);
			}
		}
		function qi(e, t) {
			var n = e.updateQueue, r = e.alternate;
			if (r !== null && (r = r.updateQueue, n === r)) {
				var i = null, a = null;
				if (n = n.firstBaseUpdate, n !== null) {
					do {
						var o = {
							lane: n.lane,
							tag: n.tag,
							payload: n.payload,
							callback: null,
							next: null
						};
						a === null ? i = a = o : a = a.next = o, n = n.next;
					} while (n !== null);
					a === null ? i = a = t : a = a.next = t;
				} else i = a = t;
				n = {
					baseState: r.baseState,
					firstBaseUpdate: i,
					lastBaseUpdate: a,
					shared: r.shared,
					callbacks: r.callbacks
				}, e.updateQueue = n;
			} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
		}
		function Ji() {
			if (ry) {
				var e = rv;
				if (e !== null) throw e;
			}
		}
		function Yi(e, t, n, r) {
			ry = !1;
			var i = e.updateQueue;
			ey = !1, ny = i.shared;
			var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
			if (s !== null) {
				i.shared.pending = null;
				var c = s, l = c.next;
				c.next = null, o === null ? a = l : o.next = l, o = c;
				var u = e.alternate;
				u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
			}
			if (a !== null) {
				var d = i.baseState;
				o = 0, u = l = c = null, s = a;
				do {
					var f = s.lane & -536870913, p = f !== s.lane;
					if (p ? (Wb & f) === f : (r & f) === f) {
						f !== 0 && f === nv && (ry = !0), u !== null && (u = u.next = {
							lane: 0,
							tag: s.tag,
							payload: s.payload,
							callback: null,
							next: null
						});
						a: {
							f = e;
							var m = s, h = t, g = n;
							switch (m.tag) {
								case Zv:
									if (m = m.payload, typeof m == "function") {
										s_ = !0;
										var _ = m.call(g, d, h);
										if (f.mode & Pg) {
											z(!0);
											try {
												m.call(g, d, h);
											} finally {
												z(!1);
											}
										}
										s_ = !1, d = _;
										break a;
									}
									d = m;
									break a;
								case $v: f.flags = f.flags & -65537 | 128;
								case Xv:
									if (_ = m.payload, typeof _ == "function") {
										if (s_ = !0, m = _.call(g, d, h), f.mode & Pg) {
											z(!0);
											try {
												_.call(g, d, h);
											} finally {
												z(!1);
											}
										}
										s_ = !1;
									} else m = _;
									if (m == null) break a;
									d = q({}, d, m);
									break a;
								case Qv: ey = !0;
							}
						}
						f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
					} else p = {
						lane: f,
						tag: s.tag,
						payload: s.payload,
						callback: s.callback,
						next: null
					}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
					if (s = s.next, s === null) {
						if (s = i.shared.pending, s === null) break;
						p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
					}
				} while (1);
				u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), cx |= o, e.lanes = o, e.memoizedState = d;
			}
			ny = null;
		}
		function Xi(e, t) {
			if (typeof e != "function") throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + e);
			e.call(t);
		}
		function Zi(e, t) {
			var n = e.shared.hiddenCallbacks;
			if (n !== null) for (e.shared.hiddenCallbacks = null, e = 0; e < n.length; e++) Xi(n[e], t);
		}
		function Qi(e, t) {
			var n = e.callbacks;
			if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Xi(n[e], t);
		}
		function $i(e, t) {
			var n = ox;
			O(ay, n, e), O(iy, t, e), ox = n | t.baseLanes;
		}
		function ea(e) {
			O(ay, ox, e), O(iy, iy.current, e);
		}
		function ta(e) {
			ox = ay.current, ie(iy, e), ie(ay, e);
		}
		function na(e) {
			var t = e.alternate;
			O(uy, uy.current & cy, e), O(oy, e, e), sy === null && (t === null || iy.current !== null || t.memoizedState !== null) && (sy = e);
		}
		function ra(e) {
			O(uy, uy.current, e), O(oy, e, e), sy === null && (sy = e);
		}
		function ia(e) {
			e.tag === 22 ? (O(uy, uy.current, e), O(oy, e, e), sy === null && (sy = e)) : aa(e);
		}
		function aa(e) {
			O(uy, uy.current, e), O(oy, oy.current, e);
		}
		function oa(e) {
			ie(oy, e), sy === e && (sy = null), ie(uy, e);
		}
		function sa(e) {
			for (var t = e; t !== null;) {
				if (t.tag === 13) {
					var n = t.memoizedState;
					if (n !== null && (n = n.dehydrated, n === null || cd(n) || ld(n))) return t;
				} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
					if (t.flags & 128) return t;
				} else if (t.child !== null) {
					t.child.return = t, t = t.child;
					continue;
				}
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return null;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
			return null;
		}
		function U() {
			var e = $;
			My === null ? My = [e] : My.push(e);
		}
		function W() {
			var e = $;
			if (My !== null && (Ny++, My[Ny] !== e)) {
				var t = E(Q);
				if (!_y.has(t) && (_y.add(t), My !== null)) {
					for (var n = "", r = 0; r <= Ny; r++) {
						var i = My[r], a = r === Ny ? e : i;
						for (i = r + 1 + ". " + i; 30 > i.length;) i += " ";
						i += a + "\n", n += i;
					}
					console.error("React has detected a change in the order of Hooks called by %s. This will lead to bugs and errors if not fixed. For more information, read the Rules of Hooks: https://react.dev/link/rules-of-hooks\n\n   Previous render            Next render\n   ------------------------------------------------------\n%s   ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n", t, n);
				}
			}
		}
		function ca(e) {
			e == null || Bf(e) || console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", $, typeof e);
		}
		function la() {
			var e = E(Q);
			by.has(e) || (by.add(e), console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.", e));
		}
		function ua() {
			throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
		}
		function da(e, t) {
			if (Py) return !1;
			if (t === null) return console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", $), !1;
			e.length !== t.length && console.error("The final argument passed to %s changed size between renders. The order and size of this array must remain constant.\n\nPrevious: %s\nIncoming: %s", $, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
			for (var n = 0; n < t.length && n < e.length; n++) if (!Lh(e[n], t[n])) return !1;
			return !0;
		}
		function fa(e, t, n, r, i, a) {
			xy = a, Q = t, My = e === null ? null : e._debugHookTypes, Ny = -1, Py = e !== null && e.type !== t.type, (Object.prototype.toString.call(n) === "[object AsyncFunction]" || Object.prototype.toString.call(n) === "[object AsyncGeneratorFunction]") && (a = E(Q), yy.has(a) || (yy.add(a), console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", a === null ? "An unknown Component" : "<" + a + ">"))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, J.H = e !== null && e.memoizedState !== null ? Ry : My === null ? Iy : Ly, Ey = a = (t.mode & Pg) !== Y;
			var o = _v(n, r, i);
			if (Ey = !1, Ty && (o = ma(t, n, r, i)), a) {
				z(!0);
				try {
					o = ma(t, n, r, i);
				} finally {
					z(!1);
				}
			}
			return pa(e, t), o;
		}
		function pa(e, t) {
			t._debugHookTypes = My, t.dependencies === null ? ky !== null && (t.dependencies = {
				lanes: 0,
				firstContext: null,
				_debugThenableState: ky
			}) : t.dependencies._debugThenableState = ky, J.H = Fy;
			var n = Sy !== null && Sy.next !== null;
			if (xy = 0, My = $ = Cy = Sy = Q = null, Ny = -1, e !== null && (e.flags & 65011712) != (t.flags & 65011712) && console.error("Internal React error: Expected static flag was missing. Please notify the React team."), wy = !1, Oy = 0, ky = null, n) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
			e === null || ib || (e = e.dependencies, e !== null && Gr(e) && (ib = !0)), zv ? (zv = !1, e = !0) : e = !1, e && (t = E(t) || "Unknown", vy.has(t) || yy.has(t) || (vy.add(t), console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")));
		}
		function ma(e, t, n, r) {
			Q = e;
			var i = 0;
			do {
				if (Ty && (ky = null), Oy = 0, Ty = !1, i >= jy) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
				if (i += 1, Py = !1, Cy = Sy = null, e.updateQueue != null) {
					var a = e.updateQueue;
					a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
				}
				Ny = -1, J.H = zy, a = _v(t, n, r);
			} while (Ty);
			return a;
		}
		function ha() {
			var e = J.H, t = e.useState()[0];
			return t = typeof t.then == "function" ? Sa(t) : t, e = e.useState()[0], (Sy === null ? null : Sy.memoizedState) !== e && (Q.flags |= 1024), t;
		}
		function ga() {
			var e = Dy !== 0;
			return Dy = 0, e;
		}
		function _a(e, t, n) {
			t.updateQueue = e.updateQueue, t.flags = (t.mode & Fg) === Y ? t.flags & -2053 : t.flags & -402655237, e.lanes &= ~n;
		}
		function va(e) {
			if (wy) {
				for (e = e.memoizedState; e !== null;) {
					var t = e.queue;
					t !== null && (t.pending = null), e = e.next;
				}
				wy = !1;
			}
			xy = 0, My = Cy = Sy = Q = null, Ny = -1, $ = null, Ty = !1, Oy = Dy = 0, ky = null;
		}
		function ya() {
			var e = {
				memoizedState: null,
				baseState: null,
				baseQueue: null,
				queue: null,
				next: null
			};
			return Cy === null ? Q.memoizedState = Cy = e : Cy = Cy.next = e, Cy;
		}
		function ba() {
			if (Sy === null) {
				var e = Q.alternate;
				e = e === null ? null : e.memoizedState;
			} else e = Sy.next;
			var t = Cy === null ? Q.memoizedState : Cy.next;
			if (t !== null) Cy = t, Sy = e;
			else {
				if (e === null) throw Q.alternate === null ? Error("Update hook called on initial render. This is likely a bug in React. Please file an issue.") : Error("Rendered more hooks than during the previous render.");
				Sy = e, e = {
					memoizedState: Sy.memoizedState,
					baseState: Sy.baseState,
					baseQueue: Sy.baseQueue,
					queue: Sy.queue,
					next: null
				}, Cy === null ? Q.memoizedState = Cy = e : Cy = Cy.next = e;
			}
			return Cy;
		}
		function xa() {
			return {
				lastEffect: null,
				events: null,
				stores: null,
				memoCache: null
			};
		}
		function Sa(e) {
			var t = Oy;
			return Oy += 1, ky === null && (ky = Ci()), e = Ti(ky, e, t), t = Q, (Cy === null ? t.memoizedState : Cy.next) === null && (t = t.alternate, J.H = t !== null && t.memoizedState !== null ? Ry : Iy), e;
		}
		function Ca(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return Sa(e);
				if (e.$$typeof === Af) return qr(e);
			}
			throw Error("An unsupported type was passed to use(): " + String(e));
		}
		function wa(e) {
			var t = null, n = Q.updateQueue;
			if (n !== null && (t = n.memoCache), t == null) {
				var r = Q.alternate;
				r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
					data: r.data.map(function(e) {
						return e.slice();
					}),
					index: 0
				})));
			}
			if (t ??= {
				data: [],
				index: 0
			}, n === null && (n = xa(), Q.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0 || Py) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Lf;
			else n.length !== e && console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.", n.length, e);
			return t.index++, n;
		}
		function Ta(e, t) {
			return typeof t == "function" ? t(e) : t;
		}
		function Ea(e, t, n) {
			var r = ya();
			if (n !== void 0) {
				var i = n(t);
				if (Ey) {
					z(!0);
					try {
						n(t);
					} finally {
						z(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Po.bind(null, Q, e), [r.memoizedState, e];
		}
		function Da(e) {
			return Oa(ba(), Sy, e);
		}
		function Oa(e, t, n) {
			var r = e.queue;
			if (r === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			r.lastRenderedReducer = n;
			var i = e.baseQueue, a = r.pending;
			if (a !== null) {
				if (i !== null) {
					var o = i.next;
					i.next = a.next, a.next = o;
				}
				t.baseQueue !== i && console.error("Internal error: Expected work-in-progress queue to be a clone. This is a bug in React."), t.baseQueue = i = a, r.pending = null;
			}
			if (a = e.baseState, i === null) e.memoizedState = a;
			else {
				t = i.next;
				var s = o = null, c = null, l = t, u = !1;
				do {
					var d = l.lane & -536870913;
					if (d === l.lane ? (xy & d) === d : (Wb & d) === d) {
						var f = l.revertLane;
						if (f === 0) c !== null && (c = c.next = {
							lane: 0,
							revertLane: 0,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}), d === nv && (u = !0);
						else if ((xy & f) === f) {
							l = l.next, f === nv && (u = !0);
							continue;
						} else d = {
							lane: 0,
							revertLane: l.revertLane,
							gesture: null,
							action: l.action,
							hasEagerState: l.hasEagerState,
							eagerState: l.eagerState,
							next: null
						}, c === null ? (s = c = d, o = a) : c = c.next = d, Q.lanes |= f, cx |= f;
						d = l.action, Ey && n(a, d), a = l.hasEagerState ? l.eagerState : n(a, d);
					} else f = {
						lane: d,
						revertLane: l.revertLane,
						gesture: l.gesture,
						action: l.action,
						hasEagerState: l.hasEagerState,
						eagerState: l.eagerState,
						next: null
					}, c === null ? (s = c = f, o = a) : c = c.next = f, Q.lanes |= d, cx |= d;
					l = l.next;
				} while (l !== null && l !== t);
				if (c === null ? o = a : c.next = s, !Lh(a, e.memoizedState) && (ib = !0, u && (n = rv, n !== null))) throw n;
				e.memoizedState = a, e.baseState = o, e.baseQueue = c, r.lastRenderedState = a;
			}
			return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
		}
		function ka(e) {
			var t = ba(), n = t.queue;
			if (n === null) throw Error("Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)");
			n.lastRenderedReducer = e;
			var r = n.dispatch, i = n.pending, a = t.memoizedState;
			if (i !== null) {
				n.pending = null;
				var o = i = i.next;
				do
					a = e(a, o.action), o = o.next;
				while (o !== i);
				Lh(a, t.memoizedState) || (ib = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
			}
			return [a, r];
		}
		function Aa(e, t, n) {
			var r = Q, i = ya();
			if (Xg) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				var a = n();
				gy || a === n() || (console.error("The result of getServerSnapshot should be cached to avoid an infinite loop"), gy = !0);
			} else {
				if (a = t(), gy || (n = t(), Lh(a, n) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), gy = !0)), Hb === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				Wb & 127 || Ma(r, t, a);
			}
			return i.memoizedState = a, n = {
				value: a,
				getSnapshot: t
			}, i.queue = n, ao(Pa.bind(null, r, n, e), [e]), r.flags |= 2048, to(fy | hy, { destroy: void 0 }, Na.bind(null, r, n, a, t), null), a;
		}
		function ja(e, t, n) {
			var r = Q, i = ba(), a = Xg;
			if (a) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				n = n();
			} else if (n = t(), !gy) {
				var o = t();
				Lh(n, o) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), gy = !0);
			}
			if ((o = !Lh((Sy || i).memoizedState, n)) && (i.memoizedState = n, ib = !0), i = i.queue, io(2048, hy, Pa.bind(null, r, i, e), [e]), i.getSnapshot !== t || o || Cy !== null && Cy.memoizedState.tag & fy) {
				if (r.flags |= 2048, to(fy | hy, { destroy: void 0 }, Na.bind(null, r, i, n, t), null), Hb === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				a || xy & 127 || Ma(r, t, n);
			}
			return n;
		}
		function Ma(e, t, n) {
			e.flags |= 16384, e = {
				getSnapshot: t,
				value: n
			}, t = Q.updateQueue, t === null ? (t = xa(), Q.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
		}
		function Na(e, t, n, r) {
			t.value = n, t.getSnapshot = r, Fa(t) && Ia(e);
		}
		function Pa(e, t, n) {
			return n(function() {
				Fa(t) && (Qr(2, "updateSyncExternalStore()", e), Ia(e));
			});
		}
		function Fa(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !Lh(e, n);
			} catch {
				return !0;
			}
		}
		function Ia(e) {
			var t = nr(e, 2);
			t !== null && qc(t, e, 2);
		}
		function La(e) {
			var t = ya();
			if (typeof e == "function") {
				var n = e;
				if (e = n(), Ey) {
					z(!0);
					try {
						n();
					} finally {
						z(!1);
					}
				}
			}
			return t.memoizedState = t.baseState = e, t.queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Ta,
				lastRenderedState: e
			}, t;
		}
		function Ra(e) {
			e = La(e);
			var t = e.queue, n = Fo.bind(null, Q, t);
			return t.dispatch = n, [e.memoizedState, n];
		}
		function za(e) {
			var t = ya();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Lo.bind(null, Q, !0, n), n.dispatch = t, [e, t];
		}
		function Ba(e, t) {
			return Va(ba(), Sy, e, t);
		}
		function Va(e, t, n, r) {
			return e.baseState = n, Oa(e, Sy, typeof r == "function" ? r : Ta);
		}
		function Ha(e, t) {
			var n = ba();
			return Sy === null ? (n.baseState = e, [e, n.queue.dispatch]) : Va(n, Sy, e, t);
		}
		function Ua(e, t, n, r, i) {
			if (Ro(e)) throw Error("Cannot update form state while rendering.");
			if (e = t.action, e !== null) {
				var a = {
					payload: i,
					action: e,
					next: null,
					isTransition: !0,
					status: "pending",
					value: null,
					reason: null,
					listeners: [],
					then: function(e) {
						a.listeners.push(e);
					}
				};
				J.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, Wa(t, a)) : (a.next = n.next, t.pending = n.next = a);
			}
		}
		function Wa(e, t) {
			var n = t.action, r = t.payload, i = e.state;
			if (t.isTransition) {
				var a = J.T, o = {};
				o._updatedFibers = /* @__PURE__ */ new Set(), J.T = o;
				try {
					var s = n(i, r), c = J.S;
					c !== null && c(o, s), Ga(e, t, s);
				} catch (n) {
					qa(e, t, n);
				} finally {
					a !== null && o.types !== null && (a.types !== null && a.types !== o.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), a.types = o.types), J.T = a, a === null && o._updatedFibers && (e = o._updatedFibers.size, o._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
				}
			} else try {
				o = n(i, r), Ga(e, t, o);
			} catch (n) {
				qa(e, t, n);
			}
		}
		function Ga(e, t, n) {
			typeof n == "object" && n && typeof n.then == "function" ? (J.asyncTransitions++, n.then(So, So), n.then(function(n) {
				Ka(e, t, n);
			}, function(n) {
				return qa(e, t, n);
			}), t.isTransition || console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")) : Ka(e, t, n);
		}
		function Ka(e, t, n) {
			t.status = "fulfilled", t.value = n, Ja(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Wa(e, n)));
		}
		function qa(e, t, n) {
			var r = e.pending;
			if (e.pending = null, r !== null) {
				r = r.next;
				do
					t.status = "rejected", t.reason = n, Ja(t), t = t.next;
				while (t !== r);
			}
			e.action = null;
		}
		function Ja(e) {
			e = e.listeners;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
		function Ya(e, t) {
			return t;
		}
		function Xa(e, t) {
			if (Xg) {
				var n = Hb.formState;
				if (n !== null) {
					a: {
						var r = Q;
						if (Xg) {
							if (Yg) {
								b: {
									for (var i = Yg, a = e_; i.nodeType !== 8;) if (!a || (i = dd(i.nextSibling), i === null)) {
										i = null;
										break b;
									}
									a = i.data, i = a === zS || a === BS ? i : null;
								}
								if (i) {
									Yg = dd(i.nextSibling), r = i.data === zS;
									break a;
								}
							}
							jr(r);
						}
						r = !1;
					}
					r && (t = n[0]);
				}
			}
			return n = ya(), n.memoizedState = n.baseState = t, r = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Ya,
				lastRenderedState: t
			}, n.queue = r, n = Fo.bind(null, Q, r), r.dispatch = n, r = La(!1), a = Lo.bind(null, Q, !1, r.queue), r = ya(), i = {
				state: t,
				dispatch: null,
				action: e,
				pending: null
			}, r.queue = i, n = Ua.bind(null, Q, i, a, n), i.dispatch = n, r.memoizedState = e, [
				t,
				n,
				!1
			];
		}
		function Za(e) {
			return Qa(ba(), Sy, e);
		}
		function Qa(e, t, n) {
			if (t = Oa(e, t, Ya)[0], e = Da(Ta)[0], typeof t == "object" && t && typeof t.then == "function") try {
				var r = Sa(t);
			} catch (e) {
				throw e === Pv ? Iv : e;
			}
			else r = t;
			t = ba();
			var i = t.queue, a = i.dispatch;
			return n !== t.memoizedState && (Q.flags |= 2048, to(fy | hy, { destroy: void 0 }, $a.bind(null, i, n), null)), [
				r,
				a,
				e
			];
		}
		function $a(e, t) {
			e.action = t;
		}
		function eo(e) {
			var t = ba(), n = Sy;
			if (n !== null) return Qa(t, n, e);
			ba(), t = t.memoizedState, n = ba();
			var r = n.queue.dispatch;
			return n.memoizedState = e, [
				t,
				r,
				!1
			];
		}
		function to(e, t, n, r) {
			return e = {
				tag: e,
				create: n,
				deps: r,
				inst: t,
				next: null
			}, t = Q.updateQueue, t === null && (t = xa(), Q.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
		}
		function no(e) {
			var t = ya();
			return e = { current: e }, t.memoizedState = e;
		}
		function ro(e, t, n, r) {
			var i = ya();
			Q.flags |= e, i.memoizedState = to(fy | t, { destroy: void 0 }, n, r === void 0 ? null : r);
		}
		function io(e, t, n, r) {
			var i = ba();
			r = r === void 0 ? null : r;
			var a = i.memoizedState.inst;
			Sy !== null && r !== null && da(r, Sy.memoizedState.deps) ? i.memoizedState = to(t, a, n, r) : (Q.flags |= e, i.memoizedState = to(fy | t, a, n, r));
		}
		function ao(e, t) {
			(Q.mode & Fg) === Y ? ro(8390656, hy, e, t) : ro(276826112, hy, e, t);
		}
		function oo(e) {
			Q.flags |= 4;
			var t = Q.updateQueue;
			if (t === null) t = xa(), Q.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}
		function so(e) {
			var t = ya(), n = { impl: e };
			return t.memoizedState = n, function() {
				if ((Vb & Mb) !== jb) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return n.impl.apply(void 0, arguments);
			};
		}
		function G(e) {
			var t = ba().memoizedState;
			return oo({
				ref: t,
				nextImpl: e
			}), function() {
				if ((Vb & Mb) !== jb) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return t.impl.apply(void 0, arguments);
			};
		}
		function co(e, t) {
			var n = 4194308;
			return (Q.mode & Fg) !== Y && (n |= 134217728), ro(n, my, e, t);
		}
		function lo(e, t) {
			if (typeof t == "function") {
				e = e();
				var n = t(e);
				return function() {
					typeof n == "function" ? n() : t(null);
				};
			}
			if (t != null) return t.hasOwnProperty("current") || console.error("Expected useImperativeHandle() first argument to either be a ref callback or React.createRef() object. Instead received: %s.", "an object with keys {" + Object.keys(t).join(", ") + "}"), e = e(), t.current = e, function() {
				t.current = null;
			};
		}
		function uo(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]);
			var r = 4194308;
			(Q.mode & Fg) !== Y && (r |= 134217728), ro(r, my, lo.bind(null, t, e), n);
		}
		function fo(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]), io(4, my, lo.bind(null, t, e), n);
		}
		function po(e, t) {
			return ya().memoizedState = [e, t === void 0 ? null : t], e;
		}
		function mo(e, t) {
			var n = ba();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			return t !== null && da(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
		}
		function ho(e, t) {
			var n = ya();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ey) {
				z(!0);
				try {
					e();
				} finally {
					z(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function go(e, t) {
			var n = ba();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			if (t !== null && da(t, r[1])) return r[0];
			if (r = e(), Ey) {
				z(!0);
				try {
					e();
				} finally {
					z(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		}
		function _o(e, t) {
			return bo(ya(), e, t);
		}
		function vo(e, t) {
			return xo(ba(), Sy.memoizedState, e, t);
		}
		function yo(e, t) {
			var n = ba();
			return Sy === null ? bo(n, e, t) : xo(n, Sy.memoizedState, e, t);
		}
		function bo(e, t, n) {
			return n === void 0 || xy & 1073741824 && !(Wb & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Kc(), Q.lanes |= e, cx |= e, n);
		}
		function xo(e, t, n, r) {
			return Lh(n, t) ? n : iy.current === null ? !(xy & 42) || xy & 1073741824 && !(Wb & 261930) ? (ib = !0, e.memoizedState = n) : (e = Kc(), Q.lanes |= e, cx |= e, t) : (e = bo(e, n, r), Lh(e, t) || (ib = !0), e);
		}
		function So() {
			J.asyncTransitions--;
		}
		function Co(e, t, n, r, i) {
			var a = Vf.p;
			Vf.p = a !== 0 && a < Fp ? a : Fp;
			var o = J.T, s = {};
			s._updatedFibers = /* @__PURE__ */ new Set(), J.T = s, Lo(e, !1, t, n);
			try {
				var c = i(), l = J.S;
				if (l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function") {
					J.asyncTransitions++, c.then(So, So);
					var u = yi(c, r);
					Io(e, t, u, Gc(e));
				} else Io(e, t, r, Gc(e));
			} catch (n) {
				Io(e, t, {
					then: function() {},
					status: "rejected",
					reason: n
				}, Gc(e));
			} finally {
				Vf.p = a, o !== null && s.types !== null && (o.types !== null && o.types !== s.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), o.types = s.types), J.T = o, o === null && s._updatedFibers && (e = s._updatedFibers.size, s._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
			}
		}
		function wo(e, t, n, r) {
			if (e.tag !== 5) throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");
			var i = To(e).queue;
			$r(e), Co(e, i, t, yC, n === null ? u : function() {
				return Eo(e), n(r);
			});
		}
		function To(e) {
			var t = e.memoizedState;
			if (t !== null) return t;
			t = {
				memoizedState: yC,
				baseState: yC,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: Ta,
					lastRenderedState: yC
				},
				next: null
			};
			var n = {};
			return t.next = {
				memoizedState: n,
				baseState: n,
				baseQueue: null,
				queue: {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: Ta,
					lastRenderedState: n
				},
				next: null
			}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
		}
		function Eo(e) {
			J.T === null && console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");
			var t = To(e);
			t.next === null && (t = e.alternate.memoizedState), Io(e, t.next.queue, {}, Gc(e));
		}
		function Do() {
			var e = La(!1);
			return e = Co.bind(null, Q, e.queue, !0, !1), ya().memoizedState = e, [!1, e];
		}
		function Oo() {
			var e = Da(Ta)[0], t = ba().memoizedState;
			return [typeof e == "boolean" ? e : Sa(e), t];
		}
		function ko() {
			var e = ka(Ta)[0], t = ba().memoizedState;
			return [typeof e == "boolean" ? e : Sa(e), t];
		}
		function Ao() {
			return qr(bC);
		}
		function jo() {
			var e = ya(), t = Hb.identifierPrefix;
			if (Xg) {
				var n = qg, r = Kg;
				n = (r & ~(1 << 32 - Op(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Dy++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Ay++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		}
		function Mo() {
			return ya().memoizedState = No.bind(null, Q);
		}
		function No(e, t) {
			for (var n = e.return; n !== null;) {
				switch (n.tag) {
					case 24:
					case 3:
						var r = Gc(n), i = Wi(r), a = Gi(n, i, r);
						a !== null && (Qr(r, "refresh()", e), qc(a, n, r), Ki(a, n, r)), e = H(), t != null && a !== null && console.error("The seed argument is not enabled outside experimental channels."), i.payload = { cache: e };
						return;
				}
				n = n.return;
			}
		}
		function Po(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = Gc(e);
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			Ro(e) ? zo(t, i) : (i = tr(e, t, i, r), i !== null && (Qr(r, "dispatch()", e), qc(i, e, r), Bo(i, t, r)));
		}
		function Fo(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = Gc(e), Io(e, t, n, r) && Qr(r, "setState()", e);
		}
		function Io(e, t, n, r) {
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			if (Ro(e)) zo(t, i);
			else {
				var a = e.alternate;
				if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) {
					var o = J.H;
					J.H = Vy;
					try {
						var s = t.lastRenderedState, c = a(s, n);
						if (i.hasEagerState = !0, i.eagerState = c, Lh(c, s)) return er(e, t, i, 0), Hb === null && $n(), !1;
					} catch {} finally {
						J.H = o;
					}
				}
				if (n = tr(e, t, i, r), n !== null) return qc(n, e, r), Bo(n, t, r), !0;
			}
			return !1;
		}
		function Lo(e, t, n, r) {
			if (J.T === null && nv === 0 && console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."), r = {
				lane: 2,
				revertLane: Yl(),
				gesture: null,
				action: r,
				hasEagerState: !1,
				eagerState: null,
				next: null
			}, Ro(e)) {
				if (t) throw Error("Cannot update optimistic state while rendering.");
				console.error("Cannot call startTransition while rendering.");
			} else t = tr(e, n, r, 2), t !== null && (Qr(2, "setOptimistic()", e), qc(t, e, 2));
		}
		function Ro(e) {
			var t = e.alternate;
			return e === Q || t !== null && t === Q;
		}
		function zo(e, t) {
			Ty = wy = !0;
			var n = e.pending;
			n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
		}
		function Bo(e, t, n) {
			if (n & 4194048) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, Ae(e, n);
			}
		}
		function Vo(e) {
			if (e !== null && typeof e != "function") {
				var t = String(e);
				$y.has(t) || ($y.add(t), console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e));
			}
		}
		function Ho(e, t, n, r) {
			var i = e.memoizedState, a = n(r, i);
			if (e.mode & Pg) {
				z(!0);
				try {
					a = n(r, i);
				} finally {
					z(!1);
				}
			}
			a === void 0 && (t = T(t) || "Component", Yy.has(t) || (Yy.add(t), console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", t))), i = a == null ? i : q({}, i, a), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
		}
		function Uo(e, t, n, r, i, a, o) {
			var s = e.stateNode;
			if (typeof s.shouldComponentUpdate == "function") {
				if (n = s.shouldComponentUpdate(r, a, o), e.mode & Pg) {
					z(!0);
					try {
						n = s.shouldComponentUpdate(r, a, o);
					} finally {
						z(!1);
					}
				}
				return n === void 0 && console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", T(t) || "Component"), n;
			}
			return t.prototype && t.prototype.isPureReactComponent ? !Tn(n, r) || !Tn(i, a) : !0;
		}
		function Wo(e, t, n, r) {
			var i = t.state;
			typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== i && (e = E(e) || "Component", Wy.has(e) || (Wy.add(e), console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", e)), eb.enqueueReplaceState(t, t.state, null));
		}
		function Go(e, t) {
			var n = t;
			if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
			if (e = e.defaultProps) for (var i in n === t && (n = q({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
			return n;
		}
		function Ko(e) {
			ag(e), console.warn("%s\n\n%s\n", tb ? "An error occurred in the <" + tb + "> component." : "An error occurred in one of your React components.", "Consider adding an error boundary to your tree to customize error handling behavior.\nVisit https://react.dev/link/error-boundaries to learn more about error boundaries.");
		}
		function qo(e) {
			var t = tb ? "The above error occurred in the <" + tb + "> component." : "The above error occurred in one of your React components.", n = "React will try to recreate this component tree from scratch using the error boundary you provided, " + ((nb || "Anonymous") + ".");
			if (typeof e == "object" && e && typeof e.environmentName == "string") {
				var r = e.environmentName;
				e = [
					"%o\n\n%s\n\n%s\n",
					e,
					t,
					n
				].slice(0), typeof e[0] == "string" ? e.splice(0, 1, xC + " " + e[0], SC, wC + r + wC, CC) : e.splice(0, 0, xC, SC, wC + r + wC, CC), e.unshift(console), r = TC.apply(console.error, e), r();
			} else console.error("%o\n\n%s\n\n%s\n", e, t, n);
		}
		function Jo(e) {
			ag(e);
		}
		function Yo(e, t) {
			try {
				tb = t.source ? E(t.source) : null, nb = null;
				var n = t.value;
				if (J.actQueue !== null) J.thrownErrors.push(n);
				else {
					var r = e.onUncaughtError;
					r(n, { componentStack: t.stack });
				}
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function Xo(e, t, n) {
			try {
				tb = n.source ? E(n.source) : null, nb = E(t);
				var r = e.onCaughtError;
				r(n.value, {
					componentStack: n.stack,
					errorBoundary: t.tag === 1 ? t.stateNode : null
				});
			} catch (e) {
				setTimeout(function() {
					throw e;
				});
			}
		}
		function Zo(e, t, n) {
			return n = Wi(n), n.tag = $v, n.payload = { element: null }, n.callback = function() {
				L(t.source, Yo, e, t);
			}, n;
		}
		function Qo(e) {
			return e = Wi(e), e.tag = $v, e;
		}
		function $o(e, t, n, r) {
			var i = n.type.getDerivedStateFromError;
			if (typeof i == "function") {
				var a = r.value;
				e.payload = function() {
					return i(a);
				}, e.callback = function() {
					cr(n), L(r.source, Xo, t, n, r);
				};
			}
			var o = n.stateNode;
			o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
				cr(n), L(r.source, Xo, t, n, r), typeof i != "function" && (Cx === null ? Cx = /* @__PURE__ */ new Set([this]) : Cx.add(this)), Tv(this, r), typeof i == "function" || !(n.lanes & 2) && console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", E(n) || "Unknown");
			});
		}
		function es(e, t, n, r, i) {
			if (n.flags |= 32768, Dp && Ll(e, i), typeof r == "object" && r && typeof r.then == "function") {
				if (t = n.alternate, t !== null && Wr(t, n, i, !0), Xg && (Zg = !0), n = oy.current, n !== null) {
					switch (n.tag) {
						case 31:
						case 13: return sy === null ? sl() : n.alternate === null && sx === Pb && (sx = Lb), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Lv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Ol(e, r, i)), !1;
						case 22: return n.flags |= 65536, r === Lv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
							transitions: null,
							markerInstances: null,
							retryQueue: /* @__PURE__ */ new Set([r])
						}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Ol(e, r, i)), !1;
					}
					throw Error("Unexpected Suspense handler tag (" + n.tag + "). This is a bug in React.");
				}
				return Ol(e, r, i), sl(), !1;
			}
			if (Xg) return Zg = !0, t = oy.current, t === null ? (r !== t_ && Lr(br(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.", { cause: r }), n)), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = br(r, n), i = Zo(e.stateNode, r, i), qi(e, i), sx !== Rb && (sx = Ib)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== t_ && Lr(br(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.", { cause: r }), n))), !1;
			var a = br(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", { cause: r }), n);
			if (px === null ? px = [a] : px.push(a), sx !== Rb && (sx = Ib), t === null) return !0;
			r = br(r, n), n = t;
			do {
				switch (n.tag) {
					case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Zo(n.stateNode, r, e), qi(n, e), !1;
					case 1: if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (Cx === null || !Cx.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Qo(i), $o(i, e, n, r), qi(n, i), !1;
				}
				n = n.return;
			} while (n !== null);
			return !1;
		}
		function ts(e, t, n, r) {
			t.child = e === null ? Yv(t, null, n, r) : Jv(t, e.child, n, r);
		}
		function ns(e, t, n, r, i) {
			n = n.render;
			var a = t.ref;
			if ("ref" in r) {
				var o = {};
				for (var s in r) s !== "ref" && (o[s] = r[s]);
			} else o = r;
			return Kr(t), r = fa(e, t, n, o, a, i), s = ga(), e !== null && !ib ? (_a(e, t, i), Es(e, t, i)) : (Xg && s && Cr(t), t.flags |= 1, ts(e, t, r, i), t.child);
		}
		function rs(e, t, n, r, i) {
			if (e === null) {
				var a = n.type;
				return typeof a == "function" && !dr(a) && a.defaultProps === void 0 && n.compare === null ? (n = ar(a), t.tag = 15, t.type = n, gs(t, a), is(e, t, n, r, i)) : (e = mr(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
			}
			if (a = e.child, !Ds(e, i)) {
				var o = a.memoizedProps;
				if (n = n.compare, n = n === null ? Tn : n, n(o, r) && e.ref === t.ref) return Es(e, t, i);
			}
			return t.flags |= 1, e = fr(a, r), e.ref = t.ref, e.return = t, t.child = e;
		}
		function is(e, t, n, r, i) {
			if (e !== null) {
				var a = e.memoizedProps;
				if (Tn(a, r) && e.ref === t.ref && t.type === e.type) {
					if (ib = !1, t.pendingProps = r = a, Ds(e, i)) e.flags & 131072 && (ib = !0);
					else return t.lanes = e.lanes, Es(e, t, i);
				}
			}
			return fs(e, t, n, r, i);
		}
		function as(e, t, n, r) {
			var i = r.children, a = e === null ? null : e.memoizedState;
			if (e === null && t.stateNode === null && (t.stateNode = {
				_visibility: wg,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), r.mode === "hidden") {
				if (t.flags & 128) {
					if (a = a === null ? n : a.baseLanes | n, e !== null) {
						for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
						r = i & ~a;
					} else r = 0, t.child = null;
					return ss(e, t, a, n, r);
				}
				if (n & 536870912) t.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e !== null && xi(t, a === null ? null : a.cachePool), a === null ? ea(t) : $i(t, a), ia(t);
				else return r = t.lanes = 536870912, ss(e, t, a === null ? n : a.baseLanes | n, n, r);
			} else a === null ? (e !== null && xi(t, null), ea(t), aa(t)) : (xi(t, a.cachePool), $i(t, a), aa(t), t.memoizedState = null);
			return ts(e, t, i, n), t.child;
		}
		function os(e, t) {
			return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
				_visibility: wg,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), t.sibling;
		}
		function ss(e, t, n, r, i) {
			var a = bi();
			return a = a === null ? null : {
				parent: d_._currentValue,
				pool: a
			}, t.memoizedState = {
				baseLanes: n,
				cachePool: a
			}, e !== null && xi(t, null), ea(t), ia(t), e !== null && Wr(e, t, r, !0), t.childLanes = i, null;
		}
		function cs(e, t) {
			var n = t.hidden;
			return n !== void 0 && console.error("<Activity> doesn't accept a hidden prop. Use mode=\"hidden\" instead.\n- <Activity %s>\n+ <Activity %s>", !0 === n ? "hidden" : !1 === n ? "hidden={false}" : "hidden={...}", n ? "mode=\"hidden\"" : "mode=\"visible\""), t = xs({
				mode: t.mode,
				children: t.children
			}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
		}
		function ls(e, t, n) {
			return Jv(t, e.child, null, n), e = cs(t, t.pendingProps), e.flags |= 2, oa(t), t.memoizedState = null, e;
		}
		function us(e, t, n) {
			var r = t.pendingProps, i = !!(t.flags & 128);
			if (t.flags &= -129, e === null) {
				if (Xg) {
					if (r.mode === "hidden") return e = cs(t, r), t.lanes = 536870912, os(null, e);
					if (ra(t), (e = Yg) ? (n = sd(e, e_), n = n !== null && n.data === kS ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: Tr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = vr(n), r.return = t, t.child = r, Jg = t, Yg = null)) : n = null, n === null) throw Ar(t, e), jr(t);
					return t.lanes = 536870912, null;
				}
				return cs(t, r);
			}
			var a = e.memoizedState;
			if (a !== null) {
				var o = a.dehydrated;
				if (ra(t), i) {
					if (t.flags & 256) t.flags &= -257, t = ls(e, t, n);
					else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
					else throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
				} else if (kr(), n & 536870912 && ol(t), ib || Wr(e, t, n, !1), i = (n & e.childLanes) !== 0, ib || i) {
					if (r = Hb, r !== null && (o = je(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, nr(e, o), qc(r, e, o), rb;
					sl(), t = ls(e, t, n);
				} else e = a.treeContext, Yg = dd(o.nextSibling), Jg = t, Xg = !0, $g = null, Zg = !1, Qg = null, e_ = !1, e !== null && Er(t, e), t = cs(t, r), t.flags |= 4096;
				return t;
			}
			return a = e.child, r = {
				mode: r.mode,
				children: r.children
			}, n & 536870912 && (n & e.lanes) !== 0 && ol(t), e = fr(a, r), e.ref = t.ref, t.child = e, e.return = t, e;
		}
		function ds(e, t) {
			var n = t.ref;
			if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
			else {
				if (typeof n != "function" && typeof n != "object") throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
				(e === null || e.ref !== n) && (t.flags |= 4194816);
			}
		}
		function fs(e, t, n, r, i) {
			if (n.prototype && typeof n.prototype.render == "function") {
				var a = T(n) || "Unknown";
				ab[a] || (console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", a, a), ab[a] = !0);
			}
			return t.mode & Pg && ov.recordLegacyContextWarning(t, null), e === null && (gs(t, t.type), n.contextTypes && (a = T(n) || "Unknown", sb[a] || (sb[a] = !0, console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)", a)))), Kr(t), n = fa(e, t, n, r, void 0, i), r = ga(), e !== null && !ib ? (_a(e, t, i), Es(e, t, i)) : (Xg && r && Cr(t), t.flags |= 1, ts(e, t, n, i), t.child);
		}
		function ps(e, t, n, r, i, a) {
			return Kr(t), Ny = -1, Py = e !== null && e.type !== t.type, t.updateQueue = null, n = ma(t, r, n, i), pa(e, t), r = ga(), e !== null && !ib ? (_a(e, t, a), Es(e, t, a)) : (Xg && r && Cr(t), t.flags |= 1, ts(e, t, n, a), t.child);
		}
		function ms(e, t, n, r, i) {
			switch (s(t)) {
				case !1:
					var a = t.stateNode, o = new t.type(t.memoizedProps, a.context).state;
					a.updater.enqueueSetState(a, o, null);
					break;
				case !0:
					t.flags |= 128, t.flags |= 65536, a = Error("Simulated error coming from DevTools");
					var c = i & -i;
					if (t.lanes |= c, o = Hb, o === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
					c = Qo(c), $o(c, o, t, br(a, t)), qi(t, c);
			}
			if (Kr(t), t.stateNode === null) {
				if (o = kg, a = n.contextType, "contextType" in n && a !== null && (a === void 0 || a.$$typeof !== Af) && !Qy.has(n) && (Qy.add(n), c = a === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof a == "object" ? a.$$typeof === kf ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(a).join(", ") + "}." : " However, it is set to a " + typeof a + ".", console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", T(n) || "Component", c)), typeof a == "object" && a && (o = qr(a)), a = new n(r, o), t.mode & Pg) {
					z(!0);
					try {
						a = new n(r, o);
					} finally {
						z(!1);
					}
				}
				if (o = t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = eb, t.stateNode = a, a._reactInternals = t, a._reactInternalInstance = Uy, typeof n.getDerivedStateFromProps == "function" && o === null && (o = T(n) || "Component", Gy.has(o) || (Gy.add(o), console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", o, a.state === null ? "null" : "undefined", o))), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function") {
					var l = c = o = null;
					if (typeof a.componentWillMount == "function" && !0 !== a.componentWillMount.__suppressDeprecationWarning ? o = "componentWillMount" : typeof a.UNSAFE_componentWillMount == "function" && (o = "UNSAFE_componentWillMount"), typeof a.componentWillReceiveProps == "function" && !0 !== a.componentWillReceiveProps.__suppressDeprecationWarning ? c = "componentWillReceiveProps" : typeof a.UNSAFE_componentWillReceiveProps == "function" && (c = "UNSAFE_componentWillReceiveProps"), typeof a.componentWillUpdate == "function" && !0 !== a.componentWillUpdate.__suppressDeprecationWarning ? l = "componentWillUpdate" : typeof a.UNSAFE_componentWillUpdate == "function" && (l = "UNSAFE_componentWillUpdate"), o !== null || c !== null || l !== null) {
						a = T(n) || "Component";
						var u = typeof n.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
						qy.has(a) || (qy.add(a), console.error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n%s uses %s but also contains the following legacy lifecycles:%s%s%s\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://react.dev/link/unsafe-component-lifecycles", a, u, o === null ? "" : "\n  " + o, c === null ? "" : "\n  " + c, l === null ? "" : "\n  " + l));
					}
				}
				a = t.stateNode, o = T(n) || "Component", a.render || (n.prototype && typeof n.prototype.render == "function" ? console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", o) : console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", o)), !a.getInitialState || a.getInitialState.isReactClassApproved || a.state || console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", o), a.getDefaultProps && !a.getDefaultProps.isReactClassApproved && console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", o), a.contextType && console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", o), n.childContextTypes && !Zy.has(n) && (Zy.add(n), console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)", o)), n.contextTypes && !Xy.has(n) && (Xy.add(n), console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)", o)), typeof a.componentShouldUpdate == "function" && console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", o), n.prototype && n.prototype.isPureReactComponent && a.shouldComponentUpdate !== void 0 && console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", T(n) || "A pure component"), typeof a.componentDidUnmount == "function" && console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", o), typeof a.componentDidReceiveProps == "function" && console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", o), typeof a.componentWillRecieveProps == "function" && console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", o), typeof a.UNSAFE_componentWillRecieveProps == "function" && console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", o), c = a.props !== r, a.props !== void 0 && c && console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o), a.defaultProps && console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", o, o), typeof a.getSnapshotBeforeUpdate != "function" || typeof a.componentDidUpdate == "function" || Ky.has(n) || (Ky.add(n), console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", T(n))), typeof a.getDerivedStateFromProps == "function" && console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof a.getDerivedStateFromError == "function" && console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof n.getSnapshotBeforeUpdate == "function" && console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", o), (c = a.state) && (typeof c != "object" || Bf(c)) && console.error("%s.state: must be set to an object or null", o), typeof a.getChildContext == "function" && typeof n.childContextTypes != "object" && console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", o), a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Hi(t), o = n.contextType, a.context = typeof o == "object" && o ? qr(o) : kg, a.state === r && (o = T(n) || "Component", Jy.has(o) || (Jy.add(o), console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", o))), t.mode & Pg && ov.recordLegacyContextWarning(t, a), ov.recordUnsafeLifecycleWarnings(t, a), a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Ho(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && (console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", E(t) || "Component"), eb.enqueueReplaceState(a, a.state, null)), Yi(t, r, a, i), Ji(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Fg) !== Y && (t.flags |= 134217728), a = !0;
			} else if (e === null) {
				a = t.stateNode;
				var d = t.memoizedProps;
				c = Go(n, d), a.props = c;
				var f = a.context;
				l = n.contextType, o = kg, typeof l == "object" && l && (o = qr(l)), u = n.getDerivedStateFromProps, l = typeof u == "function" || typeof a.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, l || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d || f !== o) && Wo(t, a, r, o), ey = !1;
				var p = t.memoizedState;
				a.state = p, Yi(t, r, a, i), Ji(), f = t.memoizedState, d || p !== f || ey ? (typeof u == "function" && (Ho(t, n, u, r), f = t.memoizedState), (c = ey || Uo(t, n, c, r, p, f, o)) ? (l || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Fg) !== Y && (t.flags |= 134217728)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Fg) !== Y && (t.flags |= 134217728), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = o, a = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Fg) !== Y && (t.flags |= 134217728), a = !1);
			} else {
				a = t.stateNode, Ui(e, t), o = t.memoizedProps, l = Go(n, o), a.props = l, u = t.pendingProps, p = a.context, f = n.contextType, c = kg, typeof f == "object" && f && (c = qr(f)), d = n.getDerivedStateFromProps, (f = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== u || p !== c) && Wo(t, a, r, c), ey = !1, p = t.memoizedState, a.state = p, Yi(t, r, a, i), Ji();
				var m = t.memoizedState;
				o !== u || p !== m || ey || e !== null && e.dependencies !== null && Gr(e.dependencies) ? (typeof d == "function" && (Ho(t, n, d, r), m = t.memoizedState), (l = ey || Uo(t, n, l, r, p, m, c) || e !== null && e.dependencies !== null && Gr(e.dependencies)) ? (f || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, m, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, m, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = c, a = l) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), a = !1);
			}
			if (c = a, ds(e, t), o = !!(t.flags & 128), c || o) {
				if (c = t.stateNode, me(t), o && typeof n.getDerivedStateFromError != "function") n = null, b_ = -1;
				else if (n = yv(c), t.mode & Pg) {
					z(!0);
					try {
						yv(c);
					} finally {
						z(!1);
					}
				}
				t.flags |= 1, e !== null && o ? (t.child = Jv(t, e.child, null, i), t.child = Jv(t, null, n, i)) : ts(e, t, n, i), t.memoizedState = c.state, e = t.child;
			} else e = Es(e, t, i);
			return i = t.stateNode, a && i.props !== r && (lb || console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", E(t) || "a component"), lb = !0), e;
		}
		function hs(e, t, n, r) {
			return Fr(), t.flags |= 256, ts(e, t, n, r), t.child;
		}
		function gs(e, t) {
			t && t.childContextTypes && console.error("childContextTypes cannot be defined on a function component.\n  %s.childContextTypes = ...", t.displayName || t.name || "Component"), typeof t.getDerivedStateFromProps == "function" && (e = T(t) || "Unknown", cb[e] || (console.error("%s: Function components do not support getDerivedStateFromProps.", e), cb[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = T(t) || "Unknown", ob[t] || (console.error("%s: Function components do not support contextType.", t), ob[t] = !0));
		}
		function _s(e) {
			return {
				baseLanes: e,
				cachePool: Si()
			};
		}
		function vs(e, t, n) {
			return e = e === null ? 0 : e.childLanes & ~n, t && (e |= dx), e;
		}
		function ys(e, t, n) {
			var r, i = t.pendingProps;
			o(t) && (t.flags |= 128);
			var a = !1, s = !!(t.flags & 128);
			if ((r = s) || (r = e !== null && e.memoizedState === null ? !1 : (uy.current & ly) !== 0), r && (a = !0, t.flags &= -129), r = !!(t.flags & 32), t.flags &= -33, e === null) {
				if (Xg) {
					if (a ? na(t) : aa(t), (e = Yg) ? (n = sd(e, e_), n = n !== null && n.data !== kS ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: Tr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = vr(n), r.return = t, t.child = r, Jg = t, Yg = null)) : n = null, n === null) throw Ar(t, e), jr(t);
					return ld(n) ? t.lanes = 32 : t.lanes = 536870912, null;
				}
				var c = i.children;
				if (i = i.fallback, a) {
					aa(t);
					var l = t.mode;
					return c = xs({
						mode: "hidden",
						children: c
					}, l), i = gr(i, l, n, null), c.return = t, i.return = t, c.sibling = i, t.child = c, i = t.child, i.memoizedState = _s(n), i.childLanes = vs(e, r, n), t.memoizedState = fb, os(null, i);
				}
				return na(t), bs(t, c);
			}
			var u = e.memoizedState;
			if (u !== null) {
				var d = u.dehydrated;
				if (d !== null) {
					if (s) t.flags & 256 ? (na(t), t.flags &= -257, t = Ss(e, t, n)) : t.memoizedState === null ? (aa(t), c = i.fallback, l = t.mode, i = xs({
						mode: "visible",
						children: i.children
					}, l), c = gr(c, l, n, null), c.flags |= 2, i.return = t, c.return = t, i.sibling = c, t.child = i, Jv(t, e.child, null, n), i = t.child, i.memoizedState = _s(n), i.childLanes = vs(e, r, n), t.memoizedState = fb, t = os(null, i)) : (aa(t), t.child = e.child, t.flags |= 128, t = null);
					else if (na(t), kr(), n & 536870912 && ol(t), ld(d)) {
						if (r = d.nextSibling && d.nextSibling.dataset, r) {
							c = r.dgst;
							var f = r.msg;
							l = r.stck;
							var p = r.cstck;
						}
						a = f, r = c, i = l, d = p, c = a, l = d, c = Error(c || "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."), c.stack = i || "", c.digest = r, r = l === void 0 ? null : l, i = {
							value: c,
							source: null,
							stack: r
						}, typeof r == "string" && Rg.set(c, i), Lr(i), t = Ss(e, t, n);
					} else if (ib || Wr(e, t, n, !1), r = (n & e.childLanes) !== 0, ib || r) {
						if (r = Hb, r !== null && (i = je(r, n), i !== 0 && i !== u.retryLane)) throw u.retryLane = i, nr(e, i), qc(r, e, i), rb;
						cd(d) || sl(), t = Ss(e, t, n);
					} else cd(d) ? (t.flags |= 192, t.child = e.child, t = null) : (e = u.treeContext, Yg = dd(d.nextSibling), Jg = t, Xg = !0, $g = null, Zg = !1, Qg = null, e_ = !1, e !== null && Er(t, e), t = bs(t, i.children), t.flags |= 4096);
					return t;
				}
			}
			return a ? (aa(t), c = i.fallback, l = t.mode, p = e.child, d = p.sibling, i = fr(p, {
				mode: "hidden",
				children: i.children
			}), i.subtreeFlags = p.subtreeFlags & 65011712, d === null ? (c = gr(c, l, n, null), c.flags |= 2) : c = fr(d, c), c.return = t, i.return = t, i.sibling = c, t.child = i, os(null, i), i = t.child, c = e.child.memoizedState, c === null ? c = _s(n) : (l = c.cachePool, l === null ? l = Si() : (p = d_._currentValue, l = l.parent === p ? l : {
				parent: p,
				pool: p
			}), c = {
				baseLanes: c.baseLanes | n,
				cachePool: l
			}), i.memoizedState = c, i.childLanes = vs(e, r, n), t.memoizedState = fb, os(e.child, i)) : (u !== null && (n & 62914560) === n && (n & e.lanes) !== 0 && ol(t), na(t), n = e.child, e = n.sibling, n = fr(n, {
				mode: "visible",
				children: i.children
			}), n.return = t, n.sibling = null, e !== null && (r = t.deletions, r === null ? (t.deletions = [e], t.flags |= 16) : r.push(e)), t.child = n, t.memoizedState = null, n);
		}
		function bs(e, t) {
			return t = xs({
				mode: "visible",
				children: t
			}, e.mode), t.return = e, e.child = t;
		}
		function xs(e, t) {
			return e = h(22, e, null, t), e.lanes = 0, e;
		}
		function Ss(e, t, n) {
			return Jv(t, e.child, null, n), e = bs(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
		}
		function Cs(e, t, n) {
			e.lanes |= t;
			var r = e.alternate;
			r !== null && (r.lanes |= t), Hr(e.return, t, n);
		}
		function ws(e, t, n, r, i, a) {
			var o = e.memoizedState;
			o === null ? e.memoizedState = {
				isBackwards: t,
				rendering: null,
				renderingStartTime: 0,
				last: r,
				tail: n,
				tailMode: i,
				treeForkCount: a
			} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
		}
		function Ts(e, t, n) {
			var r = t.pendingProps, i = r.revealOrder, a = r.tail, o = r.children, s = uy.current;
			if ((r = (s & ly) !== 0) ? (s = s & cy | ly, t.flags |= 128) : s &= cy, O(uy, s, t), s = i ?? "null", i !== "forwards" && i !== "unstable_legacy-backwards" && i !== "together" && i !== "independent" && !ub[s]) {
				if (ub[s] = !0, i == null) console.error("The default for the <SuspenseList revealOrder=\"...\"> prop is changing. To be future compatible you must explictly specify either \"independent\" (the current default), \"together\", \"forwards\" or \"legacy_unstable-backwards\".");
				else if (i === "backwards") console.error("The rendering order of <SuspenseList revealOrder=\"backwards\"> is changing. To be future compatible you must specify revealOrder=\"legacy_unstable-backwards\" instead.");
				else if (typeof i == "string") switch (i.toLowerCase()) {
					case "together":
					case "forwards":
					case "backwards":
					case "independent":
						console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. Use lowercase \"%s\" instead.", i, i.toLowerCase());
						break;
					case "forward":
					case "backward":
						console.error("\"%s\" is not a valid value for revealOrder on <SuspenseList />. React uses the -s suffix in the spelling. Use \"%ss\" instead.", i, i.toLowerCase());
						break;
					default: console.error("\"%s\" is not a supported revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
				}
				else console.error("%s is not a supported value for revealOrder on <SuspenseList />. Did you mean \"independent\", \"together\", \"forwards\" or \"backwards\"?", i);
			}
			s = a ?? "null", db[s] || (a == null ? (i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && (db[s] = !0, console.error("The default for the <SuspenseList tail=\"...\"> prop is changing. To be future compatible you must explictly specify either \"visible\" (the current default), \"collapsed\" or \"hidden\".")) : a !== "visible" && a !== "collapsed" && a !== "hidden" ? (db[s] = !0, console.error("\"%s\" is not a supported value for tail on <SuspenseList />. Did you mean \"visible\", \"collapsed\" or \"hidden\"?", a)) : i !== "forwards" && i !== "backwards" && i !== "unstable_legacy-backwards" && (db[s] = !0, console.error("<SuspenseList tail=\"%s\" /> is only valid if revealOrder is \"forwards\" or \"backwards\". Did you mean to specify revealOrder=\"forwards\"?", a)));
			a: if ((i === "forwards" || i === "backwards" || i === "unstable_legacy-backwards") && o != null && !1 !== o) {
				if (Bf(o)) {
					for (s = 0; s < o.length; s++) if (!Vi(o[s], s)) break a;
				} else if (s = ne(o), typeof s == "function") {
					if (s = s.call(o)) for (var c = s.next(), l = 0; !c.done; c = s.next()) {
						if (!Vi(c.value, l)) break a;
						l++;
					}
				} else console.error("A single row was passed to a <SuspenseList revealOrder=\"%s\" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?", i);
			}
			if (ts(e, t, o, n), Xg ? (Dr(), o = Hg) : o = 0, !r && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && Cs(e, n, t);
				else if (e.tag === 19) Cs(e, n, t);
				else if (e.child !== null) {
					e.child.return = e, e = e.child;
					continue;
				}
				if (e === t) break a;
				for (; e.sibling === null;) {
					if (e.return === null || e.return === t) break a;
					e = e.return;
				}
				e.sibling.return = e.return, e = e.sibling;
			}
			switch (i) {
				case "forwards":
					for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && sa(e) === null && (i = n), n = n.sibling;
					n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ws(t, !1, i, n, a, o);
					break;
				case "backwards":
				case "unstable_legacy-backwards":
					for (n = null, i = t.child, t.child = null; i !== null;) {
						if (e = i.alternate, e !== null && sa(e) === null) {
							t.child = i;
							break;
						}
						e = i.sibling, i.sibling = n, n = i, i = e;
					}
					ws(t, !0, n, null, a, o);
					break;
				case "together":
					ws(t, !1, null, null, void 0, o);
					break;
				default: t.memoizedState = null;
			}
			return t.child;
		}
		function Es(e, t, n) {
			if (e !== null && (t.dependencies = e.dependencies), b_ = -1, cx |= t.lanes, (n & t.childLanes) === 0) {
				if (e !== null) {
					if (Wr(e, t, n, !1), (n & t.childLanes) === 0) return null;
				} else return null;
			}
			if (e !== null && t.child !== e.child) throw Error("Resuming work not yet implemented.");
			if (t.child !== null) {
				for (e = t.child, n = fr(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = fr(e, e.pendingProps), n.return = t;
				n.sibling = null;
			}
			return t.child;
		}
		function Ds(e, t) {
			return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Gr(e)));
		}
		function Os(e, t, n) {
			switch (t.tag) {
				case 3:
					ae(t, t.stateNode.containerInfo), Br(t, d_, e.memoizedState.cache), Fr();
					break;
				case 27:
				case 5:
					M(t);
					break;
				case 4:
					ae(t, t.stateNode.containerInfo);
					break;
				case 10:
					Br(t, t.type, t.memoizedProps.value);
					break;
				case 12:
					(n & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
					var r = t.stateNode;
					r.effectDuration = -0, r.passiveEffectDuration = -0;
					break;
				case 31:
					if (t.memoizedState !== null) return t.flags |= 128, ra(t), null;
					break;
				case 13:
					if (r = t.memoizedState, r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (na(t), e = Es(e, t, n), e === null ? null : e.sibling) : ys(e, t, n) : (na(t), t.flags |= 128, null);
					na(t);
					break;
				case 19:
					var i = !!(e.flags & 128);
					if (r = (n & t.childLanes) !== 0, r ||= (Wr(e, t, n, !1), (n & t.childLanes) !== 0), i) {
						if (r) return Ts(e, t, n);
						t.flags |= 128;
					}
					if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), O(uy, uy.current, t), r) break;
					return null;
				case 22: return t.lanes = 0, as(e, t, n, t.pendingProps);
				case 24: Br(t, d_, e.memoizedState.cache);
			}
			return Es(e, t, n);
		}
		function ks(e, t, n) {
			if (t._debugNeedsRemount && e !== null) {
				n = mr(t.type, t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes), n._debugStack = t._debugStack, n._debugTask = t._debugTask;
				var r = t.return;
				if (r === null) throw Error("Cannot swap the root fiber.");
				if (e.alternate = null, t.alternate = null, n.index = t.index, n.sibling = t.sibling, n.return = t.return, n.ref = t.ref, n._debugInfo = t._debugInfo, t === r.child) r.child = n;
				else {
					var i = r.child;
					if (i === null) throw Error("Expected parent to have a child.");
					for (; i.sibling !== t;) if (i = i.sibling, i === null) throw Error("Expected to find the previous sibling.");
					i.sibling = n;
				}
				return t = r.deletions, t === null ? (r.deletions = [e], r.flags |= 16) : t.push(e), n.flags |= 2, n;
			}
			if (e !== null) {
				if (e.memoizedProps !== t.pendingProps || t.type !== e.type) ib = !0;
				else {
					if (!Ds(e, n) && !(t.flags & 128)) return ib = !1, Os(e, t, n);
					ib = !!(e.flags & 131072);
				}
			} else ib = !1, (r = Xg) && (Dr(), r = !!(t.flags & 1048576)), r && (r = t.index, Dr(), Sr(t, Hg, r));
			switch (t.lanes = 0, t.tag) {
				case 16:
					a: if (r = t.pendingProps, e = Ei(t.elementType), t.type = e, typeof e == "function") dr(e) ? (r = Go(e, r), t.tag = 1, t.type = e = ar(e), t = ms(null, t, e, r, n)) : (t.tag = 0, gs(t, e), t.type = e = ar(e), t = fs(null, t, e, r, n));
					else {
						if (e != null) {
							if (i = e.$$typeof, i === jf) {
								t.tag = 11, t.type = e = or(e), t = ns(null, t, e, r, n);
								break a;
							}
							if (i === Pf) {
								t.tag = 14, t = rs(null, t, e, r, n);
								break a;
							}
						}
						throw t = "", typeof e == "object" && e && e.$$typeof === Ff && (t = " Did you wrap a component in React.lazy() more than once?"), n = T(e) || e, Error("Element type is invalid. Received a promise that resolves to: " + n + ". Lazy element type must resolve to a class or function." + t);
					}
					return t;
				case 0: return fs(e, t, t.type, t.pendingProps, n);
				case 1: return r = t.type, i = Go(r, t.pendingProps), ms(e, t, r, i, n);
				case 3:
					a: {
						if (ae(t, t.stateNode.containerInfo), e === null) throw Error("Should have a current fiber. This is a bug in React.");
						r = t.pendingProps;
						var a = t.memoizedState;
						i = a.element, Ui(e, t), Yi(t, r, null, n);
						var o = t.memoizedState;
						if (r = o.cache, Br(t, d_, r), r !== a.cache && Ur(t, [d_], n, !0), Ji(), r = o.element, a.isDehydrated) {
							if (a = {
								element: r,
								isDehydrated: !1,
								cache: o.cache
							}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
								t = hs(e, t, r, n);
								break a;
							}
							if (r !== i) {
								i = br(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t), Lr(i), t = hs(e, t, r, n);
								break a;
							}
							switch (e = t.stateNode.containerInfo, e.nodeType) {
								case 9:
									e = e.body;
									break;
								default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
							}
							for (Yg = dd(e.firstChild), Jg = t, Xg = !0, $g = null, Zg = !1, Qg = null, e_ = !0, n = Yv(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
						} else {
							if (Fr(), r === i) {
								t = Es(e, t, n);
								break a;
							}
							ts(e, t, r, n);
						}
						t = t.child;
					}
					return t;
				case 26: return ds(e, t), e === null ? (n = wd(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Xg || (n = t.type, e = t.pendingProps, r = k(Jf.current), r = Nu(r).createElement(n), r[zp] = t, r[Bp] = e, yu(r, n, e), Ue(r), t.stateNode = r) : t.memoizedState = wd(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
				case 27: return M(t), e === null && Xg && (r = k(Jf.current), i = j(), r = t.stateNode = yd(t.type, t.pendingProps, r, i, !1), Zg || (i = ku(r, t.type, t.pendingProps, i), i !== null && (Or(t, 0).serverProps = i)), Jg = t, e_ = !0, i = Yg, qu(t.type) ? (nC = i, Yg = dd(r.firstChild)) : Yg = i), ts(e, t, t.pendingProps.children, n), ds(e, t), e === null && (t.flags |= 4194304), t.child;
				case 5: return e === null && Xg && (a = j(), r = It(t.type, a.ancestorInfo), i = Yg, (o = !i) || (o = ad(i, t.type, t.pendingProps, e_), o === null ? a = !1 : (t.stateNode = o, Zg || (a = ku(o, t.type, t.pendingProps, a), a !== null && (Or(t, 0).serverProps = a)), Jg = t, Yg = dd(o.firstChild), e_ = !1, a = !0), o = !a), o && (r && Ar(t, i), jr(t))), M(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, Iu(i, a) ? r = null : o !== null && Iu(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = fa(e, t, ha, null, null, n), bC._currentValue = i), ds(e, t), ts(e, t, r, n), t.child;
				case 6: return e === null && Xg && (n = t.pendingProps, e = j(), r = e.ancestorInfo.current, n = r == null || Lt(n, r.tag, e.ancestorInfo.implicitRootScope), e = Yg, (r = !e) || (r = od(e, t.pendingProps, e_), r === null ? r = !1 : (t.stateNode = r, Jg = t, Yg = null, r = !0), r = !r), r && (n && Ar(t, e), jr(t))), null;
				case 13: return ys(e, t, n);
				case 4: return ae(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Jv(t, null, r, n) : ts(e, t, r, n), t.child;
				case 11: return ns(e, t, t.type, t.pendingProps, n);
				case 7: return ts(e, t, t.pendingProps, n), t.child;
				case 8: return ts(e, t, t.pendingProps.children, n), t.child;
				case 12: return t.flags |= 4, t.flags |= 2048, r = t.stateNode, r.effectDuration = -0, r.passiveEffectDuration = -0, ts(e, t, t.pendingProps.children, n), t.child;
				case 10: return r = t.type, i = t.pendingProps, a = i.value, "value" in i || pb || (pb = !0, console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")), Br(t, r, a), ts(e, t, i.children, n), t.child;
				case 9: return i = t.type._context, r = t.pendingProps.children, typeof r != "function" && console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), Kr(t), i = qr(i), r = _v(r, i, void 0), t.flags |= 1, ts(e, t, r, n), t.child;
				case 14: return rs(e, t, t.type, t.pendingProps, n);
				case 15: return is(e, t, t.type, t.pendingProps, n);
				case 19: return Ts(e, t, n);
				case 31: return us(e, t, n);
				case 22: return as(e, t, n, t.pendingProps);
				case 24: return Kr(t), r = qr(d_), e === null ? (i = bi(), i === null && (i = Hb, a = H(), i.pooledCache = a, Xr(a), a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
					parent: r,
					cache: i
				}, Hi(t), Br(t, d_, i)) : ((e.lanes & n) !== 0 && (Ui(e, t), Yi(t, null, null, n), Ji()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, Br(t, d_, r), r !== i.cache && Ur(t, [d_], n, !0)) : (i = {
					parent: r,
					cache: r
				}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Br(t, d_, r))), ts(e, t, t.pendingProps.children, n), t.child;
				case 29: throw t.pendingProps;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function As(e) {
			e.flags |= 4;
		}
		function js(e, t, n, r, i) {
			if ((t = (e.mode & Ig) !== Y) && (t = !1), t) {
				if (e.flags |= 16777216, (i & 335544128) === i) {
					if (e.stateNode.complete) e.flags |= 8192;
					else if (rl()) e.flags |= 8192;
					else throw Rv = Lv, Fv;
				}
			} else e.flags &= -16777217;
		}
		function Ms(e, t) {
			if (t.type !== "stylesheet" || (t.state.loading & sC) !== rC) e.flags &= -16777217;
			else if (e.flags |= 16777216, !Rd(t)) {
				if (rl()) e.flags |= 8192;
				else throw Rv = Lv, Fv;
			}
		}
		function Ns(e, t) {
			t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Te(), e.lanes |= t, fx |= t);
		}
		function Ps(e, t) {
			if (!Xg) switch (e.tailMode) {
				case "hidden":
					t = e.tail;
					for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
					n === null ? e.tail = null : n.sibling = null;
					break;
				case "collapsed":
					n = e.tail;
					for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
					r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
			}
		}
		function Fs(e) {
			var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
			if (t) {
				if ((e.mode & Ng) !== Y) {
					for (var i = e.selfBaseDuration, a = e.child; a !== null;) n |= a.lanes | a.childLanes, r |= a.subtreeFlags & 65011712, r |= a.flags & 65011712, i += a.treeBaseDuration, a = a.sibling;
					e.treeBaseDuration = i;
				} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
			} else if ((e.mode & Ng) !== Y) {
				i = e.actualDuration, a = e.selfBaseDuration;
				for (var o = e.child; o !== null;) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, i += o.actualDuration, a += o.treeBaseDuration, o = o.sibling;
				e.actualDuration = i, e.treeBaseDuration = a;
			} else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
			return e.subtreeFlags |= r, e.childLanes = n, t;
		}
		function Is(e, t, n) {
			var r = t.pendingProps;
			switch (wr(t), t.tag) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14: return Fs(t), null;
				case 1: return Fs(t), null;
				case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Vr(d_, t), A(t), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Pr(t) ? (Rr(), As(t)) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ir())), Fs(t), null;
				case 26:
					var i = t.type, a = t.memoizedState;
					return e === null ? (As(t), a === null ? (Fs(t), js(t, i, null, r, n)) : (Fs(t), Ms(t, a))) : a ? a === e.memoizedState ? (Fs(t), t.flags &= -16777217) : (As(t), Fs(t), Ms(t, a)) : (e = e.memoizedProps, e !== r && As(t), Fs(t), js(t, i, e, r, n)), null;
				case 27:
					if (oe(t), n = k(Jf.current), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && As(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return Fs(t), null;
						}
						e = j(), Pr(t) ? Mr(t, e) : (e = yd(i, r, n, e, !0), t.stateNode = e, As(t));
					}
					return Fs(t), null;
				case 5:
					if (oe(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && As(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return Fs(t), null;
						}
						var o = j();
						if (Pr(t)) Mr(t, o);
						else {
							switch (a = k(Jf.current), It(i, o.ancestorInfo), o = o.context, a = Nu(a), o) {
								case WS:
									a = a.createElementNS(km, i);
									break;
								case GS:
									a = a.createElementNS(Om, i);
									break;
								default: switch (i) {
									case "svg":
										a = a.createElementNS(km, i);
										break;
									case "math":
										a = a.createElementNS(Om, i);
										break;
									case "script":
										a = a.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
										break;
									case "select":
										a = typeof r.is == "string" ? a.createElement("select", { is: r.is }) : a.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
										break;
									default: a = typeof r.is == "string" ? a.createElement(i, { is: r.is }) : a.createElement(i), i.indexOf("-") === -1 && (i !== i.toLowerCase() && console.error("<%s /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.", i), Object.prototype.toString.call(a) !== "[object HTMLUnknownElement]" || up.call(JS, i) || (JS[i] = !0, console.error("The tag <%s> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.", i)));
								}
							}
							a[zp] = t, a[Bp] = r;
							a: for (o = t.child; o !== null;) {
								if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
								else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
									o.child.return = o, o = o.child;
									continue;
								}
								if (o === t) break a;
								for (; o.sibling === null;) {
									if (o.return === null || o.return === t) break a;
									o = o.return;
								}
								o.sibling.return = o.return, o = o.sibling;
							}
							t.stateNode = a;
							a: switch (yu(a, i, r), i) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									r = !!r.autoFocus;
									break a;
								case "img":
									r = !0;
									break a;
								default: r = !1;
							}
							r && As(t);
						}
					}
					return Fs(t), js(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
				case 6:
					if (e && t.stateNode != null) e.memoizedProps !== r && As(t);
					else {
						if (typeof r != "string" && t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
						if (e = k(Jf.current), n = j(), Pr(t)) {
							if (e = t.stateNode, n = t.memoizedProps, i = !Zg, r = null, a = Jg, a !== null) switch (a.tag) {
								case 3:
									i && (i = pd(e, n, r), i !== null && (Or(t, 0).serverProps = i));
									break;
								case 27:
								case 5: r = a.memoizedProps, i && (i = pd(e, n, r), i !== null && (Or(t, 0).serverProps = i));
							}
							e[zp] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || gu(e.nodeValue, n)), e || jr(t, !0);
						} else i = n.ancestorInfo.current, i != null && Lt(r, i.tag, n.ancestorInfo.implicitRootScope), e = Nu(e).createTextNode(r), e[zp] = t, t.stateNode = e;
					}
					return Fs(t), null;
				case 31:
					if (n = t.memoizedState, e === null || e.memoizedState !== null) {
						if (r = Pr(t), n !== null) {
							if (e === null) {
								if (!r) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");
								e[zp] = t, Fs(t), (t.mode & Ng) !== Y && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							} else Rr(), Fr(), !(t.flags & 128) && (n = t.memoizedState = null), t.flags |= 4, Fs(t), (t.mode & Ng) !== Y && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							e = !1;
						} else n = Ir(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
						if (!e) return t.flags & 256 ? (oa(t), t) : (oa(t), null);
						if (t.flags & 128) throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
					}
					return Fs(t), null;
				case 13:
					if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
						if (i = r, a = Pr(t), i !== null && i.dehydrated !== null) {
							if (e === null) {
								if (!a) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
								a[zp] = t, Fs(t), (t.mode & Ng) !== Y && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							} else Rr(), Fr(), !(t.flags & 128) && (i = t.memoizedState = null), t.flags |= 4, Fs(t), (t.mode & Ng) !== Y && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							i = !1;
						} else i = Ir(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
						if (!i) return t.flags & 256 ? (oa(t), t) : (oa(t), null);
					}
					return oa(t), t.flags & 128 ? (t.lanes = n, (t.mode & Ng) !== Y && gi(t), t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ns(t, t.updateQueue), Fs(t), (t.mode & Ng) !== Y && n && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration)), null);
				case 4: return A(t), e === null && ru(t.stateNode.containerInfo), Fs(t), null;
				case 10: return Vr(t.type, t), Fs(t), null;
				case 19:
					if (ie(uy, t), r = t.memoizedState, r === null) return Fs(t), null;
					if (i = !!(t.flags & 128), a = r.rendering, a === null) {
						if (i) Ps(r, !1);
						else {
							if (sx !== Pb || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
								if (a = sa(e), a !== null) {
									for (t.flags |= 128, Ps(r, !1), e = a.updateQueue, t.updateQueue = e, Ns(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) pr(n, e), n = n.sibling;
									return O(uy, uy.current & cy | ly, t), Xg && xr(t, r.treeForkCount), t.child;
								}
								e = e.sibling;
							}
							r.tail !== null && hp() > yx && (t.flags |= 128, i = !0, Ps(r, !1), t.lanes = 4194304);
						}
					} else {
						if (!i) {
							if (e = sa(a), e !== null) {
								if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Ns(t, e), Ps(r, !0), r.tail === null && r.tailMode === "hidden" && !a.alternate && !Xg) return Fs(t), null;
							} else 2 * hp() - r.renderingStartTime > yx && n !== 536870912 && (t.flags |= 128, i = !0, Ps(r, !1), t.lanes = 4194304);
						}
						r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
					}
					return r.tail === null ? (Fs(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = hp(), e.sibling = null, n = uy.current, n = i ? n & cy | ly : n & cy, O(uy, n, t), Xg && xr(t, r.treeForkCount), e);
				case 22:
				case 23: return oa(t), ta(t), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Fs(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fs(t), n = t.updateQueue, n !== null && Ns(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && ie(av, t), null;
				case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Vr(d_, t), Fs(t), null;
				case 25: return null;
				case 30: return null;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function Ls(e, t) {
			switch (wr(t), t.tag) {
				case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Ng) !== Y && gi(t), t) : null;
				case 3: return Vr(d_, t), A(t), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
				case 26:
				case 27:
				case 5: return oe(t), null;
				case 31:
					if (t.memoizedState !== null) {
						if (oa(t), t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						Fr();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Ng) !== Y && gi(t), t) : null;
				case 13:
					if (oa(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
						if (t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						Fr();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Ng) !== Y && gi(t), t) : null;
				case 19: return ie(uy, t), null;
				case 4: return A(t), null;
				case 10: return Vr(t.type, t), null;
				case 22:
				case 23: return oa(t), ta(t), e !== null && ie(av, t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Ng) !== Y && gi(t), t) : null;
				case 24: return Vr(d_, t), null;
				case 25: return null;
				default: return null;
			}
		}
		function Rs(e, t) {
			switch (wr(t), t.tag) {
				case 3:
					Vr(d_, t), A(t);
					break;
				case 26:
				case 27:
				case 5:
					oe(t);
					break;
				case 4:
					A(t);
					break;
				case 31:
					t.memoizedState !== null && oa(t);
					break;
				case 13:
					oa(t);
					break;
				case 19:
					ie(uy, t);
					break;
				case 10:
					Vr(t.type, t);
					break;
				case 22:
				case 23:
					oa(t), ta(t), e !== null && ie(av, t);
					break;
				case 24: Vr(d_, t);
			}
		}
		function zs(e) {
			return (e.mode & Ng) !== Y;
		}
		function Bs(e, t) {
			zs(e) ? (hi(), Hs(t, e), pi()) : Hs(t, e);
		}
		function Vs(e, t, n) {
			zs(e) ? (hi(), Us(n, e, t), pi()) : Us(n, e, t);
		}
		function Hs(e, t) {
			try {
				var n = t.updateQueue, r = n === null ? null : n.lastEffect;
				if (r !== null) {
					var i = r.next;
					n = i;
					do {
						if ((n.tag & e) === e && (r = void 0, (e & py) !== dy && ($x = !0), r = L(t, kv, n), (e & py) !== dy && ($x = !1), r !== void 0 && typeof r != "function")) {
							var a = void 0;
							a = (n.tag & my) === 0 ? (n.tag & py) === 0 ? "useEffect" : "useInsertionEffect" : "useLayoutEffect";
							var o = void 0;
							o = r === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof r.then == "function" ? "\n\nIt looks like you wrote " + a + "(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:\n\n" + a + "(() => {\n  async function fetchData() {\n    // You can await here\n    const response = await MyAPI.getData(someId);\n    // ...\n  }\n  fetchData();\n}, [someId]); // Or [] if effect doesn't need props or state\n\nLearn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching" : " You returned: " + r, L(t, function(e, t) {
								console.error("%s must not return anything besides a function, which is used for clean-up.%s", e, t);
							}, a, o);
						}
						n = n.next;
					} while (n !== i);
				}
			} catch (e) {
				Dl(t, t.return, e);
			}
		}
		function Us(e, t, n) {
			try {
				var r = t.updateQueue, i = r === null ? null : r.lastEffect;
				if (i !== null) {
					var a = i.next;
					r = a;
					do {
						if ((r.tag & e) === e) {
							var o = r.inst, s = o.destroy;
							s !== void 0 && (o.destroy = void 0, (e & py) !== dy && ($x = !0), i = t, L(i, jv, i, n, s), (e & py) !== dy && ($x = !1));
						}
						r = r.next;
					} while (r !== a);
				}
			} catch (e) {
				Dl(t, t.return, e);
			}
		}
		function Ws(e, t) {
			zs(e) ? (hi(), Hs(t, e), pi()) : Hs(t, e);
		}
		function Gs(e, t, n) {
			zs(e) ? (hi(), Us(n, e, t), pi()) : Us(n, e, t);
		}
		function Ks(e) {
			var t = e.updateQueue;
			if (t !== null) {
				var n = e.stateNode;
				e.type.defaultProps || "ref" in e.memoizedProps || lb || (n.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", E(e) || "instance"), n.state !== e.memoizedState && console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", E(e) || "instance"));
				try {
					L(e, Qi, t, n);
				} catch (t) {
					Dl(e, e.return, t);
				}
			}
		}
		function qs(e, t, n) {
			return e.getSnapshotBeforeUpdate(t, n);
		}
		function Js(e, t) {
			var n = t.memoizedProps, r = t.memoizedState;
			t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || lb || (t.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", E(e) || "instance"), t.state !== e.memoizedState && console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", E(e) || "instance"));
			try {
				var i = Go(e.type, n), a = L(e, qs, t, i, r);
				n = mb, a !== void 0 || n.has(e.type) || (n.add(e.type), L(e, function() {
					console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", E(e));
				})), t.__reactInternalSnapshotBeforeUpdate = a;
			} catch (t) {
				Dl(e, e.return, t);
			}
		}
		function Ys(e, t, n) {
			n.props = Go(e.type, e.memoizedProps), n.state = e.memoizedState, zs(e) ? (hi(), L(e, Dv, e, t, n), pi()) : L(e, Dv, e, t, n);
		}
		function Xs(e) {
			var t = e.ref;
			if (t !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var n = e.stateNode;
						break;
					case 30:
						n = e.stateNode;
						break;
					default: n = e.stateNode;
				}
				if (typeof t == "function") {
					if (zs(e)) try {
						hi(), e.refCleanup = t(n);
					} finally {
						pi();
					}
					else e.refCleanup = t(n);
				} else typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", E(e)), t.current = n;
			}
		}
		function Zs(e, t) {
			try {
				L(e, Xs, e);
			} catch (n) {
				Dl(e, t, n);
			}
		}
		function Qs(e, t) {
			var n = e.ref, r = e.refCleanup;
			if (n !== null) {
				if (typeof r == "function") try {
					if (zs(e)) try {
						hi(), L(e, r);
					} finally {
						pi(e);
					}
					else L(e, r);
				} catch (n) {
					Dl(e, t, n);
				} finally {
					e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
				}
				else if (typeof n == "function") try {
					if (zs(e)) try {
						hi(), L(e, n, null);
					} finally {
						pi(e);
					}
					else L(e, n, null);
				} catch (n) {
					Dl(e, t, n);
				}
				else n.current = null;
			}
		}
		function $s(e, t, n, r) {
			var i = e.memoizedProps, a = i.id, o = i.onCommit;
			i = i.onRender, t = t === null ? "mount" : "update", Q_ && (t = "nested-update"), typeof i == "function" && i(a, t, e.actualDuration, e.treeBaseDuration, e.actualStartTime, n), typeof o == "function" && o(a, t, r, n);
		}
		function ec(e, t, n, r) {
			var i = e.memoizedProps;
			e = i.id, i = i.onPostCommit, t = t === null ? "mount" : "update", Q_ && (t = "nested-update"), typeof i == "function" && i(e, t, r, n);
		}
		function tc(e) {
			var t = e.type, n = e.memoizedProps, r = e.stateNode;
			try {
				L(e, Vu, r, t, n, e);
			} catch (t) {
				Dl(e, e.return, t);
			}
		}
		function nc(e, t, n) {
			try {
				L(e, Uu, e.stateNode, e.type, n, t, e);
			} catch (t) {
				Dl(e, e.return, t);
			}
		}
		function rc(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && qu(e.type) || e.tag === 4;
		}
		function ic(e) {
			a: for (;;) {
				for (; e.sibling === null;) {
					if (e.return === null || rc(e.return)) return null;
					e = e.return;
				}
				for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
					if (e.tag === 27 && qu(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
					e.child.return = e, e = e.child;
				}
				if (!(e.flags & 2)) return e.stateNode;
			}
		}
		function ac(e, t, n) {
			var r = e.tag;
			if (r === 5 || r === 6) e = e.stateNode, t ? (Ku(n), (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t)) : (Ku(n), t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Yt));
			else if (r !== 4 && (r === 27 && qu(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (ac(e, t, n), e = e.sibling; e !== null;) ac(e, t, n), e = e.sibling;
		}
		function oc(e, t, n) {
			var r = e.tag;
			if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
			else if (r !== 4 && (r === 27 && qu(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (oc(e, t, n), e = e.sibling; e !== null;) oc(e, t, n), e = e.sibling;
		}
		function sc(e) {
			for (var t, n = e.return; n !== null;) {
				if (rc(n)) {
					t = n;
					break;
				}
				n = n.return;
			}
			if (t == null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
			switch (t.tag) {
				case 27:
					t = t.stateNode, n = ic(e), oc(e, n, t);
					break;
				case 5:
					n = t.stateNode, t.flags & 32 && (Wu(n), t.flags &= -33), t = ic(e), oc(e, t, n);
					break;
				case 3:
				case 4:
					t = t.stateNode.containerInfo, n = ic(e), ac(e, n, t);
					break;
				default: throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
			}
		}
		function cc(e) {
			var t = e.stateNode, n = e.memoizedProps;
			try {
				L(e, bd, e.type, n, t, e);
			} catch (t) {
				Dl(e, e.return, t);
			}
		}
		function lc(e, t) {
			return t.tag === 31 ? (t = t.memoizedState, e.memoizedState !== null && t === null) : t.tag === 13 ? (e = e.memoizedState, t = t.memoizedState, e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null)) : t.tag === 3 && e.memoizedState.isDehydrated && !(t.flags & 256);
		}
		function uc(e, t) {
			if (e = e.containerInfo, KS = LC, e = kn(e), An(e)) {
				if ("selectionStart" in e) var n = {
					start: e.selectionStart,
					end: e.selectionEnd
				};
				else a: {
					n = (n = e.ownerDocument) && n.defaultView || window;
					var r = n.getSelection && n.getSelection();
					if (r && r.rangeCount !== 0) {
						n = r.anchorNode;
						var i = r.anchorOffset, a = r.focusNode;
						r = r.focusOffset;
						try {
							n.nodeType, a.nodeType;
						} catch {
							n = null;
							break a;
						}
						var o = 0, s = -1, c = -1, l = 0, u = 0, d = e, f = null;
						b: for (;;) {
							for (var p; d !== n || i !== 0 && d.nodeType !== 3 || (s = o + i), d !== a || r !== 0 && d.nodeType !== 3 || (c = o + r), d.nodeType === 3 && (o += d.nodeValue.length), (p = d.firstChild) !== null;) f = d, d = p;
							for (;;) {
								if (d === e) break b;
								if (f === n && ++l === i && (s = o), f === a && ++u === r && (c = o), (p = d.nextSibling) !== null) break;
								d = f, f = d.parentNode;
							}
							d = p;
						}
						n = s === -1 || c === -1 ? null : {
							start: s,
							end: c
						};
					} else n = null;
				}
				n ||= {
					start: 0,
					end: 0
				};
			} else n = null;
			for (qS = {
				focusedElem: e,
				selectionRange: n
			}, LC = !1, yb = t; yb !== null;) if (t = yb, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, yb = e;
			else for (; yb !== null;) {
				switch (e = t = yb, n = e.alternate, i = e.flags, e.tag) {
					case 0:
						if (i & 4 && (e = e.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
						break;
					case 11:
					case 15: break;
					case 1:
						i & 1024 && n !== null && Js(e, n);
						break;
					case 3:
						if (i & 1024) {
							if (e = e.stateNode.containerInfo, n = e.nodeType, n === 9) id(e);
							else if (n === 1) switch (e.nodeName) {
								case "HEAD":
								case "HTML":
								case "BODY":
									id(e);
									break;
								default: e.textContent = "";
							}
						}
						break;
					case 5:
					case 26:
					case 27:
					case 6:
					case 4:
					case 17: break;
					default: if (i & 1024) throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
				}
				if (e = t.sibling, e !== null) {
					e.return = t.return, yb = e;
					break;
				}
				yb = t.return;
			}
		}
		function dc(e, t, n) {
			var r = ii(), i = oi(), a = ci(), o = li(), s = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Cc(e, n), s & 4 && Bs(n, my | fy);
					break;
				case 1:
					if (Cc(e, n), s & 4) {
						if (e = n.stateNode, t === null) n.type.defaultProps || "ref" in n.memoizedProps || lb || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", E(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", E(n) || "instance")), zs(n) ? (hi(), L(n, xv, n, e), pi()) : L(n, xv, n, e);
						else {
							var c = Go(n.type, t.memoizedProps);
							t = t.memoizedState, n.type.defaultProps || "ref" in n.memoizedProps || lb || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", E(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", E(n) || "instance")), zs(n) ? (hi(), L(n, Cv, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate), pi()) : L(n, Cv, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate);
						}
					}
					s & 64 && Ks(n), s & 512 && Zs(n, n.return);
					break;
				case 3:
					if (t = ei(), Cc(e, n), s & 64 && (s = n.updateQueue, s !== null)) {
						if (c = null, n.child !== null) switch (n.child.tag) {
							case 27:
							case 5:
								c = n.child.stateNode;
								break;
							case 1: c = n.child.stateNode;
						}
						try {
							L(n, Qi, s, c);
						} catch (e) {
							Dl(n, n.return, e);
						}
					}
					e.effectDuration += ti(t);
					break;
				case 27: t === null && s & 4 && cc(n);
				case 26:
				case 5:
					if (Cc(e, n), t === null) {
						if (s & 4) tc(n);
						else if (s & 64) {
							e = n.type, t = n.memoizedProps, c = n.stateNode;
							try {
								L(n, Hu, c, e, t, n);
							} catch (e) {
								Dl(n, n.return, e);
							}
						}
					}
					s & 512 && Zs(n, n.return);
					break;
				case 12:
					if (s & 4) {
						s = ei(), Cc(e, n), e = n.stateNode, e.effectDuration += ni(s);
						try {
							L(n, $s, n, t, __, e.effectDuration);
						} catch (e) {
							Dl(n, n.return, e);
						}
					} else Cc(e, n);
					break;
				case 31:
					Cc(e, n), s & 4 && hc(e, n);
					break;
				case 13:
					Cc(e, n), s & 4 && gc(e, n), s & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (s = jl.bind(null, n), ud(e, s))));
					break;
				case 22:
					if (s = n.memoizedState !== null || hb, !s) {
						t = t !== null && t.memoizedState !== null || gb, c = hb;
						var l = gb;
						hb = s, (gb = t) && !l ? (Dc(e, n, !!(n.subtreeFlags & 8772)), (n.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Vn(n, X, Z)) : Cc(e, n), hb = c, gb = l;
					}
					break;
				case 30: break;
				default: Cc(e, n);
			}
			(n.mode & Ng) !== Y && 0 <= X && 0 <= Z && ((w_ || .05 < S_) && Wn(n, X, Z, S_, C_), n.alternate === null && n.return !== null && n.return.alternate !== null && .05 < Z - X && (lc(n.return.alternate, n.return) || Bn(n, X, Z, "Mount"))), ai(r), si(i), C_ = a, w_ = o;
		}
		function fc(e) {
			var t = e.alternate;
			t !== null && (e.alternate = null, fc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Re(t)), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
		}
		function pc(e, t, n) {
			for (n = n.child; n !== null;) mc(e, t, n), n = n.sibling;
		}
		function mc(e, t, n) {
			if (Tp && typeof Tp.onCommitFiberUnmount == "function") try {
				Tp.onCommitFiberUnmount(wp, n);
			} catch (e) {
				Ep || (Ep = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			var r = ii(), i = oi(), a = ci(), o = li();
			switch (n.tag) {
				case 26:
					gb || Qs(n, t), pc(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (e = n.stateNode, e.parentNode.removeChild(e));
					break;
				case 27:
					gb || Qs(n, t);
					var s = Sb, c = Cb;
					qu(n.type) && (Sb = n.stateNode, Cb = !1), pc(e, t, n), L(n, xd, n.stateNode), Sb = s, Cb = c;
					break;
				case 5: gb || Qs(n, t);
				case 6:
					if (s = Sb, c = Cb, Sb = null, pc(e, t, n), Sb = s, Cb = c, Sb !== null) {
						if (Cb) try {
							L(n, Yu, Sb, n.stateNode);
						} catch (e) {
							Dl(n, t, e);
						}
						else try {
							L(n, Ju, Sb, n.stateNode);
						} catch (e) {
							Dl(n, t, e);
						}
					}
					break;
				case 18:
					Sb !== null && (Cb ? (e = Sb, Xu(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), hf(e)) : Xu(Sb, n.stateNode));
					break;
				case 4:
					s = Sb, c = Cb, Sb = n.stateNode.containerInfo, Cb = !0, pc(e, t, n), Sb = s, Cb = c;
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					Us(py, n, t), gb || Vs(n, t, my), pc(e, t, n);
					break;
				case 1:
					gb || (Qs(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function" && Ys(n, t, s)), pc(e, t, n);
					break;
				case 21:
					pc(e, t, n);
					break;
				case 22:
					gb = (s = gb) || n.memoizedState !== null, pc(e, t, n), gb = s;
					break;
				default: pc(e, t, n);
			}
			(n.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Wn(n, X, Z, S_, C_), ai(r), si(i), C_ = a, w_ = o;
		}
		function hc(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
				e = e.dehydrated;
				try {
					L(t, _d, e);
				} catch (e) {
					Dl(t, t.return, e);
				}
			}
		}
		function gc(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
				L(t, vd, e);
			} catch (e) {
				Dl(t, t.return, e);
			}
		}
		function _c(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new vb()), t;
				case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new vb()), t;
				default: throw Error("Unexpected Suspense handler tag (" + e.tag + "). This is a bug in React.");
			}
		}
		function vc(e, t) {
			var n = _c(e);
			t.forEach(function(t) {
				if (!n.has(t)) {
					if (n.add(t), Dp) {
						if (bb !== null && xb !== null) Ll(xb, bb);
						else throw Error("Expected finished root and lanes to be set. This is a bug in React.");
					}
					var r = Ml.bind(null, e, t);
					t.then(r, r);
				}
			});
		}
		function yc(e, t) {
			var n = t.deletions;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = e, a = t, o = n[r], s = ii(), c = a;
				a: for (; c !== null;) {
					switch (c.tag) {
						case 27:
							if (qu(c.type)) {
								Sb = c.stateNode, Cb = !1;
								break a;
							}
							break;
						case 5:
							Sb = c.stateNode, Cb = !1;
							break a;
						case 3:
						case 4:
							Sb = c.stateNode.containerInfo, Cb = !0;
							break a;
					}
					c = c.return;
				}
				if (Sb === null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
				mc(i, a, o), Sb = null, Cb = !1, (o.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Bn(o, X, Z, "Unmount"), ai(s), i = o, a = i.alternate, a !== null && (a.return = null), i.return = null;
			}
			if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) bc(t, e), t = t.sibling;
		}
		function bc(e, t) {
			var n = ii(), r = oi(), i = ci(), a = li(), o = e.alternate, s = e.flags;
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					yc(t, e), xc(e), s & 4 && (Us(py | fy, e, e.return), Hs(py | fy, e), Vs(e, e.return, my | fy));
					break;
				case 1:
					if (yc(t, e), xc(e), s & 512 && (gb || o === null || Qs(o, o.return)), s & 64 && hb && (s = e.updateQueue, s !== null && (o = s.callbacks, o !== null))) {
						var c = s.shared.hiddenCallbacks;
						s.shared.hiddenCallbacks = c === null ? o : c.concat(o);
					}
					break;
				case 26:
					if (c = wb, yc(t, e), xc(e), s & 512 && (gb || o === null || Qs(o, o.return)), s & 4) {
						var l = o === null ? null : o.memoizedState;
						if (s = e.memoizedState, o === null) {
							if (s === null) {
								if (e.stateNode === null) {
									a: {
										s = e.type, o = e.memoizedProps, c = c.ownerDocument || c;
										b: switch (s) {
											case "title":
												l = c.getElementsByTagName("title")[0], (!l || l[Kp] || l[zp] || l.namespaceURI === km || l.hasAttribute("itemprop")) && (l = c.createElement(s), c.head.insertBefore(l, c.querySelector("head > title"))), yu(l, s, o), l[zp] = e, Ue(l), s = l;
												break a;
											case "link":
												var u = Fd("link", "href", c).get(s + (o.href || ""));
												if (u) {
													for (var d = 0; d < u.length; d++) if (l = u[d], l.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && l.getAttribute("rel") === (o.rel == null ? null : o.rel) && l.getAttribute("title") === (o.title == null ? null : o.title) && l.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
														u.splice(d, 1);
														break b;
													}
												}
												l = c.createElement(s), yu(l, s, o), c.head.appendChild(l);
												break;
											case "meta":
												if (u = Fd("meta", "content", c).get(s + (o.content || ""))) {
													for (d = 0; d < u.length; d++) if (l = u[d], R(o.content, "content"), l.getAttribute("content") === (o.content == null ? null : "" + o.content) && l.getAttribute("name") === (o.name == null ? null : o.name) && l.getAttribute("property") === (o.property == null ? null : o.property) && l.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && l.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
														u.splice(d, 1);
														break b;
													}
												}
												l = c.createElement(s), yu(l, s, o), c.head.appendChild(l);
												break;
											default: throw Error("getNodesForType encountered a type it did not expect: \"" + s + "\". This is a bug in React.");
										}
										l[zp] = e, Ue(l), s = l;
									}
									e.stateNode = s;
								} else Id(c, e.type, e.stateNode);
							} else e.stateNode = jd(c, s, e.memoizedProps);
						} else l === s ? s === null && e.stateNode !== null && nc(e, e.memoizedProps, o.memoizedProps) : (l === null ? o.stateNode !== null && (o = o.stateNode, o.parentNode.removeChild(o)) : l.count--, s === null ? Id(c, e.type, e.stateNode) : jd(c, s, e.memoizedProps));
					}
					break;
				case 27:
					yc(t, e), xc(e), s & 512 && (gb || o === null || Qs(o, o.return)), o !== null && s & 4 && nc(e, e.memoizedProps, o.memoizedProps);
					break;
				case 5:
					if (yc(t, e), xc(e), s & 512 && (gb || o === null || Qs(o, o.return)), e.flags & 32) {
						c = e.stateNode;
						try {
							L(e, Wu, c);
						} catch (t) {
							Dl(e, e.return, t);
						}
					}
					s & 4 && e.stateNode != null && (c = e.memoizedProps, nc(e, c, o === null ? c : o.memoizedProps)), s & 1024 && (_b = !0, e.type !== "form" && console.error("Unexpected host component type. Expected a form. This is a bug in React."));
					break;
				case 6:
					if (yc(t, e), xc(e), s & 4) {
						if (e.stateNode === null) throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
						s = e.memoizedProps, o = o === null ? s : o.memoizedProps, c = e.stateNode;
						try {
							L(e, Gu, c, o, s);
						} catch (t) {
							Dl(e, e.return, t);
						}
					}
					break;
				case 3:
					if (c = ei(), fC = null, l = wb, wb = Sd(t.containerInfo), yc(t, e), wb = l, xc(e), s & 4 && o !== null && o.memoizedState.isDehydrated) try {
						L(e, gd, t.containerInfo);
					} catch (t) {
						Dl(e, e.return, t);
					}
					_b && (_b = !1, Sc(e)), t.effectDuration += ti(c);
					break;
				case 4:
					s = wb, wb = Sd(e.stateNode.containerInfo), yc(t, e), xc(e), wb = s;
					break;
				case 12:
					s = ei(), yc(t, e), xc(e), e.stateNode.effectDuration += ni(s);
					break;
				case 31:
					yc(t, e), xc(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, vc(e, s)));
					break;
				case 13:
					yc(t, e), xc(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (gx = hp()), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, vc(e, s)));
					break;
				case 22:
					c = e.memoizedState !== null;
					var f = o !== null && o.memoizedState !== null, p = hb, m = gb;
					if (hb = p || c, gb = m || f, yc(t, e), gb = m, hb = p, f && !c && !p && !m && (e.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Vn(e, X, Z), xc(e), s & 8192) a: for (t = e.stateNode, t._visibility = c ? t._visibility & ~wg : t._visibility | wg, !c || o === null || f || hb || gb || (Tc(e), (e.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Bn(e, X, Z, "Disconnect")), o = null, t = e;;) {
						if (t.tag === 5 || t.tag === 26) {
							if (o === null) {
								f = o = t;
								try {
									l = f.stateNode, c ? L(f, $u, l) : L(f, nd, f.stateNode, f.memoizedProps);
								} catch (e) {
									Dl(f, f.return, e);
								}
							}
						} else if (t.tag === 6) {
							if (o === null) {
								f = t;
								try {
									u = f.stateNode, c ? L(f, ed, u) : L(f, rd, u, f.memoizedProps);
								} catch (e) {
									Dl(f, f.return, e);
								}
							}
						} else if (t.tag === 18) {
							if (o === null) {
								f = t;
								try {
									d = f.stateNode, c ? L(f, Qu, d) : L(f, td, f.stateNode);
								} catch (e) {
									Dl(f, f.return, e);
								}
							}
						} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
							t.child.return = t, t = t.child;
							continue;
						}
						if (t === e) break a;
						for (; t.sibling === null;) {
							if (t.return === null || t.return === e) break a;
							o === t && (o = null), t = t.return;
						}
						o === t && (o = null), t.sibling.return = t.return, t = t.sibling;
					}
					s & 4 && (s = e.updateQueue, s !== null && (o = s.retryQueue, o !== null && (s.retryQueue = null, vc(e, o))));
					break;
				case 19:
					yc(t, e), xc(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, vc(e, s)));
					break;
				case 30: break;
				case 21: break;
				default: yc(t, e), xc(e);
			}
			(e.mode & Ng) !== Y && 0 <= X && 0 <= Z && ((w_ || .05 < S_) && Wn(e, X, Z, S_, C_), e.alternate === null && e.return !== null && e.return.alternate !== null && .05 < Z - X && (lc(e.return.alternate, e.return) || Bn(e, X, Z, "Mount"))), ai(n), si(r), C_ = i, w_ = a;
		}
		function xc(e) {
			var t = e.flags;
			if (t & 2) {
				try {
					L(e, sc, e);
				} catch (t) {
					Dl(e, e.return, t);
				}
				e.flags &= -3;
			}
			t & 4096 && (e.flags &= -4097);
		}
		function Sc(e) {
			if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
				var t = e;
				Sc(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
			}
		}
		function Cc(e, t) {
			if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) dc(e, t.alternate, t), t = t.sibling;
		}
		function wc(e) {
			var t = ii(), n = oi(), r = ci(), i = li();
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Vs(e, e.return, my), Tc(e);
					break;
				case 1:
					Qs(e, e.return);
					var a = e.stateNode;
					typeof a.componentWillUnmount == "function" && Ys(e, e.return, a), Tc(e);
					break;
				case 27: L(e, xd, e.stateNode);
				case 26:
				case 5:
					Qs(e, e.return), Tc(e);
					break;
				case 22:
					e.memoizedState === null && Tc(e);
					break;
				case 30:
					Tc(e);
					break;
				default: Tc(e);
			}
			(e.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Wn(e, X, Z, S_, C_), ai(t), si(n), C_ = r, w_ = i;
		}
		function Tc(e) {
			for (e = e.child; e !== null;) wc(e), e = e.sibling;
		}
		function Ec(e, t, n, r) {
			var i = ii(), a = oi(), o = ci(), s = li(), c = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Dc(e, n, r), Bs(n, my);
					break;
				case 1:
					if (Dc(e, n, r), t = n.stateNode, typeof t.componentDidMount == "function" && L(n, xv, n, t), t = n.updateQueue, t !== null) {
						e = n.stateNode;
						try {
							L(n, Zi, t, e);
						} catch (e) {
							Dl(n, n.return, e);
						}
					}
					r && c & 64 && Ks(n), Zs(n, n.return);
					break;
				case 27: cc(n);
				case 26:
				case 5:
					Dc(e, n, r), r && t === null && c & 4 && tc(n), Zs(n, n.return);
					break;
				case 12:
					if (r && c & 4) {
						c = ei(), Dc(e, n, r), r = n.stateNode, r.effectDuration += ni(c);
						try {
							L(n, $s, n, t, __, r.effectDuration);
						} catch (e) {
							Dl(n, n.return, e);
						}
					} else Dc(e, n, r);
					break;
				case 31:
					Dc(e, n, r), r && c & 4 && hc(e, n);
					break;
				case 13:
					Dc(e, n, r), r && c & 4 && gc(e, n);
					break;
				case 22:
					n.memoizedState === null && Dc(e, n, r), Zs(n, n.return);
					break;
				case 30: break;
				default: Dc(e, n, r);
			}
			(n.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Wn(n, X, Z, S_, C_), ai(i), si(a), C_ = o, w_ = s;
		}
		function Dc(e, t, n) {
			for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) Ec(e, t.alternate, t, n), t = t.sibling;
		}
		function Oc(e, t) {
			var n = null;
			e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && Xr(e), n != null && Zr(n));
		}
		function kc(e, t) {
			e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (Xr(t), e != null && Zr(e));
		}
		function Ac(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (t = t.child; t !== null;) {
				var a = t.sibling;
				jc(e, t, n, r, a === null ? i : a.actualStartTime), t = a;
			}
		}
		function jc(e, t, n, r, i) {
			var a = ii(), o = oi(), s = ci(), c = li(), l = vg, u = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					(t.mode & Ng) !== Y && 0 < t.actualStartTime && t.flags & 1 && Hn(t, t.actualStartTime, i, Tb, n), Ac(e, t, n, r, i), u & 2048 && Ws(t, hy | fy);
					break;
				case 1:
					(t.mode & Ng) !== Y && 0 < t.actualStartTime && (t.flags & 128 ? Un(t, t.actualStartTime, i, []) : t.flags & 1 && Hn(t, t.actualStartTime, i, Tb, n)), Ac(e, t, n, r, i);
					break;
				case 3:
					var d = ei(), f = Tb;
					Tb = t.alternate !== null && t.alternate.memoizedState.isDehydrated && !(t.flags & 256), Ac(e, t, n, r, i), Tb = f, u & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), r = t.memoizedState.cache, r !== n && (Xr(r), n != null && Zr(n))), e.passiveEffectDuration += ti(d);
					break;
				case 12:
					if (u & 2048) {
						u = ei(), Ac(e, t, n, r, i), e = t.stateNode, e.passiveEffectDuration += ni(u);
						try {
							L(t, ec, t, t.alternate, __, e.passiveEffectDuration);
						} catch (e) {
							Dl(t, t.return, e);
						}
					} else Ac(e, t, n, r, i);
					break;
				case 31:
					u = Tb, d = t.alternate === null ? null : t.alternate.memoizedState, f = t.memoizedState, d !== null && f === null ? (f = t.deletions, f !== null && 0 < f.length && f[0].tag === 18 ? (Tb = !1, d = d.hydrationErrors, d !== null && Un(t, t.actualStartTime, i, d)) : Tb = !0) : Tb = !1, Ac(e, t, n, r, i), Tb = u;
					break;
				case 13:
					u = Tb, d = t.alternate === null ? null : t.alternate.memoizedState, f = t.memoizedState, d === null || d.dehydrated === null || f !== null && f.dehydrated !== null ? Tb = !1 : (f = t.deletions, f !== null && 0 < f.length && f[0].tag === 18 ? (Tb = !1, d = d.hydrationErrors, d !== null && Un(t, t.actualStartTime, i, d)) : Tb = !0), Ac(e, t, n, r, i), Tb = u;
					break;
				case 23: break;
				case 22:
					f = t.stateNode, d = t.alternate, t.memoizedState === null ? f._visibility & Tg ? Ac(e, t, n, r, i) : (f._visibility |= Tg, Mc(e, t, n, r, !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), i), (t.mode & Ng) === Y || Tb || (e = t.actualStartTime, 0 <= e && .05 < i - e && Vn(t, e, i), 0 <= X && 0 <= Z && .05 < Z - X && Vn(t, X, Z))) : f._visibility & Tg ? Ac(e, t, n, r, i) : Pc(e, t, n, r, i), u & 2048 && Oc(d, t);
					break;
				case 24:
					Ac(e, t, n, r, i), u & 2048 && kc(t.alternate, t);
					break;
				default: Ac(e, t, n, r, i);
			}
			(t.mode & Ng) !== Y && ((e = !Tb && t.alternate === null && t.return !== null && t.return.alternate !== null) && (n = t.actualStartTime, 0 <= n && .05 < i - n && Bn(t, n, i, "Mount")), 0 <= X && 0 <= Z && ((w_ || .05 < S_) && Wn(t, X, Z, S_, C_), e && .05 < Z - X && Bn(t, X, Z, "Mount"))), ai(a), si(o), C_ = s, w_ = c, vg = l;
		}
		function Mc(e, t, n, r, i, a) {
			for (i &&= !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), t = t.child; t !== null;) {
				var o = t.sibling;
				Nc(e, t, n, r, i, o === null ? a : o.actualStartTime), t = o;
			}
		}
		function Nc(e, t, n, r, i, a) {
			var o = ii(), s = oi(), c = ci(), l = li(), u = vg;
			i && (t.mode & Ng) !== Y && 0 < t.actualStartTime && t.flags & 1 && Hn(t, t.actualStartTime, a, Tb, n);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					Mc(e, t, n, r, i, a), Ws(t, hy);
					break;
				case 23: break;
				case 22:
					var f = t.stateNode;
					t.memoizedState === null ? (f._visibility |= Tg, Mc(e, t, n, r, i, a)) : f._visibility & Tg ? Mc(e, t, n, r, i, a) : Pc(e, t, n, r, a), i && d & 2048 && Oc(t.alternate, t);
					break;
				case 24:
					Mc(e, t, n, r, i, a), i && d & 2048 && kc(t.alternate, t);
					break;
				default: Mc(e, t, n, r, i, a);
			}
			(t.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Wn(t, X, Z, S_, C_), ai(o), si(s), C_ = c, w_ = l, vg = u;
		}
		function Pc(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (var a = t.child; a !== null;) {
				t = a.sibling;
				var o = e, s = n, c = r, l = t === null ? i : t.actualStartTime, u = vg;
				(a.mode & Ng) !== Y && 0 < a.actualStartTime && a.flags & 1 && Hn(a, a.actualStartTime, l, Tb, s);
				var d = a.flags;
				switch (a.tag) {
					case 22:
						Pc(o, a, s, c, l), d & 2048 && Oc(a.alternate, a);
						break;
					case 24:
						Pc(o, a, s, c, l), d & 2048 && kc(a.alternate, a);
						break;
					default: Pc(o, a, s, c, l);
				}
				vg = u, a = t;
			}
		}
		function Fc(e, t, n) {
			if (e.subtreeFlags & Eb) for (e = e.child; e !== null;) Ic(e, t, n), e = e.sibling;
		}
		function Ic(e, t, n) {
			switch (e.tag) {
				case 26:
					Fc(e, t, n), e.flags & Eb && e.memoizedState !== null && zd(n, wb, e.memoizedState, e.memoizedProps);
					break;
				case 5:
					Fc(e, t, n);
					break;
				case 3:
				case 4:
					var r = wb;
					wb = Sd(e.stateNode.containerInfo), Fc(e, t, n), wb = r;
					break;
				case 22:
					e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Eb, Eb = 16777216, Fc(e, t, n), Eb = r) : Fc(e, t, n));
					break;
				default: Fc(e, t, n);
			}
		}
		function Lc(e) {
			var t = e.alternate;
			if (t !== null && (e = t.child, e !== null)) {
				t.child = null;
				do
					t = e.sibling, e.sibling = null, e = t;
				while (e !== null);
			}
		}
		function Rc(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = ii();
					yb = r, Hc(r, e), (r.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Bn(r, X, Z, "Unmount"), ai(i);
				}
				Lc(e);
			}
			if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) zc(e), e = e.sibling;
		}
		function zc(e) {
			var t = ii(), n = oi(), r = ci(), i = li();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Rc(e), e.flags & 2048 && Gs(e, e.return, hy | fy);
					break;
				case 3:
					var a = ei();
					Rc(e), e.stateNode.passiveEffectDuration += ti(a);
					break;
				case 12:
					a = ei(), Rc(e), e.stateNode.passiveEffectDuration += ni(a);
					break;
				case 22:
					a = e.stateNode, e.memoizedState !== null && a._visibility & Tg && (e.return === null || e.return.tag !== 13) ? (a._visibility &= ~Tg, Bc(e), (e.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Bn(e, X, Z, "Disconnect")) : Rc(e);
					break;
				default: Rc(e);
			}
			(e.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Wn(e, X, Z, S_, C_), ai(t), si(n), w_ = i, C_ = r;
		}
		function Bc(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = ii();
					yb = r, Hc(r, e), (r.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Bn(r, X, Z, "Unmount"), ai(i);
				}
				Lc(e);
			}
			for (e = e.child; e !== null;) Vc(e), e = e.sibling;
		}
		function Vc(e) {
			var t = ii(), n = oi(), r = ci(), i = li();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Gs(e, e.return, hy), Bc(e);
					break;
				case 22:
					var a = e.stateNode;
					a._visibility & Tg && (a._visibility &= ~Tg, Bc(e));
					break;
				default: Bc(e);
			}
			(e.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Wn(e, X, Z, S_, C_), ai(t), si(n), w_ = i, C_ = r;
		}
		function Hc(e, t) {
			for (; yb !== null;) {
				var n = yb, r = n, i = t, a = ii(), o = oi(), s = ci(), c = li();
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						Gs(r, i, hy);
						break;
					case 23:
					case 22:
						r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool, i != null && Xr(i));
						break;
					case 24: Zr(r.memoizedState.cache);
				}
				if ((r.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Wn(r, X, Z, S_, C_), ai(a), si(o), w_ = c, C_ = s, r = n.child, r !== null) r.return = n, yb = r;
				else a: for (n = e; yb !== null;) {
					if (r = yb, a = r.sibling, o = r.return, fc(r), r === n) {
						yb = null;
						break a;
					}
					if (a !== null) {
						a.return = o, yb = a;
						break a;
					}
					yb = o;
				}
			}
		}
		function Uc() {
			kb.forEach(function(e) {
				return e();
			});
		}
		function Wc() {
			var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
			return e || J.actQueue === null || console.error("The current testing environment is not configured to support act(...)"), e;
		}
		function Gc(e) {
			if ((Vb & Mb) !== jb && Wb !== 0) return Wb & -Wb;
			var t = J.T;
			return t === null ? Ie() : (t._updatedFibers ||= /* @__PURE__ */ new Set(), t._updatedFibers.add(e), Yl());
		}
		function Kc() {
			if (dx === 0) {
				if (!(Wb & 536870912) || Xg) {
					var e = Mp;
					Mp <<= 1, !(Mp & 3932160) && (Mp = 262144), dx = e;
				} else dx = 536870912;
			}
			return e = oy.current, e !== null && (e.flags |= 32), dx;
		}
		function qc(e, t, n) {
			if ($x && console.error("useInsertionEffect must not schedule updates."), Jx && (Yx = !0), (e === Hb && (tx === qb || tx === ex) || e.cancelPendingCommit !== null) && (tl(e, 0), Zc(e, Wb, dx, !1)), De(e, n), (Vb & Mb) !== jb && e === Hb) {
				if (lp) switch (t.tag) {
					case 0:
					case 11:
					case 15:
						e = Ub && E(Ub) || "Unknown", nS.has(e) || (nS.add(e), t = E(t) || "Unknown", console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t, e, e));
						break;
					case 1: tS ||= (console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), !0);
				}
			} else Dp && Ne(e, t, n), zl(t), e === Hb && ((Vb & Mb) === jb && (lx |= n), sx === Rb && Zc(e, Wb, dx, !1)), Bl(e);
		}
		function Jc(e, t, n) {
			if ((Vb & (Mb | Nb)) !== jb) throw Error("Should not already be working.");
			if (Wb !== 0 && Ub !== null) {
				var r = Ub, i = hp();
				switch (X_) {
					case Jb:
					case qb:
						var a = Z_;
						mg && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Suspended", a, i, hg, void 0, "primary-light")) : console.timeStamp("Suspended", a, i, hg, void 0, "primary-light"));
						break;
					case ex:
						a = Z_, mg && ((r = r._debugTask) ? r.run(console.timeStamp.bind(console, "Action", a, i, hg, void 0, "primary-light")) : console.timeStamp("Action", a, i, hg, void 0, "primary-light"));
						break;
					default: mg && (r = i - Z_, 3 > r || console.timeStamp("Blocked", Z_, i, hg, void 0, 5 > r ? "primary-light" : 10 > r ? "primary" : 100 > r ? "primary-dark" : "error"));
				}
			}
			a = (n = !n && !(t & 127) && (t & e.expiredLanes) === 0 || B(e, t)) ? ul(e, t) : cl(e, t, !0);
			var o = n;
			do {
				if (a === Pb) {
					ix && !n && Zc(e, t, 0, !1), t = tx, Z_ = f_(), X_ = t;
					break;
				}
				if (r = hp(), i = e.current.alternate, o && !Xc(i)) zn(t), i = g_, a = r, !mg || a <= i || (Sx ? Sx.run(console.timeStamp.bind(console, "Teared Render", i, a, _g, gg, "error")) : console.timeStamp("Teared Render", i, a, _g, gg, "error")), el(t, r), a = cl(e, t, !1), o = !1;
				else {
					if (a === Ib) {
						if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
						else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
						if (s !== 0) {
							zn(t), Yn(g_, r, t, Sx), el(t, r), t = s;
							a: {
								r = e, a = o, o = px;
								var c = r.current.memoizedState.isDehydrated;
								if (c && (tl(r, s).flags |= 256), s = cl(r, s, !1), s !== Ib) {
									if (ax && !c) {
										r.errorRecoveryDisabledLanes |= a, lx |= a, a = Rb;
										break a;
									}
									r = mx, mx = o, r !== null && (mx === null ? mx = r : mx.push.apply(mx, r));
								}
								a = s;
							}
							if (o = !1, a !== Ib) continue;
							r = hp();
						}
					}
					if (a === Fb) {
						zn(t), Yn(g_, r, t, Sx), el(t, r), tl(e, 0), Zc(e, t, 0, !0);
						break;
					}
					a: {
						switch (n = e, a) {
							case Pb:
							case Fb: throw Error("Root did not complete. This is a bug in React.");
							case Rb: if ((t & 4194048) !== t) break;
							case zb:
								zn(t), Kn(g_, r, t, Sx), el(t, r), i = t, i & 127 ? P_ = r : i & 4194048 && (G_ = r), Zc(n, t, dx, !rx);
								break a;
							case Ib:
								mx = null;
								break;
							case Lb:
							case Bb: break;
							default: throw Error("Unknown root exit status.");
						}
						if (J.actQueue !== null) vl(n, i, t, mx, xx, hx, dx, lx, fx, a, null, null, g_, r);
						else {
							if ((t & 62914560) === t && (o = gx + vx - hp(), 10 < o)) {
								if (Zc(n, t, dx, !rx), Ce(n, 0, !0) !== 0) break a;
								Lx = t, n.timeoutHandle = ZS(Yc.bind(null, n, i, mx, xx, hx, t, dx, lx, fx, rx, a, "Throttled", g_, r), o);
								break a;
							}
							Yc(n, i, mx, xx, hx, t, dx, lx, fx, rx, a, null, g_, r);
						}
					}
					break;
				}
			} while (1);
			Bl(e);
		}
		function Yc(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.timeoutHandle = $S;
			var m = t.subtreeFlags, h = null;
			(m & 8192 || (m & 16785408) == 16785408) && (h = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Yt
			}, Ic(t, a, h), m = (a & 62914560) === a ? gx - hp() : (a & 4194048) === a ? _x - hp() : 0, m = Bd(h, m), m !== null) ? (Lx = a, e.cancelPendingCommit = m(vl.bind(null, e, t, a, n, r, i, o, s, c, u, h, h.waitingForViewTransition ? "Waiting for the previous Animation" : 0 < h.count ? 0 < h.imgCount ? "Suspended on CSS and Images" : "Suspended on CSS" : h.imgCount === 1 ? "Suspended on an Image" : 0 < h.imgCount ? "Suspended on Images" : null, f, p)), Zc(e, a, o, !l)) : vl(e, t, a, n, r, i, o, s, c, u, h, d, f, p);
		}
		function Xc(e) {
			for (var t = e;;) {
				var n = t.tag;
				if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
					var i = n[r], a = i.getSnapshot;
					i = i.value;
					try {
						if (!Lh(a(), i)) return !1;
					} catch {
						return !1;
					}
				}
				if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
				else {
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) return !0;
						t = t.return;
					}
					t.sibling.return = t.return, t = t.sibling;
				}
			}
			return !0;
		}
		function Zc(e, t, n, r) {
			t &= ~ux, t &= ~lx, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
			for (var i = t; 0 < i;) {
				var a = 31 - Op(i), o = 1 << a;
				r[a] = -1, i &= ~o;
			}
			n !== 0 && ke(e, n, t);
		}
		function Qc() {
			return (Vb & (Mb | Nb)) !== jb || (Vl(0, !1), !1);
		}
		function $c() {
			if (Ub !== null) {
				if (tx === Gb) var e = Ub.return;
				else e = Ub, zr(), va(e), Bv = null, Vv = 0, e = Ub;
				for (; e !== null;) Rs(e.alternate, e), e = e.return;
				Ub = null;
			}
		}
		function el(e, t) {
			e & 127 && (T_ = t), e & 4194048 && (F_ = t), e & 62914560 && (K_ = t), e & 2080374784 && (q_ = t);
		}
		function tl(e, t) {
			mg && (console.timeStamp("Blocking Track", .003, .003, "Blocking", gg, "primary-light"), console.timeStamp("Transition Track", .003, .003, "Transition", gg, "primary-light"), console.timeStamp("Suspense Track", .003, .003, "Suspense", gg, "primary-light"), console.timeStamp("Idle Track", .003, .003, "Idle", gg, "primary-light"));
			var n = g_;
			if (g_ = f_(), Wb !== 0 && 0 < n) {
				if (zn(Wb), sx === Lb || sx === Rb) Kn(n, g_, t, Sx);
				else {
					var r = g_, i = Sx;
					if (mg && !(r <= n)) {
						var a = (t & 738197653) === t ? "tertiary-dark" : "primary-dark", o = (t & 536870912) === t ? "Prewarm" : (t & 201326741) === t ? "Interrupted Hydration" : "Interrupted Render";
						i ? i.run(console.timeStamp.bind(console, o, n, r, _g, gg, a)) : console.timeStamp(o, n, r, _g, gg, a);
					}
				}
				el(Wb, g_);
			}
			if (n = Sx, Sx = null, t & 127) {
				Sx = D_, i = 0 <= E_ && E_ < T_ ? T_ : E_, r = 0 <= j_ && j_ < T_ ? T_ : j_, a = 0 <= r ? r : 0 <= i ? i : g_, 0 <= P_ ? (zn(2), qn(P_, a, t, n)) : J_ & 127 && (zn(2), Qn(T_, a, Y_)), n = i;
				var s = r, c = M_, l = 0 < N_, u = O_ === m_, d = O_ === h_;
				if (i = g_, r = D_, a = k_, o = A_, mg) {
					if (_g = "Blocking", 0 < n ? n > i && (n = i) : n = i, 0 < s ? s > n && (s = n) : s = n, c !== null && n > s) {
						var f = l ? "secondary-light" : "warning";
						r ? r.run(console.timeStamp.bind(console, l ? "Consecutive" : "Event: " + c, s, n, _g, gg, f)) : console.timeStamp(l ? "Consecutive" : "Event: " + c, s, n, _g, gg, f);
					}
					i > n && (s = u ? "error" : (t & 738197653) === t ? "tertiary-light" : "primary-light", u = d ? "Promise Resolved" : u ? "Cascading Update" : 5 < i - n ? "Update Blocked" : "Update", d = [], o != null && d.push(["Component name", o]), a != null && d.push(["Method name", a]), n = {
						start: n,
						end: i,
						detail: { devtools: {
							properties: d,
							track: _g,
							trackGroup: gg,
							color: s
						} }
					}, r ? r.run(performance.measure.bind(performance, u, n)) : performance.measure(u, n));
				}
				E_ = -1.1, O_ = 0, A_ = k_ = null, P_ = -1.1, N_ = j_, j_ = -1.1, T_ = f_();
			}
			if (t & 4194048 && (Sx = z_, i = 0 <= I_ && I_ < F_ ? F_ : I_, n = 0 <= L_ && L_ < F_ ? F_ : L_, r = 0 <= H_ && H_ < F_ ? F_ : H_, a = 0 <= r ? r : 0 <= n ? n : g_, 0 <= G_ ? (zn(256), qn(G_, a, t, Sx)) : J_ & 4194048 && (zn(256), Qn(F_, a, Y_)), d = r, s = U_, c = 0 < W_, l = R_ === h_, a = g_, r = z_, o = B_, u = V_, mg && (_g = "Transition", 0 < n ? n > a && (n = a) : n = a, 0 < i ? i > n && (i = n) : i = n, 0 < d ? d > i && (d = i) : d = i, i > d && s !== null && (f = c ? "secondary-light" : "warning", r ? r.run(console.timeStamp.bind(console, c ? "Consecutive" : "Event: " + s, d, i, _g, gg, f)) : console.timeStamp(c ? "Consecutive" : "Event: " + s, d, i, _g, gg, f)), n > i && (r ? r.run(console.timeStamp.bind(console, "Action", i, n, _g, gg, "primary-dark")) : console.timeStamp("Action", i, n, _g, gg, "primary-dark")), a > n && (i = l ? "Promise Resolved" : 5 < a - n ? "Update Blocked" : "Update", d = [], u != null && d.push(["Component name", u]), o != null && d.push(["Method name", o]), n = {
				start: n,
				end: a,
				detail: { devtools: {
					properties: d,
					track: _g,
					trackGroup: gg,
					color: "primary-light"
				} }
			}, r ? r.run(performance.measure.bind(performance, i, n)) : performance.measure(i, n))), L_ = I_ = -1.1, R_ = 0, G_ = -1.1, W_ = H_, H_ = -1.1, F_ = f_()), t & 62914560 && J_ & 62914560 && (zn(4194304), Qn(K_, g_, Y_)), t & 2080374784 && J_ & 2080374784 && (zn(268435456), Qn(q_, g_, Y_)), n = e.timeoutHandle, n !== $S && (e.timeoutHandle = $S, QS(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Lx = 0, $c(), Hb = e, Ub = n = fr(e.current, null), Wb = t, tx = Gb, nx = null, rx = !1, ix = B(e, t), ax = !1, sx = Pb, fx = dx = ux = lx = cx = 0, mx = px = null, hx = !1, t & 8 && (t |= t & 32), r = e.entangledLanes, r !== 0) for (e = e.entanglements, r &= t; 0 < r;) i = 31 - Op(r), a = 1 << i, t |= e[i], r &= ~a;
			return ox = t, $n(), e = rg(), 1e3 < e - tg && (J.recentlyCreatedOwnerStacks = 0, tg = e), ov.discardPendingWarnings(), n;
		}
		function nl(e, t) {
			Q = null, J.H = Fy, J.getCurrentStack = null, lp = !1, cp = null, t === Pv || t === Iv ? (t = Di(), tx = Jb) : t === Fv ? (t = Di(), tx = Yb) : tx = t === rb ? $b : typeof t == "object" && t && typeof t.then == "function" ? Zb : Kb, nx = t;
			var n = Ub;
			n === null ? (sx = Fb, Yo(e, br(t, e.current))) : n.mode & Ng && di(n);
		}
		function rl() {
			var e = oy.current;
			return e === null ? !0 : (Wb & 4194048) === Wb ? sy === null : (Wb & 62914560) === Wb || Wb & 536870912 ? e === sy : !1;
		}
		function il() {
			var e = J.H;
			return J.H = Fy, e === null ? Fy : e;
		}
		function al() {
			var e = J.A;
			return J.A = Db, e;
		}
		function ol(e) {
			Sx === null && (Sx = e._debugTask == null ? null : e._debugTask);
		}
		function sl() {
			sx = Rb, rx || (Wb & 4194048) !== Wb && oy.current !== null || (ix = !0), !(cx & 134217727) && !(lx & 134217727) || Hb === null || Zc(Hb, Wb, dx, !1);
		}
		function cl(e, t, n) {
			var r = Vb;
			Vb |= Mb;
			var i = il(), a = al();
			if (Hb !== e || Wb !== t) {
				if (Dp) {
					var o = e.memoizedUpdaters;
					0 < o.size && (Ll(e, Wb), o.clear()), Pe(e, t);
				}
				xx = null, tl(e, t);
			}
			t = !1, o = sx;
			a: do
				try {
					if (tx !== Gb && Ub !== null) {
						var s = Ub, c = nx;
						switch (tx) {
							case $b:
								$c(), o = zb;
								break a;
							case Jb:
							case qb:
							case ex:
							case Zb:
								oy.current === null && (t = !0);
								var l = tx;
								if (tx = Gb, nx = null, hl(e, s, c, l), n && ix) {
									o = Pb;
									break a;
								}
								break;
							default: l = tx, tx = Gb, nx = null, hl(e, s, c, l);
						}
					}
					ll(), o = sx;
					break;
				} catch (t) {
					nl(e, t);
				}
			while (1);
			return t && e.shellSuspendCounter++, zr(), Vb = r, J.H = i, J.A = a, Ub === null && (Hb = null, Wb = 0, $n()), o;
		}
		function ll() {
			for (; Ub !== null;) fl(Ub);
		}
		function ul(e, t) {
			var n = Vb;
			Vb |= Mb;
			var r = il(), i = al();
			if (Hb !== e || Wb !== t) {
				if (Dp) {
					var a = e.memoizedUpdaters;
					0 < a.size && (Ll(e, Wb), a.clear()), Pe(e, t);
				}
				xx = null, yx = hp() + bx, tl(e, t);
			} else ix = B(e, t);
			a: do
				try {
					if (tx !== Gb && Ub !== null) b: switch (t = Ub, a = nx, tx) {
						case Kb:
							tx = Gb, nx = null, hl(e, t, a, Kb);
							break;
						case qb:
						case ex:
							if (wi(a)) {
								tx = Gb, nx = null, pl(t);
								break;
							}
							t = function() {
								tx !== qb && tx !== ex || Hb !== e || (tx = Qb), Bl(e);
							}, a.then(t, t);
							break a;
						case Jb:
							tx = Qb;
							break a;
						case Yb:
							tx = Xb;
							break a;
						case Qb:
							wi(a) ? (tx = Gb, nx = null, pl(t)) : (tx = Gb, nx = null, hl(e, t, a, Qb));
							break;
						case Xb:
							var o = null;
							switch (Ub.tag) {
								case 26: o = Ub.memoizedState;
								case 5:
								case 27:
									var s = Ub;
									if (o ? Rd(o) : s.stateNode.complete) {
										tx = Gb, nx = null;
										var c = s.sibling;
										if (c !== null) Ub = c;
										else {
											var l = s.return;
											l === null ? Ub = null : (Ub = l, gl(l));
										}
										break b;
									}
									break;
								default: console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.");
							}
							tx = Gb, nx = null, hl(e, t, a, Xb);
							break;
						case Zb:
							tx = Gb, nx = null, hl(e, t, a, Zb);
							break;
						case $b:
							$c(), sx = zb;
							break a;
						default: throw Error("Unexpected SuspendedReason. This is a bug in React.");
					}
					J.actQueue === null ? dl() : ll();
					break;
				} catch (t) {
					nl(e, t);
				}
			while (1);
			return zr(), J.H = r, J.A = i, Vb = n, Ub === null ? (Hb = null, Wb = 0, $n(), sx) : Pb;
		}
		function dl() {
			for (; Ub !== null && !pp();) fl(Ub);
		}
		function fl(e) {
			var t = e.alternate;
			(e.mode & Ng) === Y ? t = L(e, ks, t, e, ox) : (ui(e), t = L(e, ks, t, e, ox), di(e)), e.memoizedProps = e.pendingProps, t === null ? gl(e) : Ub = t;
		}
		function pl(e) {
			var t = L(e, ml, e);
			e.memoizedProps = e.pendingProps, t === null ? gl(e) : Ub = t;
		}
		function ml(e) {
			var t = e.alternate, n = (e.mode & Ng) !== Y;
			switch (n && ui(e), e.tag) {
				case 15:
				case 0:
					t = ps(t, e, e.pendingProps, e.type, void 0, Wb);
					break;
				case 11:
					t = ps(t, e, e.pendingProps, e.type.render, e.ref, Wb);
					break;
				case 5: va(e);
				default: Rs(t, e), e = Ub = pr(e, ox), t = ks(t, e, ox);
			}
			return n && di(e), t;
		}
		function hl(e, t, n, r) {
			zr(), va(t), Bv = null, Vv = 0;
			var i = t.return;
			try {
				if (es(e, i, t, n, Wb)) {
					sx = Fb, Yo(e, br(n, e.current)), Ub = null;
					return;
				}
			} catch (t) {
				if (i !== null) throw Ub = i, t;
				sx = Fb, Yo(e, br(n, e.current)), Ub = null;
				return;
			}
			t.flags & 32768 ? (Xg || r === Kb ? e = !0 : ix || Wb & 536870912 ? e = !1 : (rx = e = !0, (r === qb || r === ex || r === Jb || r === Zb) && (r = oy.current, r !== null && r.tag === 13 && (r.flags |= 16384))), _l(t, e)) : gl(t);
		}
		function gl(e) {
			var t = e;
			do {
				if (t.flags & 32768) {
					_l(t, rx);
					return;
				}
				var n = t.alternate;
				if (e = t.return, ui(t), n = L(t, Is, n, t, ox), (t.mode & Ng) !== Y && fi(t), n !== null) {
					Ub = n;
					return;
				}
				if (t = t.sibling, t !== null) {
					Ub = t;
					return;
				}
				Ub = t = e;
			} while (t !== null);
			sx === Pb && (sx = Bb);
		}
		function _l(e, t) {
			do {
				var n = Ls(e.alternate, e);
				if (n !== null) {
					n.flags &= 32767, Ub = n;
					return;
				}
				if ((e.mode & Ng) !== Y) {
					fi(e), n = e.actualDuration;
					for (var r = e.child; r !== null;) n += r.actualDuration, r = r.sibling;
					e.actualDuration = n;
				}
				if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
					Ub = e;
					return;
				}
				Ub = e = n;
			} while (e !== null);
			sx = zb, Ub = null;
		}
		function vl(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.cancelPendingCommit = null;
			do
				wl();
			while (Px !== Ox);
			if (ov.flushLegacyContextWarning(), ov.flushPendingUnsafeLifecycleWarnings(), (Vb & (Mb | Nb)) !== jb) throw Error("Should not already be working.");
			if (zn(n), l === Ib ? Yn(f, p, n, Sx) : r === null ? Gn(f, p, n, Sx) : Jn(f, p, n, r, t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && !!(t.flags & 256), Sx), t !== null) {
				if (n === 0 && console.error("finishedLanes should not be empty during a commit. This is a bug in React."), t === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
				if (a = t.lanes | t.childLanes, a |= Og, Oe(e, n, a, o, s, c), e === Hb && (Ub = Hb = null, Wb = 0), Ix = t, Fx = e, Lx = n, Rx = a, Bx = i, Vx = r, zx = p, Hx = d, Ux = wx, Wx = null, t.actualDuration !== 0 || t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Rl(yp, function() {
					return XS = window.event, Ux === wx && (Ux = Ex), Tl(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), y_ = null, __ = f_(), d !== null && Xn(p, __, d, Sx), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = J.T, J.T = null, i = Vf.p, Vf.p = Pp, o = Vb, Vb |= Nb;
					try {
						uc(e, t, n);
					} finally {
						Vb = o, Vf.p = i, J.T = r;
					}
				}
				Px = kx, yl(), bl(), xl();
			}
		}
		function yl() {
			if (Px === kx) {
				Px = Ox;
				var e = Fx, t = Ix, n = Lx, r = !!(t.flags & 13878);
				if (t.subtreeFlags & 13878 || r) {
					r = J.T, J.T = null;
					var i = Vf.p;
					Vf.p = Pp;
					var a = Vb;
					Vb |= Nb;
					try {
						bb = n, xb = e, ri(), bc(t, e), xb = bb = null, n = qS;
						var o = kn(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
						if (o !== s && s && s.ownerDocument && On(s.ownerDocument.documentElement, s)) {
							if (c !== null && An(s)) {
								var l = c.start, u = c.end;
								if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
								else {
									var d = s.ownerDocument || document, f = d && d.defaultView || window;
									if (f.getSelection) {
										var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
										!p.extend && h > g && (o = g, g = h, h = o);
										var _ = Dn(s, h), v = Dn(s, g);
										if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
											var y = d.createRange();
											y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
										}
									}
								}
							}
							for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
								element: p,
								left: p.scrollLeft,
								top: p.scrollTop
							});
							for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
								var b = d[s];
								b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
							}
						}
						LC = !!KS, qS = KS = null;
					} finally {
						Vb = a, Vf.p = i, J.T = r;
					}
				}
				e.current = t, Px = Ax;
			}
		}
		function bl() {
			if (Px === Ax) {
				Px = Ox;
				var e = Wx;
				if (e !== null) {
					__ = f_();
					var t = v_, n = __;
					!mg || n <= t || (Y_ ? Y_.run(console.timeStamp.bind(console, e, t, n, _g, gg, "secondary-light")) : console.timeStamp(e, t, n, _g, gg, "secondary-light"));
				}
				e = Fx, t = Ix, n = Lx;
				var r = !!(t.flags & 8772);
				if (t.subtreeFlags & 8772 || r) {
					r = J.T, J.T = null;
					var i = Vf.p;
					Vf.p = Pp;
					var a = Vb;
					Vb |= Nb;
					try {
						bb = n, xb = e, ri(), dc(e, t.alternate, t), xb = bb = null;
					} finally {
						Vb = a, Vf.p = i, J.T = r;
					}
				}
				e = zx, t = Hx, v_ = f_(), e = t === null ? e : __, t = v_, n = Ux === Tx, r = Sx, y_ === null ? !mg || t <= e || (r ? r.run(console.timeStamp.bind(console, n ? "Commit Interrupted View Transition" : "Commit", e, t, _g, gg, n ? "error" : "secondary-dark")) : console.timeStamp(n ? "Commit Interrupted View Transition" : "Commit", e, t, _g, gg, n ? "error" : "secondary-dark")) : Zn(e, t, y_, !1, r), Px = jx;
			}
		}
		function xl() {
			if (Px === Mx || Px === jx) {
				if (Px === Mx) {
					var e = v_;
					v_ = f_();
					var t = v_, n = Ux === Tx;
					!mg || t <= e || (Y_ ? Y_.run(console.timeStamp.bind(console, n ? "Interrupted View Transition" : "Starting Animation", e, t, _g, gg, n ? "error" : "secondary-light")) : console.timeStamp(n ? "Interrupted View Transition" : "Starting Animation", e, t, _g, gg, n ? " error" : "secondary-light")), Ux !== Tx && (Ux = Dx);
				}
				Px = Ox, mp(), e = Fx;
				var r = Ix;
				t = Lx, n = Vx;
				var i = r.actualDuration !== 0 || !!(r.subtreeFlags & 10256) || !!(r.flags & 10256);
				i ? Px = Nx : (Px = Ox, Ix = Fx = null, Cl(e, e.pendingLanes), Zx = 0, Qx = null);
				var a = e.pendingLanes;
				if (a === 0 && (Cx = null), i || Fl(e), a = Fe(t), r = r.stateNode, Tp && typeof Tp.onCommitFiberRoot == "function") try {
					var o = (r.current.flags & 128) == 128;
					switch (a) {
						case Pp:
							var s = _p;
							break;
						case Fp:
							s = vp;
							break;
						case Ip:
							s = yp;
							break;
						case Lp:
							s = xp;
							break;
						default: s = yp;
					}
					Tp.onCommitFiberRoot(wp, r, s, o);
				} catch (e) {
					Ep || (Ep = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				if (Dp && e.memoizedUpdaters.clear(), Uc(), n !== null) {
					o = J.T, s = Vf.p, Vf.p = Pp, J.T = null;
					try {
						var c = e.onRecoverableError;
						for (r = 0; r < n.length; r++) {
							var l = n[r], u = Sl(l.stack);
							L(l.source, c, l.value, u);
						}
					} finally {
						J.T = o, Vf.p = s;
					}
				}
				Lx & 3 && wl(), Bl(e), a = e.pendingLanes, t & 261930 && a & 42 ? ($_ = !0, e === qx ? Kx++ : (Kx = 0, qx = e)) : Kx = 0, i || el(t, v_), Vl(0, !1);
			}
		}
		function Sl(e) {
			return e = { componentStack: e }, Object.defineProperty(e, "digest", { get: function() {
				console.error("You are accessing \"digest\" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.");
			} }), e;
		}
		function Cl(e, t) {
			(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Zr(t)));
		}
		function wl() {
			return yl(), bl(), xl(), Tl();
		}
		function Tl() {
			if (Px !== Nx) return !1;
			var e = Fx, t = Rx;
			Rx = 0;
			var n = Fe(Lx), r = Ip === 0 || Ip > n ? Ip : n;
			n = J.T;
			var i = Vf.p;
			try {
				Vf.p = r, J.T = null;
				var a = Bx;
				Bx = null, r = Fx;
				var o = Lx;
				if (Px = Ox, Ix = Fx = null, Lx = 0, (Vb & (Mb | Nb)) !== jb) throw Error("Cannot flush passive effects while already rendering.");
				zn(o), Jx = !0, Yx = !1;
				var s = 0;
				if (y_ = null, s = hp(), Ux === Dx) Qn(v_, s, Y_);
				else {
					var c = v_, l = s, u = Ux === Ex;
					!mg || l <= c || (Sx ? Sx.run(console.timeStamp.bind(console, u ? "Waiting for Paint" : "Waiting", c, l, _g, gg, "secondary-light")) : console.timeStamp(u ? "Waiting for Paint" : "Waiting", c, l, _g, gg, "secondary-light"));
				}
				c = Vb, Vb |= Nb;
				var d = r.current;
				ri(), zc(d);
				var f = r.current;
				d = zx, ri(), jc(r, f, o, a, d), Fl(r), Vb = c;
				var p = hp();
				if (f = s, d = Sx, y_ === null ? !mg || p <= f || (d ? d.run(console.timeStamp.bind(console, "Remaining Effects", f, p, _g, gg, "secondary-dark")) : console.timeStamp("Remaining Effects", f, p, _g, gg, "secondary-dark")) : Zn(f, p, y_, !0, d), el(o, p), Vl(0, !1), Yx ? r === Qx ? Zx++ : (Zx = 0, Qx = r) : Zx = 0, Yx = Jx = !1, Tp && typeof Tp.onPostCommitFiberRoot == "function") try {
					Tp.onPostCommitFiberRoot(wp, r);
				} catch (e) {
					Ep || (Ep = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				var m = r.current.stateNode;
				return m.effectDuration = 0, m.passiveEffectDuration = 0, !0;
			} finally {
				Vf.p = i, J.T = n, Cl(e, t);
			}
		}
		function El(e, t, n) {
			t = br(n, t), mi(t), t = Zo(e.stateNode, t, 2), e = Gi(e, t, 2), e !== null && (De(e, 2), Bl(e));
		}
		function Dl(e, t, n) {
			if ($x = !1, e.tag === 3) El(e, e, n);
			else {
				for (; t !== null;) {
					if (t.tag === 3) {
						El(t, e, n);
						return;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Cx === null || !Cx.has(r))) {
							e = br(n, e), mi(e), n = Qo(2), r = Gi(t, n, 2), r !== null && ($o(n, r, t, e), De(r, 2), Bl(r));
							return;
						}
					}
					t = t.return;
				}
				console.error("Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.\n\nError message:\n\n%s", n);
			}
		}
		function Ol(e, t, n) {
			var r = e.pingCache;
			if (r === null) {
				r = e.pingCache = new Ab();
				var i = /* @__PURE__ */ new Set();
				r.set(t, i);
			} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
			i.has(n) || (ax = !0, i.add(n), r = kl.bind(null, e, t, n), Dp && Ll(e, n), t.then(r, r));
		}
		function kl(e, t, n) {
			var r = e.pingCache;
			r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, n & 127 ? 0 > E_ && (T_ = E_ = f_(), D_ = p_("Promise Resolved"), O_ = h_) : n & 4194048 && 0 > L_ && (F_ = L_ = f_(), z_ = p_("Promise Resolved"), R_ = h_), Wc() && J.actQueue === null && console.error("A suspended resource finished loading inside a test, but the event was not wrapped in act(...).\n\nWhen testing, code that resolves suspended data should be wrapped into act(...):\n\nact(() => {\n  /* finish loading suspended data */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act"), Hb === e && (Wb & n) === n && (sx === Rb || sx === Lb && (Wb & 62914560) === Wb && hp() - gx < vx ? (Vb & Mb) === jb && tl(e, 0) : ux |= n, fx === Wb && (fx = 0)), Bl(e);
		}
		function Al(e, t) {
			t === 0 && (t = Te()), e = nr(e, t), e !== null && (De(e, t), Bl(e));
		}
		function jl(e) {
			var t = e.memoizedState, n = 0;
			t !== null && (n = t.retryLane), Al(e, n);
		}
		function Ml(e, t) {
			var n = 0;
			switch (e.tag) {
				case 31:
				case 13:
					var r = e.stateNode, i = e.memoizedState;
					i !== null && (n = i.retryLane);
					break;
				case 19:
					r = e.stateNode;
					break;
				case 22:
					r = e.stateNode._retryCache;
					break;
				default: throw Error("Pinged unknown suspense boundary type. This is probably a bug in React.");
			}
			r !== null && r.delete(t), Al(e, n);
		}
		function Nl(e, t, n) {
			if (t.subtreeFlags & 67117056) for (t = t.child; t !== null;) {
				var r = e, i = t, a = i.type === Df;
				a = n || a, i.tag === 22 ? i.memoizedState === null && (a && i.flags & 8192 ? L(i, Pl, r, i) : i.subtreeFlags & 67108864 && L(i, Nl, r, i, a)) : i.flags & 67108864 ? a && L(i, Pl, r, i) : Nl(r, i, a), t = t.sibling;
			}
		}
		function Pl(e, t) {
			z(!0);
			try {
				wc(t), Vc(t), Ec(e, t.alternate, t, !1), Nc(e, t, 0, null, !1, 0);
			} finally {
				z(!1);
			}
		}
		function Fl(e) {
			var t = !0;
			e.current.mode & (Pg | Fg) || (t = !1), Nl(e, e.current, t);
		}
		function Il(e) {
			if ((Vb & Mb) === jb) {
				var t = e.tag;
				if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
					if (t = E(e) || "ReactComponent", eS !== null) {
						if (eS.has(t)) return;
						eS.add(t);
					} else eS = /* @__PURE__ */ new Set([t]);
					L(e, function() {
						console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.");
					});
				}
			}
		}
		function Ll(e, t) {
			Dp && e.memoizedUpdaters.forEach(function(n) {
				Ne(e, n, t);
			});
		}
		function Rl(e, t) {
			var n = J.actQueue;
			return n === null ? dp(e, t) : (n.push(t), rS);
		}
		function zl(e) {
			Wc() && J.actQueue === null && L(e, function() {
				console.error("An update to %s inside a test was not wrapped in act(...).\n\nWhen testing, code that causes React state updates should be wrapped into act(...):\n\nact(() => {\n  /* fire events that update state */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act", E(e));
			});
		}
		function Bl(e) {
			e !== aS && e.next === null && (aS === null ? iS = aS = e : aS = aS.next = e), cS = !0, J.actQueue === null ? oS || (oS = !0, Jl()) : sS || (sS = !0, Jl());
		}
		function Vl(e, t) {
			if (!lS && cS) {
				lS = !0;
				do
					for (var n = !1, r = iS; r !== null;) {
						if (!t) {
							if (e !== 0) {
								var i = r.pendingLanes;
								if (i === 0) var a = 0;
								else {
									var o = r.suspendedLanes, s = r.pingedLanes;
									a = (1 << 31 - Op(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
								}
								a !== 0 && (n = !0, Kl(r, a));
							} else a = Wb, a = Ce(r, r === Hb ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== $S), !(a & 3) || B(r, a) || (n = !0, Kl(r, a));
						}
						r = r.next;
					}
				while (n);
				lS = !1;
			}
		}
		function Hl() {
			XS = window.event, Ul();
		}
		function Ul() {
			cS = sS = oS = !1;
			var e = 0;
			uS !== 0 && Lu() && (e = uS);
			for (var t = hp(), n = null, r = iS; r !== null;) {
				var i = r.next, a = Wl(r, t);
				a === 0 ? (r.next = null, n === null ? iS = i : n.next = i, i === null && (aS = n)) : (n = r, (e !== 0 || a & 3) && (cS = !0)), r = i;
			}
			Px !== Ox && Px !== Nx || Vl(e, !1), uS !== 0 && (uS = 0);
		}
		function Wl(e, t) {
			for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
				var o = 31 - Op(a), s = 1 << o, c = i[o];
				c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = we(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
			}
			if (t = Hb, n = Wb, n = Ce(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== $S), r = e.callbackNode, n === 0 || e === t && (tx === qb || tx === ex) || e.cancelPendingCommit !== null) return r !== null && ql(r), e.callbackNode = null, e.callbackPriority = 0;
			if (!(n & 3) || B(e, n)) {
				if (t = n & -n, t !== e.callbackPriority || J.actQueue !== null && r !== dS) ql(r);
				else return t;
				switch (Fe(n)) {
					case Pp:
					case Fp:
						n = vp;
						break;
					case Ip:
						n = yp;
						break;
					case Lp:
						n = xp;
						break;
					default: n = yp;
				}
				return r = Gl.bind(null, e), J.actQueue === null ? n = dp(n, r) : (J.actQueue.push(r), n = dS), e.callbackPriority = t, e.callbackNode = n, t;
			}
			return r !== null && ql(r), e.callbackPriority = 2, e.callbackNode = null, 2;
		}
		function Gl(e, t) {
			if ($_ = Q_ = !1, XS = window.event, Px !== Ox && Px !== Nx) return e.callbackNode = null, e.callbackPriority = 0, null;
			var n = e.callbackNode;
			if (Ux === wx && (Ux = Ex), wl() && e.callbackNode !== n) return null;
			var r = Wb;
			return r = Ce(e, e === Hb ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== $S), r === 0 ? null : (Jc(e, r, t), Wl(e, hp()), e.callbackNode != null && e.callbackNode === n ? Gl.bind(null, e) : null);
		}
		function Kl(e, t) {
			if (wl()) return null;
			Q_ = $_, $_ = !1, Jc(e, t, !0);
		}
		function ql(e) {
			e !== dS && e !== null && fp(e);
		}
		function Jl() {
			J.actQueue !== null && J.actQueue.push(function() {
				return Ul(), null;
			}), tC(function() {
				(Vb & (Mb | Nb)) === jb ? Ul() : dp(_p, Hl);
			});
		}
		function Yl() {
			if (uS === 0) {
				var e = nv;
				e === 0 && (e = jp, jp <<= 1, !(jp & 261888) && (jp = 256)), uS = e;
			}
			return uS;
		}
		function Xl(e) {
			return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (R(e, "action"), Jt("" + e));
		}
		function Zl(e, t) {
			var n = t.ownerDocument.createElement("input");
			return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
		}
		function Ql(e, t, n, r, i) {
			if (t === "submit" && n && n.stateNode === i) {
				var a = Xl((i[Bp] || null).action), o = r.submitter;
				o && (t = (t = o[Bp] || null) ? Xl(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
				var s = new eh("action", "action", null, r, i);
				e.push({
					event: s,
					listeners: [{
						instance: null,
						listener: function() {
							if (r.defaultPrevented) {
								if (uS !== 0) {
									var e = o ? Zl(i, o) : new FormData(i), t = {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									};
									Object.freeze(t), wo(n, t, null, e);
								}
							} else typeof a == "function" && (s.preventDefault(), e = o ? Zl(i, o) : new FormData(i), t = {
								pending: !0,
								data: e,
								method: i.method,
								action: a
							}, Object.freeze(t), wo(n, t, a, e));
						},
						currentTarget: i
					}]
				});
			}
		}
		function $l(e, t, n) {
			e.currentTarget = n;
			try {
				t(e);
			} catch (e) {
				ag(e);
			}
			e.currentTarget = null;
		}
		function eu(e, t) {
			t = !!(t & 4);
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				a: {
					var i = void 0, a = r.event;
					if (r = r.listeners, t) for (var o = r.length - 1; 0 <= o; o--) {
						var s = r[o], c = s.instance, l = s.currentTarget;
						if (s = s.listener, c !== i && a.isPropagationStopped()) break a;
						c === null ? $l(a, s, l) : L(c, $l, a, s, l), i = c;
					}
					else for (o = 0; o < r.length; o++) {
						if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== i && a.isPropagationStopped()) break a;
						c === null ? $l(a, s, l) : L(c, $l, a, s, l), i = c;
					}
				}
			}
		}
		function tu(e, t) {
			pS.has(e) || console.error("Did not expect a listenToNonDelegatedEvent() call for \"%s\". This is a bug in React. Please file an issue.", e);
			var n = t[Hp];
			n === void 0 && (n = t[Hp] = /* @__PURE__ */ new Set());
			var r = e + "__bubble";
			n.has(r) || (iu(t, e, 2, !1), n.add(r));
		}
		function nu(e, t, n) {
			pS.has(e) && !t && console.error("Did not expect a listenToNativeEvent() call for \"%s\" in the bubble phase. This is a bug in React. Please file an issue.", e);
			var r = 0;
			t && (r |= 4), iu(n, e, r, t);
		}
		function ru(e) {
			if (!e[mS]) {
				e[mS] = !0, qp.forEach(function(t) {
					t !== "selectionchange" && (pS.has(t) || nu(t, !1, e), nu(t, !0, e));
				});
				var t = e.nodeType === 9 ? e : e.ownerDocument;
				t === null || t[mS] || (t[mS] = !0, nu("selectionchange", !1, t));
			}
		}
		function iu(e, t, n, r) {
			switch (af(t)) {
				case Pp:
					var i = $d;
					break;
				case Fp:
					i = ef;
					break;
				default: i = tf;
			}
			n = i.bind(null, t, n, e), i = void 0, !Jm || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
				capture: !0,
				passive: i
			}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
		}
		function au(e, t, n, r, i) {
			var a = r;
			if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
				if (r === null) return;
				var o = r.tag;
				if (o === 3 || o === 4) {
					var s = r.stateNode.containerInfo;
					if (s === i) break;
					if (o === 4) for (o = r.return; o !== null;) {
						var c = o.tag;
						if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
						o = o.return;
					}
					for (; s !== null;) {
						if (o = ze(s), o === null) return;
						if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
							r = a = o;
							continue a;
						}
						s = s.parentNode;
					}
				}
				r = r.return;
			}
			Qt(function() {
				var r = a, i = Xt(n), o = [];
				a: {
					var s = $h.get(e);
					if (s !== void 0) {
						var c = eh, l = e;
						switch (e) {
							case "keypress": if (tn(n) === 0) break a;
							case "keydown":
							case "keyup":
								c = _h;
								break;
							case "focusin":
								l = "focus", c = lh;
								break;
							case "focusout":
								l = "blur", c = lh;
								break;
							case "beforeblur":
							case "afterblur":
								c = lh;
								break;
							case "click": if (n.button === 2) break a;
							case "auxclick":
							case "dblclick":
							case "mousedown":
							case "mousemove":
							case "mouseup":
							case "mouseout":
							case "mouseover":
							case "contextmenu":
								c = sh;
								break;
							case "drag":
							case "dragend":
							case "dragenter":
							case "dragexit":
							case "dragleave":
							case "dragover":
							case "dragstart":
							case "drop":
								c = ch;
								break;
							case "touchcancel":
							case "touchend":
							case "touchmove":
							case "touchstart":
								c = yh;
								break;
							case Kh:
							case qh:
							case Jh:
								c = uh;
								break;
							case Qh:
								c = bh;
								break;
							case "scroll":
							case "scrollend":
								c = nh;
								break;
							case "wheel":
								c = xh;
								break;
							case "copy":
							case "cut":
							case "paste":
								c = dh;
								break;
							case "gotpointercapture":
							case "lostpointercapture":
							case "pointercancel":
							case "pointerdown":
							case "pointermove":
							case "pointerout":
							case "pointerover":
							case "pointerup":
								c = vh;
								break;
							case "toggle":
							case "beforetoggle": c = Sh;
						}
						var u = !!(t & 4), d = !u && (e === "scroll" || e === "scrollend"), f = u ? s === null ? null : s + "Capture" : s;
						u = [];
						for (var p = r, m; p !== null;) {
							var h = p;
							if (m = h.stateNode, h = h.tag, h !== 5 && h !== 26 && h !== 27 || m === null || f === null || (h = $t(p, f), h != null && u.push(ou(p, h, m))), d) break;
							p = p.return;
						}
						0 < u.length && (s = new c(s, l, null, n, i), o.push({
							event: s,
							listeners: u
						}));
					}
				}
				if (!(t & 7)) {
					a: {
						if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== Um && (l = n.relatedTarget || n.fromElement) && (ze(l) || l[Vp])) break a;
						if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? ze(l) : null, l !== null && (d = x(l), u = l.tag, l !== d || u !== 5 && u !== 27 && u !== 6) && (l = null)) : (c = null, l = r), c !== l)) {
							if (u = sh, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = vh, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = c == null ? s : Ve(c), m = l == null ? s : Ve(l), s = new u(h, p + "leave", c, n, i), s.target = d, s.relatedTarget = m, h = null, ze(i) === r && (u = new u(f, p + "enter", l, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, c && l) b: {
								for (u = cu, f = c, p = l, m = 0, h = f; h; h = u(h)) m++;
								h = 0;
								for (var g = p; g; g = u(g)) h++;
								for (; 0 < m - h;) f = u(f), m--;
								for (; 0 < h - m;) p = u(p), h--;
								for (; m--;) {
									if (f === p || p !== null && f === p.alternate) {
										u = f;
										break b;
									}
									f = u(f), p = u(p);
								}
								u = null;
							}
							else u = null;
							c !== null && lu(o, s, c, u, !1), l !== null && d !== null && lu(o, d, l, u, !0);
						}
					}
					a: {
						if (s = r ? Ve(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var _ = _n;
						else if (fn(s)) {
							if (Ih) _ = Cn;
							else {
								_ = xn;
								var v = bn;
							}
						} else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && Ht(r.elementType) && (_ = _n) : _ = Sn;
						if (_ &&= _(e, r)) {
							mn(o, _, n, i);
							break a;
						}
						v && v(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && st(s, "number", s.value);
					}
					switch (v = r ? Ve(r) : window, e) {
						case "focusin":
							(fn(v) || v.contentEditable === "true") && (zh = v, Bh = r, Vh = null);
							break;
						case "focusout":
							Vh = Bh = zh = null;
							break;
						case "mousedown":
							Hh = !0;
							break;
						case "contextmenu":
						case "mouseup":
						case "dragend":
							Hh = !1, jn(o, n, i);
							break;
						case "selectionchange": if (Rh) break;
						case "keydown":
						case "keyup": jn(o, n, i);
					}
					var y;
					if (Th) b: {
						switch (e) {
							case "compositionstart":
								var b = "onCompositionStart";
								break b;
							case "compositionend":
								b = "onCompositionEnd";
								break b;
							case "compositionupdate":
								b = "onCompositionUpdate";
								break b;
						}
						b = void 0;
					}
					else Mh ? cn(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === wh && (b = "onCompositionStart");
					b && (Oh && n.locale !== "ko" && (Mh || b !== "onCompositionStart" ? b === "onCompositionEnd" && Mh && (y = en()) : (Xm = i, Zm = "value" in Xm ? Xm.value : Xm.textContent, Mh = !0)), v = su(r, b), 0 < v.length && (b = new fh(b, e, null, n, i), o.push({
						event: b,
						listeners: v
					}), y ? b.data = y : (y = ln(n), y !== null && (b.data = y)))), (y = Dh ? un(e, n) : dn(e, n)) && (b = su(r, "onBeforeInput"), 0 < b.length && (v = new ph("onBeforeInput", "beforeinput", null, n, i), o.push({
						event: v,
						listeners: b
					}), v.data = y)), Ql(o, e, r, n, i);
				}
				eu(o, t);
			});
		}
		function ou(e, t, n) {
			return {
				instance: e,
				listener: t,
				currentTarget: n
			};
		}
		function su(e, t) {
			for (var n = t + "Capture", r = []; e !== null;) {
				var i = e, a = i.stateNode;
				if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = $t(e, n), i != null && r.unshift(ou(e, i, a)), i = $t(e, t), i != null && r.push(ou(e, i, a))), e.tag === 3) return r;
				e = e.return;
			}
			return [];
		}
		function cu(e) {
			if (e === null) return null;
			do
				e = e.return;
			while (e && e.tag !== 5 && e.tag !== 27);
			return e || null;
		}
		function lu(e, t, n, r, i) {
			for (var a = t._reactName, o = []; n !== null && n !== r;) {
				var s = n, c = s.alternate, l = s.stateNode;
				if (s = s.tag, c !== null && c === r) break;
				s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = $t(n, a), l != null && o.unshift(ou(n, l, c))) : i || (l = $t(n, a), l != null && o.push(ou(n, l, c)))), n = n.return;
			}
			o.length !== 0 && e.push({
				event: t,
				listeners: o
			});
		}
		function uu(e, t) {
			Gt(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || Im || (Im = !0, e === "select" && t.multiple ? console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
			var n = {
				registrationNameDependencies: Jp,
				possibleRegistrationNames: Yp
			};
			Ht(e) || typeof t.is == "string" || qt(e, t, n), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
		}
		function du(e, t, n, r) {
			t !== n && (n = hu(n), hu(t) !== n && (r[e] = t));
		}
		function fu(e, t, n) {
			t.forEach(function(t) {
				n[xu(t)] = t === "style" ? Su(e) : e.getAttribute(t);
			});
		}
		function pu(e, t) {
			!1 === t ? console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
		}
		function mu(e, t) {
			return e = e.namespaceURI === Om || e.namespaceURI === km ? e.ownerDocument.createElementNS(e.namespaceURI, e.tagName) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
		}
		function hu(e) {
			return ge(e) && (console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.", he(e)), _e(e)), (typeof e == "string" ? e : "" + e).replace(CS, "\n").replace(wS, "");
		}
		function gu(e, t) {
			return t = hu(t), hu(e) === t;
		}
		function _u(e, t, n, r, i, a) {
			switch (n) {
				case "children":
					typeof r == "string" ? (Lt(r, t, !1), t === "body" || t === "textarea" && r === "" || Rt(e, r)) : (typeof r == "number" || typeof r == "bigint") && (Lt("" + r, t, !1), t !== "body" && Rt(e, "" + r));
					break;
				case "className":
					Ye(e, "class", r);
					break;
				case "tabIndex":
					Ye(e, "tabindex", r);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					Ye(e, n, r);
					break;
				case "style":
					Vt(e, r, a);
					break;
				case "data": if (t !== "object") {
					Ye(e, "data", r);
					break;
				}
				case "src":
				case "href":
					if (r === "" && (t !== "a" || n !== "href")) {
						console.error(n === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", n, n), e.removeAttribute(n);
						break;
					}
					if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					R(r, n), r = Jt("" + r), e.setAttribute(n, r);
					break;
				case "action":
				case "formAction":
					if (r != null && (t === "form" ? n === "formAction" ? console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.") : typeof r == "function" && (i.encType == null && i.method == null || bS || (bS = !0, console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.")), i.target == null || yS || (yS = !0, console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."))) : t === "input" || t === "button" ? n === "action" ? console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.") : t !== "input" || i.type === "submit" || i.type === "image" || _S ? t !== "button" || i.type == null || i.type === "submit" || _S ? typeof r == "function" && (i.name == null || vS || (vS = !0, console.error("Cannot specify a \"name\" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.")), i.formEncType == null && i.formMethod == null || bS || (bS = !0, console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.")), i.formTarget == null || yS || (yS = !0, console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."))) : (_S = !0, console.error("A button can only specify a formAction along with type=\"submit\" or no type.")) : (_S = !0, console.error("An input can only specify a formAction along with type=\"submit\" or type=\"image\".")) : console.error(n === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>.")), typeof r == "function") {
						e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
						break;
					}
					if (typeof a == "function" && (n === "formAction" ? (t !== "input" && _u(e, t, "name", i.name, i, null), _u(e, t, "formEncType", i.formEncType, i, null), _u(e, t, "formMethod", i.formMethod, i, null), _u(e, t, "formTarget", i.formTarget, i, null)) : (_u(e, t, "encType", i.encType, i, null), _u(e, t, "method", i.method, i, null), _u(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					R(r, n), r = Jt("" + r), e.setAttribute(n, r);
					break;
				case "onClick":
					r != null && (typeof r != "function" && pu(n, r), e.onclick = Yt);
					break;
				case "onScroll":
					r != null && (typeof r != "function" && pu(n, r), tu("scroll", e));
					break;
				case "onScrollEnd":
					r != null && (typeof r != "function" && pu(n, r), tu("scrollend", e));
					break;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							e.innerHTML = n;
						}
					}
					break;
				case "multiple":
					e.multiple = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "muted":
					e.muted = r && typeof r != "function" && typeof r != "symbol";
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "defaultValue":
				case "defaultChecked":
				case "innerHTML":
				case "ref": break;
				case "autoFocus": break;
				case "xlinkHref":
					if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
						e.removeAttribute("xlink:href");
						break;
					}
					R(r, n), n = Jt("" + r), e.setAttributeNS(TS, "xlink:href", n);
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					r != null && typeof r != "function" && typeof r != "symbol" ? (R(r, n), e.setAttribute(n, "" + r)) : e.removeAttribute(n);
					break;
				case "inert": r !== "" || SS[n] || (SS[n] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", n));
				case "allowFullScreen":
				case "async":
				case "autoPlay":
				case "controls":
				case "default":
				case "defer":
				case "disabled":
				case "disablePictureInPicture":
				case "disableRemotePlayback":
				case "formNoValidate":
				case "hidden":
				case "loop":
				case "noModule":
				case "noValidate":
				case "open":
				case "playsInline":
				case "readOnly":
				case "required":
				case "reversed":
				case "scoped":
				case "seamless":
				case "itemScope":
					r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
					break;
				case "capture":
				case "download":
					!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? (R(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? (R(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "rowSpan":
				case "start":
					r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : (R(r, n), e.setAttribute(n, r));
					break;
				case "popover":
					tu("beforetoggle", e), tu("toggle", e), Je(e, "popover", r);
					break;
				case "xlinkActuate":
					Xe(e, TS, "xlink:actuate", r);
					break;
				case "xlinkArcrole":
					Xe(e, TS, "xlink:arcrole", r);
					break;
				case "xlinkRole":
					Xe(e, TS, "xlink:role", r);
					break;
				case "xlinkShow":
					Xe(e, TS, "xlink:show", r);
					break;
				case "xlinkTitle":
					Xe(e, TS, "xlink:title", r);
					break;
				case "xlinkType":
					Xe(e, TS, "xlink:type", r);
					break;
				case "xmlBase":
					Xe(e, ES, "xml:base", r);
					break;
				case "xmlLang":
					Xe(e, ES, "xml:lang", r);
					break;
				case "xmlSpace":
					Xe(e, ES, "xml:space", r);
					break;
				case "is":
					a != null && console.error("Cannot update the \"is\" prop after it has been initialized."), Je(e, "is", r);
					break;
				case "innerText":
				case "textContent": break;
				case "popoverTarget": xS || typeof r != "object" || !r || (xS = !0, console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", r));
				default: !(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N" ? (n = Ut(n), Je(e, n, r)) : Jp.hasOwnProperty(n) && r != null && typeof r != "function" && pu(n, r);
			}
		}
		function vu(e, t, n, r, i, a) {
			switch (n) {
				case "style":
					Vt(e, r, a);
					break;
				case "dangerouslySetInnerHTML":
					if (r != null) {
						if (typeof r != "object" || !("__html" in r)) throw Error("`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information.");
						if (n = r.__html, n != null) {
							if (i.children != null) throw Error("Can only set one of `children` or `props.dangerouslySetInnerHTML`.");
							e.innerHTML = n;
						}
					}
					break;
				case "children":
					typeof r == "string" ? Rt(e, r) : (typeof r == "number" || typeof r == "bigint") && Rt(e, "" + r);
					break;
				case "onScroll":
					r != null && (typeof r != "function" && pu(n, r), tu("scroll", e));
					break;
				case "onScrollEnd":
					r != null && (typeof r != "function" && pu(n, r), tu("scrollend", e));
					break;
				case "onClick":
					r != null && (typeof r != "function" && pu(n, r), e.onclick = Yt);
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref": break;
				case "innerText":
				case "textContent": break;
				default: if (Jp.hasOwnProperty(n)) r != null && typeof r != "function" && pu(n, r);
				else a: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), a = e[Bp] || null, a = a == null ? null : a[n], typeof a == "function" && e.removeEventListener(t, a, i), typeof r == "function")) {
						typeof a != "function" && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
						break a;
					}
					n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Je(e, n, r);
				}
			}
		}
		function yu(e, t, n) {
			switch (uu(t, n), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "img":
					tu("error", e), tu("load", e);
					var r = !1, i = !1, a;
					for (a in n) if (n.hasOwnProperty(a)) {
						var o = n[a];
						if (o != null) switch (a) {
							case "src":
								r = !0;
								break;
							case "srcSet":
								i = !0;
								break;
							case "children":
							case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							default: _u(e, t, a, o, n, null);
						}
					}
					i && _u(e, t, "srcSet", n.srcSet, n, null), r && _u(e, t, "src", n.src, n, null);
					return;
				case "input":
					Ge("input", n), tu("invalid", e);
					var s = a = o = i = null, c = null, l = null;
					for (r in n) if (n.hasOwnProperty(r)) {
						var u = n[r];
						if (u != null) switch (r) {
							case "name":
								i = u;
								break;
							case "type":
								o = u;
								break;
							case "checked":
								c = u;
								break;
							case "defaultChecked":
								l = u;
								break;
							case "value":
								a = u;
								break;
							case "defaultValue":
								s = u;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (u != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: _u(e, t, r, u, n, null);
						}
					}
					it(e, n), ot(e, a, s, c, l, o, i, !1);
					return;
				case "select":
					for (i in Ge("select", n), tu("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i], s != null)) switch (i) {
						case "value":
							a = s;
							break;
						case "defaultValue":
							o = s;
							break;
						case "multiple": r = s;
						default: _u(e, t, i, s, n, null);
					}
					dt(e, n), t = a, n = o, e.multiple = !!r, t == null ? n != null && ut(e, !!r, n, !0) : ut(e, !!r, t, !1);
					return;
				case "textarea":
					for (o in Ge("textarea", n), tu("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o], s != null)) switch (o) {
						case "value":
							r = s;
							break;
						case "defaultValue":
							i = s;
							break;
						case "children":
							a = s;
							break;
						case "dangerouslySetInnerHTML":
							if (s != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: _u(e, t, o, s, n, null);
					}
					ft(e, n), mt(e, r, i, a);
					return;
				case "option":
					for (c in ct(e, n), n) if (n.hasOwnProperty(c) && (r = n[c], r != null)) switch (c) {
						case "selected":
							e.selected = r && typeof r != "function" && typeof r != "symbol";
							break;
						default: _u(e, t, c, r, n, null);
					}
					return;
				case "dialog":
					tu("beforetoggle", e), tu("toggle", e), tu("cancel", e), tu("close", e);
					break;
				case "iframe":
				case "object":
					tu("load", e);
					break;
				case "video":
				case "audio":
					for (r = 0; r < fS.length; r++) tu(fS[r], e);
					break;
				case "image":
					tu("error", e), tu("load", e);
					break;
				case "details":
					tu("toggle", e);
					break;
				case "embed":
				case "source":
				case "link": tu("error", e), tu("load", e);
				case "area":
				case "base":
				case "br":
				case "col":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "track":
				case "wbr":
				case "menuitem":
					for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML": throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
						default: _u(e, t, l, r, n, null);
					}
					return;
				default: if (Ht(t)) {
					for (u in n) n.hasOwnProperty(u) && (r = n[u], r !== void 0 && vu(e, t, u, r, n, void 0));
					return;
				}
			}
			for (s in n) n.hasOwnProperty(s) && (r = n[s], r != null && _u(e, t, s, r, n, null));
		}
		function bu(e, t, n, r) {
			switch (uu(t, r), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "input":
					var i = null, a = null, o = null, s = null, c = null, l = null, u = null;
					for (p in n) {
						var d = n[p];
						if (n.hasOwnProperty(p) && d != null) switch (p) {
							case "checked": break;
							case "value": break;
							case "defaultValue": c = d;
							default: r.hasOwnProperty(p) || _u(e, t, p, null, r, d);
						}
					}
					for (var f in r) {
						var p = r[f];
						if (d = n[f], r.hasOwnProperty(f) && (p != null || d != null)) switch (f) {
							case "type":
								a = p;
								break;
							case "name":
								i = p;
								break;
							case "checked":
								l = p;
								break;
							case "defaultChecked":
								u = p;
								break;
							case "value":
								o = p;
								break;
							case "defaultValue":
								s = p;
								break;
							case "children":
							case "dangerouslySetInnerHTML":
								if (p != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
								break;
							default: p !== d && _u(e, t, f, p, r, d);
						}
					}
					t = n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null, r = r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null, t || !r || gS || (console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), gS = !0), !t || r || hS || (console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), hS = !0), at(e, o, s, c, l, u, a, i);
					return;
				case "select":
					for (a in p = o = s = f = null, n) if (c = n[a], n.hasOwnProperty(a) && c != null) switch (a) {
						case "value": break;
						case "multiple": p = c;
						default: r.hasOwnProperty(a) || _u(e, t, a, null, r, c);
					}
					for (i in r) if (a = r[i], c = n[i], r.hasOwnProperty(i) && (a != null || c != null)) switch (i) {
						case "value":
							f = a;
							break;
						case "defaultValue":
							s = a;
							break;
						case "multiple": o = a;
						default: a !== c && _u(e, t, i, a, r, c);
					}
					r = s, t = o, n = p, f == null ? !!n != !!t && (r == null ? ut(e, !!t, t ? [] : "", !1) : ut(e, !!t, r, !0)) : ut(e, !!t, f, !1);
					return;
				case "textarea":
					for (s in p = f = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
						case "value": break;
						case "children": break;
						default: _u(e, t, s, null, r, i);
					}
					for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
						case "value":
							f = i;
							break;
						case "defaultValue":
							p = i;
							break;
						case "children": break;
						case "dangerouslySetInnerHTML":
							if (i != null) throw Error("`dangerouslySetInnerHTML` does not make sense on <textarea>.");
							break;
						default: i !== a && _u(e, t, o, i, r, a);
					}
					pt(e, f, p);
					return;
				case "option":
					for (var m in n) if (f = n[m], n.hasOwnProperty(m) && f != null && !r.hasOwnProperty(m)) switch (m) {
						case "selected":
							e.selected = !1;
							break;
						default: _u(e, t, m, null, r, f);
					}
					for (c in r) if (f = r[c], p = n[c], r.hasOwnProperty(c) && f !== p && (f != null || p != null)) switch (c) {
						case "selected":
							e.selected = f && typeof f != "function" && typeof f != "symbol";
							break;
						default: _u(e, t, c, f, r, p);
					}
					return;
				case "img":
				case "link":
				case "area":
				case "base":
				case "br":
				case "col":
				case "embed":
				case "hr":
				case "keygen":
				case "meta":
				case "param":
				case "source":
				case "track":
				case "wbr":
				case "menuitem":
					for (var h in n) f = n[h], n.hasOwnProperty(h) && f != null && !r.hasOwnProperty(h) && _u(e, t, h, null, r, f);
					for (l in r) if (f = r[l], p = n[l], r.hasOwnProperty(l) && f !== p && (f != null || p != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML":
							if (f != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							break;
						default: _u(e, t, l, f, r, p);
					}
					return;
				default: if (Ht(t)) {
					for (var g in n) f = n[g], n.hasOwnProperty(g) && f !== void 0 && !r.hasOwnProperty(g) && vu(e, t, g, void 0, r, f);
					for (u in r) f = r[u], p = n[u], !r.hasOwnProperty(u) || f === p || f === void 0 && p === void 0 || vu(e, t, u, f, r, p);
					return;
				}
			}
			for (var _ in n) f = n[_], n.hasOwnProperty(_) && f != null && !r.hasOwnProperty(_) && _u(e, t, _, null, r, f);
			for (d in r) f = r[d], p = n[d], !r.hasOwnProperty(d) || f === p || f == null && p == null || _u(e, t, d, f, r, p);
		}
		function xu(e) {
			switch (e) {
				case "class": return "className";
				case "for": return "htmlFor";
				default: return e;
			}
		}
		function Su(e) {
			var t = {};
			e = e.style;
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				t[r] = e.getPropertyValue(r);
			}
			return t;
		}
		function Cu(e, t, n) {
			if (t != null && typeof t != "object") console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			else {
				var r, i = r = "", a;
				for (a in t) if (t.hasOwnProperty(a)) {
					var o = t[a];
					o != null && typeof o != "boolean" && o !== "" && (a.indexOf("--") === 0 ? (ve(o, a), r += i + a + ":" + ("" + o).trim()) : typeof o != "number" || o === 0 || Dm.has(a) ? (ve(o, a), r += i + a.replace(_m, "-$1").toLowerCase().replace(vm, "-ms-") + ":" + ("" + o).trim()) : r += i + a.replace(_m, "-$1").toLowerCase().replace(vm, "-ms-") + ":" + o + "px", i = ";");
				}
				r ||= null, t = e.getAttribute("style"), t !== r && (r = hu(r), hu(t) !== r && (n.style = Su(e)));
			}
		}
		function wu(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (R(r, t), e === "" + r) return;
			}
			du(t, e, r, a);
		}
		function Tu(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) {
				switch (typeof r) {
					case "function":
					case "symbol": return;
				}
				if (!r) return;
			} else switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (r) return;
			}
			du(t, e, r, a);
		}
		function Eu(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (R(r, n), e === "" + r) return;
			}
			du(t, e, r, a);
		}
		function Du(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
				default: if (isNaN(r)) return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (!isNaN(r) && (R(r, t), e === "" + r)) return;
			}
			du(t, e, r, a);
		}
		function Ou(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol":
				case "boolean": break;
				default: if (R(r, t), n = Jt("" + r), e === n) return;
			}
			du(t, e, r, a);
		}
		function ku(e, t, n, r) {
			for (var i = {}, a = /* @__PURE__ */ new Set(), o = e.attributes, s = 0; s < o.length; s++) switch (o[s].name.toLowerCase()) {
				case "value": break;
				case "checked": break;
				case "selected": break;
				default: a.add(o[s].name);
			}
			if (Ht(t)) {
				for (var c in n) if (n.hasOwnProperty(c)) {
					var l = n[c];
					if (l != null) {
						if (Jp.hasOwnProperty(c)) typeof l != "function" && pu(c, l);
						else if (!0 !== n.suppressHydrationWarning) switch (c) {
							case "children":
								typeof l != "string" && typeof l != "number" || du("children", e.textContent, l, i);
								continue;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "defaultValue":
							case "defaultChecked":
							case "innerHTML":
							case "ref": continue;
							case "dangerouslySetInnerHTML":
								o = e.innerHTML, l = l ? l.__html : void 0, l != null && (l = mu(e, l), du(c, o, l, i));
								continue;
							case "style":
								a.delete(c), Cu(e, l, i);
								continue;
							case "offsetParent":
							case "offsetTop":
							case "offsetLeft":
							case "offsetWidth":
							case "offsetHeight":
							case "isContentEditable":
							case "outerText":
							case "outerHTML":
								a.delete(c.toLowerCase()), console.error("Assignment to read-only property will result in a no-op: `%s`", c);
								continue;
							case "className":
								a.delete("class"), o = qe(e, "class", l), du("className", o, l, i);
								continue;
							default: r.context === US && t !== "svg" && t !== "math" ? a.delete(c.toLowerCase()) : a.delete(c), o = qe(e, c, l), du(c, o, l, i);
						}
					}
				}
			} else for (l in n) if (n.hasOwnProperty(l) && (c = n[l], c != null)) {
				if (Jp.hasOwnProperty(l)) typeof c != "function" && pu(l, c);
				else if (!0 !== n.suppressHydrationWarning) switch (l) {
					case "children":
						typeof c != "string" && typeof c != "number" || du("children", e.textContent, c, i);
						continue;
					case "suppressContentEditableWarning":
					case "suppressHydrationWarning":
					case "value":
					case "checked":
					case "selected":
					case "defaultValue":
					case "defaultChecked":
					case "innerHTML":
					case "ref": continue;
					case "dangerouslySetInnerHTML":
						o = e.innerHTML, c = c ? c.__html : void 0, c != null && (c = mu(e, c), o !== c && (i[l] = { __html: o }));
						continue;
					case "className":
						wu(e, l, "class", c, a, i);
						continue;
					case "tabIndex":
						wu(e, l, "tabindex", c, a, i);
						continue;
					case "style":
						a.delete(l), Cu(e, c, i);
						continue;
					case "multiple":
						a.delete(l), du(l, e.multiple, c, i);
						continue;
					case "muted":
						a.delete(l), du(l, e.muted, c, i);
						continue;
					case "autoFocus":
						a.delete("autofocus"), du(l, e.autofocus, c, i);
						continue;
					case "data": if (t !== "object") {
						a.delete(l), o = e.getAttribute("data"), du(l, o, c, i);
						continue;
					}
					case "src":
					case "href":
						if (!(c !== "" || t === "a" && l === "href" || t === "object" && l === "data")) {
							console.error(l === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", l, l);
							continue;
						}
						Ou(e, l, l, c, a, i);
						continue;
					case "action":
					case "formAction":
						if (o = e.getAttribute(l), typeof c == "function") {
							a.delete(l.toLowerCase()), l === "formAction" ? (a.delete("name"), a.delete("formenctype"), a.delete("formmethod"), a.delete("formtarget")) : (a.delete("enctype"), a.delete("method"), a.delete("target"));
							continue;
						}
						if (o === DS) {
							a.delete(l.toLowerCase()), du(l, "function", c, i);
							continue;
						}
						Ou(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "xlinkHref":
						Ou(e, l, "xlink:href", c, a, i);
						continue;
					case "contentEditable":
						Eu(e, l, "contenteditable", c, a, i);
						continue;
					case "spellCheck":
						Eu(e, l, "spellcheck", c, a, i);
						continue;
					case "draggable":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
						Eu(e, l, l, c, a, i);
						continue;
					case "allowFullScreen":
					case "async":
					case "autoPlay":
					case "controls":
					case "default":
					case "defer":
					case "disabled":
					case "disablePictureInPicture":
					case "disableRemotePlayback":
					case "formNoValidate":
					case "hidden":
					case "loop":
					case "noModule":
					case "noValidate":
					case "open":
					case "playsInline":
					case "readOnly":
					case "required":
					case "reversed":
					case "scoped":
					case "seamless":
					case "itemScope":
						Tu(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "capture":
					case "download":
						a: {
							s = e;
							var u = o = l, d = i;
							if (a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol": break a;
								default: if (!1 === c) break a;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol": break;
								case "boolean":
									if (!0 === c && s === "") break a;
									break;
								default: if (R(c, o), s === "" + c) break a;
							}
							du(o, s, c, d);
						}
						continue;
					case "cols":
					case "rows":
					case "size":
					case "span":
						a: {
							if (s = e, u = o = l, d = i, a.delete(u), s = s.getAttribute(u), s === null) switch (typeof c) {
								case "undefined":
								case "function":
								case "symbol":
								case "boolean": break a;
								default: if (isNaN(c) || 1 > c) break a;
							}
							else if (c != null) switch (typeof c) {
								case "function":
								case "symbol":
								case "boolean": break;
								default: if (!(isNaN(c) || 1 > c) && (R(c, o), s === "" + c)) break a;
							}
							du(o, s, c, d);
						}
						continue;
					case "rowSpan":
						Du(e, l, "rowspan", c, a, i);
						continue;
					case "start":
						Du(e, l, l, c, a, i);
						continue;
					case "xHeight":
						wu(e, l, "x-height", c, a, i);
						continue;
					case "xlinkActuate":
						wu(e, l, "xlink:actuate", c, a, i);
						continue;
					case "xlinkArcrole":
						wu(e, l, "xlink:arcrole", c, a, i);
						continue;
					case "xlinkRole":
						wu(e, l, "xlink:role", c, a, i);
						continue;
					case "xlinkShow":
						wu(e, l, "xlink:show", c, a, i);
						continue;
					case "xlinkTitle":
						wu(e, l, "xlink:title", c, a, i);
						continue;
					case "xlinkType":
						wu(e, l, "xlink:type", c, a, i);
						continue;
					case "xmlBase":
						wu(e, l, "xml:base", c, a, i);
						continue;
					case "xmlLang":
						wu(e, l, "xml:lang", c, a, i);
						continue;
					case "xmlSpace":
						wu(e, l, "xml:space", c, a, i);
						continue;
					case "inert":
						c !== "" || SS[l] || (SS[l] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", l)), Tu(e, l, l, c, a, i);
						continue;
					default: if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") {
						s = Ut(l), o = !1, r.context === US && t !== "svg" && t !== "math" ? a.delete(s.toLowerCase()) : (u = l.toLowerCase(), u = jm.hasOwnProperty(u) && jm[u] || null, u !== null && u !== l && (o = !0, a.delete(u)), a.delete(s));
						a: if (u = e, d = s, s = c, Ke(d)) {
							if (u.hasAttribute(d)) u = u.getAttribute(d), R(s, d), s = u === "" + s ? s : u;
							else {
								switch (typeof s) {
									case "function":
									case "symbol": break a;
									case "boolean": if (u = d.toLowerCase().slice(0, 5), u !== "data-" && u !== "aria-") break a;
								}
								s = s === void 0 ? void 0 : null;
							}
						} else s = void 0;
						o || du(l, s, c, i);
					}
				}
			}
			return 0 < a.size && !0 !== n.suppressHydrationWarning && fu(e, a, i), Object.keys(i).length === 0 ? null : i;
		}
		function Au(e, t) {
			switch (e.length) {
				case 0: return "";
				case 1: return e[0];
				case 2: return e[0] + " " + t + " " + e[1];
				default: return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
			}
		}
		function ju(e) {
			switch (e) {
				case "css":
				case "script":
				case "font":
				case "img":
				case "image":
				case "input":
				case "link": return !0;
				default: return !1;
			}
		}
		function Mu() {
			if (typeof performance.getEntriesByType == "function") {
				for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
					var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
					if (a && s && ju(o)) {
						for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
							var c = n[r], l = c.startTime;
							if (l > s) break;
							var u = c.transferSize, d = c.initiatorType;
							u && ju(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
						}
						if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
					}
				}
				if (0 < e) return t / e / 1e6;
			}
			return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
		}
		function Nu(e) {
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function Pu(e) {
			switch (e) {
				case km: return WS;
				case Om: return GS;
				default: return US;
			}
		}
		function Fu(e, t) {
			if (e === US) switch (t) {
				case "svg": return WS;
				case "math": return GS;
				default: return US;
			}
			return e === WS && t === "foreignObject" ? US : e;
		}
		function Iu(e, t) {
			return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
		}
		function Lu() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== YS && (YS = e, !0) : (YS = null, !1);
		}
		function Ru() {
			var e = window.event;
			return e && e !== XS ? e.type : null;
		}
		function zu() {
			var e = window.event;
			return e && e !== XS ? e.timeStamp : -1.1;
		}
		function Bu(e) {
			setTimeout(function() {
				throw e;
			});
		}
		function Vu(e, t, n) {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && e.focus();
					break;
				case "img": n.src ? e.src = n.src : n.srcSet && (e.srcset = n.srcSet);
			}
		}
		function Hu() {}
		function Uu(e, t, n, r) {
			bu(e, t, n, r), e[Bp] = r;
		}
		function Wu(e) {
			Rt(e, "");
		}
		function Gu(e, t, n) {
			e.nodeValue = n;
		}
		function Ku(e) {
			if (!e.__reactWarnedAboutChildrenConflict) {
				var t = e[Bp] || null;
				if (t !== null) {
					var n = Be(e);
					n !== null && (typeof t.children == "string" || typeof t.children == "number" ? (e.__reactWarnedAboutChildrenConflict = !0, L(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"children\" text content using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})) : t.dangerouslySetInnerHTML != null && (e.__reactWarnedAboutChildrenConflict = !0, L(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"dangerouslySetInnerHTML\" using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})));
				}
			}
		}
		function qu(e) {
			return e === "head";
		}
		function Ju(e, t) {
			e.removeChild(t);
		}
		function Yu(e, t) {
			(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
		}
		function Xu(e, t) {
			var n = t, r = 0;
			do {
				var i = n.nextSibling;
				if (e.removeChild(n), i && i.nodeType === 8) {
					if (n = i.data, n === MS || n === AS) {
						if (r === 0) {
							e.removeChild(i), hf(t);
							return;
						}
						r--;
					} else if (n === jS || n === NS || n === PS || n === FS || n === kS) r++;
					else if (n === IS) xd(e.ownerDocument.documentElement);
					else if (n === RS) {
						n = e.ownerDocument.head, xd(n);
						for (var a = n.firstChild; a;) {
							var o = a.nextSibling, s = a.nodeName;
							a[Kp] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
						}
					} else n === LS && xd(e.ownerDocument.body);
				}
				n = i;
			} while (n);
			hf(t);
		}
		function Zu(e, t) {
			var n = e;
			e = 0;
			do {
				var r = n.nextSibling;
				if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
					if (n = r.data, n === MS) {
						if (e === 0) break;
						e--;
					} else n !== jS && n !== NS && n !== PS && n !== FS || e++;
				}
				n = r;
			} while (n);
		}
		function Qu(e) {
			Zu(e, !0);
		}
		function $u(e) {
			e = e.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
		}
		function ed(e) {
			e.nodeValue = "";
		}
		function td(e) {
			Zu(e, !1);
		}
		function nd(e, t) {
			t = t[HS], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
		}
		function rd(e, t) {
			e.nodeValue = t;
		}
		function id(e) {
			var t = e.firstChild;
			for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
				var n = t;
				switch (t = t.nextSibling, n.nodeName) {
					case "HTML":
					case "HEAD":
					case "BODY":
						id(n), Re(n);
						continue;
					case "SCRIPT":
					case "STYLE": continue;
					case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
				}
				e.removeChild(n);
			}
		}
		function ad(e, t, n, r) {
			for (; e.nodeType === 1;) {
				var i = n;
				if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
					if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
				} else if (!r) {
					if (t === "input" && e.type === "hidden") {
						R(i.name, "name");
						var a = i.name == null ? null : "" + i.name;
						if (i.type === "hidden" && e.getAttribute("name") === a) return e;
					} else return e;
				} else if (!e[Kp]) switch (t) {
					case "meta":
						if (!e.hasAttribute("itemprop")) break;
						return e;
					case "link":
						if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
						return e;
					case "style":
						if (e.hasAttribute("data-precedence")) break;
						return e;
					case "script":
						if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
						return e;
					default: return e;
				}
				if (e = dd(e.nextSibling), e === null) break;
			}
			return null;
		}
		function od(e, t, n) {
			if (t === "") return null;
			for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = dd(e.nextSibling), e === null)) return null;
			return e;
		}
		function sd(e, t) {
			for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = dd(e.nextSibling), e === null)) return null;
			return e;
		}
		function cd(e) {
			return e.data === NS || e.data === PS;
		}
		function ld(e) {
			return e.data === FS || e.data === NS && e.ownerDocument.readyState !== VS;
		}
		function ud(e, t) {
			var n = e.ownerDocument;
			if (e.data === PS) e._reactRetry = t;
			else if (e.data !== NS || n.readyState !== VS) t();
			else {
				var r = function() {
					t(), n.removeEventListener("DOMContentLoaded", r);
				};
				n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
			}
		}
		function dd(e) {
			for (; e != null; e = e.nextSibling) {
				var t = e.nodeType;
				if (t === 1 || t === 3) break;
				if (t === 8) {
					if (t = e.data, t === jS || t === FS || t === NS || t === PS || t === kS || t === zS || t === BS) break;
					if (t === MS || t === AS) return null;
				}
			}
			return e;
		}
		function fd(e) {
			if (e.nodeType === 1) {
				for (var t = e.nodeName.toLowerCase(), n = {}, r = e.attributes, i = 0; i < r.length; i++) {
					var a = r[i];
					n[xu(a.name)] = a.name.toLowerCase() === "style" ? Su(e) : a.value;
				}
				return {
					type: t,
					props: n
				};
			}
			return e.nodeType === 8 ? e.data === kS ? {
				type: "Activity",
				props: {}
			} : {
				type: "Suspense",
				props: {}
			} : e.nodeValue;
		}
		function pd(e, t, n) {
			return n === null || !0 !== n[OS] ? (e.nodeValue === t ? e = null : (t = hu(t), e = hu(e.nodeValue) === t ? null : e.nodeValue), e) : null;
		}
		function md(e) {
			e = e.nextSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === MS || n === AS) {
						if (t === 0) return dd(e.nextSibling);
						t--;
					} else n !== jS && n !== FS && n !== NS && n !== PS && n !== kS || t++;
				}
				e = e.nextSibling;
			}
			return null;
		}
		function hd(e) {
			e = e.previousSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === jS || n === FS || n === NS || n === PS || n === kS) {
						if (t === 0) return e;
						t--;
					} else n !== MS && n !== AS || t++;
				}
				e = e.previousSibling;
			}
			return null;
		}
		function gd(e) {
			hf(e);
		}
		function _d(e) {
			hf(e);
		}
		function vd(e) {
			hf(e);
		}
		function yd(e, t, n, r, i) {
			switch (i && It(e, r.ancestorInfo), t = Nu(n), e) {
				case "html":
					if (e = t.documentElement, !e) throw Error("React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "head":
					if (e = t.head, !e) throw Error("React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				case "body":
					if (e = t.body, !e) throw Error("React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page.");
					return e;
				default: throw Error("resolveSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
		}
		function bd(e, t, n, r) {
			if (!n[Vp] && Be(n)) {
				var i = n.tagName.toLowerCase();
				console.error("You are mounting a new %s component when a previous one has not first unmounted. It is an error to render more than one %s component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <%s> and if you need to mount a new one, ensure any previous ones have unmounted first.", i, i, i);
			}
			switch (e) {
				case "html":
				case "head":
				case "body": break;
				default: console.error("acquireSingletonInstance was called with an element type that is not supported. This is a bug in React.");
			}
			for (i = n.attributes; i.length;) n.removeAttributeNode(i[0]);
			yu(n, e, t), n[zp] = r, n[Bp] = t;
		}
		function xd(e) {
			for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
			Re(e);
		}
		function Sd(e) {
			return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
		}
		function Cd(e, t, n) {
			var r = dC;
			if (r && typeof t == "string" && t) {
				var i = rt(t);
				i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), lC.has(i) || (lC.add(i), e = {
					rel: e,
					crossOrigin: n,
					href: t
				}, r.querySelector(i) === null && (t = r.createElement("link"), yu(t, "link", e), Ue(t), r.head.appendChild(t)));
			}
		}
		function wd(e, t, n, r) {
			var i = (i = Jf.current) ? Sd(i) : null;
			if (!i) throw Error("\"resourceRoot\" was expected to exist. This is a bug in React.");
			switch (e) {
				case "meta":
				case "title": return null;
				case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = K(n.href), t = He(i).hoistableStyles, r = t.get(n), r || (r = {
					type: "style",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				case "link":
					if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
						e = K(n.href);
						var a = He(i).hoistableStyles, o = a.get(e);
						if (!o && (i = i.ownerDocument || i, o = {
							type: "stylesheet",
							instance: null,
							count: 0,
							state: {
								loading: rC,
								preload: null
							}
						}, a.set(e, o), (a = i.querySelector(Ed(e))) && !a._p && (o.instance = a, o.state.loading = iC | sC), !cC.has(e))) {
							var s = {
								rel: "preload",
								as: "style",
								href: n.href,
								crossOrigin: n.crossOrigin,
								integrity: n.integrity,
								media: n.media,
								hrefLang: n.hrefLang,
								referrerPolicy: n.referrerPolicy
							};
							cC.set(e, s), a || Od(i, e, s, o.state);
						}
						if (t && r === null) throw n = "\n\n  - " + Td(t) + "\n  + " + Td(n), Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
						return o;
					}
					if (t && r !== null) throw n = "\n\n  - " + Td(t) + "\n  + " + Td(n), Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
					return null;
				case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = kd(n), t = He(i).hoistableScripts, r = t.get(n), r || (r = {
					type: "script",
					instance: null,
					count: 0,
					state: null
				}, t.set(n, r)), r) : {
					type: "void",
					instance: null,
					count: 0,
					state: null
				};
				default: throw Error("getResource encountered a type it did not expect: \"" + e + "\". this is a bug in React.");
			}
		}
		function Td(e) {
			var t = 0, n = "<link";
			return typeof e.rel == "string" ? (t++, n += " rel=\"" + e.rel + "\"") : up.call(e, "rel") && (t++, n += " rel=\"" + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + "\""), typeof e.href == "string" ? (t++, n += " href=\"" + e.href + "\"") : up.call(e, "href") && (t++, n += " href=\"" + (e.href === null ? "null" : "invalid type " + typeof e.href) + "\""), typeof e.precedence == "string" ? (t++, n += " precedence=\"" + e.precedence + "\"") : up.call(e, "precedence") && (t++, n += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (n += " ..."), n + " />";
		}
		function K(e) {
			return "href=\"" + rt(e) + "\"";
		}
		function Ed(e) {
			return "link[rel=\"stylesheet\"][" + e + "]";
		}
		function Dd(e) {
			return q({}, e, {
				"data-precedence": e.precedence,
				precedence: null
			});
		}
		function Od(e, t, n, r) {
			e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = iC : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
				return r.loading |= iC;
			}), t.addEventListener("error", function() {
				return r.loading |= aC;
			}), yu(t, "link", n), Ue(t), e.head.appendChild(t));
		}
		function kd(e) {
			return "[src=\"" + rt(e) + "\"]";
		}
		function Ad(e) {
			return "script[async]" + e;
		}
		function jd(e, t, n) {
			if (t.count++, t.instance === null) switch (t.type) {
				case "style":
					var r = e.querySelector("style[data-href~=\"" + rt(n.href) + "\"]");
					if (r) return t.instance = r, Ue(r), r;
					var i = q({}, n, {
						"data-href": n.href,
						"data-precedence": n.precedence,
						href: null,
						precedence: null
					});
					return r = (e.ownerDocument || e).createElement("style"), Ue(r), yu(r, "style", i), Md(r, n.precedence, e), t.instance = r;
				case "stylesheet":
					i = K(n.href);
					var a = e.querySelector(Ed(i));
					if (a) return t.state.loading |= sC, t.instance = a, Ue(a), a;
					r = Dd(n), (i = cC.get(i)) && Nd(r, i), a = (e.ownerDocument || e).createElement("link"), Ue(a);
					var o = a;
					return o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), yu(a, "link", r), t.state.loading |= sC, Md(a, n.precedence, e), t.instance = a;
				case "script": return a = kd(n.src), (i = e.querySelector(Ad(a))) ? (t.instance = i, Ue(i), i) : (r = n, (i = cC.get(a)) && (r = q({}, n), Pd(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), Ue(i), yu(i, "link", r), e.head.appendChild(i), t.instance = i);
				case "void": return null;
				default: throw Error("acquireResource encountered a resource type it did not expect: \"" + t.type + "\". this is a bug in React.");
			}
			else t.type === "stylesheet" && (t.state.loading & sC) === rC && (r = t.instance, t.state.loading |= sC, Md(r, n.precedence, e));
			return t.instance;
		}
		function Md(e, t, n) {
			for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
				var s = r[o];
				if (s.dataset.precedence === t) a = s;
				else if (a !== i) break;
			}
			a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
		}
		function Nd(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
		}
		function Pd(e, t) {
			e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
		}
		function Fd(e, t, n) {
			if (fC === null) {
				var r = /* @__PURE__ */ new Map(), i = fC = /* @__PURE__ */ new Map();
				i.set(n, r);
			} else i = fC, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
			if (r.has(e)) return r;
			for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
				var a = n[i];
				if (!(a[Kp] || a[zp] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== km) {
					var o = a.getAttribute(t) || "";
					o = e + o;
					var s = r.get(o);
					s ? s.push(a) : r.set(o, [a]);
				}
			}
			return r;
		}
		function Id(e, t, n) {
			e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
		}
		function Ld(e, t, n) {
			var r = !n.ancestorInfo.containerTagInScope;
			if (n.context === WS || t.itemProp != null) return !r || t.itemProp == null || e !== "meta" && e !== "title" && e !== "style" && e !== "link" && e !== "script" || console.error("Cannot render a <%s> outside the main document if it has an `itemProp` prop. `itemProp` suggests the tag belongs to an `itemScope` which can appear anywhere in the DOM. If you were intending for React to hoist this <%s> remove the `itemProp` prop. Otherwise, try moving this tag into the <head> or <body> of the Document.", e, e), !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") {
						r && console.error("Cannot render a <style> outside the main document without knowing its precedence and a unique href key. React can hoist and deduplicate <style> tags if you provide a `precedence` prop along with an `href` prop that does not conflict with the `href` values used in any other hoisted <style> or <link rel=\"stylesheet\" ...> tags.  Note that hoisting <style> tags is considered an advanced feature that most will not use directly. Consider moving the <style> tag to the <head> or consider adding a `precedence=\"default\"` and `href=\"some unique resource identifier\"`.");
						break;
					}
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) {
						if (t.rel === "stylesheet" && typeof t.precedence == "string") {
							e = t.href;
							var i = t.onError, a = t.disabled;
							n = [], t.onLoad && n.push("`onLoad`"), i && n.push("`onError`"), a != null && n.push("`disabled`"), i = Au(n, "and"), i += n.length === 1 ? " prop" : " props", a = n.length === 1 ? "an " + i : "the " + i, n.length && console.error("React encountered a <link rel=\"stylesheet\" href=\"%s\" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.", e, a, i);
						}
						r && (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" ? console.error("Cannot render a <link> outside the main document without a `rel` and `href` prop. Try adding a `rel` and/or `href` prop to this <link> or moving the link into the <head> tag") : (t.onError || t.onLoad) && console.error("Cannot render a <link> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>."));
						break;
					}
					switch (t.rel) {
						case "stylesheet": return e = t.precedence, t = t.disabled, typeof e != "string" && r && console.error("Cannot render a <link rel=\"stylesheet\" /> outside the main document without knowing its precedence. Consider adding precedence=\"default\" or moving it into the root <head> tag."), typeof e == "string" && t == null;
						default: return !0;
					}
				case "script":
					if (e = t.async && typeof t.async != "function" && typeof t.async != "symbol", !e || t.onLoad || t.onError || !t.src || typeof t.src != "string") {
						r && (e ? t.onLoad || t.onError ? console.error("Cannot render a <script> with onLoad or onError listeners outside the main document. Try removing onLoad={...} and onError={...} or moving it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a <script> outside the main document without `async={true}` and a non-empty `src` prop. Ensure there is a valid `src` and either make the script async or move it into the root <head> tag or somewhere in the <body>.") : console.error("Cannot render a sync or defer <script> outside the main document without knowing its order. Try adding async=\"\" or moving it into the root <head> tag."));
						break;
					}
					return !0;
				case "noscript":
				case "template": r && console.error("Cannot render <%s> outside the main document. Try moving it into the root <head> tag.", e);
			}
			return !1;
		}
		function Rd(e) {
			return e.type !== "stylesheet" || (e.state.loading & oC) !== rC;
		}
		function zd(e, t, n, r) {
			if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && (n.state.loading & sC) === rC) {
				if (n.instance === null) {
					var i = K(r.href), a = t.querySelector(Ed(i));
					if (a) {
						t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Vd.bind(e), t.then(e, e)), n.state.loading |= sC, n.instance = a, Ue(a);
						return;
					}
					a = t.ownerDocument || t, r = Dd(r), (i = cC.get(i)) && Nd(r, i), a = a.createElement("link"), Ue(a);
					var o = a;
					o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), yu(a, "link", r), n.instance = a;
				}
				e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & oC) === rC && (e.count++, n = Vd.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
			}
		}
		function Bd(e, t) {
			return e.stylesheets && e.count === 0 && Hd(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && Hd(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, pC + t);
				0 < e.imgBytes && gC === 0 && (gC = 125 * Mu() * hC);
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Hd(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > gC ? 50 : mC) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}
		function Vd() {
			if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
				if (this.stylesheets) Hd(this, this.stylesheets);
				else if (this.unsuspend) {
					var e = this.unsuspend;
					this.unsuspend = null, e();
				}
			}
		}
		function Hd(e, t) {
			e.stylesheets = null, e.unsuspend !== null && (e.count++, vC = /* @__PURE__ */ new Map(), t.forEach(Ud, e), vC = null, Vd.call(e));
		}
		function Ud(e, t) {
			if (!(t.state.loading & sC)) {
				var n = vC.get(e);
				if (n) var r = n.get(_C);
				else {
					n = /* @__PURE__ */ new Map(), vC.set(e, n);
					for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
						var o = i[a];
						(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
					}
					r && n.set(_C, r);
				}
				i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(_C, i), n.set(o, i), this.count++, r = Vd.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= sC;
			}
		}
		function Wd(e, t, n, r, i, a, o, s, c) {
			for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = $S, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ee(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ee(0), this.hiddenUpdates = Ee(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
			this._debugRootType = n ? "hydrateRoot()" : "createRoot()";
		}
		function Gd(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new Wd(e, t, n, o, c, l, u, d, s), t = Mg, !0 === a && (t |= Pg | Fg), t |= Ng, a = h(3, null, null, t), e.current = a, a.stateNode = e, t = H(), Xr(t), e.pooledCache = t, Xr(t), a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, Hi(a), e;
		}
		function Kd(e) {
			return e ? (e = kg, e) : kg;
		}
		function qd(e, t, n, r, i, a) {
			if (Tp && typeof Tp.onScheduleFiberRoot == "function") try {
				Tp.onScheduleFiberRoot(wp, r, n);
			} catch (e) {
				Ep || (Ep = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			i = Kd(i), r.context === null ? r.context = i : r.pendingContext = i, lp && cp !== null && !EC && (EC = !0, console.error("Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.\n\nCheck the render method of %s.", E(cp) || "Unknown")), r = Wi(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (typeof a != "function" && console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", a), r.callback = a), n = Gi(e, r, t), n !== null && (Qr(t, "root.render()", null), qc(n, e, t), Ki(n, e, t));
		}
		function Jd(e, t) {
			if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
				var n = e.retryLane;
				e.retryLane = n !== 0 && n < t ? n : t;
			}
		}
		function Yd(e, t) {
			Jd(e, t), (e = e.alternate) && Jd(e, t);
		}
		function Xd(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = nr(e, 67108864);
				t !== null && qc(t, e, 67108864), Yd(e, 67108864);
			}
		}
		function Zd(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = Gc(e);
				t = Me(t);
				var n = nr(e, t);
				n !== null && qc(n, e, t), Yd(e, t);
			}
		}
		function Qd() {
			return cp;
		}
		function $d(e, t, n, r) {
			var i = J.T;
			J.T = null;
			var a = Vf.p;
			try {
				Vf.p = Pp, tf(e, t, n, r);
			} finally {
				Vf.p = a, J.T = i;
			}
		}
		function ef(e, t, n, r) {
			var i = J.T;
			J.T = null;
			var a = Vf.p;
			try {
				Vf.p = Fp, tf(e, t, n, r);
			} finally {
				Vf.p = a, J.T = i;
			}
		}
		function tf(e, t, n, r) {
			if (LC) {
				var i = nf(r);
				if (i === null) au(e, t, r, RC, n), of(e, r);
				else if (cf(i, e, t, n, r)) r.stopPropagation();
				else if (of(e, r), t & 4 && -1 < KC.indexOf(e)) {
					for (; i !== null;) {
						var a = Be(i);
						if (a !== null) switch (a.tag) {
							case 3:
								if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
									var o = Se(a.pendingLanes);
									if (o !== 0) {
										var s = a;
										for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
											var c = 1 << 31 - Op(o);
											s.entanglements[1] |= c, o &= ~c;
										}
										Bl(a), (Vb & (Mb | Nb)) === jb && (yx = hp() + bx, Vl(0, !1));
									}
								}
								break;
							case 31:
							case 13: s = nr(a, 2), s !== null && qc(s, a, 2), Qc(), Yd(a, 2);
						}
						if (a = nf(r), a === null && au(e, t, r, RC, n), a === i) break;
						i = a;
					}
					i !== null && r.stopPropagation();
				} else au(e, t, r, null, n);
			}
		}
		function nf(e) {
			return e = Xt(e), rf(e);
		}
		function rf(e) {
			if (RC = null, e = ze(e), e !== null) {
				var t = x(e);
				if (t === null) e = null;
				else {
					var n = t.tag;
					if (n === 13) {
						if (e = ee(t), e !== null) return e;
						e = null;
					} else if (n === 31) {
						if (e = S(t), e !== null) return e;
						e = null;
					} else if (n === 3) {
						if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
						e = null;
					} else t !== e && (e = null);
				}
			}
			return RC = e, null;
		}
		function af(e) {
			switch (e) {
				case "beforetoggle":
				case "cancel":
				case "click":
				case "close":
				case "contextmenu":
				case "copy":
				case "cut":
				case "auxclick":
				case "dblclick":
				case "dragend":
				case "dragstart":
				case "drop":
				case "focusin":
				case "focusout":
				case "input":
				case "invalid":
				case "keydown":
				case "keypress":
				case "keyup":
				case "mousedown":
				case "mouseup":
				case "paste":
				case "pause":
				case "play":
				case "pointercancel":
				case "pointerdown":
				case "pointerup":
				case "ratechange":
				case "reset":
				case "resize":
				case "seeked":
				case "submit":
				case "toggle":
				case "touchcancel":
				case "touchend":
				case "touchstart":
				case "volumechange":
				case "change":
				case "selectionchange":
				case "textInput":
				case "compositionstart":
				case "compositionend":
				case "compositionupdate":
				case "beforeblur":
				case "afterblur":
				case "beforeinput":
				case "blur":
				case "fullscreenchange":
				case "focus":
				case "hashchange":
				case "popstate":
				case "select":
				case "selectstart": return Pp;
				case "drag":
				case "dragenter":
				case "dragexit":
				case "dragleave":
				case "dragover":
				case "mousemove":
				case "mouseout":
				case "mouseover":
				case "pointermove":
				case "pointerout":
				case "pointerover":
				case "scroll":
				case "touchmove":
				case "wheel":
				case "mouseenter":
				case "mouseleave":
				case "pointerenter":
				case "pointerleave": return Fp;
				case "message": switch (gp()) {
					case _p: return Pp;
					case vp: return Fp;
					case yp:
					case bp: return Ip;
					case xp: return Lp;
					default: return Ip;
				}
				default: return Ip;
			}
		}
		function of(e, t) {
			switch (e) {
				case "focusin":
				case "focusout":
					BC = null;
					break;
				case "dragenter":
				case "dragleave":
					VC = null;
					break;
				case "mouseover":
				case "mouseout":
					HC = null;
					break;
				case "pointerover":
				case "pointerout":
					UC.delete(t.pointerId);
					break;
				case "gotpointercapture":
				case "lostpointercapture": WC.delete(t.pointerId);
			}
		}
		function sf(e, t, n, r, i, a) {
			return e === null || e.nativeEvent !== a ? (e = {
				blockedOn: t,
				domEventName: n,
				eventSystemFlags: r,
				nativeEvent: a,
				targetContainers: [i]
			}, t !== null && (t = Be(t), t !== null && Xd(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
		}
		function cf(e, t, n, r, i) {
			switch (t) {
				case "focusin": return BC = sf(BC, e, t, n, r, i), !0;
				case "dragenter": return VC = sf(VC, e, t, n, r, i), !0;
				case "mouseover": return HC = sf(HC, e, t, n, r, i), !0;
				case "pointerover":
					var a = i.pointerId;
					return UC.set(a, sf(UC.get(a) || null, e, t, n, r, i)), !0;
				case "gotpointercapture": return a = i.pointerId, WC.set(a, sf(WC.get(a) || null, e, t, n, r, i)), !0;
			}
			return !1;
		}
		function lf(e) {
			var t = ze(e.target);
			if (t !== null) {
				var n = x(t);
				if (n !== null) {
					if (t = n.tag, t === 13) {
						if (t = ee(n), t !== null) {
							e.blockedOn = t, Le(e.priority, function() {
								Zd(n);
							});
							return;
						}
					} else if (t === 31) {
						if (t = S(n), t !== null) {
							e.blockedOn = t, Le(e.priority, function() {
								Zd(n);
							});
							return;
						}
					} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
						e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
						return;
					}
				}
			}
			e.blockedOn = null;
		}
		function uf(e) {
			if (e.blockedOn !== null) return !1;
			for (var t = e.targetContainers; 0 < t.length;) {
				var n = nf(e.nativeEvent);
				if (n === null) {
					n = e.nativeEvent;
					var r = new n.constructor(n.type, n), i = r;
					Um !== null && console.error("Expected currently replaying event to be null. This error is likely caused by a bug in React. Please file an issue."), Um = i, n.target.dispatchEvent(r), Um === null && console.error("Expected currently replaying event to not be null. This error is likely caused by a bug in React. Please file an issue."), Um = null;
				} else return t = Be(n), t !== null && Xd(t), e.blockedOn = n, !1;
				t.shift();
			}
			return !0;
		}
		function df(e, t, n) {
			uf(e) && n.delete(t);
		}
		function ff() {
			zC = !1, BC !== null && uf(BC) && (BC = null), VC !== null && uf(VC) && (VC = null), HC !== null && uf(HC) && (HC = null), UC.forEach(df), WC.forEach(df);
		}
		function pf(e, t) {
			e.blockedOn === t && (e.blockedOn = null, zC || (zC = !0, bf.unstable_scheduleCallback(bf.unstable_NormalPriority, ff)));
		}
		function mf(e) {
			qC !== e && (qC = e, bf.unstable_scheduleCallback(bf.unstable_NormalPriority, function() {
				qC === e && (qC = null);
				for (var t = 0; t < e.length; t += 3) {
					var n = e[t], r = e[t + 1], i = e[t + 2];
					if (typeof r != "function") {
						if (rf(r || n) === null) continue;
						break;
					}
					var a = Be(n);
					a !== null && (e.splice(t, 3), t -= 3, n = {
						pending: !0,
						data: i,
						method: n.method,
						action: r
					}, Object.freeze(n), wo(a, n, r, i));
				}
			}));
		}
		function hf(e) {
			function t(t) {
				return pf(t, e);
			}
			BC !== null && pf(BC, e), VC !== null && pf(VC, e), HC !== null && pf(HC, e), UC.forEach(t), WC.forEach(t);
			for (var n = 0; n < GC.length; n++) {
				var r = GC[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
			for (; 0 < GC.length && (n = GC[0], n.blockedOn === null);) lf(n), n.blockedOn === null && GC.shift();
			if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
				var i = n[r], a = n[r + 1], o = i[Bp] || null;
				if (typeof a == "function") o || mf(n);
				else if (o) {
					var s = null;
					if (a && a.hasAttribute("formAction")) {
						if (i = a, o = a[Bp] || null) s = o.formAction;
						else if (rf(i) !== null) continue;
					} else s = o.action;
					typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), mf(n);
				}
			}
		}
		function gf() {
			function e(e) {
				e.canIntercept && e.info === "react-transition" && e.intercept({
					handler: function() {
						return new Promise(function(e) {
							return i = e;
						});
					},
					focusReset: "manual",
					scroll: "manual"
				});
			}
			function t() {
				i !== null && (i(), i = null), r || setTimeout(n, 20);
			}
			function n() {
				if (!r && !navigation.transition) {
					var e = navigation.currentEntry;
					e && e.url != null && navigation.navigate(e.url, {
						state: e.getState(),
						info: "react-transition",
						history: "replace"
					});
				}
			}
			if (typeof navigation == "object") {
				var r = !1, i = null;
				return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
					r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
				};
			}
		}
		function _f(e) {
			this._internalRoot = e;
		}
		function vf(e) {
			this._internalRoot = e;
		}
		function yf(e) {
			e[Vp] && (e._reactRootContainer ? console.error("You are calling ReactDOMClient.createRoot() on a container that was previously passed to ReactDOM.render(). This is not supported.") : console.error("You are calling ReactDOMClient.createRoot() on a container that has already been passed to createRoot() before. Instead, call root.render() on the existing root instead if you want to update it."));
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var bf = m(), xf = d(), Sf = _(), q = Object.assign, Cf = Symbol.for("react.element"), wf = Symbol.for("react.transitional.element"), Tf = Symbol.for("react.portal"), Ef = Symbol.for("react.fragment"), Df = Symbol.for("react.strict_mode"), Of = Symbol.for("react.profiler"), kf = Symbol.for("react.consumer"), Af = Symbol.for("react.context"), jf = Symbol.for("react.forward_ref"), Mf = Symbol.for("react.suspense"), Nf = Symbol.for("react.suspense_list"), Pf = Symbol.for("react.memo"), Ff = Symbol.for("react.lazy"), If = Symbol.for("react.activity"), Lf = Symbol.for("react.memo_cache_sentinel"), Rf = Symbol.iterator, zf = Symbol.for("react.client.reference"), Bf = Array.isArray, J = xf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Vf = Sf.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Hf = Object.freeze({
			pending: !1,
			data: null,
			method: null,
			action: null
		}), Uf = [], Wf = [], Gf = -1, Kf = D(null), qf = D(null), Jf = D(null), Yf = D(null), Xf = 0, Zf, Qf, $f, ep, tp, np, rp;
		N.__reactDisabledLog = !0;
		var ip, ap, op = !1, sp = new (typeof WeakMap == "function" ? WeakMap : Map)(), cp = null, lp = !1, up = Object.prototype.hasOwnProperty, dp = bf.unstable_scheduleCallback, fp = bf.unstable_cancelCallback, pp = bf.unstable_shouldYield, mp = bf.unstable_requestPaint, hp = bf.unstable_now, gp = bf.unstable_getCurrentPriorityLevel, _p = bf.unstable_ImmediatePriority, vp = bf.unstable_UserBlockingPriority, yp = bf.unstable_NormalPriority, bp = bf.unstable_LowPriority, xp = bf.unstable_IdlePriority, Sp = bf.log, Cp = bf.unstable_setDisableYieldValue, wp = null, Tp = null, Ep = !1, Dp = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u", Op = Math.clz32 ? Math.clz32 : xe, kp = Math.log, Ap = Math.LN2, jp = 256, Mp = 262144, Np = 4194304, Pp = 2, Fp = 8, Ip = 32, Lp = 268435456, Rp = Math.random().toString(36).slice(2), zp = "__reactFiber$" + Rp, Bp = "__reactProps$" + Rp, Vp = "__reactContainer$" + Rp, Hp = "__reactEvents$" + Rp, Up = "__reactListeners$" + Rp, Wp = "__reactHandles$" + Rp, Gp = "__reactResources$" + Rp, Kp = "__reactMarker$" + Rp, qp = /* @__PURE__ */ new Set(), Jp = {}, Yp = {}, Xp = {
			button: !0,
			checkbox: !0,
			image: !0,
			hidden: !0,
			radio: !0,
			reset: !0,
			submit: !0
		}, Zp = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Qp = {}, $p = {}, em = /[\n"\\]/g, tm = !1, nm = !1, rm = !1, im = !1, am = !1, om = !1, sm = ["value", "defaultValue"], cm = !1, lm = /["'&<>\n\t]|^\s|\s$/, um = "address applet area article aside base basefont bgsound blockquote body br button caption center col colgroup dd details dir div dl dt embed fieldset figcaption figure footer form frame frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html iframe img input isindex li link listing main marquee menu menuitem meta nav noembed noframes noscript object ol p param plaintext pre script section select source style summary table tbody td template textarea tfoot th thead title tr track ul wbr xmp".split(" "), dm = "applet caption html table td th marquee object template foreignObject desc title".split(" "), fm = dm.concat(["button"]), pm = "dd dt li option optgroup p rp rt".split(" "), mm = {
			current: null,
			formTag: null,
			aTagInScope: null,
			buttonTagInScope: null,
			nobrTagInScope: null,
			pTagInButtonScope: null,
			listItemTagAutoclosing: null,
			dlItemTagAutoclosing: null,
			containerTagInScope: null,
			implicitRootScope: !1
		}, hm = {}, gm = {
			animation: "animationDelay animationDirection animationDuration animationFillMode animationIterationCount animationName animationPlayState animationTimingFunction".split(" "),
			background: "backgroundAttachment backgroundClip backgroundColor backgroundImage backgroundOrigin backgroundPositionX backgroundPositionY backgroundRepeat backgroundSize".split(" "),
			backgroundPosition: ["backgroundPositionX", "backgroundPositionY"],
			border: "borderBottomColor borderBottomStyle borderBottomWidth borderImageOutset borderImageRepeat borderImageSlice borderImageSource borderImageWidth borderLeftColor borderLeftStyle borderLeftWidth borderRightColor borderRightStyle borderRightWidth borderTopColor borderTopStyle borderTopWidth".split(" "),
			borderBlockEnd: [
				"borderBlockEndColor",
				"borderBlockEndStyle",
				"borderBlockEndWidth"
			],
			borderBlockStart: [
				"borderBlockStartColor",
				"borderBlockStartStyle",
				"borderBlockStartWidth"
			],
			borderBottom: [
				"borderBottomColor",
				"borderBottomStyle",
				"borderBottomWidth"
			],
			borderColor: [
				"borderBottomColor",
				"borderLeftColor",
				"borderRightColor",
				"borderTopColor"
			],
			borderImage: [
				"borderImageOutset",
				"borderImageRepeat",
				"borderImageSlice",
				"borderImageSource",
				"borderImageWidth"
			],
			borderInlineEnd: [
				"borderInlineEndColor",
				"borderInlineEndStyle",
				"borderInlineEndWidth"
			],
			borderInlineStart: [
				"borderInlineStartColor",
				"borderInlineStartStyle",
				"borderInlineStartWidth"
			],
			borderLeft: [
				"borderLeftColor",
				"borderLeftStyle",
				"borderLeftWidth"
			],
			borderRadius: [
				"borderBottomLeftRadius",
				"borderBottomRightRadius",
				"borderTopLeftRadius",
				"borderTopRightRadius"
			],
			borderRight: [
				"borderRightColor",
				"borderRightStyle",
				"borderRightWidth"
			],
			borderStyle: [
				"borderBottomStyle",
				"borderLeftStyle",
				"borderRightStyle",
				"borderTopStyle"
			],
			borderTop: [
				"borderTopColor",
				"borderTopStyle",
				"borderTopWidth"
			],
			borderWidth: [
				"borderBottomWidth",
				"borderLeftWidth",
				"borderRightWidth",
				"borderTopWidth"
			],
			columnRule: [
				"columnRuleColor",
				"columnRuleStyle",
				"columnRuleWidth"
			],
			columns: ["columnCount", "columnWidth"],
			flex: [
				"flexBasis",
				"flexGrow",
				"flexShrink"
			],
			flexFlow: ["flexDirection", "flexWrap"],
			font: "fontFamily fontFeatureSettings fontKerning fontLanguageOverride fontSize fontSizeAdjust fontStretch fontStyle fontVariant fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition fontWeight lineHeight".split(" "),
			fontVariant: "fontVariantAlternates fontVariantCaps fontVariantEastAsian fontVariantLigatures fontVariantNumeric fontVariantPosition".split(" "),
			gap: ["columnGap", "rowGap"],
			grid: "gridAutoColumns gridAutoFlow gridAutoRows gridTemplateAreas gridTemplateColumns gridTemplateRows".split(" "),
			gridArea: [
				"gridColumnEnd",
				"gridColumnStart",
				"gridRowEnd",
				"gridRowStart"
			],
			gridColumn: ["gridColumnEnd", "gridColumnStart"],
			gridColumnGap: ["columnGap"],
			gridGap: ["columnGap", "rowGap"],
			gridRow: ["gridRowEnd", "gridRowStart"],
			gridRowGap: ["rowGap"],
			gridTemplate: [
				"gridTemplateAreas",
				"gridTemplateColumns",
				"gridTemplateRows"
			],
			listStyle: [
				"listStyleImage",
				"listStylePosition",
				"listStyleType"
			],
			margin: [
				"marginBottom",
				"marginLeft",
				"marginRight",
				"marginTop"
			],
			marker: [
				"markerEnd",
				"markerMid",
				"markerStart"
			],
			mask: "maskClip maskComposite maskImage maskMode maskOrigin maskPositionX maskPositionY maskRepeat maskSize".split(" "),
			maskPosition: ["maskPositionX", "maskPositionY"],
			outline: [
				"outlineColor",
				"outlineStyle",
				"outlineWidth"
			],
			overflow: ["overflowX", "overflowY"],
			padding: [
				"paddingBottom",
				"paddingLeft",
				"paddingRight",
				"paddingTop"
			],
			placeContent: ["alignContent", "justifyContent"],
			placeItems: ["alignItems", "justifyItems"],
			placeSelf: ["alignSelf", "justifySelf"],
			textDecoration: [
				"textDecorationColor",
				"textDecorationLine",
				"textDecorationStyle"
			],
			textEmphasis: ["textEmphasisColor", "textEmphasisStyle"],
			transition: [
				"transitionDelay",
				"transitionDuration",
				"transitionProperty",
				"transitionTimingFunction"
			],
			wordWrap: ["overflowWrap"]
		}, _m = /([A-Z])/g, vm = /^ms-/, ym = /^(?:webkit|moz|o)[A-Z]/, bm = /^-ms-/, xm = /-(.)/g, Sm = /;\s*$/, Cm = {}, wm = {}, Tm = !1, Em = !1, Dm = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" ")), Om = "http://www.w3.org/1998/Math/MathML", km = "http://www.w3.org/2000/svg", Am = /* @__PURE__ */ new Map([
			["acceptCharset", "accept-charset"],
			["htmlFor", "for"],
			["httpEquiv", "http-equiv"],
			["crossOrigin", "crossorigin"],
			["accentHeight", "accent-height"],
			["alignmentBaseline", "alignment-baseline"],
			["arabicForm", "arabic-form"],
			["baselineShift", "baseline-shift"],
			["capHeight", "cap-height"],
			["clipPath", "clip-path"],
			["clipRule", "clip-rule"],
			["colorInterpolation", "color-interpolation"],
			["colorInterpolationFilters", "color-interpolation-filters"],
			["colorProfile", "color-profile"],
			["colorRendering", "color-rendering"],
			["dominantBaseline", "dominant-baseline"],
			["enableBackground", "enable-background"],
			["fillOpacity", "fill-opacity"],
			["fillRule", "fill-rule"],
			["floodColor", "flood-color"],
			["floodOpacity", "flood-opacity"],
			["fontFamily", "font-family"],
			["fontSize", "font-size"],
			["fontSizeAdjust", "font-size-adjust"],
			["fontStretch", "font-stretch"],
			["fontStyle", "font-style"],
			["fontVariant", "font-variant"],
			["fontWeight", "font-weight"],
			["glyphName", "glyph-name"],
			["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
			["glyphOrientationVertical", "glyph-orientation-vertical"],
			["horizAdvX", "horiz-adv-x"],
			["horizOriginX", "horiz-origin-x"],
			["imageRendering", "image-rendering"],
			["letterSpacing", "letter-spacing"],
			["lightingColor", "lighting-color"],
			["markerEnd", "marker-end"],
			["markerMid", "marker-mid"],
			["markerStart", "marker-start"],
			["overlinePosition", "overline-position"],
			["overlineThickness", "overline-thickness"],
			["paintOrder", "paint-order"],
			["panose-1", "panose-1"],
			["pointerEvents", "pointer-events"],
			["renderingIntent", "rendering-intent"],
			["shapeRendering", "shape-rendering"],
			["stopColor", "stop-color"],
			["stopOpacity", "stop-opacity"],
			["strikethroughPosition", "strikethrough-position"],
			["strikethroughThickness", "strikethrough-thickness"],
			["strokeDasharray", "stroke-dasharray"],
			["strokeDashoffset", "stroke-dashoffset"],
			["strokeLinecap", "stroke-linecap"],
			["strokeLinejoin", "stroke-linejoin"],
			["strokeMiterlimit", "stroke-miterlimit"],
			["strokeOpacity", "stroke-opacity"],
			["strokeWidth", "stroke-width"],
			["textAnchor", "text-anchor"],
			["textDecoration", "text-decoration"],
			["textRendering", "text-rendering"],
			["transformOrigin", "transform-origin"],
			["underlinePosition", "underline-position"],
			["underlineThickness", "underline-thickness"],
			["unicodeBidi", "unicode-bidi"],
			["unicodeRange", "unicode-range"],
			["unitsPerEm", "units-per-em"],
			["vAlphabetic", "v-alphabetic"],
			["vHanging", "v-hanging"],
			["vIdeographic", "v-ideographic"],
			["vMathematical", "v-mathematical"],
			["vectorEffect", "vector-effect"],
			["vertAdvY", "vert-adv-y"],
			["vertOriginX", "vert-origin-x"],
			["vertOriginY", "vert-origin-y"],
			["wordSpacing", "word-spacing"],
			["writingMode", "writing-mode"],
			["xmlnsXlink", "xmlns:xlink"],
			["xHeight", "x-height"]
		]), jm = {
			accept: "accept",
			acceptcharset: "acceptCharset",
			"accept-charset": "acceptCharset",
			accesskey: "accessKey",
			action: "action",
			allowfullscreen: "allowFullScreen",
			alt: "alt",
			as: "as",
			async: "async",
			autocapitalize: "autoCapitalize",
			autocomplete: "autoComplete",
			autocorrect: "autoCorrect",
			autofocus: "autoFocus",
			autoplay: "autoPlay",
			autosave: "autoSave",
			capture: "capture",
			cellpadding: "cellPadding",
			cellspacing: "cellSpacing",
			challenge: "challenge",
			charset: "charSet",
			checked: "checked",
			children: "children",
			cite: "cite",
			class: "className",
			classid: "classID",
			classname: "className",
			cols: "cols",
			colspan: "colSpan",
			content: "content",
			contenteditable: "contentEditable",
			contextmenu: "contextMenu",
			controls: "controls",
			controlslist: "controlsList",
			coords: "coords",
			crossorigin: "crossOrigin",
			dangerouslysetinnerhtml: "dangerouslySetInnerHTML",
			data: "data",
			datetime: "dateTime",
			default: "default",
			defaultchecked: "defaultChecked",
			defaultvalue: "defaultValue",
			defer: "defer",
			dir: "dir",
			disabled: "disabled",
			disablepictureinpicture: "disablePictureInPicture",
			disableremoteplayback: "disableRemotePlayback",
			download: "download",
			draggable: "draggable",
			enctype: "encType",
			enterkeyhint: "enterKeyHint",
			fetchpriority: "fetchPriority",
			for: "htmlFor",
			form: "form",
			formmethod: "formMethod",
			formaction: "formAction",
			formenctype: "formEncType",
			formnovalidate: "formNoValidate",
			formtarget: "formTarget",
			frameborder: "frameBorder",
			headers: "headers",
			height: "height",
			hidden: "hidden",
			high: "high",
			href: "href",
			hreflang: "hrefLang",
			htmlfor: "htmlFor",
			httpequiv: "httpEquiv",
			"http-equiv": "httpEquiv",
			icon: "icon",
			id: "id",
			imagesizes: "imageSizes",
			imagesrcset: "imageSrcSet",
			inert: "inert",
			innerhtml: "innerHTML",
			inputmode: "inputMode",
			integrity: "integrity",
			is: "is",
			itemid: "itemID",
			itemprop: "itemProp",
			itemref: "itemRef",
			itemscope: "itemScope",
			itemtype: "itemType",
			keyparams: "keyParams",
			keytype: "keyType",
			kind: "kind",
			label: "label",
			lang: "lang",
			list: "list",
			loop: "loop",
			low: "low",
			manifest: "manifest",
			marginwidth: "marginWidth",
			marginheight: "marginHeight",
			max: "max",
			maxlength: "maxLength",
			media: "media",
			mediagroup: "mediaGroup",
			method: "method",
			min: "min",
			minlength: "minLength",
			multiple: "multiple",
			muted: "muted",
			name: "name",
			nomodule: "noModule",
			nonce: "nonce",
			novalidate: "noValidate",
			open: "open",
			optimum: "optimum",
			pattern: "pattern",
			placeholder: "placeholder",
			playsinline: "playsInline",
			poster: "poster",
			preload: "preload",
			profile: "profile",
			radiogroup: "radioGroup",
			readonly: "readOnly",
			referrerpolicy: "referrerPolicy",
			rel: "rel",
			required: "required",
			reversed: "reversed",
			role: "role",
			rows: "rows",
			rowspan: "rowSpan",
			sandbox: "sandbox",
			scope: "scope",
			scoped: "scoped",
			scrolling: "scrolling",
			seamless: "seamless",
			selected: "selected",
			shape: "shape",
			size: "size",
			sizes: "sizes",
			span: "span",
			spellcheck: "spellCheck",
			src: "src",
			srcdoc: "srcDoc",
			srclang: "srcLang",
			srcset: "srcSet",
			start: "start",
			step: "step",
			style: "style",
			summary: "summary",
			tabindex: "tabIndex",
			target: "target",
			title: "title",
			type: "type",
			usemap: "useMap",
			value: "value",
			width: "width",
			wmode: "wmode",
			wrap: "wrap",
			about: "about",
			accentheight: "accentHeight",
			"accent-height": "accentHeight",
			accumulate: "accumulate",
			additive: "additive",
			alignmentbaseline: "alignmentBaseline",
			"alignment-baseline": "alignmentBaseline",
			allowreorder: "allowReorder",
			alphabetic: "alphabetic",
			amplitude: "amplitude",
			arabicform: "arabicForm",
			"arabic-form": "arabicForm",
			ascent: "ascent",
			attributename: "attributeName",
			attributetype: "attributeType",
			autoreverse: "autoReverse",
			azimuth: "azimuth",
			basefrequency: "baseFrequency",
			baselineshift: "baselineShift",
			"baseline-shift": "baselineShift",
			baseprofile: "baseProfile",
			bbox: "bbox",
			begin: "begin",
			bias: "bias",
			by: "by",
			calcmode: "calcMode",
			capheight: "capHeight",
			"cap-height": "capHeight",
			clip: "clip",
			clippath: "clipPath",
			"clip-path": "clipPath",
			clippathunits: "clipPathUnits",
			cliprule: "clipRule",
			"clip-rule": "clipRule",
			color: "color",
			colorinterpolation: "colorInterpolation",
			"color-interpolation": "colorInterpolation",
			colorinterpolationfilters: "colorInterpolationFilters",
			"color-interpolation-filters": "colorInterpolationFilters",
			colorprofile: "colorProfile",
			"color-profile": "colorProfile",
			colorrendering: "colorRendering",
			"color-rendering": "colorRendering",
			contentscripttype: "contentScriptType",
			contentstyletype: "contentStyleType",
			cursor: "cursor",
			cx: "cx",
			cy: "cy",
			d: "d",
			datatype: "datatype",
			decelerate: "decelerate",
			descent: "descent",
			diffuseconstant: "diffuseConstant",
			direction: "direction",
			display: "display",
			divisor: "divisor",
			dominantbaseline: "dominantBaseline",
			"dominant-baseline": "dominantBaseline",
			dur: "dur",
			dx: "dx",
			dy: "dy",
			edgemode: "edgeMode",
			elevation: "elevation",
			enablebackground: "enableBackground",
			"enable-background": "enableBackground",
			end: "end",
			exponent: "exponent",
			externalresourcesrequired: "externalResourcesRequired",
			fill: "fill",
			fillopacity: "fillOpacity",
			"fill-opacity": "fillOpacity",
			fillrule: "fillRule",
			"fill-rule": "fillRule",
			filter: "filter",
			filterres: "filterRes",
			filterunits: "filterUnits",
			floodopacity: "floodOpacity",
			"flood-opacity": "floodOpacity",
			floodcolor: "floodColor",
			"flood-color": "floodColor",
			focusable: "focusable",
			fontfamily: "fontFamily",
			"font-family": "fontFamily",
			fontsize: "fontSize",
			"font-size": "fontSize",
			fontsizeadjust: "fontSizeAdjust",
			"font-size-adjust": "fontSizeAdjust",
			fontstretch: "fontStretch",
			"font-stretch": "fontStretch",
			fontstyle: "fontStyle",
			"font-style": "fontStyle",
			fontvariant: "fontVariant",
			"font-variant": "fontVariant",
			fontweight: "fontWeight",
			"font-weight": "fontWeight",
			format: "format",
			from: "from",
			fx: "fx",
			fy: "fy",
			g1: "g1",
			g2: "g2",
			glyphname: "glyphName",
			"glyph-name": "glyphName",
			glyphorientationhorizontal: "glyphOrientationHorizontal",
			"glyph-orientation-horizontal": "glyphOrientationHorizontal",
			glyphorientationvertical: "glyphOrientationVertical",
			"glyph-orientation-vertical": "glyphOrientationVertical",
			glyphref: "glyphRef",
			gradienttransform: "gradientTransform",
			gradientunits: "gradientUnits",
			hanging: "hanging",
			horizadvx: "horizAdvX",
			"horiz-adv-x": "horizAdvX",
			horizoriginx: "horizOriginX",
			"horiz-origin-x": "horizOriginX",
			ideographic: "ideographic",
			imagerendering: "imageRendering",
			"image-rendering": "imageRendering",
			in2: "in2",
			in: "in",
			inlist: "inlist",
			intercept: "intercept",
			k1: "k1",
			k2: "k2",
			k3: "k3",
			k4: "k4",
			k: "k",
			kernelmatrix: "kernelMatrix",
			kernelunitlength: "kernelUnitLength",
			kerning: "kerning",
			keypoints: "keyPoints",
			keysplines: "keySplines",
			keytimes: "keyTimes",
			lengthadjust: "lengthAdjust",
			letterspacing: "letterSpacing",
			"letter-spacing": "letterSpacing",
			lightingcolor: "lightingColor",
			"lighting-color": "lightingColor",
			limitingconeangle: "limitingConeAngle",
			local: "local",
			markerend: "markerEnd",
			"marker-end": "markerEnd",
			markerheight: "markerHeight",
			markermid: "markerMid",
			"marker-mid": "markerMid",
			markerstart: "markerStart",
			"marker-start": "markerStart",
			markerunits: "markerUnits",
			markerwidth: "markerWidth",
			mask: "mask",
			maskcontentunits: "maskContentUnits",
			maskunits: "maskUnits",
			mathematical: "mathematical",
			mode: "mode",
			numoctaves: "numOctaves",
			offset: "offset",
			opacity: "opacity",
			operator: "operator",
			order: "order",
			orient: "orient",
			orientation: "orientation",
			origin: "origin",
			overflow: "overflow",
			overlineposition: "overlinePosition",
			"overline-position": "overlinePosition",
			overlinethickness: "overlineThickness",
			"overline-thickness": "overlineThickness",
			paintorder: "paintOrder",
			"paint-order": "paintOrder",
			panose1: "panose1",
			"panose-1": "panose1",
			pathlength: "pathLength",
			patterncontentunits: "patternContentUnits",
			patterntransform: "patternTransform",
			patternunits: "patternUnits",
			pointerevents: "pointerEvents",
			"pointer-events": "pointerEvents",
			points: "points",
			pointsatx: "pointsAtX",
			pointsaty: "pointsAtY",
			pointsatz: "pointsAtZ",
			popover: "popover",
			popovertarget: "popoverTarget",
			popovertargetaction: "popoverTargetAction",
			prefix: "prefix",
			preservealpha: "preserveAlpha",
			preserveaspectratio: "preserveAspectRatio",
			primitiveunits: "primitiveUnits",
			property: "property",
			r: "r",
			radius: "radius",
			refx: "refX",
			refy: "refY",
			renderingintent: "renderingIntent",
			"rendering-intent": "renderingIntent",
			repeatcount: "repeatCount",
			repeatdur: "repeatDur",
			requiredextensions: "requiredExtensions",
			requiredfeatures: "requiredFeatures",
			resource: "resource",
			restart: "restart",
			result: "result",
			results: "results",
			rotate: "rotate",
			rx: "rx",
			ry: "ry",
			scale: "scale",
			security: "security",
			seed: "seed",
			shaperendering: "shapeRendering",
			"shape-rendering": "shapeRendering",
			slope: "slope",
			spacing: "spacing",
			specularconstant: "specularConstant",
			specularexponent: "specularExponent",
			speed: "speed",
			spreadmethod: "spreadMethod",
			startoffset: "startOffset",
			stddeviation: "stdDeviation",
			stemh: "stemh",
			stemv: "stemv",
			stitchtiles: "stitchTiles",
			stopcolor: "stopColor",
			"stop-color": "stopColor",
			stopopacity: "stopOpacity",
			"stop-opacity": "stopOpacity",
			strikethroughposition: "strikethroughPosition",
			"strikethrough-position": "strikethroughPosition",
			strikethroughthickness: "strikethroughThickness",
			"strikethrough-thickness": "strikethroughThickness",
			string: "string",
			stroke: "stroke",
			strokedasharray: "strokeDasharray",
			"stroke-dasharray": "strokeDasharray",
			strokedashoffset: "strokeDashoffset",
			"stroke-dashoffset": "strokeDashoffset",
			strokelinecap: "strokeLinecap",
			"stroke-linecap": "strokeLinecap",
			strokelinejoin: "strokeLinejoin",
			"stroke-linejoin": "strokeLinejoin",
			strokemiterlimit: "strokeMiterlimit",
			"stroke-miterlimit": "strokeMiterlimit",
			strokewidth: "strokeWidth",
			"stroke-width": "strokeWidth",
			strokeopacity: "strokeOpacity",
			"stroke-opacity": "strokeOpacity",
			suppresscontenteditablewarning: "suppressContentEditableWarning",
			suppresshydrationwarning: "suppressHydrationWarning",
			surfacescale: "surfaceScale",
			systemlanguage: "systemLanguage",
			tablevalues: "tableValues",
			targetx: "targetX",
			targety: "targetY",
			textanchor: "textAnchor",
			"text-anchor": "textAnchor",
			textdecoration: "textDecoration",
			"text-decoration": "textDecoration",
			textlength: "textLength",
			textrendering: "textRendering",
			"text-rendering": "textRendering",
			to: "to",
			transform: "transform",
			transformorigin: "transformOrigin",
			"transform-origin": "transformOrigin",
			typeof: "typeof",
			u1: "u1",
			u2: "u2",
			underlineposition: "underlinePosition",
			"underline-position": "underlinePosition",
			underlinethickness: "underlineThickness",
			"underline-thickness": "underlineThickness",
			unicode: "unicode",
			unicodebidi: "unicodeBidi",
			"unicode-bidi": "unicodeBidi",
			unicoderange: "unicodeRange",
			"unicode-range": "unicodeRange",
			unitsperem: "unitsPerEm",
			"units-per-em": "unitsPerEm",
			unselectable: "unselectable",
			valphabetic: "vAlphabetic",
			"v-alphabetic": "vAlphabetic",
			values: "values",
			vectoreffect: "vectorEffect",
			"vector-effect": "vectorEffect",
			version: "version",
			vertadvy: "vertAdvY",
			"vert-adv-y": "vertAdvY",
			vertoriginx: "vertOriginX",
			"vert-origin-x": "vertOriginX",
			vertoriginy: "vertOriginY",
			"vert-origin-y": "vertOriginY",
			vhanging: "vHanging",
			"v-hanging": "vHanging",
			videographic: "vIdeographic",
			"v-ideographic": "vIdeographic",
			viewbox: "viewBox",
			viewtarget: "viewTarget",
			visibility: "visibility",
			vmathematical: "vMathematical",
			"v-mathematical": "vMathematical",
			vocab: "vocab",
			widths: "widths",
			wordspacing: "wordSpacing",
			"word-spacing": "wordSpacing",
			writingmode: "writingMode",
			"writing-mode": "writingMode",
			x1: "x1",
			x2: "x2",
			x: "x",
			xchannelselector: "xChannelSelector",
			xheight: "xHeight",
			"x-height": "xHeight",
			xlinkactuate: "xlinkActuate",
			"xlink:actuate": "xlinkActuate",
			xlinkarcrole: "xlinkArcrole",
			"xlink:arcrole": "xlinkArcrole",
			xlinkhref: "xlinkHref",
			"xlink:href": "xlinkHref",
			xlinkrole: "xlinkRole",
			"xlink:role": "xlinkRole",
			xlinkshow: "xlinkShow",
			"xlink:show": "xlinkShow",
			xlinktitle: "xlinkTitle",
			"xlink:title": "xlinkTitle",
			xlinktype: "xlinkType",
			"xlink:type": "xlinkType",
			xmlbase: "xmlBase",
			"xml:base": "xmlBase",
			xmllang: "xmlLang",
			"xml:lang": "xmlLang",
			xmlns: "xmlns",
			"xml:space": "xmlSpace",
			xmlnsxlink: "xmlnsXlink",
			"xmlns:xlink": "xmlnsXlink",
			xmlspace: "xmlSpace",
			y1: "y1",
			y2: "y2",
			y: "y",
			ychannelselector: "yChannelSelector",
			z: "z",
			zoomandpan: "zoomAndPan"
		}, Mm = {
			"aria-current": 0,
			"aria-description": 0,
			"aria-details": 0,
			"aria-disabled": 0,
			"aria-hidden": 0,
			"aria-invalid": 0,
			"aria-keyshortcuts": 0,
			"aria-label": 0,
			"aria-roledescription": 0,
			"aria-autocomplete": 0,
			"aria-checked": 0,
			"aria-expanded": 0,
			"aria-haspopup": 0,
			"aria-level": 0,
			"aria-modal": 0,
			"aria-multiline": 0,
			"aria-multiselectable": 0,
			"aria-orientation": 0,
			"aria-placeholder": 0,
			"aria-pressed": 0,
			"aria-readonly": 0,
			"aria-required": 0,
			"aria-selected": 0,
			"aria-sort": 0,
			"aria-valuemax": 0,
			"aria-valuemin": 0,
			"aria-valuenow": 0,
			"aria-valuetext": 0,
			"aria-atomic": 0,
			"aria-busy": 0,
			"aria-live": 0,
			"aria-relevant": 0,
			"aria-dropeffect": 0,
			"aria-grabbed": 0,
			"aria-activedescendant": 0,
			"aria-colcount": 0,
			"aria-colindex": 0,
			"aria-colspan": 0,
			"aria-controls": 0,
			"aria-describedby": 0,
			"aria-errormessage": 0,
			"aria-flowto": 0,
			"aria-labelledby": 0,
			"aria-owns": 0,
			"aria-posinset": 0,
			"aria-rowcount": 0,
			"aria-rowindex": 0,
			"aria-rowspan": 0,
			"aria-setsize": 0,
			"aria-braillelabel": 0,
			"aria-brailleroledescription": 0,
			"aria-colindextext": 0,
			"aria-rowindextext": 0
		}, Nm = {}, Pm = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Fm = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Im = !1, Lm = {}, Rm = /^on./, zm = /^on[^A-Z]/, Bm = RegExp("^(aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Vm = RegExp("^(aria)[A-Z][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Hm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i, Um = null, Wm = null, Gm = null, Km = !1, qm = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Jm = !1;
		if (qm) try {
			var Ym = {};
			Object.defineProperty(Ym, "passive", { get: function() {
				Jm = !0;
			} }), window.addEventListener("test", Ym, Ym), window.removeEventListener("test", Ym, Ym);
		} catch {
			Jm = !1;
		}
		var Xm = null, Zm = null, Qm = null, $m = {
			eventPhase: 0,
			bubbles: 0,
			cancelable: 0,
			timeStamp: function(e) {
				return e.timeStamp || Date.now();
			},
			defaultPrevented: 0,
			isTrusted: 0
		}, eh = an($m), th = q({}, $m, {
			view: 0,
			detail: 0
		}), nh = an(th), rh, ih, ah, oh = q({}, th, {
			screenX: 0,
			screenY: 0,
			clientX: 0,
			clientY: 0,
			pageX: 0,
			pageY: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			getModifierState: sn,
			button: 0,
			buttons: 0,
			relatedTarget: function(e) {
				return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
			},
			movementX: function(e) {
				return "movementX" in e ? e.movementX : (e !== ah && (ah && e.type === "mousemove" ? (rh = e.screenX - ah.screenX, ih = e.screenY - ah.screenY) : ih = rh = 0, ah = e), rh);
			},
			movementY: function(e) {
				return "movementY" in e ? e.movementY : ih;
			}
		}), sh = an(oh), ch = an(q({}, oh, { dataTransfer: 0 })), lh = an(q({}, th, { relatedTarget: 0 })), uh = an(q({}, $m, {
			animationName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), dh = an(q({}, $m, { clipboardData: function(e) {
			return "clipboardData" in e ? e.clipboardData : window.clipboardData;
		} })), fh = an(q({}, $m, { data: 0 })), ph = fh, mh = {
			Esc: "Escape",
			Spacebar: " ",
			Left: "ArrowLeft",
			Up: "ArrowUp",
			Right: "ArrowRight",
			Down: "ArrowDown",
			Del: "Delete",
			Win: "OS",
			Menu: "ContextMenu",
			Apps: "ContextMenu",
			Scroll: "ScrollLock",
			MozPrintableKey: "Unidentified"
		}, hh = {
			8: "Backspace",
			9: "Tab",
			12: "Clear",
			13: "Enter",
			16: "Shift",
			17: "Control",
			18: "Alt",
			19: "Pause",
			20: "CapsLock",
			27: "Escape",
			32: " ",
			33: "PageUp",
			34: "PageDown",
			35: "End",
			36: "Home",
			37: "ArrowLeft",
			38: "ArrowUp",
			39: "ArrowRight",
			40: "ArrowDown",
			45: "Insert",
			46: "Delete",
			112: "F1",
			113: "F2",
			114: "F3",
			115: "F4",
			116: "F5",
			117: "F6",
			118: "F7",
			119: "F8",
			120: "F9",
			121: "F10",
			122: "F11",
			123: "F12",
			144: "NumLock",
			145: "ScrollLock",
			224: "Meta"
		}, gh = {
			Alt: "altKey",
			Control: "ctrlKey",
			Meta: "metaKey",
			Shift: "shiftKey"
		}, _h = an(q({}, th, {
			key: function(e) {
				if (e.key) {
					var t = mh[e.key] || e.key;
					if (t !== "Unidentified") return t;
				}
				return e.type === "keypress" ? (e = tn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? hh[e.keyCode] || "Unidentified" : "";
			},
			code: 0,
			location: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			repeat: 0,
			locale: 0,
			getModifierState: sn,
			charCode: function(e) {
				return e.type === "keypress" ? tn(e) : 0;
			},
			keyCode: function(e) {
				return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			},
			which: function(e) {
				return e.type === "keypress" ? tn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			}
		})), vh = an(q({}, oh, {
			pointerId: 0,
			width: 0,
			height: 0,
			pressure: 0,
			tangentialPressure: 0,
			tiltX: 0,
			tiltY: 0,
			twist: 0,
			pointerType: 0,
			isPrimary: 0
		})), yh = an(q({}, th, {
			touches: 0,
			targetTouches: 0,
			changedTouches: 0,
			altKey: 0,
			metaKey: 0,
			ctrlKey: 0,
			shiftKey: 0,
			getModifierState: sn
		})), bh = an(q({}, $m, {
			propertyName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), xh = an(q({}, oh, {
			deltaX: function(e) {
				return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
			},
			deltaY: function(e) {
				return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
			},
			deltaZ: 0,
			deltaMode: 0
		})), Sh = an(q({}, $m, {
			newState: 0,
			oldState: 0
		})), Ch = [
			9,
			13,
			27,
			32
		], wh = 229, Th = qm && "CompositionEvent" in window, Eh = null;
		qm && "documentMode" in document && (Eh = document.documentMode);
		var Dh = qm && "TextEvent" in window && !Eh, Oh = qm && (!Th || Eh && 8 < Eh && 11 >= Eh), kh = 32, Ah = String.fromCharCode(kh), jh = !1, Mh = !1, Nh = {
			color: !0,
			date: !0,
			datetime: !0,
			"datetime-local": !0,
			email: !0,
			month: !0,
			number: !0,
			password: !0,
			range: !0,
			search: !0,
			tel: !0,
			text: !0,
			time: !0,
			url: !0,
			week: !0
		}, Ph = null, Fh = null, Ih = !1;
		qm && (Ih = pn("input") && (!document.documentMode || 9 < document.documentMode));
		var Lh = typeof Object.is == "function" ? Object.is : wn, Rh = qm && "documentMode" in document && 11 >= document.documentMode, zh = null, Bh = null, Vh = null, Hh = !1, Uh = {
			animationend: Mn("Animation", "AnimationEnd"),
			animationiteration: Mn("Animation", "AnimationIteration"),
			animationstart: Mn("Animation", "AnimationStart"),
			transitionrun: Mn("Transition", "TransitionRun"),
			transitionstart: Mn("Transition", "TransitionStart"),
			transitioncancel: Mn("Transition", "TransitionCancel"),
			transitionend: Mn("Transition", "TransitionEnd")
		}, Wh = {}, Gh = {};
		qm && (Gh = document.createElement("div").style, "AnimationEvent" in window || (delete Uh.animationend.animation, delete Uh.animationiteration.animation, delete Uh.animationstart.animation), "TransitionEvent" in window || delete Uh.transitionend.transition);
		var Kh = Nn("animationend"), qh = Nn("animationiteration"), Jh = Nn("animationstart"), Yh = Nn("transitionrun"), Xh = Nn("transitionstart"), Zh = Nn("transitioncancel"), Qh = Nn("transitionend"), $h = /* @__PURE__ */ new Map(), eg = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
		eg.push("scrollEnd");
		var tg = 0;
		if (typeof performance == "object" && typeof performance.now == "function") var ng = performance, rg = function() {
			return ng.now();
		};
		else {
			var ig = Date;
			rg = function() {
				return ig.now();
			};
		}
		var ag = typeof reportError == "function" ? reportError : function(e) {
			if (typeof window == "object" && typeof window.ErrorEvent == "function") {
				var t = new window.ErrorEvent("error", {
					bubbles: !0,
					cancelable: !0,
					message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
					error: e
				});
				if (!window.dispatchEvent(t)) return;
			} else if (typeof process == "object" && typeof process.emit == "function") {
				process.emit("uncaughtException", e);
				return;
			}
			console.error(e);
		}, og = "This object has been omitted by React in the console log to avoid sending too much data from the server. Try logging smaller or more specific objects.", sg = 0, cg = 1, lg = 2, ug = 3, dg = "–\xA0", fg = "+\xA0", pg = " \xA0", mg = typeof console < "u" && typeof console.timeStamp == "function" && typeof performance < "u" && typeof performance.measure == "function", hg = "Components ⚛", gg = "Scheduler ⚛", _g = "Blocking", vg = !1, yg = {
			color: "primary",
			properties: null,
			tooltipText: "",
			track: hg
		}, bg = {
			start: -0,
			end: -0,
			detail: { devtools: yg }
		}, xg = ["Changed Props", ""], Sg = "This component received deeply equal props. It might benefit from useMemo or the React Compiler in its owner.", Cg = ["Changed Props", Sg], wg = 1, Tg = 2, Eg = [], Dg = 0, Og = 0, kg = {};
		Object.freeze(kg);
		var Ag = null, jg = null, Y = 0, Mg = 1, Ng = 2, Pg = 8, Fg = 16, Ig = 32, Lg = !1;
		try {
			Object.preventExtensions({});
		} catch {
			Lg = !0;
		}
		var Rg = /* @__PURE__ */ new WeakMap(), zg = [], Bg = 0, Vg = null, Hg = 0, Ug = [], Wg = 0, Gg = null, Kg = 1, qg = "", Jg = null, Yg = null, Xg = !1, Zg = !1, Qg = null, $g = null, e_ = !1, t_ = Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), n_ = D(null), r_ = D(null), i_ = {}, a_ = null, o_ = null, s_ = !1, c_ = typeof AbortController < "u" ? AbortController : function() {
			var e = [], t = this.signal = {
				aborted: !1,
				addEventListener: function(t, n) {
					e.push(n);
				}
			};
			this.abort = function() {
				t.aborted = !0, e.forEach(function(e) {
					return e();
				});
			};
		}, l_ = bf.unstable_scheduleCallback, u_ = bf.unstable_NormalPriority, d_ = {
			$$typeof: Af,
			Consumer: null,
			Provider: null,
			_currentValue: null,
			_currentValue2: null,
			_threadCount: 0,
			_currentRenderer: null,
			_currentRenderer2: null
		}, f_ = bf.unstable_now, p_ = console.createTask ? console.createTask : function() {
			return null;
		}, m_ = 1, h_ = 2, g_ = -0, __ = -0, v_ = -0, y_ = null, b_ = -1.1, x_ = -0, S_ = -0, X = -1.1, Z = -1.1, C_ = null, w_ = !1, T_ = -0, E_ = -1.1, D_ = null, O_ = 0, k_ = null, A_ = null, j_ = -1.1, M_ = null, N_ = -1.1, P_ = -1.1, F_ = -0, I_ = -1.1, L_ = -1.1, R_ = 0, z_ = null, B_ = null, V_ = null, H_ = -1.1, U_ = null, W_ = -1.1, G_ = -1.1, K_ = -0, q_ = -0, J_ = 0, Y_ = null, X_ = 0, Z_ = -1.1, Q_ = !1, $_ = !1, ev = null, tv = 0, nv = 0, rv = null, iv = J.S;
		J.S = function(e, t) {
			if (_x = hp(), typeof t == "object" && t && typeof t.then == "function") {
				if (0 > I_ && 0 > L_) {
					I_ = f_();
					var n = zu(), r = Ru();
					(n !== W_ || r !== U_) && (W_ = -1.1), H_ = n, U_ = r;
				}
				_i(e, t);
			}
			iv !== null && iv(e, t);
		};
		var av = D(null), ov = {
			recordUnsafeLifecycleWarnings: function() {},
			flushPendingUnsafeLifecycleWarnings: function() {},
			recordLegacyContextWarning: function() {},
			flushLegacyContextWarning: function() {},
			discardPendingWarnings: function() {}
		}, sv = [], cv = [], lv = [], uv = [], dv = [], fv = [], pv = /* @__PURE__ */ new Set();
		ov.recordUnsafeLifecycleWarnings = function(e, t) {
			pv.has(e.type) || (typeof t.componentWillMount == "function" && !0 !== t.componentWillMount.__suppressDeprecationWarning && sv.push(e), e.mode & Pg && typeof t.UNSAFE_componentWillMount == "function" && cv.push(e), typeof t.componentWillReceiveProps == "function" && !0 !== t.componentWillReceiveProps.__suppressDeprecationWarning && lv.push(e), e.mode & Pg && typeof t.UNSAFE_componentWillReceiveProps == "function" && uv.push(e), typeof t.componentWillUpdate == "function" && !0 !== t.componentWillUpdate.__suppressDeprecationWarning && dv.push(e), e.mode & Pg && typeof t.UNSAFE_componentWillUpdate == "function" && fv.push(e));
		}, ov.flushPendingUnsafeLifecycleWarnings = function() {
			var e = /* @__PURE__ */ new Set();
			0 < sv.length && (sv.forEach(function(t) {
				e.add(E(t) || "Component"), pv.add(t.type);
			}), sv = []);
			var t = /* @__PURE__ */ new Set();
			0 < cv.length && (cv.forEach(function(e) {
				t.add(E(e) || "Component"), pv.add(e.type);
			}), cv = []);
			var n = /* @__PURE__ */ new Set();
			0 < lv.length && (lv.forEach(function(e) {
				n.add(E(e) || "Component"), pv.add(e.type);
			}), lv = []);
			var r = /* @__PURE__ */ new Set();
			0 < uv.length && (uv.forEach(function(e) {
				r.add(E(e) || "Component"), pv.add(e.type);
			}), uv = []);
			var i = /* @__PURE__ */ new Set();
			0 < dv.length && (dv.forEach(function(e) {
				i.add(E(e) || "Component"), pv.add(e.type);
			}), dv = []);
			var a = /* @__PURE__ */ new Set();
			if (0 < fv.length && (fv.forEach(function(e) {
				a.add(E(e) || "Component"), pv.add(e.type);
			}), fv = []), 0 < t.size) {
				var o = p(t);
				console.error("Using UNSAFE_componentWillMount in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n\nPlease update the following components: %s", o);
			}
			0 < r.size && (o = p(r), console.error("Using UNSAFE_componentWillReceiveProps in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n\nPlease update the following components: %s", o)), 0 < a.size && (o = p(a), console.error("Using UNSAFE_componentWillUpdate in strict mode is not recommended and may indicate bugs in your code. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n\nPlease update the following components: %s", o)), 0 < e.size && (o = p(e), console.warn("componentWillMount has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move code with side effects to componentDidMount, and set initial state in the constructor.\n* Rename componentWillMount to UNSAFE_componentWillMount to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < n.size && (o = p(n), console.warn("componentWillReceiveProps has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* If you're updating state whenever props change, refactor your code to use memoization techniques or move it to static getDerivedStateFromProps. Learn more at: https://react.dev/link/derived-state\n* Rename componentWillReceiveProps to UNSAFE_componentWillReceiveProps to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o)), 0 < i.size && (o = p(i), console.warn("componentWillUpdate has been renamed, and is not recommended for use. See https://react.dev/link/unsafe-component-lifecycles for details.\n\n* Move data fetching code or side effects to componentDidUpdate.\n* Rename componentWillUpdate to UNSAFE_componentWillUpdate to suppress this warning in non-strict mode. In React 18.x, only the UNSAFE_ name will work. To rename all deprecated lifecycles to their new names, you can run `npx react-codemod rename-unsafe-lifecycles` in your project source folder.\n\nPlease update the following components: %s", o));
		};
		var mv = /* @__PURE__ */ new Map(), hv = /* @__PURE__ */ new Set();
		ov.recordLegacyContextWarning = function(e, t) {
			for (var n = null, r = e; r !== null;) r.mode & Pg && (n = r), r = r.return;
			n === null ? console.error("Expected to find a StrictMode component in a strict mode tree. This error is likely caused by a bug in React. Please file an issue.") : !hv.has(e.type) && (r = mv.get(n), e.type.contextTypes != null || e.type.childContextTypes != null || t !== null && typeof t.getChildContext == "function") && (r === void 0 && (r = [], mv.set(n, r)), r.push(e));
		}, ov.flushLegacyContextWarning = function() {
			mv.forEach(function(e) {
				if (e.length !== 0) {
					var t = e[0], n = /* @__PURE__ */ new Set();
					e.forEach(function(e) {
						n.add(E(e) || "Component"), hv.add(e.type);
					});
					var r = p(n);
					L(t, function() {
						console.error("Legacy context API has been detected within a strict-mode tree.\n\nThe old API will be supported in all 16.x releases, but applications using it should migrate to the new version.\n\nPlease update the following components: %s\n\nLearn more about this warning here: https://react.dev/link/legacy-context", r);
					});
				}
			});
		}, ov.discardPendingWarnings = function() {
			sv = [], cv = [], lv = [], uv = [], dv = [], fv = [], mv = /* @__PURE__ */ new Map();
		};
		var gv = { react_stack_bottom_frame: function(e, t, n) {
			var r = lp;
			lp = !0;
			try {
				return e(t, n);
			} finally {
				lp = r;
			}
		} }, _v = gv.react_stack_bottom_frame.bind(gv), vv = { react_stack_bottom_frame: function(e) {
			var t = lp;
			lp = !0;
			try {
				return e.render();
			} finally {
				lp = t;
			}
		} }, yv = vv.react_stack_bottom_frame.bind(vv), bv = { react_stack_bottom_frame: function(e, t) {
			try {
				t.componentDidMount();
			} catch (t) {
				Dl(e, e.return, t);
			}
		} }, xv = bv.react_stack_bottom_frame.bind(bv), Sv = { react_stack_bottom_frame: function(e, t, n, r, i) {
			try {
				t.componentDidUpdate(n, r, i);
			} catch (t) {
				Dl(e, e.return, t);
			}
		} }, Cv = Sv.react_stack_bottom_frame.bind(Sv), wv = { react_stack_bottom_frame: function(e, t) {
			var n = t.stack;
			e.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		} }, Tv = wv.react_stack_bottom_frame.bind(wv), Ev = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n.componentWillUnmount();
			} catch (n) {
				Dl(e, t, n);
			}
		} }, Dv = Ev.react_stack_bottom_frame.bind(Ev), Ov = { react_stack_bottom_frame: function(e) {
			var t = e.create;
			return e = e.inst, t = t(), e.destroy = t;
		} }, kv = Ov.react_stack_bottom_frame.bind(Ov), Av = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n();
			} catch (n) {
				Dl(e, t, n);
			}
		} }, jv = Av.react_stack_bottom_frame.bind(Av), Mv = { react_stack_bottom_frame: function(e) {
			var t = e._init;
			return t(e._payload);
		} }, Nv = Mv.react_stack_bottom_frame.bind(Mv), Pv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."), Fv = Error("Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), Iv = Error("Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."), Lv = { then: function() {
			console.error("Internal React error: A listener was unexpectedly attached to a \"noop\" thenable. This is a bug in React. Please file an issue.");
		} }, Rv = null, zv = !1, Bv = null, Vv = 0, Hv = null, Uv, Wv = Uv = !1, Gv = {}, Kv = {}, qv = {};
		f = function(e, t, n) {
			if (typeof n == "object" && n && n._store && (!n._store.validated && n.key == null || n._store.validated === 2)) {
				if (typeof n._store != "object") throw Error("React Component in warnForMissingKey should have a _store. This error is likely caused by a bug in React. Please file an issue.");
				n._store.validated = 1;
				var r = E(e), i = r || "null";
				if (!Gv[i]) {
					Gv[i] = !0, n = n._owner, e = e._debugOwner;
					var a = "";
					e && typeof e.tag == "number" && (i = E(e)) && (a = "\n\nCheck the render method of `" + i + "`."), a || r && (a = "\n\nCheck the top-level render call using <" + r + ">.");
					var o = "";
					n != null && e !== n && (r = null, typeof n.tag == "number" ? r = E(n) : typeof n.name == "string" && (r = n.name), r && (o = " It was passed a child from " + r + ".")), L(t, function() {
						console.error("Each child in a list should have a unique \"key\" prop.%s%s See https://react.dev/link/warning-keys for more information.", a, o);
					});
				}
			}
		};
		var Jv = Bi(!0), Yv = Bi(!1), Xv = 0, Zv = 1, Qv = 2, $v = 3, ey = !1, ty = !1, ny = null, ry = !1, iy = D(null), ay = D(0), oy = D(null), sy = null, cy = 1, ly = 2, uy = D(0), dy = 0, fy = 1, py = 2, my = 4, hy = 8, gy, _y = /* @__PURE__ */ new Set(), vy = /* @__PURE__ */ new Set(), yy = /* @__PURE__ */ new Set(), by = /* @__PURE__ */ new Set(), xy = 0, Q = null, Sy = null, Cy = null, wy = !1, Ty = !1, Ey = !1, Dy = 0, Oy = 0, ky = null, Ay = 0, jy = 25, $ = null, My = null, Ny = -1, Py = !1, Fy = {
			readContext: qr,
			use: Ca,
			useCallback: ua,
			useContext: ua,
			useEffect: ua,
			useImperativeHandle: ua,
			useLayoutEffect: ua,
			useInsertionEffect: ua,
			useMemo: ua,
			useReducer: ua,
			useRef: ua,
			useState: ua,
			useDebugValue: ua,
			useDeferredValue: ua,
			useTransition: ua,
			useSyncExternalStore: ua,
			useId: ua,
			useHostTransitionStatus: ua,
			useFormState: ua,
			useActionState: ua,
			useOptimistic: ua,
			useMemoCache: ua,
			useCacheRefresh: ua
		};
		Fy.useEffectEvent = ua;
		var Iy = null, Ly = null, Ry = null, zy = null, By = null, Vy = null, Hy = null;
		Iy = {
			readContext: function(e) {
				return qr(e);
			},
			use: Ca,
			useCallback: function(e, t) {
				return $ = "useCallback", U(), ca(t), po(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", U(), qr(e);
			},
			useEffect: function(e, t) {
				return $ = "useEffect", U(), ca(t), ao(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", U(), ca(n), uo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				$ = "useInsertionEffect", U(), ca(t), ro(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", U(), ca(t), co(e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", U(), ca(t);
				var n = J.H;
				J.H = By;
				try {
					return ho(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", U();
				var r = J.H;
				J.H = By;
				try {
					return Ea(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function(e) {
				return $ = "useRef", U(), no(e);
			},
			useState: function(e) {
				$ = "useState", U();
				var t = J.H;
				J.H = By;
				try {
					return Ra(e);
				} finally {
					J.H = t;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", U();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", U(), _o(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", U(), Do();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", U(), Aa(e, t, n);
			},
			useId: function() {
				return $ = "useId", U(), jo();
			},
			useFormState: function(e, t) {
				return $ = "useFormState", U(), la(), Xa(e, t);
			},
			useActionState: function(e, t) {
				return $ = "useActionState", U(), Xa(e, t);
			},
			useOptimistic: function(e) {
				return $ = "useOptimistic", U(), za(e);
			},
			useHostTransitionStatus: Ao,
			useMemoCache: wa,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", U(), Mo();
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", U(), so(e);
			}
		}, Ly = {
			readContext: function(e) {
				return qr(e);
			},
			use: Ca,
			useCallback: function(e, t) {
				return $ = "useCallback", W(), po(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", W(), qr(e);
			},
			useEffect: function(e, t) {
				return $ = "useEffect", W(), ao(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", W(), uo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				$ = "useInsertionEffect", W(), ro(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", W(), co(e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", W();
				var n = J.H;
				J.H = By;
				try {
					return ho(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", W();
				var r = J.H;
				J.H = By;
				try {
					return Ea(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function(e) {
				return $ = "useRef", W(), no(e);
			},
			useState: function(e) {
				$ = "useState", W();
				var t = J.H;
				J.H = By;
				try {
					return Ra(e);
				} finally {
					J.H = t;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", W();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", W(), _o(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", W(), Do();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", W(), Aa(e, t, n);
			},
			useId: function() {
				return $ = "useId", W(), jo();
			},
			useActionState: function(e, t) {
				return $ = "useActionState", W(), Xa(e, t);
			},
			useFormState: function(e, t) {
				return $ = "useFormState", W(), la(), Xa(e, t);
			},
			useOptimistic: function(e) {
				return $ = "useOptimistic", W(), za(e);
			},
			useHostTransitionStatus: Ao,
			useMemoCache: wa,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", W(), Mo();
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", W(), so(e);
			}
		}, Ry = {
			readContext: function(e) {
				return qr(e);
			},
			use: Ca,
			useCallback: function(e, t) {
				return $ = "useCallback", W(), mo(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", W(), qr(e);
			},
			useEffect: function(e, t) {
				$ = "useEffect", W(), io(2048, hy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", W(), fo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return $ = "useInsertionEffect", W(), io(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", W(), io(4, my, e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", W();
				var n = J.H;
				J.H = Vy;
				try {
					return go(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", W();
				var r = J.H;
				J.H = Vy;
				try {
					return Da(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function() {
				return $ = "useRef", W(), ba().memoizedState;
			},
			useState: function() {
				$ = "useState", W();
				var e = J.H;
				J.H = Vy;
				try {
					return Da(Ta);
				} finally {
					J.H = e;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", W();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", W(), vo(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", W(), Oo();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", W(), ja(e, t, n);
			},
			useId: function() {
				return $ = "useId", W(), ba().memoizedState;
			},
			useFormState: function(e) {
				return $ = "useFormState", W(), la(), Za(e);
			},
			useActionState: function(e) {
				return $ = "useActionState", W(), Za(e);
			},
			useOptimistic: function(e, t) {
				return $ = "useOptimistic", W(), Ba(e, t);
			},
			useHostTransitionStatus: Ao,
			useMemoCache: wa,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", W(), ba().memoizedState;
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", W(), G(e);
			}
		}, zy = {
			readContext: function(e) {
				return qr(e);
			},
			use: Ca,
			useCallback: function(e, t) {
				return $ = "useCallback", W(), mo(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", W(), qr(e);
			},
			useEffect: function(e, t) {
				$ = "useEffect", W(), io(2048, hy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", W(), fo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return $ = "useInsertionEffect", W(), io(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", W(), io(4, my, e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", W();
				var n = J.H;
				J.H = Hy;
				try {
					return go(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", W();
				var r = J.H;
				J.H = Hy;
				try {
					return ka(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function() {
				return $ = "useRef", W(), ba().memoizedState;
			},
			useState: function() {
				$ = "useState", W();
				var e = J.H;
				J.H = Hy;
				try {
					return ka(Ta);
				} finally {
					J.H = e;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", W();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", W(), yo(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", W(), ko();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", W(), ja(e, t, n);
			},
			useId: function() {
				return $ = "useId", W(), ba().memoizedState;
			},
			useFormState: function(e) {
				return $ = "useFormState", W(), la(), eo(e);
			},
			useActionState: function(e) {
				return $ = "useActionState", W(), eo(e);
			},
			useOptimistic: function(e, t) {
				return $ = "useOptimistic", W(), Ha(e, t);
			},
			useHostTransitionStatus: Ao,
			useMemoCache: wa,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", W(), ba().memoizedState;
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", W(), G(e);
			}
		}, By = {
			readContext: function(e) {
				return l(), qr(e);
			},
			use: function(e) {
				return c(), Ca(e);
			},
			useCallback: function(e, t) {
				return $ = "useCallback", c(), U(), po(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", c(), U(), qr(e);
			},
			useEffect: function(e, t) {
				return $ = "useEffect", c(), U(), ao(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", c(), U(), uo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				$ = "useInsertionEffect", c(), U(), ro(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", c(), U(), co(e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", c(), U();
				var n = J.H;
				J.H = By;
				try {
					return ho(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", c(), U();
				var r = J.H;
				J.H = By;
				try {
					return Ea(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function(e) {
				return $ = "useRef", c(), U(), no(e);
			},
			useState: function(e) {
				$ = "useState", c(), U();
				var t = J.H;
				J.H = By;
				try {
					return Ra(e);
				} finally {
					J.H = t;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", c(), U();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", c(), U(), _o(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", c(), U(), Do();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", c(), U(), Aa(e, t, n);
			},
			useId: function() {
				return $ = "useId", c(), U(), jo();
			},
			useFormState: function(e, t) {
				return $ = "useFormState", c(), U(), Xa(e, t);
			},
			useActionState: function(e, t) {
				return $ = "useActionState", c(), U(), Xa(e, t);
			},
			useOptimistic: function(e) {
				return $ = "useOptimistic", c(), U(), za(e);
			},
			useMemoCache: function(e) {
				return c(), wa(e);
			},
			useHostTransitionStatus: Ao,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", U(), Mo();
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", c(), U(), so(e);
			}
		}, Vy = {
			readContext: function(e) {
				return l(), qr(e);
			},
			use: function(e) {
				return c(), Ca(e);
			},
			useCallback: function(e, t) {
				return $ = "useCallback", c(), W(), mo(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", c(), W(), qr(e);
			},
			useEffect: function(e, t) {
				$ = "useEffect", c(), W(), io(2048, hy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", c(), W(), fo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return $ = "useInsertionEffect", c(), W(), io(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", c(), W(), io(4, my, e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", c(), W();
				var n = J.H;
				J.H = Vy;
				try {
					return go(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", c(), W();
				var r = J.H;
				J.H = Vy;
				try {
					return Da(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function() {
				return $ = "useRef", c(), W(), ba().memoizedState;
			},
			useState: function() {
				$ = "useState", c(), W();
				var e = J.H;
				J.H = Vy;
				try {
					return Da(Ta);
				} finally {
					J.H = e;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", c(), W();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", c(), W(), vo(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", c(), W(), Oo();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", c(), W(), ja(e, t, n);
			},
			useId: function() {
				return $ = "useId", c(), W(), ba().memoizedState;
			},
			useFormState: function(e) {
				return $ = "useFormState", c(), W(), Za(e);
			},
			useActionState: function(e) {
				return $ = "useActionState", c(), W(), Za(e);
			},
			useOptimistic: function(e, t) {
				return $ = "useOptimistic", c(), W(), Ba(e, t);
			},
			useMemoCache: function(e) {
				return c(), wa(e);
			},
			useHostTransitionStatus: Ao,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", W(), ba().memoizedState;
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", c(), W(), G(e);
			}
		}, Hy = {
			readContext: function(e) {
				return l(), qr(e);
			},
			use: function(e) {
				return c(), Ca(e);
			},
			useCallback: function(e, t) {
				return $ = "useCallback", c(), W(), mo(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", c(), W(), qr(e);
			},
			useEffect: function(e, t) {
				$ = "useEffect", c(), W(), io(2048, hy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", c(), W(), fo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return $ = "useInsertionEffect", c(), W(), io(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", c(), W(), io(4, my, e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", c(), W();
				var n = J.H;
				J.H = Vy;
				try {
					return go(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", c(), W();
				var r = J.H;
				J.H = Vy;
				try {
					return ka(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function() {
				return $ = "useRef", c(), W(), ba().memoizedState;
			},
			useState: function() {
				$ = "useState", c(), W();
				var e = J.H;
				J.H = Vy;
				try {
					return ka(Ta);
				} finally {
					J.H = e;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", c(), W();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", c(), W(), yo(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", c(), W(), ko();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", c(), W(), ja(e, t, n);
			},
			useId: function() {
				return $ = "useId", c(), W(), ba().memoizedState;
			},
			useFormState: function(e) {
				return $ = "useFormState", c(), W(), eo(e);
			},
			useActionState: function(e) {
				return $ = "useActionState", c(), W(), eo(e);
			},
			useOptimistic: function(e, t) {
				return $ = "useOptimistic", c(), W(), Ha(e, t);
			},
			useMemoCache: function(e) {
				return c(), wa(e);
			},
			useHostTransitionStatus: Ao,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", W(), ba().memoizedState;
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", c(), W(), G(e);
			}
		};
		var Uy = {}, Wy = /* @__PURE__ */ new Set(), Gy = /* @__PURE__ */ new Set(), Ky = /* @__PURE__ */ new Set(), qy = /* @__PURE__ */ new Set(), Jy = /* @__PURE__ */ new Set(), Yy = /* @__PURE__ */ new Set(), Xy = /* @__PURE__ */ new Set(), Zy = /* @__PURE__ */ new Set(), Qy = /* @__PURE__ */ new Set(), $y = /* @__PURE__ */ new Set();
		Object.freeze(Uy);
		var eb = {
			enqueueSetState: function(e, t, n) {
				e = e._reactInternals;
				var r = Gc(e), i = Wi(r);
				i.payload = t, n != null && (Vo(n), i.callback = n), t = Gi(e, i, r), t !== null && (Qr(r, "this.setState()", e), qc(t, e, r), Ki(t, e, r));
			},
			enqueueReplaceState: function(e, t, n) {
				e = e._reactInternals;
				var r = Gc(e), i = Wi(r);
				i.tag = Zv, i.payload = t, n != null && (Vo(n), i.callback = n), t = Gi(e, i, r), t !== null && (Qr(r, "this.replaceState()", e), qc(t, e, r), Ki(t, e, r));
			},
			enqueueForceUpdate: function(e, t) {
				e = e._reactInternals;
				var n = Gc(e), r = Wi(n);
				r.tag = Qv, t != null && (Vo(t), r.callback = t), t = Gi(e, r, n), t !== null && (Qr(n, "this.forceUpdate()", e), qc(t, e, n), Ki(t, e, n));
			}
		}, tb = null, nb = null, rb = Error("This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."), ib = !1, ab = {}, ob = {}, sb = {}, cb = {}, lb = !1, ub = {}, db = {}, fb = {
			dehydrated: null,
			treeContext: null,
			retryLane: 0,
			hydrationErrors: null
		}, pb = !1, mb = null;
		mb = /* @__PURE__ */ new Set();
		var hb = !1, gb = !1, _b = !1, vb = typeof WeakSet == "function" ? WeakSet : Set, yb = null, bb = null, xb = null, Sb = null, Cb = !1, wb = null, Tb = !1, Eb = 8192, Db = {
			getCacheForType: function(e) {
				var t = qr(d_), n = t.data.get(e);
				return n === void 0 && (n = e(), t.data.set(e, n)), n;
			},
			cacheSignal: function() {
				return qr(d_).controller.signal;
			},
			getOwner: function() {
				return cp;
			}
		};
		if (typeof Symbol == "function" && Symbol.for) {
			var Ob = Symbol.for;
			Ob("selector.component"), Ob("selector.has_pseudo_class"), Ob("selector.role"), Ob("selector.test_id"), Ob("selector.text");
		}
		var kb = [], Ab = typeof WeakMap == "function" ? WeakMap : Map, jb = 0, Mb = 2, Nb = 4, Pb = 0, Fb = 1, Ib = 2, Lb = 3, Rb = 4, zb = 6, Bb = 5, Vb = jb, Hb = null, Ub = null, Wb = 0, Gb = 0, Kb = 1, qb = 2, Jb = 3, Yb = 4, Xb = 5, Zb = 6, Qb = 7, $b = 8, ex = 9, tx = Gb, nx = null, rx = !1, ix = !1, ax = !1, ox = 0, sx = Pb, cx = 0, lx = 0, ux = 0, dx = 0, fx = 0, px = null, mx = null, hx = !1, gx = 0, _x = 0, vx = 300, yx = Infinity, bx = 500, xx = null, Sx = null, Cx = null, wx = 0, Tx = 1, Ex = 2, Dx = 3, Ox = 0, kx = 1, Ax = 2, jx = 3, Mx = 4, Nx = 5, Px = 0, Fx = null, Ix = null, Lx = 0, Rx = 0, zx = -0, Bx = null, Vx = null, Hx = null, Ux = wx, Wx = null, Gx = 50, Kx = 0, qx = null, Jx = !1, Yx = !1, Xx = 50, Zx = 0, Qx = null, $x = !1, eS = null, tS = !1, nS = /* @__PURE__ */ new Set(), rS = {}, iS = null, aS = null, oS = !1, sS = !1, cS = !1, lS = !1, uS = 0, dS = {};
		(function() {
			for (var e = 0; e < eg.length; e++) {
				var t = eg[e], n = t.toLowerCase();
				t = t[0].toUpperCase() + t.slice(1), Pn(n, "on" + t);
			}
			Pn(Kh, "onAnimationEnd"), Pn(qh, "onAnimationIteration"), Pn(Jh, "onAnimationStart"), Pn("dblclick", "onDoubleClick"), Pn("focusin", "onFocus"), Pn("focusout", "onBlur"), Pn(Yh, "onTransitionRun"), Pn(Xh, "onTransitionStart"), Pn(Zh, "onTransitionCancel"), Pn(Qh, "onTransitionEnd");
		})(), We("onMouseEnter", ["mouseout", "mouseover"]), We("onMouseLeave", ["mouseout", "mouseover"]), We("onPointerEnter", ["pointerout", "pointerover"]), We("onPointerLeave", ["pointerout", "pointerover"]), V("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), V("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), V("onBeforeInput", [
			"compositionend",
			"keypress",
			"textInput",
			"paste"
		]), V("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), V("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), V("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
		var fS = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), pS = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fS)), mS = "_reactListening" + Math.random().toString(36).slice(2), hS = !1, gS = !1, _S = !1, vS = !1, yS = !1, bS = !1, xS = !1, SS = {}, CS = /\r\n?/g, wS = /\u0000|\uFFFD/g, TS = "http://www.w3.org/1999/xlink", ES = "http://www.w3.org/XML/1998/namespace", DS = "javascript:throw new Error('React form unexpectedly submitted.')", OS = "suppressHydrationWarning", kS = "&", AS = "/&", jS = "$", MS = "/$", NS = "$?", PS = "$~", FS = "$!", IS = "html", LS = "body", RS = "head", zS = "F!", BS = "F", VS = "loading", HS = "style", US = 0, WS = 1, GS = 2, KS = null, qS = null, JS = {
			dialog: !0,
			webview: !0
		}, YS = null, XS = void 0, ZS = typeof setTimeout == "function" ? setTimeout : void 0, QS = typeof clearTimeout == "function" ? clearTimeout : void 0, $S = -1, eC = typeof Promise == "function" ? Promise : void 0, tC = typeof queueMicrotask == "function" ? queueMicrotask : eC === void 0 ? ZS : function(e) {
			return eC.resolve(null).then(e).catch(Bu);
		}, nC = null, rC = 0, iC = 1, aC = 2, oC = 3, sC = 4, cC = /* @__PURE__ */ new Map(), lC = /* @__PURE__ */ new Set(), uC = Vf.d;
		Vf.d = {
			f: function() {
				var e = uC.f(), t = Qc();
				return e || t;
			},
			r: function(e) {
				var t = Be(e);
				t !== null && t.tag === 5 && t.type === "form" ? Eo(t) : uC.r(e);
			},
			D: function(e) {
				uC.D(e), Cd("dns-prefetch", e, null);
			},
			C: function(e, t) {
				uC.C(e, t), Cd("preconnect", e, t);
			},
			L: function(e, t, n) {
				uC.L(e, t, n);
				var r = dC;
				if (r && e && t) {
					var i = "link[rel=\"preload\"][as=\"" + rt(t) + "\"]";
					t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + rt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + rt(n.imageSizes) + "\"]")) : i += "[href=\"" + rt(e) + "\"]";
					var a = i;
					switch (t) {
						case "style":
							a = K(e);
							break;
						case "script": a = kd(e);
					}
					cC.has(a) || (e = q({
						rel: "preload",
						href: t === "image" && n && n.imageSrcSet ? void 0 : e,
						as: t
					}, n), cC.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Ed(a)) || t === "script" && r.querySelector(Ad(a)) || (t = r.createElement("link"), yu(t, "link", e), Ue(t), r.head.appendChild(t)));
				}
			},
			m: function(e, t) {
				uC.m(e, t);
				var n = dC;
				if (n && e) {
					var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + rt(r) + "\"][href=\"" + rt(e) + "\"]", a = i;
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": a = kd(e);
					}
					if (!cC.has(a) && (e = q({
						rel: "modulepreload",
						href: e
					}, t), cC.set(a, e), n.querySelector(i) === null)) {
						switch (r) {
							case "audioworklet":
							case "paintworklet":
							case "serviceworker":
							case "sharedworker":
							case "worker":
							case "script": if (n.querySelector(Ad(a))) return;
						}
						r = n.createElement("link"), yu(r, "link", e), Ue(r), n.head.appendChild(r);
					}
				}
			},
			X: function(e, t) {
				uC.X(e, t);
				var n = dC;
				if (n && e) {
					var r = He(n).hoistableScripts, i = kd(e), a = r.get(i);
					a || (a = n.querySelector(Ad(i)), a || (e = q({
						src: e,
						async: !0
					}, t), (t = cC.get(i)) && Pd(e, t), a = n.createElement("script"), Ue(a), yu(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			},
			S: function(e, t, n) {
				uC.S(e, t, n);
				var r = dC;
				if (r && e) {
					var i = He(r).hoistableStyles, a = K(e);
					t ||= "default";
					var o = i.get(a);
					if (!o) {
						var s = {
							loading: rC,
							preload: null
						};
						if (o = r.querySelector(Ed(a))) s.loading = iC | sC;
						else {
							e = q({
								rel: "stylesheet",
								href: e,
								"data-precedence": t
							}, n), (n = cC.get(a)) && Nd(e, n);
							var c = o = r.createElement("link");
							Ue(c), yu(c, "link", e), c._p = new Promise(function(e, t) {
								c.onload = e, c.onerror = t;
							}), c.addEventListener("load", function() {
								s.loading |= iC;
							}), c.addEventListener("error", function() {
								s.loading |= aC;
							}), s.loading |= sC, Md(o, t, r);
						}
						o = {
							type: "stylesheet",
							instance: o,
							count: 1,
							state: s
						}, i.set(a, o);
					}
				}
			},
			M: function(e, t) {
				uC.M(e, t);
				var n = dC;
				if (n && e) {
					var r = He(n).hoistableScripts, i = kd(e), a = r.get(i);
					a || (a = n.querySelector(Ad(i)), a || (e = q({
						src: e,
						async: !0,
						type: "module"
					}, t), (t = cC.get(i)) && Pd(e, t), a = n.createElement("script"), Ue(a), yu(a, "link", e), n.head.appendChild(a)), a = {
						type: "script",
						instance: a,
						count: 1,
						state: null
					}, r.set(i, a));
				}
			}
		};
		var dC = typeof document > "u" ? null : document, fC = null, pC = 6e4, mC = 800, hC = 500, gC = 0, _C = null, vC = null, yC = Hf, bC = {
			$$typeof: Af,
			Provider: null,
			Consumer: null,
			_currentValue: yC,
			_currentValue2: yC,
			_threadCount: 0
		}, xC = "%c%s%c", SC = "background: #e6e6e6;background: light-dark(rgba(0,0,0,0.1), rgba(255,255,255,0.25));color: #000000;color: light-dark(#000000, #ffffff);border-radius: 2px", CC = "", wC = " ", TC = Function.prototype.bind, EC = !1, DC = null, OC = null, kC = null, AC = null, jC = null, MC = null, NC = null, PC = null, FC = null, IC = null;
		DC = function(e, r, i, a) {
			r = t(e, r), r !== null && (i = n(r.memoizedState, i, 0, a), r.memoizedState = i, r.baseState = i, e.memoizedProps = q({}, e.memoizedProps), i = nr(e, 2), i !== null && qc(i, e, 2));
		}, OC = function(e, n, r) {
			n = t(e, n), n !== null && (r = a(n.memoizedState, r, 0), n.memoizedState = r, n.baseState = r, e.memoizedProps = q({}, e.memoizedProps), r = nr(e, 2), r !== null && qc(r, e, 2));
		}, kC = function(e, n, i, a) {
			n = t(e, n), n !== null && (i = r(n.memoizedState, i, a), n.memoizedState = i, n.baseState = i, e.memoizedProps = q({}, e.memoizedProps), i = nr(e, 2), i !== null && qc(i, e, 2));
		}, AC = function(e, t, r) {
			e.pendingProps = n(e.memoizedProps, t, 0, r), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = nr(e, 2), t !== null && qc(t, e, 2);
		}, jC = function(e, t) {
			e.pendingProps = a(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = nr(e, 2), t !== null && qc(t, e, 2);
		}, MC = function(e, t, n) {
			e.pendingProps = r(e.memoizedProps, t, n), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = nr(e, 2), t !== null && qc(t, e, 2);
		}, NC = function(e) {
			var t = nr(e, 2);
			t !== null && qc(t, e, 2);
		}, PC = function(e) {
			var t = Te(), n = nr(e, t);
			n !== null && qc(n, e, t);
		}, FC = function(e) {
			s = e;
		}, IC = function(e) {
			o = e;
		};
		var LC = !0, RC = null, zC = !1, BC = null, VC = null, HC = null, UC = /* @__PURE__ */ new Map(), WC = /* @__PURE__ */ new Map(), GC = [], KC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" "), qC = null;
		if (vf.prototype.render = _f.prototype.render = function(e) {
			var t = this._internalRoot;
			if (t === null) throw Error("Cannot update an unmounted root.");
			var n = arguments;
			typeof n[1] == "function" ? console.error("does not support the second callback argument. To execute a side effect after rendering, declare it in a component body with useEffect().") : b(n[1]) ? console.error("You passed a container to the second argument of root.render(...). You don't need to pass it again since you already passed it to create the root.") : n[1] !== void 0 && console.error("You passed a second argument to root.render(...) but it only accepts one argument."), n = e;
			var r = t.current;
			qd(r, Gc(r), n, t, null, null);
		}, vf.prototype.unmount = _f.prototype.unmount = function() {
			var e = arguments;
			if (typeof e[0] == "function" && console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."), e = this._internalRoot, e !== null) {
				this._internalRoot = null;
				var t = e.containerInfo;
				(Vb & (Mb | Nb)) !== jb && console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), qd(e.current, 2, null, e, null, null), Qc(), t[Vp] = null;
			}
		}, vf.prototype.unstable_scheduleHydration = function(e) {
			if (e) {
				var t = Ie();
				e = {
					blockedOn: null,
					target: e,
					priority: t
				};
				for (var n = 0; n < GC.length && t !== 0 && t < GC[n].priority; n++);
				GC.splice(n, 0, e), n === 0 && lf(e);
			}
		}, (function() {
			var e = xf.version;
			if (e !== "19.2.8") throw Error("Incompatible React versions: The \"react\" and \"react-dom\" packages must have the exact same version. Instead got:\n  - react:      " + (e + "\n  - react-dom:  19.2.8\nLearn more: https://react.dev/warnings/version-mismatch"));
		})(), typeof Map == "function" && Map.prototype != null && typeof Map.prototype.forEach == "function" && typeof Set == "function" && Set.prototype != null && typeof Set.prototype.clear == "function" && typeof Set.prototype.forEach == "function" || console.error("React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://react.dev/link/react-polyfills"), Vf.findDOMNode = function(e) {
			var t = e._reactInternals;
			if (t === void 0) throw typeof e.render == "function" ? Error("Unable to find node on an unmounted component.") : (e = Object.keys(e).join(","), Error("Argument appears to not be a ReactComponent. Keys: " + e));
			return e = w(t), e = e === null ? null : te(e), e = e === null ? null : e.stateNode, e;
		}, !(function() {
			var e = {
				bundleType: 1,
				version: "19.2.8",
				rendererPackageName: "react-dom",
				currentDispatcherRef: J,
				reconcilerVersion: "19.2.8"
			};
			return e.overrideHookState = DC, e.overrideHookStateDeletePath = OC, e.overrideHookStateRenamePath = kC, e.overrideProps = AC, e.overridePropsDeletePath = jC, e.overridePropsRenamePath = MC, e.scheduleUpdate = NC, e.scheduleRetry = PC, e.setErrorHandler = FC, e.setSuspenseHandler = IC, e.scheduleRefresh = v, e.scheduleRoot = g, e.setRefreshHandler = y, e.getCurrentFiber = Qd, be(e);
		})() && qm && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
			var JC = window.location.protocol;
			/^(https?|file):$/.test(JC) && console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (JC === "file:" ? "\nYou might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq" : ""), "font-weight:bold");
		}
		e.createRoot = function(e, t) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			yf(e);
			var n = !1, r = "", i = Ko, a = qo, o = Jo;
			return t != null && (t.hydrate ? console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t && t.$$typeof === wf && console.error("You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:\n\n  let root = createRoot(domContainer);\n  root.render(<App />);"), !0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Gd(e, 1, !1, null, null, n, r, null, i, a, o, gf), e[Vp] = t.current, ru(e), new _f(t);
		}, e.hydrateRoot = function(e, t, n) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			yf(e), t === void 0 && console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
			var r = !1, i = "", a = Ko, o = qo, s = Jo, c = null;
			return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (a = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (s = n.onRecoverableError), n.formState !== void 0 && (c = n.formState)), t = Gd(e, 1, !0, t, n ?? null, r, i, c, a, o, s, gf), t.context = Kd(null), n = t.current, r = Gc(n), r = Me(r), i = Wi(r), i.callback = null, Gi(n, i, r), Qr(r, "hydrateRoot()", null), n = r, t.current.lanes = n, De(t, n), Bl(t), e[Vp] = t.current, ru(e), new vf(t);
		}, e.version = "19.2.8", typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
	})();
})), b = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") {
			if (process.env.NODE_ENV !== "production") throw Error("^_^");
			try {
				__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
			} catch (e) {
				console.error(e);
			}
		}
	}
	process.env.NODE_ENV === "production" ? (n(), t.exports = v()) : t.exports = y();
})), x = /* @__PURE__ */ c(d(), 1), ee = b(), S = (e) => e.isTrusted;
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
function C(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var w = /* @__PURE__ */ new WeakMap();
function te(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = C(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), w.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), w.delete(e);
	};
}
var ne = (e) => e.disabled || e.formDisabled, T = (e, t) => te(e, (e) => t.set({ formDisabled: e })), re = /* @__PURE__ */ new Set([
	"image-load",
	"image-error",
	"imperative",
	"item-removed",
	"unmount",
	"reset",
	"restore",
	"timeout",
	"resize",
	"page-hide"
]), E;
function D(e, t) {
	if (E === "agent") return E;
	if (re.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && E ? E : e;
	}
	return E ?? "programmatic";
}
function ie(e, t) {
	let n = E;
	E = e;
	try {
		return t();
	} finally {
		E = n;
	}
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var O = "Loading", k = 1e3, ae = /* @__PURE__ */ new WeakSet(), A = (e) => !!e && typeof e.then == "function" && !ae.has(e), j = /* @__PURE__ */ Symbol("canceled action");
function M(e, t, n) {
	let r = (e) => {
		n.failed(e);
	}, i = () => ie(t, n.done), a;
	try {
		a = e({ source: t });
	} catch (e) {
		return r(e);
	}
	if (a !== j) {
		if (!A(a)) return i();
		n.pending(!0), a.then(() => {
			n.pending(!1), i();
		}, (e) => {
			n.pending(!1), r(e);
		});
	}
}
function oe(e, t) {
	let n = () => {
		let t = e.options().pendingAnnouncement ?? O;
		import("./announce-Bi43bjec.js").then(({ announce: e }) => i && e(t), () => {});
	}, r, i = !1, a = e.store.subscribe(() => {
		let e = t();
		e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, k)));
	});
	e.onDestroy(() => {
		i = !1, clearTimeout(r), a();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function N(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function se(e) {
	return {
		role: (t, n) => e(t, n) === "other" ? "button" : void 0,
		roles: ["button"]
	};
}
function P(e, t) {
	let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
	return {
		type: i ? t.type : void 0,
		disabled: i && a ? "" : void 0,
		"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
		tabindex: t.tabindex ?? o
	};
}
function F(e, t) {
	S(e) ? ie("keyboard", () => t.click()) : t.click();
}
function ce(e, t) {
	e.target === t && N(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || F(e, t)) : e.key === " " && e.preventDefault());
}
function le(e, t) {
	e.target === t && e.key === " " && N(t) === "other" && F(e, t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/keep.js
var I = /* @__PURE__ */ new WeakMap(), ue, de = !1, fe = 0;
function pe(e) {
	fe++;
	try {
		e();
	} finally {
		fe--;
	}
}
function L(e) {
	let t = ue, n = { starts: [] };
	ue = n;
	let r;
	try {
		r = e();
	} finally {
		ue = t;
	}
	return I.set(r, n), t ? t.starts.push(() => (_e(r), () => R(r))) : !de && typeof document < "u" && _e(r), r;
}
function me(e) {
	let t = de;
	de = !0;
	try {
		return e();
	} finally {
		de = t;
	}
}
function he(e) {
	ue && ue.starts.push(e);
}
function ge(e, t) {
	let n = ue, r = { starts: [] };
	ue = r;
	try {
		t();
	} finally {
		ue = n;
	}
	let i = I.get(e);
	if (i) {
		i.starts.push(...r.starts);
		for (let e of i.stops ? r.starts : []) {
			let t = e();
			t && i.stops.push(t);
		}
	}
}
function _e(e) {
	let t = I.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function R(e) {
	let t = I.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function ve(e) {
	R(e), I.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var ye = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), be = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function z(e, t) {
	e?.[ye]?.(t);
}
function xe(e, t) {
	e?.[be]?.(t);
}
function Se(e, t) {
	let n = e.options().controller, r = !1;
	he(() => (r = !0, z(n, t), () => {
		r = !1, xe(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (xe(n, t), n = e, r && z(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var Ce = /* @__PURE__ */ new WeakMap();
function B(e, t, n, r) {
	let i = Ce.get(e);
	if (!i) return n;
	let a = n ?? {};
	for (let o of i) {
		if (!n && o.from === "state") continue;
		let i = {
			...r,
			...a
		}, s = o.from === "state" ? e.view(i, () => o.derive(i)) : o.derive(a, r, t);
		a = { ...a };
		for (let e of o.keys) s && e in s ? a[e] = s[e] : o.from === "state" && (a[e] = i[e]);
	}
	return n || Object.keys(a).length ? a : void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/after-bind.js
var we = /* @__PURE__ */ new Set();
function Te(e) {
	we.add(e), queueMicrotask(() => {
		we.delete(e) && e();
	});
}
function Ee() {
	for (let e of we) we.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/platform/style.js
var De = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), Oe = /* @__PURE__ */ new WeakMap();
function ke(e) {
	if (Oe.has(e)) return Oe.get(e);
	let t;
	for (let n = e; n && !t; n = n.defaultView?.frameElement?.ownerDocument) t = n.head?.querySelector("meta[property=\"csp-nonce\"]");
	let n = t ? t.nonce || t.getAttribute("nonce") || "" : null;
	return Oe.set(e, n), n;
}
function Ae(e, t, n) {
	if (!e.head) return;
	let r = e.defaultView;
	ke(e) === "" && r && "adoptedStyleSheets" in e ? Ne(e, r, t, n) : Me(e, t, n);
}
var je = /* @__PURE__ */ new WeakMap();
function Me(e, t, n) {
	let r = e.getElementById(t);
	if (r) {
		if (je.get(r) === n) return;
		r.textContent !== n && (r.textContent = n), je.set(r, n);
		return;
	}
	let i = e.createElement("style");
	i.id = t;
	let a = ke(e);
	a && (i.nonce = a), i.textContent = n, je.set(i, n);
	let o = e.head.querySelectorAll(":scope > style[id^=\"ui-sdk-\"]");
	o.length ? o[o.length - 1].after(i) : e.head.prepend(i);
}
function Ne(e, t, n, r) {
	let i = De().get(e);
	i || De().set(e, i = /* @__PURE__ */ new Map());
	let a = i.get(n);
	a || i.set(n, a = {
		sheet: new t.CSSStyleSheet(),
		css: ""
	}), a.css !== r && (a.sheet.replaceSync(r), a.css = r), e.adoptedStyleSheets.includes(a.sheet) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, a.sheet]);
}
function Pe(e) {
	Ae(e, "ui-sdk-hidden", "@layer ui-sdk { :where([data-slot][hidden]:not([hidden=\"until-found\"])) { display: none !important } }");
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function Fe(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
function Ie(e) {
	let t = "nativeEvent" in e ? e.nativeEvent : e;
	return t.isComposing === !0 || t.keyCode === 229;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var Le = /* @__PURE__ */ new WeakSet();
function Re(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || Le.has(e) || Le.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var ze = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function Be(e, t) {
	return Ve(e, t, void 0);
}
function Ve(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(ze(e) && ze(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || Le.has(n) || Le.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!Ve(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !Ve(n[e], a[e], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
function He(e, t) {
	let n = e, r = 0, i = 0, a, o, s = !1, c, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d, f = {
		get() {
			return c ?? p();
		},
		set(e, r = !1) {
			if (a && !r && !s) {
				let t = p();
				if (t !== n) {
					let n = { ...t };
					for (let t in e) delete n[t];
					f.set(n, !0);
				}
			}
			let i = [];
			for (let t in e) Re(n[t], e[t]) || i.push(t);
			if (!i.length) return;
			let o = n;
			n = {
				...n,
				...e
			}, m(i, o, i.every((e) => t.includes(e)), r);
		},
		subscribe(e) {
			return l.add(e), () => {
				l.delete(e);
			};
		},
		setFanout(e) {
			d = e;
		},
		follow(e) {
			a = e;
		},
		view(e, t) {
			let n = c;
			c = e;
			try {
				return t();
			} finally {
				c = n;
			}
		}
	};
	function p() {
		if (!a || s) return n;
		s = !0;
		let e;
		try {
			e = a(n);
		} finally {
			s = !1;
		}
		if (!e) return n;
		if (o?.state === n && o.over === e) return o.result;
		let t = n;
		for (let r in e) if (!Re(n[r], e[r])) {
			t = {
				...n,
				...e
			};
			break;
		}
		return o = {
			state: n,
			over: e,
			result: t
		}, t;
	}
	function m(e, t, n, a) {
		n || r++, a || i++;
		let o = (t) => t(n, a, e);
		l.forEach(o);
		for (let [t, n] of u) (!e.length || e.some((e) => !Object.hasOwn(t, e))) && n.forEach(o);
		d?.(e, t, o);
	}
	return Ue.set(f, {
		state: () => n,
		renders: () => r,
		writes: () => i,
		touch: () => m([], n, !1, !1),
		skipping: u
	}), f;
}
var Ue = /* @__PURE__ */ new WeakMap();
function V(e, t, n) {
	return We(Ue.get(e).skipping, t, n);
}
function We(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var Ge = (e) => Ue.get(e).state(), Ke = (e) => Ue.get(e).renders(), qe = (e, t) => {
	Ue.set(e, Ue.get(t));
}, Je = (e) => Ue.get(e).touch(), Ye = (e) => e.owner, Xe = (e) => Ye(e).slots[e.slot], Ze = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), Qe = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function $e(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => tt(t)), t.released.push(e);
	};
}
function et(e) {
	let { owner: t } = e;
	t.released.length || queueMicrotask(() => tt(t)), t.released.push(e);
}
function tt(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function nt(e, t = e.props, n = e.store.get()) {
	let r = Xe(e), i = Ze(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = Ye(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), bt(e, l);
}
var rt = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-description",
	"title",
	"autocomplete",
	"autocapitalize",
	"autocorrect",
	"spellcheck",
	"inputmode",
	"enterkeyhint"
]);
function it(e, t) {
	let n;
	for (let r in e) e[r] !== void 0 && rt.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
	return n ?? e;
}
function at(e, t = e.props, n = e.store.get()) {
	return Xe(e).state?.(n, Ze(e, t)) ?? {};
}
function ot(e, t = e.props, n = e.store.get()) {
	return Xe(e).present?.(n, Ze(e, t)) ?? !0;
}
var st = (e) => Xe(e).direct?.names, ct = (e, t = e.props) => Xe(e).selects?.selection(e, t) ?? "", lt = {};
function ut(e, t, n = e.props) {
	let r = Xe(e).selects, i = [$e(e), r ? r.subscribe(e, t, n) : V(e.store, lt, t)];
	return () => i.forEach((e) => e());
}
function dt(e) {
	let { on: t, press: n } = Xe(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || Ot(t) || (Ye(e).sleeping?.wake(), i(t, Qe(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (Ye(e).sleeping?.wake(), n(Qe(e), t));
	}), r;
}
function ft(e, t) {
	e.props !== t && (e.props = t, pt(e));
}
function pt(e) {
	e.propsListeners?.forEach((e) => e());
}
var mt = /* @__PURE__ */ new WeakMap();
function ht(e) {
	let t = Xe(e), n = mt.get(t);
	return n === void 0 && (n = !!t.attrs && "hidden" in t.attrs(e.store.get(), Ze(e, e.props)), mt.set(t, n)), n;
}
function gt(e, t, n = { by: "core" }) {
	let r = e, { parts: i } = r.owner, a = `${e.slot}:${e.key}`;
	!e.el && (i.get(a) ?? r) === r && (i.delete(a), i.set(a, r));
	let o = {};
	e.el = t, r.binding = o;
	let s = [$e(r)];
	ht(e) && Pe(t.ownerDocument);
	for (let [r, i] of Object.entries(dt(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && s.push(Fe(t, r, i));
	let c = Xe(e);
	c.live && s.push(c.live.attach(e, t)), n.by === "framework" && c.direct && s.push(c.direct.attach(e, t));
	let l = c.asleep?.(t, e);
	l && s.push(l);
	let u = () => {
		let n = c.bind?.(t, e);
		n && s.push(n);
	}, { sleeping: d } = r.owner;
	return d && c.bind ? (d.binds.add(u), s.push(() => d.binds.delete(u))) : u(), c.attrs && typeof MutationObserver < "u" && s.push(St(r, t)), () => {
		s.forEach((e) => e()), r.binding === o && (e.el = r.binding = void 0, r.own !== void 0 && Ct(r));
	};
}
function _t(e, t) {
	let n = e;
	if (n.ref) return n.ref;
	let r = null, i = () => {};
	return n.ref = (n) => {
		n !== r && (i(), r = n, i = n ? gt(e, n, t) : () => {});
	};
}
var vt = [
	"aria-activedescendant",
	"aria-controls",
	"aria-describedby",
	"aria-details",
	"aria-errormessage",
	"aria-flowto",
	"aria-labelledby",
	"aria-owns",
	"for",
	"headers"
], yt = (e) => Xe(e).attrs?.(e.store.get(), Ze(e, {
	...e.props,
	id: void 0
})).id;
function bt(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !vt.some((e) => t[e])) return t;
	let r = xt(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of vt) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function xt(e, t) {
	let n = Ke(t);
	if (e.aliases?.version === n) return e.aliases.map;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.named) {
		let e = yt(t);
		e !== void 0 && e !== t.own && r.set(e, t.own);
	}
	return e.aliases = {
		version: n,
		map: r
	}, r;
}
function St(e, t) {
	(t.hasAttribute("id") || e.own !== void 0) && Ct(e);
	let n = new MutationObserver(() => Ct(e));
	return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
}
function Ct(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), Te(() => wt(t, e.store))), t.unread.add(e);
}
function wt(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = Dt(e, e.el && Tt(e.el)) || r;
	r && Je(t);
}
var Tt = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function Et(e, t) {
	!e.el && typeof t == "string" && Xe(e).attrs && Dt(e, t) && (Ye(e).renamed = !0);
}
function Dt(e, t) {
	let n = yt(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function Ot(e) {
	return (e.type === "keydown" || e.type === "keyup") && Ie(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var kt = {}, At = /* @__PURE__ */ new Set(), jt = /* @__PURE__ */ new WeakMap();
function Mt(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && At.delete(i), i = void 0;
	};
	he(() => {
		if (kt.add) r = kt.add(e, t, n);
		else if (typeof document < "u" && (At.add(i = new WeakRef(e)), jt.set(e, () => r = kt.add?.(e, t, n)), At.size % 1e3 == 0)) for (let e of At) e.deref() || At.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function Nt(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = He({
			...e.state(a),
			...e.sync?.(a)
		}, e.live ?? []), c = [], l = [], u = Object.create(t), d = /* @__PURE__ */ new Set();
		function f(e) {
			d.has(e) || (d.add(e), Object.assign(u, e.slots), ee(), e.extend?.(b));
		}
		let p = {
			name: n,
			label: r,
			slots: u,
			parts: /* @__PURE__ */ new Map(),
			released: []
		}, { parts: m } = p;
		function h(e = {}) {
			return e.id ?? (e.value == null ? "" : String(e.value));
		}
		let g;
		function _(e, t = {}, n = !1) {
			let r = h(t), i = `${e}:${r}`, a = m.get(i);
			if (!a) m.set(i, a = {
				slot: e,
				key: r,
				id: o,
				get api() {
					return b;
				},
				store: s,
				props: t,
				el: void 0,
				owner: p,
				leases: 0
			}), n && et(a);
			else if (n) return a;
			return a.props = t, pt(a), a;
		}
		function v(e, t) {
			if (t === void 0) {
				for (let t of m.values()) if (t.slot === e && t.el?.isConnected) return t.el;
				return;
			}
			let n = m.get(`${e}:${t}`)?.el;
			return n?.isConnected ? n : void 0;
		}
		let y = {
			id: o,
			label: r,
			store: s,
			options: () => a,
			onOptions: (e) => l.push(e),
			onDestroy: (e) => c.push(e),
			parts: () => m.values(),
			element: v,
			props: (e, t = "") => {
				let n = g?.[e];
				return n && h(n) === t ? n : m.get(`${e}:${t}`)?.props;
			}
		}, b;
		function x() {
			b = e.api(y), Se(y, b);
		}
		function ee() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, ge(w, x);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: ee,
			binds: /* @__PURE__ */ new Set()
		} : x();
		let S = !1, C = (t, n) => B(s, t, e.sync?.(t), n), w = {
			types: void 0,
			name: n,
			id: o,
			get: s.get,
			subscribe: s.subscribe,
			get api() {
				return ee(), b;
			},
			part: _,
			use: f,
			preview(e) {
				let t = C({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!Re(n[e], t[e])) return {
					...n,
					...t
				};
			},
			view(e, t, n) {
				let r = g;
				g = n;
				try {
					return s.view(e, t);
				} finally {
					g = r;
				}
			},
			setOptions(t) {
				let n = Ge(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, p.sleeping && !e.asleep(a) && ee();
				let r = C(a, n), i;
				try {
					for (let e of l) i = e(a, r) ?? i;
					let e = Ge(s) === n ? r : C(a, Ge(s));
					e && ie(i, () => s.set(e, !0));
				} finally {}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = Ge(s), i) => {
					if (i) return C({
						...i,
						id: o
					}, r);
					if (S) return n;
					let a = e();
					return (t?.options !== a || t.state !== r) && (t = {
						options: a,
						state: r
					}, n = C({
						...a,
						id: o
					}, r)), n;
				};
				return s.follow(r), r;
			},
			destroy() {
				S || (S = !0, ve(w), pe(() => c.forEach((e) => e())));
			}
		};
		return qe(w, s), Mt(w, m, e), w;
	}, a = (e) => L(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var Pt = /* @__PURE__ */ new WeakMap();
function Ft(e) {
	let t = Pt.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, Pt.set(e, t);
	}
	return t;
}
var It = (e) => Ke(e);
function Lt(e, t, n, r) {
	r.source ?? D(r.reason), r.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var Rt = "pointer", zt = !1, Bt = !1, Vt = "mouse", Ht = !1, Ut = () => Ht = !1, Wt = null, Gt = () => Wt = null;
function Kt(e) {
	(e.key === "Enter" || e.key === " ") && (Wt = e.target, setTimeout(Gt));
}
function qt(e) {
	Kt(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (Rt = "keyboard");
}
function Jt(e) {
	if (Rt = "pointer", !("pointerType" in e)) {
		Ht || (Vt = "touch");
		return;
	}
	Ht = !0, setTimeout(Ut);
	let t = e.pointerType;
	Vt = Zt(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function Yt() {
	zt || typeof document > "u" || (zt = !0, document.addEventListener("keydown", qt, !0), document.addEventListener("keyup", Kt, !0), document.addEventListener("pointerdown", Jt, !0), document.addEventListener("touchstart", Jt, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function Xt() {
	zt || Bt || (Bt = !0, queueMicrotask(Yt));
}
function Zt(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function Qt(e) {
	return e.detail > 0 ? Vt : Wt && Wt.contains(e.target) ? "keyboard" : "virtual";
}
var $t = () => Rt === "keyboard" ? "keyboard" : Vt;
function en(e) {
	if (Yt(), !e) return $t();
	if (!S(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return Qt(e);
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? Zt(e) ? "virtual" : t : "button" in e ? Vt : $t();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
var tn = (e, t) => D(e, t && (() => en(t)));
function nn() {
	return Xt(), tn;
}
// node_modules/@ui-sdk/core/dist/components/button/button.js
function rn(e) {
	let { store: t, options: n } = e, r = nn(), i = (n, r, i) => {
		Re(t.get()[n], r) || (t.set({ [n]: r }), Lt(e, n, r, {
			reason: "action",
			source: i
		}));
	};
	return oe(e, () => t.get().pending), { internal: { press(e, a = (t) => n().action?.(e, t)) {
		let o = t.get();
		if (ne(o) || o.pending) return e?.preventDefault();
		let s = r("action", e);
		i("error", void 0, s), M(a, s, {
			pending: (e) => i("pending", e, s),
			done: () => {},
			failed: (e) => i("error", e, s)
		});
	} } };
}
var an = rn, on = /* @__PURE__ */ Nt({
	name: "button",
	options: {
		disabled: "boolean",
		focusableWhenDisabled: "boolean",
		type: "string",
		pendingAnnouncement: "string",
		action: "action"
	},
	state: (e) => ({
		disabled: !!e.disabled,
		formDisabled: !1,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button",
		element: "unknown",
		pending: !1,
		error: void 0
	}),
	sync: (e) => ({
		disabled: !!e.disabled,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button"
	}),
	api: (e) => an(e),
	slots: (e) => ({ root: e({
		...se((e) => e.element),
		focus: "tab-stop",
		state: (e) => ({
			disabled: ne(e),
			pending: e.pending,
			error: e.error
		}),
		attrs: (e) => ({
			...P(e.element, {
				type: e.type,
				disabled: ne(e),
				focusable: e.focusableWhenDisabled
			}),
			...e.pending && !ne(e) && { "aria-disabled": "true" },
			"aria-busy": e.pending ? "true" : void 0,
			"data-disabled": ne(e) ? "" : void 0,
			"data-pending": e.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => ce(e, t),
			keyup: (e, { el: t }) => le(e, t)
		},
		bind(e, { store: t }) {
			return t.set({ element: N(e) }), T(e, t);
		}
	}) })
});
// node_modules/@ui-sdk/react/dist/render-element.js
function sn(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function cn(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = ln(i, r) : e === "ref" && i ? t.ref = fn(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), sn(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function ln(e, t) {
	if (typeof e != "function" && typeof t != "function") return {
		...e,
		...t
	};
	let n = (e, t) => typeof e == "function" ? e(t) : e;
	return (r) => ({
		...n(e, r),
		...n(t, r)
	});
}
var un = /* @__PURE__ */ new WeakMap();
function dn(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function fn(e, t) {
	if (!e || !t) return e ?? t;
	let n = un.get(e);
	n || un.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [dn(e, n), dn(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : dn(r ? t : e, null));
	}, n.set(t, r)), r;
}
function pn(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function mn(e, t, n, r = {}) {
	if (typeof t.className == "function" && (t = {
		...t,
		className: t.className(r)
	}), typeof t.style == "function" && (t = {
		...t,
		style: t.style(r)
	}), typeof t.children == "function" && (t = {
		...t,
		children: t.children(r)
	}), typeof n == "function") return n(t, r);
	let i = pn(n);
	return i ? x.cloneElement(i, cn(t, i.props)) : x.createElement(e, t);
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var hn = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), gn = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === re ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case C: return "Suspense";
				case w: return "SuspenseList";
				case T: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case ee: return e.displayName || "Context";
				case x: return (e._context.displayName || "Context") + ".Consumer";
				case S:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case te: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case ne:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === ne) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = E.A;
			return e === null ? null : e.getOwner();
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (D.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function c(e, t) {
			function n() {
				k || (k = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function l() {
			var e = t(this.type);
			return ae[e] || (ae[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function u(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: l
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function f(e, n, i, o, l, d) {
			var f = n.children;
			if (f !== void 0) {
				if (o) {
					if (ie(f)) {
						for (o = 0; o < f.length; o++) p(f[o]);
						Object.freeze && Object.freeze(f);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else p(f);
			}
			if (D.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", M[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), M[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), s(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && c(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), u(e, f, i, a(), l, d);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === ne && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = d(), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), ne = Symbol.for("react.lazy"), T = Symbol.for("react.activity"), re = Symbol.for("react.client.reference"), E = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = Object.prototype.hasOwnProperty, ie = Array.isArray, O = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var k, ae = {}, A = h.react_stack_bottom_frame.bind(h, o)(), j = O(i(o)), M = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > E.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !1, r ? Error("react-stack-top-frame") : A, r ? O(i(e)) : j);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > E.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !0, r ? Error("react-stack-top-frame") : A, r ? O(i(e)) : j);
		};
	})();
})), _n = (/* @__PURE__ */ o(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? hn() : gn();
})))(), vn = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), yn = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ vn("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, bn = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), xn = /* @__PURE__ */ new Map();
function Sn(e) {
	let t = xn.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return xn.size >= 500 && xn.clear(), xn.set(e, t), t;
}
var Cn = /* @__PURE__ */ Object.assign(/* @__PURE__ */ vn("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), wn = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(Cn)
};
function Tn(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[yn[n] ?? n] = bn.has(n) ? !0 : n === "style" ? Sn(r) : r);
	}
	return t;
}
function En(e, t) {
	let n = `ui-sdk-${x.useId()}`, r = (r = {}) => me(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = x.useState(() => r());
	x.useLayoutEffect(() => _e(i), [i]);
	let o = {
		...t,
		id: n
	}, s = jn(t), c = i.get(), l = Mn(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	x.useLayoutEffect(() => {
		kn(i, o, u, s);
	});
	let d = x.useRef({
		mounted: 0,
		destroyed: !1
	});
	x.useEffect(() => {
		let n = d.current;
		return n.mounted++, zn.delete(i), Rn?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(Hn(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				R(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				In.has(i) ? Ln(i) ? Vn(i, e) : e() : Rn?.register(n, i, n);
			});
		};
	}, [i]), x.useEffect(() => Ee());
	let f = x.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return Pn(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = Nn(f, {});
	return Dn.set(p, u), p;
}
var Dn = /* @__PURE__ */ new WeakMap(), On;
function kn(e, t, n, r) {
	n && (n.handed = !0);
	let i = On;
	On = n;
	try {
		Mn(r, () => e.setOptions(t));
	} finally {
		On = i;
	}
}
var An = /* @__PURE__ */ new WeakMap();
function jn(e) {
	let t;
	for (let n in e) {
		let r = An.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function Mn(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => Fn(t, e);
	}
	return n();
}
function Nn(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => Pn(n),
			enumerable: !0
		}
	}), r = Dn.get(e);
	return r && Dn.set(n, r), n;
}
function Pn(e) {
	let { instance: t } = e, n = t.get(), r = Dn.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = Mn(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function Fn(e, t, n) {
	let r = Pn(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var In = /* @__PURE__ */ new WeakMap(), Ln = (e) => !!In.get(e)?.isConnected, Rn = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), zn = /* @__PURE__ */ new Map(), Bn;
function Vn(e, t) {
	zn.set(e, t), Bn ??= setInterval(() => {
		for (let [e, t] of zn) Ln(e) || (zn.delete(e), t());
		zn.size || (clearInterval(Bn), Bn = void 0);
	}, 1e3);
}
function Hn(e, t, n) {
	let r = Ft(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var Un = /* @__PURE__ */ new WeakMap();
function Wn(e) {
	let t = Un.get(e);
	if (t) return t;
	let n = _t(e, wn), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, Un.set(e, t), t;
}
function Gn(e, t, n, r) {
	Et(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(dt(e))) {
		let e = Cn[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return cn(i, n, Tn(it(nt(e, t, r), (e) => n[yn[e] ?? e] != null)), {
		id: n.id,
		ref: Wn(e)
	});
}
function Kn(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var qn = /* @__PURE__ */ new WeakMap();
function Jn(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !Re(e[n], t[n])) return !0;
	return !1;
}
function Yn(e, t, n, r) {
	let { instance: i } = e, [, a] = x.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = Fn(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: at(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: nt(o, n, t),
		present: ot(o, n, t),
		version: It(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = x.useRef(s), u = Dn.get(e);
	u && !u.handed && u.pending.add(l);
	let d = x.useCallback((e, t = !1) => {
		let n = l.current;
		Fn(n.handle, (r) => {
			if (n.read.size) {
				let e = at(o, n.props, r);
				for (let t of n.read) if (!Be(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = ot(o, n.props, r);
			return a === n.present ? It(i) === n.version && !t ? !1 : (n.version = It(i), a && !Kn(nt(o, n.props, r), n.attrs, e ? void 0 : st(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	x.useLayoutEffect(() => {
		let e = o.props !== n && Jn(o.props, n);
		ft(o, n), u?.pending.delete(l), o.el && !Ln(i) && In.set(i, o.el), l.current = s, d(!0), e && qn.get(i)?.forEach((e) => e());
	});
	let f = ct(o, n);
	return x.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = qn.get(i);
		t || qn.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = ut(o, () => {
			On?.pending.has(l) || d(!1);
		}, l.current.props);
		return () => {
			t.delete(e), n();
		};
	}, [
		o,
		f,
		d
	]), c;
}
var Xn = /* @__PURE__ */ new WeakMap();
function Zn(e) {
	let t = Xn.get(e);
	return t || Xn.set(e, t = {
		context: x.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function Qn(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = Zn(a), l = x.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = x.useMemo(() => ({
		handle: u,
		around: {}
	}), [u]), m = l?.handle === u ? l : p, h = c.has(t) ? {
		...n,
		value: n.id
	} : n, g = s.has(t) ? {
		handle: u,
		around: {
			...m.around,
			[t]: h
		},
		shown: {
			...m.shown,
			[t]: n
		}
	} : m, _ = Yn(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	x.useLayoutEffect(() => () => _t(v, wn)(null), [v]);
	let y = Fn(u, (e) => {
		if (!ot(v, n, e)) return;
		let t = pn(d), r = x.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return Gn(v, n, i, e);
	}, g.shown), b = y ? mn(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ (0, _n.jsx)(o.Provider, {
		value: g,
		children: b
	});
}
// node_modules/@ui-sdk/react/dist/button.js
function $n({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = En(on, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return Qn(c, "root", {}, {
		...s,
		render: (e, t) => mn("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
// src/components/liquid-glass/dom-snapshot.ts
var er = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function tr(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var nr = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function rr(e, t) {
	if (!e) return t / 2;
	let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return n ? t * Number(n[1]) / 100 + (n[2] === "-" ? -1 : 1) * Number(n[3]) : /^-?[\d.]/.test(e) ? nr(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function ir(e, t, n) {
	let [r, i, a, o] = tr(e, " ");
	return o ? [r === "right" ? t - rr(i, t) : rr(i, t), a === "bottom" ? n - rr(o, n) : rr(o, n)] : ((r === "top" || r === "bottom" || i === "left" || i === "right") && ([r, i] = [i, r]), [rr(r, t), rr(i, n)]);
}
var ar = /* @__PURE__ */ new WeakMap();
function or(e, t = "") {
	let n = ar.get(e);
	if (n && n.key === t) return n.ok;
	let r = !1;
	try {
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d", { willReadFrequently: !0 });
		n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), r = !0);
	} catch {}
	return ar.set(e, {
		key: t,
		ok: r
	}), r;
}
var sr = /* @__PURE__ */ new WeakMap();
function cr(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = sr.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		sr.set(e, t), e.addEventListener("load", () => {
			sr.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var lr = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, ur = /* @__PURE__ */ new Map();
function dr(e) {
	let t = ur.get(e);
	return t || (ur.size > 200 && ur.clear(), t = new Image(), lr(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, ur.set(e, t)), t;
}
function fr(e, t, n, r, i, a, o) {
	let s = o.objectFit, c = i.w, l = i.h;
	if (s !== "fill") {
		let e = Math.min(i.w / n, i.h / r), t = s === "cover" ? Math.max(i.w / n, i.h / r) : s === "none" ? 1 : s === "scale-down" ? Math.min(1, e) : e;
		c = n * t, l = r * t;
	}
	let [u, d] = ir(o.objectPosition, i.w - c, i.h - l), f = a > 0 || c > i.w + .5 || l > i.h + .5;
	f && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip()), e.drawImage(t, i.x + u, i.y + d, c, l), f && e.restore();
}
var pr = /* @__PURE__ */ new WeakMap(), mr = !1;
function hr(e, t, n, r, i, a) {
	if (mr) return;
	let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, s = pr.get(t);
	if (!s || s.key !== o) {
		let e = t.cloneNode(!0), i = [t, ...t.querySelectorAll("*")], a = [e, ...e.querySelectorAll("*")];
		i.forEach((e, t) => {
			let n = getComputedStyle(e), r = a[t];
			r.removeAttribute("class"), r.style.fill = n.fill, r.style.stroke = n.stroke, r.style.animation = "none";
		}), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(r.w)), e.setAttribute("height", String(r.h)), e.style.color = n;
		let c = new Image();
		c.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, s = {
			key: o,
			image: c
		}, pr.set(t, s);
	}
	cr(s.image, i) && (or(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : mr = !0);
}
function gr(e, t) {
	let n = [];
	for (let r of e) {
		let e = tr(r, " "), i = [];
		for (; e.length && /^-?[\d.]+(%|px)$/.test(e[e.length - 1]);) i.unshift(e.pop());
		if (!e.length) continue;
		let a = e.join(" ").replace(/currentcolor/gi, t);
		i.length || n.push({
			color: a,
			at: null,
			px: !1
		});
		for (let e of i) n.push({
			color: a,
			at: parseFloat(e),
			px: e.endsWith("px")
		});
	}
	return n.length > 1 ? n : null;
}
function _r(e, t) {
	let n = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (n) return {
		kind: "url",
		src: n[2]
	};
	let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!r) return null;
	let i = !!r[1], a = tr(r[3], ","), o = a[0] ?? "", s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), c = s === "" && o !== "";
	if (r[2] === "linear") {
		let e = Math.PI, n = "", r = c;
		if (/^to\s/.test(s)) {
			let t = /top/.test(s) ? "t" : /bottom/.test(s) ? "b" : "", i = /left/.test(s) ? "l" : /right/.test(s) ? "r" : "";
			t && i ? n = t + i : e = {
				t: 0,
				r: Math.PI / 2,
				b: Math.PI,
				l: Math.PI * 1.5
			}[t || i] ?? Math.PI, r = !0;
		} else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)) {
			let t = parseFloat(s);
			e = s.endsWith("turn") ? t * Math.PI * 2 : s.endsWith("grad") ? t * Math.PI / 200 : s.endsWith("rad") ? t : t * Math.PI / 180, r = !0;
		}
		let o = gr(r ? a.slice(1) : a, t);
		return o && {
			kind: "linear",
			repeating: i,
			stops: o,
			angle: e,
			corner: n
		};
	}
	let l = c || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s), [u = "", d = "center"] = l ? s.split(/\s*\bat\s+/) : [], f = u.match(/-?[\d.]+(px|%)/g) ?? [], p = gr(l ? a.slice(1) : a, t);
	return p && {
		kind: "radial",
		repeating: i,
		stops: p,
		circle: /circle/.test(u) || f.length === 1,
		extent: /(closest|farthest)-(side|corner)/.exec(u)?.[0] ?? "farthest-corner",
		size: f,
		at: d
	};
}
var vr = /* @__PURE__ */ new Map();
function yr(e) {
	let t = e.backgroundImage, n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t, r = vr.get(n);
	return r || (vr.size > 300 && vr.clear(), r = tr(t, ",").map((t) => _r(t, e.color)), vr.set(n, r)), r;
}
function br(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function xr(e, t, n, r = 1) {
	let i = e.map((e) => e.at === null ? null : e.px ? e.at / Math.max(t, 1e-6) : e.at / 100);
	i[0] === null && (i[0] = 0), i[i.length - 1] === null && (i[i.length - 1] = 1);
	for (let e = 1; e < i.length; e++) {
		if (i[e] === null) {
			let t = e;
			for (; i[t] === null;) t++;
			let n = i[e - 1], r = Math.max(i[t], n);
			for (let a = e; a < t; a++) i[a] = n + (r - n) * (a - e + 1) / (t - e + 1);
		}
		i[e] = Math.max(i[e], i[e - 1]);
	}
	let a = [];
	e.forEach((t, n) => {
		let r = i[n], o = e[n - 1], s = e[n + 1], c = !er(t.color), l = c && !!o && er(o.color), u = c && !!s && er(s.color);
		l && a.push([r, br(o.color)]), u && a.push([r, br(s.color)]), !l && !u && a.push([r, t.color]);
	});
	let o = a[0][0], s = a[a.length - 1][0], c = s - o;
	if (n && c > 1e-4) {
		let e = Math.floor(-o / c), t = Math.ceil((r - o) / c) - e;
		if (t > 200) return null;
		let n = a;
		a = [];
		for (let r = e; r < e + t; r++) for (let [e, t] of n) a.push([e + r * c, t]);
		o += e * c, s = o + t * c;
	}
	let l = Math.max(s - o, .02 / Math.max(t, 1e-6));
	return {
		from: o,
		to: o + l,
		stops: a.map(([e, t]) => [Math.min(1, Math.max(0, (e - o) / l)), t])
	};
}
function Sr(e, t, n, r) {
	if (t.kind === "linear") {
		let i = t.angle;
		if (t.corner) {
			let e = Math.atan2(r, n);
			i = {
				tr: e,
				br: Math.PI - e,
				bl: Math.PI + e,
				tl: -e
			}[t.corner] ?? e;
		}
		let a = Math.sin(i), o = Math.cos(i), s = Math.abs(n * a) + Math.abs(r * o), c = xr(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => n / 2 + a * s * (e - .5), u = (e) => r / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		for (let [e, t] of c.stops) d.addColorStop(e, t);
		e.fillStyle = d, e.fillRect(0, 0, n, r);
		return;
	}
	let [i, a] = ir(t.at, n, r), o = [Math.abs(i), Math.abs(n - i)], s = [Math.abs(a), Math.abs(r - a)], c = t.extent.startsWith("closest") ? Math.min : Math.max, l = c(...o), u = c(...s);
	if (t.size.length ? (l = nr(t.size[0], n), u = t.size[1] ? nr(t.size[1], r) : l) : t.circle ? l = u = t.extent.endsWith("corner") ? Math.hypot(l, u) : c(l, u) : t.extent.endsWith("corner") && (l *= Math.SQRT2, u *= Math.SQRT2), l < .01 || u < .01) return;
	let d = xr(t.stops, l, t.repeating, Math.hypot(Math.max(...o) / l, Math.max(...s) / u));
	if (!d) return;
	let f = Math.max(0, l * d.from), p = e.createRadialGradient(0, 0, f, 0, 0, Math.max(l * d.to, f + .001));
	for (let [e, t] of d.stops) p.addColorStop(e, t);
	e.save(), e.translate(i, a), e.scale(1, u / l), e.fillStyle = p, e.fillRect(-i, -a * l / u, n, r * l / u), e.restore();
}
function Cr(e, t, n, r, i) {
	let a = yr(t), o = tr(t.backgroundSize, ","), s = tr(t.backgroundPosition, ","), c = tr(t.backgroundRepeat, ",");
	for (let t = a.length - 1; t >= 0; t--) {
		let l = a[t];
		if (!l) continue;
		let u = null, d = n.w, f = n.h;
		if (l.kind === "url") {
			if (u = dr(l.src), !cr(u, i) || !or(u)) continue;
			d = u.naturalWidth, f = u.naturalHeight;
		}
		let p = o[t % o.length] ?? "auto";
		if (p === "cover" || p === "contain") {
			let e = (p === "cover" ? Math.max : Math.min)(n.w / d, n.h / f);
			d *= e, f *= e;
		} else {
			let [e = "auto", t = "auto"] = tr(p, " "), r = d / f;
			e !== "auto" && (d = nr(e, n.w)), t !== "auto" && (f = nr(t, n.h)), u && e !== "auto" && t === "auto" && (f = d / r), u && e === "auto" && t !== "auto" && (d = f * r);
		}
		if (!(d >= .5 && f >= .5)) continue;
		let [m, h] = ir(s[t % s.length] ?? "0% 0%", n.w - d, n.h - f), g = c[t % c.length] ?? "repeat", [_, v = _] = g.split(" "), y = g !== "repeat-y" && _ !== "no-repeat", b = g !== "repeat-x" && v !== "no-repeat", x = n.x + m, ee = n.y + h, S = y ? Math.floor((r.x - x) / d) : 0, C = y ? Math.floor((r.x + r.w - x - .01) / d) : 0, w = b ? Math.floor((r.y - ee) / f) : 0, te = b ? Math.floor((r.y + r.h - ee - .01) / f) : 0;
		if (!((C - S + 1) * (te - w + 1) > 400)) try {
			for (let t = w; t <= te; t++) for (let n = S; n <= C; n++) e.save(), e.translate(x + n * d, ee + t * f), u ? e.drawImage(u, 0, 0, d, f) : Sr(e, l, d, f), e.restore();
		} catch {
			e.restore();
		}
	}
}
function wr(e, t, n, r, i, a, o, s) {
	let c = t.textContent ?? "", l = c.replace(/\s+/g, " ").trim();
	if (!l) return;
	s.selectNodeContents(t);
	let u = [...s.getClientRects()].filter((e) => e.width > .5);
	if (!u.some(o)) return;
	let d = n.textTransform;
	d === "uppercase" ? l = l.toLocaleUpperCase(a) : d === "lowercase" ? l = l.toLocaleLowerCase(a) : d === "capitalize" && (l = l.replace(/(^|\s)(\S)/g, (e, t, n) => t + n.toUpperCase()));
	let f = n.direction === "rtl";
	e.font = `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`, "letterSpacing" in e && (e.letterSpacing = n.letterSpacing === "normal" ? "0px" : n.letterSpacing), e.direction = f ? "rtl" : "ltr", e.textAlign = "left", e.fillStyle = n.color, e.textBaseline = "alphabetic";
	let p = e.measureText("Hgİş"), m = p.fontBoundingBoxAscent, h = p.fontBoundingBoxDescent, g = e.measureText(" ").width, _ = l.split(" "), v = 0;
	u.forEach((t, n) => {
		let a = "";
		if (n === u.length - 1) a = _.slice(v).join(" ");
		else for (; v < _.length;) {
			let n = a ? `${a} ${_[v]}` : _[v];
			if (a && e.measureText(n).width > t.width + 1) break;
			a = n, v++;
		}
		if (!a || !o(t)) return;
		let s = n === 0 && !f && /^\s/.test(c) && t.width - e.measureText(a).width > g * .5 ? g : 0, l = t.top - i + (t.height - (m + h)) / 2 + m;
		e.fillText(a, t.left - r + s, l);
	});
}
var Tr;
function Er(e, t, n, r) {
	let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
	if (l < 1 || u < 1) return;
	let d = Math.ceil(r * a * 3);
	Tr ??= document.createElement("canvas"), Tr.width = l + 2 * d, Tr.height = u + 2 * d;
	let f = Tr.getContext("2d");
	f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(Tr, d, d, 1, u, 0, d, d, u), f.drawImage(Tr, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(Tr, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(Tr, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(Tr, s - d, c - d), e.restore());
}
function Dr(e, t) {
	let n = e.position !== "static", r = (n || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return r ? [r < 0 ? 0 : 3, r] : [n || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function Or(e, t) {
	if (!e || e === "none") return null;
	let n = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);
	if (n) {
		let e = new Path2D();
		return e.addPath(new Path2D(n[1]), new DOMMatrix().translate(t.x, t.y)), e;
	}
	let r = /^inset\((.*)\)$/s.exec(e);
	if (!r) return null;
	let [i, a = ""] = r[1].split(/\s+round\s+/), o = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0, s = i.trim().split(/\s+/), c = o(s[0], t.h), l = o(s[1] ?? s[0], t.w), u = o(s[2] ?? s[0], t.h), d = o(s[3] ?? s[1] ?? s[0], t.w), f = Math.max(0, t.w - d - l), p = Math.max(0, t.h - c - u), m = new Path2D();
	return m.roundRect(t.x + d, t.y + c, f, p, Math.min(a ? o(a.trim().split(/\s+/)[0], Math.min(f, p)) : 0, f / 2, p / 2)), m;
}
var kr = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, Ar;
function jr(e) {
	if (Ar?.of === e) return Ar.is;
	let t;
	try {
		t = Intl.getCanonicalLocales(e)[0];
	} catch {}
	return Ar = {
		of: e,
		is: t
	}, t;
}
function Mr(e, t, n) {
	let { origin: r, region: i, pinnedIn: a, skip: o, onStale: s, cacheKey: c = document.documentElement.className, found: l } = n, u = r.left, d = r.top, f = [], p = (e) => !i || e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom, m = jr(document.documentElement.lang), h = document.createRange(), g = (n, r, i = !1, a = getComputedStyle(n), s) => {
		if (o?.(n) || a.display === "none" || a.visibility === "hidden") return;
		let c = r * Number(a.opacity);
		if (c < .01) return;
		if (!i && n !== t && (a.position === "fixed" || a.position === "sticky")) {
			f.push({
				element: n,
				opacity: r
			}), l?.pinned.push(n);
			return;
		}
		let v = () => {
			let t = /flex|grid/.test(a.display), r = [];
			for (let e of n.childNodes) {
				if (!(e instanceof Element)) {
					r.push({
						node: e,
						childStyle: null,
						layer: 1,
						z: 0
					});
					continue;
				}
				let n = getComputedStyle(e), i;
				if (n.position !== "fixed" && n.position !== "sticky" && n.display !== "contents" && (i = e.getBoundingClientRect(), kr(i) || !p(i))) continue;
				let [a, o] = Dr(n, t);
				r.push({
					node: e,
					childStyle: n,
					layer: a,
					z: o,
					rect: i
				});
			}
			r.sort((e, t) => e.layer - t.layer || e.z - t.z);
			for (let { node: t, childStyle: n, rect: i } of r) n ? g(t, c, !1, n, i) : t.nodeType === Node.TEXT_NODE && (e.globalAlpha = c, wr(e, t, a, u, d, m, p, h));
		};
		if (a.display === "contents") {
			v();
			return;
		}
		let y = s ?? n.getBoundingClientRect();
		if (kr(y) || !p(y)) return;
		if (l) {
			if (i) l.touched = !0;
			else if (!l.loose) {
				let e = n.style;
				l.loose = a.animationName !== "none" || a.backgroundImage !== "none" && a.backgroundAttachment.includes("fixed") || !!e && !!(e.transform || e.translate || e.rotate || e.scale);
			}
		}
		let b = {
			x: y.left - u,
			y: y.top - d,
			w: y.width,
			h: y.height
		}, x = Or(a.clipPath, b);
		x && (e.save(), e.clip(x));
		try {
			_(n, a, y, b, c, v);
		} finally {
			x && e.restore();
		}
	}, _ = (n, r, a, o, l, f) => {
		let p = Math.min(parseFloat(r.borderTopLeftRadius) || 0, a.width / 2, a.height / 2), m = /blur\(([\d.]+)px\)/.exec(r.backdropFilter);
		m && Er(e, o, p, Number(m[1])), e.globalAlpha = l;
		let h = r.backgroundClip !== "text";
		if (h && er(r.backgroundColor) && (e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.fillStyle = r.backgroundColor, e.fill()), h && r.backgroundImage !== "none") {
			let t = { ...o };
			i && (t.x = Math.max(o.x, i.left - u), t.y = Math.max(o.y, i.top - d), t.w = Math.min(o.x + o.w, i.right - u) - t.x, t.h = Math.min(o.y + o.h, i.bottom - d) - t.y);
			let n = r.backgroundAttachment.includes("fixed") ? {
				x: -u,
				y: -d,
				w: innerWidth,
				h: innerHeight
			} : o;
			e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.clip(), Cr(e, r, n, t, s), e.restore();
		}
		let g = parseFloat(r.borderTopWidth) || 0;
		if (g > 0 && r.borderTopStyle !== "none" && er(r.borderTopColor) && (e.beginPath(), e.roundRect(o.x + g / 2, o.y + g / 2, o.w - g, o.h - g, Math.max(0, p - g / 2)), e.lineWidth = g, e.strokeStyle = r.borderTopColor, e.setLineDash(r.borderTopStyle === "dashed" ? [4, 3] : []), e.stroke(), e.setLineDash([])), n instanceof SVGSVGElement) {
			hr(e, n, r.color, o, s, c);
			return;
		}
		if (n instanceof HTMLCanvasElement) {
			n.width && n.height && or(n) && e.drawImage(n, o.x, o.y, o.w, o.h);
			return;
		}
		if (n instanceof HTMLImageElement) {
			let t = n.currentSrc || n.src;
			if (!t) return;
			let i = n.complete && n.naturalWidth && or(n, t) ? n : dr(t);
			cr(i, s) && or(i, t) && fr(e, i, i.naturalWidth, i.naturalHeight, o, p, r);
			return;
		}
		if (n instanceof HTMLVideoElement) {
			n.readyState >= 2 && n.videoWidth && or(n, n.currentSrc) && fr(e, n, n.videoWidth, n.videoHeight, o, p, r);
			return;
		}
		let _ = n !== t && r.overflow !== "visible" && n !== document.body && n !== document.documentElement;
		_ && (e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.clip()), f(), _ && e.restore();
	};
	g(t, 1);
	for (let e = 0; e < f.length; e++) {
		if (a) {
			let t = f[e].element.getBoundingClientRect();
			if (!(t.right > a.left && t.left < a.right && t.bottom > a.top && t.top < a.bottom)) continue;
		}
		g(f[e].element, f[e].opacity, !0);
	}
	e.globalAlpha = 1;
}
function Nr(e, t, n, r, i) {
	Mr(e, t, {
		...i,
		origin: n,
		region: {
			left: n.left - r,
			top: n.top - r,
			right: n.left + n.width + r,
			bottom: n.top + n.height + r
		}
	});
}
// src/components/liquid-glass/engine.ts
function Pr(e, t, { omega: n, zeta: r }, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.max(1, Math.abs(t)), s = Math.abs(e.x - t) < 5e-4 * o && Math.abs(e.v) < .005 * o;
	return s && (e.x = t, e.v = 0), !s;
}
var Fr = {
	amount: 3.55,
	stack: 3,
	select: .45,
	selectReach: 1.6,
	selectSpread: 1.2,
	selectLeave: .5,
	reach: 1.65,
	spread: 3,
	hold: .2,
	riseSpeed: 60,
	fadeSpeed: 5.5,
	spreadSpeed: 5,
	cover: .9,
	coverUntil: .1,
	coverFadeSpeed: 10,
	halo: .35
}, Ir = {
	line: 1,
	band: .7,
	depth: .58,
	fall: 1,
	soft: 1,
	gain: 1.8,
	dim: .65,
	under: .08,
	underFull: .24,
	reach: .55,
	reachMin: 24,
	reachMax: 96,
	near: .25,
	mid: .35,
	far: .4,
	bounce: .6,
	tint: 1
}, Lr = {
	...Fr,
	reach: .7,
	spread: .7,
	riseSpeed: 24,
	coverUntil: .5
}, Rr = {
	hold: .05,
	riseSpeed: 90,
	fadeSpeed: 11,
	spreadSpeed: 10
}, zr = {
	...Fr,
	stack: 3.5,
	hold: .5
};
({ ...Lr }), zr.stack, zr.hold;
var Br = {
	on: !0,
	strength: .3,
	strengthDark: .16,
	press: 1,
	size: .9,
	sizeMin: 36,
	sizeMax: 180,
	rise: .24,
	riseBounce: .2,
	fade: .42
}, Vr = {
	press: {
		omega: 16,
		zeta: .6
	},
	hoverX: {
		omega: 17,
		zeta: .42
	},
	hoverY: {
		omega: 12,
		zeta: .34
	},
	dropletOut: {
		omega: 5,
		zeta: .72
	},
	dropletIn: {
		omega: 13,
		zeta: .7
	},
	budBody: {
		omega: 9,
		zeta: .6
	},
	budOut: {
		omega: 10.8,
		zeta: .75
	},
	budIn: {
		omega: 31.46,
		zeta: 1
	},
	slide: {
		omega: 14,
		zeta: .75
	},
	drag: {
		omega: 40,
		zeta: .999
	}
}, Hr = {
	on: !0,
	smallUntil: 72,
	smallReach: 4,
	smallReachPerPx: .15,
	reach: 3,
	reachPerPx: .04,
	reachMax: 10,
	resistance: .55,
	follow: .18,
	followPerPx: 5e-4,
	release: .5,
	releaseBounce: .42,
	stretch: .5,
	stretchPerSpeed: 7e-5,
	stretchPerDrift: 5e-5,
	smallStretchMax: .2,
	stretchMax: .12,
	driftIn: 12,
	driftOut: 10
}, Ur = {
	on: !0,
	reach: 1.2,
	reachMin: 2,
	reachMax: 6,
	light: .07,
	lightFade: 1
};
function Wr(e) {
	return Ur.on ? Math.min(Math.max(Ur.reach * e, Ur.reachMin), Math.max(Ur.reachMin, Ur.reachMax)) : 0;
}
var Gr = {
	wait: .117,
	lead: .05,
	stagger: .02,
	from: .5,
	seed: .35,
	grown: .55,
	grownStep: .05,
	overshoot: .06,
	softness: .26
}, Kr = /* @__PURE__ */ new WeakSet(), qr = "[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}";
function Jr(e, t, n = .55) {
	return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * n / t + 1)) : 0;
}
var Yr = (e, t, n) => e + (t - e) * n, H = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), Xr = (e, t, n) => {
	let r = H((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, Zr = (e, t, n) => [
	Yr(e[0], t[0], n),
	Yr(e[1], t[1], n),
	Yr(e[2], t[2], n)
], Qr = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, $r = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function ei(e) {
	for (let t = e; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if ($r(e)) return e;
	}
	return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
var ti = [
	"uDrops[0]",
	"uDrops[1]",
	"uDrops[2]",
	"uDrops[3]"
], ni = "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }\n", ri = "#version 300 es\nprecision highp float;\nuniform vec2 uSize, uCenter, uHalf, uLightDir;\nuniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;\n// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom\n// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each\n// (as uRadius and uFieldRadius, which all four equal on every other glass).\nuniform vec4 uCorners, uFieldCorners;\nuniform vec3 uDrop;\n// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.\nuniform vec4 uDrops[4];\nuniform float uDropCount;\nuniform vec4 uBlob;\nuniform vec2 uBlobShape, uBlobNeck, uBlobFade;\nuniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;\nuniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;\nuniform float uLightMix, uEdgeClear;\nuniform vec3 uSurface, uColor, uBorder;\nuniform float uBorderWidth, uBorderAlpha;\n// An outline (GlassLens.outline): its colour and opacity, and its width.\nuniform vec4 uOutline;\nuniform float uOutlineWidth;\nuniform sampler2D uBack, uFront;\nuniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;\nuniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;\nuniform vec2 uRadial;\nuniform vec4 uBezel;\nuniform float uBezelShine;\nuniform vec4 uGlow;\nuniform vec2 uGlowHalo;\nuniform float uGlowBlob;\nuniform vec4 uLight;\nuniform vec4 uBlobMat;\nuniform vec4 uBlobLine;\nuniform vec4 uBlobLook;\n// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the\n// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw\n// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each\n// way, and 1 / (that x the picture's size), to find a pixel in it.\nuniform sampler2D uFrostPic;\nuniform vec4 uFrostPass;\n// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its\n// mip levels are read that many lower.\nuniform float uBackSkip;\nuniform float uCssPx;\nuniform sampler2D uAround;\nuniform vec4 uAroundBox;\nuniform float uAroundScale, uReach;\nuniform vec4 uMirror, uSeen;\nuniform vec2 uBounce;\nuniform float uFall, uSoft;\nuniform vec2 uUnder;\n// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre\n// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as\n// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint\n// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine\n// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),\n// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as\n// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,\n// uNearGlow and uNearLight (as uGlow and uLight).\n// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =\n// the bridge between them has some body: the light of a press on either fills both).\nuniform float uNearCount;\nuniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];\nuniform vec2 uNearPair[4];\n// How far the light of a press runs into the glass it reaches before it has faded (× its half height).\nuniform float uNearFade;\nout vec4 outColor;\n\n// design units -> texture uv (textures are uploaded flipped: top row at v = 1)\nvec2 toUv(vec2 d) {\n  vec2 q = d * uUnit;\n  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));\n}\nvec3 backdrop(vec2 st, float lod) {\n  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and\n// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.\nvec3 around(vec2 d, float spread) {\n  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));\n  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),\n// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a\n// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.\nvec3 frosted(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;\n    total += w;\n  }\n  return sum / total;\n}\n// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.\nvec3 bent(vec2 p, vec2 bend, float split, float lod) {\n  return vec3(\n    backdrop(toUv(p + bend * (1.0 + split)), lod).r,\n    backdrop(toUv(p + bend), lod).g,\n    backdrop(toUv(p + bend * (1.0 - split)), lod).b);\n}\nfloat roundRect(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n// The body: a rounded box with a radius of its own in each corner. (The four distances agree\n// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)\nfloat bodyRect(vec2 p, vec4 r) {\n  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));\n}\nfloat melt(float a, float b, float k) {\n  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);\n  return mix(a, b, h) - k * h * (1.0 - h);\n}\n// The glass shape: a pill body, smoothly unioned with a separating droplet.\nfloat bodyShape(vec2 p) {\n  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);\n  if (uDrop.y > 0.0) {\n    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;\n    float k = max(uDrop.z, 1e-3);\n    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);\n    body = mix(d, body, h) - k * h * (1.0 - h);\n  }\n  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uDropCount) break;\n    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));\n  }\n  return body;\n}\n// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).\nfloat blobSoft(vec2 p) {\n  float k = uBlobShape.y;\n  if (uBlobNeck.y > 0.0) {\n    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;\n    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.\n    k *= exp(0.2 - sqrt(n * n + 0.04));\n  }\n  // On a small body the bridge belongs to the side that faces the second box: towards the far\n  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.\n  if (uBlobFade.x > 0.0) {\n    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));\n    k *= mix(1.0, back, uBlobFade.x);\n  }\n  return max(k, 1e-3);\n}\n// The glass's own shape: the body, its droplet and its blob.\nfloat selfShape(vec2 p) {\n  float s = bodyShape(p);\n  if (uBlobShape.y <= 0.0) return s;\n  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));\n}\n// A glass this one melts into (COHESION): a rounded box.\nfloat nearBox(int i, vec2 p) {\n  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);\n}\n// The shape: its own, melted into every glass within reach.\nfloat shape(vec2 p) {\n  float s = selfShape(p);\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));\n  }\n  return s;\n}\n// What casts the drop shadow: the body alone once a blob has a glass of its own.\nfloat caster(vec2 p) {\n  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);\n}\n// The body with corners at least as round as the bend is deep (see uBand in main).\nfloat field(vec2 p) {\n  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);\n  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));\n  }\n  return f;\n}\n// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).\nfloat dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }\nvec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }\nfloat height(vec2 p, float bevel) {\n  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);\n  return sqrt(1.0 - (1.0 - t) * (1.0 - t));\n}\n// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the\n// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.\nfloat radialRatio(float d) {\n  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);\n}\n// d = shape(q): the caller has it already.\nvec2 radialBend(vec2 q, float d) {\n  vec2 c = q - vec2(uBodyX, 0.0);\n  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);\n  return -c / max(length(c), 1e-4) * k * uRadial;\n}\n// Frost after the bend: every tap is bent on its own, and taps outside the glass are left\n// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.\nvec3 frostedRadial(vec2 q, float dq, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    vec2 t = q + r * vec2(cos(a), sin(a));\n    // One shape per tap: it masks the tap and bends it.\n    float dt = shape(t);\n    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);\n    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;\n    total += w;\n  }\n  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);\n}\n// How much of the frost this deep in the glass is read from the picture (0 = worked out here).\n// Within four of the picture's texels of the rim it is worked out in full: it changes too fast\n// there for a smaller picture. The picture fades in over the inner half of that band.\nfloat frostDeep(float d) {\n  if (uFrostPass.x < 1.5) return 0.0;\n  float band = 4.0 * uFrostPass.y * uDevicePx;\n  return 1.0 - smoothstep(-band, -0.5 * band, d);\n}\nvec3 frostPicture() {\n  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;\n}\n\nvoid main() {\n  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little\n  // past the rim, so that a pixel on the rim finds its neighbours in the picture.\n  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;\n  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;\n  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;\n  vec2 px = vec2(fc.x, uSize.y - fc.y);\n  vec2 local = px / uUnit - uCenter;\n  float dist = shape(local);\n\n  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line\n  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What\n  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none\n  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out\n  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.\n  float side = -1.0;\n  float share = 1.0;\n  float mine = dist;\n  float nearTotal = 1.0;\n  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float scale = 1.0;\n  float bevel = uBevel;\n  float refract = uRefract;\n  float blurShift = uBlurShift;\n  float shadowAmount = uShadow;\n  float shadowSoft = uShadowSoft;\n  float shadowOffset = uShadowOffset;\n  float ny = local.y / uHalf.y;\n  float nx = (local.x - uBodyX) / uHalf.x;\n  float ly = local.y;\n  vec2 lightDir = uLightDir;\n  vec3 lineColor = uBorder;\n  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;\n  float lineWidth = uBorderWidth;\n  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);\n  float glowNear = 0.0;\n  float lightNear = 0.0;\n  float ownLight = 1.0;\n  if (uNearCount > 0.0) {\n    mine = selfShape(local);\n    float nearest = 1e9;\n    float sumScale = 1.0;\n    float sumBevel = uBevel;\n    float sumRefract = uRefract;\n    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);\n    vec3 sumPlace = vec3(ny, nx, ly);\n    vec2 sumDir = uLightDir;\n    vec3 sumLine = uBorder * lineAlpha;\n    float sumAlpha = lineAlpha;\n    float sumWidth = uBorderWidth * lineAlpha;\n    vec3 sumMirror = mirrorShape;\n    float apartAll = 0.0;\n    float glowJoined = 0.0;\n    float lightJoined = 0.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float d = nearBox(i, local);\n      nearD[i] = d;\n      nearest = min(nearest, d);\n      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.\n      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);\n      nearT[i] = t;\n      float r = t / max(1.0 - t, 1e-4);\n      nearTotal += r;\n      vec4 n = uNear[i];\n      sumScale += r * uNearShade[i].w;\n      sumBevel += r * uNearShape[i].w;\n      sumRefract += r * uNearLook[i].x;\n      sumShadow += r * uNearShade[i].xyz;\n      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);\n      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));\n      float a = uNearLine[i].w;\n      sumLine += r * a * uNearLine[i].rgb;\n      sumAlpha += r * a;\n      sumWidth += r * a * uNearLook[i].z;\n      sumMirror += r * uNearMirror[i].xyz;\n      // The light of a press on either glass: shared like the rest while they are apart, and all of\n      // it everywhere once they are joined, so it runs on through the whole body.\n      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.\n      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));\n      float apart = r * (1.0 - join);\n      apartAll += apart;\n      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);\n      float glow = uNearGlow[i].w * exp(-dot(gd, gd));\n      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);\n      glowNear += apart * glow;\n      lightNear += apart * light;\n      glowJoined += join * glow;\n      lightJoined += join * light;\n    }\n    side = mine - nearest;\n    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);\n    // Lengths built into the look (in design units) follow the shared design unit.\n    scale = sumScale / nearTotal;\n    bevel = sumBevel / nearTotal;\n    refract = sumRefract / nearTotal;\n    blurShift = uBlurShift + log2(max(scale, 1e-3));\n    shadowAmount = sumShadow.x / nearTotal;\n    shadowSoft = sumShadow.y / nearTotal;\n    shadowOffset = sumShadow.z / nearTotal;\n    ny = sumPlace.x / nearTotal;\n    nx = sumPlace.y / nearTotal;\n    ly = sumPlace.z / nearTotal;\n    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);\n    lineAlpha = sumAlpha / nearTotal;\n    if (sumAlpha > 1e-4) {\n      lineColor = sumLine / sumAlpha;\n      lineWidth = sumWidth / sumAlpha;\n    }\n    mirrorShape = sumMirror / nearTotal;\n    glowNear = glowNear / nearTotal + glowJoined;\n    lightNear = lightNear / nearTotal + lightJoined;\n    ownLight = 1.0 - apartAll / nearTotal;\n  }\n\n  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.\n  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;\n  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)\n  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);\n  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));\n  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));\n  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));\n  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));\n\n  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for\n  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).\n  float glowAt = 0.0;\n  if (uGlow.w > 0.0) {\n    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);\n    glowAt = uGlow.w * exp(-dot(gd, gd));\n    if (uGlowHalo.x > 0.5) {\n      // Past that edge it brightens the page the same way: the page's own colour at its\n      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).\n      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);\n      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);\n      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);\n      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);\n      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));\n    }\n  }\n\n  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas\n  // stops here, before the bevel, the bend and the light are worked out.\n  float aa = max(fwidth(dist), 1e-4);\n  float mask = 1.0 - smoothstep(-aa, aa, dist);\n  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the\n  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the\n  // one beneath draws its glass a little past the line, and the one above fades in over it, so\n  // what little the two pictures differ by (each blurs its own picture of the page) does not show\n  // as a line. cover: how much of the glass this canvas draws here.\n  float cover = 1.0;\n  if (uNearCount > 0.0) {\n    outsideCol *= share;\n    float fade = 4.0 * uCssPx;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float s = mine - nearD[i];\n      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);\n      else cover *= smoothstep(fade, -fade, s);\n    }\n    if (cover <= 0.0 && !pre) {\n      outColor = outsideCol * (1.0 - mask);\n      return;\n    }\n  }\n  if (mask <= 0.0 && !pre) {\n    outColor = outsideCol;\n    return;\n  }\n\n  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner\n  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.\n  float lit = 1.0;\n  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));\n  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.\n  float own = (1.0 - lit) * uBlobLine.z;\n  float frostCover = mix(uFrost, uBlobMat.x, own);\n  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);\n  float bendCurve = mix(uBendCurve, uBlobMat.z, own);\n  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);\n\n  // Surface normal from the bevel height field.\n  float e = 1.25 * scale;\n  float h = height(local, bevel);\n  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;\n  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));\n  float depth = clamp(1.0 - h, 0.0, 1.0);\n  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);\n  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n\n  vec3 glass;\n  if (uTextured > 0.5 && uBezel.x > 0.0) {\n    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge\n    // (design units), the zoom, and how far apart the colours are read along the pull.\n    // The way in from the rim turns smoothly round each corner: that of a shape whose corners\n    // are at least as round as the bevel is wide (the field; see uFieldRadius).\n    float fd = field(local);\n    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n    float x = clamp(-dist / uBezel.x, 0.0, 1.0);\n    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));\n    vec2 middle = uCenter + vec2(uBodyX, 0.0);\n    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;\n    vec2 spread = way * pull * uBezel.w;\n    // (Read apart by under a fifth of a device px, the colours are one reading.)\n    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted: each colour gathers its own patch, where the weight of its readings lies.\n      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) {\n        vec3 here = split\n          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)\n          : frosted(base, frostBlur);\n        frost = mix(here, frost, deep);\n      }\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = frost;\n    } else if (split) {\n      // Seven readings along the bend: red weighted to the far end, blue to the near, green\n      // between, each as soft as the readings are apart, so the colours run into each other.\n      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);\n      vec3 a = backdrop(toUv(base + spread), wide);\n      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);\n      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);\n      vec3 d = backdrop(toUv(base), wide);\n      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);\n      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);\n      vec3 k = backdrop(toUv(base - spread), wide);\n      glass = vec3(\n        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,\n        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,\n        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);\n    } else {\n      glass = backdrop(toUv(base), 0.0);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {\n    // Radial bend, then frost: the old SVG card's rim.\n    float ratio = radialRatio(dist);\n    float sharpLod = max(uBlurShift, 0.0);\n    if (uFrostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5) {\n    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.\n    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The\n    // bend then follows a shape whose corners are at least that round: on the real\n    // shape its direction would break along the diagonals. Mask and light keep the real shape.\n    float bendEdge = edge;\n    vec2 bendDir = dir;\n    if (uBand > 0.0) {\n      float fd = field(local);\n      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);\n    }\n    vec2 magnified = local / (uMag * h + 1.0);\n    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);\n    float split = uDisp * 0.35 * (1.0 - own);\n    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);\n    vec2 at = uCenter + magnified;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the\n      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(at, bend, split, lod);\n    }\n    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.\n    float vivid = mix(uSaturation, uBlobLook.w, own);\n    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);\n  } else {\n    // Tinted glass: its own colour in the middle, thinning towards the rim.\n    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);\n  }\n\n  // (The frost's own pass ends here: where there is no frost, its picture is empty.)\n  if (pre) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  // Top reflection.\n  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;\n  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);\n  glass *= topDim;\n  vec3 seenThrough = glass;\n\n  // Frosted resting state: a still lens is the flat highlight colour.\n  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));\n  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the\n  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot\n  // draw what lies behind: that one keeps its own look, and the clear side meets it there.\n  float mirrorShare = 1.0;\n  if (uNearCount > 0.0) {\n    vec3 sumLook = glass;\n    float sumW = 1.0;\n    float sumMirrors = 1.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      bool clearNear = uNearLook[i].y > 0.5;\n      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));\n      float w = t / max(1.0 - t, 1e-4);\n      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;\n      sumLook += w * look;\n      sumW += w;\n      sumMirrors += w * uNearMirror[i].w;\n    }\n    glass = sumLook / sumW;\n    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades\n    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across\n    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.\n    mirrorShare = sumMirrors / sumW;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);\n    }\n  }\n\n  // Inner shading: just inside the rim, a wide band on the left, a deep ring.\n  float up = clamp(-dir.y, 0.0, 1.0);\n  float right = clamp(dir.x, 0.0, 1.0);\n  float left = clamp(-dir.x, 0.0, 1.0);\n  float down = clamp(dir.y, 0.0, 1.0);\n  float inner = uInner * lit;\n  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);\n  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);\n  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);\n  glass *= dim(1.0 - deepBand * left * inner * 2.0);\n  float hx = (dist + bevel * 0.45) / (bevel * 0.26);\n  float ring = exp(-hx * hx);\n  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);\n\n  // Rim light + fresnel; leans a little towards the cursor when there is one.\n  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);\n  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;\n  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));\n  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));\n  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;\n  float lightCos = dot(dir, lightDir);\n  float facing = clamp(lightCos, 0.0, 1.0);\n  float away = clamp(-lightCos, 0.0, 1.0);\n  float aimed = facing * facing * 0.9 + away * away * 0.55;\n  float lean = uLightMix * 0.4;\n  float rimDir = mix(studio, aimed, lean);\n  float front = mix(right, facing, lean);\n  float back = mix(left, away, lean);\n  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far\n  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the\n  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest\n  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,\n  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the\n  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.\n  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the\n  // look goes out (no further than the glass's shorter half): the mirror shows what differs from\n  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs\n  // from the page's surface by more than a neighbour's colour can reach in through those soft\n  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.\n  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);\n  float look = mirrorShape.y * (1.0 - into);\n  vec2 rimAt = uCenter + local - dir * dist;\n  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;\n  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;\n  float inside = min(uHalf.x, uHalf.y);\n  vec3 seen = vec3(0.0);\n  vec3 under = mirrors ? vec3(0.0) : uSurface;\n  for (int i = 0; i < 3; i++) {\n    float ahead = look * (0.4 + 0.3 * float(i));\n    vec2 at = rimAt + dir * ahead;\n    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];\n    if (mirrors) {\n      vec2 below = rimAt - dir * min(ahead, inside);\n      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];\n    }\n  }\n  vec3 lies = abs(under - uSurface);\n  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));\n  // The light is white where it lands; the far side and the bottom are lit by what bounces back\n  // from the surroundings, and take their colour (white from anything dark or grey).\n  float seenMax = max(max(seen.r, seen.g), seen.b);\n  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);\n  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);\n  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);\n  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;\n\n  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or\n  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker\n  // one dims it a little. What lies under the glass itself shows through it and is mirrored\n  // nowhere: the tint covers the glass to its edge.\n  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)\n  // much: how far what is seen differs from what is under; hue: that difference at full strength.\n  vec3 differs = (seen - under) * uSeen.w;\n  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));\n  vec3 hue = differs / max(much, 1e-4);\n  much = min(much, 1.0);\n  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.\n  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);\n  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;\n  // What it lacks of the colour under the glass is taken out of the glass; then the glass is\n  // lifted towards the neighbour's colour: dark glass mirrors it on any page.\n  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;\n  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;\n\n  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass\n  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),\n  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).\n  // Melted, the light of a press on a neighbour runs on into this side of the bridge.\n  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);\n  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;\n  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;\n\n  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling\n  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)\n  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n  if (uNearCount > 0.0) white = white * ownLight + lightNear;\n  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));\n\n  // Caustic: warm light gathering inside the bottom edge.\n  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;\n\n  // Bordered body (outline buttons): a flat line just inside the edge.\n  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);\n  // An outline on the very edge, over that line: what is left of the line shows just inside it.\n  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);\n  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge\n  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the\n  // top, its echo the right side and the bottom; it fades out over the corners between and is a\n  // little wider on the two it faces.\n  if (uBezelShine > 0.0) {\n    float toLight = abs(dir.x + dir.y);\n    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));\n    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));\n  }\n  // ...and the line of a blob with its own glass, in its own shade.\n  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);\n  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);\n  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.\n  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);\n  outColor = fg + col * (1.0 - fg.a);\n}\n";
function ii() {
	let e = document.createElement("canvas"), t = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1
	});
	if (!t) return null;
	let n = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, r = n(t.VERTEX_SHADER, ni), i = n(t.FRAGMENT_SHADER, ri), a = t.createProgram();
	if (!r || !i || !a) return null;
	if (t.attachShader(a, r), t.attachShader(a, i), t.linkProgram(a), !t.getProgramParameter(a, t.LINK_STATUS)) {
		for (let e of [r, i]) t.getShaderParameter(e, t.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", t.getShaderInfoLog(e));
		return null;
	}
	t.useProgram(a), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), t.STATIC_DRAW);
	let o = t.getAttribLocation(a, "a");
	t.enableVertexAttribArray(o), t.vertexAttribPointer(o, 2, t.FLOAT, !1, 0, 0);
	let s = () => {
		let e = document.createElement("canvas");
		return {
			canvas: e,
			ctx: e.getContext("2d")
		};
	}, c = (e) => {
		t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, e ? t.LINEAR_MIPMAP_LINEAR : t.LINEAR);
	}, l = (e) => {
		let n = t.createTexture();
		return t.bindTexture(t.TEXTURE_2D, n), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), c(e), e && t.generateMipmap(t.TEXTURE_2D), n;
	}, u = s(), d = (e, n, r, i) => {
		let a = n.width, o = n.height;
		if (!e.tex || e.w !== a || e.h !== o ? (e.tex && t.deleteTexture(e.tex), e.tex = t.createTexture(), t.bindTexture(t.TEXTURE_2D, e.tex), c(r), t.texStorage2D(t.TEXTURE_2D, r ? Math.floor(Math.log2(Math.max(a, o))) + 1 : 1, t.RGBA8, a, o), e.w = a, e.h = o, i = null) : t.bindTexture(t.TEXTURE_2D, e.tex), i && u.ctx) {
			let e = Math.min(a, Math.max(u.canvas.width, i.w)), r = Math.min(o, Math.max(u.canvas.height, i.h));
			(u.canvas.width !== e || u.canvas.height !== r) && (u.canvas.width = e, u.canvas.height = r), i = {
				x: Math.min(i.x, a - e),
				y: Math.min(i.y, o - r),
				w: e,
				h: r
			};
			let s = u.ctx;
			s.globalCompositeOperation = "copy", s.imageSmoothingEnabled = !1, s.drawImage(n, i.x, i.y, i.w, i.h, 0, 0, i.w, i.h), t.texSubImage2D(t.TEXTURE_2D, 0, i.x, o - i.y - i.h, t.RGBA, t.UNSIGNED_BYTE, u.canvas);
		} else i = null, t.texSubImage2D(t.TEXTURE_2D, 0, 0, 0, t.RGBA, t.UNSIGNED_BYTE, n);
		return r && t.generateMipmap(t.TEXTURE_2D), i ?? null;
	}, f = s(), p = s();
	if (!f.ctx || !p.ctx) return null;
	let m = /* @__PURE__ */ new Map(), h = 0, g = (e, t) => {
		let n = s();
		return n.canvas.width = e, n.canvas.height = t, n;
	}, _ = (e, t, n, r) => {
		let i = `${e}x${t}|${n}x${r}`, a = m.get(i);
		if (!a) {
			if (m.size >= 12) {
				let e = "", t = Infinity;
				for (let [n, r] of m) r.used < t && ([e, t] = [n, r.used]);
				let n = m.get(e);
				for (let e of n ? [n.back, n.front] : []) e && (e.canvas.width = e.canvas.height = 0);
				m.delete(e);
			}
			m.set(i, a = {
				back: g(e, t),
				front: null,
				used: 0
			});
		}
		return n && !a.front && (a.front = g(n, r)), a.used = ++h, a;
	}, v = { most: 2 }, y = (e, t) => {
		let n = e.refraction;
		if (!n || e.blob?.material || H(n.blurMix ?? 1) < 1) return 0;
		let r = Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t;
		return r > 0 ? H(Math.floor(Math.log2(r * .8) - .5), 0, v.most) : 0;
	}, b = /* @__PURE__ */ new Map(), x = s();
	if (!x.ctx) return null;
	let ee = [], S = /* @__PURE__ */ new Map(), C = .5, w = !1, te = !1, ne = {
		back: l(!0),
		front: l(!1)
	};
	t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, ne.front), t.activeTexture(t.TEXTURE0), t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !0), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), t.uniform1i(t.getUniformLocation(a, "uBack"), 0), t.uniform1i(t.getUniformLocation(a, "uFront"), 1), t.uniform1i(t.getUniformLocation(a, "uAround"), 2);
	let T = {
		area: 15e4,
		sigma: 5,
		texel: 2.5,
		most: 3
	};
	t.uniform1i(t.getUniformLocation(a, "uFrostPic"), 3);
	let re = t.getUniformLocation(a, "uFrostPass"), E = 0, D = {
		tex: null,
		fbo: null,
		w: 0,
		h: 0,
		broken: !1
	}, ie = (e, n) => {
		if (D.broken) return !1;
		if (D.tex && D.w >= e && D.h >= n) return !0;
		let r = Math.max(D.w, e), i = Math.max(D.h, n);
		return D.tex && t.deleteTexture(D.tex), D.tex = t.createTexture(), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, D.tex), c(!1), t.texStorage2D(t.TEXTURE_2D, 1, t.RGBA8, r, i), D.fbo ??= t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, D.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, D.tex, 0), D.broken = t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE, t.bindFramebuffer(t.FRAMEBUFFER, null), D.w = r, D.h = i, !D.broken;
	}, O = /* @__PURE__ */ new Map(), k = (e) => (O.has(e) || O.set(e, t.getUniformLocation(a, e)), O.get(e) ?? null), ae = [], A = [], j = [], M = (e, t, n, r, i) => {
		A.push(e), j.push(n === void 0 ? 1 : r === void 0 ? 2 : i === void 0 ? 3 : 4), ae.push(t, n ?? 0, r ?? 0, i ?? 0);
	}, oe = /* @__PURE__ */ new Map(), N = () => {
		for (let e = 0; e < A.length; e++) {
			let n = e * 4, r = ae[n], i = ae[n + 1], a = ae[n + 2], o = ae[n + 3], s = oe.get(A[e]);
			if (s && s[0] === r && s[1] === i && s[2] === a && s[3] === o) continue;
			s ? [s[0], s[1], s[2], s[3]] = [
				r,
				i,
				a,
				o
			] : oe.set(A[e], s = [
				r,
				i,
				a,
				o
			]);
			let c = k(A[e]);
			j[e] === 1 ? t.uniform1f(c, r) : j[e] === 2 ? t.uniform2f(c, r, i) : j[e] === 3 ? t.uniform3f(c, r, i, a) : t.uniform4f(c, r, i, a, o);
		}
	}, se = /* @__PURE__ */ new WeakMap(), P = /* @__PURE__ */ new Set(), F = window.matchMedia("(prefers-reduced-motion: reduce)"), ce = !1, le = document.createElement("canvas");
	le.width = le.height = 1;
	let I = le.getContext("2d", { willReadFrequently: !0 }), ue = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, de = /* @__PURE__ */ new Map(), fe = (e) => {
		if (!I) return [
			1,
			1,
			1,
			1
		];
		let t = ue.test(e) && !/currentcolor/i.test(e), n = t ? de.get(e) : void 0;
		if (n) return [
			n[0],
			n[1],
			n[2],
			n[3]
		];
		let r = document.createElement("span");
		r.style.color = e, document.body.appendChild(r);
		let i = getComputedStyle(r).color;
		r.remove(), I.clearRect(0, 0, 1, 1), I.fillStyle = i, I.fillRect(0, 0, 1, 1);
		let [a, o, s, c] = I.getImageData(0, 0, 1, 1).data;
		return t && (de.size > 400 && de.clear(), de.set(e, [
			a / 255,
			o / 255,
			s / 255,
			c / 255
		])), [
			a / 255,
			o / 255,
			s / 255,
			c / 255
		];
	}, pe = {
		x: 0,
		y: 0,
		active: !1,
		moved: !1,
		mix: 0
	}, L = {
		x: 0,
		y: 0,
		over: null,
		id: -1
	}, me = /* @__PURE__ */ new Map(), he = !1, ge = (e) => e.canvas.parentElement, _e = (e) => !!e.blob && Math.abs(L.x - (e.sx - e.bodyX + e.blob.x)) <= e.blob.hx && Math.abs(L.y - (e.sy + e.blob.y)) <= e.blob.hy, R = (e, t) => {
		if ((Math.abs(L.x - t.sx) > t.hx || Math.abs(L.y - t.sy) > t.hy) && !_e(t)) return !1;
		if (t.free) return !0;
		let n = ge(e);
		return !!n && L.over instanceof Node && n.contains(L.over) && !n.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]");
	}, ve = (e) => {
		let t = ge(e);
		for (let [n, r] of me) {
			let i = ge(n);
			if (n !== e && !r.free && n.visible && t && i && i !== t && t.contains(i) && R(n, r)) return !1;
		}
		return !0;
	}, ye = (e, t, n) => {
		let r = me.get(e);
		if (!r) return !1;
		let i = r.press || r.key, a = Br.on && i ? Br.press : 0;
		if (n) {
			let e = r.glow.x !== a;
			return r.glow.x = a, r.glow.v = 0, e;
		}
		return Pr(r.glow, a, i ? {
			omega: 2 * Math.PI / Math.max(Br.rise, .01),
			zeta: H(1 - Br.riseBounce, .05, 1)
		} : {
			omega: 2 * Math.PI / Math.max(Br.fade, .01),
			zeta: 1
		}, t);
	}, be = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", z = /* @__PURE__ */ new Map(), xe = (e, t = !1) => {
		if (t) return {
			...xe(e),
			...Rr
		};
		if (e <= 0) return Fr;
		if (e >= 1) return Lr;
		let n = { ...Fr };
		for (let t of Object.keys(n)) n[t] = Yr(Fr[t], Lr[t], e);
		return n;
	}, Se = (e, t, n, r, i, a = !1, o = !1) => {
		let s = ge(e);
		if (!s) return null;
		let c = z.get(e);
		c || z.set(e, c = {
			glow: {
				x: 0,
				v: 0
			},
			spread: {
				x: 0,
				v: 0
			},
			x: 0,
			y: 0,
			hold: 0,
			level: 0,
			small: 0,
			height: 0,
			by: -1,
			key: !1,
			choice: !1,
			halo: !1,
			brief: !1
		});
		let l = s.getBoundingClientRect();
		c.glow.x < .08 && (c.spread.x = c.spread.v = 0), c.x = t === void 0 ? 0 : H(t - (l.left + l.width / 2), -l.width / 2, l.width / 2), c.y = n === void 0 ? 0 : H(n - (l.top + l.height / 2), -l.height / 2, l.height / 2), c.choice = !!r, c.halo = a, c.brief = o, c.height = (r ?? i ?? s).offsetHeight, c.small = r ? 0 : 1 - Xr(2, 2.4, (i ?? s).offsetWidth / Math.max(c.height, 1));
		let u = xe(c.small, c.brief);
		return c.level = Math.min(Math.max(c.glow.x, 0) + (r ? u.select : 1), u.stack), c.hold = u.hold, nt(), c;
	}, Ce = (e, t, n) => {
		let r = z.get(e);
		if (!r) return !1;
		if (n) {
			let e = r.glow.x !== 0;
			return r.glow.x = r.glow.v = r.spread.x = r.spread.v = r.hold = 0, e;
		}
		let i = r.by !== -1 || r.key || r.hold > 0, a = r.hold > 0;
		r.hold = Math.max(0, r.hold - t);
		let o = xe(r.small, r.brief), s = Pr(r.glow, i ? r.level : 0, {
			omega: i ? o.riseSpeed : o.fadeSpeed,
			zeta: 1
		}, t), c = Pr(r.spread, i || r.glow.x > .004 ? 1 : 0, {
			omega: o.spreadSpeed,
			zeta: 1
		}, t);
		return a || s || c && r.glow.x > .004;
	}, B = (e) => {
		let t = z.get(e);
		if (!t || t.glow.x <= .004) return;
		let n = xe(t.small, t.brief), r = Math.max(.5, e.grow ?? 1), i = H(t.spread.x), a = t.choice ? n.selectReach + n.selectSpread * i : n.reach + n.spread * i;
		return {
			x: t.x / r,
			y: t.y / r,
			r: t.height * a,
			amount: Math.max(0, t.glow.x) * n.amount,
			blob: 1,
			halo: t.halo ? {
				around: "body",
				amount: n.halo
			} : void 0
		};
	}, we = /* @__PURE__ */ new Map(), Te = (e) => {
		let t = we.get(e);
		return t || we.set(e, t = {
			x: {
				x: 0,
				v: 0
			},
			y: {
				x: 0,
				v: 0
			},
			by: null,
			driftX: 0,
			driftY: 0,
			own: null,
			moved: "",
			scaled: ""
		}), t;
	}, Ee = (e, t) => {
		let n = e.getBoundingClientRect();
		return {
			x: n.left + n.width / 2 - t.x.x,
			y: n.top + n.height / 2 - t.y.x
		};
	}, De = (e, t) => {
		t.by = null, e.held = !1;
	}, Oe = (e, t, n) => {
		let r = we.get(e);
		if (!r && e.grow === void 0) return !1;
		let i = ge(e);
		if (!i) return !1;
		let a = r ?? Te(e);
		a.by && (e.pull !== !0 || !Hr.on) && De(e, a);
		let o = 1, s = 1, c = !1;
		if (n) a.x.x = a.x.v = a.y.x = a.y.v = a.driftX = a.driftY = 0;
		else if (a.by || a.x.x !== 0 || a.y.x !== 0 || a.x.v !== 0 || a.y.v !== 0 || a.driftX !== 0 || a.driftY !== 0) {
			let e = Math.max(i.offsetWidth, 1), n = Math.max(i.offsetHeight, 1), r = Math.max(e, n), l = r <= Hr.smallUntil, u = 0, d = 0, f = a.by;
			if (f) {
				let o = Ee(i, a), s = l ? f.nowX - f.x - (o.x - f.cx) : f.nowX - H(f.nowX, o.x - e / 2, o.x + e / 2), c = l ? f.nowY - f.y - (o.y - f.cy) : f.nowY - H(f.nowY, o.y - n / 2, o.y + n / 2), p = l ? Hr.smallReach + Hr.smallReachPerPx * r : Math.min(Hr.reachMax, Hr.reach + Hr.reachPerPx * r);
				u = Jr(s, p, Hr.resistance), d = Jr(c, p, Hr.resistance), t > 0 && (a.driftX += ((o.x - f.lastX) / t - a.driftX) * Math.min(1, t * Hr.driftIn), a.driftY += ((o.y - f.lastY) / t - a.driftY) * Math.min(1, t * Hr.driftIn)), f.lastX = o.x, f.lastY = o.y;
			} else a.driftX = Math.abs(a.driftX) < 1 ? 0 : a.driftX * Math.exp(-t * Hr.driftOut), a.driftY = Math.abs(a.driftY) < 1 ? 0 : a.driftY * Math.exp(-t * Hr.driftOut);
			let p = f ? {
				omega: 2 * Math.PI / (Hr.follow + Hr.followPerPx * f.size),
				zeta: 1
			} : {
				omega: 2 * Math.PI / Hr.release,
				zeta: 1 - Hr.releaseBounce
			}, m = Pr(a.x, u, p, t), h = Pr(a.y, d, p, t), g = l ? Hr.smallStretchMax : Hr.stretchMax, _ = (e, t, n) => Math.min(g, Hr.stretch * Math.abs(e.x) / t + Hr.stretchPerSpeed * Math.abs(e.v) + Hr.stretchPerDrift * Math.abs(n)), v = _(a.x, e, a.driftX), y = _(a.y, n, a.driftY);
			o = (1 + v) / Math.sqrt(1 + y), s = (1 + y) / Math.sqrt(1 + v), c = !!f || m || h || a.driftX !== 0 || a.driftY !== 0;
		}
		let l = Math.abs(a.x.x) > .01 || Math.abs(a.y.x) > .01, u = `${a.x.x.toFixed(3)}px`, d = `${a.y.x.toFixed(3)}px`, f = l ? a.own ? `calc(${a.own[0]} + ${u}) calc(${a.own[1] ?? "0px"} + ${d})` : `${u} ${d}` : "", p = e.grow ?? 1, m = Math.abs(o - 1) < 1e-4 && Math.abs(s - 1) < 1e-4, h = m ? p === 1 ? "" : p.toFixed(4) : `${(p * o).toFixed(5)} ${(p * s).toFixed(5)}`;
		(f !== a.moved || h !== a.scaled) && (c = !0), f !== a.moved && (i.style.translate = a.moved = f), h !== a.scaled && (i.style.scale = a.scaled = h);
		let g = e.pulled ??= {
			x: 0,
			y: 0,
			sx: 1,
			sy: 1
		};
		return g.x = l ? a.x.x : 0, g.y = l ? a.y.x : 0, g.sx = m ? 1 : o, g.sy = m ? 1 : s, c;
	}, ke = (e) => {
		let t = pe.x - e.screenX, n = pe.y - e.screenY, r = Math.hypot(t, n), i = e.cursorLight ? pe.mix : 0;
		return {
			aim: i > 0 && r > .5 ? Math.round(360 / Math.PI * Math.atan2(n, t)) * Math.PI / 360 : -Math.PI / 2,
			mix: i
		};
	}, Ae = (e, t) => {
		let n = Br.on && t.pointerLight !== !1 ? H(e.glow.x) : 0;
		if (n <= 0) return null;
		let r = .2126 * t.surface[0] + .7152 * t.surface[1] + .0722 * t.surface[2], i = e.onBlob && e.blob ? Math.max(e.blob.hx, e.blob.hy) : Math.max(t.hx, t.hy), a = H(Br.size * 2 * i, Br.sizeMin, Math.max(Br.sizeMin, Br.sizeMax));
		return [
			e.x,
			e.y,
			a,
			n * H(Yr(Br.strengthDark, Br.strength, Xr(.25, .6, r)))
		];
	}, je = Array.from({ length: 4 }, (e, t) => [
		"uNear",
		"uNearShape",
		"uNearTint",
		"uNearLine",
		"uNearLook",
		"uNearShade",
		"uNearMirror",
		"uNearGlow",
		"uNearLight"
	].map((e) => `${e}[${t}]`)), Me = Array.from({ length: 4 }, (e, t) => `uNearPair[${t}]`), Ne = je[0].length * 4 + 2, Pe = (e) => e.refraction ? e.strength * Math.max(0, e.tune?.mirror ?? 1) * H((1 - e.refraction.frost) / .4) : 0, Fe = (e) => {
		let t = e.reflection ? H(e.reflection.height * Ir.reach, Ir.reachMin, Math.max(Ir.reachMin, Ir.reachMax)) : 0;
		return {
			deep: Math.max(.01, Ir.depth) * Math.max(1, Math.min(e.hx, e.hy, t || Infinity)),
			reach: Pe(e) > 0 && e.reflection ? t : 0,
			soft: Math.max(0, Ir.soft) * t
		};
	}, Ie = /* @__PURE__ */ new Map(), Le = /* @__PURE__ */ new Set(), Re = !1, ze = (e, t) => {
		let n = ge(e);
		if (!n || !t || t.width < 2 || t.height < 2) return null;
		let r = t.scale && t.scale > 0 ? t.scale : 1, i = Math.max(0, Math.min(t.radius, t.hx - .5, t.hy - .5)), a = t.refraction ? (t.band ?? 0) * t.unit : 0;
		return {
			v: e,
			m: t,
			host: n,
			g: r,
			sx: t.screenX,
			sy: t.screenY,
			x: t.screenX + t.bodyX * r,
			y: t.screenY,
			hx: Math.max(t.hx, .5 * t.unit) * r,
			hy: Math.max(t.hy, .5 * t.unit) * r,
			r: i * r,
			fr: Math.min(Math.max(i, a), Math.max(0, Math.min(t.hx, t.hy) - .5)) * r,
			rest: 120 * t.unit * r,
			du: t.unit * r
		};
	}, Be = (e, t, n, r, i) => {
		let a = 1 / e.du, o = t.m, s = o.refraction, c = o.border ? Math.max(0, o.borderWidth ?? 1) : 0, l = o.border ?? o.color;
		i.push((t.x - e.sx) * a, (t.y - e.sy) * a, t.hx * a, t.hy * a), i.push(t.r * a, t.fr * a, Math.max(n * a, .001), Math.max(o.bevel, 2) * t.du * a), i.push(o.color[0], o.color[1], o.color[2], s ? H(s.frost) : 0), i.push(l[0], l[1], l[2], c > 0 ? H(o.borderAlpha ?? 1) : 0), i.push((s?.refract ?? 0) * t.du * a, +!!s, c * t.g * a, ke(o).aim), i.push(o.shadow * o.strength, o.shadowSoftness * t.du * a, o.shadowOffset * t.du * a, t.du * a);
		let u = Fe(o), d = Pe(e.m);
		i.push(u.deep * t.g * a, u.reach * t.g * a, u.soft * t.g * a, d > 0 ? Pe(o) / d : 0);
		let f = o.glow ?? B(t.v);
		f ? i.push((t.sx + f.x * t.g - e.sx) * a, (t.sy + f.y * t.g - e.sy) * a, f.r * t.g * a, Math.max(0, f.amount)) : i.push(0, 0, 1, 0);
		let p = me.get(t.v), m = p ? Ae(p, o) : null;
		m ? i.push((t.sx + m[0] * t.g - e.sx) * a, (t.sy + m[1] * t.g - e.sy) * a, m[2] * t.g * a, m[3]) : i.push(0, 0, 1, 0), i.push(e.host.compareDocumentPosition(t.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, r);
	}, Ve = (e) => {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of P) {
			if (r.button !== !0 || !r.visible) continue;
			n.add(r);
			let i = e.get(r);
			i === void 0 && e.set(r, i = r.lens(!1));
			let a = ze(r, i);
			a && t.push(a);
		}
		Le = n;
		let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
		for (let e of t) {
			let n = [];
			for (let r of t) {
				if (r === e || e.host.contains(r.host) || r.host.contains(e.host)) continue;
				let t = Wr(Math.min(e.rest, r.rest));
				if (t <= 0) continue;
				let i = Math.max(Math.abs(r.x - e.x) - e.hx - r.hx, Math.abs(r.y - e.y) - e.hy - r.hy), a = t * (1 - Xr(.5, 1, i / t));
				a > .05 && n.push({
					b: r,
					gap: i,
					k: a,
					join: (1 - Xr(t / 4, t / 2, i)) * H(Ur.light)
				});
			}
			n.sort((e, t) => e.gap - t.gap);
			let o = [], s = [];
			for (let { b: t, k: r, join: i } of n.slice(0, 4)) Be(e, t, r, i, o), s.push(t.host);
			let c = Ie.get(e.v);
			((c?.length ?? 0) !== o.length || o.some((e, t) => e !== c[t])) && r.add(e.v), o.length ? (Ie.set(e.v, o), a.add(e.v)) : Ie.delete(e.v);
			let l = e.v.near ?? [];
			(l.length !== s.length || s.some((e) => !l.includes(e))) && (e.v.near = s.length ? s : void 0, i.add(e.v));
		}
		for (let e of [...Ie.keys()]) a.has(e) || (Ie.delete(e), r.add(e));
		return {
			changed: r,
			regrouped: i
		};
	}, He = {
		grain: 32,
		most: .85
	}, Ue = (e, t, n, r, i, a) => {
		let o = t.refraction;
		if (!o?.part || a || (o.blur ?? 0) > 0 || (o.radial ?? 0) > 0 || o.bezel && o.bezel.depth > 0 || o.magnify <= -1 || t.blob || t.droplet && t.droplet.r > 0 || t.droplets?.length || e.button === !0 && Ur.on && Ie.get(e)?.length) return null;
		let s = t.unit, c = o.magnify >= 0 ? 1 : 1 / (1 + o.magnify), l = Math.max(t.hx, s / 2) + 2, u = Math.max(t.hy, s / 2) + 2, d = Math.abs(o.refract) * (1 + .35 * Math.abs(o.dispersion)) * s, f = Math.max(o.blurCenter, o.blurEdge) + Math.log2(Math.max(s * n / 2.27, .001)), p = 2 ** (Math.ceil(Math.max(f, 0)) + 2) + 4, m = (e, t, r) => {
			let i = Math.max(0, Math.floor(H(e * n, 0, r) - p)), a = Math.min(r, Math.ceil(H(t * n, 0, r) + p)), o = Math.min(r, Math.ceil((a - i) / He.grain) * He.grain);
			return [Math.max(0, Math.min(i, r - o)), o];
		}, [h, g] = m(t.cx + Math.min(0, c * (t.bodyX - l)) - d, t.cx + Math.max(0, c * (t.bodyX + l)) + d, r), [_, v] = m(t.cy - c * u - d, t.cy + c * u + d, i);
		return g * v < He.most * r * i ? {
			x: h,
			y: _,
			w: g,
			h: v
		} : null;
	}, V = (e, t) => !e || !!t && e.x <= t.x && e.y <= t.y && e.x + e.w >= t.x + t.w && e.y + e.h >= t.y + t.h, We = {
		pad: 3,
		most: .85
	}, Ge = (e, t, n, r, i, a) => {
		if (i || a || e.blob || e.droplet && e.droplet.r > 0 || e.droplets?.length) return null;
		let o = e.unit, s = Math.max(e.hx / o, .5), c = Math.max(e.hy / o, .5), l = s, u = c, d = c;
		if (e.shadow * e.strength > 0) {
			let t = e.shadowSoftness, n = e.shadowOffset;
			if (!(t > 0) || !Number.isFinite(n)) return null;
			l = s + 1.5 * t, u = c + Math.max(0, t - n, 1.5 * t - 1.6 * n), d = c + Math.max(0, t + n, 1.5 * t + 1.6 * n);
		}
		let f = o * t, p = (e.cx + e.bodyX) / o, m = e.cy / o, h = Math.max(0, Math.floor((p - l) * f) - We.pad), g = Math.min(n, Math.ceil((p + l) * f) + We.pad), _ = Math.max(0, Math.floor((m - u) * f) - We.pad), v = Math.min(r, Math.ceil((m + d) * f) + We.pad);
		return g > h && v > _ && (g - h) * (v - _) < We.most * n * r ? {
			x: h,
			y: _,
			w: g - h,
			h: v - _
		} : null;
	}, Ke = (n, r, i, a) => {
		let o = a === void 0 ? n.lens(r) : a, s = se.get(n);
		if (s || se.set(n, s = {
			sent: [],
			box: ""
		}), !o || o.width < 2 || o.height < 2) {
			n.ctx.clearRect(0, 0, n.canvas.width, n.canvas.height), s.sent.length = 0;
			return;
		}
		let c = `${o.left}|${o.top}|${o.width}|${o.height}`;
		if (c !== s.box) {
			s.box = c;
			let e = n.canvas.style;
			e.left = `${o.left}px`, e.top = `${o.top}px`, e.width = `${o.width}px`, e.height = `${o.height}px`;
		}
		let l = Math.min(window.devicePixelRatio || 1, 2), u = Math.max(2, Math.round(o.width * l)), f = Math.max(2, Math.round(o.height * l));
		(n.canvas.width !== u || n.canvas.height !== f) && (n.canvas.width = u, n.canvas.height = f, s.sent.length = 0);
		let m = o.unit, h = o.refraction, g = !0, v, te, O = !!h && h.paint.length > 1, k = y(o, l), oe = h?.part ? Ue(n, o, l, u, f, k) : null;
		if (h) {
			v = b.get(n), v || b.set(n, v = {
				back: {
					tex: null,
					w: 0,
					h: 0
				},
				front: {
					tex: null,
					w: 0,
					h: 0
				},
				w: 0,
				h: 0,
				skip: 0,
				at: 0,
				held: null
			});
			let e = performance.now(), t = v.w === u && v.h === f && v.skip === k, r = V(v.held, oe);
			if (g = !i && t && r && e - v.at < 120, !g) {
				let n = k ? Math.max(2, Math.ceil(u / 2 ** k)) : u, i = k ? Math.max(2, Math.ceil(f / 2 ** k)) : f, a = _(n, i, O ? u : 0, O ? f : 0);
				a.back.ctx.setTransform(1, 0, 0, 1, 0, 0), a.back.ctx.clearRect(0, 0, n, i), k ? a.back.ctx.setTransform(n / o.width, 0, 0, i / o.height, 0, 0) : a.back.ctx.setTransform(l, 0, 0, l, 0, 0), O && a.front && (a.front.ctx.setTransform(1, 0, 0, 1, 0, 0), a.front.ctx.clearRect(0, 0, u, f), a.front.ctx.setTransform(l, 0, 0, l, 0, 0)), g = h.paint(a.back.ctx, (a.front ?? p).ctx) === !1 && t && r, g || (te = a, v.w = u, v.h = f, v.skip = k, v.at = e);
			}
		}
		ae.length = A.length = j.length = 0;
		let P = h ? H((1 - h.frost) / .4) : 0, F = o.strength * Math.max(0, o.tune?.mirror ?? 1) * P, ce = F > .001 ? o.reflection : void 0;
		if (r && o.reflection && !ce) {
			let e = S.get(n);
			e && (e.due = !0);
		}
		let le;
		if (ce) {
			let e = S.get(n);
			e || S.set(n, e = {
				pic: {
					tex: null,
					w: 0,
					h: 0
				},
				w: 0,
				h: 0,
				at: 0,
				left: 0,
				top: 0,
				reach: 0,
				due: !0,
				timer: 0,
				busy: !1
			});
			let t = e, a = H(ce.height * Ir.reach, Ir.reachMin, Math.max(Ir.reachMin, Ir.reachMax)), s = Math.max(2, Math.ceil((o.width + 2 * a) * C)), c = Math.max(2, Math.ceil((o.height + 2 * a) * C)), l = performance.now();
			if ((r || ce.live && i || e.w !== s || e.h !== c || e.reach !== a) && (e.due = !0), e.due && e.w && w && !ce.live && l - e.at < 2e3) e.busy = !0;
			else if (e.due && e.w && l - e.at < 400) e.timer || (e.timer = window.setTimeout(() => {
				t.timer = 0, S.get(n) === t && (n.repaint = !0, nt());
			}, 400 - (l - e.at)));
			else if (e.due) {
				e.due = !1, (x.canvas.width !== s || x.canvas.height !== c) && (x.canvas.width = s, x.canvas.height = c);
				let t = x.ctx;
				t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, s, c), t.setTransform(C, 0, 0, C, a * C, a * C), ce.paint(t, a), le = e, e.w = s, e.h = c, e.at = l, e.left = o.left, e.top = o.top, e.reach = a, ee.push(e), g = !1;
			}
			M("uAroundBox", (e.left - o.left - e.reach) / m, (e.top - o.top - e.reach) / m, e.w / C / m, e.h / C / m), M("uAroundScale", C * m), M("uReach", a / m);
		} else M("uAroundBox", 0, 0, 1, 1), M("uAroundScale", 1), M("uReach", 0);
		M("uTextured", +!!h), M("uRefract", h?.refract ?? 0), M("uMag", h?.magnify ?? 0), M("uDisp", h?.dispersion ?? 0), M("uBlurCenter", h?.blurCenter ?? 0), M("uBlurEdge", h?.blurEdge ?? 0), M("uBlurShift", Math.log2(Math.max(m * l / 2.27, .001))), M("uFrost", h?.frost ?? 0), M("uBackSkip", k), M("uFrostBlur", Math.max(0, h?.blur ?? 0) / m), M("uFrostMix", H(h?.blurMix ?? 1));
		let I = Math.max(0, h?.radial ?? 0);
		M("uRadial", I * window.innerWidth / m, I * window.innerHeight / m);
		let ue = h?.bezel && h.bezel.depth > 0 ? h.bezel : void 0;
		M("uBezel", ue ? ue.depth / m : 0, ue ? ue.bend / m : 0, ue ? H(ue.zoom ?? 1, .25, 8) : 1, ue ? Math.max(0, ue.split ?? 0) : 0), M("uBezelShine", ue ? H(ue.shine ?? 0) : 0), M("uCssPx", 1 / m), M("uSize", u, f), M("uUnit", m * l), M("uDevicePx", 1 / (m * l)), M("uCenter", o.cx / m, o.cy / m), M("uHalf", Math.max(o.hx / m, .5), Math.max(o.hy / m, .5));
		let de = Math.max(0, Math.min(o.radius, o.hx - .5, o.hy - .5) / m);
		M("uRadius", de);
		let fe = h ? ue ? ue.depth / m : o.band ?? 0 : 0;
		M("uBand", fe);
		let pe = (e) => Math.min(Math.max(e, fe), Math.max(0, (Math.min(o.hx, o.hy) - .5) / m));
		M("uFieldRadius", pe(de));
		let [ye, be, z, xe] = o.corners ? o.corners.map((e) => Math.max(0, Math.min(e, o.hx - .5, o.hy - .5) / m)) : [
			de,
			de,
			de,
			de
		];
		M("uCorners", ye, be, z, xe), M("uFieldCorners", pe(ye), pe(be), pe(z), pe(xe)), M("uBodyX", o.bodyX / m), M("uDrop", (o.droplet?.x ?? 0) / m, (o.droplet?.r ?? 0) / m, (o.droplet?.k ?? 0) / m);
		let Se = o.droplets, Ce = Se ? Math.min(ti.length, Se.length) : 0;
		M("uDropCount", Ce);
		for (let e = 0; e < Ce; e++) M(ti[e], Se[e].x / m, Se[e].y / m, Se[e].r / m, Se[e].k / m);
		let we = o.blob;
		M("uBlob", (we?.x ?? 0) / m, (we?.y ?? 0) / m, (we?.hx ?? 0) / m, (we?.hy ?? 0) / m), M("uBlobShape", (we?.r ?? 0) / m, (we?.k ?? 0) / m), M("uBlobNeck", (we?.neck?.x ?? 0) / m, (we?.neck?.w ?? 0) / m), M("uBlobFade", we?.fade?.amount ?? 0, we?.fade?.reach ?? .5);
		let Te = we?.material;
		M("uBlobMat", H(Te?.frost ?? 0), Math.max(0, Te?.blur ?? 0) / m, Math.max(.05, Te?.bendCurve ?? 1.6), .35 * Math.max(.05, Te?.bendDepth ?? 1)), M("uBlobLine", Math.max(0, Te?.borderWidth ?? 0) / m, H(Te?.borderAlpha ?? 0), +!!Te, H(Te?.borderShade ?? 1));
		let Ee = Te?.color ?? o.color;
		M("uBlobLook", Ee[0], Ee[1], Ee[2], Math.max(0, Te?.saturation ?? o.tune?.saturation ?? 1)), M("uBevel", Math.max(o.bevel, 2));
		let De = o.tune ?? {};
		M("uRim", .55 * o.strength * (De.rim ?? 1)), M("uCaustic", .08 * o.strength * (De.caustic ?? 1)), M("uInner", .1 * o.strength * (De.inner ?? 1)), M("uTopRefl", .3 * o.strength * (De.reflection ?? 1)), M("uTopBase", .02 * o.strength * (De.reflection ?? 1)), M("uRimWidth", Math.max(.05, De.rimWidth ?? 1)), M("uFresnel", .02 * (De.fresnel ?? 1));
		let Oe = o.reflection ? H(o.reflection.height * Ir.reach, Ir.reachMin, Math.max(Ir.reachMin, Ir.reachMax)) : 0, Pe = Math.max(.01, Ir.depth) * Math.max(1, Math.min(o.hx, o.hy, Oe || Infinity)) / m;
		M("uMirror", H(Ir.line) * F, Ir.band * F, Pe, H(Ir.dim)), M("uSoft", Math.max(0, Ir.soft) * Oe / m);
		let Fe = Math.max(Ir.near + Ir.mid + Ir.far, .001);
		M("uSeen", Ir.near / Fe, Ir.mid / Fe, Ir.far / Fe, Math.max(0, Ir.gain)), M("uBounce", Math.max(0, Ir.bounce), H(Ir.tint) * P), M("uFall", Math.max(.05, Ir.fall)), M("uUnder", Math.max(0, Ir.under), Math.max(Ir.under + .001, Ir.underFull)), M("uBendCurve", Math.max(.05, De.bendCurve ?? 1.6)), M("uEdgeBand", .35 * Math.max(.05, De.bendDepth ?? 1)), M("uSaturation", Math.max(0, De.saturation ?? 1)), M("uFrostEdge", Math.max(.05, De.frostEdge ?? 1)), M("uShadow", o.shadow * o.strength), M("uShadowSoft", o.shadowSoftness), M("uShadowOffset", o.shadowOffset), M("uShadowFlush", +!!o.shadowFlush), M("uSurface", ...o.surface), M("uColor", ...o.color), M("uEdgeClear", o.edgeClear), M("uBorder", ...o.border ?? o.color);
		let Le = o.outline && o.outline.alpha > 0 ? Math.max(0, o.outline.width) : 0;
		M("uBorderWidth", o.border ? (Math.max(0, o.borderWidth ?? 1) + Le) / m : 0), M("uOutline", ...o.outline?.color ?? o.color, Le ? H(o.outline.alpha) : 0), M("uOutlineWidth", Le / m), M("uBorderAlpha", H(o.borderAlpha ?? 1));
		let { aim: Re, mix: ze } = ke(o);
		M("uLightDir", Math.cos(Re), Math.sin(Re)), M("uLightMix", ze);
		let Be = o.glow ?? B(n);
		M("uGlow", (Be?.x ?? 0) / m, (Be?.y ?? 0) / m, (Be?.r ?? 0) / m, Math.max(0, Be?.amount ?? 0)), M("uGlowHalo", Be?.halo ? Be.halo.around === "blob" && we ? 2 : 1 : 0, H(Be?.halo?.amount ?? 0)), M("uGlowBlob", H(Be?.blob ?? 1));
		let Ve = me.get(n), He = o.lightOf && o.lightOf !== n ? me.get(o.lightOf) : void 0;
		if (He) Ve = {
			...He,
			x: He.x + He.sx - He.bodyX - o.screenX,
			y: He.y + He.sy - o.screenY
		};
		else if (Br.on && o.pointerLight !== !1) {
			if (!Ve) {
				let e = ge(n);
				Ve = {
					glow: {
						x: 0,
						v: 0
					},
					x: 0,
					y: 0,
					press: !1,
					key: !1,
					free: !!e && getComputedStyle(e).pointerEvents === "none",
					sx: 0,
					sy: 0,
					hx: 0,
					hy: 0,
					bodyX: 0,
					blob: null,
					onBlob: !1
				}, me.set(n, Ve);
			}
			Ve.sx = o.screenX + o.bodyX, Ve.sy = o.screenY, Ve.hx = o.hx, Ve.hy = o.hy, Ve.bodyX = o.bodyX, Ve.blob = we ? {
				x: we.x,
				y: we.y,
				hx: we.hx,
				hy: we.hy
			} : null;
			let e = Ve.press || L.id !== -1 && R(n, Ve) && ve(n);
			e !== Ve.press && (he = !0, e && (Ve.x = L.x - o.screenX, Ve.y = L.y - o.screenY, Ve.onBlob = _e(Ve) && (Math.abs(L.x - Ve.sx) > Ve.hx || Math.abs(L.y - Ve.sy) > Ve.hy))), Ve.press = e;
		}
		let We = Ve ? Ae(Ve, o) : null;
		We ? M("uLight", We[0] / m, We[1] / m, We[2] / m, We[3]) : M("uLight", 0, 0, 1, 0);
		let Ke = n.button === !0 && Ur.on ? Ie.get(n) : void 0, qe = Ke ? Math.min(4, Ke.length / Ne) : 0;
		M("uNearCount", qe), qe && M("uNearFade", Math.max(.01, Ur.lightFade));
		for (let e = 0; e < qe; e++) {
			let t = je[e];
			for (let n = 0; n < t.length; n++) {
				let r = e * Ne + n * 4;
				M(t[n], Ke[r], Ke[r + 1], Ke[r + 2], Ke[r + 3]);
			}
			M(Me[e], Ke[e * Ne + Ne - 2], Ke[e * Ne + Ne - 1]);
		}
		if (g && s.sent.length === ae.length && ae.every((e, t) => e === s.sent[t])) return;
		s.sent = ae.slice(), (e.width < u || e.height < f) && (e.width = Math.max(e.width, u), e.height = Math.max(e.height, f)), t.viewport(0, 0, u, f), t.activeTexture(t.TEXTURE0), v && te ? v.held = d(v.back, te.back.canvas, !0, oe) : t.bindTexture(t.TEXTURE_2D, v?.back.tex ?? ne.back), t.activeTexture(t.TEXTURE1), v && te?.front && O ? d(v.front, te.front.canvas, !1) : t.bindTexture(t.TEXTURE_2D, O && v?.front.tex || ne.front), t.activeTexture(t.TEXTURE2), le ? d(le.pic, x.canvas, !0) : t.bindTexture(t.TEXTURE_2D, ce && S.get(n)?.pic.tex || ne.back), N();
		let Je = h && !we?.material ? Math.max(0, h.blur ?? 0) * Math.min(1, Math.max(.05, De.frostEdge ?? 1)) * l : 0, Ye = Je >= T.sigma && 4 * o.hx * o.hy * l * l >= T.area ? Math.min(T.most, Math.floor(Je / T.texel)) : 0, Xe = Ye >= 2 ? Math.ceil(u / Ye) + 1 : 0, Ze = Ye >= 2 ? Math.ceil(f / Ye) + 1 : 0;
		if (Ye >= 2 && ie(Xe, Ze)) {
			let e = 1 / (Ye * D.w), n = 1 / (Ye * D.h);
			t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, ne.front), t.bindFramebuffer(t.FRAMEBUFFER, D.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, [t.COLOR_ATTACHMENT0]), t.viewport(0, 0, Xe, Ze), t.uniform4f(re, 1, Ye, e, n), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.viewport(0, 0, u, f), t.bindTexture(t.TEXTURE_2D, D.tex), t.uniform4f(re, 2, Ye, e, n), E = 2;
		} else E &&= (t.uniform4f(re, 0, 1, 0, 0), 0);
		let Qe = Ge(o, l, u, f, qe, !!Be?.halo);
		Qe && (t.enable(t.SCISSOR_TEST), t.scissor(Qe.x, f - Qe.y - Qe.h, Qe.w, Qe.h)), t.drawArrays(t.TRIANGLES, 0, 3), n.ctx.clearRect(0, 0, u, f), Qe ? (t.disable(t.SCISSOR_TEST), n.ctx.drawImage(e, Qe.x, e.height - f + Qe.y, Qe.w, Qe.h, Qe.x, Qe.y, Qe.w, Qe.h)) : n.ctx.drawImage(e, 0, e.height - f, u, f, 0, 0, u, f), n.drawn?.();
	}, qe = /* @__PURE__ */ new Set(), Je = (e) => {
		let t = !1;
		for (let n of [...qe]) n(e) ? t = !0 : qe.delete(n);
		return t;
	}, Ye = !1, Xe = 0, Ze = (e) => {
		let t = Xe ? Math.min((e - Xe) / 1e3, 1 / 30) : 1 / 60;
		Xe = e, Ye = Je(t), Ye ? requestAnimationFrame(Ze) : Xe = 0;
	}, Qe = () => {
		!Ye && qe.size && (Ye = !0, requestAnimationFrame(Ze));
	}, $e = 0, et = 0, tt = (e) => {
		if ($e = 0, ce) return;
		let t = et ? Math.min((e - et) / 1e3, 1 / 30) : 1 / 60;
		et = e;
		let n = F.matches, r = pe.active && !n ? 1 : 0, i = pe.mix;
		pe.mix += (r - pe.mix) * Math.min(1, t * 6), Math.abs(pe.mix - r) < .002 && (pe.mix = r);
		let a = pe.moved || pe.mix !== i;
		pe.moved = !1;
		let o = pe.mix !== r;
		w = te || o, Je(t) && (o = w = !0);
		let s = Ur.on;
		if (!s && Ie.size) {
			for (let e of Ie.keys()) e.near = void 0, e.dirty = !0;
			Ie.clear();
		}
		let c = [], l = Re;
		Re = !1;
		for (let e of P) {
			let r = e.step(t, n), i = Oe(e, t, n), u = r || i, d = ye(e, t, n), f = Ce(e, t, n), p = d || f;
			(u || p) && (o = w = !0);
			let m = s && e.button === !0;
			if (m && e.visible !== Le.has(e) && (l = !0), !e.visible) continue;
			let h = e.repaint === !0;
			if (u || p || e.dirty || h || a) {
				let t = e.dirty;
				e.dirty = !1, e.repaint = !1, m ? c.push({
					v: e,
					refresh: t,
					repaint: u || t || h
				}) : Ke(e, t, u || t || h);
			}
		}
		if (s && (c.length || l)) {
			let e = /* @__PURE__ */ new Map();
			for (let t of c) e.set(t.v, t.v.lens(t.refresh));
			let { changed: t, regrouped: n } = Ve(e);
			for (let t of c) Ke(t.v, t.refresh, t.repaint || n.has(t.v), e.get(t.v));
			for (let r of t) r.visible && !c.some((e) => e.v === r) && Ke(r, !1, n.has(r), e.get(r));
		}
		if (he && (o = !0), he = !1, o) for (let e of ee) e.busy = !0;
		if (ee.length = 0, te = o, o) nt();
		else {
			$e || (et = 0);
			let e = !1;
			for (let [t, n] of S) n.busy && (n.busy = !1, n.due = !0, n.at = 0, t.repaint = !0, e = !0);
			e && nt();
		}
	}, nt = () => {
		!$e && !ce && ($e = requestAnimationFrame(tt));
	}, rt = () => {
		for (let e of P) e.dirty = !0;
		nt();
	};
	window.addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (pe.x = e.clientX, pe.y = e.clientY, pe.active = !0, pe.moved = !0, nt());
	}, { passive: !0 }), document.documentElement.addEventListener("pointerleave", () => {
		pe.active = !1, pe.moved = !0, nt();
	}), window.addEventListener("pointerdown", (e) => {
		if (!Hr.on || e.button !== 0 || F.matches || !(e.target instanceof Node) || Kr.has(e)) return;
		let t = null, n = null;
		for (let r of P) {
			let i = ge(r);
			if (r.pull === !0 && i && i.contains(e.target) && !i.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (we.get(r)?.by) return;
				(!n || n.contains(i)) && (t = r, n = i);
			}
		}
		if (!t || !n) return;
		let r = Te(t);
		if (!r.moved) {
			let e = getComputedStyle(n).translate;
			r.own = !e || e === "none" ? null : e.split(" ");
		}
		let i = Ee(n, r);
		r.by = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			nowX: e.clientX,
			nowY: e.clientY,
			cx: i.x,
			cy: i.y,
			lastX: i.x,
			lastY: i.y,
			size: Math.max(n.offsetWidth, n.offsetHeight)
		}, r.driftX = r.driftY = 0, t.held = !0, nt();
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointermove", (e) => {
		for (let t of we.values()) t.by?.id === e.pointerId && (t.by.nowX = e.clientX, t.by.nowY = e.clientY, nt());
	}, {
		passive: !0,
		capture: !0
	});
	let it = (e) => {
		for (let [t, n] of we) n.by?.id === e.pointerId && (De(t, n), nt());
	};
	window.addEventListener("pointerup", it, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", it, {
		passive: !0,
		capture: !0
	});
	let at = () => {
		pe.moved = !0, nt();
	};
	window.addEventListener("pointermove", (e) => {
		Br.on && e.pointerId === L.id && (L.x = e.clientX, L.y = e.clientY, L.over = e.target, at());
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		Br.on && e.button === 0 && !Kr.has(e) && (L.x = e.clientX, L.y = e.clientY, L.over = e.target, L.id = e.pointerId, at());
	}, {
		passive: !0,
		capture: !0
	});
	let ot = (e) => {
		if (e.pointerId === L.id) {
			L.id = -1;
			for (let e of me.values()) e.press = !1;
			at();
		}
	};
	window.addEventListener("pointerup", ot, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", ot, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		if (e.button !== 0 || Kr.has(e) || !(e.target instanceof Node)) return;
		let t = e.target instanceof Element ? e.target.closest(be) : null, n = t && !t.matches("[data-disabled], [aria-disabled=\"true\"]") ? t : null, r = null, i = null;
		for (let t of P) {
			let a = ge(t);
			a && !a.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]") && ((t.button === !0 ? !(t.pressArea ?? a).contains(e.target) : !n || t.choices === !1 || !t.visible || !a.contains(n)) || (!i || i.contains(a)) && (r = t, i = a));
		}
		let a = r && Se(r, e.clientX, e.clientY, r.button === !0 ? void 0 : n ?? void 0);
		a && (a.by = e.pointerId);
	}, {
		passive: !0,
		capture: !0
	});
	let st = (e) => {
		for (let t of z.values()) t.by === e.pointerId && (t.by = -1, nt());
	};
	window.addEventListener("pointerup", st, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", st, {
		passive: !0,
		capture: !0
	});
	let ct = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && e.repeat) return;
		if (!t) {
			for (let e of z.values()) e.key = !1;
			return nt();
		}
		let n = document.activeElement;
		if (!n) return;
		let r = n.closest(be), i = r && !r.matches("[data-disabled], [aria-disabled=\"true\"]") ? r : null, a = null, o = null;
		for (let e of P) {
			let t = ge(e);
			if (t && !t.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (e.button === !0) {
					if (!n.contains(e.canvas)) continue;
					let t = Se(e);
					t && (t.key = !0);
				} else i && e.choices !== !1 && e.visible && t.contains(i) && (!o || o.contains(t)) && (a = e, o = t);
			}
		}
		if (a && i) {
			let e = i.getBoundingClientRect(), t = Se(a, e.left + e.width / 2, e.top + e.height / 2, i);
			t && (t.key = !0);
		}
		nt();
	};
	window.addEventListener("keydown", ct, !0), window.addEventListener("keyup", ct, !0), window.addEventListener("focusout", () => {
		for (let e of z.values()) e.key = !1;
		nt();
	}, !0);
	let lt = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && (!Br.on || e.repeat)) return;
		let n = document.activeElement;
		for (let [e, r] of me) {
			let i = t && !r.free && !!n && n.contains(e.canvas);
			i && !r.key && !r.press && (r.x = r.bodyX, r.y = 0), r.key = i;
		}
		nt();
	};
	return window.addEventListener("keydown", lt, !0), window.addEventListener("keyup", lt, !0), window.addEventListener("focusout", () => {
		for (let e of me.values()) e.key = !1;
		nt();
	}, !0), new MutationObserver(rt).observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [
			"class",
			"data-theme",
			"style"
		]
	}), new MutationObserver(rt).observe(document.body, {
		attributes: !0,
		attributeFilter: ["data-theme"],
		subtree: !0
	}), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", rt), window.addEventListener("resize", rt, { passive: !0 }), e.addEventListener("webglcontextlost", () => {
		ce = !0;
		for (let e of P) e.lost(), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height);
		for (let [e, t] of we) {
			let n = ge(e);
			e.held = !1, n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
		}
		we.clear(), Qe(), ai = void 0;
	}), {
		add: (e) => {
			P.add(e), Re = !0, nt();
		},
		remove: (e) => {
			P.delete(e), me.delete(e), z.delete(e), e.button === !0 && (Re = !0, nt()), Ie.delete(e), Le.delete(e), e.near = void 0;
			let n = we.get(e);
			if (n) {
				we.delete(e), e.held = !1;
				let t = ge(e);
				t && n.moved && (t.style.translate = ""), t && n.scaled && (t.style.scale = "");
			}
			let r = S.get(e);
			r && (S.delete(e), clearTimeout(r.timer), t.deleteTexture(r.pic.tex));
			let i = b.get(e);
			i && (b.delete(e), t.deleteTexture(i.back.tex), t.deleteTexture(i.front.tex));
		},
		wake: nt,
		light: (e, t) => {
			e.button === !0 || t?.press ? Se(e, void 0, void 0, void 0, t?.on, t?.press === !0 && e.button !== !0, t?.brief) : Se(e, void 0, void 0, t?.on ?? ge(e) ?? void 0, void 0, !1, t?.brief);
		},
		lit: (e) => (z.get(e)?.glow.x ?? 0) > .004 || (me.get(e)?.glow.x ?? 0) > .004,
		drive: (e) => (qe.add(e), ce ? Qe() : nt(), () => void qe.delete(e)),
		resolveColor: fe
	};
}
var ai;
function oi() {
	return typeof window > "u" ? null : (ai === void 0 && (ai = ii()), ai);
}
// src/components/liquid-glass/glass-layer.tsx
var si = 1.08, ci = 1.04, li = .08, ui = /* @__PURE__ */ new WeakMap(), di = .16, fi = .15, pi = {
	x: 24,
	y: 20
}, mi = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, hi = {
	after: 120,
	apart: 50
}, gi = 0, _i = 0;
function vi(e, t) {
	let n = () => {
		let r = Math.max(gi, _i + hi.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		gi = performance.now() + hi.apart, e(0), t();
	};
	e(window.setTimeout(n, hi.after));
}
var yi = 24, bi = 128, xi = `
${qr}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
function Si(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => Si(e, t[n]));
	if (!(0, x.isValidElement)(e) || !(0, x.isValidElement)(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!Si(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function Ci({ children: e }) {
	let [t, n] = (0, x.useState)({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !Si(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ (0, _n.jsx)(_n.Fragment, { children: e.map((e, t) => /* @__PURE__ */ (0, _n.jsx)(Ci, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ (0, _n.jsx)(_n.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ (0, _n.jsxs)(_n.Fragment, { children: [/* @__PURE__ */ (0, _n.jsx)("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ (0, _n.jsx)("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ (0, _n.jsx)("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ (0, _n.jsx)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
function wi() {
	return /* @__PURE__ */ (0, _n.jsx)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: xi
	});
}
function Ti({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: r = 0, backdrop: i, live: a = !1, slack: o = 0, except: s, trigger: c, disabled: l = !1, swell: u = !0, pulse: d, pulseHold: f, pull: p = !0, restHeight: m, optics: h }) {
	let g = (0, x.useRef)(null), _ = (0, x.useRef)(t);
	_.current = t;
	let v = Math.max(0, typeof o == "number" ? o : o.x ?? 0), y = Math.max(0, typeof o == "number" ? o : o.y ?? 0), b = typeof o == "object" && !!o.fixedWidth, ee = (0, x.useRef)({
		tint: n,
		blur: r,
		optics: h,
		restHeight: m
	});
	ee.current = {
		tint: n,
		blur: r,
		optics: h,
		restHeight: m
	};
	let S = (0, x.useRef)(null);
	(0, x.useEffect)(() => S.current?.(), [
		t,
		n,
		r,
		h,
		m
	]);
	let C = (0, x.useRef)(null), w = (0, x.useRef)(f);
	w.current = f;
	let te = (0, x.useRef)(null), ne = (0, x.useRef)(t);
	(0, x.useEffect)(() => {
		let e = ne.current;
		ne.current = t, e !== t && e !== "none" && t !== "none" && te.current?.();
	}, [t]);
	let T = (0, x.useRef)(d);
	return (0, x.useEffect)(() => {
		Object.is(T.current, d) || (T.current = d, C.current?.());
	}, [d]), (0, x.useEffect)(() => {
		let t = g.current, n = t?.parentElement, r = t?.getContext("2d"), o = l ? null : oi();
		if (!t || !n || !r || !o) return;
		let d = e === "clear", f = 0, m = 0, h = !1, x = null, ne = null, T = [
			1,
			1,
			1
		], re = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], E = null, D = 1, ie = null, O = !1, k = 1, ae = !1, A = !1, j = !1, M = !1, oe = !1, N = {
			canvas: document.createElement("canvas"),
			ctx: null,
			key: "",
			at: 0,
			stale: !0,
			fill: "",
			size: "",
			lx: 0,
			ly: 0,
			sx: 0,
			sy: 0,
			pinned: [],
			painted: [],
			pins: [],
			rigid: !1,
			ex: 0,
			ey: 0,
			a: 1,
			d: 1,
			e: 0,
			f: 0,
			box: {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			},
			read: "",
			scrolled: !1,
			timer: 0,
			near: void 0
		}, se = {
			x: 0,
			v: 0
		}, P = {
			x: 0,
			v: 0
		}, F = {
			x: 0,
			v: 0
		}, ce = {
			x: 1,
			v: 0
		}, le = {
			x: 0,
			v: 0
		}, I = [], ue = [], de = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (ue[e] === i) return;
			ue[e] = i;
			let a = I[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, fe = 0, pe = 0, L = [], me = 0, he = 0, ge = 0, _e = !1, R = () => {
			_e = !1, M ? (P.v += pi.x, F.v += pi.y) : ge = di;
		}, ve = 0, ye = 0, be = "", z = "", xe = "", Se = (e) => {
			be !== e && (be = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, Ce = () => 1 + 12 / Math.max(f, 1), B = {
			canvas: t,
			ctx: r,
			dirty: !0,
			visible: !1,
			button: u,
			pull: p && u,
			grow: 1,
			step: (e, t) => {
				if (t) {
					se.x = P.x = F.x = se.v = P.v = F.v = 0, le.x = h && _.current === "apart" ? 1 : 0, le.v = 0;
					for (let e of L) e.x = le.x, e.v = 0;
					return me = +!le.x, ye = +!!M, he = ge = ve = 0, _e = !1, Se(""), ce.x = 1, B.grow = 1, k !== 1 && (B.dirty = !0), k = 1, !1;
				}
				let n = he > 0;
				he = Math.max(0, he - e);
				let r = ge > 0;
				ge = Math.max(0, ge - e);
				let i = M || n || r ? 1 : 0, o = j || u && B.held === !0 || n, s = o ? Math.min(si, Ce()) : i ? Math.min(ci, Ce()) : 1, c = Pr(se, +!!o, Vr.press, e), l = Pr(P, i, Vr.hoverX, e), p = Pr(F, i, Vr.hoverY, e), g = Pr(ce, s, Vr.press, e), v = _.current === "apart" && B.visible && !j, y = I.length > 0, b = h ? Pr(le, +!!v, y ? v ? Vr.budBody : Vr.budIn : v ? Vr.dropletOut : Vr.dropletIn, e) : !1;
				pe = y && v ? pe + e : 0;
				for (let t = 0; t < I.length; t++) {
					let n = v && pe >= Gr.wait + (t ? Gr.lead + (t - 1) * Gr.stagger : 0);
					(Pr(L[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? Vr.budOut : Vr.budIn, e) || v && !n) && (b = !0);
				}
				me = H(me + (v ? -1 : 1) * e * 12), _e && (v || le.x < fi) && R(), ve = H(ve + (+!!n - ve) * Math.min(1, e * (n ? mi.in : mi.out))), !n && ve < .004 && (ve = 0), ye = H(ye + (i - ye) * Math.min(1, e * (i > ye ? mi.even : mi.back)));
				let x = ve * mi.amount * 2 * li;
				Se(ve ? `${(1 + x * (P.x - ye) * m / Math.max(f, 1)).toFixed(4)} ${(1 + x * (F.x - ye)).toFixed(4)}` : ""), B.grow = ce.x;
				let ee = 1 - k > .004;
				return k = ee ? k + (1 - k) * Math.min(1, e * 14) : 1, c || l || p || g || b || n || r || _e || ve > 0 || ee || d && a && B.visible;
			},
			lens: (e) => {
				if (e) {
					f = n.offsetWidth, m = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(f, m) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					x = r >= Math.min(f, m) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					ne = x !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let a = h, s = _.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					h = s.length > 0, I = s.length > 1 ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - f / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - m / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], ue.length = 0, fe = I.length ? Math.max(0, f / 2 - (I[0].x - I[0].r - Math.max(0, I[1].x - I[1].r - I[0].x - I[0].r))) : 0, h !== a && o.wake();
					let c = o.resolveColor(ei(n.parentElement));
					if (T = [
						c[0],
						c[1],
						c[2]
					], d) {
						let e = ee.current.optics, t = .2126 * T[0] + .7152 * T[1] + .0722 * T[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? o.resolveColor(r) : null, a = i ? [
							i[0],
							i[1],
							i[2]
						] : t > .5 ? [
							1,
							1,
							1
						] : [
							0,
							0,
							0
						], s = .2126 * a[0] + .7152 * a[1] + .0722 * a[2] > .5 ? "light" : "dark";
						n.dataset.glassTone !== s && (n.dataset.glassTone = s), O = s === "dark", re = [a, a];
						let c = O ? {
							...e,
							...e?.dark
						} : e, l = c?.borderColor && (c.borderAlpha ?? 0) > 0 ? o.resolveColor(c.borderColor) : null;
						E = l ? [[
							l[0],
							l[1],
							l[2]
						], [
							l[0],
							l[1],
							l[2]
						]] : null, D = l ? H((c?.borderAlpha ?? 0) * l[3]) : 1;
						let u = (c?.outlineAlpha ?? 0) > 0 ? o.resolveColor(c?.outlineColor || "#000000") : null;
						ie = u ? {
							color: [
								u[0],
								u[1],
								u[2]
							],
							alpha: H((c?.outlineAlpha ?? 0) * u[3])
						} : null, k = 1, A = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = o.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, s = o.resolveColor(r.borderTopColor), c = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let l = Zr(T, [
							i[0],
							i[1],
							i[2]
						], i[3]), u = a > 0 && s[3] > .02 ? Zr(l, [
							s[0],
							s[1],
							s[2]
						], s[3]) : null;
						ae = c || i[3] < .02 && !u;
						let d = A ? Zr(re[0], re[1], k) : l, f = A && E ? Zr(E[0], E[1], k) : u ?? l, p = A && (d.some((e, t) => Math.abs(e - l[t]) > .004) || !!E != !!u);
						re = [d, l], E = u ? [f, u] : null, k = +!p, A = !0, p && o.wake();
					}
				}
				if (f < 2 || m < 2) return null;
				if (ae) return oe && (oe = !1, delete n.dataset.glassReady), null;
				let r = H(se.x, -.12, 1.15), c = Math.max(.5, ce.x), l = Yr(1, Math.min(si, Ce()), r) / c, p = m * li / c, g = I.length > 0, S = h ? H(le.x, 0, g ? 1.2 : 1.06) : 0, C = g ? fe * S : m * 1.25 * S, w = Math.max(1, ee.current.restHeight ?? m), te = m / 2 * l + p * F.x, j = (f / 2 - m / 2) * l + p * Yr(P.x - F.x, P.x * .5, Xr(0, .15, S)), M = g ? Math.ceil((I[I.length - 1].x - (f / 2 - fe)) * Gr.overshoot) + 2 : 0, pe = Math.max(f / 2 * l + p * P.x, !g && S > .001 ? j + te : 0), he = B.pulled?.sx ?? 1, ge = B.pulled?.sy ?? 1, _e = he === 1 && ge === 1 ? 0 : Math.max(f, m) <= Hr.smallUntil ? Hr.smallStretchMax : Hr.stretchMax, R = u ? Math.ceil(Wr(m) / 4) + 3 : 0, ve = ee.current.optics, ye = (ve?.shadow ?? 1) > 0, be = (u ? 34 : 20.4) * Math.max(.05, ve?.shadowSoftness ?? 1) * 1.5, Se = ((u ? 22 : 11) * Math.max(0, ve?.shadowOffset ?? 1) * 1.6 + be) / 120, we = ye && (ve?.shadowSoftness ?? 1) > 1 ? Math.ceil(w * be / 120) + 8 : 0, Ee = ve?.bendMode === "bezel" ? ve.bendDepth === void 0 ? Math.min(.3 * Math.min(f, m), 36) : H(ve.bendDepth) * Math.min(f, m) / 2 : 0, De = Ee > 0 ? {
					depth: Ee,
					bend: (ve?.refraction ?? 2) * .5 * Ee,
					zoom: ve?.zoom,
					split: .2 * Math.max(0, ve?.dispersion ?? .6),
					shine: ve?.rimShine
				} : void 0, Oe = De && De.bend < 0 ? Math.ceil(-De.bend) + 2 : 0, ke = Math.max(8, Math.ceil(pe * (1 + _e) - f / 2 + 2), R, M, we, Oe), Ae = Math.max(10, Math.ceil(te * (1 + _e) - m / 2 + 2), R, Math.ceil(we / 3), Oe), je = Math.max(ye ? Math.round(w * Math.max(.8, Se + .08) + 4) + (we ? 8 : 0) : Ae, Oe), Me = Ae + (v > 0 || y > 0 ? (yi - (Math.ceil(m) + Ae + je) % yi) % yi : 0), Ne = v > 0 && !b ? (bi - (Math.ceil(f) + 2 * ke) % bi) % bi : 0, Pe = `${ke + f / 2}px ${Me + m / 2}px`, Fe = he === 1 && ge === 1 ? "" : `${(1 / he).toFixed(6)} ${(1 / ge).toFixed(6)}`;
				(Fe !== z || Fe && Pe !== xe) && (t.style.transformOrigin = xe = Pe, t.style.scale = z = Fe);
				let Ie = n.getBoundingClientRect(), Le = H(se.x), Re = w / 120, ze = Yr(50.4, 62, Le), Be = x === null ? 999 : x * (te / (m / 2)), Ve = ne ? ne.map((e) => e * (te / (m / 2))) : void 0, { tint: He, blur: Ue, optics: V } = ee.current, We = Math.max(H(V?.light ?? 1, 0, 3), 1e-4), Ge = m * .34 * ge * Xr(0, .15, S) * (1 - Xr(.8, 1, S)), Ke = Math.hypot(te * ge, C * l * he / 2) - te * ge, qe = g ? I.flatMap((e, t) => {
					let n = Math.min(L[t]?.x ?? 0, 1 + Gr.overshoot), r = Yr(Gr.seed, 1, Xr(0, Math.min(1, Gr.grown + t * Gr.grownStep), n)), i = Yr(Yr(I[0].x, e.x, H(Gr.from)), e.x, n);
					if (de(t, i - e.x, r, H(n)), n <= .001) return [];
					let a = w * Gr.softness * Xr(0, .15, n) * (1 - Xr(.8, 1, n));
					return [{
						x: i,
						y: e.y,
						r: e.r * r,
						k: a * (1 - .6 * me)
					}];
				}) : void 0;
				return {
					left: -ke - n.clientLeft,
					top: -Me - n.clientTop,
					width: f + 2 * ke + Ne,
					height: m + Me + je,
					unit: Re,
					cx: ke + f / 2,
					cy: Me + m / 2,
					hx: ((f / 2 - C / 2) * l + p * P.x) * he,
					hy: te * ge,
					radius: Be,
					corners: Ve,
					bodyX: -C / 2 * l * he,
					droplets: qe,
					droplet: !g && S > .001 ? {
						x: j * he,
						r: te * ge,
						k: Yr(Ge, Math.min(Ge, 4 * Ke), me)
					} : void 0,
					bevel: (x === null ? ze : Math.min(ze, Be / Re * 1.2)) * Math.max(.05, V?.bevel ?? 1),
					band: x === null || h ? void 0 : ze * .35 * Math.max(.05, V?.bendDepth ?? 1),
					shadow: .12 * Yr(.55, 1, Le) * Math.max(0, V?.shadow ?? 1) / We,
					shadowSoftness: 34 * Yr(.6, 1, Le) * Math.max(.05, V?.shadowSoftness ?? 1),
					shadowOffset: 22 * Yr(.5, 1, Le) * Math.max(0, V?.shadowOffset ?? 1),
					shadowFlush: V?.shadowFlush,
					strength: We,
					tune: V && {
						rim: V.rim,
						rimWidth: V.rimWidth,
						fresnel: V.fresnel,
						inner: V.inner,
						reflection: V.reflection,
						caustic: V.caustic,
						mirror: V.mirror,
						bendCurve: V.bendCurve,
						bendDepth: V.bendDepth,
						saturation: V.saturation,
						frostEdge: V.frostEdge
					},
					color: Zr(re[0], re[1], k),
					border: E ? Zr(E[0], E[1], k) : void 0,
					borderAlpha: d ? D : void 0,
					borderWidth: d ? V?.borderWidth : void 0,
					outline: d && ie ? {
						...ie,
						width: Math.max(0, V?.outlineWidth ?? 1)
					} : void 0,
					surface: T,
					edgeClear: .2,
					cursorLight: V?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: d ? {
						height: w,
						live: a,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - f) / 2 - ke,
								top: r.top + (r.height - m) / 2 - Me,
								width: f + 2 * ke + Ne,
								height: m + Me + je
							};
							Nr(e, (i ? n.closest(i) : null) ?? document.body, a, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!s && e.matches(s),
								onStale: Te
							});
						}
					} : void 0,
					refraction: d ? {
						paint: (e) => {
							e.translate(ke, Me);
							let t = Qr(T), r = t !== N.fill;
							N.fill = t, e.fillStyle = t, e.fillRect(-ke, -Me, f + 2 * ke + Ne, m + Me + je);
							let c = (i ? n.closest(i) : null) ?? document.body, l = n.getBoundingClientRect(), u = l.left + (l.width - f) / 2, d = l.top + (l.height - m) / 2, p = e.canvas, h = `${p.width}:${p.height}:${Math.round(u * 2)}:${Math.round(d * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, g = performance.now();
							N.ctx ||= N.canvas.getContext("2d");
							let _ = {
								left: u - ke,
								top: d - Me,
								right: u + f + ke,
								bottom: d + m + je
							}, b = u - N.lx + scrollX - N.sx, x = d - N.ly + scrollY - N.sy, ee = N.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom;
							}), S = scrollX === N.sx && scrollY === N.sy ? ee.every((e) => N.painted.includes(e)) : N.rigid && !ee.length && !N.pins.some((e) => e.right > b - ke && e.left < b + f + ke && e.bottom > x - Me && e.top < x + m + je), C = !a && S && N.size === `${p.width}:${p.height}` && Math.abs(b) < .05 && Math.abs(x) < .05, w = e.getTransform(), te = h !== N.key, ne = !a && N.ex + N.ey > 0 && S && w.a === N.a && w.d === N.d && b - ke > N.box.left - .05 && x - Me > N.box.top - .05 && b + f + ke < N.box.right + .05 && x + m + je < N.box.bottom + .05, re = N.scrolled;
							N.scrolled = !1, N.near !== B.near && (N.near = B.near, N.stale = !0);
							let E = g - N.at > (a ? 12 : 120), D = C && re, ie = !!N.ctx && (N.stale || (ne ? r : te && !C || E && !D));
							if (clearTimeout(N.timer), N.timer = 0, N.ctx && ie) {
								N.stale = !1, N.key = h, N.at = g, N.size = `${p.width}:${p.height}`, N.lx = u, N.ly = d, N.sx = scrollX, N.sy = scrollY;
								let e = a ? 0 : v, t = a ? 0 : y, r = Math.round(e * w.a), i = Math.round(t * w.d);
								N.ex = r, N.ey = i, N.a = w.a, N.d = w.d, N.e = w.e, N.f = w.f, N.box = {
									left: -ke - e,
									top: -Me - t,
									right: f + ke + e,
									bottom: m + je + t
								};
								let l = {
									left: _.left - e,
									top: _.top - t,
									right: _.right + e,
									bottom: _.bottom + t
								};
								(N.canvas.width !== p.width + 2 * r || N.canvas.height !== p.height + 2 * i) && (N.canvas.width = p.width + 2 * r, N.canvas.height = p.height + 2 * i);
								let b = N.ctx;
								b.setTransform(1, 0, 0, 1, 0, 0), b.clearRect(0, 0, N.canvas.width, N.canvas.height), b.setTransform(w.a, w.b, w.c, w.d, w.e + r, w.f + i);
								let x = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								Mr(b, c, {
									origin: {
										left: u,
										top: d
									},
									region: l,
									pinnedIn: _,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!B.near?.includes(e) || !!s && e.matches(s),
									onStale: () => {
										N.stale = !0, B.dirty = !0, o.wake();
									},
									found: x
								}), N.pinned = x.pinned, N.rigid = !x.loose, N.painted = [], N.pins = [];
								for (let e of x.touched ? x.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom && (N.painted.push(e), N.pins.push({
										left: t.left - u,
										top: t.top - d,
										right: t.right - u,
										bottom: t.bottom - d
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let O = ne && !ie, k = O ? -Math.round(N.ex + N.a * b + N.e - w.e) : -N.ex, ae = O ? -Math.round(N.ey + N.d * x + N.f - w.f) : -N.ey;
							e.drawImage(N.canvas, k, ae), e.restore(), (O ? !C || !re && g - N.at > hi.after : D && E && !ie) && vi((e) => N.timer = e, () => {
								N.stale = !0, B.repaint = !0, o.wake();
							});
							let A = `${p.width}:${p.height}:${k}:${ae}`, j = A !== N.read;
							return N.read = A, O && j && (_i = g), ie || r || j;
						},
						refract: Yr(44, 37, Le) * Math.max(0, V?.refraction ?? 1),
						magnify: Math.max(0, V?.magnify ?? 0),
						dispersion: Math.max(0, V?.dispersion ?? .12),
						blurCenter: Math.max(0, V?.clearBlur ?? .35),
						blurEdge: Math.max(0, V?.clearBlurEdge ?? 2.2),
						frost: H(O ? V?.dark?.tint ?? He : He),
						blur: Ue,
						blurMix: V?.frostMix,
						radial: V?.bendMode === "radial" ? .065 * Math.max(0, V?.refraction ?? 1) : void 0,
						bezel: De
					} : void 0,
					screenX: Ie.left + Ie.width / 2,
					screenY: Ie.top + Ie.height / 2,
					scale: Ie.width / Math.max(f * he, .001)
				};
			},
			drawn: () => {
				oe || (oe = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, B.grow = 1;
			}
		}, we = () => n.matches(":disabled, [aria-disabled='true']"), Te = () => {
			B.dirty = !0, o.wake();
		};
		S.current = Te, te.current = () => {
			u && !n.matches(":disabled") && (h && _.current === "merged" && le.x >= fi ? _e = !0 : R(), Te());
		}, C.current = () => {
			u && !n.matches(":disabled") && (M && (P.v += pi.x, F.v += pi.y), he = Math.max(0, w.current ?? di), o.light(B), Te());
		}, ui.set(n, () => {
			o.light(B), Te();
		});
		let Ee = () => ui.delete(n), De = () => {
			u && !we() && (j = !0, o.wake());
		}, Oe = () => {
			j = !1, o.wake();
		}, ke = (e) => {
			u && e.pointerType === "mouse" && !we() && (M = !0, Te());
		}, Ae = () => {
			j = !1, M = !1, Te();
		}, je = (c ? n.closest(c) : null) ?? n;
		je !== n && (B.pressArea = je), je.addEventListener("pointerdown", De), je.addEventListener("pointerup", Oe), je.addEventListener("pointercancel", Oe), je.addEventListener("pointerenter", ke), je.addEventListener("pointerleave", Ae);
		let Me = new IntersectionObserver(([e]) => {
			B.visible = e.isIntersecting, Te();
		});
		Me.observe(n);
		let Ne = new ResizeObserver(Te);
		Ne.observe(n), n.addEventListener("glass-measure", Te);
		let Pe = new MutationObserver(Te);
		Pe.observe(n, {
			childList: !0,
			attributes: !0,
			attributeFilter: [
				"class",
				"disabled",
				"aria-pressed",
				"aria-checked",
				"aria-selected",
				"aria-expanded",
				"data-state"
			]
		});
		let Fe = (e) => {
			let r = e.target instanceof Element ? e.target : null;
			if (!r) N.scrolled = !0;
			else if (r.contains(n)) N.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			B.repaint = !0, o.wake();
		};
		return d && addEventListener("scroll", Fe, {
			passive: !0,
			capture: !0
		}), o.add(B), () => {
			o.remove(B), clearTimeout(N.timer), r.clearRect(0, 0, t.width, t.height), Me.disconnect(), Ne.disconnect(), n.removeEventListener("glass-measure", Te), Pe.disconnect(), removeEventListener("scroll", Fe, { capture: !0 }), je.removeEventListener("pointerdown", De), je.removeEventListener("pointerup", Oe), je.removeEventListener("pointercancel", Oe), je.removeEventListener("pointerenter", ke), je.removeEventListener("pointerleave", Ae), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of I) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", S.current = null, C.current = null, te.current = null, Ee();
		};
	}, [
		e,
		i,
		a,
		v,
		y,
		b,
		s,
		c,
		l,
		u,
		p
	]), /* @__PURE__ */ (0, _n.jsxs)(_n.Fragment, { children: [/* @__PURE__ */ (0, _n.jsx)(wi, {}), /* @__PURE__ */ (0, _n.jsx)("canvas", {
		ref: g,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: -1,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// src/components/liquid-glass/glass-button.tsx
var Ei = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, Di = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function Oi({ children: e, material: t = "clear", size: n = "md", icon: r, iconPosition: i = "end", tint: a, pull: o = !0, asChild: s = !1, tempo: c, className: l = "", type: u = "button", ...d }) {
	let f = s ? `${x.Children.only(e).props.className ?? ""} ${l}` : l, p = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(f) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Ei[n]} ${Di[t]}`, m = (e) => /* @__PURE__ */ (0, _n.jsxs)(_n.Fragment, { children: [
		/* @__PURE__ */ (0, _n.jsx)(Ti, {
			material: t,
			tint: a,
			pull: o
		}),
		r && i === "start" && /* @__PURE__ */ (0, _n.jsx)(Ci, { children: r }),
		/* @__PURE__ */ (0, _n.jsx)(Ci, { children: e }),
		r && i === "end" && /* @__PURE__ */ (0, _n.jsx)(Ci, { children: r })
	] });
	if (s) {
		let t = x.Children.only(e);
		return (0, x.cloneElement)(t, {
			...d,
			"data-glass-host": "",
			"data-glass-tempo": c,
			className: `${p} ${t.props.className ?? ""} ${l}`
		}, m(t.props.children));
	}
	return /* @__PURE__ */ (0, _n.jsx)($n, {
		"data-glass-host": "",
		"data-glass-tempo": c,
		type: u,
		className: `${p} ${l}`,
		...d,
		children: m(e)
	});
}
// src/glass-preview.jsx
var ki = "a.utility-settings,button.metric-toggle,button.forecast-info-trigger,#sheet-root button.btn[data-sact=\"save\"],#sheet-root button.btn[data-sact=\"smart-save\"],#sheet-root button.btn[data-sact=\"receipt-read\"],#sheet-root button.btn[data-sact=\"smart-parse\"]", Ai = /* @__PURE__ */ new Map(), ji = /* @__PURE__ */ new WeakSet();
function Mi(e) {
	return e.matches(".forecast-info-trigger") ? "forecast" : e.matches(".btn") ? "primary" : "icon";
}
function Ni(e) {
	let t = {};
	for (let n of e.attributes) (n.name.startsWith("aria-") || n.name === "title" || n.name === "href" || n.name === "data-act" || n.name === "data-sact") && (t[n.name] = n.value);
	return e.tagName === "BUTTON" && (t.type = "button", t.disabled = e.disabled), t;
}
function Pi({ native: e, slot: t, mode: n }) {
	let r = Ni(e), i = e.textContent.trim(), a = n === "primary" ? null : e.querySelector("svg"), o = e.id;
	(0, x.useLayoutEffect)(() => {
		if (!e.isConnected || !t.isConnected) return;
		let n = t.querySelector("button, a");
		if (!n) return;
		let r = document.activeElement === e;
		return o && (e.removeAttribute("id"), n.id = o), e.hidden = !0, t.hidden = !1, r && n.focus({ preventScroll: !0 }), () => {
			e.isConnected && (o && (e.id = o), e.hidden = !1);
		};
	}, [
		e,
		t,
		o
	]);
	let s = a ? /* @__PURE__ */ (0, _n.jsx)("span", {
		"aria-hidden": "true",
		className: "inline-flex",
		dangerouslySetInnerHTML: { __html: a.outerHTML }
	}) : i, c = e.tagName === "A" ? "a" : "button";
	return /* @__PURE__ */ (0, _n.jsx)(Oi, {
		asChild: !0,
		size: n === "primary" ? "lg" : "md",
		material: n === "primary" ? "tinted" : "clear",
		tint: .45,
		pull: !1,
		className: n === "primary" ? "ledger-glass-primary" : "ledger-glass-icon w-10 !px-0",
		children: /* @__PURE__ */ (0, _n.jsx)(c, {
			...r,
			children: s
		})
	});
}
function Fi(e) {
	if (Ai.has(e) || ji.has(e) || e.hidden || e.closest(".ledger-glass-slot")) return;
	let t = Mi(e), n = document.createElement("span");
	n.className = "ledger-glass-slot ledger-glass-slot--" + t, n.hidden = !0, e.dataset.ledgerGlassFallback = "", e.after(n);
	let r = (0, ee.createRoot)(n, { onUncaughtError(t) {
		console.warn("Liquid Glass preview fell back to the native control", t), ji.add(e), e.hidden = !1, n.hidden = !0, queueMicrotask(() => {
			Ai.get(e)?.root === r && (Ai.delete(e), r.unmount(), n.remove());
		});
	} });
	Ai.set(e, {
		root: r,
		slot: n
	}), r.render(/* @__PURE__ */ (0, _n.jsx)(Pi, {
		native: e,
		slot: n,
		mode: t
	}));
}
function Ii() {
	let e = document.documentElement.dataset.mode;
	document.documentElement.dataset.glassTheme = e === "dark" || e === "system" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function Li() {
	for (let [e, { root: t, slot: n }] of Ai) e.isConnected && n.isConnected && !matchMedia("(prefers-reduced-transparency: reduce)").matches || (Ai.delete(e), t.unmount(), n.remove());
	Ii(), matchMedia("(prefers-reduced-transparency: reduce)").matches || document.querySelectorAll(ki).forEach(Fi);
}
var Ri = !1;
function zi() {
	Ri || (Ri = !0, queueMicrotask(() => {
		Ri = !1, Li();
	}));
}
var Bi = new MutationObserver((e) => {
	e.some((e) => e.type === "attributes" || !e.target.closest?.(".ledger-glass-slot")) && zi();
});
Bi.observe(document.body, {
	childList: !0,
	subtree: !0
}), Bi.observe(document.documentElement, {
	attributes: !0,
	attributeFilter: ["data-mode"]
}), matchMedia("(prefers-color-scheme: dark)").addEventListener("change", Ii), matchMedia("(prefers-reduced-transparency: reduce)").addEventListener("change", zi), Li();
