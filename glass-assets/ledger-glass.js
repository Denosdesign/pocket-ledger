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
	function T(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function te(e, t) {
		return T(e.type, t, e.props);
	}
	function E(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ne(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var D = /\/+/g;
	function O(e, t) {
		return typeof e == "object" && e && e.key != null ? ne("" + e.key) : t.toString(36);
	}
	function re(e) {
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
	function k(e, r, i, a, o) {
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
				case d: return c = e._init, k(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + O(e, 0) : a, ee(o) ? (i = "", c != null && (i = c.replace(D, "$&/") + "/"), k(o, r, i, "", function(e) {
			return e;
		})) : o != null && (E(o) && (o = te(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(D, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (ee(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + O(a, u), c += k(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + O(a, u++), c += k(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return k(re(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function A(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return k(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ie(e) {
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
	var j = typeof reportError == "function" ? reportError : function(e) {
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
	}, M = {
		map: A,
		forEach: function(e, t, n) {
			A(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return A(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return A(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = M, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C, e.__COMPILER_RUNTIME = {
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
		return T(e.type, i, r);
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
		return T(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = E, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ie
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
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(S, j);
		} catch (e) {
			j(e);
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
			return typeof e != "object" || !e ? null : (e = fe && e[fe] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function i(e, t) {
			e = (e = e.constructor) && (e.displayName || e.name) || "ReactClass";
			var n = e + "." + t;
			pe[n] || (console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", t, e), pe[n] = !0);
		}
		function a(e, t, n) {
			this.props = e, this.context = t, this.refs = he, this.updater = n || me;
		}
		function o() {}
		function s(e, t, n) {
			this.props = e, this.context = t, this.refs = he, this.updater = n || me;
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
			if (typeof e == "function") return e.$$typeof === ve ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case M: return "Fragment";
				case ae: return "Profiler";
				case N: return "StrictMode";
				case F: return "Suspense";
				case ce: return "SuspenseList";
				case de: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case j: return "Portal";
				case oe: return e.displayName || "Context";
				case P: return (e._context.displayName || "Context") + ".Consumer";
				case se:
					var t = e.render;
					return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case le: return t = e.displayName || null, t === null ? d(e.type) || "Memo" : t;
				case ue:
					t = e._payload, e = e._init;
					try {
						return d(e(t));
					} catch {}
			}
			return null;
		}
		function f(e) {
			if (e === M) return "<>";
			if (typeof e == "object" && e && e.$$typeof === ue) return "<...>";
			try {
				var t = d(e);
				return t ? "<" + t + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function p() {
			var e = L.A;
			return e === null ? null : e.getOwner();
		}
		function m() {
			return Error("react-stack-top-frame");
		}
		function h(e) {
			if (ye.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function g(e, t) {
			function n() {
				R || (R = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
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
				$$typeof: ie,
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
			x(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === ue && (e._payload.status === "fulfilled" ? x(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function x(e) {
			return typeof e == "object" && !!e && e.$$typeof === ie;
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
					case ie:
					case j:
						s = !0;
						break;
					case ue: return s = e._init, w(s(e._payload), t, n, i, a);
				}
			}
			if (s) {
				s = e, a = a(s);
				var c = i === "" ? "." + S(s, 0) : i;
				return _e(a) ? (n = "", c != null && (n = c.replace(Te, "$&/") + "/"), w(a, t, n, "", function(e) {
					return e;
				})) : a != null && (x(a) && (a.key != null && (s && s.key === a.key || u(a.key)), n = y(a, n + (a.key == null || s && s.key === a.key ? "" : ("" + a.key).replace(Te, "$&/") + "/") + c), i !== "" && s != null && x(s) && s.key == null && s._store && !s._store.validated && (n._store.validated = 2), a = n), t.push(a)), 1;
			}
			if (s = 0, c = i === "" ? "." : i + ":", _e(e)) for (var l = 0; l < e.length; l++) i = e[l], o = c + S(i, l), s += w(i, t, n, o, a);
			else if (l = r(e), typeof l == "function") for (l === e.entries && (we || console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), we = !0), e = l.call(e), l = 0; !(i = e.next()).done;) i = i.value, o = c + S(i, l++), s += w(i, t, n, o, a);
			else if (o === "object") {
				if (typeof e.then == "function") return w(C(e), t, n, i, a);
				throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
			}
			return s;
		}
		function T(e, t, n) {
			if (e == null) return e;
			var r = [], i = 0;
			return w(e, r, "", "", function(e) {
				return t.call(n, e, i++);
			}), r;
		}
		function te(e) {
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
		function E() {
			var e = L.H;
			return e === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), e;
		}
		function ne() {
			L.asyncTransitions--;
		}
		function D(e) {
			if (Oe === null) try {
				var n = ("require" + Math.random()).slice(0, 7);
				Oe = (t && t[n]).call(t, "timers").setImmediate;
			} catch {
				Oe = function(e) {
					!1 === De && (De = !0, typeof MessageChannel > "u" && console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
					var t = new MessageChannel();
					t.port1.onmessage = e, t.port2.postMessage(void 0);
				};
			}
			return Oe(e);
		}
		function O(e) {
			return 1 < e.length && typeof AggregateError == "function" ? AggregateError(e) : e[0];
		}
		function re(e, t) {
			t !== ke - 1 && console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "), ke = t;
		}
		function k(e, t, n) {
			var r = L.actQueue;
			if (r !== null) {
				if (r.length !== 0) try {
					A(r), D(function() {
						return k(e, t, n);
					});
					return;
				} catch (e) {
					L.thrownErrors.push(e);
				}
				else L.actQueue = null;
			}
			0 < L.thrownErrors.length ? (r = O(L.thrownErrors), L.thrownErrors.length = 0, n(r)) : t(e);
		}
		function A(e) {
			if (!je) {
				je = !0;
				var t = 0;
				try {
					for (; t < e.length; t++) {
						var n = e[t];
						do {
							L.didUsePromise = !1;
							var r = n(!1);
							if (r !== null) {
								if (L.didUsePromise) {
									e[t] = n, e.splice(0, t);
									return;
								}
								n = r;
							} else break;
						} while (1);
					}
					e.length = 0;
				} catch (n) {
					e.splice(0, t + 1), L.thrownErrors.push(n);
				} finally {
					je = !1;
				}
			}
		}
		typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart == "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		var ie = Symbol.for("react.transitional.element"), j = Symbol.for("react.portal"), M = Symbol.for("react.fragment"), N = Symbol.for("react.strict_mode"), ae = Symbol.for("react.profiler"), P = Symbol.for("react.consumer"), oe = Symbol.for("react.context"), se = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), ce = Symbol.for("react.suspense_list"), le = Symbol.for("react.memo"), ue = Symbol.for("react.lazy"), de = Symbol.for("react.activity"), fe = Symbol.iterator, pe = {}, me = {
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
		}, I = Object.assign, he = {};
		Object.freeze(he), a.prototype.isReactComponent = {}, a.prototype.setState = function(e, t) {
			if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
			this.updater.enqueueSetState(this, e, t, "setState");
		}, a.prototype.forceUpdate = function(e) {
			this.updater.enqueueForceUpdate(this, e, "forceUpdate");
		};
		var ge = {
			isMounted: ["isMounted", "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."],
			replaceState: ["replaceState", "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."]
		};
		for (B in ge) ge.hasOwnProperty(B) && n(B, ge[B]);
		o.prototype = a.prototype, ge = s.prototype = new o(), ge.constructor = s, I(ge, a.prototype), ge.isPureReactComponent = !0;
		var _e = Array.isArray, ve = Symbol.for("react.client.reference"), L = {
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
		}, ye = Object.prototype.hasOwnProperty, be = console.createTask ? console.createTask : function() {
			return null;
		};
		ge = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var R, z, xe = {}, Se = ge.react_stack_bottom_frame.bind(ge, m)(), Ce = be(f(m)), we = !1, Te = /\/+/g, Ee = typeof reportError == "function" ? reportError : function(e) {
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
		}, De = !1, Oe = null, ke = 0, Ae = !1, je = !1, Me = typeof queueMicrotask == "function" ? function(e) {
			queueMicrotask(function() {
				return queueMicrotask(e);
			});
		} : D;
		ge = Object.freeze({
			__proto__: null,
			c: function(e) {
				return E().useMemoCache(e);
			}
		});
		var B = {
			map: T,
			forEach: function(e, t, n) {
				T(e, function() {
					t.apply(this, arguments);
				}, n);
			},
			count: function(e) {
				var t = 0;
				return T(e, function() {
					t++;
				}), t;
			},
			toArray: function(e) {
				return T(e, function(e) {
					return e;
				}) || [];
			},
			only: function(e) {
				if (!x(e)) throw Error("React.Children.only expected to receive a single React element child.");
				return e;
			}
		};
		e.Activity = de, e.Children = B, e.Component = a, e.Fragment = M, e.Profiler = ae, e.PureComponent = s, e.StrictMode = N, e.Suspense = F, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, e.__COMPILER_RUNTIME = ge, e.act = function(e) {
			var t = L.actQueue, n = ke;
			ke++;
			var r = L.actQueue = t === null ? [] : t, i = !1;
			try {
				var a = e();
			} catch (e) {
				L.thrownErrors.push(e);
			}
			if (0 < L.thrownErrors.length) throw re(t, n), e = O(L.thrownErrors), L.thrownErrors.length = 0, e;
			if (typeof a == "object" && a && typeof a.then == "function") {
				var o = a;
				return Me(function() {
					i || Ae || (Ae = !0, console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
				}), { then: function(e, a) {
					i = !0, o.then(function(i) {
						if (re(t, n), n === 0) {
							try {
								A(r), D(function() {
									return k(i, e, a);
								});
							} catch (e) {
								L.thrownErrors.push(e);
							}
							if (0 < L.thrownErrors.length) {
								var o = O(L.thrownErrors);
								L.thrownErrors.length = 0, a(o);
							}
						} else e(i);
					}, function(e) {
						re(t, n), 0 < L.thrownErrors.length && (e = O(L.thrownErrors), L.thrownErrors.length = 0), a(e);
					});
				} };
			}
			var s = a;
			if (re(t, n), n === 0 && (A(r), r.length !== 0 && Me(function() {
				i || Ae || (Ae = !0, console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"));
			}), L.actQueue = null), 0 < L.thrownErrors.length) throw e = O(L.thrownErrors), L.thrownErrors.length = 0, e;
			return { then: function(e, t) {
				i = !0, n === 0 ? (L.actQueue = r, D(function() {
					return k(s, e, t);
				})) : e(s);
			} };
		}, e.cache = function(e) {
			return function() {
				return e.apply(null, arguments);
			};
		}, e.cacheSignal = function() {
			return null;
		}, e.captureOwnerStack = function() {
			var e = L.getCurrentStack;
			return e === null ? null : e();
		}, e.cloneElement = function(e, t, n) {
			if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
			var r = I({}, e.props), i = e.key, a = e._owner;
			if (t != null) {
				var o;
				a: {
					if (ye.call(t, "ref") && (o = Object.getOwnPropertyDescriptor(t, "ref").get) && o.isReactWarning) {
						o = !1;
						break a;
					}
					o = t.ref !== void 0;
				}
				for (s in o && (a = p()), h(t) && (u(t.key), i = "" + t.key), t) !ye.call(t, s) || s === "key" || s === "__self" || s === "__source" || s === "ref" && t.ref === void 0 || (r[s] = t[s]);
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
				$$typeof: oe,
				_currentValue: e,
				_currentValue2: e,
				_threadCount: 0,
				Provider: null,
				Consumer: null
			}, e.Provider = e, e.Consumer = {
				$$typeof: P,
				_context: e
			}, e._currentRenderer = null, e._currentRenderer2 = null, e;
		}, e.createElement = function(e, t, n) {
			for (var r = 2; r < arguments.length; r++) b(arguments[r]);
			r = {};
			var i = null;
			if (t != null) for (c in z || !("__self" in t) || "key" in t || (z = !0, console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")), h(t) && (u(t.key), i = "" + t.key), t) ye.call(t, c) && c !== "key" && c !== "__self" && c !== "__source" && (r[c] = t[c]);
			var a = arguments.length - 2;
			if (a === 1) r.children = n;
			else if (1 < a) {
				for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
				Object.freeze && Object.freeze(o), r.children = o;
			}
			if (e && e.defaultProps) for (c in a = e.defaultProps, a) r[c] === void 0 && (r[c] = a[c]);
			i && g(r, typeof e == "function" ? e.displayName || e.name || "Unknown" : e);
			var c = 1e4 > L.recentlyCreatedOwnerStacks++;
			return v(e, i, r, p(), c ? Error("react-stack-top-frame") : Se, c ? be(f(e)) : Ce);
		}, e.createRef = function() {
			var e = { current: null };
			return Object.seal(e), e;
		}, e.forwardRef = function(e) {
			e != null && e.$$typeof === le ? console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof e == "function" ? e.length !== 0 && e.length !== 2 && console.error("forwardRef render functions accept exactly two parameters: props and ref. %s", e.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.") : console.error("forwardRef requires a render function but was given %s.", e === null ? "null" : typeof e), e != null && e.defaultProps != null && console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");
			var t = {
				$$typeof: se,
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
				$$typeof: ue,
				_payload: e,
				_init: te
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
			var t = L.T, n = {};
			n._updatedFibers = /* @__PURE__ */ new Set(), L.T = n;
			try {
				var r = e(), i = L.S;
				i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && (L.asyncTransitions++, r.then(ne, ne), r.then(c, Ee));
			} catch (e) {
				Ee(e);
			} finally {
				t === null && n._updatedFibers && (e = n._updatedFibers.size, n._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")), t !== null && n.types !== null && (t.types !== null && t.types !== n.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), t.types = n.types), L.T = t;
			}
		}, e.unstable_useCacheRefresh = function() {
			return E().useCacheRefresh();
		}, e.use = function(e) {
			return E().use(e);
		}, e.useActionState = function(e, t, n) {
			return E().useActionState(e, t, n);
		}, e.useCallback = function(e, t) {
			return E().useCallback(e, t);
		}, e.useContext = function(e) {
			var t = E();
			return e.$$typeof === P && console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"), t.useContext(e);
		}, e.useDebugValue = function(e, t) {
			return E().useDebugValue(e, t);
		}, e.useDeferredValue = function(e, t) {
			return E().useDeferredValue(e, t);
		}, e.useEffect = function(e, t) {
			return e ?? console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"), E().useEffect(e, t);
		}, e.useEffectEvent = function(e) {
			return E().useEffectEvent(e);
		}, e.useId = function() {
			return E().useId();
		}, e.useImperativeHandle = function(e, t, n) {
			return E().useImperativeHandle(e, t, n);
		}, e.useInsertionEffect = function(e, t) {
			return e ?? console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"), E().useInsertionEffect(e, t);
		}, e.useLayoutEffect = function(e, t) {
			return e ?? console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"), E().useLayoutEffect(e, t);
		}, e.useMemo = function(e, t) {
			return E().useMemo(e, t);
		}, e.useOptimistic = function(e, t) {
			return E().useOptimistic(e, t);
		}, e.useReducer = function(e, t, n) {
			return E().useReducer(e, t, n);
		}, e.useRef = function(e) {
			return E().useRef(e);
		}, e.useState = function(e) {
			return E().useState(e);
		}, e.useSyncExternalStore = function(e, t, n) {
			return E().useSyncExternalStore(e, t, n);
		}, e.useTransition = function() {
			return E().useTransition();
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
			if (n(c) !== null) m = !0, ee || (ee = !0, E());
			else {
				var t = n(l);
				t !== null && O(x, t.startTime - e);
			}
		}
	}
	var ee = !1, S = -1, C = 5, w = -1;
	function T() {
		return g ? !0 : !(e.unstable_now() - w < C);
	}
	function te() {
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
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && T());) {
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
								u !== null && O(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? E() : ee = !1;
			}
		}
	}
	var E;
	if (typeof y == "function") E = function() {
		y(te);
	};
	else if (typeof MessageChannel < "u") {
		var ne = new MessageChannel(), D = ne.port2;
		ne.port1.onmessage = te, E = function() {
			D.postMessage(null);
		};
	} else E = function() {
		_(te, 0);
	};
	function O(t, n) {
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(S), S = -1) : h = !0, O(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, ee || (ee = !0, E()))), r;
	}, e.unstable_shouldYield = T, e.unstable_wrapCallback = function(e) {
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
				E = t;
				var n = !0;
				try {
					a: {
						y = !1, b && (b = !1, S(T), T = -1), v = !0;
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
					n ? ne() : w = !1;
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
				if (r(p) !== null) y = !0, w || (w = !0, ne());
				else {
					var t = r(m);
					t !== null && l(s, t.startTime - e);
				}
			}
		}
		function c() {
			return x ? !0 : !(e.unstable_now() - E < te);
		}
		function l(t, n) {
			T = ee(function() {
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
		var p = [], m = [], h = 1, g = null, _ = 3, v = !1, y = !1, b = !1, x = !1, ee = typeof setTimeout == "function" ? setTimeout : null, S = typeof clearTimeout == "function" ? clearTimeout : null, C = typeof setImmediate < "u" ? setImmediate : null, w = !1, T = -1, te = 5, E = -1;
		if (typeof C == "function") var ne = function() {
			C(t);
		};
		else if (typeof MessageChannel < "u") {
			var D = new MessageChannel(), O = D.port2;
			D.port1.onmessage = t, ne = function() {
				O.postMessage(null);
			};
		} else ne = function() {
			ee(t, 0);
		};
		e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
			e.callback = null;
		}, e.unstable_forceFrameRate = function(e) {
			0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : te = 0 < e ? Math.floor(1e3 / e) : 5;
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
			}, a > o ? (t.sortIndex = a, n(m, t), r(p) === null && t === r(m) && (b ? (S(T), T = -1) : b = !0, l(s, a - o))) : (t.sortIndex = c, n(p, t), y || v || (y = !0, w || (w = !0, ne()))), t;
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
	var p = Object.assign, h = Symbol.for("react.element"), g = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), ee = Symbol.for("react.consumer"), S = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), T = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), ne = Symbol.for("react.activity"), D = Symbol.for("react.memo_cache_sentinel"), O = Symbol.iterator;
	function re(e) {
		return typeof e != "object" || !e ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var k = Symbol.for("react.client.reference");
	function A(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === k ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case y: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case w: return "Suspense";
			case T: return "SuspenseList";
			case ne: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case v: return "Portal";
			case S: return e.displayName || "Context";
			case ee: return (e._context.displayName || "Context") + ".Consumer";
			case C:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case te: return t = e.displayName || null, t === null ? A(e.type) || "Memo" : t;
			case E:
				t = e._payload, e = e._init;
				try {
					return A(e(t));
				} catch {}
		}
		return null;
	}
	var ie = Array.isArray, j = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, N = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ae = [], P = -1;
	function oe(e) {
		return { current: e };
	}
	function se(e) {
		0 > P || (e.current = ae[P], ae[P] = null, P--);
	}
	function F(e, t) {
		P++, ae[P] = e.current, e.current = t;
	}
	var ce = oe(null), le = oe(null), ue = oe(null), de = oe(null);
	function fe(e, t) {
		switch (F(ue, t), F(le, e), F(ce, null), t.nodeType) {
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
		se(ce), F(ce, e);
	}
	function pe() {
		se(ce), se(le), se(ue);
	}
	function me(e) {
		e.memoizedState !== null && F(de, e);
		var t = ce.current, n = Yd(t, e.type);
		t !== n && (F(le, e), F(ce, n));
	}
	function I(e) {
		le.current === e && (se(ce), se(le)), de.current === e && (se(de), rp._currentValue = N);
	}
	var he, ge;
	function _e(e) {
		if (he === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			he = t && t[1] || "", ge = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + he + e + ge;
	}
	var ve = !1;
	function L(e, t) {
		if (!e || ve) return "";
		ve = !0;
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
			ve = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? _e(n) : "";
	}
	function ye(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return _e(e.type);
			case 16: return _e("Lazy");
			case 13: return e.child !== t && t !== null ? _e("Suspense Fallback") : _e("Suspense");
			case 19: return _e("SuspenseList");
			case 0:
			case 15: return L(e.type, !1);
			case 11: return L(e.type.render, !1);
			case 1: return L(e.type, !0);
			case 31: return _e("Activity");
			default: return "";
		}
	}
	function be(e) {
		try {
			var t = "", n = null;
			do
				t += ye(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var R = Object.prototype.hasOwnProperty, z = t.unstable_scheduleCallback, xe = t.unstable_cancelCallback, Se = t.unstable_shouldYield, Ce = t.unstable_requestPaint, we = t.unstable_now, Te = t.unstable_getCurrentPriorityLevel, Ee = t.unstable_ImmediatePriority, De = t.unstable_UserBlockingPriority, Oe = t.unstable_NormalPriority, ke = t.unstable_LowPriority, Ae = t.unstable_IdlePriority, je = t.log, Me = t.unstable_setDisableYieldValue, B = null, Ne = null;
	function Pe(e) {
		if (typeof je == "function" && Me(e), Ne && typeof Ne.setStrictMode == "function") try {
			Ne.setStrictMode(B, e);
		} catch {}
	}
	var Fe = Math.clz32 ? Math.clz32 : Re, Ie = Math.log, Le = Math.LN2;
	function Re(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ie(e) / Le | 0) | 0;
	}
	var ze = 256, V = 262144, Be = 4194304;
	function Ve(e) {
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
	function H(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ve(n))) : i = Ve(o) : i = Ve(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ve(n))) : i = Ve(o)) : i = Ve(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function He(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function Ue(e, t) {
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
	function U() {
		var e = Be;
		return Be <<= 1, !(Be & 62914560) && (Be = 4194304), e;
	}
	function We(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Ge(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Ke(e, t, n, r, i, a) {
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
		r !== 0 && qe(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function qe(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Fe(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function Je(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Fe(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Ye(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Xe(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Xe(e) {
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
	function Ze(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function Qe() {
		var e = M.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : yp(e.type)) : e;
	}
	function $e(e, t) {
		var n = M.p;
		try {
			return M.p = e, t();
		} finally {
			M.p = n;
		}
	}
	var et = Math.random().toString(36).slice(2), tt = "__reactFiber$" + et, nt = "__reactProps$" + et, rt = "__reactContainer$" + et, it = "__reactEvents$" + et, at = "__reactListeners$" + et, ot = "__reactHandles$" + et, st = "__reactResources$" + et, ct = "__reactMarker$" + et;
	function lt(e) {
		delete e[tt], delete e[nt], delete e[it], delete e[at], delete e[ot];
	}
	function ut(e) {
		var t = e[tt];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[rt] || n[tt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = vf(e); e !== null;) {
					if (n = e[tt]) return n;
					e = vf(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function dt(e) {
		if (e = e[tt] || e[rt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function ft(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function pt(e) {
		var t = e[st];
		return t ||= e[st] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function mt(e) {
		e[ct] = !0;
	}
	var ht = /* @__PURE__ */ new Set(), gt = {};
	function _t(e, t) {
		vt(e, t), vt(e + "Capture", t);
	}
	function vt(e, t) {
		for (gt[e] = t, e = 0; e < t.length; e++) ht.add(t[e]);
	}
	var yt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), bt = {}, xt = {};
	function St(e) {
		return R.call(xt, e) ? !0 : R.call(bt, e) ? !1 : yt.test(e) ? xt[e] = !0 : (bt[e] = !0, !1);
	}
	function Ct(e, t, n) {
		if (St(t)) {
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
	function wt(e, t, n) {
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
	function Tt(e, t, n, r) {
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
	function Et(e) {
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
	function Dt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Ot(e, t, n) {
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
	function kt(e) {
		if (!e._valueTracker) {
			var t = Dt(e) ? "checked" : "value";
			e._valueTracker = Ot(e, t, "" + e[t]);
		}
	}
	function At(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Dt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function jt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Mt = /[\n"\\]/g;
	function Nt(e) {
		return e.replace(Mt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Pt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Et(t)) : e.value !== "" + Et(t) && (e.value = "" + Et(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : It(e, o, Et(n)) : It(e, o, Et(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Et(s) : e.removeAttribute("name");
	}
	function Ft(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				kt(e);
				return;
			}
			n = n == null ? "" : "" + Et(n), t = t == null ? n : "" + Et(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), kt(e);
	}
	function It(e, t, n) {
		t === "number" && jt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Lt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Et(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Rt(e, t, n) {
		t != null && (t = "" + Et(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Et(n);
	}
	function zt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ie(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Et(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), kt(e);
	}
	function Bt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Vt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Ht(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Vt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Ut(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && Ht(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && Ht(e, o, t[o]);
	}
	function Wt(e) {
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
	var Gt = /* @__PURE__ */ new Map([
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
	]), Kt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function qt(e) {
		return Kt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Jt() {}
	var Yt = null;
	function Xt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Zt = null, Qt = null;
	function $t(e) {
		var t = dt(e);
		if (t && (e = t.stateNode)) {
			var n = e[nt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Pt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Nt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[nt] || null;
								if (!a) throw Error(i(90));
								Pt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && At(r);
					}
					break a;
				case "textarea":
					Rt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Lt(e, !!n.multiple, t, !1);
			}
		}
	}
	var en = !1;
	function tn(e, t, n) {
		if (en) return e(t, n);
		en = !0;
		try {
			return e(t);
		} finally {
			if (en = !1, (Zt !== null || Qt !== null) && (wu(), Zt && (t = Zt, e = Qt, Qt = Zt = null, $t(t), e))) for (t = 0; t < e.length; t++) $t(e[t]);
		}
	}
	function nn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[nt] || null;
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
	var rn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, an = !1;
	if (rn) try {
		var on = {};
		Object.defineProperty(on, "passive", { get: function() {
			an = !0;
		} }), window.addEventListener("test", on, on), window.removeEventListener("test", on, on);
	} catch {
		an = !1;
	}
	var sn = null, cn = null, ln = null;
	function un() {
		if (ln) return ln;
		var e, t = cn, n = t.length, r, i = "value" in sn ? sn.value : sn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ln = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function dn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function fn() {
		return !0;
	}
	function pn() {
		return !1;
	}
	function mn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? fn : pn, this.isPropagationStopped = pn, this;
		}
		return p(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = fn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = fn);
			},
			persist: function() {},
			isPersistent: fn
		}), t;
	}
	var hn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, gn = mn(hn), _n = p({}, hn, {
		view: 0,
		detail: 0
	}), vn = mn(_n), yn, bn, xn, Sn = p({}, _n, {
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
		getModifierState: Nn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== xn && (xn && e.type === "mousemove" ? (yn = e.screenX - xn.screenX, bn = e.screenY - xn.screenY) : bn = yn = 0, xn = e), yn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : bn;
		}
	}), Cn = mn(Sn), wn = mn(p({}, Sn, { dataTransfer: 0 })), Tn = mn(p({}, _n, { relatedTarget: 0 })), En = mn(p({}, hn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Dn = mn(p({}, hn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), On = mn(p({}, hn, { data: 0 })), kn = {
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
	}, An = {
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
	}, jn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Mn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = jn[e]) ? !!t[e] : !1;
	}
	function Nn() {
		return Mn;
	}
	var Pn = mn(p({}, _n, {
		key: function(e) {
			if (e.key) {
				var t = kn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = dn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? An[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Nn,
		charCode: function(e) {
			return e.type === "keypress" ? dn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? dn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Fn = mn(p({}, Sn, {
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
	})), In = mn(p({}, _n, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Nn
	})), Ln = mn(p({}, hn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Rn = mn(p({}, Sn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), zn = mn(p({}, hn, {
		newState: 0,
		oldState: 0
	})), Bn = [
		9,
		13,
		27,
		32
	], Vn = rn && "CompositionEvent" in window, Hn = null;
	rn && "documentMode" in document && (Hn = document.documentMode);
	var Un = rn && "TextEvent" in window && !Hn, Wn = rn && (!Vn || Hn && 8 < Hn && 11 >= Hn), Gn = " ", Kn = !1;
	function qn(e, t) {
		switch (e) {
			case "keyup": return Bn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Jn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Yn = !1;
	function Xn(e, t) {
		switch (e) {
			case "compositionend": return Jn(t);
			case "keypress": return t.which === 32 ? (Kn = !0, Gn) : null;
			case "textInput": return e = t.data, e === Gn && Kn ? null : e;
			default: return null;
		}
	}
	function Zn(e, t) {
		if (Yn) return e === "compositionend" || !Vn && qn(e, t) ? (e = un(), ln = cn = sn = null, Yn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Wn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Qn = {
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
	function $n(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Qn[e.type] : t === "textarea";
	}
	function er(e, t, n, r) {
		Zt ? Qt ? Qt.push(r) : Qt = [r] : Zt = r, t = Md(t, "onChange"), 0 < t.length && (n = new gn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var tr = null, nr = null;
	function rr(e) {
		wd(e, 0);
	}
	function ir(e) {
		if (At(ft(e))) return e;
	}
	function ar(e, t) {
		if (e === "change") return t;
	}
	var or = !1;
	if (rn) {
		var sr;
		if (rn) {
			var cr = "oninput" in document;
			if (!cr) {
				var lr = document.createElement("div");
				lr.setAttribute("oninput", "return;"), cr = typeof lr.oninput == "function";
			}
			sr = cr;
		} else sr = !1;
		or = sr && (!document.documentMode || 9 < document.documentMode);
	}
	function ur() {
		tr && (tr.detachEvent("onpropertychange", dr), nr = tr = null);
	}
	function dr(e) {
		if (e.propertyName === "value" && ir(nr)) {
			var t = [];
			er(t, nr, e, Xt(e)), tn(rr, t);
		}
	}
	function fr(e, t, n) {
		e === "focusin" ? (ur(), tr = t, nr = n, tr.attachEvent("onpropertychange", dr)) : e === "focusout" && ur();
	}
	function pr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ir(nr);
	}
	function mr(e, t) {
		if (e === "click") return ir(t);
	}
	function hr(e, t) {
		if (e === "input" || e === "change") return ir(t);
	}
	function gr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var _r = typeof Object.is == "function" ? Object.is : gr;
	function vr(e, t) {
		if (_r(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!R.call(t, i) || !_r(e[i], t[i])) return !1;
		}
		return !0;
	}
	function yr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function br(e, t) {
		var n = yr(e);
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
			n = yr(n);
		}
	}
	function xr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Sr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = jt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = jt(e.document);
		}
		return t;
	}
	function Cr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var wr = rn && "documentMode" in document && 11 >= document.documentMode, Tr = null, Er = null, Dr = null, Or = !1;
	function kr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Or || Tr == null || Tr !== jt(r) || (r = Tr, "selectionStart" in r && Cr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Dr && vr(Dr, r) || (Dr = r, r = Md(Er, "onSelect"), 0 < r.length && (t = new gn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Tr)));
	}
	function Ar(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var jr = {
		animationend: Ar("Animation", "AnimationEnd"),
		animationiteration: Ar("Animation", "AnimationIteration"),
		animationstart: Ar("Animation", "AnimationStart"),
		transitionrun: Ar("Transition", "TransitionRun"),
		transitionstart: Ar("Transition", "TransitionStart"),
		transitioncancel: Ar("Transition", "TransitionCancel"),
		transitionend: Ar("Transition", "TransitionEnd")
	}, Mr = {}, Nr = {};
	rn && (Nr = document.createElement("div").style, "AnimationEvent" in window || (delete jr.animationend.animation, delete jr.animationiteration.animation, delete jr.animationstart.animation), "TransitionEvent" in window || delete jr.transitionend.transition);
	function Pr(e) {
		if (Mr[e]) return Mr[e];
		if (!jr[e]) return e;
		var t = jr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Nr) return Mr[e] = t[n];
		return e;
	}
	var Fr = Pr("animationend"), Ir = Pr("animationiteration"), Lr = Pr("animationstart"), Rr = Pr("transitionrun"), zr = Pr("transitionstart"), Br = Pr("transitioncancel"), Vr = Pr("transitionend"), Hr = /* @__PURE__ */ new Map(), Ur = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Ur.push("scrollEnd");
	function Wr(e, t) {
		Hr.set(e, t), _t(t, [e]);
	}
	var Gr = typeof reportError == "function" ? reportError : function(e) {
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
	}, Kr = [], qr = 0, Jr = 0;
	function Yr() {
		for (var e = qr, t = Jr = qr = 0; t < e;) {
			var n = Kr[t];
			Kr[t++] = null;
			var r = Kr[t];
			Kr[t++] = null;
			var i = Kr[t];
			Kr[t++] = null;
			var a = Kr[t];
			if (Kr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && $r(n, i, a);
		}
	}
	function Xr(e, t, n, r) {
		Kr[qr++] = e, Kr[qr++] = t, Kr[qr++] = n, Kr[qr++] = r, Jr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Zr(e, t, n, r) {
		return Xr(e, t, n, r), ei(e);
	}
	function Qr(e, t) {
		return Xr(e, null, null, t), ei(e);
	}
	function $r(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Fe(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ei(e) {
		if (50 < hu) throw hu = 0, gu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ti = {};
	function ni(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ri(e, t, n, r) {
		return new ni(e, t, n, r);
	}
	function ii(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ai(e, t) {
		var n = e.alternate;
		return n === null ? (n = ri(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function oi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function si(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") ii(e) && (s = 1);
		else if (typeof e == "string") s = Jf(e, n, ce.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case ne: return e = ri(31, n, t, a), e.elementType = ne, e.lanes = o, e;
			case y: return ci(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = ri(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case w: return e = ri(13, n, t, a), e.elementType = w, e.lanes = o, e;
			case T: return e = ri(19, n, t, a), e.elementType = T, e.lanes = o, e;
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
					case te:
						s = 14;
						break a;
					case E:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ri(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ci(e, t, n, r) {
		return e = ri(7, e, r, t), e.lanes = n, e;
	}
	function li(e, t, n) {
		return e = ri(6, e, null, t), e.lanes = n, e;
	}
	function ui(e) {
		var t = ri(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function di(e, t, n) {
		return t = ri(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var fi = /* @__PURE__ */ new WeakMap();
	function pi(e, t) {
		if (typeof e == "object" && e) {
			var n = fi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: be(t)
			}, fi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: be(t)
		};
	}
	var mi = [], hi = 0, gi = null, _i = 0, vi = [], yi = 0, bi = null, xi = 1, Si = "";
	function Ci(e, t) {
		mi[hi++] = _i, mi[hi++] = gi, gi = e, _i = t;
	}
	function wi(e, t, n) {
		vi[yi++] = xi, vi[yi++] = Si, vi[yi++] = bi, bi = e;
		var r = xi;
		e = Si;
		var i = 32 - Fe(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Fe(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, xi = 1 << 32 - Fe(t) + i | n << i | r, Si = a + e;
		} else xi = 1 << a | n << i | r, Si = e;
	}
	function Ti(e) {
		e.return !== null && (Ci(e, 1), wi(e, 1, 0));
	}
	function Ei(e) {
		for (; e === gi;) gi = mi[--hi], mi[hi] = null, _i = mi[--hi], mi[hi] = null;
		for (; e === bi;) bi = vi[--yi], vi[yi] = null, Si = vi[--yi], vi[yi] = null, xi = vi[--yi], vi[yi] = null;
	}
	function Di(e, t) {
		vi[yi++] = xi, vi[yi++] = Si, vi[yi++] = bi, xi = t.id, Si = t.overflow, bi = e;
	}
	var Oi = null, ki = null, W = !1, Ai = null, ji = !1, Mi = Error(i(519));
	function Ni(e) {
		throw zi(pi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Mi;
	}
	function Pi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[tt] = e, t[nt] = r, n) {
			case "dialog":
				Td("cancel", t), Td("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Td("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Sd.length; n++) Td(Sd[n], t);
				break;
			case "source":
				Td("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Td("error", t), Td("load", t);
				break;
			case "details":
				Td("toggle", t);
				break;
			case "input":
				Td("invalid", t), Ft(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Td("invalid", t);
				break;
			case "textarea": Td("invalid", t), zt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Rd(t.textContent, n) ? (r.popover != null && (Td("beforetoggle", t), Td("toggle", t)), r.onScroll != null && Td("scroll", t), r.onScrollEnd != null && Td("scrollend", t), r.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Ni(e, !0);
	}
	function Fi(e) {
		for (Oi = e.return; Oi;) switch (Oi.tag) {
			case 5:
			case 31:
			case 13:
				ji = !1;
				return;
			case 27:
			case 3:
				ji = !0;
				return;
			default: Oi = Oi.return;
		}
	}
	function Ii(e) {
		if (e !== Oi) return !1;
		if (!W) return Fi(e), W = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Xd(e.type, e.memoizedProps)), n = !n), n && ki && Ni(e), Fi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ki = _f(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ki = _f(e);
		} else t === 27 ? (t = ki, af(e.type) ? (e = gf, gf = null, ki = e) : ki = t) : ki = Oi ? hf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Li() {
		ki = Oi = null, W = !1;
	}
	function Ri() {
		var e = Ai;
		return e !== null && (tu === null ? tu = e : tu.push.apply(tu, e), Ai = null), e;
	}
	function zi(e) {
		Ai === null ? Ai = [e] : Ai.push(e);
	}
	var Bi = oe(null), Vi = null, Hi = null;
	function Ui(e, t, n) {
		F(Bi, t._currentValue), t._currentValue = n;
	}
	function Wi(e) {
		e._currentValue = Bi.current, se(Bi);
	}
	function Gi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ki(e, t, n, r) {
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
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Gi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Gi(s, n, e), s = null;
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
	function qi(e, t, n, r) {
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
					_r(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === de.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [rp] : e.push(rp));
			}
			a = a.return;
		}
		e !== null && Ki(t, e, n, r), t.flags |= 262144;
	}
	function Ji(e) {
		for (e = e.firstContext; e !== null;) {
			if (!_r(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Yi(e) {
		Vi = e, Hi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Xi(e) {
		return Qi(Vi, e);
	}
	function Zi(e, t) {
		return Vi === null && Yi(e), Qi(e, t);
	}
	function Qi(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Hi === null) {
			if (e === null) throw Error(i(308));
			Hi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Hi = Hi.next = t;
		return n;
	}
	var $i = typeof AbortController < "u" ? AbortController : function() {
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
	}, ea = t.unstable_scheduleCallback, ta = t.unstable_NormalPriority, na = {
		$$typeof: S,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ra() {
		return {
			controller: new $i(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ia(e) {
		e.refCount--, e.refCount === 0 && ea(ta, function() {
			e.controller.abort();
		});
	}
	var aa = null, oa = 0, G = 0, sa = null;
	function ca(e, t) {
		if (aa === null) {
			var n = aa = [];
			oa = 0, G = gd(), sa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return oa++, t.then(la, la), t;
	}
	function la() {
		if (--oa === 0 && aa !== null) {
			sa !== null && (sa.status = "fulfilled");
			var e = aa;
			aa = null, G = 0, sa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function ua(e, t) {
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
	var da = j.S;
	j.S = function(e, t) {
		iu = we(), typeof t == "object" && t && typeof t.then == "function" && ca(e, t), da !== null && da(e, t);
	};
	var fa = oe(null);
	function pa() {
		var e = fa.current;
		return e === null ? zl.pooledCache : e;
	}
	function ma(e, t) {
		t === null ? F(fa, fa.current) : F(fa, t.pool);
	}
	function ha() {
		var e = pa();
		return e === null ? null : {
			parent: na._currentValue,
			pool: e
		};
	}
	var ga = Error(i(460)), _a = Error(i(474)), va = Error(i(542)), ya = { then: function() {} };
	function ba(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function xa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Jt, Jt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ta(e), e;
			default:
				if (typeof t.status == "string") t.then(Jt, Jt);
				else {
					if (e = zl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, Ta(e), e;
				}
				throw Ca = t, ga;
		}
	}
	function Sa(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Ca = e, ga) : e;
		}
	}
	var Ca = null;
	function wa() {
		if (Ca === null) throw Error(i(459));
		var e = Ca;
		return Ca = null, e;
	}
	function Ta(e) {
		if (e === ga || e === va) throw Error(i(483));
	}
	var Ea = null, Da = 0;
	function Oa(e) {
		var t = Da;
		return Da += 1, Ea === null && (Ea = []), xa(Ea, e, t);
	}
	function ka(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Aa(e, t) {
		throw t.$$typeof === h ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function ja(e) {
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
			return e = ai(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = li(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === E && Sa(i) === t.type) ? (t = a(t, n.props), ka(t, n), t.return = e, t) : (t = si(n.type, n.key, n.props, null, e.mode, r), ka(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = di(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ci(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = li("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case g: return n = si(t.type, t.key, t.props, null, e.mode, n), ka(n, t), n.return = e, n;
					case v: return t = di(t, e.mode, n), t.return = e, t;
					case E: return t = Sa(t), f(e, t, n);
				}
				if (ie(t) || re(t)) return t = ci(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Oa(t), n);
				if (t.$$typeof === S) return f(e, Zi(e, t), n);
				Aa(e, t);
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
					case E: return n = Sa(n), p(e, t, n, r);
				}
				if (ie(n) || re(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Oa(n), r);
				if (n.$$typeof === S) return p(e, t, Zi(e, n), r);
				Aa(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case g: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case v: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case E: return r = Sa(r), m(e, t, n, r, i);
				}
				if (ie(r) || re(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Oa(r), i);
				if (r.$$typeof === S) return m(e, t, n, Zi(t, r), i);
				Aa(t, r);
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
			if (h === s.length) return n(i, d), W && Ci(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return W && Ci(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), W && Ci(i, h), l;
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
			if (v.done) return n(a, h), W && Ci(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return W && Ci(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), W && Ci(a, g), u;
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
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === E && Sa(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), ka(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === y ? (c = ci(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = si(o.type, o.key, o.props, null, e.mode, c), ka(c, o), c.return = e, e = c);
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
							c = di(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case E: return o = Sa(o), b(e, r, o, c);
				}
				if (ie(o)) return h(e, r, o, c);
				if (re(o)) {
					if (l = re(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), _(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, Oa(o), c);
				if (o.$$typeof === S) return b(e, r, Zi(e, o), c);
				Aa(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = li(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Da = 0;
				var i = b(e, t, n, r);
				return Ea = null, i;
			} catch (t) {
				if (t === ga || t === va) throw t;
				var a = ri(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ma = ja(!0), Na = ja(!1), Pa = !1;
	function Fa(e) {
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
	function Ia(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function La(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Ra(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Rl & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ei(e), $r(e, null, n), t;
		}
		return Xr(e, r, t, n), ei(e);
	}
	function za(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Je(e, n);
		}
	}
	function Ba(e, t) {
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
	var Va = !1;
	function Ha() {
		if (Va) {
			var e = sa;
			if (e !== null) throw e;
		}
	}
	function Ua(e, t, n, r) {
		Va = !1;
		var i = e.updateQueue;
		Pa = !1;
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
				if (m ? (Vl & f) === f : (r & f) === f) {
					f !== 0 && f === G && (Va = !0), u !== null && (u = u.next = {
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
							case 2: Pa = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Yl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Wa(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Ga(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Wa(n[e], t);
	}
	var Ka = oe(null), qa = oe(0);
	function Ja(e, t) {
		e = ql, F(qa, e), F(Ka, t), ql = e | t.baseLanes;
	}
	function Ya() {
		F(qa, ql), F(Ka, Ka.current);
	}
	function Xa() {
		ql = qa.current, se(Ka), se(qa);
	}
	var Za = oe(null), Qa = null;
	function $a(e) {
		var t = e.alternate;
		F(io, io.current & 1), F(Za, e), Qa === null && (t === null || Ka.current !== null || t.memoizedState !== null) && (Qa = e);
	}
	function eo(e) {
		F(io, io.current), F(Za, e), Qa === null && (Qa = e);
	}
	function to(e) {
		e.tag === 22 ? (F(io, io.current), F(Za, e), Qa === null && (Qa = e)) : no(e);
	}
	function no() {
		F(io, io.current), F(Za, Za.current);
	}
	function ro(e) {
		se(Za), Qa === e && (Qa = null), se(io);
	}
	var io = oe(0);
	function ao(e) {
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
	var oo = 0, K = null, so = null, co = null, lo = !1, uo = !1, fo = !1, po = 0, mo = 0, ho = null, go = 0;
	function _o() {
		throw Error(i(321));
	}
	function vo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!_r(e[n], t[n])) return !1;
		return !0;
	}
	function yo(e, t, n, r, i, a) {
		return oo = a, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, j.H = e === null || e.memoizedState === null ? Is : Ls, fo = !1, a = n(r, i), fo = !1, uo && (a = xo(t, n, r, i)), bo(e), a;
	}
	function bo(e) {
		j.H = Fs;
		var t = so !== null && so.next !== null;
		if (oo = 0, co = so = K = null, lo = !1, mo = 0, ho = null, t) throw Error(i(300));
		e === null || ec || (e = e.dependencies, e !== null && Ji(e) && (ec = !0));
	}
	function xo(e, t, n, r) {
		K = e;
		var a = 0;
		do {
			if (uo && (ho = null), mo = 0, uo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, co = so = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			j.H = Rs, o = t(n, r);
		} while (uo);
		return o;
	}
	function So() {
		var e = j.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ko(t) : t, e = e.useState()[0], (so === null ? null : so.memoizedState) !== e && (K.flags |= 1024), t;
	}
	function Co() {
		var e = po !== 0;
		return po = 0, e;
	}
	function wo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function To(e) {
		if (lo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			lo = !1;
		}
		oo = 0, co = so = K = null, uo = !1, mo = po = 0, ho = null;
	}
	function Eo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return co === null ? K.memoizedState = co = e : co = co.next = e, co;
	}
	function Do() {
		if (so === null) {
			var e = K.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = so.next;
		var t = co === null ? K.memoizedState : co.next;
		if (t !== null) co = t, so = e;
		else {
			if (e === null) throw K.alternate === null ? Error(i(467)) : Error(i(310));
			so = e, e = {
				memoizedState: so.memoizedState,
				baseState: so.baseState,
				baseQueue: so.baseQueue,
				queue: so.queue,
				next: null
			}, co === null ? K.memoizedState = co = e : co = co.next = e;
		}
		return co;
	}
	function Oo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ko(e) {
		var t = mo;
		return mo += 1, ho === null && (ho = []), e = xa(ho, e, t), t = K, (co === null ? t.memoizedState : co.next) === null && (t = t.alternate, j.H = t === null || t.memoizedState === null ? Is : Ls), e;
	}
	function Ao(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ko(e);
			if (e.$$typeof === S) return Xi(e);
		}
		throw Error(i(438, String(e)));
	}
	function jo(e) {
		var t = null, n = K.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = K.alternate;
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
		}, n === null && (n = Oo(), K.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = D;
		return t.index++, n;
	}
	function Mo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function No(e) {
		return Po(Do(), so, e);
	}
	function Po(e, t, n) {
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
				if (f === u.lane ? (oo & f) === f : (Vl & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === G && (d = !0);
					else if ((oo & p) === p) {
						u = u.next, p === G && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, K.lanes |= p, Yl |= p;
					f = u.action, fo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, K.lanes |= f, Yl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !_r(o, e.memoizedState) && (ec = !0, d && (n = sa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Fo(e) {
		var t = Do(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			_r(o, t.memoizedState) || (ec = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Io(e, t, n) {
		var r = K, a = Do(), o = W;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !_r((so || a).memoizedState, n);
		if (s && (a.memoizedState = n, ec = !0), a = a.queue, ss(zo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || co !== null && co.memoizedState.tag & 1) {
			if (r.flags |= 2048, ns(9, { destroy: void 0 }, Ro.bind(null, r, a, n, t), null), zl === null) throw Error(i(349));
			o || oo & 127 || Lo(r, t, n);
		}
		return n;
	}
	function Lo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = K.updateQueue, t === null ? (t = Oo(), K.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Ro(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Bo(t) && Vo(e);
	}
	function zo(e, t, n) {
		return n(function() {
			Bo(t) && Vo(e);
		});
	}
	function Bo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !_r(e, n);
		} catch {
			return !0;
		}
	}
	function Vo(e) {
		var t = Qr(e, 2);
		t !== null && yu(t, e, 2);
	}
	function Ho(e) {
		var t = Eo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), fo) {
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
			lastRenderedReducer: Mo,
			lastRenderedState: e
		}, t;
	}
	function Uo(e, t, n, r) {
		return e.baseState = n, Po(e, so, typeof r == "function" ? r : Mo);
	}
	function Wo(e, t, n, r, a) {
		if (Ms(e)) throw Error(i(485));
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
			j.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Go(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Go(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = j.T, o = {};
			j.T = o;
			try {
				var s = n(i, r), c = j.S;
				c !== null && c(o, s), Ko(e, t, s);
			} catch (n) {
				Jo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), j.T = a;
			}
		} else try {
			a = n(i, r), Ko(e, t, a);
		} catch (n) {
			Jo(e, t, n);
		}
	}
	function Ko(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			qo(e, t, n);
		}, function(n) {
			return Jo(e, t, n);
		}) : qo(e, t, n);
	}
	function qo(e, t, n) {
		t.status = "fulfilled", t.value = n, Yo(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Go(e, n)));
	}
	function Jo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Yo(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Yo(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Xo(e, t) {
		return t;
	}
	function Zo(e, t) {
		if (W) {
			var n = zl.formState;
			if (n !== null) {
				a: {
					var r = K;
					if (W) {
						if (ki) {
							b: {
								for (var i = ki, a = ji; i.nodeType !== 8;) if (!a || (i = hf(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ki = hf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Ni(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Eo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Xo,
			lastRenderedState: t
		}, n.queue = r, n = ks.bind(null, K, r), r.dispatch = n, r = Ho(!1), a = js.bind(null, K, !1, r.queue), r = Eo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Wo.bind(null, K, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Qo(e) {
		return $o(Do(), so, e);
	}
	function $o(e, t, n) {
		if (t = Po(e, t, Xo)[0], e = No(Mo)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ko(t);
		} catch (e) {
			throw e === ga ? va : e;
		}
		else r = t;
		t = Do();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (K.flags |= 2048, ns(9, { destroy: void 0 }, es.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function es(e, t) {
		e.action = t;
	}
	function ts(e) {
		var t = Do(), n = so;
		if (n !== null) return $o(t, n, e);
		Do(), t = t.memoizedState, n = Do();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ns(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = K.updateQueue, t === null && (t = Oo(), K.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function rs() {
		return Do().memoizedState;
	}
	function is(e, t, n, r) {
		var i = Eo();
		K.flags |= e, i.memoizedState = ns(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function as(e, t, n, r) {
		var i = Do();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		so !== null && r !== null && vo(r, so.memoizedState.deps) ? i.memoizedState = ns(t, a, n, r) : (K.flags |= e, i.memoizedState = ns(1 | t, a, n, r));
	}
	function os(e, t) {
		is(8390656, 8, e, t);
	}
	function ss(e, t) {
		as(2048, 8, e, t);
	}
	function cs(e) {
		K.flags |= 4;
		var t = K.updateQueue;
		if (t === null) t = Oo(), K.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function ls(e) {
		var t = Do().memoizedState;
		return cs({
			ref: t,
			nextImpl: e
		}), function() {
			if (Rl & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function us(e, t) {
		return as(4, 2, e, t);
	}
	function ds(e, t) {
		return as(4, 4, e, t);
	}
	function fs(e, t) {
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
	function ps(e, t, n) {
		n = n == null ? null : n.concat([e]), as(4, 4, fs.bind(null, t, e), n);
	}
	function ms() {}
	function hs(e, t) {
		var n = Do();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && vo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function gs(e, t) {
		var n = Do();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && vo(t, r[1])) return r[0];
		if (r = e(), fo) {
			Pe(!0);
			try {
				e();
			} finally {
				Pe(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function _s(e, t, n) {
		return n === void 0 || oo & 1073741824 && !(Vl & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = vu(), K.lanes |= e, Yl |= e, n);
	}
	function vs(e, t, n, r) {
		return _r(n, t) ? n : Ka.current === null ? !(oo & 42) || oo & 1073741824 && !(Vl & 261930) ? (ec = !0, e.memoizedState = n) : (e = vu(), K.lanes |= e, Yl |= e, t) : (e = _s(e, n, r), _r(e, t) || (ec = !0), e);
	}
	function ys(e, t, n, r, i) {
		var a = M.p;
		M.p = a !== 0 && 8 > a ? a : 8;
		var o = j.T, s = {};
		j.T = s, js(e, !1, t, n);
		try {
			var c = i(), l = j.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? As(e, t, ua(c, r), _u(e)) : As(e, t, r, _u(e));
		} catch (n) {
			As(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, _u());
		} finally {
			M.p = a, o !== null && s.types !== null && (o.types = s.types), j.T = o;
		}
	}
	function bs() {}
	function xs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Ss(e).queue;
		ys(e, a, t, N, n === null ? bs : function() {
			return Cs(e), n(r);
		});
	}
	function Ss(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: N,
			baseState: N,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Mo,
				lastRenderedState: N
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
				lastRenderedReducer: Mo,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Cs(e) {
		var t = Ss(e);
		t.next === null && (t = e.alternate.memoizedState), As(e, t.next.queue, {}, _u());
	}
	function ws() {
		return Xi(rp);
	}
	function Ts() {
		return Do().memoizedState;
	}
	function Es() {
		return Do().memoizedState;
	}
	function Ds(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = _u();
					e = La(n);
					var r = Ra(t, e, n);
					r !== null && (yu(r, t, n), za(r, t, n)), t = { cache: ra() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Os(e, t, n) {
		var r = _u();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ms(e) ? Ns(t, n) : (n = Zr(e, t, n, r), n !== null && (yu(n, e, r), Ps(n, t, r)));
	}
	function ks(e, t, n) {
		As(e, t, n, _u());
	}
	function As(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Ms(e)) Ns(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, _r(s, o)) return Xr(e, t, i, 0), zl === null && Yr(), !1;
			} catch {}
			if (n = Zr(e, t, i, r), n !== null) return yu(n, e, r), Ps(n, t, r), !0;
		}
		return !1;
	}
	function js(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: gd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ms(e)) {
			if (t) throw Error(i(479));
		} else t = Zr(e, n, r, 2), t !== null && yu(t, e, 2);
	}
	function Ms(e) {
		var t = e.alternate;
		return e === K || t !== null && t === K;
	}
	function Ns(e, t) {
		uo = lo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Ps(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Je(e, n);
		}
	}
	var Fs = {
		readContext: Xi,
		use: Ao,
		useCallback: _o,
		useContext: _o,
		useEffect: _o,
		useImperativeHandle: _o,
		useLayoutEffect: _o,
		useInsertionEffect: _o,
		useMemo: _o,
		useReducer: _o,
		useRef: _o,
		useState: _o,
		useDebugValue: _o,
		useDeferredValue: _o,
		useTransition: _o,
		useSyncExternalStore: _o,
		useId: _o,
		useHostTransitionStatus: _o,
		useFormState: _o,
		useActionState: _o,
		useOptimistic: _o,
		useMemoCache: _o,
		useCacheRefresh: _o
	};
	Fs.useEffectEvent = _o;
	var Is = {
		readContext: Xi,
		use: Ao,
		useCallback: function(e, t) {
			return Eo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Xi,
		useEffect: os,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), is(4194308, 4, fs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return is(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			is(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Eo();
			t = t === void 0 ? null : t;
			var r = e();
			if (fo) {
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
			var r = Eo();
			if (n !== void 0) {
				var i = n(t);
				if (fo) {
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
			}, r.queue = e, e = e.dispatch = Os.bind(null, K, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Eo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ho(e);
			var t = e.queue, n = ks.bind(null, K, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			return _s(Eo(), e, t);
		},
		useTransition: function() {
			var e = Ho(!1);
			return e = ys.bind(null, K, e.queue, !0, !1), Eo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = K, a = Eo();
			if (W) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), zl === null) throw Error(i(349));
				Vl & 127 || Lo(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, os(zo.bind(null, r, o, e), [e]), r.flags |= 2048, ns(9, { destroy: void 0 }, Ro.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Eo(), t = zl.identifierPrefix;
			if (W) {
				var n = Si, r = xi;
				n = (r & ~(1 << 32 - Fe(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = po++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = go++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: ws,
		useFormState: Zo,
		useActionState: Zo,
		useOptimistic: function(e) {
			var t = Eo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = js.bind(null, K, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: jo,
		useCacheRefresh: function() {
			return Eo().memoizedState = Ds.bind(null, K);
		},
		useEffectEvent: function(e) {
			var t = Eo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Rl & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ls = {
		readContext: Xi,
		use: Ao,
		useCallback: hs,
		useContext: Xi,
		useEffect: ss,
		useImperativeHandle: ps,
		useInsertionEffect: us,
		useLayoutEffect: ds,
		useMemo: gs,
		useReducer: No,
		useRef: rs,
		useState: function() {
			return No(Mo);
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			return vs(Do(), so.memoizedState, e, t);
		},
		useTransition: function() {
			var e = No(Mo)[0], t = Do().memoizedState;
			return [typeof e == "boolean" ? e : ko(e), t];
		},
		useSyncExternalStore: Io,
		useId: Ts,
		useHostTransitionStatus: ws,
		useFormState: Qo,
		useActionState: Qo,
		useOptimistic: function(e, t) {
			return Uo(Do(), so, e, t);
		},
		useMemoCache: jo,
		useCacheRefresh: Es
	};
	Ls.useEffectEvent = ls;
	var Rs = {
		readContext: Xi,
		use: Ao,
		useCallback: hs,
		useContext: Xi,
		useEffect: ss,
		useImperativeHandle: ps,
		useInsertionEffect: us,
		useLayoutEffect: ds,
		useMemo: gs,
		useReducer: Fo,
		useRef: rs,
		useState: function() {
			return Fo(Mo);
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			var n = Do();
			return so === null ? _s(n, e, t) : vs(n, so.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Fo(Mo)[0], t = Do().memoizedState;
			return [typeof e == "boolean" ? e : ko(e), t];
		},
		useSyncExternalStore: Io,
		useId: Ts,
		useHostTransitionStatus: ws,
		useFormState: ts,
		useActionState: ts,
		useOptimistic: function(e, t) {
			var n = Do();
			return so === null ? (n.baseState = e, [e, n.queue.dispatch]) : Uo(n, so, e, t);
		},
		useMemoCache: jo,
		useCacheRefresh: Es
	};
	Rs.useEffectEvent = ls;
	function zs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : p({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Bs = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = _u(), i = La(r);
			i.payload = t, n != null && (i.callback = n), t = Ra(e, i, r), t !== null && (yu(t, e, r), za(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = _u(), i = La(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Ra(e, i, r), t !== null && (yu(t, e, r), za(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = _u(), r = La(n);
			r.tag = 2, t != null && (r.callback = t), t = Ra(e, r, n), t !== null && (yu(t, e, n), za(t, e, n));
		}
	};
	function Vs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !vr(n, r) || !vr(i, a) : !0;
	}
	function Hs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Bs.enqueueReplaceState(t, t.state, null);
	}
	function Us(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = p({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Ws(e) {
		Gr(e);
	}
	function Gs(e) {
		console.error(e);
	}
	function Ks(e) {
		Gr(e);
	}
	function qs(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Js(e, t, n) {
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
	function Ys(e, t, n) {
		return n = La(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			qs(e, t);
		}, n;
	}
	function Xs(e) {
		return e = La(e), e.tag = 3, e;
	}
	function Zs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Js(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Js(t, n, r), typeof i != "function" && (su === null ? su = /* @__PURE__ */ new Set([this]) : su.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Qs(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && qi(t, n, a, !0), n = Za.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return Qa === null ? ju() : n.alternate === null && Jl === 0 && (Jl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ya ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Xu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ya ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Xu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Xu(e, r, a), ju(), !1;
		}
		if (W) return t = Za.current, t === null ? (r !== Mi && (t = Error(i(423), { cause: r }), zi(pi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = pi(r, n), a = Ys(e.stateNode, r, a), Ba(e, a), Jl !== 4 && (Jl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Mi && (e = Error(i(422), { cause: r }), zi(pi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = pi(o, n), eu === null ? eu = [o] : eu.push(o), Jl !== 4 && (Jl = 2), t === null) return !0;
		r = pi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Ys(n.stateNode, r, e), Ba(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (su === null || !su.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Xs(a), Zs(a, e, n, r), Ba(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var $s = Error(i(461)), ec = !1;
	function tc(e, t, n, r) {
		t.child = e === null ? Na(t, null, n, r) : Ma(t, e.child, n, r);
	}
	function nc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Yi(t), r = yo(e, t, n, o, a, i), s = Co(), e !== null && !ec ? (wo(e, t, i), Ec(e, t, i)) : (W && s && Ti(t), t.flags |= 1, tc(e, t, r, i), t.child);
	}
	function rc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ii(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ic(e, t, a, r, i)) : (e = si(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Dc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? vr : n, n(o, r) && e.ref === t.ref) return Ec(e, t, i);
		}
		return t.flags |= 1, e = ai(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function ic(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (vr(a, r) && e.ref === t.ref) {
				if (ec = !1, t.pendingProps = r = a, Dc(e, i)) e.flags & 131072 && (ec = !0);
				else return t.lanes = e.lanes, Ec(e, t, i);
			}
		}
		return fc(e, t, n, r, i);
	}
	function ac(e, t, n, r) {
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
				return sc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ma(t, a === null ? null : a.cachePool), a === null ? Ya() : Ja(t, a), to(t);
			else return r = t.lanes = 536870912, sc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ma(t, null), Ya(), no(t)) : (ma(t, a.cachePool), Ja(t, a), no(t), t.memoizedState = null);
		return tc(e, t, i, n), t.child;
	}
	function oc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function sc(e, t, n, r, i) {
		var a = pa();
		return a = a === null ? null : {
			parent: na._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ma(t, null), Ya(), to(t), e !== null && qi(e, t, r, !0), t.childLanes = i, null;
	}
	function cc(e, t) {
		return t = xc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function lc(e, t, n) {
		return Ma(t, e.child, null, n), e = cc(t, t.pendingProps), e.flags |= 2, ro(t), t.memoizedState = null, e;
	}
	function uc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (W) {
				if (r.mode === "hidden") return e = cc(t, r), t.lanes = 536870912, oc(null, e);
				if (eo(t), (e = ki) ? (e = df(e, ji), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bi === null ? null : {
						id: xi,
						overflow: Si
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ui(e), n.return = t, t.child = n, Oi = t, ki = null)) : e = null, e === null) throw Ni(t);
				return t.lanes = 536870912, null;
			}
			return cc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (eo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = lc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (ec || qi(e, t, n, !1), a = (n & e.childLanes) !== 0, ec || a) {
				if (r = zl, r !== null && (s = Ye(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Qr(e, s), yu(r, e, s), $s;
				ju(), t = lc(e, t, n);
			} else e = o.treeContext, ki = hf(s.nextSibling), Oi = t, W = !0, Ai = null, ji = !1, e !== null && Di(t, e), t = cc(t, r), t.flags |= 4096;
			return t;
		}
		return e = ai(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function dc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function fc(e, t, n, r, i) {
		return Yi(t), n = yo(e, t, n, r, void 0, i), r = Co(), e !== null && !ec ? (wo(e, t, i), Ec(e, t, i)) : (W && r && Ti(t), t.flags |= 1, tc(e, t, n, i), t.child);
	}
	function pc(e, t, n, r, i, a) {
		return Yi(t), t.updateQueue = null, n = xo(t, r, n, i), bo(e), r = Co(), e !== null && !ec ? (wo(e, t, a), Ec(e, t, a)) : (W && r && Ti(t), t.flags |= 1, tc(e, t, n, a), t.child);
	}
	function mc(e, t, n, r, i) {
		if (Yi(t), t.stateNode === null) {
			var a = ti, o = n.contextType;
			typeof o == "object" && o && (a = Xi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Bs, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Fa(t), o = n.contextType, a.context = typeof o == "object" && o ? Xi(o) : ti, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (zs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Bs.enqueueReplaceState(a, a.state, null), Ua(t, r, a, i), Ha(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Us(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ti, typeof u == "object" && u && (o = Xi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Hs(t, a, r, o), Pa = !1;
			var f = t.memoizedState;
			a.state = f, Ua(t, r, a, i), Ha(), l = t.memoizedState, s || f !== l || Pa ? (typeof d == "function" && (zs(t, n, d, r), l = t.memoizedState), (c = Pa || Vs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ia(e, t), o = t.memoizedProps, u = Us(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ti, typeof l == "object" && l && (c = Xi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Hs(t, a, r, c), Pa = !1, f = t.memoizedState, a.state = f, Ua(t, r, a, i), Ha();
			var p = t.memoizedState;
			o !== d || f !== p || Pa || e !== null && e.dependencies !== null && Ji(e.dependencies) ? (typeof s == "function" && (zs(t, n, s, r), p = t.memoizedState), (u = Pa || Vs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ji(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, dc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ma(t, e.child, null, i), t.child = Ma(t, null, n, i)) : tc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Ec(e, t, i), e;
	}
	function hc(e, t, n, r) {
		return Li(), t.flags |= 256, tc(e, t, n, r), t.child;
	}
	var gc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function _c(e) {
		return {
			baseLanes: e,
			cachePool: ha()
		};
	}
	function vc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Ql), e;
	}
	function yc(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(io.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (W) {
				if (a ? $a(t) : no(t), (e = ki) ? (e = df(e, ji), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bi === null ? null : {
						id: xi,
						overflow: Si
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ui(e), n.return = t, t.child = n, Oi = t, ki = null)) : e = null, e === null) throw Ni(t);
				return pf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (no(t), a = t.mode, c = xc({
				mode: "hidden",
				children: c
			}, a), r = ci(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = _c(n), r.childLanes = vc(e, s, n), t.memoizedState = gc, oc(null, r)) : ($a(t), bc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? ($a(t), t.flags &= -257, t = Sc(e, t, n)) : t.memoizedState === null ? (no(t), c = r.fallback, a = t.mode, r = xc({
				mode: "visible",
				children: r.children
			}, a), c = ci(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Ma(t, e.child, null, n), r = t.child, r.memoizedState = _c(n), r.childLanes = vc(e, s, n), t.memoizedState = gc, t = oc(null, r)) : (no(t), t.child = e.child, t.flags |= 128, t = null);
			else if ($a(t), pf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, zi({
					value: r,
					source: null,
					stack: null
				}), t = Sc(e, t, n);
			} else if (ec || qi(e, t, n, !1), s = (n & e.childLanes) !== 0, ec || s) {
				if (s = zl, s !== null && (r = Ye(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, Qr(e, r), yu(s, e, r), $s;
				ff(c) || ju(), t = Sc(e, t, n);
			} else ff(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, ki = hf(c.nextSibling), Oi = t, W = !0, Ai = null, ji = !1, e !== null && Di(t, e), t = bc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (no(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ai(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ci(c, a, n, null), c.flags |= 2) : c = ai(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, oc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = _c(n) : (a = c.cachePool, a === null ? a = ha() : (l = na._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = vc(e, s, n), t.memoizedState = gc, oc(e.child, r)) : ($a(t), n = e.child, e = n.sibling, n = ai(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function bc(e, t) {
		return t = xc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function xc(e, t) {
		return e = ri(22, e, null, t), e.lanes = 0, e;
	}
	function Sc(e, t, n) {
		return Ma(t, e.child, null, n), e = bc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Cc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Gi(e.return, t, n);
	}
	function wc(e, t, n, r, i, a) {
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
	function Tc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = io.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, F(io, o), tc(e, t, r, n), r = W ? _i : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Cc(e, n, t);
			else if (e.tag === 19) Cc(e, n, t);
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
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && ao(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), wc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && ao(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				wc(t, !0, n, null, a, r);
				break;
			case "together":
				wc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Ec(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Yl |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (qi(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = ai(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ai(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Dc(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Ji(e)));
	}
	function Oc(e, t, n) {
		switch (t.tag) {
			case 3:
				fe(t, t.stateNode.containerInfo), Ui(t, na, e.memoizedState.cache), Li();
				break;
			case 27:
			case 5:
				me(t);
				break;
			case 4:
				fe(t, t.stateNode.containerInfo);
				break;
			case 10:
				Ui(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, eo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? ($a(t), e = Ec(e, t, n), e === null ? null : e.sibling) : yc(e, t, n) : ($a(t), t.flags |= 128, null);
				$a(t);
				break;
			case 19:
				var i = !!(e.flags & 128);
				if (r = (n & t.childLanes) !== 0, r ||= (qi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Tc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), F(io, io.current), r) break;
				return null;
			case 22: return t.lanes = 0, ac(e, t, n, t.pendingProps);
			case 24: Ui(t, na, e.memoizedState.cache);
		}
		return Ec(e, t, n);
	}
	function kc(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) ec = !0;
			else {
				if (!Dc(e, n) && !(t.flags & 128)) return ec = !1, Oc(e, t, n);
				ec = !!(e.flags & 131072);
			}
		} else ec = !1, W && t.flags & 1048576 && wi(t, _i, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Sa(t.elementType), t.type = e, typeof e == "function") ii(e) ? (r = Us(e, r), t.tag = 1, t = mc(null, t, e, r, n)) : (t.tag = 0, t = fc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === C) {
								t.tag = 11, t = nc(null, t, e, r, n);
								break a;
							}
							if (a === te) {
								t.tag = 14, t = rc(null, t, e, r, n);
								break a;
							}
						}
						throw t = A(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return fc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Us(r, t.pendingProps), mc(e, t, r, a, n);
			case 3:
				a: {
					if (fe(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Ia(e, t), Ua(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Ui(t, na, r), r !== o.cache && Ki(t, [na], n, !0), Ha(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = hc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = pi(Error(i(424)), t), zi(a), t = hc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (ki = hf(e.firstChild), Oi = t, W = !0, Ai = null, ji = !0, n = Na(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (Li(), r === a) {
							t = Ec(e, t, n);
							break a;
						}
						tc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return dc(e, t), e === null ? (n = Ff(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : W || (n = t.type, e = t.pendingProps, r = qd(ue.current).createElement(n), r[tt] = t, r[nt] = e, Vd(r, n, e), mt(r), t.stateNode = r) : t.memoizedState = Ff(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return me(t), e === null && W && (r = t.stateNode = yf(t.type, t.pendingProps, ue.current), Oi = t, ji = !0, a = ki, af(t.type) ? (gf = a, ki = hf(r.firstChild)) : ki = a), tc(e, t, t.pendingProps.children, n), dc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && W && ((a = r = ki) && (r = lf(r, t.type, t.pendingProps, ji), r === null ? a = !1 : (t.stateNode = r, Oi = t, ki = hf(r.firstChild), ji = !1, a = !0)), a || Ni(t)), me(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Xd(a, o) ? r = null : s !== null && Xd(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = yo(e, t, So, null, null, n), rp._currentValue = a), dc(e, t), tc(e, t, r, n), t.child;
			case 6: return e === null && W && ((e = n = ki) && (n = uf(n, t.pendingProps, ji), n === null ? e = !1 : (t.stateNode = n, Oi = t, ki = null, e = !0)), e || Ni(t)), null;
			case 13: return yc(e, t, n);
			case 4: return fe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ma(t, null, r, n) : tc(e, t, r, n), t.child;
			case 11: return nc(e, t, t.type, t.pendingProps, n);
			case 7: return tc(e, t, t.pendingProps, n), t.child;
			case 8: return tc(e, t, t.pendingProps.children, n), t.child;
			case 12: return tc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Ui(t, t.type, r.value), tc(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, Yi(t), a = Xi(a), r = r(a), t.flags |= 1, tc(e, t, r, n), t.child;
			case 14: return rc(e, t, t.type, t.pendingProps, n);
			case 15: return ic(e, t, t.type, t.pendingProps, n);
			case 19: return Tc(e, t, n);
			case 31: return uc(e, t, n);
			case 22: return ac(e, t, n, t.pendingProps);
			case 24: return Yi(t), r = Xi(na), e === null ? (a = pa(), a === null && (a = zl, o = ra(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Fa(t), Ui(t, na, a)) : ((e.lanes & n) !== 0 && (Ia(e, t), Ua(t, null, null, n), Ha()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Ui(t, na, r), r !== a.cache && Ki(t, [na], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Ui(t, na, r))), tc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Ac(e) {
		e.flags |= 4;
	}
	function jc(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Ou()) e.flags |= 8192;
				else throw Ca = ya, _a;
			}
		} else e.flags &= -16777217;
	}
	function Mc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Yf(t)) {
			if (Ou()) e.flags |= 8192;
			else throw Ca = ya, _a;
		}
	}
	function Nc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : U(), e.lanes |= t, $l |= t);
	}
	function Pc(e, t) {
		if (!W) switch (e.tailMode) {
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
	function Fc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Ic(e, t, n) {
		var r = t.pendingProps;
		switch (Ei(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Fc(t), null;
			case 1: return Fc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Wi(na), pe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ii(t) ? Ac(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ri())), Fc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Ac(t), o === null ? (Fc(t), jc(t, a, null, r, n)) : (Fc(t), Mc(t, o))) : o ? o === e.memoizedState ? (Fc(t), t.flags &= -16777217) : (Ac(t), Fc(t), Mc(t, o)) : (e = e.memoizedProps, e !== r && Ac(t), Fc(t), jc(t, a, e, r, n)), null;
			case 27:
				if (I(t), n = ue.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Fc(t), null;
					}
					e = ce.current, Ii(t) ? Pi(t, e) : (e = yf(a, r, n), t.stateNode = e, Ac(t));
				}
				return Fc(t), null;
			case 5:
				if (I(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Fc(t), null;
					}
					if (o = ce.current, Ii(t)) Pi(t, o);
					else {
						var s = qd(ue.current);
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
						o[tt] = t, o[nt] = r;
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
						r && Ac(t);
					}
				}
				return Fc(t), jc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ue.current, Ii(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Oi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[tt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Rd(e.nodeValue, n)), e || Ni(t, !0);
					} else e = qd(e).createTextNode(r), e[tt] = t, t.stateNode = e;
				}
				return Fc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ii(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[tt] = t;
						} else Li(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Fc(t), e = !1;
					} else n = Ri(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (ro(t), t) : (ro(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Fc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Ii(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[tt] = t;
						} else Li(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Fc(t), a = !1;
					} else a = Ri(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (ro(t), t) : (ro(t), null);
				}
				return ro(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Nc(t, t.updateQueue), Fc(t), null);
			case 4: return pe(), e === null && Od(t.stateNode.containerInfo), Fc(t), null;
			case 10: return Wi(t.type), Fc(t), null;
			case 19:
				if (se(io), r = t.memoizedState, r === null) return Fc(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) Pc(r, !1);
					else {
						if (Jl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = ao(e), o !== null) {
								for (t.flags |= 128, Pc(r, !1), e = o.updateQueue, t.updateQueue = e, Nc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) oi(n, e), n = n.sibling;
								return F(io, io.current & 1 | 2), W && Ci(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && we() > au && (t.flags |= 128, a = !0, Pc(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = ao(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Nc(t, e), Pc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !W) return Fc(t), null;
						} else 2 * we() - r.renderingStartTime > au && n !== 536870912 && (t.flags |= 128, a = !0, Pc(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Fc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = we(), e.sibling = null, n = io.current, F(io, a ? n & 1 | 2 : n & 1), W && Ci(t, r.treeForkCount), e);
			case 22:
			case 23: return ro(t), Xa(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Fc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fc(t), n = t.updateQueue, n !== null && Nc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && se(fa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Wi(na), Fc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Lc(e, t) {
		switch (Ei(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Wi(na), pe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return I(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (ro(t), t.alternate === null) throw Error(i(340));
					Li();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (ro(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Li();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return se(io), null;
			case 4: return pe(), null;
			case 10: return Wi(t.type), null;
			case 22:
			case 23: return ro(t), Xa(), e !== null && se(fa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Wi(na), null;
			case 25: return null;
			default: return null;
		}
	}
	function Rc(e, t) {
		switch (Ei(t), t.tag) {
			case 3:
				Wi(na), pe();
				break;
			case 26:
			case 27:
			case 5:
				I(t);
				break;
			case 4:
				pe();
				break;
			case 31:
				t.memoizedState !== null && ro(t);
				break;
			case 13:
				ro(t);
				break;
			case 19:
				se(io);
				break;
			case 10:
				Wi(t.type);
				break;
			case 22:
			case 23:
				ro(t), Xa(), e !== null && se(fa);
				break;
			case 24: Wi(na);
		}
	}
	function zc(e, t) {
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
			Yu(t, t.return, e);
		}
	}
	function Bc(e, t, n) {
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
								Yu(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Yu(t, t.return, e);
		}
	}
	function Vc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Ga(t, n);
			} catch (t) {
				Yu(e, e.return, t);
			}
		}
	}
	function Hc(e, t, n) {
		n.props = Us(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Yu(e, t, n);
		}
	}
	function Uc(e, t) {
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
			Yu(e, t, n);
		}
	}
	function Wc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Yu(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Yu(e, t, n);
			}
			else n.current = null;
		}
	}
	function Gc(e) {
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
			Yu(e, e.return, t);
		}
	}
	function Kc(e, t, n) {
		try {
			var r = e.stateNode;
			Hd(r, e.type, n, t), r[nt] = t;
		} catch (t) {
			Yu(e, e.return, t);
		}
	}
	function qc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && af(e.type) || e.tag === 4;
	}
	function Jc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || qc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && af(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Yc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Jt));
		else if (r !== 4 && (r === 27 && af(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Yc(e, t, n), e = e.sibling; e !== null;) Yc(e, t, n), e = e.sibling;
	}
	function Xc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && af(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Xc(e, t, n), e = e.sibling; e !== null;) Xc(e, t, n), e = e.sibling;
	}
	function Zc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Vd(t, r, n), t[tt] = e, t[nt] = n;
		} catch (t) {
			Yu(e, e.return, t);
		}
	}
	var Qc = !1, $c = !1, el = !1, tl = typeof WeakSet == "function" ? WeakSet : Set, nl = null;
	function rl(e, t) {
		if (e = e.containerInfo, Gd = fp, e = Sr(e), Cr(e)) {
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
		}, fp = !1, nl = t; nl !== null;) if (t = nl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, nl = e;
		else for (; nl !== null;) {
			switch (t = nl, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Us(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Yu(n, n.return, e);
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
				e.return = t.return, nl = e;
				break;
			}
			nl = t.return;
		}
	}
	function il(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				yl(e, n), r & 4 && zc(5, n);
				break;
			case 1:
				if (yl(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Yu(n, n.return, e);
					}
					else {
						var i = Us(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Yu(n, n.return, e);
						}
					}
				}
				r & 64 && Vc(n), r & 512 && Uc(n, n.return);
				break;
			case 3:
				if (yl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Ga(e, t);
					} catch (e) {
						Yu(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Zc(n);
			case 26:
			case 5:
				yl(e, n), t === null && r & 4 && Gc(n), r & 512 && Uc(n, n.return);
				break;
			case 12:
				yl(e, n);
				break;
			case 31:
				yl(e, n), r & 4 && ul(e, n);
				break;
			case 13:
				yl(e, n), r & 4 && dl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = $u.bind(null, n), mf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Qc, !r) {
					t = t !== null && t.memoizedState !== null || $c, i = Qc;
					var a = $c;
					Qc = r, ($c = t) && !a ? xl(e, n, !!(n.subtreeFlags & 8772)) : yl(e, n), Qc = i, $c = a;
				}
				break;
			case 30: break;
			default: yl(e, n);
		}
	}
	function al(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, al(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && lt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var ol = null, sl = !1;
	function cl(e, t, n) {
		for (n = n.child; n !== null;) ll(e, t, n), n = n.sibling;
	}
	function ll(e, t, n) {
		if (Ne && typeof Ne.onCommitFiberUnmount == "function") try {
			Ne.onCommitFiberUnmount(B, n);
		} catch {}
		switch (n.tag) {
			case 26:
				$c || Wc(n, t), cl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				$c || Wc(n, t);
				var r = ol, i = sl;
				af(n.type) && (ol = n.stateNode, sl = !1), cl(e, t, n), bf(n.stateNode), ol = r, sl = i;
				break;
			case 5: $c || Wc(n, t);
			case 6:
				if (r = ol, i = sl, ol = null, cl(e, t, n), ol = r, sl = i, ol !== null) {
					if (sl) try {
						(ol.nodeType === 9 ? ol.body : ol.nodeName === "HTML" ? ol.ownerDocument.body : ol).removeChild(n.stateNode);
					} catch (e) {
						Yu(n, t, e);
					}
					else try {
						ol.removeChild(n.stateNode);
					} catch (e) {
						Yu(n, t, e);
					}
				}
				break;
			case 18:
				ol !== null && (sl ? (e = ol, of(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Rp(e)) : of(ol, n.stateNode));
				break;
			case 4:
				r = ol, i = sl, ol = n.stateNode.containerInfo, sl = !0, cl(e, t, n), ol = r, sl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Bc(2, n, t), $c || Bc(4, n, t), cl(e, t, n);
				break;
			case 1:
				$c || (Wc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Hc(n, t, r)), cl(e, t, n);
				break;
			case 21:
				cl(e, t, n);
				break;
			case 22:
				$c = (r = $c) || n.memoizedState !== null, cl(e, t, n), $c = r;
				break;
			default: cl(e, t, n);
		}
	}
	function ul(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Rp(e);
			} catch (e) {
				Yu(t, t.return, e);
			}
		}
	}
	function dl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Rp(e);
		} catch (e) {
			Yu(t, t.return, e);
		}
	}
	function fl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new tl()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tl()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function pl(e, t) {
		var n = fl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = ed.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ml(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (af(c.type)) {
							ol = c.stateNode, sl = !1;
							break a;
						}
						break;
					case 5:
						ol = c.stateNode, sl = !1;
						break a;
					case 3:
					case 4:
						ol = c.stateNode.containerInfo, sl = !0;
						break a;
				}
				c = c.return;
			}
			if (ol === null) throw Error(i(160));
			ll(o, s, a), ol = null, sl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) gl(t, e), t = t.sibling;
	}
	var hl = null;
	function gl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				ml(t, e), _l(e), r & 4 && (Bc(3, e, e.return), zc(3, e), Bc(5, e, e.return));
				break;
			case 1:
				ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), r & 64 && Qc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = hl;
				if (ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								a: {
									r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
									b: switch (r) {
										case "title":
											o = a.getElementsByTagName("title")[0], (!o || o[ct] || o[tt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Vd(o, r, n), o[tt] = e, mt(o), r = o;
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
									o[tt] = e, mt(o), r = o;
								}
								e.stateNode = r;
							} else qf(a, e.type, e.stateNode);
						} else e.stateNode = Vf(a, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && Kc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? qf(a, e.type, e.stateNode) : Vf(a, r, e.memoizedProps));
				}
				break;
			case 27:
				ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), n !== null && r & 4 && Kc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						Bt(a, "");
					} catch (t) {
						Yu(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Kc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (el = !0);
				break;
			case 6:
				if (ml(t, e), _l(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Yu(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Gf = null, a = hl, hl = q(t.containerInfo), ml(t, e), hl = a, _l(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Rp(t.containerInfo);
				} catch (t) {
					Yu(e, e.return, t);
				}
				el && (el = !1, vl(e));
				break;
			case 4:
				r = hl, hl = q(e.stateNode.containerInfo), ml(t, e), _l(e), hl = r;
				break;
			case 12:
				ml(t, e), _l(e);
				break;
			case 31:
				ml(t, e), _l(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 13:
				ml(t, e), _l(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (ru = we()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Qc, d = $c;
				if (Qc = u || a, $c = d || l, ml(t, e), $c = d, Qc = u, _l(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || Qc || $c || bl(e)), n = null, t = e;;) {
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
								Yu(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								Yu(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? sf(m, !0) : sf(l.stateNode, !1);
							} catch (e) {
								Yu(l, l.return, e);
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
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, pl(e, n))));
				break;
			case 19:
				ml(t, e), _l(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: ml(t, e), _l(e);
		}
	}
	function _l(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (qc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						Xc(e, Jc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Bt(o, ""), n.flags &= -33), Xc(e, Jc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Yc(e, Jc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Yu(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function vl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			vl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function yl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) il(e, t.alternate, t), t = t.sibling;
	}
	function bl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Bc(4, t, t.return), bl(t);
					break;
				case 1:
					Wc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Hc(t, t.return, n), bl(t);
					break;
				case 27: bf(t.stateNode);
				case 26:
				case 5:
					Wc(t, t.return), bl(t);
					break;
				case 22:
					t.memoizedState === null && bl(t);
					break;
				case 30:
					bl(t);
					break;
				default: bl(t);
			}
			e = e.sibling;
		}
	}
	function xl(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					xl(i, a, n), zc(4, a);
					break;
				case 1:
					if (xl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Yu(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Wa(c[i], s);
						} catch (e) {
							Yu(r, r.return, e);
						}
					}
					n && o & 64 && Vc(a), Uc(a, a.return);
					break;
				case 27: Zc(a);
				case 26:
				case 5:
					xl(i, a, n), n && r === null && o & 4 && Gc(a), Uc(a, a.return);
					break;
				case 12:
					xl(i, a, n);
					break;
				case 31:
					xl(i, a, n), n && o & 4 && ul(i, a);
					break;
				case 13:
					xl(i, a, n), n && o & 4 && dl(i, a);
					break;
				case 22:
					a.memoizedState === null && xl(i, a, n), Uc(a, a.return);
					break;
				case 30: break;
				default: xl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Sl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ia(n));
	}
	function Cl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ia(e));
	}
	function wl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Tl(e, t, n, r), t = t.sibling;
	}
	function Tl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				wl(e, t, n, r), i & 2048 && zc(9, t);
				break;
			case 1:
				wl(e, t, n, r);
				break;
			case 3:
				wl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ia(e)));
				break;
			case 12:
				if (i & 2048) {
					wl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Yu(t, t.return, e);
					}
				} else wl(e, t, n, r);
				break;
			case 31:
				wl(e, t, n, r);
				break;
			case 13:
				wl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? wl(e, t, n, r) : (a._visibility |= 2, El(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? wl(e, t, n, r) : Dl(e, t), i & 2048 && Sl(o, t);
				break;
			case 24:
				wl(e, t, n, r), i & 2048 && Cl(t.alternate, t);
				break;
			default: wl(e, t, n, r);
		}
	}
	function El(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					El(a, o, s, c, i), zc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, El(a, o, s, c, i)) : u._visibility & 2 ? El(a, o, s, c, i) : Dl(a, o), i && l & 2048 && Sl(o.alternate, o);
					break;
				case 24:
					El(a, o, s, c, i), i && l & 2048 && Cl(o.alternate, o);
					break;
				default: El(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Dl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Dl(n, r), i & 2048 && Sl(r.alternate, r);
					break;
				case 24:
					Dl(n, r), i & 2048 && Cl(r.alternate, r);
					break;
				default: Dl(n, r);
			}
			t = t.sibling;
		}
	}
	var Ol = 8192;
	function kl(e, t, n) {
		if (e.subtreeFlags & Ol) for (e = e.child; e !== null;) Al(e, t, n), e = e.sibling;
	}
	function Al(e, t, n) {
		switch (e.tag) {
			case 26:
				kl(e, t, n), e.flags & Ol && e.memoizedState !== null && Xf(n, hl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				kl(e, t, n);
				break;
			case 3:
			case 4:
				var r = hl;
				hl = q(e.stateNode.containerInfo), kl(e, t, n), hl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ol, Ol = 16777216, kl(e, t, n), Ol = r) : kl(e, t, n));
				break;
			default: kl(e, t, n);
		}
	}
	function jl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ml(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nl = r, Fl(r, e);
			}
			jl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Nl(e), e = e.sibling;
	}
	function Nl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ml(e), e.flags & 2048 && Bc(9, e, e.return);
				break;
			case 3:
				Ml(e);
				break;
			case 12:
				Ml(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Pl(e)) : Ml(e);
				break;
			default: Ml(e);
		}
	}
	function Pl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nl = r, Fl(r, e);
			}
			jl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Bc(8, t, t.return), Pl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Pl(t));
					break;
				default: Pl(t);
			}
			e = e.sibling;
		}
	}
	function Fl(e, t) {
		for (; nl !== null;) {
			var n = nl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Bc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ia(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, nl = r;
			else a: for (n = e; nl !== null;) {
				r = nl;
				var i = r.sibling, a = r.return;
				if (al(r), r === n) {
					nl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, nl = i;
					break a;
				}
				nl = a;
			}
		}
	}
	var Il = {
		getCacheForType: function(e) {
			var t = Xi(na), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Xi(na).controller.signal;
		}
	}, Ll = typeof WeakMap == "function" ? WeakMap : Map, Rl = 0, zl = null, Bl = null, Vl = 0, Hl = 0, Ul = null, Wl = !1, Gl = !1, Kl = !1, ql = 0, Jl = 0, Yl = 0, Xl = 0, Zl = 0, Ql = 0, $l = 0, eu = null, tu = null, nu = !1, ru = 0, iu = 0, au = Infinity, ou = null, su = null, cu = 0, lu = null, uu = null, du = 0, fu = 0, pu = null, mu = null, hu = 0, gu = null;
	function _u() {
		return Rl & 2 && Vl !== 0 ? Vl & -Vl : j.T === null ? Qe() : gd();
	}
	function vu() {
		if (Ql === 0) {
			if (!(Vl & 536870912) || W) {
				var e = V;
				V <<= 1, !(V & 3932160) && (V = 262144), Ql = e;
			} else Ql = 536870912;
		}
		return e = Za.current, e !== null && (e.flags |= 32), Ql;
	}
	function yu(e, t, n) {
		(e === zl && (Hl === 2 || Hl === 9) || e.cancelPendingCommit !== null) && (Eu(e, 0), Cu(e, Vl, Ql, !1)), Ge(e, n), Rl & 2 && e === zl || (e === zl && (!(Rl & 2) && (Xl |= n), Jl === 4 && Cu(e, Vl, Ql, !1)), cd(e));
	}
	function bu(e, t, n) {
		if (Rl & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || He(e, t), a = r ? Pu(e, t) : Mu(e, t, !0), o = r;
		do {
			if (a === 0) {
				Gl && !r && Cu(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Su(n)) a = Mu(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = eu;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Eu(c, s).flags |= 256), s = Mu(c, s, !1), s !== 2) {
								if (Kl && !l) {
									c.errorRecoveryDisabledLanes |= o, Xl |= o, a = 4;
									break a;
								}
								o = tu, tu = a, o !== null && (tu === null ? tu = o : tu.push.apply(tu, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Eu(e, 0), Cu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							Cu(r, t, Ql, !Wl);
							break a;
						case 2:
							tu = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = ru + 300 - we(), 10 < a)) {
						if (Cu(r, t, Ql, !Wl), H(r, 0, !0) !== 0) break a;
						du = t, r.timeoutHandle = $d(xu.bind(null, r, n, tu, ou, nu, t, Ql, Xl, $l, Wl, o, "Throttled", -0, 0), a);
						break a;
					}
					xu(r, n, tu, ou, nu, t, Ql, Xl, $l, Wl, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		cd(e);
	}
	function xu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Jt
			}, Al(t, a, d);
			var m = (a & 62914560) === a ? ru - we() : (a & 4194048) === a ? iu - we() : 0;
			if (m = Qf(d, m), m !== null) {
				du = a, e.cancelPendingCommit = m(Vu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), Cu(e, a, o, !l);
				return;
			}
		}
		Vu(e, t, a, n, r, i, o, s, c);
	}
	function Su(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!_r(a(), i)) return !1;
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
	function Cu(e, t, n, r) {
		t &= ~Zl, t &= ~Xl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Fe(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && qe(e, n, t);
	}
	function wu() {
		return Rl & 6 ? !0 : (ld(0, !1), !1);
	}
	function Tu() {
		if (Bl !== null) {
			if (Hl === 0) var e = Bl.return;
			else e = Bl, Hi = Vi = null, To(e), Ea = null, Da = 0, e = Bl;
			for (; e !== null;) Rc(e.alternate, e), e = e.return;
			Bl = null;
		}
	}
	function Eu(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, ef(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), du = 0, Tu(), zl = e, Bl = n = ai(e.current, null), Vl = t, Hl = 0, Ul = null, Wl = !1, Gl = He(e, t), Kl = !1, $l = Ql = Zl = Xl = Yl = Jl = 0, tu = eu = null, nu = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Fe(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return ql = t, Yr(), n;
	}
	function Du(e, t) {
		K = null, j.H = Fs, t === ga || t === va ? (t = wa(), Hl = 3) : t === _a ? (t = wa(), Hl = 4) : Hl = t === $s ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Ul = t, Bl === null && (Jl = 1, qs(e, pi(t, e.current)));
	}
	function Ou() {
		var e = Za.current;
		return e === null ? !0 : (Vl & 4194048) === Vl ? Qa === null : (Vl & 62914560) === Vl || Vl & 536870912 ? e === Qa : !1;
	}
	function ku() {
		var e = j.H;
		return j.H = Fs, e === null ? Fs : e;
	}
	function Au() {
		var e = j.A;
		return j.A = Il, e;
	}
	function ju() {
		Jl = 4, Wl || (Vl & 4194048) !== Vl && Za.current !== null || (Gl = !0), !(Yl & 134217727) && !(Xl & 134217727) || zl === null || Cu(zl, Vl, Ql, !1);
	}
	function Mu(e, t, n) {
		var r = Rl;
		Rl |= 2;
		var i = ku(), a = Au();
		(zl !== e || Vl !== t) && (ou = null, Eu(e, t)), t = !1;
		var o = Jl;
		a: do
			try {
				if (Hl !== 0 && Bl !== null) {
					var s = Bl, c = Ul;
					switch (Hl) {
						case 8:
							Tu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Za.current === null && (t = !0);
							var l = Hl;
							if (Hl = 0, Ul = null, Ru(e, s, c, l), n && Gl) {
								o = 0;
								break a;
							}
							break;
						default: l = Hl, Hl = 0, Ul = null, Ru(e, s, c, l);
					}
				}
				Nu(), o = Jl;
				break;
			} catch (t) {
				Du(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Hi = Vi = null, Rl = r, j.H = i, j.A = a, Bl === null && (zl = null, Vl = 0, Yr()), o;
	}
	function Nu() {
		for (; Bl !== null;) Iu(Bl);
	}
	function Pu(e, t) {
		var n = Rl;
		Rl |= 2;
		var r = ku(), a = Au();
		zl !== e || Vl !== t ? (ou = null, au = we() + 500, Eu(e, t)) : Gl = He(e, t);
		a: do
			try {
				if (Hl !== 0 && Bl !== null) {
					t = Bl;
					var o = Ul;
					b: switch (Hl) {
						case 1:
							Hl = 0, Ul = null, Ru(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (ba(o)) {
								Hl = 0, Ul = null, Lu(t);
								break;
							}
							t = function() {
								Hl !== 2 && Hl !== 9 || zl !== e || (Hl = 7), cd(e);
							}, o.then(t, t);
							break a;
						case 3:
							Hl = 7;
							break a;
						case 4:
							Hl = 5;
							break a;
						case 7:
							ba(o) ? (Hl = 0, Ul = null, Lu(t)) : (Hl = 0, Ul = null, Ru(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Bl.tag) {
								case 26: s = Bl.memoizedState;
								case 5:
								case 27:
									var c = Bl;
									if (s ? Yf(s) : c.stateNode.complete) {
										Hl = 0, Ul = null;
										var l = c.sibling;
										if (l !== null) Bl = l;
										else {
											var u = c.return;
											u === null ? Bl = null : (Bl = u, zu(u));
										}
										break b;
									}
							}
							Hl = 0, Ul = null, Ru(e, t, o, 5);
							break;
						case 6:
							Hl = 0, Ul = null, Ru(e, t, o, 6);
							break;
						case 8:
							Tu(), Jl = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Fu();
				break;
			} catch (t) {
				Du(e, t);
			}
		while (1);
		return Hi = Vi = null, j.H = r, j.A = a, Rl = n, Bl === null ? (zl = null, Vl = 0, Yr(), Jl) : 0;
	}
	function Fu() {
		for (; Bl !== null && !Se();) Iu(Bl);
	}
	function Iu(e) {
		var t = kc(e.alternate, e, ql);
		e.memoizedProps = e.pendingProps, t === null ? zu(e) : Bl = t;
	}
	function Lu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = pc(n, t, t.pendingProps, t.type, void 0, Vl);
				break;
			case 11:
				t = pc(n, t, t.pendingProps, t.type.render, t.ref, Vl);
				break;
			case 5: To(t);
			default: Rc(n, t), t = Bl = oi(t, ql), t = kc(n, t, ql);
		}
		e.memoizedProps = e.pendingProps, t === null ? zu(e) : Bl = t;
	}
	function Ru(e, t, n, r) {
		Hi = Vi = null, To(t), Ea = null, Da = 0;
		var i = t.return;
		try {
			if (Qs(e, i, t, n, Vl)) {
				Jl = 1, qs(e, pi(n, e.current)), Bl = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Bl = i, t;
			Jl = 1, qs(e, pi(n, e.current)), Bl = null;
			return;
		}
		t.flags & 32768 ? (W || r === 1 ? e = !0 : Gl || Vl & 536870912 ? e = !1 : (Wl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Za.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Bu(t, e)) : zu(t);
	}
	function zu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Bu(t, Wl);
				return;
			}
			e = t.return;
			var n = Ic(t.alternate, t, ql);
			if (n !== null) {
				Bl = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Bl = t;
				return;
			}
			Bl = t = e;
		} while (t !== null);
		Jl === 0 && (Jl = 5);
	}
	function Bu(e, t) {
		do {
			var n = Lc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Bl = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Bl = e;
				return;
			}
			Bl = e = n;
		} while (e !== null);
		Jl = 6, Bl = null;
	}
	function Vu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Ku();
		while (cu !== 0);
		if (Rl & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= Jr, Ke(e, n, o, s, c, l), e === zl && (Bl = zl = null, Vl = 0), uu = t, lu = e, du = n, fu = o, pu = a, mu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, td(Oe, function() {
				return qu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = j.T, j.T = null, a = M.p, M.p = 2, s = Rl, Rl |= 4;
				try {
					rl(e, t, n);
				} finally {
					Rl = s, M.p = a, j.T = r;
				}
			}
			cu = 1, Hu(), Uu(), Wu();
		}
	}
	function Hu() {
		if (cu === 1) {
			cu = 0;
			var e = lu, t = uu, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = Rl;
				Rl |= 4;
				try {
					gl(t, e);
					var a = Kd, o = Sr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && xr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Cr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = br(s, h), v = br(s, g);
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
					Rl = i, M.p = r, j.T = n;
				}
			}
			e.current = t, cu = 2;
		}
	}
	function Uu() {
		if (cu === 2) {
			cu = 0;
			var e = lu, t = uu, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = Rl;
				Rl |= 4;
				try {
					il(e, t.alternate, t);
				} finally {
					Rl = i, M.p = r, j.T = n;
				}
			}
			cu = 3;
		}
	}
	function Wu() {
		if (cu === 4 || cu === 3) {
			cu = 0, Ce();
			var e = lu, t = uu, n = du, r = mu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? cu = 5 : (cu = 0, uu = lu = null, Gu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (su = null), Ze(n), t = t.stateNode, Ne && typeof Ne.onCommitFiberRoot == "function") try {
				Ne.onCommitFiberRoot(B, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = j.T, i = M.p, M.p = 2, j.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					j.T = t, M.p = i;
				}
			}
			du & 3 && Ku(), cd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === gu ? hu++ : (hu = 0, gu = e) : hu = 0, ld(0, !1);
		}
	}
	function Gu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ia(t)));
	}
	function Ku() {
		return Hu(), Uu(), Wu(), qu();
	}
	function qu() {
		if (cu !== 5) return !1;
		var e = lu, t = fu;
		fu = 0;
		var n = Ze(du), r = j.T, a = M.p;
		try {
			M.p = 32 > n ? 32 : n, j.T = null, n = pu, pu = null;
			var o = lu, s = du;
			if (cu = 0, uu = lu = null, du = 0, Rl & 6) throw Error(i(331));
			var c = Rl;
			if (Rl |= 4, Nl(o.current), Tl(o, o.current, s, n), Rl = c, ld(0, !1), Ne && typeof Ne.onPostCommitFiberRoot == "function") try {
				Ne.onPostCommitFiberRoot(B, o);
			} catch {}
			return !0;
		} finally {
			M.p = a, j.T = r, Gu(e, t);
		}
	}
	function Ju(e, t, n) {
		t = pi(n, t), t = Ys(e.stateNode, t, 2), e = Ra(e, t, 2), e !== null && (Ge(e, 2), cd(e));
	}
	function Yu(e, t, n) {
		if (e.tag === 3) Ju(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Ju(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (su === null || !su.has(r))) {
					e = pi(n, e), n = Xs(2), r = Ra(t, n, 2), r !== null && (Zs(n, r, t, e), Ge(r, 2), cd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Xu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ll();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Kl = !0, i.add(n), e = Zu.bind(null, e, t, n), t.then(e, e));
	}
	function Zu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, zl === e && (Vl & n) === n && (Jl === 4 || Jl === 3 && (Vl & 62914560) === Vl && 300 > we() - ru ? !(Rl & 2) && Eu(e, 0) : Zl |= n, $l === Vl && ($l = 0)), cd(e);
	}
	function Qu(e, t) {
		t === 0 && (t = U()), e = Qr(e, t), e !== null && (Ge(e, t), cd(e));
	}
	function $u(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Qu(e, n);
	}
	function ed(e, t) {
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
		r !== null && r.delete(t), Qu(e, n);
	}
	function td(e, t) {
		return z(e, t);
	}
	var nd = null, rd = null, id = !1, ad = !1, od = !1, sd = 0;
	function cd(e) {
		e !== rd && e.next === null && (rd === null ? nd = rd = e : rd = rd.next = e), ad = !0, id || (id = !0, hd());
	}
	function ld(e, t) {
		if (!od && ad) {
			od = !0;
			do
				for (var n = !1, r = nd; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Fe(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, md(r, a));
						} else a = Vl, a = H(r, r === zl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || He(r, a) || (n = !0, md(r, a));
					}
					r = r.next;
				}
			while (n);
			od = !1;
		}
	}
	function ud() {
		dd();
	}
	function dd() {
		ad = id = !1;
		var e = 0;
		sd !== 0 && Qd() && (e = sd);
		for (var t = we(), n = null, r = nd; r !== null;) {
			var i = r.next, a = fd(r, t);
			a === 0 ? (r.next = null, n === null ? nd = i : n.next = i, i === null && (rd = n)) : (n = r, (e !== 0 || a & 3) && (ad = !0)), r = i;
		}
		cu !== 0 && cu !== 5 || ld(e, !1), sd !== 0 && (sd = 0);
	}
	function fd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Fe(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ue(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = zl, n = Vl, n = H(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Hl === 2 || Hl === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && xe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || He(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && xe(r), Ze(n)) {
				case 2:
				case 8:
					n = De;
					break;
				case 32:
					n = Oe;
					break;
				case 268435456:
					n = Ae;
					break;
				default: n = Oe;
			}
			return r = pd.bind(null, e), n = z(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && xe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function pd(e, t) {
		if (cu !== 0 && cu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Ku() && e.callbackNode !== n) return null;
		var r = Vl;
		return r = H(e, e === zl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (bu(e, r, t), fd(e, we()), e.callbackNode != null && e.callbackNode === n ? pd.bind(null, e) : null);
	}
	function md(e, t) {
		if (Ku()) return null;
		bu(e, t, !0);
	}
	function hd() {
		nf(function() {
			Rl & 6 ? z(Ee, ud) : dd();
		});
	}
	function gd() {
		if (sd === 0) {
			var e = G;
			e === 0 && (e = ze, ze <<= 1, !(ze & 261888) && (ze = 256)), sd = e;
		}
		return sd;
	}
	function _d(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : qt("" + e);
	}
	function vd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function yd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = _d((i[nt] || null).action), o = r.submitter;
			o && (t = (t = o[nt] || null) ? _d(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new gn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (sd !== 0) {
								var e = o ? vd(i, o) : new FormData(i);
								xs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? vd(i, o) : new FormData(i), xs(n, {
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
	for (var bd = 0; bd < Ur.length; bd++) {
		var xd = Ur[bd];
		Wr(xd.toLowerCase(), "on" + (xd[0].toUpperCase() + xd.slice(1)));
	}
	Wr(Fr, "onAnimationEnd"), Wr(Ir, "onAnimationIteration"), Wr(Lr, "onAnimationStart"), Wr("dblclick", "onDoubleClick"), Wr("focusin", "onFocus"), Wr("focusout", "onBlur"), Wr(Rr, "onTransitionRun"), Wr(zr, "onTransitionStart"), Wr(Br, "onTransitionCancel"), Wr(Vr, "onTransitionEnd"), vt("onMouseEnter", ["mouseout", "mouseover"]), vt("onMouseLeave", ["mouseout", "mouseover"]), vt("onPointerEnter", ["pointerout", "pointerover"]), vt("onPointerLeave", ["pointerout", "pointerover"]), _t("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), _t("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), _t("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), _t("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), _t("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), _t("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Sd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Cd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Sd));
	function wd(e, t) {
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
						Gr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Gr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Td(e, t) {
		var n = t[it];
		n === void 0 && (n = t[it] = /* @__PURE__ */ new Set());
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
			e[Dd] = !0, ht.forEach(function(t) {
				t !== "selectionchange" && (Cd.has(t) || Ed(t, !1, e), Ed(t, !0, e));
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
		n = i.bind(null, t, n, e), i = void 0, !an || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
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
					if (s = ut(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		tn(function() {
			var r = a, i = Xt(n), s = [];
			a: {
				var c = Hr.get(e);
				if (c !== void 0) {
					var l = gn, u = e;
					switch (e) {
						case "keypress": if (dn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Pn;
							break;
						case "focusin":
							u = "focus", l = Tn;
							break;
						case "focusout":
							u = "blur", l = Tn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Tn;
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
							l = Cn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = wn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = In;
							break;
						case Fr:
						case Ir:
						case Lr:
							l = En;
							break;
						case Vr:
							l = Ln;
							break;
						case "scroll":
						case "scrollend":
							l = vn;
							break;
						case "wheel":
							l = Rn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Dn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Fn;
							break;
						case "toggle":
						case "beforetoggle": l = zn;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = nn(m, p), g != null && d.push(jd(m, g, h))), f) break;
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
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Yt && (u = n.relatedTarget || n.fromElement) && (ut(u) || u[rt])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? ut(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = Cn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Fn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : ft(l), h = u == null ? c : ft(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, ut(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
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
					if (c = r ? ft(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = ar;
					else if ($n(c)) {
						if (or) v = hr;
						else {
							v = pr;
							var y = fr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Wt(r.elementType) && (v = ar) : v = mr;
					if (v &&= v(e, r)) {
						er(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && It(c, "number", c.value);
				}
				switch (y = r ? ft(r) : window, e) {
					case "focusin":
						($n(y) || y.contentEditable === "true") && (Tr = y, Er = r, Dr = null);
						break;
					case "focusout":
						Dr = Er = Tr = null;
						break;
					case "mousedown":
						Or = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Or = !1, kr(s, n, i);
						break;
					case "selectionchange": if (wr) break;
					case "keydown":
					case "keyup": kr(s, n, i);
				}
				var b;
				if (Vn) b: {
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
				else Yn ? qn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Wn && n.locale !== "ko" && (Yn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Yn && (b = un()) : (sn = i, cn = "value" in sn ? sn.value : sn.textContent, Yn = !0)), y = Md(r, x), 0 < y.length && (x = new On(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Jn(n), b !== null && (x.data = b)))), (b = Un ? Xn(e, n) : Zn(e, n)) && (x = Md(r, "onBeforeInput"), 0 < x.length && (y = new On("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), yd(s, e, r, n, i);
			}
			wd(s, t);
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
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = nn(e, n), i != null && r.unshift(jd(e, i, a)), i = nn(e, t), i != null && r.push(jd(e, i, a))), e.tag === 3) return r;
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
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = nn(n, a), l != null && o.unshift(jd(n, l, c))) : i || (l = nn(n, a), l != null && o.push(jd(n, l, c)))), n = n.return;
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
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Bt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Bt(e, "" + r);
				break;
			case "className":
				wt(e, "class", r);
				break;
			case "tabIndex":
				wt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				wt(e, n, r);
				break;
			case "style":
				Ut(e, r, o);
				break;
			case "data": if (t !== "object") {
				wt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = qt("" + r), e.setAttribute(n, r);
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
				r = qt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Jt);
				break;
			case "onScroll":
				r != null && Td("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Td("scrollend", e);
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
				n = qt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				Td("beforetoggle", e), Td("toggle", e), Ct(e, "popover", r);
				break;
			case "xlinkActuate":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Ct(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Gt.get(n) || n, Ct(e, n, r));
		}
	}
	function Bd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Ut(e, r, o);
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
				typeof r == "string" ? Bt(e, r) : (typeof r == "number" || typeof r == "bigint") && Bt(e, "" + r);
				break;
			case "onScroll":
				r != null && Td("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Td("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Jt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!gt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[nt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ct(e, n, r);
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
				Td("error", e), Td("load", e);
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
				Td("invalid", e);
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
				Ft(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Td("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: zd(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Lt(e, !!r, n, !0) : Lt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Td("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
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
				zt(e, r, a, o);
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
				Td("beforetoggle", e), Td("toggle", e), Td("cancel", e), Td("close", e);
				break;
			case "iframe":
			case "object":
				Td("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Sd.length; r++) Td(Sd[r], e);
				break;
			case "image":
				Td("error", e), Td("load", e);
				break;
			case "details":
				Td("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Td("error", e), Td("load", e);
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
			default: if (Wt(t)) {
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
				Pt(e, s, c, l, u, d, o, a);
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
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Lt(e, !!n, n ? [] : "", !1) : Lt(e, !!n, t, !0)) : Lt(e, !!n, p, !1);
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
				Rt(e, p, m);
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
			default: if (Wt(t)) {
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
						a[ct] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
					cf(n), lt(n);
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
			} else if (!e[ct]) switch (t) {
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
		lt(e);
	}
	var xf = /* @__PURE__ */ new Map(), Sf = /* @__PURE__ */ new Set();
	function q(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Cf = M.d;
	M.d = {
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
		var e = Cf.f(), t = wu();
		return e || t;
	}
	function Tf(e) {
		var t = dt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Cs(t) : Cf.r(e);
	}
	var Ef = typeof document > "u" ? null : document;
	function Df(e, t, n) {
		var r = Ef;
		if (r && typeof t == "string" && t) {
			var i = Nt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), Sf.has(i) || (Sf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Vd(t, "link", e), mt(t), r.head.appendChild(t)));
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
			var i = "link[rel=\"preload\"][as=\"" + Nt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Nt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Nt(n.imageSizes) + "\"]")) : i += "[href=\"" + Nt(e) + "\"]";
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
			}, n), xf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Lf(a)) || t === "script" && r.querySelector(J(a)) || (t = r.createElement("link"), Vd(t, "link", e), mt(t), r.head.appendChild(t)));
		}
	}
	function jf(e, t) {
		Cf.m(e, t);
		var n = Ef;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Nt(r) + "\"][href=\"" + Nt(e) + "\"]", a = i;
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
				r = n.createElement("link"), Vd(r, "link", e), mt(r), n.head.appendChild(r);
			}
		}
	}
	function Mf(e, t, n) {
		Cf.S(e, t, n);
		var r = Ef;
		if (r && e) {
			var i = pt(r).hoistableStyles, a = If(e);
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
					mt(c), Vd(c, "link", e), c._p = new Promise(function(e, t) {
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
			var r = pt(n).hoistableScripts, i = Bf(e), a = r.get(i);
			a || (a = n.querySelector(J(i)), a || (e = p({
				src: e,
				async: !0
			}, t), (t = xf.get(i)) && Wf(e, t), a = n.createElement("script"), mt(a), Vd(a, "link", e), n.head.appendChild(a)), a = {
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
			var r = pt(n).hoistableScripts, i = Bf(e), a = r.get(i);
			a || (a = n.querySelector(J(i)), a || (e = p({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = xf.get(i)) && Wf(e, t), a = n.createElement("script"), mt(a), Vd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Ff(e, t, n, r) {
		var a = (a = ue.current) ? q(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = If(n.href), n = pt(a).hoistableStyles, r = n.get(t), r || (r = {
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
					var o = pt(a).hoistableStyles, s = o.get(e);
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
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Bf(n), n = pt(a).hoistableScripts, r = n.get(t), r || (r = {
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
		return "href=\"" + Nt(e) + "\"";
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
		}), Vd(t, "link", n), mt(t), e.head.appendChild(t));
	}
	function Bf(e) {
		return "[src=\"" + Nt(e) + "\"]";
	}
	function J(e) {
		return "script[async]" + e;
	}
	function Vf(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Nt(n.href) + "\"]");
				if (r) return t.instance = r, mt(r), r;
				var a = p({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), mt(r), Vd(r, "style", a), Hf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = If(n.href);
				var o = e.querySelector(Lf(a));
				if (o) return t.state.loading |= 4, t.instance = o, mt(o), o;
				r = Rf(n), (a = xf.get(a)) && Uf(r, a), o = (e.ownerDocument || e).createElement("link"), mt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Vd(o, "link", r), t.state.loading |= 4, Hf(o, n.precedence, e), t.instance = o;
			case "script": return o = Bf(n.src), (a = e.querySelector(J(o))) ? (t.instance = a, mt(a), a) : (r = n, (a = xf.get(o)) && (r = p({}, n), Wf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), mt(a), Vd(a, "link", r), e.head.appendChild(a), t.instance = a);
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
			if (!(a[ct] || a[tt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = $f.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, mt(a);
					return;
				}
				a = t.ownerDocument || t, r = Rf(r), (i = xf.get(i)) && Uf(r, i), a = a.createElement("link"), mt(a);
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
		_currentValue: N,
		_currentValue2: N,
		_threadCount: 0
	};
	function ip(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = We(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = We(0), this.hiddenUpdates = We(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ap(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ip(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ri(3, null, null, t), e.current = a, a.stateNode = e, t = ra(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Fa(a), e;
	}
	function op(e) {
		return e ? (e = ti, e) : ti;
	}
	function sp(e, t, n, r, i, a) {
		i = op(i), r.context === null ? r.context = i : r.pendingContext = i, r = La(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Ra(e, r, t), n !== null && (yu(n, e, t), za(n, e, t));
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
			var t = Qr(e, 67108864);
			t !== null && yu(t, e, 67108864), lp(e, 67108864);
		}
	}
	function dp(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = _u();
			t = Xe(t);
			var n = Qr(e, t);
			n !== null && yu(n, e, t), lp(e, t);
		}
	}
	var fp = !0;
	function pp(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 2, hp(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function mp(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 8, hp(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function hp(e, t, n, r) {
		if (fp) {
			var i = gp(r);
			if (i === null) Ad(e, t, r, _p, n), Op(e, r);
			else if (Ap(i, e, t, n, r)) r.stopPropagation();
			else if (Op(e, r), t & 4 && -1 < Dp.indexOf(e)) {
				for (; i !== null;) {
					var a = dt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Ve(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Fe(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									cd(a), !(Rl & 6) && (au = we() + 500, ld(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Qr(a, 2), s !== null && yu(s, a, 2), wu(), lp(a, 2);
					}
					if (a = gp(r), a === null && Ad(e, t, r, _p, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Ad(e, t, r, null, n);
		}
	}
	function gp(e) {
		return e = Xt(e), vp(e);
	}
	var _p = null;
	function vp(e) {
		if (_p = null, e = ut(e), e !== null) {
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
			case "message": switch (Te()) {
				case Ee: return 2;
				case De: return 8;
				case Oe:
				case ke: return 32;
				case Ae: return 268435456;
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
		}, t !== null && (t = dt(t), t !== null && up(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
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
		var t = ut(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, $e(e.priority, function() {
							dp(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, $e(e.priority, function() {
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
				Yt = r, n.target.dispatchEvent(r), Yt = null;
			} else return t = dt(n), t !== null && up(t), e.blockedOn = n, !1;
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
				var a = dt(n);
				a !== null && (e.splice(t, 3), t -= 3, xs(a, {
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
			var i = n[r], a = n[r + 1], o = i[nt] || null;
			if (typeof a == "function") o || Lp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[nt] || null) s = o.formAction;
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
		sp(n, _u(), e, t, null, null);
	}, Vp.prototype.unmount = Bp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			sp(e.current, 2, null, e, null, null), wu(), t[rt] = null;
		}
	};
	function Vp(e) {
		this._internalRoot = e;
	}
	Vp.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Qe();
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
	M.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : f(e), e = e === null ? null : e.stateNode, e;
	};
	var Up = {
		bundleType: 0,
		version: "19.2.8",
		rendererPackageName: "react-dom",
		currentDispatcherRef: j,
		reconcilerVersion: "19.2.8"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Wp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Wp.isDisabled && Wp.supportsFiber) try {
			B = Wp.inject(Up), Ne = Wp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Ws, s = Gs, c = Ks;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ap(e, 1, !1, null, null, n, r, null, o, s, c, zp), e[rt] = t.current, Od(e), new Bp(t);
	}, e.hydrateRoot = function(e, t, n) {
		if (!a(e)) throw Error(i(299));
		var r = !1, o = "", s = Ws, c = Gs, l = Ks, u = null;
		return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (l = n.onRecoverableError), n.formState !== void 0 && (u = n.formState)), t = ap(e, 1, !0, t, n ?? null, r, o, u, s, c, l, zp), t.context = op(null), n = t.current, r = _u(), r = Xe(r), o = La(r), o.callback = null, Ra(n, o, r), n = r, t.current.lanes = n, Ge(t, n), cd(t), e[rt] = t.current, Od(e), new Vp(t);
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
			return new cr(e, t, n, r);
		}
		function g(e, t) {
			e.context === kg && (qd(e.current, 2, t, e, null, null), Zc());
		}
		function v(e, t) {
			if (Ag !== null) {
				var n = t.staleFamilies;
				t = t.updatedFamilies, Cl(), sr(e.current, t, n), Zc();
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
		function T(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e;
			for (e = e.child; e !== null;) {
				if (t = T(e), t !== null) return t;
				e = e.sibling;
			}
			return null;
		}
		function te(e) {
			return typeof e != "object" || !e ? null : (e = Rf && e[Rf] || e["@@iterator"], typeof e == "function" ? e : null);
		}
		function E(e) {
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
				case Pf: return t = e.displayName || null, t === null ? E(e.type) || "Memo" : t;
				case Ff:
					t = e._payload, e = e._init;
					try {
						return E(e(t));
					} catch {}
			}
			return null;
		}
		function ne(e) {
			return typeof e.tag == "number" ? D(e) : typeof e.name == "string" ? e.name : null;
		}
		function D(e) {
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
				case 16: return E(t);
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
					if (e.return !== null) return D(e.return);
			}
			return null;
		}
		function O(e) {
			return { current: e };
		}
		function re(e, t) {
			0 > Gf ? console.error("Unexpected pop.") : (t !== Wf[Gf] && console.error("Unexpected Fiber popped."), e.current = Uf[Gf], Uf[Gf] = null, Wf[Gf] = null, Gf--);
		}
		function k(e, t, n) {
			Gf++, Uf[Gf] = e.current, Wf[Gf] = n, e.current = t;
		}
		function A(e) {
			return e === null && console.error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue."), e;
		}
		function ie(e, t) {
			k(Jf, t, e), k(qf, e, e), k(Kf, null, e);
			var n = t.nodeType;
			switch (n) {
				case 9:
				case 11:
					n = n === 9 ? "#document" : "#fragment", t = (t = t.documentElement) && (t = t.namespaceURI) ? Nu(t) : US;
					break;
				default: if (n = t.tagName, t = t.namespaceURI) t = Nu(t), t = Pu(t, n);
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
			n = n.toLowerCase(), n = At(null, n), n = {
				context: t,
				ancestorInfo: n
			}, re(Kf, e), k(Kf, n, e);
		}
		function j(e) {
			re(Kf, e), re(qf, e), re(Jf, e);
		}
		function M() {
			return A(Kf.current);
		}
		function N(e) {
			e.memoizedState !== null && k(Yf, e, e);
			var t = A(Kf.current), n = e.type, r = Pu(t.context, n);
			n = At(t.ancestorInfo, n), r = {
				context: r,
				ancestorInfo: n
			}, t !== r && (k(qf, e, e), k(Kf, r, e));
		}
		function ae(e) {
			qf.current === e && (re(Kf, e), re(qf, e)), Yf.current === e && (re(Yf, e), bC._currentValue = yC);
		}
		function P() {}
		function oe() {
			if (Xf === 0) {
				Zf = console.log, Qf = console.info, $f = console.warn, ep = console.error, tp = console.group, np = console.groupCollapsed, rp = console.groupEnd;
				var e = {
					configurable: !0,
					enumerable: !0,
					value: P,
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
		function se() {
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
			r = J.H, J.H = null, oe();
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
				op = !1, J.H = r, se(), Error.prepareStackTrace = n;
			}
			return l = (l = e ? e.displayName || e.name : "") ? ce(l) : "", typeof e == "function" && sp.set(e, l), l;
		}
		function ue(e, t) {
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
		function de(e) {
			try {
				var t = "", n = null;
				do {
					t += ue(e, n);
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
		function fe(e) {
			return (e = e ? e.displayName || e.name : "") ? ce(e) : "";
		}
		function pe() {
			if (cp === null) return null;
			var e = cp._debugOwner;
			return e == null ? null : ne(e);
		}
		function me() {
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
						e._debugOwner || t !== "" || (t += fe(e.type));
						break;
					case 11: e._debugOwner || t !== "" || (t += fe(e.type.render));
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
		function I(e, t, n, r, i, a, o) {
			var s = cp;
			he(e);
			try {
				return e !== null && e._debugTask ? e._debugTask.run(t.bind(null, n, r, i, a, o)) : t(n, r, i, a, o);
			} finally {
				he(s);
			}
			throw Error("runWithFiberInDEV should never be called in production. This is a bug in React.");
		}
		function he(e) {
			J.getCurrentStack = e === null ? null : me, lp = !1, cp = e;
		}
		function ge(e) {
			return typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
		}
		function _e(e) {
			try {
				return ve(e), !1;
			} catch {
				return !0;
			}
		}
		function ve(e) {
			return "" + e;
		}
		function L(e, t) {
			if (_e(e)) return console.error("The provided `%s` attribute is an unsupported type %s. This value must be coerced to a string before using it here.", t, ge(e)), ve(e);
		}
		function ye(e, t) {
			if (_e(e)) return console.error("The provided `%s` CSS property is an unsupported type %s. This value must be coerced to a string before using it here.", t, ge(e)), ve(e);
		}
		function be(e) {
			if (_e(e)) return console.error("Form field values (value, checked, defaultValue, or defaultChecked props) must be strings, not %s. This value must be coerced to a string before using it here.", ge(e)), ve(e);
		}
		function R(e) {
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
		function we(e, t) {
			return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
		}
		function Te(e, t) {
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
		function Ee() {
			var e = Np;
			return Np <<= 1, !(Np & 62914560) && (Np = 4194304), e;
		}
		function De(e) {
			for (var t = [], n = 0; 31 > n; n++) t.push(e);
			return t;
		}
		function Oe(e, t) {
			e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
		}
		function ke(e, t, n, r, i, a) {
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
			r !== 0 && Ae(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
		}
		function Ae(e, t, n) {
			e.pendingLanes |= t, e.suspendedLanes &= ~t;
			var r = 31 - Op(t);
			e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
		}
		function je(e, t) {
			var n = e.entangledLanes |= t;
			for (e = e.entanglements; n;) {
				var r = 31 - Op(n), i = 1 << r;
				i & t | e[r] & t && (e[r] |= t), n &= ~i;
			}
		}
		function Me(e, t) {
			var n = t & -t;
			return n = n & 42 ? 1 : B(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
		}
		function B(e) {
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
					if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = md(e); e !== null;) {
						if (n = e[zp]) return n;
						e = md(e);
					}
					return t;
				}
				e = n, n = e.parentNode;
			}
			return null;
		}
		function V(e) {
			if (e = e[zp] || e[Vp]) {
				var t = e.tag;
				if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
			}
			return null;
		}
		function Be(e) {
			var t = e.tag;
			if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
			throw Error("getNodeFromInstance: Invalid argument.");
		}
		function Ve(e) {
			var t = e[Gp];
			return t ||= e[Gp] = {
				hoistableStyles: /* @__PURE__ */ new Map(),
				hoistableScripts: /* @__PURE__ */ new Map()
			}, t;
		}
		function H(e) {
			e[Kp] = !0;
		}
		function He(e, t) {
			Ue(e, t), Ue(e + "Capture", t);
		}
		function Ue(e, t) {
			Jp[e] && console.error("EventRegistry: More than one plugin attempted to publish the same registration name, `%s`.", e), Jp[e] = t;
			var n = e.toLowerCase();
			for (Yp[n] = e, e === "onDoubleClick" && (Yp.ondblclick = e), e = 0; e < t.length; e++) qp.add(t[e]);
		}
		function U(e, t) {
			Xp[t.type] || t.onChange || t.onInput || t.readOnly || t.disabled || t.value == null || console.error(e === "select" ? "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set `onChange`." : "You provided a `value` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultValue`. Otherwise, set either `onChange` or `readOnly`."), t.onChange || t.readOnly || t.disabled || t.checked == null || console.error("You provided a `checked` prop to a form field without an `onChange` handler. This will render a read-only field. If the field should be mutable use `defaultChecked`. Otherwise, set either `onChange` or `readOnly`.");
		}
		function We(e) {
			return up.call($p, e) ? !0 : up.call(Qp, e) ? !1 : Zp.test(e) ? $p[e] = !0 : (Qp[e] = !0, console.error("Invalid attribute name: `%s`", e), !1);
		}
		function Ge(e, t, n) {
			if (We(t)) {
				if (!e.hasAttribute(t)) {
					switch (typeof n) {
						case "symbol":
						case "object": return n;
						case "function": return n;
						case "boolean": if (!1 === n) return n;
					}
					return n === void 0 ? void 0 : null;
				}
				return e = e.getAttribute(t), e === "" && !0 === n || (L(n, t), e === "" + n ? n : e);
			}
		}
		function Ke(e, t, n) {
			if (We(t)) {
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
					L(n, t), e.setAttribute(t, "" + n);
				}
			}
		}
		function qe(e, t, n) {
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
				L(n, t), e.setAttribute(t, "" + n);
			}
		}
		function Je(e, t, n, r) {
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
				L(r, n), e.setAttributeNS(t, n, "" + r);
			}
		}
		function Ye(e) {
			switch (typeof e) {
				case "bigint":
				case "boolean":
				case "number":
				case "string":
				case "undefined": return e;
				case "object": return be(e), e;
				default: return "";
			}
		}
		function Xe(e) {
			var t = e.type;
			return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
		}
		function Ze(e, t, n) {
			var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
			if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
				var i = r.get, a = r.set;
				return Object.defineProperty(e, t, {
					configurable: !0,
					get: function() {
						return i.call(this);
					},
					set: function(e) {
						be(e), n = "" + e, a.call(this, e);
					}
				}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
					getValue: function() {
						return n;
					},
					setValue: function(e) {
						be(e), n = "" + e;
					},
					stopTracking: function() {
						e._valueTracker = null, delete e[t];
					}
				};
			}
		}
		function Qe(e) {
			if (!e._valueTracker) {
				var t = Xe(e) ? "checked" : "value";
				e._valueTracker = Ze(e, t, "" + e[t]);
			}
		}
		function $e(e) {
			if (!e) return !1;
			var t = e._valueTracker;
			if (!t) return !0;
			var n = t.getValue(), r = "";
			return e && (r = Xe(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
		}
		function et(e) {
			if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
			try {
				return e.activeElement || e.body;
			} catch {
				return e.body;
			}
		}
		function tt(e) {
			return e.replace(em, function(e) {
				return "\\" + e.charCodeAt(0).toString(16) + " ";
			});
		}
		function nt(e, t) {
			t.checked === void 0 || t.defaultChecked === void 0 || nm || (console.error("%s contains an input of type %s with both checked and defaultChecked props. Input elements must be either controlled or uncontrolled (specify either the checked prop, or the defaultChecked prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", pe() || "A component", t.type), nm = !0), t.value === void 0 || t.defaultValue === void 0 || tm || (console.error("%s contains an input of type %s with both value and defaultValue props. Input elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled input element and remove one of these props. More info: https://react.dev/link/controlled-components", pe() || "A component", t.type), tm = !0);
		}
		function rt(e, t, n, r, i, a, o, s) {
			e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? (L(o, "type"), e.type = o) : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Ye(t)) : e.value !== "" + Ye(t) && (e.value = "" + Ye(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : at(e, o, Ye(n)) : at(e, o, Ye(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? (L(s, "name"), e.name = "" + Ye(s)) : e.removeAttribute("name");
		}
		function it(e, t, n, r, i, a, o, s) {
			if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (L(a, "type"), e.type = a), t != null || n != null) {
				if (!(a !== "submit" && a !== "reset" || t != null)) {
					Qe(e);
					return;
				}
				n = n == null ? "" : "" + Ye(n), t = t == null ? n : "" + Ye(t), s || t === e.value || (e.value = t), e.defaultValue = t;
			}
			r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (L(o, "name"), e.name = o), Qe(e);
		}
		function at(e, t, n) {
			t === "number" && et(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
		}
		function ot(e, t) {
			t.value ?? (typeof t.children == "object" && t.children !== null ? xf.Children.forEach(t.children, function(e) {
				e == null || typeof e == "string" || typeof e == "number" || typeof e == "bigint" || im || (im = !0, console.error("Cannot infer the option value of complex children. Pass a `value` prop or use a plain string as children to <option>."));
			}) : t.dangerouslySetInnerHTML == null || am || (am = !0, console.error("Pass a `value` prop if you set dangerouslyInnerHTML so React knows which value should be selected."))), t.selected == null || rm || (console.error("Use the `defaultValue` or `value` props on <select> instead of setting `selected` on <option>."), rm = !0);
		}
		function st() {
			var e = pe();
			return e ? "\n\nCheck the render method of `" + e + "`." : "";
		}
		function ct(e, t, n, r) {
			if (e = e.options, t) {
				t = {};
				for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
				for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
			} else {
				for (n = "" + Ye(n), t = null, i = 0; i < e.length; i++) {
					if (e[i].value === n) {
						e[i].selected = !0, r && (e[i].defaultSelected = !0);
						return;
					}
					t !== null || e[i].disabled || (t = e[i]);
				}
				t !== null && (t.selected = !0);
			}
		}
		function lt(e, t) {
			for (e = 0; e < sm.length; e++) {
				var n = sm[e];
				if (t[n] != null) {
					var r = Bf(t[n]);
					t.multiple && !r ? console.error("The `%s` prop supplied to <select> must be an array if `multiple` is true.%s", n, st()) : !t.multiple && r && console.error("The `%s` prop supplied to <select> must be a scalar value if `multiple` is false.%s", n, st());
				}
			}
			t.value === void 0 || t.defaultValue === void 0 || om || (console.error("Select elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled select element and remove one of these props. More info: https://react.dev/link/controlled-components"), om = !0);
		}
		function ut(e, t) {
			t.value === void 0 || t.defaultValue === void 0 || cm || (console.error("%s contains a textarea with both value and defaultValue props. Textarea elements must be either controlled or uncontrolled (specify either the value prop, or the defaultValue prop, but not both). Decide between using a controlled or uncontrolled textarea and remove one of these props. More info: https://react.dev/link/controlled-components", pe() || "A component"), cm = !0), t.children != null && t.value == null && console.error("Use the `defaultValue` or `value` props instead of setting children on <textarea>.");
		}
		function dt(e, t, n) {
			t != null && (t = "" + Ye(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Ye(n);
		}
		function ft(e, t, n, r) {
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
			n = Ye(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Qe(e);
		}
		function pt(e, t) {
			return e.serverProps === void 0 && e.serverTail.length === 0 && e.children.length === 1 && 3 < e.distanceFromLeaf && e.distanceFromLeaf > 15 - t ? pt(e.children[0], t) : e;
		}
		function mt(e) {
			return "  " + "  ".repeat(e);
		}
		function ht(e) {
			return "+ " + "  ".repeat(e);
		}
		function gt(e) {
			return "- " + "  ".repeat(e);
		}
		function _t(e) {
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
		function vt(e, t) {
			return lm.test(e) ? (e = JSON.stringify(e), e.length > t - 2 ? 8 > t ? "{\"...\"}" : "{" + e.slice(0, t - 7) + "...\"}" : "{" + e + "}") : e.length > t ? 5 > t ? "{\"...\"}" : e.slice(0, t - 3) + "..." : e;
		}
		function yt(e, t, n) {
			var r = 120 - 2 * n;
			if (t === null) return ht(n) + vt(e, r) + "\n";
			if (typeof t == "string") {
				for (var i = 0; i < t.length && i < e.length && t.charCodeAt(i) === e.charCodeAt(i); i++);
				return i > r - 8 && 10 < i && (e = "..." + e.slice(i - 8), t = "..." + t.slice(i - 8)), ht(n) + vt(e, r) + "\n" + gt(n) + vt(t, r) + "\n";
			}
			return mt(n) + vt(e, r) + "\n";
		}
		function bt(e) {
			return Object.prototype.toString.call(e).replace(/^\[object (.*)\]$/, function(e, t) {
				return t;
			});
		}
		function xt(e, t) {
			switch (typeof e) {
				case "string": return e = JSON.stringify(e), e.length > t ? 5 > t ? "\"...\"" : e.slice(0, t - 4) + "...\"" : e;
				case "object":
					if (e === null) return "null";
					if (Bf(e)) return "[...]";
					if (e.$$typeof === wf) return (t = E(e.type)) ? "<" + t + ">" : "<...>";
					var n = bt(e);
					if (n === "Object") {
						for (var r in n = "", t -= 2, e) if (e.hasOwnProperty(r)) {
							var i = JSON.stringify(r);
							if (i !== "\"" + r + "\"" && (r = i), t -= r.length - 2, i = xt(e[r], 15 > t ? t : 15), t -= i.length, 0 > t) {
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
		function St(e, t) {
			return typeof e != "string" || lm.test(e) ? "{" + xt(e, t - 2) + "}" : e.length > t - 2 ? 5 > t ? "\"...\"" : "\"" + e.slice(0, t - 5) + "...\"" : "\"" + e + "\"";
		}
		function Ct(e, t, n) {
			var r = 120 - n.length - e.length, i = [], a;
			for (a in t) if (t.hasOwnProperty(a) && a !== "children") {
				var o = St(t[a], 120 - n.length - a.length - 1);
				r -= a.length + o.length + 2, i.push(a + "=" + o);
			}
			return i.length === 0 ? n + "<" + e + ">\n" : 0 < r ? n + "<" + e + " " + i.join(" ") + ">\n" : n + "<" + e + "\n" + n + "  " + i.join("\n" + n + "  ") + "\n" + n + ">\n";
		}
		function wt(e, t, n) {
			var r = "", i = q({}, t), a;
			for (a in e) if (e.hasOwnProperty(a)) {
				delete i[a];
				var o = 120 - 2 * n - a.length - 2, s = xt(e[a], o);
				t.hasOwnProperty(a) ? (o = xt(t[a], o), r += ht(n) + a + ": " + s + "\n", r += gt(n) + a + ": " + o + "\n") : r += ht(n) + a + ": " + s + "\n";
			}
			for (var c in i) i.hasOwnProperty(c) && (e = xt(i[c], 120 - 2 * n - c.length - 2), r += gt(n) + c + ": " + e + "\n");
			return r;
		}
		function Tt(e, t, n, r) {
			var i = "", a = /* @__PURE__ */ new Map();
			for (l in n) n.hasOwnProperty(l) && a.set(l.toLowerCase(), l);
			if (a.size === 1 && a.has("children")) i += Ct(e, t, mt(r));
			else {
				for (var o in t) if (t.hasOwnProperty(o) && o !== "children") {
					var s = 120 - 2 * (r + 1) - o.length - 1, c = a.get(o.toLowerCase());
					if (c !== void 0) {
						a.delete(o.toLowerCase());
						var l = t[o];
						c = n[c];
						var u = St(l, s);
						s = St(c, s), typeof l == "object" && l && typeof c == "object" && c && bt(l) === "Object" && bt(c) === "Object" && (2 < Object.keys(l).length || 2 < Object.keys(c).length || -1 < u.indexOf("...") || -1 < s.indexOf("...")) ? i += mt(r + 1) + o + "={{\n" + wt(l, c, r + 2) + mt(r + 1) + "}}\n" : (i += ht(r + 1) + o + "=" + u + "\n", i += gt(r + 1) + o + "=" + s + "\n");
					} else i += mt(r + 1) + o + "=" + St(t[o], s) + "\n";
				}
				a.forEach(function(e) {
					if (e !== "children") {
						var t = 120 - 2 * (r + 1) - e.length - 1;
						i += gt(r + 1) + e + "=" + St(n[e], t) + "\n";
					}
				}), i = i === "" ? mt(r) + "<" + e + ">\n" : mt(r) + "<" + e + "\n" + i + mt(r) + ">\n";
			}
			return e = n.children, t = t.children, typeof e == "string" || typeof e == "number" || typeof e == "bigint" ? (a = "", (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (a = "" + t), i += yt(a, "" + e, r + 1)) : (typeof t == "string" || typeof t == "number" || typeof t == "bigint") && (i = e == null ? i + yt("" + t, null, r + 1) : i + yt("" + t, void 0, r + 1)), i;
		}
		function Et(e, t) {
			var n = _t(e);
			if (n === null) {
				for (n = "", e = e.child; e;) n += Et(e, t), e = e.sibling;
				return n;
			}
			return mt(t) + "<" + n + ">\n";
		}
		function Dt(e, t) {
			var n = pt(e, t);
			if (n !== e && (e.children.length !== 1 || e.children[0] !== n)) return mt(t) + "...\n" + Dt(n, t + 1);
			n = "";
			var r = e.fiber._debugInfo;
			if (r) for (var i = 0; i < r.length; i++) {
				var a = r[i].name;
				typeof a == "string" && (n += mt(t) + "<" + a + ">\n", t++);
			}
			if (r = "", i = e.fiber.pendingProps, e.fiber.tag === 6) r = yt(i, e.serverProps, t), t++;
			else if (a = _t(e.fiber), a !== null) {
				if (e.serverProps === void 0) {
					r = t;
					var o = 120 - 2 * r - a.length - 2, s = "";
					for (l in i) if (i.hasOwnProperty(l) && l !== "children") {
						var c = St(i[l], 15);
						if (o -= l.length + c.length + 2, 0 > o) {
							s += " ...";
							break;
						}
						s += " " + l + "=" + c;
					}
					r = mt(r) + "<" + a + s + ">\n", t++;
				} else e.serverProps === null ? (r = Ct(a, i, ht(t)), t++) : typeof e.serverProps == "string" ? console.error("Should not have matched a non HostText fiber to a Text node. This is a bug in React.") : (r = Tt(a, i, e.serverProps, t), t++);
			}
			var l = "";
			for (i = e.fiber.child, a = 0; i && a < e.children.length;) o = e.children[a], o.fiber === i ? (l += Dt(o, t), a++) : l += Et(i, t), i = i.sibling;
			for (i && 0 < e.children.length && (l += mt(t) + "...\n"), i = e.serverTail, e.serverProps === null && t--, e = 0; e < i.length; e++) a = i[e], l = typeof a == "string" ? l + (gt(t) + vt(a, 120 - 2 * t) + "\n") : l + Ct(a.type, a.props, gt(t));
			return n + r + l;
		}
		function Ot(e) {
			try {
				return "\n\n" + Dt(e, 0);
			} catch {
				return "";
			}
		}
		function kt(e, t, n) {
			for (var r = t, i = null, a = 0; r;) r === e && (a = 0), i = {
				fiber: r,
				children: i === null ? [] : [i],
				serverProps: r === t ? n : r === e ? null : void 0,
				serverTail: [],
				distanceFromLeaf: a
			}, a++, r = r.return;
			return i === null ? "" : Ot(i).replaceAll(/^[+-]/gm, ">");
		}
		function At(e, t) {
			var n = q({}, e || mm), r = { tag: t };
			return dm.indexOf(t) !== -1 && (n.aTagInScope = null, n.buttonTagInScope = null, n.nobrTagInScope = null), fm.indexOf(t) !== -1 && (n.pTagInButtonScope = null), um.indexOf(t) !== -1 && t !== "address" && t !== "div" && t !== "p" && (n.listItemTagAutoclosing = null, n.dlItemTagAutoclosing = null), n.current = r, t === "form" && (n.formTag = r), t === "a" && (n.aTagInScope = r), t === "button" && (n.buttonTagInScope = r), t === "nobr" && (n.nobrTagInScope = r), t === "p" && (n.pTagInButtonScope = r), t === "li" && (n.listItemTagAutoclosing = r), (t === "dd" || t === "dt") && (n.dlItemTagAutoclosing = r), t === "#document" || t === "html" ? n.containerTagInScope = null : n.containerTagInScope ||= r, e !== null || t !== "#document" && t !== "html" && t !== "body" ? !0 === n.implicitRootScope && (n.implicitRootScope = !1) : n.implicitRootScope = !0, n;
		}
		function jt(e, t, n) {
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
		function Mt(e, t) {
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
		function Nt(e, t) {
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
		function Pt(e, t) {
			t ||= mm;
			var n = t.current;
			if (t = (n = jt(e, n && n.tag, t.implicitRootScope) ? null : n) ? null : Mt(e, t), t = n || t, !t) return !0;
			var r = t.tag;
			if (t = String(!!n) + "|" + e + "|" + r, hm[t]) return !1;
			hm[t] = !0;
			var i = (t = cp) ? Nt(t.return, r) : null, a = t !== null && i !== null ? kt(i, t, null) : "", o = "<" + e + ">";
			return n ? (n = "", r === "table" && e === "tr" && (n += " Add a <tbody>, <thead> or <tfoot> to your code to match the DOM tree generated by the browser."), console.error("In HTML, %s cannot be a child of <%s>.%s\nThis will cause a hydration error.%s", o, r, n, a)) : console.error("In HTML, %s cannot be a descendant of <%s>.\nThis will cause a hydration error.%s", o, r, a), t && (e = t.return, i === null || e === null || i === e && e._debugOwner === t._debugOwner || I(i, function() {
				console.error("<%s> cannot contain a nested %s.\nSee this log for the ancestor stack trace.", r, o);
			})), !1;
		}
		function Ft(e, t, n) {
			if (n || jt("#text", t, !1)) return !0;
			if (n = "#text|" + t, hm[n]) return !1;
			hm[n] = !0;
			var r = (n = cp) ? Nt(n, t) : null;
			return n = n !== null && r !== null ? kt(r, n, n.tag === 6 ? null : { children: null }) : "", /\S/.test(e) ? console.error("In HTML, text nodes cannot be a child of <%s>.\nThis will cause a hydration error.%s", t, n) : console.error("In HTML, whitespace text nodes cannot be a child of <%s>. Make sure you don't have any extra whitespace between tags on each line of your source code.\nThis will cause a hydration error.%s", t, n), !1;
		}
		function It(e, t) {
			if (t) {
				var n = e.firstChild;
				if (n && n === e.lastChild && n.nodeType === 3) {
					n.nodeValue = t;
					return;
				}
			}
			e.textContent = t;
		}
		function Lt(e) {
			return e.replace(xm, function(e, t) {
				return t.toUpperCase();
			});
		}
		function Rt(e, t, n) {
			var r = t.indexOf("--") === 0;
			r || (-1 < t.indexOf("-") ? Cm.hasOwnProperty(t) && Cm[t] || (Cm[t] = !0, console.error("Unsupported style property %s. Did you mean %s?", t, Lt(t.replace(bm, "ms-")))) : ym.test(t) ? Cm.hasOwnProperty(t) && Cm[t] || (Cm[t] = !0, console.error("Unsupported vendor-prefixed style property %s. Did you mean %s?", t, t.charAt(0).toUpperCase() + t.slice(1))) : !Sm.test(n) || wm.hasOwnProperty(n) && wm[n] || (wm[n] = !0, console.error("Style property values shouldn't contain a semicolon. Try \"%s: %s\" instead.", t, n.replace(Sm, ""))), typeof n == "number" && (isNaN(n) ? Tm || (Tm = !0, console.error("`NaN` is an invalid value for the `%s` css style property.", t)) : isFinite(n) || Em || (Em = !0, console.error("`Infinity` is an invalid value for the `%s` css style property.", t)))), n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Dm.has(t) ? t === "float" ? e.cssFloat = n : (ye(n, t), e[t] = ("" + n).trim()) : e[t] = n + "px";
		}
		function zt(e, t, n) {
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
				for (var f in t) l = t[f], t.hasOwnProperty(f) && n[f] !== l && Rt(e, f, l);
			} else for (r in t) t.hasOwnProperty(r) && Rt(e, r, t[r]);
		}
		function Bt(e) {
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
		function Vt(e) {
			return Am.get(e) || e;
		}
		function Ht(e, t) {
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
		function Ut(e, t) {
			var n = [], r;
			for (r in t) Ht(e, r) || n.push(r);
			t = n.map(function(e) {
				return "`" + e + "`";
			}).join(", "), n.length === 1 ? console.error("Invalid aria prop %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e) : 1 < n.length && console.error("Invalid aria props %s on <%s> tag. For details, see https://react.dev/link/invalid-aria-props", t, e);
		}
		function Wt(e, t, n, r) {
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
		function Gt(e, t, n) {
			var r = [], i;
			for (i in t) Wt(e, i, t[i], n) || r.push(i);
			t = r.map(function(e) {
				return "`" + e + "`";
			}).join(", "), r.length === 1 ? console.error("Invalid value for prop %s on <%s> tag. Either remove it from the element, or pass a string or number value to keep it in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e) : 1 < r.length && console.error("Invalid values for props %s on <%s> tag. Either remove them from the element, or pass a string or number value to keep them in the DOM. For details, see https://react.dev/link/attribute-behavior ", t, e);
		}
		function Kt(e) {
			return Hm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
		}
		function qt() {}
		function Jt(e) {
			return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
		}
		function Yt(e) {
			var t = V(e);
			if (t && (e = t.stateNode)) {
				var n = e[Bp] || null;
				a: switch (e = t.stateNode, t.type) {
					case "input":
						if (rt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
							for (n = e; n.parentNode;) n = n.parentNode;
							for (L(t, "name"), n = n.querySelectorAll("input[name=\"" + tt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
								var r = n[t];
								if (r !== e && r.form === e.form) {
									var i = r[Bp] || null;
									if (!i) throw Error("ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported.");
									rt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
								}
							}
							for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && $e(r);
						}
						break a;
					case "textarea":
						dt(e, n.value, n.defaultValue);
						break a;
					case "select": t = n.value, t != null && ct(e, !!n.multiple, t, !1);
				}
			}
		}
		function Xt(e, t, n) {
			if (Km) return e(t, n);
			Km = !0;
			try {
				return e(t);
			} finally {
				if (Km = !1, (Wm !== null || Gm !== null) && (Zc(), Wm && (t = Wm, e = Gm, Gm = Wm = null, Yt(t), e))) for (t = 0; t < e.length; t++) Yt(e[t]);
			}
		}
		function Zt(e, t) {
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
		function Qt() {
			if (Qm) return Qm;
			var e, t = Zm, n = t.length, r, i = "value" in Xm ? Xm.value : Xm.textContent, a = i.length;
			for (e = 0; e < n && t[e] === i[e]; e++);
			var o = n - e;
			for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
			return Qm = i.slice(e, 1 < r ? 1 - r : void 0);
		}
		function $t(e) {
			var t = e.keyCode;
			return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
		}
		function en() {
			return !0;
		}
		function tn() {
			return !1;
		}
		function nn(e) {
			function t(t, n, r, i, a) {
				for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
				return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? en : tn, this.isPropagationStopped = tn, this;
			}
			return q(t.prototype, {
				preventDefault: function() {
					this.defaultPrevented = !0;
					var e = this.nativeEvent;
					e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = en);
				},
				stopPropagation: function() {
					var e = this.nativeEvent;
					e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = en);
				},
				persist: function() {},
				isPersistent: en
			}), t;
		}
		function rn(e) {
			var t = this.nativeEvent;
			return t.getModifierState ? t.getModifierState(e) : (e = gh[e]) ? !!t[e] : !1;
		}
		function an() {
			return rn;
		}
		function on(e, t) {
			switch (e) {
				case "keyup": return Ch.indexOf(t.keyCode) !== -1;
				case "keydown": return t.keyCode !== wh;
				case "keypress":
				case "mousedown":
				case "focusout": return !0;
				default: return !1;
			}
		}
		function sn(e) {
			return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
		}
		function cn(e, t) {
			switch (e) {
				case "compositionend": return sn(t);
				case "keypress": return t.which === kh ? (jh = !0, Ah) : null;
				case "textInput": return e = t.data, e === Ah && jh ? null : e;
				default: return null;
			}
		}
		function ln(e, t) {
			if (Mh) return e === "compositionend" || !Th && on(e, t) ? (e = Qt(), Qm = Zm = Xm = null, Mh = !1, e) : null;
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
		function un(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t === "input" ? !!Nh[e.type] : t === "textarea";
		}
		function dn(e) {
			if (!qm) return !1;
			e = "on" + e;
			var t = e in document;
			return t ||= (t = document.createElement("div"), t.setAttribute(e, "return;"), typeof t[e] == "function"), t;
		}
		function fn(e, t, n, r) {
			Wm ? Gm ? Gm.push(r) : Gm = [r] : Wm = r, t = ou(t, "onChange"), 0 < t.length && (n = new eh("onChange", "change", null, n, r), e.push({
				event: n,
				listeners: t
			}));
		}
		function pn(e) {
			$l(e, 0);
		}
		function mn(e) {
			if ($e(Be(e))) return e;
		}
		function hn(e, t) {
			if (e === "change") return t;
		}
		function gn() {
			Ph && (Ph.detachEvent("onpropertychange", _n), Fh = Ph = null);
		}
		function _n(e) {
			if (e.propertyName === "value" && mn(Fh)) {
				var t = [];
				fn(t, Fh, e, Jt(e)), Xt(pn, t);
			}
		}
		function vn(e, t, n) {
			e === "focusin" ? (gn(), Ph = t, Fh = n, Ph.attachEvent("onpropertychange", _n)) : e === "focusout" && gn();
		}
		function yn(e) {
			if (e === "selectionchange" || e === "keyup" || e === "keydown") return mn(Fh);
		}
		function bn(e, t) {
			if (e === "click") return mn(t);
		}
		function xn(e, t) {
			if (e === "input" || e === "change") return mn(t);
		}
		function Sn(e, t) {
			return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
		}
		function Cn(e, t) {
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
		function wn(e) {
			for (; e && e.firstChild;) e = e.firstChild;
			return e;
		}
		function Tn(e, t) {
			var n = wn(e);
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
				n = wn(n);
			}
		}
		function En(e, t) {
			return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? En(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
		}
		function Dn(e) {
			e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
			for (var t = et(e.document); t instanceof e.HTMLIFrameElement;) {
				try {
					var n = typeof t.contentWindow.location.href == "string";
				} catch {
					n = !1;
				}
				if (n) e = t.contentWindow;
				else break;
				t = et(e.document);
			}
			return t;
		}
		function On(e) {
			var t = e && e.nodeName && e.nodeName.toLowerCase();
			return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
		}
		function kn(e, t, n) {
			var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
			Hh || zh == null || zh !== et(r) || (r = zh, "selectionStart" in r && On(r) ? r = {
				start: r.selectionStart,
				end: r.selectionEnd
			} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
				anchorNode: r.anchorNode,
				anchorOffset: r.anchorOffset,
				focusNode: r.focusNode,
				focusOffset: r.focusOffset
			}), Vh && Cn(Vh, r) || (Vh = r, r = ou(Bh, "onSelect"), 0 < r.length && (t = new eh("onSelect", "select", null, t, n), e.push({
				event: t,
				listeners: r
			}), t.target = zh)));
		}
		function An(e, t) {
			var n = {};
			return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
		}
		function jn(e) {
			if (Wh[e]) return Wh[e];
			if (!Uh[e]) return e;
			var t = Uh[e], n;
			for (n in t) if (t.hasOwnProperty(n) && n in Gh) return Wh[e] = t[n];
			return e;
		}
		function Mn(e, t) {
			$h.set(e, t), He(t, [e]);
		}
		function Nn(e) {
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
		function Pn(e, t, n, r) {
			for (var i in e) up.call(e, i) && i[0] !== "_" && Fn(i, e[i], t, n, r);
		}
		function Fn(e, t, n, r, i) {
			switch (typeof t) {
				case "object":
					if (t === null) {
						t = "null";
						break;
					}
					if (t.$$typeof === wf) {
						var a = E(t.type) || "…", o = t.key;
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
						for (var l in n.push([i + "\xA0\xA0".repeat(r) + e, "<" + a]), o !== null && Fn("key", o, n, r + 1, i), e = !1, t) l === "children" ? t.children != null && (!Bf(t.children) || 0 < t.children.length) && (e = !0) : up.call(t, l) && l[0] !== "_" && Fn(l, t[l], n, r + 1, i);
						n.push(["", e ? ">…</" + a + ">" : "/>"]);
						return;
					}
					if (a = Object.prototype.toString.call(t), a = a.slice(8, a.length - 1), a === "Array") {
						if (l = Nn(t), l === lg || l === sg) {
							t = JSON.stringify(t);
							break;
						}
						if (l === ug) {
							for (n.push([i + "\xA0\xA0".repeat(r) + e, ""]), e = 0; e < t.length; e++) a = t[e], Fn(a[0], a[1], n, r + 1, i);
							return;
						}
					}
					if (a === "Promise") {
						if (t.status === "fulfilled") {
							if (a = n.length, Fn(e, t.value, n, r, i), n.length > a) {
								n = n[a], n[1] = "Promise<" + (n[1] || "Object") + ">";
								return;
							}
						} else if (t.status === "rejected" && (a = n.length, Fn(e, t.reason, n, r, i), n.length > a)) {
							n = n[a], n[1] = "Rejected Promise<" + n[1] + ">";
							return;
						}
						n.push(["\xA0\xA0".repeat(r) + e, "Promise"]);
						return;
					}
					a === "Object" && (l = Object.getPrototypeOf(t)) && typeof l.constructor == "function" && (a = l.constructor.name), n.push([i + "\xA0\xA0".repeat(r) + e, a === "Object" ? 3 > r ? "" : "…" : a]), 3 > r && Pn(t, n, r + 1, i);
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
		function In(e, t, n, r) {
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
										o = E(s.type) || "…", i = "\xA0\xA0".repeat(r) + a, o = "<" + o + " … />", n.push([dg + i, o], [fg + i, o]), i = !1;
										continue;
									}
								} else {
									var c = Object.prototype.toString.call(o), l = Object.prototype.toString.call(s);
									if (c === l && (l === "[object Object]" || l === "[object Array]")) {
										c = [pg + "\xA0\xA0".repeat(r) + a, l === "[object Array]" ? "Array" : ""], n.push(c), l = n.length, In(o, s, n, r + 1) ? l === n.length && (c[1] = "Referentially unequal but deeply equal objects. Consider memoization.") : i = !1;
										continue;
									}
								}
							} else if (typeof o == "function" && typeof s == "function" && o.name === s.name && o.length === s.length && (c = Function.prototype.toString.call(o), l = Function.prototype.toString.call(s), c === l)) {
								o = s.name === "" ? "() => {}" : s.name + "() {}", n.push([pg + "\xA0\xA0".repeat(r) + a, o + " Referentially unequal function closure. Consider memoization."]);
								continue;
							}
						}
						Fn(a, o, n, r, dg), Fn(a, s, n, r, fg);
					}
					i = !1;
				}
			} else n.push([fg + "\xA0\xA0".repeat(r) + a, "…"]), i = !1;
			return i;
		}
		function Ln(e) {
			_g = e & 63 ? "Blocking" : e & 64 ? "Gesture" : e & 4194176 ? "Transition" : e & 62914560 ? "Suspense" : e & 2080374784 ? "Idle" : "Other";
		}
		function Rn(e, t, n, r) {
			mg && (bg.start = t, bg.end = n, yg.color = "warning", yg.tooltipText = r, yg.properties = null, (e = e._debugTask) ? e.run(performance.measure.bind(performance, r, bg)) : performance.measure(r, bg));
		}
		function zn(e, t, n) {
			Rn(e, t, n, "Reconnect");
		}
		function Bn(e, t, n, r, i) {
			var a = D(e);
			if (a !== null && mg) {
				var o = e.alternate, s = e.actualDuration;
				if (o === null || o.child !== e.child) for (var c = e.child; c !== null; c = c.sibling) s -= c.actualDuration;
				r = .5 > s ? r ? "tertiary-light" : "primary-light" : 10 > s ? r ? "tertiary" : "primary" : 100 > s ? r ? "tertiary-dark" : "primary-dark" : "error";
				var l = e.memoizedProps;
				s = e._debugTask, l !== null && o !== null && o.memoizedProps !== l ? (c = [xg], l = In(o.memoizedProps, l, c, 0), 1 < c.length && (l && !vg && (o.lanes & i) === 0 && 100 < e.actualDuration ? (vg = !0, c[0] = Cg, yg.color = "warning", yg.tooltipText = Sg) : (yg.color = r, yg.tooltipText = a), yg.properties = c, bg.start = t, bg.end = n, s == null ? performance.measure("​" + a, bg) : s.run(performance.measure.bind(performance, "​" + a, bg)))) : s == null ? console.timeStamp(a, t, n, hg, void 0, r) : s.run(console.timeStamp.bind(console, a, t, n, hg, void 0, r));
			}
		}
		function Vn(e, t, n, r) {
			if (mg) {
				var i = D(e);
				if (i !== null) {
					for (var a = null, o = [], s = 0; s < r.length; s++) {
						var c = r[s];
						a == null && c.source !== null && (a = c.source._debugTask), c = c.value, o.push(["Error", typeof c == "object" && c && typeof c.message == "string" ? String(c.message) : String(c)]);
					}
					e.key !== null && Fn("key", e.key, o, 0, ""), e.memoizedProps !== null && Pn(e.memoizedProps, o, 0, ""), a ??= e._debugTask, e = {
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
		function Hn(e, t, n, r, i) {
			if (i !== null) {
				if (mg) {
					var a = D(e);
					if (a !== null) {
						r = [];
						for (var o = 0; o < i.length; o++) {
							var s = i[o].value;
							r.push(["Error", typeof s == "object" && s && typeof s.message == "string" ? String(s.message) : String(s)]);
						}
						e.key !== null && Fn("key", e.key, r, 0, ""), e.memoizedProps !== null && Pn(e.memoizedProps, r, 0, ""), t = {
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
			} else a = D(e), a !== null && mg && (i = 1 > r ? "secondary-light" : 100 > r ? "secondary" : 500 > r ? "secondary-dark" : "error", (e = e._debugTask) ? e.run(console.timeStamp.bind(console, a, t, n, hg, void 0, i)) : console.timeStamp(a, t, n, hg, void 0, i));
		}
		function Un(e, t, n, r) {
			if (mg && !(t <= e)) {
				var i = (n & 738197653) === n ? "tertiary-dark" : "primary-dark";
				n = (n & 536870912) === n ? "Prepared" : (n & 201326741) === n ? "Hydrated" : "Render", r ? r.run(console.timeStamp.bind(console, n, e, t, _g, gg, i)) : console.timeStamp(n, e, t, _g, gg, i);
			}
		}
		function Wn(e, t, n, r) {
			!mg || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Prewarm", e, t, _g, gg, n)) : console.timeStamp("Prewarm", e, t, _g, gg, n));
		}
		function Gn(e, t, n, r) {
			!mg || t <= e || (n = (n & 738197653) === n ? "tertiary-dark" : "primary-dark", r ? r.run(console.timeStamp.bind(console, "Suspended", e, t, _g, gg, n)) : console.timeStamp("Suspended", e, t, _g, gg, n));
		}
		function Kn(e, t, n, r, i, a) {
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
		function qn(e, t, n, r) {
			!mg || t <= e || (r ? r.run(console.timeStamp.bind(console, "Errored", e, t, _g, gg, "error")) : console.timeStamp("Errored", e, t, _g, gg, "error"));
		}
		function Jn(e, t, n, r) {
			!mg || t <= e || (r ? r.run(console.timeStamp.bind(console, n, e, t, _g, gg, "secondary-light")) : console.timeStamp(n, e, t, _g, gg, "secondary-light"));
		}
		function Yn(e, t, n, r, i) {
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
		function Xn(e, t, n) {
			!mg || t <= e || (n ? n.run(console.timeStamp.bind(console, "Animating", e, t, _g, gg, "secondary-dark")) : console.timeStamp("Animating", e, t, _g, gg, "secondary-dark"));
		}
		function Zn() {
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
				a !== 0 && tr(n, i, a);
			}
		}
		function Qn(e, t, n, r) {
			Eg[Dg++] = e, Eg[Dg++] = t, Eg[Dg++] = n, Eg[Dg++] = r, Og |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
		}
		function $n(e, t, n, r) {
			return Qn(e, t, n, r), nr(e);
		}
		function er(e, t) {
			return Qn(e, null, null, t), nr(e);
		}
		function tr(e, t, n) {
			e.lanes |= n;
			var r = e.alternate;
			r !== null && (r.lanes |= n);
			for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & wg || (i = !0)), e = a, a = a.return;
			return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Op(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
		}
		function nr(e) {
			if (Kx > Gx) throw Zx = Kx = 0, Qx = qx = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
			Zx > Xx && (Zx = 0, Qx = null, console.error("Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.")), e.alternate === null && e.flags & 4098 && Fl(e);
			for (var t = e, n = t.return; n !== null;) t.alternate === null && t.flags & 4098 && Fl(e), t = n, n = t.return;
			return t.tag === 3 ? t.stateNode : null;
		}
		function rr(e) {
			if (Ag === null) return e;
			var t = Ag(e);
			return t === void 0 ? e : t.current;
		}
		function ir(e) {
			if (Ag === null) return e;
			var t = Ag(e);
			return t === void 0 ? e != null && typeof e.render == "function" && (t = rr(e.render), e.render !== t) ? (t = {
				$$typeof: jf,
				render: t
			}, e.displayName !== void 0 && (t.displayName = e.displayName), t) : e : t.current;
		}
		function ar(e, t) {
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
		function or(e) {
			Ag !== null && typeof WeakSet == "function" && (jg === null && (jg = /* @__PURE__ */ new WeakSet()), jg.add(e));
		}
		function sr(e, t, n) {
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
				if (r = !1, c !== null && (c = Ag(c), c !== void 0 && (n.has(c) ? r = !0 : t.has(c) && (s === 1 ? r = !0 : l = !0))), jg !== null && (jg.has(e) || i !== null && jg.has(i)) && (r = !0), r && (e._debugNeedsRemount = !0), (r || l) && (i = er(e, 2), i !== null && Kc(i, e, 2)), a === null || r || sr(a, t, n), o === null) break;
				e = o;
			} while (1);
		}
		function cr(e, t, n, r) {
			this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null, this.actualDuration = -0, this.actualStartTime = -1.1, this.treeBaseDuration = this.selfBaseDuration = -0, this._debugTask = this._debugStack = this._debugOwner = this._debugInfo = null, this._debugNeedsRemount = !1, this._debugHookTypes = null, Lg || typeof Object.preventExtensions != "function" || Object.preventExtensions(this);
		}
		function lr(e) {
			return e = e.prototype, !(!e || !e.isReactComponent);
		}
		function ur(e, t) {
			var n = e.alternate;
			switch (n === null ? (n = h(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n._debugOwner = e._debugOwner, n._debugStack = e._debugStack, n._debugTask = e._debugTask, n._debugHookTypes = e._debugHookTypes, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null, n.actualDuration = -0, n.actualStartTime = -1.1), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n.selfBaseDuration = e.selfBaseDuration, n.treeBaseDuration = e.treeBaseDuration, n._debugInfo = e._debugInfo, n._debugNeedsRemount = e._debugNeedsRemount, n.tag) {
				case 0:
				case 15:
					n.type = rr(e.type);
					break;
				case 1:
					n.type = rr(e.type);
					break;
				case 11: n.type = ir(e.type);
			}
			return n;
		}
		function dr(e, t) {
			e.flags &= 65011714;
			var n = e.alternate;
			return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null, e.selfBaseDuration = 0, e.treeBaseDuration = 0) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
				lanes: t.lanes,
				firstContext: t.firstContext,
				_debugThenableState: t._debugThenableState
			}, e.selfBaseDuration = n.selfBaseDuration, e.treeBaseDuration = n.treeBaseDuration), e;
		}
		function fr(e, t, n, r, i, a) {
			var o = 0, s = e;
			if (typeof e == "function") lr(e) && (o = 1), s = rr(s);
			else if (typeof e == "string") o = M(), o = Ld(e, n, o) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
			else a: switch (e) {
				case If: return t = h(31, n, t, i), t.elementType = If, t.lanes = a, t;
				case Ef: return mr(n.children, i, a, t);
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
							o = 11, s = ir(s);
							break a;
						case Pf:
							o = 14;
							break a;
						case Ff:
							o = 16, s = null;
							break a;
					}
					s = "", (e === void 0 || typeof e == "object" && e && Object.keys(e).length === 0) && (s += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports."), e === null ? n = "null" : Bf(e) ? n = "array" : e !== void 0 && e.$$typeof === wf ? (n = "<" + (E(e.type) || "Unknown") + " />", s = " Did you accidentally export a JSX literal instead of a component?") : n = typeof e, (o = r ? ne(r) : null) && (s += "\n\nCheck the render method of `" + o + "`."), o = 29, n = Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (n + "." + s)), s = null;
			}
			return t = h(o, n, t, i), t.elementType = e, t.type = s, t.lanes = a, t._debugOwner = r, t;
		}
		function pr(e, t, n) {
			return t = fr(e.type, e.key, e.props, e._owner, t, n), t._debugOwner = e._owner, t._debugStack = e._debugStack, t._debugTask = e._debugTask, t;
		}
		function mr(e, t, n, r) {
			return e = h(7, e, r, t), e.lanes = n, e;
		}
		function hr(e, t, n) {
			return e = h(6, e, null, t), e.lanes = n, e;
		}
		function gr(e) {
			var t = h(18, null, null, Y);
			return t.stateNode = e, t;
		}
		function _r(e, t, n) {
			return t = h(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
				containerInfo: e.containerInfo,
				pendingChildren: null,
				implementation: e.implementation
			}, t;
		}
		function vr(e, t) {
			if (typeof e == "object" && e) {
				var n = Rg.get(e);
				return n === void 0 ? (t = {
					value: e,
					source: t,
					stack: de(t)
				}, Rg.set(e, t), t) : n;
			}
			return {
				value: e,
				source: t,
				stack: de(t)
			};
		}
		function yr(e, t) {
			Tr(), zg[Bg++] = Hg, zg[Bg++] = Vg, Vg = e, Hg = t;
		}
		function br(e, t, n) {
			Tr(), Ug[Wg++] = Kg, Ug[Wg++] = qg, Ug[Wg++] = Gg, Gg = e;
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
		function xr(e) {
			Tr(), e.return !== null && (yr(e, 1), br(e, 1, 0));
		}
		function Sr(e) {
			for (; e === Vg;) Vg = zg[--Bg], zg[Bg] = null, Hg = zg[--Bg], zg[Bg] = null;
			for (; e === Gg;) Gg = Ug[--Wg], Ug[Wg] = null, qg = Ug[--Wg], Ug[Wg] = null, Kg = Ug[--Wg], Ug[Wg] = null;
		}
		function Cr() {
			return Tr(), Gg === null ? null : {
				id: Kg,
				overflow: qg
			};
		}
		function wr(e, t) {
			Tr(), Ug[Wg++] = Kg, Ug[Wg++] = qg, Ug[Wg++] = Gg, Kg = t.id, qg = t.overflow, Gg = e;
		}
		function Tr() {
			Xg || console.error("Expected to be hydrating. This is a bug in React. Please file an issue.");
		}
		function Er(e, t) {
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
			var n = Er(e.return, t + 1).children;
			return 0 < n.length && n[n.length - 1].fiber === e ? (n = n[n.length - 1], n.distanceFromLeaf > t && (n.distanceFromLeaf = t), n) : (t = {
				fiber: e,
				children: [],
				serverProps: void 0,
				serverTail: [],
				distanceFromLeaf: t
			}, n.push(t), t);
		}
		function Dr() {
			Xg && console.error("We should not be hydrating here. This is a bug in React. Please file a bug.");
		}
		function Or(e, t) {
			Zg || (e = Er(e, 0), e.serverProps = null, t !== null && (t = dd(t), e.serverTail.push(t)));
		}
		function kr(e) {
			var t = 1 < arguments.length && arguments[1] !== void 0 && arguments[1], n = "", r = Qg;
			throw r !== null && (Qg = null, n = Ot(r)), Fr(vr(Error("Hydration failed because the server rendered " + (t ? "text" : "HTML") + " didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\nhttps://react.dev/link/hydration-mismatch" + n), e)), t_;
		}
		function Ar(e) {
			var t = e.stateNode, n = e.type, r = e.memoizedProps;
			switch (t[zp] = e, t[Bp] = r, lu(n, r), n) {
				case "dialog":
					eu("cancel", t), eu("close", t);
					break;
				case "iframe":
				case "object":
				case "embed":
					eu("load", t);
					break;
				case "video":
				case "audio":
					for (n = 0; n < fS.length; n++) eu(fS[n], t);
					break;
				case "source":
					eu("error", t);
					break;
				case "img":
				case "image":
				case "link":
					eu("error", t), eu("load", t);
					break;
				case "details":
					eu("toggle", t);
					break;
				case "input":
					U("input", r), eu("invalid", t), nt(t, r), it(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
					break;
				case "option":
					ot(t, r);
					break;
				case "select":
					U("select", r), eu("invalid", t), lt(t, r);
					break;
				case "textarea": U("textarea", r), eu("invalid", t), ut(t, r), ft(t, r.value, r.defaultValue, r.children);
			}
			n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || hu(t.textContent, n) ? (r.popover != null && (eu("beforetoggle", t), eu("toggle", t)), r.onScroll != null && eu("scroll", t), r.onScrollEnd != null && eu("scrollend", t), r.onClick != null && (t.onclick = qt), t = !0) : t = !1, t || kr(e, !0);
		}
		function jr(e) {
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
		function Mr(e) {
			if (e !== Jg) return !1;
			if (!Xg) return jr(e), Xg = !0, !1;
			var t = e.tag, n;
			if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Fu(e.type, e.memoizedProps)), n = !n), n && Yg) {
				for (n = Yg; n;) {
					var r = Er(e, 0), i = dd(n);
					r.serverTail.push(i), n = i.type === "Suspense" ? pd(n) : ud(n.nextSibling);
				}
				kr(e);
			}
			if (jr(e), t === 13) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				Yg = pd(e);
			} else if (t === 31) {
				if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
				Yg = pd(e);
			} else t === 27 ? (t = Yg, Ku(e.type) ? (e = nC, nC = null, Yg = e) : Yg = t) : Yg = Jg ? ud(e.stateNode.nextSibling) : null;
			return !0;
		}
		function Nr() {
			Yg = Jg = null, Zg = Xg = !1;
		}
		function Pr() {
			var e = $g;
			return e !== null && (mx === null ? mx = e : mx.push.apply(mx, e), $g = null), e;
		}
		function Fr(e) {
			$g === null ? $g = [e] : $g.push(e);
		}
		function Ir() {
			var e = Qg;
			if (e !== null) {
				Qg = null;
				for (var t = Ot(e); 0 < e.children.length;) e = e.children[0];
				I(e.fiber, function() {
					console.error("A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:\n\n- A server/client branch `if (typeof window !== 'undefined')`.\n- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.\n- Date formatting in a user's locale which doesn't match the server.\n- External changing data without sending a snapshot of it along with the HTML.\n- Invalid HTML tag nesting.\n\nIt can also happen if the client has a browser extension installed which messes with the HTML before React loaded.\n\n%s%s", "https://react.dev/link/hydration-mismatch", t);
				});
			}
		}
		function Lr() {
			o_ = a_ = null, s_ = !1;
		}
		function Rr(e, t, n) {
			k(n_, t._currentValue, e), t._currentValue = n, k(r_, t._currentRenderer, e), t._currentRenderer !== void 0 && t._currentRenderer !== null && t._currentRenderer !== i_ && console.error("Detected multiple renderers concurrently rendering the same context provider. This is currently unsupported."), t._currentRenderer = i_;
		}
		function zr(e, t) {
			e._currentValue = n_.current;
			var n = r_.current;
			re(r_, t), e._currentRenderer = n, re(n_, t);
		}
		function Br(e, t, n) {
			for (; e !== null;) {
				var r = e.alternate;
				if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
				e = e.return;
			}
			e !== n && console.error("Expected to find the propagation root when scheduling context work. This error is likely caused by a bug in React. Please file an issue.");
		}
		function Vr(e, t, n, r) {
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
							a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), Br(a.return, n, e), r || (o = null);
							break a;
						}
						a = s.next;
					}
				} else if (i.tag === 18) {
					if (o = i.return, o === null) throw Error("We just came from a parent so we must have had a parent. This is a bug in React.");
					o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Br(o, n, e), o = null;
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
		function Hr(e, t, n, r) {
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
			e !== null && Vr(t, e, n, r), t.flags |= 262144;
		}
		function Ur(e) {
			for (e = e.firstContext; e !== null;) {
				if (!Lh(e.context._currentValue, e.memoizedValue)) return !0;
				e = e.next;
			}
			return !1;
		}
		function Wr(e) {
			a_ = e, o_ = null, e = e.dependencies, e !== null && (e.firstContext = null);
		}
		function Gr(e) {
			return s_ && console.error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."), qr(a_, e);
		}
		function Kr(e, t) {
			return a_ === null && Wr(e), qr(e, t);
		}
		function qr(e, t) {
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
		function Jr() {
			return {
				controller: new c_(),
				data: /* @__PURE__ */ new Map(),
				refCount: 0
			};
		}
		function Yr(e) {
			e.controller.signal.aborted && console.warn("A cache instance was retained after it was already freed. This likely indicates a bug in React."), e.refCount++;
		}
		function Xr(e) {
			e.refCount--, 0 > e.refCount && console.warn("A cache instance was released after it was already freed. This likely indicates a bug in React."), e.refCount === 0 && l_(u_, function() {
				e.controller.abort();
			});
		}
		function Zr(e, t, n) {
			e & 127 ? 0 > E_ && (E_ = f_(), D_ = p_(t), k_ = t, n != null && (A_ = D(n)), (Vb & (Mb | Nb)) !== jb && (w_ = !0, O_ = m_), e = Ru(), t = Lu(), e !== N_ || t !== M_ ? N_ = -1.1 : t !== null && (O_ = m_), j_ = e, M_ = t) : e & 4194048 && 0 > L_ && (L_ = f_(), z_ = p_(t), B_ = t, n != null && (V_ = D(n)), 0 > I_) && (e = Ru(), t = Lu(), (e !== W_ || t !== U_) && (W_ = -1.1), H_ = e, U_ = t);
		}
		function Qr(e) {
			if (0 > E_) {
				E_ = f_(), D_ = e._debugTask == null ? null : e._debugTask, (Vb & (Mb | Nb)) !== jb && (O_ = m_);
				var t = Ru(), n = Lu();
				t !== N_ || n !== M_ ? N_ = -1.1 : n !== null && (O_ = m_), j_ = t, M_ = n;
			}
			0 > L_ && (L_ = f_(), z_ = e._debugTask == null ? null : e._debugTask, 0 > I_) && (e = Ru(), t = Lu(), (e !== W_ || t !== U_) && (W_ = -1.1), H_ = e, U_ = t);
		}
		function $r() {
			var e = x_;
			return x_ = 0, e;
		}
		function ei(e) {
			var t = x_;
			return x_ = e, t;
		}
		function ti(e) {
			var t = x_;
			return x_ += e, t;
		}
		function ni() {
			Z = X = -1.1;
		}
		function ri() {
			var e = X;
			return X = -1.1, e;
		}
		function ii(e) {
			0 <= e && (X = e);
		}
		function ai() {
			var e = S_;
			return S_ = -0, e;
		}
		function oi(e) {
			0 <= e && (S_ = e);
		}
		function si() {
			var e = C_;
			return C_ = null, e;
		}
		function ci() {
			var e = w_;
			return w_ = !1, e;
		}
		function li(e) {
			b_ = f_(), 0 > e.actualStartTime && (e.actualStartTime = b_);
		}
		function ui(e) {
			if (0 <= b_) {
				var t = f_() - b_;
				e.actualDuration += t, e.selfBaseDuration = t, b_ = -1;
			}
		}
		function di(e) {
			if (0 <= b_) {
				var t = f_() - b_;
				e.actualDuration += t, b_ = -1;
			}
		}
		function fi() {
			if (0 <= b_) {
				var e = f_(), t = e - b_;
				b_ = -1, x_ += t, S_ += t, Z = e;
			}
		}
		function pi(e) {
			C_ === null && (C_ = []), C_.push(e), y_ === null && (y_ = []), y_.push(e);
		}
		function mi() {
			b_ = f_(), 0 > X && (X = b_);
		}
		function hi(e) {
			for (var t = e.child; t;) e.actualDuration += t.actualDuration, t = t.sibling;
		}
		function gi(e, t) {
			if (ev === null) {
				var n = ev = [];
				tv = 0, nv = Jl(), rv = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return tv++, t.then(_i, _i), t;
		}
		function _i() {
			if (--tv === 0 && (-1 < L_ || (I_ = -1.1), ev !== null)) {
				rv !== null && (rv.status = "fulfilled");
				var e = ev;
				ev = null, nv = 0, rv = null;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
		}
		function vi(e, t) {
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
		function yi() {
			var e = av.current;
			return e === null ? Hb.pooledCache : e;
		}
		function bi(e, t) {
			t === null ? k(av, av.current, e) : k(av, t.pool, e);
		}
		function xi() {
			var e = yi();
			return e === null ? null : {
				parent: d_._currentValue,
				pool: e
			};
		}
		function Si() {
			return {
				didWarnAboutUncachedPromise: !1,
				thenables: []
			};
		}
		function Ci(e) {
			return e = e.status, e === "fulfilled" || e === "rejected";
		}
		function wi(e, t, n) {
			J.actQueue !== null && (J.didUsePromise = !0);
			var r = e.thenables;
			if (n = r[n], n === void 0 ? r.push(t) : n !== t && (e.didWarnAboutUncachedPromise || (e.didWarnAboutUncachedPromise = !0, console.error("A component was suspended by an uncached promise. Creating promises inside a Client Component or hook is not yet supported, except via a Suspense-compatible library or framework.")), t.then(qt, qt), t = n), t._debugInfo === void 0) {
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
				case "rejected": throw e = t.reason, Di(e), e;
				default:
					if (typeof t.status == "string") t.then(qt, qt);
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
						case "rejected": throw e = t.reason, Di(e), e;
					}
					throw Rv = t, zv = !0, Pv;
			}
		}
		function Ti(e) {
			try {
				return Nv(e);
			} catch (e) {
				throw typeof e == "object" && e && typeof e.then == "function" ? (Rv = e, zv = !0, Pv) : e;
			}
		}
		function Ei() {
			if (Rv === null) throw Error("Expected a suspended thenable. This is a bug in React. Please file an issue.");
			var e = Rv;
			return Rv = null, zv = !1, e;
		}
		function Di(e) {
			if (e === Pv || e === Iv) throw Error("Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.");
		}
		function Oi(e) {
			var t = Hv;
			return e != null && (Hv = t === null ? e : t.concat(e)), t;
		}
		function ki() {
			var e = Hv;
			if (e != null) {
				for (var t = e.length - 1; 0 <= t; t--) if (e[t].name != null) {
					var n = e[t].debugTask;
					if (n != null) return n;
				}
			}
			return null;
		}
		function W(e, t, n) {
			for (var r = Object.keys(e.props), i = 0; i < r.length; i++) {
				var a = r[i];
				if (a !== "children" && a !== "key") {
					t === null && (t = pr(e, n.mode, 0), t._debugInfo = Hv, t.return = n), I(t, function(e) {
						console.error("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", e);
					}, a);
					break;
				}
			}
		}
		function Ai(e) {
			var t = Vv;
			return Vv += 1, Bv === null && (Bv = Si()), wi(Bv, e, t);
		}
		function ji(e, t) {
			t = t.props.ref, e.ref = t === void 0 ? null : t;
		}
		function Mi(e, t) {
			throw t.$$typeof === Cf ? Error("A React Element from an older version of React was rendered. This is not supported. It can happen if:\n- Multiple copies of the \"react\" package is used.\n- A library pre-bundled an old copy of \"react\" or \"react/jsx-runtime\".\n- A compiler tries to \"inline\" JSX instead of using the runtime.") : (e = Object.prototype.toString.call(t), Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead."));
		}
		function Ni(e, t) {
			var n = ki();
			n === null ? Mi(e, t) : n.run(Mi.bind(null, e, t));
		}
		function Pi(e, t) {
			var n = D(e) || "Component";
			Kv[n] || (Kv[n] = !0, t = t.displayName || t.name || "Component", e.tag === 3 ? console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  root.render(%s)", t, t, t) : console.error("Functions are not valid as a React child. This may happen if you return %s instead of <%s /> from render. Or maybe you meant to call this function rather than return it.\n  <%s>{%s}</%s>", t, t, n, t, n));
		}
		function Fi(e, t) {
			var n = ki();
			n === null ? Pi(e, t) : n.run(Pi.bind(null, e, t));
		}
		function Ii(e, t) {
			var n = D(e) || "Component";
			qv[n] || (qv[n] = !0, t = String(t), e.tag === 3 ? console.error("Symbols are not valid as a React child.\n  root.render(%s)", t) : console.error("Symbols are not valid as a React child.\n  <%s>%s</%s>", n, t, n));
		}
		function Li(e, t) {
			var n = ki();
			n === null ? Ii(e, t) : n.run(Ii.bind(null, e, t));
		}
		function Ri(e) {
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
				return e = ur(e, t), e.index = 0, e.sibling = null, e;
			}
			function a(t, n, r) {
				return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
			}
			function o(t) {
				return e && t.alternate === null && (t.flags |= 67108866), t;
			}
			function s(e, t, n, r) {
				return t === null || t.tag !== 6 ? (t = hr(n, e.mode, r), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Hv, t) : (t = i(t, n), t.return = e, t._debugInfo = Hv, t);
			}
			function c(e, t, n, r) {
				var a = n.type;
				return a === Ef ? (t = u(e, t, n.props.children, r, n.key), W(n, t, e), t) : t !== null && (t.elementType === a || ar(t, n) || typeof a == "object" && a && a.$$typeof === Ff && Ti(a) === t.type) ? (t = i(t, n.props), ji(t, n), t.return = e, t._debugOwner = n._owner, t._debugInfo = Hv, t) : (t = pr(n, e.mode, r), ji(t, n), t.return = e, t._debugInfo = Hv, t);
			}
			function l(e, t, n, r) {
				return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = _r(n, e.mode, r), t.return = e, t._debugInfo = Hv, t) : (t = i(t, n.children || []), t.return = e, t._debugInfo = Hv, t);
			}
			function u(e, t, n, r, a) {
				return t === null || t.tag !== 7 ? (t = mr(n, e.mode, r, a), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Hv, t) : (t = i(t, n), t.return = e, t._debugInfo = Hv, t);
			}
			function d(e, t, n) {
				if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = hr("" + t, e.mode, n), t.return = e, t._debugOwner = e, t._debugTask = e._debugTask, t._debugInfo = Hv, t;
				if (typeof t == "object" && t) {
					switch (t.$$typeof) {
						case wf: return n = pr(t, e.mode, n), ji(n, t), n.return = e, e = Oi(t._debugInfo), n._debugInfo = Hv, Hv = e, n;
						case Tf: return t = _r(t, e.mode, n), t.return = e, t._debugInfo = Hv, t;
						case Ff:
							var r = Oi(t._debugInfo);
							return t = Ti(t), e = d(e, t, n), Hv = r, e;
					}
					if (Bf(t) || te(t)) return n = mr(t, e.mode, n, null), n.return = e, n._debugOwner = e, n._debugTask = e._debugTask, e = Oi(t._debugInfo), n._debugInfo = Hv, Hv = e, n;
					if (typeof t.then == "function") return r = Oi(t._debugInfo), e = d(e, Ai(t), n), Hv = r, e;
					if (t.$$typeof === Af) return d(e, Kr(e, t), n);
					Ni(e, t);
				}
				return typeof t == "function" && Fi(e, t), typeof t == "symbol" && Li(e, t), null;
			}
			function p(e, t, n, r) {
				var i = t === null ? null : t.key;
				if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? s(e, t, "" + n, r) : null;
				if (typeof n == "object" && n) {
					switch (n.$$typeof) {
						case wf: return n.key === i ? (i = Oi(n._debugInfo), e = c(e, t, n, r), Hv = i, e) : null;
						case Tf: return n.key === i ? l(e, t, n, r) : null;
						case Ff: return i = Oi(n._debugInfo), n = Ti(n), e = p(e, t, n, r), Hv = i, e;
					}
					if (Bf(n) || te(n)) return i === null ? (i = Oi(n._debugInfo), e = u(e, t, n, r, null), Hv = i, e) : null;
					if (typeof n.then == "function") return i = Oi(n._debugInfo), e = p(e, t, Ai(n), r), Hv = i, e;
					if (n.$$typeof === Af) return p(e, t, Kr(e, n), r);
					Ni(e, n);
				}
				return typeof n == "function" && Fi(e, n), typeof n == "symbol" && Li(e, n), null;
			}
			function m(e, t, n, r, i) {
				if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, s(t, e, "" + r, i);
				if (typeof r == "object" && r) {
					switch (r.$$typeof) {
						case wf: return n = e.get(r.key === null ? n : r.key) || null, e = Oi(r._debugInfo), t = c(t, n, r, i), Hv = e, t;
						case Tf: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
						case Ff:
							var a = Oi(r._debugInfo);
							return r = Ti(r), t = m(e, t, n, r, i), Hv = a, t;
					}
					if (Bf(r) || te(r)) return n = e.get(n) || null, e = Oi(r._debugInfo), t = u(t, n, r, i, null), Hv = e, t;
					if (typeof r.then == "function") return a = Oi(r._debugInfo), t = m(e, t, n, Ai(r), i), Hv = a, t;
					if (r.$$typeof === Af) return m(e, t, n, Kr(t, r), i);
					Ni(t, r);
				}
				return typeof r == "function" && Fi(t, r), typeof r == "symbol" && Li(t, r), null;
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
						I(t, function() {
							console.error("Encountered two children with the same key, `%s`. Keys should be unique so that components maintain their identity across updates. Non-unique keys may cause children to be duplicated and/or omitted — the behavior is unsupported and could change in a future version.", i);
						});
						break;
					case Ff: n = Ti(n), g(e, t, n, r);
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
				if (_ === s.length) return n(i, h), Xg && yr(i, _), u;
				if (h === null) {
					for (; _ < s.length; _++) h = d(i, s[_], c), h !== null && (l = g(i, h, s[_], l), o = a(h, o, _), f === null ? u = h : f.sibling = h, f = h);
					return Xg && yr(i, _), u;
				}
				for (h = r(h); _ < s.length; _++) v = m(h, i, _, s[_], c), v !== null && (l = g(i, v, s[_], l), e && v.alternate !== null && h.delete(v.key === null ? _ : v.key), o = a(v, o, _), f === null ? u = v : f.sibling = v, f = v);
				return e && h.forEach(function(e) {
					return t(i, e);
				}), Xg && yr(i, _), u;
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
				if (y.done) return n(i, f), Xg && yr(i, h), l;
				if (f === null) {
					for (; !y.done; h++, y = s.next()) f = d(i, y.value, c), f !== null && (v = g(i, f, y.value, v), o = a(f, o, h), u === null ? l = f : u.sibling = f, u = f);
					return Xg && yr(i, h), l;
				}
				for (f = r(f); !y.done; h++, y = s.next()) _ = m(f, i, h, y.value, c), _ !== null && (v = g(i, _, y.value, v), e && _.alternate !== null && f.delete(_.key === null ? h : _.key), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _);
				return e && f.forEach(function(e) {
					return t(i, e);
				}), Xg && yr(i, h), l;
			}
			function y(e, r, a, s) {
				if (typeof a == "object" && a && a.type === Ef && a.key === null && (W(a, null, e), a = a.props.children), typeof a == "object" && a) {
					switch (a.$$typeof) {
						case wf:
							var c = Oi(a._debugInfo);
							a: {
								for (var l = a.key; r !== null;) {
									if (r.key === l) {
										if (l = a.type, l === Ef) {
											if (r.tag === 7) {
												n(e, r.sibling), s = i(r, a.props.children), s.return = e, s._debugOwner = a._owner, s._debugInfo = Hv, W(a, s, e), e = s;
												break a;
											}
										} else if (r.elementType === l || ar(r, a) || typeof l == "object" && l && l.$$typeof === Ff && Ti(l) === r.type) {
											n(e, r.sibling), s = i(r, a.props), ji(s, a), s.return = e, s._debugOwner = a._owner, s._debugInfo = Hv, e = s;
											break a;
										}
										n(e, r);
										break;
									}
									t(e, r), r = r.sibling;
								}
								a.type === Ef ? (s = mr(a.props.children, e.mode, s, a.key), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = Hv, W(a, s, e), e = s) : (s = pr(a, e.mode, s), ji(s, a), s.return = e, s._debugInfo = Hv, e = s);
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
								s = _r(c, e.mode, s), s.return = e, e = s;
							}
							return o(e);
						case Ff: return c = Oi(a._debugInfo), a = Ti(a), e = y(e, r, a, s), Hv = c, e;
					}
					if (Bf(a)) return c = Oi(a._debugInfo), e = _(e, r, a, s), Hv = c, e;
					if (te(a)) {
						if (c = Oi(a._debugInfo), l = te(a), typeof l != "function") throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
						var u = l.call(a);
						return u === a ? (e.tag !== 0 || Object.prototype.toString.call(e.type) !== "[object GeneratorFunction]" || Object.prototype.toString.call(u) !== "[object Generator]") && (Wv || console.error("Using Iterators as children is unsupported and will likely yield unexpected results because enumerating a generator mutates it. You may convert it to an array with `Array.from()` or the `[...spread]` operator before rendering. You can also use an Iterable that can iterate multiple times over the same items."), Wv = !0) : a.entries !== l || Uv || (console.error("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), Uv = !0), e = v(e, r, u, s), Hv = c, e;
					}
					if (typeof a.then == "function") return c = Oi(a._debugInfo), e = y(e, r, Ai(a), s), Hv = c, e;
					if (a.$$typeof === Af) return y(e, r, Kr(e, a), s);
					Ni(e, a);
				}
				return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (c = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), s = i(r, c), s.return = e, e = s) : (n(e, r), s = hr(c, e.mode, s), s.return = e, s._debugOwner = e, s._debugTask = e._debugTask, s._debugInfo = Hv, e = s), o(e)) : (typeof a == "function" && Fi(e, a), typeof a == "symbol" && Li(e, a), n(e, r));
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
		function zi(e, t) {
			var n = Bf(e);
			return e = !n && typeof te(e) == "function", n || e ? (n = n ? "array" : "iterable", console.error("A nested %s was passed to row #%s in <SuspenseList />. Wrap it in an additional SuspenseList to configure its revealOrder: <SuspenseList revealOrder=...> ... <SuspenseList revealOrder=...>{%s}</SuspenseList> ... </SuspenseList>", n, t, n), !1) : !0;
		}
		function Bi(e) {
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
		function Vi(e, t) {
			e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
				baseState: e.baseState,
				firstBaseUpdate: e.firstBaseUpdate,
				lastBaseUpdate: e.lastBaseUpdate,
				shared: e.shared,
				callbacks: null
			});
		}
		function Hi(e) {
			return {
				lane: e,
				tag: Xv,
				payload: null,
				callback: null,
				next: null
			};
		}
		function Ui(e, t, n) {
			var r = e.updateQueue;
			if (r === null) return null;
			if (r = r.shared, ny === r && !ty) {
				var i = D(e);
				console.error("An update (setState, replaceState, or forceUpdate) was scheduled from inside an update function. Update functions should be pure, with zero side-effects. Consider using componentDidUpdate or a callback.\n\nPlease update the following component: %s", i), ty = !0;
			}
			return (Vb & Mb) === jb ? (Qn(e, r, t, n), nr(e)) : (i = r.pending, i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = nr(e), tr(e, null, n), t);
		}
		function Wi(e, t, n) {
			if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, je(e, n);
			}
		}
		function Gi(e, t) {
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
		function Ki() {
			if (ry) {
				var e = rv;
				if (e !== null) throw e;
			}
		}
		function qi(e, t, n, r) {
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
		function Ji(e, t) {
			if (typeof e != "function") throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + e);
			e.call(t);
		}
		function Yi(e, t) {
			var n = e.shared.hiddenCallbacks;
			if (n !== null) for (e.shared.hiddenCallbacks = null, e = 0; e < n.length; e++) Ji(n[e], t);
		}
		function Xi(e, t) {
			var n = e.callbacks;
			if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ji(n[e], t);
		}
		function Zi(e, t) {
			var n = ox;
			k(ay, n, e), k(iy, t, e), ox = n | t.baseLanes;
		}
		function Qi(e) {
			k(ay, ox, e), k(iy, iy.current, e);
		}
		function $i(e) {
			ox = ay.current, re(iy, e), re(ay, e);
		}
		function ea(e) {
			var t = e.alternate;
			k(uy, uy.current & cy, e), k(oy, e, e), sy === null && (t === null || iy.current !== null || t.memoizedState !== null) && (sy = e);
		}
		function ta(e) {
			k(uy, uy.current, e), k(oy, e, e), sy === null && (sy = e);
		}
		function na(e) {
			e.tag === 22 ? (k(uy, uy.current, e), k(oy, e, e), sy === null && (sy = e)) : ra(e);
		}
		function ra(e) {
			k(uy, uy.current, e), k(oy, oy.current, e);
		}
		function ia(e) {
			re(oy, e), sy === e && (sy = null), re(uy, e);
		}
		function aa(e) {
			for (var t = e; t !== null;) {
				if (t.tag === 13) {
					var n = t.memoizedState;
					if (n !== null && (n = n.dehydrated, n === null || sd(n) || cd(n))) return t;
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
		function oa() {
			var e = $;
			My === null ? My = [e] : My.push(e);
		}
		function G() {
			var e = $;
			if (My !== null && (Ny++, My[Ny] !== e)) {
				var t = D(Q);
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
		function sa(e) {
			e == null || Bf(e) || console.error("%s received a final argument that is not an array (instead, received `%s`). When specified, the final argument must be an array.", $, typeof e);
		}
		function ca() {
			var e = D(Q);
			by.has(e) || (by.add(e), console.error("ReactDOM.useFormState has been renamed to React.useActionState. Please update %s to use React.useActionState.", e));
		}
		function la() {
			throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.");
		}
		function ua(e, t) {
			if (Py) return !1;
			if (t === null) return console.error("%s received a final argument during this render, but not during the previous render. Even though the final argument is optional, its type cannot change between renders.", $), !1;
			e.length !== t.length && console.error("The final argument passed to %s changed size between renders. The order and size of this array must remain constant.\n\nPrevious: %s\nIncoming: %s", $, "[" + t.join(", ") + "]", "[" + e.join(", ") + "]");
			for (var n = 0; n < t.length && n < e.length; n++) if (!Lh(e[n], t[n])) return !1;
			return !0;
		}
		function da(e, t, n, r, i, a) {
			xy = a, Q = t, My = e === null ? null : e._debugHookTypes, Ny = -1, Py = e !== null && e.type !== t.type, (Object.prototype.toString.call(n) === "[object AsyncFunction]" || Object.prototype.toString.call(n) === "[object AsyncGeneratorFunction]") && (a = D(Q), yy.has(a) || (yy.add(a), console.error("%s is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server.", a === null ? "An unknown Component" : "<" + a + ">"))), t.memoizedState = null, t.updateQueue = null, t.lanes = 0, J.H = e !== null && e.memoizedState !== null ? Ry : My === null ? Iy : Ly, Ey = a = (t.mode & Pg) !== Y;
			var o = _v(n, r, i);
			if (Ey = !1, Ty && (o = pa(t, n, r, i)), a) {
				z(!0);
				try {
					o = pa(t, n, r, i);
				} finally {
					z(!1);
				}
			}
			return fa(e, t), o;
		}
		function fa(e, t) {
			t._debugHookTypes = My, t.dependencies === null ? ky !== null && (t.dependencies = {
				lanes: 0,
				firstContext: null,
				_debugThenableState: ky
			}) : t.dependencies._debugThenableState = ky, J.H = Fy;
			var n = Sy !== null && Sy.next !== null;
			if (xy = 0, My = $ = Cy = Sy = Q = null, Ny = -1, e !== null && (e.flags & 65011712) != (t.flags & 65011712) && console.error("Internal React error: Expected static flag was missing. Please notify the React team."), wy = !1, Oy = 0, ky = null, n) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
			e === null || ib || (e = e.dependencies, e !== null && Ur(e) && (ib = !0)), zv ? (zv = !1, e = !0) : e = !1, e && (t = D(t) || "Unknown", vy.has(t) || yy.has(t) || (vy.add(t), console.error("`use` was called from inside a try/catch block. This is not allowed and can lead to unexpected behavior. To handle errors triggered by `use`, wrap your component in a error boundary.")));
		}
		function pa(e, t, n, r) {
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
		function ma() {
			var e = J.H, t = e.useState()[0];
			return t = typeof t.then == "function" ? xa(t) : t, e = e.useState()[0], (Sy === null ? null : Sy.memoizedState) !== e && (Q.flags |= 1024), t;
		}
		function ha() {
			var e = Dy !== 0;
			return Dy = 0, e;
		}
		function ga(e, t, n) {
			t.updateQueue = e.updateQueue, t.flags = (t.mode & Fg) === Y ? t.flags & -2053 : t.flags & -402655237, e.lanes &= ~n;
		}
		function _a(e) {
			if (wy) {
				for (e = e.memoizedState; e !== null;) {
					var t = e.queue;
					t !== null && (t.pending = null), e = e.next;
				}
				wy = !1;
			}
			xy = 0, My = Cy = Sy = Q = null, Ny = -1, $ = null, Ty = !1, Oy = Dy = 0, ky = null;
		}
		function va() {
			var e = {
				memoizedState: null,
				baseState: null,
				baseQueue: null,
				queue: null,
				next: null
			};
			return Cy === null ? Q.memoizedState = Cy = e : Cy = Cy.next = e, Cy;
		}
		function ya() {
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
		function ba() {
			return {
				lastEffect: null,
				events: null,
				stores: null,
				memoCache: null
			};
		}
		function xa(e) {
			var t = Oy;
			return Oy += 1, ky === null && (ky = Si()), e = wi(ky, e, t), t = Q, (Cy === null ? t.memoizedState : Cy.next) === null && (t = t.alternate, J.H = t !== null && t.memoizedState !== null ? Ry : Iy), e;
		}
		function Sa(e) {
			if (typeof e == "object" && e) {
				if (typeof e.then == "function") return xa(e);
				if (e.$$typeof === Af) return Gr(e);
			}
			throw Error("An unsupported type was passed to use(): " + String(e));
		}
		function Ca(e) {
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
			}, n === null && (n = ba(), Q.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0 || Py) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Lf;
			else n.length !== e && console.error("Expected a constant size argument for each invocation of useMemoCache. The previous cache was allocated with size %s but size %s was requested.", n.length, e);
			return t.index++, n;
		}
		function wa(e, t) {
			return typeof t == "function" ? t(e) : t;
		}
		function Ta(e, t, n) {
			var r = va();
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
			}, r.queue = e, e = e.dispatch = No.bind(null, Q, e), [r.memoizedState, e];
		}
		function Ea(e) {
			return Da(ya(), Sy, e);
		}
		function Da(e, t, n) {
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
		function Oa(e) {
			var t = ya(), n = t.queue;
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
		function ka(e, t, n) {
			var r = Q, i = va();
			if (Xg) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				var a = n();
				gy || a === n() || (console.error("The result of getServerSnapshot should be cached to avoid an infinite loop"), gy = !0);
			} else {
				if (a = t(), gy || (n = t(), Lh(a, n) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), gy = !0)), Hb === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				Wb & 127 || ja(r, t, a);
			}
			return i.memoizedState = a, n = {
				value: a,
				getSnapshot: t
			}, i.queue = n, io(Na.bind(null, r, n, e), [e]), r.flags |= 2048, eo(fy | hy, { destroy: void 0 }, Ma.bind(null, r, n, a, t), null), a;
		}
		function Aa(e, t, n) {
			var r = Q, i = ya(), a = Xg;
			if (a) {
				if (n === void 0) throw Error("Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering.");
				n = n();
			} else if (n = t(), !gy) {
				var o = t();
				Lh(n, o) || (console.error("The result of getSnapshot should be cached to avoid an infinite loop"), gy = !0);
			}
			if ((o = !Lh((Sy || i).memoizedState, n)) && (i.memoizedState = n, ib = !0), i = i.queue, ro(2048, hy, Na.bind(null, r, i, e), [e]), i.getSnapshot !== t || o || Cy !== null && Cy.memoizedState.tag & fy) {
				if (r.flags |= 2048, eo(fy | hy, { destroy: void 0 }, Ma.bind(null, r, i, n, t), null), Hb === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
				a || xy & 127 || ja(r, t, n);
			}
			return n;
		}
		function ja(e, t, n) {
			e.flags |= 16384, e = {
				getSnapshot: t,
				value: n
			}, t = Q.updateQueue, t === null ? (t = ba(), Q.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
		}
		function Ma(e, t, n, r) {
			t.value = n, t.getSnapshot = r, Pa(t) && Fa(e);
		}
		function Na(e, t, n) {
			return n(function() {
				Pa(t) && (Zr(2, "updateSyncExternalStore()", e), Fa(e));
			});
		}
		function Pa(e) {
			var t = e.getSnapshot;
			e = e.value;
			try {
				var n = t();
				return !Lh(e, n);
			} catch {
				return !0;
			}
		}
		function Fa(e) {
			var t = er(e, 2);
			t !== null && Kc(t, e, 2);
		}
		function Ia(e) {
			var t = va();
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
				lastRenderedReducer: wa,
				lastRenderedState: e
			}, t;
		}
		function La(e) {
			e = Ia(e);
			var t = e.queue, n = Po.bind(null, Q, t);
			return t.dispatch = n, [e.memoizedState, n];
		}
		function Ra(e) {
			var t = va();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Io.bind(null, Q, !0, n), n.dispatch = t, [e, t];
		}
		function za(e, t) {
			return Ba(ya(), Sy, e, t);
		}
		function Ba(e, t, n, r) {
			return e.baseState = n, Da(e, Sy, typeof r == "function" ? r : wa);
		}
		function Va(e, t) {
			var n = ya();
			return Sy === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ba(n, Sy, e, t);
		}
		function Ha(e, t, n, r, i) {
			if (Lo(e)) throw Error("Cannot update form state while rendering.");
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
				J.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, Ua(t, a)) : (a.next = n.next, t.pending = n.next = a);
			}
		}
		function Ua(e, t) {
			var n = t.action, r = t.payload, i = e.state;
			if (t.isTransition) {
				var a = J.T, o = {};
				o._updatedFibers = /* @__PURE__ */ new Set(), J.T = o;
				try {
					var s = n(i, r), c = J.S;
					c !== null && c(o, s), Wa(e, t, s);
				} catch (n) {
					Ka(e, t, n);
				} finally {
					a !== null && o.types !== null && (a.types !== null && a.types !== o.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), a.types = o.types), J.T = a, a === null && o._updatedFibers && (e = o._updatedFibers.size, o._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
				}
			} else try {
				o = n(i, r), Wa(e, t, o);
			} catch (n) {
				Ka(e, t, n);
			}
		}
		function Wa(e, t, n) {
			typeof n == "object" && n && typeof n.then == "function" ? (J.asyncTransitions++, n.then(xo, xo), n.then(function(n) {
				Ga(e, t, n);
			}, function(n) {
				return Ka(e, t, n);
			}), t.isTransition || console.error("An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an `action` or `formAction` prop.")) : Ga(e, t, n);
		}
		function Ga(e, t, n) {
			t.status = "fulfilled", t.value = n, qa(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ua(e, n)));
		}
		function Ka(e, t, n) {
			var r = e.pending;
			if (e.pending = null, r !== null) {
				r = r.next;
				do
					t.status = "rejected", t.reason = n, qa(t), t = t.next;
				while (t !== r);
			}
			e.action = null;
		}
		function qa(e) {
			e = e.listeners;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
		function Ja(e, t) {
			return t;
		}
		function Ya(e, t) {
			if (Xg) {
				var n = Hb.formState;
				if (n !== null) {
					a: {
						var r = Q;
						if (Xg) {
							if (Yg) {
								b: {
									for (var i = Yg, a = e_; i.nodeType !== 8;) if (!a || (i = ud(i.nextSibling), i === null)) {
										i = null;
										break b;
									}
									a = i.data, i = a === zS || a === BS ? i : null;
								}
								if (i) {
									Yg = ud(i.nextSibling), r = i.data === zS;
									break a;
								}
							}
							kr(r);
						}
						r = !1;
					}
					r && (t = n[0]);
				}
			}
			return n = va(), n.memoizedState = n.baseState = t, r = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Ja,
				lastRenderedState: t
			}, n.queue = r, n = Po.bind(null, Q, r), r.dispatch = n, r = Ia(!1), a = Io.bind(null, Q, !1, r.queue), r = va(), i = {
				state: t,
				dispatch: null,
				action: e,
				pending: null
			}, r.queue = i, n = Ha.bind(null, Q, i, a, n), i.dispatch = n, r.memoizedState = e, [
				t,
				n,
				!1
			];
		}
		function Xa(e) {
			return Za(ya(), Sy, e);
		}
		function Za(e, t, n) {
			if (t = Da(e, t, Ja)[0], e = Ea(wa)[0], typeof t == "object" && t && typeof t.then == "function") try {
				var r = xa(t);
			} catch (e) {
				throw e === Pv ? Iv : e;
			}
			else r = t;
			t = ya();
			var i = t.queue, a = i.dispatch;
			return n !== t.memoizedState && (Q.flags |= 2048, eo(fy | hy, { destroy: void 0 }, Qa.bind(null, i, n), null)), [
				r,
				a,
				e
			];
		}
		function Qa(e, t) {
			e.action = t;
		}
		function $a(e) {
			var t = ya(), n = Sy;
			if (n !== null) return Za(t, n, e);
			ya(), t = t.memoizedState, n = ya();
			var r = n.queue.dispatch;
			return n.memoizedState = e, [
				t,
				r,
				!1
			];
		}
		function eo(e, t, n, r) {
			return e = {
				tag: e,
				create: n,
				deps: r,
				inst: t,
				next: null
			}, t = Q.updateQueue, t === null && (t = ba(), Q.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
		}
		function to(e) {
			var t = va();
			return e = { current: e }, t.memoizedState = e;
		}
		function no(e, t, n, r) {
			var i = va();
			Q.flags |= e, i.memoizedState = eo(fy | t, { destroy: void 0 }, n, r === void 0 ? null : r);
		}
		function ro(e, t, n, r) {
			var i = ya();
			r = r === void 0 ? null : r;
			var a = i.memoizedState.inst;
			Sy !== null && r !== null && ua(r, Sy.memoizedState.deps) ? i.memoizedState = eo(t, a, n, r) : (Q.flags |= e, i.memoizedState = eo(fy | t, a, n, r));
		}
		function io(e, t) {
			(Q.mode & Fg) === Y ? no(8390656, hy, e, t) : no(276826112, hy, e, t);
		}
		function ao(e) {
			Q.flags |= 4;
			var t = Q.updateQueue;
			if (t === null) t = ba(), Q.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}
		function oo(e) {
			var t = va(), n = { impl: e };
			return t.memoizedState = n, function() {
				if ((Vb & Mb) !== jb) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return n.impl.apply(void 0, arguments);
			};
		}
		function K(e) {
			var t = ya().memoizedState;
			return ao({
				ref: t,
				nextImpl: e
			}), function() {
				if ((Vb & Mb) !== jb) throw Error("A function wrapped in useEffectEvent can't be called during rendering.");
				return t.impl.apply(void 0, arguments);
			};
		}
		function so(e, t) {
			var n = 4194308;
			return (Q.mode & Fg) !== Y && (n |= 134217728), no(n, my, e, t);
		}
		function co(e, t) {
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
		function lo(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]);
			var r = 4194308;
			(Q.mode & Fg) !== Y && (r |= 134217728), no(r, my, co.bind(null, t, e), n);
		}
		function uo(e, t, n) {
			typeof t != "function" && console.error("Expected useImperativeHandle() second argument to be a function that creates a handle. Instead received: %s.", t === null ? "null" : typeof t), n = n == null ? null : n.concat([e]), ro(4, my, co.bind(null, t, e), n);
		}
		function fo(e, t) {
			return va().memoizedState = [e, t === void 0 ? null : t], e;
		}
		function po(e, t) {
			var n = ya();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			return t !== null && ua(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
		}
		function mo(e, t) {
			var n = va();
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
		function ho(e, t) {
			var n = ya();
			t = t === void 0 ? null : t;
			var r = n.memoizedState;
			if (t !== null && ua(t, r[1])) return r[0];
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
		function go(e, t) {
			return yo(va(), e, t);
		}
		function _o(e, t) {
			return bo(ya(), Sy.memoizedState, e, t);
		}
		function vo(e, t) {
			var n = ya();
			return Sy === null ? yo(n, e, t) : bo(n, Sy.memoizedState, e, t);
		}
		function yo(e, t, n) {
			return n === void 0 || xy & 1073741824 && !(Wb & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Gc(), Q.lanes |= e, cx |= e, n);
		}
		function bo(e, t, n, r) {
			return Lh(n, t) ? n : iy.current === null ? !(xy & 42) || xy & 1073741824 && !(Wb & 261930) ? (ib = !0, e.memoizedState = n) : (e = Gc(), Q.lanes |= e, cx |= e, t) : (e = yo(e, n, r), Lh(e, t) || (ib = !0), e);
		}
		function xo() {
			J.asyncTransitions--;
		}
		function So(e, t, n, r, i) {
			var a = Vf.p;
			Vf.p = a !== 0 && a < Fp ? a : Fp;
			var o = J.T, s = {};
			s._updatedFibers = /* @__PURE__ */ new Set(), J.T = s, Io(e, !1, t, n);
			try {
				var c = i(), l = J.S;
				if (l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function") {
					J.asyncTransitions++, c.then(xo, xo);
					var u = vi(c, r);
					Fo(e, t, u, Wc(e));
				} else Fo(e, t, r, Wc(e));
			} catch (n) {
				Fo(e, t, {
					then: function() {},
					status: "rejected",
					reason: n
				}, Wc(e));
			} finally {
				Vf.p = a, o !== null && s.types !== null && (o.types !== null && o.types !== s.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), o.types = s.types), J.T = o, o === null && s._updatedFibers && (e = s._updatedFibers.size, s._updatedFibers.clear(), 10 < e && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."));
			}
		}
		function Co(e, t, n, r) {
			if (e.tag !== 5) throw Error("Expected the form instance to be a HostComponent. This is a bug in React.");
			var i = wo(e).queue;
			Qr(e), So(e, i, t, yC, n === null ? u : function() {
				return To(e), n(r);
			});
		}
		function wo(e) {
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
					lastRenderedReducer: wa,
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
					lastRenderedReducer: wa,
					lastRenderedState: n
				},
				next: null
			}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
		}
		function To(e) {
			J.T === null && console.error("requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.");
			var t = wo(e);
			t.next === null && (t = e.alternate.memoizedState), Fo(e, t.next.queue, {}, Wc(e));
		}
		function Eo() {
			var e = Ia(!1);
			return e = So.bind(null, Q, e.queue, !0, !1), va().memoizedState = e, [!1, e];
		}
		function Do() {
			var e = Ea(wa)[0], t = ya().memoizedState;
			return [typeof e == "boolean" ? e : xa(e), t];
		}
		function Oo() {
			var e = Oa(wa)[0], t = ya().memoizedState;
			return [typeof e == "boolean" ? e : xa(e), t];
		}
		function ko() {
			return Gr(bC);
		}
		function Ao() {
			var e = va(), t = Hb.identifierPrefix;
			if (Xg) {
				var n = qg, r = Kg;
				n = (r & ~(1 << 32 - Op(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Dy++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Ay++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		}
		function jo() {
			return va().memoizedState = Mo.bind(null, Q);
		}
		function Mo(e, t) {
			for (var n = e.return; n !== null;) {
				switch (n.tag) {
					case 24:
					case 3:
						var r = Wc(n), i = Hi(r), a = Ui(n, i, r);
						a !== null && (Zr(r, "refresh()", e), Kc(a, n, r), Wi(a, n, r)), e = Jr(), t != null && a !== null && console.error("The seed argument is not enabled outside experimental channels."), i.payload = { cache: e };
						return;
				}
				n = n.return;
			}
		}
		function No(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = Wc(e);
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			Lo(e) ? Ro(t, i) : (i = $n(e, t, i, r), i !== null && (Zr(r, "dispatch()", e), Kc(i, e, r), zo(i, t, r)));
		}
		function Po(e, t, n) {
			var r = arguments;
			typeof r[3] == "function" && console.error("State updates from the useState() and useReducer() Hooks don't support the second callback argument. To execute a side effect after rendering, declare it in the component body with useEffect()."), r = Wc(e), Fo(e, t, n, r) && Zr(r, "setState()", e);
		}
		function Fo(e, t, n, r) {
			var i = {
				lane: r,
				revertLane: 0,
				gesture: null,
				action: n,
				hasEagerState: !1,
				eagerState: null,
				next: null
			};
			if (Lo(e)) Ro(t, i);
			else {
				var a = e.alternate;
				if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) {
					var o = J.H;
					J.H = Vy;
					try {
						var s = t.lastRenderedState, c = a(s, n);
						if (i.hasEagerState = !0, i.eagerState = c, Lh(c, s)) return Qn(e, t, i, 0), Hb === null && Zn(), !1;
					} catch {} finally {
						J.H = o;
					}
				}
				if (n = $n(e, t, i, r), n !== null) return Kc(n, e, r), zo(n, t, r), !0;
			}
			return !1;
		}
		function Io(e, t, n, r) {
			if (J.T === null && nv === 0 && console.error("An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition."), r = {
				lane: 2,
				revertLane: Jl(),
				gesture: null,
				action: r,
				hasEagerState: !1,
				eagerState: null,
				next: null
			}, Lo(e)) {
				if (t) throw Error("Cannot update optimistic state while rendering.");
				console.error("Cannot call startTransition while rendering.");
			} else t = $n(e, n, r, 2), t !== null && (Zr(2, "setOptimistic()", e), Kc(t, e, 2));
		}
		function Lo(e) {
			var t = e.alternate;
			return e === Q || t !== null && t === Q;
		}
		function Ro(e, t) {
			Ty = wy = !0;
			var n = e.pending;
			n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
		}
		function zo(e, t, n) {
			if (n & 4194048) {
				var r = t.lanes;
				r &= e.pendingLanes, n |= r, t.lanes = n, je(e, n);
			}
		}
		function Bo(e) {
			if (e !== null && typeof e != "function") {
				var t = String(e);
				$y.has(t) || ($y.add(t), console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", e));
			}
		}
		function Vo(e, t, n, r) {
			var i = e.memoizedState, a = n(r, i);
			if (e.mode & Pg) {
				z(!0);
				try {
					a = n(r, i);
				} finally {
					z(!1);
				}
			}
			a === void 0 && (t = E(t) || "Component", Yy.has(t) || (Yy.add(t), console.error("%s.getDerivedStateFromProps(): A valid state object (or null) must be returned. You have returned undefined.", t))), i = a == null ? i : q({}, i, a), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
		}
		function Ho(e, t, n, r, i, a, o) {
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
				return n === void 0 && console.error("%s.shouldComponentUpdate(): Returned undefined instead of a boolean value. Make sure to return true or false.", E(t) || "Component"), n;
			}
			return t.prototype && t.prototype.isPureReactComponent ? !Cn(n, r) || !Cn(i, a) : !0;
		}
		function Uo(e, t, n, r) {
			var i = t.state;
			typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== i && (e = D(e) || "Component", Wy.has(e) || (Wy.add(e), console.error("%s.componentWillReceiveProps(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", e)), eb.enqueueReplaceState(t, t.state, null));
		}
		function Wo(e, t) {
			var n = t;
			if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
			if (e = e.defaultProps) for (var i in n === t && (n = q({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
			return n;
		}
		function Go(e) {
			ag(e), console.warn("%s\n\n%s\n", tb ? "An error occurred in the <" + tb + "> component." : "An error occurred in one of your React components.", "Consider adding an error boundary to your tree to customize error handling behavior.\nVisit https://react.dev/link/error-boundaries to learn more about error boundaries.");
		}
		function Ko(e) {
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
		function qo(e) {
			ag(e);
		}
		function Jo(e, t) {
			try {
				tb = t.source ? D(t.source) : null, nb = null;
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
		function Yo(e, t, n) {
			try {
				tb = n.source ? D(n.source) : null, nb = D(t);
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
		function Xo(e, t, n) {
			return n = Hi(n), n.tag = $v, n.payload = { element: null }, n.callback = function() {
				I(t.source, Jo, e, t);
			}, n;
		}
		function Zo(e) {
			return e = Hi(e), e.tag = $v, e;
		}
		function Qo(e, t, n, r) {
			var i = n.type.getDerivedStateFromError;
			if (typeof i == "function") {
				var a = r.value;
				e.payload = function() {
					return i(a);
				}, e.callback = function() {
					or(n), I(r.source, Yo, t, n, r);
				};
			}
			var o = n.stateNode;
			o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
				or(n), I(r.source, Yo, t, n, r), typeof i != "function" && (Cx === null ? Cx = /* @__PURE__ */ new Set([this]) : Cx.add(this)), Tv(this, r), typeof i == "function" || !(n.lanes & 2) && console.error("%s: Error boundaries should implement getDerivedStateFromError(). In that method, return a state update to display an error message or fallback UI.", D(n) || "Unknown");
			});
		}
		function $o(e, t, n, r, i) {
			if (n.flags |= 32768, Dp && Il(e, i), typeof r == "object" && r && typeof r.then == "function") {
				if (t = n.alternate, t !== null && Hr(t, n, i, !0), Xg && (Zg = !0), n = oy.current, n !== null) {
					switch (n.tag) {
						case 31:
						case 13: return sy === null ? ol() : n.alternate === null && sx === Pb && (sx = Lb), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Lv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Dl(e, r, i)), !1;
						case 22: return n.flags |= 65536, r === Lv ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
							transitions: null,
							markerInstances: null,
							retryQueue: /* @__PURE__ */ new Set([r])
						}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Dl(e, r, i)), !1;
					}
					throw Error("Unexpected Suspense handler tag (" + n.tag + "). This is a bug in React.");
				}
				return Dl(e, r, i), ol(), !1;
			}
			if (Xg) return Zg = !0, t = oy.current, t === null ? (r !== t_ && Fr(vr(Error("There was an error while hydrating but React was able to recover by instead client rendering the entire root.", { cause: r }), n)), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = vr(r, n), i = Xo(e.stateNode, r, i), Gi(e, i), sx !== Rb && (sx = Ib)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== t_ && Fr(vr(Error("There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.", { cause: r }), n))), !1;
			var a = vr(Error("There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.", { cause: r }), n);
			if (px === null ? px = [a] : px.push(a), sx !== Rb && (sx = Ib), t === null) return !0;
			r = vr(r, n), n = t;
			do {
				switch (n.tag) {
					case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Xo(n.stateNode, r, e), Gi(n, e), !1;
					case 1: if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (Cx === null || !Cx.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Zo(i), Qo(i, e, n, r), Gi(n, i), !1;
				}
				n = n.return;
			} while (n !== null);
			return !1;
		}
		function es(e, t, n, r) {
			t.child = e === null ? Yv(t, null, n, r) : Jv(t, e.child, n, r);
		}
		function ts(e, t, n, r, i) {
			n = n.render;
			var a = t.ref;
			if ("ref" in r) {
				var o = {};
				for (var s in r) s !== "ref" && (o[s] = r[s]);
			} else o = r;
			return Wr(t), r = da(e, t, n, o, a, i), s = ha(), e !== null && !ib ? (ga(e, t, i), Ts(e, t, i)) : (Xg && s && xr(t), t.flags |= 1, es(e, t, r, i), t.child);
		}
		function ns(e, t, n, r, i) {
			if (e === null) {
				var a = n.type;
				return typeof a == "function" && !lr(a) && a.defaultProps === void 0 && n.compare === null ? (n = rr(a), t.tag = 15, t.type = n, hs(t, a), rs(e, t, n, r, i)) : (e = fr(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
			}
			if (a = e.child, !Es(e, i)) {
				var o = a.memoizedProps;
				if (n = n.compare, n = n === null ? Cn : n, n(o, r) && e.ref === t.ref) return Ts(e, t, i);
			}
			return t.flags |= 1, e = ur(a, r), e.ref = t.ref, e.return = t, t.child = e;
		}
		function rs(e, t, n, r, i) {
			if (e !== null) {
				var a = e.memoizedProps;
				if (Cn(a, r) && e.ref === t.ref && t.type === e.type) {
					if (ib = !1, t.pendingProps = r = a, Es(e, i)) e.flags & 131072 && (ib = !0);
					else return t.lanes = e.lanes, Ts(e, t, i);
				}
			}
			return ds(e, t, n, r, i);
		}
		function is(e, t, n, r) {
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
					return os(e, t, a, n, r);
				}
				if (n & 536870912) t.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, e !== null && bi(t, a === null ? null : a.cachePool), a === null ? Qi(t) : Zi(t, a), na(t);
				else return r = t.lanes = 536870912, os(e, t, a === null ? n : a.baseLanes | n, n, r);
			} else a === null ? (e !== null && bi(t, null), Qi(t), ra(t)) : (bi(t, a.cachePool), Zi(t, a), ra(t), t.memoizedState = null);
			return es(e, t, i, n), t.child;
		}
		function as(e, t) {
			return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
				_visibility: wg,
				_pendingMarkers: null,
				_retryCache: null,
				_transitions: null
			}), t.sibling;
		}
		function os(e, t, n, r, i) {
			var a = yi();
			return a = a === null ? null : {
				parent: d_._currentValue,
				pool: a
			}, t.memoizedState = {
				baseLanes: n,
				cachePool: a
			}, e !== null && bi(t, null), Qi(t), na(t), e !== null && Hr(e, t, r, !0), t.childLanes = i, null;
		}
		function ss(e, t) {
			var n = t.hidden;
			return n !== void 0 && console.error("<Activity> doesn't accept a hidden prop. Use mode=\"hidden\" instead.\n- <Activity %s>\n+ <Activity %s>", !0 === n ? "hidden" : !1 === n ? "hidden={false}" : "hidden={...}", n ? "mode=\"hidden\"" : "mode=\"visible\""), t = bs({
				mode: t.mode,
				children: t.children
			}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
		}
		function cs(e, t, n) {
			return Jv(t, e.child, null, n), e = ss(t, t.pendingProps), e.flags |= 2, ia(t), t.memoizedState = null, e;
		}
		function ls(e, t, n) {
			var r = t.pendingProps, i = !!(t.flags & 128);
			if (t.flags &= -129, e === null) {
				if (Xg) {
					if (r.mode === "hidden") return e = ss(t, r), t.lanes = 536870912, as(null, e);
					if (ta(t), (e = Yg) ? (n = od(e, e_), n = n !== null && n.data === kS ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: Cr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = gr(n), r.return = t, t.child = r, Jg = t, Yg = null)) : n = null, n === null) throw Or(t, e), kr(t);
					return t.lanes = 536870912, null;
				}
				return ss(t, r);
			}
			var a = e.memoizedState;
			if (a !== null) {
				var o = a.dehydrated;
				if (ta(t), i) {
					if (t.flags & 256) t.flags &= -257, t = cs(e, t, n);
					else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
					else throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
				} else if (Dr(), n & 536870912 && al(t), ib || Hr(e, t, n, !1), i = (n & e.childLanes) !== 0, ib || i) {
					if (r = Hb, r !== null && (o = Me(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, er(e, o), Kc(r, e, o), rb;
					ol(), t = cs(e, t, n);
				} else e = a.treeContext, Yg = ud(o.nextSibling), Jg = t, Xg = !0, $g = null, Zg = !1, Qg = null, e_ = !1, e !== null && wr(t, e), t = ss(t, r), t.flags |= 4096;
				return t;
			}
			return a = e.child, r = {
				mode: r.mode,
				children: r.children
			}, n & 536870912 && (n & e.lanes) !== 0 && al(t), e = ur(a, r), e.ref = t.ref, t.child = e, e.return = t, e;
		}
		function us(e, t) {
			var n = t.ref;
			if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
			else {
				if (typeof n != "function" && typeof n != "object") throw Error("Expected ref to be a function, an object returned by React.createRef(), or undefined/null.");
				(e === null || e.ref !== n) && (t.flags |= 4194816);
			}
		}
		function ds(e, t, n, r, i) {
			if (n.prototype && typeof n.prototype.render == "function") {
				var a = E(n) || "Unknown";
				ab[a] || (console.error("The <%s /> component appears to have a render method, but doesn't extend React.Component. This is likely to cause errors. Change %s to extend React.Component instead.", a, a), ab[a] = !0);
			}
			return t.mode & Pg && ov.recordLegacyContextWarning(t, null), e === null && (hs(t, t.type), n.contextTypes && (a = E(n) || "Unknown", sb[a] || (sb[a] = !0, console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with React.useContext() instead. (https://react.dev/link/legacy-context)", a)))), Wr(t), n = da(e, t, n, r, void 0, i), r = ha(), e !== null && !ib ? (ga(e, t, i), Ts(e, t, i)) : (Xg && r && xr(t), t.flags |= 1, es(e, t, n, i), t.child);
		}
		function fs(e, t, n, r, i, a) {
			return Wr(t), Ny = -1, Py = e !== null && e.type !== t.type, t.updateQueue = null, n = pa(t, r, n, i), fa(e, t), r = ha(), e !== null && !ib ? (ga(e, t, a), Ts(e, t, a)) : (Xg && r && xr(t), t.flags |= 1, es(e, t, n, a), t.child);
		}
		function ps(e, t, n, r, i) {
			switch (s(t)) {
				case !1:
					var a = t.stateNode, o = new t.type(t.memoizedProps, a.context).state;
					a.updater.enqueueSetState(a, o, null);
					break;
				case !0:
					t.flags |= 128, t.flags |= 65536, a = Error("Simulated error coming from DevTools");
					var c = i & -i;
					if (t.lanes |= c, o = Hb, o === null) throw Error("Expected a work-in-progress root. This is a bug in React. Please file an issue.");
					c = Zo(c), Qo(c, o, t, vr(a, t)), Gi(t, c);
			}
			if (Wr(t), t.stateNode === null) {
				if (o = kg, a = n.contextType, "contextType" in n && a !== null && (a === void 0 || a.$$typeof !== Af) && !Qy.has(n) && (Qy.add(n), c = a === void 0 ? " However, it is set to undefined. This can be caused by a typo or by mixing up named and default imports. This can also happen due to a circular dependency, so try moving the createContext() call to a separate file." : typeof a == "object" ? a.$$typeof === kf ? " Did you accidentally pass the Context.Consumer instead?" : " However, it is set to an object with keys {" + Object.keys(a).join(", ") + "}." : " However, it is set to a " + typeof a + ".", console.error("%s defines an invalid contextType. contextType should point to the Context object returned by React.createContext().%s", E(n) || "Component", c)), typeof a == "object" && a && (o = Gr(a)), a = new n(r, o), t.mode & Pg) {
					z(!0);
					try {
						a = new n(r, o);
					} finally {
						z(!1);
					}
				}
				if (o = t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = eb, t.stateNode = a, a._reactInternals = t, a._reactInternalInstance = Uy, typeof n.getDerivedStateFromProps == "function" && o === null && (o = E(n) || "Component", Gy.has(o) || (Gy.add(o), console.error("`%s` uses `getDerivedStateFromProps` but its initial state is %s. This is not recommended. Instead, define the initial state by assigning an object to `this.state` in the constructor of `%s`. This ensures that `getDerivedStateFromProps` arguments have a consistent shape.", o, a.state === null ? "null" : "undefined", o))), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function") {
					var l = c = o = null;
					if (typeof a.componentWillMount == "function" && !0 !== a.componentWillMount.__suppressDeprecationWarning ? o = "componentWillMount" : typeof a.UNSAFE_componentWillMount == "function" && (o = "UNSAFE_componentWillMount"), typeof a.componentWillReceiveProps == "function" && !0 !== a.componentWillReceiveProps.__suppressDeprecationWarning ? c = "componentWillReceiveProps" : typeof a.UNSAFE_componentWillReceiveProps == "function" && (c = "UNSAFE_componentWillReceiveProps"), typeof a.componentWillUpdate == "function" && !0 !== a.componentWillUpdate.__suppressDeprecationWarning ? l = "componentWillUpdate" : typeof a.UNSAFE_componentWillUpdate == "function" && (l = "UNSAFE_componentWillUpdate"), o !== null || c !== null || l !== null) {
						a = E(n) || "Component";
						var u = typeof n.getDerivedStateFromProps == "function" ? "getDerivedStateFromProps()" : "getSnapshotBeforeUpdate()";
						qy.has(a) || (qy.add(a), console.error("Unsafe legacy lifecycles will not be called for components using new component APIs.\n\n%s uses %s but also contains the following legacy lifecycles:%s%s%s\n\nThe above lifecycles should be removed. Learn more about this warning here:\nhttps://react.dev/link/unsafe-component-lifecycles", a, u, o === null ? "" : "\n  " + o, c === null ? "" : "\n  " + c, l === null ? "" : "\n  " + l));
					}
				}
				a = t.stateNode, o = E(n) || "Component", a.render || (n.prototype && typeof n.prototype.render == "function" ? console.error("No `render` method found on the %s instance: did you accidentally return an object from the constructor?", o) : console.error("No `render` method found on the %s instance: you may have forgotten to define `render`.", o)), !a.getInitialState || a.getInitialState.isReactClassApproved || a.state || console.error("getInitialState was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Did you mean to define a state property instead?", o), a.getDefaultProps && !a.getDefaultProps.isReactClassApproved && console.error("getDefaultProps was defined on %s, a plain JavaScript class. This is only supported for classes created using React.createClass. Use a static property to define defaultProps instead.", o), a.contextType && console.error("contextType was defined as an instance property on %s. Use a static property to define contextType instead.", o), n.childContextTypes && !Zy.has(n) && (Zy.add(n), console.error("%s uses the legacy childContextTypes API which was removed in React 19. Use React.createContext() instead. (https://react.dev/link/legacy-context)", o)), n.contextTypes && !Xy.has(n) && (Xy.add(n), console.error("%s uses the legacy contextTypes API which was removed in React 19. Use React.createContext() with static contextType instead. (https://react.dev/link/legacy-context)", o)), typeof a.componentShouldUpdate == "function" && console.error("%s has a method called componentShouldUpdate(). Did you mean shouldComponentUpdate()? The name is phrased as a question because the function is expected to return a value.", o), n.prototype && n.prototype.isPureReactComponent && a.shouldComponentUpdate !== void 0 && console.error("%s has a method called shouldComponentUpdate(). shouldComponentUpdate should not be used when extending React.PureComponent. Please extend React.Component if shouldComponentUpdate is used.", E(n) || "A pure component"), typeof a.componentDidUnmount == "function" && console.error("%s has a method called componentDidUnmount(). But there is no such lifecycle method. Did you mean componentWillUnmount()?", o), typeof a.componentDidReceiveProps == "function" && console.error("%s has a method called componentDidReceiveProps(). But there is no such lifecycle method. If you meant to update the state in response to changing props, use componentWillReceiveProps(). If you meant to fetch data or run side-effects or mutations after React has updated the UI, use componentDidUpdate().", o), typeof a.componentWillRecieveProps == "function" && console.error("%s has a method called componentWillRecieveProps(). Did you mean componentWillReceiveProps()?", o), typeof a.UNSAFE_componentWillRecieveProps == "function" && console.error("%s has a method called UNSAFE_componentWillRecieveProps(). Did you mean UNSAFE_componentWillReceiveProps()?", o), c = a.props !== r, a.props !== void 0 && c && console.error("When calling super() in `%s`, make sure to pass up the same props that your component's constructor was passed.", o), a.defaultProps && console.error("Setting defaultProps as an instance property on %s is not supported and will be ignored. Instead, define defaultProps as a static property on %s.", o, o), typeof a.getSnapshotBeforeUpdate != "function" || typeof a.componentDidUpdate == "function" || Ky.has(n) || (Ky.add(n), console.error("%s: getSnapshotBeforeUpdate() should be used with componentDidUpdate(). This component defines getSnapshotBeforeUpdate() only.", E(n))), typeof a.getDerivedStateFromProps == "function" && console.error("%s: getDerivedStateFromProps() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof a.getDerivedStateFromError == "function" && console.error("%s: getDerivedStateFromError() is defined as an instance method and will be ignored. Instead, declare it as a static method.", o), typeof n.getSnapshotBeforeUpdate == "function" && console.error("%s: getSnapshotBeforeUpdate() is defined as a static method and will be ignored. Instead, declare it as an instance method.", o), (c = a.state) && (typeof c != "object" || Bf(c)) && console.error("%s.state: must be set to an object or null", o), typeof a.getChildContext == "function" && typeof n.childContextTypes != "object" && console.error("%s.getChildContext(): childContextTypes must be defined in order to use getChildContext().", o), a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Bi(t), o = n.contextType, a.context = typeof o == "object" && o ? Gr(o) : kg, a.state === r && (o = E(n) || "Component", Jy.has(o) || (Jy.add(o), console.error("%s: It is not recommended to assign props directly to state because updates to props won't be reflected in state. In most cases, it is better to use props directly.", o))), t.mode & Pg && ov.recordLegacyContextWarning(t, a), ov.recordUnsafeLifecycleWarnings(t, a), a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Vo(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && (console.error("%s.componentWillMount(): Assigning directly to this.state is deprecated (except inside a component's constructor). Use setState instead.", D(t) || "Component"), eb.enqueueReplaceState(a, a.state, null)), qi(t, r, a, i), Ki(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Fg) !== Y && (t.flags |= 134217728), a = !0;
			} else if (e === null) {
				a = t.stateNode;
				var d = t.memoizedProps;
				c = Wo(n, d), a.props = c;
				var f = a.context;
				l = n.contextType, o = kg, typeof l == "object" && l && (o = Gr(l)), u = n.getDerivedStateFromProps, l = typeof u == "function" || typeof a.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, l || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d || f !== o) && Uo(t, a, r, o), ey = !1;
				var p = t.memoizedState;
				a.state = p, qi(t, r, a, i), Ki(), f = t.memoizedState, d || p !== f || ey ? (typeof u == "function" && (Vo(t, n, u, r), f = t.memoizedState), (c = ey || Ho(t, n, c, r, p, f, o)) ? (l || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Fg) !== Y && (t.flags |= 134217728)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Fg) !== Y && (t.flags |= 134217728), t.memoizedProps = r, t.memoizedState = f), a.props = r, a.state = f, a.context = o, a = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), (t.mode & Fg) !== Y && (t.flags |= 134217728), a = !1);
			} else {
				a = t.stateNode, Vi(e, t), o = t.memoizedProps, l = Wo(n, o), a.props = l, u = t.pendingProps, p = a.context, f = n.contextType, c = kg, typeof f == "object" && f && (c = Gr(f)), d = n.getDerivedStateFromProps, (f = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== u || p !== c) && Uo(t, a, r, c), ey = !1, p = t.memoizedState, a.state = p, qi(t, r, a, i), Ki();
				var m = t.memoizedState;
				o !== u || p !== m || ey || e !== null && e.dependencies !== null && Ur(e.dependencies) ? (typeof d == "function" && (Vo(t, n, d, r), m = t.memoizedState), (l = ey || Ho(t, n, l, r, p, m, c) || e !== null && e.dependencies !== null && Ur(e.dependencies)) ? (f || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, m, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, m, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), a.props = r, a.state = m, a.context = c, a = l) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), a = !1);
			}
			if (c = a, us(e, t), o = !!(t.flags & 128), c || o) {
				if (c = t.stateNode, he(t), o && typeof n.getDerivedStateFromError != "function") n = null, b_ = -1;
				else if (n = yv(c), t.mode & Pg) {
					z(!0);
					try {
						yv(c);
					} finally {
						z(!1);
					}
				}
				t.flags |= 1, e !== null && o ? (t.child = Jv(t, e.child, null, i), t.child = Jv(t, null, n, i)) : es(e, t, n, i), t.memoizedState = c.state, e = t.child;
			} else e = Ts(e, t, i);
			return i = t.stateNode, a && i.props !== r && (lb || console.error("It looks like %s is reassigning its own `this.props` while rendering. This is not supported and can lead to confusing bugs.", D(t) || "a component"), lb = !0), e;
		}
		function ms(e, t, n, r) {
			return Nr(), t.flags |= 256, es(e, t, n, r), t.child;
		}
		function hs(e, t) {
			t && t.childContextTypes && console.error("childContextTypes cannot be defined on a function component.\n  %s.childContextTypes = ...", t.displayName || t.name || "Component"), typeof t.getDerivedStateFromProps == "function" && (e = E(t) || "Unknown", cb[e] || (console.error("%s: Function components do not support getDerivedStateFromProps.", e), cb[e] = !0)), typeof t.contextType == "object" && t.contextType !== null && (t = E(t) || "Unknown", ob[t] || (console.error("%s: Function components do not support contextType.", t), ob[t] = !0));
		}
		function gs(e) {
			return {
				baseLanes: e,
				cachePool: xi()
			};
		}
		function _s(e, t, n) {
			return e = e === null ? 0 : e.childLanes & ~n, t && (e |= dx), e;
		}
		function vs(e, t, n) {
			var r, i = t.pendingProps;
			o(t) && (t.flags |= 128);
			var a = !1, s = !!(t.flags & 128);
			if ((r = s) || (r = e !== null && e.memoizedState === null ? !1 : (uy.current & ly) !== 0), r && (a = !0, t.flags &= -129), r = !!(t.flags & 32), t.flags &= -33, e === null) {
				if (Xg) {
					if (a ? ea(t) : ra(t), (e = Yg) ? (n = od(e, e_), n = n !== null && n.data !== kS ? n : null, n !== null && (r = {
						dehydrated: n,
						treeContext: Cr(),
						retryLane: 536870912,
						hydrationErrors: null
					}, t.memoizedState = r, r = gr(n), r.return = t, t.child = r, Jg = t, Yg = null)) : n = null, n === null) throw Or(t, e), kr(t);
					return cd(n) ? t.lanes = 32 : t.lanes = 536870912, null;
				}
				var c = i.children;
				if (i = i.fallback, a) {
					ra(t);
					var l = t.mode;
					return c = bs({
						mode: "hidden",
						children: c
					}, l), i = mr(i, l, n, null), c.return = t, i.return = t, c.sibling = i, t.child = c, i = t.child, i.memoizedState = gs(n), i.childLanes = _s(e, r, n), t.memoizedState = fb, as(null, i);
				}
				return ea(t), ys(t, c);
			}
			var u = e.memoizedState;
			if (u !== null) {
				var d = u.dehydrated;
				if (d !== null) {
					if (s) t.flags & 256 ? (ea(t), t.flags &= -257, t = xs(e, t, n)) : t.memoizedState === null ? (ra(t), c = i.fallback, l = t.mode, i = bs({
						mode: "visible",
						children: i.children
					}, l), c = mr(c, l, n, null), c.flags |= 2, i.return = t, c.return = t, i.sibling = c, t.child = i, Jv(t, e.child, null, n), i = t.child, i.memoizedState = gs(n), i.childLanes = _s(e, r, n), t.memoizedState = fb, t = as(null, i)) : (ra(t), t.child = e.child, t.flags |= 128, t = null);
					else if (ea(t), Dr(), n & 536870912 && al(t), cd(d)) {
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
						}, typeof r == "string" && Rg.set(c, i), Fr(i), t = xs(e, t, n);
					} else if (ib || Hr(e, t, n, !1), r = (n & e.childLanes) !== 0, ib || r) {
						if (r = Hb, r !== null && (i = Me(r, n), i !== 0 && i !== u.retryLane)) throw u.retryLane = i, er(e, i), Kc(r, e, i), rb;
						sd(d) || ol(), t = xs(e, t, n);
					} else sd(d) ? (t.flags |= 192, t.child = e.child, t = null) : (e = u.treeContext, Yg = ud(d.nextSibling), Jg = t, Xg = !0, $g = null, Zg = !1, Qg = null, e_ = !1, e !== null && wr(t, e), t = ys(t, i.children), t.flags |= 4096);
					return t;
				}
			}
			return a ? (ra(t), c = i.fallback, l = t.mode, p = e.child, d = p.sibling, i = ur(p, {
				mode: "hidden",
				children: i.children
			}), i.subtreeFlags = p.subtreeFlags & 65011712, d === null ? (c = mr(c, l, n, null), c.flags |= 2) : c = ur(d, c), c.return = t, i.return = t, i.sibling = c, t.child = i, as(null, i), i = t.child, c = e.child.memoizedState, c === null ? c = gs(n) : (l = c.cachePool, l === null ? l = xi() : (p = d_._currentValue, l = l.parent === p ? l : {
				parent: p,
				pool: p
			}), c = {
				baseLanes: c.baseLanes | n,
				cachePool: l
			}), i.memoizedState = c, i.childLanes = _s(e, r, n), t.memoizedState = fb, as(e.child, i)) : (u !== null && (n & 62914560) === n && (n & e.lanes) !== 0 && al(t), ea(t), n = e.child, e = n.sibling, n = ur(n, {
				mode: "visible",
				children: i.children
			}), n.return = t, n.sibling = null, e !== null && (r = t.deletions, r === null ? (t.deletions = [e], t.flags |= 16) : r.push(e)), t.child = n, t.memoizedState = null, n);
		}
		function ys(e, t) {
			return t = bs({
				mode: "visible",
				children: t
			}, e.mode), t.return = e, e.child = t;
		}
		function bs(e, t) {
			return e = h(22, e, null, t), e.lanes = 0, e;
		}
		function xs(e, t, n) {
			return Jv(t, e.child, null, n), e = ys(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
		}
		function Ss(e, t, n) {
			e.lanes |= t;
			var r = e.alternate;
			r !== null && (r.lanes |= t), Br(e.return, t, n);
		}
		function Cs(e, t, n, r, i, a) {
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
		function ws(e, t, n) {
			var r = t.pendingProps, i = r.revealOrder, a = r.tail, o = r.children, s = uy.current;
			if ((r = (s & ly) !== 0) ? (s = s & cy | ly, t.flags |= 128) : s &= cy, k(uy, s, t), s = i ?? "null", i !== "forwards" && i !== "unstable_legacy-backwards" && i !== "together" && i !== "independent" && !ub[s]) {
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
					for (s = 0; s < o.length; s++) if (!zi(o[s], s)) break a;
				} else if (s = te(o), typeof s == "function") {
					if (s = s.call(o)) for (var c = s.next(), l = 0; !c.done; c = s.next()) {
						if (!zi(c.value, l)) break a;
						l++;
					}
				} else console.error("A single row was passed to a <SuspenseList revealOrder=\"%s\" />. This is not useful since it needs multiple rows. Did you mean to pass multiple children or an array?", i);
			}
			if (es(e, t, o, n), Xg ? (Tr(), o = Hg) : o = 0, !r && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && Ss(e, n, t);
				else if (e.tag === 19) Ss(e, n, t);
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
					for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && aa(e) === null && (i = n), n = n.sibling;
					n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Cs(t, !1, i, n, a, o);
					break;
				case "backwards":
				case "unstable_legacy-backwards":
					for (n = null, i = t.child, t.child = null; i !== null;) {
						if (e = i.alternate, e !== null && aa(e) === null) {
							t.child = i;
							break;
						}
						e = i.sibling, i.sibling = n, n = i, i = e;
					}
					Cs(t, !0, n, null, a, o);
					break;
				case "together":
					Cs(t, !1, null, null, void 0, o);
					break;
				default: t.memoizedState = null;
			}
			return t.child;
		}
		function Ts(e, t, n) {
			if (e !== null && (t.dependencies = e.dependencies), b_ = -1, cx |= t.lanes, (n & t.childLanes) === 0) {
				if (e !== null) {
					if (Hr(e, t, n, !1), (n & t.childLanes) === 0) return null;
				} else return null;
			}
			if (e !== null && t.child !== e.child) throw Error("Resuming work not yet implemented.");
			if (t.child !== null) {
				for (e = t.child, n = ur(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ur(e, e.pendingProps), n.return = t;
				n.sibling = null;
			}
			return t.child;
		}
		function Es(e, t) {
			return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Ur(e)));
		}
		function Ds(e, t, n) {
			switch (t.tag) {
				case 3:
					ie(t, t.stateNode.containerInfo), Rr(t, d_, e.memoizedState.cache), Nr();
					break;
				case 27:
				case 5:
					N(t);
					break;
				case 4:
					ie(t, t.stateNode.containerInfo);
					break;
				case 10:
					Rr(t, t.type, t.memoizedProps.value);
					break;
				case 12:
					(n & t.childLanes) !== 0 && (t.flags |= 4), t.flags |= 2048;
					var r = t.stateNode;
					r.effectDuration = -0, r.passiveEffectDuration = -0;
					break;
				case 31:
					if (t.memoizedState !== null) return t.flags |= 128, ta(t), null;
					break;
				case 13:
					if (r = t.memoizedState, r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (ea(t), e = Ts(e, t, n), e === null ? null : e.sibling) : vs(e, t, n) : (ea(t), t.flags |= 128, null);
					ea(t);
					break;
				case 19:
					var i = !!(e.flags & 128);
					if (r = (n & t.childLanes) !== 0, r ||= (Hr(e, t, n, !1), (n & t.childLanes) !== 0), i) {
						if (r) return ws(e, t, n);
						t.flags |= 128;
					}
					if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), k(uy, uy.current, t), r) break;
					return null;
				case 22: return t.lanes = 0, is(e, t, n, t.pendingProps);
				case 24: Rr(t, d_, e.memoizedState.cache);
			}
			return Ts(e, t, n);
		}
		function Os(e, t, n) {
			if (t._debugNeedsRemount && e !== null) {
				n = fr(t.type, t.key, t.pendingProps, t._debugOwner || null, t.mode, t.lanes), n._debugStack = t._debugStack, n._debugTask = t._debugTask;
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
					if (!Es(e, n) && !(t.flags & 128)) return ib = !1, Ds(e, t, n);
					ib = !!(e.flags & 131072);
				}
			} else ib = !1, (r = Xg) && (Tr(), r = !!(t.flags & 1048576)), r && (r = t.index, Tr(), br(t, Hg, r));
			switch (t.lanes = 0, t.tag) {
				case 16:
					a: if (r = t.pendingProps, e = Ti(t.elementType), t.type = e, typeof e == "function") lr(e) ? (r = Wo(e, r), t.tag = 1, t.type = e = rr(e), t = ps(null, t, e, r, n)) : (t.tag = 0, hs(t, e), t.type = e = rr(e), t = ds(null, t, e, r, n));
					else {
						if (e != null) {
							if (i = e.$$typeof, i === jf) {
								t.tag = 11, t.type = e = ir(e), t = ts(null, t, e, r, n);
								break a;
							}
							if (i === Pf) {
								t.tag = 14, t = ns(null, t, e, r, n);
								break a;
							}
						}
						throw t = "", typeof e == "object" && e && e.$$typeof === Ff && (t = " Did you wrap a component in React.lazy() more than once?"), n = E(e) || e, Error("Element type is invalid. Received a promise that resolves to: " + n + ". Lazy element type must resolve to a class or function." + t);
					}
					return t;
				case 0: return ds(e, t, t.type, t.pendingProps, n);
				case 1: return r = t.type, i = Wo(r, t.pendingProps), ps(e, t, r, i, n);
				case 3:
					a: {
						if (ie(t, t.stateNode.containerInfo), e === null) throw Error("Should have a current fiber. This is a bug in React.");
						r = t.pendingProps;
						var a = t.memoizedState;
						i = a.element, Vi(e, t), qi(t, r, null, n);
						var o = t.memoizedState;
						if (r = o.cache, Rr(t, d_, r), r !== a.cache && Vr(t, [d_], n, !0), Ki(), r = o.element, a.isDehydrated) {
							if (a = {
								element: r,
								isDehydrated: !1,
								cache: o.cache
							}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
								t = ms(e, t, r, n);
								break a;
							}
							if (r !== i) {
								i = vr(Error("This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."), t), Fr(i), t = ms(e, t, r, n);
								break a;
							}
							switch (e = t.stateNode.containerInfo, e.nodeType) {
								case 9:
									e = e.body;
									break;
								default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
							}
							for (Yg = ud(e.firstChild), Jg = t, Xg = !0, $g = null, Zg = !1, Qg = null, e_ = !0, n = Yv(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
						} else {
							if (Nr(), r === i) {
								t = Ts(e, t, n);
								break a;
							}
							es(e, t, r, n);
						}
						t = t.child;
					}
					return t;
				case 26: return us(e, t), e === null ? (n = Cd(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Xg || (n = t.type, e = t.pendingProps, r = A(Jf.current), r = Mu(r).createElement(n), r[zp] = t, r[Bp] = e, vu(r, n, e), H(r), t.stateNode = r) : t.memoizedState = Cd(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
				case 27: return N(t), e === null && Xg && (r = A(Jf.current), i = M(), r = t.stateNode = vd(t.type, t.pendingProps, r, i, !1), Zg || (i = Ou(r, t.type, t.pendingProps, i), i !== null && (Er(t, 0).serverProps = i)), Jg = t, e_ = !0, i = Yg, Ku(t.type) ? (nC = i, Yg = ud(r.firstChild)) : Yg = i), es(e, t, t.pendingProps.children, n), us(e, t), e === null && (t.flags |= 4194304), t.child;
				case 5: return e === null && Xg && (a = M(), r = Pt(t.type, a.ancestorInfo), i = Yg, (o = !i) || (o = id(i, t.type, t.pendingProps, e_), o === null ? a = !1 : (t.stateNode = o, Zg || (a = Ou(o, t.type, t.pendingProps, a), a !== null && (Er(t, 0).serverProps = a)), Jg = t, Yg = ud(o.firstChild), e_ = !1, a = !0), o = !a), o && (r && Or(t, i), kr(t))), N(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, Fu(i, a) ? r = null : o !== null && Fu(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = da(e, t, ma, null, null, n), bC._currentValue = i), us(e, t), es(e, t, r, n), t.child;
				case 6: return e === null && Xg && (n = t.pendingProps, e = M(), r = e.ancestorInfo.current, n = r == null || Ft(n, r.tag, e.ancestorInfo.implicitRootScope), e = Yg, (r = !e) || (r = ad(e, t.pendingProps, e_), r === null ? r = !1 : (t.stateNode = r, Jg = t, Yg = null, r = !0), r = !r), r && (n && Or(t, e), kr(t))), null;
				case 13: return vs(e, t, n);
				case 4: return ie(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Jv(t, null, r, n) : es(e, t, r, n), t.child;
				case 11: return ts(e, t, t.type, t.pendingProps, n);
				case 7: return es(e, t, t.pendingProps, n), t.child;
				case 8: return es(e, t, t.pendingProps.children, n), t.child;
				case 12: return t.flags |= 4, t.flags |= 2048, r = t.stateNode, r.effectDuration = -0, r.passiveEffectDuration = -0, es(e, t, t.pendingProps.children, n), t.child;
				case 10: return r = t.type, i = t.pendingProps, a = i.value, "value" in i || pb || (pb = !0, console.error("The `value` prop is required for the `<Context.Provider>`. Did you misspell it or forget to pass it?")), Rr(t, r, a), es(e, t, i.children, n), t.child;
				case 9: return i = t.type._context, r = t.pendingProps.children, typeof r != "function" && console.error("A context consumer was rendered with multiple children, or a child that isn't a function. A context consumer expects a single child that is a function. If you did pass a function, make sure there is no trailing or leading whitespace around it."), Wr(t), i = Gr(i), r = _v(r, i, void 0), t.flags |= 1, es(e, t, r, n), t.child;
				case 14: return ns(e, t, t.type, t.pendingProps, n);
				case 15: return rs(e, t, t.type, t.pendingProps, n);
				case 19: return ws(e, t, n);
				case 31: return ls(e, t, n);
				case 22: return is(e, t, n, t.pendingProps);
				case 24: return Wr(t), r = Gr(d_), e === null ? (i = yi(), i === null && (i = Hb, a = Jr(), i.pooledCache = a, Yr(a), a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
					parent: r,
					cache: i
				}, Bi(t), Rr(t, d_, i)) : ((e.lanes & n) !== 0 && (Vi(e, t), qi(t, null, null, n), Ki()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, Rr(t, d_, r), r !== i.cache && Vr(t, [d_], n, !0)) : (i = {
					parent: r,
					cache: r
				}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Rr(t, d_, r))), es(e, t, t.pendingProps.children, n), t.child;
				case 29: throw t.pendingProps;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function ks(e) {
			e.flags |= 4;
		}
		function As(e, t, n, r, i) {
			if ((t = (e.mode & Ig) !== Y) && (t = !1), t) {
				if (e.flags |= 16777216, (i & 335544128) === i) {
					if (e.stateNode.complete) e.flags |= 8192;
					else if (nl()) e.flags |= 8192;
					else throw Rv = Lv, Fv;
				}
			} else e.flags &= -16777217;
		}
		function js(e, t) {
			if (t.type !== "stylesheet" || (t.state.loading & sC) !== rC) e.flags &= -16777217;
			else if (e.flags |= 16777216, !Rd(t)) {
				if (nl()) e.flags |= 8192;
				else throw Rv = Lv, Fv;
			}
		}
		function Ms(e, t) {
			t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ee(), e.lanes |= t, fx |= t);
		}
		function Ns(e, t) {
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
		function Ps(e) {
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
		function Fs(e, t, n) {
			var r = t.pendingProps;
			switch (Sr(t), t.tag) {
				case 16:
				case 15:
				case 0:
				case 11:
				case 7:
				case 8:
				case 12:
				case 9:
				case 14: return Ps(t), null;
				case 1: return Ps(t), null;
				case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), zr(d_, t), j(t), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Mr(t) ? (Ir(), ks(t)) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Pr())), Ps(t), null;
				case 26:
					var i = t.type, a = t.memoizedState;
					return e === null ? (ks(t), a === null ? (Ps(t), As(t, i, null, r, n)) : (Ps(t), js(t, a))) : a ? a === e.memoizedState ? (Ps(t), t.flags &= -16777217) : (ks(t), Ps(t), js(t, a)) : (e = e.memoizedProps, e !== r && ks(t), Ps(t), As(t, i, e, r, n)), null;
				case 27:
					if (ae(t), n = A(Jf.current), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && ks(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return Ps(t), null;
						}
						e = M(), Mr(t) ? Ar(t, e) : (e = vd(i, r, n, e, !0), t.stateNode = e, ks(t));
					}
					return Ps(t), null;
				case 5:
					if (ae(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && ks(t);
					else {
						if (!r) {
							if (t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
							return Ps(t), null;
						}
						var o = M();
						if (Mr(t)) Ar(t, o);
						else {
							switch (a = A(Jf.current), Pt(i, o.ancestorInfo), o = o.context, a = Mu(a), o) {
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
							a: switch (vu(a, i, r), i) {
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
							r && ks(t);
						}
					}
					return Ps(t), As(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
				case 6:
					if (e && t.stateNode != null) e.memoizedProps !== r && ks(t);
					else {
						if (typeof r != "string" && t.stateNode === null) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
						if (e = A(Jf.current), n = M(), Mr(t)) {
							if (e = t.stateNode, n = t.memoizedProps, i = !Zg, r = null, a = Jg, a !== null) switch (a.tag) {
								case 3:
									i && (i = fd(e, n, r), i !== null && (Er(t, 0).serverProps = i));
									break;
								case 27:
								case 5: r = a.memoizedProps, i && (i = fd(e, n, r), i !== null && (Er(t, 0).serverProps = i));
							}
							e[zp] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || hu(e.nodeValue, n)), e || kr(t, !0);
						} else i = n.ancestorInfo.current, i != null && Ft(r, i.tag, n.ancestorInfo.implicitRootScope), e = Mu(e).createTextNode(r), e[zp] = t, t.stateNode = e;
					}
					return Ps(t), null;
				case 31:
					if (n = t.memoizedState, e === null || e.memoizedState !== null) {
						if (r = Mr(t), n !== null) {
							if (e === null) {
								if (!r) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error("Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue.");
								e[zp] = t, Ps(t), (t.mode & Ng) !== Y && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							} else Ir(), Nr(), !(t.flags & 128) && (n = t.memoizedState = null), t.flags |= 4, Ps(t), (t.mode & Ng) !== Y && n !== null && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration));
							e = !1;
						} else n = Pr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
						if (!e) return t.flags & 256 ? (ia(t), t) : (ia(t), null);
						if (t.flags & 128) throw Error("Client rendering an Activity suspended it again. This is a bug in React.");
					}
					return Ps(t), null;
				case 13:
					if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
						if (i = r, a = Mr(t), i !== null && i.dehydrated !== null) {
							if (e === null) {
								if (!a) throw Error("A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React.");
								if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error("Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue.");
								a[zp] = t, Ps(t), (t.mode & Ng) !== Y && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							} else Ir(), Nr(), !(t.flags & 128) && (i = t.memoizedState = null), t.flags |= 4, Ps(t), (t.mode & Ng) !== Y && i !== null && (i = t.child, i !== null && (t.treeBaseDuration -= i.treeBaseDuration));
							i = !1;
						} else i = Pr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
						if (!i) return t.flags & 256 ? (ia(t), t) : (ia(t), null);
					}
					return ia(t), t.flags & 128 ? (t.lanes = n, (t.mode & Ng) !== Y && hi(t), t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ms(t, t.updateQueue), Ps(t), (t.mode & Ng) !== Y && n && (e = t.child, e !== null && (t.treeBaseDuration -= e.treeBaseDuration)), null);
				case 4: return j(t), e === null && nu(t.stateNode.containerInfo), Ps(t), null;
				case 10: return zr(t.type, t), Ps(t), null;
				case 19:
					if (re(uy, t), r = t.memoizedState, r === null) return Ps(t), null;
					if (i = !!(t.flags & 128), a = r.rendering, a === null) {
						if (i) Ns(r, !1);
						else {
							if (sx !== Pb || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
								if (a = aa(e), a !== null) {
									for (t.flags |= 128, Ns(r, !1), e = a.updateQueue, t.updateQueue = e, Ms(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) dr(n, e), n = n.sibling;
									return k(uy, uy.current & cy | ly, t), Xg && yr(t, r.treeForkCount), t.child;
								}
								e = e.sibling;
							}
							r.tail !== null && hp() > yx && (t.flags |= 128, i = !0, Ns(r, !1), t.lanes = 4194304);
						}
					} else {
						if (!i) {
							if (e = aa(a), e !== null) {
								if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Ms(t, e), Ns(r, !0), r.tail === null && r.tailMode === "hidden" && !a.alternate && !Xg) return Ps(t), null;
							} else 2 * hp() - r.renderingStartTime > yx && n !== 536870912 && (t.flags |= 128, i = !0, Ns(r, !1), t.lanes = 4194304);
						}
						r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
					}
					return r.tail === null ? (Ps(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = hp(), e.sibling = null, n = uy.current, n = i ? n & cy | ly : n & cy, k(uy, n, t), Xg && yr(t, r.treeForkCount), e);
				case 22:
				case 23: return ia(t), $i(t), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Ps(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ps(t), n = t.updateQueue, n !== null && Ms(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && re(av, t), null;
				case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), zr(d_, t), Ps(t), null;
				case 25: return null;
				case 30: return null;
			}
			throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
		}
		function Is(e, t) {
			switch (Sr(t), t.tag) {
				case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Ng) !== Y && hi(t), t) : null;
				case 3: return zr(d_, t), j(t), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
				case 26:
				case 27:
				case 5: return ae(t), null;
				case 31:
					if (t.memoizedState !== null) {
						if (ia(t), t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						Nr();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Ng) !== Y && hi(t), t) : null;
				case 13:
					if (ia(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
						if (t.alternate === null) throw Error("Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue.");
						Nr();
					}
					return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Ng) !== Y && hi(t), t) : null;
				case 19: return re(uy, t), null;
				case 4: return j(t), null;
				case 10: return zr(t.type, t), null;
				case 22:
				case 23: return ia(t), $i(t), e !== null && re(av, t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, (t.mode & Ng) !== Y && hi(t), t) : null;
				case 24: return zr(d_, t), null;
				case 25: return null;
				default: return null;
			}
		}
		function Ls(e, t) {
			switch (Sr(t), t.tag) {
				case 3:
					zr(d_, t), j(t);
					break;
				case 26:
				case 27:
				case 5:
					ae(t);
					break;
				case 4:
					j(t);
					break;
				case 31:
					t.memoizedState !== null && ia(t);
					break;
				case 13:
					ia(t);
					break;
				case 19:
					re(uy, t);
					break;
				case 10:
					zr(t.type, t);
					break;
				case 22:
				case 23:
					ia(t), $i(t), e !== null && re(av, t);
					break;
				case 24: zr(d_, t);
			}
		}
		function Rs(e) {
			return (e.mode & Ng) !== Y;
		}
		function zs(e, t) {
			Rs(e) ? (mi(), Vs(t, e), fi()) : Vs(t, e);
		}
		function Bs(e, t, n) {
			Rs(e) ? (mi(), Hs(n, e, t), fi()) : Hs(n, e, t);
		}
		function Vs(e, t) {
			try {
				var n = t.updateQueue, r = n === null ? null : n.lastEffect;
				if (r !== null) {
					var i = r.next;
					n = i;
					do {
						if ((n.tag & e) === e && (r = void 0, (e & py) !== dy && ($x = !0), r = I(t, kv, n), (e & py) !== dy && ($x = !1), r !== void 0 && typeof r != "function")) {
							var a = void 0;
							a = (n.tag & my) === 0 ? (n.tag & py) === 0 ? "useEffect" : "useInsertionEffect" : "useLayoutEffect";
							var o = void 0;
							o = r === null ? " You returned null. If your effect does not require clean up, return undefined (or nothing)." : typeof r.then == "function" ? "\n\nIt looks like you wrote " + a + "(async () => ...) or returned a Promise. Instead, write the async function inside your effect and call it immediately:\n\n" + a + "(() => {\n  async function fetchData() {\n    // You can await here\n    const response = await MyAPI.getData(someId);\n    // ...\n  }\n  fetchData();\n}, [someId]); // Or [] if effect doesn't need props or state\n\nLearn more about data fetching with Hooks: https://react.dev/link/hooks-data-fetching" : " You returned: " + r, I(t, function(e, t) {
								console.error("%s must not return anything besides a function, which is used for clean-up.%s", e, t);
							}, a, o);
						}
						n = n.next;
					} while (n !== i);
				}
			} catch (e) {
				El(t, t.return, e);
			}
		}
		function Hs(e, t, n) {
			try {
				var r = t.updateQueue, i = r === null ? null : r.lastEffect;
				if (i !== null) {
					var a = i.next;
					r = a;
					do {
						if ((r.tag & e) === e) {
							var o = r.inst, s = o.destroy;
							s !== void 0 && (o.destroy = void 0, (e & py) !== dy && ($x = !0), i = t, I(i, jv, i, n, s), (e & py) !== dy && ($x = !1));
						}
						r = r.next;
					} while (r !== a);
				}
			} catch (e) {
				El(t, t.return, e);
			}
		}
		function Us(e, t) {
			Rs(e) ? (mi(), Vs(t, e), fi()) : Vs(t, e);
		}
		function Ws(e, t, n) {
			Rs(e) ? (mi(), Hs(n, e, t), fi()) : Hs(n, e, t);
		}
		function Gs(e) {
			var t = e.updateQueue;
			if (t !== null) {
				var n = e.stateNode;
				e.type.defaultProps || "ref" in e.memoizedProps || lb || (n.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", D(e) || "instance"), n.state !== e.memoizedState && console.error("Expected %s state to match memoized state before processing the update queue. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", D(e) || "instance"));
				try {
					I(e, Xi, t, n);
				} catch (t) {
					El(e, e.return, t);
				}
			}
		}
		function Ks(e, t, n) {
			return e.getSnapshotBeforeUpdate(t, n);
		}
		function qs(e, t) {
			var n = t.memoizedProps, r = t.memoizedState;
			t = e.stateNode, e.type.defaultProps || "ref" in e.memoizedProps || lb || (t.props !== e.memoizedProps && console.error("Expected %s props to match memoized props before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", D(e) || "instance"), t.state !== e.memoizedState && console.error("Expected %s state to match memoized state before getSnapshotBeforeUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", D(e) || "instance"));
			try {
				var i = Wo(e.type, n), a = I(e, Ks, t, i, r);
				n = mb, a !== void 0 || n.has(e.type) || (n.add(e.type), I(e, function() {
					console.error("%s.getSnapshotBeforeUpdate(): A snapshot value (or null) must be returned. You have returned undefined.", D(e));
				})), t.__reactInternalSnapshotBeforeUpdate = a;
			} catch (t) {
				El(e, e.return, t);
			}
		}
		function Js(e, t, n) {
			n.props = Wo(e.type, e.memoizedProps), n.state = e.memoizedState, Rs(e) ? (mi(), I(e, Dv, e, t, n), fi()) : I(e, Dv, e, t, n);
		}
		function Ys(e) {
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
					if (Rs(e)) try {
						mi(), e.refCleanup = t(n);
					} finally {
						fi();
					}
					else e.refCleanup = t(n);
				} else typeof t == "string" ? console.error("String refs are no longer supported.") : t.hasOwnProperty("current") || console.error("Unexpected ref object provided for %s. Use either a ref-setter function or React.createRef().", D(e)), t.current = n;
			}
		}
		function Xs(e, t) {
			try {
				I(e, Ys, e);
			} catch (n) {
				El(e, t, n);
			}
		}
		function Zs(e, t) {
			var n = e.ref, r = e.refCleanup;
			if (n !== null) {
				if (typeof r == "function") try {
					if (Rs(e)) try {
						mi(), I(e, r);
					} finally {
						fi(e);
					}
					else I(e, r);
				} catch (n) {
					El(e, t, n);
				} finally {
					e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
				}
				else if (typeof n == "function") try {
					if (Rs(e)) try {
						mi(), I(e, n, null);
					} finally {
						fi(e);
					}
					else I(e, n, null);
				} catch (n) {
					El(e, t, n);
				}
				else n.current = null;
			}
		}
		function Qs(e, t, n, r) {
			var i = e.memoizedProps, a = i.id, o = i.onCommit;
			i = i.onRender, t = t === null ? "mount" : "update", Q_ && (t = "nested-update"), typeof i == "function" && i(a, t, e.actualDuration, e.treeBaseDuration, e.actualStartTime, n), typeof o == "function" && o(a, t, r, n);
		}
		function $s(e, t, n, r) {
			var i = e.memoizedProps;
			e = i.id, i = i.onPostCommit, t = t === null ? "mount" : "update", Q_ && (t = "nested-update"), typeof i == "function" && i(e, t, r, n);
		}
		function ec(e) {
			var t = e.type, n = e.memoizedProps, r = e.stateNode;
			try {
				I(e, Bu, r, t, n, e);
			} catch (t) {
				El(e, e.return, t);
			}
		}
		function tc(e, t, n) {
			try {
				I(e, Hu, e.stateNode, e.type, n, t, e);
			} catch (t) {
				El(e, e.return, t);
			}
		}
		function nc(e) {
			return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ku(e.type) || e.tag === 4;
		}
		function rc(e) {
			a: for (;;) {
				for (; e.sibling === null;) {
					if (e.return === null || nc(e.return)) return null;
					e = e.return;
				}
				for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
					if (e.tag === 27 && Ku(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
					e.child.return = e, e = e.child;
				}
				if (!(e.flags & 2)) return e.stateNode;
			}
		}
		function ic(e, t, n) {
			var r = e.tag;
			if (r === 5 || r === 6) e = e.stateNode, t ? (Gu(n), (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t)) : (Gu(n), t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = qt));
			else if (r !== 4 && (r === 27 && Ku(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (ic(e, t, n), e = e.sibling; e !== null;) ic(e, t, n), e = e.sibling;
		}
		function ac(e, t, n) {
			var r = e.tag;
			if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
			else if (r !== 4 && (r === 27 && Ku(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (ac(e, t, n), e = e.sibling; e !== null;) ac(e, t, n), e = e.sibling;
		}
		function oc(e) {
			for (var t, n = e.return; n !== null;) {
				if (nc(n)) {
					t = n;
					break;
				}
				n = n.return;
			}
			if (t == null) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
			switch (t.tag) {
				case 27:
					t = t.stateNode, n = rc(e), ac(e, n, t);
					break;
				case 5:
					n = t.stateNode, t.flags & 32 && (Uu(n), t.flags &= -33), t = rc(e), ac(e, t, n);
					break;
				case 3:
				case 4:
					t = t.stateNode.containerInfo, n = rc(e), ic(e, n, t);
					break;
				default: throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
			}
		}
		function sc(e) {
			var t = e.stateNode, n = e.memoizedProps;
			try {
				I(e, yd, e.type, n, t, e);
			} catch (t) {
				El(e, e.return, t);
			}
		}
		function cc(e, t) {
			return t.tag === 31 ? (t = t.memoizedState, e.memoizedState !== null && t === null) : t.tag === 13 ? (e = e.memoizedState, t = t.memoizedState, e !== null && e.dehydrated !== null && (t === null || t.dehydrated === null)) : t.tag === 3 && e.memoizedState.isDehydrated && !(t.flags & 256);
		}
		function lc(e, t) {
			if (e = e.containerInfo, KS = LC, e = Dn(e), On(e)) {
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
						i & 1024 && n !== null && qs(e, n);
						break;
					case 3:
						if (i & 1024) {
							if (e = e.stateNode.containerInfo, n = e.nodeType, n === 9) rd(e);
							else if (n === 1) switch (e.nodeName) {
								case "HEAD":
								case "HTML":
								case "BODY":
									rd(e);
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
		function uc(e, t, n) {
			var r = ri(), i = ai(), a = si(), o = ci(), s = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Sc(e, n), s & 4 && zs(n, my | fy);
					break;
				case 1:
					if (Sc(e, n), s & 4) {
						if (e = n.stateNode, t === null) n.type.defaultProps || "ref" in n.memoizedProps || lb || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", D(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidMount. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", D(n) || "instance")), Rs(n) ? (mi(), I(n, xv, n, e), fi()) : I(n, xv, n, e);
						else {
							var c = Wo(n.type, t.memoizedProps);
							t = t.memoizedState, n.type.defaultProps || "ref" in n.memoizedProps || lb || (e.props !== n.memoizedProps && console.error("Expected %s props to match memoized props before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.props`. Please file an issue.", D(n) || "instance"), e.state !== n.memoizedState && console.error("Expected %s state to match memoized state before componentDidUpdate. This might either be because of a bug in React, or because a component reassigns its own `this.state`. Please file an issue.", D(n) || "instance")), Rs(n) ? (mi(), I(n, Cv, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate), fi()) : I(n, Cv, n, e, c, t, e.__reactInternalSnapshotBeforeUpdate);
						}
					}
					s & 64 && Gs(n), s & 512 && Xs(n, n.return);
					break;
				case 3:
					if (t = $r(), Sc(e, n), s & 64 && (s = n.updateQueue, s !== null)) {
						if (c = null, n.child !== null) switch (n.child.tag) {
							case 27:
							case 5:
								c = n.child.stateNode;
								break;
							case 1: c = n.child.stateNode;
						}
						try {
							I(n, Xi, s, c);
						} catch (e) {
							El(n, n.return, e);
						}
					}
					e.effectDuration += ei(t);
					break;
				case 27: t === null && s & 4 && sc(n);
				case 26:
				case 5:
					if (Sc(e, n), t === null) {
						if (s & 4) ec(n);
						else if (s & 64) {
							e = n.type, t = n.memoizedProps, c = n.stateNode;
							try {
								I(n, Vu, c, e, t, n);
							} catch (e) {
								El(n, n.return, e);
							}
						}
					}
					s & 512 && Xs(n, n.return);
					break;
				case 12:
					if (s & 4) {
						s = $r(), Sc(e, n), e = n.stateNode, e.effectDuration += ti(s);
						try {
							I(n, Qs, n, t, __, e.effectDuration);
						} catch (e) {
							El(n, n.return, e);
						}
					} else Sc(e, n);
					break;
				case 31:
					Sc(e, n), s & 4 && mc(e, n);
					break;
				case 13:
					Sc(e, n), s & 4 && hc(e, n), s & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (s = Al.bind(null, n), ld(e, s))));
					break;
				case 22:
					if (s = n.memoizedState !== null || hb, !s) {
						t = t !== null && t.memoizedState !== null || gb, c = hb;
						var l = gb;
						hb = s, (gb = t) && !l ? (Ec(e, n, !!(n.subtreeFlags & 8772)), (n.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && zn(n, X, Z)) : Sc(e, n), hb = c, gb = l;
					}
					break;
				case 30: break;
				default: Sc(e, n);
			}
			(n.mode & Ng) !== Y && 0 <= X && 0 <= Z && ((w_ || .05 < S_) && Hn(n, X, Z, S_, C_), n.alternate === null && n.return !== null && n.return.alternate !== null && .05 < Z - X && (cc(n.return.alternate, n.return) || Rn(n, X, Z, "Mount"))), ii(r), oi(i), C_ = a, w_ = o;
		}
		function dc(e) {
			var t = e.alternate;
			t !== null && (e.alternate = null, dc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Re(t)), e.stateNode = null, e._debugOwner = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
		}
		function fc(e, t, n) {
			for (n = n.child; n !== null;) pc(e, t, n), n = n.sibling;
		}
		function pc(e, t, n) {
			if (Tp && typeof Tp.onCommitFiberUnmount == "function") try {
				Tp.onCommitFiberUnmount(wp, n);
			} catch (e) {
				Ep || (Ep = !0, console.error("React instrumentation encountered an error: %o", e));
			}
			var r = ri(), i = ai(), a = si(), o = ci();
			switch (n.tag) {
				case 26:
					gb || Zs(n, t), fc(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (e = n.stateNode, e.parentNode.removeChild(e));
					break;
				case 27:
					gb || Zs(n, t);
					var s = Sb, c = Cb;
					Ku(n.type) && (Sb = n.stateNode, Cb = !1), fc(e, t, n), I(n, bd, n.stateNode), Sb = s, Cb = c;
					break;
				case 5: gb || Zs(n, t);
				case 6:
					if (s = Sb, c = Cb, Sb = null, fc(e, t, n), Sb = s, Cb = c, Sb !== null) {
						if (Cb) try {
							I(n, Ju, Sb, n.stateNode);
						} catch (e) {
							El(n, t, e);
						}
						else try {
							I(n, qu, Sb, n.stateNode);
						} catch (e) {
							El(n, t, e);
						}
					}
					break;
				case 18:
					Sb !== null && (Cb ? (e = Sb, Yu(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), hf(e)) : Yu(Sb, n.stateNode));
					break;
				case 4:
					s = Sb, c = Cb, Sb = n.stateNode.containerInfo, Cb = !0, fc(e, t, n), Sb = s, Cb = c;
					break;
				case 0:
				case 11:
				case 14:
				case 15:
					Hs(py, n, t), gb || Bs(n, t, my), fc(e, t, n);
					break;
				case 1:
					gb || (Zs(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function" && Js(n, t, s)), fc(e, t, n);
					break;
				case 21:
					fc(e, t, n);
					break;
				case 22:
					gb = (s = gb) || n.memoizedState !== null, fc(e, t, n), gb = s;
					break;
				default: fc(e, t, n);
			}
			(n.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Hn(n, X, Z, S_, C_), ii(r), oi(i), C_ = a, w_ = o;
		}
		function mc(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
				e = e.dehydrated;
				try {
					I(t, gd, e);
				} catch (e) {
					El(t, t.return, e);
				}
			}
		}
		function hc(e, t) {
			if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
				I(t, _d, e);
			} catch (e) {
				El(t, t.return, e);
			}
		}
		function gc(e) {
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
		function _c(e, t) {
			var n = gc(e);
			t.forEach(function(t) {
				if (!n.has(t)) {
					if (n.add(t), Dp) {
						if (bb !== null && xb !== null) Il(xb, bb);
						else throw Error("Expected finished root and lanes to be set. This is a bug in React.");
					}
					var r = jl.bind(null, e, t);
					t.then(r, r);
				}
			});
		}
		function vc(e, t) {
			var n = t.deletions;
			if (n !== null) for (var r = 0; r < n.length; r++) {
				var i = e, a = t, o = n[r], s = ri(), c = a;
				a: for (; c !== null;) {
					switch (c.tag) {
						case 27:
							if (Ku(c.type)) {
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
				pc(i, a, o), Sb = null, Cb = !1, (o.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Rn(o, X, Z, "Unmount"), ii(s), i = o, a = i.alternate, a !== null && (a.return = null), i.return = null;
			}
			if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) yc(t, e), t = t.sibling;
		}
		function yc(e, t) {
			var n = ri(), r = ai(), i = si(), a = ci(), o = e.alternate, s = e.flags;
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					vc(t, e), bc(e), s & 4 && (Hs(py | fy, e, e.return), Vs(py | fy, e), Bs(e, e.return, my | fy));
					break;
				case 1:
					if (vc(t, e), bc(e), s & 512 && (gb || o === null || Zs(o, o.return)), s & 64 && hb && (s = e.updateQueue, s !== null && (o = s.callbacks, o !== null))) {
						var c = s.shared.hiddenCallbacks;
						s.shared.hiddenCallbacks = c === null ? o : c.concat(o);
					}
					break;
				case 26:
					if (c = wb, vc(t, e), bc(e), s & 512 && (gb || o === null || Zs(o, o.return)), s & 4) {
						var l = o === null ? null : o.memoizedState;
						if (s = e.memoizedState, o === null) {
							if (s === null) {
								if (e.stateNode === null) {
									a: {
										s = e.type, o = e.memoizedProps, c = c.ownerDocument || c;
										b: switch (s) {
											case "title":
												l = c.getElementsByTagName("title")[0], (!l || l[Kp] || l[zp] || l.namespaceURI === km || l.hasAttribute("itemprop")) && (l = c.createElement(s), c.head.insertBefore(l, c.querySelector("head > title"))), vu(l, s, o), l[zp] = e, H(l), s = l;
												break a;
											case "link":
												var u = Fd("link", "href", c).get(s + (o.href || ""));
												if (u) {
													for (var d = 0; d < u.length; d++) if (l = u[d], l.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && l.getAttribute("rel") === (o.rel == null ? null : o.rel) && l.getAttribute("title") === (o.title == null ? null : o.title) && l.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
														u.splice(d, 1);
														break b;
													}
												}
												l = c.createElement(s), vu(l, s, o), c.head.appendChild(l);
												break;
											case "meta":
												if (u = Fd("meta", "content", c).get(s + (o.content || ""))) {
													for (d = 0; d < u.length; d++) if (l = u[d], L(o.content, "content"), l.getAttribute("content") === (o.content == null ? null : "" + o.content) && l.getAttribute("name") === (o.name == null ? null : o.name) && l.getAttribute("property") === (o.property == null ? null : o.property) && l.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && l.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
														u.splice(d, 1);
														break b;
													}
												}
												l = c.createElement(s), vu(l, s, o), c.head.appendChild(l);
												break;
											default: throw Error("getNodesForType encountered a type it did not expect: \"" + s + "\". This is a bug in React.");
										}
										l[zp] = e, H(l), s = l;
									}
									e.stateNode = s;
								} else Id(c, e.type, e.stateNode);
							} else e.stateNode = jd(c, s, e.memoizedProps);
						} else l === s ? s === null && e.stateNode !== null && tc(e, e.memoizedProps, o.memoizedProps) : (l === null ? o.stateNode !== null && (o = o.stateNode, o.parentNode.removeChild(o)) : l.count--, s === null ? Id(c, e.type, e.stateNode) : jd(c, s, e.memoizedProps));
					}
					break;
				case 27:
					vc(t, e), bc(e), s & 512 && (gb || o === null || Zs(o, o.return)), o !== null && s & 4 && tc(e, e.memoizedProps, o.memoizedProps);
					break;
				case 5:
					if (vc(t, e), bc(e), s & 512 && (gb || o === null || Zs(o, o.return)), e.flags & 32) {
						c = e.stateNode;
						try {
							I(e, Uu, c);
						} catch (t) {
							El(e, e.return, t);
						}
					}
					s & 4 && e.stateNode != null && (c = e.memoizedProps, tc(e, c, o === null ? c : o.memoizedProps)), s & 1024 && (_b = !0, e.type !== "form" && console.error("Unexpected host component type. Expected a form. This is a bug in React."));
					break;
				case 6:
					if (vc(t, e), bc(e), s & 4) {
						if (e.stateNode === null) throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
						s = e.memoizedProps, o = o === null ? s : o.memoizedProps, c = e.stateNode;
						try {
							I(e, Wu, c, o, s);
						} catch (t) {
							El(e, e.return, t);
						}
					}
					break;
				case 3:
					if (c = $r(), fC = null, l = wb, wb = xd(t.containerInfo), vc(t, e), wb = l, bc(e), s & 4 && o !== null && o.memoizedState.isDehydrated) try {
						I(e, hd, t.containerInfo);
					} catch (t) {
						El(e, e.return, t);
					}
					_b && (_b = !1, xc(e)), t.effectDuration += ei(c);
					break;
				case 4:
					s = wb, wb = xd(e.stateNode.containerInfo), vc(t, e), bc(e), wb = s;
					break;
				case 12:
					s = $r(), vc(t, e), bc(e), e.stateNode.effectDuration += ti(s);
					break;
				case 31:
					vc(t, e), bc(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, _c(e, s)));
					break;
				case 13:
					vc(t, e), bc(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (gx = hp()), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, _c(e, s)));
					break;
				case 22:
					c = e.memoizedState !== null;
					var f = o !== null && o.memoizedState !== null, p = hb, m = gb;
					if (hb = p || c, gb = m || f, vc(t, e), gb = m, hb = p, f && !c && !p && !m && (e.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && zn(e, X, Z), bc(e), s & 8192) a: for (t = e.stateNode, t._visibility = c ? t._visibility & ~wg : t._visibility | wg, !c || o === null || f || hb || gb || (wc(e), (e.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Rn(e, X, Z, "Disconnect")), o = null, t = e;;) {
						if (t.tag === 5 || t.tag === 26) {
							if (o === null) {
								f = o = t;
								try {
									l = f.stateNode, c ? I(f, Qu, l) : I(f, td, f.stateNode, f.memoizedProps);
								} catch (e) {
									El(f, f.return, e);
								}
							}
						} else if (t.tag === 6) {
							if (o === null) {
								f = t;
								try {
									u = f.stateNode, c ? I(f, $u, u) : I(f, nd, u, f.memoizedProps);
								} catch (e) {
									El(f, f.return, e);
								}
							}
						} else if (t.tag === 18) {
							if (o === null) {
								f = t;
								try {
									d = f.stateNode, c ? I(f, Zu, d) : I(f, ed, f.stateNode);
								} catch (e) {
									El(f, f.return, e);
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
					s & 4 && (s = e.updateQueue, s !== null && (o = s.retryQueue, o !== null && (s.retryQueue = null, _c(e, o))));
					break;
				case 19:
					vc(t, e), bc(e), s & 4 && (s = e.updateQueue, s !== null && (e.updateQueue = null, _c(e, s)));
					break;
				case 30: break;
				case 21: break;
				default: vc(t, e), bc(e);
			}
			(e.mode & Ng) !== Y && 0 <= X && 0 <= Z && ((w_ || .05 < S_) && Hn(e, X, Z, S_, C_), e.alternate === null && e.return !== null && e.return.alternate !== null && .05 < Z - X && (cc(e.return.alternate, e.return) || Rn(e, X, Z, "Mount"))), ii(n), oi(r), C_ = i, w_ = a;
		}
		function bc(e) {
			var t = e.flags;
			if (t & 2) {
				try {
					I(e, oc, e);
				} catch (t) {
					El(e, e.return, t);
				}
				e.flags &= -3;
			}
			t & 4096 && (e.flags &= -4097);
		}
		function xc(e) {
			if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
				var t = e;
				xc(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
			}
		}
		function Sc(e, t) {
			if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) uc(e, t.alternate, t), t = t.sibling;
		}
		function Cc(e) {
			var t = ri(), n = ai(), r = si(), i = ci();
			switch (e.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Bs(e, e.return, my), wc(e);
					break;
				case 1:
					Zs(e, e.return);
					var a = e.stateNode;
					typeof a.componentWillUnmount == "function" && Js(e, e.return, a), wc(e);
					break;
				case 27: I(e, bd, e.stateNode);
				case 26:
				case 5:
					Zs(e, e.return), wc(e);
					break;
				case 22:
					e.memoizedState === null && wc(e);
					break;
				case 30:
					wc(e);
					break;
				default: wc(e);
			}
			(e.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Hn(e, X, Z, S_, C_), ii(t), oi(n), C_ = r, w_ = i;
		}
		function wc(e) {
			for (e = e.child; e !== null;) Cc(e), e = e.sibling;
		}
		function Tc(e, t, n, r) {
			var i = ri(), a = ai(), o = si(), s = ci(), c = n.flags;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Ec(e, n, r), zs(n, my);
					break;
				case 1:
					if (Ec(e, n, r), t = n.stateNode, typeof t.componentDidMount == "function" && I(n, xv, n, t), t = n.updateQueue, t !== null) {
						e = n.stateNode;
						try {
							I(n, Yi, t, e);
						} catch (e) {
							El(n, n.return, e);
						}
					}
					r && c & 64 && Gs(n), Xs(n, n.return);
					break;
				case 27: sc(n);
				case 26:
				case 5:
					Ec(e, n, r), r && t === null && c & 4 && ec(n), Xs(n, n.return);
					break;
				case 12:
					if (r && c & 4) {
						c = $r(), Ec(e, n, r), r = n.stateNode, r.effectDuration += ti(c);
						try {
							I(n, Qs, n, t, __, r.effectDuration);
						} catch (e) {
							El(n, n.return, e);
						}
					} else Ec(e, n, r);
					break;
				case 31:
					Ec(e, n, r), r && c & 4 && mc(e, n);
					break;
				case 13:
					Ec(e, n, r), r && c & 4 && hc(e, n);
					break;
				case 22:
					n.memoizedState === null && Ec(e, n, r), Xs(n, n.return);
					break;
				case 30: break;
				default: Ec(e, n, r);
			}
			(n.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Hn(n, X, Z, S_, C_), ii(i), oi(a), C_ = o, w_ = s;
		}
		function Ec(e, t, n) {
			for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) Tc(e, t.alternate, t, n), t = t.sibling;
		}
		function Dc(e, t) {
			var n = null;
			e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && Yr(e), n != null && Xr(n));
		}
		function Oc(e, t) {
			e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (Yr(t), e != null && Xr(e));
		}
		function kc(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (t = t.child; t !== null;) {
				var a = t.sibling;
				Ac(e, t, n, r, a === null ? i : a.actualStartTime), t = a;
			}
		}
		function Ac(e, t, n, r, i) {
			var a = ri(), o = ai(), s = si(), c = ci(), l = vg, u = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					(t.mode & Ng) !== Y && 0 < t.actualStartTime && t.flags & 1 && Bn(t, t.actualStartTime, i, Tb, n), kc(e, t, n, r, i), u & 2048 && Us(t, hy | fy);
					break;
				case 1:
					(t.mode & Ng) !== Y && 0 < t.actualStartTime && (t.flags & 128 ? Vn(t, t.actualStartTime, i, []) : t.flags & 1 && Bn(t, t.actualStartTime, i, Tb, n)), kc(e, t, n, r, i);
					break;
				case 3:
					var d = $r(), f = Tb;
					Tb = t.alternate !== null && t.alternate.memoizedState.isDehydrated && !(t.flags & 256), kc(e, t, n, r, i), Tb = f, u & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), r = t.memoizedState.cache, r !== n && (Yr(r), n != null && Xr(n))), e.passiveEffectDuration += ei(d);
					break;
				case 12:
					if (u & 2048) {
						u = $r(), kc(e, t, n, r, i), e = t.stateNode, e.passiveEffectDuration += ti(u);
						try {
							I(t, $s, t, t.alternate, __, e.passiveEffectDuration);
						} catch (e) {
							El(t, t.return, e);
						}
					} else kc(e, t, n, r, i);
					break;
				case 31:
					u = Tb, d = t.alternate === null ? null : t.alternate.memoizedState, f = t.memoizedState, d !== null && f === null ? (f = t.deletions, f !== null && 0 < f.length && f[0].tag === 18 ? (Tb = !1, d = d.hydrationErrors, d !== null && Vn(t, t.actualStartTime, i, d)) : Tb = !0) : Tb = !1, kc(e, t, n, r, i), Tb = u;
					break;
				case 13:
					u = Tb, d = t.alternate === null ? null : t.alternate.memoizedState, f = t.memoizedState, d === null || d.dehydrated === null || f !== null && f.dehydrated !== null ? Tb = !1 : (f = t.deletions, f !== null && 0 < f.length && f[0].tag === 18 ? (Tb = !1, d = d.hydrationErrors, d !== null && Vn(t, t.actualStartTime, i, d)) : Tb = !0), kc(e, t, n, r, i), Tb = u;
					break;
				case 23: break;
				case 22:
					f = t.stateNode, d = t.alternate, t.memoizedState === null ? f._visibility & Tg ? kc(e, t, n, r, i) : (f._visibility |= Tg, jc(e, t, n, r, !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), i), (t.mode & Ng) === Y || Tb || (e = t.actualStartTime, 0 <= e && .05 < i - e && zn(t, e, i), 0 <= X && 0 <= Z && .05 < Z - X && zn(t, X, Z))) : f._visibility & Tg ? kc(e, t, n, r, i) : Nc(e, t, n, r, i), u & 2048 && Dc(d, t);
					break;
				case 24:
					kc(e, t, n, r, i), u & 2048 && Oc(t.alternate, t);
					break;
				default: kc(e, t, n, r, i);
			}
			(t.mode & Ng) !== Y && ((e = !Tb && t.alternate === null && t.return !== null && t.return.alternate !== null) && (n = t.actualStartTime, 0 <= n && .05 < i - n && Rn(t, n, i, "Mount")), 0 <= X && 0 <= Z && ((w_ || .05 < S_) && Hn(t, X, Z, S_, C_), e && .05 < Z - X && Rn(t, X, Z, "Mount"))), ii(a), oi(o), C_ = s, w_ = c, vg = l;
		}
		function jc(e, t, n, r, i, a) {
			for (i &&= !!(t.subtreeFlags & 10256) || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child), t = t.child; t !== null;) {
				var o = t.sibling;
				Mc(e, t, n, r, i, o === null ? a : o.actualStartTime), t = o;
			}
		}
		function Mc(e, t, n, r, i, a) {
			var o = ri(), s = ai(), c = si(), l = ci(), u = vg;
			i && (t.mode & Ng) !== Y && 0 < t.actualStartTime && t.flags & 1 && Bn(t, t.actualStartTime, a, Tb, n);
			var d = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15:
					jc(e, t, n, r, i, a), Us(t, hy);
					break;
				case 23: break;
				case 22:
					var f = t.stateNode;
					t.memoizedState === null ? (f._visibility |= Tg, jc(e, t, n, r, i, a)) : f._visibility & Tg ? jc(e, t, n, r, i, a) : Nc(e, t, n, r, a), i && d & 2048 && Dc(t.alternate, t);
					break;
				case 24:
					jc(e, t, n, r, i, a), i && d & 2048 && Oc(t.alternate, t);
					break;
				default: jc(e, t, n, r, i, a);
			}
			(t.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Hn(t, X, Z, S_, C_), ii(o), oi(s), C_ = c, w_ = l, vg = u;
		}
		function Nc(e, t, n, r, i) {
			if (t.subtreeFlags & 10256 || t.actualDuration !== 0 && (t.alternate === null || t.alternate.child !== t.child)) for (var a = t.child; a !== null;) {
				t = a.sibling;
				var o = e, s = n, c = r, l = t === null ? i : t.actualStartTime, u = vg;
				(a.mode & Ng) !== Y && 0 < a.actualStartTime && a.flags & 1 && Bn(a, a.actualStartTime, l, Tb, s);
				var d = a.flags;
				switch (a.tag) {
					case 22:
						Nc(o, a, s, c, l), d & 2048 && Dc(a.alternate, a);
						break;
					case 24:
						Nc(o, a, s, c, l), d & 2048 && Oc(a.alternate, a);
						break;
					default: Nc(o, a, s, c, l);
				}
				vg = u, a = t;
			}
		}
		function Pc(e, t, n) {
			if (e.subtreeFlags & Eb) for (e = e.child; e !== null;) Fc(e, t, n), e = e.sibling;
		}
		function Fc(e, t, n) {
			switch (e.tag) {
				case 26:
					Pc(e, t, n), e.flags & Eb && e.memoizedState !== null && zd(n, wb, e.memoizedState, e.memoizedProps);
					break;
				case 5:
					Pc(e, t, n);
					break;
				case 3:
				case 4:
					var r = wb;
					wb = xd(e.stateNode.containerInfo), Pc(e, t, n), wb = r;
					break;
				case 22:
					e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Eb, Eb = 16777216, Pc(e, t, n), Eb = r) : Pc(e, t, n));
					break;
				default: Pc(e, t, n);
			}
		}
		function Ic(e) {
			var t = e.alternate;
			if (t !== null && (e = t.child, e !== null)) {
				t.child = null;
				do
					t = e.sibling, e.sibling = null, e = t;
				while (e !== null);
			}
		}
		function Lc(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = ri();
					yb = r, Vc(r, e), (r.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Rn(r, X, Z, "Unmount"), ii(i);
				}
				Ic(e);
			}
			if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Rc(e), e = e.sibling;
		}
		function Rc(e) {
			var t = ri(), n = ai(), r = si(), i = ci();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Lc(e), e.flags & 2048 && Ws(e, e.return, hy | fy);
					break;
				case 3:
					var a = $r();
					Lc(e), e.stateNode.passiveEffectDuration += ei(a);
					break;
				case 12:
					a = $r(), Lc(e), e.stateNode.passiveEffectDuration += ti(a);
					break;
				case 22:
					a = e.stateNode, e.memoizedState !== null && a._visibility & Tg && (e.return === null || e.return.tag !== 13) ? (a._visibility &= ~Tg, zc(e), (e.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Rn(e, X, Z, "Disconnect")) : Lc(e);
					break;
				default: Lc(e);
			}
			(e.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Hn(e, X, Z, S_, C_), ii(t), oi(n), w_ = i, C_ = r;
		}
		function zc(e) {
			var t = e.deletions;
			if (e.flags & 16) {
				if (t !== null) for (var n = 0; n < t.length; n++) {
					var r = t[n], i = ri();
					yb = r, Vc(r, e), (r.mode & Ng) !== Y && 0 <= X && 0 <= Z && .05 < Z - X && Rn(r, X, Z, "Unmount"), ii(i);
				}
				Ic(e);
			}
			for (e = e.child; e !== null;) Bc(e), e = e.sibling;
		}
		function Bc(e) {
			var t = ri(), n = ai(), r = si(), i = ci();
			switch (e.tag) {
				case 0:
				case 11:
				case 15:
					Ws(e, e.return, hy), zc(e);
					break;
				case 22:
					var a = e.stateNode;
					a._visibility & Tg && (a._visibility &= ~Tg, zc(e));
					break;
				default: zc(e);
			}
			(e.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Hn(e, X, Z, S_, C_), ii(t), oi(n), w_ = i, C_ = r;
		}
		function Vc(e, t) {
			for (; yb !== null;) {
				var n = yb, r = n, i = t, a = ri(), o = ai(), s = si(), c = ci();
				switch (r.tag) {
					case 0:
					case 11:
					case 15:
						Ws(r, i, hy);
						break;
					case 23:
					case 22:
						r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool, i != null && Yr(i));
						break;
					case 24: Xr(r.memoizedState.cache);
				}
				if ((r.mode & Ng) !== Y && 0 <= X && 0 <= Z && (w_ || .05 < S_) && Hn(r, X, Z, S_, C_), ii(a), oi(o), w_ = c, C_ = s, r = n.child, r !== null) r.return = n, yb = r;
				else a: for (n = e; yb !== null;) {
					if (r = yb, a = r.sibling, o = r.return, dc(r), r === n) {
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
		function Hc() {
			kb.forEach(function(e) {
				return e();
			});
		}
		function Uc() {
			var e = typeof IS_REACT_ACT_ENVIRONMENT < "u" ? IS_REACT_ACT_ENVIRONMENT : void 0;
			return e || J.actQueue === null || console.error("The current testing environment is not configured to support act(...)"), e;
		}
		function Wc(e) {
			if ((Vb & Mb) !== jb && Wb !== 0) return Wb & -Wb;
			var t = J.T;
			return t === null ? Ie() : (t._updatedFibers ||= /* @__PURE__ */ new Set(), t._updatedFibers.add(e), Jl());
		}
		function Gc() {
			if (dx === 0) {
				if (!(Wb & 536870912) || Xg) {
					var e = Mp;
					Mp <<= 1, !(Mp & 3932160) && (Mp = 262144), dx = e;
				} else dx = 536870912;
			}
			return e = oy.current, e !== null && (e.flags |= 32), dx;
		}
		function Kc(e, t, n) {
			if ($x && console.error("useInsertionEffect must not schedule updates."), Jx && (Yx = !0), (e === Hb && (tx === qb || tx === ex) || e.cancelPendingCommit !== null) && (el(e, 0), Xc(e, Wb, dx, !1)), Oe(e, n), (Vb & Mb) !== jb && e === Hb) {
				if (lp) switch (t.tag) {
					case 0:
					case 11:
					case 15:
						e = Ub && D(Ub) || "Unknown", nS.has(e) || (nS.add(e), t = D(t) || "Unknown", console.error("Cannot update a component (`%s`) while rendering a different component (`%s`). To locate the bad setState() call inside `%s`, follow the stack trace as described in https://react.dev/link/setstate-in-render", t, e, e));
						break;
					case 1: tS ||= (console.error("Cannot update during an existing state transition (such as within `render`). Render methods should be a pure function of props and state."), !0);
				}
			} else Dp && Ne(e, t, n), Rl(t), e === Hb && ((Vb & Mb) === jb && (lx |= n), sx === Rb && Xc(e, Wb, dx, !1)), zl(e);
		}
		function qc(e, t, n) {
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
			a = (n = !n && !(t & 127) && (t & e.expiredLanes) === 0 || we(e, t)) ? ll(e, t) : sl(e, t, !0);
			var o = n;
			do {
				if (a === Pb) {
					ix && !n && Xc(e, t, 0, !1), t = tx, Z_ = f_(), X_ = t;
					break;
				}
				if (r = hp(), i = e.current.alternate, o && !Yc(i)) Ln(t), i = g_, a = r, !mg || a <= i || (Sx ? Sx.run(console.timeStamp.bind(console, "Teared Render", i, a, _g, gg, "error")) : console.timeStamp("Teared Render", i, a, _g, gg, "error")), $c(t, r), a = sl(e, t, !1), o = !1;
				else {
					if (a === Ib) {
						if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
						else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
						if (s !== 0) {
							Ln(t), qn(g_, r, t, Sx), $c(t, r), t = s;
							a: {
								r = e, a = o, o = px;
								var c = r.current.memoizedState.isDehydrated;
								if (c && (el(r, s).flags |= 256), s = sl(r, s, !1), s !== Ib) {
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
						Ln(t), qn(g_, r, t, Sx), $c(t, r), el(e, 0), Xc(e, t, 0, !0);
						break;
					}
					a: {
						switch (n = e, a) {
							case Pb:
							case Fb: throw Error("Root did not complete. This is a bug in React.");
							case Rb: if ((t & 4194048) !== t) break;
							case zb:
								Ln(t), Wn(g_, r, t, Sx), $c(t, r), i = t, i & 127 ? P_ = r : i & 4194048 && (G_ = r), Xc(n, t, dx, !rx);
								break a;
							case Ib:
								mx = null;
								break;
							case Lb:
							case Bb: break;
							default: throw Error("Unknown root exit status.");
						}
						if (J.actQueue !== null) _l(n, i, t, mx, xx, hx, dx, lx, fx, a, null, null, g_, r);
						else {
							if ((t & 62914560) === t && (o = gx + vx - hp(), 10 < o)) {
								if (Xc(n, t, dx, !rx), Ce(n, 0, !0) !== 0) break a;
								Lx = t, n.timeoutHandle = ZS(Jc.bind(null, n, i, mx, xx, hx, t, dx, lx, fx, rx, a, "Throttled", g_, r), o);
								break a;
							}
							Jc(n, i, mx, xx, hx, t, dx, lx, fx, rx, a, null, g_, r);
						}
					}
					break;
				}
			} while (1);
			zl(e);
		}
		function Jc(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
				unsuspend: qt
			}, Fc(t, a, h), m = (a & 62914560) === a ? gx - hp() : (a & 4194048) === a ? _x - hp() : 0, m = Bd(h, m), m !== null) ? (Lx = a, e.cancelPendingCommit = m(_l.bind(null, e, t, a, n, r, i, o, s, c, u, h, h.waitingForViewTransition ? "Waiting for the previous Animation" : 0 < h.count ? 0 < h.imgCount ? "Suspended on CSS and Images" : "Suspended on CSS" : h.imgCount === 1 ? "Suspended on an Image" : 0 < h.imgCount ? "Suspended on Images" : null, f, p)), Xc(e, a, o, !l)) : _l(e, t, a, n, r, i, o, s, c, u, h, d, f, p);
		}
		function Yc(e) {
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
		function Xc(e, t, n, r) {
			t &= ~ux, t &= ~lx, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
			for (var i = t; 0 < i;) {
				var a = 31 - Op(i), o = 1 << a;
				r[a] = -1, i &= ~o;
			}
			n !== 0 && Ae(e, n, t);
		}
		function Zc() {
			return (Vb & (Mb | Nb)) !== jb || (Bl(0, !1), !1);
		}
		function Qc() {
			if (Ub !== null) {
				if (tx === Gb) var e = Ub.return;
				else e = Ub, Lr(), _a(e), Bv = null, Vv = 0, e = Ub;
				for (; e !== null;) Ls(e.alternate, e), e = e.return;
				Ub = null;
			}
		}
		function $c(e, t) {
			e & 127 && (T_ = t), e & 4194048 && (F_ = t), e & 62914560 && (K_ = t), e & 2080374784 && (q_ = t);
		}
		function el(e, t) {
			mg && (console.timeStamp("Blocking Track", .003, .003, "Blocking", gg, "primary-light"), console.timeStamp("Transition Track", .003, .003, "Transition", gg, "primary-light"), console.timeStamp("Suspense Track", .003, .003, "Suspense", gg, "primary-light"), console.timeStamp("Idle Track", .003, .003, "Idle", gg, "primary-light"));
			var n = g_;
			if (g_ = f_(), Wb !== 0 && 0 < n) {
				if (Ln(Wb), sx === Lb || sx === Rb) Wn(n, g_, t, Sx);
				else {
					var r = g_, i = Sx;
					if (mg && !(r <= n)) {
						var a = (t & 738197653) === t ? "tertiary-dark" : "primary-dark", o = (t & 536870912) === t ? "Prewarm" : (t & 201326741) === t ? "Interrupted Hydration" : "Interrupted Render";
						i ? i.run(console.timeStamp.bind(console, o, n, r, _g, gg, a)) : console.timeStamp(o, n, r, _g, gg, a);
					}
				}
				$c(Wb, g_);
			}
			if (n = Sx, Sx = null, t & 127) {
				Sx = D_, i = 0 <= E_ && E_ < T_ ? T_ : E_, r = 0 <= j_ && j_ < T_ ? T_ : j_, a = 0 <= r ? r : 0 <= i ? i : g_, 0 <= P_ ? (Ln(2), Gn(P_, a, t, n)) : J_ & 127 && (Ln(2), Xn(T_, a, Y_)), n = i;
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
			if (t & 4194048 && (Sx = z_, i = 0 <= I_ && I_ < F_ ? F_ : I_, n = 0 <= L_ && L_ < F_ ? F_ : L_, r = 0 <= H_ && H_ < F_ ? F_ : H_, a = 0 <= r ? r : 0 <= n ? n : g_, 0 <= G_ ? (Ln(256), Gn(G_, a, t, Sx)) : J_ & 4194048 && (Ln(256), Xn(F_, a, Y_)), d = r, s = U_, c = 0 < W_, l = R_ === h_, a = g_, r = z_, o = B_, u = V_, mg && (_g = "Transition", 0 < n ? n > a && (n = a) : n = a, 0 < i ? i > n && (i = n) : i = n, 0 < d ? d > i && (d = i) : d = i, i > d && s !== null && (f = c ? "secondary-light" : "warning", r ? r.run(console.timeStamp.bind(console, c ? "Consecutive" : "Event: " + s, d, i, _g, gg, f)) : console.timeStamp(c ? "Consecutive" : "Event: " + s, d, i, _g, gg, f)), n > i && (r ? r.run(console.timeStamp.bind(console, "Action", i, n, _g, gg, "primary-dark")) : console.timeStamp("Action", i, n, _g, gg, "primary-dark")), a > n && (i = l ? "Promise Resolved" : 5 < a - n ? "Update Blocked" : "Update", d = [], u != null && d.push(["Component name", u]), o != null && d.push(["Method name", o]), n = {
				start: n,
				end: a,
				detail: { devtools: {
					properties: d,
					track: _g,
					trackGroup: gg,
					color: "primary-light"
				} }
			}, r ? r.run(performance.measure.bind(performance, i, n)) : performance.measure(i, n))), L_ = I_ = -1.1, R_ = 0, G_ = -1.1, W_ = H_, H_ = -1.1, F_ = f_()), t & 62914560 && J_ & 62914560 && (Ln(4194304), Xn(K_, g_, Y_)), t & 2080374784 && J_ & 2080374784 && (Ln(268435456), Xn(q_, g_, Y_)), n = e.timeoutHandle, n !== $S && (e.timeoutHandle = $S, QS(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Lx = 0, Qc(), Hb = e, Ub = n = ur(e.current, null), Wb = t, tx = Gb, nx = null, rx = !1, ix = we(e, t), ax = !1, sx = Pb, fx = dx = ux = lx = cx = 0, mx = px = null, hx = !1, t & 8 && (t |= t & 32), r = e.entangledLanes, r !== 0) for (e = e.entanglements, r &= t; 0 < r;) i = 31 - Op(r), a = 1 << i, t |= e[i], r &= ~a;
			return ox = t, Zn(), e = rg(), 1e3 < e - tg && (J.recentlyCreatedOwnerStacks = 0, tg = e), ov.discardPendingWarnings(), n;
		}
		function tl(e, t) {
			Q = null, J.H = Fy, J.getCurrentStack = null, lp = !1, cp = null, t === Pv || t === Iv ? (t = Ei(), tx = Jb) : t === Fv ? (t = Ei(), tx = Yb) : tx = t === rb ? $b : typeof t == "object" && t && typeof t.then == "function" ? Zb : Kb, nx = t;
			var n = Ub;
			n === null ? (sx = Fb, Jo(e, vr(t, e.current))) : n.mode & Ng && ui(n);
		}
		function nl() {
			var e = oy.current;
			return e === null ? !0 : (Wb & 4194048) === Wb ? sy === null : (Wb & 62914560) === Wb || Wb & 536870912 ? e === sy : !1;
		}
		function rl() {
			var e = J.H;
			return J.H = Fy, e === null ? Fy : e;
		}
		function il() {
			var e = J.A;
			return J.A = Db, e;
		}
		function al(e) {
			Sx === null && (Sx = e._debugTask == null ? null : e._debugTask);
		}
		function ol() {
			sx = Rb, rx || (Wb & 4194048) !== Wb && oy.current !== null || (ix = !0), !(cx & 134217727) && !(lx & 134217727) || Hb === null || Xc(Hb, Wb, dx, !1);
		}
		function sl(e, t, n) {
			var r = Vb;
			Vb |= Mb;
			var i = rl(), a = il();
			if (Hb !== e || Wb !== t) {
				if (Dp) {
					var o = e.memoizedUpdaters;
					0 < o.size && (Il(e, Wb), o.clear()), Pe(e, t);
				}
				xx = null, el(e, t);
			}
			t = !1, o = sx;
			a: do
				try {
					if (tx !== Gb && Ub !== null) {
						var s = Ub, c = nx;
						switch (tx) {
							case $b:
								Qc(), o = zb;
								break a;
							case Jb:
							case qb:
							case ex:
							case Zb:
								oy.current === null && (t = !0);
								var l = tx;
								if (tx = Gb, nx = null, ml(e, s, c, l), n && ix) {
									o = Pb;
									break a;
								}
								break;
							default: l = tx, tx = Gb, nx = null, ml(e, s, c, l);
						}
					}
					cl(), o = sx;
					break;
				} catch (t) {
					tl(e, t);
				}
			while (1);
			return t && e.shellSuspendCounter++, Lr(), Vb = r, J.H = i, J.A = a, Ub === null && (Hb = null, Wb = 0, Zn()), o;
		}
		function cl() {
			for (; Ub !== null;) dl(Ub);
		}
		function ll(e, t) {
			var n = Vb;
			Vb |= Mb;
			var r = rl(), i = il();
			if (Hb !== e || Wb !== t) {
				if (Dp) {
					var a = e.memoizedUpdaters;
					0 < a.size && (Il(e, Wb), a.clear()), Pe(e, t);
				}
				xx = null, yx = hp() + bx, el(e, t);
			} else ix = we(e, t);
			a: do
				try {
					if (tx !== Gb && Ub !== null) b: switch (t = Ub, a = nx, tx) {
						case Kb:
							tx = Gb, nx = null, ml(e, t, a, Kb);
							break;
						case qb:
						case ex:
							if (Ci(a)) {
								tx = Gb, nx = null, fl(t);
								break;
							}
							t = function() {
								tx !== qb && tx !== ex || Hb !== e || (tx = Qb), zl(e);
							}, a.then(t, t);
							break a;
						case Jb:
							tx = Qb;
							break a;
						case Yb:
							tx = Xb;
							break a;
						case Qb:
							Ci(a) ? (tx = Gb, nx = null, fl(t)) : (tx = Gb, nx = null, ml(e, t, a, Qb));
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
											l === null ? Ub = null : (Ub = l, hl(l));
										}
										break b;
									}
									break;
								default: console.error("Unexpected type of fiber triggered a suspensey commit. This is a bug in React.");
							}
							tx = Gb, nx = null, ml(e, t, a, Xb);
							break;
						case Zb:
							tx = Gb, nx = null, ml(e, t, a, Zb);
							break;
						case $b:
							Qc(), sx = zb;
							break a;
						default: throw Error("Unexpected SuspendedReason. This is a bug in React.");
					}
					J.actQueue === null ? ul() : cl();
					break;
				} catch (t) {
					tl(e, t);
				}
			while (1);
			return Lr(), J.H = r, J.A = i, Vb = n, Ub === null ? (Hb = null, Wb = 0, Zn(), sx) : Pb;
		}
		function ul() {
			for (; Ub !== null && !pp();) dl(Ub);
		}
		function dl(e) {
			var t = e.alternate;
			(e.mode & Ng) === Y ? t = I(e, Os, t, e, ox) : (li(e), t = I(e, Os, t, e, ox), ui(e)), e.memoizedProps = e.pendingProps, t === null ? hl(e) : Ub = t;
		}
		function fl(e) {
			var t = I(e, pl, e);
			e.memoizedProps = e.pendingProps, t === null ? hl(e) : Ub = t;
		}
		function pl(e) {
			var t = e.alternate, n = (e.mode & Ng) !== Y;
			switch (n && li(e), e.tag) {
				case 15:
				case 0:
					t = fs(t, e, e.pendingProps, e.type, void 0, Wb);
					break;
				case 11:
					t = fs(t, e, e.pendingProps, e.type.render, e.ref, Wb);
					break;
				case 5: _a(e);
				default: Ls(t, e), e = Ub = dr(e, ox), t = Os(t, e, ox);
			}
			return n && ui(e), t;
		}
		function ml(e, t, n, r) {
			Lr(), _a(t), Bv = null, Vv = 0;
			var i = t.return;
			try {
				if ($o(e, i, t, n, Wb)) {
					sx = Fb, Jo(e, vr(n, e.current)), Ub = null;
					return;
				}
			} catch (t) {
				if (i !== null) throw Ub = i, t;
				sx = Fb, Jo(e, vr(n, e.current)), Ub = null;
				return;
			}
			t.flags & 32768 ? (Xg || r === Kb ? e = !0 : ix || Wb & 536870912 ? e = !1 : (rx = e = !0, (r === qb || r === ex || r === Jb || r === Zb) && (r = oy.current, r !== null && r.tag === 13 && (r.flags |= 16384))), gl(t, e)) : hl(t);
		}
		function hl(e) {
			var t = e;
			do {
				if (t.flags & 32768) {
					gl(t, rx);
					return;
				}
				var n = t.alternate;
				if (e = t.return, li(t), n = I(t, Fs, n, t, ox), (t.mode & Ng) !== Y && di(t), n !== null) {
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
		function gl(e, t) {
			do {
				var n = Is(e.alternate, e);
				if (n !== null) {
					n.flags &= 32767, Ub = n;
					return;
				}
				if ((e.mode & Ng) !== Y) {
					di(e), n = e.actualDuration;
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
		function _l(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
			e.cancelPendingCommit = null;
			do
				Cl();
			while (Px !== Ox);
			if (ov.flushLegacyContextWarning(), ov.flushPendingUnsafeLifecycleWarnings(), (Vb & (Mb | Nb)) !== jb) throw Error("Should not already be working.");
			if (Ln(n), l === Ib ? qn(f, p, n, Sx) : r === null ? Un(f, p, n, Sx) : Kn(f, p, n, r, t !== null && t.alternate !== null && t.alternate.memoizedState.isDehydrated && !!(t.flags & 256), Sx), t !== null) {
				if (n === 0 && console.error("finishedLanes should not be empty during a commit. This is a bug in React."), t === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
				if (a = t.lanes | t.childLanes, a |= Og, ke(e, n, a, o, s, c), e === Hb && (Ub = Hb = null, Wb = 0), Ix = t, Fx = e, Lx = n, Rx = a, Bx = i, Vx = r, zx = p, Hx = d, Ux = wx, Wx = null, t.actualDuration !== 0 || t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Ll(yp, function() {
					return XS = window.event, Ux === wx && (Ux = Ex), wl(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), y_ = null, __ = f_(), d !== null && Jn(p, __, d, Sx), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = J.T, J.T = null, i = Vf.p, Vf.p = Pp, o = Vb, Vb |= Nb;
					try {
						lc(e, t, n);
					} finally {
						Vb = o, Vf.p = i, J.T = r;
					}
				}
				Px = kx, vl(), yl(), bl();
			}
		}
		function vl() {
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
						bb = n, xb = e, ni(), yc(t, e), xb = bb = null, n = qS;
						var o = Dn(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
						if (o !== s && s && s.ownerDocument && En(s.ownerDocument.documentElement, s)) {
							if (c !== null && On(s)) {
								var l = c.start, u = c.end;
								if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
								else {
									var d = s.ownerDocument || document, f = d && d.defaultView || window;
									if (f.getSelection) {
										var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
										!p.extend && h > g && (o = g, g = h, h = o);
										var _ = Tn(s, h), v = Tn(s, g);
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
		function yl() {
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
						bb = n, xb = e, ni(), uc(e, t.alternate, t), xb = bb = null;
					} finally {
						Vb = a, Vf.p = i, J.T = r;
					}
				}
				e = zx, t = Hx, v_ = f_(), e = t === null ? e : __, t = v_, n = Ux === Tx, r = Sx, y_ === null ? !mg || t <= e || (r ? r.run(console.timeStamp.bind(console, n ? "Commit Interrupted View Transition" : "Commit", e, t, _g, gg, n ? "error" : "secondary-dark")) : console.timeStamp(n ? "Commit Interrupted View Transition" : "Commit", e, t, _g, gg, n ? "error" : "secondary-dark")) : Yn(e, t, y_, !1, r), Px = jx;
			}
		}
		function bl() {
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
				i ? Px = Nx : (Px = Ox, Ix = Fx = null, Sl(e, e.pendingLanes), Zx = 0, Qx = null);
				var a = e.pendingLanes;
				if (a === 0 && (Cx = null), i || Pl(e), a = Fe(t), r = r.stateNode, Tp && typeof Tp.onCommitFiberRoot == "function") try {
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
				if (Dp && e.memoizedUpdaters.clear(), Hc(), n !== null) {
					o = J.T, s = Vf.p, Vf.p = Pp, J.T = null;
					try {
						var c = e.onRecoverableError;
						for (r = 0; r < n.length; r++) {
							var l = n[r], u = xl(l.stack);
							I(l.source, c, l.value, u);
						}
					} finally {
						J.T = o, Vf.p = s;
					}
				}
				Lx & 3 && Cl(), zl(e), a = e.pendingLanes, t & 261930 && a & 42 ? ($_ = !0, e === qx ? Kx++ : (Kx = 0, qx = e)) : Kx = 0, i || $c(t, v_), Bl(0, !1);
			}
		}
		function xl(e) {
			return e = { componentStack: e }, Object.defineProperty(e, "digest", { get: function() {
				console.error("You are accessing \"digest\" from the errorInfo object passed to onRecoverableError. This property is no longer provided as part of errorInfo but can be accessed as a property of the Error instance itself.");
			} }), e;
		}
		function Sl(e, t) {
			(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Xr(t)));
		}
		function Cl() {
			return vl(), yl(), bl(), wl();
		}
		function wl() {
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
				Ln(o), Jx = !0, Yx = !1;
				var s = 0;
				if (y_ = null, s = hp(), Ux === Dx) Xn(v_, s, Y_);
				else {
					var c = v_, l = s, u = Ux === Ex;
					!mg || l <= c || (Sx ? Sx.run(console.timeStamp.bind(console, u ? "Waiting for Paint" : "Waiting", c, l, _g, gg, "secondary-light")) : console.timeStamp(u ? "Waiting for Paint" : "Waiting", c, l, _g, gg, "secondary-light"));
				}
				c = Vb, Vb |= Nb;
				var d = r.current;
				ni(), Rc(d);
				var f = r.current;
				d = zx, ni(), Ac(r, f, o, a, d), Pl(r), Vb = c;
				var p = hp();
				if (f = s, d = Sx, y_ === null ? !mg || p <= f || (d ? d.run(console.timeStamp.bind(console, "Remaining Effects", f, p, _g, gg, "secondary-dark")) : console.timeStamp("Remaining Effects", f, p, _g, gg, "secondary-dark")) : Yn(f, p, y_, !0, d), $c(o, p), Bl(0, !1), Yx ? r === Qx ? Zx++ : (Zx = 0, Qx = r) : Zx = 0, Yx = Jx = !1, Tp && typeof Tp.onPostCommitFiberRoot == "function") try {
					Tp.onPostCommitFiberRoot(wp, r);
				} catch (e) {
					Ep || (Ep = !0, console.error("React instrumentation encountered an error: %o", e));
				}
				var m = r.current.stateNode;
				return m.effectDuration = 0, m.passiveEffectDuration = 0, !0;
			} finally {
				Vf.p = i, J.T = n, Sl(e, t);
			}
		}
		function Tl(e, t, n) {
			t = vr(n, t), pi(t), t = Xo(e.stateNode, t, 2), e = Ui(e, t, 2), e !== null && (Oe(e, 2), zl(e));
		}
		function El(e, t, n) {
			if ($x = !1, e.tag === 3) Tl(e, e, n);
			else {
				for (; t !== null;) {
					if (t.tag === 3) {
						Tl(t, e, n);
						return;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Cx === null || !Cx.has(r))) {
							e = vr(n, e), pi(e), n = Zo(2), r = Ui(t, n, 2), r !== null && (Qo(n, r, t, e), Oe(r, 2), zl(r));
							return;
						}
					}
					t = t.return;
				}
				console.error("Internal React error: Attempted to capture a commit phase error inside a detached tree. This indicates a bug in React. Potential causes include deleting the same fiber more than once, committing an already-finished tree, or an inconsistent return pointer.\n\nError message:\n\n%s", n);
			}
		}
		function Dl(e, t, n) {
			var r = e.pingCache;
			if (r === null) {
				r = e.pingCache = new Ab();
				var i = /* @__PURE__ */ new Set();
				r.set(t, i);
			} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
			i.has(n) || (ax = !0, i.add(n), r = Ol.bind(null, e, t, n), Dp && Il(e, n), t.then(r, r));
		}
		function Ol(e, t, n) {
			var r = e.pingCache;
			r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, n & 127 ? 0 > E_ && (T_ = E_ = f_(), D_ = p_("Promise Resolved"), O_ = h_) : n & 4194048 && 0 > L_ && (F_ = L_ = f_(), z_ = p_("Promise Resolved"), R_ = h_), Uc() && J.actQueue === null && console.error("A suspended resource finished loading inside a test, but the event was not wrapped in act(...).\n\nWhen testing, code that resolves suspended data should be wrapped into act(...):\n\nact(() => {\n  /* finish loading suspended data */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act"), Hb === e && (Wb & n) === n && (sx === Rb || sx === Lb && (Wb & 62914560) === Wb && hp() - gx < vx ? (Vb & Mb) === jb && el(e, 0) : ux |= n, fx === Wb && (fx = 0)), zl(e);
		}
		function kl(e, t) {
			t === 0 && (t = Ee()), e = er(e, t), e !== null && (Oe(e, t), zl(e));
		}
		function Al(e) {
			var t = e.memoizedState, n = 0;
			t !== null && (n = t.retryLane), kl(e, n);
		}
		function jl(e, t) {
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
			r !== null && r.delete(t), kl(e, n);
		}
		function Ml(e, t, n) {
			if (t.subtreeFlags & 67117056) for (t = t.child; t !== null;) {
				var r = e, i = t, a = i.type === Df;
				a = n || a, i.tag === 22 ? i.memoizedState === null && (a && i.flags & 8192 ? I(i, Nl, r, i) : i.subtreeFlags & 67108864 && I(i, Ml, r, i, a)) : i.flags & 67108864 ? a && I(i, Nl, r, i) : Ml(r, i, a), t = t.sibling;
			}
		}
		function Nl(e, t) {
			z(!0);
			try {
				Cc(t), Bc(t), Tc(e, t.alternate, t, !1), Mc(e, t, 0, null, !1, 0);
			} finally {
				z(!1);
			}
		}
		function Pl(e) {
			var t = !0;
			e.current.mode & (Pg | Fg) || (t = !1), Ml(e, e.current, t);
		}
		function Fl(e) {
			if ((Vb & Mb) === jb) {
				var t = e.tag;
				if (t === 3 || t === 1 || t === 0 || t === 11 || t === 14 || t === 15) {
					if (t = D(e) || "ReactComponent", eS !== null) {
						if (eS.has(t)) return;
						eS.add(t);
					} else eS = /* @__PURE__ */ new Set([t]);
					I(e, function() {
						console.error("Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.");
					});
				}
			}
		}
		function Il(e, t) {
			Dp && e.memoizedUpdaters.forEach(function(n) {
				Ne(e, n, t);
			});
		}
		function Ll(e, t) {
			var n = J.actQueue;
			return n === null ? dp(e, t) : (n.push(t), rS);
		}
		function Rl(e) {
			Uc() && J.actQueue === null && I(e, function() {
				console.error("An update to %s inside a test was not wrapped in act(...).\n\nWhen testing, code that causes React state updates should be wrapped into act(...):\n\nact(() => {\n  /* fire events that update state */\n});\n/* assert on the output */\n\nThis ensures that you're testing the behavior the user would see in the browser. Learn more at https://react.dev/link/wrap-tests-with-act", D(e));
			});
		}
		function zl(e) {
			e !== aS && e.next === null && (aS === null ? iS = aS = e : aS = aS.next = e), cS = !0, J.actQueue === null ? oS || (oS = !0, ql()) : sS || (sS = !0, ql());
		}
		function Bl(e, t) {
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
								a !== 0 && (n = !0, Gl(r, a));
							} else a = Wb, a = Ce(r, r === Hb ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== $S), !(a & 3) || we(r, a) || (n = !0, Gl(r, a));
						}
						r = r.next;
					}
				while (n);
				lS = !1;
			}
		}
		function Vl() {
			XS = window.event, Hl();
		}
		function Hl() {
			cS = sS = oS = !1;
			var e = 0;
			uS !== 0 && Iu() && (e = uS);
			for (var t = hp(), n = null, r = iS; r !== null;) {
				var i = r.next, a = Ul(r, t);
				a === 0 ? (r.next = null, n === null ? iS = i : n.next = i, i === null && (aS = n)) : (n = r, (e !== 0 || a & 3) && (cS = !0)), r = i;
			}
			Px !== Ox && Px !== Nx || Bl(e, !1), uS !== 0 && (uS = 0);
		}
		function Ul(e, t) {
			for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
				var o = 31 - Op(a), s = 1 << o, c = i[o];
				c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Te(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
			}
			if (t = Hb, n = Wb, n = Ce(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== $S), r = e.callbackNode, n === 0 || e === t && (tx === qb || tx === ex) || e.cancelPendingCommit !== null) return r !== null && Kl(r), e.callbackNode = null, e.callbackPriority = 0;
			if (!(n & 3) || we(e, n)) {
				if (t = n & -n, t !== e.callbackPriority || J.actQueue !== null && r !== dS) Kl(r);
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
				return r = Wl.bind(null, e), J.actQueue === null ? n = dp(n, r) : (J.actQueue.push(r), n = dS), e.callbackPriority = t, e.callbackNode = n, t;
			}
			return r !== null && Kl(r), e.callbackPriority = 2, e.callbackNode = null, 2;
		}
		function Wl(e, t) {
			if ($_ = Q_ = !1, XS = window.event, Px !== Ox && Px !== Nx) return e.callbackNode = null, e.callbackPriority = 0, null;
			var n = e.callbackNode;
			if (Ux === wx && (Ux = Ex), Cl() && e.callbackNode !== n) return null;
			var r = Wb;
			return r = Ce(e, e === Hb ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== $S), r === 0 ? null : (qc(e, r, t), Ul(e, hp()), e.callbackNode != null && e.callbackNode === n ? Wl.bind(null, e) : null);
		}
		function Gl(e, t) {
			if (Cl()) return null;
			Q_ = $_, $_ = !1, qc(e, t, !0);
		}
		function Kl(e) {
			e !== dS && e !== null && fp(e);
		}
		function ql() {
			J.actQueue !== null && J.actQueue.push(function() {
				return Hl(), null;
			}), tC(function() {
				(Vb & (Mb | Nb)) === jb ? Hl() : dp(_p, Vl);
			});
		}
		function Jl() {
			if (uS === 0) {
				var e = nv;
				e === 0 && (e = jp, jp <<= 1, !(jp & 261888) && (jp = 256)), uS = e;
			}
			return uS;
		}
		function Yl(e) {
			return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : (L(e, "action"), Kt("" + e));
		}
		function Xl(e, t) {
			var n = t.ownerDocument.createElement("input");
			return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
		}
		function Zl(e, t, n, r, i) {
			if (t === "submit" && n && n.stateNode === i) {
				var a = Yl((i[Bp] || null).action), o = r.submitter;
				o && (t = (t = o[Bp] || null) ? Yl(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
				var s = new eh("action", "action", null, r, i);
				e.push({
					event: s,
					listeners: [{
						instance: null,
						listener: function() {
							if (r.defaultPrevented) {
								if (uS !== 0) {
									var e = o ? Xl(i, o) : new FormData(i), t = {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									};
									Object.freeze(t), Co(n, t, null, e);
								}
							} else typeof a == "function" && (s.preventDefault(), e = o ? Xl(i, o) : new FormData(i), t = {
								pending: !0,
								data: e,
								method: i.method,
								action: a
							}, Object.freeze(t), Co(n, t, a, e));
						},
						currentTarget: i
					}]
				});
			}
		}
		function Ql(e, t, n) {
			e.currentTarget = n;
			try {
				t(e);
			} catch (e) {
				ag(e);
			}
			e.currentTarget = null;
		}
		function $l(e, t) {
			t = !!(t & 4);
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				a: {
					var i = void 0, a = r.event;
					if (r = r.listeners, t) for (var o = r.length - 1; 0 <= o; o--) {
						var s = r[o], c = s.instance, l = s.currentTarget;
						if (s = s.listener, c !== i && a.isPropagationStopped()) break a;
						c === null ? Ql(a, s, l) : I(c, Ql, a, s, l), i = c;
					}
					else for (o = 0; o < r.length; o++) {
						if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== i && a.isPropagationStopped()) break a;
						c === null ? Ql(a, s, l) : I(c, Ql, a, s, l), i = c;
					}
				}
			}
		}
		function eu(e, t) {
			pS.has(e) || console.error("Did not expect a listenToNonDelegatedEvent() call for \"%s\". This is a bug in React. Please file an issue.", e);
			var n = t[Hp];
			n === void 0 && (n = t[Hp] = /* @__PURE__ */ new Set());
			var r = e + "__bubble";
			n.has(r) || (ru(t, e, 2, !1), n.add(r));
		}
		function tu(e, t, n) {
			pS.has(e) && !t && console.error("Did not expect a listenToNativeEvent() call for \"%s\" in the bubble phase. This is a bug in React. Please file an issue.", e);
			var r = 0;
			t && (r |= 4), ru(n, e, r, t);
		}
		function nu(e) {
			if (!e[mS]) {
				e[mS] = !0, qp.forEach(function(t) {
					t !== "selectionchange" && (pS.has(t) || tu(t, !1, e), tu(t, !0, e));
				});
				var t = e.nodeType === 9 ? e : e.ownerDocument;
				t === null || t[mS] || (t[mS] = !0, tu("selectionchange", !1, t));
			}
		}
		function ru(e, t, n, r) {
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
		function iu(e, t, n, r, i) {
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
			Xt(function() {
				var r = a, i = Jt(n), o = [];
				a: {
					var s = $h.get(e);
					if (s !== void 0) {
						var c = eh, l = e;
						switch (e) {
							case "keypress": if ($t(n) === 0) break a;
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
							if (m = h.stateNode, h = h.tag, h !== 5 && h !== 26 && h !== 27 || m === null || f === null || (h = Zt(p, f), h != null && u.push(au(p, h, m))), d) break;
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
							if (u = sh, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = vh, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = c == null ? s : Be(c), m = l == null ? s : Be(l), s = new u(h, p + "leave", c, n, i), s.target = d, s.relatedTarget = m, h = null, ze(i) === r && (u = new u(f, p + "enter", l, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, c && l) b: {
								for (u = su, f = c, p = l, m = 0, h = f; h; h = u(h)) m++;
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
							c !== null && cu(o, s, c, u, !1), l !== null && d !== null && cu(o, d, l, u, !0);
						}
					}
					a: {
						if (s = r ? Be(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var _ = hn;
						else if (un(s)) {
							if (Ih) _ = xn;
							else {
								_ = yn;
								var v = vn;
							}
						} else c = s.nodeName, !c || c.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && Bt(r.elementType) && (_ = hn) : _ = bn;
						if (_ &&= _(e, r)) {
							fn(o, _, n, i);
							break a;
						}
						v && v(e, s, r), e === "focusout" && r && s.type === "number" && r.memoizedProps.value != null && at(s, "number", s.value);
					}
					switch (v = r ? Be(r) : window, e) {
						case "focusin":
							(un(v) || v.contentEditable === "true") && (zh = v, Bh = r, Vh = null);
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
							Hh = !1, kn(o, n, i);
							break;
						case "selectionchange": if (Rh) break;
						case "keydown":
						case "keyup": kn(o, n, i);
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
					else Mh ? on(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === wh && (b = "onCompositionStart");
					b && (Oh && n.locale !== "ko" && (Mh || b !== "onCompositionStart" ? b === "onCompositionEnd" && Mh && (y = Qt()) : (Xm = i, Zm = "value" in Xm ? Xm.value : Xm.textContent, Mh = !0)), v = ou(r, b), 0 < v.length && (b = new fh(b, e, null, n, i), o.push({
						event: b,
						listeners: v
					}), y ? b.data = y : (y = sn(n), y !== null && (b.data = y)))), (y = Dh ? cn(e, n) : ln(e, n)) && (b = ou(r, "onBeforeInput"), 0 < b.length && (v = new ph("onBeforeInput", "beforeinput", null, n, i), o.push({
						event: v,
						listeners: b
					}), v.data = y)), Zl(o, e, r, n, i);
				}
				$l(o, t);
			});
		}
		function au(e, t, n) {
			return {
				instance: e,
				listener: t,
				currentTarget: n
			};
		}
		function ou(e, t) {
			for (var n = t + "Capture", r = []; e !== null;) {
				var i = e, a = i.stateNode;
				if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Zt(e, n), i != null && r.unshift(au(e, i, a)), i = Zt(e, t), i != null && r.push(au(e, i, a))), e.tag === 3) return r;
				e = e.return;
			}
			return [];
		}
		function su(e) {
			if (e === null) return null;
			do
				e = e.return;
			while (e && e.tag !== 5 && e.tag !== 27);
			return e || null;
		}
		function cu(e, t, n, r, i) {
			for (var a = t._reactName, o = []; n !== null && n !== r;) {
				var s = n, c = s.alternate, l = s.stateNode;
				if (s = s.tag, c !== null && c === r) break;
				s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Zt(n, a), l != null && o.unshift(au(n, l, c))) : i || (l = Zt(n, a), l != null && o.push(au(n, l, c)))), n = n.return;
			}
			o.length !== 0 && e.push({
				event: t,
				listeners: o
			});
		}
		function lu(e, t) {
			Ut(e, t), e !== "input" && e !== "textarea" && e !== "select" || t == null || t.value !== null || Im || (Im = !0, e === "select" && t.multiple ? console.error("`value` prop on `%s` should not be null. Consider using an empty array when `multiple` is set to `true` to clear the component or `undefined` for uncontrolled components.", e) : console.error("`value` prop on `%s` should not be null. Consider using an empty string to clear the component or `undefined` for uncontrolled components.", e));
			var n = {
				registrationNameDependencies: Jp,
				possibleRegistrationNames: Yp
			};
			Bt(e) || typeof t.is == "string" || Gt(e, t, n), t.contentEditable && !t.suppressContentEditableWarning && t.children != null && console.error("A component is `contentEditable` and contains `children` managed by React. It is now your responsibility to guarantee that none of those nodes are unexpectedly modified or duplicated. This is probably not intentional.");
		}
		function uu(e, t, n, r) {
			t !== n && (n = mu(n), mu(t) !== n && (r[e] = t));
		}
		function du(e, t, n) {
			t.forEach(function(t) {
				n[bu(t)] = t === "style" ? xu(e) : e.getAttribute(t);
			});
		}
		function fu(e, t) {
			!1 === t ? console.error("Expected `%s` listener to be a function, instead got `false`.\n\nIf you used to conditionally omit it with %s={condition && value}, pass %s={condition ? value : undefined} instead.", e, e, e) : console.error("Expected `%s` listener to be a function, instead got a value of `%s` type.", e, typeof t);
		}
		function pu(e, t) {
			return e = e.namespaceURI === Om || e.namespaceURI === km ? e.ownerDocument.createElementNS(e.namespaceURI, e.tagName) : e.ownerDocument.createElement(e.tagName), e.innerHTML = t, e.innerHTML;
		}
		function mu(e) {
			return _e(e) && (console.error("The provided HTML markup uses a value of unsupported type %s. This value must be coerced to a string before using it here.", ge(e)), ve(e)), (typeof e == "string" ? e : "" + e).replace(CS, "\n").replace(wS, "");
		}
		function hu(e, t) {
			return t = mu(t), mu(e) === t;
		}
		function gu(e, t, n, r, i, a) {
			switch (n) {
				case "children":
					typeof r == "string" ? (Ft(r, t, !1), t === "body" || t === "textarea" && r === "" || It(e, r)) : (typeof r == "number" || typeof r == "bigint") && (Ft("" + r, t, !1), t !== "body" && It(e, "" + r));
					break;
				case "className":
					qe(e, "class", r);
					break;
				case "tabIndex":
					qe(e, "tabindex", r);
					break;
				case "dir":
				case "role":
				case "viewBox":
				case "width":
				case "height":
					qe(e, n, r);
					break;
				case "style":
					zt(e, r, a);
					break;
				case "data": if (t !== "object") {
					qe(e, "data", r);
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
					L(r, n), r = Kt("" + r), e.setAttribute(n, r);
					break;
				case "action":
				case "formAction":
					if (r != null && (t === "form" ? n === "formAction" ? console.error("You can only pass the formAction prop to <input> or <button>. Use the action prop on <form>.") : typeof r == "function" && (i.encType == null && i.method == null || bS || (bS = !0, console.error("Cannot specify a encType or method for a form that specifies a function as the action. React provides those automatically. They will get overridden.")), i.target == null || yS || (yS = !0, console.error("Cannot specify a target for a form that specifies a function as the action. The function will always be executed in the same window."))) : t === "input" || t === "button" ? n === "action" ? console.error("You can only pass the action prop to <form>. Use the formAction prop on <input> or <button>.") : t !== "input" || i.type === "submit" || i.type === "image" || _S ? t !== "button" || i.type == null || i.type === "submit" || _S ? typeof r == "function" && (i.name == null || vS || (vS = !0, console.error("Cannot specify a \"name\" prop for a button that specifies a function as a formAction. React needs it to encode which action should be invoked. It will get overridden.")), i.formEncType == null && i.formMethod == null || bS || (bS = !0, console.error("Cannot specify a formEncType or formMethod for a button that specifies a function as a formAction. React provides those automatically. They will get overridden.")), i.formTarget == null || yS || (yS = !0, console.error("Cannot specify a formTarget for a button that specifies a function as a formAction. The function will always be executed in the same window."))) : (_S = !0, console.error("A button can only specify a formAction along with type=\"submit\" or no type.")) : (_S = !0, console.error("An input can only specify a formAction along with type=\"submit\" or type=\"image\".")) : console.error(n === "action" ? "You can only pass the action prop to <form>." : "You can only pass the formAction prop to <input> or <button>.")), typeof r == "function") {
						e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
						break;
					}
					if (typeof a == "function" && (n === "formAction" ? (t !== "input" && gu(e, t, "name", i.name, i, null), gu(e, t, "formEncType", i.formEncType, i, null), gu(e, t, "formMethod", i.formMethod, i, null), gu(e, t, "formTarget", i.formTarget, i, null)) : (gu(e, t, "encType", i.encType, i, null), gu(e, t, "method", i.method, i, null), gu(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
						e.removeAttribute(n);
						break;
					}
					L(r, n), r = Kt("" + r), e.setAttribute(n, r);
					break;
				case "onClick":
					r != null && (typeof r != "function" && fu(n, r), e.onclick = qt);
					break;
				case "onScroll":
					r != null && (typeof r != "function" && fu(n, r), eu("scroll", e));
					break;
				case "onScrollEnd":
					r != null && (typeof r != "function" && fu(n, r), eu("scrollend", e));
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
					L(r, n), n = Kt("" + r), e.setAttributeNS(TS, "xlink:href", n);
					break;
				case "contentEditable":
				case "spellCheck":
				case "draggable":
				case "value":
				case "autoReverse":
				case "externalResourcesRequired":
				case "focusable":
				case "preserveAlpha":
					r != null && typeof r != "function" && typeof r != "symbol" ? (L(r, n), e.setAttribute(n, "" + r)) : e.removeAttribute(n);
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
					!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? (L(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "cols":
				case "rows":
				case "size":
				case "span":
					r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? (L(r, n), e.setAttribute(n, r)) : e.removeAttribute(n);
					break;
				case "rowSpan":
				case "start":
					r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : (L(r, n), e.setAttribute(n, r));
					break;
				case "popover":
					eu("beforetoggle", e), eu("toggle", e), Ke(e, "popover", r);
					break;
				case "xlinkActuate":
					Je(e, TS, "xlink:actuate", r);
					break;
				case "xlinkArcrole":
					Je(e, TS, "xlink:arcrole", r);
					break;
				case "xlinkRole":
					Je(e, TS, "xlink:role", r);
					break;
				case "xlinkShow":
					Je(e, TS, "xlink:show", r);
					break;
				case "xlinkTitle":
					Je(e, TS, "xlink:title", r);
					break;
				case "xlinkType":
					Je(e, TS, "xlink:type", r);
					break;
				case "xmlBase":
					Je(e, ES, "xml:base", r);
					break;
				case "xmlLang":
					Je(e, ES, "xml:lang", r);
					break;
				case "xmlSpace":
					Je(e, ES, "xml:space", r);
					break;
				case "is":
					a != null && console.error("Cannot update the \"is\" prop after it has been initialized."), Ke(e, "is", r);
					break;
				case "innerText":
				case "textContent": break;
				case "popoverTarget": xS || typeof r != "object" || !r || (xS = !0, console.error("The `popoverTarget` prop expects the ID of an Element as a string. Received %s instead.", r));
				default: !(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N" ? (n = Vt(n), Ke(e, n, r)) : Jp.hasOwnProperty(n) && r != null && typeof r != "function" && fu(n, r);
			}
		}
		function _u(e, t, n, r, i, a) {
			switch (n) {
				case "style":
					zt(e, r, a);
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
					typeof r == "string" ? It(e, r) : (typeof r == "number" || typeof r == "bigint") && It(e, "" + r);
					break;
				case "onScroll":
					r != null && (typeof r != "function" && fu(n, r), eu("scroll", e));
					break;
				case "onScrollEnd":
					r != null && (typeof r != "function" && fu(n, r), eu("scrollend", e));
					break;
				case "onClick":
					r != null && (typeof r != "function" && fu(n, r), e.onclick = qt);
					break;
				case "suppressContentEditableWarning":
				case "suppressHydrationWarning":
				case "innerHTML":
				case "ref": break;
				case "innerText":
				case "textContent": break;
				default: if (Jp.hasOwnProperty(n)) r != null && typeof r != "function" && fu(n, r);
				else a: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), a = e[Bp] || null, a = a == null ? null : a[n], typeof a == "function" && e.removeEventListener(t, a, i), typeof r == "function")) {
						typeof a != "function" && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
						break a;
					}
					n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ke(e, n, r);
				}
			}
		}
		function vu(e, t, n) {
			switch (lu(t, n), t) {
				case "div":
				case "span":
				case "svg":
				case "path":
				case "a":
				case "g":
				case "p":
				case "li": break;
				case "img":
					eu("error", e), eu("load", e);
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
							default: gu(e, t, a, o, n, null);
						}
					}
					i && gu(e, t, "srcSet", n.srcSet, n, null), r && gu(e, t, "src", n.src, n, null);
					return;
				case "input":
					U("input", n), eu("invalid", e);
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
							default: gu(e, t, r, u, n, null);
						}
					}
					nt(e, n), it(e, a, s, c, l, o, i, !1);
					return;
				case "select":
					for (i in U("select", n), eu("invalid", e), r = o = a = null, n) if (n.hasOwnProperty(i) && (s = n[i], s != null)) switch (i) {
						case "value":
							a = s;
							break;
						case "defaultValue":
							o = s;
							break;
						case "multiple": r = s;
						default: gu(e, t, i, s, n, null);
					}
					lt(e, n), t = a, n = o, e.multiple = !!r, t == null ? n != null && ct(e, !!r, n, !0) : ct(e, !!r, t, !1);
					return;
				case "textarea":
					for (o in U("textarea", n), eu("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(o) && (s = n[o], s != null)) switch (o) {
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
						default: gu(e, t, o, s, n, null);
					}
					ut(e, n), ft(e, r, i, a);
					return;
				case "option":
					for (c in ot(e, n), n) if (n.hasOwnProperty(c) && (r = n[c], r != null)) switch (c) {
						case "selected":
							e.selected = r && typeof r != "function" && typeof r != "symbol";
							break;
						default: gu(e, t, c, r, n, null);
					}
					return;
				case "dialog":
					eu("beforetoggle", e), eu("toggle", e), eu("cancel", e), eu("close", e);
					break;
				case "iframe":
				case "object":
					eu("load", e);
					break;
				case "video":
				case "audio":
					for (r = 0; r < fS.length; r++) eu(fS[r], e);
					break;
				case "image":
					eu("error", e), eu("load", e);
					break;
				case "details":
					eu("toggle", e);
					break;
				case "embed":
				case "source":
				case "link": eu("error", e), eu("load", e);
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
						default: gu(e, t, l, r, n, null);
					}
					return;
				default: if (Bt(t)) {
					for (u in n) n.hasOwnProperty(u) && (r = n[u], r !== void 0 && _u(e, t, u, r, n, void 0));
					return;
				}
			}
			for (s in n) n.hasOwnProperty(s) && (r = n[s], r != null && gu(e, t, s, r, n, null));
		}
		function yu(e, t, n, r) {
			switch (lu(t, r), t) {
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
							default: r.hasOwnProperty(p) || gu(e, t, p, null, r, d);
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
							default: p !== d && gu(e, t, f, p, r, d);
						}
					}
					t = n.type === "checkbox" || n.type === "radio" ? n.checked != null : n.value != null, r = r.type === "checkbox" || r.type === "radio" ? r.checked != null : r.value != null, t || !r || gS || (console.error("A component is changing an uncontrolled input to be controlled. This is likely caused by the value changing from undefined to a defined value, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), gS = !0), !t || r || hS || (console.error("A component is changing a controlled input to be uncontrolled. This is likely caused by the value changing from a defined to undefined, which should not happen. Decide between using a controlled or uncontrolled input element for the lifetime of the component. More info: https://react.dev/link/controlled-components"), hS = !0), rt(e, o, s, c, l, u, a, i);
					return;
				case "select":
					for (a in p = o = s = f = null, n) if (c = n[a], n.hasOwnProperty(a) && c != null) switch (a) {
						case "value": break;
						case "multiple": p = c;
						default: r.hasOwnProperty(a) || gu(e, t, a, null, r, c);
					}
					for (i in r) if (a = r[i], c = n[i], r.hasOwnProperty(i) && (a != null || c != null)) switch (i) {
						case "value":
							f = a;
							break;
						case "defaultValue":
							s = a;
							break;
						case "multiple": o = a;
						default: a !== c && gu(e, t, i, a, r, c);
					}
					r = s, t = o, n = p, f == null ? !!n != !!t && (r == null ? ct(e, !!t, t ? [] : "", !1) : ct(e, !!t, r, !0)) : ct(e, !!t, f, !1);
					return;
				case "textarea":
					for (s in p = f = null, n) if (i = n[s], n.hasOwnProperty(s) && i != null && !r.hasOwnProperty(s)) switch (s) {
						case "value": break;
						case "children": break;
						default: gu(e, t, s, null, r, i);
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
						default: i !== a && gu(e, t, o, i, r, a);
					}
					dt(e, f, p);
					return;
				case "option":
					for (var m in n) if (f = n[m], n.hasOwnProperty(m) && f != null && !r.hasOwnProperty(m)) switch (m) {
						case "selected":
							e.selected = !1;
							break;
						default: gu(e, t, m, null, r, f);
					}
					for (c in r) if (f = r[c], p = n[c], r.hasOwnProperty(c) && f !== p && (f != null || p != null)) switch (c) {
						case "selected":
							e.selected = f && typeof f != "function" && typeof f != "symbol";
							break;
						default: gu(e, t, c, f, r, p);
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
					for (var h in n) f = n[h], n.hasOwnProperty(h) && f != null && !r.hasOwnProperty(h) && gu(e, t, h, null, r, f);
					for (l in r) if (f = r[l], p = n[l], r.hasOwnProperty(l) && f !== p && (f != null || p != null)) switch (l) {
						case "children":
						case "dangerouslySetInnerHTML":
							if (f != null) throw Error(t + " is a void element tag and must neither have `children` nor use `dangerouslySetInnerHTML`.");
							break;
						default: gu(e, t, l, f, r, p);
					}
					return;
				default: if (Bt(t)) {
					for (var g in n) f = n[g], n.hasOwnProperty(g) && f !== void 0 && !r.hasOwnProperty(g) && _u(e, t, g, void 0, r, f);
					for (u in r) f = r[u], p = n[u], !r.hasOwnProperty(u) || f === p || f === void 0 && p === void 0 || _u(e, t, u, f, r, p);
					return;
				}
			}
			for (var _ in n) f = n[_], n.hasOwnProperty(_) && f != null && !r.hasOwnProperty(_) && gu(e, t, _, null, r, f);
			for (d in r) f = r[d], p = n[d], !r.hasOwnProperty(d) || f === p || f == null && p == null || gu(e, t, d, f, r, p);
		}
		function bu(e) {
			switch (e) {
				case "class": return "className";
				case "for": return "htmlFor";
				default: return e;
			}
		}
		function xu(e) {
			var t = {};
			e = e.style;
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				t[r] = e.getPropertyValue(r);
			}
			return t;
		}
		function Su(e, t, n) {
			if (t != null && typeof t != "object") console.error("The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.");
			else {
				var r, i = r = "", a;
				for (a in t) if (t.hasOwnProperty(a)) {
					var o = t[a];
					o != null && typeof o != "boolean" && o !== "" && (a.indexOf("--") === 0 ? (ye(o, a), r += i + a + ":" + ("" + o).trim()) : typeof o != "number" || o === 0 || Dm.has(a) ? (ye(o, a), r += i + a.replace(_m, "-$1").toLowerCase().replace(vm, "-ms-") + ":" + ("" + o).trim()) : r += i + a.replace(_m, "-$1").toLowerCase().replace(vm, "-ms-") + ":" + o + "px", i = ";");
				}
				r ||= null, t = e.getAttribute("style"), t !== r && (r = mu(r), mu(t) !== r && (n.style = xu(e)));
			}
		}
		function Cu(e, t, n, r, i, a) {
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
				default: if (L(r, t), e === "" + r) return;
			}
			uu(t, e, r, a);
		}
		function wu(e, t, n, r, i, a) {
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
			uu(t, e, r, a);
		}
		function Tu(e, t, n, r, i, a) {
			if (i.delete(n), e = e.getAttribute(n), e === null) switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol": return;
			}
			else if (r != null) switch (typeof r) {
				case "function":
				case "symbol": break;
				default: if (L(r, n), e === "" + r) return;
			}
			uu(t, e, r, a);
		}
		function Eu(e, t, n, r, i, a) {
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
				default: if (!isNaN(r) && (L(r, t), e === "" + r)) return;
			}
			uu(t, e, r, a);
		}
		function Du(e, t, n, r, i, a) {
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
				default: if (L(r, t), n = Kt("" + r), e === n) return;
			}
			uu(t, e, r, a);
		}
		function Ou(e, t, n, r) {
			for (var i = {}, a = /* @__PURE__ */ new Set(), o = e.attributes, s = 0; s < o.length; s++) switch (o[s].name.toLowerCase()) {
				case "value": break;
				case "checked": break;
				case "selected": break;
				default: a.add(o[s].name);
			}
			if (Bt(t)) {
				for (var c in n) if (n.hasOwnProperty(c)) {
					var l = n[c];
					if (l != null) {
						if (Jp.hasOwnProperty(c)) typeof l != "function" && fu(c, l);
						else if (!0 !== n.suppressHydrationWarning) switch (c) {
							case "children":
								typeof l != "string" && typeof l != "number" || uu("children", e.textContent, l, i);
								continue;
							case "suppressContentEditableWarning":
							case "suppressHydrationWarning":
							case "defaultValue":
							case "defaultChecked":
							case "innerHTML":
							case "ref": continue;
							case "dangerouslySetInnerHTML":
								o = e.innerHTML, l = l ? l.__html : void 0, l != null && (l = pu(e, l), uu(c, o, l, i));
								continue;
							case "style":
								a.delete(c), Su(e, l, i);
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
								a.delete("class"), o = Ge(e, "class", l), uu("className", o, l, i);
								continue;
							default: r.context === US && t !== "svg" && t !== "math" ? a.delete(c.toLowerCase()) : a.delete(c), o = Ge(e, c, l), uu(c, o, l, i);
						}
					}
				}
			} else for (l in n) if (n.hasOwnProperty(l) && (c = n[l], c != null)) {
				if (Jp.hasOwnProperty(l)) typeof c != "function" && fu(l, c);
				else if (!0 !== n.suppressHydrationWarning) switch (l) {
					case "children":
						typeof c != "string" && typeof c != "number" || uu("children", e.textContent, c, i);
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
						o = e.innerHTML, c = c ? c.__html : void 0, c != null && (c = pu(e, c), o !== c && (i[l] = { __html: o }));
						continue;
					case "className":
						Cu(e, l, "class", c, a, i);
						continue;
					case "tabIndex":
						Cu(e, l, "tabindex", c, a, i);
						continue;
					case "style":
						a.delete(l), Su(e, c, i);
						continue;
					case "multiple":
						a.delete(l), uu(l, e.multiple, c, i);
						continue;
					case "muted":
						a.delete(l), uu(l, e.muted, c, i);
						continue;
					case "autoFocus":
						a.delete("autofocus"), uu(l, e.autofocus, c, i);
						continue;
					case "data": if (t !== "object") {
						a.delete(l), o = e.getAttribute("data"), uu(l, o, c, i);
						continue;
					}
					case "src":
					case "href":
						if (!(c !== "" || t === "a" && l === "href" || t === "object" && l === "data")) {
							console.error(l === "src" ? "An empty string (\"\") was passed to the %s attribute. This may cause the browser to download the whole page again over the network. To fix this, either do not render the element at all or pass null to %s instead of an empty string." : "An empty string (\"\") was passed to the %s attribute. To fix this, either do not render the element at all or pass null to %s instead of an empty string.", l, l);
							continue;
						}
						Du(e, l, l, c, a, i);
						continue;
					case "action":
					case "formAction":
						if (o = e.getAttribute(l), typeof c == "function") {
							a.delete(l.toLowerCase()), l === "formAction" ? (a.delete("name"), a.delete("formenctype"), a.delete("formmethod"), a.delete("formtarget")) : (a.delete("enctype"), a.delete("method"), a.delete("target"));
							continue;
						}
						if (o === DS) {
							a.delete(l.toLowerCase()), uu(l, "function", c, i);
							continue;
						}
						Du(e, l, l.toLowerCase(), c, a, i);
						continue;
					case "xlinkHref":
						Du(e, l, "xlink:href", c, a, i);
						continue;
					case "contentEditable":
						Tu(e, l, "contenteditable", c, a, i);
						continue;
					case "spellCheck":
						Tu(e, l, "spellcheck", c, a, i);
						continue;
					case "draggable":
					case "autoReverse":
					case "externalResourcesRequired":
					case "focusable":
					case "preserveAlpha":
						Tu(e, l, l, c, a, i);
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
						wu(e, l, l.toLowerCase(), c, a, i);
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
								default: if (L(c, o), s === "" + c) break a;
							}
							uu(o, s, c, d);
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
								default: if (!(isNaN(c) || 1 > c) && (L(c, o), s === "" + c)) break a;
							}
							uu(o, s, c, d);
						}
						continue;
					case "rowSpan":
						Eu(e, l, "rowspan", c, a, i);
						continue;
					case "start":
						Eu(e, l, l, c, a, i);
						continue;
					case "xHeight":
						Cu(e, l, "x-height", c, a, i);
						continue;
					case "xlinkActuate":
						Cu(e, l, "xlink:actuate", c, a, i);
						continue;
					case "xlinkArcrole":
						Cu(e, l, "xlink:arcrole", c, a, i);
						continue;
					case "xlinkRole":
						Cu(e, l, "xlink:role", c, a, i);
						continue;
					case "xlinkShow":
						Cu(e, l, "xlink:show", c, a, i);
						continue;
					case "xlinkTitle":
						Cu(e, l, "xlink:title", c, a, i);
						continue;
					case "xlinkType":
						Cu(e, l, "xlink:type", c, a, i);
						continue;
					case "xmlBase":
						Cu(e, l, "xml:base", c, a, i);
						continue;
					case "xmlLang":
						Cu(e, l, "xml:lang", c, a, i);
						continue;
					case "xmlSpace":
						Cu(e, l, "xml:space", c, a, i);
						continue;
					case "inert":
						c !== "" || SS[l] || (SS[l] = !0, console.error("Received an empty string for a boolean attribute `%s`. This will treat the attribute as if it were false. Either pass `false` to silence this warning, or pass `true` if you used an empty string in earlier versions of React to indicate this attribute is true.", l)), wu(e, l, l, c, a, i);
						continue;
					default: if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") {
						s = Vt(l), o = !1, r.context === US && t !== "svg" && t !== "math" ? a.delete(s.toLowerCase()) : (u = l.toLowerCase(), u = jm.hasOwnProperty(u) && jm[u] || null, u !== null && u !== l && (o = !0, a.delete(u)), a.delete(s));
						a: if (u = e, d = s, s = c, We(d)) {
							if (u.hasAttribute(d)) u = u.getAttribute(d), L(s, d), s = u === "" + s ? s : u;
							else {
								switch (typeof s) {
									case "function":
									case "symbol": break a;
									case "boolean": if (u = d.toLowerCase().slice(0, 5), u !== "data-" && u !== "aria-") break a;
								}
								s = s === void 0 ? void 0 : null;
							}
						} else s = void 0;
						o || uu(l, s, c, i);
					}
				}
			}
			return 0 < a.size && !0 !== n.suppressHydrationWarning && du(e, a, i), Object.keys(i).length === 0 ? null : i;
		}
		function ku(e, t) {
			switch (e.length) {
				case 0: return "";
				case 1: return e[0];
				case 2: return e[0] + " " + t + " " + e[1];
				default: return e.slice(0, -1).join(", ") + ", " + t + " " + e[e.length - 1];
			}
		}
		function Au(e) {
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
		function ju() {
			if (typeof performance.getEntriesByType == "function") {
				for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
					var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
					if (a && s && Au(o)) {
						for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
							var c = n[r], l = c.startTime;
							if (l > s) break;
							var u = c.transferSize, d = c.initiatorType;
							u && Au(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
						}
						if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
					}
				}
				if (0 < e) return t / e / 1e6;
			}
			return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
		}
		function Mu(e) {
			return e.nodeType === 9 ? e : e.ownerDocument;
		}
		function Nu(e) {
			switch (e) {
				case km: return WS;
				case Om: return GS;
				default: return US;
			}
		}
		function Pu(e, t) {
			if (e === US) switch (t) {
				case "svg": return WS;
				case "math": return GS;
				default: return US;
			}
			return e === WS && t === "foreignObject" ? US : e;
		}
		function Fu(e, t) {
			return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
		}
		function Iu() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== YS && (YS = e, !0) : (YS = null, !1);
		}
		function Lu() {
			var e = window.event;
			return e && e !== XS ? e.type : null;
		}
		function Ru() {
			var e = window.event;
			return e && e !== XS ? e.timeStamp : -1.1;
		}
		function zu(e) {
			setTimeout(function() {
				throw e;
			});
		}
		function Bu(e, t, n) {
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
		function Vu() {}
		function Hu(e, t, n, r) {
			yu(e, t, n, r), e[Bp] = r;
		}
		function Uu(e) {
			It(e, "");
		}
		function Wu(e, t, n) {
			e.nodeValue = n;
		}
		function Gu(e) {
			if (!e.__reactWarnedAboutChildrenConflict) {
				var t = e[Bp] || null;
				if (t !== null) {
					var n = V(e);
					n !== null && (typeof t.children == "string" || typeof t.children == "number" ? (e.__reactWarnedAboutChildrenConflict = !0, I(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"children\" text content using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})) : t.dangerouslySetInnerHTML != null && (e.__reactWarnedAboutChildrenConflict = !0, I(n, function() {
						console.error("Cannot use a ref on a React element as a container to `createRoot` or `createPortal` if that element also sets \"dangerouslySetInnerHTML\" using React. It should be a leaf with no children. Otherwise it's ambiguous which children should be used.");
					})));
				}
			}
		}
		function Ku(e) {
			return e === "head";
		}
		function qu(e, t) {
			e.removeChild(t);
		}
		function Ju(e, t) {
			(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).removeChild(t);
		}
		function Yu(e, t) {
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
					else if (n === IS) bd(e.ownerDocument.documentElement);
					else if (n === RS) {
						n = e.ownerDocument.head, bd(n);
						for (var a = n.firstChild; a;) {
							var o = a.nextSibling, s = a.nodeName;
							a[Kp] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
						}
					} else n === LS && bd(e.ownerDocument.body);
				}
				n = i;
			} while (n);
			hf(t);
		}
		function Xu(e, t) {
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
		function Zu(e) {
			Xu(e, !0);
		}
		function Qu(e) {
			e = e.style, typeof e.setProperty == "function" ? e.setProperty("display", "none", "important") : e.display = "none";
		}
		function $u(e) {
			e.nodeValue = "";
		}
		function ed(e) {
			Xu(e, !1);
		}
		function td(e, t) {
			t = t[HS], t = t != null && t.hasOwnProperty("display") ? t.display : null, e.style.display = t == null || typeof t == "boolean" ? "" : ("" + t).trim();
		}
		function nd(e, t) {
			e.nodeValue = t;
		}
		function rd(e) {
			var t = e.firstChild;
			for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
				var n = t;
				switch (t = t.nextSibling, n.nodeName) {
					case "HTML":
					case "HEAD":
					case "BODY":
						rd(n), Re(n);
						continue;
					case "SCRIPT":
					case "STYLE": continue;
					case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
				}
				e.removeChild(n);
			}
		}
		function id(e, t, n, r) {
			for (; e.nodeType === 1;) {
				var i = n;
				if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
					if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
				} else if (!r) {
					if (t === "input" && e.type === "hidden") {
						L(i.name, "name");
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
				if (e = ud(e.nextSibling), e === null) break;
			}
			return null;
		}
		function ad(e, t, n) {
			if (t === "") return null;
			for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = ud(e.nextSibling), e === null)) return null;
			return e;
		}
		function od(e, t) {
			for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ud(e.nextSibling), e === null)) return null;
			return e;
		}
		function sd(e) {
			return e.data === NS || e.data === PS;
		}
		function cd(e) {
			return e.data === FS || e.data === NS && e.ownerDocument.readyState !== VS;
		}
		function ld(e, t) {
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
		function ud(e) {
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
		function dd(e) {
			if (e.nodeType === 1) {
				for (var t = e.nodeName.toLowerCase(), n = {}, r = e.attributes, i = 0; i < r.length; i++) {
					var a = r[i];
					n[bu(a.name)] = a.name.toLowerCase() === "style" ? xu(e) : a.value;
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
		function fd(e, t, n) {
			return n === null || !0 !== n[OS] ? (e.nodeValue === t ? e = null : (t = mu(t), e = mu(e.nodeValue) === t ? null : e.nodeValue), e) : null;
		}
		function pd(e) {
			e = e.nextSibling;
			for (var t = 0; e;) {
				if (e.nodeType === 8) {
					var n = e.data;
					if (n === MS || n === AS) {
						if (t === 0) return ud(e.nextSibling);
						t--;
					} else n !== jS && n !== FS && n !== NS && n !== PS && n !== kS || t++;
				}
				e = e.nextSibling;
			}
			return null;
		}
		function md(e) {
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
		function hd(e) {
			hf(e);
		}
		function gd(e) {
			hf(e);
		}
		function _d(e) {
			hf(e);
		}
		function vd(e, t, n, r, i) {
			switch (i && Pt(e, r.ancestorInfo), t = Mu(n), e) {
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
		function yd(e, t, n, r) {
			if (!n[Vp] && V(n)) {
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
			vu(n, e, t), n[zp] = r, n[Bp] = t;
		}
		function bd(e) {
			for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
			Re(e);
		}
		function xd(e) {
			return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
		}
		function Sd(e, t, n) {
			var r = dC;
			if (r && typeof t == "string" && t) {
				var i = tt(t);
				i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), lC.has(i) || (lC.add(i), e = {
					rel: e,
					crossOrigin: n,
					href: t
				}, r.querySelector(i) === null && (t = r.createElement("link"), vu(t, "link", e), H(t), r.head.appendChild(t)));
			}
		}
		function Cd(e, t, n, r) {
			var i = (i = Jf.current) ? xd(i) : null;
			if (!i) throw Error("\"resourceRoot\" was expected to exist. This is a bug in React.");
			switch (e) {
				case "meta":
				case "title": return null;
				case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Td(n.href), t = Ve(i).hoistableStyles, r = t.get(n), r || (r = {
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
						e = Td(n.href);
						var a = Ve(i).hoistableStyles, o = a.get(e);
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
						if (t && r === null) throw n = "\n\n  - " + wd(t) + "\n  + " + wd(n), Error("Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
						return o;
					}
					if (t && r !== null) throw n = "\n\n  - " + wd(t) + "\n  + " + wd(n), Error("Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + n);
					return null;
				case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = kd(n), t = Ve(i).hoistableScripts, r = t.get(n), r || (r = {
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
		function wd(e) {
			var t = 0, n = "<link";
			return typeof e.rel == "string" ? (t++, n += " rel=\"" + e.rel + "\"") : up.call(e, "rel") && (t++, n += " rel=\"" + (e.rel === null ? "null" : "invalid type " + typeof e.rel) + "\""), typeof e.href == "string" ? (t++, n += " href=\"" + e.href + "\"") : up.call(e, "href") && (t++, n += " href=\"" + (e.href === null ? "null" : "invalid type " + typeof e.href) + "\""), typeof e.precedence == "string" ? (t++, n += " precedence=\"" + e.precedence + "\"") : up.call(e, "precedence") && (t++, n += " precedence={" + (e.precedence === null ? "null" : "invalid type " + typeof e.precedence) + "}"), Object.getOwnPropertyNames(e).length > t && (n += " ..."), n + " />";
		}
		function Td(e) {
			return "href=\"" + tt(e) + "\"";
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
			}), vu(t, "link", n), H(t), e.head.appendChild(t));
		}
		function kd(e) {
			return "[src=\"" + tt(e) + "\"]";
		}
		function Ad(e) {
			return "script[async]" + e;
		}
		function jd(e, t, n) {
			if (t.count++, t.instance === null) switch (t.type) {
				case "style":
					var r = e.querySelector("style[data-href~=\"" + tt(n.href) + "\"]");
					if (r) return t.instance = r, H(r), r;
					var i = q({}, n, {
						"data-href": n.href,
						"data-precedence": n.precedence,
						href: null,
						precedence: null
					});
					return r = (e.ownerDocument || e).createElement("style"), H(r), vu(r, "style", i), Md(r, n.precedence, e), t.instance = r;
				case "stylesheet":
					i = Td(n.href);
					var a = e.querySelector(Ed(i));
					if (a) return t.state.loading |= sC, t.instance = a, H(a), a;
					r = Dd(n), (i = cC.get(i)) && Nd(r, i), a = (e.ownerDocument || e).createElement("link"), H(a);
					var o = a;
					return o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), vu(a, "link", r), t.state.loading |= sC, Md(a, n.precedence, e), t.instance = a;
				case "script": return a = kd(n.src), (i = e.querySelector(Ad(a))) ? (t.instance = i, H(i), i) : (r = n, (i = cC.get(a)) && (r = q({}, n), Pd(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), H(i), vu(i, "link", r), e.head.appendChild(i), t.instance = i);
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
							n = [], t.onLoad && n.push("`onLoad`"), i && n.push("`onError`"), a != null && n.push("`disabled`"), i = ku(n, "and"), i += n.length === 1 ? " prop" : " props", a = n.length === 1 ? "an " + i : "the " + i, n.length && console.error("React encountered a <link rel=\"stylesheet\" href=\"%s\" ... /> with a `precedence` prop that also included %s. The presence of loading and error handlers indicates an intent to manage the stylesheet loading state from your from your Component code and React will not hoist or deduplicate this stylesheet. If your intent was to have React hoist and deduplciate this stylesheet using the `precedence` prop remove the %s, otherwise remove the `precedence` prop.", e, a, i);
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
					var i = Td(r.href), a = t.querySelector(Ed(i));
					if (a) {
						t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Vd.bind(e), t.then(e, e)), n.state.loading |= sC, n.instance = a, H(a);
						return;
					}
					a = t.ownerDocument || t, r = Dd(r), (i = cC.get(i)) && Nd(r, i), a = a.createElement("link"), H(a);
					var o = a;
					o._p = new Promise(function(e, t) {
						o.onload = e, o.onerror = t;
					}), vu(a, "link", r), n.instance = a;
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
				0 < e.imgBytes && gC === 0 && (gC = 125 * ju() * hC);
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
			for (this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = $S, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = De(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = De(0), this.hiddenUpdates = De(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map(), this.passiveEffectDuration = this.effectDuration = -0, this.memoizedUpdaters = /* @__PURE__ */ new Set(), e = this.pendingUpdatersLaneMap = [], t = 0; 31 > t; t++) e.push(/* @__PURE__ */ new Set());
			this._debugRootType = n ? "hydrateRoot()" : "createRoot()";
		}
		function Gd(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new Wd(e, t, n, o, c, l, u, d, s), t = Mg, !0 === a && (t |= Pg | Fg), t |= Ng, a = h(3, null, null, t), e.current = a, a.stateNode = e, t = Jr(), Yr(t), e.pooledCache = t, Yr(t), a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, Bi(a), e;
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
			i = Kd(i), r.context === null ? r.context = i : r.pendingContext = i, lp && cp !== null && !EC && (EC = !0, console.error("Render methods should be a pure function of props and state; triggering nested component updates from render is not allowed. If necessary, trigger nested updates in componentDidUpdate.\n\nCheck the render method of %s.", D(cp) || "Unknown")), r = Hi(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (typeof a != "function" && console.error("Expected the last optional `callback` argument to be a function. Instead received: %s.", a), r.callback = a), n = Ui(e, r, t), n !== null && (Zr(t, "root.render()", null), Kc(n, e, t), Wi(n, e, t));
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
				var t = er(e, 67108864);
				t !== null && Kc(t, e, 67108864), Yd(e, 67108864);
			}
		}
		function Zd(e) {
			if (e.tag === 13 || e.tag === 31) {
				var t = Wc(e);
				t = B(t);
				var n = er(e, t);
				n !== null && Kc(n, e, t), Yd(e, t);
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
				if (i === null) iu(e, t, r, RC, n), of(e, r);
				else if (cf(i, e, t, n, r)) r.stopPropagation();
				else if (of(e, r), t & 4 && -1 < KC.indexOf(e)) {
					for (; i !== null;) {
						var a = V(i);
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
										zl(a), (Vb & (Mb | Nb)) === jb && (yx = hp() + bx, Bl(0, !1));
									}
								}
								break;
							case 31:
							case 13: s = er(a, 2), s !== null && Kc(s, a, 2), Zc(), Yd(a, 2);
						}
						if (a = nf(r), a === null && iu(e, t, r, RC, n), a === i) break;
						i = a;
					}
					i !== null && r.stopPropagation();
				} else iu(e, t, r, null, n);
			}
		}
		function nf(e) {
			return e = Jt(e), rf(e);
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
			}, t !== null && (t = V(t), t !== null && Xd(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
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
				} else return t = V(n), t !== null && Xd(t), e.blockedOn = n, !1;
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
					var a = V(n);
					a !== null && (e.splice(t, 3), t -= 3, n = {
						pending: !0,
						data: i,
						method: n.method,
						action: r
					}, Object.freeze(n), Co(a, n, r, i));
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
		}), Uf = [], Wf = [], Gf = -1, Kf = O(null), qf = O(null), Jf = O(null), Yf = O(null), Xf = 0, Zf, Qf, $f, ep, tp, np, rp;
		P.__reactDisabledLog = !0;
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
		}, eh = nn($m), th = q({}, $m, {
			view: 0,
			detail: 0
		}), nh = nn(th), rh, ih, ah, oh = q({}, th, {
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
			getModifierState: an,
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
		}), sh = nn(oh), ch = nn(q({}, oh, { dataTransfer: 0 })), lh = nn(q({}, th, { relatedTarget: 0 })), uh = nn(q({}, $m, {
			animationName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), dh = nn(q({}, $m, { clipboardData: function(e) {
			return "clipboardData" in e ? e.clipboardData : window.clipboardData;
		} })), fh = nn(q({}, $m, { data: 0 })), ph = fh, mh = {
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
		}, _h = nn(q({}, th, {
			key: function(e) {
				if (e.key) {
					var t = mh[e.key] || e.key;
					if (t !== "Unidentified") return t;
				}
				return e.type === "keypress" ? (e = $t(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? hh[e.keyCode] || "Unidentified" : "";
			},
			code: 0,
			location: 0,
			ctrlKey: 0,
			shiftKey: 0,
			altKey: 0,
			metaKey: 0,
			repeat: 0,
			locale: 0,
			getModifierState: an,
			charCode: function(e) {
				return e.type === "keypress" ? $t(e) : 0;
			},
			keyCode: function(e) {
				return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			},
			which: function(e) {
				return e.type === "keypress" ? $t(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
			}
		})), vh = nn(q({}, oh, {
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
		})), yh = nn(q({}, th, {
			touches: 0,
			targetTouches: 0,
			changedTouches: 0,
			altKey: 0,
			metaKey: 0,
			ctrlKey: 0,
			shiftKey: 0,
			getModifierState: an
		})), bh = nn(q({}, $m, {
			propertyName: 0,
			elapsedTime: 0,
			pseudoElement: 0
		})), xh = nn(q({}, oh, {
			deltaX: function(e) {
				return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
			},
			deltaY: function(e) {
				return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
			},
			deltaZ: 0,
			deltaMode: 0
		})), Sh = nn(q({}, $m, {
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
		qm && (Ih = dn("input") && (!document.documentMode || 9 < document.documentMode));
		var Lh = typeof Object.is == "function" ? Object.is : Sn, Rh = qm && "documentMode" in document && 11 >= document.documentMode, zh = null, Bh = null, Vh = null, Hh = !1, Uh = {
			animationend: An("Animation", "AnimationEnd"),
			animationiteration: An("Animation", "AnimationIteration"),
			animationstart: An("Animation", "AnimationStart"),
			transitionrun: An("Transition", "TransitionRun"),
			transitionstart: An("Transition", "TransitionStart"),
			transitioncancel: An("Transition", "TransitionCancel"),
			transitionend: An("Transition", "TransitionEnd")
		}, Wh = {}, Gh = {};
		qm && (Gh = document.createElement("div").style, "AnimationEvent" in window || (delete Uh.animationend.animation, delete Uh.animationiteration.animation, delete Uh.animationstart.animation), "TransitionEvent" in window || delete Uh.transitionend.transition);
		var Kh = jn("animationend"), qh = jn("animationiteration"), Jh = jn("animationstart"), Yh = jn("transitionrun"), Xh = jn("transitionstart"), Zh = jn("transitioncancel"), Qh = jn("transitionend"), $h = /* @__PURE__ */ new Map(), eg = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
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
		var Rg = /* @__PURE__ */ new WeakMap(), zg = [], Bg = 0, Vg = null, Hg = 0, Ug = [], Wg = 0, Gg = null, Kg = 1, qg = "", Jg = null, Yg = null, Xg = !1, Zg = !1, Qg = null, $g = null, e_ = !1, t_ = Error("Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."), n_ = O(null), r_ = O(null), i_ = {}, a_ = null, o_ = null, s_ = !1, c_ = typeof AbortController < "u" ? AbortController : function() {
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
					var n = Ru(), r = Lu();
					(n !== W_ || r !== U_) && (W_ = -1.1), H_ = n, U_ = r;
				}
				gi(e, t);
			}
			iv !== null && iv(e, t);
		};
		var av = O(null), ov = {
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
				e.add(D(t) || "Component"), pv.add(t.type);
			}), sv = []);
			var t = /* @__PURE__ */ new Set();
			0 < cv.length && (cv.forEach(function(e) {
				t.add(D(e) || "Component"), pv.add(e.type);
			}), cv = []);
			var n = /* @__PURE__ */ new Set();
			0 < lv.length && (lv.forEach(function(e) {
				n.add(D(e) || "Component"), pv.add(e.type);
			}), lv = []);
			var r = /* @__PURE__ */ new Set();
			0 < uv.length && (uv.forEach(function(e) {
				r.add(D(e) || "Component"), pv.add(e.type);
			}), uv = []);
			var i = /* @__PURE__ */ new Set();
			0 < dv.length && (dv.forEach(function(e) {
				i.add(D(e) || "Component"), pv.add(e.type);
			}), dv = []);
			var a = /* @__PURE__ */ new Set();
			if (0 < fv.length && (fv.forEach(function(e) {
				a.add(D(e) || "Component"), pv.add(e.type);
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
						n.add(D(e) || "Component"), hv.add(e.type);
					});
					var r = p(n);
					I(t, function() {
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
				El(e, e.return, t);
			}
		} }, xv = bv.react_stack_bottom_frame.bind(bv), Sv = { react_stack_bottom_frame: function(e, t, n, r, i) {
			try {
				t.componentDidUpdate(n, r, i);
			} catch (t) {
				El(e, e.return, t);
			}
		} }, Cv = Sv.react_stack_bottom_frame.bind(Sv), wv = { react_stack_bottom_frame: function(e, t) {
			var n = t.stack;
			e.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		} }, Tv = wv.react_stack_bottom_frame.bind(wv), Ev = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n.componentWillUnmount();
			} catch (n) {
				El(e, t, n);
			}
		} }, Dv = Ev.react_stack_bottom_frame.bind(Ev), Ov = { react_stack_bottom_frame: function(e) {
			var t = e.create;
			return e = e.inst, t = t(), e.destroy = t;
		} }, kv = Ov.react_stack_bottom_frame.bind(Ov), Av = { react_stack_bottom_frame: function(e, t, n) {
			try {
				n();
			} catch (n) {
				El(e, t, n);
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
				var r = D(e), i = r || "null";
				if (!Gv[i]) {
					Gv[i] = !0, n = n._owner, e = e._debugOwner;
					var a = "";
					e && typeof e.tag == "number" && (i = D(e)) && (a = "\n\nCheck the render method of `" + i + "`."), a || r && (a = "\n\nCheck the top-level render call using <" + r + ">.");
					var o = "";
					n != null && e !== n && (r = null, typeof n.tag == "number" ? r = D(n) : typeof n.name == "string" && (r = n.name), r && (o = " It was passed a child from " + r + ".")), I(t, function() {
						console.error("Each child in a list should have a unique \"key\" prop.%s%s See https://react.dev/link/warning-keys for more information.", a, o);
					});
				}
			}
		};
		var Jv = Ri(!0), Yv = Ri(!1), Xv = 0, Zv = 1, Qv = 2, $v = 3, ey = !1, ty = !1, ny = null, ry = !1, iy = O(null), ay = O(0), oy = O(null), sy = null, cy = 1, ly = 2, uy = O(0), dy = 0, fy = 1, py = 2, my = 4, hy = 8, gy, _y = /* @__PURE__ */ new Set(), vy = /* @__PURE__ */ new Set(), yy = /* @__PURE__ */ new Set(), by = /* @__PURE__ */ new Set(), xy = 0, Q = null, Sy = null, Cy = null, wy = !1, Ty = !1, Ey = !1, Dy = 0, Oy = 0, ky = null, Ay = 0, jy = 25, $ = null, My = null, Ny = -1, Py = !1, Fy = {
			readContext: Gr,
			use: Sa,
			useCallback: la,
			useContext: la,
			useEffect: la,
			useImperativeHandle: la,
			useLayoutEffect: la,
			useInsertionEffect: la,
			useMemo: la,
			useReducer: la,
			useRef: la,
			useState: la,
			useDebugValue: la,
			useDeferredValue: la,
			useTransition: la,
			useSyncExternalStore: la,
			useId: la,
			useHostTransitionStatus: la,
			useFormState: la,
			useActionState: la,
			useOptimistic: la,
			useMemoCache: la,
			useCacheRefresh: la
		};
		Fy.useEffectEvent = la;
		var Iy = null, Ly = null, Ry = null, zy = null, By = null, Vy = null, Hy = null;
		Iy = {
			readContext: function(e) {
				return Gr(e);
			},
			use: Sa,
			useCallback: function(e, t) {
				return $ = "useCallback", oa(), sa(t), fo(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", oa(), Gr(e);
			},
			useEffect: function(e, t) {
				return $ = "useEffect", oa(), sa(t), io(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", oa(), sa(n), lo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				$ = "useInsertionEffect", oa(), sa(t), no(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", oa(), sa(t), so(e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", oa(), sa(t);
				var n = J.H;
				J.H = By;
				try {
					return mo(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", oa();
				var r = J.H;
				J.H = By;
				try {
					return Ta(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function(e) {
				return $ = "useRef", oa(), to(e);
			},
			useState: function(e) {
				$ = "useState", oa();
				var t = J.H;
				J.H = By;
				try {
					return La(e);
				} finally {
					J.H = t;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", oa();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", oa(), go(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", oa(), Eo();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", oa(), ka(e, t, n);
			},
			useId: function() {
				return $ = "useId", oa(), Ao();
			},
			useFormState: function(e, t) {
				return $ = "useFormState", oa(), ca(), Ya(e, t);
			},
			useActionState: function(e, t) {
				return $ = "useActionState", oa(), Ya(e, t);
			},
			useOptimistic: function(e) {
				return $ = "useOptimistic", oa(), Ra(e);
			},
			useHostTransitionStatus: ko,
			useMemoCache: Ca,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", oa(), jo();
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", oa(), oo(e);
			}
		}, Ly = {
			readContext: function(e) {
				return Gr(e);
			},
			use: Sa,
			useCallback: function(e, t) {
				return $ = "useCallback", G(), fo(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", G(), Gr(e);
			},
			useEffect: function(e, t) {
				return $ = "useEffect", G(), io(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", G(), lo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				$ = "useInsertionEffect", G(), no(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", G(), so(e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", G();
				var n = J.H;
				J.H = By;
				try {
					return mo(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", G();
				var r = J.H;
				J.H = By;
				try {
					return Ta(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function(e) {
				return $ = "useRef", G(), to(e);
			},
			useState: function(e) {
				$ = "useState", G();
				var t = J.H;
				J.H = By;
				try {
					return La(e);
				} finally {
					J.H = t;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", G();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", G(), go(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", G(), Eo();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", G(), ka(e, t, n);
			},
			useId: function() {
				return $ = "useId", G(), Ao();
			},
			useActionState: function(e, t) {
				return $ = "useActionState", G(), Ya(e, t);
			},
			useFormState: function(e, t) {
				return $ = "useFormState", G(), ca(), Ya(e, t);
			},
			useOptimistic: function(e) {
				return $ = "useOptimistic", G(), Ra(e);
			},
			useHostTransitionStatus: ko,
			useMemoCache: Ca,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", G(), jo();
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", G(), oo(e);
			}
		}, Ry = {
			readContext: function(e) {
				return Gr(e);
			},
			use: Sa,
			useCallback: function(e, t) {
				return $ = "useCallback", G(), po(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", G(), Gr(e);
			},
			useEffect: function(e, t) {
				$ = "useEffect", G(), ro(2048, hy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", G(), uo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return $ = "useInsertionEffect", G(), ro(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", G(), ro(4, my, e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", G();
				var n = J.H;
				J.H = Vy;
				try {
					return ho(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", G();
				var r = J.H;
				J.H = Vy;
				try {
					return Ea(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function() {
				return $ = "useRef", G(), ya().memoizedState;
			},
			useState: function() {
				$ = "useState", G();
				var e = J.H;
				J.H = Vy;
				try {
					return Ea(wa);
				} finally {
					J.H = e;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", G();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", G(), _o(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", G(), Do();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", G(), Aa(e, t, n);
			},
			useId: function() {
				return $ = "useId", G(), ya().memoizedState;
			},
			useFormState: function(e) {
				return $ = "useFormState", G(), ca(), Xa(e);
			},
			useActionState: function(e) {
				return $ = "useActionState", G(), Xa(e);
			},
			useOptimistic: function(e, t) {
				return $ = "useOptimistic", G(), za(e, t);
			},
			useHostTransitionStatus: ko,
			useMemoCache: Ca,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", G(), ya().memoizedState;
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", G(), K(e);
			}
		}, zy = {
			readContext: function(e) {
				return Gr(e);
			},
			use: Sa,
			useCallback: function(e, t) {
				return $ = "useCallback", G(), po(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", G(), Gr(e);
			},
			useEffect: function(e, t) {
				$ = "useEffect", G(), ro(2048, hy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", G(), uo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return $ = "useInsertionEffect", G(), ro(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", G(), ro(4, my, e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", G();
				var n = J.H;
				J.H = Hy;
				try {
					return ho(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", G();
				var r = J.H;
				J.H = Hy;
				try {
					return Oa(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function() {
				return $ = "useRef", G(), ya().memoizedState;
			},
			useState: function() {
				$ = "useState", G();
				var e = J.H;
				J.H = Hy;
				try {
					return Oa(wa);
				} finally {
					J.H = e;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", G();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", G(), vo(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", G(), Oo();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", G(), Aa(e, t, n);
			},
			useId: function() {
				return $ = "useId", G(), ya().memoizedState;
			},
			useFormState: function(e) {
				return $ = "useFormState", G(), ca(), $a(e);
			},
			useActionState: function(e) {
				return $ = "useActionState", G(), $a(e);
			},
			useOptimistic: function(e, t) {
				return $ = "useOptimistic", G(), Va(e, t);
			},
			useHostTransitionStatus: ko,
			useMemoCache: Ca,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", G(), ya().memoizedState;
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", G(), K(e);
			}
		}, By = {
			readContext: function(e) {
				return l(), Gr(e);
			},
			use: function(e) {
				return c(), Sa(e);
			},
			useCallback: function(e, t) {
				return $ = "useCallback", c(), oa(), fo(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", c(), oa(), Gr(e);
			},
			useEffect: function(e, t) {
				return $ = "useEffect", c(), oa(), io(e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", c(), oa(), lo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				$ = "useInsertionEffect", c(), oa(), no(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", c(), oa(), so(e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", c(), oa();
				var n = J.H;
				J.H = By;
				try {
					return mo(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", c(), oa();
				var r = J.H;
				J.H = By;
				try {
					return Ta(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function(e) {
				return $ = "useRef", c(), oa(), to(e);
			},
			useState: function(e) {
				$ = "useState", c(), oa();
				var t = J.H;
				J.H = By;
				try {
					return La(e);
				} finally {
					J.H = t;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", c(), oa();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", c(), oa(), go(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", c(), oa(), Eo();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", c(), oa(), ka(e, t, n);
			},
			useId: function() {
				return $ = "useId", c(), oa(), Ao();
			},
			useFormState: function(e, t) {
				return $ = "useFormState", c(), oa(), Ya(e, t);
			},
			useActionState: function(e, t) {
				return $ = "useActionState", c(), oa(), Ya(e, t);
			},
			useOptimistic: function(e) {
				return $ = "useOptimistic", c(), oa(), Ra(e);
			},
			useMemoCache: function(e) {
				return c(), Ca(e);
			},
			useHostTransitionStatus: ko,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", oa(), jo();
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", c(), oa(), oo(e);
			}
		}, Vy = {
			readContext: function(e) {
				return l(), Gr(e);
			},
			use: function(e) {
				return c(), Sa(e);
			},
			useCallback: function(e, t) {
				return $ = "useCallback", c(), G(), po(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", c(), G(), Gr(e);
			},
			useEffect: function(e, t) {
				$ = "useEffect", c(), G(), ro(2048, hy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", c(), G(), uo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return $ = "useInsertionEffect", c(), G(), ro(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", c(), G(), ro(4, my, e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", c(), G();
				var n = J.H;
				J.H = Vy;
				try {
					return ho(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", c(), G();
				var r = J.H;
				J.H = Vy;
				try {
					return Ea(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function() {
				return $ = "useRef", c(), G(), ya().memoizedState;
			},
			useState: function() {
				$ = "useState", c(), G();
				var e = J.H;
				J.H = Vy;
				try {
					return Ea(wa);
				} finally {
					J.H = e;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", c(), G();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", c(), G(), _o(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", c(), G(), Do();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", c(), G(), Aa(e, t, n);
			},
			useId: function() {
				return $ = "useId", c(), G(), ya().memoizedState;
			},
			useFormState: function(e) {
				return $ = "useFormState", c(), G(), Xa(e);
			},
			useActionState: function(e) {
				return $ = "useActionState", c(), G(), Xa(e);
			},
			useOptimistic: function(e, t) {
				return $ = "useOptimistic", c(), G(), za(e, t);
			},
			useMemoCache: function(e) {
				return c(), Ca(e);
			},
			useHostTransitionStatus: ko,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", G(), ya().memoizedState;
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", c(), G(), K(e);
			}
		}, Hy = {
			readContext: function(e) {
				return l(), Gr(e);
			},
			use: function(e) {
				return c(), Sa(e);
			},
			useCallback: function(e, t) {
				return $ = "useCallback", c(), G(), po(e, t);
			},
			useContext: function(e) {
				return $ = "useContext", c(), G(), Gr(e);
			},
			useEffect: function(e, t) {
				$ = "useEffect", c(), G(), ro(2048, hy, e, t);
			},
			useImperativeHandle: function(e, t, n) {
				return $ = "useImperativeHandle", c(), G(), uo(e, t, n);
			},
			useInsertionEffect: function(e, t) {
				return $ = "useInsertionEffect", c(), G(), ro(4, py, e, t);
			},
			useLayoutEffect: function(e, t) {
				return $ = "useLayoutEffect", c(), G(), ro(4, my, e, t);
			},
			useMemo: function(e, t) {
				$ = "useMemo", c(), G();
				var n = J.H;
				J.H = Vy;
				try {
					return ho(e, t);
				} finally {
					J.H = n;
				}
			},
			useReducer: function(e, t, n) {
				$ = "useReducer", c(), G();
				var r = J.H;
				J.H = Vy;
				try {
					return Oa(e, t, n);
				} finally {
					J.H = r;
				}
			},
			useRef: function() {
				return $ = "useRef", c(), G(), ya().memoizedState;
			},
			useState: function() {
				$ = "useState", c(), G();
				var e = J.H;
				J.H = Vy;
				try {
					return Oa(wa);
				} finally {
					J.H = e;
				}
			},
			useDebugValue: function() {
				$ = "useDebugValue", c(), G();
			},
			useDeferredValue: function(e, t) {
				return $ = "useDeferredValue", c(), G(), vo(e, t);
			},
			useTransition: function() {
				return $ = "useTransition", c(), G(), Oo();
			},
			useSyncExternalStore: function(e, t, n) {
				return $ = "useSyncExternalStore", c(), G(), Aa(e, t, n);
			},
			useId: function() {
				return $ = "useId", c(), G(), ya().memoizedState;
			},
			useFormState: function(e) {
				return $ = "useFormState", c(), G(), $a(e);
			},
			useActionState: function(e) {
				return $ = "useActionState", c(), G(), $a(e);
			},
			useOptimistic: function(e, t) {
				return $ = "useOptimistic", c(), G(), Va(e, t);
			},
			useMemoCache: function(e) {
				return c(), Ca(e);
			},
			useHostTransitionStatus: ko,
			useCacheRefresh: function() {
				return $ = "useCacheRefresh", G(), ya().memoizedState;
			},
			useEffectEvent: function(e) {
				return $ = "useEffectEvent", c(), G(), K(e);
			}
		};
		var Uy = {}, Wy = /* @__PURE__ */ new Set(), Gy = /* @__PURE__ */ new Set(), Ky = /* @__PURE__ */ new Set(), qy = /* @__PURE__ */ new Set(), Jy = /* @__PURE__ */ new Set(), Yy = /* @__PURE__ */ new Set(), Xy = /* @__PURE__ */ new Set(), Zy = /* @__PURE__ */ new Set(), Qy = /* @__PURE__ */ new Set(), $y = /* @__PURE__ */ new Set();
		Object.freeze(Uy);
		var eb = {
			enqueueSetState: function(e, t, n) {
				e = e._reactInternals;
				var r = Wc(e), i = Hi(r);
				i.payload = t, n != null && (Bo(n), i.callback = n), t = Ui(e, i, r), t !== null && (Zr(r, "this.setState()", e), Kc(t, e, r), Wi(t, e, r));
			},
			enqueueReplaceState: function(e, t, n) {
				e = e._reactInternals;
				var r = Wc(e), i = Hi(r);
				i.tag = Zv, i.payload = t, n != null && (Bo(n), i.callback = n), t = Ui(e, i, r), t !== null && (Zr(r, "this.replaceState()", e), Kc(t, e, r), Wi(t, e, r));
			},
			enqueueForceUpdate: function(e, t) {
				e = e._reactInternals;
				var n = Wc(e), r = Hi(n);
				r.tag = Qv, t != null && (Bo(t), r.callback = t), t = Ui(e, r, n), t !== null && (Zr(n, "this.forceUpdate()", e), Kc(t, e, n), Wi(t, e, n));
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
				var t = Gr(d_), n = t.data.get(e);
				return n === void 0 && (n = e(), t.data.set(e, n)), n;
			},
			cacheSignal: function() {
				return Gr(d_).controller.signal;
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
				t = t[0].toUpperCase() + t.slice(1), Mn(n, "on" + t);
			}
			Mn(Kh, "onAnimationEnd"), Mn(qh, "onAnimationIteration"), Mn(Jh, "onAnimationStart"), Mn("dblclick", "onDoubleClick"), Mn("focusin", "onFocus"), Mn("focusout", "onBlur"), Mn(Yh, "onTransitionRun"), Mn(Xh, "onTransitionStart"), Mn(Zh, "onTransitionCancel"), Mn(Qh, "onTransitionEnd");
		})(), Ue("onMouseEnter", ["mouseout", "mouseover"]), Ue("onMouseLeave", ["mouseout", "mouseover"]), Ue("onPointerEnter", ["pointerout", "pointerover"]), Ue("onPointerLeave", ["pointerout", "pointerover"]), He("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), He("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), He("onBeforeInput", [
			"compositionend",
			"keypress",
			"textInput",
			"paste"
		]), He("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), He("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), He("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
		var fS = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), pS = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fS)), mS = "_reactListening" + Math.random().toString(36).slice(2), hS = !1, gS = !1, _S = !1, vS = !1, yS = !1, bS = !1, xS = !1, SS = {}, CS = /\r\n?/g, wS = /\u0000|\uFFFD/g, TS = "http://www.w3.org/1999/xlink", ES = "http://www.w3.org/XML/1998/namespace", DS = "javascript:throw new Error('React form unexpectedly submitted.')", OS = "suppressHydrationWarning", kS = "&", AS = "/&", jS = "$", MS = "/$", NS = "$?", PS = "$~", FS = "$!", IS = "html", LS = "body", RS = "head", zS = "F!", BS = "F", VS = "loading", HS = "style", US = 0, WS = 1, GS = 2, KS = null, qS = null, JS = {
			dialog: !0,
			webview: !0
		}, YS = null, XS = void 0, ZS = typeof setTimeout == "function" ? setTimeout : void 0, QS = typeof clearTimeout == "function" ? clearTimeout : void 0, $S = -1, eC = typeof Promise == "function" ? Promise : void 0, tC = typeof queueMicrotask == "function" ? queueMicrotask : eC === void 0 ? ZS : function(e) {
			return eC.resolve(null).then(e).catch(zu);
		}, nC = null, rC = 0, iC = 1, aC = 2, oC = 3, sC = 4, cC = /* @__PURE__ */ new Map(), lC = /* @__PURE__ */ new Set(), uC = Vf.d;
		Vf.d = {
			f: function() {
				var e = uC.f(), t = Zc();
				return e || t;
			},
			r: function(e) {
				var t = V(e);
				t !== null && t.tag === 5 && t.type === "form" ? To(t) : uC.r(e);
			},
			D: function(e) {
				uC.D(e), Sd("dns-prefetch", e, null);
			},
			C: function(e, t) {
				uC.C(e, t), Sd("preconnect", e, t);
			},
			L: function(e, t, n) {
				uC.L(e, t, n);
				var r = dC;
				if (r && e && t) {
					var i = "link[rel=\"preload\"][as=\"" + tt(t) + "\"]";
					t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + tt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + tt(n.imageSizes) + "\"]")) : i += "[href=\"" + tt(e) + "\"]";
					var a = i;
					switch (t) {
						case "style":
							a = Td(e);
							break;
						case "script": a = kd(e);
					}
					cC.has(a) || (e = q({
						rel: "preload",
						href: t === "image" && n && n.imageSrcSet ? void 0 : e,
						as: t
					}, n), cC.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Ed(a)) || t === "script" && r.querySelector(Ad(a)) || (t = r.createElement("link"), vu(t, "link", e), H(t), r.head.appendChild(t)));
				}
			},
			m: function(e, t) {
				uC.m(e, t);
				var n = dC;
				if (n && e) {
					var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + tt(r) + "\"][href=\"" + tt(e) + "\"]", a = i;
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
						r = n.createElement("link"), vu(r, "link", e), H(r), n.head.appendChild(r);
					}
				}
			},
			X: function(e, t) {
				uC.X(e, t);
				var n = dC;
				if (n && e) {
					var r = Ve(n).hoistableScripts, i = kd(e), a = r.get(i);
					a || (a = n.querySelector(Ad(i)), a || (e = q({
						src: e,
						async: !0
					}, t), (t = cC.get(i)) && Pd(e, t), a = n.createElement("script"), H(a), vu(a, "link", e), n.head.appendChild(a)), a = {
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
					var i = Ve(r).hoistableStyles, a = Td(e);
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
							H(c), vu(c, "link", e), c._p = new Promise(function(e, t) {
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
					var r = Ve(n).hoistableScripts, i = kd(e), a = r.get(i);
					a || (a = n.querySelector(Ad(i)), a || (e = q({
						src: e,
						async: !0,
						type: "module"
					}, t), (t = cC.get(i)) && Pd(e, t), a = n.createElement("script"), H(a), vu(a, "link", e), n.head.appendChild(a)), a = {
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
			r = t(e, r), r !== null && (i = n(r.memoizedState, i, 0, a), r.memoizedState = i, r.baseState = i, e.memoizedProps = q({}, e.memoizedProps), i = er(e, 2), i !== null && Kc(i, e, 2));
		}, OC = function(e, n, r) {
			n = t(e, n), n !== null && (r = a(n.memoizedState, r, 0), n.memoizedState = r, n.baseState = r, e.memoizedProps = q({}, e.memoizedProps), r = er(e, 2), r !== null && Kc(r, e, 2));
		}, kC = function(e, n, i, a) {
			n = t(e, n), n !== null && (i = r(n.memoizedState, i, a), n.memoizedState = i, n.baseState = i, e.memoizedProps = q({}, e.memoizedProps), i = er(e, 2), i !== null && Kc(i, e, 2));
		}, AC = function(e, t, r) {
			e.pendingProps = n(e.memoizedProps, t, 0, r), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = er(e, 2), t !== null && Kc(t, e, 2);
		}, jC = function(e, t) {
			e.pendingProps = a(e.memoizedProps, t, 0), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = er(e, 2), t !== null && Kc(t, e, 2);
		}, MC = function(e, t, n) {
			e.pendingProps = r(e.memoizedProps, t, n), e.alternate && (e.alternate.pendingProps = e.pendingProps), t = er(e, 2), t !== null && Kc(t, e, 2);
		}, NC = function(e) {
			var t = er(e, 2);
			t !== null && Kc(t, e, 2);
		}, PC = function(e) {
			var t = Ee(), n = er(e, t);
			n !== null && Kc(n, e, t);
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
			qd(r, Wc(r), n, t, null, null);
		}, vf.prototype.unmount = _f.prototype.unmount = function() {
			var e = arguments;
			if (typeof e[0] == "function" && console.error("does not support a callback argument. To execute a side effect after rendering, declare it in a component body with useEffect()."), e = this._internalRoot, e !== null) {
				this._internalRoot = null;
				var t = e.containerInfo;
				(Vb & (Mb | Nb)) !== jb && console.error("Attempted to synchronously unmount a root while React was already rendering. React cannot finish unmounting the root until the current render has completed, which may lead to a race condition."), qd(e.current, 2, null, e, null, null), Zc(), t[Vp] = null;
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
			return e = w(t), e = e === null ? null : T(e), e = e === null ? null : e.stateNode, e;
		}, !(function() {
			var e = {
				bundleType: 1,
				version: "19.2.8",
				rendererPackageName: "react-dom",
				currentDispatcherRef: J,
				reconcilerVersion: "19.2.8"
			};
			return e.overrideHookState = DC, e.overrideHookStateDeletePath = OC, e.overrideHookStateRenamePath = kC, e.overrideProps = AC, e.overridePropsDeletePath = jC, e.overridePropsRenamePath = MC, e.scheduleUpdate = NC, e.scheduleRetry = PC, e.setErrorHandler = FC, e.setSuspenseHandler = IC, e.scheduleRefresh = v, e.scheduleRoot = g, e.setRefreshHandler = y, e.getCurrentFiber = Qd, R(e);
		})() && qm && window.top === window.self && (-1 < navigator.userAgent.indexOf("Chrome") && navigator.userAgent.indexOf("Edge") === -1 || -1 < navigator.userAgent.indexOf("Firefox"))) {
			var JC = window.location.protocol;
			/^(https?|file):$/.test(JC) && console.info("%cDownload the React DevTools for a better development experience: https://react.dev/link/react-devtools" + (JC === "file:" ? "\nYou might need to use a local HTTP server (instead of file://): https://react.dev/link/react-devtools-faq" : ""), "font-weight:bold");
		}
		e.createRoot = function(e, t) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			yf(e);
			var n = !1, r = "", i = Go, a = Ko, o = qo;
			return t != null && (t.hydrate ? console.warn("hydrate through createRoot is deprecated. Use ReactDOMClient.hydrateRoot(container, <App />) instead.") : typeof t == "object" && t && t.$$typeof === wf && console.error("You passed a JSX element to createRoot. You probably meant to call root.render instead. Example usage:\n\n  let root = createRoot(domContainer);\n  root.render(<App />);"), !0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Gd(e, 1, !1, null, null, n, r, null, i, a, o, gf), e[Vp] = t.current, nu(e), new _f(t);
		}, e.hydrateRoot = function(e, t, n) {
			if (!b(e)) throw Error("Target container is not a DOM element.");
			yf(e), t === void 0 && console.error("Must provide initial children as second argument to hydrateRoot. Example usage: hydrateRoot(domContainer, <App />)");
			var r = !1, i = "", a = Go, o = Ko, s = qo, c = null;
			return n != null && (!0 === n.unstable_strictMode && (r = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (a = n.onUncaughtError), n.onCaughtError !== void 0 && (o = n.onCaughtError), n.onRecoverableError !== void 0 && (s = n.onRecoverableError), n.formState !== void 0 && (c = n.formState)), t = Gd(e, 1, !0, t, n ?? null, r, i, c, a, o, s, gf), t.context = Kd(null), n = t.current, r = Wc(n), r = B(r), i = Hi(r), i.callback = null, Ui(n, i, r), Zr(r, "hydrateRoot()", null), n = r, t.current.lanes = n, Oe(t, n), zl(t), e[Vp] = t.current, nu(e), new vf(t);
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
})), x = /* @__PURE__ */ c(d(), 1), ee = b(), S = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function C(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var w = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function T(e, t) {
	if (!e) return t / 2;
	let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return n ? t * Number(n[1]) / 100 + (n[2] === "-" ? -1 : 1) * Number(n[3]) : /^-?[\d.]/.test(e) ? w(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function te(e, t, n) {
	let [r, i, a, o] = C(e, " ");
	return o ? [r === "right" ? t - T(i, t) : T(i, t), a === "bottom" ? n - T(o, n) : T(o, n)] : ((r === "top" || r === "bottom" || i === "left" || i === "right") && ([r, i] = [i, r]), [T(r, t), T(i, n)]);
}
var E = /* @__PURE__ */ new WeakMap();
function ne(e, t = "") {
	let n = E.get(e);
	if (n && n.key === t) return n.ok;
	let r = !1;
	try {
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d", { willReadFrequently: !0 });
		n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), r = !0);
	} catch {}
	return E.set(e, {
		key: t,
		ok: r
	}), r;
}
var D = /* @__PURE__ */ new WeakMap();
function O(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = D.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		D.set(e, t), e.addEventListener("load", () => {
			D.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var re = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, k = /* @__PURE__ */ new Map();
function A(e) {
	let t = k.get(e);
	return t || (k.size > 200 && k.clear(), t = new Image(), re(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, k.set(e, t)), t;
}
function ie(e, t, n, r, i, a, o) {
	let s = o.objectFit, c = i.w, l = i.h;
	if (s !== "fill") {
		let e = Math.min(i.w / n, i.h / r), t = s === "cover" ? Math.max(i.w / n, i.h / r) : s === "none" ? 1 : s === "scale-down" ? Math.min(1, e) : e;
		c = n * t, l = r * t;
	}
	let [u, d] = te(o.objectPosition, i.w - c, i.h - l), f = a > 0 || c > i.w + .5 || l > i.h + .5;
	f && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip()), e.drawImage(t, i.x + u, i.y + d, c, l), f && e.restore();
}
var j = /* @__PURE__ */ new WeakMap(), M = !1;
function N(e, t, n, r, i, a) {
	if (M) return;
	let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, s = j.get(t);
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
		}, j.set(t, s);
	}
	O(s.image, i) && (ne(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : M = !0);
}
function ae(e, t) {
	let n = [];
	for (let r of e) {
		let e = C(r, " "), i = [];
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
function P(e, t) {
	let n = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (n) return {
		kind: "url",
		src: n[2]
	};
	let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!r) return null;
	let i = !!r[1], a = C(r[3], ","), o = a[0] ?? "", s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), c = s === "" && o !== "";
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
		let o = ae(r ? a.slice(1) : a, t);
		return o && {
			kind: "linear",
			repeating: i,
			stops: o,
			angle: e,
			corner: n
		};
	}
	let l = c || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s), [u = "", d = "center"] = l ? s.split(/\s*\bat\s+/) : [], f = u.match(/-?[\d.]+(px|%)/g) ?? [], p = ae(l ? a.slice(1) : a, t);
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
var oe = /* @__PURE__ */ new Map();
function se(e) {
	let t = e.backgroundImage, n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t, r = oe.get(n);
	return r || (oe.size > 300 && oe.clear(), r = C(t, ",").map((t) => P(t, e.color)), oe.set(n, r)), r;
}
function F(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function ce(e, t, n, r = 1) {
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
		let r = i[n], o = e[n - 1], s = e[n + 1], c = !S(t.color), l = c && !!o && S(o.color), u = c && !!s && S(s.color);
		l && a.push([r, F(o.color)]), u && a.push([r, F(s.color)]), !l && !u && a.push([r, t.color]);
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
function le(e, t, n, r) {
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
		let a = Math.sin(i), o = Math.cos(i), s = Math.abs(n * a) + Math.abs(r * o), c = ce(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => n / 2 + a * s * (e - .5), u = (e) => r / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		for (let [e, t] of c.stops) d.addColorStop(e, t);
		e.fillStyle = d, e.fillRect(0, 0, n, r);
		return;
	}
	let [i, a] = te(t.at, n, r), o = [Math.abs(i), Math.abs(n - i)], s = [Math.abs(a), Math.abs(r - a)], c = t.extent.startsWith("closest") ? Math.min : Math.max, l = c(...o), u = c(...s);
	if (t.size.length ? (l = w(t.size[0], n), u = t.size[1] ? w(t.size[1], r) : l) : t.circle ? l = u = t.extent.endsWith("corner") ? Math.hypot(l, u) : c(l, u) : t.extent.endsWith("corner") && (l *= Math.SQRT2, u *= Math.SQRT2), l < .01 || u < .01) return;
	let d = ce(t.stops, l, t.repeating, Math.hypot(Math.max(...o) / l, Math.max(...s) / u));
	if (!d) return;
	let f = Math.max(0, l * d.from), p = e.createRadialGradient(0, 0, f, 0, 0, Math.max(l * d.to, f + .001));
	for (let [e, t] of d.stops) p.addColorStop(e, t);
	e.save(), e.translate(i, a), e.scale(1, u / l), e.fillStyle = p, e.fillRect(-i, -a * l / u, n, r * l / u), e.restore();
}
function ue(e, t, n, r, i) {
	let a = se(t), o = C(t.backgroundSize, ","), s = C(t.backgroundPosition, ","), c = C(t.backgroundRepeat, ",");
	for (let t = a.length - 1; t >= 0; t--) {
		let l = a[t];
		if (!l) continue;
		let u = null, d = n.w, f = n.h;
		if (l.kind === "url") {
			if (u = A(l.src), !O(u, i) || !ne(u)) continue;
			d = u.naturalWidth, f = u.naturalHeight;
		}
		let p = o[t % o.length] ?? "auto";
		if (p === "cover" || p === "contain") {
			let e = (p === "cover" ? Math.max : Math.min)(n.w / d, n.h / f);
			d *= e, f *= e;
		} else {
			let [e = "auto", t = "auto"] = C(p, " "), r = d / f;
			e !== "auto" && (d = w(e, n.w)), t !== "auto" && (f = w(t, n.h)), u && e !== "auto" && t === "auto" && (f = d / r), u && e === "auto" && t !== "auto" && (d = f * r);
		}
		if (!(d >= .5 && f >= .5)) continue;
		let [m, h] = te(s[t % s.length] ?? "0% 0%", n.w - d, n.h - f), g = c[t % c.length] ?? "repeat", [_, v = _] = g.split(" "), y = g !== "repeat-y" && _ !== "no-repeat", b = g !== "repeat-x" && v !== "no-repeat", x = n.x + m, ee = n.y + h, S = y ? Math.floor((r.x - x) / d) : 0, T = y ? Math.floor((r.x + r.w - x - .01) / d) : 0, E = b ? Math.floor((r.y - ee) / f) : 0, D = b ? Math.floor((r.y + r.h - ee - .01) / f) : 0;
		if (!((T - S + 1) * (D - E + 1) > 400)) try {
			for (let t = E; t <= D; t++) for (let n = S; n <= T; n++) e.save(), e.translate(x + n * d, ee + t * f), u ? e.drawImage(u, 0, 0, d, f) : le(e, l, d, f), e.restore();
		} catch {
			e.restore();
		}
	}
}
function de(e, t, n, r, i, a, o, s) {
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
var fe;
function pe(e, t, n, r) {
	let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
	if (l < 1 || u < 1) return;
	let d = Math.ceil(r * a * 3);
	fe ??= document.createElement("canvas"), fe.width = l + 2 * d, fe.height = u + 2 * d;
	let f = fe.getContext("2d");
	f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(fe, d, d, 1, u, 0, d, d, u), f.drawImage(fe, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(fe, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(fe, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(fe, s - d, c - d), e.restore());
}
function me(e, t) {
	let n = e.position !== "static", r = (n || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return r ? [r < 0 ? 0 : 3, r] : [n || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function I(e, t) {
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
var he = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, ge;
function _e(e) {
	if (ge?.of === e) return ge.is;
	let t;
	try {
		t = Intl.getCanonicalLocales(e)[0];
	} catch {}
	return ge = {
		of: e,
		is: t
	}, t;
}
function ve(e, t, n) {
	let { origin: r, region: i, pinnedIn: a, skip: o, onStale: s, cacheKey: c = document.documentElement.className, found: l } = n, u = r.left, d = r.top, f = [], p = (e) => !i || e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom, m = _e(document.documentElement.lang), h = document.createRange(), g = (n, r, i = !1, a = getComputedStyle(n), s) => {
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
				if (n.position !== "fixed" && n.position !== "sticky" && n.display !== "contents" && (i = e.getBoundingClientRect(), he(i) || !p(i))) continue;
				let [a, o] = me(n, t);
				r.push({
					node: e,
					childStyle: n,
					layer: a,
					z: o,
					rect: i
				});
			}
			r.sort((e, t) => e.layer - t.layer || e.z - t.z);
			for (let { node: t, childStyle: n, rect: i } of r) n ? g(t, c, !1, n, i) : t.nodeType === Node.TEXT_NODE && (e.globalAlpha = c, de(e, t, a, u, d, m, p, h));
		};
		if (a.display === "contents") {
			v();
			return;
		}
		let y = s ?? n.getBoundingClientRect();
		if (he(y) || !p(y)) return;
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
		}, x = I(a.clipPath, b);
		x && (e.save(), e.clip(x));
		try {
			_(n, a, y, b, c, v);
		} finally {
			x && e.restore();
		}
	}, _ = (n, r, a, o, l, f) => {
		let p = Math.min(parseFloat(r.borderTopLeftRadius) || 0, a.width / 2, a.height / 2), m = /blur\(([\d.]+)px\)/.exec(r.backdropFilter);
		m && pe(e, o, p, Number(m[1])), e.globalAlpha = l;
		let h = r.backgroundClip !== "text";
		if (h && S(r.backgroundColor) && (e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.fillStyle = r.backgroundColor, e.fill()), h && r.backgroundImage !== "none") {
			let t = { ...o };
			i && (t.x = Math.max(o.x, i.left - u), t.y = Math.max(o.y, i.top - d), t.w = Math.min(o.x + o.w, i.right - u) - t.x, t.h = Math.min(o.y + o.h, i.bottom - d) - t.y);
			let n = r.backgroundAttachment.includes("fixed") ? {
				x: -u,
				y: -d,
				w: innerWidth,
				h: innerHeight
			} : o;
			e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.clip(), ue(e, r, n, t, s), e.restore();
		}
		let g = parseFloat(r.borderTopWidth) || 0;
		if (g > 0 && r.borderTopStyle !== "none" && S(r.borderTopColor) && (e.beginPath(), e.roundRect(o.x + g / 2, o.y + g / 2, o.w - g, o.h - g, Math.max(0, p - g / 2)), e.lineWidth = g, e.strokeStyle = r.borderTopColor, e.setLineDash(r.borderTopStyle === "dashed" ? [4, 3] : []), e.stroke(), e.setLineDash([])), n instanceof SVGSVGElement) {
			N(e, n, r.color, o, s, c);
			return;
		}
		if (n instanceof HTMLCanvasElement) {
			n.width && n.height && ne(n) && e.drawImage(n, o.x, o.y, o.w, o.h);
			return;
		}
		if (n instanceof HTMLImageElement) {
			let t = n.currentSrc || n.src;
			if (!t) return;
			let i = n.complete && n.naturalWidth && ne(n, t) ? n : A(t);
			O(i, s) && ne(i, t) && ie(e, i, i.naturalWidth, i.naturalHeight, o, p, r);
			return;
		}
		if (n instanceof HTMLVideoElement) {
			n.readyState >= 2 && n.videoWidth && ne(n, n.currentSrc) && ie(e, n, n.videoWidth, n.videoHeight, o, p, r);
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
function L(e, t, n, r, i) {
	ve(e, t, {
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
function ye(e, t, { omega: n, zeta: r }, i) {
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
var be = {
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
}, R = {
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
}, z = {
	...be,
	reach: .7,
	spread: .7,
	riseSpeed: 24,
	coverUntil: .5
}, xe = {
	hold: .05,
	riseSpeed: 90,
	fadeSpeed: 11,
	spreadSpeed: 10
}, Se = {
	...be,
	stack: 3.5,
	hold: .5
};
({ ...z }), Se.stack, Se.hold;
var Ce = {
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
}, we = {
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
}, Te = {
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
}, Ee = {
	on: !0,
	reach: 1.2,
	reachMin: 2,
	reachMax: 6,
	light: .07,
	lightFade: 1
};
function De(e) {
	return Ee.on ? Math.min(Math.max(Ee.reach * e, Ee.reachMin), Math.max(Ee.reachMin, Ee.reachMax)) : 0;
}
var Oe = {
	wait: .117,
	lead: .05,
	stagger: .02,
	from: .5,
	seed: .35,
	grown: .55,
	grownStep: .05,
	overshoot: .06,
	softness: .26
}, ke = /* @__PURE__ */ new WeakSet(), Ae = "[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}";
function je(e, t, n = .55) {
	return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * n / t + 1)) : 0;
}
var Me = (e, t, n) => e + (t - e) * n, B = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), Ne = (e, t, n) => {
	let r = B((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, Pe = (e, t, n) => [
	Me(e[0], t[0], n),
	Me(e[1], t[1], n),
	Me(e[2], t[2], n)
], Fe = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, Ie = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function Le(e) {
	for (let t = e; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (Ie(e)) return e;
	}
	return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
var Re = [
	"uDrops[0]",
	"uDrops[1]",
	"uDrops[2]",
	"uDrops[3]"
], ze = "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }\n", V = "#version 300 es\nprecision highp float;\nuniform vec2 uSize, uCenter, uHalf, uLightDir;\nuniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;\n// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom\n// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each\n// (as uRadius and uFieldRadius, which all four equal on every other glass).\nuniform vec4 uCorners, uFieldCorners;\nuniform vec3 uDrop;\n// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.\nuniform vec4 uDrops[4];\nuniform float uDropCount;\nuniform vec4 uBlob;\nuniform vec2 uBlobShape, uBlobNeck, uBlobFade;\nuniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;\nuniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;\nuniform float uLightMix, uEdgeClear;\nuniform vec3 uSurface, uColor, uBorder;\nuniform float uBorderWidth, uBorderAlpha;\n// An outline (GlassLens.outline): its colour and opacity, and its width.\nuniform vec4 uOutline;\nuniform float uOutlineWidth;\nuniform sampler2D uBack, uFront;\nuniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;\nuniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;\nuniform vec2 uRadial;\nuniform vec4 uBezel;\nuniform float uBezelShine;\nuniform vec4 uGlow;\nuniform vec2 uGlowHalo;\nuniform float uGlowBlob;\nuniform vec4 uLight;\nuniform vec4 uBlobMat;\nuniform vec4 uBlobLine;\nuniform vec4 uBlobLook;\n// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the\n// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw\n// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each\n// way, and 1 / (that x the picture's size), to find a pixel in it.\nuniform sampler2D uFrostPic;\nuniform vec4 uFrostPass;\n// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its\n// mip levels are read that many lower.\nuniform float uBackSkip;\nuniform float uCssPx;\nuniform sampler2D uAround;\nuniform vec4 uAroundBox;\nuniform float uAroundScale, uReach;\nuniform vec4 uMirror, uSeen;\nuniform vec2 uBounce;\nuniform float uFall, uSoft;\nuniform vec2 uUnder;\n// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre\n// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as\n// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint\n// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine\n// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),\n// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as\n// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,\n// uNearGlow and uNearLight (as uGlow and uLight).\n// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =\n// the bridge between them has some body: the light of a press on either fills both).\nuniform float uNearCount;\nuniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];\nuniform vec2 uNearPair[4];\n// How far the light of a press runs into the glass it reaches before it has faded (× its half height).\nuniform float uNearFade;\nout vec4 outColor;\n\n// design units -> texture uv (textures are uploaded flipped: top row at v = 1)\nvec2 toUv(vec2 d) {\n  vec2 q = d * uUnit;\n  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));\n}\nvec3 backdrop(vec2 st, float lod) {\n  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and\n// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.\nvec3 around(vec2 d, float spread) {\n  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));\n  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),\n// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a\n// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.\nvec3 frosted(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;\n    total += w;\n  }\n  return sum / total;\n}\n// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.\nvec3 bent(vec2 p, vec2 bend, float split, float lod) {\n  return vec3(\n    backdrop(toUv(p + bend * (1.0 + split)), lod).r,\n    backdrop(toUv(p + bend), lod).g,\n    backdrop(toUv(p + bend * (1.0 - split)), lod).b);\n}\nfloat roundRect(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n// The body: a rounded box with a radius of its own in each corner. (The four distances agree\n// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)\nfloat bodyRect(vec2 p, vec4 r) {\n  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));\n}\nfloat melt(float a, float b, float k) {\n  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);\n  return mix(a, b, h) - k * h * (1.0 - h);\n}\n// The glass shape: a pill body, smoothly unioned with a separating droplet.\nfloat bodyShape(vec2 p) {\n  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);\n  if (uDrop.y > 0.0) {\n    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;\n    float k = max(uDrop.z, 1e-3);\n    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);\n    body = mix(d, body, h) - k * h * (1.0 - h);\n  }\n  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uDropCount) break;\n    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));\n  }\n  return body;\n}\n// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).\nfloat blobSoft(vec2 p) {\n  float k = uBlobShape.y;\n  if (uBlobNeck.y > 0.0) {\n    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;\n    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.\n    k *= exp(0.2 - sqrt(n * n + 0.04));\n  }\n  // On a small body the bridge belongs to the side that faces the second box: towards the far\n  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.\n  if (uBlobFade.x > 0.0) {\n    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));\n    k *= mix(1.0, back, uBlobFade.x);\n  }\n  return max(k, 1e-3);\n}\n// The glass's own shape: the body, its droplet and its blob.\nfloat selfShape(vec2 p) {\n  float s = bodyShape(p);\n  if (uBlobShape.y <= 0.0) return s;\n  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));\n}\n// A glass this one melts into (COHESION): a rounded box.\nfloat nearBox(int i, vec2 p) {\n  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);\n}\n// The shape: its own, melted into every glass within reach.\nfloat shape(vec2 p) {\n  float s = selfShape(p);\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));\n  }\n  return s;\n}\n// What casts the drop shadow: the body alone once a blob has a glass of its own.\nfloat caster(vec2 p) {\n  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);\n}\n// The body with corners at least as round as the bend is deep (see uBand in main).\nfloat field(vec2 p) {\n  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);\n  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));\n  }\n  return f;\n}\n// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).\nfloat dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }\nvec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }\nfloat height(vec2 p, float bevel) {\n  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);\n  return sqrt(1.0 - (1.0 - t) * (1.0 - t));\n}\n// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the\n// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.\nfloat radialRatio(float d) {\n  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);\n}\n// d = shape(q): the caller has it already.\nvec2 radialBend(vec2 q, float d) {\n  vec2 c = q - vec2(uBodyX, 0.0);\n  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);\n  return -c / max(length(c), 1e-4) * k * uRadial;\n}\n// Frost after the bend: every tap is bent on its own, and taps outside the glass are left\n// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.\nvec3 frostedRadial(vec2 q, float dq, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    vec2 t = q + r * vec2(cos(a), sin(a));\n    // One shape per tap: it masks the tap and bends it.\n    float dt = shape(t);\n    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);\n    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;\n    total += w;\n  }\n  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);\n}\n// How much of the frost this deep in the glass is read from the picture (0 = worked out here).\n// Within four of the picture's texels of the rim it is worked out in full: it changes too fast\n// there for a smaller picture. The picture fades in over the inner half of that band.\nfloat frostDeep(float d) {\n  if (uFrostPass.x < 1.5) return 0.0;\n  float band = 4.0 * uFrostPass.y * uDevicePx;\n  return 1.0 - smoothstep(-band, -0.5 * band, d);\n}\nvec3 frostPicture() {\n  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;\n}\n\nvoid main() {\n  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little\n  // past the rim, so that a pixel on the rim finds its neighbours in the picture.\n  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;\n  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;\n  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;\n  vec2 px = vec2(fc.x, uSize.y - fc.y);\n  vec2 local = px / uUnit - uCenter;\n  float dist = shape(local);\n\n  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line\n  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What\n  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none\n  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out\n  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.\n  float side = -1.0;\n  float share = 1.0;\n  float mine = dist;\n  float nearTotal = 1.0;\n  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float scale = 1.0;\n  float bevel = uBevel;\n  float refract = uRefract;\n  float blurShift = uBlurShift;\n  float shadowAmount = uShadow;\n  float shadowSoft = uShadowSoft;\n  float shadowOffset = uShadowOffset;\n  float ny = local.y / uHalf.y;\n  float nx = (local.x - uBodyX) / uHalf.x;\n  float ly = local.y;\n  vec2 lightDir = uLightDir;\n  vec3 lineColor = uBorder;\n  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;\n  float lineWidth = uBorderWidth;\n  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);\n  float glowNear = 0.0;\n  float lightNear = 0.0;\n  float ownLight = 1.0;\n  if (uNearCount > 0.0) {\n    mine = selfShape(local);\n    float nearest = 1e9;\n    float sumScale = 1.0;\n    float sumBevel = uBevel;\n    float sumRefract = uRefract;\n    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);\n    vec3 sumPlace = vec3(ny, nx, ly);\n    vec2 sumDir = uLightDir;\n    vec3 sumLine = uBorder * lineAlpha;\n    float sumAlpha = lineAlpha;\n    float sumWidth = uBorderWidth * lineAlpha;\n    vec3 sumMirror = mirrorShape;\n    float apartAll = 0.0;\n    float glowJoined = 0.0;\n    float lightJoined = 0.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float d = nearBox(i, local);\n      nearD[i] = d;\n      nearest = min(nearest, d);\n      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.\n      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);\n      nearT[i] = t;\n      float r = t / max(1.0 - t, 1e-4);\n      nearTotal += r;\n      vec4 n = uNear[i];\n      sumScale += r * uNearShade[i].w;\n      sumBevel += r * uNearShape[i].w;\n      sumRefract += r * uNearLook[i].x;\n      sumShadow += r * uNearShade[i].xyz;\n      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);\n      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));\n      float a = uNearLine[i].w;\n      sumLine += r * a * uNearLine[i].rgb;\n      sumAlpha += r * a;\n      sumWidth += r * a * uNearLook[i].z;\n      sumMirror += r * uNearMirror[i].xyz;\n      // The light of a press on either glass: shared like the rest while they are apart, and all of\n      // it everywhere once they are joined, so it runs on through the whole body.\n      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.\n      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));\n      float apart = r * (1.0 - join);\n      apartAll += apart;\n      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);\n      float glow = uNearGlow[i].w * exp(-dot(gd, gd));\n      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);\n      glowNear += apart * glow;\n      lightNear += apart * light;\n      glowJoined += join * glow;\n      lightJoined += join * light;\n    }\n    side = mine - nearest;\n    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);\n    // Lengths built into the look (in design units) follow the shared design unit.\n    scale = sumScale / nearTotal;\n    bevel = sumBevel / nearTotal;\n    refract = sumRefract / nearTotal;\n    blurShift = uBlurShift + log2(max(scale, 1e-3));\n    shadowAmount = sumShadow.x / nearTotal;\n    shadowSoft = sumShadow.y / nearTotal;\n    shadowOffset = sumShadow.z / nearTotal;\n    ny = sumPlace.x / nearTotal;\n    nx = sumPlace.y / nearTotal;\n    ly = sumPlace.z / nearTotal;\n    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);\n    lineAlpha = sumAlpha / nearTotal;\n    if (sumAlpha > 1e-4) {\n      lineColor = sumLine / sumAlpha;\n      lineWidth = sumWidth / sumAlpha;\n    }\n    mirrorShape = sumMirror / nearTotal;\n    glowNear = glowNear / nearTotal + glowJoined;\n    lightNear = lightNear / nearTotal + lightJoined;\n    ownLight = 1.0 - apartAll / nearTotal;\n  }\n\n  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.\n  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;\n  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)\n  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);\n  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));\n  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));\n  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));\n  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));\n\n  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for\n  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).\n  float glowAt = 0.0;\n  if (uGlow.w > 0.0) {\n    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);\n    glowAt = uGlow.w * exp(-dot(gd, gd));\n    if (uGlowHalo.x > 0.5) {\n      // Past that edge it brightens the page the same way: the page's own colour at its\n      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).\n      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);\n      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);\n      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);\n      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);\n      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));\n    }\n  }\n\n  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas\n  // stops here, before the bevel, the bend and the light are worked out.\n  float aa = max(fwidth(dist), 1e-4);\n  float mask = 1.0 - smoothstep(-aa, aa, dist);\n  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the\n  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the\n  // one beneath draws its glass a little past the line, and the one above fades in over it, so\n  // what little the two pictures differ by (each blurs its own picture of the page) does not show\n  // as a line. cover: how much of the glass this canvas draws here.\n  float cover = 1.0;\n  if (uNearCount > 0.0) {\n    outsideCol *= share;\n    float fade = 4.0 * uCssPx;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float s = mine - nearD[i];\n      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);\n      else cover *= smoothstep(fade, -fade, s);\n    }\n    if (cover <= 0.0 && !pre) {\n      outColor = outsideCol * (1.0 - mask);\n      return;\n    }\n  }\n  if (mask <= 0.0 && !pre) {\n    outColor = outsideCol;\n    return;\n  }\n\n  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner\n  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.\n  float lit = 1.0;\n  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));\n  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.\n  float own = (1.0 - lit) * uBlobLine.z;\n  float frostCover = mix(uFrost, uBlobMat.x, own);\n  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);\n  float bendCurve = mix(uBendCurve, uBlobMat.z, own);\n  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);\n\n  // Surface normal from the bevel height field.\n  float e = 1.25 * scale;\n  float h = height(local, bevel);\n  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;\n  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));\n  float depth = clamp(1.0 - h, 0.0, 1.0);\n  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);\n  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n\n  vec3 glass;\n  if (uTextured > 0.5 && uBezel.x > 0.0) {\n    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge\n    // (design units), the zoom, and how far apart the colours are read along the pull.\n    // The way in from the rim turns smoothly round each corner: that of a shape whose corners\n    // are at least as round as the bevel is wide (the field; see uFieldRadius).\n    float fd = field(local);\n    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n    float x = clamp(-dist / uBezel.x, 0.0, 1.0);\n    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));\n    vec2 middle = uCenter + vec2(uBodyX, 0.0);\n    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;\n    vec2 spread = way * pull * uBezel.w;\n    // (Read apart by under a fifth of a device px, the colours are one reading.)\n    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted: each colour gathers its own patch, where the weight of its readings lies.\n      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) {\n        vec3 here = split\n          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)\n          : frosted(base, frostBlur);\n        frost = mix(here, frost, deep);\n      }\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = frost;\n    } else if (split) {\n      // Seven readings along the bend: red weighted to the far end, blue to the near, green\n      // between, each as soft as the readings are apart, so the colours run into each other.\n      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);\n      vec3 a = backdrop(toUv(base + spread), wide);\n      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);\n      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);\n      vec3 d = backdrop(toUv(base), wide);\n      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);\n      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);\n      vec3 k = backdrop(toUv(base - spread), wide);\n      glass = vec3(\n        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,\n        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,\n        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);\n    } else {\n      glass = backdrop(toUv(base), 0.0);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {\n    // Radial bend, then frost: the old SVG card's rim.\n    float ratio = radialRatio(dist);\n    float sharpLod = max(uBlurShift, 0.0);\n    if (uFrostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5) {\n    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.\n    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The\n    // bend then follows a shape whose corners are at least that round: on the real\n    // shape its direction would break along the diagonals. Mask and light keep the real shape.\n    float bendEdge = edge;\n    vec2 bendDir = dir;\n    if (uBand > 0.0) {\n      float fd = field(local);\n      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);\n    }\n    vec2 magnified = local / (uMag * h + 1.0);\n    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);\n    float split = uDisp * 0.35 * (1.0 - own);\n    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);\n    vec2 at = uCenter + magnified;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the\n      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(at, bend, split, lod);\n    }\n    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.\n    float vivid = mix(uSaturation, uBlobLook.w, own);\n    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);\n  } else {\n    // Tinted glass: its own colour in the middle, thinning towards the rim.\n    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);\n  }\n\n  // (The frost's own pass ends here: where there is no frost, its picture is empty.)\n  if (pre) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  // Top reflection.\n  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;\n  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);\n  glass *= topDim;\n  vec3 seenThrough = glass;\n\n  // Frosted resting state: a still lens is the flat highlight colour.\n  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));\n  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the\n  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot\n  // draw what lies behind: that one keeps its own look, and the clear side meets it there.\n  float mirrorShare = 1.0;\n  if (uNearCount > 0.0) {\n    vec3 sumLook = glass;\n    float sumW = 1.0;\n    float sumMirrors = 1.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      bool clearNear = uNearLook[i].y > 0.5;\n      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));\n      float w = t / max(1.0 - t, 1e-4);\n      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;\n      sumLook += w * look;\n      sumW += w;\n      sumMirrors += w * uNearMirror[i].w;\n    }\n    glass = sumLook / sumW;\n    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades\n    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across\n    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.\n    mirrorShare = sumMirrors / sumW;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);\n    }\n  }\n\n  // Inner shading: just inside the rim, a wide band on the left, a deep ring.\n  float up = clamp(-dir.y, 0.0, 1.0);\n  float right = clamp(dir.x, 0.0, 1.0);\n  float left = clamp(-dir.x, 0.0, 1.0);\n  float down = clamp(dir.y, 0.0, 1.0);\n  float inner = uInner * lit;\n  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);\n  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);\n  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);\n  glass *= dim(1.0 - deepBand * left * inner * 2.0);\n  float hx = (dist + bevel * 0.45) / (bevel * 0.26);\n  float ring = exp(-hx * hx);\n  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);\n\n  // Rim light + fresnel; leans a little towards the cursor when there is one.\n  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);\n  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;\n  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));\n  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));\n  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;\n  float lightCos = dot(dir, lightDir);\n  float facing = clamp(lightCos, 0.0, 1.0);\n  float away = clamp(-lightCos, 0.0, 1.0);\n  float aimed = facing * facing * 0.9 + away * away * 0.55;\n  float lean = uLightMix * 0.4;\n  float rimDir = mix(studio, aimed, lean);\n  float front = mix(right, facing, lean);\n  float back = mix(left, away, lean);\n  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far\n  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the\n  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest\n  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,\n  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the\n  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.\n  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the\n  // look goes out (no further than the glass's shorter half): the mirror shows what differs from\n  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs\n  // from the page's surface by more than a neighbour's colour can reach in through those soft\n  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.\n  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);\n  float look = mirrorShape.y * (1.0 - into);\n  vec2 rimAt = uCenter + local - dir * dist;\n  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;\n  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;\n  float inside = min(uHalf.x, uHalf.y);\n  vec3 seen = vec3(0.0);\n  vec3 under = mirrors ? vec3(0.0) : uSurface;\n  for (int i = 0; i < 3; i++) {\n    float ahead = look * (0.4 + 0.3 * float(i));\n    vec2 at = rimAt + dir * ahead;\n    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];\n    if (mirrors) {\n      vec2 below = rimAt - dir * min(ahead, inside);\n      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];\n    }\n  }\n  vec3 lies = abs(under - uSurface);\n  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));\n  // The light is white where it lands; the far side and the bottom are lit by what bounces back\n  // from the surroundings, and take their colour (white from anything dark or grey).\n  float seenMax = max(max(seen.r, seen.g), seen.b);\n  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);\n  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);\n  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);\n  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;\n\n  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or\n  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker\n  // one dims it a little. What lies under the glass itself shows through it and is mirrored\n  // nowhere: the tint covers the glass to its edge.\n  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)\n  // much: how far what is seen differs from what is under; hue: that difference at full strength.\n  vec3 differs = (seen - under) * uSeen.w;\n  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));\n  vec3 hue = differs / max(much, 1e-4);\n  much = min(much, 1.0);\n  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.\n  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);\n  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;\n  // What it lacks of the colour under the glass is taken out of the glass; then the glass is\n  // lifted towards the neighbour's colour: dark glass mirrors it on any page.\n  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;\n  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;\n\n  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass\n  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),\n  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).\n  // Melted, the light of a press on a neighbour runs on into this side of the bridge.\n  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);\n  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;\n  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;\n\n  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling\n  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)\n  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n  if (uNearCount > 0.0) white = white * ownLight + lightNear;\n  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));\n\n  // Caustic: warm light gathering inside the bottom edge.\n  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;\n\n  // Bordered body (outline buttons): a flat line just inside the edge.\n  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);\n  // An outline on the very edge, over that line: what is left of the line shows just inside it.\n  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);\n  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge\n  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the\n  // top, its echo the right side and the bottom; it fades out over the corners between and is a\n  // little wider on the two it faces.\n  if (uBezelShine > 0.0) {\n    float toLight = abs(dir.x + dir.y);\n    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));\n    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));\n  }\n  // ...and the line of a blob with its own glass, in its own shade.\n  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);\n  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);\n  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.\n  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);\n  outColor = fg + col * (1.0 - fg.a);\n}\n";
function Be() {
	let e = document.createElement("canvas"), t = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1
	});
	if (!t) return null;
	let n = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, r = n(t.VERTEX_SHADER, ze), i = n(t.FRAGMENT_SHADER, V), a = t.createProgram();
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
		if (!n || e.blob?.material || B(n.blurMix ?? 1) < 1) return 0;
		let r = Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t;
		return r > 0 ? B(Math.floor(Math.log2(r * .8) - .5), 0, v.most) : 0;
	}, b = /* @__PURE__ */ new Map(), x = s();
	if (!x.ctx) return null;
	let ee = [], S = /* @__PURE__ */ new Map(), C = .5, w = !1, T = !1, te = {
		back: l(!0),
		front: l(!1)
	};
	t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, te.front), t.activeTexture(t.TEXTURE0), t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !0), t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), t.uniform1i(t.getUniformLocation(a, "uBack"), 0), t.uniform1i(t.getUniformLocation(a, "uFront"), 1), t.uniform1i(t.getUniformLocation(a, "uAround"), 2);
	let E = {
		area: 15e4,
		sigma: 5,
		texel: 2.5,
		most: 3
	};
	t.uniform1i(t.getUniformLocation(a, "uFrostPic"), 3);
	let ne = t.getUniformLocation(a, "uFrostPass"), D = 0, O = {
		tex: null,
		fbo: null,
		w: 0,
		h: 0,
		broken: !1
	}, re = (e, n) => {
		if (O.broken) return !1;
		if (O.tex && O.w >= e && O.h >= n) return !0;
		let r = Math.max(O.w, e), i = Math.max(O.h, n);
		return O.tex && t.deleteTexture(O.tex), O.tex = t.createTexture(), t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, O.tex), c(!1), t.texStorage2D(t.TEXTURE_2D, 1, t.RGBA8, r, i), O.fbo ??= t.createFramebuffer(), t.bindFramebuffer(t.FRAMEBUFFER, O.fbo), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, O.tex, 0), O.broken = t.checkFramebufferStatus(t.FRAMEBUFFER) !== t.FRAMEBUFFER_COMPLETE, t.bindFramebuffer(t.FRAMEBUFFER, null), O.w = r, O.h = i, !O.broken;
	}, k = /* @__PURE__ */ new Map(), A = (e) => (k.has(e) || k.set(e, t.getUniformLocation(a, e)), k.get(e) ?? null), ie = [], j = [], M = [], N = (e, t, n, r, i) => {
		j.push(e), M.push(n === void 0 ? 1 : r === void 0 ? 2 : i === void 0 ? 3 : 4), ie.push(t, n ?? 0, r ?? 0, i ?? 0);
	}, ae = /* @__PURE__ */ new Map(), P = () => {
		for (let e = 0; e < j.length; e++) {
			let n = e * 4, r = ie[n], i = ie[n + 1], a = ie[n + 2], o = ie[n + 3], s = ae.get(j[e]);
			if (s && s[0] === r && s[1] === i && s[2] === a && s[3] === o) continue;
			s ? [s[0], s[1], s[2], s[3]] = [
				r,
				i,
				a,
				o
			] : ae.set(j[e], s = [
				r,
				i,
				a,
				o
			]);
			let c = A(j[e]);
			M[e] === 1 ? t.uniform1f(c, r) : M[e] === 2 ? t.uniform2f(c, r, i) : M[e] === 3 ? t.uniform3f(c, r, i, a) : t.uniform4f(c, r, i, a, o);
		}
	}, oe = /* @__PURE__ */ new WeakMap(), se = /* @__PURE__ */ new Set(), F = window.matchMedia("(prefers-reduced-motion: reduce)"), ce = !1, le = document.createElement("canvas");
	le.width = le.height = 1;
	let ue = le.getContext("2d", { willReadFrequently: !0 }), de = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, fe = /* @__PURE__ */ new Map(), pe = (e) => {
		if (!ue) return [
			1,
			1,
			1,
			1
		];
		let t = de.test(e) && !/currentcolor/i.test(e), n = t ? fe.get(e) : void 0;
		if (n) return [
			n[0],
			n[1],
			n[2],
			n[3]
		];
		let r = document.createElement("span");
		r.style.color = e, document.body.appendChild(r);
		let i = getComputedStyle(r).color;
		r.remove(), ue.clearRect(0, 0, 1, 1), ue.fillStyle = i, ue.fillRect(0, 0, 1, 1);
		let [a, o, s, c] = ue.getImageData(0, 0, 1, 1).data;
		return t && (fe.size > 400 && fe.clear(), fe.set(e, [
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
	}, me = {
		x: 0,
		y: 0,
		active: !1,
		moved: !1,
		mix: 0
	}, I = {
		x: 0,
		y: 0,
		over: null,
		id: -1
	}, he = /* @__PURE__ */ new Map(), ge = !1, _e = (e) => e.canvas.parentElement, ve = (e) => !!e.blob && Math.abs(I.x - (e.sx - e.bodyX + e.blob.x)) <= e.blob.hx && Math.abs(I.y - (e.sy + e.blob.y)) <= e.blob.hy, L = (e, t) => {
		if ((Math.abs(I.x - t.sx) > t.hx || Math.abs(I.y - t.sy) > t.hy) && !ve(t)) return !1;
		if (t.free) return !0;
		let n = _e(e);
		return !!n && I.over instanceof Node && n.contains(I.over) && !n.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]");
	}, Se = (e) => {
		let t = _e(e);
		for (let [n, r] of he) {
			let i = _e(n);
			if (n !== e && !r.free && n.visible && t && i && i !== t && t.contains(i) && L(n, r)) return !1;
		}
		return !0;
	}, we = (e, t, n) => {
		let r = he.get(e);
		if (!r) return !1;
		let i = r.press || r.key, a = Ce.on && i ? Ce.press : 0;
		if (n) {
			let e = r.glow.x !== a;
			return r.glow.x = a, r.glow.v = 0, e;
		}
		return ye(r.glow, a, i ? {
			omega: 2 * Math.PI / Math.max(Ce.rise, .01),
			zeta: B(1 - Ce.riseBounce, .05, 1)
		} : {
			omega: 2 * Math.PI / Math.max(Ce.fade, .01),
			zeta: 1
		}, t);
	}, Oe = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Ae = /* @__PURE__ */ new Map(), Pe = (e, t = !1) => {
		if (t) return {
			...Pe(e),
			...xe
		};
		if (e <= 0) return be;
		if (e >= 1) return z;
		let n = { ...be };
		for (let t of Object.keys(n)) n[t] = Me(be[t], z[t], e);
		return n;
	}, Fe = (e, t, n, r, i, a = !1, o = !1) => {
		let s = _e(e);
		if (!s) return null;
		let c = Ae.get(e);
		c || Ae.set(e, c = {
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
		c.glow.x < .08 && (c.spread.x = c.spread.v = 0), c.x = t === void 0 ? 0 : B(t - (l.left + l.width / 2), -l.width / 2, l.width / 2), c.y = n === void 0 ? 0 : B(n - (l.top + l.height / 2), -l.height / 2, l.height / 2), c.choice = !!r, c.halo = a, c.brief = o, c.height = (r ?? i ?? s).offsetHeight, c.small = r ? 0 : 1 - Ne(2, 2.4, (i ?? s).offsetWidth / Math.max(c.height, 1));
		let u = Pe(c.small, c.brief);
		return c.level = Math.min(Math.max(c.glow.x, 0) + (r ? u.select : 1), u.stack), c.hold = u.hold, vt(), c;
	}, Ie = (e, t, n) => {
		let r = Ae.get(e);
		if (!r) return !1;
		if (n) {
			let e = r.glow.x !== 0;
			return r.glow.x = r.glow.v = r.spread.x = r.spread.v = r.hold = 0, e;
		}
		let i = r.by !== -1 || r.key || r.hold > 0, a = r.hold > 0;
		r.hold = Math.max(0, r.hold - t);
		let o = Pe(r.small, r.brief), s = ye(r.glow, i ? r.level : 0, {
			omega: i ? o.riseSpeed : o.fadeSpeed,
			zeta: 1
		}, t), c = ye(r.spread, i || r.glow.x > .004 ? 1 : 0, {
			omega: o.spreadSpeed,
			zeta: 1
		}, t);
		return a || s || c && r.glow.x > .004;
	}, Le = (e) => {
		let t = Ae.get(e);
		if (!t || t.glow.x <= .004) return;
		let n = Pe(t.small, t.brief), r = Math.max(.5, e.grow ?? 1), i = B(t.spread.x), a = t.choice ? n.selectReach + n.selectSpread * i : n.reach + n.spread * i;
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
	}, Be = /* @__PURE__ */ new Map(), H = (e) => {
		let t = Be.get(e);
		return t || Be.set(e, t = {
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
	}, He = (e, t) => {
		let n = e.getBoundingClientRect();
		return {
			x: n.left + n.width / 2 - t.x.x,
			y: n.top + n.height / 2 - t.y.x
		};
	}, Ue = (e, t) => {
		t.by = null, e.held = !1;
	}, U = (e, t, n) => {
		let r = Be.get(e);
		if (!r && e.grow === void 0) return !1;
		let i = _e(e);
		if (!i) return !1;
		let a = r ?? H(e);
		a.by && (e.pull !== !0 || !Te.on) && Ue(e, a);
		let o = 1, s = 1, c = !1;
		if (n) a.x.x = a.x.v = a.y.x = a.y.v = a.driftX = a.driftY = 0;
		else if (a.by || a.x.x !== 0 || a.y.x !== 0 || a.x.v !== 0 || a.y.v !== 0 || a.driftX !== 0 || a.driftY !== 0) {
			let e = Math.max(i.offsetWidth, 1), n = Math.max(i.offsetHeight, 1), r = Math.max(e, n), l = r <= Te.smallUntil, u = 0, d = 0, f = a.by;
			if (f) {
				let o = He(i, a), s = l ? f.nowX - f.x - (o.x - f.cx) : f.nowX - B(f.nowX, o.x - e / 2, o.x + e / 2), c = l ? f.nowY - f.y - (o.y - f.cy) : f.nowY - B(f.nowY, o.y - n / 2, o.y + n / 2), p = l ? Te.smallReach + Te.smallReachPerPx * r : Math.min(Te.reachMax, Te.reach + Te.reachPerPx * r);
				u = je(s, p, Te.resistance), d = je(c, p, Te.resistance), t > 0 && (a.driftX += ((o.x - f.lastX) / t - a.driftX) * Math.min(1, t * Te.driftIn), a.driftY += ((o.y - f.lastY) / t - a.driftY) * Math.min(1, t * Te.driftIn)), f.lastX = o.x, f.lastY = o.y;
			} else a.driftX = Math.abs(a.driftX) < 1 ? 0 : a.driftX * Math.exp(-t * Te.driftOut), a.driftY = Math.abs(a.driftY) < 1 ? 0 : a.driftY * Math.exp(-t * Te.driftOut);
			let p = f ? {
				omega: 2 * Math.PI / (Te.follow + Te.followPerPx * f.size),
				zeta: 1
			} : {
				omega: 2 * Math.PI / Te.release,
				zeta: 1 - Te.releaseBounce
			}, m = ye(a.x, u, p, t), h = ye(a.y, d, p, t), g = l ? Te.smallStretchMax : Te.stretchMax, _ = (e, t, n) => Math.min(g, Te.stretch * Math.abs(e.x) / t + Te.stretchPerSpeed * Math.abs(e.v) + Te.stretchPerDrift * Math.abs(n)), v = _(a.x, e, a.driftX), y = _(a.y, n, a.driftY);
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
	}, We = (e) => {
		let t = me.x - e.screenX, n = me.y - e.screenY, r = Math.hypot(t, n), i = e.cursorLight ? me.mix : 0;
		return {
			aim: i > 0 && r > .5 ? Math.round(360 / Math.PI * Math.atan2(n, t)) * Math.PI / 360 : -Math.PI / 2,
			mix: i
		};
	}, Ge = (e, t) => {
		let n = Ce.on && t.pointerLight !== !1 ? B(e.glow.x) : 0;
		if (n <= 0) return null;
		let r = .2126 * t.surface[0] + .7152 * t.surface[1] + .0722 * t.surface[2], i = e.onBlob && e.blob ? Math.max(e.blob.hx, e.blob.hy) : Math.max(t.hx, t.hy), a = B(Ce.size * 2 * i, Ce.sizeMin, Math.max(Ce.sizeMin, Ce.sizeMax));
		return [
			e.x,
			e.y,
			a,
			n * B(Me(Ce.strengthDark, Ce.strength, Ne(.25, .6, r)))
		];
	}, Ke = Array.from({ length: 4 }, (e, t) => [
		"uNear",
		"uNearShape",
		"uNearTint",
		"uNearLine",
		"uNearLook",
		"uNearShade",
		"uNearMirror",
		"uNearGlow",
		"uNearLight"
	].map((e) => `${e}[${t}]`)), qe = Array.from({ length: 4 }, (e, t) => `uNearPair[${t}]`), Je = Ke[0].length * 4 + 2, Ye = (e) => e.refraction ? e.strength * Math.max(0, e.tune?.mirror ?? 1) * B((1 - e.refraction.frost) / .4) : 0, Xe = (e) => {
		let t = e.reflection ? B(e.reflection.height * R.reach, R.reachMin, Math.max(R.reachMin, R.reachMax)) : 0;
		return {
			deep: Math.max(.01, R.depth) * Math.max(1, Math.min(e.hx, e.hy, t || Infinity)),
			reach: Ye(e) > 0 && e.reflection ? t : 0,
			soft: Math.max(0, R.soft) * t
		};
	}, Ze = /* @__PURE__ */ new Map(), Qe = /* @__PURE__ */ new Set(), $e = !1, et = (e, t) => {
		let n = _e(e);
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
	}, tt = (e, t, n, r, i) => {
		let a = 1 / e.du, o = t.m, s = o.refraction, c = o.border ? Math.max(0, o.borderWidth ?? 1) : 0, l = o.border ?? o.color;
		i.push((t.x - e.sx) * a, (t.y - e.sy) * a, t.hx * a, t.hy * a), i.push(t.r * a, t.fr * a, Math.max(n * a, .001), Math.max(o.bevel, 2) * t.du * a), i.push(o.color[0], o.color[1], o.color[2], s ? B(s.frost) : 0), i.push(l[0], l[1], l[2], c > 0 ? B(o.borderAlpha ?? 1) : 0), i.push((s?.refract ?? 0) * t.du * a, +!!s, c * t.g * a, We(o).aim), i.push(o.shadow * o.strength, o.shadowSoftness * t.du * a, o.shadowOffset * t.du * a, t.du * a);
		let u = Xe(o), d = Ye(e.m);
		i.push(u.deep * t.g * a, u.reach * t.g * a, u.soft * t.g * a, d > 0 ? Ye(o) / d : 0);
		let f = o.glow ?? Le(t.v);
		f ? i.push((t.sx + f.x * t.g - e.sx) * a, (t.sy + f.y * t.g - e.sy) * a, f.r * t.g * a, Math.max(0, f.amount)) : i.push(0, 0, 1, 0);
		let p = he.get(t.v), m = p ? Ge(p, o) : null;
		m ? i.push((t.sx + m[0] * t.g - e.sx) * a, (t.sy + m[1] * t.g - e.sy) * a, m[2] * t.g * a, m[3]) : i.push(0, 0, 1, 0), i.push(e.host.compareDocumentPosition(t.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, r);
	}, nt = (e) => {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of se) {
			if (r.button !== !0 || !r.visible) continue;
			n.add(r);
			let i = e.get(r);
			i === void 0 && e.set(r, i = r.lens(!1));
			let a = et(r, i);
			a && t.push(a);
		}
		Qe = n;
		let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
		for (let e of t) {
			let n = [];
			for (let r of t) {
				if (r === e || e.host.contains(r.host) || r.host.contains(e.host)) continue;
				let t = De(Math.min(e.rest, r.rest));
				if (t <= 0) continue;
				let i = Math.max(Math.abs(r.x - e.x) - e.hx - r.hx, Math.abs(r.y - e.y) - e.hy - r.hy), a = t * (1 - Ne(.5, 1, i / t));
				a > .05 && n.push({
					b: r,
					gap: i,
					k: a,
					join: (1 - Ne(t / 4, t / 2, i)) * B(Ee.light)
				});
			}
			n.sort((e, t) => e.gap - t.gap);
			let o = [], s = [];
			for (let { b: t, k: r, join: i } of n.slice(0, 4)) tt(e, t, r, i, o), s.push(t.host);
			let c = Ze.get(e.v);
			((c?.length ?? 0) !== o.length || o.some((e, t) => e !== c[t])) && r.add(e.v), o.length ? (Ze.set(e.v, o), a.add(e.v)) : Ze.delete(e.v);
			let l = e.v.near ?? [];
			(l.length !== s.length || s.some((e) => !l.includes(e))) && (e.v.near = s.length ? s : void 0, i.add(e.v));
		}
		for (let e of [...Ze.keys()]) a.has(e) || (Ze.delete(e), r.add(e));
		return {
			changed: r,
			regrouped: i
		};
	}, rt = {
		grain: 32,
		most: .85
	}, it = (e, t, n, r, i, a) => {
		let o = t.refraction;
		if (!o?.part || a || (o.blur ?? 0) > 0 || (o.radial ?? 0) > 0 || o.bezel && o.bezel.depth > 0 || o.magnify <= -1 || t.blob || t.droplet && t.droplet.r > 0 || t.droplets?.length || e.button === !0 && Ee.on && Ze.get(e)?.length) return null;
		let s = t.unit, c = o.magnify >= 0 ? 1 : 1 / (1 + o.magnify), l = Math.max(t.hx, s / 2) + 2, u = Math.max(t.hy, s / 2) + 2, d = Math.abs(o.refract) * (1 + .35 * Math.abs(o.dispersion)) * s, f = Math.max(o.blurCenter, o.blurEdge) + Math.log2(Math.max(s * n / 2.27, .001)), p = 2 ** (Math.ceil(Math.max(f, 0)) + 2) + 4, m = (e, t, r) => {
			let i = Math.max(0, Math.floor(B(e * n, 0, r) - p)), a = Math.min(r, Math.ceil(B(t * n, 0, r) + p)), o = Math.min(r, Math.ceil((a - i) / rt.grain) * rt.grain);
			return [Math.max(0, Math.min(i, r - o)), o];
		}, [h, g] = m(t.cx + Math.min(0, c * (t.bodyX - l)) - d, t.cx + Math.max(0, c * (t.bodyX + l)) + d, r), [_, v] = m(t.cy - c * u - d, t.cy + c * u + d, i);
		return g * v < rt.most * r * i ? {
			x: h,
			y: _,
			w: g,
			h: v
		} : null;
	}, at = (e, t) => !e || !!t && e.x <= t.x && e.y <= t.y && e.x + e.w >= t.x + t.w && e.y + e.h >= t.y + t.h, ot = {
		pad: 3,
		most: .85
	}, st = (e, t, n, r, i, a) => {
		if (i || a || e.blob || e.droplet && e.droplet.r > 0 || e.droplets?.length) return null;
		let o = e.unit, s = Math.max(e.hx / o, .5), c = Math.max(e.hy / o, .5), l = s, u = c, d = c;
		if (e.shadow * e.strength > 0) {
			let t = e.shadowSoftness, n = e.shadowOffset;
			if (!(t > 0) || !Number.isFinite(n)) return null;
			l = s + 1.5 * t, u = c + Math.max(0, t - n, 1.5 * t - 1.6 * n), d = c + Math.max(0, t + n, 1.5 * t + 1.6 * n);
		}
		let f = o * t, p = (e.cx + e.bodyX) / o, m = e.cy / o, h = Math.max(0, Math.floor((p - l) * f) - ot.pad), g = Math.min(n, Math.ceil((p + l) * f) + ot.pad), _ = Math.max(0, Math.floor((m - u) * f) - ot.pad), v = Math.min(r, Math.ceil((m + d) * f) + ot.pad);
		return g > h && v > _ && (g - h) * (v - _) < ot.most * n * r ? {
			x: h,
			y: _,
			w: g - h,
			h: v - _
		} : null;
	}, ct = (n, r, i, a) => {
		let o = a === void 0 ? n.lens(r) : a, s = oe.get(n);
		if (s || oe.set(n, s = {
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
		let m = o.unit, h = o.refraction, g = !0, v, T, k = !!h && h.paint.length > 1, A = y(o, l), ae = h?.part ? it(n, o, l, u, f, A) : null;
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
			let e = performance.now(), t = v.w === u && v.h === f && v.skip === A, r = at(v.held, ae);
			if (g = !i && t && r && e - v.at < 120, !g) {
				let n = A ? Math.max(2, Math.ceil(u / 2 ** A)) : u, i = A ? Math.max(2, Math.ceil(f / 2 ** A)) : f, a = _(n, i, k ? u : 0, k ? f : 0);
				a.back.ctx.setTransform(1, 0, 0, 1, 0, 0), a.back.ctx.clearRect(0, 0, n, i), A ? a.back.ctx.setTransform(n / o.width, 0, 0, i / o.height, 0, 0) : a.back.ctx.setTransform(l, 0, 0, l, 0, 0), k && a.front && (a.front.ctx.setTransform(1, 0, 0, 1, 0, 0), a.front.ctx.clearRect(0, 0, u, f), a.front.ctx.setTransform(l, 0, 0, l, 0, 0)), g = h.paint(a.back.ctx, (a.front ?? p).ctx) === !1 && t && r, g || (T = a, v.w = u, v.h = f, v.skip = A, v.at = e);
			}
		}
		ie.length = j.length = M.length = 0;
		let se = h ? B((1 - h.frost) / .4) : 0, F = o.strength * Math.max(0, o.tune?.mirror ?? 1) * se, ce = F > .001 ? o.reflection : void 0;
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
			let t = e, a = B(ce.height * R.reach, R.reachMin, Math.max(R.reachMin, R.reachMax)), s = Math.max(2, Math.ceil((o.width + 2 * a) * C)), c = Math.max(2, Math.ceil((o.height + 2 * a) * C)), l = performance.now();
			if ((r || ce.live && i || e.w !== s || e.h !== c || e.reach !== a) && (e.due = !0), e.due && e.w && w && !ce.live && l - e.at < 2e3) e.busy = !0;
			else if (e.due && e.w && l - e.at < 400) e.timer || (e.timer = window.setTimeout(() => {
				t.timer = 0, S.get(n) === t && (n.repaint = !0, vt());
			}, 400 - (l - e.at)));
			else if (e.due) {
				e.due = !1, (x.canvas.width !== s || x.canvas.height !== c) && (x.canvas.width = s, x.canvas.height = c);
				let t = x.ctx;
				t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, s, c), t.setTransform(C, 0, 0, C, a * C, a * C), ce.paint(t, a), le = e, e.w = s, e.h = c, e.at = l, e.left = o.left, e.top = o.top, e.reach = a, ee.push(e), g = !1;
			}
			N("uAroundBox", (e.left - o.left - e.reach) / m, (e.top - o.top - e.reach) / m, e.w / C / m, e.h / C / m), N("uAroundScale", C * m), N("uReach", a / m);
		} else N("uAroundBox", 0, 0, 1, 1), N("uAroundScale", 1), N("uReach", 0);
		N("uTextured", +!!h), N("uRefract", h?.refract ?? 0), N("uMag", h?.magnify ?? 0), N("uDisp", h?.dispersion ?? 0), N("uBlurCenter", h?.blurCenter ?? 0), N("uBlurEdge", h?.blurEdge ?? 0), N("uBlurShift", Math.log2(Math.max(m * l / 2.27, .001))), N("uFrost", h?.frost ?? 0), N("uBackSkip", A), N("uFrostBlur", Math.max(0, h?.blur ?? 0) / m), N("uFrostMix", B(h?.blurMix ?? 1));
		let ue = Math.max(0, h?.radial ?? 0);
		N("uRadial", ue * window.innerWidth / m, ue * window.innerHeight / m);
		let de = h?.bezel && h.bezel.depth > 0 ? h.bezel : void 0;
		N("uBezel", de ? de.depth / m : 0, de ? de.bend / m : 0, de ? B(de.zoom ?? 1, .25, 8) : 1, de ? Math.max(0, de.split ?? 0) : 0), N("uBezelShine", de ? B(de.shine ?? 0) : 0), N("uCssPx", 1 / m), N("uSize", u, f), N("uUnit", m * l), N("uDevicePx", 1 / (m * l)), N("uCenter", o.cx / m, o.cy / m), N("uHalf", Math.max(o.hx / m, .5), Math.max(o.hy / m, .5));
		let fe = Math.max(0, Math.min(o.radius, o.hx - .5, o.hy - .5) / m);
		N("uRadius", fe);
		let pe = h ? de ? de.depth / m : o.band ?? 0 : 0;
		N("uBand", pe);
		let me = (e) => Math.min(Math.max(e, pe), Math.max(0, (Math.min(o.hx, o.hy) - .5) / m));
		N("uFieldRadius", me(fe));
		let [ye, be, z, xe] = o.corners ? o.corners.map((e) => Math.max(0, Math.min(e, o.hx - .5, o.hy - .5) / m)) : [
			fe,
			fe,
			fe,
			fe
		];
		N("uCorners", ye, be, z, xe), N("uFieldCorners", me(ye), me(be), me(z), me(xe)), N("uBodyX", o.bodyX / m), N("uDrop", (o.droplet?.x ?? 0) / m, (o.droplet?.r ?? 0) / m, (o.droplet?.k ?? 0) / m);
		let we = o.droplets, Te = we ? Math.min(Re.length, we.length) : 0;
		N("uDropCount", Te);
		for (let e = 0; e < Te; e++) N(Re[e], we[e].x / m, we[e].y / m, we[e].r / m, we[e].k / m);
		let De = o.blob;
		N("uBlob", (De?.x ?? 0) / m, (De?.y ?? 0) / m, (De?.hx ?? 0) / m, (De?.hy ?? 0) / m), N("uBlobShape", (De?.r ?? 0) / m, (De?.k ?? 0) / m), N("uBlobNeck", (De?.neck?.x ?? 0) / m, (De?.neck?.w ?? 0) / m), N("uBlobFade", De?.fade?.amount ?? 0, De?.fade?.reach ?? .5);
		let Oe = De?.material;
		N("uBlobMat", B(Oe?.frost ?? 0), Math.max(0, Oe?.blur ?? 0) / m, Math.max(.05, Oe?.bendCurve ?? 1.6), .35 * Math.max(.05, Oe?.bendDepth ?? 1)), N("uBlobLine", Math.max(0, Oe?.borderWidth ?? 0) / m, B(Oe?.borderAlpha ?? 0), +!!Oe, B(Oe?.borderShade ?? 1));
		let ke = Oe?.color ?? o.color;
		N("uBlobLook", ke[0], ke[1], ke[2], Math.max(0, Oe?.saturation ?? o.tune?.saturation ?? 1)), N("uBevel", Math.max(o.bevel, 2));
		let Ae = o.tune ?? {};
		N("uRim", .55 * o.strength * (Ae.rim ?? 1)), N("uCaustic", .08 * o.strength * (Ae.caustic ?? 1)), N("uInner", .1 * o.strength * (Ae.inner ?? 1)), N("uTopRefl", .3 * o.strength * (Ae.reflection ?? 1)), N("uTopBase", .02 * o.strength * (Ae.reflection ?? 1)), N("uRimWidth", Math.max(.05, Ae.rimWidth ?? 1)), N("uFresnel", .02 * (Ae.fresnel ?? 1));
		let je = o.reflection ? B(o.reflection.height * R.reach, R.reachMin, Math.max(R.reachMin, R.reachMax)) : 0, Me = Math.max(.01, R.depth) * Math.max(1, Math.min(o.hx, o.hy, je || Infinity)) / m;
		N("uMirror", B(R.line) * F, R.band * F, Me, B(R.dim)), N("uSoft", Math.max(0, R.soft) * je / m);
		let Ne = Math.max(R.near + R.mid + R.far, .001);
		N("uSeen", R.near / Ne, R.mid / Ne, R.far / Ne, Math.max(0, R.gain)), N("uBounce", Math.max(0, R.bounce), B(R.tint) * se), N("uFall", Math.max(.05, R.fall)), N("uUnder", Math.max(0, R.under), Math.max(R.under + .001, R.underFull)), N("uBendCurve", Math.max(.05, Ae.bendCurve ?? 1.6)), N("uEdgeBand", .35 * Math.max(.05, Ae.bendDepth ?? 1)), N("uSaturation", Math.max(0, Ae.saturation ?? 1)), N("uFrostEdge", Math.max(.05, Ae.frostEdge ?? 1)), N("uShadow", o.shadow * o.strength), N("uShadowSoft", o.shadowSoftness), N("uShadowOffset", o.shadowOffset), N("uShadowFlush", +!!o.shadowFlush), N("uSurface", ...o.surface), N("uColor", ...o.color), N("uEdgeClear", o.edgeClear), N("uBorder", ...o.border ?? o.color);
		let Pe = o.outline && o.outline.alpha > 0 ? Math.max(0, o.outline.width) : 0;
		N("uBorderWidth", o.border ? (Math.max(0, o.borderWidth ?? 1) + Pe) / m : 0), N("uOutline", ...o.outline?.color ?? o.color, Pe ? B(o.outline.alpha) : 0), N("uOutlineWidth", Pe / m), N("uBorderAlpha", B(o.borderAlpha ?? 1));
		let { aim: Fe, mix: Ie } = We(o);
		N("uLightDir", Math.cos(Fe), Math.sin(Fe)), N("uLightMix", Ie);
		let ze = o.glow ?? Le(n);
		N("uGlow", (ze?.x ?? 0) / m, (ze?.y ?? 0) / m, (ze?.r ?? 0) / m, Math.max(0, ze?.amount ?? 0)), N("uGlowHalo", ze?.halo ? ze.halo.around === "blob" && De ? 2 : 1 : 0, B(ze?.halo?.amount ?? 0)), N("uGlowBlob", B(ze?.blob ?? 1));
		let V = he.get(n), Be = o.lightOf && o.lightOf !== n ? he.get(o.lightOf) : void 0;
		if (Be) V = {
			...Be,
			x: Be.x + Be.sx - Be.bodyX - o.screenX,
			y: Be.y + Be.sy - o.screenY
		};
		else if (Ce.on && o.pointerLight !== !1) {
			if (!V) {
				let e = _e(n);
				V = {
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
				}, he.set(n, V);
			}
			V.sx = o.screenX + o.bodyX, V.sy = o.screenY, V.hx = o.hx, V.hy = o.hy, V.bodyX = o.bodyX, V.blob = De ? {
				x: De.x,
				y: De.y,
				hx: De.hx,
				hy: De.hy
			} : null;
			let e = V.press || I.id !== -1 && L(n, V) && Se(n);
			e !== V.press && (ge = !0, e && (V.x = I.x - o.screenX, V.y = I.y - o.screenY, V.onBlob = ve(V) && (Math.abs(I.x - V.sx) > V.hx || Math.abs(I.y - V.sy) > V.hy))), V.press = e;
		}
		let Ve = V ? Ge(V, o) : null;
		Ve ? N("uLight", Ve[0] / m, Ve[1] / m, Ve[2] / m, Ve[3]) : N("uLight", 0, 0, 1, 0);
		let H = n.button === !0 && Ee.on ? Ze.get(n) : void 0, He = H ? Math.min(4, H.length / Je) : 0;
		N("uNearCount", He), He && N("uNearFade", Math.max(.01, Ee.lightFade));
		for (let e = 0; e < He; e++) {
			let t = Ke[e];
			for (let n = 0; n < t.length; n++) {
				let r = e * Je + n * 4;
				N(t[n], H[r], H[r + 1], H[r + 2], H[r + 3]);
			}
			N(qe[e], H[e * Je + Je - 2], H[e * Je + Je - 1]);
		}
		if (g && s.sent.length === ie.length && ie.every((e, t) => e === s.sent[t])) return;
		s.sent = ie.slice(), (e.width < u || e.height < f) && (e.width = Math.max(e.width, u), e.height = Math.max(e.height, f)), t.viewport(0, 0, u, f), t.activeTexture(t.TEXTURE0), v && T ? v.held = d(v.back, T.back.canvas, !0, ae) : t.bindTexture(t.TEXTURE_2D, v?.back.tex ?? te.back), t.activeTexture(t.TEXTURE1), v && T?.front && k ? d(v.front, T.front.canvas, !1) : t.bindTexture(t.TEXTURE_2D, k && v?.front.tex || te.front), t.activeTexture(t.TEXTURE2), le ? d(le.pic, x.canvas, !0) : t.bindTexture(t.TEXTURE_2D, ce && S.get(n)?.pic.tex || te.back), P();
		let Ue = h && !De?.material ? Math.max(0, h.blur ?? 0) * Math.min(1, Math.max(.05, Ae.frostEdge ?? 1)) * l : 0, U = Ue >= E.sigma && 4 * o.hx * o.hy * l * l >= E.area ? Math.min(E.most, Math.floor(Ue / E.texel)) : 0, Ye = U >= 2 ? Math.ceil(u / U) + 1 : 0, Xe = U >= 2 ? Math.ceil(f / U) + 1 : 0;
		if (U >= 2 && re(Ye, Xe)) {
			let e = 1 / (U * O.w), n = 1 / (U * O.h);
			t.activeTexture(t.TEXTURE3), t.bindTexture(t.TEXTURE_2D, te.front), t.bindFramebuffer(t.FRAMEBUFFER, O.fbo), t.invalidateFramebuffer(t.FRAMEBUFFER, [t.COLOR_ATTACHMENT0]), t.viewport(0, 0, Ye, Xe), t.uniform4f(ne, 1, U, e, n), t.drawArrays(t.TRIANGLES, 0, 3), t.bindFramebuffer(t.FRAMEBUFFER, null), t.viewport(0, 0, u, f), t.bindTexture(t.TEXTURE_2D, O.tex), t.uniform4f(ne, 2, U, e, n), D = 2;
		} else D &&= (t.uniform4f(ne, 0, 1, 0, 0), 0);
		let Qe = st(o, l, u, f, He, !!ze?.halo);
		Qe && (t.enable(t.SCISSOR_TEST), t.scissor(Qe.x, f - Qe.y - Qe.h, Qe.w, Qe.h)), t.drawArrays(t.TRIANGLES, 0, 3), n.ctx.clearRect(0, 0, u, f), Qe ? (t.disable(t.SCISSOR_TEST), n.ctx.drawImage(e, Qe.x, e.height - f + Qe.y, Qe.w, Qe.h, Qe.x, Qe.y, Qe.w, Qe.h)) : n.ctx.drawImage(e, 0, e.height - f, u, f, 0, 0, u, f), n.drawn?.();
	}, lt = /* @__PURE__ */ new Set(), ut = (e) => {
		let t = !1;
		for (let n of [...lt]) n(e) ? t = !0 : lt.delete(n);
		return t;
	}, dt = !1, ft = 0, pt = (e) => {
		let t = ft ? Math.min((e - ft) / 1e3, 1 / 30) : 1 / 60;
		ft = e, dt = ut(t), dt ? requestAnimationFrame(pt) : ft = 0;
	}, mt = () => {
		!dt && lt.size && (dt = !0, requestAnimationFrame(pt));
	}, ht = 0, gt = 0, _t = (e) => {
		if (ht = 0, ce) return;
		let t = gt ? Math.min((e - gt) / 1e3, 1 / 30) : 1 / 60;
		gt = e;
		let n = F.matches, r = me.active && !n ? 1 : 0, i = me.mix;
		me.mix += (r - me.mix) * Math.min(1, t * 6), Math.abs(me.mix - r) < .002 && (me.mix = r);
		let a = me.moved || me.mix !== i;
		me.moved = !1;
		let o = me.mix !== r;
		w = T || o, ut(t) && (o = w = !0);
		let s = Ee.on;
		if (!s && Ze.size) {
			for (let e of Ze.keys()) e.near = void 0, e.dirty = !0;
			Ze.clear();
		}
		let c = [], l = $e;
		$e = !1;
		for (let e of se) {
			let r = e.step(t, n), i = U(e, t, n), u = r || i, d = we(e, t, n), f = Ie(e, t, n), p = d || f;
			(u || p) && (o = w = !0);
			let m = s && e.button === !0;
			if (m && e.visible !== Qe.has(e) && (l = !0), !e.visible) continue;
			let h = e.repaint === !0;
			if (u || p || e.dirty || h || a) {
				let t = e.dirty;
				e.dirty = !1, e.repaint = !1, m ? c.push({
					v: e,
					refresh: t,
					repaint: u || t || h
				}) : ct(e, t, u || t || h);
			}
		}
		if (s && (c.length || l)) {
			let e = /* @__PURE__ */ new Map();
			for (let t of c) e.set(t.v, t.v.lens(t.refresh));
			let { changed: t, regrouped: n } = nt(e);
			for (let t of c) ct(t.v, t.refresh, t.repaint || n.has(t.v), e.get(t.v));
			for (let r of t) r.visible && !c.some((e) => e.v === r) && ct(r, !1, n.has(r), e.get(r));
		}
		if (ge && (o = !0), ge = !1, o) for (let e of ee) e.busy = !0;
		if (ee.length = 0, T = o, o) vt();
		else {
			ht || (gt = 0);
			let e = !1;
			for (let [t, n] of S) n.busy && (n.busy = !1, n.due = !0, n.at = 0, t.repaint = !0, e = !0);
			e && vt();
		}
	}, vt = () => {
		!ht && !ce && (ht = requestAnimationFrame(_t));
	}, yt = () => {
		for (let e of se) e.dirty = !0;
		vt();
	};
	window.addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (me.x = e.clientX, me.y = e.clientY, me.active = !0, me.moved = !0, vt());
	}, { passive: !0 }), document.documentElement.addEventListener("pointerleave", () => {
		me.active = !1, me.moved = !0, vt();
	}), window.addEventListener("pointerdown", (e) => {
		if (!Te.on || e.button !== 0 || F.matches || !(e.target instanceof Node) || ke.has(e)) return;
		let t = null, n = null;
		for (let r of se) {
			let i = _e(r);
			if (r.pull === !0 && i && i.contains(e.target) && !i.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (Be.get(r)?.by) return;
				(!n || n.contains(i)) && (t = r, n = i);
			}
		}
		if (!t || !n) return;
		let r = H(t);
		if (!r.moved) {
			let e = getComputedStyle(n).translate;
			r.own = !e || e === "none" ? null : e.split(" ");
		}
		let i = He(n, r);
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
		}, r.driftX = r.driftY = 0, t.held = !0, vt();
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointermove", (e) => {
		for (let t of Be.values()) t.by?.id === e.pointerId && (t.by.nowX = e.clientX, t.by.nowY = e.clientY, vt());
	}, {
		passive: !0,
		capture: !0
	});
	let bt = (e) => {
		for (let [t, n] of Be) n.by?.id === e.pointerId && (Ue(t, n), vt());
	};
	window.addEventListener("pointerup", bt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", bt, {
		passive: !0,
		capture: !0
	});
	let xt = () => {
		me.moved = !0, vt();
	};
	window.addEventListener("pointermove", (e) => {
		Ce.on && e.pointerId === I.id && (I.x = e.clientX, I.y = e.clientY, I.over = e.target, xt());
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		Ce.on && e.button === 0 && !ke.has(e) && (I.x = e.clientX, I.y = e.clientY, I.over = e.target, I.id = e.pointerId, xt());
	}, {
		passive: !0,
		capture: !0
	});
	let St = (e) => {
		if (e.pointerId === I.id) {
			I.id = -1;
			for (let e of he.values()) e.press = !1;
			xt();
		}
	};
	window.addEventListener("pointerup", St, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", St, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		if (e.button !== 0 || ke.has(e) || !(e.target instanceof Node)) return;
		let t = e.target instanceof Element ? e.target.closest(Oe) : null, n = t && !t.matches("[data-disabled], [aria-disabled=\"true\"]") ? t : null, r = null, i = null;
		for (let t of se) {
			let a = _e(t);
			a && !a.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]") && ((t.button === !0 ? !(t.pressArea ?? a).contains(e.target) : !n || t.choices === !1 || !t.visible || !a.contains(n)) || (!i || i.contains(a)) && (r = t, i = a));
		}
		let a = r && Fe(r, e.clientX, e.clientY, r.button === !0 ? void 0 : n ?? void 0);
		a && (a.by = e.pointerId);
	}, {
		passive: !0,
		capture: !0
	});
	let Ct = (e) => {
		for (let t of Ae.values()) t.by === e.pointerId && (t.by = -1, vt());
	};
	window.addEventListener("pointerup", Ct, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", Ct, {
		passive: !0,
		capture: !0
	});
	let wt = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && e.repeat) return;
		if (!t) {
			for (let e of Ae.values()) e.key = !1;
			return vt();
		}
		let n = document.activeElement;
		if (!n) return;
		let r = n.closest(Oe), i = r && !r.matches("[data-disabled], [aria-disabled=\"true\"]") ? r : null, a = null, o = null;
		for (let e of se) {
			let t = _e(e);
			if (t && !t.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (e.button === !0) {
					if (!n.contains(e.canvas)) continue;
					let t = Fe(e);
					t && (t.key = !0);
				} else i && e.choices !== !1 && e.visible && t.contains(i) && (!o || o.contains(t)) && (a = e, o = t);
			}
		}
		if (a && i) {
			let e = i.getBoundingClientRect(), t = Fe(a, e.left + e.width / 2, e.top + e.height / 2, i);
			t && (t.key = !0);
		}
		vt();
	};
	window.addEventListener("keydown", wt, !0), window.addEventListener("keyup", wt, !0), window.addEventListener("focusout", () => {
		for (let e of Ae.values()) e.key = !1;
		vt();
	}, !0);
	let Tt = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && (!Ce.on || e.repeat)) return;
		let n = document.activeElement;
		for (let [e, r] of he) {
			let i = t && !r.free && !!n && n.contains(e.canvas);
			i && !r.key && !r.press && (r.x = r.bodyX, r.y = 0), r.key = i;
		}
		vt();
	};
	return window.addEventListener("keydown", Tt, !0), window.addEventListener("keyup", Tt, !0), window.addEventListener("focusout", () => {
		for (let e of he.values()) e.key = !1;
		vt();
	}, !0), new MutationObserver(yt).observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [
			"class",
			"data-theme",
			"style"
		]
	}), new MutationObserver(yt).observe(document.body, {
		attributes: !0,
		attributeFilter: ["data-theme"],
		subtree: !0
	}), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", yt), window.addEventListener("resize", yt, { passive: !0 }), e.addEventListener("webglcontextlost", () => {
		ce = !0;
		for (let e of se) e.lost(), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height);
		for (let [e, t] of Be) {
			let n = _e(e);
			e.held = !1, n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
		}
		Be.clear(), mt(), Ve = void 0;
	}), {
		add: (e) => {
			se.add(e), $e = !0, vt();
		},
		remove: (e) => {
			se.delete(e), he.delete(e), Ae.delete(e), e.button === !0 && ($e = !0, vt()), Ze.delete(e), Qe.delete(e), e.near = void 0;
			let n = Be.get(e);
			if (n) {
				Be.delete(e), e.held = !1;
				let t = _e(e);
				t && n.moved && (t.style.translate = ""), t && n.scaled && (t.style.scale = "");
			}
			let r = S.get(e);
			r && (S.delete(e), clearTimeout(r.timer), t.deleteTexture(r.pic.tex));
			let i = b.get(e);
			i && (b.delete(e), t.deleteTexture(i.back.tex), t.deleteTexture(i.front.tex));
		},
		wake: vt,
		light: (e, t) => {
			e.button === !0 || t?.press ? Fe(e, void 0, void 0, void 0, t?.on, t?.press === !0 && e.button !== !0, t?.brief) : Fe(e, void 0, void 0, t?.on ?? _e(e) ?? void 0, void 0, !1, t?.brief);
		},
		lit: (e) => (Ae.get(e)?.glow.x ?? 0) > .004 || (he.get(e)?.glow.x ?? 0) > .004,
		drive: (e) => (lt.add(e), ce ? mt() : vt(), () => void lt.delete(e)),
		resolveColor: pe
	};
}
var Ve;
function H() {
	return typeof window > "u" ? null : (Ve === void 0 && (Ve = Be()), Ve);
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var He = /* @__PURE__ */ o(((e) => {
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
})), Ue = /* @__PURE__ */ o(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === ne ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case C: return "Suspense";
				case w: return "SuspenseList";
				case E: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case ee: return e.displayName || "Context";
				case x: return (e._context.displayName || "Context") + ".Consumer";
				case S:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case T: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case te:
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
			if (typeof e == "object" && e && e.$$typeof === te) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = D.A;
			return e === null ? null : e.getOwner();
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (O.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function c(e, t) {
			function n() {
				A || (A = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function l() {
			var e = t(this.type);
			return ie[e] || (ie[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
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
					if (re(f)) {
						for (o = 0; o < f.length; o++) p(f[o]);
						Object.freeze && Object.freeze(f);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else p(f);
			}
			if (O.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", N[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), N[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), s(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && c(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), u(e, f, i, a(), l, d);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === te && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = d(), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), x = Symbol.for("react.consumer"), ee = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), E = Symbol.for("react.activity"), ne = Symbol.for("react.client.reference"), D = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O = Object.prototype.hasOwnProperty, re = Array.isArray, k = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var A, ie = {}, j = h.react_stack_bottom_frame.bind(h, o)(), M = k(i(o)), N = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > D.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !1, r ? Error("react-stack-top-frame") : j, r ? k(i(e)) : M);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > D.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !0, r ? Error("react-stack-top-frame") : j, r ? k(i(e)) : M);
		};
	})();
})), U = (/* @__PURE__ */ o(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? He() : Ue();
})))(), We = 1.08, Ge = 1.04, Ke = .08, qe = /* @__PURE__ */ new WeakMap(), Je = .16, Ye = .15, Xe = {
	x: 24,
	y: 20
}, Ze = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, Qe = {
	after: 120,
	apart: 50
}, $e = 0, et = 0;
function tt(e, t) {
	let n = () => {
		let r = Math.max($e, et + Qe.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		$e = performance.now() + Qe.apart, e(0), t();
	};
	e(window.setTimeout(n, Qe.after));
}
var nt = 24, rt = 128, it = `
${Ae}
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
function at(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => at(e, t[n]));
	if (!(0, x.isValidElement)(e) || !(0, x.isValidElement)(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!at(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function ot({ children: e }) {
	let [t, n] = (0, x.useState)({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !at(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ (0, U.jsx)(U.Fragment, { children: e.map((e, t) => /* @__PURE__ */ (0, U.jsx)(ot, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ (0, U.jsx)(U.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ (0, U.jsx)("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ (0, U.jsx)("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ (0, U.jsx)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
function st() {
	return /* @__PURE__ */ (0, U.jsx)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: it
	});
}
function ct({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: r = 0, backdrop: i, live: a = !1, slack: o = 0, except: s, trigger: c, disabled: l = !1, swell: u = !0, pulse: d, pulseHold: f, pull: p = !0, restHeight: m, optics: h }) {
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
	let T = (0, x.useRef)(null), te = (0, x.useRef)(t);
	(0, x.useEffect)(() => {
		let e = te.current;
		te.current = t, e !== t && e !== "none" && t !== "none" && T.current?.();
	}, [t]);
	let E = (0, x.useRef)(d);
	return (0, x.useEffect)(() => {
		Object.is(E.current, d) || (E.current = d, C.current?.());
	}, [d]), (0, x.useEffect)(() => {
		let t = g.current, n = t?.parentElement, r = t?.getContext("2d"), o = l ? null : H();
		if (!t || !n || !r || !o) return;
		let d = e === "clear", f = 0, m = 0, h = !1, x = null, te = null, E = [
			1,
			1,
			1
		], ne = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], D = null, O = 1, re = null, k = !1, A = 1, ie = !1, j = !1, M = !1, N = !1, ae = !1, P = {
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
		}, oe = {
			x: 0,
			v: 0
		}, se = {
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
		}, ue = [], de = [], fe = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (de[e] === i) return;
			de[e] = i;
			let a = ue[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, pe = 0, me = 0, I = [], he = 0, ge = 0, _e = 0, be = !1, R = () => {
			be = !1, N ? (se.v += Xe.x, F.v += Xe.y) : _e = Je;
		}, z = 0, xe = 0, Se = "", Ce = "", Ee = "", ke = (e) => {
			Se !== e && (Se = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, Ae = () => 1 + 12 / Math.max(f, 1), je = {
			canvas: t,
			ctx: r,
			dirty: !0,
			visible: !1,
			button: u,
			pull: p && u,
			grow: 1,
			step: (e, t) => {
				if (t) {
					oe.x = se.x = F.x = oe.v = se.v = F.v = 0, le.x = h && _.current === "apart" ? 1 : 0, le.v = 0;
					for (let e of I) e.x = le.x, e.v = 0;
					return he = +!le.x, xe = +!!N, ge = _e = z = 0, be = !1, ke(""), ce.x = 1, je.grow = 1, A !== 1 && (je.dirty = !0), A = 1, !1;
				}
				let n = ge > 0;
				ge = Math.max(0, ge - e);
				let r = _e > 0;
				_e = Math.max(0, _e - e);
				let i = N || n || r ? 1 : 0, o = M || u && je.held === !0 || n, s = o ? Math.min(We, Ae()) : i ? Math.min(Ge, Ae()) : 1, c = ye(oe, +!!o, we.press, e), l = ye(se, i, we.hoverX, e), p = ye(F, i, we.hoverY, e), g = ye(ce, s, we.press, e), v = _.current === "apart" && je.visible && !M, y = ue.length > 0, b = h ? ye(le, +!!v, y ? v ? we.budBody : we.budIn : v ? we.dropletOut : we.dropletIn, e) : !1;
				me = y && v ? me + e : 0;
				for (let t = 0; t < ue.length; t++) {
					let n = v && me >= Oe.wait + (t ? Oe.lead + (t - 1) * Oe.stagger : 0);
					(ye(I[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? we.budOut : we.budIn, e) || v && !n) && (b = !0);
				}
				he = B(he + (v ? -1 : 1) * e * 12), be && (v || le.x < Ye) && R(), z = B(z + (+!!n - z) * Math.min(1, e * (n ? Ze.in : Ze.out))), !n && z < .004 && (z = 0), xe = B(xe + (i - xe) * Math.min(1, e * (i > xe ? Ze.even : Ze.back)));
				let x = z * Ze.amount * 2 * Ke;
				ke(z ? `${(1 + x * (se.x - xe) * m / Math.max(f, 1)).toFixed(4)} ${(1 + x * (F.x - xe)).toFixed(4)}` : ""), je.grow = ce.x;
				let ee = 1 - A > .004;
				return A = ee ? A + (1 - A) * Math.min(1, e * 14) : 1, c || l || p || g || b || n || r || be || z > 0 || ee || d && a && je.visible;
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
					te = x !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let a = h, s = _.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					h = s.length > 0, ue = s.length > 1 ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - f / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - m / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], de.length = 0, pe = ue.length ? Math.max(0, f / 2 - (ue[0].x - ue[0].r - Math.max(0, ue[1].x - ue[1].r - ue[0].x - ue[0].r))) : 0, h !== a && o.wake();
					let c = o.resolveColor(Le(n.parentElement));
					if (E = [
						c[0],
						c[1],
						c[2]
					], d) {
						let e = ee.current.optics, t = .2126 * E[0] + .7152 * E[1] + .0722 * E[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? o.resolveColor(r) : null, a = i ? [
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
						n.dataset.glassTone !== s && (n.dataset.glassTone = s), k = s === "dark", ne = [a, a];
						let c = k ? {
							...e,
							...e?.dark
						} : e, l = c?.borderColor && (c.borderAlpha ?? 0) > 0 ? o.resolveColor(c.borderColor) : null;
						D = l ? [[
							l[0],
							l[1],
							l[2]
						], [
							l[0],
							l[1],
							l[2]
						]] : null, O = l ? B((c?.borderAlpha ?? 0) * l[3]) : 1;
						let u = (c?.outlineAlpha ?? 0) > 0 ? o.resolveColor(c?.outlineColor || "#000000") : null;
						re = u ? {
							color: [
								u[0],
								u[1],
								u[2]
							],
							alpha: B((c?.outlineAlpha ?? 0) * u[3])
						} : null, A = 1, j = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = o.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, s = o.resolveColor(r.borderTopColor), c = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let l = Pe(E, [
							i[0],
							i[1],
							i[2]
						], i[3]), u = a > 0 && s[3] > .02 ? Pe(l, [
							s[0],
							s[1],
							s[2]
						], s[3]) : null;
						ie = c || i[3] < .02 && !u;
						let d = j ? Pe(ne[0], ne[1], A) : l, f = j && D ? Pe(D[0], D[1], A) : u ?? l, p = j && (d.some((e, t) => Math.abs(e - l[t]) > .004) || !!D != !!u);
						ne = [d, l], D = u ? [f, u] : null, A = +!p, j = !0, p && o.wake();
					}
				}
				if (f < 2 || m < 2) return null;
				if (ie) return ae && (ae = !1, delete n.dataset.glassReady), null;
				let r = B(oe.x, -.12, 1.15), c = Math.max(.5, ce.x), l = Me(1, Math.min(We, Ae()), r) / c, p = m * Ke / c, g = ue.length > 0, S = h ? B(le.x, 0, g ? 1.2 : 1.06) : 0, C = g ? pe * S : m * 1.25 * S, w = Math.max(1, ee.current.restHeight ?? m), T = m / 2 * l + p * F.x, M = (f / 2 - m / 2) * l + p * Me(se.x - F.x, se.x * .5, Ne(0, .15, S)), N = g ? Math.ceil((ue[ue.length - 1].x - (f / 2 - pe)) * Oe.overshoot) + 2 : 0, me = Math.max(f / 2 * l + p * se.x, !g && S > .001 ? M + T : 0), ge = je.pulled?.sx ?? 1, _e = je.pulled?.sy ?? 1, ye = ge === 1 && _e === 1 ? 0 : Math.max(f, m) <= Te.smallUntil ? Te.smallStretchMax : Te.stretchMax, be = u ? Math.ceil(De(m) / 4) + 3 : 0, R = ee.current.optics, z = (R?.shadow ?? 1) > 0, xe = (u ? 34 : 20.4) * Math.max(.05, R?.shadowSoftness ?? 1) * 1.5, Se = ((u ? 22 : 11) * Math.max(0, R?.shadowOffset ?? 1) * 1.6 + xe) / 120, we = z && (R?.shadowSoftness ?? 1) > 1 ? Math.ceil(w * xe / 120) + 8 : 0, ke = R?.bendMode === "bezel" ? R.bendDepth === void 0 ? Math.min(.3 * Math.min(f, m), 36) : B(R.bendDepth) * Math.min(f, m) / 2 : 0, Ie = ke > 0 ? {
					depth: ke,
					bend: (R?.refraction ?? 2) * .5 * ke,
					zoom: R?.zoom,
					split: .2 * Math.max(0, R?.dispersion ?? .6),
					shine: R?.rimShine
				} : void 0, ze = Ie && Ie.bend < 0 ? Math.ceil(-Ie.bend) + 2 : 0, V = Math.max(8, Math.ceil(me * (1 + ye) - f / 2 + 2), be, N, we, ze), Be = Math.max(10, Math.ceil(T * (1 + ye) - m / 2 + 2), be, Math.ceil(we / 3), ze), Ve = Math.max(z ? Math.round(w * Math.max(.8, Se + .08) + 4) + (we ? 8 : 0) : Be, ze), H = Be + (v > 0 || y > 0 ? (nt - (Math.ceil(m) + Be + Ve) % nt) % nt : 0), He = v > 0 && !b ? (rt - (Math.ceil(f) + 2 * V) % rt) % rt : 0, Ue = `${V + f / 2}px ${H + m / 2}px`, U = ge === 1 && _e === 1 ? "" : `${(1 / ge).toFixed(6)} ${(1 / _e).toFixed(6)}`;
				(U !== Ce || U && Ue !== Ee) && (t.style.transformOrigin = Ee = Ue, t.style.scale = Ce = U);
				let Ge = n.getBoundingClientRect(), qe = B(oe.x), Je = w / 120, Ye = Me(50.4, 62, qe), Xe = x === null ? 999 : x * (T / (m / 2)), Ze = te ? te.map((e) => e * (T / (m / 2))) : void 0, { tint: $e, blur: it, optics: at } = ee.current, ot = Math.max(B(at?.light ?? 1, 0, 3), 1e-4), st = m * .34 * _e * Ne(0, .15, S) * (1 - Ne(.8, 1, S)), ct = Math.hypot(T * _e, C * l * ge / 2) - T * _e, lt = g ? ue.flatMap((e, t) => {
					let n = Math.min(I[t]?.x ?? 0, 1 + Oe.overshoot), r = Me(Oe.seed, 1, Ne(0, Math.min(1, Oe.grown + t * Oe.grownStep), n)), i = Me(Me(ue[0].x, e.x, B(Oe.from)), e.x, n);
					if (fe(t, i - e.x, r, B(n)), n <= .001) return [];
					let a = w * Oe.softness * Ne(0, .15, n) * (1 - Ne(.8, 1, n));
					return [{
						x: i,
						y: e.y,
						r: e.r * r,
						k: a * (1 - .6 * he)
					}];
				}) : void 0;
				return {
					left: -V - n.clientLeft,
					top: -H - n.clientTop,
					width: f + 2 * V + He,
					height: m + H + Ve,
					unit: Je,
					cx: V + f / 2,
					cy: H + m / 2,
					hx: ((f / 2 - C / 2) * l + p * se.x) * ge,
					hy: T * _e,
					radius: Xe,
					corners: Ze,
					bodyX: -C / 2 * l * ge,
					droplets: lt,
					droplet: !g && S > .001 ? {
						x: M * ge,
						r: T * _e,
						k: Me(st, Math.min(st, 4 * ct), he)
					} : void 0,
					bevel: (x === null ? Ye : Math.min(Ye, Xe / Je * 1.2)) * Math.max(.05, at?.bevel ?? 1),
					band: x === null || h ? void 0 : Ye * .35 * Math.max(.05, at?.bendDepth ?? 1),
					shadow: .12 * Me(.55, 1, qe) * Math.max(0, at?.shadow ?? 1) / ot,
					shadowSoftness: 34 * Me(.6, 1, qe) * Math.max(.05, at?.shadowSoftness ?? 1),
					shadowOffset: 22 * Me(.5, 1, qe) * Math.max(0, at?.shadowOffset ?? 1),
					shadowFlush: at?.shadowFlush,
					strength: ot,
					tune: at && {
						rim: at.rim,
						rimWidth: at.rimWidth,
						fresnel: at.fresnel,
						inner: at.inner,
						reflection: at.reflection,
						caustic: at.caustic,
						mirror: at.mirror,
						bendCurve: at.bendCurve,
						bendDepth: at.bendDepth,
						saturation: at.saturation,
						frostEdge: at.frostEdge
					},
					color: Pe(ne[0], ne[1], A),
					border: D ? Pe(D[0], D[1], A) : void 0,
					borderAlpha: d ? O : void 0,
					borderWidth: d ? at?.borderWidth : void 0,
					outline: d && re ? {
						...re,
						width: Math.max(0, at?.outlineWidth ?? 1)
					} : void 0,
					surface: E,
					edgeClear: .2,
					cursorLight: at?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: d ? {
						height: w,
						live: a,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - f) / 2 - V,
								top: r.top + (r.height - m) / 2 - H,
								width: f + 2 * V + He,
								height: m + H + Ve
							};
							L(e, (i ? n.closest(i) : null) ?? document.body, a, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!s && e.matches(s),
								onStale: Re
							});
						}
					} : void 0,
					refraction: d ? {
						paint: (e) => {
							e.translate(V, H);
							let t = Fe(E), r = t !== P.fill;
							P.fill = t, e.fillStyle = t, e.fillRect(-V, -H, f + 2 * V + He, m + H + Ve);
							let c = (i ? n.closest(i) : null) ?? document.body, l = n.getBoundingClientRect(), u = l.left + (l.width - f) / 2, d = l.top + (l.height - m) / 2, p = e.canvas, h = `${p.width}:${p.height}:${Math.round(u * 2)}:${Math.round(d * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, g = performance.now();
							P.ctx ||= P.canvas.getContext("2d");
							let _ = {
								left: u - V,
								top: d - H,
								right: u + f + V,
								bottom: d + m + Ve
							}, b = u - P.lx + scrollX - P.sx, x = d - P.ly + scrollY - P.sy, ee = P.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom;
							}), S = scrollX === P.sx && scrollY === P.sy ? ee.every((e) => P.painted.includes(e)) : P.rigid && !ee.length && !P.pins.some((e) => e.right > b - V && e.left < b + f + V && e.bottom > x - H && e.top < x + m + Ve), C = !a && S && P.size === `${p.width}:${p.height}` && Math.abs(b) < .05 && Math.abs(x) < .05, w = e.getTransform(), T = h !== P.key, te = !a && P.ex + P.ey > 0 && S && w.a === P.a && w.d === P.d && b - V > P.box.left - .05 && x - H > P.box.top - .05 && b + f + V < P.box.right + .05 && x + m + Ve < P.box.bottom + .05, ne = P.scrolled;
							P.scrolled = !1, P.near !== je.near && (P.near = je.near, P.stale = !0);
							let D = g - P.at > (a ? 12 : 120), O = C && ne, re = !!P.ctx && (P.stale || (te ? r : T && !C || D && !O));
							if (clearTimeout(P.timer), P.timer = 0, P.ctx && re) {
								P.stale = !1, P.key = h, P.at = g, P.size = `${p.width}:${p.height}`, P.lx = u, P.ly = d, P.sx = scrollX, P.sy = scrollY;
								let e = a ? 0 : v, t = a ? 0 : y, r = Math.round(e * w.a), i = Math.round(t * w.d);
								P.ex = r, P.ey = i, P.a = w.a, P.d = w.d, P.e = w.e, P.f = w.f, P.box = {
									left: -V - e,
									top: -H - t,
									right: f + V + e,
									bottom: m + Ve + t
								};
								let l = {
									left: _.left - e,
									top: _.top - t,
									right: _.right + e,
									bottom: _.bottom + t
								};
								(P.canvas.width !== p.width + 2 * r || P.canvas.height !== p.height + 2 * i) && (P.canvas.width = p.width + 2 * r, P.canvas.height = p.height + 2 * i);
								let b = P.ctx;
								b.setTransform(1, 0, 0, 1, 0, 0), b.clearRect(0, 0, P.canvas.width, P.canvas.height), b.setTransform(w.a, w.b, w.c, w.d, w.e + r, w.f + i);
								let x = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								ve(b, c, {
									origin: {
										left: u,
										top: d
									},
									region: l,
									pinnedIn: _,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!je.near?.includes(e) || !!s && e.matches(s),
									onStale: () => {
										P.stale = !0, je.dirty = !0, o.wake();
									},
									found: x
								}), P.pinned = x.pinned, P.rigid = !x.loose, P.painted = [], P.pins = [];
								for (let e of x.touched ? x.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom && (P.painted.push(e), P.pins.push({
										left: t.left - u,
										top: t.top - d,
										right: t.right - u,
										bottom: t.bottom - d
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let k = te && !re, A = k ? -Math.round(P.ex + P.a * b + P.e - w.e) : -P.ex, ie = k ? -Math.round(P.ey + P.d * x + P.f - w.f) : -P.ey;
							e.drawImage(P.canvas, A, ie), e.restore(), (k ? !C || !ne && g - P.at > Qe.after : O && D && !re) && tt((e) => P.timer = e, () => {
								P.stale = !0, je.repaint = !0, o.wake();
							});
							let j = `${p.width}:${p.height}:${A}:${ie}`, M = j !== P.read;
							return P.read = j, k && M && (et = g), re || r || M;
						},
						refract: Me(44, 37, qe) * Math.max(0, at?.refraction ?? 1),
						magnify: Math.max(0, at?.magnify ?? 0),
						dispersion: Math.max(0, at?.dispersion ?? .12),
						blurCenter: Math.max(0, at?.clearBlur ?? .35),
						blurEdge: Math.max(0, at?.clearBlurEdge ?? 2.2),
						frost: B(k ? at?.dark?.tint ?? $e : $e),
						blur: it,
						blurMix: at?.frostMix,
						radial: at?.bendMode === "radial" ? .065 * Math.max(0, at?.refraction ?? 1) : void 0,
						bezel: Ie
					} : void 0,
					screenX: Ge.left + Ge.width / 2,
					screenY: Ge.top + Ge.height / 2,
					scale: Ge.width / Math.max(f * ge, .001)
				};
			},
			drawn: () => {
				ae || (ae = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, je.grow = 1;
			}
		}, Ie = () => n.matches(":disabled, [aria-disabled='true']"), Re = () => {
			je.dirty = !0, o.wake();
		};
		S.current = Re, T.current = () => {
			u && !n.matches(":disabled") && (h && _.current === "merged" && le.x >= Ye ? be = !0 : R(), Re());
		}, C.current = () => {
			u && !n.matches(":disabled") && (N && (se.v += Xe.x, F.v += Xe.y), ge = Math.max(0, w.current ?? Je), o.light(je), Re());
		}, qe.set(n, () => {
			o.light(je), Re();
		});
		let ze = () => qe.delete(n), V = () => {
			u && !Ie() && (M = !0, o.wake());
		}, Be = () => {
			M = !1, o.wake();
		}, Ve = (e) => {
			u && e.pointerType === "mouse" && !Ie() && (N = !0, Re());
		}, He = () => {
			M = !1, N = !1, Re();
		}, Ue = (c ? n.closest(c) : null) ?? n;
		Ue !== n && (je.pressArea = Ue), Ue.addEventListener("pointerdown", V), Ue.addEventListener("pointerup", Be), Ue.addEventListener("pointercancel", Be), Ue.addEventListener("pointerenter", Ve), Ue.addEventListener("pointerleave", He);
		let U = new IntersectionObserver(([e]) => {
			je.visible = e.isIntersecting, Re();
		});
		U.observe(n);
		let $e = new ResizeObserver(Re);
		$e.observe(n), n.addEventListener("glass-measure", Re);
		let it = new MutationObserver(Re);
		it.observe(n, {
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
		let at = (e) => {
			let r = e.target instanceof Element ? e.target : null;
			if (!r) P.scrolled = !0;
			else if (r.contains(n)) P.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			je.repaint = !0, o.wake();
		};
		return d && addEventListener("scroll", at, {
			passive: !0,
			capture: !0
		}), o.add(je), () => {
			o.remove(je), clearTimeout(P.timer), r.clearRect(0, 0, t.width, t.height), U.disconnect(), $e.disconnect(), n.removeEventListener("glass-measure", Re), it.disconnect(), removeEventListener("scroll", at, { capture: !0 }), Ue.removeEventListener("pointerdown", V), Ue.removeEventListener("pointerup", Be), Ue.removeEventListener("pointercancel", Be), Ue.removeEventListener("pointerenter", Ve), Ue.removeEventListener("pointerleave", He), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of ue) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", S.current = null, C.current = null, T.current = null, ze();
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
	]), /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(st, {}), /* @__PURE__ */ (0, U.jsx)("canvas", {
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
// node_modules/@ui-sdk/core/dist/foundation/kernel/trusted.js
var lt = (e) => e.isTrusted;
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
function ut(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var dt = /* @__PURE__ */ new WeakMap();
function ft(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = ut(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), dt.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), dt.delete(e);
	};
}
var pt = (e) => e.disabled || e.formDisabled, mt = (e, t) => ft(e, (e) => t.set({ formDisabled: e })), ht = /* @__PURE__ */ new Set([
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
]), gt;
function _t(e, t) {
	if (gt === "agent") return gt;
	if (ht.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && gt ? gt : e;
	}
	return gt ?? "programmatic";
}
function vt(e, t) {
	let n = gt;
	gt = e;
	try {
		return t();
	} finally {
		gt = n;
	}
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var yt = "Loading", bt = 1e3, xt = /* @__PURE__ */ new WeakSet(), St = (e) => !!e && typeof e.then == "function" && !xt.has(e), Ct = /* @__PURE__ */ Symbol("canceled action");
function wt(e, t, n) {
	let r = (e) => {
		n.failed(e);
	}, i = () => vt(t, n.done), a;
	try {
		a = e({ source: t });
	} catch (e) {
		return r(e);
	}
	if (a !== Ct) {
		if (!St(a)) return i();
		n.pending(!0), a.then(() => {
			n.pending(!1), i();
		}, (e) => {
			n.pending(!1), r(e);
		});
	}
}
function Tt(e, t) {
	let n = () => {
		let t = e.options().pendingAnnouncement ?? yt;
		import("./announce-Bi43bjec.js").then(({ announce: e }) => i && e(t), () => {});
	}, r, i = !1, a = e.store.subscribe(() => {
		let e = t();
		e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, bt)));
	});
	e.onDestroy(() => {
		i = !1, clearTimeout(r), a();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function Et(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function Dt(e) {
	return {
		role: (t, n) => e(t, n) === "other" ? "button" : void 0,
		roles: ["button"]
	};
}
function Ot(e, t) {
	let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
	return {
		type: i ? t.type : void 0,
		disabled: i && a ? "" : void 0,
		"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
		tabindex: t.tabindex ?? o
	};
}
function kt(e, t) {
	lt(e) ? vt("keyboard", () => t.click()) : t.click();
}
function At(e, t) {
	e.target === t && Et(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || kt(e, t)) : e.key === " " && e.preventDefault());
}
function jt(e, t) {
	e.target === t && e.key === " " && Et(t) === "other" && kt(e, t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/keep.js
var Mt = /* @__PURE__ */ new WeakMap(), Nt, Pt = !1, Ft = 0;
function It(e) {
	Ft++;
	try {
		e();
	} finally {
		Ft--;
	}
}
function Lt(e) {
	let t = Nt, n = { starts: [] };
	Nt = n;
	let r;
	try {
		r = e();
	} finally {
		Nt = t;
	}
	return Mt.set(r, n), t ? t.starts.push(() => (Vt(r), () => Ht(r))) : !Pt && typeof document < "u" && Vt(r), r;
}
function Rt(e) {
	let t = Pt;
	Pt = !0;
	try {
		return e();
	} finally {
		Pt = t;
	}
}
function zt(e) {
	Nt && Nt.starts.push(e);
}
function Bt(e, t) {
	let n = Nt, r = { starts: [] };
	Nt = r;
	try {
		t();
	} finally {
		Nt = n;
	}
	let i = Mt.get(e);
	if (i) {
		i.starts.push(...r.starts);
		for (let e of i.stops ? r.starts : []) {
			let t = e();
			t && i.stops.push(t);
		}
	}
}
function Vt(e) {
	let t = Mt.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function Ht(e) {
	let t = Mt.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function Ut(e) {
	Ht(e), Mt.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var Wt = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), Gt = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function Kt(e, t) {
	e?.[Wt]?.(t);
}
function qt(e, t) {
	e?.[Gt]?.(t);
}
function Jt(e, t) {
	let n = e.options().controller, r = !1;
	zt(() => (r = !0, Kt(n, t), () => {
		r = !1, qt(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (qt(n, t), n = e, r && Kt(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var Yt = /* @__PURE__ */ new WeakMap();
function Xt(e, t, n, r) {
	let i = Yt.get(e);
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
var Zt = /* @__PURE__ */ new Set();
function Qt(e) {
	Zt.add(e), queueMicrotask(() => {
		Zt.delete(e) && e();
	});
}
function $t() {
	for (let e of Zt) Zt.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/platform/style.js
var en = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), tn = /* @__PURE__ */ new WeakMap();
function nn(e) {
	if (tn.has(e)) return tn.get(e);
	let t;
	for (let n = e; n && !t; n = n.defaultView?.frameElement?.ownerDocument) t = n.head?.querySelector("meta[property=\"csp-nonce\"]");
	let n = t ? t.nonce || t.getAttribute("nonce") || "" : null;
	return tn.set(e, n), n;
}
function rn(e, t, n) {
	if (!e.head) return;
	let r = e.defaultView;
	nn(e) === "" && r && "adoptedStyleSheets" in e ? sn(e, r, t, n) : on(e, t, n);
}
var an = /* @__PURE__ */ new WeakMap();
function on(e, t, n) {
	let r = e.getElementById(t);
	if (r) {
		if (an.get(r) === n) return;
		r.textContent !== n && (r.textContent = n), an.set(r, n);
		return;
	}
	let i = e.createElement("style");
	i.id = t;
	let a = nn(e);
	a && (i.nonce = a), i.textContent = n, an.set(i, n);
	let o = e.head.querySelectorAll(":scope > style[id^=\"ui-sdk-\"]");
	o.length ? o[o.length - 1].after(i) : e.head.prepend(i);
}
function sn(e, t, n, r) {
	let i = en().get(e);
	i || en().set(e, i = /* @__PURE__ */ new Map());
	let a = i.get(n);
	a || i.set(n, a = {
		sheet: new t.CSSStyleSheet(),
		css: ""
	}), a.css !== r && (a.sheet.replaceSync(r), a.css = r), e.adoptedStyleSheets.includes(a.sheet) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, a.sheet]);
}
function cn(e) {
	rn(e, "ui-sdk-hidden", "@layer ui-sdk { :where([data-slot][hidden]:not([hidden=\"until-found\"])) { display: none !important } }");
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function ln(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
function un(e) {
	let t = "nativeEvent" in e ? e.nativeEvent : e;
	return t.isComposing === !0 || t.keyCode === 229;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var dn = /* @__PURE__ */ new WeakSet();
function fn(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || dn.has(e) || dn.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var pn = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function mn(e, t) {
	return hn(e, t, void 0);
}
function hn(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(pn(e) && pn(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || dn.has(n) || dn.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!hn(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !hn(n[e], a[e], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
function gn(e, t) {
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
			for (let t in e) fn(n[t], e[t]) || i.push(t);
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
		for (let r in e) if (!fn(n[r], e[r])) {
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
	return _n.set(f, {
		state: () => n,
		renders: () => r,
		writes: () => i,
		touch: () => m([], n, !1, !1),
		skipping: u
	}), f;
}
var _n = /* @__PURE__ */ new WeakMap();
function vn(e, t, n) {
	return yn(_n.get(e).skipping, t, n);
}
function yn(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var bn = (e) => _n.get(e).state(), xn = (e) => _n.get(e).renders(), Sn = (e, t) => {
	_n.set(e, _n.get(t));
}, Cn = (e) => _n.get(e).touch(), wn = (e) => e.owner, Tn = (e) => wn(e).slots[e.slot], En = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), Dn = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function On(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => An(t)), t.released.push(e);
	};
}
function kn(e) {
	let { owner: t } = e;
	t.released.length || queueMicrotask(() => An(t)), t.released.push(e);
}
function An(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function jn(e, t = e.props, n = e.store.get()) {
	let r = Tn(e), i = En(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = wn(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), Yn(e, l);
}
var Mn = /* @__PURE__ */ new Set([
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
function Nn(e, t) {
	let n;
	for (let r in e) e[r] !== void 0 && Mn.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
	return n ?? e;
}
function Pn(e, t = e.props, n = e.store.get()) {
	return Tn(e).state?.(n, En(e, t)) ?? {};
}
function Fn(e, t = e.props, n = e.store.get()) {
	return Tn(e).present?.(n, En(e, t)) ?? !0;
}
var In = (e) => Tn(e).direct?.names, Ln = (e, t = e.props) => Tn(e).selects?.selection(e, t) ?? "", Rn = {};
function zn(e, t, n = e.props) {
	let r = Tn(e).selects, i = [On(e), r ? r.subscribe(e, t, n) : vn(e.store, Rn, t)];
	return () => i.forEach((e) => e());
}
function Bn(e) {
	let { on: t, press: n } = Tn(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || rr(t) || (wn(e).sleeping?.wake(), i(t, Dn(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (wn(e).sleeping?.wake(), n(Dn(e), t));
	}), r;
}
function Vn(e, t) {
	e.props !== t && (e.props = t, Hn(e));
}
function Hn(e) {
	e.propsListeners?.forEach((e) => e());
}
var Un = /* @__PURE__ */ new WeakMap();
function Wn(e) {
	let t = Tn(e), n = Un.get(t);
	return n === void 0 && (n = !!t.attrs && "hidden" in t.attrs(e.store.get(), En(e, e.props)), Un.set(t, n)), n;
}
function Gn(e, t, n = { by: "core" }) {
	let r = e, { parts: i } = r.owner, a = `${e.slot}:${e.key}`;
	!e.el && (i.get(a) ?? r) === r && (i.delete(a), i.set(a, r));
	let o = {};
	e.el = t, r.binding = o;
	let s = [On(r)];
	Wn(e) && cn(t.ownerDocument);
	for (let [r, i] of Object.entries(Bn(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && s.push(ln(t, r, i));
	let c = Tn(e);
	c.live && s.push(c.live.attach(e, t)), n.by === "framework" && c.direct && s.push(c.direct.attach(e, t));
	let l = c.asleep?.(t, e);
	l && s.push(l);
	let u = () => {
		let n = c.bind?.(t, e);
		n && s.push(n);
	}, { sleeping: d } = r.owner;
	return d && c.bind ? (d.binds.add(u), s.push(() => d.binds.delete(u))) : u(), c.attrs && typeof MutationObserver < "u" && s.push(Zn(r, t)), () => {
		s.forEach((e) => e()), r.binding === o && (e.el = r.binding = void 0, r.own !== void 0 && Qn(r));
	};
}
function Kn(e, t) {
	let n = e;
	if (n.ref) return n.ref;
	let r = null, i = () => {};
	return n.ref = (n) => {
		n !== r && (i(), r = n, i = n ? Gn(e, n, t) : () => {});
	};
}
var qn = [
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
], Jn = (e) => Tn(e).attrs?.(e.store.get(), En(e, {
	...e.props,
	id: void 0
})).id;
function Yn(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !qn.some((e) => t[e])) return t;
	let r = Xn(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of qn) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function Xn(e, t) {
	let n = xn(t);
	if (e.aliases?.version === n) return e.aliases.map;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.named) {
		let e = Jn(t);
		e !== void 0 && e !== t.own && r.set(e, t.own);
	}
	return e.aliases = {
		version: n,
		map: r
	}, r;
}
function Zn(e, t) {
	(t.hasAttribute("id") || e.own !== void 0) && Qn(e);
	let n = new MutationObserver(() => Qn(e));
	return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
}
function Qn(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), Qt(() => $n(t, e.store))), t.unread.add(e);
}
function $n(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = nr(e, e.el && er(e.el)) || r;
	r && Cn(t);
}
var er = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function tr(e, t) {
	!e.el && typeof t == "string" && Tn(e).attrs && nr(e, t) && (wn(e).renamed = !0);
}
function nr(e, t) {
	let n = Jn(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function rr(e) {
	return (e.type === "keydown" || e.type === "keyup") && un(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var ir = {}, ar = /* @__PURE__ */ new Set(), or = /* @__PURE__ */ new WeakMap();
function sr(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && ar.delete(i), i = void 0;
	};
	zt(() => {
		if (ir.add) r = ir.add(e, t, n);
		else if (typeof document < "u" && (ar.add(i = new WeakRef(e)), or.set(e, () => r = ir.add?.(e, t, n)), ar.size % 1e3 == 0)) for (let e of ar) e.deref() || ar.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function cr(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = gn({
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
			}), n && kn(a);
			else if (n) return a;
			return a.props = t, Hn(a), a;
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
			b = e.api(y), Jt(y, b);
		}
		function ee() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, Bt(w, x);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: ee,
			binds: /* @__PURE__ */ new Set()
		} : x();
		let S = !1, C = (t, n) => Xt(s, t, e.sync?.(t), n), w = {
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
				for (let e in t) if (!fn(n[e], t[e])) return {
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
				let n = bn(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, p.sleeping && !e.asleep(a) && ee();
				let r = C(a, n), i;
				try {
					for (let e of l) i = e(a, r) ?? i;
					let e = bn(s) === n ? r : C(a, bn(s));
					e && vt(i, () => s.set(e, !0));
				} finally {}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = bn(s), i) => {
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
				S || (S = !0, Ut(w), It(() => c.forEach((e) => e())));
			}
		};
		return Sn(w, s), sr(w, m, e), w;
	}, a = (e) => Lt(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var lr = /* @__PURE__ */ new WeakMap();
function ur(e) {
	let t = lr.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, lr.set(e, t);
	}
	return t;
}
var dr = (e) => xn(e);
function fr(e, t, n, r) {
	r.source ?? _t(r.reason), r.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var pr = "pointer", mr = !1, hr = !1, gr = "mouse", _r = !1, vr = () => _r = !1, yr = null, br = () => yr = null;
function xr(e) {
	(e.key === "Enter" || e.key === " ") && (yr = e.target, setTimeout(br));
}
function Sr(e) {
	xr(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (pr = "keyboard");
}
function Cr(e) {
	if (pr = "pointer", !("pointerType" in e)) {
		_r || (gr = "touch");
		return;
	}
	_r = !0, setTimeout(vr);
	let t = e.pointerType;
	gr = Er(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function wr() {
	mr || typeof document > "u" || (mr = !0, document.addEventListener("keydown", Sr, !0), document.addEventListener("keyup", xr, !0), document.addEventListener("pointerdown", Cr, !0), document.addEventListener("touchstart", Cr, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function Tr() {
	mr || hr || (hr = !0, queueMicrotask(wr));
}
function Er(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function Dr(e) {
	return e.detail > 0 ? gr : yr && yr.contains(e.target) ? "keyboard" : "virtual";
}
var Or = () => pr === "keyboard" ? "keyboard" : gr;
function kr(e) {
	if (wr(), !e) return Or();
	if (!lt(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return Dr(e);
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? Er(e) ? "virtual" : t : "button" in e ? gr : Or();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
var Ar = (e, t) => _t(e, t && (() => kr(t)));
function jr() {
	return Tr(), Ar;
}
// node_modules/@ui-sdk/core/dist/components/button/button.js
function Mr(e) {
	let { store: t, options: n } = e, r = jr(), i = (n, r, i) => {
		fn(t.get()[n], r) || (t.set({ [n]: r }), fr(e, n, r, {
			reason: "action",
			source: i
		}));
	};
	return Tt(e, () => t.get().pending), { internal: { press(e, a = (t) => n().action?.(e, t)) {
		let o = t.get();
		if (pt(o) || o.pending) return e?.preventDefault();
		let s = r("action", e);
		i("error", void 0, s), wt(a, s, {
			pending: (e) => i("pending", e, s),
			done: () => {},
			failed: (e) => i("error", e, s)
		});
	} } };
}
var Nr = Mr, Pr = /* @__PURE__ */ cr({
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
	api: (e) => Nr(e),
	slots: (e) => ({ root: e({
		...Dt((e) => e.element),
		focus: "tab-stop",
		state: (e) => ({
			disabled: pt(e),
			pending: e.pending,
			error: e.error
		}),
		attrs: (e) => ({
			...Ot(e.element, {
				type: e.type,
				disabled: pt(e),
				focusable: e.focusableWhenDisabled
			}),
			...e.pending && !pt(e) && { "aria-disabled": "true" },
			"aria-busy": e.pending ? "true" : void 0,
			"data-disabled": pt(e) ? "" : void 0,
			"data-pending": e.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => At(e, t),
			keyup: (e, { el: t }) => jt(e, t)
		},
		bind(e, { store: t }) {
			return t.set({ element: Et(e) }), mt(e, t);
		}
	}) })
});
// node_modules/@ui-sdk/react/dist/render-element.js
function Fr(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function Ir(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = Lr(i, r) : e === "ref" && i ? t.ref = Br(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), Fr(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function Lr(e, t) {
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
var Rr = /* @__PURE__ */ new WeakMap();
function zr(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function Br(e, t) {
	if (!e || !t) return e ?? t;
	let n = Rr.get(e);
	n || Rr.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [zr(e, n), zr(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : zr(r ? t : e, null));
	}, n.set(t, r)), r;
}
function Vr(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function Hr(e, t, n, r = {}) {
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
	let i = Vr(n);
	return i ? x.cloneElement(i, Ir(t, i.props)) : x.createElement(e, t);
}
// node_modules/@ui-sdk/react/dist/use-primitive.js
var Ur = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), Wr = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ Ur("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, Gr = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), Kr = /* @__PURE__ */ new Map();
function qr(e) {
	let t = Kr.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return Kr.size >= 500 && Kr.clear(), Kr.set(e, t), t;
}
var Jr = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Ur("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), Yr = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(Jr)
};
function Xr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[Wr[n] ?? n] = Gr.has(n) ? !0 : n === "style" ? qr(r) : r);
	}
	return t;
}
function Zr(e, t) {
	let n = `ui-sdk-${x.useId()}`, r = (r = {}) => Rt(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = x.useState(() => r());
	x.useLayoutEffect(() => Vt(i), [i]);
	let o = {
		...t,
		id: n
	}, s = ni(t), c = i.get(), l = ri(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	x.useLayoutEffect(() => {
		ei(i, o, u, s);
	});
	let d = x.useRef({
		mounted: 0,
		destroyed: !1
	});
	x.useEffect(() => {
		let n = d.current;
		return n.mounted++, ui.delete(i), li?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(pi(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				Ht(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				si.has(i) ? ci(i) ? fi(i, e) : e() : li?.register(n, i, n);
			});
		};
	}, [i]), x.useEffect(() => $t());
	let f = x.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return ai(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = ii(f, {});
	return Qr.set(p, u), p;
}
var Qr = /* @__PURE__ */ new WeakMap(), $r;
function ei(e, t, n, r) {
	n && (n.handed = !0);
	let i = $r;
	$r = n;
	try {
		ri(r, () => e.setOptions(t));
	} finally {
		$r = i;
	}
}
var ti = /* @__PURE__ */ new WeakMap();
function ni(e) {
	let t;
	for (let n in e) {
		let r = ti.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function ri(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => oi(t, e);
	}
	return n();
}
function ii(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => ai(n),
			enumerable: !0
		}
	}), r = Qr.get(e);
	return r && Qr.set(n, r), n;
}
function ai(e) {
	let { instance: t } = e, n = t.get(), r = Qr.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = ri(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function oi(e, t, n) {
	let r = ai(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var si = /* @__PURE__ */ new WeakMap(), ci = (e) => !!si.get(e)?.isConnected, li = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), ui = /* @__PURE__ */ new Map(), di;
function fi(e, t) {
	ui.set(e, t), di ??= setInterval(() => {
		for (let [e, t] of ui) ci(e) || (ui.delete(e), t());
		ui.size || (clearInterval(di), di = void 0);
	}, 1e3);
}
function pi(e, t, n) {
	let r = ur(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var mi = /* @__PURE__ */ new WeakMap();
function hi(e) {
	let t = mi.get(e);
	if (t) return t;
	let n = Kn(e, Yr), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, mi.set(e, t), t;
}
function gi(e, t, n, r) {
	tr(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(Bn(e))) {
		let e = Jr[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return Ir(i, n, Xr(Nn(jn(e, t, r), (e) => n[Wr[e] ?? e] != null)), {
		id: n.id,
		ref: hi(e)
	});
}
function _i(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var vi = /* @__PURE__ */ new WeakMap();
function yi(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !fn(e[n], t[n])) return !0;
	return !1;
}
function bi(e, t, n, r) {
	let { instance: i } = e, [, a] = x.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = oi(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: Pn(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: jn(o, n, t),
		present: Fn(o, n, t),
		version: dr(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = x.useRef(s), u = Qr.get(e);
	u && !u.handed && u.pending.add(l);
	let d = x.useCallback((e, t = !1) => {
		let n = l.current;
		oi(n.handle, (r) => {
			if (n.read.size) {
				let e = Pn(o, n.props, r);
				for (let t of n.read) if (!mn(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = Fn(o, n.props, r);
			return a === n.present ? dr(i) === n.version && !t ? !1 : (n.version = dr(i), a && !_i(jn(o, n.props, r), n.attrs, e ? void 0 : In(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	x.useLayoutEffect(() => {
		let e = o.props !== n && yi(o.props, n);
		Vn(o, n), u?.pending.delete(l), o.el && !ci(i) && si.set(i, o.el), l.current = s, d(!0), e && vi.get(i)?.forEach((e) => e());
	});
	let f = Ln(o, n);
	return x.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = vi.get(i);
		t || vi.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = zn(o, () => {
			$r?.pending.has(l) || d(!1);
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
var xi = /* @__PURE__ */ new WeakMap();
function Si(e) {
	let t = xi.get(e);
	return t || xi.set(e, t = {
		context: x.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function Ci(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = Si(a), l = x.useContext(o), u = typeof e == "function" ? l?.handle : e;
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
	} : m, _ = bi(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	x.useLayoutEffect(() => () => Kn(v, Yr)(null), [v]);
	let y = oi(u, (e) => {
		if (!Fn(v, n, e)) return;
		let t = Vr(d), r = x.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return gi(v, n, i, e);
	}, g.shown), b = y ? Hr(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ (0, U.jsx)(o.Provider, {
		value: g,
		children: b
	});
}
// node_modules/@ui-sdk/react/dist/button.js
function wi({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = Zr(Pr, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return Ci(c, "root", {}, {
		...s,
		render: (e, t) => Hr("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
// src/components/liquid-glass/glass-button.tsx
var Ti = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, Ei = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function Di({ children: e, material: t = "clear", size: n = "md", icon: r, iconPosition: i = "end", tint: a, pull: o = !0, asChild: s = !1, tempo: c, className: l = "", type: u = "button", ...d }) {
	let f = s ? `${x.Children.only(e).props.className ?? ""} ${l}` : l, p = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(f) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Ti[n]} ${Ei[t]}`, m = (e) => /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [
		/* @__PURE__ */ (0, U.jsx)(ct, {
			material: t,
			tint: a,
			pull: o
		}),
		r && i === "start" && /* @__PURE__ */ (0, U.jsx)(ot, { children: r }),
		/* @__PURE__ */ (0, U.jsx)(ot, { children: e }),
		r && i === "end" && /* @__PURE__ */ (0, U.jsx)(ot, { children: r })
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
	return /* @__PURE__ */ (0, U.jsx)(wi, {
		"data-glass-host": "",
		"data-glass-tempo": c,
		type: u,
		className: `${p} ${l}`,
		...d,
		children: m(e)
	});
}
// src/glass-preview.jsx
var Oi = "a.utility-settings,button.metric-toggle,button.forecast-info-trigger,#sheet-root button.btn[data-sact=\"save\"],#sheet-root button.btn[data-sact=\"smart-save\"],#sheet-root button.btn[data-sact=\"receipt-read\"],#sheet-root button.btn[data-sact=\"smart-parse\"]", ki = /* @__PURE__ */ new Map(), W = null, Ai = matchMedia("(prefers-reduced-transparency: reduce)");
function ji() {
	let e = document.querySelector(".tabs");
	if (!e || Ai.matches) {
		W &&= (W.root.unmount(), W.host.remove(), null);
		return;
	}
	if (W?.host.isConnected) return;
	W && W.root.unmount();
	let t = document.createElement("div");
	t.className = "ledger-glass-dock", t.setAttribute("data-glass-host", ""), t.setAttribute("aria-hidden", "true"), e.prepend(t);
	let n = (0, ee.createRoot)(t, { onUncaughtError(e) {
		console.warn("Liquid Glass dock fallback", e), t.dataset.glassError = "true", t.removeAttribute("data-glass-ready");
	} });
	W = {
		host: t,
		root: n
	}, n.render(/* @__PURE__ */ (0, U.jsx)(ct, {
		material: "clear",
		tint: .35,
		blur: 1.5,
		swell: !1,
		pull: !1,
		except: ".tabs"
	}));
}
function Mi() {
	let e = document.getElementById("glass-render-status");
	if (!e) return;
	let t = Ai.matches ? "Reduced transparency · system fallback" : W?.host.hasAttribute("data-glass-ready") ? "WebGL glass active" : W?.host.hasAttribute("data-glass-error") ? "Glass renderer error · standard appearance" : "Standard appearance · glass not active";
	e.textContent !== t && (e.textContent = t);
}
var Ni = /* @__PURE__ */ new WeakSet();
function Pi(e) {
	return e.matches(".forecast-info-trigger") ? "forecast" : e.matches(".btn") ? "primary" : "icon";
}
function Fi(e) {
	let t = {};
	for (let n of e.attributes) (n.name.startsWith("aria-") || n.name === "title" || n.name === "href" || n.name === "data-act" || n.name === "data-sact") && (t[n.name] = n.value);
	return e.tagName === "BUTTON" && (t.type = "button", t.disabled = e.disabled), t;
}
function Ii({ native: e, slot: t, mode: n }) {
	let r = Fi(e), i = e.textContent.trim(), a = n === "primary" ? null : e.querySelector("svg"), o = e.id;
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
	let s = a ? /* @__PURE__ */ (0, U.jsx)("span", {
		"aria-hidden": "true",
		className: "inline-flex",
		dangerouslySetInnerHTML: { __html: a.outerHTML }
	}) : i, c = e.tagName === "A" ? "a" : "button";
	return /* @__PURE__ */ (0, U.jsx)(Di, {
		asChild: !0,
		size: n === "primary" ? "lg" : "md",
		material: n === "primary" ? "tinted" : "clear",
		tint: .45,
		pull: !1,
		className: n === "primary" ? "ledger-glass-primary" : "ledger-glass-icon w-10 !px-0",
		children: /* @__PURE__ */ (0, U.jsx)(c, {
			...r,
			children: s
		})
	});
}
function Li(e) {
	if (ki.has(e) || Ni.has(e) || e.hidden || e.closest(".ledger-glass-slot")) return;
	let t = Pi(e), n = document.createElement("span");
	n.className = "ledger-glass-slot ledger-glass-slot--" + t, n.hidden = !0, e.dataset.ledgerGlassFallback = "", e.after(n);
	let r = (0, ee.createRoot)(n, { onUncaughtError(t) {
		console.warn("Liquid Glass preview fell back to the native control", t), Ni.add(e), e.hidden = !1, n.hidden = !0, queueMicrotask(() => {
			ki.get(e)?.root === r && (ki.delete(e), r.unmount(), n.remove());
		});
	} });
	ki.set(e, {
		root: r,
		slot: n
	}), r.render(/* @__PURE__ */ (0, U.jsx)(Ii, {
		native: e,
		slot: n,
		mode: t
	}));
}
function Ri() {
	let e = document.documentElement.dataset.mode;
	document.documentElement.dataset.glassTheme = e === "dark" || e === "system" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function zi() {
	for (let [e, { root: t, slot: n }] of ki) e.isConnected && n.isConnected && !matchMedia("(prefers-reduced-transparency: reduce)").matches || (ki.delete(e), t.unmount(), n.remove());
	Ri(), ji(), Mi(), matchMedia("(prefers-reduced-transparency: reduce)").matches || document.querySelectorAll(Oi).forEach(Li);
}
var Bi = !1;
function Vi() {
	Bi || (Bi = !0, queueMicrotask(() => {
		Bi = !1, zi();
	}));
}
var Hi = new MutationObserver((e) => {
	e.some((e) => e.type === "attributes" || !e.target.closest?.(".ledger-glass-slot")) && Vi();
});
Hi.observe(document.body, {
	childList: !0,
	subtree: !0,
	attributes: !0,
	attributeFilter: ["data-glass-ready", "data-glass-error"]
}), Hi.observe(document.documentElement, {
	attributes: !0,
	attributeFilter: ["data-mode"]
}), matchMedia("(prefers-color-scheme: dark)").addEventListener("change", Ri), matchMedia("(prefers-reduced-transparency: reduce)").addEventListener("change", Vi), zi();
