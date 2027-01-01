const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AnalyticsView-CnXMrb4U.js","assets/download-BoHf6tzz.js","assets/Charts-DCCrAUzf.js","assets/AttributesView-DSNzXqT4.js","assets/target-sviXdLhL.js","assets/ExploreView-DsBCHQJM.js","assets/chevron-right-CxDbCQPB.js","assets/FinanceView-CFbrwlzH.js","assets/pencil-nsc7q6RY.js","assets/FitnessView-Do-jMa5k.js","assets/GoalsView-BmsUNcj_.js","assets/archive-CAmudQ7Y.js","assets/play-CLtnwmZu.js","assets/HabitsView-B7dAKOp4.js","assets/LearningView-CzgmQ3z0.js","assets/MentalSocialView-BxAaihZw.js","assets/MissionsView-LR39F4Nz.js","assets/rotate-ccw-CO-hBUAs.js","assets/PlannerView-sSFzqrUA.js","assets/ProfileView-C8_d8kII.js","assets/SkillsView-CnHmmYQy.js"])))=>i.map(i=>d[i]);
// \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts).catch(() => {});
	}
})();
// node_modules/scheduler/cjs/scheduler.production.js
/**
* @license React
* scheduler.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_scheduler_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	function push(heap, node) {
		var index = heap.length;
		heap.push(node);
		a: for (; 0 < index;) {
			var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
			if (0 < compare(parent, node)) heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
			else break a;
		}
	}
	function peek(heap) {
		return 0 === heap.length ? null : heap[0];
	}
	function pop(heap) {
		if (0 === heap.length) return null;
		var first = heap[0], last = heap.pop();
		if (last !== first) {
			heap[0] = last;
			a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength;) {
				var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
				if (0 > compare(left, last)) rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
				else if (rightIndex < length && 0 > compare(right, last)) heap[index] = right, heap[rightIndex] = last, index = rightIndex;
				else break a;
			}
		}
		return first;
	}
	function compare(a, b) {
		var diff = a.sortIndex - b.sortIndex;
		return 0 !== diff ? diff : a.id - b.id;
	}
	exports.unstable_now = void 0;
	if ("object" === typeof performance && "function" === typeof performance.now) {
		var localPerformance = performance;
		exports.unstable_now = function() {
			return localPerformance.now();
		};
	} else {
		var localDate = Date, initialTime = localDate.now();
		exports.unstable_now = function() {
			return localDate.now() - initialTime;
		};
	}
	var taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = !1, isHostCallbackScheduled = !1, isHostTimeoutScheduled = !1, needsPaint = !1, localSetTimeout = "function" === typeof setTimeout ? setTimeout : null, localClearTimeout = "function" === typeof clearTimeout ? clearTimeout : null, localSetImmediate = "undefined" !== typeof setImmediate ? setImmediate : null;
	function advanceTimers(currentTime) {
		for (var timer = peek(timerQueue); null !== timer;) {
			if (null === timer.callback) pop(timerQueue);
			else if (timer.startTime <= currentTime) pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
			else break;
			timer = peek(timerQueue);
		}
	}
	function handleTimeout(currentTime) {
		isHostTimeoutScheduled = !1;
		advanceTimers(currentTime);
		if (!isHostCallbackScheduled) if (null !== peek(taskQueue)) isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
		else {
			var firstTimer = peek(timerQueue);
			null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
		}
	}
	var isMessageLoopRunning = !1, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
	function shouldYieldToHost() {
		return needsPaint ? !0 : exports.unstable_now() - startTime < frameInterval ? !1 : !0;
	}
	function performWorkUntilDeadline() {
		needsPaint = !1;
		if (isMessageLoopRunning) {
			var currentTime = exports.unstable_now();
			startTime = currentTime;
			var hasMoreWork = !0;
			try {
				a: {
					isHostCallbackScheduled = !1;
					isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
					isPerformingWork = !0;
					var previousPriorityLevel = currentPriorityLevel;
					try {
						b: {
							advanceTimers(currentTime);
							for (currentTask = peek(taskQueue); null !== currentTask && !(currentTask.expirationTime > currentTime && shouldYieldToHost());) {
								var callback = currentTask.callback;
								if ("function" === typeof callback) {
									currentTask.callback = null;
									currentPriorityLevel = currentTask.priorityLevel;
									var continuationCallback = callback(currentTask.expirationTime <= currentTime);
									currentTime = exports.unstable_now();
									if ("function" === typeof continuationCallback) {
										currentTask.callback = continuationCallback;
										advanceTimers(currentTime);
										hasMoreWork = !0;
										break b;
									}
									currentTask === peek(taskQueue) && pop(taskQueue);
									advanceTimers(currentTime);
								} else pop(taskQueue);
								currentTask = peek(taskQueue);
							}
							if (null !== currentTask) hasMoreWork = !0;
							else {
								var firstTimer = peek(timerQueue);
								null !== firstTimer && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
								hasMoreWork = !1;
							}
						}
						break a;
					} finally {
						currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1;
					}
					hasMoreWork = void 0;
				}
			} finally {
				hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
			}
		}
	}
	var schedulePerformWorkUntilDeadline;
	if ("function" === typeof localSetImmediate) schedulePerformWorkUntilDeadline = function() {
		localSetImmediate(performWorkUntilDeadline);
	};
	else if ("undefined" !== typeof MessageChannel) {
		var channel = new MessageChannel(), port = channel.port2;
		channel.port1.onmessage = performWorkUntilDeadline;
		schedulePerformWorkUntilDeadline = function() {
			port.postMessage(null);
		};
	} else schedulePerformWorkUntilDeadline = function() {
		localSetTimeout(performWorkUntilDeadline, 0);
	};
	function requestHostTimeout(callback, ms) {
		taskTimeoutID = localSetTimeout(function() {
			callback(exports.unstable_now());
		}, ms);
	}
	exports.unstable_IdlePriority = 5;
	exports.unstable_ImmediatePriority = 1;
	exports.unstable_LowPriority = 4;
	exports.unstable_NormalPriority = 3;
	exports.unstable_Profiling = null;
	exports.unstable_UserBlockingPriority = 2;
	exports.unstable_cancelCallback = function(task) {
		task.callback = null;
	};
	exports.unstable_forceFrameRate = function(fps) {
		0 > fps || 125 < fps ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
	};
	exports.unstable_getCurrentPriorityLevel = function() {
		return currentPriorityLevel;
	};
	exports.unstable_next = function(eventHandler) {
		switch (currentPriorityLevel) {
			case 1:
			case 2:
			case 3:
				var priorityLevel = 3;
				break;
			default: priorityLevel = currentPriorityLevel;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_requestPaint = function() {
		needsPaint = !0;
	};
	exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
		switch (priorityLevel) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: priorityLevel = 3;
		}
		var previousPriorityLevel = currentPriorityLevel;
		currentPriorityLevel = priorityLevel;
		try {
			return eventHandler();
		} finally {
			currentPriorityLevel = previousPriorityLevel;
		}
	};
	exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
		var currentTime = exports.unstable_now();
		"object" === typeof options && null !== options ? (options = options.delay, options = "number" === typeof options && 0 < options ? currentTime + options : currentTime) : options = currentTime;
		switch (priorityLevel) {
			case 1:
				var timeout = -1;
				break;
			case 2:
				timeout = 250;
				break;
			case 5:
				timeout = 0x3fffffff;
				break;
			case 4:
				timeout = 1e4;
				break;
			default: timeout = 5e3;
		}
		timeout = options + timeout;
		priorityLevel = {
			id: taskIdCounter++,
			callback,
			priorityLevel,
			startTime: options,
			expirationTime: timeout,
			sortIndex: -1
		};
		options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), null === peek(taskQueue) && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline())));
		return priorityLevel;
	};
	exports.unstable_shouldYield = shouldYieldToHost;
	exports.unstable_wrapCallback = function(callback) {
		var parentPriorityLevel = currentPriorityLevel;
		return function() {
			var previousPriorityLevel = currentPriorityLevel;
			currentPriorityLevel = parentPriorityLevel;
			try {
				return callback.apply(this, arguments);
			} finally {
				currentPriorityLevel = previousPriorityLevel;
			}
		};
	};
}));
// node_modules/scheduler/index.js
var require_scheduler = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_scheduler_production();
}));
// node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, assign = Object.assign, emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	}, hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var thenable = (0, payload._result)();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
// node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
// node_modules/react-dom/cjs/react-dom.production.js
/**
* @license React
* react-dom.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var React = require_react();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function noop() {}
	var Internals = {
		d: {
			f: noop,
			r: function() {
				throw Error(formatProdErrorMessage(522));
			},
			D: noop,
			C: noop,
			L: noop,
			m: noop,
			X: noop,
			S: noop,
			M: noop
		},
		p: 0,
		findDOMNode: null
	}, REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable"), REACT_OPTIMISTIC_KEY = Symbol.for("react.optimistic_key");
	function createPortal$1(children, containerInfo, implementation) {
		var key = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
		return {
			$$typeof: REACT_PORTAL_TYPE,
			key: null == key ? null : key === REACT_OPTIMISTIC_KEY ? REACT_OPTIMISTIC_KEY : "" + key,
			children,
			containerInfo,
			implementation
		};
	}
	var ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function getCrossOriginStringAs(as, input) {
		if ("font" === as) return "";
		if ("string" === typeof input) return "use-credentials" === input ? input : "";
	}
	exports.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
	exports.browser = function(reason) {
		return {
			$$typeof: REACT_RECOVERABLE_TYPE,
			_reason: reason
		};
	};
	exports.createPortal = function(children, container) {
		var key = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
		if (!container || 1 !== container.nodeType && 9 !== container.nodeType && 11 !== container.nodeType) throw Error(formatProdErrorMessage(299));
		return createPortal$1(children, container, null, key);
	};
	exports.flushSync = function(fn) {
		var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
		try {
			if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
		} finally {
			ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
		}
	};
	exports.preconnect = function(href, options) {
		"string" === typeof href && (options ? (options = options.crossOrigin, options = "string" === typeof options ? "use-credentials" === options ? options : "" : void 0) : options = null, Internals.d.C(href, options));
	};
	exports.prefetchDNS = function(href) {
		"string" === typeof href && Internals.d.D(href);
	};
	exports.preinit = function(href, options) {
		if ("string" === typeof href && options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = "string" === typeof options.integrity ? options.integrity : void 0, fetchPriority = "string" === typeof options.fetchPriority ? options.fetchPriority : void 0;
			"style" === as ? Internals.d.S(href, "string" === typeof options.precedence ? options.precedence : void 0, {
				crossOrigin,
				integrity,
				fetchPriority
			}) : "script" === as && Internals.d.X(href, {
				crossOrigin,
				integrity,
				fetchPriority,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0
			});
		}
	};
	exports.preinitModule = function(href, options) {
		if ("string" === typeof href) if ("object" === typeof options && null !== options) {
			if (null == options.as || "script" === options.as) {
				var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
				Internals.d.M(href, {
					crossOrigin,
					integrity: "string" === typeof options.integrity ? options.integrity : void 0,
					nonce: "string" === typeof options.nonce ? options.nonce : void 0,
					fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
				});
			}
		} else options ?? Internals.d.M(href);
	};
	exports.preload = function(href, options) {
		if ("string" === typeof href && "object" === typeof options && null !== options && "string" === typeof options.as) {
			var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
			Internals.d.L(href, as, {
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				type: "string" === typeof options.type ? options.type : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0,
				referrerPolicy: "string" === typeof options.referrerPolicy ? options.referrerPolicy : void 0,
				imageSrcSet: "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
				imageSizes: "string" === typeof options.imageSizes ? options.imageSizes : void 0,
				media: "string" === typeof options.media ? options.media : void 0
			});
		}
	};
	exports.preloadModule = function(href, options) {
		if ("string" === typeof href) if (options) {
			var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
			Internals.d.m(href, {
				as: "string" === typeof options.as && "script" !== options.as ? options.as : void 0,
				crossOrigin,
				integrity: "string" === typeof options.integrity ? options.integrity : void 0,
				nonce: "string" === typeof options.nonce ? options.nonce : void 0,
				fetchPriority: "string" === typeof options.fetchPriority ? options.fetchPriority : void 0
			});
		} else Internals.d.m(href);
	};
	exports.requestFormReset = function(form) {
		Internals.d.r(form);
	};
	exports.unstable_batchedUpdates = function(fn, a) {
		return fn(a);
	};
	exports.useFormState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useFormState(action, initialState, permalink);
	};
	exports.useFormStatus = function() {
		return ReactSharedInternals.H.useHostTransitionStatus();
	};
	exports.version = "19.3.1";
}));
// node_modules/react-dom/index.js
var require_react_dom = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_production();
}));
// node_modules/react-dom/cjs/react-dom-client.production.js
/**
* @license React
* react-dom-client.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_dom_client_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var Scheduler = require_scheduler(), React = require_react(), ReactDOM = require_react_dom();
	function formatProdErrorMessage(code) {
		var url = "https://react.dev/errors/" + code;
		if (1 < arguments.length) {
			url += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var i = 2; i < arguments.length; i++) url += "&args[]=" + encodeURIComponent(arguments[i]);
		}
		return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function isValidContainer(node) {
		return !(!node || 1 !== node.nodeType && 9 !== node.nodeType && 11 !== node.nodeType);
	}
	function getNearestMountedFiber(fiber) {
		for (var node = fiber, nextNode = node; nextNode && !nextNode.alternate;) node = nextNode, 0 !== (node.flags & 4098) && (fiber = node.return), nextNode = node.return;
		for (; node.return;) node = node.return;
		return 3 === node.tag ? fiber : null;
	}
	function getSuspenseInstanceFromFiber(fiber) {
		if (13 === fiber.tag) {
			var suspenseState = fiber.memoizedState;
			null === suspenseState && (fiber = fiber.alternate, null !== fiber && (suspenseState = fiber.memoizedState));
			if (null !== suspenseState) return suspenseState.dehydrated;
		}
		return null;
	}
	function getActivityInstanceFromFiber(fiber) {
		if (31 === fiber.tag) {
			var activityState = fiber.memoizedState;
			null === activityState && (fiber = fiber.alternate, null !== fiber && (activityState = fiber.memoizedState));
			if (null !== activityState) return activityState.dehydrated;
		}
		return null;
	}
	function assertIsMounted(fiber) {
		if (getNearestMountedFiber(fiber) !== fiber) throw Error(formatProdErrorMessage(188));
	}
	function findCurrentFiberUsingSlowPath(fiber) {
		var alternate = fiber.alternate;
		if (!alternate) {
			alternate = getNearestMountedFiber(fiber);
			if (null === alternate) throw Error(formatProdErrorMessage(188));
			return alternate !== fiber ? null : fiber;
		}
		for (var a = fiber, b = alternate;;) {
			var parentA = a.return;
			if (null === parentA) break;
			var parentB = parentA.alternate;
			if (null === parentB) {
				b = parentA.return;
				if (null !== b) {
					a = b;
					continue;
				}
				break;
			}
			if (parentA.child === parentB.child) {
				for (parentB = parentA.child; parentB;) {
					if (parentB === a) return assertIsMounted(parentA), fiber;
					if (parentB === b) return assertIsMounted(parentA), alternate;
					parentB = parentB.sibling;
				}
				throw Error(formatProdErrorMessage(188));
			}
			if (a.return !== b.return) a = parentA, b = parentB;
			else {
				for (var didFindChild = !1, child$0 = parentA.child; child$0;) {
					if (child$0 === a) {
						didFindChild = !0;
						a = parentA;
						b = parentB;
						break;
					}
					if (child$0 === b) {
						didFindChild = !0;
						b = parentA;
						a = parentB;
						break;
					}
					child$0 = child$0.sibling;
				}
				if (!didFindChild) {
					for (child$0 = parentB.child; child$0;) {
						if (child$0 === a) {
							didFindChild = !0;
							a = parentB;
							b = parentA;
							break;
						}
						if (child$0 === b) {
							didFindChild = !0;
							b = parentB;
							a = parentA;
							break;
						}
						child$0 = child$0.sibling;
					}
					if (!didFindChild) throw Error(formatProdErrorMessage(189));
				}
			}
			if (a.alternate !== b) throw Error(formatProdErrorMessage(190));
		}
		if (3 !== a.tag) throw Error(formatProdErrorMessage(188));
		return a.stateNode.current === a ? fiber : alternate;
	}
	function findCurrentHostFiberImpl(node) {
		var tag = node.tag;
		if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return node;
		for (node = node.child; null !== node;) {
			tag = findCurrentHostFiberImpl(node);
			if (null !== tag) return tag;
			node = node.sibling;
		}
		return null;
	}
	function traverseVisibleInstancesAndTextInstances(child, searchWithinHosts, fn, a, b, c) {
		for (; null !== child;) {
			if ((5 === child.tag || 27 === child.tag || 6 === child.tag) && fn(child, a, b, c) || (22 !== child.tag || null === child.memoizedState) && (searchWithinHosts || 5 !== child.tag && 27 !== child.tag) && traverseVisibleInstancesAndTextInstances(child.child, searchWithinHosts, fn, a, b, c)) return !0;
			child = child.sibling;
		}
		return !1;
	}
	function getFragmentParentInstanceOrContainerFiber(fiber) {
		for (fiber = fiber.return; null !== fiber;) {
			if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) return fiber;
			fiber = fiber.return;
		}
		return null;
	}
	function fiberIsPortaledIntoHost(fiber) {
		var foundPortalParent = !1;
		for (fiber = fiber.return; null !== fiber;) {
			4 === fiber.tag && (foundPortalParent = !0);
			if (3 === fiber.tag || 5 === fiber.tag || 27 === fiber.tag) break;
			fiber = fiber.return;
		}
		return foundPortalParent;
	}
	function getFragmentInstanceOrTextInstanceSiblings(fiber) {
		var result = [null, null], parentHostFiber = getFragmentParentInstanceOrContainerFiber(fiber);
		if (null === parentHostFiber) return result;
		findFragmentInstanceOrTextInstanceSiblings(result, fiber, parentHostFiber.child, { foundSelf: !1 });
		return result;
	}
	function findFragmentInstanceOrTextInstanceSiblings(result, self, child, state) {
		for (; null !== child;) {
			if (child === self) state.foundSelf = !0;
			else if (5 === child.tag || 27 === child.tag || 6 === child.tag) {
				if (state.foundSelf) return result[1] = child, !0;
				result[0] = child;
			} else if ((22 !== child.tag || null === child.memoizedState) && findFragmentInstanceOrTextInstanceSiblings(result, self, child.child, state)) return !0;
			child = child.sibling;
		}
		return !1;
	}
	function getInstanceFromHostFiber(fiber) {
		switch (fiber.tag) {
			case 5:
			case 27:
			case 6: return fiber.stateNode;
			case 3: return fiber.stateNode.containerInfo;
			default: throw Error(formatProdErrorMessage(559));
		}
	}
	var searchTarget = null, searchBoundary = null;
	function isFiberPrecedingCheck(child, target, boundary) {
		return child === boundary ? !0 : child === target ? (searchTarget = child, !0) : !1;
	}
	function isFiberFollowingCheck(child, target, boundary) {
		return child === boundary ? (searchBoundary = child, !1) : child === target ? (null !== searchBoundary && (searchTarget = child), !0) : !1;
	}
	function getParentForFragmentAncestors(inst) {
		if (null === inst) return null;
		do
			inst = null === inst ? null : inst.return;
		while (inst && 5 !== inst.tag && 27 !== inst.tag && 3 !== inst.tag);
		return inst ? inst : null;
	}
	function getLowestCommonAncestor(instA, instB, getParent) {
		for (var depthA = 0, tempA = instA; tempA; tempA = getParent(tempA)) depthA++;
		tempA = 0;
		for (var tempB = instB; tempB; tempB = getParent(tempB)) tempA++;
		for (; 0 < depthA - tempA;) instA = getParent(instA), depthA--;
		for (; 0 < tempA - depthA;) instB = getParent(instB), tempA--;
		for (; depthA--;) {
			if (instA === instB || null !== instB && instA === instB.alternate) return instA;
			instA = getParent(instA);
			instB = getParent(instB);
		}
		return null;
	}
	var assign = Object.assign, REACT_LEGACY_ELEMENT_TYPE = Symbol.for("react.element"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_LEGACY_HIDDEN_TYPE = Symbol.for("react.legacy_hidden");
	var REACT_MEMO_CACHE_SENTINEL = Symbol.for("react.memo_cache_sentinel"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_RECOVERABLE_TYPE = Symbol.for("react.recoverable"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
	function getComponentNameFromType(type) {
		if (null == type) return null;
		if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
		if ("string" === typeof type) return type;
		switch (type) {
			case REACT_FRAGMENT_TYPE: return "Fragment";
			case REACT_PROFILER_TYPE: return "Profiler";
			case REACT_STRICT_MODE_TYPE: return "StrictMode";
			case REACT_SUSPENSE_TYPE: return "Suspense";
			case REACT_SUSPENSE_LIST_TYPE: return "SuspenseList";
			case REACT_ACTIVITY_TYPE: return "Activity";
			case REACT_VIEW_TRANSITION_TYPE: return "ViewTransition";
		}
		if ("object" === typeof type) switch (type.$$typeof) {
			case REACT_PORTAL_TYPE: return "Portal";
			case REACT_CONTEXT_TYPE: return type.displayName || "Context";
			case REACT_CONSUMER_TYPE: return (type._context.displayName || "Context") + ".Consumer";
			case REACT_FORWARD_REF_TYPE:
				var innerType = type.render;
				type = type.displayName;
				type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
				return type;
			case REACT_MEMO_TYPE: return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
			case REACT_LAZY_TYPE:
				innerType = type._payload;
				type = type._init;
				try {
					return getComponentNameFromType(type(innerType));
				} catch (x) {}
		}
		return null;
	}
	var isArrayImpl = Array.isArray, ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sharedNotPendingObject = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, valueStack = [], index = -1;
	function createCursor(defaultValue) {
		return { current: defaultValue };
	}
	function pop(cursor) {
		0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
	}
	function push(cursor, value) {
		index++;
		valueStack[index] = cursor.current;
		cursor.current = value;
	}
	var contextStackCursor = createCursor(null), contextFiberStackCursor = createCursor(null), rootInstanceStackCursor = createCursor(null), hostTransitionProviderCursor = createCursor(null);
	function pushHostContainer(fiber, nextRootInstance) {
		push(rootInstanceStackCursor, nextRootInstance);
		push(contextFiberStackCursor, fiber);
		push(contextStackCursor, null);
		switch (nextRootInstance.nodeType) {
			case 9:
			case 11:
				fiber = (fiber = nextRootInstance.documentElement) ? (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0 : 0;
				break;
			default: if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI) nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
			else switch (fiber) {
				case "svg":
					fiber = 1;
					break;
				case "math":
					fiber = 2;
					break;
				default: fiber = 0;
			}
		}
		pop(contextStackCursor);
		push(contextStackCursor, fiber);
	}
	function popHostContainer() {
		pop(contextStackCursor);
		pop(contextFiberStackCursor);
		pop(rootInstanceStackCursor);
	}
	function pushHostContext(fiber) {
		var stateHook = fiber.memoizedState;
		null !== stateHook && (HostTransitionContext._currentValue = stateHook.memoizedState, push(hostTransitionProviderCursor, fiber));
		stateHook = contextStackCursor.current;
		var JSCompiler_inline_result = getChildHostContextProd(stateHook, fiber.type);
		stateHook !== JSCompiler_inline_result && (push(contextFiberStackCursor, fiber), push(contextStackCursor, JSCompiler_inline_result));
	}
	function popHostContext(fiber) {
		contextFiberStackCursor.current === fiber && (pop(contextStackCursor), pop(contextFiberStackCursor));
		hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
	}
	var prefix, suffix;
	function describeBuiltInComponentFrame(name) {
		if (void 0 === prefix) try {
			throw Error();
		} catch (x) {
			var match = x.stack.trim().match(/\n( *(at )?)/);
			prefix = match && match[1] || "";
			suffix = -1 < x.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + prefix + name + suffix;
	}
	var reentry = !1;
	function describeNativeComponentFrame(fn, construct) {
		if (!fn || reentry) return "";
		reentry = !0;
		var previousPrepareStackTrace = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var RunInRootFrame = { DetermineComponentFrameRoot: function() {
				try {
					if (construct) {
						var Fake = function() {
							throw Error();
						};
						Object.defineProperty(Fake.prototype, "props", { set: function() {
							throw Error();
						} });
						if ("object" === typeof Reflect && Reflect.construct) {
							try {
								Reflect.construct(Fake, []);
							} catch (x) {
								var control = x;
							}
							Reflect.construct(fn, [], Fake);
						} else {
							try {
								Fake.call();
							} catch (x$1) {
								control = x$1;
							}
							Fake = !1;
							try {
								var prevProps = Object.getOwnPropertyDescriptor(fn.prototype, "props");
								Object.defineProperty(fn.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								});
								Fake = !0;
								new fn();
							} finally {
								Fake && (void 0 !== prevProps ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
							}
						}
					} else {
						try {
							throw Error();
						} catch (x$2) {
							control = x$2;
						}
						(Fake = fn()) && "function" === typeof Fake.catch && Fake.catch(function() {});
					}
				} catch (sample) {
					if (sample && control && "string" === typeof sample.stack) return [sample.stack, control.stack];
				}
				return [null, null];
			} };
			RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var namePropDescriptor = Object.getOwnPropertyDescriptor(RunInRootFrame.DetermineComponentFrameRoot, "name");
			namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(RunInRootFrame.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
			if (sampleStack && controlStack) {
				var sampleLines = sampleStack.split("\n"), controlLines = controlStack.split("\n");
				for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot");) RunInRootFrame++;
				for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes("DetermineComponentFrameRoot");) namePropDescriptor++;
				if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length) for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor];) namePropDescriptor--;
				for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--) if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
					if (1 !== RunInRootFrame || 1 !== namePropDescriptor) do
						if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
							var frame = "\n" + sampleLines[RunInRootFrame].replace(" at new ", " at ");
							fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
							return frame;
						}
					while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
					break;
				}
			}
		} finally {
			reentry = !1, Error.prepareStackTrace = previousPrepareStackTrace;
		}
		return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
	}
	function describeFiber(fiber, childFiber) {
		switch (fiber.tag) {
			case 26:
			case 27:
			case 5: return describeBuiltInComponentFrame(fiber.type);
			case 16: return describeBuiltInComponentFrame("Lazy");
			case 13: return fiber.child !== childFiber && null !== childFiber ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
			case 19: return describeBuiltInComponentFrame("SuspenseList");
			case 0:
			case 15: return describeNativeComponentFrame(fiber.type, !1);
			case 11: return describeNativeComponentFrame(fiber.type.render, !1);
			case 1: return describeNativeComponentFrame(fiber.type, !0);
			case 31: return describeBuiltInComponentFrame("Activity");
			case 30: return describeBuiltInComponentFrame("ViewTransition");
			default: return "";
		}
	}
	function getStackByFiberInDevAndProd(workInProgress) {
		try {
			var info = "", previous = null;
			do
				info += describeFiber(workInProgress, previous), previous = workInProgress, workInProgress = workInProgress.return;
			while (workInProgress);
			return info;
		} catch (x) {
			return "\nError generating stack: " + x.message + "\n" + x.stack;
		}
	}
	var hasOwnProperty = Object.prototype.hasOwnProperty, scheduleCallback$3 = Scheduler.unstable_scheduleCallback, cancelCallback$1 = Scheduler.unstable_cancelCallback, shouldYield = Scheduler.unstable_shouldYield, requestPaint = Scheduler.unstable_requestPaint, now = Scheduler.unstable_now, getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel, ImmediatePriority = Scheduler.unstable_ImmediatePriority, UserBlockingPriority = Scheduler.unstable_UserBlockingPriority, NormalPriority$1 = Scheduler.unstable_NormalPriority, LowPriority = Scheduler.unstable_LowPriority, IdlePriority = Scheduler.unstable_IdlePriority, log$1 = Scheduler.log, unstable_setDisableYieldValue = Scheduler.unstable_setDisableYieldValue, rendererID = null, injectedHook = null;
	function setIsStrictModeForDevtools(newIsStrictMode) {
		"function" === typeof log$1 && unstable_setDisableYieldValue(newIsStrictMode);
		if (injectedHook && "function" === typeof injectedHook.setStrictMode) try {
			injectedHook.setStrictMode(rendererID, newIsStrictMode);
		} catch (err) {}
	}
	var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback, log = Math.log, LN2 = Math.LN2;
	function clz32Fallback(x) {
		x >>>= 0;
		return 0 === x ? 32 : 31 - (log(x) / LN2 | 0) | 0;
	}
	var nextTransitionUpdateLane = 256, nextTransitionDeferredLane = 262144, nextRetryLane = 4194304;
	function getHighestPriorityLanes(lanes) {
		var pendingSyncLanes = lanes & 42;
		if (0 !== pendingSyncLanes) return pendingSyncLanes;
		switch (lanes & -lanes) {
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
			case 131072: return lanes & -lanes;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return lanes & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return lanes & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return lanes;
		}
	}
	function getNextLanes(root, wipLanes, rootHasPendingCommit) {
		var pendingLanes = root.pendingLanes;
		if (0 === pendingLanes) return 0;
		var nextLanes = 0, suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes;
		root = root.warmLanes;
		var nonIdlePendingLanes = pendingLanes & 0x7ffffff;
		0 !== nonIdlePendingLanes ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, 0 !== pendingLanes ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, 0 !== nonIdlePendingLanes ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : 0 !== pingedLanes ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root, 0 !== rootHasPendingCommit && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))));
		return 0 === nextLanes ? 0 : 0 !== wipLanes && wipLanes !== nextLanes && 0 === (wipLanes & suspendedLanes) && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || 32 === suspendedLanes && 0 !== (rootHasPendingCommit & 4194048)) ? wipLanes : nextLanes;
	}
	function checkIfRootIsPrerendering(root, renderLanes) {
		return 0 === (root.pendingLanes & ~(root.suspendedLanes & ~root.pingedLanes) & renderLanes);
	}
	function getEntangledLanes(root, renderLanes) {
		0 !== (renderLanes & 8) && (renderLanes |= renderLanes & 32);
		var allEntangledLanes = root.entangledLanes;
		if (0 !== allEntangledLanes) for (root = root.entanglements, allEntangledLanes &= renderLanes; 0 < allEntangledLanes;) {
			var index$4 = 31 - clz32(allEntangledLanes), lane = 1 << index$4;
			renderLanes |= root[index$4];
			allEntangledLanes &= ~lane;
		}
		return renderLanes;
	}
	function computeExpirationTime(lane, currentTime) {
		switch (lane) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return currentTime + 250;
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
			case 2097152: return currentTime + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 0x8000000:
			case 268435456:
			case 536870912:
			case 0x40000000: return -1;
			default: return -1;
		}
	}
	function claimNextRetryLane() {
		var lane = nextRetryLane;
		nextRetryLane <<= 1;
		0 === (nextRetryLane & 62914560) && (nextRetryLane = 4194304);
		return lane;
	}
	function createLaneMap(initial) {
		for (var laneMap = [], i = 0; 31 > i; i++) laneMap.push(initial);
		return laneMap;
	}
	function markRootUpdated$1(root, updateLane) {
		root.pendingLanes |= updateLane;
		268435456 !== updateLane && (root.suspendedLanes = 0, root.pingedLanes = 0, root.warmLanes = 0);
	}
	function markRootFinished(root, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
		var previouslyPendingLanes = root.pendingLanes;
		root.pendingLanes = remainingLanes;
		root.suspendedLanes = 0;
		root.pingedLanes = 0;
		root.warmLanes = 0;
		root.expiredLanes &= remainingLanes;
		root.entangledLanes &= remainingLanes;
		root.errorRecoveryDisabledLanes &= remainingLanes;
		root.shellSuspendCounter = 0;
		var entanglements = root.entanglements, expirationTimes = root.expirationTimes, hiddenUpdates = root.hiddenUpdates;
		for (remainingLanes = previouslyPendingLanes & ~remainingLanes; 0 < remainingLanes;) {
			var index$7 = 31 - clz32(remainingLanes), lane = 1 << index$7;
			entanglements[index$7] = 0;
			expirationTimes[index$7] = -1;
			var hiddenUpdatesForLane = hiddenUpdates[index$7];
			if (null !== hiddenUpdatesForLane) for (hiddenUpdates[index$7] = null, index$7 = 0; index$7 < hiddenUpdatesForLane.length; index$7++) {
				var update = hiddenUpdatesForLane[index$7];
				null !== update && (update.lane &= -536870913);
			}
			remainingLanes &= ~lane;
		}
		0 !== spawnedLane && markSpawnedDeferredLane(root, spawnedLane, 0);
		0 !== suspendedRetryLanes && 0 === updatedLanes && 0 !== root.tag && (root.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
	}
	function markSpawnedDeferredLane(root, spawnedLane, entangledLanes) {
		root.pendingLanes |= spawnedLane;
		root.suspendedLanes &= ~spawnedLane;
		var spawnedLaneIndex = 31 - clz32(spawnedLane);
		root.entangledLanes |= spawnedLane;
		root.entanglements[spawnedLaneIndex] = root.entanglements[spawnedLaneIndex] | 0x40000000 | entangledLanes & 261930;
	}
	function markRootEntangled(root, entangledLanes) {
		var rootEntangledLanes = root.entangledLanes |= entangledLanes;
		for (root = root.entanglements; rootEntangledLanes;) {
			var index$8 = 31 - clz32(rootEntangledLanes), lane = 1 << index$8;
			lane & entangledLanes | root[index$8] & entangledLanes && (root[index$8] |= entangledLanes);
			rootEntangledLanes &= ~lane;
		}
	}
	function getBumpedLaneForHydration(root, renderLanes) {
		var renderLane = renderLanes & -renderLanes;
		renderLane = 0 !== (renderLane & 42) ? 1 : getBumpedLaneForHydrationByLane(renderLane);
		return 0 !== (renderLane & (root.suspendedLanes | renderLanes)) ? 0 : renderLane;
	}
	function getBumpedLaneForHydrationByLane(lane) {
		switch (lane) {
			case 2:
				lane = 1;
				break;
			case 8:
				lane = 4;
				break;
			case 32:
				lane = 16;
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
				lane = 128;
				break;
			case 268435456:
				lane = 0x8000000;
				break;
			default: lane = 0;
		}
		return lane;
	}
	function lanesToEventPriority(lanes) {
		lanes &= -lanes;
		return 2 < lanes ? 8 < lanes ? 0 !== (lanes & 0x7ffffff) ? 32 : 268435456 : 8 : 2;
	}
	function resolveUpdatePriority() {
		var updatePriority = ReactDOMSharedInternals.p;
		if (0 !== updatePriority) return updatePriority;
		updatePriority = window.event;
		return void 0 === updatePriority ? 32 : getEventPriority(updatePriority.type);
	}
	function runWithPriority(priority, fn) {
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			return ReactDOMSharedInternals.p = priority, fn();
		} finally {
			ReactDOMSharedInternals.p = previousPriority;
		}
	}
	var randomKey = Math.random().toString(36).slice(2), internalInstanceKey = "__reactFiber$" + randomKey, internalPropsKey = "__reactProps$" + randomKey, internalContainerInstanceKey = "__reactContainer$" + randomKey, internalEventHandlersKey = "__reactEvents$" + randomKey, internalEventHandlerListenersKey = "__reactListeners$" + randomKey, internalEventHandlesSetKey = "__reactHandles$" + randomKey, internalRootNodeResourcesKey = "__reactResources$" + randomKey, internalHoistableMarker = "__reactMarker$" + randomKey, internalLoadPendingKey = "__reactLoad$" + randomKey;
	function detachDeletedInstance(node) {
		delete node[internalInstanceKey];
		delete node[internalPropsKey];
		delete node[internalEventHandlerListenersKey];
		delete node[internalEventHandlesSetKey];
	}
	function getClosestInstanceFromNode(targetNode) {
		var targetInst;
		if (targetInst = targetNode[internalInstanceKey]) return targetInst;
		for (var parentNode = targetNode.parentNode; parentNode;) {
			if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
				parentNode = targetInst.alternate;
				if (null !== targetInst.child || null !== parentNode && null !== parentNode.child) for (targetNode = getParentHydrationBoundary(targetNode); null !== targetNode;) {
					if (parentNode = targetNode[internalInstanceKey]) return parentNode;
					targetNode = getParentHydrationBoundary(targetNode);
				}
				return targetInst;
			}
			targetNode = parentNode;
			parentNode = targetNode.parentNode;
		}
		return null;
	}
	function getInstanceFromNode(node) {
		if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
			var tag = node.tag;
			if (5 === tag || 6 === tag || 13 === tag || 31 === tag || 26 === tag || 27 === tag || 3 === tag) return node;
		}
		return null;
	}
	function getNodeFromInstance(inst) {
		var tag = inst.tag;
		if (5 === tag || 26 === tag || 27 === tag || 6 === tag) return inst.stateNode;
		throw Error(formatProdErrorMessage(33));
	}
	function getResourcesFromRoot(root) {
		var resources = root[internalRootNodeResourcesKey];
		resources || (resources = root[internalRootNodeResourcesKey] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		});
		return resources;
	}
	function markNodeAsHoistable(node) {
		node[internalHoistableMarker] = !0;
	}
	function clearPendingLoadOnNode(node) {
		node[internalLoadPendingKey] = void 0;
	}
	var allNativeEvents = /* @__PURE__ */ new Set(), registrationNameDependencies = {};
	function registerTwoPhaseEvent(registrationName, dependencies) {
		registerDirectEvent(registrationName, dependencies);
		registerDirectEvent(registrationName + "Capture", dependencies);
	}
	function registerDirectEvent(registrationName, dependencies) {
		registrationNameDependencies[registrationName] = dependencies;
		for (registrationName = 0; registrationName < dependencies.length; registrationName++) allNativeEvents.add(dependencies[registrationName]);
	}
	var VALID_ATTRIBUTE_NAME_REGEX = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), illegalAttributeNameCache = {}, validatedAttributeNameCache = {};
	function isAttributeNameSafe(attributeName) {
		if (hasOwnProperty.call(validatedAttributeNameCache, attributeName)) return !0;
		if (hasOwnProperty.call(illegalAttributeNameCache, attributeName)) return !1;
		if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName)) return validatedAttributeNameCache[attributeName] = !0;
		illegalAttributeNameCache[attributeName] = !0;
		return !1;
	}
	var viewTransitionMutationContext = !1;
	function pushMutationContext() {
		var prev = viewTransitionMutationContext;
		viewTransitionMutationContext = !1;
		return prev;
	}
	function setValueForAttribute(node, name, value) {
		if (isAttributeNameSafe(name)) if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
					node.removeAttribute(name);
					return;
				case "boolean":
					var prefix$10 = name.toLowerCase().slice(0, 5);
					if ("data-" !== prefix$10 && "aria-" !== prefix$10) {
						node.removeAttribute(name);
						return;
					}
			}
			node.setAttribute(name, value);
		}
	}
	function setValueForKnownAttribute(node, name, value) {
		if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					node.removeAttribute(name);
					return;
			}
			node.setAttribute(name, value);
		}
	}
	function setValueForNamespacedAttribute(node, namespace, name, value) {
		if (null === value) node.removeAttribute(name);
		else {
			switch (typeof value) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					node.removeAttribute(name);
					return;
			}
			node.setAttributeNS(namespace, name, value);
		}
	}
	function getToStringValue(value) {
		switch (typeof value) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return value;
			case "object": return value;
			default: return "";
		}
	}
	function isCheckable(elem) {
		var type = elem.type;
		return (elem = elem.nodeName) && "input" === elem.toLowerCase() && ("checkbox" === type || "radio" === type);
	}
	function trackValueOnNode(node, valueField, currentValue) {
		var descriptor = Object.getOwnPropertyDescriptor(node.constructor.prototype, valueField);
		if (!node.hasOwnProperty(valueField) && "undefined" !== typeof descriptor && "function" === typeof descriptor.get && "function" === typeof descriptor.set) {
			var get = descriptor.get, set = descriptor.set;
			Object.defineProperty(node, valueField, {
				configurable: !0,
				get: function() {
					return get.call(this);
				},
				set: function(value) {
					currentValue = "" + value;
					set.call(this, value);
				}
			});
			Object.defineProperty(node, valueField, { enumerable: descriptor.enumerable });
			return {
				getValue: function() {
					return currentValue;
				},
				setValue: function(value) {
					currentValue = "" + value;
				},
				stopTracking: function() {
					node._valueTracker = null;
					delete node[valueField];
				}
			};
		}
	}
	function track(node) {
		if (!node._valueTracker) {
			var valueField = isCheckable(node) ? "checked" : "value";
			node._valueTracker = trackValueOnNode(node, valueField, "" + node[valueField]);
		}
	}
	function updateValueIfChanged(node) {
		if (!node) return !1;
		var tracker = node._valueTracker;
		if (!tracker) return !0;
		var lastValue = tracker.getValue();
		var value = "";
		node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value);
		node = value;
		return node !== lastValue ? (tracker.setValue(node), !0) : !1;
	}
	var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
	function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
		return value.replace(escapeSelectorAttributeValueInsideDoubleQuotesRegex, function(ch) {
			return "\\" + ch.charCodeAt(0).toString(16) + " ";
		});
	}
	function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
		element.name = "";
		null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type ? element.type = type : element.removeAttribute("type");
		if (null != value) if ("number" === type) {
			if (0 === value && "" === element.value || element.value != value) element.value = "" + getToStringValue(value);
		} else element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value));
		else "submit" !== type && "reset" !== type || element.removeAttribute("value");
		null != value ? "number" === type && element.value == value ? setDefaultValue(element, getToStringValue(element.value)) : setDefaultValue(element, getToStringValue(value)) : null != defaultValue ? setDefaultValue(element, getToStringValue(defaultValue)) : null != lastDefaultValue && element.removeAttribute("value");
		null == checked && null != defaultChecked && (element.defaultChecked = !!defaultChecked);
		null != checked && (element.checked = checked && "function" !== typeof checked && "symbol" !== typeof checked);
		null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
	}
	function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating) {
		null != type && "function" !== typeof type && "symbol" !== typeof type && "boolean" !== typeof type && (element.type = type);
		if (null != value || null != defaultValue) {
			if (!("submit" !== type && "reset" !== type || void 0 !== value && null !== value)) {
				track(element);
				return;
			}
			defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
			value = null != value ? "" + getToStringValue(value) : defaultValue;
			isHydrating || value === element.value || (element.value = value);
			element.defaultValue = value;
		}
		checked = null != checked ? checked : defaultChecked;
		checked = "function" !== typeof checked && "symbol" !== typeof checked && !!checked;
		element.checked = isHydrating ? element.checked : !!checked;
		element.defaultChecked = !!checked;
		null != name && "function" !== typeof name && "symbol" !== typeof name && "boolean" !== typeof name && (element.name = name);
		track(element);
	}
	function setDefaultValue(node, value) {
		node.defaultValue !== "" + value && (node.defaultValue = "" + value);
	}
	function updateOptions(node, multiple, propValue, setDefaultSelected) {
		node = node.options;
		if (multiple) {
			multiple = {};
			for (var i = 0; i < propValue.length; i++) multiple["$" + propValue[i]] = !0;
			for (propValue = 0; propValue < node.length; propValue++) i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = !0);
		} else {
			propValue = "" + getToStringValue(propValue);
			multiple = null;
			for (i = 0; i < node.length; i++) {
				if (node[i].value === propValue) {
					node[i].selected = !0;
					setDefaultSelected && (node[i].defaultSelected = !0);
					return;
				}
				null !== multiple || node[i].disabled || (multiple = node[i]);
			}
			null !== multiple && (multiple.selected = !0);
		}
	}
	function updateTextarea(element, value, defaultValue) {
		if (null != value && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), null == defaultValue)) {
			element.defaultValue !== value && (element.defaultValue = value);
			return;
		}
		element.defaultValue = null != defaultValue ? "" + getToStringValue(defaultValue) : "";
	}
	function initTextarea(element, value, defaultValue, children) {
		if (null == value) {
			if (null != children) {
				if (null != defaultValue) throw Error(formatProdErrorMessage(92));
				if (isArrayImpl(children)) {
					if (1 < children.length) throw Error(formatProdErrorMessage(93));
					children = children[0];
				}
				defaultValue = children;
			}
			defaultValue ??= "";
			value = defaultValue;
		}
		defaultValue = getToStringValue(value);
		element.defaultValue = defaultValue;
		children = element.textContent;
		children === defaultValue && "" !== children && null !== children && (element.value = children);
		track(element);
	}
	function setTextContent(node, text) {
		if (text) {
			var firstChild = node.firstChild;
			if (firstChild && firstChild === node.lastChild && 3 === firstChild.nodeType) {
				firstChild.nodeValue = text;
				return;
			}
		}
		node.textContent = text;
	}
	var unitlessNumbers = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function setValueForStyle(style, styleName, value) {
		var isCustomProperty = 0 === styleName.indexOf("--");
		null == value || "boolean" === typeof value || "" === value ? isCustomProperty ? style.setProperty(styleName, "") : "float" === styleName ? style.cssFloat = "" : style[styleName] = "" : isCustomProperty ? style.setProperty(styleName, value) : "number" !== typeof value || 0 === value || unitlessNumbers.has(styleName) ? "float" === styleName ? style.cssFloat = value : style[styleName] = ("" + value).trim() : style[styleName] = value + "px";
	}
	function setValueForStyles(node, styles, prevStyles) {
		if (null != styles && "object" !== typeof styles) throw Error(formatProdErrorMessage(62));
		node = node.style;
		if (null != prevStyles) {
			for (var styleName in prevStyles) !prevStyles.hasOwnProperty(styleName) || null != styles && styles.hasOwnProperty(styleName) || (0 === styleName.indexOf("--") ? node.setProperty(styleName, "") : "float" === styleName ? node.cssFloat = "" : node[styleName] = "", viewTransitionMutationContext = !0);
			for (var styleName$16 in styles) styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && (setValueForStyle(node, styleName$16, styleName), viewTransitionMutationContext = !0);
		} else for (var styleName$17 in styles) styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
	}
	function isCustomElement(tagName) {
		if (-1 === tagName.indexOf("-")) return !1;
		switch (tagName) {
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
	var aliases = /* @__PURE__ */ new Map([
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
		["maskType", "mask-type"],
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
	]), isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sanitizeURL(url) {
		return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
	}
	function noop$1() {}
	var currentReplayingEvent = null;
	function getEventTarget(nativeEvent) {
		nativeEvent = nativeEvent.target || nativeEvent.srcElement || window;
		nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement);
		return 3 === nativeEvent.nodeType ? nativeEvent.parentNode : nativeEvent;
	}
	var restoreTarget = null, restoreQueue = null;
	function restoreStateOfTarget(target) {
		var internalInstance = getInstanceFromNode(target);
		if (internalInstance && (target = internalInstance.stateNode)) {
			var props = target[internalPropsKey] || null;
			a: switch (target = internalInstance.stateNode, internalInstance.type) {
				case "input":
					updateInput(target, props.value, props.defaultValue, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name);
					internalInstance = props.name;
					if ("radio" === props.type && null != internalInstance) {
						for (props = target; props.parentNode;) props = props.parentNode;
						props = props.querySelectorAll("input[name=\"" + escapeSelectorAttributeValueInsideDoubleQuotes("" + internalInstance) + "\"][type=\"radio\"]");
						for (internalInstance = 0; internalInstance < props.length; internalInstance++) {
							var otherNode = props[internalInstance];
							if (otherNode !== target && otherNode.form === target.form) {
								var otherProps = otherNode[internalPropsKey] || null;
								if (!otherProps) throw Error(formatProdErrorMessage(90));
								updateInput(otherNode, otherProps.value, otherProps.defaultValue, otherProps.defaultValue, otherProps.checked, otherProps.defaultChecked, otherProps.type, otherProps.name);
							}
						}
						for (internalInstance = 0; internalInstance < props.length; internalInstance++) otherNode = props[internalInstance], otherNode.form === target.form && updateValueIfChanged(otherNode);
					}
					break a;
				case "textarea":
					updateTextarea(target, props.value, props.defaultValue);
					break a;
				case "select": internalInstance = props.value, null != internalInstance && updateOptions(target, !!props.multiple, internalInstance, !1);
			}
		}
	}
	var isInsideEventHandler = !1;
	function batchedUpdates$1(fn, a, b) {
		if (isInsideEventHandler) return fn(a, b);
		isInsideEventHandler = !0;
		try {
			return fn(a);
		} finally {
			if (isInsideEventHandler = !1, null !== restoreTarget || null !== restoreQueue) {
				if (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn)) for (a = 0; a < fn.length; a++) restoreStateOfTarget(fn[a]);
			}
		}
	}
	function getListener(inst, registrationName) {
		var stateNode = inst.stateNode;
		if (null === stateNode) return null;
		var props = stateNode[internalPropsKey] || null;
		if (null === props) return null;
		stateNode = props[registrationName];
		a: switch (registrationName) {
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
				(props = !props.disabled) || (inst = inst.type, props = !("button" === inst || "input" === inst || "select" === inst || "textarea" === inst));
				inst = !props;
				break a;
			default: inst = !1;
		}
		if (inst) return null;
		if (stateNode && "function" !== typeof stateNode) throw Error(formatProdErrorMessage(231, registrationName, typeof stateNode));
		return stateNode;
	}
	var canUseDOM = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), passiveBrowserEventsSupported = !1;
	if (canUseDOM) try {
		var options = {};
		Object.defineProperty(options, "passive", { get: function() {
			passiveBrowserEventsSupported = !0;
		} });
		window.addEventListener("test", options, options);
		window.removeEventListener("test", options, options);
	} catch (e) {
		passiveBrowserEventsSupported = !1;
	}
	var root = null, startText = null, fallbackText = null;
	function getData() {
		if (fallbackText) return fallbackText;
		var start, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
		for (start = 0; start < startLength && startValue[start] === endValue[start]; start++);
		var minEnd = startLength - start;
		for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++);
		return fallbackText = endValue.slice(start, 1 < end ? 1 - end : void 0);
	}
	function getEventCharCode(nativeEvent) {
		var keyCode = nativeEvent.keyCode;
		"charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, 0 === nativeEvent && 13 === keyCode && (nativeEvent = 13)) : nativeEvent = keyCode;
		10 === nativeEvent && (nativeEvent = 13);
		return 32 <= nativeEvent || 13 === nativeEvent ? nativeEvent : 0;
	}
	function functionThatReturnsTrue() {
		return !0;
	}
	function functionThatReturnsFalse() {
		return !1;
	}
	function createSyntheticEvent(Interface) {
		function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
			this._reactName = reactName;
			this._targetInst = targetInst;
			this.type = reactEventType;
			this.nativeEvent = nativeEvent;
			this.target = nativeEventTarget;
			this.currentTarget = null;
			for (var propName in Interface) Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
			this.isDefaultPrevented = (null != nativeEvent.defaultPrevented ? nativeEvent.defaultPrevented : !1 === nativeEvent.returnValue) ? functionThatReturnsTrue : functionThatReturnsFalse;
			this.isPropagationStopped = functionThatReturnsFalse;
			return this;
		}
		assign(SyntheticBaseEvent.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var event = this.nativeEvent;
				event && (event.preventDefault ? event.preventDefault() : "unknown" !== typeof event.returnValue && (event.returnValue = !1), this.isDefaultPrevented = functionThatReturnsTrue);
			},
			stopPropagation: function() {
				var event = this.nativeEvent;
				event && (event.stopPropagation ? event.stopPropagation() : "unknown" !== typeof event.cancelBubble && (event.cancelBubble = !0), this.isPropagationStopped = functionThatReturnsTrue);
			},
			persist: function() {},
			isPersistent: functionThatReturnsTrue
		});
		return SyntheticBaseEvent;
	}
	var EventInterface = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(event) {
			return event.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, SyntheticEvent = createSyntheticEvent(EventInterface), UIEventInterface = assign({}, EventInterface, {
		view: 0,
		detail: 0
	}), SyntheticUIEvent = createSyntheticEvent(UIEventInterface), lastMovementX, lastMovementY, lastMouseEvent, MouseEventInterface = assign({}, UIEventInterface, {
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
		getModifierState: getEventModifierState,
		button: 0,
		buttons: 0,
		relatedTarget: function(event) {
			return void 0 === event.relatedTarget ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
		},
		movementX: function(event) {
			if ("movementX" in event) return event.movementX;
			event !== lastMouseEvent && (lastMouseEvent && "mousemove" === event.type ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event);
			return lastMovementX;
		},
		movementY: function(event) {
			return "movementY" in event ? event.movementY : lastMovementY;
		}
	}), SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface), SyntheticDragEvent = createSyntheticEvent(assign({}, MouseEventInterface, { dataTransfer: 0 })), SyntheticFocusEvent = createSyntheticEvent(assign({}, UIEventInterface, { relatedTarget: 0 })), SyntheticAnimationEvent = createSyntheticEvent(assign({}, EventInterface, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), SyntheticClipboardEvent = createSyntheticEvent(assign({}, EventInterface, { clipboardData: function(event) {
		return "clipboardData" in event ? event.clipboardData : window.clipboardData;
	} })), SyntheticCompositionEvent = createSyntheticEvent(assign({}, EventInterface, { data: 0 })), normalizeKey = {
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
	}, translateToKey = {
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
	}, modifierKeyToProp = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function modifierStateGetter(keyArg) {
		var nativeEvent = this.nativeEvent;
		return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : !1;
	}
	function getEventModifierState() {
		return modifierStateGetter;
	}
	var SyntheticKeyboardEvent = createSyntheticEvent(assign({}, UIEventInterface, {
		key: function(nativeEvent) {
			if (nativeEvent.key) {
				var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
				if ("Unidentified" !== key) return key;
			}
			return "keypress" === nativeEvent.type ? (nativeEvent = getEventCharCode(nativeEvent), 13 === nativeEvent ? "Enter" : String.fromCharCode(nativeEvent)) : "keydown" === nativeEvent.type || "keyup" === nativeEvent.type ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: getEventModifierState,
		charCode: function(event) {
			return "keypress" === event.type ? getEventCharCode(event) : 0;
		},
		keyCode: function(event) {
			return "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
		},
		which: function(event) {
			return "keypress" === event.type ? getEventCharCode(event) : "keydown" === event.type || "keyup" === event.type ? event.keyCode : 0;
		}
	})), SyntheticPointerEvent = createSyntheticEvent(assign({}, MouseEventInterface, {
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
	})), SyntheticSubmitEvent = createSyntheticEvent(assign({}, EventInterface, { submitter: 0 })), SyntheticTouchEvent = createSyntheticEvent(assign({}, UIEventInterface, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: getEventModifierState
	})), SyntheticTransitionEvent = createSyntheticEvent(assign({}, EventInterface, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), SyntheticWheelEvent = createSyntheticEvent(assign({}, MouseEventInterface, {
		deltaX: function(event) {
			return "deltaX" in event ? event.deltaX : "wheelDeltaX" in event ? -event.wheelDeltaX : 0;
		},
		deltaY: function(event) {
			return "deltaY" in event ? event.deltaY : "wheelDeltaY" in event ? -event.wheelDeltaY : "wheelDelta" in event ? -event.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), SyntheticToggleEvent = createSyntheticEvent(assign({}, EventInterface, {
		newState: 0,
		oldState: 0,
		source: 0
	})), END_KEYCODES = [
		9,
		13,
		27,
		32
	], canUseCompositionEvent = canUseDOM && "CompositionEvent" in window, documentMode = null;
	canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
	var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode, useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode), SPACEBAR_CHAR = String.fromCharCode(32), hasSpaceKeypress = !1;
	function isFallbackCompositionEnd(domEventName, nativeEvent) {
		switch (domEventName) {
			case "keyup": return -1 !== END_KEYCODES.indexOf(nativeEvent.keyCode);
			case "keydown": return 229 !== nativeEvent.keyCode;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function getDataFromCustomEvent(nativeEvent) {
		nativeEvent = nativeEvent.detail;
		return "object" === typeof nativeEvent && "data" in nativeEvent ? nativeEvent.data : null;
	}
	var isComposing = !1;
	function getNativeBeforeInputChars(domEventName, nativeEvent) {
		switch (domEventName) {
			case "compositionend": return getDataFromCustomEvent(nativeEvent);
			case "keypress":
				if (32 !== nativeEvent.which) return null;
				hasSpaceKeypress = !0;
				return SPACEBAR_CHAR;
			case "textInput": return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
			default: return null;
		}
	}
	function getFallbackBeforeInputChars(domEventName, nativeEvent) {
		if (isComposing) return "compositionend" === domEventName || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = !1, domEventName) : null;
		switch (domEventName) {
			case "paste": return null;
			case "keypress":
				if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
					if (nativeEvent.char && 1 < nativeEvent.char.length) return nativeEvent.char;
					if (nativeEvent.which) return String.fromCharCode(nativeEvent.which);
				}
				return null;
			case "compositionend": return useFallbackCompositionData && "ko" !== nativeEvent.locale ? null : nativeEvent.data;
			default: return null;
		}
	}
	var supportedInputTypes = {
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
	function isTextInputElement(elem) {
		var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
		return "input" === nodeName ? !!supportedInputTypes[elem.type] : "textarea" === nodeName ? !0 : !1;
	}
	function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
		restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
		inst = accumulateTwoPhaseListeners(inst, "onChange");
		0 < inst.length && (nativeEvent = new SyntheticEvent("onChange", "change", null, nativeEvent, target), dispatchQueue.push({
			event: nativeEvent,
			listeners: inst
		}));
	}
	var activeElement$1 = null, activeElementInst$1 = null;
	function runEventInBatch(dispatchQueue) {
		processDispatchQueue(dispatchQueue, 0);
	}
	function getInstIfValueChanged(targetInst) {
		if (updateValueIfChanged(getNodeFromInstance(targetInst))) return targetInst;
	}
	function getTargetInstForChangeEvent(domEventName, targetInst) {
		if ("change" === domEventName) return targetInst;
	}
	var isInputEventSupported = !1;
	if (canUseDOM) {
		var JSCompiler_inline_result$jscomp$318;
		if (canUseDOM) {
			var isSupported$jscomp$inline_474 = "oninput" in document;
			if (!isSupported$jscomp$inline_474) {
				var element$jscomp$inline_475 = document.createElement("div");
				element$jscomp$inline_475.setAttribute("oninput", "return;");
				isSupported$jscomp$inline_474 = "function" === typeof element$jscomp$inline_475.oninput;
			}
			JSCompiler_inline_result$jscomp$318 = isSupported$jscomp$inline_474;
		} else JSCompiler_inline_result$jscomp$318 = !1;
		isInputEventSupported = JSCompiler_inline_result$jscomp$318 && (!document.documentMode || 9 < document.documentMode);
	}
	function stopWatchingForValueChange() {
		activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
	}
	function handlePropertyChange(nativeEvent) {
		if ("value" === nativeEvent.propertyName && getInstIfValueChanged(activeElementInst$1)) {
			var dispatchQueue = [];
			createAndAccumulateChangeEvent(dispatchQueue, activeElementInst$1, nativeEvent, getEventTarget(nativeEvent));
			batchedUpdates$1(runEventInBatch, dispatchQueue);
		}
	}
	function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
		"focusin" === domEventName ? (stopWatchingForValueChange(), activeElement$1 = target, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : "focusout" === domEventName && stopWatchingForValueChange();
	}
	function getTargetInstForInputEventPolyfill(domEventName) {
		if ("selectionchange" === domEventName || "keyup" === domEventName || "keydown" === domEventName) return getInstIfValueChanged(activeElementInst$1);
	}
	function getTargetInstForClickEvent(domEventName, targetInst) {
		if ("click" === domEventName) return getInstIfValueChanged(targetInst);
	}
	function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
		if ("input" === domEventName || "change" === domEventName) return getInstIfValueChanged(targetInst);
	}
	function is(x, y) {
		return x === y && (0 !== x || 1 / x === 1 / y) || x !== x && y !== y;
	}
	var objectIs = "function" === typeof Object.is ? Object.is : is;
	function shallowEqual(objA, objB) {
		if (objectIs(objA, objB)) return !0;
		if ("object" !== typeof objA || null === objA || "object" !== typeof objB || null === objB) return !1;
		var keysA = Object.keys(objA), keysB = Object.keys(objB);
		if (keysA.length !== keysB.length) return !1;
		for (keysB = 0; keysB < keysA.length; keysB++) {
			var currentKey = keysA[keysB];
			if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey])) return !1;
		}
		return !0;
	}
	function getActiveElement(doc) {
		doc = doc || ("undefined" !== typeof document ? document : void 0);
		if ("undefined" === typeof doc) return null;
		try {
			return doc.activeElement || doc.body;
		} catch (e$20) {
			return doc.body;
		}
	}
	function getLeafNode(node) {
		for (; node && node.firstChild;) node = node.firstChild;
		return node;
	}
	function getNodeForCharacterOffset(root, offset) {
		var node = getLeafNode(root);
		root = 0;
		for (var nodeEnd; node;) {
			if (3 === node.nodeType) {
				nodeEnd = root + node.textContent.length;
				if (root <= offset && nodeEnd >= offset) return {
					node,
					offset: offset - root
				};
				root = nodeEnd;
			}
			a: {
				for (; node;) {
					if (node.nextSibling) {
						node = node.nextSibling;
						break a;
					}
					node = node.parentNode;
				}
				node = void 0;
			}
			node = getLeafNode(node);
		}
	}
	function containsNode(outerNode, innerNode) {
		return outerNode && innerNode ? outerNode === innerNode ? !0 : outerNode && 3 === outerNode.nodeType ? !1 : innerNode && 3 === innerNode.nodeType ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : !1 : !1;
	}
	function getActiveElementDeep(containerInfo) {
		containerInfo = null != containerInfo && null != containerInfo.ownerDocument && null != containerInfo.ownerDocument.defaultView ? containerInfo.ownerDocument.defaultView : window;
		for (var element = getActiveElement(containerInfo.document); element instanceof containerInfo.HTMLIFrameElement;) {
			try {
				var JSCompiler_inline_result = "string" === typeof element.contentWindow.location.href;
			} catch (err) {
				JSCompiler_inline_result = !1;
			}
			if (JSCompiler_inline_result) containerInfo = element.contentWindow;
			else break;
			element = getActiveElement(containerInfo.document);
		}
		return element;
	}
	function hasSelectionCapabilities(elem) {
		var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
		return nodeName && ("input" === nodeName && ("text" === elem.type || "search" === elem.type || "tel" === elem.type || "url" === elem.type || "password" === elem.type) || "textarea" === nodeName || "true" === elem.contentEditable);
	}
	var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode, activeElement = null, activeElementInst = null, lastSelection = null, mouseDown = !1;
	function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
		var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : 9 === nativeEventTarget.nodeType ? nativeEventTarget : nativeEventTarget.ownerDocument;
		mouseDown || null == activeElement || activeElement !== getActiveElement(doc) || (doc = activeElement, "selectionStart" in doc && hasSelectionCapabilities(doc) ? doc = {
			start: doc.selectionStart,
			end: doc.selectionEnd
		} : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
			anchorNode: doc.anchorNode,
			anchorOffset: doc.anchorOffset,
			focusNode: doc.focusNode,
			focusOffset: doc.focusOffset
		}), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent("onSelect", "select", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
			event: nativeEvent,
			listeners: doc
		}), nativeEvent.target = activeElement)));
	}
	function makePrefixMap(styleProp, eventName) {
		var prefixes = {};
		prefixes[styleProp.toLowerCase()] = eventName.toLowerCase();
		prefixes["Webkit" + styleProp] = "webkit" + eventName;
		prefixes["Moz" + styleProp] = "moz" + eventName;
		return prefixes;
	}
	var vendorPrefixes = {
		animationend: makePrefixMap("Animation", "AnimationEnd"),
		animationiteration: makePrefixMap("Animation", "AnimationIteration"),
		animationstart: makePrefixMap("Animation", "AnimationStart"),
		transitionrun: makePrefixMap("Transition", "TransitionRun"),
		transitionstart: makePrefixMap("Transition", "TransitionStart"),
		transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
		transitionend: makePrefixMap("Transition", "TransitionEnd")
	}, prefixedEventNames = {}, style = {};
	canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
	function getVendorPrefixedEventName(eventName) {
		if (prefixedEventNames[eventName]) return prefixedEventNames[eventName];
		if (!vendorPrefixes[eventName]) return eventName;
		var prefixMap = vendorPrefixes[eventName], styleProp;
		for (styleProp in prefixMap) if (prefixMap.hasOwnProperty(styleProp) && styleProp in style) return prefixedEventNames[eventName] = prefixMap[styleProp];
		return eventName;
	}
	var ANIMATION_END = getVendorPrefixedEventName("animationend"), ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration"), ANIMATION_START = getVendorPrefixedEventName("animationstart"), TRANSITION_RUN = getVendorPrefixedEventName("transitionrun"), TRANSITION_START = getVendorPrefixedEventName("transitionstart"), TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel"), TRANSITION_END = getVendorPrefixedEventName("transitionend"), topLevelEventsToReactNames = /* @__PURE__ */ new Map(), simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	simpleEventPluginEvents.push("scrollEnd");
	function registerSimpleEvent(domEventName, reactName) {
		topLevelEventsToReactNames.set(domEventName, reactName);
		registerTwoPhaseEvent(reactName, [domEventName]);
	}
	var globalClientIdCounter$1 = 0;
	function getViewTransitionName(props, instance) {
		if (null != props.name && "auto" !== props.name) return props.name;
		if (null !== instance.autoName) return instance.autoName;
		props = pendingEffectsRoot.identifierPrefix;
		var globalClientId = globalClientIdCounter$1++;
		props = "_" + props + "t_" + globalClientId.toString(32) + "_";
		return instance.autoName = props;
	}
	function getClassNameByType(classByType) {
		if (null == classByType || "string" === typeof classByType) return classByType;
		var className = null, activeTypes = pendingTransitionTypes;
		if (null !== activeTypes) for (var i = 0; i < activeTypes.length; i++) {
			var match = classByType[activeTypes[i]];
			if (null != match) {
				if ("none" === match) return "none";
				className = null == className ? match : className + (" " + match);
			}
		}
		return null == className ? classByType.default : className;
	}
	function getViewTransitionClassName(defaultClass, eventClass) {
		defaultClass = getClassNameByType(defaultClass);
		eventClass = getClassNameByType(eventClass);
		return null == eventClass ? "auto" === defaultClass ? null : defaultClass : "auto" === eventClass ? null : eventClass;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	}, concurrentQueues = [], concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = 0;
	function finishQueueingConcurrentUpdates() {
		for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0; i < endIndex;) {
			var fiber = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var queue = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var update = concurrentQueues[i];
			concurrentQueues[i++] = null;
			var lane = concurrentQueues[i];
			concurrentQueues[i++] = null;
			if (null !== queue && null !== update) {
				var pending = queue.pending;
				null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
				queue.pending = update;
			}
			0 !== lane && markUpdateLaneFromFiberToRoot(fiber, update, lane);
		}
	}
	function enqueueUpdate$1(fiber, queue, update, lane) {
		concurrentQueues[concurrentQueuesIndex++] = fiber;
		concurrentQueues[concurrentQueuesIndex++] = queue;
		concurrentQueues[concurrentQueuesIndex++] = update;
		concurrentQueues[concurrentQueuesIndex++] = lane;
		concurrentlyUpdatedLanes |= lane;
		fiber.lanes |= lane;
		fiber = fiber.alternate;
		null !== fiber && (fiber.lanes |= lane);
	}
	function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
		enqueueUpdate$1(fiber, queue, update, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function enqueueConcurrentRenderForLane(fiber, lane) {
		enqueueUpdate$1(fiber, null, null, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
		sourceFiber.lanes |= lane;
		var alternate = sourceFiber.alternate;
		null !== alternate && (alternate.lanes |= lane);
		for (var isHidden = !1, parent = sourceFiber.return; null !== parent;) parent.childLanes |= lane, alternate = parent.alternate, null !== alternate && (alternate.childLanes |= lane), 22 === parent.tag && (sourceFiber = parent.stateNode, null === sourceFiber || sourceFiber._visibility & 1 || (isHidden = !0)), sourceFiber = parent, parent = parent.return;
		return 3 === sourceFiber.tag ? (parent = sourceFiber.stateNode, isHidden && null !== update && (isHidden = 31 - clz32(lane), sourceFiber = parent.hiddenUpdates, alternate = sourceFiber[isHidden], null === alternate ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent) : null;
	}
	function getRootForUpdatedFiber(sourceFiber) {
		if (50 < nestedUpdateCount) throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage(185));
		for (var parent = sourceFiber.return; null !== parent;) sourceFiber = parent, parent = sourceFiber.return;
		return 3 === sourceFiber.tag ? sourceFiber.stateNode : null;
	}
	var emptyContextObject = {};
	function FiberNode(tag, pendingProps, key, mode) {
		this.tag = tag;
		this.key = key;
		this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
		this.index = 0;
		this.refCleanup = this.ref = null;
		this.pendingProps = pendingProps;
		this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
		this.mode = mode;
		this.subtreeFlags = this.flags = 0;
		this.deletions = null;
		this.childLanes = this.lanes = 0;
		this.alternate = null;
	}
	function createFiberImplClass(tag, pendingProps, key, mode) {
		return new FiberNode(tag, pendingProps, key, mode);
	}
	function shouldConstruct(Component) {
		Component = Component.prototype;
		return !(!Component || !Component.isReactComponent);
	}
	function createWorkInProgress(current, pendingProps) {
		var workInProgress = current.alternate;
		null === workInProgress ? (workInProgress = createFiberImplClass(current.tag, pendingProps, current.key, current.mode), workInProgress.elementType = current.elementType, workInProgress.type = current.type, workInProgress.stateNode = current.stateNode, workInProgress.alternate = current, current.alternate = workInProgress) : (workInProgress.pendingProps = pendingProps, workInProgress.type = current.type, workInProgress.flags = 0, workInProgress.subtreeFlags = 0, workInProgress.deletions = null);
		workInProgress.flags = current.flags & 0x47f00000;
		workInProgress.childLanes = current.childLanes;
		workInProgress.lanes = current.lanes;
		workInProgress.child = current.child;
		workInProgress.memoizedProps = current.memoizedProps;
		workInProgress.memoizedState = current.memoizedState;
		workInProgress.updateQueue = current.updateQueue;
		pendingProps = current.dependencies;
		workInProgress.dependencies = null === pendingProps ? null : {
			lanes: pendingProps.lanes,
			firstContext: pendingProps.firstContext
		};
		workInProgress.sibling = current.sibling;
		workInProgress.index = current.index;
		workInProgress.ref = current.ref;
		workInProgress.refCleanup = current.refCleanup;
		return workInProgress;
	}
	function resetWorkInProgress(workInProgress, renderLanes) {
		workInProgress.flags &= 0x47f00002;
		var current = workInProgress.alternate;
		null === current ? (workInProgress.childLanes = 0, workInProgress.lanes = renderLanes, workInProgress.child = null, workInProgress.subtreeFlags = 0, workInProgress.memoizedProps = null, workInProgress.memoizedState = null, workInProgress.updateQueue = null, workInProgress.dependencies = null, workInProgress.stateNode = null) : (workInProgress.childLanes = current.childLanes, workInProgress.lanes = current.lanes, workInProgress.child = current.child, workInProgress.subtreeFlags = 0, workInProgress.deletions = null, workInProgress.memoizedProps = current.memoizedProps, workInProgress.memoizedState = current.memoizedState, workInProgress.updateQueue = current.updateQueue, workInProgress.type = current.type, renderLanes = current.dependencies, workInProgress.dependencies = null === renderLanes ? null : {
			lanes: renderLanes.lanes,
			firstContext: renderLanes.firstContext
		});
		return workInProgress;
	}
	function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
		var fiberTag = 0;
		owner = type;
		if ("function" === typeof owner) shouldConstruct(owner) && (fiberTag = 1);
		else if ("string" === typeof owner) fiberTag = isHostHoistableType(type, pendingProps, contextStackCursor.current) ? 26 : "html" === type || "head" === type || "body" === type ? 27 : 5;
		else a: switch (owner) {
			case REACT_ACTIVITY_TYPE: return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
			case REACT_FRAGMENT_TYPE: return createFiberFromFragment(pendingProps.children, mode, lanes, key);
			case REACT_STRICT_MODE_TYPE:
				fiberTag = 8;
				mode |= 24;
				break;
			case REACT_PROFILER_TYPE: return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
			case REACT_SUSPENSE_TYPE: return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
			case REACT_SUSPENSE_LIST_TYPE: return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
			case REACT_LEGACY_HIDDEN_TYPE:
			case REACT_VIEW_TRANSITION_TYPE: return type = mode | 32, type = createFiberImplClass(30, pendingProps, key, type), type.elementType = REACT_VIEW_TRANSITION_TYPE, type.lanes = lanes, type.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, type;
			default:
				if ("object" === typeof owner && null !== owner) switch (owner.$$typeof) {
					case REACT_CONTEXT_TYPE:
						fiberTag = 10;
						break a;
					case REACT_CONSUMER_TYPE:
						fiberTag = 9;
						break a;
					case REACT_FORWARD_REF_TYPE:
						fiberTag = 11;
						break a;
					case REACT_MEMO_TYPE:
						fiberTag = 14;
						break a;
					case REACT_LAZY_TYPE:
						fiberTag = 16;
						owner = null;
						break a;
				}
				fiberTag = 29;
				pendingProps = Error(formatProdErrorMessage(130, null === type ? "null" : typeof type, ""));
				owner = null;
		}
		key = createFiberImplClass(fiberTag, pendingProps, key, mode);
		key.elementType = type;
		key.type = owner;
		key.lanes = lanes;
		return key;
	}
	function createFiberFromFragment(elements, mode, lanes, key) {
		elements = createFiberImplClass(7, elements, key, mode);
		elements.lanes = lanes;
		return elements;
	}
	function createFiberFromText(content, mode, lanes) {
		content = createFiberImplClass(6, content, null, mode);
		content.lanes = lanes;
		return content;
	}
	function createFiberFromDehydratedFragment(dehydratedNode) {
		var fiber = createFiberImplClass(18, null, null, 0);
		fiber.stateNode = dehydratedNode;
		return fiber;
	}
	function createFiberFromPortal(portal, mode, lanes) {
		mode = createFiberImplClass(4, null !== portal.children ? portal.children : [], portal.key, mode);
		mode.lanes = lanes;
		mode.stateNode = {
			containerInfo: portal.containerInfo,
			pendingChildren: null,
			implementation: portal.implementation
		};
		return mode;
	}
	var CapturedStacks = /* @__PURE__ */ new WeakMap();
	function createCapturedValueAtFiber(value, source) {
		if ("object" === typeof value && null !== value) {
			var existing = CapturedStacks.get(value);
			if (void 0 !== existing) return existing;
			source = {
				value,
				source,
				stack: getStackByFiberInDevAndProd(source)
			};
			CapturedStacks.set(value, source);
			return source;
		}
		return {
			value,
			source,
			stack: getStackByFiberInDevAndProd(source)
		};
	}
	var forkStack = [], forkStackIndex = 0, treeForkProvider = null, treeForkCount = 0, idStack = [], idStackIndex = 0, treeContextProvider = null, treeContextId = 1, treeContextOverflow = "";
	function pushTreeFork(workInProgress, totalChildren) {
		forkStack[forkStackIndex++] = treeForkCount;
		forkStack[forkStackIndex++] = treeForkProvider;
		treeForkProvider = workInProgress;
		treeForkCount = totalChildren;
	}
	function pushTreeId(workInProgress, totalChildren, index) {
		idStack[idStackIndex++] = treeContextId;
		idStack[idStackIndex++] = treeContextOverflow;
		idStack[idStackIndex++] = treeContextProvider;
		treeContextProvider = workInProgress;
		var baseIdWithLeadingBit = treeContextId;
		workInProgress = treeContextOverflow;
		var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
		baseIdWithLeadingBit &= ~(1 << baseLength);
		index += 1;
		var length = 32 - clz32(totalChildren) + baseLength;
		if (30 < length) {
			var numberOfOverflowBits = baseLength - baseLength % 5;
			length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
			baseIdWithLeadingBit >>= numberOfOverflowBits;
			baseLength -= numberOfOverflowBits;
			treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index << baseLength | baseIdWithLeadingBit;
			treeContextOverflow = length + workInProgress;
		} else treeContextId = 1 << length | index << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress;
	}
	function pushMaterializedTreeId(workInProgress) {
		null !== workInProgress.return && (pushTreeFork(workInProgress, 1), pushTreeId(workInProgress, 1, 0));
	}
	function popTreeContext(workInProgress) {
		for (; workInProgress === treeForkProvider;) treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
		for (; workInProgress === treeContextProvider;) treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
	}
	function restoreSuspendedTreeContext(workInProgress, suspendedContext) {
		idStack[idStackIndex++] = treeContextId;
		idStack[idStackIndex++] = treeContextOverflow;
		idStack[idStackIndex++] = treeContextProvider;
		treeContextId = suspendedContext.id;
		treeContextOverflow = suspendedContext.overflow;
		treeContextProvider = workInProgress;
	}
	var hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = !1, hydrationErrors = null, rootOrSingletonContext = !1, HydrationMismatchException = Error(formatProdErrorMessage(519));
	function throwOnHydrationMismatch(fiber) {
		queueHydrationError(createCapturedValueAtFiber(Error(formatProdErrorMessage(418, 1 < arguments.length && void 0 !== arguments[1] && arguments[1] ? "text" : "HTML", "")), fiber));
		throw HydrationMismatchException;
	}
	function prepareToHydrateHostInstance(fiber) {
		var instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
		instance[internalInstanceKey] = fiber;
		instance[internalPropsKey] = props;
		switch (type) {
			case "dialog":
				listenToNonDelegatedEvent("cancel", instance);
				listenToNonDelegatedEvent("close", instance);
				break;
			case "iframe":
			case "object":
			case "embed":
				listenToNonDelegatedEvent("load", instance);
				break;
			case "video":
			case "audio":
				for (type = 0; type < mediaEventTypes.length; type++) listenToNonDelegatedEvent(mediaEventTypes[type], instance);
				break;
			case "source":
				listenToNonDelegatedEvent("error", instance);
				break;
			case "img":
			case "image":
			case "link":
				listenToNonDelegatedEvent("error", instance);
				listenToNonDelegatedEvent("load", instance);
				break;
			case "details":
				listenToNonDelegatedEvent("toggle", instance);
				break;
			case "input":
				listenToNonDelegatedEvent("invalid", instance);
				initInput(instance, props.value, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name, !0);
				break;
			case "select":
				listenToNonDelegatedEvent("invalid", instance);
				break;
			case "textarea": listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children);
		}
		type = props.children;
		"string" !== typeof type && "number" !== typeof type && "bigint" !== typeof type || instance.textContent === "" + type || !0 === props.suppressHydrationWarning || checkForUnmatchedText(instance.textContent, type) ? (null != props.popover && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), null != props.onScroll && listenToNonDelegatedEvent("scroll", instance), null != props.onScrollEnd && listenToNonDelegatedEvent("scrollend", instance), null != props.onClick && (instance.onclick = noop$1), instance = !0) : instance = !1;
		instance || throwOnHydrationMismatch(fiber, !0);
	}
	function popToNextHostParent(fiber) {
		for (hydrationParentFiber = fiber.return; hydrationParentFiber;) switch (hydrationParentFiber.tag) {
			case 5:
			case 31:
			case 13:
				rootOrSingletonContext = !1;
				return;
			case 27:
			case 3:
				rootOrSingletonContext = !0;
				return;
			default: hydrationParentFiber = hydrationParentFiber.return;
		}
	}
	function popHydrationState(fiber) {
		if (fiber !== hydrationParentFiber) return !1;
		if (!isHydrating) return popToNextHostParent(fiber), isHydrating = !0, !1;
		var tag = fiber.tag, JSCompiler_temp;
		if (JSCompiler_temp = 3 !== tag && 27 !== tag) {
			if (JSCompiler_temp = 5 === tag) JSCompiler_temp = fiber.type, JSCompiler_temp = !("form" !== JSCompiler_temp && "button" !== JSCompiler_temp) || shouldSetTextContent(fiber.type, fiber.memoizedProps);
			JSCompiler_temp = !JSCompiler_temp;
		}
		JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber);
		popToNextHostParent(fiber);
		if (13 === tag) {
			fiber = fiber.memoizedState;
			fiber = null !== fiber ? fiber.dehydrated : null;
			if (!fiber) throw Error(formatProdErrorMessage(317));
			nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
		} else if (31 === tag) {
			fiber = fiber.memoizedState;
			fiber = null !== fiber ? fiber.dehydrated : null;
			if (!fiber) throw Error(formatProdErrorMessage(317));
			nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
		} else 27 === tag ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
		return !0;
	}
	function resetHydrationState() {
		nextHydratableInstance = hydrationParentFiber = null;
		isHydrating = !1;
	}
	function upgradeHydrationErrorsToRecoverable() {
		var queuedErrors = hydrationErrors;
		null !== queuedErrors && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, queuedErrors), hydrationErrors = null);
		return queuedErrors;
	}
	function queueHydrationError(error) {
		null === hydrationErrors ? hydrationErrors = [error] : hydrationErrors.push(error);
	}
	var valueCursor = createCursor(null), currentlyRenderingFiber$1 = null, lastContextDependency = null;
	function pushProvider(providerFiber, context, nextValue) {
		push(valueCursor, context._currentValue);
		context._currentValue = nextValue;
	}
	function popProvider(context) {
		context._currentValue = valueCursor.current;
		pop(valueCursor);
	}
	function scheduleContextWorkOnParentPath(parent, renderLanes, propagationRoot) {
		for (; null !== parent;) {
			var alternate = parent.alternate;
			(parent.childLanes & renderLanes) !== renderLanes ? (parent.childLanes |= renderLanes, null !== alternate && (alternate.childLanes |= renderLanes)) : null !== alternate && (alternate.childLanes & renderLanes) !== renderLanes && (alternate.childLanes |= renderLanes);
			if (parent === propagationRoot) break;
			parent = parent.return;
		}
	}
	function propagateContextChanges(workInProgress, contexts, renderLanes, forcePropagateEntireTree) {
		var fiber = workInProgress.child;
		null !== fiber && (fiber.return = workInProgress);
		for (; null !== fiber;) {
			var list = fiber.dependencies;
			if (null !== list) {
				var nextFiber = fiber.child;
				list = list.firstContext;
				a: for (; null !== list;) {
					var dependency = list;
					list = fiber;
					for (var i = 0; i < contexts.length; i++) if (dependency.context === contexts[i]) {
						list.lanes |= renderLanes;
						dependency = list.alternate;
						null !== dependency && (dependency.lanes |= renderLanes);
						scheduleContextWorkOnParentPath(list.return, renderLanes, workInProgress);
						forcePropagateEntireTree || (nextFiber = null);
						break a;
					}
					list = dependency.next;
				}
			} else if (18 === fiber.tag) {
				nextFiber = fiber.return;
				if (null === nextFiber) throw Error(formatProdErrorMessage(341));
				nextFiber.lanes |= renderLanes;
				list = nextFiber.alternate;
				null !== list && (list.lanes |= renderLanes);
				scheduleContextWorkOnParentPath(nextFiber, renderLanes, workInProgress);
				nextFiber = null;
			} else 13 === fiber.tag && null !== fiber.memoizedState && null === fiber.memoizedState.dehydrated ? (fiber.lanes |= renderLanes, nextFiber = fiber.alternate, null !== nextFiber && (nextFiber.lanes |= renderLanes), scheduleContextWorkOnParentPath(fiber.return, renderLanes, workInProgress), nextFiber = fiber.child, nextFiber = null !== nextFiber ? nextFiber.sibling : null) : nextFiber = fiber.child;
			if (null !== nextFiber) nextFiber.return = fiber;
			else for (nextFiber = fiber; null !== nextFiber;) {
				if (nextFiber === workInProgress) {
					nextFiber = null;
					break;
				}
				fiber = nextFiber.sibling;
				if (null !== fiber) {
					fiber.return = nextFiber.return;
					nextFiber = fiber;
					break;
				}
				nextFiber = nextFiber.return;
			}
			fiber = nextFiber;
		}
	}
	function propagateParentContextChanges(current, workInProgress, renderLanes, forcePropagateEntireTree) {
		current = null;
		for (var parent = workInProgress, isInsidePropagationBailout = !1; null !== parent;) {
			if (!isInsidePropagationBailout) {
				if (0 !== (parent.flags & 524288)) isInsidePropagationBailout = !0;
				else if (0 !== (parent.flags & 262144)) break;
			}
			if (10 === parent.tag) {
				var currentParent = parent.alternate;
				if (null === currentParent) throw Error(formatProdErrorMessage(387));
				currentParent = currentParent.memoizedProps;
				if (null !== currentParent) {
					var context = parent.type;
					objectIs(parent.pendingProps.value, currentParent.value) || (null !== current ? current.push(context) : current = [context]);
				}
			} else if (parent === hostTransitionProviderCursor.current) {
				currentParent = parent.alternate;
				if (null === currentParent) throw Error(formatProdErrorMessage(387));
				currentParent.memoizedState.memoizedState !== parent.memoizedState.memoizedState && (null !== current ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
			}
			parent = parent.return;
		}
		null !== current && propagateContextChanges(workInProgress, current, renderLanes, forcePropagateEntireTree);
		workInProgress.flags |= 262144;
		return null !== current;
	}
	function checkIfContextChanged(currentDependencies) {
		for (currentDependencies = currentDependencies.firstContext; null !== currentDependencies;) {
			if (!objectIs(currentDependencies.context._currentValue, currentDependencies.memoizedValue)) return !0;
			currentDependencies = currentDependencies.next;
		}
		return !1;
	}
	function prepareToReadContext(workInProgress) {
		currentlyRenderingFiber$1 = workInProgress;
		lastContextDependency = null;
		workInProgress = workInProgress.dependencies;
		null !== workInProgress && (workInProgress.firstContext = null);
	}
	function readContext(context) {
		return readContextForConsumer(currentlyRenderingFiber$1, context);
	}
	function readContextDuringReconciliation(consumer, context) {
		null === currentlyRenderingFiber$1 && prepareToReadContext(consumer);
		return readContextForConsumer(consumer, context);
	}
	function readContextForConsumer(consumer, context) {
		var value = context._currentValue;
		context = {
			context,
			memoizedValue: value,
			next: null
		};
		if (null === lastContextDependency) {
			if (null === consumer) throw Error(formatProdErrorMessage(308));
			lastContextDependency = context;
			consumer.dependencies = {
				lanes: 0,
				firstContext: context
			};
			consumer.flags |= 524288;
		} else lastContextDependency = lastContextDependency.next = context;
		return value;
	}
	var AbortControllerLocal = "undefined" !== typeof AbortController ? AbortController : function() {
		var listeners = [], signal = this.signal = {
			aborted: !1,
			addEventListener: function(type, listener) {
				listeners.push(listener);
			}
		};
		this.abort = function() {
			signal.aborted = !0;
			listeners.forEach(function(listener) {
				return listener();
			});
		};
	}, scheduleCallback$2 = Scheduler.unstable_scheduleCallback, NormalPriority = Scheduler.unstable_NormalPriority, CacheContext = {
		$$typeof: REACT_CONTEXT_TYPE,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function createCache() {
		return {
			controller: new AbortControllerLocal(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function releaseCache(cache) {
		cache.refCount--;
		0 === cache.refCount && scheduleCallback$2(NormalPriority, function() {
			cache.controller.abort();
		});
	}
	function queueTransitionTypes(root, transitionTypes) {
		if (0 !== (root.pendingLanes & 4194048)) {
			var queued = root.transitionTypes;
			null === queued && (queued = root.transitionTypes = []);
			for (root = 0; root < transitionTypes.length; root++) {
				var transitionType = transitionTypes[root];
				-1 === queued.indexOf(transitionType) && queued.push(transitionType);
			}
		}
	}
	var entangledTransitionTypes = null;
	function claimQueuedTransitionTypes(root) {
		var claimed = root.transitionTypes;
		root.transitionTypes = null;
		return claimed;
	}
	var currentEntangledListeners = null, currentEntangledPendingCount = 0, currentEntangledLane = 0, currentEntangledActionThenable = null;
	function entangleAsyncAction(transition, thenable) {
		if (null === currentEntangledListeners) {
			var entangledListeners = currentEntangledListeners = [];
			currentEntangledPendingCount = 0;
			currentEntangledLane = requestTransitionLane();
			currentEntangledActionThenable = {
				status: "pending",
				value: void 0,
				then: function(resolve) {
					entangledListeners.push(resolve);
				}
			};
		}
		currentEntangledPendingCount++;
		thenable.then(pingEngtangledActionScope, pingEngtangledActionScope);
		return thenable;
	}
	function pingEngtangledActionScope() {
		if (0 === --currentEntangledPendingCount && (entangledTransitionTypes = null, null !== currentEntangledListeners)) {
			null !== currentEntangledActionThenable && (currentEntangledActionThenable.status = "fulfilled");
			var listeners = currentEntangledListeners;
			currentEntangledListeners = null;
			currentEntangledLane = 0;
			currentEntangledActionThenable = null;
			for (var i = 0; i < listeners.length; i++) (0, listeners[i])();
		}
	}
	function chainThenableValue(thenable, result) {
		var listeners = [], thenableWithOverride = {
			status: "pending",
			value: null,
			reason: null,
			then: function(resolve) {
				listeners.push(resolve);
			}
		};
		thenable.then(function() {
			thenableWithOverride.status = "fulfilled";
			thenableWithOverride.value = result;
			for (var i = 0; i < listeners.length; i++) (0, listeners[i])(result);
		}, function(error) {
			thenableWithOverride.status = "rejected";
			thenableWithOverride.reason = error;
			for (error = 0; error < listeners.length; error++) (0, listeners[error])(void 0);
		});
		return thenableWithOverride;
	}
	var prevOnStartTransitionFinish = ReactSharedInternals.S;
	ReactSharedInternals.S = function(transition, returnValue) {
		globalMostRecentTransitionTime = now();
		"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && entangleAsyncAction(transition, returnValue);
		if (null !== entangledTransitionTypes) for (var root$28 = firstScheduledRoot; null !== root$28;) queueTransitionTypes(root$28, entangledTransitionTypes), root$28 = root$28.next;
		root$28 = transition.types;
		if (null !== root$28) {
			for (var root$29 = firstScheduledRoot; null !== root$29;) queueTransitionTypes(root$29, root$28), root$29 = root$29.next;
			if (0 !== currentEntangledLane) {
				root$29 = entangledTransitionTypes;
				null === root$29 && (root$29 = entangledTransitionTypes = []);
				for (var i = 0; i < root$28.length; i++) {
					var transitionType = root$28[i];
					-1 === root$29.indexOf(transitionType) && root$29.push(transitionType);
				}
			}
		}
		null !== prevOnStartTransitionFinish && prevOnStartTransitionFinish(transition, returnValue);
	};
	var resumedCache = createCursor(null);
	function peekCacheFromPool() {
		var cacheResumedFromPreviousRender = resumedCache.current;
		return null !== cacheResumedFromPreviousRender ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
	}
	function pushTransition(offscreenWorkInProgress, prevCachePool) {
		null === prevCachePool ? push(resumedCache, resumedCache.current) : push(resumedCache, prevCachePool.pool);
	}
	function getSuspendedCache() {
		var cacheFromPool = peekCacheFromPool();
		return null === cacheFromPool ? null : {
			parent: CacheContext._currentValue,
			pool: cacheFromPool
		};
	}
	var SuspenseException = Error(formatProdErrorMessage(460)), SuspenseyCommitException = Error(formatProdErrorMessage(474)), SuspenseActionException = Error(formatProdErrorMessage(542)), noopSuspenseyCommitThenable = { then: function() {} };
	function isThenableResolved(thenable) {
		thenable = thenable.status;
		return "fulfilled" === thenable || "rejected" === thenable;
	}
	function trackUsedThenable(thenableState, thenable, index) {
		index = thenableState[index];
		void 0 === index ? thenableState.push(thenable) : index !== thenable && (thenable.then(noop$1, noop$1), thenable = index);
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected":
				thenableState = thenable.reason;
				checkIfUseWrappedInAsyncCatch(thenableState);
				if (void 0 === thenableState && !("reason" in thenable)) throw Error(formatProdErrorMessage(600));
				throw thenableState;
			default:
				if ("string" === typeof thenable.status) thenable.then(noop$1, noop$1);
				else {
					thenableState = workInProgressRoot;
					if (null !== thenableState && 100 < thenableState.shellSuspendCounter) throw Error(formatProdErrorMessage(482));
					thenableState = thenable;
					thenableState.status = "pending";
					thenableState.then(function(fulfilledValue) {
						if ("pending" === thenable.status) {
							var fulfilledThenable = thenable;
							fulfilledThenable.status = "fulfilled";
							fulfilledThenable.value = fulfilledValue;
						}
					}, function(error) {
						if ("pending" === thenable.status) {
							var rejectedThenable = thenable;
							rejectedThenable.status = "rejected";
							rejectedThenable.reason = error;
						}
					});
				}
				switch (thenable.status) {
					case "fulfilled": return thenable.value;
					case "rejected": throw thenableState = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState), thenableState;
				}
				suspendedThenable = thenable;
				throw SuspenseException;
		}
	}
	function resolveLazy(lazyType) {
		try {
			return (0, lazyType._init)(lazyType._payload);
		} catch (x) {
			if (null !== x && "object" === typeof x && "function" === typeof x.then) throw suspendedThenable = x, SuspenseException;
			throw x;
		}
	}
	var suspendedThenable = null;
	function getSuspendedThenable() {
		if (null === suspendedThenable) throw Error(formatProdErrorMessage(459));
		var thenable = suspendedThenable;
		suspendedThenable = null;
		return thenable;
	}
	function checkIfUseWrappedInAsyncCatch(rejectedReason) {
		if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException) throw Error(formatProdErrorMessage(483));
	}
	var thenableState$1 = null, thenableIndexCounter$1 = 0;
	function unwrapThenable(thenable) {
		var index = thenableIndexCounter$1;
		thenableIndexCounter$1 += 1;
		null === thenableState$1 && (thenableState$1 = []);
		return trackUsedThenable(thenableState$1, thenable, index);
	}
	function coerceRef(workInProgress, element) {
		element = element.props.ref;
		workInProgress.ref = void 0 !== element ? element : null;
	}
	function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
		if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE) throw Error(formatProdErrorMessage(525));
		returnFiber = Object.prototype.toString.call(newChild);
		throw Error(formatProdErrorMessage(31, "[object Object]" === returnFiber ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber));
	}
	function createChildReconciler(shouldTrackSideEffects) {
		function deleteChild(returnFiber, childToDelete) {
			if (shouldTrackSideEffects) {
				var deletions = returnFiber.deletions;
				null === deletions ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
			}
		}
		function deleteRemainingChildren(returnFiber, currentFirstChild) {
			if (!shouldTrackSideEffects) return null;
			for (; null !== currentFirstChild;) deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
			return null;
		}
		function mapRemainingChildren(currentFirstChild) {
			for (var existingChildren = /* @__PURE__ */ new Map(); null !== currentFirstChild;) null === currentFirstChild.key ? existingChildren.set(currentFirstChild.index, currentFirstChild) : existingChildren.set(currentFirstChild.key, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
			return existingChildren;
		}
		function useFiber(fiber, pendingProps) {
			fiber = createWorkInProgress(fiber, pendingProps);
			fiber.index = 0;
			fiber.sibling = null;
			return fiber;
		}
		function placeChild(newFiber, lastPlacedIndex, newIndex) {
			newFiber.index = newIndex;
			if (!shouldTrackSideEffects) return newFiber.flags |= 1048576, lastPlacedIndex;
			newIndex = newFiber.alternate;
			if (null !== newIndex) return newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 2, lastPlacedIndex) : newIndex;
			newFiber.flags |= 0x8000002;
			return lastPlacedIndex;
		}
		function placeSingleChild(newFiber) {
			shouldTrackSideEffects && null === newFiber.alternate && (newFiber.flags |= 0x8000002);
			return newFiber;
		}
		function updateTextNode(returnFiber, current, textContent, lanes) {
			if (null === current || 6 !== current.tag) return current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current;
			current = useFiber(current, textContent);
			current.return = returnFiber;
			return current;
		}
		function updateElement(returnFiber, current, element, lanes) {
			var elementType = element.type;
			if (elementType === REACT_FRAGMENT_TYPE) return returnFiber = updateFragment(returnFiber, current, element.props.children, lanes, element.key), coerceRef(returnFiber, element), returnFiber;
			if (null !== current && (current.elementType === elementType || "object" === typeof elementType && null !== elementType && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type)) return current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current;
			current = createFiberFromTypeAndProps(element.type, element.key, element.props, null, returnFiber.mode, lanes);
			coerceRef(current, element);
			current.return = returnFiber;
			return current;
		}
		function updatePortal(returnFiber, current, portal, lanes) {
			if (null === current || 4 !== current.tag || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation) return current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current;
			current = useFiber(current, portal.children || []);
			current.return = returnFiber;
			return current;
		}
		function updateFragment(returnFiber, current, fragment, lanes, key) {
			if (null === current || 7 !== current.tag) return current = createFiberFromFragment(fragment, returnFiber.mode, lanes, key), current.return = returnFiber, current;
			current = useFiber(current, fragment);
			current.return = returnFiber;
			return current;
		}
		function createChild(returnFiber, newChild, lanes) {
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return newChild = createFiberFromText("" + newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
					case REACT_PORTAL_TYPE: return newChild = createFiberFromPortal(newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), createChild(returnFiber, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return newChild = createFiberFromFragment(newChild, returnFiber.mode, lanes, null), newChild.return = returnFiber, newChild;
				if ("function" === typeof newChild.then) return createChild(returnFiber, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return createChild(returnFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function updateSlot(returnFiber, oldFiber, newChild, lanes) {
			var key = null !== oldFiber ? oldFiber.key : null;
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return null !== key ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
					case REACT_PORTAL_TYPE: return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), updateSlot(returnFiber, oldFiber, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return null !== key ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
				if ("function" === typeof newChild.then) return updateSlot(returnFiber, oldFiber, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return updateSlot(returnFiber, oldFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
			if ("string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild) return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE: return existingChildren = existingChildren.get(null === newChild.key ? newIdx : newChild.key) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
					case REACT_PORTAL_TYPE: return existingChildren = existingChildren.get(null === newChild.key ? newIdx : newChild.key) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes);
				}
				if (isArrayImpl(newChild) || getIteratorFn(newChild)) return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
				if ("function" === typeof newChild.then) return updateFromMap(existingChildren, returnFiber, newIdx, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return updateFromMap(existingChildren, returnFiber, newIdx, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return null;
		}
		function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
			for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null; null !== oldFiber && newIdx < newChildren.length; newIdx++) {
				oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
				var newFiber = updateSlot(returnFiber, oldFiber, newChildren[newIdx], lanes);
				if (null === newFiber) {
					null === oldFiber && (oldFiber = nextOldFiber);
					break;
				}
				shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
				currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
				null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
				previousNewFiber = newFiber;
				oldFiber = nextOldFiber;
			}
			if (newIdx === newChildren.length) return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
			if (null === oldFiber) {
				for (; newIdx < newChildren.length; newIdx++) oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), null !== oldFiber && (currentFirstChild = placeChild(oldFiber, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
				isHydrating && pushTreeFork(returnFiber, newIdx);
				return resultingFirstChild;
			}
			for (oldFiber = mapRemainingChildren(oldFiber); newIdx < newChildren.length; newIdx++) nextOldFiber = updateFromMap(oldFiber, returnFiber, newIdx, newChildren[newIdx], lanes), null !== nextOldFiber && (shouldTrackSideEffects && (newFiber = nextOldFiber.alternate, null !== newFiber && oldFiber.delete(null === newFiber.key ? newIdx : newFiber.key)), currentFirstChild = placeChild(nextOldFiber, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
			shouldTrackSideEffects && oldFiber.forEach(function(child) {
				return deleteChild(returnFiber, child);
			});
			isHydrating && pushTreeFork(returnFiber, newIdx);
			return resultingFirstChild;
		}
		function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
			if (null == newChildren) throw Error(formatProdErrorMessage(151));
			for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next(); null !== oldFiber && !step.done; newIdx++, step = newChildren.next()) {
				oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
				var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
				if (null === newFiber) {
					null === oldFiber && (oldFiber = nextOldFiber);
					break;
				}
				shouldTrackSideEffects && oldFiber && null === newFiber.alternate && deleteChild(returnFiber, oldFiber);
				currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
				null === previousNewFiber ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
				previousNewFiber = newFiber;
				oldFiber = nextOldFiber;
			}
			if (step.done) return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
			if (null === oldFiber) {
				for (; !step.done; newIdx++, step = newChildren.next()) step = createChild(returnFiber, step.value, lanes), null !== step && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
				isHydrating && pushTreeFork(returnFiber, newIdx);
				return resultingFirstChild;
			}
			for (oldFiber = mapRemainingChildren(oldFiber); !step.done; newIdx++, step = newChildren.next()) step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), null !== step && (shouldTrackSideEffects && (nextOldFiber = step.alternate, null !== nextOldFiber && oldFiber.delete(null === nextOldFiber.key ? newIdx : nextOldFiber.key)), currentFirstChild = placeChild(step, currentFirstChild, newIdx), null === previousNewFiber ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
			shouldTrackSideEffects && oldFiber.forEach(function(child) {
				return deleteChild(returnFiber, child);
			});
			isHydrating && pushTreeFork(returnFiber, newIdx);
			return resultingFirstChild;
		}
		function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
			"object" === typeof newChild && null !== newChild && newChild.type === REACT_FRAGMENT_TYPE && null === newChild.key && void 0 === newChild.props.ref && (newChild = newChild.props.children);
			if ("object" === typeof newChild && null !== newChild) {
				switch (newChild.$$typeof) {
					case REACT_ELEMENT_TYPE:
						a: {
							for (var key = newChild.key; null !== currentFirstChild;) {
								if (currentFirstChild.key === key) {
									key = newChild.type;
									if (key === REACT_FRAGMENT_TYPE) {
										if (7 === currentFirstChild.tag) {
											deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
											lanes = useFiber(currentFirstChild, newChild.props.children);
											coerceRef(lanes, newChild);
											lanes.return = returnFiber;
											returnFiber = lanes;
											break a;
										}
									} else if (currentFirstChild.elementType === key || "object" === typeof key && null !== key && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
										deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
										lanes = useFiber(currentFirstChild, newChild.props);
										coerceRef(lanes, newChild);
										lanes.return = returnFiber;
										returnFiber = lanes;
										break a;
									}
									deleteRemainingChildren(returnFiber, currentFirstChild);
									break;
								} else deleteChild(returnFiber, currentFirstChild);
								currentFirstChild = currentFirstChild.sibling;
							}
							newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(newChild.props.children, returnFiber.mode, lanes, newChild.key), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
						}
						return placeSingleChild(returnFiber);
					case REACT_PORTAL_TYPE:
						a: {
							for (key = newChild.key; null !== currentFirstChild;) {
								if (currentFirstChild.key === key) if (4 === currentFirstChild.tag && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
									deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
									lanes = useFiber(currentFirstChild, newChild.children || []);
									lanes.return = returnFiber;
									returnFiber = lanes;
									break a;
								} else {
									deleteRemainingChildren(returnFiber, currentFirstChild);
									break;
								}
								else deleteChild(returnFiber, currentFirstChild);
								currentFirstChild = currentFirstChild.sibling;
							}
							lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes);
							lanes.return = returnFiber;
							returnFiber = lanes;
						}
						return placeSingleChild(returnFiber);
					case REACT_LAZY_TYPE: return newChild = resolveLazy(newChild), reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
				}
				if (isArrayImpl(newChild)) return reconcileChildrenArray(returnFiber, currentFirstChild, newChild, lanes);
				if (getIteratorFn(newChild)) {
					key = getIteratorFn(newChild);
					if ("function" !== typeof key) throw Error(formatProdErrorMessage(150));
					newChild = key.call(newChild);
					return reconcileChildrenIterator(returnFiber, currentFirstChild, newChild, lanes);
				}
				if ("function" === typeof newChild.then) return reconcileChildFibersImpl(returnFiber, currentFirstChild, unwrapThenable(newChild), lanes);
				if (newChild.$$typeof === REACT_CONTEXT_TYPE) return reconcileChildFibersImpl(returnFiber, currentFirstChild, readContextDuringReconciliation(returnFiber, newChild), lanes);
				throwOnInvalidObjectTypeImpl(returnFiber, newChild);
			}
			return "string" === typeof newChild && "" !== newChild || "number" === typeof newChild || "bigint" === typeof newChild ? (newChild = "" + newChild, null !== currentFirstChild && 6 === currentFirstChild.tag ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
		}
		return function(returnFiber, currentFirstChild, newChild, lanes) {
			try {
				thenableIndexCounter$1 = 0;
				var firstChildFiber = reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
				thenableState$1 = null;
				return firstChildFiber;
			} catch (x) {
				if (x === SuspenseException || x === SuspenseActionException) throw x;
				var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
				fiber.lanes = lanes;
				fiber.return = returnFiber;
				return fiber;
			}
		};
	}
	var reconcileChildFibers = createChildReconciler(!0), mountChildFibers = createChildReconciler(!1), hasForceUpdate = !1;
	function initializeUpdateQueue(fiber) {
		fiber.updateQueue = {
			baseState: fiber.memoizedState,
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
	function cloneUpdateQueue(current, workInProgress) {
		current = current.updateQueue;
		workInProgress.updateQueue === current && (workInProgress.updateQueue = {
			baseState: current.baseState,
			firstBaseUpdate: current.firstBaseUpdate,
			lastBaseUpdate: current.lastBaseUpdate,
			shared: current.shared,
			callbacks: null
		});
	}
	function createUpdate(lane) {
		return {
			lane,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function enqueueUpdate(fiber, update, lane) {
		var updateQueue = fiber.updateQueue;
		if (null === updateQueue) return null;
		updateQueue = updateQueue.shared;
		if (0 !== (executionContext & 2)) {
			var pending = updateQueue.pending;
			null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
			updateQueue.pending = update;
			update = getRootForUpdatedFiber(fiber);
			markUpdateLaneFromFiberToRoot(fiber, null, lane);
			return update;
		}
		enqueueUpdate$1(fiber, updateQueue, update, lane);
		return getRootForUpdatedFiber(fiber);
	}
	function entangleTransitions(root, fiber, lane) {
		fiber = fiber.updateQueue;
		if (null !== fiber && (fiber = fiber.shared, 0 !== (lane & 4194048))) {
			var queueLanes = fiber.lanes;
			queueLanes &= root.pendingLanes;
			lane |= queueLanes;
			fiber.lanes = lane;
			markRootEntangled(root, lane);
		}
	}
	function enqueueCapturedUpdate(workInProgress, capturedUpdate) {
		var queue = workInProgress.updateQueue, current = workInProgress.alternate;
		if (null !== current && (current = current.updateQueue, queue === current)) {
			var newFirst = null, newLast = null;
			queue = queue.firstBaseUpdate;
			if (null !== queue) {
				do {
					var clone = {
						lane: queue.lane,
						tag: queue.tag,
						payload: queue.payload,
						callback: null,
						next: null
					};
					null === newLast ? newFirst = newLast = clone : newLast = newLast.next = clone;
					queue = queue.next;
				} while (null !== queue);
				null === newLast ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
			} else newFirst = newLast = capturedUpdate;
			queue = {
				baseState: current.baseState,
				firstBaseUpdate: newFirst,
				lastBaseUpdate: newLast,
				shared: current.shared,
				callbacks: current.callbacks
			};
			workInProgress.updateQueue = queue;
			return;
		}
		workInProgress = queue.lastBaseUpdate;
		null === workInProgress ? queue.firstBaseUpdate = capturedUpdate : workInProgress.next = capturedUpdate;
		queue.lastBaseUpdate = capturedUpdate;
	}
	var didReadFromEntangledAsyncAction = !1;
	function suspendIfUpdateReadFromEntangledAsyncAction() {
		if (didReadFromEntangledAsyncAction) {
			var entangledActionThenable = currentEntangledActionThenable;
			if (null !== entangledActionThenable) throw entangledActionThenable;
		}
	}
	function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes) {
		didReadFromEntangledAsyncAction = !1;
		var queue = workInProgress$jscomp$0.updateQueue;
		hasForceUpdate = !1;
		var firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
		if (null !== pendingQueue) {
			queue.shared.pending = null;
			var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
			lastPendingUpdate.next = null;
			null === lastBaseUpdate ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate;
			lastBaseUpdate = lastPendingUpdate;
			var current = workInProgress$jscomp$0.alternate;
			null !== current && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (null === pendingQueue ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
		}
		if (null !== firstBaseUpdate) {
			var newState = queue.baseState;
			lastBaseUpdate = 0;
			current = firstPendingUpdate = lastPendingUpdate = null;
			pendingQueue = firstBaseUpdate;
			do {
				var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
				if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
					0 !== updateLane && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = !0);
					null !== current && (current = current.next = {
						lane: 0,
						tag: pendingQueue.tag,
						payload: pendingQueue.payload,
						callback: null,
						next: null
					});
					a: {
						var workInProgress = workInProgress$jscomp$0, update = pendingQueue;
						updateLane = props;
						var instance = instance$jscomp$0;
						switch (update.tag) {
							case 1:
								workInProgress = update.payload;
								if ("function" === typeof workInProgress) {
									newState = workInProgress.call(instance, newState, updateLane);
									break a;
								}
								newState = workInProgress;
								break a;
							case 3: workInProgress.flags = workInProgress.flags & -65537 | 128;
							case 0:
								workInProgress = update.payload;
								updateLane = "function" === typeof workInProgress ? workInProgress.call(instance, newState, updateLane) : workInProgress;
								if (null === updateLane || void 0 === updateLane) break a;
								newState = assign({}, newState, updateLane);
								break a;
							case 2: hasForceUpdate = !0;
						}
					}
					updateLane = pendingQueue.callback;
					null !== updateLane && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, null === isHiddenUpdate ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
				} else isHiddenUpdate = {
					lane: updateLane,
					tag: pendingQueue.tag,
					payload: pendingQueue.payload,
					callback: pendingQueue.callback,
					next: null
				}, null === current ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
				pendingQueue = pendingQueue.next;
				if (null === pendingQueue) if (pendingQueue = queue.shared.pending, null === pendingQueue) break;
				else isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
			} while (1);
			null === current && (lastPendingUpdate = newState);
			queue.baseState = lastPendingUpdate;
			queue.firstBaseUpdate = firstPendingUpdate;
			queue.lastBaseUpdate = current;
			null === firstBaseUpdate && (queue.shared.lanes = 0);
			workInProgressRootSkippedLanes |= lastBaseUpdate;
			workInProgress$jscomp$0.lanes = lastBaseUpdate;
			workInProgress$jscomp$0.memoizedState = newState;
		}
	}
	function callCallback(callback, context) {
		if ("function" !== typeof callback) throw Error(formatProdErrorMessage(191, callback));
		callback.call(context);
	}
	function commitCallbacks(updateQueue, context) {
		var callbacks = updateQueue.callbacks;
		if (null !== callbacks) for (updateQueue.callbacks = null, updateQueue = 0; updateQueue < callbacks.length; updateQueue++) callCallback(callbacks[updateQueue], context);
	}
	var currentTreeHiddenStackCursor = createCursor(null), prevEntangledRenderLanesCursor = createCursor(0);
	function pushHiddenContext(fiber, context) {
		fiber = entangledRenderLanes;
		push(prevEntangledRenderLanesCursor, fiber);
		push(currentTreeHiddenStackCursor, context);
		entangledRenderLanes = fiber | context.baseLanes;
	}
	function reuseHiddenContextOnStack() {
		push(prevEntangledRenderLanesCursor, entangledRenderLanes);
		push(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
	}
	function popHiddenContext() {
		entangledRenderLanes = prevEntangledRenderLanesCursor.current;
		pop(currentTreeHiddenStackCursor);
		pop(prevEntangledRenderLanesCursor);
	}
	var suspenseHandlerStackCursor = createCursor(null), shellBoundary = null;
	function pushPrimaryTreeSuspenseHandler(handler) {
		var current = handler.alternate;
		push(suspenseStackCursor, suspenseStackCursor.current & 1);
		push(suspenseHandlerStackCursor, handler);
		null === shellBoundary && (null === current || null !== currentTreeHiddenStackCursor.current ? shellBoundary = handler : null !== current.memoizedState && (shellBoundary = handler));
	}
	function pushDehydratedActivitySuspenseHandler(fiber) {
		push(suspenseStackCursor, suspenseStackCursor.current);
		push(suspenseHandlerStackCursor, fiber);
		null === shellBoundary && (shellBoundary = fiber);
	}
	function pushOffscreenSuspenseHandler(fiber) {
		22 === fiber.tag ? (push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), null === shellBoundary && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack();
	}
	function reuseSuspenseHandlerOnStack() {
		push(suspenseStackCursor, suspenseStackCursor.current);
		push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
	}
	function popSuspenseHandler(fiber) {
		pop(suspenseHandlerStackCursor);
		shellBoundary === fiber && (shellBoundary = null);
		pop(suspenseStackCursor);
	}
	var suspenseStackCursor = createCursor(0);
	function pushSuspenseListContext(fiber, newContext) {
		push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
		push(suspenseStackCursor, newContext);
	}
	function popSuspenseListContext(fiber) {
		pop(suspenseStackCursor);
		pop(suspenseHandlerStackCursor);
		shellBoundary === fiber && (shellBoundary = null);
	}
	function findFirstSuspended(row) {
		for (var node = row; null !== node;) {
			if (13 === node.tag) {
				var state = node.memoizedState;
				if (null !== state && (state = state.dehydrated, null === state || isSuspenseInstancePending(state) || isSuspenseInstanceFallback(state))) return node;
			} else if (19 === node.tag && "independent" !== node.memoizedProps.revealOrder) {
				if (0 !== (node.flags & 128)) return node;
			} else if (null !== node.child) {
				node.child.return = node;
				node = node.child;
				continue;
			}
			if (node === row) break;
			for (; null === node.sibling;) {
				if (null === node.return || node.return === row) return null;
				node = node.return;
			}
			node.sibling.return = node.return;
			node = node.sibling;
		}
		return null;
	}
	var renderLanes = 0, currentlyRenderingFiber = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = !1, didScheduleRenderPhaseUpdateDuringThisPass = !1, shouldDoubleInvokeUserFnsInHooksDEV = !1, localIdCounter = 0, thenableIndexCounter = 0, thenableState = null, globalClientIdCounter = 0;
	function throwInvalidHookError() {
		throw Error(formatProdErrorMessage(321));
	}
	function areHookInputsEqual(nextDeps, prevDeps) {
		if (null === prevDeps) return !1;
		for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++) if (!objectIs(nextDeps[i], prevDeps[i])) return !1;
		return !0;
	}
	function renderWithHooks(current, workInProgress, Component, props, secondArg, nextRenderLanes) {
		renderLanes = nextRenderLanes;
		currentlyRenderingFiber = workInProgress;
		workInProgress.memoizedState = null;
		workInProgress.updateQueue = null;
		workInProgress.lanes = 0;
		ReactSharedInternals.H = null === current || null === current.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
		shouldDoubleInvokeUserFnsInHooksDEV = !1;
		nextRenderLanes = Component(props, secondArg);
		shouldDoubleInvokeUserFnsInHooksDEV = !1;
		didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(workInProgress, Component, props, secondArg));
		finishRenderingHooks(current);
		return nextRenderLanes;
	}
	function finishRenderingHooks(current) {
		ReactSharedInternals.H = ContextOnlyDispatcher;
		var didRenderTooFewHooks = null !== currentHook && null !== currentHook.next;
		renderLanes = 0;
		workInProgressHook = currentHook = currentlyRenderingFiber = null;
		didScheduleRenderPhaseUpdate = !1;
		thenableIndexCounter = 0;
		thenableState = null;
		if (didRenderTooFewHooks) throw Error(formatProdErrorMessage(300));
		null === current || didReceiveUpdate || (current = current.dependencies, null !== current && checkIfContextChanged(current) && (didReceiveUpdate = !0));
	}
	function renderWithHooksAgain(workInProgress, Component, props, secondArg) {
		currentlyRenderingFiber = workInProgress;
		var numberOfReRenders = 0;
		do {
			didScheduleRenderPhaseUpdateDuringThisPass && (thenableState = null);
			thenableIndexCounter = 0;
			didScheduleRenderPhaseUpdateDuringThisPass = !1;
			if (25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
			numberOfReRenders += 1;
			workInProgressHook = currentHook = null;
			if (null != workInProgress.updateQueue) {
				var children = workInProgress.updateQueue;
				children.lastEffect = null;
				children.events = null;
				children.stores = null;
				null != children.memoCache && (children.memoCache.index = 0);
			}
			ReactSharedInternals.H = HooksDispatcherOnRerender;
			children = Component(props, secondArg);
		} while (didScheduleRenderPhaseUpdateDuringThisPass);
		return children;
	}
	function TransitionAwareHostComponent() {
		var dispatcher = ReactSharedInternals.H, maybeThenable = dispatcher.useState()[0];
		maybeThenable = "function" === typeof maybeThenable.then ? useThenable(maybeThenable) : maybeThenable;
		dispatcher = dispatcher.useState()[0];
		(null !== currentHook ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024);
		return maybeThenable;
	}
	function checkDidRenderIdHook() {
		var didRenderIdHook = 0 !== localIdCounter;
		localIdCounter = 0;
		return didRenderIdHook;
	}
	function bailoutHooks(current, workInProgress, lanes) {
		workInProgress.updateQueue = current.updateQueue;
		workInProgress.flags &= -2053;
		current.lanes &= ~lanes;
	}
	function resetHooksOnUnwind(workInProgress) {
		if (didScheduleRenderPhaseUpdate) {
			for (workInProgress = workInProgress.memoizedState; null !== workInProgress;) {
				var queue = workInProgress.queue;
				null !== queue && (queue.pending = null);
				workInProgress = workInProgress.next;
			}
			didScheduleRenderPhaseUpdate = !1;
		}
		renderLanes = 0;
		workInProgressHook = currentHook = currentlyRenderingFiber = null;
		didScheduleRenderPhaseUpdateDuringThisPass = !1;
		thenableIndexCounter = localIdCounter = 0;
		thenableState = null;
	}
	function mountWorkInProgressHook() {
		var hook = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook;
		return workInProgressHook;
	}
	function updateWorkInProgressHook() {
		if (null === currentHook) {
			var nextCurrentHook = currentlyRenderingFiber.alternate;
			nextCurrentHook = null !== nextCurrentHook ? nextCurrentHook.memoizedState : null;
		} else nextCurrentHook = currentHook.next;
		var nextWorkInProgressHook = null === workInProgressHook ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
		if (null !== nextWorkInProgressHook) workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
		else {
			if (null === nextCurrentHook) {
				if (null === currentlyRenderingFiber.alternate) throw Error(formatProdErrorMessage(467));
				throw Error(formatProdErrorMessage(310));
			}
			currentHook = nextCurrentHook;
			nextCurrentHook = {
				memoizedState: currentHook.memoizedState,
				baseState: currentHook.baseState,
				baseQueue: currentHook.baseQueue,
				queue: currentHook.queue,
				next: null
			};
			null === workInProgressHook ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
		}
		return workInProgressHook;
	}
	function createFunctionComponentUpdateQueue() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function useThenable(thenable) {
		var index = thenableIndexCounter;
		thenableIndexCounter += 1;
		null === thenableState && (thenableState = []);
		thenable = trackUsedThenable(thenableState, thenable, index);
		index = currentlyRenderingFiber;
		null === (null === workInProgressHook ? index.memoizedState : workInProgressHook.next) && (index = index.alternate, ReactSharedInternals.H = null === index || null === index.memoizedState ? HooksDispatcherOnMount : HooksDispatcherOnUpdate);
		return thenable;
	}
	function use(usable) {
		if (null !== usable && "object" === typeof usable) {
			if ("function" === typeof usable.then) return useThenable(usable);
			if (usable.$$typeof === REACT_RECOVERABLE_TYPE) return;
			if (usable.$$typeof === REACT_CONTEXT_TYPE) return readContext(usable);
		}
		throw Error(formatProdErrorMessage(438, String(usable)));
	}
	function useMemoCache(size) {
		var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
		null !== updateQueue && (memoCache = updateQueue.memoCache);
		if (null == memoCache) {
			var current = currentlyRenderingFiber.alternate;
			null !== current && (current = current.updateQueue, null !== current && (current = current.memoCache, null != current && (memoCache = {
				data: current.data.map(function(array) {
					return array.slice();
				}),
				index: 0
			})));
		}
		memoCache ??= {
			data: [],
			index: 0
		};
		null === updateQueue && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue);
		updateQueue.memoCache = memoCache;
		updateQueue = memoCache.data[memoCache.index];
		if (void 0 === updateQueue) for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0; current < size; current++) updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
		memoCache.index++;
		return updateQueue;
	}
	function basicStateReducer(state, action) {
		return "function" === typeof action ? action(state) : action;
	}
	function updateReducer(reducer) {
		return updateReducerImpl(updateWorkInProgressHook(), currentHook, reducer);
	}
	function updateReducerImpl(hook, current, reducer) {
		var queue = hook.queue;
		if (null === queue) throw Error(formatProdErrorMessage(311));
		queue.lastRenderedReducer = reducer;
		var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
		if (null !== pendingQueue) {
			if (null !== baseQueue) {
				var baseFirst = baseQueue.next;
				baseQueue.next = pendingQueue.next;
				pendingQueue.next = baseFirst;
			}
			current.baseQueue = baseQueue = pendingQueue;
			queue.pending = null;
		}
		pendingQueue = hook.baseState;
		if (null === baseQueue) hook.memoizedState = pendingQueue;
		else {
			current = baseQueue.next;
			var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$64 = !1;
			do {
				var updateLane = update.lane & -536870913;
				if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
					var revertLane = update.revertLane;
					if (0 === revertLane) null !== newBaseQueueLast && (newBaseQueueLast = newBaseQueueLast.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: update.action,
						hasEagerState: update.hasEagerState,
						eagerState: update.eagerState,
						next: null
					}), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = !0);
					else if ((renderLanes & revertLane) === revertLane) {
						update = update.next;
						revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$64 = !0);
						continue;
					} else updateLane = {
						lane: 0,
						revertLane: update.revertLane,
						gesture: null,
						action: update.action,
						hasEagerState: update.hasEagerState,
						eagerState: update.eagerState,
						next: null
					}, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
					updateLane = update.action;
					shouldDoubleInvokeUserFnsInHooksDEV && reducer(pendingQueue, updateLane);
					pendingQueue = update.hasEagerState ? update.eagerState : reducer(pendingQueue, updateLane);
				} else revertLane = {
					lane: updateLane,
					revertLane: update.revertLane,
					gesture: update.gesture,
					action: update.action,
					hasEagerState: update.hasEagerState,
					eagerState: update.eagerState,
					next: null
				}, null === newBaseQueueLast ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
				update = update.next;
			} while (null !== update && update !== current);
			null === newBaseQueueLast ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst;
			if (!objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = !0, didReadFromEntangledAsyncAction$64 && (reducer = currentEntangledActionThenable, null !== reducer))) throw reducer;
			hook.memoizedState = pendingQueue;
			hook.baseState = baseFirst;
			hook.baseQueue = newBaseQueueLast;
			queue.lastRenderedState = pendingQueue;
		}
		null === baseQueue && (queue.lanes = 0);
		return [hook.memoizedState, queue.dispatch];
	}
	function rerenderReducer(reducer) {
		var hook = updateWorkInProgressHook(), queue = hook.queue;
		if (null === queue) throw Error(formatProdErrorMessage(311));
		queue.lastRenderedReducer = reducer;
		var dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
		if (null !== lastRenderPhaseUpdate) {
			queue.pending = null;
			var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
			do
				newState = reducer(newState, update.action), update = update.next;
			while (update !== lastRenderPhaseUpdate);
			objectIs(newState, hook.memoizedState) || (didReceiveUpdate = !0);
			hook.memoizedState = newState;
			null === hook.baseQueue && (hook.baseState = newState);
			queue.lastRenderedState = newState;
		}
		return [newState, dispatch];
	}
	function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
		var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
		if (isHydrating$jscomp$0) {
			if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
			getServerSnapshot = getServerSnapshot();
		} else getServerSnapshot = getSnapshot();
		var snapshotChanged = !objectIs((currentHook || hook).memoizedState, getServerSnapshot);
		snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = !0);
		hook = hook.queue;
		updateEffect(subscribeToStore.bind(null, fiber, hook, subscribe), [subscribe]);
		subscribe = hook.getSnapshot !== getSnapshot || snapshotChanged || null !== workInProgressHook && 0 !== (workInProgressHook.memoizedState.tag & 1);
		pushSimpleEffect(subscribe ? 9 : 8, { destroy: void 0 }, updateStoreInstance.bind(null, fiber, hook, getServerSnapshot, getSnapshot), null);
		if (subscribe) {
			fiber.flags |= 2048;
			if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
			isHydrating$jscomp$0 || 0 !== (renderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
		}
		return getServerSnapshot;
	}
	function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
		fiber.flags |= 16384;
		fiber = {
			getSnapshot,
			value: renderedSnapshot
		};
		getSnapshot = currentlyRenderingFiber.updateQueue;
		null === getSnapshot ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, null === renderedSnapshot ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
	}
	function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
		inst.value = nextSnapshot;
		inst.getSnapshot = getSnapshot;
		checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
	}
	function subscribeToStore(fiber, inst, subscribe) {
		return subscribe(function() {
			checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
		});
	}
	function checkIfSnapshotChanged(inst) {
		var latestGetSnapshot = inst.getSnapshot;
		inst = inst.value;
		try {
			var nextValue = latestGetSnapshot();
			return !objectIs(inst, nextValue);
		} catch (error) {
			return !0;
		}
	}
	function forceStoreRerender(fiber) {
		var root = enqueueConcurrentRenderForLane(fiber, 2);
		null !== root && scheduleUpdateOnFiber(root, fiber, 2);
	}
	function mountStateImpl(initialState) {
		var hook = mountWorkInProgressHook();
		if ("function" === typeof initialState) {
			var initialStateInitializer = initialState;
			initialState = initialStateInitializer();
			if (shouldDoubleInvokeUserFnsInHooksDEV) {
				setIsStrictModeForDevtools(!0);
				try {
					initialStateInitializer();
				} finally {
					setIsStrictModeForDevtools(!1);
				}
			}
		}
		hook.memoizedState = hook.baseState = initialState;
		hook.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: basicStateReducer,
			lastRenderedState: initialState
		};
		return hook;
	}
	function updateOptimisticImpl(hook, current, passthrough, reducer) {
		hook.baseState = passthrough;
		return updateReducerImpl(hook, currentHook, "function" === typeof reducer ? reducer : basicStateReducer);
	}
	function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
		if (isRenderPhaseUpdate(fiber)) throw Error(formatProdErrorMessage(485));
		fiber = actionQueue.action;
		if (null !== fiber) {
			var actionNode = {
				payload,
				action: fiber,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(listener) {
					actionNode.listeners.push(listener);
				}
			};
			null !== ReactSharedInternals.T ? setPendingState(!0) : actionNode.isTransition = !1;
			setState(actionNode);
			setPendingState = actionQueue.pending;
			null === setPendingState ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
		}
	}
	function runActionStateAction(actionQueue, node) {
		var action = node.action, payload = node.payload, prevState = actionQueue.state;
		if (node.isTransition) {
			var prevTransition = ReactSharedInternals.T, currentTransition = {};
			currentTransition.types = null !== prevTransition ? prevTransition.types : null;
			ReactSharedInternals.T = currentTransition;
			try {
				var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals.S;
				null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
				handleActionReturnValue(actionQueue, node, returnValue);
			} catch (error) {
				onActionError(actionQueue, node, error);
			} finally {
				null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
			}
		} else try {
			prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
		} catch (error$70) {
			onActionError(actionQueue, node, error$70);
		}
	}
	function handleActionReturnValue(actionQueue, node, returnValue) {
		null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then ? returnValue.then(function(nextState) {
			onActionSuccess(actionQueue, node, nextState);
		}, function(error) {
			return onActionError(actionQueue, node, error);
		}) : onActionSuccess(actionQueue, node, returnValue);
	}
	function onActionSuccess(actionQueue, actionNode, nextState) {
		actionNode.status = "fulfilled";
		actionNode.value = nextState;
		notifyActionListeners(actionNode);
		actionQueue.state = nextState;
		actionNode = actionQueue.pending;
		null !== actionNode && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
	}
	function onActionError(actionQueue, actionNode, error) {
		var last = actionQueue.pending;
		actionQueue.pending = null;
		if (null !== last) {
			last = last.next;
			do
				actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
			while (actionNode !== last);
		}
		actionQueue.action = null;
	}
	function notifyActionListeners(actionNode) {
		actionNode = actionNode.listeners;
		for (var i = 0; i < actionNode.length; i++) (0, actionNode[i])();
	}
	function actionStateReducer(oldState, newState) {
		return newState;
	}
	function mountActionState(action, initialStateProp) {
		if (isHydrating) {
			var ssrFormState = workInProgressRoot.formState;
			if (null !== ssrFormState) {
				a: {
					var JSCompiler_inline_result = currentlyRenderingFiber;
					if (isHydrating) {
						if (nextHydratableInstance) {
							b: {
								var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance;
								for (var inRootOrSingleton = rootOrSingletonContext; 8 !== JSCompiler_inline_result$jscomp$0.nodeType;) {
									if (!inRootOrSingleton) {
										JSCompiler_inline_result$jscomp$0 = null;
										break b;
									}
									JSCompiler_inline_result$jscomp$0 = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
									if (null === JSCompiler_inline_result$jscomp$0) {
										JSCompiler_inline_result$jscomp$0 = null;
										break b;
									}
								}
								inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data;
								JSCompiler_inline_result$jscomp$0 = "F!" === inRootOrSingleton || "F" === inRootOrSingleton ? JSCompiler_inline_result$jscomp$0 : null;
							}
							if (JSCompiler_inline_result$jscomp$0) {
								nextHydratableInstance = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
								JSCompiler_inline_result = "F!" === JSCompiler_inline_result$jscomp$0.data;
								break a;
							}
						}
						throwOnHydrationMismatch(JSCompiler_inline_result);
					}
					JSCompiler_inline_result = !1;
				}
				JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
			}
		}
		ssrFormState = mountWorkInProgressHook();
		ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp;
		JSCompiler_inline_result = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: actionStateReducer,
			lastRenderedState: initialStateProp
		};
		ssrFormState.queue = JSCompiler_inline_result;
		ssrFormState = dispatchSetState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result);
		JSCompiler_inline_result.dispatch = ssrFormState;
		JSCompiler_inline_result = mountStateImpl(!1);
		inRootOrSingleton = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, !1, JSCompiler_inline_result.queue);
		JSCompiler_inline_result = mountWorkInProgressHook();
		JSCompiler_inline_result$jscomp$0 = {
			state: initialStateProp,
			dispatch: null,
			action,
			pending: null
		};
		JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0;
		ssrFormState = dispatchActionState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result$jscomp$0, inRootOrSingleton, ssrFormState);
		JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState;
		JSCompiler_inline_result.memoizedState = action;
		return [
			initialStateProp,
			ssrFormState,
			!1
		];
	}
	function updateActionState(action) {
		return updateActionStateImpl(updateWorkInProgressHook(), currentHook, action);
	}
	function updateActionStateImpl(stateHook, currentStateHook, action) {
		currentStateHook = updateReducerImpl(stateHook, currentStateHook, actionStateReducer)[0];
		stateHook = updateReducer(basicStateReducer)[0];
		if ("object" === typeof currentStateHook && null !== currentStateHook && "function" === typeof currentStateHook.then) try {
			var state = useThenable(currentStateHook);
		} catch (x) {
			if (x === SuspenseException) throw SuspenseActionException;
			throw x;
		}
		else state = currentStateHook;
		currentStateHook = updateWorkInProgressHook();
		var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
		action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(9, { destroy: void 0 }, actionStateActionEffect.bind(null, actionQueue, action), null));
		return [
			state,
			dispatch,
			stateHook
		];
	}
	function actionStateActionEffect(actionQueue, action) {
		actionQueue.action = action;
	}
	function rerenderActionState(action) {
		var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
		if (null !== currentStateHook) return updateActionStateImpl(stateHook, currentStateHook, action);
		updateWorkInProgressHook();
		stateHook = stateHook.memoizedState;
		currentStateHook = updateWorkInProgressHook();
		var dispatch = currentStateHook.queue.dispatch;
		currentStateHook.memoizedState = action;
		return [
			stateHook,
			dispatch,
			!1
		];
	}
	function pushSimpleEffect(tag, inst, create, deps) {
		tag = {
			tag,
			create,
			deps,
			inst,
			next: null
		};
		inst = currentlyRenderingFiber.updateQueue;
		null === inst && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst);
		create = inst.lastEffect;
		null === create ? inst.lastEffect = tag.next = tag : (deps = create.next, create.next = tag, tag.next = deps, inst.lastEffect = tag);
		return tag;
	}
	function updateRef() {
		return updateWorkInProgressHook().memoizedState;
	}
	function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
		var hook = mountWorkInProgressHook();
		currentlyRenderingFiber.flags |= fiberFlags;
		hook.memoizedState = pushSimpleEffect(1 | hookFlags, { destroy: void 0 }, create, void 0 === deps ? null : deps);
	}
	function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var inst = hook.memoizedState.inst;
		null !== currentHook && null !== deps && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(1 | hookFlags, inst, create, deps));
	}
	function mountEffect(create, deps) {
		mountEffectImpl(8390656, 8, create, deps);
	}
	function updateEffect(create, deps) {
		updateEffectImpl(2048, 8, create, deps);
	}
	function useEffectEventImpl(payload) {
		currentlyRenderingFiber.flags |= 4;
		var componentUpdateQueue = currentlyRenderingFiber.updateQueue;
		if (null === componentUpdateQueue) componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
		else {
			var events = componentUpdateQueue.events;
			null === events ? componentUpdateQueue.events = [payload] : events.push(payload);
		}
	}
	function updateEvent(callback) {
		var ref = updateWorkInProgressHook().memoizedState;
		useEffectEventImpl({
			ref,
			nextImpl: callback
		});
		return function() {
			if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
			return ref.impl.apply(void 0, arguments);
		};
	}
	function updateInsertionEffect(create, deps) {
		return updateEffectImpl(4, 2, create, deps);
	}
	function updateLayoutEffect(create, deps) {
		return updateEffectImpl(4, 4, create, deps);
	}
	function imperativeHandleEffect(create, ref) {
		if ("function" === typeof ref) {
			create = create();
			var refCleanup = ref(create);
			return function() {
				"function" === typeof refCleanup ? refCleanup() : ref(null);
			};
		}
		if (null !== ref && void 0 !== ref) return create = create(), ref.current = create, function() {
			ref.current = null;
		};
	}
	function updateImperativeHandle(ref, create, deps) {
		deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
		updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
	}
	function mountDebugValue() {}
	function updateCallback(callback, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var prevState = hook.memoizedState;
		if (null !== deps && areHookInputsEqual(deps, prevState[1])) return prevState[0];
		hook.memoizedState = [callback, deps];
		return callback;
	}
	function updateMemo(nextCreate, deps) {
		var hook = updateWorkInProgressHook();
		deps = void 0 === deps ? null : deps;
		var prevState = hook.memoizedState;
		if (null !== deps && areHookInputsEqual(deps, prevState[1])) return prevState[0];
		prevState = nextCreate();
		if (shouldDoubleInvokeUserFnsInHooksDEV) {
			setIsStrictModeForDevtools(!0);
			try {
				nextCreate();
			} finally {
				setIsStrictModeForDevtools(!1);
			}
		}
		hook.memoizedState = [prevState, deps];
		return prevState;
	}
	function mountDeferredValueImpl(hook, value, initialValue) {
		if (void 0 === initialValue || 0 !== (renderLanes & 0x40000000) && 0 === (workInProgressRootRenderLanes & 261930)) return hook.memoizedState = value;
		hook.memoizedState = initialValue;
		hook = requestDeferredLane();
		currentlyRenderingFiber.lanes |= hook;
		workInProgressRootSkippedLanes |= hook;
		return initialValue;
	}
	function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
		if (objectIs(value, prevValue)) return value;
		if (null !== currentTreeHiddenStackCursor.current) return hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = !0), hook;
		if (0 === (renderLanes & 106) || 0 !== (renderLanes & 0x40000000) && 0 === (workInProgressRootRenderLanes & 261930)) return didReceiveUpdate = !0, hook.memoizedState = value;
		hook = requestDeferredLane();
		currentlyRenderingFiber.lanes |= hook;
		workInProgressRootSkippedLanes |= hook;
		return prevValue;
	}
	function startTransition(fiber, queue, pendingState, finishedState, callback) {
		var previousPriority = ReactDOMSharedInternals.p;
		ReactDOMSharedInternals.p = 0 !== previousPriority && 8 > previousPriority ? previousPriority : 8;
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		dispatchOptimisticSetState(fiber, !1, queue, pendingState);
		try {
			var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			if (null !== returnValue && "object" === typeof returnValue && "function" === typeof returnValue.then) dispatchSetStateInternal(fiber, queue, chainThenableValue(returnValue, finishedState), requestUpdateLane(fiber));
			else dispatchSetStateInternal(fiber, queue, finishedState, requestUpdateLane(fiber));
		} catch (error) {
			dispatchSetStateInternal(fiber, queue, {
				then: function() {},
				status: "rejected",
				reason: error
			}, requestUpdateLane());
		} finally {
			ReactDOMSharedInternals.p = previousPriority, null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function noop() {}
	function startHostTransition(formFiber, pendingState, action, formData) {
		if (5 !== formFiber.tag) throw Error(formatProdErrorMessage(476));
		startTransition(formFiber, ensureFormComponentIsStateful(formFiber).queue, pendingState, sharedNotPendingObject, null === action ? noop : function() {
			requestFormReset$1(formFiber);
			return action(formData);
		});
	}
	function ensureFormComponentIsStateful(formFiber) {
		var existingStateHook = formFiber.memoizedState;
		if (null !== existingStateHook) return existingStateHook;
		existingStateHook = {
			memoizedState: sharedNotPendingObject,
			baseState: sharedNotPendingObject,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: basicStateReducer,
				lastRenderedState: sharedNotPendingObject
			},
			next: null
		};
		var initialResetState = {};
		existingStateHook.next = {
			memoizedState: initialResetState,
			baseState: initialResetState,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: basicStateReducer,
				lastRenderedState: initialResetState
			},
			next: null
		};
		formFiber.memoizedState = existingStateHook;
		formFiber = formFiber.alternate;
		null !== formFiber && (formFiber.memoizedState = existingStateHook);
		return existingStateHook;
	}
	function requestFormReset$1(formFiber) {
		var stateHook = ensureFormComponentIsStateful(formFiber);
		null === stateHook.next && (stateHook = formFiber.alternate.memoizedState);
		dispatchSetStateInternal(formFiber, stateHook.next.queue, {}, requestUpdateLane());
	}
	function useHostTransitionStatus() {
		return readContext(HostTransitionContext);
	}
	function updateId() {
		return updateWorkInProgressHook().memoizedState;
	}
	function updateRefresh() {
		return updateWorkInProgressHook().memoizedState;
	}
	function refreshCache(fiber) {
		for (var provider = fiber.return; null !== provider;) {
			switch (provider.tag) {
				case 24:
				case 3:
					var lane = requestUpdateLane();
					fiber = createUpdate(lane);
					var root$73 = enqueueUpdate(provider, fiber, lane);
					null !== root$73 && (scheduleUpdateOnFiber(root$73, provider, lane), entangleTransitions(root$73, provider, lane));
					provider = { cache: createCache() };
					fiber.payload = provider;
					return;
			}
			provider = provider.return;
		}
	}
	function dispatchReducerAction(fiber, queue, action) {
		var lane = requestUpdateLane();
		action = {
			lane,
			revertLane: 0,
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), null !== action && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
	}
	function dispatchSetState(fiber, queue, action) {
		dispatchSetStateInternal(fiber, queue, action, requestUpdateLane());
	}
	function dispatchSetStateInternal(fiber, queue, action, lane) {
		var update = {
			lane,
			revertLane: 0,
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (isRenderPhaseUpdate(fiber)) enqueueRenderPhaseUpdate(queue, update);
		else {
			var alternate = fiber.alternate;
			if (0 === fiber.lanes && (null === alternate || 0 === alternate.lanes) && (alternate = queue.lastRenderedReducer, null !== alternate)) try {
				var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
				update.hasEagerState = !0;
				update.eagerState = eagerState;
				if (objectIs(eagerState, currentState)) return enqueueUpdate$1(fiber, queue, update, 0), null === workInProgressRoot && finishQueueingConcurrentUpdates(), !1;
			} catch (error) {}
			action = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
			if (null !== action) return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), !0;
		}
		return !1;
	}
	function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
		action = {
			lane: 2,
			revertLane: requestTransitionLane(),
			gesture: null,
			action,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (isRenderPhaseUpdate(fiber)) {
			if (throwIfDuringRender) throw Error(formatProdErrorMessage(479));
		} else throwIfDuringRender = enqueueConcurrentHookUpdate(fiber, queue, action, 2), null !== throwIfDuringRender && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
	}
	function isRenderPhaseUpdate(fiber) {
		var alternate = fiber.alternate;
		return fiber === currentlyRenderingFiber || null !== alternate && alternate === currentlyRenderingFiber;
	}
	function enqueueRenderPhaseUpdate(queue, update) {
		didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = !0;
		var pending = queue.pending;
		null === pending ? update.next = update : (update.next = pending.next, pending.next = update);
		queue.pending = update;
	}
	function entangleTransitionUpdate(root, queue, lane) {
		if (0 !== (lane & 4194048)) {
			var queueLanes = queue.lanes;
			queueLanes &= root.pendingLanes;
			lane |= queueLanes;
			queue.lanes = lane;
			markRootEntangled(root, lane);
		}
	}
	var ContextOnlyDispatcher = {
		readContext,
		use,
		useCallback: throwInvalidHookError,
		useContext: throwInvalidHookError,
		useEffect: throwInvalidHookError,
		useImperativeHandle: throwInvalidHookError,
		useLayoutEffect: throwInvalidHookError,
		useInsertionEffect: throwInvalidHookError,
		useMemo: throwInvalidHookError,
		useReducer: throwInvalidHookError,
		useRef: throwInvalidHookError,
		useState: throwInvalidHookError,
		useDebugValue: throwInvalidHookError,
		useDeferredValue: throwInvalidHookError,
		useTransition: throwInvalidHookError,
		useSyncExternalStore: throwInvalidHookError,
		useId: throwInvalidHookError,
		useHostTransitionStatus: throwInvalidHookError,
		useFormState: throwInvalidHookError,
		useActionState: throwInvalidHookError,
		useOptimistic: throwInvalidHookError,
		useMemoCache: throwInvalidHookError,
		useCacheRefresh: throwInvalidHookError,
		useEffectEvent: throwInvalidHookError
	}, HooksDispatcherOnMount = {
		readContext,
		use,
		useCallback: function(callback, deps) {
			mountWorkInProgressHook().memoizedState = [callback, void 0 === deps ? null : deps];
			return callback;
		},
		useContext: readContext,
		useEffect: mountEffect,
		useImperativeHandle: function(ref, create, deps) {
			deps = null !== deps && void 0 !== deps ? deps.concat([ref]) : null;
			mountEffectImpl(4194308, 4, imperativeHandleEffect.bind(null, create, ref), deps);
		},
		useLayoutEffect: function(create, deps) {
			return mountEffectImpl(4194308, 4, create, deps);
		},
		useInsertionEffect: function(create, deps) {
			mountEffectImpl(4, 2, create, deps);
		},
		useMemo: function(nextCreate, deps) {
			var hook = mountWorkInProgressHook();
			deps = void 0 === deps ? null : deps;
			var nextValue = nextCreate();
			if (shouldDoubleInvokeUserFnsInHooksDEV) {
				setIsStrictModeForDevtools(!0);
				try {
					nextCreate();
				} finally {
					setIsStrictModeForDevtools(!1);
				}
			}
			hook.memoizedState = [nextValue, deps];
			return nextValue;
		},
		useReducer: function(reducer, initialArg, init) {
			var hook = mountWorkInProgressHook();
			if (void 0 !== init) {
				var initialState = init(initialArg);
				if (shouldDoubleInvokeUserFnsInHooksDEV) {
					setIsStrictModeForDevtools(!0);
					try {
						init(initialArg);
					} finally {
						setIsStrictModeForDevtools(!1);
					}
				}
			} else initialState = initialArg;
			hook.memoizedState = hook.baseState = initialState;
			reducer = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: reducer,
				lastRenderedState: initialState
			};
			hook.queue = reducer;
			reducer = reducer.dispatch = dispatchReducerAction.bind(null, currentlyRenderingFiber, reducer);
			return [hook.memoizedState, reducer];
		},
		useRef: function(initialValue) {
			var hook = mountWorkInProgressHook();
			initialValue = { current: initialValue };
			return hook.memoizedState = initialValue;
		},
		useState: function(initialState) {
			initialState = mountStateImpl(initialState);
			var queue = initialState.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
			queue.dispatch = dispatch;
			return [initialState.memoizedState, dispatch];
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			return mountDeferredValueImpl(mountWorkInProgressHook(), value, initialValue);
		},
		useTransition: function() {
			var stateHook = mountStateImpl(!1);
			stateHook = startTransition.bind(null, currentlyRenderingFiber, stateHook.queue, !0, !1);
			mountWorkInProgressHook().memoizedState = stateHook;
			return [!1, stateHook];
		},
		useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
			var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
			if (isHydrating) {
				if (void 0 === getServerSnapshot) throw Error(formatProdErrorMessage(407));
				getServerSnapshot = getServerSnapshot();
			} else {
				getServerSnapshot = getSnapshot();
				if (null === workInProgressRoot) throw Error(formatProdErrorMessage(349));
				0 !== (workInProgressRootRenderLanes & 127) || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
			}
			hook.memoizedState = getServerSnapshot;
			var inst = {
				value: getServerSnapshot,
				getSnapshot
			};
			hook.queue = inst;
			mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [subscribe]);
			fiber.flags |= 2048;
			pushSimpleEffect(9, { destroy: void 0 }, updateStoreInstance.bind(null, fiber, inst, getServerSnapshot, getSnapshot), null);
			return getServerSnapshot;
		},
		useId: function() {
			var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
			if (isHydrating) {
				var JSCompiler_inline_result = treeContextOverflow;
				var idWithLeadingBit = treeContextId;
				JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result;
				identifierPrefix = "_" + identifierPrefix + "R_" + JSCompiler_inline_result;
				JSCompiler_inline_result = localIdCounter++;
				0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32));
				identifierPrefix += "_";
			} else JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "_" + identifierPrefix + "r_" + JSCompiler_inline_result.toString(32) + "_";
			return hook.memoizedState = identifierPrefix;
		},
		useHostTransitionStatus,
		useFormState: mountActionState,
		useActionState: mountActionState,
		useOptimistic: function(passthrough) {
			var hook = mountWorkInProgressHook();
			hook.memoizedState = hook.baseState = passthrough;
			var queue = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			hook.queue = queue;
			hook = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, !0, queue);
			queue.dispatch = hook;
			return [passthrough, hook];
		},
		useMemoCache,
		useCacheRefresh: function() {
			return mountWorkInProgressHook().memoizedState = refreshCache.bind(null, currentlyRenderingFiber);
		},
		useEffectEvent: function(callback) {
			var hook = mountWorkInProgressHook(), ref = { impl: callback };
			hook.memoizedState = ref;
			return function() {
				if (0 !== (executionContext & 2)) throw Error(formatProdErrorMessage(440));
				return ref.impl.apply(void 0, arguments);
			};
		}
	}, HooksDispatcherOnUpdate = {
		readContext,
		use,
		useCallback: updateCallback,
		useContext: readContext,
		useEffect: updateEffect,
		useImperativeHandle: updateImperativeHandle,
		useInsertionEffect: updateInsertionEffect,
		useLayoutEffect: updateLayoutEffect,
		useMemo: updateMemo,
		useReducer: updateReducer,
		useRef: updateRef,
		useState: function() {
			return updateReducer(basicStateReducer);
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			return updateDeferredValueImpl(updateWorkInProgressHook(), currentHook.memoizedState, value, initialValue);
		},
		useTransition: function() {
			var booleanOrThenable = updateReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
			return ["boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable), start];
		},
		useSyncExternalStore: updateSyncExternalStore,
		useId: updateId,
		useHostTransitionStatus,
		useFormState: updateActionState,
		useActionState: updateActionState,
		useOptimistic: function(passthrough, reducer) {
			return updateOptimisticImpl(updateWorkInProgressHook(), currentHook, passthrough, reducer);
		},
		useMemoCache,
		useCacheRefresh: updateRefresh,
		useEffectEvent: updateEvent
	}, HooksDispatcherOnRerender = {
		readContext,
		use,
		useCallback: updateCallback,
		useContext: readContext,
		useEffect: updateEffect,
		useImperativeHandle: updateImperativeHandle,
		useInsertionEffect: updateInsertionEffect,
		useLayoutEffect: updateLayoutEffect,
		useMemo: updateMemo,
		useReducer: rerenderReducer,
		useRef: updateRef,
		useState: function() {
			return rerenderReducer(basicStateReducer);
		},
		useDebugValue: mountDebugValue,
		useDeferredValue: function(value, initialValue) {
			var hook = updateWorkInProgressHook();
			return null === currentHook ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(hook, currentHook.memoizedState, value, initialValue);
		},
		useTransition: function() {
			var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
			return ["boolean" === typeof booleanOrThenable ? booleanOrThenable : useThenable(booleanOrThenable), start];
		},
		useSyncExternalStore: updateSyncExternalStore,
		useId: updateId,
		useHostTransitionStatus,
		useFormState: rerenderActionState,
		useActionState: rerenderActionState,
		useOptimistic: function(passthrough, reducer) {
			var hook = updateWorkInProgressHook();
			if (null !== currentHook) return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
			hook.baseState = passthrough;
			return [passthrough, hook.queue.dispatch];
		},
		useMemoCache,
		useCacheRefresh: updateRefresh,
		useEffectEvent: updateEvent
	};
	function applyDerivedStateFromProps(workInProgress, ctor, getDerivedStateFromProps, nextProps) {
		ctor = workInProgress.memoizedState;
		getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor);
		getDerivedStateFromProps = null === getDerivedStateFromProps || void 0 === getDerivedStateFromProps ? ctor : assign({}, ctor, getDerivedStateFromProps);
		workInProgress.memoizedState = getDerivedStateFromProps;
		0 === workInProgress.lanes && (workInProgress.updateQueue.baseState = getDerivedStateFromProps);
	}
	var classComponentUpdater = {
		enqueueSetState: function(inst, payload, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.payload = payload;
			void 0 !== callback && null !== callback && (update.callback = callback);
			payload = enqueueUpdate(inst, update, lane);
			null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
		},
		enqueueReplaceState: function(inst, payload, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.tag = 1;
			update.payload = payload;
			void 0 !== callback && null !== callback && (update.callback = callback);
			payload = enqueueUpdate(inst, update, lane);
			null !== payload && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
		},
		enqueueForceUpdate: function(inst, callback) {
			inst = inst._reactInternals;
			var lane = requestUpdateLane(), update = createUpdate(lane);
			update.tag = 2;
			void 0 !== callback && null !== callback && (update.callback = callback);
			callback = enqueueUpdate(inst, update, lane);
			null !== callback && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
		}
	};
	function checkShouldComponentUpdate(workInProgress, ctor, oldProps, newProps, oldState, newState, nextContext) {
		workInProgress = workInProgress.stateNode;
		return "function" === typeof workInProgress.shouldComponentUpdate ? workInProgress.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : !0;
	}
	function callComponentWillReceiveProps(workInProgress, instance, newProps, nextContext) {
		workInProgress = instance.state;
		"function" === typeof instance.componentWillReceiveProps && instance.componentWillReceiveProps(newProps, nextContext);
		"function" === typeof instance.UNSAFE_componentWillReceiveProps && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext);
		instance.state !== workInProgress && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
	}
	function resolveClassComponentProps(Component, baseProps) {
		var newProps = baseProps;
		if ("ref" in baseProps) {
			newProps = {};
			for (var propName in baseProps) "ref" !== propName && (newProps[propName] = baseProps[propName]);
		}
		if (Component = Component.defaultProps) {
			newProps === baseProps && (newProps = assign({}, newProps));
			for (var propName$77 in Component) void 0 === newProps[propName$77] && (newProps[propName$77] = Component[propName$77]);
		}
		return newProps;
	}
	function defaultOnUncaughtError(error) {
		reportGlobalError(error);
	}
	function defaultOnCaughtError(error) {
		console.error(error);
	}
	function defaultOnRecoverableError(error) {
		reportGlobalError(error);
	}
	function logUncaughtError(root, errorInfo) {
		try {
			(0, root.onUncaughtError)(errorInfo.value, { componentStack: errorInfo.stack });
		} catch (e$78) {
			setTimeout(function() {
				throw e$78;
			});
		}
	}
	function logCaughtError(root, boundary, errorInfo) {
		try {
			(0, root.onCaughtError)(errorInfo.value, {
				componentStack: errorInfo.stack,
				errorBoundary: 1 === boundary.tag ? boundary.stateNode : null
			});
		} catch (e$79) {
			setTimeout(function() {
				throw e$79;
			});
		}
	}
	function createRootErrorUpdate(root, errorInfo, lane) {
		lane = createUpdate(lane);
		lane.tag = 3;
		lane.payload = { element: null };
		lane.callback = function() {
			logUncaughtError(root, errorInfo);
		};
		return lane;
	}
	function createClassErrorUpdate(lane) {
		lane = createUpdate(lane);
		lane.tag = 3;
		return lane;
	}
	function initializeClassErrorUpdate(update, root, fiber, errorInfo) {
		var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
		if ("function" === typeof getDerivedStateFromError) {
			var error = errorInfo.value;
			update.payload = function() {
				return getDerivedStateFromError(error);
			};
			update.callback = function() {
				logCaughtError(root, fiber, errorInfo);
			};
		}
		var inst = fiber.stateNode;
		null !== inst && "function" === typeof inst.componentDidCatch && (update.callback = function() {
			logCaughtError(root, fiber, errorInfo);
			"function" !== typeof getDerivedStateFromError && (null === legacyErrorBoundariesThatAlreadyFailed ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
			var stack = errorInfo.stack;
			this.componentDidCatch(errorInfo.value, { componentStack: null !== stack ? stack : "" });
		});
	}
	function throwException(root, returnFiber, sourceFiber, value, rootRenderLanes) {
		sourceFiber.flags |= 32768;
		if (null !== value && "object" === typeof value && "function" === typeof value.then) {
			returnFiber = sourceFiber.alternate;
			null !== returnFiber && propagateParentContextChanges(returnFiber, sourceFiber, rootRenderLanes, !0);
			sourceFiber = suspenseHandlerStackCursor.current;
			if (null !== sourceFiber) {
				switch (sourceFiber.tag) {
					case 31:
					case 13:
					case 19: return null === shellBoundary ? renderDidSuspendDelayIfPossible() : null === sourceFiber.alternate && 0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? sourceFiber.updateQueue = /* @__PURE__ */ new Set([value]) : returnFiber.add(value), attachPingListener(root, value, rootRenderLanes)), !1;
					case 22: return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, null === returnFiber ? (returnFiber = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([value])
					}, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, null === sourceFiber ? returnFiber.retryQueue = /* @__PURE__ */ new Set([value]) : sourceFiber.add(value)), attachPingListener(root, value, rootRenderLanes)), !1;
				}
				throw Error(formatProdErrorMessage(435, sourceFiber.tag));
			}
			attachPingListener(root, value, rootRenderLanes);
			renderDidSuspendDelayIfPossible();
			return !1;
		}
		if (isHydrating) return returnFiber = suspenseHandlerStackCursor.current, null !== returnFiber ? (0 === (returnFiber.flags & 65536) && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root = Error(formatProdErrorMessage(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage(423), { cause: value }), queueHydrationError(createCapturedValueAtFiber(returnFiber, sourceFiber))), root = root.current.alternate, root.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(root.stateNode, value, rootRenderLanes), enqueueCapturedUpdate(root, rootRenderLanes), 4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2)), !1;
		var wrapperError = Error(formatProdErrorMessage(520), { cause: value });
		wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber);
		null === workInProgressRootConcurrentErrors ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError);
		4 !== workInProgressRootExitStatus && (workInProgressRootExitStatus = 2);
		if (null === returnFiber) return !0;
		value = createCapturedValueAtFiber(value, sourceFiber);
		sourceFiber = returnFiber;
		do {
			switch (sourceFiber.tag) {
				case 3: return sourceFiber.flags |= 65536, root = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root, root = createRootErrorUpdate(sourceFiber.stateNode, value, root), enqueueCapturedUpdate(sourceFiber, root), !1;
				case 1:
					returnFiber = sourceFiber.type;
					wrapperError = sourceFiber.stateNode;
					if (0 === (sourceFiber.flags & 128) && ("function" === typeof returnFiber.getDerivedStateFromError || null !== wrapperError && "function" === typeof wrapperError.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError)))) return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(rootRenderLanes, root, sourceFiber, value), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), !1;
					break;
				case 22: if (null !== sourceFiber.memoizedState) return sourceFiber.flags |= 65536, !1;
			}
			sourceFiber = sourceFiber.return;
		} while (null !== sourceFiber);
		return !1;
	}
	var SelectiveHydrationException = Error(formatProdErrorMessage(461)), didReceiveUpdate = !1;
	function reconcileChildren(current, workInProgress, nextChildren, renderLanes) {
		workInProgress.child = null === current ? mountChildFibers(workInProgress, null, nextChildren, renderLanes) : reconcileChildFibers(workInProgress, current.child, nextChildren, renderLanes);
	}
	function updateForwardRef(current, workInProgress, Component, nextProps, renderLanes) {
		Component = Component.render;
		var ref = workInProgress.ref;
		if ("ref" in nextProps) {
			var propsWithoutRef = {};
			for (var key in nextProps) "ref" !== key && (propsWithoutRef[key] = nextProps[key]);
		} else propsWithoutRef = nextProps;
		prepareToReadContext(workInProgress);
		nextProps = renderWithHooks(current, workInProgress, Component, propsWithoutRef, ref, renderLanes);
		key = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && key && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, nextProps, renderLanes);
		return workInProgress.child;
	}
	function updateMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
		if (null === current) {
			var type = Component.type;
			if ("function" === typeof type && !shouldConstruct(type) && void 0 === type.defaultProps && null === Component.compare) return workInProgress.tag = 15, workInProgress.type = type, updateSimpleMemoComponent(current, workInProgress, type, nextProps, renderLanes);
			current = createFiberFromTypeAndProps(Component.type, null, nextProps, workInProgress, workInProgress.mode, renderLanes);
			current.ref = workInProgress.ref;
			current.return = workInProgress;
			return workInProgress.child = current;
		}
		type = current.child;
		if (!checkScheduledUpdateOrContext(current, renderLanes)) {
			var prevProps = type.memoizedProps;
			Component = Component.compare;
			Component = null !== Component ? Component : shallowEqual;
			if (Component(prevProps, nextProps) && current.ref === workInProgress.ref) return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		}
		workInProgress.flags |= 1;
		current = createWorkInProgress(type, nextProps);
		current.ref = workInProgress.ref;
		current.return = workInProgress;
		return workInProgress.child = current;
	}
	function updateSimpleMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
		if (null !== current) {
			var prevProps = current.memoizedProps;
			if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress.ref) if (didReceiveUpdate = !1, workInProgress.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes)) 0 !== (current.flags & 131072) && (didReceiveUpdate = !0);
			else return workInProgress.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		}
		return updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes);
	}
	function updateOffscreenComponent(current, workInProgress, renderLanes, nextProps) {
		var nextChildren = nextProps.children, prevState = null !== current ? current.memoizedState : null;
		null === current && null === workInProgress.stateNode && (workInProgress.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		});
		if ("hidden" === nextProps.mode) {
			if (0 !== (workInProgress.flags & 128)) {
				prevState = null !== prevState ? prevState.baseLanes | renderLanes : renderLanes;
				if (null !== current) {
					nextProps = workInProgress.child = current.child;
					for (nextChildren = 0; null !== nextProps;) nextChildren = nextChildren | nextProps.lanes | nextProps.childLanes, nextProps = nextProps.sibling;
					nextProps = nextChildren & ~prevState;
				} else nextProps = 0, workInProgress.child = null;
				return deferHiddenOffscreenComponent(current, workInProgress, prevState, renderLanes, nextProps);
			}
			if (0 !== (renderLanes & 536870912)) workInProgress.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, null !== current && pushTransition(workInProgress, null !== prevState ? prevState.cachePool : null), null !== prevState ? pushHiddenContext(workInProgress, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress);
			else return nextProps = workInProgress.lanes = 536870912, deferHiddenOffscreenComponent(current, workInProgress, null !== prevState ? prevState.baseLanes | renderLanes : renderLanes, renderLanes, nextProps);
		} else null !== prevState ? (pushTransition(workInProgress, prevState.cachePool), pushHiddenContext(workInProgress, prevState), reuseSuspenseHandlerOnStack(), workInProgress.memoizedState = null) : (null !== current && pushTransition(workInProgress, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack());
		reconcileChildren(current, workInProgress, nextChildren, renderLanes);
		return workInProgress.child;
	}
	function bailoutOffscreenComponent(current, workInProgress) {
		null !== current && 22 === current.tag || null !== workInProgress.stateNode || (workInProgress.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		});
		return workInProgress.sibling;
	}
	function deferHiddenOffscreenComponent(current, workInProgress, nextBaseLanes, renderLanes, remainingChildLanes) {
		var JSCompiler_inline_result = peekCacheFromPool();
		JSCompiler_inline_result = null === JSCompiler_inline_result ? null : {
			parent: CacheContext._currentValue,
			pool: JSCompiler_inline_result
		};
		workInProgress.memoizedState = {
			baseLanes: nextBaseLanes,
			cachePool: JSCompiler_inline_result
		};
		null !== current && pushTransition(workInProgress, null);
		reuseHiddenContextOnStack();
		pushOffscreenSuspenseHandler(workInProgress);
		null !== current && propagateParentContextChanges(current, workInProgress, renderLanes, !0);
		workInProgress.childLanes = remainingChildLanes;
		return null;
	}
	function mountActivityChildren(workInProgress, nextProps) {
		nextProps = mountWorkInProgressOffscreenFiber({
			mode: nextProps.mode,
			children: nextProps.children
		}, workInProgress.mode);
		nextProps.ref = workInProgress.ref;
		workInProgress.child = nextProps;
		nextProps.return = workInProgress;
		return nextProps;
	}
	function retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes) {
		reconcileChildFibers(workInProgress, current.child, null, renderLanes);
		current = mountActivityChildren(workInProgress, workInProgress.pendingProps);
		current.flags |= 2;
		popSuspenseHandler(workInProgress);
		workInProgress.memoizedState = null;
		return current;
	}
	function updateActivityComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, didSuspend = 0 !== (workInProgress.flags & 128);
		workInProgress.flags &= -129;
		if (null === current) {
			if (isHydrating) {
				if ("hidden" === nextProps.mode) return current = mountActivityChildren(workInProgress, nextProps), workInProgress.lanes = 536870912, current.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, bailoutOffscreenComponent(null, current);
				pushDehydratedActivitySuspenseHandler(workInProgress);
				(current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = null !== current && "&" === current.data ? current : null, null !== current && (workInProgress.memoizedState = {
					dehydrated: current,
					treeContext: null !== treeContextProvider ? {
						id: treeContextId,
						overflow: treeContextOverflow
					} : null,
					retryLane: 536870912,
					hydrationErrors: null
				}, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
				if (null === current) throw throwOnHydrationMismatch(workInProgress);
				workInProgress.lanes = 536870912;
				return null;
			}
			return mountActivityChildren(workInProgress, nextProps);
		}
		var prevState = current.memoizedState;
		if (null !== prevState) {
			var dehydrated = prevState.dehydrated;
			pushDehydratedActivitySuspenseHandler(workInProgress);
			if (didSuspend) if (workInProgress.flags & 256) workInProgress.flags &= -257, workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
			else if (null !== workInProgress.memoizedState) workInProgress.child = current.child, workInProgress.flags |= 128, workInProgress = null;
			else throw Error(formatProdErrorMessage(558));
			else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, !1), didSuspend = 0 !== (renderLanes & current.childLanes), didReceiveUpdate || didSuspend) {
				if (null === currentTreeHiddenStackCursor.current) {
					nextProps = workInProgressRoot;
					if (null !== nextProps && (dehydrated = getBumpedLaneForHydration(nextProps, renderLanes), 0 !== dehydrated && dehydrated !== prevState.retryLane)) throw prevState.retryLane = dehydrated, enqueueConcurrentRenderForLane(current, dehydrated), scheduleUpdateOnFiber(nextProps, current, dehydrated), SelectiveHydrationException;
					renderDidSuspendDelayIfPossible();
				}
				workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
			} else current = prevState.treeContext, nextHydratableInstance = getNextHydratable(dehydrated.nextSibling), hydrationParentFiber = workInProgress, isHydrating = !0, hydrationErrors = null, rootOrSingletonContext = !1, null !== current && restoreSuspendedTreeContext(workInProgress, current), workInProgress = mountActivityChildren(workInProgress, nextProps), workInProgress.flags |= 0x8001000;
			return workInProgress;
		}
		current = createWorkInProgress(current.child, {
			mode: nextProps.mode,
			children: nextProps.children
		});
		current.ref = workInProgress.ref;
		workInProgress.child = current;
		current.return = workInProgress;
		return current;
	}
	function markRef(current, workInProgress) {
		var ref = workInProgress.ref;
		if (null === ref) null !== current && null !== current.ref && (workInProgress.flags |= 4194816);
		else {
			if ("function" !== typeof ref && "object" !== typeof ref) throw Error(formatProdErrorMessage(284));
			if (null === current || current.ref !== ref) workInProgress.flags |= 4194816;
		}
	}
	function updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes) {
		prepareToReadContext(workInProgress);
		Component = renderWithHooks(current, workInProgress, Component, nextProps, void 0, renderLanes);
		nextProps = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && nextProps && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, Component, renderLanes);
		return workInProgress.child;
	}
	function replayFunctionComponent(current, workInProgress, nextProps, Component, secondArg, renderLanes) {
		prepareToReadContext(workInProgress);
		workInProgress.updateQueue = null;
		nextProps = renderWithHooksAgain(workInProgress, Component, nextProps, secondArg);
		finishRenderingHooks(current);
		Component = checkDidRenderIdHook();
		if (null !== current && !didReceiveUpdate) return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		isHydrating && Component && pushMaterializedTreeId(workInProgress);
		workInProgress.flags |= 1;
		reconcileChildren(current, workInProgress, nextProps, renderLanes);
		return workInProgress.child;
	}
	function updateClassComponent(current, workInProgress, Component, nextProps, renderLanes) {
		prepareToReadContext(workInProgress);
		if (null === workInProgress.stateNode) {
			var context = emptyContextObject, contextType = Component.contextType;
			"object" === typeof contextType && null !== contextType && (context = readContext(contextType));
			context = new Component(nextProps, context);
			workInProgress.memoizedState = null !== context.state && void 0 !== context.state ? context.state : null;
			context.updater = classComponentUpdater;
			workInProgress.stateNode = context;
			context._reactInternals = workInProgress;
			context = workInProgress.stateNode;
			context.props = nextProps;
			context.state = workInProgress.memoizedState;
			context.refs = {};
			initializeUpdateQueue(workInProgress);
			contextType = Component.contextType;
			context.context = "object" === typeof contextType && null !== contextType ? readContext(contextType) : emptyContextObject;
			context.state = workInProgress.memoizedState;
			contextType = Component.getDerivedStateFromProps;
			"function" === typeof contextType && (applyDerivedStateFromProps(workInProgress, Component, contextType, nextProps), context.state = workInProgress.memoizedState);
			"function" === typeof Component.getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || (contextType = context.state, "function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress, nextProps, context, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress.memoizedState);
			"function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308);
			nextProps = !0;
		} else if (null === current) {
			context = workInProgress.stateNode;
			var unresolvedOldProps = workInProgress.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
			context.props = oldProps;
			var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
			contextType = emptyContextObject;
			"object" === typeof contextType$jscomp$0 && null !== contextType$jscomp$0 && (contextType = readContext(contextType$jscomp$0));
			var getDerivedStateFromProps = Component.getDerivedStateFromProps;
			contextType$jscomp$0 = "function" === typeof getDerivedStateFromProps || "function" === typeof context.getSnapshotBeforeUpdate;
			unresolvedOldProps = workInProgress.pendingProps !== unresolvedOldProps;
			contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(workInProgress, context, nextProps, contextType);
			hasForceUpdate = !1;
			var oldState = workInProgress.memoizedState;
			context.state = oldState;
			processUpdateQueue(workInProgress, nextProps, context, renderLanes);
			suspendIfUpdateReadFromEntangledAsyncAction();
			oldContext = workInProgress.memoizedState;
			unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? ("function" === typeof getDerivedStateFromProps && (applyDerivedStateFromProps(workInProgress, Component, getDerivedStateFromProps, nextProps), oldContext = workInProgress.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, oldProps, nextProps, oldState, oldContext, contextType)) ? (contextType$jscomp$0 || "function" !== typeof context.UNSAFE_componentWillMount && "function" !== typeof context.componentWillMount || ("function" === typeof context.componentWillMount && context.componentWillMount(), "function" === typeof context.UNSAFE_componentWillMount && context.UNSAFE_componentWillMount()), "function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308)) : ("function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : ("function" === typeof context.componentDidMount && (workInProgress.flags |= 4194308), nextProps = !1);
		} else {
			context = workInProgress.stateNode;
			cloneUpdateQueue(current, workInProgress);
			contextType = workInProgress.memoizedProps;
			contextType$jscomp$0 = resolveClassComponentProps(Component, contextType);
			context.props = contextType$jscomp$0;
			getDerivedStateFromProps = workInProgress.pendingProps;
			oldState = context.context;
			oldContext = Component.contextType;
			oldProps = emptyContextObject;
			"object" === typeof oldContext && null !== oldContext && (oldProps = readContext(oldContext));
			unresolvedOldProps = Component.getDerivedStateFromProps;
			(oldContext = "function" === typeof unresolvedOldProps || "function" === typeof context.getSnapshotBeforeUpdate) || "function" !== typeof context.UNSAFE_componentWillReceiveProps && "function" !== typeof context.componentWillReceiveProps || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(workInProgress, context, nextProps, oldProps);
			hasForceUpdate = !1;
			oldState = workInProgress.memoizedState;
			context.state = oldState;
			processUpdateQueue(workInProgress, nextProps, context, renderLanes);
			suspendIfUpdateReadFromEntangledAsyncAction();
			var newState = workInProgress.memoizedState;
			contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies) ? ("function" === typeof unresolvedOldProps && (applyDerivedStateFromProps(workInProgress, Component, unresolvedOldProps, nextProps), newState = workInProgress.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, contextType$jscomp$0, nextProps, oldState, newState, oldProps) || null !== current && null !== current.dependencies && checkIfContextChanged(current.dependencies)) ? (oldContext || "function" !== typeof context.UNSAFE_componentWillUpdate && "function" !== typeof context.componentWillUpdate || ("function" === typeof context.componentWillUpdate && context.componentWillUpdate(nextProps, newState, oldProps), "function" === typeof context.UNSAFE_componentWillUpdate && context.UNSAFE_componentWillUpdate(nextProps, newState, oldProps)), "function" === typeof context.componentDidUpdate && (workInProgress.flags |= 4), "function" === typeof context.getSnapshotBeforeUpdate && (workInProgress.flags |= 1024)) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : ("function" !== typeof context.componentDidUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), "function" !== typeof context.getSnapshotBeforeUpdate || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), nextProps = !1);
		}
		context = nextProps;
		markRef(current, workInProgress);
		nextProps = 0 !== (workInProgress.flags & 128);
		context || nextProps ? (context = workInProgress.stateNode, Component = nextProps && "function" !== typeof Component.getDerivedStateFromError ? null : context.render(), workInProgress.flags |= 1, null !== current && nextProps ? (workInProgress.child = reconcileChildFibers(workInProgress, current.child, null, renderLanes), workInProgress.child = reconcileChildFibers(workInProgress, null, Component, renderLanes)) : reconcileChildren(current, workInProgress, Component, renderLanes), workInProgress.memoizedState = context.state, current = workInProgress.child) : current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
		return current;
	}
	function mountHostRootWithoutHydrating(current, workInProgress, nextChildren, renderLanes) {
		resetHydrationState();
		workInProgress.flags |= 256;
		reconcileChildren(current, workInProgress, nextChildren, renderLanes);
		return workInProgress.child;
	}
	var SUSPENDED_MARKER = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function mountSuspenseOffscreenState(renderLanes) {
		return {
			baseLanes: renderLanes,
			cachePool: getSuspendedCache()
		};
	}
	function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes) {
		current = null !== current ? current.childLanes & ~renderLanes : 0;
		primaryTreeDidDefer && (current |= workInProgressDeferredLane);
		return current;
	}
	function updateSuspenseComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, showFallback = !1, didSuspend = 0 !== (workInProgress.flags & 128), JSCompiler_temp;
		(JSCompiler_temp = didSuspend) || (JSCompiler_temp = null !== current && null === current.memoizedState ? !1 : 0 !== (suspenseStackCursor.current & 2));
		JSCompiler_temp && (showFallback = !0, workInProgress.flags &= -129);
		JSCompiler_temp = 0 !== (workInProgress.flags & 32);
		workInProgress.flags &= -33;
		if (null === current) {
			if (isHydrating) {
				showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress) : reuseSuspenseHandlerOnStack();
				(current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = null !== current && "&" !== current.data ? current : null, null !== current && (workInProgress.memoizedState = {
					dehydrated: current,
					treeContext: null !== treeContextProvider ? {
						id: treeContextId,
						overflow: treeContextOverflow
					} : null,
					retryLane: 536870912,
					hydrationErrors: null
				}, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
				if (null === current) throw throwOnHydrationMismatch(workInProgress);
				isSuspenseInstanceFallback(current) ? workInProgress.lanes = 32 : workInProgress.lanes = 536870912;
				return null;
			}
			didSuspend = nextProps.children;
			nextProps = nextProps.fallback;
			if (showFallback) return reuseSuspenseHandlerOnStack(), showFallback = workInProgress.mode, didSuspend = mountWorkInProgressOffscreenFiber({
				mode: "hidden",
				children: didSuspend
			}, showFallback), nextProps = createFiberFromFragment(nextProps, showFallback, renderLanes, null), didSuspend.return = workInProgress, nextProps.return = workInProgress, didSuspend.sibling = nextProps, workInProgress.child = didSuspend, nextProps = workInProgress.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes), nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, nextProps);
			pushPrimaryTreeSuspenseHandler(workInProgress);
			return mountSuspensePrimaryChildren(workInProgress, didSuspend);
		}
		var prevState = current.memoizedState;
		if (null !== prevState) {
			var dehydrated$96 = prevState.dehydrated;
			if (null !== dehydrated$96) return updateDehydratedSuspenseComponent(current, workInProgress, didSuspend, JSCompiler_temp, nextProps, dehydrated$96, prevState, renderLanes);
		}
		if (showFallback) return reuseSuspenseHandlerOnStack(), showFallback = nextProps.fallback, didSuspend = workInProgress.mode, prevState = current.child, dehydrated$96 = prevState.sibling, nextProps = createWorkInProgress(prevState, {
			mode: "hidden",
			children: nextProps.children
		}), nextProps.subtreeFlags = prevState.subtreeFlags & 0x47f00000, null !== dehydrated$96 ? showFallback = createWorkInProgress(dehydrated$96, showFallback) : (showFallback = createFiberFromFragment(showFallback, didSuspend, renderLanes, null), showFallback.flags |= 2), showFallback.return = workInProgress, nextProps.return = workInProgress, nextProps.sibling = showFallback, workInProgress.child = nextProps, bailoutOffscreenComponent(null, nextProps), nextProps = workInProgress.child, showFallback = current.child.memoizedState, null === showFallback ? showFallback = mountSuspenseOffscreenState(renderLanes) : (didSuspend = showFallback.cachePool, null !== didSuspend ? (prevState = CacheContext._currentValue, didSuspend = didSuspend.parent !== prevState ? {
			parent: prevState,
			pool: prevState
		} : didSuspend) : didSuspend = getSuspendedCache(), showFallback = {
			baseLanes: showFallback.baseLanes | renderLanes,
			cachePool: didSuspend
		}), nextProps.memoizedState = showFallback, nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current.child, nextProps);
		pushPrimaryTreeSuspenseHandler(workInProgress);
		renderLanes = current.child;
		current = renderLanes.sibling;
		renderLanes = createWorkInProgress(renderLanes, {
			mode: "visible",
			children: nextProps.children
		});
		renderLanes.return = workInProgress;
		renderLanes.sibling = null;
		null !== current && (JSCompiler_temp = workInProgress.deletions, null === JSCompiler_temp ? (workInProgress.deletions = [current], workInProgress.flags |= 16) : JSCompiler_temp.push(current));
		workInProgress.child = renderLanes;
		workInProgress.memoizedState = null;
		return renderLanes;
	}
	function mountSuspensePrimaryChildren(workInProgress, primaryChildren) {
		primaryChildren = mountWorkInProgressOffscreenFiber({
			mode: "visible",
			children: primaryChildren
		}, workInProgress.mode);
		primaryChildren.return = workInProgress;
		return workInProgress.child = primaryChildren;
	}
	function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
		offscreenProps = createFiberImplClass(22, offscreenProps, null, mode);
		offscreenProps.lanes = 0;
		return offscreenProps;
	}
	function retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes) {
		reconcileChildFibers(workInProgress, current.child, null, renderLanes);
		current = mountSuspensePrimaryChildren(workInProgress, workInProgress.pendingProps.children);
		current.flags |= 2;
		workInProgress.memoizedState = null;
		return current;
	}
	function updateDehydratedSuspenseComponent(current, workInProgress, didSuspend, didPrimaryChildrenDefer, nextProps, suspenseInstance, suspenseState, renderLanes) {
		if (didSuspend) {
			if (workInProgress.flags & 256) return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags &= -257, retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
			if (null !== workInProgress.memoizedState) return reuseSuspenseHandlerOnStack(), workInProgress.child = current.child, workInProgress.flags |= 128, null;
			reuseSuspenseHandlerOnStack();
			suspenseInstance = nextProps.fallback;
			suspenseState = workInProgress.mode;
			nextProps = mountWorkInProgressOffscreenFiber({
				mode: "visible",
				children: nextProps.children
			}, suspenseState);
			suspenseInstance = createFiberFromFragment(suspenseInstance, suspenseState, renderLanes, null);
			suspenseInstance.flags |= 2;
			nextProps.return = workInProgress;
			suspenseInstance.return = workInProgress;
			nextProps.sibling = suspenseInstance;
			workInProgress.child = nextProps;
			reconcileChildFibers(workInProgress, current.child, null, renderLanes);
			nextProps = workInProgress.child;
			nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes);
			nextProps.childLanes = getRemainingWorkInPrimaryTree(current, didPrimaryChildrenDefer, renderLanes);
			workInProgress.memoizedState = SUSPENDED_MARKER;
			return bailoutOffscreenComponent(null, nextProps);
		}
		pushPrimaryTreeSuspenseHandler(workInProgress);
		if (isSuspenseInstanceFallback(suspenseInstance)) {
			didPrimaryChildrenDefer = suspenseInstance.nextSibling && suspenseInstance.nextSibling.dataset;
			if (didPrimaryChildrenDefer) var digest = didPrimaryChildrenDefer.dgst;
			didPrimaryChildrenDefer = digest;
			"" !== didPrimaryChildrenDefer && (nextProps = Error(formatProdErrorMessage(419)), nextProps.stack = "", nextProps.digest = didPrimaryChildrenDefer, queueHydrationError({
				value: nextProps,
				source: null,
				stack: null
			}));
			return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
		}
		didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, !1);
		didPrimaryChildrenDefer = 0 !== (renderLanes & current.childLanes);
		if (didReceiveUpdate || didPrimaryChildrenDefer) {
			if (null !== currentTreeHiddenStackCursor.current) return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
			didPrimaryChildrenDefer = workInProgressRoot;
			if (null !== didPrimaryChildrenDefer && (nextProps = getBumpedLaneForHydration(didPrimaryChildrenDefer, renderLanes), 0 !== nextProps && nextProps !== suspenseState.retryLane)) throw suspenseState.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(didPrimaryChildrenDefer, current, nextProps), SelectiveHydrationException;
			isSuspenseInstancePending(suspenseInstance) || renderDidSuspendDelayIfPossible();
			return retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
		}
		if (isSuspenseInstancePending(suspenseInstance)) return workInProgress.flags |= 192, workInProgress.child = current.child, null;
		current = suspenseState.treeContext;
		nextHydratableInstance = getNextHydratable(suspenseInstance.nextSibling);
		hydrationParentFiber = workInProgress;
		isHydrating = !0;
		hydrationErrors = null;
		rootOrSingletonContext = !1;
		null !== current && restoreSuspendedTreeContext(workInProgress, current);
		workInProgress = mountSuspensePrimaryChildren(workInProgress, nextProps.children);
		workInProgress.flags |= 0x8001000;
		return workInProgress;
	}
	function scheduleSuspenseWorkOnFiber(fiber, renderLanes, propagationRoot) {
		fiber.lanes |= renderLanes;
		var alternate = fiber.alternate;
		null !== alternate && (alternate.lanes |= renderLanes);
		scheduleContextWorkOnParentPath(fiber.return, renderLanes, propagationRoot);
	}
	function findLastContentRow(firstChild) {
		for (var lastContentRow = null; null !== firstChild;) {
			var currentRow = firstChild.alternate;
			null !== currentRow && null === findFirstSuspended(currentRow) && (lastContentRow = firstChild);
			firstChild = firstChild.sibling;
		}
		return lastContentRow;
	}
	function initSuspenseListRenderState(workInProgress, isBackwards, tail, lastContentRow, tailMode, treeForkCount) {
		var renderState = workInProgress.memoizedState;
		null === renderState ? workInProgress.memoizedState = {
			isBackwards,
			rendering: null,
			renderingStartTime: 0,
			last: lastContentRow,
			tail,
			tailMode,
			treeForkCount
		} : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount);
	}
	function reverseChildren(fiber) {
		var row = fiber.child;
		for (fiber.child = null; null !== row;) {
			var nextRow = row.sibling;
			row.sibling = fiber.child;
			fiber.child = row;
			row = nextRow;
		}
	}
	function updateSuspenseListComponent(current, workInProgress, renderLanes) {
		var nextProps = workInProgress.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
		nextProps = nextProps.children;
		var suspenseContext = suspenseStackCursor.current;
		if (workInProgress.flags & 128) return pushSuspenseListContext(workInProgress, suspenseContext), null;
		var shouldForceFallback = 0 !== (suspenseContext & 2);
		shouldForceFallback ? (suspenseContext = suspenseContext & 1 | 2, workInProgress.flags |= 128) : suspenseContext &= 1;
		pushSuspenseListContext(workInProgress, suspenseContext);
		"backwards" === revealOrder && null !== current ? (reverseChildren(current), reconcileChildren(current, workInProgress, nextProps, renderLanes), reverseChildren(current)) : reconcileChildren(current, workInProgress, nextProps, renderLanes);
		nextProps = isHydrating ? treeForkCount : 0;
		if (!shouldForceFallback && null !== current && 0 !== (current.flags & 128)) a: for (current = workInProgress.child; null !== current;) {
			if (13 === current.tag) null !== current.memoizedState && scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
			else if (19 === current.tag) scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
			else if (null !== current.child) {
				current.child.return = current;
				current = current.child;
				continue;
			}
			if (current === workInProgress) break a;
			for (; null === current.sibling;) {
				if (null === current.return || current.return === workInProgress) break a;
				current = current.return;
			}
			current.sibling.return = current.return;
			current = current.sibling;
		}
		switch (revealOrder) {
			case "backwards":
				renderLanes = findLastContentRow(workInProgress.child);
				null === renderLanes ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null, reverseChildren(workInProgress));
				initSuspenseListRenderState(workInProgress, !0, revealOrder, null, tailMode, nextProps);
				break;
			case "unstable_legacy-backwards":
				renderLanes = null;
				revealOrder = workInProgress.child;
				for (workInProgress.child = null; null !== revealOrder;) {
					current = revealOrder.alternate;
					if (null !== current && null === findFirstSuspended(current)) {
						workInProgress.child = revealOrder;
						break;
					}
					current = revealOrder.sibling;
					revealOrder.sibling = renderLanes;
					renderLanes = revealOrder;
					revealOrder = current;
				}
				initSuspenseListRenderState(workInProgress, !0, renderLanes, null, tailMode, nextProps);
				break;
			case "together":
				initSuspenseListRenderState(workInProgress, !1, null, null, void 0, nextProps);
				break;
			case "independent":
				workInProgress.memoizedState = null;
				break;
			default: renderLanes = findLastContentRow(workInProgress.child), null === renderLanes ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null), initSuspenseListRenderState(workInProgress, !1, revealOrder, renderLanes, tailMode, nextProps);
		}
		return workInProgress.child;
	}
	function updateContextProvider(current, workInProgress, renderLanes) {
		var newProps = workInProgress.pendingProps;
		pushProvider(workInProgress, workInProgress.type, newProps.value);
		reconcileChildren(current, workInProgress, newProps.children, renderLanes);
		return workInProgress.child;
	}
	function bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes) {
		null !== current && (workInProgress.dependencies = current.dependencies);
		workInProgressRootSkippedLanes |= workInProgress.lanes;
		if (0 === (renderLanes & workInProgress.childLanes)) if (null !== current) {
			if (propagateParentContextChanges(current, workInProgress, renderLanes, !1), 0 === (renderLanes & workInProgress.childLanes)) return null;
		} else return null;
		if (null !== current && workInProgress.child !== current.child) throw Error(formatProdErrorMessage(153));
		if (null !== workInProgress.child) {
			current = workInProgress.child;
			renderLanes = createWorkInProgress(current, current.pendingProps);
			workInProgress.child = renderLanes;
			for (renderLanes.return = workInProgress; null !== current.sibling;) current = current.sibling, renderLanes = renderLanes.sibling = createWorkInProgress(current, current.pendingProps), renderLanes.return = workInProgress;
			renderLanes.sibling = null;
		}
		return workInProgress.child;
	}
	function checkScheduledUpdateOrContext(current, renderLanes) {
		if (0 !== (current.lanes & renderLanes)) return !0;
		current = current.dependencies;
		return null !== current && checkIfContextChanged(current) ? !0 : !1;
	}
	function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes) {
		switch (workInProgress.tag) {
			case 3:
				pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
				pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
				resetHydrationState();
				break;
			case 27:
			case 5:
				pushHostContext(workInProgress);
				break;
			case 4:
				pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
				break;
			case 10:
				pushProvider(workInProgress, workInProgress.type, workInProgress.memoizedProps.value);
				break;
			case 31:
				if (null !== workInProgress.memoizedState) return workInProgress.flags |= 128, pushDehydratedActivitySuspenseHandler(workInProgress), null;
				break;
			case 13:
				var state$108 = workInProgress.memoizedState;
				if (null !== state$108) {
					if (null !== state$108.dehydrated) return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags |= 128, null;
					state$108 = propagateParentContextChanges(current, workInProgress, renderLanes, !1);
					var primaryChildLanes = workInProgress.child.childLanes;
					if (state$108 || 0 !== (renderLanes & primaryChildLanes)) return updateSuspenseComponent(current, workInProgress, renderLanes);
					pushPrimaryTreeSuspenseHandler(workInProgress);
					current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
					return null !== current ? current.sibling : null;
				}
				pushPrimaryTreeSuspenseHandler(workInProgress);
				break;
			case 19:
				if (workInProgress.flags & 128) return updateSuspenseListComponent(current, workInProgress, renderLanes);
				primaryChildLanes = 0 !== (current.flags & 128);
				state$108 = 0 !== (renderLanes & workInProgress.childLanes);
				state$108 || (propagateParentContextChanges(current, workInProgress, renderLanes, !1), state$108 = 0 !== (renderLanes & workInProgress.childLanes));
				if (primaryChildLanes) {
					if (state$108) return updateSuspenseListComponent(current, workInProgress, renderLanes);
					workInProgress.flags |= 128;
				}
				primaryChildLanes = workInProgress.memoizedState;
				null !== primaryChildLanes && (primaryChildLanes.rendering = null, primaryChildLanes.tail = null, primaryChildLanes.lastEffect = null);
				pushSuspenseListContext(workInProgress, suspenseStackCursor.current);
				if (state$108) break;
				else return null;
			case 22: return workInProgress.lanes = 0, updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
			case 24: pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
		}
		return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
	}
	function beginWork(current, workInProgress, renderLanes) {
		if (null !== current) if (current.memoizedProps !== workInProgress.pendingProps) didReceiveUpdate = !0;
		else {
			if (!checkScheduledUpdateOrContext(current, renderLanes) && 0 === (workInProgress.flags & 128)) return didReceiveUpdate = !1, attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes);
			didReceiveUpdate = 0 !== (current.flags & 131072) ? !0 : !1;
		}
		else didReceiveUpdate = !1, isHydrating && 0 !== (workInProgress.flags & 1048576) && pushTreeId(workInProgress, treeForkCount, workInProgress.index);
		workInProgress.lanes = 0;
		switch (workInProgress.tag) {
			case 16:
				a: {
					var props = workInProgress.pendingProps;
					current = resolveLazy(workInProgress.elementType);
					workInProgress.type = current;
					if ("function" === typeof current) shouldConstruct(current) ? (props = resolveClassComponentProps(current, props), workInProgress.tag = 1, workInProgress = updateClassComponent(null, workInProgress, current, props, renderLanes)) : (workInProgress.tag = 0, workInProgress = updateFunctionComponent(null, workInProgress, current, props, renderLanes));
					else {
						if (void 0 !== current && null !== current) {
							var $$typeof = current.$$typeof;
							if ($$typeof === REACT_FORWARD_REF_TYPE) {
								workInProgress.tag = 11;
								workInProgress = updateForwardRef(null, workInProgress, current, props, renderLanes);
								break a;
							} else if ($$typeof === REACT_MEMO_TYPE) {
								workInProgress.tag = 14;
								workInProgress = updateMemoComponent(null, workInProgress, current, props, renderLanes);
								break a;
							} else if ($$typeof === REACT_CONTEXT_TYPE) {
								workInProgress.tag = 10;
								workInProgress.type = current;
								workInProgress = updateContextProvider(null, workInProgress, renderLanes);
								break a;
							}
						}
						workInProgress = getComponentNameFromType(current) || current;
						throw Error(formatProdErrorMessage(306, workInProgress, ""));
					}
				}
				return workInProgress;
			case 0: return updateFunctionComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 1: return props = workInProgress.type, $$typeof = resolveClassComponentProps(props, workInProgress.pendingProps), updateClassComponent(current, workInProgress, props, $$typeof, renderLanes);
			case 3:
				a: {
					pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
					if (null === current) throw Error(formatProdErrorMessage(387));
					props = workInProgress.pendingProps;
					var prevState = workInProgress.memoizedState;
					$$typeof = prevState.element;
					cloneUpdateQueue(current, workInProgress);
					processUpdateQueue(workInProgress, props, null, renderLanes);
					var nextState = workInProgress.memoizedState;
					props = nextState.cache;
					pushProvider(workInProgress, CacheContext, props);
					props !== prevState.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, !0);
					suspendIfUpdateReadFromEntangledAsyncAction();
					props = nextState.element;
					if (prevState.isDehydrated) if (prevState = {
						element: props,
						isDehydrated: !1,
						cache: nextState.cache
					}, workInProgress.updateQueue.baseState = prevState, workInProgress.memoizedState = prevState, workInProgress.flags & 256) {
						workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
						break a;
					} else if (props !== $$typeof) {
						$$typeof = createCapturedValueAtFiber(Error(formatProdErrorMessage(424)), workInProgress);
						queueHydrationError($$typeof);
						workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
						break a;
					} else {
						current = workInProgress.stateNode.containerInfo;
						switch (current.nodeType) {
							case 9:
								current = current.body;
								break;
							default: current = "HTML" === current.nodeName ? current.ownerDocument.body : current;
						}
						nextHydratableInstance = getNextHydratable(current.firstChild);
						hydrationParentFiber = workInProgress;
						isHydrating = !0;
						hydrationErrors = null;
						rootOrSingletonContext = !0;
						renderLanes = mountChildFibers(workInProgress, null, props, renderLanes);
						for (workInProgress.child = renderLanes; renderLanes;) renderLanes.flags = renderLanes.flags & -3 | 0x8001000, renderLanes = renderLanes.sibling;
					}
					else {
						resetHydrationState();
						if (props === $$typeof) {
							workInProgress = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
							break a;
						}
						reconcileChildren(current, workInProgress, props, renderLanes);
					}
					workInProgress = workInProgress.child;
				}
				return workInProgress;
			case 26: return markRef(current, workInProgress), null === current ? (renderLanes = getResource(workInProgress.type, null, workInProgress.pendingProps, null)) ? workInProgress.memoizedState = renderLanes : isHydrating || (workInProgress.stateNode = createHoistableInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current, workInProgress)) : workInProgress.memoizedState = getResource(workInProgress.type, current.memoizedProps, workInProgress.pendingProps, current.memoizedState), null;
			case 27: return pushHostContext(workInProgress), null === current && isHydrating && (props = workInProgress.stateNode = resolveSingletonInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current), hydrationParentFiber = workInProgress, rootOrSingletonContext = !0, $$typeof = nextHydratableInstance, isSingletonScope(workInProgress.type) ? (previousHydratableOnEnteringScopedSingleton = $$typeof, nextHydratableInstance = getNextHydratable(props.firstChild)) : nextHydratableInstance = $$typeof), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), markRef(current, workInProgress), null === current && (workInProgress.flags |= 4194304), workInProgress.child;
			case 5:
				if (null === current && isHydrating) {
					if ($$typeof = props = nextHydratableInstance) props = canHydrateInstance(props, workInProgress.type, workInProgress.pendingProps, rootOrSingletonContext), null !== props ? (workInProgress.stateNode = props, hydrationParentFiber = workInProgress, nextHydratableInstance = getNextHydratable(props.firstChild), rootOrSingletonContext = !1, $$typeof = !0) : $$typeof = !1;
					$$typeof || throwOnHydrationMismatch(workInProgress);
				}
				pushHostContext(workInProgress);
				$$typeof = workInProgress.type;
				prevState = workInProgress.pendingProps;
				nextState = null !== current ? current.memoizedProps : null;
				props = prevState.children;
				shouldSetTextContent($$typeof, prevState) ? props = null : null !== nextState && shouldSetTextContent($$typeof, nextState) && (workInProgress.flags |= 32);
				null !== workInProgress.memoizedState && ($$typeof = renderWithHooks(current, workInProgress, TransitionAwareHostComponent, null, null, renderLanes), HostTransitionContext._currentValue = $$typeof);
				markRef(current, workInProgress);
				reconcileChildren(current, workInProgress, props, renderLanes);
				return workInProgress.child;
			case 6:
				if (null === current && isHydrating) {
					if (current = renderLanes = nextHydratableInstance) renderLanes = canHydrateTextInstance(renderLanes, workInProgress.pendingProps, rootOrSingletonContext), null !== renderLanes ? (workInProgress.stateNode = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null, current = !0) : current = !1;
					current || throwOnHydrationMismatch(workInProgress);
				}
				return null;
			case 13: return updateSuspenseComponent(current, workInProgress, renderLanes);
			case 4: return pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo), props = workInProgress.pendingProps, null === current ? workInProgress.child = reconcileChildFibers(workInProgress, null, props, renderLanes) : reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 11: return updateForwardRef(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 7: return props = workInProgress.pendingProps, markRef(current, workInProgress), reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 8: return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 12: return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 10: return updateContextProvider(current, workInProgress, renderLanes);
			case 9: return $$typeof = workInProgress.type._context, props = workInProgress.pendingProps.children, prepareToReadContext(workInProgress), $$typeof = readContext($$typeof), props = props($$typeof), workInProgress.flags |= 1, reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
			case 14: return updateMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 15: return updateSimpleMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
			case 19: return updateSuspenseListComponent(current, workInProgress, renderLanes);
			case 31: return updateActivityComponent(current, workInProgress, renderLanes);
			case 22: return updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
			case 24: return prepareToReadContext(workInProgress), props = readContext(CacheContext), null === current ? ($$typeof = peekCacheFromPool(), null === $$typeof && ($$typeof = workInProgressRoot, prevState = createCache(), $$typeof.pooledCache = prevState, prevState.refCount++, null !== prevState && ($$typeof.pooledCacheLanes |= renderLanes), $$typeof = prevState), workInProgress.memoizedState = {
				parent: props,
				cache: $$typeof
			}, initializeUpdateQueue(workInProgress), pushProvider(workInProgress, CacheContext, $$typeof)) : (0 !== (current.lanes & renderLanes) && (cloneUpdateQueue(current, workInProgress), processUpdateQueue(workInProgress, null, null, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction()), $$typeof = current.memoizedState, prevState = workInProgress.memoizedState, $$typeof.parent !== props ? ($$typeof = {
				parent: props,
				cache: props
			}, workInProgress.memoizedState = $$typeof, 0 === workInProgress.lanes && (workInProgress.memoizedState = workInProgress.updateQueue.baseState = $$typeof), pushProvider(workInProgress, CacheContext, props)) : (props = prevState.cache, pushProvider(workInProgress, CacheContext, props), props !== $$typeof.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, !0))), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
			case 30: return null === workInProgress.stateNode && (workInProgress.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), props = workInProgress.pendingProps, null != props.name && "auto" !== props.name ? workInProgress.flags |= null === current ? 18882560 : 18874368 : isHydrating && pushMaterializedTreeId(workInProgress), null !== current && current.memoizedProps.name !== props.name ? workInProgress.flags |= 4194816 : markRef(current, workInProgress), reconcileChildren(current, workInProgress, props.children, renderLanes), workInProgress.child;
			case 29: throw workInProgress.pendingProps;
		}
		throw Error(formatProdErrorMessage(156, workInProgress.tag));
	}
	function markUpdate(workInProgress) {
		workInProgress.flags |= 4;
	}
	function preloadInstanceAndSuspendIfNeeded(workInProgress, type, oldProps, newProps, renderLanes) {
		var JSCompiler_temp;
		if (JSCompiler_temp = 0 !== (workInProgress.mode & 32)) JSCompiler_temp = null === oldProps ? maySuspendCommit(type, newProps) : maySuspendCommit(type, newProps) && (newProps.src !== oldProps.src || newProps.srcSet !== oldProps.srcSet);
		if (JSCompiler_temp) {
			if (workInProgress.flags |= 16777216, (renderLanes & 335544128) === renderLanes) if (workInProgress.stateNode.complete) workInProgress.flags |= 8192;
			else if (shouldRemainOnPreviousScreen()) workInProgress.flags |= 8192;
			else throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
		} else workInProgress.flags &= -16777217;
	}
	function preloadResourceAndSuspendIfNeeded(workInProgress, resource) {
		if ("stylesheet" !== resource.type || 0 !== (resource.state.loading & 4)) workInProgress.flags &= -16777217;
		else if (workInProgress.flags |= 16777216, !preloadResource(resource)) if (shouldRemainOnPreviousScreen()) workInProgress.flags |= 8192;
		else throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
	}
	function scheduleRetryEffect(workInProgress, retryQueue) {
		null !== retryQueue && (workInProgress.flags |= 4);
		workInProgress.flags & 16384 && (retryQueue = 22 !== workInProgress.tag ? claimNextRetryLane() : 536870912, workInProgress.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
	}
	function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
		if (!isHydrating) switch (renderState.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var tailNode = renderState.tail, lastTailNode = null; null !== tailNode;) null !== tailNode.alternate && (lastTailNode = tailNode), tailNode = tailNode.sibling;
				null === lastTailNode ? hasRenderedATailFallback || null === renderState.tail ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode.sibling = null;
				break;
			default:
				hasRenderedATailFallback = renderState.tail;
				for (tailNode = null; null !== hasRenderedATailFallback;) null !== hasRenderedATailFallback.alternate && (tailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
				null === tailNode ? renderState.tail = null : tailNode.sibling = null;
		}
	}
	function bubbleProperties(completedWork) {
		var didBailout = null !== completedWork.alternate && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
		if (didBailout) for (var child$113 = completedWork.child; null !== child$113;) newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags & 0x47f00000, subtreeFlags |= child$113.flags & 0x47f00000, child$113.return = completedWork, child$113 = child$113.sibling;
		else for (child$113 = completedWork.child; null !== child$113;) newChildLanes |= child$113.lanes | child$113.childLanes, subtreeFlags |= child$113.subtreeFlags, subtreeFlags |= child$113.flags, child$113.return = completedWork, child$113 = child$113.sibling;
		completedWork.subtreeFlags |= subtreeFlags;
		completedWork.childLanes = newChildLanes;
		return didBailout;
	}
	function completeWork(current, workInProgress, renderLanes) {
		var newProps = workInProgress.pendingProps;
		popTreeContext(workInProgress);
		switch (workInProgress.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return bubbleProperties(workInProgress), null;
			case 1: return bubbleProperties(workInProgress), null;
			case 3:
				renderLanes = workInProgress.stateNode;
				newProps = null;
				null !== current && (newProps = current.memoizedState.cache);
				workInProgress.memoizedState.cache !== newProps && (workInProgress.flags |= 2048);
				popProvider(CacheContext);
				popHostContainer();
				renderLanes.pendingContext && (renderLanes.context = renderLanes.pendingContext, renderLanes.pendingContext = null);
				if (null === current || null === current.child) popHydrationState(workInProgress) ? markUpdate(workInProgress) : null === current || current.memoizedState.isDehydrated && 0 === (workInProgress.flags & 256) || (workInProgress.flags |= 1024, upgradeHydrationErrorsToRecoverable());
				bubbleProperties(workInProgress);
				return null;
			case 26:
				var type = workInProgress.type, nextResource = workInProgress.memoizedState;
				null === current ? (markUpdate(workInProgress), null !== nextResource ? (bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, null, newProps, renderLanes))) : nextResource ? nextResource !== current.memoizedState ? (markUpdate(workInProgress), bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), workInProgress.flags &= -16777217) : (current = current.memoizedProps, current !== newProps && markUpdate(workInProgress), bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, current, newProps, renderLanes));
				return null;
			case 27:
				popHostContext(workInProgress);
				renderLanes = rootInstanceStackCursor.current;
				type = workInProgress.type;
				if (null !== current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if (!newProps) {
						if (null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
						bubbleProperties(workInProgress);
						workInProgress.subtreeFlags &= -33554433;
						return null;
					}
					current = contextStackCursor.current;
					popHydrationState(workInProgress) ? prepareToHydrateHostInstance(workInProgress, current) : (current = resolveSingletonInstance(type, newProps, renderLanes), workInProgress.stateNode = current, markUpdate(workInProgress));
				}
				bubbleProperties(workInProgress);
				workInProgress.subtreeFlags &= -33554433;
				return null;
			case 5:
				popHostContext(workInProgress);
				type = workInProgress.type;
				if (null !== current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if (!newProps) {
						if (null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
						bubbleProperties(workInProgress);
						workInProgress.subtreeFlags &= -33554433;
						return null;
					}
					nextResource = contextStackCursor.current;
					if (popHydrationState(workInProgress)) prepareToHydrateHostInstance(workInProgress, nextResource);
					else {
						var ownerDocument = getOwnerDocumentFromRootContainer(rootInstanceStackCursor.current);
						switch (nextResource) {
							case 1:
								nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
								break;
							case 2:
								nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
								break;
							default: switch (type) {
								case "svg":
									nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
									break;
								case "math":
									nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
									break;
								case "script":
									nextResource = ownerDocument.createElement("div");
									nextResource.innerHTML = "<script><\/script>";
									nextResource = nextResource.removeChild(nextResource.firstChild);
									break;
								case "select":
									nextResource = "string" === typeof newProps.is ? ownerDocument.createElement("select", { is: newProps.is }) : ownerDocument.createElement("select");
									newProps.multiple ? nextResource.multiple = !0 : newProps.size && (nextResource.size = newProps.size);
									break;
								default: nextResource = "string" === typeof newProps.is ? ownerDocument.createElement(type, { is: newProps.is }) : ownerDocument.createElement(type);
							}
						}
						nextResource[internalInstanceKey] = workInProgress;
						nextResource[internalPropsKey] = newProps;
						a: for (ownerDocument = workInProgress.child; null !== ownerDocument;) {
							if (5 === ownerDocument.tag || 6 === ownerDocument.tag) nextResource.appendChild(ownerDocument.stateNode);
							else if (4 !== ownerDocument.tag && 27 !== ownerDocument.tag && null !== ownerDocument.child) {
								ownerDocument.child.return = ownerDocument;
								ownerDocument = ownerDocument.child;
								continue;
							}
							if (ownerDocument === workInProgress) break a;
							for (; null === ownerDocument.sibling;) {
								if (null === ownerDocument.return || ownerDocument.return === workInProgress) break a;
								ownerDocument = ownerDocument.return;
							}
							ownerDocument.sibling.return = ownerDocument.return;
							ownerDocument = ownerDocument.sibling;
						}
						workInProgress.stateNode = nextResource;
						a: switch (setInitialProperties(nextResource, type, newProps), type) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								newProps = !!newProps.autoFocus;
								break a;
							case "img":
								newProps = !0;
								break a;
							default: newProps = !1;
						}
						newProps && markUpdate(workInProgress);
					}
				}
				bubbleProperties(workInProgress);
				workInProgress.subtreeFlags &= -33554433;
				preloadInstanceAndSuspendIfNeeded(workInProgress, workInProgress.type, null === current ? null : current.memoizedProps, workInProgress.pendingProps, renderLanes);
				return null;
			case 6:
				if (current && null != workInProgress.stateNode) current.memoizedProps !== newProps && markUpdate(workInProgress);
				else {
					if ("string" !== typeof newProps && null === workInProgress.stateNode) throw Error(formatProdErrorMessage(166));
					current = rootInstanceStackCursor.current;
					if (popHydrationState(workInProgress)) {
						current = workInProgress.stateNode;
						renderLanes = workInProgress.memoizedProps;
						newProps = null;
						type = hydrationParentFiber;
						if (null !== type) switch (type.tag) {
							case 27:
							case 5: newProps = type.memoizedProps;
						}
						current[internalInstanceKey] = workInProgress;
						current = current.nodeValue === renderLanes || null !== newProps && !0 === newProps.suppressHydrationWarning || checkForUnmatchedText(current.nodeValue, renderLanes) ? !0 : !1;
						current || throwOnHydrationMismatch(workInProgress, !0);
					} else current = getOwnerDocumentFromRootContainer(current).createTextNode(newProps), current[internalInstanceKey] = workInProgress, workInProgress.stateNode = current;
				}
				bubbleProperties(workInProgress);
				return null;
			case 31:
				renderLanes = workInProgress.memoizedState;
				if (null === current || null !== current.memoizedState) {
					newProps = popHydrationState(workInProgress);
					if (null !== renderLanes) {
						if (null === current) {
							if (!newProps) throw Error(formatProdErrorMessage(318));
							current = workInProgress.memoizedState;
							current = null !== current ? current.dehydrated : null;
							if (!current) throw Error(formatProdErrorMessage(557));
							current[internalInstanceKey] = workInProgress;
						} else resetHydrationState(), 0 === (workInProgress.flags & 128) && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
						bubbleProperties(workInProgress);
						current = !1;
					} else renderLanes = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = renderLanes), current = !0;
					if (!current) {
						if (workInProgress.flags & 256) return popSuspenseHandler(workInProgress), workInProgress;
						popSuspenseHandler(workInProgress);
						return null;
					}
					if (0 !== (workInProgress.flags & 128)) throw Error(formatProdErrorMessage(558));
				}
				bubbleProperties(workInProgress);
				return null;
			case 13:
				newProps = workInProgress.memoizedState;
				if (null === current || null !== current.memoizedState && null !== current.memoizedState.dehydrated) {
					type = popHydrationState(workInProgress);
					if (null !== newProps && null !== newProps.dehydrated) {
						if (null === current) {
							if (!type) throw Error(formatProdErrorMessage(318));
							type = workInProgress.memoizedState;
							type = null !== type ? type.dehydrated : null;
							if (!type) throw Error(formatProdErrorMessage(317));
							type[internalInstanceKey] = workInProgress;
						} else resetHydrationState(), 0 === (workInProgress.flags & 128) && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
						bubbleProperties(workInProgress);
						type = !1;
					} else type = upgradeHydrationErrorsToRecoverable(), null !== current && null !== current.memoizedState && (current.memoizedState.hydrationErrors = type), type = !0;
					if (!type) {
						if (workInProgress.flags & 256) return popSuspenseHandler(workInProgress), workInProgress;
						popSuspenseHandler(workInProgress);
						return null;
					}
				}
				popSuspenseHandler(workInProgress);
				if (0 !== (workInProgress.flags & 128)) return workInProgress.lanes = renderLanes, workInProgress;
				renderLanes = null !== newProps;
				current = null !== current && null !== current.memoizedState;
				renderLanes && (newProps = workInProgress.child, type = null, null !== newProps.alternate && null !== newProps.alternate.memoizedState && null !== newProps.alternate.memoizedState.cachePool && (type = newProps.alternate.memoizedState.cachePool.pool), nextResource = null, null !== newProps.memoizedState && null !== newProps.memoizedState.cachePool && (nextResource = newProps.memoizedState.cachePool.pool), nextResource !== type && (newProps.flags |= 2048));
				renderLanes !== current && renderLanes && (workInProgress.child.flags |= 8192);
				scheduleRetryEffect(workInProgress, workInProgress.updateQueue);
				bubbleProperties(workInProgress);
				return null;
			case 4: return popHostContainer(), null === current && listenToAllSupportedEvents(workInProgress.stateNode.containerInfo), workInProgress.flags |= 67108864, bubbleProperties(workInProgress), null;
			case 10: return popProvider(workInProgress.type), bubbleProperties(workInProgress), null;
			case 19:
				popSuspenseListContext(workInProgress);
				newProps = workInProgress.memoizedState;
				if (null === newProps) return bubbleProperties(workInProgress), null;
				type = 0 !== (workInProgress.flags & 128);
				nextResource = newProps.rendering;
				if (null === nextResource) if (type) cutOffTailIfNeeded(newProps, !1);
				else {
					if (0 !== workInProgressRootExitStatus || null !== current && 0 !== (current.flags & 128)) for (current = workInProgress.child; null !== current;) {
						nextResource = findFirstSuspended(current);
						if (null !== nextResource) {
							workInProgress.flags |= 128;
							cutOffTailIfNeeded(newProps, !1);
							current = nextResource.updateQueue;
							workInProgress.updateQueue = current;
							scheduleRetryEffect(workInProgress, current);
							workInProgress.subtreeFlags = 0;
							current = renderLanes;
							for (renderLanes = workInProgress.child; null !== renderLanes;) resetWorkInProgress(renderLanes, current), renderLanes = renderLanes.sibling;
							pushSuspenseListContext(workInProgress, suspenseStackCursor.current & 1 | 2);
							isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
							return workInProgress.child;
						}
						current = current.sibling;
					}
					null !== newProps.tail && now() > workInProgressRootRenderTargetTime && (workInProgress.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress.lanes = 4194304);
				}
				else {
					if (!type) if (current = findFirstSuspended(nextResource), null !== current) {
						if (workInProgress.flags |= 128, type = !0, current = current.updateQueue, workInProgress.updateQueue = current, scheduleRetryEffect(workInProgress, current), cutOffTailIfNeeded(newProps, !0), null === newProps.tail && "collapsed" !== newProps.tailMode && "visible" !== newProps.tailMode && !nextResource.alternate && !isHydrating) return bubbleProperties(workInProgress), null;
					} else 2 * now() - newProps.renderingStartTime > workInProgressRootRenderTargetTime && 536870912 !== renderLanes && (workInProgress.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress.lanes = 4194304);
					newProps.isBackwards ? (nextResource.sibling = workInProgress.child, workInProgress.child = nextResource) : (current = newProps.last, null !== current ? current.sibling = nextResource : workInProgress.child = nextResource, newProps.last = nextResource);
				}
				if (null !== newProps.tail) {
					current = newProps.tail;
					a: {
						for (renderLanes = current; null !== renderLanes;) {
							if (null !== renderLanes.alternate) {
								renderLanes = !1;
								break a;
							}
							renderLanes = renderLanes.sibling;
						}
						renderLanes = !0;
					}
					newProps.rendering = current;
					newProps.tail = current.sibling;
					newProps.renderingStartTime = now();
					current.sibling = null;
					nextResource = suspenseStackCursor.current;
					nextResource = type ? nextResource & 1 | 2 : nextResource & 1;
					"visible" === newProps.tailMode || "collapsed" === newProps.tailMode || !renderLanes || isHydrating ? pushSuspenseListContext(workInProgress, nextResource) : (renderLanes = nextResource, push(suspenseHandlerStackCursor, workInProgress), push(suspenseStackCursor, renderLanes), null === shellBoundary && (shellBoundary = workInProgress));
					isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
					return current;
				}
				bubbleProperties(workInProgress);
				return null;
			case 22:
			case 23: return popSuspenseHandler(workInProgress), popHiddenContext(), newProps = null !== workInProgress.memoizedState, null !== current ? null !== current.memoizedState !== newProps && (workInProgress.flags |= 8192) : newProps && (workInProgress.flags |= 8192), newProps ? 0 !== (renderLanes & 536870912) && 0 === (workInProgress.flags & 128) && (bubbleProperties(workInProgress), workInProgress.subtreeFlags & 6 && (workInProgress.flags |= 8192)) : bubbleProperties(workInProgress), renderLanes = workInProgress.updateQueue, null !== renderLanes && scheduleRetryEffect(workInProgress, renderLanes.retryQueue), renderLanes = null, null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (renderLanes = current.memoizedState.cachePool.pool), newProps = null, null !== workInProgress.memoizedState && null !== workInProgress.memoizedState.cachePool && (newProps = workInProgress.memoizedState.cachePool.pool), newProps !== renderLanes && (workInProgress.flags |= 2048), null !== current && pop(resumedCache), null;
			case 24: return renderLanes = null, null !== current && (renderLanes = current.memoizedState.cache), workInProgress.memoizedState.cache !== renderLanes && (workInProgress.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress), null;
			case 25: return null;
			case 30: return workInProgress.flags |= 33554432, bubbleProperties(workInProgress), null;
		}
		throw Error(formatProdErrorMessage(156, workInProgress.tag));
	}
	function unwindWork(current, workInProgress) {
		popTreeContext(workInProgress);
		switch (workInProgress.tag) {
			case 1: return current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 3: return popProvider(CacheContext), popHostContainer(), current = workInProgress.flags, 0 !== (current & 65536) && 0 === (current & 128) ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 26:
			case 27:
			case 5: return popHostContext(workInProgress), null;
			case 31:
				if (null !== workInProgress.memoizedState) {
					popSuspenseHandler(workInProgress);
					if (null === workInProgress.alternate) throw Error(formatProdErrorMessage(340));
					resetHydrationState();
				}
				current = workInProgress.flags;
				return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 13:
				popSuspenseHandler(workInProgress);
				current = workInProgress.memoizedState;
				if (null !== current && null !== current.dehydrated) {
					if (null === workInProgress.alternate) throw Error(formatProdErrorMessage(340));
					resetHydrationState();
				}
				current = workInProgress.flags;
				return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 19: return popSuspenseListContext(workInProgress), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, current = workInProgress.memoizedState, null !== current && (current.rendering = null, current.tail = null), workInProgress.flags |= 4, workInProgress) : null;
			case 4: return popHostContainer(), null;
			case 10: return popProvider(workInProgress.type), null;
			case 22:
			case 23: return popSuspenseHandler(workInProgress), popHiddenContext(), null !== current && pop(resumedCache), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
			case 24: return popProvider(CacheContext), null;
			case 25: return null;
			default: return null;
		}
	}
	function unwindInterruptedWork(current, interruptedWork) {
		popTreeContext(interruptedWork);
		switch (interruptedWork.tag) {
			case 3:
				popProvider(CacheContext);
				popHostContainer();
				break;
			case 26:
			case 27:
			case 5:
				popHostContext(interruptedWork);
				break;
			case 4:
				popHostContainer();
				break;
			case 31:
				null !== interruptedWork.memoizedState && popSuspenseHandler(interruptedWork);
				break;
			case 13:
				popSuspenseHandler(interruptedWork);
				break;
			case 19:
				popSuspenseListContext(interruptedWork);
				break;
			case 10:
				popProvider(interruptedWork.type);
				break;
			case 22:
			case 23:
				popSuspenseHandler(interruptedWork);
				popHiddenContext();
				null !== current && pop(resumedCache);
				break;
			case 24: popProvider(CacheContext);
		}
	}
	function commitHookEffectListMount(flags, finishedWork) {
		try {
			var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
			if (null !== lastEffect) {
				var firstEffect = lastEffect.next;
				updateQueue = firstEffect;
				do {
					if ((updateQueue.tag & flags) === flags) {
						lastEffect = void 0;
						var create = updateQueue.create, inst = updateQueue.inst;
						lastEffect = create();
						inst.destroy = lastEffect;
					}
					updateQueue = updateQueue.next;
				} while (updateQueue !== firstEffect);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
		try {
			var updateQueue = finishedWork.updateQueue, lastEffect = null !== updateQueue ? updateQueue.lastEffect : null;
			if (null !== lastEffect) {
				var firstEffect = lastEffect.next;
				updateQueue = firstEffect;
				do {
					if ((updateQueue.tag & flags) === flags) {
						var inst = updateQueue.inst, destroy = inst.destroy;
						if (void 0 !== destroy) {
							inst.destroy = void 0;
							lastEffect = finishedWork;
							var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
							try {
								destroy_();
							} catch (error) {
								captureCommitPhaseError(lastEffect, nearestMountedAncestor, error);
							}
						}
					}
					updateQueue = updateQueue.next;
				} while (updateQueue !== firstEffect);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitClassCallbacks(finishedWork) {
		var updateQueue = finishedWork.updateQueue;
		if (null !== updateQueue) {
			var instance = finishedWork.stateNode;
			try {
				commitCallbacks(updateQueue, instance);
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
		}
	}
	function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
		instance.props = resolveClassComponentProps(current.type, current.memoizedProps);
		instance.state = current.memoizedState;
		try {
			instance.componentWillUnmount();
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		}
	}
	function safelyAttachRef(current, nearestMountedAncestor) {
		try {
			var ref = current.ref;
			if (null !== ref) {
				switch (current.tag) {
					case 26:
					case 27:
					case 5:
						var instanceToUse = current.stateNode;
						break;
					case 30:
						var instance = current.stateNode, name = getViewTransitionName(current.memoizedProps, instance);
						if (null === instance.ref || instance.ref.name !== name) instance.ref = createViewTransitionInstance(name);
						instanceToUse = instance.ref;
						break;
					case 7:
						if (null === current.stateNode) {
							var fragmentInstance = new FragmentInstance(current);
							traverseVisibleInstancesAndTextInstances(current.child, !1, addFragmentHandleToFiber, fragmentInstance, void 0, void 0);
							current.stateNode = fragmentInstance;
						}
						instanceToUse = current.stateNode;
						break;
					default: instanceToUse = current.stateNode;
				}
				"function" === typeof ref ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
			}
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		}
	}
	function safelyDetachRef(current, nearestMountedAncestor) {
		var ref = current.ref, refCleanup = current.refCleanup;
		if (null !== ref) if ("function" === typeof refCleanup) try {
			refCleanup();
		} catch (error) {
			captureCommitPhaseError(current, nearestMountedAncestor, error);
		} finally {
			current.refCleanup = null, current = current.alternate, null != current && (current.refCleanup = null);
		}
		else if ("function" === typeof ref) try {
			ref(null);
		} catch (error$148) {
			captureCommitPhaseError(current, nearestMountedAncestor, error$148);
		}
		else ref.current = null;
	}
	function commitNewChildToFragmentInstances(fiber, parentFragmentInstances) {
		if ((5 === fiber.tag || 27 === fiber.tag || 6 === fiber.tag) && null === fiber.alternate && null !== parentFragmentInstances) for (var i = 0; i < parentFragmentInstances.length; i++) commitNewChildToFragmentInstance(fiber.stateNode, parentFragmentInstances[i]);
	}
	function commitFragmentInstanceInsertionEffects(fiber) {
		for (var parent = fiber.return; null !== parent;) {
			isFragmentInstanceParent(parent) && commitNewChildToFragmentInstance(fiber.stateNode, parent.stateNode);
			if (isFragmentInstanceHostBoundary(parent)) break;
			parent = parent.return;
		}
	}
	function commitFragmentInstanceDeletionEffects(fiber) {
		for (var parent = fiber.return; null !== parent;) {
			isFragmentInstanceParent(parent) && deleteChildFromFragmentInstance(fiber.stateNode, parent.stateNode);
			if (isFragmentInstanceHostBoundary(parent)) break;
			parent = parent.return;
		}
	}
	function isFragmentInstanceHostBoundary(fiber) {
		return 5 === fiber.tag || 3 === fiber.tag || 27 === fiber.tag;
	}
	function isFragmentInstanceParent(fiber) {
		return fiber && 7 === fiber.tag && null !== fiber.stateNode;
	}
	function commitHostMount(finishedWork) {
		var type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
		try {
			a: switch (type) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					props.autoFocus && instance.focus();
					break a;
				case "img": props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
			}
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function commitHostUpdate(finishedWork, newProps, oldProps) {
		try {
			var domElement = finishedWork.stateNode;
			updateProperties(domElement, finishedWork.type, oldProps, newProps);
			domElement[internalPropsKey] = newProps;
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function isHostParent(fiber) {
		return 5 === fiber.tag || 3 === fiber.tag || 26 === fiber.tag || 27 === fiber.tag && isSingletonScope(fiber.type) || 4 === fiber.tag;
	}
	function getHostSibling(fiber) {
		a: for (;;) {
			for (; null === fiber.sibling;) {
				if (null === fiber.return || isHostParent(fiber.return)) return null;
				fiber = fiber.return;
			}
			fiber.sibling.return = fiber.return;
			for (fiber = fiber.sibling; 5 !== fiber.tag && 6 !== fiber.tag && 18 !== fiber.tag;) {
				if (27 === fiber.tag && isSingletonScope(fiber.type)) continue a;
				if (fiber.flags & 2) continue a;
				if (null === fiber.child || 4 === fiber.tag) continue a;
				else fiber.child.return = fiber, fiber = fiber.child;
			}
			if (!(fiber.flags & 2)) return fiber.stateNode;
		}
	}
	function insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances) {
		var tag = node.tag;
		if (5 === tag || 6 === tag) tag = node.stateNode, before ? (9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent).insertBefore(tag, before) : (before = 9 === parent.nodeType ? parent.body : "HTML" === parent.nodeName ? parent.ownerDocument.body : parent, before.appendChild(tag), parent = parent._reactRootContainer, null !== parent && void 0 !== parent || null !== before.onclick || (before.onclick = noop$1)), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = !0;
		else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode, before = null)), node = node.child, null !== node)) for (insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances), node = node.sibling; null !== node;) insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances), node = node.sibling;
	}
	function insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances) {
		var tag = node.tag;
		if (5 === tag || 6 === tag) tag = node.stateNode, before ? parent.insertBefore(tag, before) : parent.appendChild(tag), commitNewChildToFragmentInstances(node, parentFragmentInstances), viewTransitionMutationContext = !0;
		else if (4 !== tag && (27 === tag && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode)), node = node.child, null !== node)) for (insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances), node = node.sibling; null !== node;) insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances), node = node.sibling;
	}
	function commitHostSingletonAcquisition(finishedWork) {
		var singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
		try {
			for (var type = finishedWork.type, attributes = singleton.attributes; attributes.length;) singleton.removeAttributeNode(attributes[0]);
			setInitialProperties(singleton, type, props);
			singleton[internalInstanceKey] = finishedWork;
			singleton[internalPropsKey] = props;
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	var shouldStartViewTransition = !1, appearingViewTransitions = null;
	function trackEnterViewTransitions(placement) {
		if (30 === placement.tag || 0 !== (placement.subtreeFlags & 33554432)) shouldStartViewTransition = !0;
	}
	var viewTransitionCancelableChildren = null;
	function pushViewTransitionCancelableScope() {
		var prevChildren = viewTransitionCancelableChildren;
		viewTransitionCancelableChildren = null;
		return prevChildren;
	}
	var viewTransitionHostInstanceIdx = 0;
	function applyViewTransitionToHostInstances(fiber, name, className, collectMeasurements, stopAtNestedViewTransitions) {
		viewTransitionHostInstanceIdx = 0;
		return applyViewTransitionToHostInstancesRecursive(fiber.child, name, className, collectMeasurements, stopAtNestedViewTransitions);
	}
	function applyViewTransitionToHostInstancesRecursive(child, name, className, collectMeasurements, stopAtNestedViewTransitions) {
		for (var inViewport = !1; null !== child;) {
			if (5 === child.tag) {
				var instance = child.stateNode;
				if (null !== collectMeasurements) {
					var measurement = measureInstance(instance);
					collectMeasurements.push(measurement);
					measurement.view && (inViewport = !0);
				} else inViewport || measureInstance(instance).view && (inViewport = !0);
				shouldStartViewTransition = !0;
				applyViewTransitionName(instance, 0 === viewTransitionHostInstanceIdx ? name : name + "_" + viewTransitionHostInstanceIdx, className);
				viewTransitionHostInstanceIdx++;
			} else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions || applyViewTransitionToHostInstancesRecursive(child.child, name, className, collectMeasurements, stopAtNestedViewTransitions) && (inViewport = !0);
			child = child.sibling;
		}
		return inViewport;
	}
	function restoreViewTransitionOnHostInstances(child, stopAtNestedViewTransitions) {
		for (; null !== child;) {
			if (5 === child.tag) restoreViewTransitionName(child.stateNode, child.memoizedProps);
			else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions || restoreViewTransitionOnHostInstances(child.child, stopAtNestedViewTransitions);
			child = child.sibling;
		}
	}
	function commitAppearingPairViewTransitions(placement) {
		if (0 !== (placement.subtreeFlags & 18874368)) for (placement = placement.child; null !== placement;) {
			if (22 !== placement.tag || null === placement.memoizedState) {
				if (commitAppearingPairViewTransitions(placement), 30 === placement.tag && 0 !== (placement.flags & 18874368) && placement.stateNode.paired) {
					var props = placement.memoizedProps;
					if (null == props.name || "auto" === props.name) throw Error(formatProdErrorMessage(544));
					var name = props.name;
					props = getViewTransitionClassName(props.default, props.share);
					"none" !== props && (applyViewTransitionToHostInstances(placement, name, props, null, !1) || restoreViewTransitionOnHostInstances(placement.child, !1));
				}
			}
			placement = placement.sibling;
		}
	}
	function commitEnterViewTransitions(placement, gesture) {
		if (30 === placement.tag) {
			var state = placement.stateNode, props = placement.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, state.paired ? props.share : props.enter);
			"none" !== className ? applyViewTransitionToHostInstances(placement, name, className, null, !1) ? (commitAppearingPairViewTransitions(placement), state.paired || gesture || scheduleViewTransitionEvent(placement, props.onEnter)) : restoreViewTransitionOnHostInstances(placement.child, !1) : commitAppearingPairViewTransitions(placement);
		} else if (0 !== (placement.subtreeFlags & 33554432)) for (placement = placement.child; null !== placement;) commitEnterViewTransitions(placement, gesture), placement = placement.sibling;
		else commitAppearingPairViewTransitions(placement);
	}
	function commitDeletedPairViewTransitions(deletion) {
		if (null !== appearingViewTransitions && 0 !== appearingViewTransitions.size) {
			var pairs = appearingViewTransitions;
			if (0 !== (deletion.subtreeFlags & 18874368)) for (deletion = deletion.child; null !== deletion;) {
				if (22 !== deletion.tag || null === deletion.memoizedState) {
					if (30 === deletion.tag && 0 !== (deletion.flags & 18874368)) {
						var props = deletion.memoizedProps, name = props.name;
						if (null != name && "auto" !== name) {
							var pair = pairs.get(name);
							if (void 0 !== pair) {
								var className = getViewTransitionClassName(props.default, props.share);
								"none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, !1) ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, scheduleViewTransitionEvent(deletion, props.onShare)) : restoreViewTransitionOnHostInstances(deletion.child, !1));
								pairs.delete(name);
								if (0 === pairs.size) break;
							}
						}
					}
					commitDeletedPairViewTransitions(deletion);
				}
				deletion = deletion.sibling;
			}
		}
	}
	function commitExitViewTransitions(deletion) {
		if (30 === deletion.tag) {
			var props = deletion.memoizedProps, name = getViewTransitionName(props, deletion.stateNode), pair = null !== appearingViewTransitions ? appearingViewTransitions.get(name) : void 0, className = getViewTransitionClassName(props.default, void 0 !== pair ? props.share : props.exit);
			"none" !== className && (applyViewTransitionToHostInstances(deletion, name, className, null, !1) ? void 0 !== pair ? (className = deletion.stateNode, pair.paired = className, className.paired = pair, appearingViewTransitions.delete(name), scheduleViewTransitionEvent(deletion, props.onShare)) : scheduleViewTransitionEvent(deletion, props.onExit) : restoreViewTransitionOnHostInstances(deletion.child, !1));
			null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
		} else if (0 !== (deletion.subtreeFlags & 33554432)) for (deletion = deletion.child; null !== deletion;) commitExitViewTransitions(deletion), deletion = deletion.sibling;
		else null !== appearingViewTransitions && commitDeletedPairViewTransitions(deletion);
	}
	function commitNestedViewTransitions(changedParent) {
		for (changedParent = changedParent.child; null !== changedParent;) {
			if (30 === changedParent.tag) {
				var props = changedParent.memoizedProps, name = getViewTransitionName(props, changedParent.stateNode);
				props = getViewTransitionClassName(props.default, props.update);
				changedParent.flags &= -5;
				"none" !== props && applyViewTransitionToHostInstances(changedParent, name, props, changedParent.memoizedState = [], !1);
			} else 0 !== (changedParent.subtreeFlags & 33554432) && commitNestedViewTransitions(changedParent);
			changedParent = changedParent.sibling;
		}
	}
	function restorePairedViewTransitions(parent) {
		if (0 !== (parent.subtreeFlags & 18874368)) for (parent = parent.child; null !== parent;) {
			if (22 !== parent.tag || null === parent.memoizedState) {
				if (30 === parent.tag && 0 !== (parent.flags & 18874368)) {
					var instance = parent.stateNode;
					null !== instance.paired && (instance.paired = null, restoreViewTransitionOnHostInstances(parent.child, !1));
				}
				restorePairedViewTransitions(parent);
			}
			parent = parent.sibling;
		}
	}
	function restoreEnterOrExitViewTransitions(fiber) {
		if (30 === fiber.tag) fiber.stateNode.paired = null, restoreViewTransitionOnHostInstances(fiber.child, !1), restorePairedViewTransitions(fiber);
		else if (0 !== (fiber.subtreeFlags & 33554432)) for (fiber = fiber.child; null !== fiber;) restoreEnterOrExitViewTransitions(fiber), fiber = fiber.sibling;
		else restorePairedViewTransitions(fiber);
	}
	function restoreNestedViewTransitions(changedParent) {
		for (changedParent = changedParent.child; null !== changedParent;) 30 === changedParent.tag ? restoreViewTransitionOnHostInstances(changedParent.child, !1) : 0 !== (changedParent.subtreeFlags & 33554432) && restoreNestedViewTransitions(changedParent), changedParent = changedParent.sibling;
	}
	function measureViewTransitionHostInstancesRecursive(parentViewTransition, child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) {
		for (var inViewport = !1; null !== child;) {
			if (5 === child.tag) {
				var instance = child.stateNode;
				if (null !== previousMeasurements && viewTransitionHostInstanceIdx < previousMeasurements.length) {
					var previousMeasurement = previousMeasurements[viewTransitionHostInstanceIdx], nextMeasurement = measureInstance(instance);
					if (previousMeasurement.view || nextMeasurement.view) inViewport = !0;
					var JSCompiler_temp;
					if (JSCompiler_temp = 0 === (parentViewTransition.flags & 4)) if (nextMeasurement.clip) JSCompiler_temp = !0;
					else {
						JSCompiler_temp = previousMeasurement.rect;
						var newRect = nextMeasurement.rect;
						JSCompiler_temp = JSCompiler_temp.y !== newRect.y || JSCompiler_temp.x !== newRect.x || JSCompiler_temp.height !== newRect.height || JSCompiler_temp.width !== newRect.width;
					}
					JSCompiler_temp && (parentViewTransition.flags |= 4);
					nextMeasurement.abs ? nextMeasurement = !previousMeasurement.abs : (previousMeasurement = previousMeasurement.rect, nextMeasurement = nextMeasurement.rect, nextMeasurement = previousMeasurement.height !== nextMeasurement.height || previousMeasurement.width !== nextMeasurement.width);
					nextMeasurement && (parentViewTransition.flags |= 32);
				} else parentViewTransition.flags |= 32;
				0 !== (parentViewTransition.flags & 4) && applyViewTransitionName(instance, 0 === viewTransitionHostInstanceIdx ? newName : newName + "_" + viewTransitionHostInstanceIdx, className);
				inViewport && 0 !== (parentViewTransition.flags & 4) || (null === viewTransitionCancelableChildren && (viewTransitionCancelableChildren = []), viewTransitionCancelableChildren.push(instance, 0 === viewTransitionHostInstanceIdx ? oldName : oldName + "_" + viewTransitionHostInstanceIdx, child.memoizedProps));
				viewTransitionHostInstanceIdx++;
			} else if (22 !== child.tag || null === child.memoizedState) 30 === child.tag && stopAtNestedViewTransitions ? parentViewTransition.flags |= child.flags & 32 : measureViewTransitionHostInstancesRecursive(parentViewTransition, child.child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) && (inViewport = !0);
			child = child.sibling;
		}
		return inViewport;
	}
	function measureNestedViewTransitions(changedParent, gesture) {
		for (changedParent = changedParent.child; null !== changedParent;) {
			if (30 === changedParent.tag) {
				var props = changedParent.memoizedProps, state = changedParent.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(props.default, props.update);
				if (gesture) {
					state = state.clones;
					var previousMeasurements = null === state ? null : state.map(measureClonedInstance);
				} else previousMeasurements = changedParent.memoizedState, changedParent.memoizedState = null;
				state = changedParent;
				var child = changedParent.child;
				viewTransitionHostInstanceIdx = 0;
				name = measureViewTransitionHostInstancesRecursive(state, child, name, name, className, previousMeasurements, !1);
				0 !== (changedParent.flags & 4) && name && (gesture || scheduleViewTransitionEvent(changedParent, props.onUpdate));
			} else 0 !== (changedParent.subtreeFlags & 33554432) && measureNestedViewTransitions(changedParent, gesture);
			changedParent = changedParent.sibling;
		}
	}
	var offscreenSubtreeIsHidden = !1, offscreenSubtreeWasHidden = !1, offscreenDirectParentIsHidden = !1, needsFormReset = !1, PossiblyWeakSet = "function" === typeof WeakSet ? WeakSet : Set, nextEffect = null, viewTransitionContextChanged = !1, inUpdateViewTransition = !1, rootViewTransitionAffected = !1, rootViewTransitionNameCanceled = !1;
	function commitBeforeMutationEffects(root, firstChild, committedLanes) {
		root = root.containerInfo;
		eventsEnabled = _enabled;
		root = getActiveElementDeep(root);
		if (hasSelectionCapabilities(root)) {
			if ("selectionStart" in root) var JSCompiler_temp = {
				start: root.selectionStart,
				end: root.selectionEnd
			};
			else a: {
				JSCompiler_temp = (JSCompiler_temp = root.ownerDocument) && JSCompiler_temp.defaultView || window;
				var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
				if (selection && 0 !== selection.rangeCount) {
					JSCompiler_temp = selection.anchorNode;
					var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
					selection = selection.focusOffset;
					try {
						JSCompiler_temp.nodeType, focusNode.nodeType;
					} catch (e$21) {
						JSCompiler_temp = null;
						break a;
					}
					var length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root, parentNode = null;
					b: for (;;) {
						for (var next;;) {
							node !== JSCompiler_temp || 0 !== anchorOffset && 3 !== node.nodeType || (start = length + anchorOffset);
							node !== focusNode || 0 !== selection && 3 !== node.nodeType || (end = length + selection);
							3 === node.nodeType && (length += node.nodeValue.length);
							if (null === (next = node.firstChild)) break;
							parentNode = node;
							node = next;
						}
						for (;;) {
							if (node === root) break b;
							parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start = length);
							parentNode === focusNode && ++indexWithinFocus === selection && (end = length);
							if (null !== (next = node.nextSibling)) break;
							node = parentNode;
							parentNode = node.parentNode;
						}
						node = next;
					}
					JSCompiler_temp = -1 === start || -1 === end ? null : {
						start,
						end
					};
				} else JSCompiler_temp = null;
			}
			JSCompiler_temp = JSCompiler_temp || {
				start: 0,
				end: 0
			};
		} else JSCompiler_temp = null;
		selectionInformation = {
			focusedElem: root,
			selectionRange: JSCompiler_temp
		};
		_enabled = !1;
		committedLanes = (committedLanes & 335544064) === committedLanes;
		nextEffect = firstChild;
		for (firstChild = committedLanes ? 9270 : 1024; null !== nextEffect;) {
			root = nextEffect;
			if (committedLanes && (JSCompiler_temp = root.deletions, null !== JSCompiler_temp)) for (anchorOffset = 0; anchorOffset < JSCompiler_temp.length; anchorOffset++) committedLanes && commitExitViewTransitions(JSCompiler_temp[anchorOffset]);
			if (null === root.alternate && 0 !== (root.flags & 2)) committedLanes && trackEnterViewTransitions(root), commitBeforeMutationEffects_complete(committedLanes);
			else {
				if (22 === root.tag) {
					if (JSCompiler_temp = root.alternate, null !== root.memoizedState) {
						null !== JSCompiler_temp && null === JSCompiler_temp.memoizedState && committedLanes && commitExitViewTransitions(JSCompiler_temp);
						commitBeforeMutationEffects_complete(committedLanes);
						continue;
					} else if (null !== JSCompiler_temp && null !== JSCompiler_temp.memoizedState) {
						committedLanes && trackEnterViewTransitions(root);
						commitBeforeMutationEffects_complete(committedLanes);
						continue;
					}
				}
				JSCompiler_temp = root.child;
				0 !== (root.subtreeFlags & firstChild) && null !== JSCompiler_temp ? (JSCompiler_temp.return = root, nextEffect = JSCompiler_temp) : (committedLanes && commitNestedViewTransitions(root), commitBeforeMutationEffects_complete(committedLanes));
			}
		}
		appearingViewTransitions = null;
	}
	function commitBeforeMutationEffects_complete(isViewTransitionEligible$jscomp$0) {
		for (; null !== nextEffect;) {
			var fiber = nextEffect, isViewTransitionEligible = isViewTransitionEligible$jscomp$0, current = fiber.alternate, flags = fiber.flags;
			switch (fiber.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (0 !== (flags & 1024) && null !== current) {
						isViewTransitionEligible = void 0;
						flags = current.memoizedProps;
						current = current.memoizedState;
						var instance = fiber.stateNode;
						try {
							var resolvedPrevProps = resolveClassComponentProps(fiber.type, flags);
							isViewTransitionEligible = instance.getSnapshotBeforeUpdate(resolvedPrevProps, current);
							instance.__reactInternalSnapshotBeforeUpdate = isViewTransitionEligible;
						} catch (error) {
							captureCommitPhaseError(fiber, fiber.return, error);
						}
					}
					break;
				case 3:
					if (0 !== (flags & 1024)) {
						if (current = fiber.stateNode.containerInfo, isViewTransitionEligible = current.nodeType, 9 === isViewTransitionEligible) clearContainerSparingly(current);
						else if (1 === isViewTransitionEligible) switch (current.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								clearContainerSparingly(current);
								break;
							default: current.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					isViewTransitionEligible && null !== current && (isViewTransitionEligible = getViewTransitionName(current.memoizedProps, current.stateNode), flags = fiber.memoizedProps, flags = getViewTransitionClassName(flags.default, flags.update), "none" !== flags && applyViewTransitionToHostInstances(current, isViewTransitionEligible, flags, current.memoizedState = [], !0));
					break;
				default: if (0 !== (flags & 1024)) throw Error(formatProdErrorMessage(163));
			}
			current = fiber.sibling;
			if (null !== current) {
				current.return = fiber.return;
				nextEffect = current;
				break;
			}
			nextEffect = fiber.return;
		}
	}
	function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
		var flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitHookEffectListMount(5, finishedWork);
				break;
			case 1:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				if (flags & 4) if (finishedRoot = finishedWork.stateNode, null === current) try {
					finishedRoot.componentDidMount();
				} catch (error) {
					captureCommitPhaseError(finishedWork, finishedWork.return, error);
				}
				else {
					var prevProps = resolveClassComponentProps(finishedWork.type, current.memoizedProps);
					current = current.memoizedState;
					try {
						finishedRoot.componentDidUpdate(prevProps, current, finishedRoot.__reactInternalSnapshotBeforeUpdate);
					} catch (error$146) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error$146);
					}
				}
				flags & 64 && commitClassCallbacks(finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 3:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				if (flags & 64 && (finishedRoot = finishedWork.updateQueue, null !== finishedRoot)) {
					current = null;
					if (null !== finishedWork.child) switch (finishedWork.child.tag) {
						case 27:
						case 5:
							current = finishedWork.child.stateNode;
							break;
						case 1: current = finishedWork.child.stateNode;
					}
					try {
						commitCallbacks(finishedRoot, current);
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				break;
			case 27: null === current && flags & 4 && commitHostSingletonAcquisition(finishedWork);
			case 26:
			case 5:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				null === current && flags & 4 && commitHostMount(finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 12:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				break;
			case 31:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
				break;
			case 13:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
				flags & 64 && (finishedRoot = finishedWork.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot && (finishedWork = retryDehydratedSuspenseBoundary.bind(null, finishedWork), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
				break;
			case 22:
				flags = null !== finishedWork.memoizedState || offscreenSubtreeIsHidden;
				if (!flags) {
					var newOffscreenSubtreeWasHidden = null !== current && null !== current.memoizedState || offscreenSubtreeWasHidden;
					current = offscreenSubtreeIsHidden;
					prevProps = offscreenSubtreeWasHidden;
					offscreenSubtreeIsHidden = flags;
					(offscreenSubtreeWasHidden = newOffscreenSubtreeWasHidden) && !prevProps ? (flags = 2, 0 !== (finishedWork.subtreeFlags & 8772) && (flags |= 1), recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, flags)) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
					offscreenSubtreeIsHidden = current;
					offscreenSubtreeWasHidden = prevProps;
				}
				break;
			case 30:
				recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
				flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
				break;
			case 7: flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
			default: recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
		}
	}
	function hideOrUnhideAllChildren(parentFiber, isHidden) {
		for (parentFiber = parentFiber.child; null !== parentFiber;) hideOrUnhideAllChildrenOnFiber(parentFiber, isHidden), parentFiber = parentFiber.sibling;
	}
	function hideOrUnhideAllChildrenOnFiber(fiber, isHidden) {
		switch (fiber.tag) {
			case 5:
			case 26:
				try {
					var instance = fiber.stateNode;
					if (isHidden) {
						var style = instance.style;
						"function" === typeof style.setProperty ? style.setProperty("display", "none", "important") : style.display = "none";
					} else {
						var instance$jscomp$0 = fiber.stateNode, styleProp = fiber.memoizedProps.style, display = void 0 !== styleProp && null !== styleProp && styleProp.hasOwnProperty("display") ? styleProp.display : null;
						instance$jscomp$0.style.display = null == display || "boolean" === typeof display ? "" : ("" + display).trim();
					}
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				hideOrUnhideNearestPortals(fiber, isHidden);
				break;
			case 6:
				try {
					fiber.stateNode.nodeValue = isHidden ? "" : fiber.memoizedProps, viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				break;
			case 18:
				try {
					var instance$jscomp$1 = fiber.stateNode;
					isHidden ? hideOrUnhideDehydratedBoundary(instance$jscomp$1, !0) : hideOrUnhideDehydratedBoundary(fiber.stateNode, !1);
				} catch (error) {
					captureCommitPhaseError(fiber, fiber.return, error);
				}
				break;
			case 22:
			case 23:
				null === fiber.memoizedState && hideOrUnhideAllChildren(fiber, isHidden);
				break;
			default: hideOrUnhideAllChildren(fiber, isHidden);
		}
	}
	function hideOrUnhideNearestPortals(parentFiber, isHidden$jscomp$0) {
		if (parentFiber.subtreeFlags & 67108864) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			a: {
				var fiber = parentFiber, isHidden = isHidden$jscomp$0;
				switch (fiber.tag) {
					case 4:
						hideOrUnhideAllChildrenOnFiber(fiber, isHidden);
						break a;
					case 22:
						null === fiber.memoizedState && hideOrUnhideNearestPortals(fiber, isHidden);
						break a;
					default: hideOrUnhideNearestPortals(fiber, isHidden);
				}
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function detachFiberAfterEffects(fiber) {
		var alternate = fiber.alternate;
		null !== alternate && (fiber.alternate = null, detachFiberAfterEffects(alternate));
		fiber.child = null;
		fiber.deletions = null;
		fiber.sibling = null;
		5 === fiber.tag && (alternate = fiber.stateNode, null !== alternate && detachDeletedInstance(alternate));
		fiber.stateNode = null;
		fiber.return = null;
		fiber.dependencies = null;
		fiber.memoizedProps = null;
		fiber.memoizedState = null;
		fiber.pendingProps = null;
		fiber.stateNode = null;
		fiber.updateQueue = null;
	}
	var hostParent = null, hostParentIsContainer = !1;
	function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
		for (parent = parent.child; null !== parent;) commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent), parent = parent.sibling;
	}
	function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
		if (injectedHook && "function" === typeof injectedHook.onCommitFiberUnmount) try {
			injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
		} catch (err) {}
		switch (deletedFiber.tag) {
			case 26:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && !offscreenSubtreeWasHidden && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
				break;
			case 27:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				commitFragmentInstanceDeletionEffects(deletedFiber);
				var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
				isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = !1);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				releaseSingletonInstance(deletedFiber.stateNode, deletedFiber.type, deletedFiber.memoizedProps);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				break;
			case 5: offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), commitFragmentInstanceDeletionEffects(deletedFiber);
			case 6:
				6 === deletedFiber.tag && commitFragmentInstanceDeletionEffects(deletedFiber);
				prevHostParent = hostParent;
				prevHostParentIsContainer = hostParentIsContainer;
				hostParent = null;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				if (null !== hostParent) if (hostParentIsContainer) try {
					(9 === hostParent.nodeType ? hostParent.body : "HTML" === hostParent.nodeName ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode), viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
				}
				else try {
					hostParent.removeChild(deletedFiber.stateNode), viewTransitionMutationContext = !0;
				} catch (error) {
					captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
				}
				break;
			case 18:
				null !== hostParent && (hostParentIsContainer ? (finishedRoot = hostParent, clearHydrationBoundary(9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, deletedFiber.stateNode), retryIfBlockedOn(finishedRoot)) : clearHydrationBoundary(hostParent, deletedFiber.stateNode));
				break;
			case 4:
				prevHostParent = hostParent;
				prevHostParentIsContainer = hostParentIsContainer;
				hostParent = deletedFiber.stateNode.containerInfo;
				hostParentIsContainer = !0;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				hostParent = prevHostParent;
				hostParentIsContainer = prevHostParentIsContainer;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor);
				offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 1:
				offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, "function" === typeof prevHostParent.componentWillUnmount && safelyCallComponentWillUnmount(deletedFiber, nearestMountedAncestor, prevHostParent));
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 21:
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 22:
				offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || null !== deletedFiber.memoizedState;
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				offscreenSubtreeWasHidden = prevHostParent;
				break;
			case 30:
				safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			case 7:
				offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
				recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
				break;
			default: recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
		}
	}
	function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
		if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot))) {
			finishedRoot = finishedRoot.dehydrated;
			try {
				retryIfBlockedOn(finishedRoot);
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
		}
	}
	function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
		if (null === finishedWork.memoizedState && (finishedRoot = finishedWork.alternate, null !== finishedRoot && (finishedRoot = finishedRoot.memoizedState, null !== finishedRoot && (finishedRoot = finishedRoot.dehydrated, null !== finishedRoot)))) try {
			retryIfBlockedOn(finishedRoot);
		} catch (error) {
			captureCommitPhaseError(finishedWork, finishedWork.return, error);
		}
	}
	function getRetryCache(finishedWork) {
		switch (finishedWork.tag) {
			case 31:
			case 13:
			case 19:
				var retryCache = finishedWork.stateNode;
				null === retryCache && (retryCache = finishedWork.stateNode = new PossiblyWeakSet());
				return retryCache;
			case 22: return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, null === retryCache && (retryCache = finishedWork._retryCache = new PossiblyWeakSet()), retryCache;
			default: throw Error(formatProdErrorMessage(435, finishedWork.tag));
		}
	}
	function attachSuspenseRetryListeners(finishedWork, wakeables) {
		var retryCache = getRetryCache(finishedWork);
		wakeables.forEach(function(wakeable) {
			if (!retryCache.has(wakeable)) {
				retryCache.add(wakeable);
				var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
				wakeable.then(retry, retry);
			}
		});
	}
	function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber, lanes) {
		var deletions = parentFiber.deletions;
		if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
			var childToDelete = deletions[i], root = root$jscomp$0, returnFiber = parentFiber, parent = returnFiber;
			a: for (; null !== parent;) {
				switch (parent.tag) {
					case 27:
						if (isSingletonScope(parent.type)) {
							hostParent = parent.stateNode;
							hostParentIsContainer = !1;
							break a;
						}
						break;
					case 5:
						hostParent = parent.stateNode;
						hostParentIsContainer = !1;
						break a;
					case 3:
					case 4:
						hostParent = parent.stateNode.containerInfo;
						hostParentIsContainer = !0;
						break a;
				}
				parent = parent.return;
			}
			if (null === hostParent) throw Error(formatProdErrorMessage(160));
			commitDeletionEffectsOnFiber(root, returnFiber, childToDelete);
			hostParent = null;
			hostParentIsContainer = !1;
			root = childToDelete.alternate;
			null !== root && (root.return = null);
			childToDelete.return = null;
		}
		if (parentFiber.subtreeFlags & 13886) for (parentFiber = parentFiber.child; null !== parentFiber;) commitMutationEffectsOnFiber(parentFiber, root$jscomp$0, lanes), parentFiber = parentFiber.sibling;
	}
	var currentHoistableRoot = null;
	function commitMutationEffectsOnFiber(finishedWork, root, lanes) {
		var current = finishedWork.alternate, flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (flags & 4 && (current = finishedWork.updateQueue, current = null !== current ? current.events : null, null !== current)) for (var ii = 0; ii < current.length; ii++) {
					var _eventPayloads$ii2 = current[ii];
					_eventPayloads$ii2.ref.impl = _eventPayloads$ii2.nextImpl;
				}
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
				break;
			case 1:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, null !== finishedWork && (root = finishedWork.callbacks, null !== root && (lanes = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = null === lanes ? root : lanes.concat(root))));
				break;
			case 26:
				ii = currentHoistableRoot;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				if (flags & 4) if (flags = null !== current ? current.memoizedState : null, lanes = finishedWork.memoizedState, null === current) if (null === lanes) if (null === finishedWork.stateNode) if (offscreenSubtreeIsHidden) finishedWork.stateNode = createHoistableInstance(finishedWork.type, finishedWork.memoizedProps, root.containerInfo, finishedWork);
				else {
					a: {
						root = finishedWork.type;
						lanes = finishedWork.memoizedProps;
						flags = ii.ownerDocument || ii;
						b: switch (root) {
							case "title":
								current = flags.getElementsByTagName("title")[0];
								if (!current || current[internalHoistableMarker] || current[internalInstanceKey] || "http://www.w3.org/2000/svg" === current.namespaceURI || current.hasAttribute("itemprop")) current = flags.createElement(root), flags.head.insertBefore(current, flags.querySelector("head > title"));
								setInitialProperties(current, root, lanes);
								current[internalInstanceKey] = finishedWork;
								markNodeAsHoistable(current);
								root = current;
								break a;
							case "link":
								if (ii = getHydratableHoistableCache("link", "href", flags).get(root + (lanes.href || ""))) {
									for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++) if (current = ii[_eventPayloads$ii2], current.getAttribute("href") === (null == lanes.href || "" === lanes.href ? null : lanes.href) && current.getAttribute("rel") === (null == lanes.rel ? null : lanes.rel) && current.getAttribute("title") === (null == lanes.title ? null : lanes.title) && current.getAttribute("crossorigin") === (null == lanes.crossOrigin ? null : lanes.crossOrigin)) {
										ii.splice(_eventPayloads$ii2, 1);
										break b;
									}
								}
								current = flags.createElement(root);
								setInitialProperties(current, root, lanes);
								flags.head.appendChild(current);
								break;
							case "meta":
								if (ii = getHydratableHoistableCache("meta", "content", flags).get(root + (lanes.content || ""))) {
									for (_eventPayloads$ii2 = 0; _eventPayloads$ii2 < ii.length; _eventPayloads$ii2++) if (current = ii[_eventPayloads$ii2], current.getAttribute("content") === (null == lanes.content ? null : "" + lanes.content) && current.getAttribute("name") === (null == lanes.name ? null : lanes.name) && current.getAttribute("property") === (null == lanes.property ? null : lanes.property) && current.getAttribute("http-equiv") === (null == lanes.httpEquiv ? null : lanes.httpEquiv) && current.getAttribute("charset") === (null == lanes.charSet ? null : lanes.charSet)) {
										ii.splice(_eventPayloads$ii2, 1);
										break b;
									}
								}
								current = flags.createElement(root);
								setInitialProperties(current, root, lanes);
								flags.head.appendChild(current);
								break;
							default: throw Error(formatProdErrorMessage(468, root));
						}
						current[internalInstanceKey] = finishedWork;
						markNodeAsHoistable(current);
						root = current;
					}
					finishedWork.stateNode = root;
				}
				else offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode);
				else finishedWork.stateNode = acquireResource(ii, lanes, finishedWork.memoizedProps);
				else flags !== lanes ? (null === flags ? (root = current.stateNode, null === root || offscreenSubtreeWasHidden || root.parentNode.removeChild(root)) : flags.count--, null === lanes ? offscreenSubtreeIsHidden || mountHoistable(ii, finishedWork.type, finishedWork.stateNode) : acquireResource(ii, lanes, finishedWork.memoizedProps)) : null === lanes && null !== finishedWork.stateNode && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
				break;
			case 27:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				null !== current && flags & 4 && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
				break;
			case 5:
				ii = offscreenDirectParentIsHidden;
				offscreenDirectParentIsHidden = !1;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				offscreenDirectParentIsHidden = ii;
				commitReconciliationEffects(finishedWork);
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				if (finishedWork.flags & 32) {
					root = finishedWork.stateNode;
					try {
						setTextContent(root, ""), viewTransitionMutationContext = !0;
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				flags & 4 && null != finishedWork.stateNode && (root = finishedWork.memoizedProps, commitHostUpdate(finishedWork, root, null !== current ? current.memoizedProps : root));
				flags & 1024 && (needsFormReset = !0);
				break;
			case 6:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				if (flags & 4) {
					if (null === finishedWork.stateNode) throw Error(formatProdErrorMessage(162));
					root = finishedWork.memoizedProps;
					lanes = finishedWork.stateNode;
					try {
						lanes.nodeValue = root, viewTransitionMutationContext = !0;
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				}
				break;
			case 3:
				viewTransitionMutationContext = !1;
				tagCaches = null;
				ii = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(root.containerInfo);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				currentHoistableRoot = ii;
				commitReconciliationEffects(finishedWork);
				if (flags & 4 && null !== current && current.memoizedState.isDehydrated) try {
					retryIfBlockedOn(root.containerInfo);
				} catch (error) {
					captureCommitPhaseError(finishedWork, finishedWork.return, error);
				}
				needsFormReset && (needsFormReset = !1, recursivelyResetForms(finishedWork));
				viewTransitionMutationContext = !1;
				break;
			case 4:
				flags = offscreenDirectParentIsHidden;
				offscreenDirectParentIsHidden = offscreenSubtreeIsHidden;
				current = pushMutationContext();
				ii = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(finishedWork.stateNode.containerInfo);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				currentHoistableRoot = ii;
				viewTransitionMutationContext && inUpdateViewTransition && (rootViewTransitionAffected = !0);
				viewTransitionMutationContext = current;
				offscreenDirectParentIsHidden = flags;
				break;
			case 12:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				break;
			case 31:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 13:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				finishedWork.child.flags & 8192 && null !== finishedWork.memoizedState !== (null !== current && null !== current.memoizedState) && (globalMostRecentFallbackTime = now());
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 22:
				ii = null !== finishedWork.memoizedState;
				_eventPayloads$ii2 = null !== current && null !== current.memoizedState;
				var prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden, prevOffscreenDirectParentIsHidden$166 = offscreenDirectParentIsHidden;
				offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || ii;
				offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166 || ii;
				offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || _eventPayloads$ii2;
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
				offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden$166;
				offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden;
				commitReconciliationEffects(finishedWork);
				flags & 8192 && (root = finishedWork.stateNode, root._visibility = ii ? root._visibility & -2 : root._visibility | 1, !ii || null === current || _eventPayloads$ii2 || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || (root = _eventPayloads$ii2 || offscreenSubtreeWasHidden, lanes = offscreenSubtreeIsHidden, current = offscreenSubtreeWasHidden, offscreenSubtreeIsHidden = ii || offscreenSubtreeIsHidden, offscreenSubtreeWasHidden = root, recursivelyTraverseDisappearLayoutEffects(finishedWork, 2), offscreenSubtreeIsHidden = lanes, offscreenSubtreeWasHidden = current), !ii && offscreenDirectParentIsHidden || hideOrUnhideAllChildren(finishedWork, ii));
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (lanes = root.retryQueue, null !== lanes && (root.retryQueue = null, attachSuspenseRetryListeners(finishedWork, lanes))));
				break;
			case 19:
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				flags & 4 && (root = finishedWork.updateQueue, null !== root && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, root)));
				break;
			case 30:
				flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return));
				flags = pushMutationContext();
				ii = inUpdateViewTransition;
				_eventPayloads$ii2 = (lanes & 335544064) === lanes;
				prevOffscreenSubtreeIsHidden = finishedWork.memoizedProps;
				inUpdateViewTransition = _eventPayloads$ii2 && "none" !== getViewTransitionClassName(prevOffscreenSubtreeIsHidden.default, prevOffscreenSubtreeIsHidden.update);
				recursivelyTraverseMutationEffects(root, finishedWork, lanes);
				commitReconciliationEffects(finishedWork);
				_eventPayloads$ii2 && null !== current && viewTransitionMutationContext && (finishedWork.flags |= 4);
				inUpdateViewTransition = ii;
				viewTransitionMutationContext = flags;
				break;
			case 21: break;
			case 7: flags & 512 && (offscreenSubtreeWasHidden || null === current || safelyDetachRef(current, current.return)), current && null !== current.stateNode && (current.stateNode._fragmentFiber = finishedWork);
			default: recursivelyTraverseMutationEffects(root, finishedWork, lanes), commitReconciliationEffects(finishedWork);
		}
	}
	function commitReconciliationEffects(finishedWork) {
		var flags = finishedWork.flags;
		if (flags & 2) {
			try {
				for (var hostParentFiber, parentFiber = finishedWork.return; null !== parentFiber;) {
					if (isHostParent(parentFiber)) {
						hostParentFiber = parentFiber;
						break;
					}
					parentFiber = parentFiber.return;
				}
				parentFiber = null;
				for (var parent = finishedWork.return; null !== parent;) {
					if (isFragmentInstanceParent(parent)) {
						var fragmentInstance = parent.stateNode;
						null === parentFiber ? parentFiber = [fragmentInstance] : parentFiber.push(fragmentInstance);
					}
					if (isFragmentInstanceHostBoundary(parent)) break;
					parent = parent.return;
				}
				var JSCompiler_inline_result = parentFiber;
				if (null == hostParentFiber) throw Error(formatProdErrorMessage(160));
				switch (hostParentFiber.tag) {
					case 27:
						var parent$jscomp$0 = hostParentFiber.stateNode;
						insertOrAppendPlacementNode(finishedWork, getHostSibling(finishedWork), parent$jscomp$0, JSCompiler_inline_result);
						break;
					case 5:
						var parent$149 = hostParentFiber.stateNode;
						hostParentFiber.flags & 32 && (setTextContent(parent$149, ""), hostParentFiber.flags &= -33);
						insertOrAppendPlacementNode(finishedWork, getHostSibling(finishedWork), parent$149, JSCompiler_inline_result);
						break;
					case 3:
					case 4:
						var parent$151 = hostParentFiber.stateNode.containerInfo;
						insertOrAppendPlacementNodeIntoContainer(finishedWork, getHostSibling(finishedWork), parent$151, JSCompiler_inline_result);
						break;
					default: throw Error(formatProdErrorMessage(161));
				}
			} catch (error) {
				captureCommitPhaseError(finishedWork, finishedWork.return, error);
			}
			finishedWork.flags &= -3;
		}
		flags & 4096 && (finishedWork.flags &= -4097);
	}
	function recursivelyResetForms(parentFiber) {
		if (parentFiber.subtreeFlags & 1024) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var fiber = parentFiber;
			recursivelyResetForms(fiber);
			5 === fiber.tag && fiber.flags & 1024 && (fiber = fiber.stateNode, _enabled = !0, fiber.reset(), _enabled = !1);
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseAfterMutationEffects(root, parentFiber) {
		if (parentFiber.subtreeFlags & 9270) for (parentFiber = parentFiber.child; null !== parentFiber;) commitAfterMutationEffectsOnFiber(parentFiber, root), parentFiber = parentFiber.sibling;
		else measureNestedViewTransitions(parentFiber, !1);
	}
	function commitAfterMutationEffectsOnFiber(finishedWork, root) {
		var current = finishedWork.alternate;
		if (null === current) commitEnterViewTransitions(finishedWork, !1);
		else switch (finishedWork.tag) {
			case 3:
				rootViewTransitionNameCanceled = viewTransitionContextChanged = !1;
				pushViewTransitionCancelableScope();
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				if (!viewTransitionContextChanged && !rootViewTransitionAffected) {
					finishedWork = viewTransitionCancelableChildren;
					if (null !== finishedWork) for (var i = 0; i < finishedWork.length; i += 3) {
						current = finishedWork[i];
						var oldName = finishedWork[i + 1];
						restoreViewTransitionName(current, finishedWork[i + 2]);
						current = current.ownerDocument.documentElement;
						null !== current && current.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + oldName + ")"
						});
					}
					finishedWork = root.containerInfo;
					finishedWork = 9 === finishedWork.nodeType ? finishedWork.documentElement : finishedWork.ownerDocument.documentElement;
					null !== finishedWork && "" === finishedWork.style.viewTransitionName && (finishedWork.style.viewTransitionName = "none", finishedWork.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), finishedWork.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					}));
					rootViewTransitionNameCanceled = !0;
				}
				viewTransitionCancelableChildren = null;
				break;
			case 5:
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				break;
			case 4:
				i = viewTransitionContextChanged;
				viewTransitionContextChanged = !1;
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				viewTransitionContextChanged && (rootViewTransitionAffected = !0);
				viewTransitionContextChanged = i;
				break;
			case 22:
				null === finishedWork.memoizedState && (null !== current.memoizedState ? commitEnterViewTransitions(finishedWork, !1) : recursivelyTraverseAfterMutationEffects(root, finishedWork));
				break;
			case 30:
				i = viewTransitionContextChanged;
				oldName = pushViewTransitionCancelableScope();
				viewTransitionContextChanged = !1;
				recursivelyTraverseAfterMutationEffects(root, finishedWork);
				viewTransitionContextChanged && (finishedWork.flags |= 4);
				var props = finishedWork.memoizedProps, state = finishedWork.stateNode;
				root = getViewTransitionName(props, state);
				state = getViewTransitionName(current.memoizedProps, state);
				var className = getViewTransitionClassName(props.default, props.update);
				"none" === className ? root = !1 : (props = current.memoizedState, current.memoizedState = null, current = finishedWork.child, viewTransitionHostInstanceIdx = 0, root = measureViewTransitionHostInstancesRecursive(finishedWork, current, root, state, className, props, !0), viewTransitionHostInstanceIdx !== (null === props ? 0 : props.length) && (finishedWork.flags |= 32));
				0 !== (finishedWork.flags & 4) && root ? (scheduleViewTransitionEvent(finishedWork, finishedWork.memoizedProps.onUpdate), viewTransitionCancelableChildren = oldName) : null !== oldName && (oldName.push.apply(oldName, viewTransitionCancelableChildren), viewTransitionCancelableChildren = oldName);
				viewTransitionContextChanged = 0 !== (finishedWork.flags & 32) ? !0 : i;
				break;
			default: recursivelyTraverseAfterMutationEffects(root, finishedWork);
		}
	}
	function recursivelyTraverseLayoutEffects(root, parentFiber) {
		if (parentFiber.subtreeFlags & 8772) for (parentFiber = parentFiber.child; null !== parentFiber;) commitLayoutEffectOnFiber(root, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
	}
	function recursivelyTraverseDisappearLayoutEffects(parentFiber, layoutEffectTraversalFlags$jscomp$0) {
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedWork = parentFiber, layoutEffectTraversalFlags = layoutEffectTraversalFlags$jscomp$0;
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					commitHookEffectListUnmount(4, finishedWork, finishedWork.return);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 1:
					safelyDetachRef(finishedWork, finishedWork.return);
					var instance = finishedWork.stateNode;
					"function" === typeof instance.componentWillUnmount && safelyCallComponentWillUnmount(finishedWork, finishedWork.return, instance);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 27: 0 !== (layoutEffectTraversalFlags & 2) && releaseSingletonInstance(finishedWork.stateNode, finishedWork.type, finishedWork.memoizedProps);
				case 5:
					safelyDetachRef(finishedWork, finishedWork.return);
					5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceDeletionEffects(finishedWork);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 6:
					commitFragmentInstanceDeletionEffects(finishedWork);
					break;
				case 26:
					safelyDetachRef(finishedWork, finishedWork.return);
					instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState || null === instance || offscreenSubtreeWasHidden || instance.parentNode.removeChild(instance);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 22:
					null === finishedWork.memoizedState && recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 30:
					safelyDetachRef(finishedWork, finishedWork.return);
					recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
					break;
				case 7: safelyDetachRef(finishedWork, finishedWork.return);
				default: recursivelyTraverseDisappearLayoutEffects(finishedWork, layoutEffectTraversalFlags);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, layoutEffectTraversalFlags) {
		layoutEffectTraversalFlags = 0 !== (parentFiber.subtreeFlags & 8772) ? layoutEffectTraversalFlags : layoutEffectTraversalFlags & -2;
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags, includeWorkInProgressEffects = 0 !== (layoutEffectTraversalFlags & 1);
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 15:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					commitHookEffectListMount(4, finishedWork);
					break;
				case 1:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					current = finishedWork;
					finishedRoot = current.stateNode;
					if ("function" === typeof finishedRoot.componentDidMount) try {
						finishedRoot.componentDidMount();
					} catch (error) {
						captureCommitPhaseError(current, current.return, error);
					}
					current = finishedWork;
					finishedRoot = current.updateQueue;
					if (null !== finishedRoot) {
						var instance = current.stateNode;
						try {
							var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
							if (null !== hiddenCallbacks) for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0; finishedRoot < hiddenCallbacks.length; finishedRoot++) callCallback(hiddenCallbacks[finishedRoot], instance);
						} catch (error) {
							captureCommitPhaseError(current, current.return, error);
						}
					}
					includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 27: 0 !== (layoutEffectTraversalFlags & 2) && commitHostSingletonAcquisition(finishedWork);
				case 5:
					5 !== finishedWork.tag && 27 !== finishedWork.tag || commitFragmentInstanceInsertionEffects(finishedWork);
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 6:
					commitFragmentInstanceInsertionEffects(finishedWork);
					break;
				case 26:
					instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState || null === instance || offscreenSubtreeIsHidden || mountHoistable(getHoistableRoot(instance.ownerDocument), finishedWork.type, instance);
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && null === current && flags & 4 && commitHostMount(finishedWork);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 12:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					break;
				case 31:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
					break;
				case 13:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
					break;
				case 22:
					null === finishedWork.memoizedState && recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 30:
					recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
					safelyAttachRef(finishedWork, finishedWork.return);
					break;
				case 7: safelyAttachRef(finishedWork, finishedWork.return);
				default: recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, layoutEffectTraversalFlags);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function commitOffscreenPassiveMountEffects(current, finishedWork) {
		var previousCache = null;
		null !== current && null !== current.memoizedState && null !== current.memoizedState.cachePool && (previousCache = current.memoizedState.cachePool.pool);
		current = null;
		null !== finishedWork.memoizedState && null !== finishedWork.memoizedState.cachePool && (current = finishedWork.memoizedState.cachePool.pool);
		current !== previousCache && (null != current && current.refCount++, null != previousCache && releaseCache(previousCache));
	}
	function commitCachePassiveMountEffect(current, finishedWork) {
		current = null;
		null !== finishedWork.alternate && (current = finishedWork.alternate.memoizedState.cache);
		finishedWork = finishedWork.memoizedState.cache;
		finishedWork !== current && (finishedWork.refCount++, null != current && releaseCache(current));
	}
	function recursivelyTraversePassiveMountEffects(root, parentFiber, committedLanes, committedTransitions) {
		var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
		if (parentFiber.subtreeFlags & (isViewTransitionEligible ? 10262 : 10256)) for (parentFiber = parentFiber.child; null !== parentFiber;) commitPassiveMountOnFiber(root, parentFiber, committedLanes, committedTransitions), parentFiber = parentFiber.sibling;
		else isViewTransitionEligible && restoreNestedViewTransitions(parentFiber);
	}
	function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
		var isViewTransitionEligible = (committedLanes & 335544064) === committedLanes;
		isViewTransitionEligible && null === finishedWork.alternate && null !== finishedWork.return && null !== finishedWork.return.alternate && restoreEnterOrExitViewTransitions(finishedWork);
		var flags = finishedWork.flags;
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				flags & 2048 && commitHookEffectListMount(9, finishedWork);
				break;
			case 1:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 3:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				isViewTransitionEligible && rootViewTransitionNameCanceled && (finishedRoot = finishedRoot.containerInfo, finishedRoot = 9 === finishedRoot.nodeType ? finishedRoot.body : "HTML" === finishedRoot.nodeName ? finishedRoot.ownerDocument.body : finishedRoot, "root" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""), finishedRoot = finishedRoot.ownerDocument.documentElement, null !== finishedRoot && "none" === finishedRoot.style.viewTransitionName && (finishedRoot.style.viewTransitionName = ""));
				flags & 2048 && (flags = null, null !== finishedWork.alternate && (flags = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== flags && (finishedWork.refCount++, null != flags && releaseCache(flags)));
				break;
			case 12:
				if (flags & 2048) {
					recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
					flags = finishedWork.stateNode;
					try {
						var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
						"function" === typeof onPostCommit && onPostCommit(id, null === finishedWork.alternate ? "mount" : "update", flags.passiveEffectDuration, -0);
					} catch (error) {
						captureCommitPhaseError(finishedWork, finishedWork.return, error);
					}
				} else recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 31:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 13:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			case 23: break;
			case 22:
				_finishedWork$memoize2 = finishedWork.stateNode;
				id = finishedWork.alternate;
				null !== finishedWork.memoizedState ? (isViewTransitionEligible && null !== id && null === id.memoizedState && restoreEnterOrExitViewTransitions(id), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork)) : (isViewTransitionEligible && null !== id && null !== id.memoizedState && restoreEnterOrExitViewTransitions(finishedWork), _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, 0 !== (finishedWork.subtreeFlags & 10256))));
				flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
				break;
			case 24:
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
				break;
			case 30:
				isViewTransitionEligible && (flags = finishedWork.alternate, null !== flags && (restoreViewTransitionOnHostInstances(flags.child, !0), restoreViewTransitionOnHostInstances(finishedWork.child, !0)));
				recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
				break;
			default: recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
		}
	}
	function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
		includeWorkInProgressEffects = includeWorkInProgressEffects && 0 !== (parentFiber.subtreeFlags & 10256);
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
			switch (finishedWork.tag) {
				case 0:
				case 11:
				case 15:
					recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
					commitHookEffectListMount(8, finishedWork);
					break;
				case 23: break;
				case 22:
					var instance = finishedWork.stateNode;
					null !== finishedWork.memoizedState ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects));
					includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
					break;
				case 24:
					recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
					includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
					break;
				default: recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
		if (parentFiber.subtreeFlags & 10256) for (parentFiber = parentFiber.child; null !== parentFiber;) {
			var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
			switch (finishedWork.tag) {
				case 22:
					recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
					flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
					break;
				case 24:
					recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
					flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
					break;
				default: recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	var suspenseyCommitFlag = 8192;
	function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
		if (parentFiber.subtreeFlags & suspenseyCommitFlag) for (parentFiber = parentFiber.child; null !== parentFiber;) accumulateSuspenseyCommitOnFiber(parentFiber, committedLanes, suspendedState), parentFiber = parentFiber.sibling;
	}
	function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
		switch (fiber.tag) {
			case 26:
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				fiber.flags & suspenseyCommitFlag && (null !== fiber.memoizedState ? suspendResource(suspendedState, currentHoistableRoot, fiber.memoizedState, fiber.memoizedProps) : (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber)));
				break;
			case 5:
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				fiber.flags & suspenseyCommitFlag && (fiber = fiber.stateNode, (committedLanes & 335544128) === committedLanes && suspendInstance(suspendedState, fiber));
				break;
			case 3:
			case 4:
				var previousHoistableRoot = currentHoistableRoot;
				currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo);
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				currentHoistableRoot = previousHoistableRoot;
				break;
			case 22:
				null === fiber.memoizedState && (previousHoistableRoot = fiber.alternate, null !== previousHoistableRoot && null !== previousHoistableRoot.memoizedState ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState));
				break;
			case 30:
				if (0 !== (fiber.flags & suspenseyCommitFlag) && (previousHoistableRoot = fiber.memoizedProps.name, null != previousHoistableRoot && "auto" !== previousHoistableRoot)) {
					var state = fiber.stateNode;
					state.paired = null;
					null === appearingViewTransitions && (appearingViewTransitions = /* @__PURE__ */ new Map());
					appearingViewTransitions.set(previousHoistableRoot, state);
				}
				recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
				break;
			default: recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
		}
	}
	function detachAlternateSiblings(parentFiber) {
		var previousFiber = parentFiber.alternate;
		if (null !== previousFiber && (parentFiber = previousFiber.child, null !== parentFiber)) {
			previousFiber.child = null;
			do
				previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
			while (null !== parentFiber);
		}
	}
	function recursivelyTraversePassiveUnmountEffects(parentFiber) {
		var deletions = parentFiber.deletions;
		if (0 !== (parentFiber.flags & 16)) {
			if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
				var childToDelete = deletions[i];
				nextEffect = childToDelete;
				commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
			}
			detachAlternateSiblings(parentFiber);
		}
		if (parentFiber.subtreeFlags & 10256) for (parentFiber = parentFiber.child; null !== parentFiber;) commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
	}
	function commitPassiveUnmountOnFiber(finishedWork) {
		switch (finishedWork.tag) {
			case 0:
			case 11:
			case 15:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
				break;
			case 3:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			case 12:
				recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			case 22:
				var instance = finishedWork.stateNode;
				null !== finishedWork.memoizedState && instance._visibility & 2 && (null === finishedWork.return || 13 !== finishedWork.return.tag) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
				break;
			default: recursivelyTraversePassiveUnmountEffects(finishedWork);
		}
	}
	function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
		var deletions = parentFiber.deletions;
		if (0 !== (parentFiber.flags & 16)) {
			if (null !== deletions) for (var i = 0; i < deletions.length; i++) {
				var childToDelete = deletions[i];
				nextEffect = childToDelete;
				commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
			}
			detachAlternateSiblings(parentFiber);
		}
		for (parentFiber = parentFiber.child; null !== parentFiber;) {
			deletions = parentFiber;
			switch (deletions.tag) {
				case 0:
				case 11:
				case 15:
					commitHookEffectListUnmount(8, deletions, deletions.return);
					recursivelyTraverseDisconnectPassiveEffects(deletions);
					break;
				case 22:
					i = deletions.stateNode;
					i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
					break;
				default: recursivelyTraverseDisconnectPassiveEffects(deletions);
			}
			parentFiber = parentFiber.sibling;
		}
	}
	function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
		for (; null !== nextEffect;) {
			var fiber = nextEffect;
			switch (fiber.tag) {
				case 0:
				case 11:
				case 15:
					commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
					break;
				case 23:
				case 22:
					if (null !== fiber.memoizedState && null !== fiber.memoizedState.cachePool) {
						var cache = fiber.memoizedState.cachePool.pool;
						null != cache && cache.refCount++;
					}
					break;
				case 24: releaseCache(fiber.memoizedState.cache);
			}
			cache = fiber.child;
			if (null !== cache) cache.return = fiber, nextEffect = cache;
			else a: for (fiber = deletedSubtreeRoot; null !== nextEffect;) {
				cache = nextEffect;
				var sibling = cache.sibling, returnFiber = cache.return;
				detachFiberAfterEffects(cache);
				if (cache === fiber) {
					nextEffect = null;
					break a;
				}
				if (null !== sibling) {
					sibling.return = returnFiber;
					nextEffect = sibling;
					break a;
				}
				nextEffect = returnFiber;
			}
		}
	}
	var DefaultAsyncDispatcher = {
		getCacheForType: function(resourceType) {
			var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
			void 0 === cacheForType && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType));
			return cacheForType;
		},
		cacheSignal: function() {
			return readContext(CacheContext).controller.signal;
		}
	}, PossiblyWeakMap = "function" === typeof WeakMap ? WeakMap : Map, executionContext = 0, workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = 0, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = !1, workInProgressRootIsPrerendering = !1, workInProgressRootDidAttachPingListener = !1, entangledRenderLanes = 0, workInProgressRootExitStatus = 0, workInProgressRootSkippedLanes = 0, workInProgressRootInterleavedUpdatedLanes = 0, workInProgressRootPingedLanes = 0, workInProgressDeferredLane = 0, workInProgressSuspendedRetryLanes = 0, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = !1, globalMostRecentFallbackTime = 0, globalMostRecentTransitionTime = 0, workInProgressRootRenderTargetTime = 1e400, workInProgressTransitions = null, legacyErrorBoundariesThatAlreadyFailed = null, pendingEffectsStatus = 0, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = 0, pendingEffectsRemainingLanes = 0, pendingPassiveTransitions = null, pendingRecoverableErrors = null, pendingViewTransition = null, pendingViewTransitionEvents = null, pendingTransitionTypes = null, nestedUpdateCount = 0, rootWithNestedUpdates = null;
	function requestUpdateLane() {
		return 0 !== (executionContext & 2) && 0 !== workInProgressRootRenderLanes ? workInProgressRootRenderLanes & -workInProgressRootRenderLanes : null !== ReactSharedInternals.T ? requestTransitionLane() : resolveUpdatePriority();
	}
	function requestDeferredLane() {
		if (0 === workInProgressDeferredLane) if (0 === (workInProgressRootRenderLanes & 536870912) || isHydrating) {
			var lane = nextTransitionDeferredLane;
			nextTransitionDeferredLane <<= 1;
			0 === (nextTransitionDeferredLane & 3932160) && (nextTransitionDeferredLane = 262144);
			workInProgressDeferredLane = lane;
		} else workInProgressDeferredLane = 536870912;
		lane = suspenseHandlerStackCursor.current;
		null !== lane && (lane.flags |= 32);
		return workInProgressDeferredLane;
	}
	function scheduleViewTransitionEvent(fiber, callback) {
		if (null != callback) {
			var state = fiber.stateNode, instance = state.ref;
			null === instance && (instance = state.ref = createViewTransitionInstance(getViewTransitionName(fiber.memoizedProps, state)));
			null === pendingViewTransitionEvents && (pendingViewTransitionEvents = []);
			pendingViewTransitionEvents.push(callback.bind(null, instance));
		}
	}
	function scheduleUpdateOnFiber(root, fiber, lane) {
		if (root === workInProgressRoot && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root.cancelPendingCommit) prepareFreshStack(root, 0), markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, !1);
		markRootUpdated$1(root, lane);
		if (0 === (executionContext & 2) || root !== workInProgressRoot) root === workInProgressRoot && (0 === (executionContext & 2) && (workInProgressRootInterleavedUpdatedLanes |= lane), 4 === workInProgressRootExitStatus && markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, !1)), ensureRootIsScheduled(root);
	}
	function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
		if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
		var shouldTimeSlice = !forceSync && 0 === (lanes & 127) && 0 === (lanes & root$jscomp$0.expiredLanes) || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, !0), renderWasConcurrent = shouldTimeSlice;
		do {
			if (0 === exitStatus) {
				workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, !1);
				break;
			} else {
				forceSync = root$jscomp$0.current.alternate;
				if (renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
					exitStatus = renderRootSync(root$jscomp$0, lanes, !1);
					renderWasConcurrent = !1;
					continue;
				}
				if (2 === exitStatus) {
					renderWasConcurrent = lanes;
					if (root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent) var JSCompiler_inline_result = 0;
					else JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = 0 !== JSCompiler_inline_result ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
					if (0 !== JSCompiler_inline_result) {
						lanes = JSCompiler_inline_result;
						a: {
							var root = root$jscomp$0;
							exitStatus = workInProgressRootConcurrentErrors;
							var wasRootDehydrated = root.current.memoizedState.isDehydrated;
							wasRootDehydrated && (prepareFreshStack(root, JSCompiler_inline_result).flags |= 256);
							JSCompiler_inline_result = renderRootSync(root, JSCompiler_inline_result, !1);
							if (2 !== JSCompiler_inline_result && 6 !== JSCompiler_inline_result) {
								if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
									root.errorRecoveryDisabledLanes |= renderWasConcurrent;
									workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent;
									exitStatus = 4;
									break a;
								}
								renderWasConcurrent = workInProgressRootRecoverableErrors;
								workInProgressRootRecoverableErrors = exitStatus;
								null !== renderWasConcurrent && (null === workInProgressRootRecoverableErrors ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, renderWasConcurrent));
							}
							exitStatus = JSCompiler_inline_result;
						}
						renderWasConcurrent = !1;
						if (2 !== exitStatus) continue;
					}
				}
				if (1 === exitStatus) {
					prepareFreshStack(root$jscomp$0, 0);
					markRootSuspended(root$jscomp$0, lanes, 0, !0);
					break;
				}
				a: {
					shouldTimeSlice = root$jscomp$0;
					renderWasConcurrent = exitStatus;
					switch (renderWasConcurrent) {
						case 0:
						case 1: throw Error(formatProdErrorMessage(345));
						case 4: if ((lanes & 4194048) !== lanes && (lanes & 62914560) !== lanes) break;
						case 6:
							markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
							break a;
						case 2:
							workInProgressRootRecoverableErrors = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(formatProdErrorMessage(329));
					}
					if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
						markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
						if (0 !== getNextLanes(shouldTimeSlice, 0, !0)) break a;
						pendingEffectsLanes = lanes;
						shouldTimeSlice.timeoutHandle = scheduleTimeout(completeRootWhenReady.bind(null, shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, "Throttled", -0, 0), exitStatus);
						break a;
					}
					completeRootWhenReady(shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, null, -0, 0);
				}
			}
			break;
		} while (1);
		ensureRootIsScheduled(root$jscomp$0);
	}
	function completeRootWhenReady(root, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
		root.timeoutHandle = -1;
		var subtreeFlags = finishedWork.subtreeFlags, isViewTransitionEligible = (lanes & 335544064) === lanes;
		suspendedCommitReason = null;
		if (isViewTransitionEligible || subtreeFlags & 8192 || 16785408 === (subtreeFlags & 16785408)) {
			if (suspendedCommitReason = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: noop$1
			}, appearingViewTransitions = null, accumulateSuspenseyCommitOnFiber(finishedWork, lanes, suspendedCommitReason), isViewTransitionEligible && (subtreeFlags = suspendedCommitReason, isViewTransitionEligible = root.containerInfo, isViewTransitionEligible = (9 === isViewTransitionEligible.nodeType ? isViewTransitionEligible : isViewTransitionEligible.ownerDocument).__reactViewTransition, null != isViewTransitionEligible && (subtreeFlags.count++, subtreeFlags.waitingForViewTransition = !0, subtreeFlags = onUnsuspend.bind(subtreeFlags), isViewTransitionEligible.finished.then(subtreeFlags, subtreeFlags))), subtreeFlags = (lanes & 62914560) === lanes ? globalMostRecentFallbackTime - now() : (lanes & 4194048) === lanes ? globalMostRecentTransitionTime - now() : 0, subtreeFlags = waitForCommitToBeReady(suspendedCommitReason, subtreeFlags), null !== subtreeFlags) {
				pendingEffectsLanes = lanes;
				root.cancelPendingCommit = subtreeFlags(completeRoot.bind(null, root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, null, completedRenderStartTime, completedRenderEndTime));
				markRootSuspended(root, lanes, spawnedLane, !didSkipSuspendedSiblings);
				return;
			}
		}
		completeRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason);
	}
	function isRenderConsistentWithExternalStores(finishedWork) {
		for (var node = finishedWork;;) {
			var tag = node.tag;
			if ((0 === tag || 11 === tag || 15 === tag) && node.flags & 16384 && (tag = node.updateQueue, null !== tag && (tag = tag.stores, null !== tag))) for (var i = 0; i < tag.length; i++) {
				var check = tag[i], getSnapshot = check.getSnapshot;
				check = check.value;
				try {
					if (!objectIs(getSnapshot(), check)) return !1;
				} catch (error) {
					return !1;
				}
			}
			tag = node.child;
			if (node.subtreeFlags & 16384 && null !== tag) tag.return = node, node = tag;
			else {
				if (node === finishedWork) break;
				for (; null === node.sibling;) {
					if (null === node.return || node.return === finishedWork) return !0;
					node = node.return;
				}
				node.sibling.return = node.return;
				node = node.sibling;
			}
		}
		return !0;
	}
	function markRootSuspended(root, suspendedLanes, spawnedLane, didAttemptEntireTree) {
		suspendedLanes = getEntangledLanes(root, suspendedLanes);
		suspendedLanes &= ~workInProgressRootPingedLanes;
		suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes;
		root.suspendedLanes |= suspendedLanes;
		root.pingedLanes &= ~suspendedLanes;
		didAttemptEntireTree && (root.warmLanes |= suspendedLanes);
		didAttemptEntireTree = root.expirationTimes;
		for (var lanes = suspendedLanes; 0 < lanes;) {
			var index$6 = 31 - clz32(lanes), lane = 1 << index$6;
			didAttemptEntireTree[index$6] = -1;
			lanes &= ~lane;
		}
		0 !== spawnedLane && markSpawnedDeferredLane(root, spawnedLane, suspendedLanes);
	}
	function flushSyncWork$1() {
		return 0 === (executionContext & 6) ? (flushSyncWorkAcrossRoots_impl(0, !1), !1) : !0;
	}
	function resetWorkInProgressStack() {
		if (null !== workInProgress) {
			if (0 === workInProgressSuspendedReason) var interruptedWork = workInProgress.return;
			else interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState$1 = null, thenableIndexCounter$1 = 0, interruptedWork = workInProgress;
			for (; null !== interruptedWork;) unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
			workInProgress = null;
		}
	}
	function prepareFreshStack(root, lanes) {
		var timeoutHandle = root.timeoutHandle;
		-1 !== timeoutHandle && (root.timeoutHandle = -1, cancelTimeout(timeoutHandle));
		timeoutHandle = root.cancelPendingCommit;
		null !== timeoutHandle && (root.cancelPendingCommit = null, timeoutHandle());
		pendingEffectsLanes = 0;
		resetWorkInProgressStack();
		workInProgressRoot = root;
		workInProgress = timeoutHandle = createWorkInProgress(root.current, null);
		workInProgressRootRenderLanes = lanes;
		workInProgressSuspendedReason = 0;
		workInProgressThrownValue = null;
		workInProgressRootDidSkipSuspendedSiblings = !1;
		workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
		workInProgressRootDidAttachPingListener = !1;
		workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0;
		workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null;
		workInProgressRootDidIncludeRecursiveRenderUpdate = !1;
		entangledRenderLanes = getEntangledLanes(root, lanes);
		finishQueueingConcurrentUpdates();
		return timeoutHandle;
	}
	function handleThrow(root, thrownValue) {
		currentlyRenderingFiber = null;
		ReactSharedInternals.H = ContextOnlyDispatcher;
		thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : null !== thrownValue && "object" === typeof thrownValue && "function" === typeof thrownValue.then ? 6 : 1;
		workInProgressThrownValue = thrownValue;
		null === workInProgress && (workInProgressRootExitStatus = 1, logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current)));
	}
	function shouldRemainOnPreviousScreen() {
		var handler = suspenseHandlerStackCursor.current;
		return null === handler ? !0 : (workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? null === shellBoundary ? !0 : !1 : (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes || 0 !== (workInProgressRootRenderLanes & 536870912) ? handler === shellBoundary : !1;
	}
	function pushDispatcher() {
		var prevDispatcher = ReactSharedInternals.H;
		ReactSharedInternals.H = ContextOnlyDispatcher;
		return null === prevDispatcher ? ContextOnlyDispatcher : prevDispatcher;
	}
	function pushAsyncDispatcher() {
		var prevAsyncDispatcher = ReactSharedInternals.A;
		ReactSharedInternals.A = DefaultAsyncDispatcher;
		return prevAsyncDispatcher;
	}
	function renderDidSuspendDelayIfPossible() {
		workInProgressRootExitStatus = 4;
		workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && null !== suspenseHandlerStackCursor.current || (workInProgressRootIsPrerendering = !0);
		0 === (workInProgressRootSkippedLanes & 0x7ffffff) && 0 === (workInProgressRootInterleavedUpdatedLanes & 0x7ffffff) || null === workInProgressRoot || markRootSuspended(workInProgressRoot, workInProgressRootRenderLanes, workInProgressDeferredLane, !1);
	}
	function renderRootSync(root, lanes, shouldYieldForPrerendering) {
		var prevExecutionContext = executionContext;
		executionContext |= 2;
		var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
		if (workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes) workInProgressTransitions = null, prepareFreshStack(root, lanes);
		lanes = !1;
		var exitStatus = workInProgressRootExitStatus;
		a: do
			try {
				if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
					var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
					switch (workInProgressSuspendedReason) {
						case 8:
							resetWorkInProgressStack();
							exitStatus = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							null === suspenseHandlerStackCursor.current && (lanes = !0);
							var reason = workInProgressSuspendedReason;
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
							if (shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
								exitStatus = 0;
								break a;
							}
							break;
						default: reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
					}
				}
				workLoopSync();
				exitStatus = workInProgressRootExitStatus;
				break;
			} catch (thrownValue$184) {
				handleThrow(root, thrownValue$184);
			}
		while (1);
		lanes && root.shellSuspendCounter++;
		lastContextDependency = currentlyRenderingFiber$1 = null;
		executionContext = prevExecutionContext;
		ReactSharedInternals.H = prevDispatcher;
		ReactSharedInternals.A = prevAsyncDispatcher;
		null === workInProgress && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates());
		return exitStatus;
	}
	function workLoopSync() {
		for (; null !== workInProgress;) performUnitOfWork(workInProgress);
	}
	function renderRootConcurrent(root, lanes) {
		var prevExecutionContext = executionContext;
		executionContext |= 2;
		var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
		workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
		a: do
			try {
				if (0 !== workInProgressSuspendedReason && null !== workInProgress) {
					lanes = workInProgress;
					var thrownValue = workInProgressThrownValue;
					b: switch (workInProgressSuspendedReason) {
						case 1:
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 1);
							break;
						case 2:
						case 9:
							if (isThenableResolved(thrownValue)) {
								workInProgressSuspendedReason = 0;
								workInProgressThrownValue = null;
								replaySuspendedUnitOfWork(lanes);
								break;
							}
							lanes = function() {
								2 !== workInProgressSuspendedReason && 9 !== workInProgressSuspendedReason || workInProgressRoot !== root || (workInProgressSuspendedReason = 7);
								ensureRootIsScheduled(root);
							};
							thrownValue.then(lanes, lanes);
							break a;
						case 3:
							workInProgressSuspendedReason = 7;
							break a;
						case 4:
							workInProgressSuspendedReason = 5;
							break a;
						case 7:
							isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, lanes, thrownValue, 7));
							break;
						case 5:
							var resource = null;
							switch (workInProgress.tag) {
								case 26: resource = workInProgress.memoizedState;
								case 5:
								case 27:
									var hostFiber = workInProgress;
									if (resource ? preloadResource(resource) : hostFiber.stateNode.complete) {
										workInProgressSuspendedReason = 0;
										workInProgressThrownValue = null;
										var sibling = hostFiber.sibling;
										if (null !== sibling) workInProgress = sibling;
										else {
											var returnFiber = hostFiber.return;
											null !== returnFiber ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
										}
										break b;
									}
							}
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 5);
							break;
						case 6:
							workInProgressSuspendedReason = 0;
							workInProgressThrownValue = null;
							throwAndUnwindWorkLoop(root, lanes, thrownValue, 6);
							break;
						case 8:
							resetWorkInProgressStack();
							workInProgressRootExitStatus = 6;
							break a;
						default: throw Error(formatProdErrorMessage(462));
					}
				}
				workLoopConcurrentByScheduler();
				break;
			} catch (thrownValue$186) {
				handleThrow(root, thrownValue$186);
			}
		while (1);
		lastContextDependency = currentlyRenderingFiber$1 = null;
		ReactSharedInternals.H = prevDispatcher;
		ReactSharedInternals.A = prevAsyncDispatcher;
		executionContext = prevExecutionContext;
		if (null !== workInProgress) return 0;
		workInProgressRoot = null;
		workInProgressRootRenderLanes = 0;
		finishQueueingConcurrentUpdates();
		return workInProgressRootExitStatus;
	}
	function workLoopConcurrentByScheduler() {
		for (; null !== workInProgress && !shouldYield();) performUnitOfWork(workInProgress);
	}
	function performUnitOfWork(unitOfWork) {
		var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
		unitOfWork.memoizedProps = unitOfWork.pendingProps;
		null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
	}
	function replaySuspendedUnitOfWork(unitOfWork) {
		var next = unitOfWork;
		var current = next.alternate;
		switch (next.tag) {
			case 15:
			case 0:
				next = replayFunctionComponent(current, next, next.pendingProps, next.type, void 0, workInProgressRootRenderLanes);
				break;
			case 11:
				next = replayFunctionComponent(current, next, next.pendingProps, next.type.render, next.ref, workInProgressRootRenderLanes);
				break;
			case 5:
				resetHooksOnUnwind(next);
				var fiber = next;
				fiber === hydrationParentFiber && (isHydrating ? (popToNextHostParent(fiber), 5 === fiber.tag && null != fiber.stateNode && (nextHydratableInstance = fiber.stateNode)) : (popToNextHostParent(fiber), isHydrating = !0));
			default: unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
		}
		unitOfWork.memoizedProps = unitOfWork.pendingProps;
		null === next ? completeUnitOfWork(unitOfWork) : workInProgress = next;
	}
	function throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, suspendedReason) {
		lastContextDependency = currentlyRenderingFiber$1 = null;
		resetHooksOnUnwind(unitOfWork);
		thenableState$1 = null;
		thenableIndexCounter$1 = 0;
		var returnFiber = unitOfWork.return;
		try {
			if (throwException(root, returnFiber, unitOfWork, thrownValue, workInProgressRootRenderLanes)) {
				workInProgressRootExitStatus = 1;
				logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
				workInProgress = null;
				return;
			}
		} catch (error) {
			if (null !== returnFiber) throw workInProgress = returnFiber, error;
			workInProgressRootExitStatus = 1;
			logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
			workInProgress = null;
			return;
		}
		if (unitOfWork.flags & 32768) {
			if (isHydrating || 1 === suspendedReason) root = !0;
			else if (workInProgressRootIsPrerendering || 0 !== (workInProgressRootRenderLanes & 536870912)) root = !1;
			else if (workInProgressRootDidSkipSuspendedSiblings = root = !0, 2 === suspendedReason || 9 === suspendedReason || 3 === suspendedReason || 6 === suspendedReason) suspendedReason = suspenseHandlerStackCursor.current, null !== suspendedReason && 13 === suspendedReason.tag && (suspendedReason.flags |= 16384);
			unwindUnitOfWork(unitOfWork, root);
		} else completeUnitOfWork(unitOfWork);
	}
	function completeUnitOfWork(unitOfWork) {
		var completedWork = unitOfWork;
		do {
			if (0 !== (completedWork.flags & 32768)) {
				unwindUnitOfWork(completedWork, workInProgressRootDidSkipSuspendedSiblings);
				return;
			}
			unitOfWork = completedWork.return;
			var next = completeWork(completedWork.alternate, completedWork, entangledRenderLanes);
			if (null !== next) {
				workInProgress = next;
				return;
			}
			completedWork = completedWork.sibling;
			if (null !== completedWork) {
				workInProgress = completedWork;
				return;
			}
			workInProgress = completedWork = unitOfWork;
		} while (null !== completedWork);
		0 === workInProgressRootExitStatus && (workInProgressRootExitStatus = 5);
	}
	function unwindUnitOfWork(unitOfWork, skipSiblings) {
		do {
			var next = unwindWork(unitOfWork.alternate, unitOfWork);
			if (null !== next) {
				next.flags &= 32767;
				workInProgress = next;
				return;
			}
			next = unitOfWork.return;
			null !== next && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null);
			if (!skipSiblings && (unitOfWork = unitOfWork.sibling, null !== unitOfWork)) {
				workInProgress = unitOfWork;
				return;
			}
			workInProgress = unitOfWork = next;
		} while (null !== unitOfWork);
		workInProgressRootExitStatus = 6;
		workInProgress = null;
	}
	function completeRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedState) {
		root.cancelPendingCommit = null;
		do
			flushPendingEffects();
		while (0 !== pendingEffectsStatus);
		if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(327));
		if (null !== finishedWork) {
			if (finishedWork === root.current) throw Error(formatProdErrorMessage(177));
			root === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0);
			pendingFinishedWork = finishedWork;
			pendingEffectsRoot = root;
			pendingEffectsLanes = lanes;
			pendingPassiveTransitions = transitions;
			pendingRecoverableErrors = recoverableErrors;
			commitRoot(root, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState);
		}
	}
	function commitRoot(root, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState) {
		var remainingLanes = finishedWork.lanes | finishedWork.childLanes;
		pendingEffectsRemainingLanes = remainingLanes;
		remainingLanes |= concurrentlyUpdatedLanes;
		markRootFinished(root, lanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes);
		pendingViewTransitionEvents = null;
		(lanes & 335544064) === lanes ? (pendingTransitionTypes = claimQueuedTransitionTypes(root), spawnedLane = 10262) : (pendingTransitionTypes = null, spawnedLane = 10256);
		0 !== (finishedWork.subtreeFlags & spawnedLane) || 0 !== (finishedWork.flags & spawnedLane) ? (root.callbackNode = null, root.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
			flushPassiveEffects();
			return null;
		})) : (root.callbackNode = null, root.callbackPriority = 0);
		shouldStartViewTransition = !1;
		spawnedLane = 0 !== (finishedWork.flags & 13878);
		if (0 !== (finishedWork.subtreeFlags & 13878) || spawnedLane) {
			spawnedLane = ReactSharedInternals.T;
			ReactSharedInternals.T = null;
			updatedLanes = ReactDOMSharedInternals.p;
			ReactDOMSharedInternals.p = 2;
			suspendedRetryLanes = executionContext;
			executionContext |= 4;
			try {
				commitBeforeMutationEffects(root, finishedWork, lanes);
			} finally {
				executionContext = suspendedRetryLanes, ReactDOMSharedInternals.p = updatedLanes, ReactSharedInternals.T = spawnedLane;
			}
		}
		pendingEffectsStatus = 1;
		shouldStartViewTransition ? pendingViewTransition = startViewTransition(suspendedState, root.containerInfo, pendingTransitionTypes, flushMutationEffects, flushLayoutEffects, flushAfterMutationEffects, flushSpawnedWork, flushPassiveEffects, reportViewTransitionError, null, null) : (flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork());
	}
	function reportViewTransitionError(error) {
		if (0 !== pendingEffectsStatus) (0, pendingEffectsRoot.onRecoverableError)(error, { componentStack: null });
	}
	function flushAfterMutationEffects() {
		3 === pendingEffectsStatus && (pendingEffectsStatus = 0, commitAfterMutationEffectsOnFiber(pendingFinishedWork, pendingEffectsRoot), pendingEffectsStatus = 4);
	}
	function flushMutationEffects() {
		if (1 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, rootMutationHasEffect = 0 !== (finishedWork.flags & 13878);
			if (0 !== (finishedWork.subtreeFlags & 13878) || rootMutationHasEffect) {
				rootMutationHasEffect = ReactSharedInternals.T;
				ReactSharedInternals.T = null;
				var previousPriority = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				var prevExecutionContext = executionContext;
				executionContext |= 4;
				try {
					inUpdateViewTransition = rootViewTransitionAffected = !1;
					commitMutationEffectsOnFiber(finishedWork, root, lanes);
					lanes = selectionInformation;
					var curFocusedElem = getActiveElementDeep(root.containerInfo), priorFocusedElem = lanes.focusedElem, priorSelectionRange = lanes.selectionRange;
					if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(priorFocusedElem.ownerDocument.documentElement, priorFocusedElem)) {
						if (null !== priorSelectionRange && hasSelectionCapabilities(priorFocusedElem)) {
							var start = priorSelectionRange.start, end = priorSelectionRange.end;
							void 0 === end && (end = start);
							if ("selectionStart" in priorFocusedElem) priorFocusedElem.selectionStart = start, priorFocusedElem.selectionEnd = Math.min(end, priorFocusedElem.value.length);
							else {
								var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
								if (win.getSelection) {
									var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = void 0 === priorSelectionRange.end ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
									!selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
									var startMarker = getNodeForCharacterOffset(priorFocusedElem, start$jscomp$0), endMarker = getNodeForCharacterOffset(priorFocusedElem, end$jscomp$0);
									if (startMarker && endMarker && (1 !== selection.rangeCount || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
										var range = doc.createRange();
										range.setStart(startMarker.node, startMarker.offset);
										selection.removeAllRanges();
										start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
									}
								}
							}
						}
						doc = [];
						for (selection = priorFocusedElem; selection = selection.parentNode;) 1 === selection.nodeType && doc.push({
							element: selection,
							left: selection.scrollLeft,
							top: selection.scrollTop
						});
						"function" === typeof priorFocusedElem.focus && priorFocusedElem.focus();
						for (priorFocusedElem = 0; priorFocusedElem < doc.length; priorFocusedElem++) {
							var info = doc[priorFocusedElem];
							info.element.scrollLeft = info.left;
							info.element.scrollTop = info.top;
						}
					}
					_enabled = !!eventsEnabled;
					selectionInformation = eventsEnabled = null;
				} finally {
					executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootMutationHasEffect;
				}
			}
			root.current = finishedWork;
			pendingEffectsStatus = 2;
		}
	}
	function flushLayoutEffects() {
		if (2 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = 0 !== (finishedWork.flags & 8772);
			if (0 !== (finishedWork.subtreeFlags & 8772) || rootHasLayoutEffect) {
				rootHasLayoutEffect = ReactSharedInternals.T;
				ReactSharedInternals.T = null;
				var previousPriority = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				var prevExecutionContext = executionContext;
				executionContext |= 4;
				try {
					commitLayoutEffectOnFiber(root, finishedWork.alternate, finishedWork);
				} finally {
					executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootHasLayoutEffect;
				}
			}
			pendingEffectsStatus = 3;
		}
	}
	function flushSpawnedWork() {
		if (4 === pendingEffectsStatus || 3 === pendingEffectsStatus) {
			pendingEffectsStatus = 0;
			var committedViewTransition = pendingViewTransition;
			pendingViewTransition = null;
			requestPaint();
			var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors, passiveSubtreeMask = (lanes & 335544064) === lanes ? 10262 : 10256;
			0 !== (finishedWork.subtreeFlags & passiveSubtreeMask) || 0 !== (finishedWork.flags & passiveSubtreeMask) ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root, root.pendingLanes));
			passiveSubtreeMask = root.pendingLanes;
			0 === passiveSubtreeMask && (legacyErrorBoundariesThatAlreadyFailed = null);
			lanesToEventPriority(lanes);
			finishedWork = finishedWork.stateNode;
			if (injectedHook && "function" === typeof injectedHook.onCommitFiberRoot) try {
				injectedHook.onCommitFiberRoot(rendererID, finishedWork, void 0, 128 === (finishedWork.current.flags & 128));
			} catch (err) {}
			if (null !== recoverableErrors) {
				finishedWork = ReactSharedInternals.T;
				passiveSubtreeMask = ReactDOMSharedInternals.p;
				ReactDOMSharedInternals.p = 2;
				ReactSharedInternals.T = null;
				try {
					for (var onRecoverableError = root.onRecoverableError, i = 0; i < recoverableErrors.length; i++) {
						var recoverableError = recoverableErrors[i];
						onRecoverableError(recoverableError.value, { componentStack: recoverableError.stack });
					}
				} finally {
					ReactSharedInternals.T = finishedWork, ReactDOMSharedInternals.p = passiveSubtreeMask;
				}
			}
			recoverableErrors = pendingViewTransitionEvents;
			onRecoverableError = pendingTransitionTypes;
			pendingTransitionTypes = null;
			if (null !== recoverableErrors && (pendingViewTransitionEvents = null, null === onRecoverableError && (onRecoverableError = []), null !== committedViewTransition)) for (recoverableError = 0; recoverableError < recoverableErrors.length; recoverableError++) finishedWork = (0, recoverableErrors[recoverableError])(onRecoverableError), void 0 !== finishedWork && committedViewTransition.finished.finally(finishedWork);
			0 !== (pendingEffectsLanes & 3) && flushPendingEffects();
			ensureRootIsScheduled(root);
			passiveSubtreeMask = root.pendingLanes;
			0 !== (lanes & 261930) && 0 !== (passiveSubtreeMask & 42) ? root === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root) : (nestedUpdateCount = 0, rootWithNestedUpdates = null);
			flushSyncWorkAcrossRoots_impl(0, !1);
		}
	}
	function releaseRootPooledCache(root, remainingLanes) {
		0 === (root.pooledCacheLanes &= remainingLanes) && (remainingLanes = root.pooledCache, null != remainingLanes && (root.pooledCache = null, releaseCache(remainingLanes)));
	}
	function flushPendingEffects() {
		null !== pendingViewTransition && (pendingViewTransition.skipTransition(), pendingViewTransition = null);
		flushMutationEffects();
		flushLayoutEffects();
		flushSpawnedWork();
		return flushPassiveEffects();
	}
	function flushPassiveEffects() {
		if (5 !== pendingEffectsStatus) return !1;
		var root = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
		pendingEffectsRemainingLanes = 0;
		var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals.T, previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority;
			ReactSharedInternals.T = null;
			renderPriority = pendingPassiveTransitions;
			pendingPassiveTransitions = null;
			var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
			pendingEffectsStatus = 0;
			pendingFinishedWork = pendingEffectsRoot = null;
			pendingEffectsLanes = 0;
			if (0 !== (executionContext & 6)) throw Error(formatProdErrorMessage(331));
			var prevExecutionContext = executionContext;
			executionContext |= 4;
			commitPassiveUnmountOnFiber(root$jscomp$0.current);
			commitPassiveMountOnFiber(root$jscomp$0, root$jscomp$0.current, lanes, renderPriority);
			executionContext = prevExecutionContext;
			flushSyncWorkAcrossRoots_impl(0, !1);
			if (injectedHook && "function" === typeof injectedHook.onPostCommitFiberRoot) try {
				injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
			} catch (err) {}
			return !0;
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition, releaseRootPooledCache(root, remainingLanes);
		}
	}
	function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
		sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
		sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2);
		rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2);
		null !== rootFiber && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
	}
	function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
		if (3 === sourceFiber.tag) captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
		else for (; null !== nearestMountedAncestor;) {
			if (3 === nearestMountedAncestor.tag) {
				captureCommitPhaseErrorOnRoot(nearestMountedAncestor, sourceFiber, error);
				break;
			} else if (1 === nearestMountedAncestor.tag) {
				var instance = nearestMountedAncestor.stateNode;
				if ("function" === typeof nearestMountedAncestor.type.getDerivedStateFromError || "function" === typeof instance.componentDidCatch && (null === legacyErrorBoundariesThatAlreadyFailed || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
					sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
					error = createClassErrorUpdate(2);
					instance = enqueueUpdate(nearestMountedAncestor, error, 2);
					null !== instance && (initializeClassErrorUpdate(error, instance, nearestMountedAncestor, sourceFiber), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
					break;
				}
			}
			nearestMountedAncestor = nearestMountedAncestor.return;
		}
	}
	function attachPingListener(root, wakeable, lanes) {
		var pingCache = root.pingCache;
		if (null === pingCache) {
			pingCache = root.pingCache = new PossiblyWeakMap();
			var threadIDs = /* @__PURE__ */ new Set();
			pingCache.set(wakeable, threadIDs);
		} else threadIDs = pingCache.get(wakeable), void 0 === threadIDs && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs));
		threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = !0, threadIDs.add(lanes), root = pingSuspendedRoot.bind(null, root, wakeable, lanes), wakeable.then(root, root));
	}
	function pingSuspendedRoot(root, wakeable, pingedLanes) {
		var pingCache = root.pingCache;
		null !== pingCache && pingCache.delete(wakeable);
		root.pingedLanes |= root.suspendedLanes & pingedLanes;
		root.warmLanes &= ~pingedLanes;
		workInProgressRoot === root && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (4 === workInProgressRootExitStatus || 3 === workInProgressRootExitStatus && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? 0 === (executionContext & 2) ? prepareFreshStack(root, 0) : workInProgressRootPingedLanes |= pingedLanes : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0));
		ensureRootIsScheduled(root);
	}
	function retryTimedOutBoundary(boundaryFiber, retryLane) {
		0 === retryLane && (retryLane = claimNextRetryLane());
		boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
		null !== boundaryFiber && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
	}
	function retryDehydratedSuspenseBoundary(boundaryFiber) {
		var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
		null !== suspenseState && (retryLane = suspenseState.retryLane);
		retryTimedOutBoundary(boundaryFiber, retryLane);
	}
	function resolveRetryWakeable(boundaryFiber, wakeable) {
		var retryLane = 0;
		switch (boundaryFiber.tag) {
			case 31:
			case 13:
				var retryCache = boundaryFiber.stateNode;
				var suspenseState = boundaryFiber.memoizedState;
				null !== suspenseState && (retryLane = suspenseState.retryLane);
				break;
			case 19:
				retryCache = boundaryFiber.stateNode;
				break;
			case 22:
				retryCache = boundaryFiber.stateNode._retryCache;
				break;
			default: throw Error(formatProdErrorMessage(314));
		}
		null !== retryCache && retryCache.delete(wakeable);
		retryTimedOutBoundary(boundaryFiber, retryLane);
	}
	function scheduleCallback$1(priorityLevel, callback) {
		return scheduleCallback$3(priorityLevel, callback);
	}
	var firstScheduledRoot = null, lastScheduledRoot = null, didScheduleMicrotask = !1, mightHavePendingSyncWork = !1, isFlushingWork = !1, currentEventTransitionLane = 0;
	function ensureRootIsScheduled(root) {
		root !== lastScheduledRoot && null === root.next && (null === lastScheduledRoot ? firstScheduledRoot = lastScheduledRoot = root : lastScheduledRoot = lastScheduledRoot.next = root);
		mightHavePendingSyncWork = !0;
		didScheduleMicrotask || (didScheduleMicrotask = !0, scheduleImmediateRootScheduleTask());
	}
	function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
		if (!isFlushingWork && mightHavePendingSyncWork) {
			isFlushingWork = !0;
			do {
				var didPerformSomeWork = !1;
				for (var root$190 = firstScheduledRoot; null !== root$190;) {
					if (!onlyLegacy) if (0 !== syncTransitionLanes) {
						var pendingLanes = root$190.pendingLanes;
						if (0 === pendingLanes) var JSCompiler_inline_result = 0;
						else {
							var suspendedLanes = root$190.suspendedLanes, pingedLanes = root$190.pingedLanes;
							JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1;
							JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes);
							JSCompiler_inline_result = JSCompiler_inline_result & 0xc000095 ? JSCompiler_inline_result & 0xc000095 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
						}
						0 !== JSCompiler_inline_result && (didPerformSomeWork = !0, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
					} else JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(root$190, root$190 === workInProgressRoot ? JSCompiler_inline_result : 0, null !== root$190.cancelPendingCommit || -1 !== root$190.timeoutHandle), 0 === (JSCompiler_inline_result & 3) || checkIfRootIsPrerendering(root$190, JSCompiler_inline_result) || (didPerformSomeWork = !0, performSyncWorkOnRoot(root$190, JSCompiler_inline_result));
					root$190 = root$190.next;
				}
			} while (didPerformSomeWork);
			isFlushingWork = !1;
		}
	}
	function processRootScheduleInImmediateTask() {
		processRootScheduleInMicrotask();
	}
	function processRootScheduleInMicrotask() {
		mightHavePendingSyncWork = didScheduleMicrotask = !1;
		var syncTransitionLanes = 0;
		0 !== currentEventTransitionLane && shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane);
		for (var currentTime = now(), prev = null, root = firstScheduledRoot; null !== root;) {
			var next = root.next, nextLanes = scheduleTaskForRootDuringMicrotask(root, currentTime);
			if (0 === nextLanes) root.next = null, null === prev ? firstScheduledRoot = next : prev.next = next, null === next && (lastScheduledRoot = prev);
			else if (prev = root, 0 !== syncTransitionLanes || 0 !== (nextLanes & 3)) mightHavePendingSyncWork = !0;
			root = next;
		}
		0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus || flushSyncWorkAcrossRoots_impl(syncTransitionLanes, !1);
		0 !== currentEventTransitionLane && (currentEventTransitionLane = 0);
	}
	function scheduleTaskForRootDuringMicrotask(root, currentTime) {
		for (var suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes, expirationTimes = root.expirationTimes, lanes = root.pendingLanes & -62914561; 0 < lanes;) {
			var index$5 = 31 - clz32(lanes), lane = 1 << index$5, expirationTime = expirationTimes[index$5];
			if (-1 === expirationTime) {
				if (0 === (lane & suspendedLanes) || 0 !== (lane & pingedLanes)) expirationTimes[index$5] = computeExpirationTime(lane, currentTime);
			} else expirationTime <= currentTime && (root.expiredLanes |= lane);
			lanes &= ~lane;
		}
		currentTime = workInProgressRoot;
		suspendedLanes = workInProgressRootRenderLanes;
		suspendedLanes = getNextLanes(root, root === currentTime ? suspendedLanes : 0, null !== root.cancelPendingCommit || -1 !== root.timeoutHandle);
		pingedLanes = root.callbackNode;
		if (0 === suspendedLanes || root === currentTime && (2 === workInProgressSuspendedReason || 9 === workInProgressSuspendedReason) || null !== root.cancelPendingCommit) return null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes), root.callbackNode = null, root.callbackPriority = 0;
		if (0 === (suspendedLanes & 3) || checkIfRootIsPrerendering(root, suspendedLanes)) {
			currentTime = suspendedLanes & -suspendedLanes;
			if (currentTime === root.callbackPriority) return currentTime;
			null !== pingedLanes && cancelCallback$1(pingedLanes);
			switch (lanesToEventPriority(suspendedLanes)) {
				case 2:
				case 8:
					suspendedLanes = UserBlockingPriority;
					break;
				case 32:
					suspendedLanes = NormalPriority$1;
					break;
				case 268435456:
					suspendedLanes = IdlePriority;
					break;
				default: suspendedLanes = NormalPriority$1;
			}
			pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root);
			suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes);
			root.callbackPriority = currentTime;
			root.callbackNode = suspendedLanes;
			return currentTime;
		}
		null !== pingedLanes && null !== pingedLanes && cancelCallback$1(pingedLanes);
		root.callbackPriority = 2;
		root.callbackNode = null;
		return 2;
	}
	function performWorkOnRootViaSchedulerTask(root, didTimeout) {
		if (0 !== pendingEffectsStatus && 5 !== pendingEffectsStatus) return root.callbackNode = null, root.callbackPriority = 0, null;
		var originalCallbackNode = root.callbackNode;
		if (flushPendingEffects() && root.callbackNode !== originalCallbackNode) return null;
		var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
		workInProgressRootRenderLanes$jscomp$0 = getNextLanes(root, root === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0, null !== root.cancelPendingCommit || -1 !== root.timeoutHandle);
		if (0 === workInProgressRootRenderLanes$jscomp$0) return null;
		performWorkOnRoot(root, workInProgressRootRenderLanes$jscomp$0, didTimeout);
		scheduleTaskForRootDuringMicrotask(root, now());
		return null != root.callbackNode && root.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root) : null;
	}
	function performSyncWorkOnRoot(root, lanes) {
		if (flushPendingEffects()) return null;
		performWorkOnRoot(root, lanes, !0);
	}
	function scheduleImmediateRootScheduleTask() {
		scheduleMicrotask(function() {
			0 !== (executionContext & 6) ? scheduleCallback$3(ImmediatePriority, processRootScheduleInImmediateTask) : processRootScheduleInMicrotask();
		});
	}
	function requestTransitionLane() {
		if (0 === currentEventTransitionLane) {
			var actionScopeLane = currentEntangledLane;
			0 === actionScopeLane && (actionScopeLane = nextTransitionUpdateLane, nextTransitionUpdateLane <<= 1, 0 === (nextTransitionUpdateLane & 261888) && (nextTransitionUpdateLane = 256));
			currentEventTransitionLane = actionScopeLane;
		}
		return currentEventTransitionLane;
	}
	function coerceFormActionProp(actionProp) {
		return null == actionProp || "symbol" === typeof actionProp || "boolean" === typeof actionProp ? null : "function" === typeof actionProp ? actionProp : sanitizeURL(actionProp);
	}
	function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
		if ("submit" === domEventName && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
			var action = coerceFormActionProp((nativeEventTarget[internalPropsKey] || null).action), submitter = nativeEvent.submitter;
			submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), null !== domEventName && (action = domEventName, submitter = null));
			var event = new SyntheticEvent("action", "action", null, nativeEvent, nativeEventTarget);
			dispatchQueue.push({
				event,
				listeners: [{
					instance: null,
					listener: function() {
						if (nativeEvent.defaultPrevented) {
							if (0 !== currentEventTransitionLane) {
								var formData = new FormData(nativeEventTarget, submitter);
								startHostTransition(maybeTargetInst, {
									pending: !0,
									data: formData,
									method: nativeEventTarget.method,
									action
								}, null, formData);
							}
						} else "function" === typeof action && (event.preventDefault(), formData = new FormData(nativeEventTarget, submitter), startHostTransition(maybeTargetInst, {
							pending: !0,
							data: formData,
							method: nativeEventTarget.method,
							action
						}, action, formData));
					},
					currentTarget: nativeEventTarget
				}]
			});
		}
	}
	for (var i$jscomp$inline_1667 = 0; i$jscomp$inline_1667 < simpleEventPluginEvents.length; i$jscomp$inline_1667++) {
		var eventName$jscomp$inline_1668 = simpleEventPluginEvents[i$jscomp$inline_1667];
		registerSimpleEvent(eventName$jscomp$inline_1668.toLowerCase(), "on" + (eventName$jscomp$inline_1668[0].toUpperCase() + eventName$jscomp$inline_1668.slice(1)));
	}
	registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
	registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
	registerSimpleEvent(ANIMATION_START, "onAnimationStart");
	registerSimpleEvent("dblclick", "onDoubleClick");
	registerSimpleEvent("focusin", "onFocus");
	registerSimpleEvent("focusout", "onBlur");
	registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
	registerSimpleEvent(TRANSITION_START, "onTransitionStart");
	registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
	registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
	registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
	registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
	registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
	registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
	registerTwoPhaseEvent("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
	registerTwoPhaseEvent("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
	registerTwoPhaseEvent("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]);
	registerTwoPhaseEvent("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
	registerTwoPhaseEvent("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
	registerTwoPhaseEvent("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), nonDelegatedEvents = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes));
	function processDispatchQueue(dispatchQueue, eventSystemFlags) {
		eventSystemFlags = 0 !== (eventSystemFlags & 4);
		for (var i = 0; i < dispatchQueue.length; i++) {
			var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
			_dispatchQueue$i = _dispatchQueue$i.listeners;
			a: {
				var previousInstance = void 0;
				if (eventSystemFlags) for (var i$jscomp$0 = _dispatchQueue$i.length - 1; 0 <= i$jscomp$0; i$jscomp$0--) {
					var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
					_dispatchListeners$i = _dispatchListeners$i.listener;
					if (instance !== previousInstance && event.isPropagationStopped()) break a;
					previousInstance = _dispatchListeners$i;
					event.currentTarget = currentTarget;
					try {
						previousInstance(event);
					} catch (error) {
						reportGlobalError(error);
					}
					event.currentTarget = null;
					previousInstance = instance;
				}
				else for (i$jscomp$0 = 0; i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
					_dispatchListeners$i = _dispatchQueue$i[i$jscomp$0];
					instance = _dispatchListeners$i.instance;
					currentTarget = _dispatchListeners$i.currentTarget;
					_dispatchListeners$i = _dispatchListeners$i.listener;
					if (instance !== previousInstance && event.isPropagationStopped()) break a;
					previousInstance = _dispatchListeners$i;
					event.currentTarget = currentTarget;
					try {
						previousInstance(event);
					} catch (error) {
						reportGlobalError(error);
					}
					event.currentTarget = null;
					previousInstance = instance;
				}
			}
		}
	}
	function listenToNonDelegatedEvent(domEventName, targetElement) {
		var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
		void 0 === JSCompiler_inline_result && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = /* @__PURE__ */ new Set());
		var listenerSetKey = domEventName + "__bubble";
		JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, !1), JSCompiler_inline_result.add(listenerSetKey));
	}
	function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
		var eventSystemFlags = 0;
		isCapturePhaseListener && (eventSystemFlags |= 4);
		addTrappedEventListener(target, domEventName, eventSystemFlags, isCapturePhaseListener);
	}
	var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
	function listenToAllSupportedEvents(rootContainerElement) {
		if (!rootContainerElement[listeningMarker]) {
			rootContainerElement[listeningMarker] = !0;
			allNativeEvents.forEach(function(domEventName) {
				"selectionchange" !== domEventName && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, !1, rootContainerElement), listenToNativeEvent(domEventName, !0, rootContainerElement));
			});
			var ownerDocument = 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
			null === ownerDocument || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = !0, listenToNativeEvent("selectionchange", !1, ownerDocument));
		}
	}
	function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
		switch (getEventPriority(domEventName)) {
			case 2:
				var listenerWrapper = dispatchDiscreteEvent;
				break;
			case 8:
				listenerWrapper = dispatchContinuousEvent;
				break;
			default: listenerWrapper = dispatchEvent;
		}
		eventSystemFlags = listenerWrapper.bind(null, domEventName, eventSystemFlags, targetContainer);
		listenerWrapper = void 0;
		!passiveBrowserEventsSupported || "touchstart" !== domEventName && "touchmove" !== domEventName && "wheel" !== domEventName || (listenerWrapper = !0);
		isCapturePhaseListener ? void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
			capture: !0,
			passive: listenerWrapper
		}) : targetContainer.addEventListener(domEventName, eventSystemFlags, !0) : void 0 !== listenerWrapper ? targetContainer.addEventListener(domEventName, eventSystemFlags, { passive: listenerWrapper }) : targetContainer.addEventListener(domEventName, eventSystemFlags, !1);
	}
	function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
		var ancestorInst = targetInst$jscomp$0;
		if (0 === (eventSystemFlags & 1) && 0 === (eventSystemFlags & 2) && null !== targetInst$jscomp$0) a: for (;;) {
			if (null === targetInst$jscomp$0) return;
			var nodeTag = targetInst$jscomp$0.tag;
			if (3 === nodeTag || 4 === nodeTag) {
				var container = targetInst$jscomp$0.stateNode.containerInfo;
				if (container === targetContainer) break;
				if (4 === nodeTag) for (nodeTag = targetInst$jscomp$0.return; null !== nodeTag;) {
					var grandTag = nodeTag.tag;
					if ((3 === grandTag || 4 === grandTag) && nodeTag.stateNode.containerInfo === targetContainer) return;
					nodeTag = nodeTag.return;
				}
				for (; null !== container;) {
					nodeTag = getClosestInstanceFromNode(container);
					if (null === nodeTag) return;
					grandTag = nodeTag.tag;
					if (5 === grandTag || 6 === grandTag || 26 === grandTag || 27 === grandTag) {
						targetInst$jscomp$0 = ancestorInst = nodeTag;
						continue a;
					}
					container = container.parentNode;
				}
			}
			targetInst$jscomp$0 = targetInst$jscomp$0.return;
		}
		batchedUpdates$1(function() {
			var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
			a: {
				var reactName = topLevelEventsToReactNames.get(domEventName);
				if (void 0 !== reactName) {
					var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
					switch (domEventName) {
						case "keypress": if (0 === getEventCharCode(nativeEvent)) break a;
						case "keydown":
						case "keyup":
							SyntheticEventCtor = SyntheticKeyboardEvent;
							break;
						case "focusin":
							reactEventType = "focus";
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "focusout":
							reactEventType = "blur";
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "beforeblur":
						case "afterblur":
							SyntheticEventCtor = SyntheticFocusEvent;
							break;
						case "click": if (2 === nativeEvent.button) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							SyntheticEventCtor = SyntheticMouseEvent;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							SyntheticEventCtor = SyntheticDragEvent;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							SyntheticEventCtor = SyntheticTouchEvent;
							break;
						case ANIMATION_END:
						case ANIMATION_ITERATION:
						case ANIMATION_START:
							SyntheticEventCtor = SyntheticAnimationEvent;
							break;
						case TRANSITION_END:
							SyntheticEventCtor = SyntheticTransitionEvent;
							break;
						case "scroll":
						case "scrollend":
							SyntheticEventCtor = SyntheticUIEvent;
							break;
						case "wheel":
							SyntheticEventCtor = SyntheticWheelEvent;
							break;
						case "copy":
						case "cut":
						case "paste":
							SyntheticEventCtor = SyntheticClipboardEvent;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							SyntheticEventCtor = SyntheticPointerEvent;
							break;
						case "submit":
							SyntheticEventCtor = SyntheticSubmitEvent;
							break;
						case "toggle":
						case "beforetoggle": SyntheticEventCtor = SyntheticToggleEvent;
					}
					var inCapturePhase = 0 !== (eventSystemFlags & 4), accumulateTargetOnly = !inCapturePhase && ("scroll" === domEventName || "scrollend" === domEventName), reactEventName = inCapturePhase ? null !== reactName ? reactName + "Capture" : null : reactName;
					inCapturePhase = [];
					for (var instance = targetInst, lastHostComponent; null !== instance;) {
						var _instance = instance;
						lastHostComponent = _instance.stateNode;
						_instance = _instance.tag;
						5 !== _instance && 26 !== _instance && 27 !== _instance || null === lastHostComponent || null === reactEventName || (_instance = getListener(instance, reactEventName), null != _instance && inCapturePhase.push(createDispatchListener(instance, _instance, lastHostComponent)));
						if (accumulateTargetOnly) break;
						instance = instance.return;
					}
					0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(reactName, reactEventType, null, nativeEvent, nativeEventTarget), dispatchQueue.push({
						event: reactName,
						listeners: inCapturePhase
					}));
				}
			}
			if (0 === (eventSystemFlags & 7)) {
				a: {
					SyntheticEventCtor = "mouseover" === domEventName || "pointerover" === domEventName;
					reactName = "mouseout" === domEventName || "pointerout" === domEventName;
					if (SyntheticEventCtor && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey])) break a;
					if (reactName || SyntheticEventCtor) {
						reactEventType = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (SyntheticEventCtor = nativeEventTarget.ownerDocument) ? SyntheticEventCtor.defaultView || SyntheticEventCtor.parentWindow : window;
						if (reactName) {
							if (SyntheticEventCtor = nativeEvent.relatedTarget || nativeEvent.toElement, reactName = targetInst, SyntheticEventCtor = SyntheticEventCtor ? getClosestInstanceFromNode(SyntheticEventCtor) : null, null !== SyntheticEventCtor && (accumulateTargetOnly = getNearestMountedFiber(SyntheticEventCtor), inCapturePhase = SyntheticEventCtor.tag, SyntheticEventCtor !== accumulateTargetOnly || 5 !== inCapturePhase && 27 !== inCapturePhase && 6 !== inCapturePhase)) SyntheticEventCtor = null;
						} else reactName = null, SyntheticEventCtor = targetInst;
						if (reactName !== SyntheticEventCtor) {
							inCapturePhase = SyntheticMouseEvent;
							_instance = "onMouseLeave";
							reactEventName = "onMouseEnter";
							instance = "mouse";
							if ("pointerout" === domEventName || "pointerover" === domEventName) inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer";
							accumulateTargetOnly = null == reactName ? reactEventType : getNodeFromInstance(reactName);
							lastHostComponent = null == SyntheticEventCtor ? reactEventType : getNodeFromInstance(SyntheticEventCtor);
							reactEventType = new inCapturePhase(_instance, instance + "leave", reactName, nativeEvent, nativeEventTarget);
							reactEventType.target = accumulateTargetOnly;
							reactEventType.relatedTarget = lastHostComponent;
							_instance = null;
							getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(reactEventName, instance + "enter", SyntheticEventCtor, nativeEvent, nativeEventTarget), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase);
							accumulateTargetOnly = _instance;
							inCapturePhase = reactName && SyntheticEventCtor ? getLowestCommonAncestor(reactName, SyntheticEventCtor, getParent) : null;
							null !== reactName && accumulateEnterLeaveListenersForEvent(dispatchQueue, reactEventType, reactName, inCapturePhase, !1);
							null !== SyntheticEventCtor && null !== accumulateTargetOnly && accumulateEnterLeaveListenersForEvent(dispatchQueue, accumulateTargetOnly, SyntheticEventCtor, inCapturePhase, !0);
						}
					}
				}
				a: {
					reactName = targetInst ? getNodeFromInstance(targetInst) : window;
					SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase();
					if ("select" === SyntheticEventCtor || "input" === SyntheticEventCtor && "file" === reactName.type) var getTargetInstFunc = getTargetInstForChangeEvent;
					else if (isTextInputElement(reactName)) if (isInputEventSupported) getTargetInstFunc = getTargetInstForInputOrChangeEvent;
					else {
						getTargetInstFunc = getTargetInstForInputEventPolyfill;
						var handleEventFunc = handleEventsForInputEventPolyfill;
					}
					else SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || "input" !== SyntheticEventCtor.toLowerCase() || "checkbox" !== reactName.type && "radio" !== reactName.type ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
					if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
						createAndAccumulateChangeEvent(dispatchQueue, getTargetInstFunc, nativeEvent, nativeEventTarget);
						break a;
					}
					handleEventFunc && handleEventFunc(domEventName, reactName, targetInst);
				}
				handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window;
				switch (domEventName) {
					case "focusin":
						if (isTextInputElement(handleEventFunc) || "true" === handleEventFunc.contentEditable) activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null;
						break;
					case "focusout":
						lastSelection = activeElementInst = activeElement = null;
						break;
					case "mousedown":
						mouseDown = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						mouseDown = !1;
						constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
						break;
					case "selectionchange": if (skipSelectionChangeEvent) break;
					case "keydown":
					case "keyup": constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
				}
				var fallbackData;
				if (canUseCompositionEvent) b: {
					switch (domEventName) {
						case "compositionstart":
							var eventType = "onCompositionStart";
							break b;
						case "compositionend":
							eventType = "onCompositionEnd";
							break b;
						case "compositionupdate":
							eventType = "onCompositionUpdate";
							break b;
					}
					eventType = void 0;
				}
				else isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : "keydown" === domEventName && 229 === nativeEvent.keyCode && (eventType = "onCompositionStart");
				eventType && (useFallbackCompositionData && "ko" !== nativeEvent.locale && (isComposing || "onCompositionStart" !== eventType ? "onCompositionEnd" === eventType && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = "value" in root ? root.value : root.textContent, isComposing = !0)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(eventType, domEventName, null, nativeEvent, nativeEventTarget), dispatchQueue.push({
					event: eventType,
					listeners: handleEventFunc
				}), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), null !== fallbackData && (eventType.data = fallbackData))));
				if (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent)) eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent("onBeforeInput", "beforeinput", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
					event: handleEventFunc,
					listeners: eventType
				}), handleEventFunc.data = fallbackData);
				extractEvents$1(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget);
			}
			processDispatchQueue(dispatchQueue, eventSystemFlags);
		});
	}
	function createDispatchListener(instance, listener, currentTarget) {
		return {
			instance,
			listener,
			currentTarget
		};
	}
	function accumulateTwoPhaseListeners(targetFiber, reactName) {
		for (var captureName = reactName + "Capture", listeners = []; null !== targetFiber;) {
			var _instance2 = targetFiber, stateNode = _instance2.stateNode;
			_instance2 = _instance2.tag;
			5 !== _instance2 && 26 !== _instance2 && 27 !== _instance2 || null === stateNode || (_instance2 = getListener(targetFiber, captureName), null != _instance2 && listeners.unshift(createDispatchListener(targetFiber, _instance2, stateNode)), _instance2 = getListener(targetFiber, reactName), null != _instance2 && listeners.push(createDispatchListener(targetFiber, _instance2, stateNode)));
			if (3 === targetFiber.tag) return listeners;
			targetFiber = targetFiber.return;
		}
		return [];
	}
	function getParent(inst) {
		if (null === inst) return null;
		do
			inst = inst.return;
		while (inst && 5 !== inst.tag && 27 !== inst.tag);
		return inst ? inst : null;
	}
	function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
		for (var registrationName = event._reactName, listeners = []; null !== target && target !== common;) {
			var _instance3 = target, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
			_instance3 = _instance3.tag;
			if (null !== alternate && alternate === common) break;
			5 !== _instance3 && 26 !== _instance3 && 27 !== _instance3 || null === stateNode || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target, registrationName), null != stateNode && listeners.unshift(createDispatchListener(target, stateNode, alternate))) : inCapturePhase || (stateNode = getListener(target, registrationName), null != stateNode && listeners.push(createDispatchListener(target, stateNode, alternate))));
			target = target.return;
		}
		0 !== listeners.length && dispatchQueue.push({
			event,
			listeners
		});
	}
	var NORMALIZE_NEWLINES_REGEX = /\r\n?/g, NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
	function normalizeMarkupForTextOrAttribute(markup) {
		return ("string" === typeof markup ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, "\n").replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
	}
	function checkForUnmatchedText(serverText, clientText) {
		clientText = normalizeMarkupForTextOrAttribute(clientText);
		return normalizeMarkupForTextOrAttribute(serverText) === clientText ? !0 : !1;
	}
	function setProp(domElement, tag, key, value, props, prevValue) {
		switch (key) {
			case "children":
				if ("string" === typeof value) "body" === tag || "textarea" === tag && "" === value || setTextContent(domElement, value);
				else if ("number" === typeof value || "bigint" === typeof value) "body" !== tag && setTextContent(domElement, "" + value);
				else return;
				break;
			case "className":
				setValueForKnownAttribute(domElement, "class", value);
				break;
			case "tabIndex":
				setValueForKnownAttribute(domElement, "tabindex", value);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				setValueForKnownAttribute(domElement, key, value);
				break;
			case "style":
				setValueForStyles(domElement, value, prevValue);
				return;
			case "data": if ("object" !== tag) {
				setValueForKnownAttribute(domElement, "data", value);
				break;
			}
			case "src":
			case "href":
				if ("" === value && ("a" !== tag || "href" !== key)) {
					domElement.removeAttribute(key);
					break;
				}
				if (null == value || "function" === typeof value || "symbol" === typeof value || "boolean" === typeof value) {
					domElement.removeAttribute(key);
					break;
				}
				value = sanitizeURL(value);
				domElement.setAttribute(key, value);
				break;
			case "action":
			case "formAction":
				if ("function" === typeof value) {
					domElement.setAttribute(key, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else "function" === typeof prevValue && ("formAction" === key ? ("input" !== tag && setProp(domElement, tag, "name", props.name, props, null), setProp(domElement, tag, "formEncType", props.formEncType, props, null), setProp(domElement, tag, "formMethod", props.formMethod, props, null), setProp(domElement, tag, "formTarget", props.formTarget, props, null)) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
				if (null == value || "symbol" === typeof value || "boolean" === typeof value) {
					domElement.removeAttribute(key);
					break;
				}
				value = sanitizeURL(value);
				domElement.setAttribute(key, value);
				break;
			case "onClick":
				null != value && (domElement.onclick = noop$1);
				return;
			case "onScroll":
				null != value && listenToNonDelegatedEvent("scroll", domElement);
				return;
			case "onScrollEnd":
				null != value && listenToNonDelegatedEvent("scrollend", domElement);
				return;
			case "dangerouslySetInnerHTML":
				if (null != value) {
					if ("object" !== typeof value || !("__html" in value)) throw Error(formatProdErrorMessage(61));
					key = value.__html;
					if (null != key) {
						if (null != props.children) throw Error(formatProdErrorMessage(60));
						(null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
					}
				}
				break;
			case "multiple":
				domElement.multiple = value && "function" !== typeof value && "symbol" !== typeof value;
				break;
			case "muted":
				domElement.muted = value && "function" !== typeof value && "symbol" !== typeof value;
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (null == value || "function" === typeof value || "boolean" === typeof value || "symbol" === typeof value) {
					domElement.removeAttribute("xlink:href");
					break;
				}
				key = sanitizeURL(value);
				domElement.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", key);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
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
				value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
				break;
			case "capture":
			case "download":
				!0 === value ? domElement.setAttribute(key, "") : !1 !== value && null != value && "function" !== typeof value && "symbol" !== typeof value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				null != value && "function" !== typeof value && "symbol" !== typeof value && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
				break;
			case "rowSpan":
			case "start":
				null == value || "function" === typeof value || "symbol" === typeof value || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
				break;
			case "popover":
				listenToNonDelegatedEvent("beforetoggle", domElement);
				listenToNonDelegatedEvent("toggle", domElement);
				setValueForAttribute(domElement, "popover", value);
				break;
			case "xlinkActuate":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:actuate", value);
				break;
			case "xlinkArcrole":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:arcrole", value);
				break;
			case "xlinkRole":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:role", value);
				break;
			case "xlinkShow":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:show", value);
				break;
			case "xlinkTitle":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:title", value);
				break;
			case "xlinkType":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:type", value);
				break;
			case "xmlBase":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:base", value);
				break;
			case "xmlLang":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:lang", value);
				break;
			case "xmlSpace":
				setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:space", value);
				break;
			case "is":
				setValueForAttribute(domElement, "is", value);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < key.length) || "o" !== key[0] && "O" !== key[0] || "n" !== key[1] && "N" !== key[1]) key = aliases.get(key) || key, setValueForAttribute(domElement, key, value);
			else return;
		}
		viewTransitionMutationContext = !0;
	}
	function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
		switch (key) {
			case "style":
				setValueForStyles(domElement, value, prevValue);
				return;
			case "dangerouslySetInnerHTML":
				if (null != value) {
					if ("object" !== typeof value || !("__html" in value)) throw Error(formatProdErrorMessage(61));
					key = value.__html;
					if (null != key) {
						if (null != props.children) throw Error(formatProdErrorMessage(60));
						(null != prevValue ? prevValue.__html : void 0) !== key && (domElement.innerHTML = key);
					}
				}
				break;
			case "children":
				if ("string" === typeof value) setTextContent(domElement, value);
				else if ("number" === typeof value || "bigint" === typeof value) setTextContent(domElement, "" + value);
				else return;
				break;
			case "onScroll":
				null != value && listenToNonDelegatedEvent("scroll", domElement);
				return;
			case "onScrollEnd":
				null != value && listenToNonDelegatedEvent("scrollend", domElement);
				return;
			case "onClick":
				null != value && (domElement.onclick = noop$1);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!registrationNameDependencies.hasOwnProperty(key)) a: {
					if ("o" === key[0] && "n" === key[1] && (props = key.endsWith("Capture"), prevValue = key.slice(2, props ? key.length - 7 : void 0), tag = domElement[internalPropsKey] || null, tag = null != tag ? tag[key] : null, "function" === typeof tag && domElement.removeEventListener(prevValue, tag, props), "function" === typeof value)) {
						"function" !== typeof tag && null !== tag && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key));
						domElement.addEventListener(prevValue, value, props);
						break a;
					}
					viewTransitionMutationContext = !0;
					key in domElement ? domElement[key] = value : !0 === value ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
				}
				return;
		}
		viewTransitionMutationContext = !0;
	}
	function setInitialProperties(domElement, tag, props) {
		switch (tag) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				listenToNonDelegatedEvent("error", domElement);
				listenToNonDelegatedEvent("load", domElement);
				var hasSrc = !1, hasSrcSet = !1, propKey;
				for (propKey in props) if (props.hasOwnProperty(propKey)) {
					var propValue = props[propKey];
					if (null != propValue) switch (propKey) {
						case "src":
							hasSrc = !0;
							break;
						case "srcSet":
							hasSrcSet = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(137, tag));
						default: setProp(domElement, tag, propKey, propValue, props, null);
					}
				}
				hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null);
				hasSrc && setProp(domElement, tag, "src", props.src, props, null);
				return;
			case "input":
				listenToNonDelegatedEvent("invalid", domElement);
				var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
				for (hasSrc in props) if (props.hasOwnProperty(hasSrc)) {
					var propValue$204 = props[hasSrc];
					if (null != propValue$204) switch (hasSrc) {
						case "name":
							hasSrcSet = propValue$204;
							break;
						case "type":
							propValue = propValue$204;
							break;
						case "checked":
							checked = propValue$204;
							break;
						case "defaultChecked":
							defaultChecked = propValue$204;
							break;
						case "value":
							propKey = propValue$204;
							break;
						case "defaultValue":
							defaultValue = propValue$204;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (null != propValue$204) throw Error(formatProdErrorMessage(137, tag));
							break;
						default: setProp(domElement, tag, hasSrc, propValue$204, props, null);
					}
				}
				initInput(domElement, propKey, defaultValue, checked, defaultChecked, propValue, hasSrcSet, !1);
				return;
			case "select":
				listenToNonDelegatedEvent("invalid", domElement);
				hasSrc = propValue = propKey = null;
				for (hasSrcSet in props) if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], null != defaultValue)) switch (hasSrcSet) {
					case "value":
						propKey = defaultValue;
						break;
					case "defaultValue":
						propValue = defaultValue;
						break;
					case "multiple": hasSrc = defaultValue;
					default: setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
				}
				tag = propKey;
				props = propValue;
				domElement.multiple = !!hasSrc;
				null != tag ? updateOptions(domElement, !!hasSrc, tag, !1) : null != props && updateOptions(domElement, !!hasSrc, props, !0);
				return;
			case "textarea":
				listenToNonDelegatedEvent("invalid", domElement);
				propKey = hasSrcSet = hasSrc = null;
				for (propValue in props) if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], null != defaultValue)) switch (propValue) {
					case "value":
						hasSrc = defaultValue;
						break;
					case "defaultValue":
						hasSrcSet = defaultValue;
						break;
					case "children":
						propKey = defaultValue;
						break;
					case "dangerouslySetInnerHTML":
						if (null != defaultValue) throw Error(formatProdErrorMessage(91));
						break;
					default: setProp(domElement, tag, propValue, defaultValue, props, null);
				}
				initTextarea(domElement, hasSrc, hasSrcSet, propKey);
				return;
			case "option":
				for (checked in props) if (props.hasOwnProperty(checked) && (hasSrc = props[checked], null != hasSrc)) switch (checked) {
					case "selected":
						domElement.selected = hasSrc && "function" !== typeof hasSrc && "symbol" !== typeof hasSrc;
						break;
					default: setProp(domElement, tag, checked, hasSrc, props, null);
				}
				return;
			case "dialog":
				listenToNonDelegatedEvent("beforetoggle", domElement);
				listenToNonDelegatedEvent("toggle", domElement);
				listenToNonDelegatedEvent("cancel", domElement);
				listenToNonDelegatedEvent("close", domElement);
				break;
			case "iframe":
			case "object":
				listenToNonDelegatedEvent("load", domElement);
				break;
			case "video":
			case "audio":
				for (hasSrc = 0; hasSrc < mediaEventTypes.length; hasSrc++) listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
				break;
			case "image":
				listenToNonDelegatedEvent("error", domElement);
				listenToNonDelegatedEvent("load", domElement);
				break;
			case "details":
				listenToNonDelegatedEvent("toggle", domElement);
				break;
			case "embed":
			case "source":
			case "link": listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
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
				for (defaultChecked in props) if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], null != hasSrc)) switch (defaultChecked) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(formatProdErrorMessage(137, tag));
					default: setProp(domElement, tag, defaultChecked, hasSrc, props, null);
				}
				return;
			default: if (isCustomElement(tag)) {
				for (propValue$204 in props) props.hasOwnProperty(propValue$204) && (hasSrc = props[propValue$204], void 0 !== hasSrc && setPropOnCustomElement(domElement, tag, propValue$204, hasSrc, props, void 0));
				return;
			}
		}
		for (defaultValue in props) props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], null != hasSrc && setProp(domElement, tag, defaultValue, hasSrc, props, null));
	}
	var emptyProps = {};
	function updateProperties(domElement, tag, lastProps, nextProps) {
		switch (tag) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
				for (propKey in lastProps) {
					var lastProp = lastProps[propKey];
					if (lastProps.hasOwnProperty(propKey) && null != lastProp) switch (propKey) {
						case "checked": break;
						case "value": break;
						case "defaultValue": lastDefaultValue = lastProp;
						default: nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
					}
				}
				for (var propKey$221 in nextProps) {
					var propKey = nextProps[propKey$221];
					lastProp = lastProps[propKey$221];
					if (nextProps.hasOwnProperty(propKey$221) && (null != propKey || null != lastProp)) switch (propKey$221) {
						case "type":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							type = propKey;
							break;
						case "name":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							name = propKey;
							break;
						case "checked":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							checked = propKey;
							break;
						case "defaultChecked":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							defaultChecked = propKey;
							break;
						case "value":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							value = propKey;
							break;
						case "defaultValue":
							propKey !== lastProp && (viewTransitionMutationContext = !0);
							defaultValue = propKey;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (null != propKey) throw Error(formatProdErrorMessage(137, tag));
							break;
						default: propKey !== lastProp && setProp(domElement, tag, propKey$221, propKey, nextProps, lastProp);
					}
				}
				updateInput(domElement, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name);
				return;
			case "select":
				propKey = value = defaultValue = propKey$221 = null;
				for (type in lastProps) if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && null != lastDefaultValue) switch (type) {
					case "value": break;
					case "multiple": propKey = lastDefaultValue;
					default: nextProps.hasOwnProperty(type) || setProp(domElement, tag, type, null, nextProps, lastDefaultValue);
				}
				for (name in nextProps) if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (null != type || null != lastDefaultValue)) switch (name) {
					case "value":
						type !== lastDefaultValue && (viewTransitionMutationContext = !0);
						propKey$221 = type;
						break;
					case "defaultValue":
						type !== lastDefaultValue && (viewTransitionMutationContext = !0);
						defaultValue = type;
						break;
					case "multiple": type !== lastDefaultValue && (viewTransitionMutationContext = !0), value = type;
					default: type !== lastDefaultValue && setProp(domElement, tag, name, type, nextProps, lastDefaultValue);
				}
				tag = defaultValue;
				lastProps = value;
				nextProps = propKey;
				null != propKey$221 ? updateOptions(domElement, !!lastProps, propKey$221, !1) : !!nextProps !== !!lastProps && (null != tag ? updateOptions(domElement, !!lastProps, tag, !0) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", !1));
				return;
			case "textarea":
				propKey = propKey$221 = null;
				for (defaultValue in lastProps) if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && null != name && !nextProps.hasOwnProperty(defaultValue)) switch (defaultValue) {
					case "value": break;
					case "children": break;
					default: setProp(domElement, tag, defaultValue, null, nextProps, name);
				}
				for (value in nextProps) if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (null != name || null != type)) switch (value) {
					case "value":
						name !== type && (viewTransitionMutationContext = !0);
						propKey$221 = name;
						break;
					case "defaultValue":
						name !== type && (viewTransitionMutationContext = !0);
						propKey = name;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (null != name) throw Error(formatProdErrorMessage(91));
						break;
					default: name !== type && setProp(domElement, tag, value, name, nextProps, type);
				}
				updateTextarea(domElement, propKey$221, propKey);
				return;
			case "option":
				for (var propKey$237 in lastProps) if (propKey$221 = lastProps[propKey$237], lastProps.hasOwnProperty(propKey$237) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$237)) switch (propKey$237) {
					case "selected":
						domElement.selected = !1;
						break;
					default: setProp(domElement, tag, propKey$237, null, nextProps, propKey$221);
				}
				for (lastDefaultValue in nextProps) if (propKey$221 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$221 !== propKey && (null != propKey$221 || null != propKey)) switch (lastDefaultValue) {
					case "selected":
						propKey$221 !== propKey && (viewTransitionMutationContext = !0);
						domElement.selected = propKey$221 && "function" !== typeof propKey$221 && "symbol" !== typeof propKey$221;
						break;
					default: setProp(domElement, tag, lastDefaultValue, propKey$221, nextProps, propKey);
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
				for (var propKey$242 in lastProps) propKey$221 = lastProps[propKey$242], lastProps.hasOwnProperty(propKey$242) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$242) && setProp(domElement, tag, propKey$242, null, nextProps, propKey$221);
				for (checked in nextProps) if (propKey$221 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$221 !== propKey && (null != propKey$221 || null != propKey)) switch (checked) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (null != propKey$221) throw Error(formatProdErrorMessage(137, tag));
						break;
					default: setProp(domElement, tag, checked, propKey$221, nextProps, propKey);
				}
				return;
			default: if (isCustomElement(tag)) {
				for (var propKey$247 in lastProps) propKey$221 = lastProps[propKey$247], lastProps.hasOwnProperty(propKey$247) && void 0 !== propKey$221 && !nextProps.hasOwnProperty(propKey$247) && setPropOnCustomElement(domElement, tag, propKey$247, void 0, nextProps, propKey$221);
				for (defaultChecked in nextProps) propKey$221 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$221 === propKey || void 0 === propKey$221 && void 0 === propKey || setPropOnCustomElement(domElement, tag, defaultChecked, propKey$221, nextProps, propKey);
				return;
			}
		}
		for (var propKey$252 in lastProps) propKey$221 = lastProps[propKey$252], lastProps.hasOwnProperty(propKey$252) && null != propKey$221 && !nextProps.hasOwnProperty(propKey$252) && setProp(domElement, tag, propKey$252, null, nextProps, propKey$221);
		for (lastProp in nextProps) propKey$221 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$221 === propKey || null == propKey$221 && null == propKey || setProp(domElement, tag, lastProp, propKey$221, nextProps, propKey);
	}
	function isLikelyStaticResource(initiatorType) {
		switch (initiatorType) {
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
	function estimateBandwidth() {
		if ("function" === typeof performance.getEntriesByType) {
			for (var count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource"), i = 0; i < resourceEntries.length; i++) {
				var entry = resourceEntries[i], transferSize = entry.transferSize, initiatorType = entry.initiatorType, duration = entry.duration;
				if (transferSize && duration && isLikelyStaticResource(initiatorType)) {
					initiatorType = 0;
					duration = entry.responseEnd;
					for (i += 1; i < resourceEntries.length; i++) {
						var overlapEntry = resourceEntries[i], overlapStartTime = overlapEntry.startTime;
						if (overlapStartTime > duration) break;
						var overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
						overlapTransferSize && isLikelyStaticResource(overlapInitiatorType) && (overlapEntry = overlapEntry.responseEnd, initiatorType += overlapTransferSize * (overlapEntry < duration ? 1 : (duration - overlapStartTime) / (overlapEntry - overlapStartTime)));
					}
					--i;
					bits += 8 * (transferSize + initiatorType) / (entry.duration / 1e3);
					count++;
					if (10 < count) break;
				}
			}
			if (0 < count) return bits / count / 1e6;
		}
		return navigator.connection && (count = navigator.connection.downlink, "number" === typeof count) ? count : 5;
	}
	var eventsEnabled = null, selectionInformation = null;
	function getOwnerDocumentFromRootContainer(rootContainerElement) {
		return 9 === rootContainerElement.nodeType ? rootContainerElement : rootContainerElement.ownerDocument;
	}
	function getOwnHostContext(namespaceURI) {
		switch (namespaceURI) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function getChildHostContextProd(parentNamespace, type) {
		if (0 === parentNamespace) switch (type) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return 1 === parentNamespace && "foreignObject" === type ? 0 : parentNamespace;
	}
	function createHoistableInstance(type, props, rootContainerInstance, internalInstanceHandle) {
		rootContainerInstance = getOwnerDocumentFromRootContainer(rootContainerInstance).createElement(type);
		rootContainerInstance[internalInstanceKey] = internalInstanceHandle;
		rootContainerInstance[internalPropsKey] = props;
		setInitialProperties(rootContainerInstance, type, props);
		markNodeAsHoistable(rootContainerInstance);
		return rootContainerInstance;
	}
	function shouldSetTextContent(type, props) {
		return "textarea" === type || "noscript" === type || "string" === typeof props.children || "number" === typeof props.children || "bigint" === typeof props.children || "object" === typeof props.dangerouslySetInnerHTML && null !== props.dangerouslySetInnerHTML && null != props.dangerouslySetInnerHTML.__html;
	}
	var currentPopstateTransitionEvent = null;
	function shouldAttemptEagerTransition() {
		var event = window.event;
		if (event && "popstate" === event.type) {
			if (event === currentPopstateTransitionEvent) return !1;
			currentPopstateTransitionEvent = event;
			return !0;
		}
		currentPopstateTransitionEvent = null;
		return !1;
	}
	var scheduleTimeout = "function" === typeof setTimeout ? setTimeout : void 0, cancelTimeout = "function" === typeof clearTimeout ? clearTimeout : void 0, localPromise = "function" === typeof Promise ? Promise : void 0, localRequestAnimationFrame = "function" === typeof requestAnimationFrame ? requestAnimationFrame : scheduleTimeout, scheduleMicrotask = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof localPromise ? function(callback) {
		return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
	} : scheduleTimeout;
	function handleErrorInNextTick(error) {
		setTimeout(function() {
			throw error;
		});
	}
	function isSingletonScope(type) {
		return "head" === type;
	}
	function clearHydrationBoundary(parentInstance, hydrationInstance) {
		var node = hydrationInstance, depth = 0;
		do {
			var nextNode = node.nextSibling;
			parentInstance.removeChild(node);
			if (nextNode && 8 === nextNode.nodeType) if (node = nextNode.data, "/$" === node || "/&" === node) {
				if (0 === depth) {
					parentInstance.removeChild(nextNode);
					retryIfBlockedOn(hydrationInstance);
					return;
				}
				depth--;
			} else if ("$" === node || "$?" === node || "$~" === node || "$!" === node || "&" === node) depth++;
			else if ("html" === node) clearSingletonPreambleContribution(parentInstance.ownerDocument.documentElement);
			else if ("head" === node) {
				node = parentInstance.ownerDocument.head;
				clearSingletonPreambleContribution(node);
				for (var node$jscomp$0 = node.firstChild; node$jscomp$0;) {
					var nextNode$jscomp$0 = node$jscomp$0.nextSibling, nodeName = node$jscomp$0.nodeName;
					node$jscomp$0[internalHoistableMarker] || "SCRIPT" === nodeName || "STYLE" === nodeName || "LINK" === nodeName && "stylesheet" === node$jscomp$0.rel.toLowerCase() || node.removeChild(node$jscomp$0);
					node$jscomp$0 = nextNode$jscomp$0;
				}
			} else "body" === node && clearSingletonPreambleContribution(parentInstance.ownerDocument.body);
			node = nextNode;
		} while (node);
		retryIfBlockedOn(hydrationInstance);
	}
	function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
		var node = suspenseInstance;
		suspenseInstance = 0;
		do {
			var nextNode = node.nextSibling;
			1 === node.nodeType ? isHidden ? (node._stashedDisplay = node.style.display, node.style.display = "none") : (node.style.display = node._stashedDisplay || "", "" === node.getAttribute("style") && node.removeAttribute("style")) : 3 === node.nodeType && (isHidden ? (node._stashedText = node.nodeValue, node.nodeValue = "") : node.nodeValue = node._stashedText || "");
			if (nextNode && 8 === nextNode.nodeType) if (node = nextNode.data, "/$" === node) if (0 === suspenseInstance) break;
			else suspenseInstance--;
			else "$" !== node && "$?" !== node && "$~" !== node && "$!" !== node || suspenseInstance++;
			node = nextNode;
		} while (node);
	}
	function applyViewTransitionName(instance, name, className) {
		name = CSS.escape(name) !== name ? "r-" + btoa(name).replace(/=/g, "") : name;
		instance.style.viewTransitionName = name;
		null != className && (instance.style.viewTransitionClass = className);
		className = getComputedStyle(instance);
		if ("inline" === className.display) {
			name = instance.getClientRects();
			if (1 === name.length) var JSCompiler_inline_result = 1;
			else for (var i = JSCompiler_inline_result = 0; i < name.length; i++) {
				var rect = name[i];
				0 < rect.width && 0 < rect.height && JSCompiler_inline_result++;
			}
			1 === JSCompiler_inline_result && (instance = instance.style, instance.display = 1 === name.length ? "inline-block" : "block", instance.marginTop = "-" + className.paddingTop, instance.marginBottom = "-" + className.paddingBottom);
		}
	}
	function restoreViewTransitionName(instance, props) {
		instance = instance.style;
		props = props.style;
		var viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionName") ? props.viewTransitionName : props.hasOwnProperty("view-transition-name") ? props["view-transition-name"] : null : null;
		instance.viewTransitionName = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
		viewTransitionName = null != props ? props.hasOwnProperty("viewTransitionClass") ? props.viewTransitionClass : props.hasOwnProperty("view-transition-class") ? props["view-transition-class"] : null : null;
		instance.viewTransitionClass = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : ("" + viewTransitionName).trim();
		"inline-block" === instance.display && (null == props ? instance.display = instance.margin = "" : (viewTransitionName = props.display, instance.display = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, viewTransitionName = props.margin, null != viewTransitionName ? instance.margin = viewTransitionName : (viewTransitionName = props.hasOwnProperty("marginTop") ? props.marginTop : props["margin-top"], instance.marginTop = null == viewTransitionName || "boolean" === typeof viewTransitionName ? "" : viewTransitionName, props = props.hasOwnProperty("marginBottom") ? props.marginBottom : props["margin-bottom"], instance.marginBottom = null == props || "boolean" === typeof props ? "" : props)));
	}
	function createMeasurement(rect, computedStyle, element) {
		element = element.ownerDocument.defaultView;
		return {
			rect,
			abs: "absolute" === computedStyle.position || "fixed" === computedStyle.position,
			clip: "none" !== computedStyle.clipPath || "visible" !== computedStyle.overflow || "none" !== computedStyle.filter || "none" !== computedStyle.mask || "none" !== computedStyle.mask || "0px" !== computedStyle.borderRadius,
			view: 0 <= rect.bottom && 0 <= rect.right && rect.top <= element.innerHeight && rect.left <= element.innerWidth
		};
	}
	function measureInstance(instance) {
		return createMeasurement(instance.getBoundingClientRect(), getComputedStyle(instance), instance);
	}
	function measureClonedInstance(instance) {
		var measuredRect = instance.getBoundingClientRect();
		measuredRect = new DOMRect(measuredRect.x + 2e4, measuredRect.y + 2e4, measuredRect.width, measuredRect.height);
		var computedStyle = getComputedStyle(instance);
		return createMeasurement(measuredRect, computedStyle, instance);
	}
	function forceLayout(ownerDocument) {
		return ownerDocument.documentElement.clientHeight;
	}
	function waitForImageToLoad(resolve) {
		this.addEventListener("load", resolve);
		this.addEventListener("error", resolve);
	}
	function startViewTransition(suspendedState, rootContainer, transitionTypes, mutationCallback, layoutCallback, afterMutationCallback, spawnedWorkCallback, passiveCallback, errorCallback) {
		var ownerDocument = 9 === rootContainer.nodeType ? rootContainer : rootContainer.ownerDocument;
		try {
			var transition = ownerDocument.startViewTransition({
				update: function() {
					var ownerWindow = ownerDocument.defaultView, pendingNavigation = ownerWindow.navigation && ownerWindow.navigation.transition, previousFontLoadingStatus = ownerDocument.fonts.status;
					mutationCallback();
					var blockingPromises = [];
					"loaded" === previousFontLoadingStatus && (forceLayout(ownerDocument), "loading" === ownerDocument.fonts.status && blockingPromises.push(ownerDocument.fonts.ready));
					previousFontLoadingStatus = blockingPromises.length;
					if (null !== suspendedState) for (var suspenseyImages = suspendedState.suspenseyImages, imgBytes = 0, i = 0; i < suspenseyImages.length; i++) {
						var suspenseyImage = suspenseyImages[i];
						if (!suspenseyImage.complete) {
							var rect = suspenseyImage.getBoundingClientRect();
							if (0 < rect.bottom && 0 < rect.right && rect.top < ownerWindow.innerHeight && rect.left < ownerWindow.innerWidth) {
								imgBytes += estimateImageBytes(suspenseyImage);
								if (imgBytes > estimatedBytesWithinLimit) {
									blockingPromises.length = previousFontLoadingStatus;
									break;
								}
								suspenseyImage = new Promise(waitForImageToLoad.bind(suspenseyImage));
								blockingPromises.push(suspenseyImage);
							}
						}
					}
					if (0 < blockingPromises.length) return ownerWindow = Promise.race([Promise.all(blockingPromises), new Promise(function(resolve) {
						return setTimeout(resolve, 500);
					})]).then(layoutCallback, layoutCallback), (pendingNavigation ? Promise.allSettled([pendingNavigation.finished, ownerWindow]) : ownerWindow).then(afterMutationCallback, afterMutationCallback);
					layoutCallback();
					if (pendingNavigation) return pendingNavigation.finished.then(afterMutationCallback, afterMutationCallback);
					afterMutationCallback();
				},
				types: transitionTypes
			});
			ownerDocument.__reactViewTransition = transition;
			var viewTransitionAnimations = [];
			transition.ready.then(function() {
				for (var animations = ownerDocument.documentElement.getAnimations({ subtree: !0 }), i = 0; i < animations.length; i++) {
					var animation = animations[i], effect = animation.effect, pseudoElement = effect.pseudoElement;
					if (null != pseudoElement && pseudoElement.startsWith("::view-transition")) {
						viewTransitionAnimations.push(animation);
						animation = effect.getKeyframes();
						for (var height = pseudoElement = void 0, unchangedDimensions = !0, j = 0; j < animation.length; j++) {
							var keyframe = animation[j], w = keyframe.width;
							if (void 0 === pseudoElement) pseudoElement = w;
							else if (pseudoElement !== w) {
								unchangedDimensions = !1;
								break;
							}
							w = keyframe.height;
							if (void 0 === height) height = w;
							else if (height !== w) {
								unchangedDimensions = !1;
								break;
							}
							delete keyframe.width;
							delete keyframe.height;
							"none" === keyframe.transform && delete keyframe.transform;
						}
						unchangedDimensions && void 0 !== pseudoElement && void 0 !== height && (effect.setKeyframes(animation), unchangedDimensions = getComputedStyle(effect.target, effect.pseudoElement), unchangedDimensions.width !== pseudoElement || unchangedDimensions.height !== height) && (unchangedDimensions = animation[0], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, unchangedDimensions = animation[animation.length - 1], unchangedDimensions.width = pseudoElement, unchangedDimensions.height = height, effect.setKeyframes(animation));
					}
				}
				spawnedWorkCallback();
			}, function(error) {
				ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
				try {
					if ("object" === typeof error && null !== error) switch (error.name) {
						case "InvalidStateError": if ("View transition was skipped because document visibility state is hidden." === error.message || "Skipping view transition because document visibility state has become hidden." === error.message || "Skipping view transition because viewport size changed." === error.message || "Transition was aborted because of invalid state" === error.message) error = null;
					}
					null !== error && errorCallback(error);
				} finally {
					mutationCallback(), layoutCallback(), spawnedWorkCallback();
				}
			});
			transition.finished.finally(function() {
				for (var i = 0; i < viewTransitionAnimations.length; i++) viewTransitionAnimations[i].cancel();
				ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
				passiveCallback();
			});
			return transition;
		} catch (x) {
			return mutationCallback(), layoutCallback(), spawnedWorkCallback(), null;
		}
	}
	function ViewTransitionPseudoElement(pseudo, name) {
		this._scope = document.documentElement;
		this._selector = "::view-transition-" + pseudo + "(" + name + ")";
	}
	ViewTransitionPseudoElement.prototype.animate = function(keyframes, options) {
		options = "number" === typeof options ? { duration: options } : assign({}, options);
		options.pseudoElement = this._selector;
		return this._scope.animate(keyframes, options);
	};
	ViewTransitionPseudoElement.prototype.getAnimations = function() {
		for (var scope = this._scope, selector = this._selector, animations = scope.getAnimations({ subtree: !0 }), result = [], i = 0; i < animations.length; i++) {
			var effect = animations[i].effect;
			null !== effect && effect.target === scope && effect.pseudoElement === selector && result.push(animations[i]);
		}
		return result;
	};
	ViewTransitionPseudoElement.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function createViewTransitionInstance(name) {
		return {
			name,
			group: new ViewTransitionPseudoElement("group", name),
			imagePair: new ViewTransitionPseudoElement("image-pair", name),
			old: new ViewTransitionPseudoElement("old", name),
			new: new ViewTransitionPseudoElement("new", name)
		};
	}
	function FragmentInstance(fragmentFiber) {
		this._fragmentFiber = fragmentFiber;
		this._observers = this._eventListeners = null;
	}
	FragmentInstance.prototype.addEventListener = function(type, listener, optionsOrUseCapture) {
		var signal = null, cleanup = null;
		if (null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && (signal = optionsOrUseCapture.signal || null, null !== signal && signal.aborted)) return;
		null === this._eventListeners && (this._eventListeners = []);
		var listeners = this._eventListeners;
		if (-1 === indexOfEventListener(listeners, type, listener, optionsOrUseCapture)) {
			var fragmentInstance = this, attachedListener = listener;
			null != optionsOrUseCapture && "boolean" !== typeof optionsOrUseCapture && !0 === optionsOrUseCapture.once && (attachedListener = function(event) {
				fragmentInstance.removeEventListener(type, listener, optionsOrUseCapture);
				"function" === typeof listener ? listener.call(this, event) : listener.handleEvent(event);
			});
			null !== signal && (cleanup = fragmentInstance.removeEventListener.bind(fragmentInstance, type, listener, optionsOrUseCapture), signal.addEventListener("abort", cleanup, { once: !0 }), cleanup = signal.removeEventListener.bind(signal, "abort", cleanup));
			signal = getAttachOptions(optionsOrUseCapture);
			listeners.push({
				type,
				listener,
				optionsOrUseCapture,
				attachedListener,
				cleanup
			});
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, addEventListenerToChild, type, attachedListener, signal);
		}
		this._eventListeners = listeners;
	};
	function addEventListenerToChild(child, type, listener, optionsOrUseCapture) {
		getInstanceFromHostFiber(child).addEventListener(type, listener, optionsOrUseCapture);
		return !1;
	}
	FragmentInstance.prototype.removeEventListener = function(type, listener, optionsOrUseCapture) {
		var listeners = this._eventListeners;
		if (null !== listeners && (listener = indexOfEventListener(listeners, type, listener, optionsOrUseCapture), -1 !== listener)) {
			var _listeners$index = listeners[listener];
			optionsOrUseCapture = _listeners$index.attachedListener;
			var cleanup = _listeners$index.cleanup;
			_listeners$index = getAttachOptions(_listeners$index.optionsOrUseCapture);
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, removeEventListenerFromChild, type, optionsOrUseCapture, _listeners$index);
			listeners.splice(listener, 1);
			null !== cleanup && cleanup();
		}
	};
	function removeEventListenerFromChild(child, type, listener, optionsOrUseCapture) {
		getInstanceFromHostFiber(child).removeEventListener(type, listener, optionsOrUseCapture);
		return !1;
	}
	function getAttachOptions(opts) {
		return null != opts && "boolean" !== typeof opts && (!0 === opts.once || opts.signal instanceof AbortSignal) ? {
			capture: opts.capture,
			passive: opts.passive
		} : opts;
	}
	function normalizeListenerOptions(opts) {
		return null == opts ? "c=0" : "boolean" === typeof opts ? "c=" + (opts ? "1" : "0") : "c=" + (opts.capture ? "1" : "0");
	}
	function indexOfEventListener(eventListeners, type, listener, optionsOrUseCapture) {
		if (0 === eventListeners.length) return -1;
		optionsOrUseCapture = normalizeListenerOptions(optionsOrUseCapture);
		for (var i = 0; i < eventListeners.length; i++) {
			var item = eventListeners[i];
			if (item.type === type && item.listener === listener && normalizeListenerOptions(item.optionsOrUseCapture) === optionsOrUseCapture) return i;
		}
		return -1;
	}
	FragmentInstance.prototype.dispatchEvent = function(event) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		if (null === parentHostFiber) return !0;
		parentHostFiber = getInstanceFromHostFiber(parentHostFiber);
		var eventListeners = this._eventListeners;
		if (null !== eventListeners && 0 < eventListeners.length || !event.bubbles) {
			var temp = 9 === parentHostFiber.nodeType ? parentHostFiber.createComment("") : document.createTextNode("");
			if (eventListeners) for (var i = 0; i < eventListeners.length; i++) {
				var _eventListeners$i = eventListeners[i];
				temp.addEventListener(_eventListeners$i.type, _eventListeners$i.attachedListener, getAttachOptions(_eventListeners$i.optionsOrUseCapture));
			}
			parentHostFiber.appendChild(temp);
			event = temp.dispatchEvent(event);
			if (eventListeners) for (i = 0; i < eventListeners.length; i++) _eventListeners$i = eventListeners[i], temp.removeEventListener(_eventListeners$i.type, _eventListeners$i.attachedListener, getAttachOptions(_eventListeners$i.optionsOrUseCapture));
			parentHostFiber.removeChild(temp);
			return event;
		}
		return parentHostFiber.dispatchEvent(event);
	};
	FragmentInstance.prototype.focus = function(focusOptions) {
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !0, setFocusOnFiberIfFocusable, focusOptions, void 0, void 0);
	};
	function setFocusOnFiberIfFocusable(fiber, focusOptions) {
		if (6 === fiber.tag) return !1;
		fiber = getInstanceFromHostFiber(fiber);
		return setFocusIfFocusable(fiber, focusOptions);
	}
	FragmentInstance.prototype.focusLast = function(focusOptions) {
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !0, collectChildren, children, void 0, void 0);
		for (var i = children.length - 1; 0 <= i && !setFocusOnFiberIfFocusable(children[i], focusOptions); i--);
	};
	function collectChildren(child, collection) {
		collection.push(child);
		return !1;
	}
	FragmentInstance.prototype.blur = function() {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		null !== parentHostFiber && (parentHostFiber = getInstanceFromHostFiber(parentHostFiber), parentHostFiber = getOwnerDocumentFromRootContainer(parentHostFiber).activeElement, null !== parentHostFiber && traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, blurActiveElementWithinFragment, parentHostFiber, void 0, void 0));
	};
	function blurActiveElementWithinFragment(child, activeElement) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		return child === activeElement || child.contains(activeElement) ? (activeElement.blur(), !0) : !1;
	}
	FragmentInstance.prototype.observeUsing = function(observer) {
		null === this._observers && (this._observers = /* @__PURE__ */ new Set());
		this._observers.add(observer);
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, observeChild, observer, void 0, void 0);
	};
	function observeChild(child, observer) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		observer.observe(child);
		return !1;
	}
	FragmentInstance.prototype.unobserveUsing = function(observer) {
		var observers = this._observers;
		if (null !== observers && observers.has(observer)) {
			observers.delete(observer);
			traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, unobserveChild, observer, void 0, void 0);
			for (var i = observers = 0; i < pendingIntersectionUnobserves.length; i++) {
				var pending = pendingIntersectionUnobserves[i];
				pending.fragmentInstance === this && pending.observer === observer ? observer.unobserve(pending.instance) : pendingIntersectionUnobserves[observers++] = pending;
			}
			pendingIntersectionUnobserves.length = observers;
		}
	};
	function unobserveChild(child, observer) {
		if (6 === child.tag) return !1;
		child = getInstanceFromHostFiber(child);
		observer.unobserve(child);
		return !1;
	}
	var pendingIntersectionUnobserves = [], intersectionUnobserveScheduled = !1;
	function schedulePendingIntersectionUnobserve(fragmentInstance, observer, instance) {
		pendingIntersectionUnobserves.push({
			fragmentInstance,
			observer,
			instance
		});
		intersectionUnobserveScheduled || (intersectionUnobserveScheduled = !0, requestPostPaintCallback(function() {
			intersectionUnobserveScheduled = !1;
			var pending = pendingIntersectionUnobserves;
			pendingIntersectionUnobserves = [];
			for (var i = 0; i < pending.length; i++) {
				var item = pending[i];
				item.observer.unobserve(item.instance);
			}
		}));
	}
	FragmentInstance.prototype.getClientRects = function() {
		var rects = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectClientRects, rects, void 0, void 0);
		return rects;
	};
	function collectClientRects(child, rects) {
		if (6 === child.tag) {
			child = child.stateNode;
			var range = child.ownerDocument.createRange();
			range.selectNodeContents(child);
			rects.push.apply(rects, range.getClientRects());
		} else child = getInstanceFromHostFiber(child), rects.push.apply(rects, child.getClientRects());
		return !1;
	}
	FragmentInstance.prototype.getRootNode = function(getRootNodeOptions) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		return null === parentHostFiber ? this : getInstanceFromHostFiber(parentHostFiber).getRootNode(getRootNodeOptions);
	};
	FragmentInstance.prototype.compareDocumentPosition = function(otherNode) {
		var parentHostFiber = getFragmentParentInstanceOrContainerFiber(this._fragmentFiber);
		if (null === parentHostFiber) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectChildren, children, void 0, void 0);
		var parentHostInstance = getInstanceFromHostFiber(parentHostFiber);
		if (0 === children.length) {
			children = parentHostInstance;
			if (fiberIsPortaledIntoHost(this._fragmentFiber)) {
				a: {
					for (parentHostFiber = this._fragmentFiber.return; null !== parentHostFiber;) {
						if (4 === parentHostFiber.tag) {
							parentHostFiber = parentHostFiber.stateNode.containerInfo;
							break a;
						}
						if (3 === parentHostFiber.tag || 5 === parentHostFiber.tag || 27 === parentHostFiber.tag) break;
						parentHostFiber = parentHostFiber.return;
					}
					parentHostFiber = null;
				}
				null != parentHostFiber && (children = parentHostFiber);
			}
			parentHostFiber = this._fragmentFiber;
			var result = parentHostInstance = children.compareDocumentPosition(otherNode);
			children === otherNode ? result = Node.DOCUMENT_POSITION_CONTAINS : parentHostInstance & Node.DOCUMENT_POSITION_CONTAINED_BY && (children = getFragmentInstanceOrTextInstanceSiblings(parentHostFiber)[1], null === children ? result = Node.DOCUMENT_POSITION_PRECEDING : (otherNode = getInstanceFromHostFiber(children).compareDocumentPosition(otherNode), result = 0 === otherNode || otherNode & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING));
			return result |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		parentHostFiber = getInstanceFromHostFiber(children[0]);
		result = getInstanceFromHostFiber(children[children.length - 1]);
		var parentHostInstanceFromDOM = fiberIsPortaledIntoHost(this._fragmentFiber) ? parentHostFiber.parentElement : parentHostInstance;
		if (null == parentHostInstanceFromDOM) return Node.DOCUMENT_POSITION_DISCONNECTED;
		parentHostInstance = parentHostInstanceFromDOM.compareDocumentPosition(parentHostFiber) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		parentHostInstanceFromDOM = parentHostInstanceFromDOM.compareDocumentPosition(result) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var firstResult = parentHostFiber.compareDocumentPosition(otherNode), lastResult = result.compareDocumentPosition(otherNode), otherNodeIsWithinFirstOrLastChild = firstResult & Node.DOCUMENT_POSITION_CONTAINED_BY || lastResult & Node.DOCUMENT_POSITION_CONTAINED_BY;
		lastResult = parentHostInstance && parentHostInstanceFromDOM && firstResult & Node.DOCUMENT_POSITION_FOLLOWING && lastResult & Node.DOCUMENT_POSITION_PRECEDING;
		parentHostFiber = parentHostInstance && parentHostFiber === otherNode || parentHostInstanceFromDOM && result === otherNode || otherNodeIsWithinFirstOrLastChild || lastResult ? Node.DOCUMENT_POSITION_CONTAINED_BY : !parentHostInstance && parentHostFiber === otherNode || !parentHostInstanceFromDOM && result === otherNode ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : firstResult;
		return parentHostFiber & Node.DOCUMENT_POSITION_DISCONNECTED || parentHostFiber & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || validateDocumentPositionWithFiberTree(parentHostFiber, this._fragmentFiber, children[0], children[children.length - 1], otherNode) ? parentHostFiber : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function validateDocumentPositionWithFiberTree(documentPosition, fragmentFiber, precedingBoundaryFiber, followingBoundaryFiber, otherNode) {
		var otherFiber = getClosestInstanceFromNode(otherNode);
		if (documentPosition & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (precedingBoundaryFiber = !!otherFiber) a: {
				for (; null !== otherFiber;) {
					if (7 === otherFiber.tag && (otherFiber === fragmentFiber || otherFiber.alternate === fragmentFiber)) {
						precedingBoundaryFiber = !0;
						break a;
					}
					otherFiber = otherFiber.return;
				}
				precedingBoundaryFiber = !1;
			}
			return precedingBoundaryFiber;
		}
		if (documentPosition & Node.DOCUMENT_POSITION_CONTAINS) {
			if (null === otherFiber) return otherFiber = otherNode.ownerDocument, otherNode === otherFiber || otherNode === otherFiber.documentElement || otherNode === otherFiber.body;
			a: {
				otherFiber = fragmentFiber;
				for (fragmentFiber = getFragmentParentInstanceOrContainerFiber(fragmentFiber); null !== otherFiber;) {
					if (!(5 !== otherFiber.tag && 3 !== otherFiber.tag && 27 !== otherFiber.tag || otherFiber !== fragmentFiber && otherFiber.alternate !== fragmentFiber)) {
						otherFiber = !0;
						break a;
					}
					otherFiber = otherFiber.return;
				}
				otherFiber = !1;
			}
			return otherFiber;
		}
		return documentPosition & Node.DOCUMENT_POSITION_PRECEDING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === precedingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(precedingBoundaryFiber, otherFiber, getParentForFragmentAncestors), null === fragmentFiber ? fragmentFiber = !1 : (traverseVisibleInstancesAndTextInstances(fragmentFiber, !0, isFiberPrecedingCheck, otherFiber, precedingBoundaryFiber), otherFiber = searchTarget, searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? ((fragmentFiber = !!otherFiber) && !(fragmentFiber = otherFiber === followingBoundaryFiber) && (fragmentFiber = getLowestCommonAncestor(followingBoundaryFiber, otherFiber, getParentForFragmentAncestors), null === fragmentFiber ? fragmentFiber = !1 : (traverseVisibleInstancesAndTextInstances(fragmentFiber, !0, isFiberFollowingCheck, otherFiber, followingBoundaryFiber), otherFiber = searchTarget, searchBoundary = searchTarget = null, fragmentFiber = null !== otherFiber)), fragmentFiber) : !1;
	}
	function scrollTextNodeIntoView(textNode, resolvedAlignToTop) {
		var range = textNode.ownerDocument.createRange();
		range.selectNodeContents(textNode);
		textNode = range.getBoundingClientRect();
		window.scrollTo(window.scrollX + textNode.left, resolvedAlignToTop ? window.scrollY + textNode.top : window.scrollY + textNode.bottom - window.innerHeight);
	}
	FragmentInstance.prototype.scrollIntoView = function(alignToTop) {
		if ("object" === typeof alignToTop) throw Error(formatProdErrorMessage(566));
		var children = [];
		traverseVisibleInstancesAndTextInstances(this._fragmentFiber.child, !1, collectChildren, children, void 0, void 0);
		var resolvedAlignToTop = !1 !== alignToTop;
		if (0 === children.length) {
			var hostSiblings = getFragmentInstanceOrTextInstanceSiblings(this._fragmentFiber);
			hostSiblings = resolvedAlignToTop ? hostSiblings[1] || hostSiblings[0] || getFragmentParentInstanceOrContainerFiber(this._fragmentFiber) : hostSiblings[0] || hostSiblings[1];
			if (null === hostSiblings) return;
			if (6 === hostSiblings.tag) {
				alignToTop = getInstanceFromHostFiber(hostSiblings);
				scrollTextNodeIntoView(alignToTop, resolvedAlignToTop);
				return;
			}
			hostSiblings = getInstanceFromHostFiber(hostSiblings);
			if (9 !== hostSiblings.nodeType) {
				if (11 === hostSiblings.nodeType) {
					resolvedAlignToTop = "host" in hostSiblings ? hostSiblings.host : null;
					null !== resolvedAlignToTop && resolvedAlignToTop.scrollIntoView(alignToTop);
					return;
				}
				hostSiblings.scrollIntoView(alignToTop);
			}
		}
		for (hostSiblings = resolvedAlignToTop ? children.length - 1 : 0; hostSiblings !== (resolvedAlignToTop ? -1 : children.length);) {
			var child = children[hostSiblings];
			6 === child.tag ? (child = getInstanceFromHostFiber(child), scrollTextNodeIntoView(child, resolvedAlignToTop)) : getInstanceFromHostFiber(child).scrollIntoView(alignToTop);
			hostSiblings += resolvedAlignToTop ? -1 : 1;
		}
	};
	function addFragmentHandleToFiber(child, fragmentInstance) {
		child = getInstanceFromHostFiber(child);
		addFragmentHandleToInstance(child, fragmentInstance);
		return !1;
	}
	function addFragmentHandleToInstance(instance, fragmentInstance) {
		instance.reactFragments ??= /* @__PURE__ */ new Set();
		instance.reactFragments.add(fragmentInstance);
	}
	function commitNewChildToFragmentInstance(childInstance, fragmentInstance) {
		var eventListeners = fragmentInstance._eventListeners;
		if (null !== eventListeners) for (var i$jscomp$0 = 0; i$jscomp$0 < eventListeners.length; i$jscomp$0++) {
			var _eventListeners$i3 = eventListeners[i$jscomp$0];
			childInstance.addEventListener(_eventListeners$i3.type, _eventListeners$i3.attachedListener, getAttachOptions(_eventListeners$i3.optionsOrUseCapture));
		}
		3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
			for (var writeIdx = 0, i = 0; i < pendingIntersectionUnobserves.length; i++) {
				var pending = pendingIntersectionUnobserves[i];
				if (pending.fragmentInstance !== fragmentInstance || pending.observer !== observer || pending.instance !== childInstance) pendingIntersectionUnobserves[writeIdx++] = pending;
			}
			pendingIntersectionUnobserves.length = writeIdx;
			observer.observe(childInstance);
		}), addFragmentHandleToInstance(childInstance, fragmentInstance));
	}
	function deleteChildFromFragmentInstance(childInstance, fragmentInstance) {
		var eventListeners = fragmentInstance._eventListeners;
		if (null !== eventListeners) for (var i = 0; i < eventListeners.length; i++) {
			var _eventListeners$i4 = eventListeners[i];
			childInstance.removeEventListener(_eventListeners$i4.type, _eventListeners$i4.attachedListener, getAttachOptions(_eventListeners$i4.optionsOrUseCapture));
		}
		3 !== childInstance.nodeType && (eventListeners = fragmentInstance._observers, null !== eventListeners && eventListeners.forEach(function(observer) {
			"string" === typeof observer.rootMargin ? schedulePendingIntersectionUnobserve(fragmentInstance, observer, childInstance) : observer.unobserve(childInstance);
		}), null != childInstance.reactFragments && childInstance.reactFragments.delete(fragmentInstance));
	}
	function clearContainerSparingly(container) {
		var nextNode = container.firstChild;
		nextNode && 10 === nextNode.nodeType && (nextNode = nextNode.nextSibling);
		for (; nextNode;) {
			var node = nextNode;
			nextNode = nextNode.nextSibling;
			switch (node.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					clearContainerSparingly(node);
					detachDeletedInstance(node);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if ("stylesheet" === node.rel.toLowerCase()) continue;
			}
			container.removeChild(node);
		}
	}
	function canHydrateInstance(instance, type, props, inRootOrSingleton) {
		for (; 1 === instance.nodeType;) {
			var anyProps = props;
			if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
				if (!inRootOrSingleton && ("INPUT" !== instance.nodeName || "hidden" !== instance.type)) break;
			} else if (!inRootOrSingleton) if ("input" === type && "hidden" === instance.type) {
				var name = null == anyProps.name ? null : "" + anyProps.name;
				if ("hidden" === anyProps.type && instance.getAttribute("name") === name) return instance;
			} else return instance;
			else if (!instance[internalHoistableMarker]) switch (type) {
				case "meta":
					if (!instance.hasAttribute("itemprop")) break;
					return instance;
				case "link":
					name = instance.getAttribute("rel");
					if ("stylesheet" === name && instance.hasAttribute("data-precedence")) break;
					else if (name !== anyProps.rel || instance.getAttribute("href") !== (null == anyProps.href || "" === anyProps.href ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (null == anyProps.title ? null : anyProps.title)) break;
					return instance;
				case "style":
					if (instance.hasAttribute("data-precedence")) break;
					return instance;
				case "script":
					name = instance.getAttribute("src");
					if ((name !== (null == anyProps.src ? null : anyProps.src) || instance.getAttribute("type") !== (null == anyProps.type ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (null == anyProps.crossOrigin ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop")) break;
					return instance;
				default: return instance;
			}
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) break;
		}
		return null;
	}
	function canHydrateTextInstance(instance, text, inRootOrSingleton) {
		if ("" === text) return null;
		for (; 3 !== instance.nodeType;) {
			if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton) return null;
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) return null;
		}
		return instance;
	}
	function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
		for (; 8 !== instance.nodeType;) {
			if ((1 !== instance.nodeType || "INPUT" !== instance.nodeName || "hidden" !== instance.type) && !inRootOrSingleton) return null;
			instance = getNextHydratable(instance.nextSibling);
			if (null === instance) return null;
		}
		return instance;
	}
	function isSuspenseInstancePending(instance) {
		return "$?" === instance.data || "$~" === instance.data;
	}
	function isSuspenseInstanceFallback(instance) {
		return "$!" === instance.data || "$?" === instance.data && "loading" !== instance.ownerDocument.readyState;
	}
	function registerSuspenseInstanceRetry(instance, callback) {
		var ownerDocument = instance.ownerDocument;
		if ("$~" === instance.data) instance._reactRetry = callback;
		else if ("$?" !== instance.data || "loading" !== ownerDocument.readyState) callback();
		else {
			var listener = function() {
				callback();
				ownerDocument.removeEventListener("DOMContentLoaded", listener);
			};
			ownerDocument.addEventListener("DOMContentLoaded", listener);
			instance._reactRetry = listener;
		}
	}
	function getNextHydratable(node) {
		for (; null != node; node = node.nextSibling) {
			var nodeType = node.nodeType;
			if (1 === nodeType || 3 === nodeType) break;
			if (8 === nodeType) {
				nodeType = node.data;
				if ("$" === nodeType || "$!" === nodeType || "$?" === nodeType || "$~" === nodeType || "&" === nodeType || "F!" === nodeType || "F" === nodeType) break;
				if ("/$" === nodeType || "/&" === nodeType) return null;
			}
		}
		return node;
	}
	var previousHydratableOnEnteringScopedSingleton = null;
	function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
		hydrationInstance = hydrationInstance.nextSibling;
		for (var depth = 0; hydrationInstance;) {
			if (8 === hydrationInstance.nodeType) {
				var data = hydrationInstance.data;
				if ("/$" === data || "/&" === data) {
					if (0 === depth) return getNextHydratable(hydrationInstance.nextSibling);
					depth--;
				} else "$" !== data && "$!" !== data && "$?" !== data && "$~" !== data && "&" !== data || depth++;
			}
			hydrationInstance = hydrationInstance.nextSibling;
		}
		return null;
	}
	function getParentHydrationBoundary(targetInstance) {
		targetInstance = targetInstance.previousSibling;
		for (var depth = 0; targetInstance;) {
			if (8 === targetInstance.nodeType) {
				var data = targetInstance.data;
				if ("$" === data || "$!" === data || "$?" === data || "$~" === data || "&" === data) {
					if (0 === depth) return targetInstance;
					depth--;
				} else "/$" !== data && "/&" !== data || depth++;
			}
			targetInstance = targetInstance.previousSibling;
		}
		return null;
	}
	function setFocusIfFocusable(node, focusOptions) {
		function handleFocus() {
			didFocus = !0;
		}
		if (node.ownerDocument.activeElement === node) return !0;
		var didFocus = !1;
		try {
			node.ownerDocument.addEventListener("focus", handleFocus, !0), (node.focus || HTMLElement.prototype.focus).call(node, focusOptions);
		} finally {
			node.ownerDocument.removeEventListener("focus", handleFocus, !0);
		}
		return didFocus;
	}
	function requestPostPaintCallback(callback) {
		localRequestAnimationFrame(function() {
			localRequestAnimationFrame(function(time) {
				return callback(time);
			});
		});
	}
	function resolveSingletonInstance(type, props, rootContainerInstance) {
		props = getOwnerDocumentFromRootContainer(rootContainerInstance);
		switch (type) {
			case "html":
				type = props.documentElement;
				if (!type) throw Error(formatProdErrorMessage(452));
				return type;
			case "head":
				type = props.head;
				if (!type) throw Error(formatProdErrorMessage(453));
				return type;
			case "body":
				type = props.body;
				if (!type) throw Error(formatProdErrorMessage(454));
				return type;
			default: throw Error(formatProdErrorMessage(451));
		}
	}
	function releaseSingletonInstance(instance, type, props) {
		for (var propKey in props) {
			var propValue = props[propKey];
			props.hasOwnProperty(propKey) && null != propValue && setProp(instance, type, propKey, null, emptyProps, propValue);
		}
		null != props.dangerouslySetInnerHTML && (instance.textContent = "");
		instance.onclick === noop$1 && (instance.onclick = null);
		detachDeletedInstance(instance);
	}
	function clearSingletonPreambleContribution(instance) {
		for (var attributes = instance.attributes; attributes.length;) instance.removeAttributeNode(attributes[0]);
		detachDeletedInstance(instance);
	}
	var preloadPropsMap = /* @__PURE__ */ new Map(), preconnectsSet = /* @__PURE__ */ new Set();
	function getHoistableRoot(container) {
		if ("function" === typeof container.getRootNode) {
			var rootNode = container.getRootNode();
			if (9 === rootNode.nodeType || 11 === rootNode.nodeType) return rootNode;
		}
		return 9 === container.nodeType ? container : container.ownerDocument;
	}
	var previousDispatcher = ReactDOMSharedInternals.d;
	ReactDOMSharedInternals.d = {
		f: flushSyncWork,
		r: requestFormReset,
		D: prefetchDNS,
		C: preconnect,
		L: preload,
		m: preloadModule,
		X: preinitScript,
		S: preinitStyle,
		M: preinitModuleScript
	};
	function flushSyncWork() {
		var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
		return previousWasRendering || wasRendering;
	}
	function requestFormReset(form) {
		var formInst = getInstanceFromNode(form);
		null !== formInst && 5 === formInst.tag && "form" === formInst.type ? requestFormReset$1(formInst) : previousDispatcher.r(form);
	}
	var globalDocument = "undefined" === typeof document ? null : document;
	function preconnectAs(rel, href, crossOrigin) {
		var ownerDocument = globalDocument;
		if (ownerDocument && "string" === typeof href && href) {
			var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
			limitedEscapedHref = "link[rel=\"" + rel + "\"][href=\"" + limitedEscapedHref + "\"]";
			"string" === typeof crossOrigin && (limitedEscapedHref += "[crossorigin=\"" + crossOrigin + "\"]");
			preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = {
				rel,
				crossOrigin,
				href
			}, null === ownerDocument.querySelector(limitedEscapedHref) && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
		}
	}
	function prefetchDNS(href) {
		previousDispatcher.D(href);
		preconnectAs("dns-prefetch", href, null);
	}
	function preconnect(href, crossOrigin) {
		previousDispatcher.C(href, crossOrigin);
		preconnectAs("preconnect", href, crossOrigin);
	}
	function preload(href, as, options) {
		previousDispatcher.L(href, as, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href && as) {
			var preloadSelector = "link[rel=\"preload\"][as=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(as) + "\"]";
			"image" === as ? options && options.imageSrcSet ? (preloadSelector += "[imagesrcset=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSrcSet) + "\"]", "string" === typeof options.imageSizes && (preloadSelector += "[imagesizes=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSizes) + "\"]")) : preloadSelector += "[href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]" : preloadSelector += "[href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]";
			var key = preloadSelector;
			switch (as) {
				case "style":
					key = getStyleKey(href);
					break;
				case "script": key = getScriptKey(href);
			}
			if (!(preloadPropsMap.has(key) || (href = assign({
				rel: "preload",
				href: "image" === as && options && options.imageSrcSet ? void 0 : href,
				as
			}, options), preloadPropsMap.set(key, href), null !== ownerDocument.querySelector(preloadSelector) || "style" === as && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || "script" === as && ownerDocument.querySelector(getScriptSelectorFromKey(key))))) {
				var instance = ownerDocument.createElement("link");
				setInitialProperties(instance, "link", href);
				"style" === as && (instance[internalLoadPendingKey] = !0, instance.onload = instance.onerror = function() {
					clearPendingLoadOnNode(instance);
				});
				markNodeAsHoistable(instance);
				ownerDocument.head.appendChild(instance);
			}
		}
	}
	function preloadModule(href, options) {
		previousDispatcher.m(href, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href) {
			var as = options && "string" === typeof options.as ? options.as : "script", preloadSelector = "link[rel=\"modulepreload\"][as=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(as) + "\"][href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"]", key = preloadSelector;
			switch (as) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": key = getScriptKey(href);
			}
			if (!preloadPropsMap.has(key) && (href = assign({
				rel: "modulepreload",
				href
			}, options), preloadPropsMap.set(key, href), null === ownerDocument.querySelector(preloadSelector))) {
				switch (as) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (ownerDocument.querySelector(getScriptSelectorFromKey(key))) return;
				}
				as = ownerDocument.createElement("link");
				setInitialProperties(as, "link", href);
				markNodeAsHoistable(as);
				ownerDocument.head.appendChild(as);
			}
		}
	}
	function preinitStyle(href, precedence, options) {
		previousDispatcher.S(href, precedence, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && href) {
			var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
			precedence = precedence || "default";
			var resource = styles.get(key);
			if (!resource) {
				var state = {
					loading: 0,
					preload: null
				};
				if (resource = ownerDocument.querySelector(getStylesheetSelectorFromKey(key))) state.loading = 5;
				else {
					href = assign({
						rel: "stylesheet",
						href,
						"data-precedence": precedence
					}, options);
					(options = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options);
					var link = resource = ownerDocument.createElement("link");
					markNodeAsHoistable(link);
					setInitialProperties(link, "link", href);
					link._p = new Promise(function(resolve, reject) {
						link.onload = resolve;
						link.onerror = reject;
					});
					link.addEventListener("load", function() {
						state.loading |= 1;
					});
					link.addEventListener("error", function() {
						state.loading |= 2;
					});
					state.loading |= 4;
					insertStylesheet(resource, precedence, ownerDocument);
				}
				resource = {
					type: "stylesheet",
					instance: resource,
					count: 1,
					state
				};
				styles.set(key, resource);
			}
		}
	}
	function preinitScript(src, options) {
		previousDispatcher.X(src, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && src) {
			var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
			resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({
				src,
				async: !0
			}, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
				type: "script",
				instance: resource,
				count: 1,
				state: null
			}, scripts.set(key, resource));
		}
	}
	function preinitModuleScript(src, options) {
		previousDispatcher.M(src, options);
		var ownerDocument = globalDocument;
		if (ownerDocument && src) {
			var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
			resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({
				src,
				async: !0,
				type: "module"
			}, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
				type: "script",
				instance: resource,
				count: 1,
				state: null
			}, scripts.set(key, resource));
		}
	}
	function getResource(type, currentProps, pendingProps, currentResource) {
		var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
		if (!JSCompiler_inline_result) throw Error(formatProdErrorMessage(446));
		switch (type) {
			case "meta":
			case "title": return null;
			case "style": return "string" === typeof pendingProps.precedence && "string" === typeof pendingProps.href ? (pendingProps = getStyleKey(pendingProps.href), currentProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, currentProps.set(pendingProps, currentResource)), currentResource) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if ("stylesheet" === pendingProps.rel && "string" === typeof pendingProps.href && "string" === typeof pendingProps.precedence) {
					type = getStyleKey(pendingProps.href);
					var styles$268 = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, resource$269 = styles$268.get(type);
					resource$269 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$269 = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, styles$268.set(type, resource$269), (styles$268 = JSCompiler_inline_result.querySelector(getStylesheetSelectorFromKey(type))) ? styles$268._p || (resource$269.instance = styles$268, resource$269.state.loading = 5) : (styles$268 = preloadPropsMap.get(type), styles$268 || (styles$268 = {
						rel: "preload",
						as: "style",
						href: pendingProps.href,
						crossOrigin: pendingProps.crossOrigin,
						integrity: pendingProps.integrity,
						media: pendingProps.media,
						hrefLang: pendingProps.hrefLang,
						referrerPolicy: pendingProps.referrerPolicy
					}, preloadPropsMap.set(type, styles$268)), preloadStylesheet(JSCompiler_inline_result, type, styles$268, resource$269.state)));
					if (currentProps && null === currentResource) throw Error(formatProdErrorMessage(528, ""));
					return resource$269;
				}
				if (currentProps && null !== currentResource) throw Error(formatProdErrorMessage(529, ""));
				return null;
			case "script": return currentProps = pendingProps.async, pendingProps = pendingProps.src, "string" === typeof pendingProps && currentProps && "function" !== typeof currentProps && "symbol" !== typeof currentProps ? (pendingProps = getScriptKey(pendingProps), currentProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableScripts, currentResource = currentProps.get(pendingProps), currentResource || (currentResource = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, currentProps.set(pendingProps, currentResource)), currentResource) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(formatProdErrorMessage(444, type));
		}
	}
	function getStyleKey(href) {
		return "href=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(href) + "\"";
	}
	function getStylesheetSelectorFromKey(key) {
		return "link[rel=\"stylesheet\"][" + key + "]";
	}
	function stylesheetPropsFromRawProps(rawProps) {
		return assign({}, rawProps, {
			"data-precedence": rawProps.precedence,
			precedence: null
		});
	}
	function preloadStylesheet(ownerDocument, key, preloadProps, state) {
		if (key = ownerDocument.querySelector("link[rel=\"preload\"][as=\"style\"][" + key + "]")) {
			if (!0 !== key[internalLoadPendingKey]) {
				state.loading = 1;
				return;
			}
		} else key = ownerDocument.createElement("link"), key[internalLoadPendingKey] = !0, key.onload = key.onerror = clearPendingLoadOnNode.bind(null, key), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key);
		state.preload = key;
		key.addEventListener("load", function() {
			return state.loading |= 1;
		});
		key.addEventListener("error", function() {
			return state.loading |= 2;
		});
	}
	function getScriptKey(src) {
		return "[src=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(src) + "\"]";
	}
	function getScriptSelectorFromKey(key) {
		return "script[async]" + key;
	}
	function acquireResource(hoistableRoot, resource, props) {
		resource.count++;
		if (null === resource.instance) switch (resource.type) {
			case "style":
				var instance = hoistableRoot.querySelector("style[data-href~=\"" + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + "\"]");
				if (instance) return resource.instance = instance, markNodeAsHoistable(instance), instance;
				var styleProps = assign({}, props, {
					"data-href": props.href,
					"data-precedence": props.precedence,
					href: null,
					precedence: null
				});
				instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement("style");
				markNodeAsHoistable(instance);
				setInitialProperties(instance, "style", styleProps);
				insertStylesheet(instance, props.precedence, hoistableRoot);
				return resource.instance = instance;
			case "stylesheet":
				styleProps = getStyleKey(props.href);
				var instance$274 = hoistableRoot.querySelector(getStylesheetSelectorFromKey(styleProps));
				if (instance$274) return resource.state.loading |= 4, resource.instance = instance$274, markNodeAsHoistable(instance$274), instance$274;
				instance = stylesheetPropsFromRawProps(props);
				(styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps);
				instance$274 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link");
				markNodeAsHoistable(instance$274);
				var linkInstance = instance$274;
				linkInstance._p = new Promise(function(resolve, reject) {
					linkInstance.onload = resolve;
					linkInstance.onerror = reject;
				});
				setInitialProperties(instance$274, "link", instance);
				resource.state.loading |= 4;
				insertStylesheet(instance$274, props.precedence, hoistableRoot);
				return resource.instance = instance$274;
			case "script":
				instance$274 = getScriptKey(props.src);
				if (styleProps = hoistableRoot.querySelector(getScriptSelectorFromKey(instance$274))) return resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps;
				instance = props;
				if (styleProps = preloadPropsMap.get(instance$274)) instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps);
				hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
				styleProps = hoistableRoot.createElement("script");
				markNodeAsHoistable(styleProps);
				setInitialProperties(styleProps, "link", instance);
				hoistableRoot.head.appendChild(styleProps);
				return resource.instance = styleProps;
			case "void": return null;
			default: throw Error(formatProdErrorMessage(443, resource.type));
		}
		else "stylesheet" === resource.type && 0 === (resource.state.loading & 4) && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
		return resource.instance;
	}
	function insertStylesheet(instance, precedence, root) {
		for (var nodes = root.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			if (node.dataset.precedence === precedence) prior = node;
			else if (prior !== last) break;
		}
		prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = 9 === root.nodeType ? root.head : root, precedence.insertBefore(instance, precedence.firstChild));
	}
	function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
		stylesheetProps.crossOrigin ??= preloadProps.crossOrigin;
		stylesheetProps.referrerPolicy ??= preloadProps.referrerPolicy;
		stylesheetProps.title ??= preloadProps.title;
	}
	function adoptPreloadPropsForScript(scriptProps, preloadProps) {
		scriptProps.crossOrigin ??= preloadProps.crossOrigin;
		scriptProps.referrerPolicy ??= preloadProps.referrerPolicy;
		scriptProps.integrity ??= preloadProps.integrity;
	}
	var tagCaches = null;
	function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
		if (null === tagCaches) {
			var cache = /* @__PURE__ */ new Map();
			var caches = tagCaches = /* @__PURE__ */ new Map();
			caches.set(ownerDocument, cache);
		} else caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
		if (cache.has(type)) return cache;
		cache.set(type, null);
		ownerDocument = ownerDocument.getElementsByTagName(type);
		for (caches = 0; caches < ownerDocument.length; caches++) {
			var node = ownerDocument[caches];
			if (!(node[internalHoistableMarker] || node[internalInstanceKey] || "link" === type && "stylesheet" === node.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== node.namespaceURI) {
				var nodeKey = node.getAttribute(keyAttribute) || "";
				nodeKey = type + nodeKey;
				var existing = cache.get(nodeKey);
				existing ? existing.push(node) : cache.set(nodeKey, [node]);
			}
		}
		return cache;
	}
	function mountHoistable(hoistableRoot, type, instance) {
		hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
		hoistableRoot.head.insertBefore(instance, "title" === type ? hoistableRoot.querySelector("head > title") : null);
	}
	function isHostHoistableType(type, props, hostContext) {
		if (1 === hostContext || null != props.itemProp) return !1;
		switch (type) {
			case "meta":
			case "title": return !0;
			case "style":
				if ("string" !== typeof props.precedence || "string" !== typeof props.href || "" === props.href) break;
				return !0;
			case "link":
				if ("string" !== typeof props.rel || "string" !== typeof props.href || "" === props.href || props.onLoad || props.onError) break;
				switch (props.rel) {
					case "stylesheet": return type = props.disabled, "string" === typeof props.precedence && null == type;
					default: return !0;
				}
			case "script": if (props.async && "function" !== typeof props.async && "symbol" !== typeof props.async && !props.onLoad && !props.onError && props.src && "string" === typeof props.src) return !0;
		}
		return !1;
	}
	function maySuspendCommit(type, props) {
		return "img" === type && null != props.src && "" !== props.src && null == props.onLoad && "lazy" !== props.loading;
	}
	function preloadResource(resource) {
		return "stylesheet" === resource.type && 0 === (resource.state.loading & 3) ? !1 : !0;
	}
	function estimateImageBytes(instance) {
		return (instance.width || 100) * (instance.height || 100) * ("number" === typeof devicePixelRatio ? devicePixelRatio : 1) * .25;
	}
	function suspendInstance(state, instance) {
		"function" === typeof instance.decode && (state.imgCount++, instance.complete || (state.imgBytes += estimateImageBytes(instance), state.suspenseyImages.push(instance)), state = onUnsuspendImg.bind(state), instance.decode().then(state, state));
	}
	function suspendResource(state, hoistableRoot, resource, props) {
		if ("stylesheet" === resource.type && ("string" !== typeof props.media || !1 !== matchMedia(props.media).matches) && 0 === (resource.state.loading & 4)) {
			if (null === resource.instance) {
				var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(getStylesheetSelectorFromKey(key));
				if (instance) {
					hoistableRoot = instance._p;
					null !== hoistableRoot && "object" === typeof hoistableRoot && "function" === typeof hoistableRoot.then && (state.count++, state = onUnsuspend.bind(state), hoistableRoot.then(state, state));
					resource.state.loading |= 4;
					resource.instance = instance;
					markNodeAsHoistable(instance);
					return;
				}
				instance = hoistableRoot.ownerDocument || hoistableRoot;
				props = stylesheetPropsFromRawProps(props);
				(key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key);
				instance = instance.createElement("link");
				markNodeAsHoistable(instance);
				var linkInstance = instance;
				linkInstance._p = new Promise(function(resolve, reject) {
					linkInstance.onload = resolve;
					linkInstance.onerror = reject;
				});
				setInitialProperties(instance, "link", props);
				resource.instance = instance;
			}
			null === state.stylesheets && (state.stylesheets = /* @__PURE__ */ new Map());
			state.stylesheets.set(resource, hoistableRoot);
			(hoistableRoot = resource.state.preload) && 0 === (resource.state.loading & 3) && (state.count++, resource = onUnsuspend.bind(state), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
		}
	}
	var estimatedBytesWithinLimit = 0;
	function waitForCommitToBeReady(state, timeoutOffset) {
		state.stylesheets && 0 === state.count && insertSuspendedStylesheets(state, state.stylesheets);
		return 0 < state.count || 0 < state.imgCount ? function(commit) {
			var stylesheetTimer = setTimeout(function() {
				state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets);
				if (state.unsuspend) {
					var unsuspend = state.unsuspend;
					state.unsuspend = null;
					unsuspend();
				}
			}, 6e4 + timeoutOffset);
			0 < state.imgBytes && 0 === estimatedBytesWithinLimit && (estimatedBytesWithinLimit = 62500 * estimateBandwidth());
			var imgTimer = setTimeout(function() {
				state.waitingForImages = !1;
				if (0 === state.count && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
					var unsuspend = state.unsuspend;
					state.unsuspend = null;
					unsuspend();
				}
			}, (state.imgBytes > estimatedBytesWithinLimit ? 50 : 800) + timeoutOffset);
			state.unsuspend = commit;
			return function() {
				state.unsuspend = null;
				clearTimeout(stylesheetTimer);
				clearTimeout(imgTimer);
			};
		} : null;
	}
	function checkIfFullyUnsuspended(state) {
		if (0 === state.count && (0 === state.imgCount || !state.waitingForImages)) {
			if (state.stylesheets) insertSuspendedStylesheets(state, state.stylesheets);
			else if (state.unsuspend) {
				var unsuspend = state.unsuspend;
				state.unsuspend = null;
				unsuspend();
			}
		}
	}
	function onUnsuspend() {
		this.count--;
		checkIfFullyUnsuspended(this);
	}
	function onUnsuspendImg() {
		this.imgCount--;
		checkIfFullyUnsuspended(this);
	}
	var precedencesByRoot = null;
	function insertSuspendedStylesheets(state, resources) {
		state.stylesheets = null;
		null !== state.unsuspend && (state.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
	}
	function insertStylesheetIntoRoot(root, resource) {
		if (!(resource.state.loading & 4)) {
			var precedences = precedencesByRoot.get(root);
			if (precedences) var last = precedences.get(null);
			else {
				precedences = /* @__PURE__ */ new Map();
				precedencesByRoot.set(root, precedences);
				for (var nodes = root.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < nodes.length; i++) {
					var node = nodes[i];
					if ("LINK" === node.nodeName || "not all" !== node.getAttribute("media")) precedences.set(node.dataset.precedence, node), last = node;
				}
				last && precedences.set(null, last);
			}
			nodes = resource.instance;
			node = nodes.getAttribute("data-precedence");
			i = precedences.get(node) || last;
			i === last && precedences.set(null, nodes);
			precedences.set(node, nodes);
			this.count++;
			last = onUnsuspend.bind(this);
			nodes.addEventListener("load", last);
			nodes.addEventListener("error", last);
			i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root = 9 === root.nodeType ? root.head : root, root.insertBefore(nodes, root.firstChild));
			resource.state.loading |= 4;
		}
	}
	var HostTransitionContext = {
		$$typeof: REACT_CONTEXT_TYPE,
		Provider: null,
		Consumer: null,
		_currentValue: sharedNotPendingObject,
		_currentValue2: sharedNotPendingObject,
		_threadCount: 0
	};
	function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
		this.tag = 1;
		this.containerInfo = containerInfo;
		this.pingCache = this.current = this.pendingChildren = null;
		this.timeoutHandle = -1;
		this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
		this.callbackPriority = 0;
		this.expirationTimes = createLaneMap(-1);
		this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
		this.entanglements = createLaneMap(0);
		this.hiddenUpdates = createLaneMap(null);
		this.identifierPrefix = identifierPrefix;
		this.onUncaughtError = onUncaughtError;
		this.onCaughtError = onCaughtError;
		this.onRecoverableError = onRecoverableError;
		this.pooledCache = null;
		this.pooledCacheLanes = 0;
		this.formState = formState;
		this.transitionTypes = null;
		this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator) {
		containerInfo = new FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState);
		tag = 1;
		!0 === isStrictMode && (tag |= 24);
		isStrictMode = createFiberImplClass(3, null, null, tag);
		containerInfo.current = isStrictMode;
		isStrictMode.stateNode = containerInfo;
		tag = createCache();
		tag.refCount++;
		containerInfo.pooledCache = tag;
		tag.refCount++;
		isStrictMode.memoizedState = {
			element: initialChildren,
			isDehydrated: hydrate,
			cache: tag
		};
		initializeUpdateQueue(isStrictMode);
		return containerInfo;
	}
	function getContextForSubtree(parentComponent) {
		if (!parentComponent) return emptyContextObject;
		parentComponent = emptyContextObject;
		return parentComponent;
	}
	function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
		parentComponent = getContextForSubtree(parentComponent);
		null === container.context ? container.context = parentComponent : container.pendingContext = parentComponent;
		container = createUpdate(lane);
		container.payload = { element };
		callback = void 0 === callback ? null : callback;
		null !== callback && (container.callback = callback);
		element = enqueueUpdate(rootFiber, container, lane);
		null !== element && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
	}
	function markRetryLaneImpl(fiber, retryLane) {
		fiber = fiber.memoizedState;
		if (null !== fiber && null !== fiber.dehydrated) {
			var a = fiber.retryLane;
			fiber.retryLane = 0 !== a && a < retryLane ? a : retryLane;
		}
	}
	function markRetryLaneIfNotHydrated(fiber, retryLane) {
		markRetryLaneImpl(fiber, retryLane);
		(fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
	}
	function attemptContinuousHydration(fiber) {
		if (13 === fiber.tag || 31 === fiber.tag) {
			var root = enqueueConcurrentRenderForLane(fiber, 67108864);
			null !== root && scheduleUpdateOnFiber(root, fiber, 67108864);
			markRetryLaneIfNotHydrated(fiber, 67108864);
		}
	}
	function attemptHydrationAtCurrentPriority(fiber) {
		if (13 === fiber.tag || 31 === fiber.tag) {
			var lane = requestUpdateLane();
			lane = getBumpedLaneForHydrationByLane(lane);
			var root = enqueueConcurrentRenderForLane(fiber, lane);
			null !== root && scheduleUpdateOnFiber(root, fiber, lane);
			markRetryLaneIfNotHydrated(fiber, lane);
		}
	}
	var _enabled = !0;
	function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
		var prevTransition = ReactSharedInternals.T;
		ReactSharedInternals.T = null;
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
		}
	}
	function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
		var prevTransition = ReactSharedInternals.T;
		ReactSharedInternals.T = null;
		var previousPriority = ReactDOMSharedInternals.p;
		try {
			ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
		} finally {
			ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
		}
	}
	function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		if (_enabled) {
			var blockedOn = findInstanceBlockingEvent(nativeEvent);
			if (null === blockedOn) dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer), clearIfContinuousEvent(domEventName, nativeEvent);
			else if (queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)) nativeEvent.stopPropagation();
			else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
				for (; null !== blockedOn;) {
					var fiber = getInstanceFromNode(blockedOn);
					if (null !== fiber) switch (fiber.tag) {
						case 3:
							fiber = fiber.stateNode;
							if (fiber.current.memoizedState.isDehydrated) {
								var lanes = getHighestPriorityLanes(fiber.pendingLanes);
								if (0 !== lanes) {
									var root = fiber;
									root.pendingLanes |= 2;
									for (root.entangledLanes |= 2; lanes;) {
										var lane = 1 << 31 - clz32(lanes);
										root.entanglements[1] |= lane;
										lanes &= ~lane;
									}
									ensureRootIsScheduled(fiber);
									0 === (executionContext & 6) && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0, !1));
								}
							}
							break;
						case 31:
						case 13: root = enqueueConcurrentRenderForLane(fiber, 2), null !== root && scheduleUpdateOnFiber(root, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
					}
					fiber = findInstanceBlockingEvent(nativeEvent);
					null === fiber && dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer);
					if (fiber === blockedOn) break;
					blockedOn = fiber;
				}
				null !== blockedOn && nativeEvent.stopPropagation();
			} else dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, null, targetContainer);
		}
	}
	function findInstanceBlockingEvent(nativeEvent) {
		nativeEvent = getEventTarget(nativeEvent);
		return findInstanceBlockingTarget(nativeEvent);
	}
	var return_targetInst = null;
	function findInstanceBlockingTarget(targetNode) {
		return_targetInst = null;
		targetNode = getClosestInstanceFromNode(targetNode);
		if (null !== targetNode) {
			var nearestMounted = getNearestMountedFiber(targetNode);
			if (null === nearestMounted) targetNode = null;
			else {
				var tag = nearestMounted.tag;
				if (13 === tag) {
					targetNode = getSuspenseInstanceFromFiber(nearestMounted);
					if (null !== targetNode) return targetNode;
					targetNode = null;
				} else if (31 === tag) {
					targetNode = getActivityInstanceFromFiber(nearestMounted);
					if (null !== targetNode) return targetNode;
					targetNode = null;
				} else if (3 === tag) {
					if (nearestMounted.stateNode.current.memoizedState.isDehydrated) return 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
					targetNode = null;
				} else nearestMounted !== targetNode && (targetNode = null);
			}
		}
		return_targetInst = targetNode;
		return null;
	}
	function getEventPriority(domEventName) {
		switch (domEventName) {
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
			case "fullscreenerror":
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
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (getCurrentPriorityLevel()) {
				case ImmediatePriority: return 2;
				case UserBlockingPriority: return 8;
				case NormalPriority$1:
				case LowPriority: return 32;
				case IdlePriority: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hasScheduledReplayAttempt = !1, queuedFocus = null, queuedDrag = null, queuedMouse = null, queuedPointers = /* @__PURE__ */ new Map(), queuedPointerCaptures = /* @__PURE__ */ new Map(), queuedExplicitHydrationTargets = [], discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function clearIfContinuousEvent(domEventName, nativeEvent) {
		switch (domEventName) {
			case "focusin":
			case "focusout":
				queuedFocus = null;
				break;
			case "dragenter":
			case "dragleave":
				queuedDrag = null;
				break;
			case "mouseover":
			case "mouseout":
				queuedMouse = null;
				break;
			case "pointerover":
			case "pointerout":
				queuedPointers.delete(nativeEvent.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": queuedPointerCaptures.delete(nativeEvent.pointerId);
		}
	}
	function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		if (null === existingQueuedEvent || existingQueuedEvent.nativeEvent !== nativeEvent) return existingQueuedEvent = {
			blockedOn,
			domEventName,
			eventSystemFlags,
			nativeEvent,
			targetContainers: [targetContainer]
		}, null !== blockedOn && (blockedOn = getInstanceFromNode(blockedOn), null !== blockedOn && attemptContinuousHydration(blockedOn)), existingQueuedEvent;
		existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
		blockedOn = existingQueuedEvent.targetContainers;
		null !== targetContainer && -1 === blockedOn.indexOf(targetContainer) && blockedOn.push(targetContainer);
		return existingQueuedEvent;
	}
	function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
		switch (domEventName) {
			case "focusin": return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(queuedFocus, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "dragenter": return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(queuedDrag, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "mouseover": return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(queuedMouse, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), !0;
			case "pointerover":
				var pointerId = nativeEvent.pointerId;
				queuedPointers.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointers.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent));
				return !0;
			case "gotpointercapture": return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointerCaptures.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)), !0;
		}
		return !1;
	}
	function attemptExplicitHydrationTarget(queuedTarget) {
		var targetInst = getClosestInstanceFromNode(queuedTarget.target);
		if (null !== targetInst) {
			var nearestMounted = getNearestMountedFiber(targetInst);
			if (null !== nearestMounted) {
				if (targetInst = nearestMounted.tag, 13 === targetInst) {
					if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), null !== targetInst) {
						queuedTarget.blockedOn = targetInst;
						runWithPriority(queuedTarget.priority, function() {
							attemptHydrationAtCurrentPriority(nearestMounted);
						});
						return;
					}
				} else if (31 === targetInst) {
					if (targetInst = getActivityInstanceFromFiber(nearestMounted), null !== targetInst) {
						queuedTarget.blockedOn = targetInst;
						runWithPriority(queuedTarget.priority, function() {
							attemptHydrationAtCurrentPriority(nearestMounted);
						});
						return;
					}
				} else if (3 === targetInst && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
					queuedTarget.blockedOn = 3 === nearestMounted.tag ? nearestMounted.stateNode.containerInfo : null;
					return;
				}
			}
		}
		queuedTarget.blockedOn = null;
	}
	function attemptReplayContinuousQueuedEvent(queuedEvent) {
		if (null !== queuedEvent.blockedOn) return !1;
		for (var targetContainers = queuedEvent.targetContainers; 0 < targetContainers.length;) {
			var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
			if (null === nextBlockedOn) {
				nextBlockedOn = queuedEvent.nativeEvent;
				var nativeEventClone = new nextBlockedOn.constructor(nextBlockedOn.type, nextBlockedOn);
				currentReplayingEvent = nativeEventClone;
				nextBlockedOn.target.dispatchEvent(nativeEventClone);
				currentReplayingEvent = null;
			} else return targetContainers = getInstanceFromNode(nextBlockedOn), null !== targetContainers && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, !1;
			targetContainers.shift();
		}
		return !0;
	}
	function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
		attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
	}
	function replayUnblockedEvents() {
		hasScheduledReplayAttempt = !1;
		null !== queuedFocus && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null);
		null !== queuedDrag && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null);
		null !== queuedMouse && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null);
		queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap);
		queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
	}
	function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
		queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = !0, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, replayUnblockedEvents)));
	}
	var lastScheduledReplayQueue = null;
	function scheduleReplayQueueIfNeeded(formReplayingQueue) {
		lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, function() {
			lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
			for (var i = 0; i < formReplayingQueue.length; i += 3) {
				var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
				if ("function" !== typeof submitterOrAction) if (null === findInstanceBlockingTarget(submitterOrAction || form)) continue;
				else break;
				var formInst = getInstanceFromNode(form);
				null !== formInst && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(formInst, {
					pending: !0,
					data: formData,
					method: form.method,
					action: submitterOrAction
				}, submitterOrAction, formData));
			}
		}));
	}
	function retryIfBlockedOn(unblocked) {
		function unblock(queuedEvent) {
			return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
		}
		null !== queuedFocus && scheduleCallbackIfUnblocked(queuedFocus, unblocked);
		null !== queuedDrag && scheduleCallbackIfUnblocked(queuedDrag, unblocked);
		null !== queuedMouse && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
		queuedPointers.forEach(unblock);
		queuedPointerCaptures.forEach(unblock);
		for (var i = 0; i < queuedExplicitHydrationTargets.length; i++) {
			var queuedTarget = queuedExplicitHydrationTargets[i];
			queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
		}
		for (; 0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], null === i.blockedOn);) attemptExplicitHydrationTarget(i), null === i.blockedOn && queuedExplicitHydrationTargets.shift();
		i = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
		if (null != i) for (queuedTarget = 0; queuedTarget < i.length; queuedTarget += 3) {
			var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
			if ("function" === typeof submitterOrAction) formProps || scheduleReplayQueueIfNeeded(i);
			else if (formProps) {
				var action = null;
				if (submitterOrAction && submitterOrAction.hasAttribute("formAction")) {
					if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null) action = formProps.formAction;
					else if (null !== findInstanceBlockingTarget(form)) continue;
				} else action = formProps.action;
				"function" === typeof action ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3);
				scheduleReplayQueueIfNeeded(i);
			}
		}
	}
	function defaultOnDefaultTransitionIndicator() {
		function handleNavigate(event) {
			event.canIntercept && "react-transition" === event.info && event.intercept({
				handler: function() {
					return new Promise(function(resolve) {
						return pendingResolve = resolve;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function handleNavigateComplete() {
			null !== pendingResolve && (pendingResolve(), pendingResolve = null);
			isCancelled || setTimeout(startFakeNavigation, 20);
		}
		function startFakeNavigation() {
			if (!isCancelled && !navigation.transition) {
				var currentEntry = navigation.currentEntry;
				currentEntry && null != currentEntry.url && navigation.navigate(currentEntry.url, {
					state: currentEntry.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if ("object" === typeof navigation) {
			var isCancelled = !1, pendingResolve = null;
			navigation.addEventListener("navigate", handleNavigate);
			navigation.addEventListener("navigatesuccess", handleNavigateComplete);
			navigation.addEventListener("navigateerror", handleNavigateComplete);
			setTimeout(startFakeNavigation, 100);
			return function() {
				isCancelled = !0;
				navigation.removeEventListener("navigate", handleNavigate);
				navigation.removeEventListener("navigatesuccess", handleNavigateComplete);
				navigation.removeEventListener("navigateerror", handleNavigateComplete);
				null !== pendingResolve && (pendingResolve(), pendingResolve = null);
			};
		}
	}
	function ReactDOMRoot(internalRoot) {
		this._internalRoot = internalRoot;
	}
	ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
		var root = this._internalRoot;
		if (null === root) throw Error(formatProdErrorMessage(409));
		updateContainerImpl(root.current, requestUpdateLane(), children, root, null, null);
	};
	ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
		var root = this._internalRoot;
		if (null !== root) {
			this._internalRoot = null;
			var container = root.containerInfo;
			updateContainerImpl(root.current, 2, null, root, null, null);
			flushSyncWork$1();
			container[internalContainerInstanceKey] = null;
		}
	};
	function ReactDOMHydrationRoot(internalRoot) {
		this._internalRoot = internalRoot;
	}
	ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target) {
		if (target) {
			var updatePriority = resolveUpdatePriority();
			target = {
				blockedOn: null,
				target,
				priority: updatePriority
			};
			for (var i = 0; i < queuedExplicitHydrationTargets.length && 0 !== updatePriority && updatePriority < queuedExplicitHydrationTargets[i].priority; i++);
			queuedExplicitHydrationTargets.splice(i, 0, target);
			0 === i && attemptExplicitHydrationTarget(target);
		}
	};
	var isomorphicReactPackageVersion$jscomp$inline_2043 = React.version;
	if ("19.3.1" !== isomorphicReactPackageVersion$jscomp$inline_2043) throw Error(formatProdErrorMessage(527, isomorphicReactPackageVersion$jscomp$inline_2043, "19.3.1"));
	ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
		var fiber = componentOrElement._reactInternals;
		if (void 0 === fiber) {
			if ("function" === typeof componentOrElement.render) throw Error(formatProdErrorMessage(188));
			componentOrElement = Object.keys(componentOrElement).join(",");
			throw Error(formatProdErrorMessage(268, componentOrElement));
		}
		componentOrElement = findCurrentFiberUsingSlowPath(fiber);
		componentOrElement = null !== componentOrElement ? findCurrentHostFiberImpl(componentOrElement) : null;
		componentOrElement = null === componentOrElement ? null : componentOrElement.stateNode;
		return componentOrElement;
	};
	var internals$jscomp$inline_2586 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: ReactSharedInternals,
		reconcilerVersion: "19.3.1"
	};
	if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
		var hook$jscomp$inline_2587 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!hook$jscomp$inline_2587.isDisabled && hook$jscomp$inline_2587.supportsFiber) try {
			rendererID = hook$jscomp$inline_2587.inject(internals$jscomp$inline_2586), injectedHook = hook$jscomp$inline_2587;
		} catch (err) {}
	}
	exports.createRoot = function(container, options) {
		if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
		var isStrictMode = !1, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError;
		null !== options && void 0 !== options && (!0 === options.unstable_strictMode && (isStrictMode = !0), void 0 !== options.identifierPrefix && (identifierPrefix = options.identifierPrefix), void 0 !== options.onUncaughtError && (onUncaughtError = options.onUncaughtError), void 0 !== options.onCaughtError && (onCaughtError = options.onCaughtError), void 0 !== options.onRecoverableError && (onRecoverableError = options.onRecoverableError));
		options = createFiberRoot(container, 1, !1, null, null, isStrictMode, identifierPrefix, null, onUncaughtError, onCaughtError, onRecoverableError, defaultOnDefaultTransitionIndicator);
		container[internalContainerInstanceKey] = options.current;
		listenToAllSupportedEvents(container);
		return new ReactDOMRoot(options);
	};
}));
// \0vite/preload-helper.js
var import_client = (/* @__PURE__ */ __commonJSMin(((exports, module) => {
	function checkDCE() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") return;
		try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		} catch (err) {
			console.error(err);
		}
	}
	checkDCE();
	module.exports = require_react_dom_client_production();
})))();
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
var __vitePreloadThunk = (factory, deps, importerUrl) => __vitePreload(factory, deps, importerUrl).then((thunk) => thunk?.());
function registerSW(options = {}) {
	const { immediate = false, onNeedReload, onNeedRefresh, onOfflineReady, onRegistered, onRegisteredSW, onRegisterError } = options;
	let wb;
	let registerPromise;
	const updateServiceWorker = async (_reloadPage = true) => {
		await registerPromise;
	};
	async function register() {
		if ("serviceWorker" in navigator) {
			wb = await __vitePreload(async () => {
				const { Workbox } = await import("./workbox-window.prod.es5-CzJxx9q2.js");
				return { Workbox };
			}, []).then(({ Workbox }) => {
				return new Workbox("/sw.js", {
					scope: "/",
					type: "classic"
				});
			}).catch((e) => {
				onRegisterError?.(e);
			});
			if (!wb) return;
			wb.addEventListener("activated", (event) => {
				if (event.isUpdate || event.isExternal) {
					if (onNeedReload) onNeedReload();
					else window.location.reload();
				}
			});
			wb.addEventListener("installed", (event) => {
				if (!event.isUpdate) onOfflineReady?.();
			});
			wb.register({ immediate }).then((r) => {
				if (onRegisteredSW) onRegisteredSW("/sw.js", r);
				else onRegistered?.(r);
			}).catch((e) => {
				onRegisterError?.(e);
			});
		}
	}
	registerPromise = register();
	return updateServiceWorker;
}
// node_modules/lucide-react/dist/esm/shared/src/utils.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
};
// node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
// node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var import_react$1 = /* @__PURE__ */ __toESM(require_react()), import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var Icon = import_react$1.forwardRef(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => import_react$1.createElement("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => import_react$1.createElement(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
// node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = import_react$1.forwardRef(({ className, ...props }, ref) => import_react$1.createElement(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowLeft = createLucideIcon("arrow-left", [["path", {
	d: "m12 19-7-7 7-7",
	key: "1l729n"
}], ["path", {
	d: "M19 12H5",
	key: "x3x0zl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowRight = createLucideIcon("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Award = createLucideIcon("award", [["path", {
	d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
	key: "1yiouv"
}], ["circle", {
	cx: "12",
	cy: "8",
	r: "6",
	key: "1vp47v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookOpen = createLucideIcon("book-open", [["path", {
	d: "M12 7v14",
	key: "1akyts"
}], ["path", {
	d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
	key: "ruj8y"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CalendarDays = createLucideIcon("calendar-days", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M16 18h.01",
		key: "kzsmim"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Camera = createLucideIcon("camera", [["path", {
	d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
	key: "18u6gg"
}], ["circle", {
	cx: "12",
	cy: "13",
	r: "3",
	key: "1vg3eu"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChartColumn = createLucideIcon("chart-column", [
	["path", {
		d: "M3 3v16a2 2 0 0 0 2 2h16",
		key: "c24i48"
	}],
	["path", {
		d: "M18 17V9",
		key: "2bz60n"
	}],
	["path", {
		d: "M13 17V5",
		key: "1frdt8"
	}],
	["path", {
		d: "M8 17v-3",
		key: "17ska0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("compass", [["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Crown = createLucideIcon("crown", [["path", {
	d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
	key: "1vdc57"
}], ["path", {
	d: "M5 21h14",
	key: "11awu3"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Dumbbell = createLucideIcon("dumbbell", [
	["path", {
		d: "M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",
		key: "9m4mmf"
	}],
	["path", {
		d: "m2.5 21.5 1.4-1.4",
		key: "17g3f0"
	}],
	["path", {
		d: "m20.1 3.9 1.4-1.4",
		key: "1qn309"
	}],
	["path", {
		d: "M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",
		key: "1t2c92"
	}],
	["path", {
		d: "m9.6 14.4 4.8-4.8",
		key: "6umqxw"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileText = createLucideIcon("file-text", [
	["path", {
		d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
		key: "1rqfz7"
	}],
	["path", {
		d: "M14 2v4a2 2 0 0 0 2 2h4",
		key: "tnqrlb"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flag = createLucideIcon("flag", [["path", {
	d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
	key: "1jaruq"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Flame = createLucideIcon("flame", [["path", {
	d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
	key: "1slcih"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var House = createLucideIcon("house", [["path", {
	d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
	key: "5wwlr5"
}], ["path", {
	d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
	key: "r6nss1"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LayoutGrid = createLucideIcon("layout-grid", [
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "3",
		rx: "1",
		key: "1g98yp"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "3",
		rx: "1",
		key: "6d4xhi"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "14",
		y: "14",
		rx: "1",
		key: "nxv5o0"
	}],
	["rect", {
		width: "7",
		height: "7",
		x: "3",
		y: "14",
		rx: "1",
		key: "1bb6yr"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Library = createLucideIcon("library", [
	["path", {
		d: "m16 6 4 14",
		key: "ji33uf"
	}],
	["path", {
		d: "M12 6v14",
		key: "1n7gus"
	}],
	["path", {
		d: "M8 8v12",
		key: "1gg7y9"
	}],
	["path", {
		d: "M4 4v16",
		key: "6qkkli"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LoaderCircle = createLucideIcon("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Menu = createLucideIcon("menu", [
	["path", {
		d: "M4 5h16",
		key: "1tepv9"
	}],
	["path", {
		d: "M4 12h16",
		key: "1lakjw"
	}],
	["path", {
		d: "M4 19h16",
		key: "1djgab"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquareText = createLucideIcon("message-square-text", [
	["path", {
		d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
		key: "18887p"
	}],
	["path", {
		d: "M7 11h10",
		key: "1twpyw"
	}],
	["path", {
		d: "M7 15h6",
		key: "d9of3u"
	}],
	["path", {
		d: "M7 7h8",
		key: "af5zfr"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Plus = createLucideIcon("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Repeat = createLucideIcon("repeat", [
	["path", {
		d: "m17 2 4 4-4 4",
		key: "nntrym"
	}],
	["path", {
		d: "M3 11v-1a4 4 0 0 1 4-4h14",
		key: "84bu3i"
	}],
	["path", {
		d: "m7 22-4-4 4-4",
		key: "1wqhfi"
	}],
	["path", {
		d: "M21 13v1a4 4 0 0 1-4 4H3",
		key: "1rx37r"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ScrollText = createLucideIcon("scroll-text", [
	["path", {
		d: "M15 12h-5",
		key: "r7krc0"
	}],
	["path", {
		d: "M15 8h-5",
		key: "1khuty"
	}],
	["path", {
		d: "M19 17V5a2 2 0 0 0-2-2H4",
		key: "zz82l3"
	}],
	["path", {
		d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
		key: "1ph1d7"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Shield = createLucideIcon("shield", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Snowflake = createLucideIcon("snowflake", [
	["path", {
		d: "m10 20-1.25-2.5L6 18",
		key: "18frcb"
	}],
	["path", {
		d: "M10 4 8.75 6.5 6 6",
		key: "7mghy3"
	}],
	["path", {
		d: "m14 20 1.25-2.5L18 18",
		key: "1chtki"
	}],
	["path", {
		d: "m14 4 1.25 2.5L18 6",
		key: "1b4wsy"
	}],
	["path", {
		d: "m17 21-3-6h-4",
		key: "15hhxa"
	}],
	["path", {
		d: "m17 3-3 6 1.5 3",
		key: "11697g"
	}],
	["path", {
		d: "M2 12h6.5L10 9",
		key: "kv9z4n"
	}],
	["path", {
		d: "m20 10-1.5 2 1.5 2",
		key: "1swlpi"
	}],
	["path", {
		d: "M22 12h-6.5L14 15",
		key: "1mxi28"
	}],
	["path", {
		d: "m4 10 1.5 2L4 14",
		key: "k9enpj"
	}],
	["path", {
		d: "m7 21 3-6-1.5-3",
		key: "j8hb9u"
	}],
	["path", {
		d: "m7 3 3 6h4",
		key: "1otusx"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var SquareCheckBig = createLucideIcon("square-check-big", [["path", {
	d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344",
	key: "2acyp4"
}], ["path", {
	d: "m9 11 3 3L22 4",
	key: "1pflzl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Star = createLucideIcon("star", [["path", {
	d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
	key: "r04s7s"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trash2 = createLucideIcon("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Trophy = createLucideIcon("trophy", [
	["path", {
		d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",
		key: "1n3hpd"
	}],
	["path", {
		d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",
		key: "rfe1zi"
	}],
	["path", {
		d: "M18 9h1.5a1 1 0 0 0 0-5H18",
		key: "7xy6bh"
	}],
	["path", {
		d: "M4 22h16",
		key: "57wxv0"
	}],
	["path", {
		d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",
		key: "1mhfuq"
	}],
	["path", {
		d: "M6 9H4.5a1 1 0 0 1 0-5H6",
		key: "tex48p"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Upload = createLucideIcon("upload", [
	["path", {
		d: "M12 3v12",
		key: "1x0j5s"
	}],
	["path", {
		d: "m17 8-5-5-5 5",
		key: "7q97r8"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var User = createLucideIcon("user", [["path", {
	d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
	key: "975kel"
}], ["circle", {
	cx: "12",
	cy: "7",
	r: "4",
	key: "17ys0d"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Wallet = createLucideIcon("wallet", [["path", {
	d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
	key: "18etb6"
}], ["path", {
	d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",
	key: "xoc0q4"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var WifiOff = createLucideIcon("wifi-off", [
	["path", {
		d: "M12 20h.01",
		key: "zekei9"
	}],
	["path", {
		d: "M8.5 16.429a5 5 0 0 1 7 0",
		key: "1bycff"
	}],
	["path", {
		d: "M5 12.859a10 10 0 0 1 5.17-2.69",
		key: "1dl1wf"
	}],
	["path", {
		d: "M19 12.859a10 10 0 0 0-2.007-1.523",
		key: "4k23kn"
	}],
	["path", {
		d: "M2 8.82a15 15 0 0 1 4.177-2.643",
		key: "1grhjp"
	}],
	["path", {
		d: "M22 8.82a15 15 0 0 0-11.288-3.764",
		key: "z3jwby"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Wrench = createLucideIcon("wrench", [["path", {
	d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
	key: "1ngwbx"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
// node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = Symbol.for("react.fragment");
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
// node_modules/react/jsx-runtime.js
var require_jsx_runtime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
}));
// src/components/UI.tsx
var import_react_dom = require_react_dom();
var import_jsx_runtime = require_jsx_runtime();
var PageContainer = ({ children, className = "" }) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
	className: `space-y-6 sm:space-y-8 ${className}`,
	children
});
var Surface = ({ children, className = "", subtle = false, onClick }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx(onClick ? "button" : "div", {
		...onClick ? {
			type: "button",
			onClick
		} : {},
		className: `rounded-2xl border border-[#E8E6F0] ${subtle ? "bg-[#EFEEF5]" : "bg-white shadow-[0_2px_10px_rgba(18,19,26,0.045)]"} ${onClick ? "w-full text-left cursor-pointer transition-all hover:border-[#D5D2E0] hover:shadow-[0_4px_14px_rgba(18,19,26,0.07)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D]" : ""} ${className}`,
		children
	});
};
var ProgressBar = ({ value, max = 100, heightClass = "h-1.5", accent = true }) => {
	const pct = max > 0 ? Math.min(100, Math.max(0, Math.round(value / max * 100))) : 0;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: `w-full overflow-hidden rounded-full bg-[#F3F4F6] ${heightClass}`,
		role: "progressbar",
		"aria-valuenow": pct,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: `h-full rounded-full transition-transform duration-200 origin-left ${accent ? "bg-gradient-to-r from-[#E53E4D] to-[#FF6B78]" : "bg-[#12131A]"}`,
			style: { transform: `scaleX(${pct / 100})` }
		})
	});
};
var SectionHeader = ({ title, subtitle, action, as = "h2" }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex flex-wrap items-end justify-between gap-3 mb-4",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "min-w-0 max-w-2xl",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(as, {
				className: as === "h1" ? "text-2xl sm:text-[26px] font-semibold tracking-tight text-[#111111] leading-tight" : "text-base sm:text-lg font-semibold tracking-tight text-[#111111] leading-snug",
				children: title
			}), subtitle && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-[#6B7280] mt-1 leading-relaxed",
				children: subtitle
			})]
		}), action && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "shrink-0",
			children: action
		})]
	});
};
var Button = ({ variant = "primary", size = "md", className = "", children, ...props }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
		className: `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all whitespace-nowrap shrink-0 disabled:opacity-45 disabled:pointer-events-none active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D] focus-visible:ring-offset-2 ${size === "sm" ? "min-h-[42px] px-3.5 text-xs" : size === "lg" ? "min-h-[48px] px-6 text-sm" : "min-h-[44px] px-5 text-sm"} ${{
			primary: "bg-[#E53E4D] text-white shadow-[0_4px_12px_rgba(229,62,77,0.25)] hover:bg-[#C92F3A] active:bg-[#B22530]",
			secondary: "bg-[#12131A] text-white hover:bg-[#262734] active:bg-[#000000]",
			outline: "bg-white text-[#12131A] border border-[#E8E6F0] hover:bg-[#EFEEF5]",
			ghost: "bg-transparent text-[#686B7B] hover:text-[#12131A] hover:bg-[#EFEEF5]",
			danger: "bg-[#FDECEF] text-[#C92F3A] border border-[#F5C7CC] hover:bg-[#F9D8DA]"
		}[variant]} ${className}`,
		...props,
		children
	});
};
var IconButton = ({ tone = "neutral", size = "sm", className = "", children, ...props }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
		type: "button",
		className: `inline-flex items-center justify-center rounded-lg transition-colors shrink-0 disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${size === "md" ? "h-11 w-11" : "h-10 w-10"} ${tone === "danger" ? "text-[#6B7280] hover:bg-[#FCEEEF] hover:text-[#C92F3A]" : "text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111111]"} ${className}`,
		...props,
		children
	});
};
function SegmentedTabs({ items, value, onChange, ariaLabel, className = "" }) {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		role: "tablist",
		"aria-label": ariaLabel,
		className: `flex flex-wrap items-center gap-1 p-1 bg-[#EFEEF5] rounded-xl w-fit max-w-full ${className}`,
		children: items.map((item) => {
			const active = value === item.id;
			return /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				role: "tab",
				"aria-selected": active,
				onClick: () => onChange(item.id),
				className: `min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D] ${active ? "bg-white text-[#C92F3A] shadow-[0_2px_6px_rgba(18,19,26,0.08)]" : "text-[#686B7B] hover:text-[#12131A]"}`,
				children: item.label
			}, item.id);
		})
	});
}
var Input = import_react.forwardRef(({ className = "", ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx("input", {
	ref,
	className: `w-full min-h-[44px] rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111111] placeholder-[#9CA3AF] focus:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]/25 disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] ${className}`,
	...props
}));
Input.displayName = "Input";
var Textarea = ({ className = "", ...props }) => /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
	className: `w-full rounded-lg border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#111111] placeholder-[#9CA3AF] focus:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]/25 disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] ${className}`,
	...props
});
var Select = ({ className = "", children, ...props }) => /* @__PURE__ */ import_jsx_runtime.jsx("select", {
	className: `w-full min-h-[44px] rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111111] focus:border-[#111111] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]/25 disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] ${className}`,
	...props,
	children
});
var EmptyState = ({ title, description, action }) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
	className: "rounded-xl border border-dashed border-[#D1D5DB] bg-white px-6 py-10 text-center",
	children: [
		/* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-sm font-semibold text-[#111111]",
			children: title
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-sm text-[#6B7280] mt-1.5 max-w-sm mx-auto leading-relaxed",
			children: description
		}),
		action && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "mt-5 flex justify-center",
			children: action
		})
	]
});
var Modal = ({ open, onClose, title, children }) => {
	const dialogRef = import_react.useRef(null);
	const previousFocusRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (!open) return;
		previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const focusFirst = () => {
			const root = dialogRef.current;
			if (!root) return;
			const focusable = root.querySelectorAll("input:not([disabled]):not([type=\"hidden\"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex=\"-1\"])");
			if (focusable.length > 0) (Array.from(focusable).find((el) => el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT") ?? focusable[0]).focus();
			else root.focus();
		};
		const timer = window.setTimeout(focusFirst, 10);
		const onKey = (e) => {
			if (e.key === "Escape") {
				onClose();
				return;
			}
			if (e.key === "Tab" && dialogRef.current) {
				const focusable = Array.from(dialogRef.current.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])")).filter((el) => el.offsetParent !== null);
				if (focusable.length === 0) return;
				const first = focusable[0];
				const last = focusable[focusable.length - 1];
				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first.focus();
				}
			}
		};
		window.addEventListener("keydown", onKey);
		return () => {
			window.clearTimeout(timer);
			window.removeEventListener("keydown", onKey);
			if (previousFocusRef.current && typeof previousFocusRef.current.focus === "function") previousFocusRef.current.focus();
		};
	}, [open, onClose]);
	if (!open) return null;
	const modalNode = /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#111111]/55 p-0 sm:p-4",
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": title,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			ref: dialogRef,
			tabIndex: -1,
			className: "w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_12px_32px_rgba(17,17,17,0.14)] max-h-[90dvh] flex flex-col oyl-fade-up focus:outline-none",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between border-b border-[#E5E7EB] px-5 py-3.5 shrink-0",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: "text-base font-semibold text-[#111111]",
					children: title
				}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
					onClick: onClose,
					"aria-label": "Close modal",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "overflow-y-auto p-5 pb-safe",
				children
			})]
		})
	});
	return typeof document !== "undefined" ? import_react_dom.createPortal(modalNode, document.body) : modalNode;
};
// src/components/OylBrand.tsx
/**
* Symbol-only geometric OYL peak emblem.
* Suitable for favicons, app icons, splash screens, and compact navigation.
*/
var OylLogoMark = ({ size = 28, monochrome, className = "" }) => {
	const primary = monochrome === "light" ? "#FFFFFF" : monochrome === "dark" ? "#111111" : "#E5484D";
	const secondary = monochrome === "light" ? "#E5E7EB" : monochrome === "dark" ? "#374151" : "#C92F3A";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 40 40",
		fill: "none",
		xmlns: "http://www.w3.org/2000/svg",
		"aria-hidden": "true",
		className: `shrink-0 ${className}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
			d: "M20 5L35 33H26.8L20 20.2L14.2 31L20.8 25.5L23.5 33H5L20 5Z",
			fill: primary
		}), /* @__PURE__ */ import_jsx_runtime.jsx("path", {
			d: "M20 14.5L23.6 21.2L20 19.6L16.4 21.2L20 14.5Z",
			fill: secondary
		})]
	});
};
/**
* Wordmark-only text lockup.
*/
var OylWordmarkText = ({ dark = false, size = "md", className = "" }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: `font-bold tracking-[0.16em] uppercase whitespace-nowrap leading-none ${dark ? "text-white" : "text-[#111111]"} ${size === "lg" ? "text-xl" : size === "sm" ? "text-sm" : "text-base"} ${className}`,
		children: "OYL"
	});
};
/**
* Primary horizontal brand lockup (symbol + wordmark + optional tagline).
*/
var OylPrimaryLogo = ({ markSize = 26, dark = false, showTagline = false, className = "" }) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
	className: `inline-flex items-center gap-2.5 shrink-0 ${className}`,
	children: [/* @__PURE__ */ import_jsx_runtime.jsx(OylLogoMark, { size: markSize }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "leading-none",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(OylWordmarkText, {
			dark,
			size: showTagline ? "lg" : "md",
			className: "block"
		}), showTagline && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: `block text-[11px] font-medium mt-1 whitespace-nowrap ${dark ? "text-white/75" : "text-[#6B7280]"}`,
			children: "Own Your Life"
		})]
	})]
});
/**
* Compact mobile header logo lockup.
*/
var OylCompactLogo = ({ dark = false, className = "" }) => /* @__PURE__ */ import_jsx_runtime.jsx(OylPrimaryLogo, {
	markSize: 22,
	dark,
	showTagline: false,
	className
});
/**
* Alias preserved for existing imports.
*/
var OylWordmark = OylPrimaryLogo;
// src/utils/avatar.ts
var AVATAR_PRESETS = [
	{
		id: "obsidian",
		label: "Obsidian",
		bgClass: "bg-[#111111]",
		textClass: "text-white",
		accentColor: "#E5484D",
		glyph: "apex"
	},
	{
		id: "crimson",
		label: "Crimson",
		bgClass: "bg-gradient-to-br from-[#E5484D] to-[#991B1B]",
		textClass: "text-white",
		accentColor: "#FECACA",
		glyph: "flame"
	},
	{
		id: "indigo",
		label: "Indigo",
		bgClass: "bg-gradient-to-br from-[#4F46E5] to-[#1E1B4B]",
		textClass: "text-white",
		accentColor: "#C7D2FE",
		glyph: "star"
	},
	{
		id: "emerald",
		label: "Emerald",
		bgClass: "bg-gradient-to-br from-[#059669] to-[#064E3B]",
		textClass: "text-white",
		accentColor: "#A7F3D0",
		glyph: "compass"
	},
	{
		id: "amber",
		label: "Gold",
		bgClass: "bg-gradient-to-br from-[#D97706] to-[#78350F]",
		textClass: "text-white",
		accentColor: "#FDE68A",
		glyph: "crown"
	},
	{
		id: "slate",
		label: "Slate",
		bgClass: "bg-gradient-to-br from-[#475569] to-[#0F172A]",
		textClass: "text-white",
		accentColor: "#CBD5E1",
		glyph: "shield"
	}
];
var SAFE_AVATAR_DATA_URL_RE = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
function isValidAvatarDataUrl(value) {
	return typeof value === "string" && value.length <= 3e5 && SAFE_AVATAR_DATA_URL_RE.test(value);
}
function getAvatarPreset(presetId) {
	if (!presetId) return void 0;
	return AVATAR_PRESETS.find((p) => p.id === presetId);
}
/**
* Center-crops and compresses a user-selected image file into a compact
* 256x256 JPEG data URL suitable for local-first IndexedDB and JSON backups.
*/
async function resizeImageToAvatarDataUrl(file) {
	if (!file.type.startsWith("image/")) throw new Error("Please choose an image file (JPG, PNG, or WebP).");
	if (file.size > 0xc00000) throw new Error("Image must be smaller than 12 MB.");
	const dataUrl = await new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === "string") resolve(reader.result);
			else reject(/* @__PURE__ */ new Error("Could not read the selected image."));
		};
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Failed to load image file."));
		reader.readAsDataURL(file);
	});
	const img = await new Promise((resolve, reject) => {
		const element = new Image();
		element.onload = () => resolve(element);
		element.onerror = () => reject(/* @__PURE__ */ new Error("Unsupported or corrupted image file."));
		element.src = dataUrl;
	});
	const size = 256;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Image processing is unavailable in this browser.");
	const side = Math.min(img.width, img.height);
	const sx = Math.max(0, (img.width - side) / 2);
	const sy = Math.max(0, (img.height - side) / 2);
	ctx.fillStyle = "#0D0D10";
	ctx.fillRect(0, 0, size, size);
	ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
	let compressed = canvas.toDataURL("image/jpeg", .82);
	if (compressed.length > 3e5) compressed = canvas.toDataURL("image/jpeg", .65);
	if (!isValidAvatarDataUrl(compressed)) throw new Error("Compressed image exceeded safe local storage size.");
	return compressed;
}
// src/components/AvatarPickerModal.tsx
var PresetGlyph = ({ glyph, color, className = "w-5 h-5" }) => {
	const style = { color };
	switch (glyph) {
		case "flame": return /* @__PURE__ */ import_jsx_runtime.jsx(Flame, {
			className,
			style
		});
		case "crown": return /* @__PURE__ */ import_jsx_runtime.jsx(Crown, {
			className,
			style
		});
		case "compass": return /* @__PURE__ */ import_jsx_runtime.jsx(Compass, {
			className,
			style
		});
		case "shield": return /* @__PURE__ */ import_jsx_runtime.jsx(Shield, {
			className,
			style
		});
		case "star": return /* @__PURE__ */ import_jsx_runtime.jsx(Star, {
			className,
			style
		});
		default: return /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
			viewBox: "0 0 24 24",
			fill: "none",
			className,
			"aria-hidden": "true",
			children: /* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M12 3L21 20H15.8L12 12.6L8.8 18.7L12.6 15.6L14.2 20H3L12 3Z",
				fill: color
			})
		});
	}
};
var AvatarPickerModal = ({ open, onClose, displayName, avatarDataUrl, avatarPreset, onChange }) => {
	const fileInputRef = import_react.useRef(null);
	const [busy, setBusy] = import_react.useState(false);
	const [error, setError] = import_react.useState("");
	const handleFileChange = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setError("");
		setBusy(true);
		try {
			onChange({
				avatarDataUrl: await resizeImageToAvatarDataUrl(file),
				avatarPreset: void 0
			});
			onClose();
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not update profile image.");
		} finally {
			setBusy(false);
		}
	};
	const initial = (displayName.trim() || "O").slice(0, 1).toUpperCase();
	return /* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
		open,
		onClose,
		title: "Change profile image",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col items-center text-center gap-3",
					children: [
						avatarDataUrl ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: avatarDataUrl,
							alt: `${displayName || "Profile"} preview`,
							className: "h-24 w-24 rounded-full object-cover ring-2 ring-[#E5484D] ring-offset-2 ring-offset-white"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex h-24 w-24 items-center justify-center rounded-full bg-[#111111] text-white text-3xl font-semibold ring-2 ring-[#E5484D] ring-offset-2 ring-offset-white",
							children: initial
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								type: "button",
								size: "sm",
								disabled: busy,
								onClick: () => fileInputRef.current?.click(),
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "w-3.5 h-3.5" }), busy ? "Processing..." : "Upload Photo"]
							}), (avatarDataUrl || avatarPreset) && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								onClick: () => {
									onChange({
										avatarDataUrl: void 0,
										avatarPreset: void 0
									});
									onClose();
								},
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "w-3.5 h-3.5" }), "Remove"]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							ref: fileInputRef,
							type: "file",
							accept: "image/jpeg,image/png,image/webp,image/*",
							onChange: (e) => void handleFileChange(e),
							className: "hidden"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] text-[#6B7280] max-w-xs",
							children: "Photos are cropped to a square and saved privately on this device. Never uploaded anywhere."
						}),
						error && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#C92F3A]",
							role: "alert",
							children: error
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2.5 pt-3 border-t border-[#E5E7EB]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs font-medium text-[#111111]",
						children: "Or pick an emblem style"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid grid-cols-3 gap-2.5",
						children: AVATAR_PRESETS.map((preset) => {
							const selected = !avatarDataUrl && avatarPreset === preset.id;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									onChange({
										avatarDataUrl: void 0,
										avatarPreset: preset.id
									});
									onClose();
								},
								className: `flex flex-col items-center gap-1.5 rounded-xl border p-3 min-h-[78px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${selected ? "border-[#E5484D] bg-[#FCEEEF]" : "border-[#E5E7EB] bg-white hover:bg-[#FAFAFA]"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `flex h-10 w-10 items-center justify-center rounded-full ${preset.bgClass}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(PresetGlyph, {
										glyph: preset.glyph,
										color: preset.accentColor,
										className: "w-5 h-5"
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-medium text-[#111111]",
									children: preset.label
								})]
							}, preset.id);
						})
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					type: "button",
					variant: "outline",
					size: "sm",
					className: "w-full",
					onClick: onClose,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Camera, { className: "w-3.5 h-3.5" }), "Done"]
				})
			]
		})
	});
};
// src/data/navConfig.ts
/**
* Single authoritative source of truth for OYL navigation labels and icons.
* Every section uses a unique, unmistakable Lucide icon at uniform stroke weight.
*/
var NAV_META = {
	dashboard: {
		id: "dashboard",
		label: "Home",
		shortLabel: "Home",
		Icon: House
	},
	explore: {
		id: "explore",
		label: "Explore",
		shortLabel: "Explore",
		Icon: LayoutGrid
	},
	planner: {
		id: "planner",
		label: "Daily Planner",
		shortLabel: "Planner",
		Icon: CalendarDays
	},
	habits: {
		id: "habits",
		label: "Habits",
		shortLabel: "Habits",
		Icon: Repeat
	},
	goals: {
		id: "goals",
		label: "Goals",
		shortLabel: "Goals",
		Icon: Flag
	},
	missions: {
		id: "missions",
		label: "Quests",
		shortLabel: "Quests",
		Icon: ScrollText
	},
	attributes: {
		id: "attributes",
		label: "Progress & Achievements",
		shortLabel: "Progress",
		Icon: Award
	},
	learning: {
		id: "learning",
		label: "Learning",
		shortLabel: "Learning",
		Icon: BookOpen
	},
	fitness: {
		id: "fitness",
		label: "Fitness",
		shortLabel: "Fitness",
		Icon: Dumbbell
	},
	skills: {
		id: "skills",
		label: "Skills",
		shortLabel: "Skills",
		Icon: Wrench
	},
	finance: {
		id: "finance",
		label: "Finance",
		shortLabel: "Finance",
		Icon: Wallet
	},
	mental: {
		id: "mental",
		label: "Mental & Social",
		shortLabel: "Reflection",
		Icon: MessageSquareText
	},
	analytics: {
		id: "analytics",
		label: "Analytics",
		shortLabel: "Analytics",
		Icon: ChartColumn
	},
	aetheria: {
		id: "aetheria",
		label: "Aetheria",
		shortLabel: "World",
		Icon: Compass
	},
	guide: {
		id: "guide",
		label: "Help & Guide",
		shortLabel: "Guide",
		Icon: Library
	},
	mentor: {
		id: "mentor",
		label: "Templates",
		shortLabel: "Templates",
		Icon: FileText
	},
	profile: {
		id: "profile",
		label: "Profile & Backup",
		shortLabel: "Profile",
		Icon: User
	}
};
var NAV_GROUPS = [
	{
		label: "Core",
		items: [
			"dashboard",
			"explore",
			"planner",
			"habits",
			"goals",
			"missions"
		]
	},
	{
		label: "Growth",
		items: [
			"attributes",
			"learning",
			"fitness",
			"skills",
			"finance",
			"mental",
			"analytics"
		]
	},
	{
		label: "World & Help",
		items: [
			"aetheria",
			"guide",
			"mentor",
			"profile"
		]
	}
];
var MOBILE_PRIMARY_TABS = [
	"dashboard",
	"habits",
	"explore",
	"attributes",
	"profile"
];
// src/components/DesignSystem.tsx
var ProfileAvatar = ({ name, avatarDataUrl, avatarPreset, size = "md", accentRing = false, frameClass, editable = false, className = "" }) => {
	const [imgError, setImgError] = import_react.useState(false);
	import_react.useEffect(() => {
		setImgError(false);
	}, [avatarDataUrl]);
	const initial = (name.trim() || "O").slice(0, 1).toUpperCase();
	const preset = getAvatarPreset(avatarPreset);
	const showImage = Boolean(avatarDataUrl) && !imgError;
	const dims = size === "xl" ? "h-20 w-20 text-2xl" : size === "lg" ? "h-14 w-14 text-lg" : size === "sm" ? "h-9 w-9 text-sm" : "h-11 w-11 text-base";
	const iconSize = size === "xl" ? "w-9 h-9" : size === "lg" ? "w-6 h-6" : "w-4 h-4";
	const badgeDims = size === "xl" ? "h-7 w-7" : "h-6 w-6";
	const ringStyles = accentRing ? frameClass || "ring-2 ring-[#E53E4D] ring-offset-2 ring-offset-white" : "";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
		className: `relative inline-flex shrink-0 select-none ${className}`,
		children: [showImage ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
			src: avatarDataUrl,
			alt: name ? `${name}'s avatar` : "Profile avatar",
			onError: () => setImgError(true),
			className: `rounded-full object-cover ${ringStyles} ${dims}`
		}) : preset ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: `inline-flex items-center justify-center rounded-full ${preset.bgClass} ${ringStyles} ${dims}`,
			"aria-hidden": "true",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(PresetGlyph, {
				glyph: preset.glyph,
				color: preset.accentColor,
				className: iconSize
			})
		}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: `inline-flex items-center justify-center rounded-full bg-[#111111] text-white font-semibold ${ringStyles} ${dims}`,
			"aria-hidden": "true",
			children: initial
		}), editable && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			"aria-hidden": "true",
			className: `absolute -bottom-0.5 -right-0.5 flex ${badgeDims} items-center justify-center rounded-full border-2 border-white bg-[#111111] text-white shadow-sm`,
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Camera, { className: "w-3 h-3" })
		})]
	});
};
var AppHeader = ({ currentSection, sectionTitle, displayName, avatarDataUrl, avatarPreset, avatarFrameClass, showBack = false, onBack, onHome, onOpenProfile, onOpenMenu }) => /* @__PURE__ */ import_jsx_runtime.jsx("header", {
	className: "sticky top-0 z-30 border-b border-[#E5E7EB] oyl-chrome pt-safe",
	children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-center gap-2.5 min-w-0",
			children: [
				showBack && onBack ? /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
					onClick: onBack,
					"aria-label": "Go back",
					className: "lg:hidden -ml-2",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(ArrowLeft, { className: "w-5 h-5" })
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onHome,
					className: "lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] rounded-lg",
					"aria-label": "OYL Home",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(OylCompactLogo, {})
				}),
				showBack && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "lg:hidden text-sm font-semibold text-[#111111] truncate",
					children: sectionTitle
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "hidden lg:flex items-center gap-2 text-sm text-[#6B7280] whitespace-nowrap",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: onHome,
							className: "hover:text-[#111111] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
							children: "OYL"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-medium text-[#111111]",
							"aria-current": "location",
							children: currentSection === "dashboard" ? "Home" : sectionTitle
						})
					]
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-center gap-2 shrink-0",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				onClick: onOpenProfile,
				"aria-label": "Open profile and backup",
				className: "flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ProfileAvatar, {
					name: displayName,
					avatarDataUrl,
					avatarPreset,
					accentRing: Boolean(avatarFrameClass),
					frameClass: avatarFrameClass,
					size: "sm"
				})
			}), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
				onClick: onOpenMenu,
				"aria-label": "Open all modules menu",
				className: "lg:hidden border border-[#E5E7EB] bg-white",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Menu, { className: "w-4 h-4" })
			})]
		})]
	})
});
var BottomNavigation = ({ activeSection, onNavigate }) => /* @__PURE__ */ import_jsx_runtime.jsx("nav", {
	"aria-label": "Primary mobile navigation",
	className: "lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#E5E7EB] oyl-chrome pb-safe",
	children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "grid grid-cols-5",
		children: MOBILE_PRIMARY_TABS.map((id) => {
			const { shortLabel, Icon } = NAV_META[id];
			const active = activeSection === id;
			return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				"aria-current": active ? "page" : void 0,
				onClick: () => onNavigate(id),
				className: `relative flex flex-col items-center justify-center gap-1 py-2 min-h-[58px] select-none touch-manipulation transition-all active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E53E4D] ${active ? "text-[#E53E4D]" : "text-[#686B7B] hover:text-[#12131A]"}`,
				children: [
					active && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "absolute top-0 inset-x-4 h-[2.5px] rounded-b-full bg-[#E53E4D]",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: `flex h-7 w-10 items-center justify-center rounded-full transition-colors ${active ? "bg-[#FDECEF]" : ""}`,
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-5 h-5" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[11px] font-semibold whitespace-nowrap leading-none",
						children: shortLabel
					})
				]
			}, id);
		})
	})
});
var LevelBadge = ({ level, rankTitle, compact = false, pulseKey = 0 }) => {
	const pulseClass = pulseKey > 0 ? pulseKey % 2 === 0 ? "oyl-celebrate-badge-a" : "oyl-celebrate-badge-b" : "";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
		className: `inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums text-[#C92F3A] whitespace-nowrap px-1.5 py-0.5 -mx-1.5 ${pulseClass}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-3.5 h-3.5 shrink-0" }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["Lv. ", level] }),
			!compact && rankTitle && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
				className: "font-sans font-normal text-[#6B7280]",
				children: ["· ", rankTitle]
			})
		]
	});
};
var XPProgressBar = ({ current, max, label, sublabel, heightClass = "h-2" }) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
	className: "space-y-1.5",
	children: [(label || sublabel) && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex items-center justify-between gap-2 text-xs",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "font-medium text-[#111111] truncate",
			children: label
		}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "font-mono tabular-nums text-[#6B7280] shrink-0",
			children: sublabel
		})]
	}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
		value: current,
		max: Math.max(1, max),
		heightClass
	})]
});
var ProgressRing = ({ percent, size = 88, strokeWidth = 8, label, sublabel, accentColor = "#E5484D", trackColor = "#F3F4F6" }) => {
	const clamped = Math.min(100, Math.max(0, Math.round(percent)));
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const dashOffset = circumference - clamped / 100 * circumference;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative inline-flex items-center justify-center shrink-0",
		style: {
			width: size,
			height: size
		},
		role: "img",
		"aria-label": `${clamped}% progress`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			width: size,
			height: size,
			viewBox: `0 0 ${size} ${size}`,
			className: "-rotate-90",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: trackColor,
				strokeWidth
			}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: accentColor,
				strokeWidth,
				strokeLinecap: "round",
				strokeDasharray: circumference,
				strokeDashoffset: dashOffset,
				className: "transition-[stroke-dashoffset] duration-200"
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "absolute inset-0 flex flex-col items-center justify-center text-center leading-tight",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "font-mono text-base font-semibold tabular-nums text-[#111111]",
				children: label ?? `${clamped}%`
			}), sublabel && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "text-[11px] text-[#6B7280] mt-0.5",
				children: sublabel
			})]
		})]
	});
};
var StatCard = ({ label, value, unit, detail, pulseKey = 0, onClick }) => {
	const pulseClass = pulseKey > 0 ? pulseKey % 2 === 0 ? "oyl-celebrate-card-a" : "oyl-celebrate-card-b" : "";
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
		onClick,
		className: `p-4 space-y-1 min-w-0 ${pulseClass}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs text-[#6B7280] truncate",
				children: label
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
				className: "text-xl sm:text-2xl font-mono font-semibold tabular-nums text-[#111111] truncate",
				children: [value, unit ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-xs font-sans font-normal text-[#6B7280] ml-1",
					children: unit
				}) : null]
			}),
			detail && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs text-[#6B7280] truncate",
				children: detail
			})
		]
	});
};
var QuestCard = ({ title, description, meta, xpReward, completed = false, featured = false, primaryAction, secondaryActions }) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
	className: `p-4 sm:p-5 space-y-3 ${featured && !completed ? "border-[#F3C6C8] bg-[#FCEEEF]/45" : ""}`,
	children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex items-start justify-between gap-3",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "min-w-0 space-y-1",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-[#6B7280] capitalize",
					children: meta
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: `text-sm sm:text-base font-semibold ${completed ? "line-through text-[#6B7280]" : "text-[#111111]"}`,
					children: title
				}),
				description && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-[#374151] leading-relaxed",
					children: description
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
			className: "font-mono text-xs font-semibold tabular-nums text-[#C92F3A] shrink-0",
			children: [
				"+",
				xpReward,
				" XP"
			]
		})]
	}), (primaryAction || secondaryActions) && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex flex-wrap items-center justify-between gap-2 pt-1",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { children: primaryAction }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "flex items-center gap-1",
			children: secondaryActions
		})]
	})]
});
var RARITY_STYLES = {
	common: "bg-[#FCEEEF] text-[#C92F3A]",
	rare: "bg-[#EFF6FF] text-[#1D4ED8]",
	epic: "bg-[#F5F3FF] text-[#6D28D9]",
	legendary: "bg-[#FFFBEB] text-[#B45309]"
};
var AchievementCard = ({ title, description, conditionLabel, unlocked, unlockedAt, rarity = "common", icon }) => /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
	subtle: !unlocked,
	className: `p-4 flex items-start gap-3.5 ${unlocked ? "border-[#F3C6C8]" : ""}`,
	children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${unlocked ? RARITY_STYLES[rarity] : "bg-white border border-[#E5E7EB] text-[#9CA3AF]"}`,
		children: icon
	}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-w-0 flex-1 space-y-1",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm font-semibold text-[#111111] truncate",
					children: title
				}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: `text-[11px] font-medium shrink-0 ${unlocked ? "text-[#C92F3A]" : "text-[#6B7280]"}`,
					children: unlocked ? "Unlocked" : "Locked"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs text-[#6B7280] leading-relaxed",
				children: description
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-[11px] font-mono tabular-nums text-[#6B7280]",
				children: unlocked && unlockedAt ? `Earned ${unlockedAt.slice(0, 10)}` : conditionLabel
			})
		]
	})]
});
var LoadingState = ({ label = "Loading workspace..." }) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
	className: "flex items-center justify-center py-14 text-sm text-[#6B7280] gap-2.5",
	role: "status",
	children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin text-[#E5484D]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: label })]
});
var ToastNotification = ({ title, subtitle, tone = "accent", actionLabel, onAction, onDismiss }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		role: "status",
		"aria-live": "polite",
		className: `fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[calc(100%-2rem)] rounded-xl border px-4 py-3 shadow-[0_12px_32px_rgba(17,17,17,0.14)] flex items-center justify-between gap-3 oyl-fade-up ${tone === "neutral" ? "bg-[#111111] text-white border-[#111111]" : tone === "error" ? "bg-[#FCEEEF] text-[#7F1D1D] border-[#F3C6C8]" : "bg-white text-[#111111] border-[#F3C6C8]"}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: `text-xs font-semibold truncate ${tone === "accent" ? "text-[#C92F3A]" : ""}`,
				children: title
			}), subtitle && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: `text-xs truncate mt-0.5 ${tone === "neutral" ? "text-white/80" : "text-[#374151]"}`,
				children: subtitle
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-center gap-1.5 shrink-0",
			children: [actionLabel && onAction && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				onClick: onAction,
				className: `min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${tone === "neutral" ? "bg-white/15 text-white hover:bg-white/25" : "bg-[#FCEEEF] text-[#C92F3A] hover:bg-[#F9D8DA]"}`,
				children: actionLabel
			}), onDismiss && /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
				onClick: onDismiss,
				"aria-label": "Dismiss notification",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-3.5 h-3.5" })
			})]
		})]
	});
};
var ConfirmationDialog = ({ open, title, message, confirmLabel = "Confirm", cancelLabel = "Cancel", danger = true, busy = false, onConfirm, onCancel }) => /* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
	open,
	onClose: onCancel,
	title,
	children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-sm text-[#374151] leading-relaxed",
			children: message
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "grid grid-cols-2 gap-3",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				variant: "outline",
				disabled: busy,
				onClick: onCancel,
				children: cancelLabel
			}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				variant: danger ? "danger" : "primary",
				disabled: busy,
				onClick: onConfirm,
				children: busy ? "Working..." : confirmLabel
			})]
		})]
	})
});
var FloatingActionButton = ({ label, onClick, className = "" }) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
	type: "button",
	onClick,
	"aria-label": label,
	className: `fixed bottom-20 lg:bottom-8 right-4 lg:right-8 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#E5484D] text-white shadow-[0_8px_20px_rgba(229,72,77,0.3)] hover:bg-[#C92F3A] active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] focus-visible:ring-offset-2 ${className}`,
	children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "w-6 h-6" })
});
var FormField = ({ label, hint, error, children }) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
	className: "space-y-1.5",
	children: [
		/* @__PURE__ */ import_jsx_runtime.jsx("label", {
			className: "block text-xs font-medium text-[#111111]",
			children: label
		}),
		children,
		error ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-xs text-[#C92F3A]",
			role: "alert",
			children: error
		}) : hint ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-xs text-[#6B7280]",
			children: hint
		}) : null
	]
});
var SplashScreen$1 = () => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
	className: "relative min-h-[100dvh] bg-[#0B0A10] text-white flex flex-col items-center justify-center px-6 overflow-hidden",
	role: "status",
	"aria-live": "polite",
	children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
		"aria-hidden": "true",
		className: "pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(229,62,77,0.38)_0%,rgba(165,24,46,0.14)_40%,transparent_72%)] blur-3xl"
	}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative z-10 flex flex-col items-center text-center space-y-5 max-w-xs w-full",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative flex items-center justify-center",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					"aria-hidden": "true",
					className: "absolute -inset-7 rounded-full border border-[#E53E4D]/30 shadow-[0_0_50px_rgba(229,62,77,0.28)]"
				}), /* @__PURE__ */ import_jsx_runtime.jsx(OylLogoMark, { size: 74 })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-1",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-3xl font-bold tracking-[0.26em] uppercase text-white",
					children: "OYL"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-white/80 tracking-[0.12em]",
					children: "Own Your Life"
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "w-52 space-y-2.5 pt-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-[11px] text-white/70 tracking-[0.04em]",
					children: "Loading your journey..."
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "h-1.5 w-full rounded-full bg-white/15 overflow-hidden",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-full w-1/2 rounded-full bg-gradient-to-r from-[#C92F3A] via-[#E53E4D] to-[#FF6B78] oyl-splash-bar" })
				})]
			})
		]
	})]
});
var LevelUpOverlay = ({ title, subtitle, badgeText, onDismiss }) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
	className: "fixed inset-0 z-50 bg-[#0B0A10]/92 flex items-center justify-center p-5 backdrop-blur-sm",
	role: "dialog",
	"aria-modal": "true",
	"aria-label": title,
	onClick: onDismiss,
	children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative w-full max-w-sm rounded-3xl border border-[#FBBF24]/25 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.34),rgba(58,20,28,0.92)_42%,#0D0C12_100%)] p-7 text-center text-white shadow-[0_24px_60px_rgba(0,0,0,0.62)] space-y-5 oyl-fade-up",
		onClick: (e) => e.stopPropagation(),
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				onClick: onDismiss,
				"aria-label": "Close level up celebration",
				className: "absolute top-3.5 right-3.5 flex h-11 w-11 items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D]",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-b from-[#FBBF24]/30 to-[#F59E0B]/10 border border-[#FBBF24]/50 text-[#FCD34D] shadow-[0_0_55px_rgba(245,158,11,0.45)]",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "w-12 h-12 drop-shadow-[0_2px_10px_rgba(251,191,36,0.55)]" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-1.5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "font-fantasy text-3xl font-semibold tracking-wide text-[#FCD34D] drop-shadow-[0_2px_14px_rgba(245,158,11,0.35)]",
						children: "Level Up!"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-xl font-bold text-white",
						children: title
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm font-medium text-[#FDE68A]",
						children: subtitle
					}),
					badgeText && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "pt-1 font-mono text-base font-bold tabular-nums text-[#FCD34D]",
						children: badgeText
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
				onClick: onDismiss,
				size: "lg",
				className: "w-full rounded-full",
				children: ["Continue", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4" })]
			})
		]
	})
});
// src/hooks/useOnlineStatus.ts
function useOnlineStatus() {
	const [isOnline, setIsOnline] = import_react.useState(typeof navigator !== "undefined" ? navigator.onLine : true);
	import_react.useEffect(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/components/OfflineIndicator.tsx
var OfflineIndicator = () => {
	if (useOnlineStatus()) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		role: "status",
		"aria-live": "polite",
		className: "fixed bottom-20 lg:bottom-5 left-4 z-40 flex items-center gap-2 rounded-lg border border-[#F5D0A9] bg-[#FFFBEB] px-3 py-2 text-xs font-medium text-[#92400E] shadow-[0_8px_24px_rgba(17,17,17,0.12)]",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(WifiOff, {
			className: "w-3.5 h-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Offline — all data saves locally on this device." })]
	});
};
// src/engine/progression.ts
var ATTRIBUTE_DEFINITIONS = [
	{
		key: "intelligence",
		name: "Intelligence",
		shortName: "INT",
		description: "Analytical reasoning, problem solving, and cognitive sharpness."
	},
	{
		key: "knowledge",
		name: "Knowledge",
		shortName: "KNW",
		description: "Breadth and depth of studied concepts, reading, and retained notes."
	},
	{
		key: "physical_fitness",
		name: "Physical Fitness",
		shortName: "PHY",
		description: "Strength, endurance, mobility, daily movement, and recovery."
	},
	{
		key: "discipline",
		name: "Discipline",
		shortName: "DSC",
		description: "Consistency in daily habits, commitments, and self-command."
	},
	{
		key: "skills",
		name: "Skills",
		shortName: "SKL",
		description: "Practical mastery built through deliberate practice and projects."
	},
	{
		key: "financial_intelligence",
		name: "Financial Intelligence",
		shortName: "FIN",
		description: "Cashflow awareness, saving discipline, and business literacy."
	},
	{
		key: "social_intelligence",
		name: "Social Intelligence",
		shortName: "SOC",
		description: "Communication clarity, presence, empathy, and persuasion."
	},
	{
		key: "mental_strength",
		name: "Mental Strength",
		shortName: "MNT",
		description: "Emotional regulation, resilience under pressure, and self-awareness."
	},
	{
		key: "creativity",
		name: "Creativity",
		shortName: "CRT",
		description: "Original thinking, synthesis of ideas, and creative output."
	},
	{
		key: "productivity",
		name: "Productivity",
		shortName: "PRD",
		description: "Focused execution, planning, and high-leverage output."
	}
];
var VALID_ATTRIBUTE_KEYS = new Set(ATTRIBUTE_DEFINITIONS.map((d) => d.key));
var DIFFICULTY_XP = {
	easy: 25,
	medium: 50,
	hard: 100,
	elite: 200
};
/**
* Character Level progression (preserved from OYL repo):
* Level 1 starts at 0 XP.
* Each subsequent level N requires 100 * N XP.
* Total XP to reach Level L = 50 * L * (L - 1).
*/
function getLevelInfo(totalXp) {
	const safeXp = Math.max(0, Math.floor(totalXp));
	let level = 1;
	while (50 * (level + 1) * level <= safeXp) level++;
	const currentLevelFloor = 50 * level * (level - 1);
	const nextLevelCeiling = 50 * (level + 1) * level;
	const xpIntoLevel = safeXp - currentLevelFloor;
	const xpForNextLevel = nextLevelCeiling - currentLevelFloor;
	const progressPercent = Math.min(100, Math.round(xpIntoLevel / xpForNextLevel * 100));
	return {
		level,
		totalXp: safeXp,
		xpIntoLevel,
		xpForNextLevel,
		progressPercent,
		rankTitle: getRankTitle(level)
	};
}
function getRankTitle(level) {
	if (level >= 50) return "Sovereign";
	if (level >= 35) return "Architect";
	if (level >= 25) return "Vanguard";
	if (level >= 15) return "Adept";
	if (level >= 10) return "Practitioner";
	if (level >= 5) return "Apprentice";
	return "Initiate";
}
function getAttributeLevelInfo(score) {
	const safeScore = Math.max(0, Math.floor(score));
	let level = 1;
	while (25 * (level + 1) * level <= safeScore) level++;
	const floor = 25 * level * (level - 1);
	const ceiling = 25 * (level + 1) * level;
	const intoLevel = safeScore - floor;
	const needed = ceiling - floor;
	const progressPercent = Math.min(100, Math.round(intoLevel / needed * 100));
	return {
		level,
		score: safeScore,
		intoLevel,
		needed,
		progressPercent
	};
}
function getTodayDateString() {
	const now = /* @__PURE__ */ new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function getPastDateString(daysAgo) {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() - daysAgo);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function getDefaultStreakFreezeState() {
	return {
		available: 0,
		maxCapacity: 3,
		frozenDates: [],
		earnedMilestoneIds: [],
		armedForMissedDay: false
	};
}
function normalizeStreakFreezeState(state) {
	const maxCapacity = typeof state?.maxCapacity === "number" && Number.isInteger(state.maxCapacity) && state.maxCapacity >= 1 && state.maxCapacity <= 100 ? state.maxCapacity : 3;
	return {
		available: typeof state?.available === "number" && Number.isFinite(state.available) ? Math.max(0, Math.min(maxCapacity, Math.floor(state.available))) : 0,
		maxCapacity,
		frozenDates: Array.isArray(state?.frozenDates) ? Array.from(new Set(state.frozenDates.filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)))) : [],
		earnedMilestoneIds: Array.isArray(state?.earnedMilestoneIds) ? Array.from(new Set(state.earnedMilestoneIds.filter((id) => typeof id === "string" && id.trim().length > 0))) : [],
		armedForMissedDay: Boolean(state?.armedForMissedDay),
		lastUpdatedAt: typeof state?.lastUpdatedAt === "string" ? state.lastUpdatedAt : void 0
	};
}
function computeStreak(activeDates, frozenDates = []) {
	const activeSet = new Set(activeDates);
	const frozenSet = new Set(frozenDates);
	const today = getTodayDateString();
	const yesterday = getPastDateString(1);
	let startOffset = 0;
	if (activeSet.has(today) || frozenSet.has(today)) startOffset = 0;
	else if (activeSet.has(yesterday) || frozenSet.has(yesterday)) startOffset = 1;
	else return 0;
	let streak = 0;
	let offset = startOffset;
	let steps = 0;
	while (steps < 3650) {
		const dateStr = getPastDateString(offset);
		if (activeSet.has(dateStr)) streak++;
		else if (!frozenSet.has(dateStr)) break;
		offset++;
		steps++;
	}
	return streak;
}
var STREAK_FREEZE_MILESTONES = [
	{
		id: "first_activity",
		label: "First Check-In Shield",
		requirementLabel: "Complete 1 habit or earn XP",
		check: (m) => m.habitLogsCount >= 1 || m.totalXp > 0,
		progress: (m) => ({
			current: Math.min(1, m.habitLogsCount + (m.totalXp > 0 ? 1 : 0)),
			target: 1,
			unit: "check-in"
		})
	},
	{
		id: "streak_3",
		label: "3-Day Streak Shield",
		requirementLabel: "Reach a 3-day streak",
		check: (m) => m.streak >= 3,
		progress: (m) => ({
			current: Math.min(3, m.streak),
			target: 3,
			unit: "days"
		})
	},
	{
		id: "habits_10",
		label: "10 Habits Shield",
		requirementLabel: "Complete 10 habit check-ins",
		check: (m) => m.habitLogsCount >= 10,
		progress: (m) => ({
			current: Math.min(10, m.habitLogsCount),
			target: 10,
			unit: "habits"
		})
	},
	{
		id: "streak_7",
		label: "7-Day Streak Shield",
		requirementLabel: "Reach a 7-day streak",
		check: (m) => m.streak >= 7,
		progress: (m) => ({
			current: Math.min(7, m.streak),
			target: 7,
			unit: "days"
		})
	},
	{
		id: "habits_25",
		label: "25 Habits Shield",
		requirementLabel: "Complete 25 habit check-ins",
		check: (m) => m.habitLogsCount >= 25,
		progress: (m) => ({
			current: Math.min(25, m.habitLogsCount),
			target: 25,
			unit: "habits"
		})
	},
	{
		id: "streak_14",
		label: "14-Day Streak Shield",
		requirementLabel: "Reach a 14-day streak",
		check: (m) => m.streak >= 14,
		progress: (m) => ({
			current: Math.min(14, m.streak),
			target: 14,
			unit: "days"
		})
	},
	{
		id: "xp_1500",
		label: "1,500 XP Shield",
		requirementLabel: "Earn 1,500 total XP",
		check: (m) => m.totalXp >= 1500,
		progress: (m) => ({
			current: Math.min(1500, m.totalXp),
			target: 1500,
			unit: "XP"
		})
	},
	{
		id: "streak_30",
		label: "30-Day Streak Shield",
		requirementLabel: "Reach a 30-day streak",
		check: (m) => m.streak >= 30,
		progress: (m) => ({
			current: Math.min(30, m.streak),
			target: 30,
			unit: "days"
		})
	},
	{
		id: "habits_50",
		label: "50 Habits Shield",
		requirementLabel: "Complete 50 habit check-ins",
		check: (m) => m.habitLogsCount >= 50,
		progress: (m) => ({
			current: Math.min(50, m.habitLogsCount),
			target: 50,
			unit: "habits"
		})
	},
	{
		id: "xp_3500",
		label: "3,500 XP Shield",
		requirementLabel: "Earn 3,500 total XP",
		check: (m) => m.totalXp >= 3500,
		progress: (m) => ({
			current: Math.min(3500, m.totalXp),
			target: 3500,
			unit: "XP"
		})
	}
];
function evaluateStreakFreezeRewards(state, metrics, nowIso = (/* @__PURE__ */ new Date()).toISOString()) {
	const current = normalizeStreakFreezeState(state);
	const earnedSet = new Set(current.earnedMilestoneIds);
	let nextAvailable = current.available;
	const newlyEarnedLabels = [];
	for (const milestone of STREAK_FREEZE_MILESTONES) {
		if (nextAvailable >= current.maxCapacity) break;
		if (earnedSet.has(milestone.id)) continue;
		if (milestone.check(metrics)) {
			nextAvailable += 1;
			earnedSet.add(milestone.id);
			newlyEarnedLabels.push(milestone.label);
		}
	}
	if (newlyEarnedLabels.length === 0) return {
		nextState: current,
		earnedCount: 0,
		newlyEarnedLabels: []
	};
	return {
		nextState: {
			...current,
			available: nextAvailable,
			earnedMilestoneIds: Array.from(earnedSet),
			lastUpdatedAt: nowIso
		},
		earnedCount: newlyEarnedLabels.length,
		newlyEarnedLabels
	};
}
function isValidIsoCalendarDate(dateStr) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
	const [y, m, d] = dateStr.split("-").map(Number);
	const dt = new Date(Date.UTC(y, m - 1, d));
	return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}
function activateStreakFreeze(state, targetDate = getTodayDateString(), nowIso = (/* @__PURE__ */ new Date()).toISOString()) {
	const current = normalizeStreakFreezeState(state);
	if (!isValidIsoCalendarDate(targetDate)) return {
		nextState: current,
		activated: false,
		reason: "Invalid target date."
	};
	if (current.available <= 0) return {
		nextState: current,
		activated: false,
		reason: "No Streak Freezes available yet."
	};
	if (current.frozenDates.includes(targetDate)) return {
		nextState: current,
		activated: false,
		reason: "This day is already protected."
	};
	return {
		nextState: {
			...current,
			available: current.available - 1,
			frozenDates: [targetDate, ...current.frozenDates],
			lastUpdatedAt: nowIso
		},
		activated: true
	};
}
function toggleStreakFreezeAutoArm(state, nowIso = (/* @__PURE__ */ new Date()).toISOString()) {
	const current = normalizeStreakFreezeState(state);
	return {
		...current,
		armedForMissedDay: !current.armedForMissedDay,
		lastUpdatedAt: nowIso
	};
}
function getStreakProtectionStatus(activeDates, streakFreeze, metrics) {
	const normalized = normalizeStreakFreezeState(streakFreeze);
	const activeSet = new Set(activeDates);
	const frozenSet = new Set(normalized.frozenDates);
	const todayDate = getTodayDateString();
	const yesterdayDate = getPastDateString(1);
	const isTodayActive = activeSet.has(todayDate);
	const isTodayFrozen = frozenSet.has(todayDate);
	const isYesterdayActive = activeSet.has(yesterdayDate);
	const isYesterdayFrozen = frozenSet.has(yesterdayDate);
	const currentStreak = computeStreak(activeDates, normalized.frozenDates);
	const rescuableStreak = !isYesterdayActive && !isYesterdayFrozen ? computeStreak(activeDates, [...normalized.frozenDates, yesterdayDate]) : currentStreak;
	const canRescueYesterday = normalized.available > 0 && !isYesterdayActive && !isYesterdayFrozen && rescuableStreak > currentStreak;
	const canProtectToday = normalized.available > 0 && !isTodayActive && !isTodayFrozen && currentStreak > 0;
	const earnedSet = new Set(normalized.earnedMilestoneIds);
	const nextMilestone = STREAK_FREEZE_MILESTONES.find((m) => !earnedSet.has(m.id));
	const nextMilestoneHint = normalized.available >= normalized.maxCapacity ? `Capacity full (${normalized.available}/${normalized.maxCapacity})` : nextMilestone ? `Next freeze: ${nextMilestone.requirementLabel}` : `All milestone freezes collected`;
	let nextMilestoneProgressLabel = null;
	let nextMilestonePercent = normalized.available >= normalized.maxCapacity ? 100 : 0;
	if (normalized.available < normalized.maxCapacity && nextMilestone?.progress && metrics) {
		const p = nextMilestone.progress({
			totalXp: metrics.totalXp,
			habitLogsCount: metrics.habitLogsCount,
			streak: currentStreak
		});
		nextMilestoneProgressLabel = `${p.current.toLocaleString()} / ${p.target.toLocaleString()} ${p.unit} to next freeze`;
		nextMilestonePercent = Math.min(100, Math.round(p.current / Math.max(1, p.target) * 100));
	}
	return {
		available: normalized.available,
		maxCapacity: normalized.maxCapacity,
		armedForMissedDay: Boolean(normalized.armedForMissedDay),
		frozenDates: normalized.frozenDates,
		currentStreak,
		isTodayActive,
		isTodayFrozen,
		isYesterdayActive,
		isYesterdayFrozen,
		canRescueYesterday,
		rescuableStreak,
		canProtectToday,
		nextMilestoneHint,
		nextMilestoneProgressLabel,
		nextMilestonePercent,
		todayDate,
		yesterdayDate
	};
}
function evaluateAchievements(params) {
	return [
		{
			id: "first_xp",
			title: "First Step",
			description: "Earn your first XP through a completed activity.",
			unlocked: params.totalXp > 0
		},
		{
			id: "streak_3",
			title: "Momentum",
			description: "Maintain a 3-day active streak.",
			unlocked: params.streak >= 3
		},
		{
			id: "streak_7",
			title: "Iron Week",
			description: "Maintain a 7-day active streak.",
			unlocked: params.streak >= 7
		},
		{
			id: "level_5",
			title: "Apprentice Rank",
			description: "Reach Character Level 5.",
			unlocked: params.level >= 5
		},
		{
			id: "level_10",
			title: "Practitioner Rank",
			description: "Reach Character Level 10.",
			unlocked: params.level >= 10
		},
		{
			id: "missions_10",
			title: "Executor",
			description: "Complete 10 quests.",
			unlocked: params.completedMissions >= 10
		},
		{
			id: "goals_3",
			title: "Target Locked",
			description: "Complete 3 personal goals.",
			unlocked: params.completedGoals >= 3
		},
		{
			id: "habits_25",
			title: "Disciplined",
			description: "Log 25 habit completions.",
			unlocked: params.habitLogsCount >= 25
		},
		{
			id: "journal_7",
			title: "Self-Aware",
			description: "Write 7 reflection journal entries.",
			unlocked: params.journalCount >= 7
		}
	];
}
function getAttributeName(key) {
	return ATTRIBUTE_DEFINITIONS.find((a) => a.key === key)?.name ?? key;
}
var QUEST_LIBRARY = [
	{
		key: "q_morning_anchor",
		title: "Complete one morning habit before checking messages",
		description: "Protect the first 20 minutes of your day for an intentional action.",
		type: "daily",
		category: "Discipline",
		difficulty: "easy",
		attributeKey: "discipline"
	},
	{
		key: "q_deep_study",
		title: "25-minute focused study with written recall notes",
		description: "Pick one concept, put distractions away, and write three key takeaways in your own words.",
		type: "learning",
		category: "Learning",
		difficulty: "medium",
		attributeKey: "knowledge"
	},
	{
		key: "q_brisk_walk",
		title: "Walk outdoors for 30 minutes without skipping recovery",
		description: "Steady low-impact movement improves clarity, mood, and daily energy.",
		type: "fitness",
		category: "Physical Fitness",
		difficulty: "easy",
		attributeKey: "physical_fitness"
	},
	{
		key: "q_expense_audit",
		title: "Log every income and expense entry from this week",
		description: "Build clear cashflow awareness with zero judgment—only accurate numbers.",
		type: "weekly",
		category: "Finance",
		difficulty: "medium",
		attributeKey: "financial_intelligence"
	},
	{
		key: "q_skill_sprint",
		title: "Run a 45-minute deliberate skill practice block",
		description: "Focus on the hardest sub-skill inside your active roadmap.",
		type: "personal",
		category: "Skills",
		difficulty: "medium",
		attributeKey: "skills"
	},
	{
		key: "q_evening_reflection",
		title: "Write a 3-sentence honest reflection before sleep",
		description: "Capture one win, one friction point, and one realistic adjustment for tomorrow.",
		type: "daily",
		category: "Mental Strength",
		difficulty: "easy",
		attributeKey: "mental_strength"
	},
	{
		key: "q_clear_talk",
		title: "Have one thoughtful, distraction-free conversation",
		description: "Listen fully without preparing your reply early and ask one follow-up question.",
		type: "personal",
		category: "Social",
		difficulty: "easy",
		attributeKey: "social_intelligence"
	},
	{
		key: "q_idea_sketch",
		title: "Draft one rough creative outline or prototype",
		description: "Move an idea out of your head and into concrete form without aiming for perfection.",
		type: "personal",
		category: "Creativity",
		difficulty: "medium",
		attributeKey: "creativity"
	},
	{
		key: "q_priority_block",
		title: "Finish your single highest-leverage task before noon",
		description: "Choose the outcome that makes the rest of today calmer and easier.",
		type: "daily",
		category: "Productivity",
		difficulty: "hard",
		attributeKey: "productivity"
	},
	{
		key: "q_problem_breakdown",
		title: "Break a complex problem into three smaller steps",
		description: "Write the bottleneck clearly, test one assumption, and decide the next concrete action.",
		type: "learning",
		category: "Intelligence",
		difficulty: "medium",
		attributeKey: "intelligence"
	}
];
function getSuggestedQuests(selectedAreas) {
	if (!selectedAreas || selectedAreas.length === 0) return QUEST_LIBRARY.slice(0, 4);
	const preferred = QUEST_LIBRARY.filter((q) => selectedAreas.includes(q.attributeKey));
	const fallback = QUEST_LIBRARY.filter((q) => !selectedAreas.includes(q.attributeKey));
	return [...preferred, ...fallback].slice(0, 4);
}
// src/db/indexedDb.ts
var DB_NAME = "evolve_personal_os_db";
var DB_VERSION = 1;
var STORE_NAME = "app_state";
var STATE_KEY = "snapshot_v1";
var PREFS_STORAGE_KEY = "evolve_preferences_v1";
var SUPPORTED_SNAPSHOT_VERSIONS = [1];
var DEFAULT_PREFERENCES = {
	displayName: "Operator",
	motto: "Own your life. Build steady progress.",
	dailyXpTarget: 150,
	currencySymbol: "$",
	aiApiEndpoint: "",
	aiModel: "",
	aiApiKeyConfigured: false,
	onboardingCompleted: false,
	selectedLifeAreas: [
		"discipline",
		"knowledge",
		"physical_fitness",
		"productivity"
	],
	avatarInitial: "O"
};
var REQUIRED_ARRAY_FIELDS = [
	"attributes",
	"attributeHistory",
	"xpEvents",
	"goals",
	"dailyPlanTasks",
	"weeklyReviews",
	"habits",
	"habitLogs",
	"missions",
	"studySessions",
	"readingItems",
	"knowledgeNotes",
	"workouts",
	"physicalLogs",
	"skills",
	"financeEntries",
	"savingsGoals",
	"businessIdeas",
	"journalEntries",
	"personalChallenges"
];
var OPTIONAL_ARRAY_FIELDS = [
	"learningSubjects",
	"learningObjectives",
	"levelHistory",
	"achievementUnlocks"
];
var ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function isPlainObject(value) {
	return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}
function isNonEmptyString(value) {
	return typeof value === "string" && value.trim().length > 0;
}
function isValidCalendarDate(value) {
	if (!ISO_DATE_RE.test(value)) return false;
	const [y, m, d] = value.split("-").map(Number);
	const dt = new Date(Date.UTC(y, m - 1, d));
	return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}
function isValidTimestamp(value) {
	if (!value.trim()) return false;
	return !Number.isNaN(Date.parse(value));
}
function getUtf8ByteLength(text) {
	if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(text).byteLength;
	return text.length;
}
function ensureUniqueRecordIds(items, fieldName) {
	const ids = /* @__PURE__ */ new Set();
	for (let i = 0; i < items.length; i++) {
		const raw = items[i];
		if (!isPlainObject(raw)) throw new Error(`Backup field "${fieldName}" contains a non-object record at index ${i}.`);
		if (!isNonEmptyString(raw.id)) throw new Error(`Backup field "${fieldName}" contains a missing or invalid record ID at index ${i}.`);
		if (ids.has(raw.id)) throw new Error(`Backup field "${fieldName}" contains duplicate ID "${raw.id}".`);
		ids.add(raw.id);
	}
	return ids;
}
function assertOptionalDate(value, fieldLabel) {
	if (value === void 0 || value === "") return;
	if (typeof value !== "string" || !isValidCalendarDate(value)) throw new Error(`Backup field "${fieldLabel}" contains an invalid date: ${String(value)}.`);
}
function assertOptionalTimestamp(value, fieldLabel) {
	if (value === void 0 || value === "") return;
	if (typeof value !== "string" || !isValidTimestamp(value)) throw new Error(`Backup field "${fieldLabel}" contains an invalid timestamp: ${String(value)}.`);
}
function assertNumberInRange(value, fieldLabel, min, max) {
	if (typeof value !== "number" || !Number.isFinite(value) || value < min || max !== void 0 && value > max) {
		const range = max !== void 0 ? `${min}–${max}` : `>= ${min}`;
		throw new Error(`Backup field "${fieldLabel}" must be a finite number in range ${range}.`);
	}
}
function loadPreferences() {
	try {
		if (typeof localStorage === "undefined") return { ...DEFAULT_PREFERENCES };
		const raw = localStorage.getItem(PREFS_STORAGE_KEY);
		if (!raw) return { ...DEFAULT_PREFERENCES };
		const parsed = JSON.parse(raw);
		if (!isPlainObject(parsed)) return { ...DEFAULT_PREFERENCES };
		const prefs = parsed;
		return {
			...DEFAULT_PREFERENCES,
			...prefs,
			selectedLifeAreas: Array.isArray(prefs.selectedLifeAreas) ? prefs.selectedLifeAreas.filter((k) => VALID_ATTRIBUTE_KEYS.has(String(k))) : DEFAULT_PREFERENCES.selectedLifeAreas
		};
	} catch {
		return { ...DEFAULT_PREFERENCES };
	}
}
function savePreferences(prefs) {
	try {
		if (typeof localStorage === "undefined") return;
		localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
	} catch {}
}
function clearPreferences() {
	try {
		if (typeof localStorage === "undefined") return;
		localStorage.removeItem(PREFS_STORAGE_KEY);
	} catch {}
}
function createEmptySnapshot(overrides) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	return {
		version: 1,
		exportedAt: now,
		preferences: {
			...loadPreferences(),
			...overrides
		},
		attributes: ATTRIBUTE_DEFINITIONS.map((def) => ({
			key: def.key,
			score: 0,
			updatedAt: now
		})),
		attributeHistory: [],
		xpEvents: [],
		goals: [],
		dailyPlanTasks: [],
		weeklyReviews: [],
		habits: [],
		habitLogs: [],
		missions: [],
		studySessions: [],
		learningSubjects: [],
		learningObjectives: [],
		readingItems: [],
		knowledgeNotes: [],
		workouts: [],
		physicalLogs: [],
		skills: [],
		financeEntries: [],
		savingsGoals: [],
		businessIdeas: [],
		journalEntries: [],
		personalChallenges: [],
		levelHistory: [],
		achievementUnlocks: [],
		streakFreeze: getDefaultStreakFreezeState()
	};
}
function openDatabase() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("IndexedDB is unavailable in this browser context."));
			return;
		}
		let settled = false;
		let request;
		try {
			request = indexedDB.open(DB_NAME, DB_VERSION);
		} catch (err) {
			reject(err instanceof Error ? err : /* @__PURE__ */ new Error("Unable to initialize IndexedDB request."));
			return;
		}
		request.onupgradeneeded = () => {
			const db = request.result;
			if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
		};
		request.onblocked = () => {
			if (!settled) {
				settled = true;
				reject(/* @__PURE__ */ new Error("Local database connection is blocked by another open tab or window. Close duplicate tabs and retry."));
			}
		};
		request.onsuccess = () => {
			const db = request.result;
			db.onversionchange = () => {
				try {
					db.close();
				} catch {}
			};
			if (settled) {
				try {
					db.close();
				} catch {}
				return;
			}
			settled = true;
			resolve(db);
		};
		request.onerror = () => {
			if (!settled) {
				settled = true;
				reject(request.error ?? /* @__PURE__ */ new Error("Unable to open local IndexedDB database."));
			}
		};
	});
}
function safeCloseDb(db) {
	if (!db) return;
	try {
		db.close();
	} catch {}
}
/**
* Validates and normalizes an imported or stored JSON payload strictly before any DB write.
* Prevents corrupted, wrong-version, duplicate-ID, or cross-reference-broken backups from overwriting user data.
*/
function validateAndNormalizeSnapshot(raw) {
	if (!isPlainObject(raw)) throw new Error("Backup must be a valid JSON object.");
	const obj = raw;
	if (obj.version !== void 0) {
		if (typeof obj.version !== "number" || !Number.isInteger(obj.version) || !SUPPORTED_SNAPSHOT_VERSIONS.includes(obj.version)) throw new Error(`Unsupported backup version: ${String(obj.version)}. Expected version 1.`);
	}
	assertOptionalTimestamp(obj.exportedAt, "exportedAt");
	if (obj.preferences !== void 0 && !isPlainObject(obj.preferences)) throw new Error("Backup field \"preferences\" must be an object.");
	if (isPlainObject(obj.preferences)) {
		const p = obj.preferences;
		if (p.displayName !== void 0 && typeof p.displayName !== "string") throw new Error("Backup preference \"displayName\" must be a string.");
		if (p.motto !== void 0 && typeof p.motto !== "string") throw new Error("Backup preference \"motto\" must be a string.");
		if (p.currencySymbol !== void 0 && typeof p.currencySymbol !== "string") throw new Error("Backup preference \"currencySymbol\" must be a string.");
		if (p.dailyXpTarget !== void 0) assertNumberInRange(p.dailyXpTarget, "preferences.dailyXpTarget", 25, 1e5);
		if (p.selectedLifeAreas !== void 0 && !Array.isArray(p.selectedLifeAreas)) throw new Error("Backup preference \"selectedLifeAreas\" must be an array.");
		if (p.avatarPreset !== void 0 && typeof p.avatarPreset !== "string") throw new Error("Backup preference \"avatarPreset\" must be a string.");
		if (p.avatarDataUrl !== void 0 && p.avatarDataUrl !== "" && !isValidAvatarDataUrl(p.avatarDataUrl)) throw new Error("Backup preference \"avatarDataUrl\" must be a valid local JPG/PNG/WebP image.");
	}
	if (!Array.isArray(obj.attributes) || obj.attributes.length === 0) throw new Error("Backup is missing a valid attributes list.");
	const seenAttrKeys = /* @__PURE__ */ new Set();
	for (const attr of obj.attributes) {
		if (!isPlainObject(attr)) throw new Error("Backup contains a malformed attribute entry.");
		if (typeof attr.key !== "string" || !VALID_ATTRIBUTE_KEYS.has(attr.key)) throw new Error(`Backup contains unknown attribute key: ${String(attr.key)}.`);
		if (seenAttrKeys.has(attr.key)) throw new Error(`Backup contains duplicate attribute key: ${attr.key}.`);
		seenAttrKeys.add(attr.key);
		assertNumberInRange(attr.score, `attributes.${attr.key}.score`, 0);
		assertOptionalTimestamp(attr.updatedAt, `attributes.${attr.key}.updatedAt`);
	}
	for (const field of REQUIRED_ARRAY_FIELDS) if (obj[field] !== void 0 && !Array.isArray(obj[field])) throw new Error(`Backup field "${field}" must be an array.`);
	for (const field of OPTIONAL_ARRAY_FIELDS) if (obj[field] !== void 0 && !Array.isArray(obj[field])) throw new Error(`Backup field "${field}" must be an array.`);
	if (Array.isArray(obj.learningSubjects)) {
		for (let i = 0; i < obj.learningSubjects.length; i++) if (!isNonEmptyString(obj.learningSubjects[i])) throw new Error(`Backup field "learningSubjects" contains an invalid entry at index ${i}.`);
	}
	const habitsArr = obj.habits ?? [];
	const habitIds = ensureUniqueRecordIds(habitsArr, "habits");
	for (const h of habitsArr) {
		const rec = h;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup habit is missing a title.");
		if (rec.attributeKey !== void 0 && (typeof rec.attributeKey !== "string" || !VALID_ATTRIBUTE_KEYS.has(rec.attributeKey))) throw new Error(`Backup habit "${String(rec.id)}" has an unknown attribute key.`);
		if (rec.xpReward !== void 0) assertNumberInRange(rec.xpReward, `habits.${String(rec.id)}.xpReward`, 0, 1e4);
		if (rec.targetDaysPerWeek !== void 0) assertNumberInRange(rec.targetDaysPerWeek, `habits.${String(rec.id)}.targetDaysPerWeek`, 1, 7);
		if (rec.archived !== void 0 && typeof rec.archived !== "boolean") throw new Error(`Backup habit "${String(rec.id)}" has an invalid archived flag.`);
		assertOptionalTimestamp(rec.createdAt, `habits.${String(rec.id)}.createdAt`);
	}
	const habitLogsArr = obj.habitLogs ?? [];
	ensureUniqueRecordIds(habitLogsArr, "habitLogs");
	for (const log of habitLogsArr) {
		const rec = log;
		if (!isNonEmptyString(rec.habitId) || !habitIds.has(rec.habitId)) throw new Error(`Backup habit log "${String(rec.id)}" references missing habit "${String(rec.habitId)}".`);
		assertOptionalDate(rec.date, `habitLogs.${String(rec.id)}.date`);
		if (typeof rec.completed !== "boolean") throw new Error(`Backup habit log "${String(rec.id)}" has an invalid completed flag.`);
		if (rec.skipped !== void 0 && typeof rec.skipped !== "boolean") throw new Error(`Backup habit log "${String(rec.id)}" has an invalid skipped flag.`);
		assertOptionalTimestamp(rec.completedAt, `habitLogs.${String(rec.id)}.completedAt`);
	}
	const goalsArr = obj.goals ?? [];
	const goalIds = ensureUniqueRecordIds(goalsArr, "goals");
	for (const g of goalsArr) {
		const rec = g;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup goal is missing a title.");
		if (rec.progress !== void 0) assertNumberInRange(rec.progress, `goals.${String(rec.id)}.progress`, 0, 100);
		if (rec.completed !== void 0 && typeof rec.completed !== "boolean") throw new Error(`Backup goal "${String(rec.id)}" has an invalid completed flag.`);
		if (rec.archived !== void 0 && typeof rec.archived !== "boolean") throw new Error(`Backup goal "${String(rec.id)}" has an invalid archived flag.`);
		if (rec.status !== void 0 && ![
			"not_started",
			"active",
			"paused",
			"completed"
		].includes(String(rec.status))) throw new Error(`Backup goal "${String(rec.id)}" has an unsupported status: ${String(rec.status)}.`);
		assertOptionalDate(rec.targetDate, `goals.${String(rec.id)}.targetDate`);
		assertOptionalTimestamp(rec.createdAt, `goals.${String(rec.id)}.createdAt`);
		assertOptionalTimestamp(rec.completedAt, `goals.${String(rec.id)}.completedAt`);
		if (rec.milestones !== void 0) {
			if (!Array.isArray(rec.milestones)) throw new Error(`Backup goal "${String(rec.id)}" milestones must be an array.`);
			ensureUniqueRecordIds(rec.milestones, `goals.${String(rec.id)}.milestones`);
		}
	}
	const tasksArr = obj.dailyPlanTasks ?? [];
	ensureUniqueRecordIds(tasksArr, "dailyPlanTasks");
	for (const t of tasksArr) {
		const rec = t;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup planner task is missing a title.");
		assertOptionalDate(rec.date, `dailyPlanTasks.${String(rec.id)}.date`);
		assertOptionalDate(rec.deadline, `dailyPlanTasks.${String(rec.id)}.deadline`);
		if (rec.priority !== void 0 && ![
			"low",
			"medium",
			"high"
		].includes(String(rec.priority))) throw new Error(`Backup planner task "${String(rec.id)}" has an invalid priority.`);
		if (rec.goalId !== void 0 && rec.goalId !== "") {
			if (typeof rec.goalId !== "string" || !goalIds.has(rec.goalId)) throw new Error(`Backup planner task "${String(rec.id)}" references missing goal "${String(rec.goalId)}".`);
		}
		assertOptionalTimestamp(rec.createdAt, `dailyPlanTasks.${String(rec.id)}.createdAt`);
	}
	const weeklyReviewsArr = obj.weeklyReviews ?? [];
	ensureUniqueRecordIds(weeklyReviewsArr, "weeklyReviews");
	for (const r of weeklyReviewsArr) {
		const rec = r;
		assertOptionalDate(rec.weekStartDate, `weeklyReviews.${String(rec.id)}.weekStartDate`);
		if (rec.rating !== void 0) assertNumberInRange(rec.rating, `weeklyReviews.${String(rec.id)}.rating`, 1, 5);
		assertOptionalTimestamp(rec.createdAt, `weeklyReviews.${String(rec.id)}.createdAt`);
	}
	const missionsArr = obj.missions ?? [];
	ensureUniqueRecordIds(missionsArr, "missions");
	for (const m of missionsArr) {
		const rec = m;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup mission is missing a title.");
		if (rec.xpReward !== void 0) assertNumberInRange(rec.xpReward, `missions.${String(rec.id)}.xpReward`, 0, 1e4);
		if (rec.attributeKey !== void 0 && (typeof rec.attributeKey !== "string" || !VALID_ATTRIBUTE_KEYS.has(rec.attributeKey))) throw new Error(`Backup mission "${String(rec.id)}" has an unknown attribute key.`);
		assertOptionalDate(rec.deadline, `missions.${String(rec.id)}.deadline`);
		assertOptionalTimestamp(rec.createdAt, `missions.${String(rec.id)}.createdAt`);
	}
	const studyArr = obj.studySessions ?? [];
	ensureUniqueRecordIds(studyArr, "studySessions");
	for (const s of studyArr) {
		const rec = s;
		if (!isNonEmptyString(rec.subject)) throw new Error("Backup study session is missing a subject.");
		if (rec.topic !== void 0 && typeof rec.topic !== "string") throw new Error(`Backup study session "${String(rec.id)}" has an invalid topic.`);
		assertNumberInRange(rec.durationMinutes, `studySessions.${String(rec.id)}.durationMinutes`, 1, 1440);
		assertOptionalDate(rec.date, `studySessions.${String(rec.id)}.date`);
		assertOptionalTimestamp(rec.createdAt, `studySessions.${String(rec.id)}.createdAt`);
	}
	const learningObjArr = obj.learningObjectives ?? [];
	ensureUniqueRecordIds(learningObjArr, "learningObjectives");
	for (const lo of learningObjArr) {
		const rec = lo;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup learning objective is missing a title.");
		if (!isNonEmptyString(rec.subject)) throw new Error("Backup learning objective is missing a subject.");
		if (rec.progress !== void 0) assertNumberInRange(rec.progress, `learningObjectives.${String(rec.id)}.progress`, 0, 100);
		assertOptionalDate(rec.targetDate, `learningObjectives.${String(rec.id)}.targetDate`);
		assertOptionalTimestamp(rec.createdAt, `learningObjectives.${String(rec.id)}.createdAt`);
		if (rec.milestones !== void 0) {
			if (!Array.isArray(rec.milestones)) throw new Error(`Backup learning objective "${String(rec.id)}" milestones must be an array.`);
			ensureUniqueRecordIds(rec.milestones, `learningObjectives.${String(rec.id)}.milestones`);
		}
	}
	const readingArr = obj.readingItems ?? [];
	ensureUniqueRecordIds(readingArr, "readingItems");
	for (const ri of readingArr) {
		const rec = ri;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup reading item is missing a title.");
		assertNumberInRange(rec.totalPages, `readingItems.${String(rec.id)}.totalPages`, 1);
		assertNumberInRange(rec.currentPage, `readingItems.${String(rec.id)}.currentPage`, 0, Number(rec.totalPages));
		assertOptionalTimestamp(rec.updatedAt, `readingItems.${String(rec.id)}.updatedAt`);
	}
	const notesArr = obj.knowledgeNotes ?? [];
	ensureUniqueRecordIds(notesArr, "knowledgeNotes");
	for (const kn of notesArr) {
		const rec = kn;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup knowledge note is missing a title.");
		assertOptionalTimestamp(rec.createdAt, `knowledgeNotes.${String(rec.id)}.createdAt`);
	}
	const workoutsArr = obj.workouts ?? [];
	ensureUniqueRecordIds(workoutsArr, "workouts");
	for (const w of workoutsArr) {
		const rec = w;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup workout is missing a title.");
		assertNumberInRange(rec.durationMinutes, `workouts.${String(rec.id)}.durationMinutes`, 1, 1440);
		assertOptionalDate(rec.date, `workouts.${String(rec.id)}.date`);
		assertOptionalTimestamp(rec.createdAt, `workouts.${String(rec.id)}.createdAt`);
	}
	const physLogsArr = obj.physicalLogs ?? [];
	ensureUniqueRecordIds(physLogsArr, "physicalLogs");
	for (const pl of physLogsArr) {
		const rec = pl;
		assertOptionalDate(rec.date, `physicalLogs.${String(rec.id)}.date`);
		assertNumberInRange(rec.steps, `physicalLogs.${String(rec.id)}.steps`, 0);
		assertNumberInRange(rec.sleepHours, `physicalLogs.${String(rec.id)}.sleepHours`, 0, 24);
		if (rec.weightKg !== void 0) assertNumberInRange(rec.weightKg, `physicalLogs.${String(rec.id)}.weightKg`, .1, 1e3);
		assertNumberInRange(rec.energyLevel, `physicalLogs.${String(rec.id)}.energyLevel`, 1, 5);
	}
	const skillsArr = obj.skills ?? [];
	ensureUniqueRecordIds(skillsArr, "skills");
	for (const sk of skillsArr) {
		const rec = sk;
		if (!isNonEmptyString(rec.name)) throw new Error("Backup skill is missing a name.");
		assertNumberInRange(rec.practiceMinutes, `skills.${String(rec.id)}.practiceMinutes`, 0);
		if (rec.notes !== void 0 && typeof rec.notes !== "string") throw new Error(`Backup skill "${String(rec.id)}" notes must be a string.`);
		if (rec.roadmap !== void 0) {
			if (!Array.isArray(rec.roadmap)) throw new Error(`Backup skill "${String(rec.id)}" roadmap must be an array.`);
			ensureUniqueRecordIds(rec.roadmap, `skills.${String(rec.id)}.roadmap`);
		}
		if (rec.projects !== void 0 && (!Array.isArray(rec.projects) || rec.projects.some((p) => typeof p !== "string"))) throw new Error(`Backup skill "${String(rec.id)}" projects must be an array of strings.`);
		assertOptionalTimestamp(rec.createdAt, `skills.${String(rec.id)}.createdAt`);
	}
	const financeArr = obj.financeEntries ?? [];
	ensureUniqueRecordIds(financeArr, "financeEntries");
	for (const fe of financeArr) {
		const rec = fe;
		if (rec.type !== "income" && rec.type !== "expense") throw new Error(`Backup finance entry "${String(rec.id)}" has an invalid type.`);
		assertNumberInRange(rec.amount, `financeEntries.${String(rec.id)}.amount`, 0);
		assertOptionalDate(rec.date, `financeEntries.${String(rec.id)}.date`);
		assertOptionalTimestamp(rec.createdAt, `financeEntries.${String(rec.id)}.createdAt`);
	}
	const savingsArr = obj.savingsGoals ?? [];
	ensureUniqueRecordIds(savingsArr, "savingsGoals");
	for (const sg of savingsArr) {
		const rec = sg;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup savings goal is missing a title.");
		assertNumberInRange(rec.targetAmount, `savingsGoals.${String(rec.id)}.targetAmount`, 0);
		assertNumberInRange(rec.currentAmount, `savingsGoals.${String(rec.id)}.currentAmount`, 0);
		assertOptionalDate(rec.deadline, `savingsGoals.${String(rec.id)}.deadline`);
		assertOptionalTimestamp(rec.createdAt, `savingsGoals.${String(rec.id)}.createdAt`);
	}
	const businessArr = obj.businessIdeas ?? [];
	ensureUniqueRecordIds(businessArr, "businessIdeas");
	for (const bi of businessArr) {
		const rec = bi;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup business idea is missing a title.");
		assertOptionalTimestamp(rec.createdAt, `businessIdeas.${String(rec.id)}.createdAt`);
	}
	const journalArr = obj.journalEntries ?? [];
	ensureUniqueRecordIds(journalArr, "journalEntries");
	for (const je of journalArr) {
		const rec = je;
		assertOptionalDate(rec.date, `journalEntries.${String(rec.id)}.date`);
		assertNumberInRange(rec.mood, `journalEntries.${String(rec.id)}.mood`, 1, 5);
		assertOptionalTimestamp(rec.createdAt, `journalEntries.${String(rec.id)}.createdAt`);
	}
	const challengesArr = obj.personalChallenges ?? [];
	ensureUniqueRecordIds(challengesArr, "personalChallenges");
	for (const ch of challengesArr) {
		const rec = ch;
		if (!isNonEmptyString(rec.title)) throw new Error("Backup challenge is missing a title.");
		assertNumberInRange(rec.durationDays, `personalChallenges.${String(rec.id)}.durationDays`, 1, 3650);
		assertNumberInRange(rec.completedDays, `personalChallenges.${String(rec.id)}.completedDays`, 0, Number(rec.durationDays));
		assertOptionalTimestamp(rec.createdAt, `personalChallenges.${String(rec.id)}.createdAt`);
	}
	const attrHistArr = obj.attributeHistory ?? [];
	ensureUniqueRecordIds(attrHistArr, "attributeHistory");
	for (const ah of attrHistArr) {
		const rec = ah;
		if (typeof rec.attributeKey !== "string" || !VALID_ATTRIBUTE_KEYS.has(rec.attributeKey)) throw new Error(`Backup attribute history "${String(rec.id)}" has an unknown attribute key.`);
		if (typeof rec.delta !== "number" || !Number.isFinite(rec.delta)) throw new Error(`Backup attribute history "${String(rec.id)}" has an invalid delta.`);
		assertOptionalTimestamp(rec.timestamp, `attributeHistory.${String(rec.id)}.timestamp`);
	}
	const xpArr = obj.xpEvents ?? [];
	const xpEventIds = ensureUniqueRecordIds(xpArr, "xpEvents");
	const seenIdempotencyKeys = /* @__PURE__ */ new Set();
	for (const ev of xpArr) {
		const e = ev;
		const isCorrection = e.sourceType === "correction";
		if (!isNonEmptyString(e.id) || !isNonEmptyString(e.sourceId) || typeof e.amount !== "number" || !Number.isFinite(e.amount) || !isCorrection && e.amount < 0) throw new Error("Backup contains an invalid XP event record.");
		if (e.attributeKey !== void 0 && (typeof e.attributeKey !== "string" || !VALID_ATTRIBUTE_KEYS.has(e.attributeKey))) throw new Error(`Backup XP event "${e.id}" has an unknown attribute key.`);
		if (e.idempotencyKey !== void 0) {
			if (!isNonEmptyString(e.idempotencyKey)) throw new Error(`Backup XP event "${e.id}" has an invalid idempotency key.`);
			if (seenIdempotencyKeys.has(e.idempotencyKey)) throw new Error(`Backup contains duplicate XP event idempotency key: "${e.idempotencyKey}".`);
			seenIdempotencyKeys.add(e.idempotencyKey);
		}
		if (e.correctionOfEventId !== void 0) {
			if (typeof e.correctionOfEventId !== "string" || !xpEventIds.has(e.correctionOfEventId)) throw new Error(`Backup XP correction "${e.id}" references missing event "${String(e.correctionOfEventId)}".`);
		}
		assertOptionalDate(e.localDate, `xpEvents.${e.id}.localDate`);
		assertOptionalTimestamp(e.timestamp, `xpEvents.${e.id}.timestamp`);
	}
	const levelHistArr = obj.levelHistory ?? [];
	ensureUniqueRecordIds(levelHistArr, "levelHistory");
	for (const lv of levelHistArr) {
		const rec = lv;
		assertNumberInRange(rec.previousLevel, `levelHistory.${String(rec.id)}.previousLevel`, 1);
		assertNumberInRange(rec.newLevel, `levelHistory.${String(rec.id)}.newLevel`, 1);
		if (xpEventIds.size > 0 && isNonEmptyString(rec.triggerEventId) && !xpEventIds.has(rec.triggerEventId)) throw new Error(`Backup level history "${String(rec.id)}" references missing XP event "${rec.triggerEventId}".`);
		assertOptionalDate(rec.localDate, `levelHistory.${String(rec.id)}.localDate`);
		assertOptionalTimestamp(rec.timestamp, `levelHistory.${String(rec.id)}.timestamp`);
	}
	const achUnlocksArr = obj.achievementUnlocks ?? [];
	ensureUniqueRecordIds(achUnlocksArr, "achievementUnlocks");
	for (const au of achUnlocksArr) {
		const rec = au;
		assertOptionalDate(rec.localDate, `achievementUnlocks.${String(rec.id)}.localDate`);
		assertOptionalTimestamp(rec.unlockedAt, `achievementUnlocks.${String(rec.id)}.unlockedAt`);
	}
	let normalizedStreakFreeze = getDefaultStreakFreezeState();
	if (obj.streakFreeze !== void 0) {
		if (!isPlainObject(obj.streakFreeze)) throw new Error("Backup field \"streakFreeze\" must be an object.");
		const sf = obj.streakFreeze;
		let maxCap = 3;
		if (sf.maxCapacity !== void 0) {
			if (typeof sf.maxCapacity !== "number" || !Number.isInteger(sf.maxCapacity) || sf.maxCapacity < 1 || sf.maxCapacity > 100) throw new Error("Backup field \"streakFreeze.maxCapacity\" must be an integer between 1 and 100.");
			maxCap = sf.maxCapacity;
		}
		if (sf.available !== void 0) {
			if (typeof sf.available !== "number" || !Number.isInteger(sf.available) || sf.available < 0 || sf.available > maxCap) throw new Error(`Backup field "streakFreeze.available" must be an integer in range 0–${maxCap}.`);
		}
		if (sf.frozenDates !== void 0) {
			if (!Array.isArray(sf.frozenDates)) throw new Error("Backup field \"streakFreeze.frozenDates\" must be an array.");
			for (let i = 0; i < sf.frozenDates.length; i++) {
				const dt = sf.frozenDates[i];
				if (typeof dt !== "string" || !isValidCalendarDate(dt)) throw new Error(`Backup field "streakFreeze.frozenDates" contains an invalid date at index ${i}: ${String(dt)}.`);
			}
		}
		if (sf.earnedMilestoneIds !== void 0) {
			if (!Array.isArray(sf.earnedMilestoneIds) || sf.earnedMilestoneIds.some((id) => !isNonEmptyString(id))) throw new Error("Backup field \"streakFreeze.earnedMilestoneIds\" must be an array of non-empty strings.");
		}
		if (sf.armedForMissedDay !== void 0 && typeof sf.armedForMissedDay !== "boolean") throw new Error("Backup field \"streakFreeze.armedForMissedDay\" must be a boolean.");
		assertOptionalTimestamp(sf.lastUpdatedAt, "streakFreeze.lastUpdatedAt");
		normalizedStreakFreeze = normalizeStreakFreezeState(sf);
	}
	const empty = createEmptySnapshot();
	const incomingPrefs = isPlainObject(obj.preferences) ? obj.preferences : {};
	const attrMap = new Map(obj.attributes.map((a) => [a.key, a]));
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const normalizedAttributes = ATTRIBUTE_DEFINITIONS.map((def) => {
		const existing = attrMap.get(def.key);
		return existing ? {
			key: def.key,
			score: Math.max(0, existing.score),
			updatedAt: existing.updatedAt || now
		} : {
			key: def.key,
			score: 0,
			updatedAt: now
		};
	});
	return {
		...empty,
		...obj,
		version: 1,
		exportedAt: typeof obj.exportedAt === "string" && obj.exportedAt ? obj.exportedAt : now,
		attributes: normalizedAttributes,
		streakFreeze: normalizedStreakFreeze,
		preferences: {
			...empty.preferences,
			...incomingPrefs,
			dailyXpTarget: typeof incomingPrefs.dailyXpTarget === "number" && incomingPrefs.dailyXpTarget >= 25 ? incomingPrefs.dailyXpTarget : empty.preferences.dailyXpTarget,
			selectedLifeAreas: Array.isArray(incomingPrefs.selectedLifeAreas) ? incomingPrefs.selectedLifeAreas.filter((k) => VALID_ATTRIBUTE_KEYS.has(String(k))) : empty.preferences.selectedLifeAreas,
			avatarDataUrl: incomingPrefs.avatarDataUrl && isValidAvatarDataUrl(incomingPrefs.avatarDataUrl) ? incomingPrefs.avatarDataUrl : void 0,
			avatarPreset: typeof incomingPrefs.avatarPreset === "string" ? incomingPrefs.avatarPreset : void 0
		}
	};
}
function summarizeSnapshot(snapshot, byteSize = 0) {
	const totalXp = Math.max(0, snapshot.xpEvents.reduce((sum, e) => sum + e.amount, 0));
	return {
		version: snapshot.version,
		exportedAt: snapshot.exportedAt,
		displayName: snapshot.preferences.displayName || "Operator",
		totalXp,
		xpEventsCount: snapshot.xpEvents.length,
		goalsCount: snapshot.goals.length,
		habitsCount: snapshot.habits.length,
		habitLogsCount: snapshot.habitLogs.length,
		missionsCount: snapshot.missions.length,
		tasksCount: snapshot.dailyPlanTasks.length,
		studySessionsCount: snapshot.studySessions.length,
		learningObjectivesCount: snapshot.learningObjectives?.length ?? 0,
		readingItemsCount: snapshot.readingItems.length,
		workoutsCount: snapshot.workouts.length,
		skillsCount: snapshot.skills.length,
		financeEntriesCount: snapshot.financeEntries.length,
		journalEntriesCount: snapshot.journalEntries.length,
		challengesCount: snapshot.personalChallenges.length,
		streakFreezeAvailable: snapshot.streakFreeze?.available ?? 0,
		streakFreezeFrozenCount: snapshot.streakFreeze?.frozenDates?.length ?? 0,
		byteSize
	};
}
function parseAndValidateBackup(jsonText) {
	const byteSize = getUtf8ByteLength(jsonText);
	if (byteSize > 0xa00000) throw new Error("Backup file exceeds the 10 MB safety limit.");
	let parsed;
	try {
		parsed = JSON.parse(jsonText);
	} catch {
		throw new Error("Selected file is not valid JSON.");
	}
	const snapshot = validateAndNormalizeSnapshot(parsed);
	return {
		snapshot,
		summary: summarizeSnapshot(snapshot, byteSize)
	};
}
/**
* Distinguishes genuinely empty first-install (key missing: undefined) from any IndexedDB read/open/validation error.
* Never returns an empty fallback snapshot on error so callers cannot accidentally overwrite recoverable user data.
*/
async function loadSnapshotFromIndexedDB() {
	let db = null;
	try {
		db = await openDatabase();
		return await new Promise((resolve, reject) => {
			let tx;
			try {
				tx = db.transaction(STORE_NAME, "readonly");
			} catch (txErr) {
				reject(txErr instanceof Error ? txErr : /* @__PURE__ */ new Error("Failed to start read transaction."));
				return;
			}
			let outcome = null;
			let requestFailed = null;
			tx.onerror = () => {
				reject(tx.error ?? requestFailed ?? /* @__PURE__ */ new Error("IndexedDB read transaction failed."));
			};
			tx.onabort = () => {
				reject(tx.error ?? requestFailed ?? /* @__PURE__ */ new Error("IndexedDB read transaction was aborted."));
			};
			tx.oncomplete = () => {
				if (outcome) resolve(outcome);
				else reject(/* @__PURE__ */ new Error("IndexedDB read transaction completed without returning a result."));
			};
			const req = tx.objectStore(STORE_NAME).get(STATE_KEY);
			req.onsuccess = () => {
				if (req.result === void 0) {
					outcome = {
						status: "empty",
						snapshot: createEmptySnapshot()
					};
					return;
				}
				try {
					const normalized = validateAndNormalizeSnapshot(req.result);
					const storedPrefs = loadPreferences();
					outcome = {
						status: "ok",
						snapshot: {
							...normalized,
							preferences: {
								...normalized.preferences,
								...storedPrefs,
								onboardingCompleted: storedPrefs.onboardingCompleted || normalized.preferences.onboardingCompleted
							}
						}
					};
				} catch (validationErr) {
					outcome = {
						status: "error",
						error: validationErr instanceof Error ? validationErr.message : "Stored data failed integrity validation."
					};
				}
			};
			req.onerror = () => {
				requestFailed = req.error ?? /* @__PURE__ */ new Error("Failed to read local snapshot from IndexedDB.");
			};
		});
	} catch (err) {
		return {
			status: "error",
			error: err instanceof Error ? err.message : "Unable to access local IndexedDB storage."
		};
	} finally {
		safeCloseDb(db);
	}
}
async function putSnapshotCommitted(snapshot, syncPrefsAfterCommit) {
	const toStore = {
		...snapshot,
		exportedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	let db = null;
	try {
		db = await openDatabase();
		await new Promise((resolve, reject) => {
			let tx;
			try {
				tx = db.transaction(STORE_NAME, "readwrite");
			} catch (txErr) {
				reject(txErr instanceof Error ? txErr : /* @__PURE__ */ new Error("Failed to start write transaction."));
				return;
			}
			let requestError = null;
			tx.oncomplete = () => resolve();
			tx.onerror = () => {
				reject(tx.error ?? requestError ?? /* @__PURE__ */ new Error("Failed to commit snapshot to IndexedDB."));
			};
			tx.onabort = () => {
				reject(tx.error ?? requestError ?? /* @__PURE__ */ new Error("IndexedDB write transaction was aborted."));
			};
			const req = tx.objectStore(STORE_NAME).put(toStore, STATE_KEY);
			req.onerror = () => {
				requestError = req.error ?? /* @__PURE__ */ new Error("Failed to write snapshot to IndexedDB.");
			};
		});
		if (syncPrefsAfterCommit) savePreferences(toStore.preferences);
		return toStore;
	} finally {
		safeCloseDb(db);
	}
}
async function saveSnapshotToIndexedDB(snapshot) {
	await putSnapshotCommitted(snapshot, true);
}
/**
* Validates and restores a backup snapshot inside a single atomic IndexedDB readwrite transaction.
* Never clears existing data before committing; if validation or the transaction fails, prior data remains intact.
*/
async function restoreSnapshotAtomically(rawSnapshot) {
	return await putSnapshotCommitted(validateAndNormalizeSnapshot(rawSnapshot), true);
}
/**
* Commits a clean snapshot to IndexedDB first, clearing localStorage preferences only after transaction commit succeeds.
*/
async function resetIndexedDB() {
	const committed = await putSnapshotCommitted({
		...createEmptySnapshot({ onboardingCompleted: true }),
		preferences: {
			...DEFAULT_PREFERENCES,
			onboardingCompleted: true
		}
	}, false);
	clearPreferences();
	savePreferences(committed.preferences);
	return committed;
}
/**
* Serializes IndexedDB snapshot writes in strict FIFO order so overlapping updates or flush triggers
* cannot race and overwrite a newer snapshot with an older one.
*/
var SnapshotWriteQueue = class {
	constructor(writer = saveSnapshotToIndexedDB) {
		this.running = false;
		this.pending = null;
		this.currentPromise = null;
		this.writer = writer;
	}
	enqueue(snapshot) {
		return new Promise((resolve, reject) => {
			if (this.pending) {
				this.pending.snapshot = snapshot;
				this.pending.waiters.push({
					resolve,
					reject
				});
			} else this.pending = {
				snapshot,
				waiters: [{
					resolve,
					reject
				}]
			};
			if (!this.running) this.currentPromise = this.drain();
		});
	}
	hasPending() {
		return this.running || this.pending !== null;
	}
	async waitForIdle() {
		if (this.currentPromise) await this.currentPromise.catch(() => void 0);
	}
	async drain() {
		this.running = true;
		try {
			while (this.pending) {
				const batch = this.pending;
				this.pending = null;
				try {
					await this.writer(batch.snapshot);
					for (const w of batch.waiters) w.resolve();
				} catch (err) {
					for (const w of batch.waiters) w.reject(err);
				}
			}
		} finally {
			this.running = false;
			this.currentPromise = null;
		}
	}
};
// src/engine/xpEngine.ts
function createEventId(prefix) {
	return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
/**
* Formats any Date instance into the user's local YYYY-MM-DD calendar date.
*/
function toLocalDateString(date) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
/**
* Resolves the local YYYY-MM-DD calendar date for an XP event.
* Prefers the persisted localDate; falls back to converting legacy ISO timestamps to local time.
*/
function getXpEventLocalDate(ev) {
	if (ev.localDate && /^\d{4}-\d{2}-\d{2}$/.test(ev.localDate)) return ev.localDate;
	const parsed = new Date(ev.timestamp);
	if (!Number.isNaN(parsed.getTime())) return toLocalDateString(parsed);
	return ev.timestamp.slice(0, 10);
}
/**
* Centralized source module labels for transparent UI & audit logs.
*/
var SOURCE_MODULE_LABELS = {
	habit: "Habits",
	mission: "Quests & Missions",
	goal: "Goals",
	milestone: "Goal Milestones",
	planner: "Daily Planner",
	study: "Intelligence & Learning",
	reading: "Reading List",
	workout: "Physical Development",
	skill: "Skills Development",
	journal: "Reflection & Reviews",
	challenge: "Personal Challenges",
	streak: "Consistency",
	correction: "Audit Correction",
	manual: "Manual Entry"
};
/**
* Centralized default activity-to-attribute mapping.
* Uses only the 10 approved OYL AttributeKey identifiers.
*/
var DEFAULT_ACTIVITY_ATTRIBUTE_MAP = {
	habit: "discipline",
	mission: "productivity",
	goal: "productivity",
	milestone: "productivity",
	planner: "productivity",
	study: "intelligence",
	reading: "knowledge",
	workout: "physical_fitness",
	skill: "skills",
	journal: "mental_strength",
	challenge: "mental_strength",
	streak: "discipline",
	correction: "productivity",
	manual: "productivity"
};
function resolveActivityAttribute(sourceType, hint) {
	if (hint?.explicit) return hint.explicit;
	if (sourceType === "challenge" && hint?.challengeArea === "communication") return "social_intelligence";
	return DEFAULT_ACTIVITY_ATTRIBUTE_MAP[sourceType];
}
/**
* Centralized XP reward formulas (preserved from existing OYL economics).
*/
function calculateStudySessionXp(durationMinutes) {
	const safeMins = Math.max(5, Number(durationMinutes) || 5);
	const xp = Math.max(15, Math.min(120, Math.round(safeMins * .8)));
	return {
		xp,
		attributeDelta: Math.max(6, Math.round(xp * .35))
	};
}
function calculateSkillPracticeXp(durationMinutes) {
	const safeMins = Math.max(5, Number(durationMinutes) || 5);
	const xp = Math.max(15, Math.min(100, Math.round(safeMins * .7)));
	return {
		xp,
		attributeDelta: Math.max(6, Math.round(xp * .4))
	};
}
function calculateWorkoutXp(intensity) {
	const xp = intensity === "high" ? 60 : intensity === "moderate" ? 40 : 25;
	return {
		xp,
		attributeDelta: Math.max(10, Math.round(xp * .4))
	};
}
function calculateGoalCompletionXp(timeframe) {
	return {
		xp: timeframe === "long_term" ? 200 : timeframe === "monthly" ? 120 : 60,
		attributeDelta: 25
	};
}
function calculateHabitAttributeDelta(xpReward) {
	return Math.max(4, Math.round(xpReward * .4));
}
function calculateMissionAttributeDelta(xpReward) {
	return Math.max(8, Math.round(xpReward * .35));
}
var FIXED_REWARD_XP = {
	dailyTask: {
		xp: 15,
		attributeDelta: 5
	},
	goalMilestone: {
		xp: 30,
		attributeDelta: 10
	},
	learningMilestone: {
		xp: 25,
		attributeDelta: 8
	},
	skillMilestone: {
		xp: 20,
		attributeDelta: 8
	},
	readingCompleted: {
		xp: 80,
		attributeDelta: 25
	},
	journalEntry: {
		xp: 25,
		attributeDelta: 8
	},
	weeklyReview: {
		xp: 45,
		attributeDelta: 12
	},
	challengeCompleted: {
		xp: 100,
		attributeDelta: 25
	}
};
var ACHIEVEMENT_CATEGORY_LABELS = {
	consistency: "Consistency",
	learning: "Learning",
	fitness: "Fitness",
	skills: "Skills",
	missions: "Missions",
	goals: "Goal Completion",
	personal_development: "Personal Development"
};
/**
* Canonical Achievement Catalog.
* Preserves all 9 original achievement IDs while adding category metadata and real-module milestones.
*/
var ACHIEVEMENT_CATALOG = [
	{
		id: "first_xp",
		title: "First Step",
		description: "Earn your first XP through a real completed activity.",
		category: "personal_development",
		conditionLabel: "Total XP > 0",
		iconKey: "sparkles",
		check: (m) => m.totalXp > 0
	},
	{
		id: "streak_3",
		title: "Momentum",
		description: "Stay active on 3 consecutive local calendar days.",
		category: "consistency",
		conditionLabel: "3-day streak",
		iconKey: "flame",
		check: (m) => m.streak >= 3
	},
	{
		id: "streak_7",
		title: "Iron Week",
		description: "Stay active on 7 consecutive local calendar days.",
		category: "consistency",
		conditionLabel: "7-day streak",
		iconKey: "shield",
		check: (m) => m.streak >= 7
	},
	{
		id: "habits_25",
		title: "Disciplined",
		description: "Log 25 completed habit check-ins without punishment on missed days.",
		category: "consistency",
		conditionLabel: "25 habit completions",
		iconKey: "shield",
		check: (m) => m.habitLogsCount >= 25
	},
	{
		id: "level_5",
		title: "Apprentice Rank",
		description: "Reach Character Level 5 through steady effort.",
		category: "personal_development",
		conditionLabel: "Reach Level 5",
		iconKey: "award",
		check: (m) => m.level >= 5
	},
	{
		id: "level_10",
		title: "Practitioner Rank",
		description: "Reach Character Level 10 through sustained progression.",
		category: "personal_development",
		conditionLabel: "Reach Level 10",
		iconKey: "award",
		check: (m) => m.level >= 10
	},
	{
		id: "missions_10",
		title: "Executor",
		description: "Complete 10 quests or missions.",
		category: "missions",
		conditionLabel: "10 completed quests",
		iconKey: "scroll",
		check: (m) => m.completedMissions >= 10
	},
	{
		id: "goals_3",
		title: "Target Locked",
		description: "Complete 3 personal goals.",
		category: "goals",
		conditionLabel: "3 completed goals",
		iconKey: "target",
		check: (m) => m.completedGoals >= 3
	},
	{
		id: "journal_7",
		title: "Self-Aware",
		description: "Write 7 honest reflection journal entries.",
		category: "personal_development",
		conditionLabel: "7 journal entries",
		iconKey: "compass",
		check: (m) => m.journalCount >= 7
	},
	{
		id: "study_first",
		title: "Focused Mind",
		description: "Complete your first logged study session.",
		category: "learning",
		conditionLabel: "1 study session",
		iconKey: "book",
		check: (m) => m.studySessionsCount >= 1
	},
	{
		id: "study_300m",
		title: "Deep Learner",
		description: "Accumulate 300 minutes (5 hours) of focused study.",
		category: "learning",
		conditionLabel: "300 study minutes",
		iconKey: "book",
		check: (m) => m.totalStudyMinutes >= 300
	},
	{
		id: "reading_1",
		title: "Cover to Cover",
		description: "Finish your first book, paper, or manual from your reading list.",
		category: "learning",
		conditionLabel: "1 finished reading item",
		iconKey: "book",
		check: (m) => m.readingCompletedCount >= 1
	},
	{
		id: "workout_1",
		title: "In Motion",
		description: "Log your first physical training or movement session.",
		category: "fitness",
		conditionLabel: "1 workout logged",
		iconKey: "dumbbell",
		check: (m) => m.workoutsCount >= 1
	},
	{
		id: "workout_10",
		title: "Built Resilience",
		description: "Complete 10 logged workouts or movement sessions.",
		category: "fitness",
		conditionLabel: "10 workouts logged",
		iconKey: "dumbbell",
		check: (m) => m.workoutsCount >= 10
	},
	{
		id: "skill_180m",
		title: "Craft in Progress",
		description: "Log 180 minutes (3 hours) of deliberate skill practice.",
		category: "skills",
		conditionLabel: "180 skill practice min",
		iconKey: "wrench",
		check: (m) => m.totalSkillMinutes >= 180
	},
	{
		id: "challenge_1",
		title: "Growth Step",
		description: "Complete a multi-day personal confidence or communication challenge.",
		category: "personal_development",
		conditionLabel: "1 completed challenge",
		iconKey: "compass",
		check: (m) => m.completedChallengesCount >= 1
	},
	{
		id: "weekly_review_1",
		title: "Clear Perspective",
		description: "Complete your first weekly review in the Daily Planner.",
		category: "missions",
		conditionLabel: "1 weekly review",
		iconKey: "scroll",
		check: (m) => m.weeklyReviewsCount >= 1
	}
];
function computeAchievementMetrics(snapshot) {
	const totalXp = snapshot.xpEvents.reduce((sum, e) => sum + e.amount, 0);
	const levelInfo = getLevelInfo(totalXp);
	const streak = computeStreak([...snapshot.xpEvents.map((e) => getXpEventLocalDate(e)), ...snapshot.habitLogs.filter((l) => l.completed).map((l) => l.date)], snapshot.streakFreeze?.frozenDates ?? []);
	return {
		totalXp,
		level: levelInfo.level,
		streak,
		completedMissions: snapshot.missions.filter((m) => m.completed).length,
		completedGoals: snapshot.goals.filter((g) => g.completed).length,
		habitLogsCount: snapshot.habitLogs.filter((l) => l.completed).length,
		journalCount: snapshot.journalEntries.length,
		studySessionsCount: snapshot.studySessions.length,
		totalStudyMinutes: snapshot.studySessions.reduce((sum, s) => sum + s.durationMinutes, 0),
		readingCompletedCount: snapshot.readingItems.filter((r) => r.status === "completed").length,
		workoutsCount: snapshot.workouts.length,
		skillsCount: snapshot.skills.length,
		totalSkillMinutes: snapshot.skills.reduce((sum, s) => sum + s.practiceMinutes, 0),
		completedChallengesCount: snapshot.personalChallenges.filter((c) => c.completed).length,
		weeklyReviewsCount: snapshot.weeklyReviews.length
	};
}
/**
* Persists newly satisfied achievements into snapshot.achievementUnlocks immutably.
* Existing unlocks are never revoked or duplicated.
*/
function syncAchievementsInSnapshot(snapshot, timestamp) {
	const existing = snapshot.achievementUnlocks ?? [];
	const existingIds = new Set(existing.map((a) => a.id));
	const metrics = computeAchievementMetrics(snapshot);
	const nowIso = timestamp ?? (/* @__PURE__ */ new Date()).toISOString();
	const localDate = toLocalDateString(new Date(nowIso));
	const newlyUnlocked = [];
	for (const def of ACHIEVEMENT_CATALOG) {
		if (existingIds.has(def.id)) continue;
		if (def.check(metrics)) newlyUnlocked.push({
			id: def.id,
			title: def.title,
			category: def.category,
			description: def.description,
			unlockedAt: nowIso,
			localDate
		});
	}
	if (newlyUnlocked.length === 0) return {
		next: snapshot,
		newlyUnlocked: []
	};
	return {
		next: {
			...snapshot,
			achievementUnlocks: [...newlyUnlocked, ...existing]
		},
		newlyUnlocked
	};
}
function getAchievementCollection(snapshot) {
	const unlockMap = new Map((snapshot.achievementUnlocks ?? []).map((u) => [u.id, u.unlockedAt]));
	const metrics = computeAchievementMetrics(snapshot);
	return ACHIEVEMENT_CATALOG.map((def) => {
		const persistedAt = unlockMap.get(def.id);
		const unlocked = Boolean(persistedAt) || def.check(metrics);
		return {
			id: def.id,
			title: def.title,
			description: def.description,
			category: def.category,
			conditionLabel: def.conditionLabel,
			iconKey: def.iconKey,
			unlocked,
			unlockedAt: persistedAt
		};
	});
}
/**
* Centralized idempotent XP Award Engine.
* - Prevents duplicate rewards using BOTH idempotencyKey and sourceId.
* - Preserves immutable XP history (never mutates or deletes past events).
* - Updates attribute scores and attributeHistory atomically.
* - Records LevelUpEvents when crossing level boundaries.
* - Evaluates and persists newly unlocked achievements.
*/
function applyXpEvent(prev, input) {
	const idempotencyKey = input.idempotencyKey ?? `${input.sourceType}:${input.sourceId}`;
	if (prev.xpEvents.some((e) => e.sourceId === input.sourceId || e.idempotencyKey !== void 0 && e.idempotencyKey === idempotencyKey)) return {
		next: prev,
		awarded: false,
		leveledUp: false,
		newlyUnlockedAchievements: []
	};
	const isCorrection = Boolean(input.allowZeroOrNegativeCorrection && input.sourceType === "correction");
	if (!Number.isFinite(input.amount) || !isCorrection && input.amount <= 0 || input.amount === 0) return {
		next: prev,
		awarded: false,
		leveledUp: false,
		newlyUnlockedAchievements: []
	};
	const nowDate = input.timestamp ? new Date(input.timestamp) : /* @__PURE__ */ new Date();
	const safeDate = Number.isNaN(nowDate.getTime()) ? /* @__PURE__ */ new Date() : nowDate;
	const timestamp = safeDate.toISOString();
	const localDate = input.localDate && /^\d{4}-\d{2}-\d{2}$/.test(input.localDate) ? input.localDate : toLocalDateString(safeDate);
	const prevTotalXp = prev.xpEvents.reduce((sum, e) => sum + e.amount, 0);
	const prevLevel = getLevelInfo(prevTotalXp).level;
	const attributeKey = input.attributeKey ?? (isCorrection ? void 0 : resolveActivityAttribute(input.sourceType));
	const xpEvent = {
		id: createEventId("xp"),
		sourceId: input.sourceId,
		sourceType: input.sourceType,
		sourceModule: input.sourceModule ?? SOURCE_MODULE_LABELS[input.sourceType],
		idempotencyKey,
		localDate,
		amount: Math.round(input.amount),
		reason: input.reason.trim() || `${SOURCE_MODULE_LABELS[input.sourceType]} activity`,
		attributeKey,
		correctionOfEventId: input.correctionOfEventId,
		timestamp
	};
	let nextAttributes = prev.attributes;
	let nextAttrHistory = prev.attributeHistory;
	const delta = input.attributeDelta ?? 0;
	if (attributeKey && delta !== 0) {
		nextAttributes = prev.attributes.map((a) => a.key === attributeKey ? {
			...a,
			score: Math.max(0, a.score + delta),
			updatedAt: timestamp
		} : a);
		nextAttrHistory = [{
			id: createEventId("ah"),
			attributeKey,
			delta,
			reason: xpEvent.reason,
			source: input.sourceType === "manual" ? "manual" : "activity",
			timestamp
		}, ...prev.attributeHistory];
	}
	const nextTotalXp = Math.max(0, prevTotalXp + xpEvent.amount);
	const nextLevelInfo = getLevelInfo(nextTotalXp);
	const existingLevelHistory = prev.levelHistory ?? [];
	let nextLevelHistory = existingLevelHistory;
	let levelUpEvent;
	let leveledUp = false;
	if (nextLevelInfo.level > prevLevel) {
		if (!existingLevelHistory.some((lh) => lh.newLevel === nextLevelInfo.level)) {
			levelUpEvent = {
				id: createEventId("lvl"),
				previousLevel: prevLevel,
				newLevel: nextLevelInfo.level,
				rankTitle: getRankTitle(nextLevelInfo.level),
				totalXpAtEvent: nextTotalXp,
				triggerEventId: xpEvent.id,
				triggerReason: xpEvent.reason,
				localDate,
				timestamp
			};
			nextLevelHistory = [levelUpEvent, ...existingLevelHistory];
			leveledUp = true;
		}
	}
	const { next: withAchievements, newlyUnlocked } = syncAchievementsInSnapshot({
		...prev,
		xpEvents: [xpEvent, ...prev.xpEvents],
		attributes: nextAttributes,
		attributeHistory: nextAttrHistory,
		levelHistory: nextLevelHistory
	}, timestamp);
	return {
		next: withAchievements,
		awarded: true,
		event: xpEvent,
		leveledUp,
		levelUpEvent,
		newlyUnlockedAchievements: newlyUnlocked
	};
}
/**
* Auditable XP correction record.
* Never edits or deletes an existing XpEvent; appends a correction referencing the original event ID.
*/
function createAuditableXpCorrection(prev, params) {
	const cleanedReason = params.reason.trim();
	if (!cleanedReason || !Number.isFinite(params.deltaAmount) || params.deltaAmount === 0) return {
		next: prev,
		awarded: false,
		leveledUp: false,
		newlyUnlockedAchievements: []
	};
	const original = prev.xpEvents.find((e) => e.id === params.originalEventId);
	if (!original) return {
		next: prev,
		awarded: false,
		leveledUp: false,
		newlyUnlockedAchievements: []
	};
	const correctionKey = `correction:${params.originalEventId}:${Date.now()}`;
	return applyXpEvent(prev, {
		sourceId: correctionKey,
		idempotencyKey: correctionKey,
		sourceType: "correction",
		sourceModule: SOURCE_MODULE_LABELS.correction,
		amount: Math.round(params.deltaAmount),
		reason: `Correction (${original.reason}): ${cleanedReason}`,
		correctionOfEventId: params.originalEventId,
		allowZeroOrNegativeCorrection: true
	});
}
function getDailyProgressionSummary(xpEvents, dailyTarget, date = getTodayDateString()) {
	const safeTarget = Math.max(25, Math.round(dailyTarget || 150));
	const contributingEvents = xpEvents.filter((ev) => getXpEventLocalDate(ev) === date);
	const earnedToday = Math.max(0, contributingEvents.reduce((sum, ev) => sum + ev.amount, 0));
	return {
		date,
		dailyTarget: safeTarget,
		earnedToday,
		remainingXp: Math.max(0, safeTarget - earnedToday),
		progressPercent: Math.min(100, Math.round(earnedToday / safeTarget * 100)),
		contributingEvents
	};
}
/**
* Unified chronological progression feed derived exclusively from recorded events.
*/
function buildProgressionHistory(snapshot) {
	const items = [];
	for (const ev of snapshot.xpEvents) {
		const isMilestone = ev.sourceType === "milestone" || ev.sourceType === "goal";
		items.push({
			id: `hist_xp_${ev.id}`,
			kind: isMilestone ? "milestone" : "xp",
			title: ev.reason,
			detail: `${ev.sourceModule ?? SOURCE_MODULE_LABELS[ev.sourceType]}`,
			badgeText: `${ev.amount >= 0 ? "+" : ""}${ev.amount} XP`,
			timestamp: ev.timestamp,
			localDate: getXpEventLocalDate(ev),
			attributeKey: ev.attributeKey
		});
	}
	for (const lh of snapshot.levelHistory ?? []) items.push({
		id: `hist_lvl_${lh.id}`,
		kind: "level_up",
		title: `Reached Level ${lh.newLevel} (${lh.rankTitle})`,
		detail: `From Lv. ${lh.previousLevel} · ${lh.triggerReason}`,
		badgeText: `Lv. ${lh.newLevel}`,
		timestamp: lh.timestamp,
		localDate: lh.localDate
	});
	for (const ach of snapshot.achievementUnlocks ?? []) items.push({
		id: `hist_ach_${ach.id}`,
		kind: "achievement",
		title: `Achievement Unlocked: ${ach.title}`,
		detail: `${ACHIEVEMENT_CATEGORY_LABELS[ach.category]} · ${ach.description}`,
		badgeText: "Unlocked",
		timestamp: ach.unlockedAt,
		localDate: ach.localDate
	});
	for (const ah of snapshot.attributeHistory) if (ah.source === "manual") {
		const d = new Date(ah.timestamp);
		const localDate = Number.isNaN(d.getTime()) ? ah.timestamp.slice(0, 10) : toLocalDateString(d);
		items.push({
			id: `hist_attr_${ah.id}`,
			kind: "attribute",
			title: ah.reason,
			detail: `Manual attribute adjustment (${ah.attributeKey})`,
			badgeText: `${ah.delta >= 0 ? "+" : ""}${ah.delta} pts`,
			timestamp: ah.timestamp,
			localDate,
			attributeKey: ah.attributeKey
		});
	}
	items.sort((a, b) => b.timestamp > a.timestamp ? 1 : b.timestamp < a.timestamp ? -1 : 0);
	return items;
}
// node_modules/@capacitor/core/dist/index.js
/*! Capacitor: https://capacitorjs.com/ - MIT License */
var ExceptionCode;
(function(ExceptionCode) {
	/**
	* API is not implemented.
	*
	* This usually means the API can't be used because it is not implemented for
	* the current platform.
	*/
	ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
	/**
	* API is not available.
	*
	* This means the API can't be used right now because:
	*   - it is currently missing a prerequisite, such as network connectivity
	*   - it requires a particular platform or browser version
	*/
	ExceptionCode["Unavailable"] = "UNAVAILABLE";
})(ExceptionCode || (ExceptionCode = {}));
var CapacitorException = class extends Error {
	constructor(message, code, data) {
		super(message);
		this.message = message;
		this.code = code;
		this.data = data;
	}
};
var getPlatformId = (win) => {
	var _a, _b;
	if (win === null || win === void 0 ? void 0 : win.androidBridge) return "android";
	else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) return "ios";
	else return "web";
};
var createCapacitor = (win) => {
	const capCustomPlatform = win.CapacitorCustomPlatform || null;
	const cap = win.Capacitor || {};
	const Plugins = cap.Plugins = cap.Plugins || {};
	const getPlatform = () => {
		return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
	};
	const isNativePlatform = () => getPlatform() !== "web";
	const isPluginAvailable = (pluginName) => {
		const plugin = registeredPlugins.get(pluginName);
		if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) return true;
		if (getPluginHeader(pluginName)) return true;
		return false;
	};
	const getPluginHeader = (pluginName) => {
		var _a;
		return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find((h) => h.name === pluginName);
	};
	const handleError = (err) => win.console.error(err);
	const registeredPlugins = /* @__PURE__ */ new Map();
	const registerPlugin = (pluginName, jsImplementations = {}) => {
		const registeredPlugin = registeredPlugins.get(pluginName);
		if (registeredPlugin) {
			console.warn(`Capacitor plugin "${pluginName}" already registered. Cannot register plugins twice.`);
			return registeredPlugin.proxy;
		}
		const platform = getPlatform();
		const pluginHeader = getPluginHeader(pluginName);
		let jsImplementation;
		const loadPluginImplementation = async () => {
			if (!jsImplementation && platform in jsImplementations) jsImplementation = typeof jsImplementations[platform] === "function" ? jsImplementation = await jsImplementations[platform]() : jsImplementation = jsImplementations[platform];
			else if (capCustomPlatform !== null && !jsImplementation && "web" in jsImplementations) jsImplementation = typeof jsImplementations["web"] === "function" ? jsImplementation = await jsImplementations["web"]() : jsImplementation = jsImplementations["web"];
			return jsImplementation;
		};
		const createPluginMethod = (impl, prop) => {
			var _a, _b;
			if (pluginHeader) {
				const methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find((m) => prop === m.name);
				if (methodHeader) {
					if (methodHeader.rtype === "promise") return (options) => cap.nativePromise(pluginName, prop.toString(), options);
					else return (options, callback) => cap.nativeCallback(pluginName, prop.toString(), options, callback);
				} else if (impl) return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
			} else if (impl) return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
			else throw new CapacitorException(`"${pluginName}" plugin is not implemented on ${platform}`, ExceptionCode.Unimplemented);
		};
		const createPluginMethodWrapper = (prop) => {
			let remove;
			const wrapper = (...args) => {
				const p = loadPluginImplementation().then((impl) => {
					const fn = createPluginMethod(impl, prop);
					if (fn) {
						const p = fn(...args);
						remove = p === null || p === void 0 ? void 0 : p.remove;
						return p;
					} else throw new CapacitorException(`"${pluginName}.${prop}()" is not implemented on ${platform}`, ExceptionCode.Unimplemented);
				});
				if (prop === "addListener") p.remove = async () => remove();
				return p;
			};
			wrapper.toString = () => `${prop.toString()}() { [capacitor code] }`;
			Object.defineProperty(wrapper, "name", {
				value: prop,
				writable: false,
				configurable: false
			});
			return wrapper;
		};
		const addListener = createPluginMethodWrapper("addListener");
		const removeListener = createPluginMethodWrapper("removeListener");
		const addListenerNative = (eventName, callback) => {
			const call = addListener({ eventName }, callback).then((callbackId) => callbackId);
			const remove = async () => {
				const callbackId = await call;
				await removeListener({
					eventName,
					callbackId
				});
			};
			const p = new Promise((resolve) => call.then(() => resolve({ remove })));
			p.remove = async () => {
				console.warn(`Using addListener() without 'await' is deprecated.`);
				await remove();
			};
			return p;
		};
		const proxy = new Proxy({}, { get(_, prop) {
			switch (prop) {
				case "$$typeof": return;
				case "toJSON": return () => ({});
				case "addListener": return pluginHeader ? addListenerNative : addListener;
				case "removeListener": return removeListener;
				default: return createPluginMethodWrapper(prop);
			}
		} });
		Plugins[pluginName] = proxy;
		registeredPlugins.set(pluginName, {
			name: pluginName,
			proxy,
			platforms: /* @__PURE__ */ new Set([...Object.keys(jsImplementations), ...pluginHeader ? [platform] : []])
		});
		return proxy;
	};
	if (!cap.convertFileSrc) cap.convertFileSrc = (filePath) => filePath;
	cap.getPlatform = getPlatform;
	cap.handleError = handleError;
	cap.isNativePlatform = isNativePlatform;
	cap.isPluginAvailable = isPluginAvailable;
	cap.registerPlugin = registerPlugin;
	cap.Exception = CapacitorException;
	cap.DEBUG = !!cap.DEBUG;
	cap.isLoggingEnabled = !!cap.isLoggingEnabled;
	return cap;
};
var initCapacitorGlobal = (win) => win.Capacitor = createCapacitor(win);
var Capacitor = /*#__PURE__*/ initCapacitorGlobal(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
var registerPlugin = Capacitor.registerPlugin;
/**
* Base class web plugins should extend.
*/
var WebPlugin = class {
	constructor() {
		this.listeners = {};
		this.retainedEventArguments = {};
		this.windowListeners = {};
	}
	addListener(eventName, listenerFunc) {
		let firstListener = false;
		if (!this.listeners[eventName]) {
			this.listeners[eventName] = [];
			firstListener = true;
		}
		this.listeners[eventName].push(listenerFunc);
		const windowListener = this.windowListeners[eventName];
		if (windowListener && !windowListener.registered) this.addWindowListener(windowListener);
		if (firstListener) this.sendRetainedArgumentsForEvent(eventName);
		const remove = async () => this.removeListener(eventName, listenerFunc);
		return Promise.resolve({ remove });
	}
	async removeAllListeners() {
		this.listeners = {};
		for (const listener in this.windowListeners) this.removeWindowListener(this.windowListeners[listener]);
		this.windowListeners = {};
	}
	notifyListeners(eventName, data, retainUntilConsumed) {
		const listeners = this.listeners[eventName];
		if (!listeners) {
			if (retainUntilConsumed) {
				let args = this.retainedEventArguments[eventName];
				if (!args) args = [];
				args.push(data);
				this.retainedEventArguments[eventName] = args;
			}
			return;
		}
		listeners.forEach((listener) => listener(data));
	}
	hasListeners(eventName) {
		var _a;
		return !!((_a = this.listeners[eventName]) === null || _a === void 0 ? void 0 : _a.length);
	}
	registerWindowListener(windowEventName, pluginEventName) {
		this.windowListeners[pluginEventName] = {
			registered: false,
			windowEventName,
			pluginEventName,
			handler: (event) => {
				this.notifyListeners(pluginEventName, event);
			}
		};
	}
	unimplemented(msg = "not implemented") {
		return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
	}
	unavailable(msg = "not available") {
		return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
	}
	async removeListener(eventName, listenerFunc) {
		const listeners = this.listeners[eventName];
		if (!listeners) return;
		const index = listeners.indexOf(listenerFunc);
		if (index !== -1) this.listeners[eventName].splice(index, 1);
		if (!this.listeners[eventName].length) this.removeWindowListener(this.windowListeners[eventName]);
	}
	addWindowListener(handle) {
		window.addEventListener(handle.windowEventName, handle.handler);
		handle.registered = true;
	}
	removeWindowListener(handle) {
		if (!handle) return;
		window.removeEventListener(handle.windowEventName, handle.handler);
		handle.registered = false;
	}
	sendRetainedArgumentsForEvent(eventName) {
		const args = this.retainedEventArguments[eventName];
		if (!args) return;
		delete this.retainedEventArguments[eventName];
		args.forEach((arg) => {
			this.notifyListeners(eventName, arg);
		});
	}
};
/******** END WEB VIEW PLUGIN ********/
/******** COOKIES PLUGIN ********/
/**
* Safely web encode a string value (inspired by js-cookie)
* @param str The string value to encode
*/
var encode = (str) => encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
/**
* Safely web decode a string value (inspired by js-cookie)
* @param str The string value to decode
*/
var decode = (str) => str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
var CapacitorCookiesPluginWeb = class extends WebPlugin {
	async getCookies() {
		const cookies = document.cookie;
		const cookieMap = {};
		cookies.split(";").forEach((cookie) => {
			if (cookie.length <= 0) return;
			let [key, value] = cookie.replace(/=/, "CAP_COOKIE").split("CAP_COOKIE");
			key = decode(key).trim();
			value = decode(value).trim();
			cookieMap[key] = value;
		});
		return cookieMap;
	}
	async setCookie(options) {
		try {
			const encodedKey = encode(options.key);
			const encodedValue = encode(options.value);
			const expires = options.expires ? `; expires=${options.expires.replace("expires=", "")}` : "";
			const path = (options.path || "/").replace("path=", "");
			const domain = options.url != null && options.url.length > 0 ? `domain=${options.url}` : "";
			document.cookie = `${encodedKey}=${encodedValue || ""}${expires}; path=${path}; ${domain};`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async deleteCookie(options) {
		try {
			document.cookie = `${options.key}=; Max-Age=0`;
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearCookies() {
		try {
			const cookies = document.cookie.split(";") || [];
			for (const cookie of cookies) document.cookie = cookie.replace(/^ +/, "").replace(/=.*/, `=;expires=${(/* @__PURE__ */ new Date()).toUTCString()};path=/`);
		} catch (error) {
			return Promise.reject(error);
		}
	}
	async clearAllCookies() {
		try {
			await this.clearCookies();
		} catch (error) {
			return Promise.reject(error);
		}
	}
};
registerPlugin("CapacitorCookies", { web: () => new CapacitorCookiesPluginWeb() });
/**
* Read in a Blob value and return it as a base64 string
* @param blob The blob value to convert to a base64 string
*/
var readBlobAsBase64 = async (blob) => new Promise((resolve, reject) => {
	const reader = new FileReader();
	reader.onload = () => {
		const base64String = reader.result;
		resolve(base64String.indexOf(",") >= 0 ? base64String.split(",")[1] : base64String);
	};
	reader.onerror = (error) => reject(error);
	reader.readAsDataURL(blob);
});
/**
* Normalize an HttpHeaders map by lowercasing all of the values
* @param headers The HttpHeaders object to normalize
*/
var normalizeHttpHeaders = (headers = {}) => {
	const originalKeys = Object.keys(headers);
	return Object.keys(headers).map((k) => k.toLocaleLowerCase()).reduce((acc, key, index) => {
		acc[key] = headers[originalKeys[index]];
		return acc;
	}, {});
};
/**
* Builds a string of url parameters that
* @param params A map of url parameters
* @param shouldEncode true if you should encodeURIComponent() the values (true by default)
*/
var buildUrlParams = (params, shouldEncode = true) => {
	if (!params) return null;
	return Object.entries(params).reduce((accumulator, entry) => {
		const [key, value] = entry;
		let encodedValue;
		let item;
		if (Array.isArray(value)) {
			item = "";
			value.forEach((str) => {
				encodedValue = shouldEncode ? encodeURIComponent(str) : str;
				item += `${key}=${encodedValue}&`;
			});
			item.slice(0, -1);
		} else {
			encodedValue = shouldEncode ? encodeURIComponent(value) : value;
			item = `${key}=${encodedValue}`;
		}
		return `${accumulator}&${item}`;
	}, "").substr(1);
};
/**
* Build the RequestInit object based on the options passed into the initial request
* @param options The Http plugin options
* @param extra Any extra RequestInit values
*/
var buildRequestInit = (options, extra = {}) => {
	const output = Object.assign({
		method: options.method || "GET",
		headers: options.headers
	}, extra);
	const type = normalizeHttpHeaders(options.headers)["content-type"] || "";
	if (typeof options.data === "string") output.body = options.data;
	else if (type.includes("application/x-www-form-urlencoded")) {
		const params = new URLSearchParams();
		for (const [key, value] of Object.entries(options.data || {})) params.set(key, value);
		output.body = params.toString();
	} else if (type.includes("multipart/form-data") || options.data instanceof FormData) {
		const form = new FormData();
		if (options.data instanceof FormData) options.data.forEach((value, key) => {
			form.append(key, value);
		});
		else for (const key of Object.keys(options.data)) form.append(key, options.data[key]);
		output.body = form;
		const headers = new Headers(output.headers);
		headers.delete("content-type");
		output.headers = headers;
	} else if (type.includes("application/json") || typeof options.data === "object") output.body = JSON.stringify(options.data);
	return output;
};
var CapacitorHttpPluginWeb = class extends WebPlugin {
	/**
	* Perform an Http request given a set of options
	* @param options Options to build the HTTP request
	*/
	async request(options) {
		const requestInit = buildRequestInit(options, options.webFetchExtra);
		const urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
		const url = urlParams ? `${options.url}?${urlParams}` : options.url;
		const response = await fetch(url, requestInit);
		const contentType = response.headers.get("content-type") || "";
		let { responseType = "text" } = response.ok ? options : {};
		if (contentType.includes("application/json")) responseType = "json";
		let data;
		let blob;
		switch (responseType) {
			case "arraybuffer":
			case "blob":
				blob = await response.blob();
				data = await readBlobAsBase64(blob);
				break;
			case "json":
				data = await response.json();
				break;
			default: data = await response.text();
		}
		const headers = {};
		response.headers.forEach((value, key) => {
			headers[key] = value;
		});
		return {
			data,
			headers,
			status: response.status,
			url: response.url
		};
	}
	/**
	* Perform an Http GET request given a set of options
	* @param options Options to build the HTTP request
	*/
	async get(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "GET" }));
	}
	/**
	* Perform an Http POST request given a set of options
	* @param options Options to build the HTTP request
	*/
	async post(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "POST" }));
	}
	/**
	* Perform an Http PUT request given a set of options
	* @param options Options to build the HTTP request
	*/
	async put(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PUT" }));
	}
	/**
	* Perform an Http PATCH request given a set of options
	* @param options Options to build the HTTP request
	*/
	async patch(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "PATCH" }));
	}
	/**
	* Perform an Http DELETE request given a set of options
	* @param options Options to build the HTTP request
	*/
	async delete(options) {
		return this.request(Object.assign(Object.assign({}, options), { method: "DELETE" }));
	}
};
registerPlugin("CapacitorHttp", { web: () => new CapacitorHttpPluginWeb() });
/******** END HTTP PLUGIN ********/
/******** SYSTEM BARS PLUGIN ********/
/**
* Available status bar styles.
*/
var SystemBarsStyle;
(function(SystemBarsStyle) {
	/**
	* Light system bar content on a dark background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Dark"] = "DARK";
	/**
	* For dark system bar content on a light background.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance or the underlying content.
	* If the device is using Dark mode, the system bars content will be light.
	* If the device is using Light mode, the system bars content will be dark.
	*
	* @since 8.0.0
	*/
	SystemBarsStyle["Default"] = "DEFAULT";
})(SystemBarsStyle || (SystemBarsStyle = {}));
/**
* Available system bar types.
*/
var SystemBarType;
(function(SystemBarType) {
	/**
	* The top status bar on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["StatusBar"] = "StatusBar";
	/**
	* The navigation bar (or gesture bar on iOS) on both Android and iOS.
	*
	* @since 8.0.0
	*/
	SystemBarType["NavigationBar"] = "NavigationBar";
})(SystemBarType || (SystemBarType = {}));
var SystemBarsPluginWeb = class extends WebPlugin {
	async setStyle() {
		this.unavailable("not available for web");
	}
	async setAnimation() {
		this.unavailable("not available for web");
	}
	async show() {
		this.unavailable("not available for web");
	}
	async hide() {
		this.unavailable("not available for web");
	}
};
registerPlugin("SystemBars", { web: () => new SystemBarsPluginWeb() });
// node_modules/@capacitor/app/dist/esm/index.js
var App$1 = registerPlugin("App", { web: () => __vitePreloadThunk(() => import("./web-D1txLL9f.js").then((m) => () => new m.AppWeb()), []) });
registerPlugin("Browser", { web: () => __vitePreloadThunk(() => import("./web-CSkUZYEt.js").then((m) => () => new m.BrowserWeb()), []) });
// node_modules/@capacitor/splash-screen/dist/esm/index.js
var SplashScreen = registerPlugin("SplashScreen", { web: () => __vitePreloadThunk(() => import("./web-C_6oc1K0.js").then((m) => () => new m.SplashScreenWeb()), []) });
// node_modules/@capacitor/status-bar/dist/esm/definitions.js
var Style;
(function(Style) {
	/**
	* Light text for dark backgrounds.
	*
	* @since 1.0.0
	*/
	Style["Dark"] = "DARK";
	/**
	* Dark text for light backgrounds.
	*
	* @since 1.0.0
	*/
	Style["Light"] = "LIGHT";
	/**
	* The style is based on the device appearance.
	* If the device is using Dark mode, the statusbar text will be light.
	* If the device is using Light mode, the statusbar text will be dark.
	*
	* @since 1.0.0
	*/
	Style["Default"] = "DEFAULT";
})(Style || (Style = {}));
var Animation;
(function(Animation) {
	/**
	* No animation during show/hide.
	*
	* @since 1.0.0
	*/
	Animation["None"] = "NONE";
	/**
	* Slide animation during show/hide.
	* It doesn't work on iOS 15+.
	*
	* @deprecated Use Animation.Fade or Animation.None instead.
	*
	* @since 1.0.0
	*/
	Animation["Slide"] = "SLIDE";
	/**
	* Fade animation during show/hide.
	*
	* @since 1.0.0
	*/
	Animation["Fade"] = "FADE";
})(Animation || (Animation = {}));
// node_modules/@capacitor/status-bar/dist/esm/index.js
var StatusBar = registerPlugin("StatusBar");
// src/platform/nativeBridge.ts
function isNativePlatform() {
	return Capacitor.isNativePlatform();
}
function isNativeAndroid() {
	return Capacitor.getPlatform() === "android";
}
async function configureNativeChrome(theme = "light") {
	if (!isNativePlatform()) return;
	try {
		await StatusBar.setOverlaysWebView({ overlay: false });
		await StatusBar.setBackgroundColor({ color: theme === "dark" ? "#0D0D10" : "#F4F3F8" });
		await StatusBar.setStyle({ style: theme === "dark" ? Style.Dark : Style.Light });
	} catch {}
}
function triggerLightHaptic(durationMs = 12) {
	try {
		if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(durationMs);
	} catch {}
}
async function hideNativeSplash() {
	if (!isNativePlatform()) return;
	try {
		await SplashScreen.hide({ fadeOutDuration: 180 });
	} catch {}
}
function registerAppPauseFlush(onPause) {
	if (!isNativePlatform()) return () => {};
	let handle = null;
	let active = true;
	App$1.addListener("appStateChange", ({ isActive }) => {
		if (!isActive) onPause();
	}).then((listener) => {
		if (!active) listener.remove();
		else handle = listener;
	});
	return () => {
		active = false;
		if (handle) handle.remove();
	};
}
function registerAndroidBackButton(onBack) {
	if (!isNativeAndroid()) return () => {};
	let handle = null;
	let active = true;
	App$1.addListener("backButton", () => {
		if (!onBack()) App$1.exitApp();
	}).then((listener) => {
		if (!active) listener.remove();
		else handle = listener;
	});
	return () => {
		active = false;
		if (handle) handle.remove();
	};
}
// src/utils/localPreferences.ts
var LAST_BACKUP_KEY = "oyl_last_backup_at";
var BACKUP_REMINDER_DISMISSED_KEY = "oyl_backup_reminder_dismissed_at";
var WEEKLY_BACKUP_DISMISSED_KEY = "oyl_weekly_backup_banner_dismissed_at";
var DAILY_REMINDER_KEY = "oyl_daily_reminder_pref";
var LAST_REMINDER_DATE_KEY = "oyl_daily_reminder_last_date";
var SOUND_EFFECTS_KEY = "oyl_sound_effects_enabled";
var SOUND_THEME_KEY = "oyl_sound_effects_theme";
var SEVEN_DAYS_MS = 6048e5;
var THIRTY_DAYS_MS = 2592e6;
function safeRead(key) {
	try {
		return typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
	} catch {
		return null;
	}
}
function safeWrite(key, value) {
	try {
		if (typeof window !== "undefined") window.localStorage.setItem(key, value);
	} catch {}
}
function recordBackupExported() {
	safeWrite(LAST_BACKUP_KEY, (/* @__PURE__ */ new Date()).toISOString());
}
function getLastBackupDate() {
	return safeRead(LAST_BACKUP_KEY);
}
function dismissBackupReminder() {
	safeWrite(BACKUP_REMINDER_DISMISSED_KEY, (/* @__PURE__ */ new Date()).toISOString());
}
function shouldShowBackupReminder(hasRecords) {
	if (!hasRecords) return false;
	const now = Date.now();
	const dismissed = safeRead(BACKUP_REMINDER_DISMISSED_KEY);
	if (dismissed) {
		const dismissedMs = Date.parse(dismissed);
		if (Number.isFinite(dismissedMs) && now - dismissedMs < THIRTY_DAYS_MS) return false;
	}
	const lastBackup = safeRead(LAST_BACKUP_KEY);
	if (!lastBackup) return true;
	const backupMs = Date.parse(lastBackup);
	if (!Number.isFinite(backupMs)) return true;
	return now - backupMs >= THIRTY_DAYS_MS;
}
function dismissWeeklyBackupReminder() {
	safeWrite(WEEKLY_BACKUP_DISMISSED_KEY, (/* @__PURE__ */ new Date()).toISOString());
}
function shouldShowWeeklyBackupReminder(hasRecords) {
	if (!hasRecords) return false;
	const now = Date.now();
	const dismissed = safeRead(WEEKLY_BACKUP_DISMISSED_KEY);
	if (dismissed) {
		const dismissedMs = Date.parse(dismissed);
		if (Number.isFinite(dismissedMs) && now - dismissedMs < SEVEN_DAYS_MS) return false;
	}
	const lastBackup = safeRead(LAST_BACKUP_KEY);
	if (!lastBackup) return true;
	const backupMs = Date.parse(lastBackup);
	if (!Number.isFinite(backupMs)) return true;
	return now - backupMs >= SEVEN_DAYS_MS;
}
function getDaysSinceLastBackup() {
	const lastBackup = safeRead(LAST_BACKUP_KEY);
	if (!lastBackup) return null;
	const backupMs = Date.parse(lastBackup);
	if (!Number.isFinite(backupMs)) return null;
	return Math.max(0, Math.floor((Date.now() - backupMs) / 864e5));
}
function getDailyReminderPref() {
	const raw = safeRead(DAILY_REMINDER_KEY);
	if (!raw) return {
		enabled: false,
		time: "20:00"
	};
	try {
		const parsed = JSON.parse(raw);
		return {
			enabled: Boolean(parsed.enabled),
			time: typeof parsed.time === "string" && /^\d{2}:\d{2}$/.test(parsed.time) ? parsed.time : "20:00"
		};
	} catch {
		return {
			enabled: false,
			time: "20:00"
		};
	}
}
function saveDailyReminderPref(pref) {
	safeWrite(DAILY_REMINDER_KEY, JSON.stringify(pref));
}
function canUseBrowserNotifications() {
	return typeof window !== "undefined" && "Notification" in window;
}
function maybeTriggerLocalDailyReminder() {
	const pref = getDailyReminderPref();
	if (!pref.enabled || !canUseBrowserNotifications()) return;
	if (Notification.permission !== "granted") return;
	const now = /* @__PURE__ */ new Date();
	const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
	if (safeRead(LAST_REMINDER_DATE_KEY) === today) return;
	const [targetHour, targetMinute] = pref.time.split(":").map(Number);
	if (now.getHours() * 60 + now.getMinutes() < targetHour * 60 + targetMinute) return;
	try {
		new Notification("OYL — Daily check-in", {
			body: "Take a moment to check off today’s habits or tasks.",
			icon: "/icon.svg"
		});
		safeWrite(LAST_REMINDER_DATE_KEY, today);
	} catch {}
}
function getSoundEffectsEnabled() {
	return safeRead(SOUND_EFFECTS_KEY) === "true";
}
function saveSoundEffectsEnabled(enabled) {
	safeWrite(SOUND_EFFECTS_KEY, enabled ? "true" : "false");
}
function getSoundThemePreset() {
	const raw = safeRead(SOUND_THEME_KEY);
	if (raw === "retro_chime" || raw === "soft_ambient" || raw === "zen_bell") return raw;
	return "soft_ambient";
}
function saveSoundThemePreset(preset) {
	safeWrite(SOUND_THEME_KEY, preset);
}
var THEME_PREF_KEY = "oyl_theme_preference";
var PINNED_MODULES_KEY = "oyl_pinned_home_modules";
var DEFAULT_PINNED_MODULES = [
	"goals",
	"habits",
	"missions",
	"learning",
	"fitness",
	"finance"
];
function getThemePreference() {
	const raw = safeRead(THEME_PREF_KEY);
	if (raw === "light" || raw === "dark" || raw === "system") return raw;
	return "light";
}
function resolveEffectiveTheme(pref) {
	if (pref === "dark") return "dark";
	if (pref === "light") return "light";
	if (typeof window !== "undefined" && window.matchMedia) return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	return "light";
}
function applyThemeToDocument(pref) {
	const effective = resolveEffectiveTheme(pref);
	if (typeof document !== "undefined") {
		document.documentElement.classList.toggle("dark", effective === "dark");
		document.documentElement.style.colorScheme = effective;
		const statusBarColor = effective === "dark" ? "#0D0D10" : "#FAFAFA";
		document.querySelectorAll("meta[name=\"theme-color\"]").forEach((meta) => {
			meta.setAttribute("content", statusBarColor);
		});
		const appleStatus = document.querySelector("meta[name=\"apple-mobile-web-app-status-bar-style\"]");
		if (appleStatus) appleStatus.setAttribute("content", effective === "dark" ? "black-translucent" : "default");
	}
	return effective;
}
function saveThemePreference(pref) {
	safeWrite(THEME_PREF_KEY, pref);
	return applyThemeToDocument(pref);
}
function getPinnedModules() {
	const raw = safeRead(PINNED_MODULES_KEY);
	if (!raw) return [...DEFAULT_PINNED_MODULES];
	try {
		const parsed = JSON.parse(raw);
		if (Array.isArray(parsed) && parsed.length > 0 && parsed.every((x) => typeof x === "string")) return Array.from(new Set(parsed)).slice(0, 6);
	} catch {}
	return [...DEFAULT_PINNED_MODULES];
}
function savePinnedModules(ids) {
	const cleaned = Array.from(new Set(ids.filter((x) => typeof x === "string" && x.trim().length > 0))).slice(0, 6);
	safeWrite(PINNED_MODULES_KEY, JSON.stringify(cleaned));
	return cleaned;
}
// src/utils/soundEffects.ts
var audioCtx = null;
var SOUND_THEME_OPTIONS = [
	{
		id: "retro_chime",
		label: "Retro Chime",
		description: "Crisp classic two-step chime and upbeat rising arpeggio."
	},
	{
		id: "soft_ambient",
		label: "Soft Ambient",
		description: "Warm, mellow harmonic tones with a gentle fade."
	},
	{
		id: "zen_bell",
		label: "Zen Bell",
		description: "Resonant bell shimmer with a calm, lingering decay."
	}
];
function getAudioContext() {
	if (typeof window === "undefined") return null;
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return null;
		if (!audioCtx || audioCtx.state === "closed") audioCtx = new AudioCtx();
		if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
		return audioCtx;
	} catch {
		return null;
	}
}
var THEME_RECIPES = {
	soft_ambient: {
		filterFreq: 2200,
		filterQ: .7,
		habitTones: [{
			frequency: 523.25,
			startOffset: 0,
			duration: .24,
			peakGain: .085,
			type: "sine",
			overtoneRatio: 2,
			overtoneGain: .16
		}, {
			frequency: 783.99,
			startOffset: .085,
			duration: .38,
			peakGain: .075,
			type: "sine",
			overtoneRatio: 2,
			overtoneGain: .14
		}],
		levelUpTones: [
			{
				frequency: 523.25,
				startOffset: 0,
				duration: .42,
				peakGain: .07,
				type: "sine",
				overtoneRatio: 2,
				overtoneGain: .15
			},
			{
				frequency: 659.25,
				startOffset: .08,
				duration: .46,
				peakGain: .07,
				type: "sine",
				overtoneRatio: 2,
				overtoneGain: .15
			},
			{
				frequency: 783.99,
				startOffset: .16,
				duration: .52,
				peakGain: .075,
				type: "sine",
				overtoneRatio: 2,
				overtoneGain: .15
			},
			{
				frequency: 1046.5,
				startOffset: .25,
				duration: .68,
				peakGain: .08,
				type: "sine",
				overtoneRatio: 2,
				overtoneGain: .12
			}
		]
	},
	retro_chime: {
		filterFreq: 3400,
		filterQ: 1.1,
		habitTones: [{
			frequency: 659.25,
			startOffset: 0,
			duration: .1,
			peakGain: .055,
			type: "square",
			overtoneType: "triangle",
			overtoneRatio: 1,
			overtoneGain: .4,
			attack: .008
		}, {
			frequency: 987.77,
			startOffset: .075,
			duration: .19,
			peakGain: .06,
			type: "square",
			overtoneType: "triangle",
			overtoneRatio: 1,
			overtoneGain: .45,
			attack: .008
		}],
		levelUpTones: [
			{
				frequency: 523.25,
				startOffset: 0,
				duration: .11,
				peakGain: .05,
				type: "square",
				overtoneType: "triangle",
				overtoneRatio: 1,
				overtoneGain: .35,
				attack: .008
			},
			{
				frequency: 659.25,
				startOffset: .075,
				duration: .11,
				peakGain: .05,
				type: "square",
				overtoneType: "triangle",
				overtoneRatio: 1,
				overtoneGain: .35,
				attack: .008
			},
			{
				frequency: 783.99,
				startOffset: .15,
				duration: .12,
				peakGain: .055,
				type: "square",
				overtoneType: "triangle",
				overtoneRatio: 1,
				overtoneGain: .35,
				attack: .008
			},
			{
				frequency: 1046.5,
				startOffset: .23,
				duration: .28,
				peakGain: .062,
				type: "square",
				overtoneType: "triangle",
				overtoneRatio: 1,
				overtoneGain: .4,
				attack: .008
			}
		]
	},
	zen_bell: {
		filterFreq: 1900,
		filterQ: .85,
		habitTones: [{
			frequency: 587.33,
			startOffset: 0,
			duration: .78,
			peakGain: .085,
			type: "sine",
			overtoneType: "sine",
			overtoneRatio: 2.756,
			overtoneGain: .2,
			attack: .006
		}, {
			frequency: 1174.66,
			startOffset: .004,
			duration: .42,
			peakGain: .025,
			type: "sine",
			overtoneType: "sine",
			overtoneRatio: 1.5,
			overtoneGain: .15,
			attack: .006
		}],
		levelUpTones: [
			{
				frequency: 587.33,
				startOffset: 0,
				duration: .92,
				peakGain: .075,
				type: "sine",
				overtoneType: "sine",
				overtoneRatio: 2.756,
				overtoneGain: .18,
				attack: .008
			},
			{
				frequency: 880,
				startOffset: .14,
				duration: 1,
				peakGain: .068,
				type: "sine",
				overtoneType: "sine",
				overtoneRatio: 2.756,
				overtoneGain: .16,
				attack: .008
			},
			{
				frequency: 1174.66,
				startOffset: .3,
				duration: 1.25,
				peakGain: .06,
				type: "sine",
				overtoneType: "sine",
				overtoneRatio: 2,
				overtoneGain: .14,
				attack: .01
			}
		]
	}
};
function scheduleTone(ctx, masterGain, tone) {
	const osc = ctx.createOscillator();
	const harmonic = ctx.createOscillator();
	const env = ctx.createGain();
	const harmonicGain = ctx.createGain();
	const start = ctx.currentTime + tone.startOffset;
	const end = start + tone.duration;
	const attack = tone.attack ?? Math.min(.025, tone.duration * .2);
	osc.type = tone.type ?? "sine";
	osc.frequency.setValueAtTime(tone.frequency, start);
	harmonic.type = tone.overtoneType ?? "triangle";
	harmonic.frequency.setValueAtTime(tone.frequency * (tone.overtoneRatio ?? 2), start);
	harmonicGain.gain.setValueAtTime(tone.overtoneGain ?? .15, start);
	env.gain.setValueAtTime(1e-4, start);
	env.gain.exponentialRampToValueAtTime(tone.peakGain, start + attack);
	env.gain.exponentialRampToValueAtTime(1e-4, end);
	osc.connect(env);
	harmonic.connect(harmonicGain);
	harmonicGain.connect(env);
	env.connect(masterGain);
	osc.start(start);
	harmonic.start(start);
	osc.stop(end + .03);
	harmonic.stop(end + .03);
}
function playRecipe(kind, options) {
	if (!options?.force && !getSoundEffectsEnabled()) return;
	const ctx = getAudioContext();
	if (!ctx) return;
	const recipe = THEME_RECIPES[options?.preset ?? getSoundThemePreset()] ?? THEME_RECIPES.soft_ambient;
	const tones = kind === "level_up" ? recipe.levelUpTones : recipe.habitTones;
	try {
		const filter = ctx.createBiquadFilter();
		filter.type = "lowpass";
		filter.frequency.setValueAtTime(recipe.filterFreq, ctx.currentTime);
		filter.Q.setValueAtTime(recipe.filterQ, ctx.currentTime);
		const masterGain = ctx.createGain();
		masterGain.gain.setValueAtTime(.9, ctx.currentTime);
		filter.connect(masterGain);
		masterGain.connect(ctx.destination);
		const routedGain = ctx.createGain();
		routedGain.gain.setValueAtTime(1, ctx.currentTime);
		routedGain.connect(filter);
		for (const tone of tones) scheduleTone(ctx, routedGain, tone);
	} catch {}
}
/**
* Plays the selected audio theme's habit completion cue.
*/
function playHabitCompleteChime(options) {
	playRecipe("habit", options);
}
/**
* Plays the selected audio theme's gentle level-up cue.
*/
function playLevelUpChord(options) {
	playRecipe("level_up", options);
}
// src/context/EvolveContext.tsx
function uid(prefix) {
	return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}
function collectActiveDates(snapshot) {
	return [...snapshot.xpEvents.map((e) => getXpEventLocalDate(e)), ...snapshot.habitLogs.filter((l) => l.completed).map((l) => l.date)];
}
function syncStreakFreezesOnSnapshot(snapshot) {
	const streak = computeStreak(collectActiveDates(snapshot), snapshot.streakFreeze?.frozenDates ?? []);
	const totalXp = Math.max(0, snapshot.xpEvents.reduce((sum, e) => sum + e.amount, 0));
	const habitLogsCount = snapshot.habitLogs.filter((l) => l.completed).length;
	const rewardEval = evaluateStreakFreezeRewards(snapshot.streakFreeze, {
		totalXp,
		streak,
		habitLogsCount
	});
	if (rewardEval.earnedCount === 0 && snapshot.streakFreeze) return {
		next: snapshot,
		earnedLabels: []
	};
	return {
		next: {
			...snapshot,
			streakFreeze: rewardEval.nextState
		},
		earnedLabels: rewardEval.newlyEarnedLabels
	};
}
var EvolveContext = import_react.createContext(null);
var EvolveProvider = ({ children }) => {
	const [data, setData] = import_react.useState(() => createEmptySnapshot());
	const [isLoading, setIsLoading] = import_react.useState(true);
	const [storageStatus, setStorageStatus] = import_react.useState("loading");
	const [storageError, setStorageError] = import_react.useState(null);
	const [progressionNotice, setProgressionNotice] = import_react.useState(null);
	const [undoNotice, setUndoNotice] = import_react.useState(null);
	const [habitCelebrationKey, setHabitCelebrationKey] = import_react.useState(0);
	const [lastCelebratedHabitId, setLastCelebratedHabitId] = import_react.useState(null);
	const noticeTimerRef = import_react.useRef(null);
	const undoTimerRef = import_react.useRef(null);
	const dataRef = import_react.useRef(data);
	const hasLoadedRef = import_react.useRef(false);
	const autoWriteBlockedRef = import_react.useRef(false);
	const isDirtyRef = import_react.useRef(false);
	const saveTimerRef = import_react.useRef(null);
	const saveRevisionRef = import_react.useRef(0);
	const writeQueueRef = import_react.useRef(new SnapshotWriteQueue());
	import_react.useEffect(() => {
		dataRef.current = data;
	}, [data]);
	const clearPendingSaveTimer = import_react.useCallback(() => {
		if (saveTimerRef.current) {
			window.clearTimeout(saveTimerRef.current);
			saveTimerRef.current = null;
		}
	}, []);
	const persistSnapshot = import_react.useCallback((snapshot) => {
		const rev = ++saveRevisionRef.current;
		setStorageStatus("saving");
		return writeQueueRef.current.enqueue(snapshot).then(() => {
			if (rev === saveRevisionRef.current) {
				isDirtyRef.current = false;
				setStorageStatus("saved");
				setStorageError(null);
			}
		}).catch((err) => {
			if (rev === saveRevisionRef.current) {
				setStorageStatus("write_error");
				setStorageError(err instanceof Error ? err.message : "Unable to save data locally.");
			}
			throw err;
		});
	}, []);
	const performLoad = import_react.useCallback(async () => {
		clearPendingSaveTimer();
		setIsLoading(true);
		setStorageStatus("loading");
		setStorageError(null);
		const result = await loadSnapshotFromIndexedDB();
		if (result.status === "error") {
			autoWriteBlockedRef.current = true;
			hasLoadedRef.current = false;
			setStorageStatus("load_error");
			setStorageError(result.error);
		} else if (result.status === "empty") {
			autoWriteBlockedRef.current = false;
			hasLoadedRef.current = true;
			if (!isDirtyRef.current) {
				dataRef.current = result.snapshot;
				setData(result.snapshot);
			}
			setStorageStatus("saved");
			setStorageError(null);
		} else {
			autoWriteBlockedRef.current = false;
			hasLoadedRef.current = true;
			let loadedSnapshot = result.snapshot;
			let autoProtectedNotice = null;
			let mutatedOnLoad = false;
			if (loadedSnapshot.streakFreeze?.armedForMissedDay && loadedSnapshot.streakFreeze.available > 0) {
				const prot = getStreakProtectionStatus(collectActiveDates(loadedSnapshot), loadedSnapshot.streakFreeze);
				if (prot.canRescueYesterday) {
					const applied = activateStreakFreeze(loadedSnapshot.streakFreeze, prot.yesterdayDate);
					if (applied.activated) {
						loadedSnapshot = {
							...loadedSnapshot,
							streakFreeze: applied.nextState
						};
						mutatedOnLoad = true;
						autoProtectedNotice = {
							id: `freeze_auto_${prot.yesterdayDate}`,
							kind: "streak_freeze",
							title: "Streak Freeze saved your streak",
							subtitle: `Auto-protected ${prot.yesterdayDate} to preserve your ${prot.rescuableStreak}-day streak.`
						};
					}
				}
			}
			const freezeRewardCheck = syncStreakFreezesOnSnapshot(loadedSnapshot);
			if (freezeRewardCheck.next !== loadedSnapshot) {
				loadedSnapshot = freezeRewardCheck.next;
				mutatedOnLoad = true;
			}
			isDirtyRef.current = mutatedOnLoad;
			dataRef.current = loadedSnapshot;
			setData(loadedSnapshot);
			setStorageStatus("saved");
			setStorageError(null);
			if (autoProtectedNotice) {
				if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
				setProgressionNotice(autoProtectedNotice);
				noticeTimerRef.current = window.setTimeout(() => {
					setProgressionNotice(null);
					noticeTimerRef.current = null;
				}, 4500);
			}
		}
		setIsLoading(false);
	}, [clearPendingSaveTimer]);
	const retrySaveToStorage = import_react.useCallback(async () => {
		if (autoWriteBlockedRef.current || !hasLoadedRef.current) {
			setStorageStatus("load_error");
			return;
		}
		clearPendingSaveTimer();
		try {
			await persistSnapshot(dataRef.current);
		} catch {}
	}, [clearPendingSaveTimer, persistSnapshot]);
	import_react.useEffect(() => {
		performLoad();
	}, [performLoad]);
	import_react.useEffect(() => {
		if (!hasLoadedRef.current || autoWriteBlockedRef.current || !isDirtyRef.current) return;
		clearPendingSaveTimer();
		setStorageStatus("saving");
		saveTimerRef.current = window.setTimeout(() => {
			saveTimerRef.current = null;
			persistSnapshot(dataRef.current).catch(() => {});
		}, 250);
		return () => {
			clearPendingSaveTimer();
		};
	}, [
		data,
		clearPendingSaveTimer,
		persistSnapshot
	]);
	import_react.useEffect(() => {
		const flushNow = () => {
			if (!hasLoadedRef.current || autoWriteBlockedRef.current || !isDirtyRef.current) return;
			clearPendingSaveTimer();
			persistSnapshot(dataRef.current).catch(() => {});
		};
		const onVisibility = () => {
			if (document.visibilityState === "hidden") flushNow();
		};
		window.addEventListener("pagehide", flushNow);
		document.addEventListener("visibilitychange", onVisibility);
		const removeAppPause = registerAppPauseFlush(flushNow);
		return () => {
			window.removeEventListener("pagehide", flushNow);
			document.removeEventListener("visibilitychange", onVisibility);
			removeAppPause();
		};
	}, [clearPendingSaveTimer, persistSnapshot]);
	const mutate = import_react.useCallback((updater) => {
		const next = updater(dataRef.current);
		if (next === dataRef.current) return;
		isDirtyRef.current = true;
		dataRef.current = next;
		setData(next);
	}, []);
	const dismissProgressionNotice = import_react.useCallback(() => {
		if (noticeTimerRef.current) {
			window.clearTimeout(noticeTimerRef.current);
			noticeTimerRef.current = null;
		}
		setProgressionNotice(null);
	}, []);
	const dismissUndoNotice = import_react.useCallback(() => {
		if (undoTimerRef.current) {
			window.clearTimeout(undoTimerRef.current);
			undoTimerRef.current = null;
		}
		setUndoNotice(null);
	}, []);
	const pushUndoNotice = import_react.useCallback((notice) => {
		if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
		setUndoNotice({
			...notice,
			id: uid("undo")
		});
		undoTimerRef.current = window.setTimeout(() => {
			setUndoNotice(null);
			undoTimerRef.current = null;
		}, 5500);
	}, []);
	const triggerUndoNotice = import_react.useCallback(() => {
		setUndoNotice((current) => {
			if (current) current.onUndo();
			if (undoTimerRef.current) {
				window.clearTimeout(undoTimerRef.current);
				undoTimerRef.current = null;
			}
			return null;
		});
	}, []);
	const showNotice = import_react.useCallback((nextNotice) => {
		if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
		setProgressionNotice(nextNotice);
		noticeTimerRef.current = window.setTimeout(() => {
			setProgressionNotice(null);
			noticeTimerRef.current = null;
		}, 4500);
	}, []);
	const pushNoticeFromResult = import_react.useCallback((result, earnedFreezeLabels = []) => {
		if (!result.awarded && earnedFreezeLabels.length === 0) return;
		let nextNotice = null;
		if (result.leveledUp && result.levelUpEvent) {
			playLevelUpChord();
			nextNotice = {
				id: result.levelUpEvent.id,
				kind: "level_up",
				title: `Level ${result.levelUpEvent.newLevel} reached`,
				subtitle: `Rank: ${result.levelUpEvent.rankTitle}`,
				badgeText: result.event && result.event.amount > 0 ? `+${Math.round(result.event.amount)} XP earned` : void 0
			};
		} else if (result.newlyUnlockedAchievements.length > 0) {
			const first = result.newlyUnlockedAchievements[0];
			nextNotice = {
				id: `ach_${first.id}`,
				kind: "achievement",
				title: `Achievement unlocked: ${first.title}`,
				subtitle: first.description
			};
		} else if (earnedFreezeLabels.length > 0) nextNotice = {
			id: `freeze_earn_${Date.now()}`,
			kind: "streak_freeze",
			title: `Streak Freeze earned (+${earnedFreezeLabels.length})`,
			subtitle: `${earnedFreezeLabels[0]} · Ready to protect a missed day`
		};
		if (!nextNotice) return;
		showNotice(nextNotice);
	}, [showNotice]);
	const applyAndNotifyDetailed = import_react.useCallback((updater) => {
		const res = updater(dataRef.current);
		if (res.next === dataRef.current && !res.awarded) return {
			awarded: false,
			leveledUp: false
		};
		const { next: withFreezeRewards, earnedLabels } = syncStreakFreezesOnSnapshot(res.next);
		isDirtyRef.current = true;
		dataRef.current = withFreezeRewards;
		setData(withFreezeRewards);
		pushNoticeFromResult(res, earnedLabels);
		return {
			awarded: res.awarded,
			leveledUp: res.leveledUp
		};
	}, [pushNoticeFromResult]);
	const applyAndNotify = import_react.useCallback((updater) => applyAndNotifyDetailed(updater).awarded, [applyAndNotifyDetailed]);
	const awardXp = import_react.useCallback((params) => {
		return applyAndNotify((prev) => applyXpEvent(prev, params));
	}, [applyAndNotify]);
	const recordXpCorrection = import_react.useCallback((originalEventId, deltaAmount, reason) => {
		return applyAndNotify((prev) => createAuditableXpCorrection(prev, {
			originalEventId,
			deltaAmount,
			reason
		}));
	}, [applyAndNotify]);
	const adjustAttributeManually = import_react.useCallback((key, delta, reason) => {
		if (!reason.trim() || delta === 0) return;
		const now = (/* @__PURE__ */ new Date()).toISOString();
		mutate((prev) => ({
			...prev,
			attributes: prev.attributes.map((a) => a.key === key ? {
				...a,
				score: Math.max(0, a.score + delta),
				updatedAt: now
			} : a),
			attributeHistory: [{
				id: uid("ah"),
				attributeKey: key,
				delta,
				reason: reason.trim(),
				source: "manual",
				timestamp: now
			}, ...prev.attributeHistory]
		}));
	}, [mutate]);
	const updatePreferences = import_react.useCallback((patch) => {
		mutate((prev) => ({
			...prev,
			preferences: {
				...prev.preferences,
				...patch
			}
		}));
	}, [mutate]);
	const completeOnboarding = import_react.useCallback((patch) => {
		updatePreferences({
			...patch,
			onboardingCompleted: true
		});
	}, [updatePreferences]);
	const addHabit = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const habit = {
			id: uid("hab"),
			title: input.title.trim(),
			category: input.category.trim() || "General",
			attributeKey: input.attributeKey,
			xpReward: Math.max(5, Math.min(200, Math.round(input.xpReward))),
			targetDaysPerWeek: Math.max(1, Math.min(7, Math.round(input.targetDaysPerWeek))),
			trackingMode: input.trackingMode ?? "completion",
			targetValue: input.trackingMode && input.trackingMode !== "completion" ? Math.max(1, Number(input.targetValue) || 1) : void 0,
			unit: input.trackingMode === "duration" ? "min" : input.trackingMode === "quantity" ? input.unit?.trim() || "reps" : void 0,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			archived: false
		};
		mutate((prev) => ({
			...prev,
			habits: [habit, ...prev.habits]
		}));
	}, [mutate]);
	const toggleHabitToday = import_react.useCallback((habitId, date = getTodayDateString()) => {
		const logId = `${habitId}_${date}`;
		let removedLog = null;
		let removedHabitTitle = "";
		const outcome = applyAndNotifyDetailed((prev) => {
			const habit = prev.habits.find((h) => h.id === habitId);
			if (!habit) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const existing = prev.habitLogs.find((l) => l.id === logId);
			if (existing && existing.completed) {
				removedLog = existing;
				removedHabitTitle = habit.title;
				return {
					next: {
						...prev,
						habitLogs: prev.habitLogs.filter((l) => l.id !== logId)
					},
					awarded: false,
					leveledUp: false,
					newlyUnlockedAchievements: []
				};
			}
			const now = (/* @__PURE__ */ new Date()).toISOString();
			const nextLog = {
				id: logId,
				habitId,
				date,
				completed: true,
				value: habit.targetValue,
				completedAt: now
			};
			return applyXpEvent({
				...prev,
				habitLogs: [nextLog, ...prev.habitLogs.filter((l) => l.id !== logId)]
			}, {
				sourceId: `habit_log_${logId}`,
				idempotencyKey: `habit:${habitId}:${date}`,
				sourceType: "habit",
				amount: habit.xpReward,
				reason: `Habit: ${habit.title}`,
				attributeKey: resolveActivityAttribute("habit", { explicit: habit.attributeKey }),
				attributeDelta: calculateHabitAttributeDelta(habit.xpReward),
				localDate: date
			});
		});
		if (outcome.awarded) {
			triggerLightHaptic(14);
			setLastCelebratedHabitId(habitId);
			setHabitCelebrationKey((k) => k + 1);
			if (!outcome.leveledUp) playHabitCompleteChime();
		} else if (removedLog) {
			const snapshotLog = removedLog;
			pushUndoNotice({
				title: "Habit check-in cleared",
				subtitle: removedHabitTitle,
				onUndo: () => {
					mutate((prev) => ({
						...prev,
						habitLogs: [snapshotLog, ...prev.habitLogs.filter((l) => l.id !== logId)]
					}));
				}
			});
		}
	}, [
		applyAndNotifyDetailed,
		mutate,
		pushUndoNotice
	]);
	const logHabitProgress = import_react.useCallback((habitId, value, date = getTodayDateString()) => {
		const logId = `${habitId}_${date}`;
		const outcome = applyAndNotifyDetailed((prev) => {
			const habit = prev.habits.find((h) => h.id === habitId);
			if (!habit) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const target = habit.targetValue ?? 1;
			const safeVal = Math.max(0, Number(value) || 0);
			const completed = safeVal >= target;
			const nextLog = {
				id: logId,
				habitId,
				date,
				completed,
				value: safeVal,
				completedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			const updated = {
				...prev,
				habitLogs: [nextLog, ...prev.habitLogs.filter((l) => l.id !== logId)]
			};
			if (!completed) return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			return applyXpEvent(updated, {
				sourceId: `habit_log_${logId}`,
				idempotencyKey: `habit:${habitId}:${date}`,
				sourceType: "habit",
				amount: habit.xpReward,
				reason: `Habit: ${habit.title} (${safeVal} ${habit.unit ?? ""})`.trim(),
				attributeKey: resolveActivityAttribute("habit", { explicit: habit.attributeKey }),
				attributeDelta: calculateHabitAttributeDelta(habit.xpReward),
				localDate: date
			});
		});
		if (outcome.awarded) {
			setLastCelebratedHabitId(habitId);
			setHabitCelebrationKey((k) => k + 1);
			if (!outcome.leveledUp) playHabitCompleteChime();
		}
	}, [applyAndNotifyDetailed]);
	const reduceHabitTarget = import_react.useCallback((habitId) => {
		mutate((prev) => ({
			...prev,
			habits: prev.habits.map((h) => {
				if (h.id !== habitId) return h;
				const nextDays = Math.max(1, h.targetDaysPerWeek - 1);
				const nextValue = h.targetValue ? Math.max(1, Math.round(h.targetValue * .75)) : void 0;
				return {
					...h,
					targetDaysPerWeek: nextDays,
					targetValue: nextValue
				};
			})
		}));
	}, [mutate]);
	const markHabitSkipped = import_react.useCallback((habitId, date = getTodayDateString()) => {
		const logId = `${habitId}_${date}`;
		let prevLog;
		let habitTitle = "";
		let didSkip = false;
		mutate((prev) => {
			const habit = prev.habits.find((h) => h.id === habitId);
			if (!habit) return prev;
			habitTitle = habit.title;
			const existing = prev.habitLogs.find((l) => l.id === logId);
			prevLog = existing;
			if (existing && existing.skipped) {
				didSkip = false;
				return {
					...prev,
					habitLogs: prev.habitLogs.filter((l) => l.id !== logId)
				};
			}
			didSkip = true;
			return {
				...prev,
				habitLogs: [{
					id: logId,
					habitId,
					date,
					completed: false,
					skipped: true,
					completedAt: (/* @__PURE__ */ new Date()).toISOString()
				}, ...prev.habitLogs.filter((l) => l.id !== logId)]
			};
		});
		if (habitTitle) {
			const savedPrev = prevLog;
			pushUndoNotice({
				title: didSkip ? "Habit skipped (no penalty)" : "Skip removed",
				subtitle: habitTitle,
				onUndo: () => {
					mutate((prev) => ({
						...prev,
						habitLogs: savedPrev ? [savedPrev, ...prev.habitLogs.filter((l) => l.id !== logId)] : prev.habitLogs.filter((l) => l.id !== logId)
					}));
				}
			});
		}
	}, [mutate, pushUndoNotice]);
	const archiveHabit = import_react.useCallback((habitId, archived) => {
		const target = dataRef.current.habits.find((h) => h.id === habitId);
		if (!target) return;
		mutate((prev) => ({
			...prev,
			habits: prev.habits.map((h) => h.id === habitId ? {
				...h,
				archived
			} : h)
		}));
		pushUndoNotice({
			title: archived ? "Habit archived" : "Habit restored",
			subtitle: target.title,
			onUndo: () => {
				mutate((prev) => ({
					...prev,
					habits: prev.habits.map((h) => h.id === habitId ? {
						...h,
						archived: !archived
					} : h)
				}));
			}
		});
	}, [mutate, pushUndoNotice]);
	const updateHabit = import_react.useCallback((habitId, patch) => {
		mutate((prev) => ({
			...prev,
			habits: prev.habits.map((h) => {
				if (h.id !== habitId) return h;
				const nextMode = patch.trackingMode ?? h.trackingMode ?? "completion";
				return {
					...h,
					...patch,
					title: patch.title !== void 0 ? patch.title.trim() || h.title : h.title,
					xpReward: patch.xpReward !== void 0 ? Math.max(5, Math.min(200, Math.round(patch.xpReward))) : h.xpReward,
					targetDaysPerWeek: patch.targetDaysPerWeek !== void 0 ? Math.max(1, Math.min(7, Math.round(patch.targetDaysPerWeek))) : h.targetDaysPerWeek,
					trackingMode: nextMode,
					targetValue: nextMode === "completion" ? void 0 : Math.max(1, Number(patch.targetValue ?? h.targetValue) || 1),
					unit: nextMode === "duration" ? "min" : nextMode === "quantity" ? (patch.unit ?? h.unit)?.trim() || "reps" : void 0
				};
			})
		}));
	}, [mutate]);
	const deleteHabit = import_react.useCallback((habitId) => {
		mutate((prev) => ({
			...prev,
			habits: prev.habits.filter((h) => h.id !== habitId),
			habitLogs: prev.habitLogs.filter((l) => l.habitId !== habitId)
		}));
	}, [mutate]);
	const addGoal = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const goal = {
			id: uid("goal"),
			title: input.title.trim(),
			description: input.description.trim(),
			timeframe: input.timeframe,
			category: input.category.trim() || "Personal",
			targetDate: input.targetDate,
			progress: 0,
			milestones: input.milestones.map((m) => m.trim()).filter(Boolean).map((title) => ({
				id: uid("ms"),
				title,
				completed: false
			})),
			completed: false,
			paused: false,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			goals: [goal, ...prev.goals]
		}));
	}, [mutate]);
	const toggleGoalMilestone = import_react.useCallback((goalId, milestoneId) => {
		applyAndNotify((prev) => {
			const goal = prev.goals.find((g) => g.id === goalId);
			if (!goal) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			let justCompleted = false;
			const milestones = goal.milestones.map((m) => {
				if (m.id !== milestoneId) return m;
				const nextCompleted = !m.completed;
				if (nextCompleted) justCompleted = true;
				return {
					...m,
					completed: nextCompleted
				};
			});
			const doneCount = milestones.filter((m) => m.completed).length;
			const progress = milestones.length > 0 ? Math.round(doneCount / milestones.length * 100) : goal.progress;
			const updated = {
				...prev,
				goals: prev.goals.map((g) => g.id === goalId ? {
					...g,
					milestones,
					progress
				} : g)
			};
			if (!justCompleted) return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			return applyXpEvent(updated, {
				sourceId: `milestone_${milestoneId}`,
				idempotencyKey: `milestone:${goalId}:${milestoneId}`,
				sourceType: "milestone",
				amount: FIXED_REWARD_XP.goalMilestone.xp,
				reason: `Milestone reached: ${goal.title}`,
				attributeKey: resolveActivityAttribute("milestone"),
				attributeDelta: FIXED_REWARD_XP.goalMilestone.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const toggleGoalComplete = import_react.useCallback((goalId) => {
		applyAndNotify((prev) => {
			const goal = prev.goals.find((g) => g.id === goalId);
			if (!goal) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const completed = !goal.completed;
			const updated = {
				...prev,
				goals: prev.goals.map((g) => g.id === goalId ? {
					...g,
					completed,
					paused: false,
					progress: completed ? 100 : g.progress === 100 ? 0 : g.progress,
					completedAt: completed ? (/* @__PURE__ */ new Date()).toISOString() : void 0
				} : g)
			};
			if (!completed) return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const reward = calculateGoalCompletionXp(goal.timeframe);
			return applyXpEvent(updated, {
				sourceId: `goal_complete_${goalId}`,
				idempotencyKey: `goal:${goalId}`,
				sourceType: "goal",
				amount: reward.xp,
				reason: `Goal completed: ${goal.title}`,
				attributeKey: resolveActivityAttribute("goal"),
				attributeDelta: reward.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const toggleGoalPause = import_react.useCallback((goalId) => {
		mutate((prev) => ({
			...prev,
			goals: prev.goals.map((g) => {
				if (g.id !== goalId) return g;
				const nextPaused = !g.paused;
				return {
					...g,
					paused: nextPaused,
					status: nextPaused ? "paused" : "active"
				};
			})
		}));
	}, [mutate]);
	const setGoalStatus = import_react.useCallback((goalId, status) => {
		applyAndNotify((prev) => {
			const goal = prev.goals.find((g) => g.id === goalId);
			if (!goal) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const completed = status === "completed";
			const paused = status === "paused";
			const updated = {
				...prev,
				goals: prev.goals.map((g) => g.id === goalId ? {
					...g,
					status,
					completed,
					paused,
					progress: completed ? 100 : status === "not_started" && g.milestones.length === 0 ? 0 : g.progress,
					completedAt: completed ? (/* @__PURE__ */ new Date()).toISOString() : void 0
				} : g)
			};
			if (!completed) return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const reward = calculateGoalCompletionXp(goal.timeframe);
			return applyXpEvent(updated, {
				sourceId: `goal_complete_${goalId}`,
				idempotencyKey: `goal:${goalId}`,
				sourceType: "goal",
				amount: reward.xp,
				reason: `Goal completed: ${goal.title}`,
				attributeKey: resolveActivityAttribute("goal"),
				attributeDelta: reward.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const archiveGoal = import_react.useCallback((goalId, archived) => {
		mutate((prev) => ({
			...prev,
			goals: prev.goals.map((g) => g.id === goalId ? {
				...g,
				archived
			} : g)
		}));
	}, [mutate]);
	const updateGoal = import_react.useCallback((goalId, patch) => {
		mutate((prev) => ({
			...prev,
			goals: prev.goals.map((g) => g.id === goalId ? {
				...g,
				...patch,
				title: patch.title !== void 0 ? patch.title.trim() || g.title : g.title,
				completed: patch.status !== void 0 ? patch.status === "completed" : g.completed,
				paused: patch.status !== void 0 ? patch.status === "paused" : g.paused,
				progress: patch.progress !== void 0 ? Math.max(0, Math.min(100, Math.round(patch.progress))) : g.progress
			} : g)
		}));
	}, [mutate]);
	const addGoalMilestone = import_react.useCallback((goalId, title) => {
		if (!title.trim()) return;
		mutate((prev) => ({
			...prev,
			goals: prev.goals.map((g) => {
				if (g.id !== goalId) return g;
				const milestones = [...g.milestones, {
					id: uid("ms"),
					title: title.trim(),
					completed: false
				}];
				const done = milestones.filter((m) => m.completed).length;
				return {
					...g,
					milestones,
					progress: Math.round(done / milestones.length * 100)
				};
			})
		}));
	}, [mutate]);
	const deleteGoal = import_react.useCallback((goalId) => {
		mutate((prev) => ({
			...prev,
			goals: prev.goals.filter((g) => g.id !== goalId),
			dailyPlanTasks: prev.dailyPlanTasks.map((t) => t.goalId === goalId ? {
				...t,
				goalId: void 0
			} : t)
		}));
	}, [mutate]);
	const addDailyTask = import_react.useCallback((title, timeBlock, date = getTodayDateString(), goalId, category, priority = "medium", deadline) => {
		if (!title.trim()) return;
		const task = {
			id: uid("dt"),
			date,
			title: title.trim(),
			timeBlock: timeBlock.trim() || "Focus Block",
			category: category?.trim() || "General",
			priority,
			deadline: deadline?.trim() || void 0,
			completed: false,
			goalId,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			dailyPlanTasks: [task, ...prev.dailyPlanTasks]
		}));
	}, [mutate]);
	const updateDailyTask = import_react.useCallback((taskId, patch) => {
		mutate((prev) => ({
			...prev,
			dailyPlanTasks: prev.dailyPlanTasks.map((t) => t.id === taskId ? {
				...t,
				...patch,
				title: patch.title !== void 0 ? patch.title.trim() || t.title : t.title
			} : t)
		}));
	}, [mutate]);
	const moveTaskToDate = import_react.useCallback((taskId, newDate) => {
		if (!/^\d{4}-\d{2}-\d{2}$/.test(newDate)) return;
		mutate((prev) => ({
			...prev,
			dailyPlanTasks: prev.dailyPlanTasks.map((t) => t.id === taskId ? {
				...t,
				date: newDate
			} : t)
		}));
	}, [mutate]);
	const toggleDailyTask = import_react.useCallback((taskId) => {
		applyAndNotify((prev) => {
			const task = prev.dailyPlanTasks.find((t) => t.id === taskId);
			if (!task) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const completed = !task.completed;
			const updated = {
				...prev,
				dailyPlanTasks: prev.dailyPlanTasks.map((t) => t.id === taskId ? {
					...t,
					completed
				} : t)
			};
			if (!completed) return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			return applyXpEvent(updated, {
				sourceId: `daily_task_${taskId}`,
				idempotencyKey: `planner:${taskId}`,
				sourceType: "planner",
				amount: FIXED_REWARD_XP.dailyTask.xp,
				reason: `Planner task: ${task.title}`,
				attributeKey: resolveActivityAttribute("planner"),
				attributeDelta: FIXED_REWARD_XP.dailyTask.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const deleteDailyTask = import_react.useCallback((taskId) => {
		mutate((prev) => ({
			...prev,
			dailyPlanTasks: prev.dailyPlanTasks.filter((t) => t.id !== taskId)
		}));
	}, [mutate]);
	const addWeeklyReview = import_react.useCallback((input) => {
		const review = {
			...input,
			id: uid("wr"),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		applyAndNotify((prev) => {
			return applyXpEvent({
				...prev,
				weeklyReviews: [review, ...prev.weeklyReviews]
			}, {
				sourceId: `weekly_review_${review.id}`,
				idempotencyKey: `weekly_review:${review.id}`,
				sourceType: "journal",
				amount: FIXED_REWARD_XP.weeklyReview.xp,
				reason: `Weekly review: ${review.weekStartDate}`,
				attributeKey: resolveActivityAttribute("journal"),
				attributeDelta: FIXED_REWARD_XP.weeklyReview.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const deleteWeeklyReview = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			weeklyReviews: prev.weeklyReviews.filter((r) => r.id !== id)
		}));
	}, [mutate]);
	const addMission = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const mission = {
			id: uid("ms"),
			title: input.title.trim(),
			description: input.description.trim(),
			type: input.type,
			category: input.category.trim() || "General",
			difficulty: input.difficulty,
			xpReward: input.xpReward ?? DIFFICULTY_XP[input.difficulty],
			attributeKey: input.attributeKey,
			deadline: input.deadline,
			completed: false,
			skipped: false,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			missions: [mission, ...prev.missions]
		}));
	}, [mutate]);
	const updateMission = import_react.useCallback((missionId, patch) => {
		mutate((prev) => ({
			...prev,
			missions: prev.missions.map((m) => {
				if (m.id !== missionId) return m;
				const nextDifficulty = patch.difficulty ?? m.difficulty;
				return {
					...m,
					...patch,
					title: patch.title !== void 0 ? patch.title.trim() || m.title : m.title,
					difficulty: nextDifficulty,
					xpReward: patch.xpReward !== void 0 ? patch.xpReward : patch.difficulty ? DIFFICULTY_XP[nextDifficulty] : m.xpReward
				};
			})
		}));
	}, [mutate]);
	const completeMission = import_react.useCallback((missionId) => {
		applyAndNotify((prev) => {
			const mission = prev.missions.find((m) => m.id === missionId);
			if (!mission || mission.completed) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			return applyXpEvent({
				...prev,
				missions: prev.missions.map((m) => m.id === missionId ? {
					...m,
					completed: true,
					skipped: false,
					completedAt: (/* @__PURE__ */ new Date()).toISOString()
				} : m)
			}, {
				sourceId: `mission_${missionId}`,
				idempotencyKey: `mission:${missionId}`,
				sourceType: "mission",
				amount: mission.xpReward,
				reason: `Quest completed: ${mission.title}`,
				attributeKey: resolveActivityAttribute("mission", { explicit: mission.attributeKey }),
				attributeDelta: calculateMissionAttributeDelta(mission.xpReward)
			});
		});
	}, [applyAndNotify]);
	const skipMission = import_react.useCallback((missionId) => {
		mutate((prev) => ({
			...prev,
			missions: prev.missions.map((m) => m.id === missionId ? {
				...m,
				skipped: true
			} : m)
		}));
	}, [mutate]);
	const reopenMission = import_react.useCallback((missionId) => {
		mutate((prev) => ({
			...prev,
			missions: prev.missions.map((m) => m.id === missionId ? {
				...m,
				skipped: false
			} : m)
		}));
	}, [mutate]);
	const deleteMission = import_react.useCallback((missionId) => {
		mutate((prev) => ({
			...prev,
			missions: prev.missions.filter((m) => m.id !== missionId)
		}));
	}, [mutate]);
	const addStudySession = import_react.useCallback((input) => {
		if (!input.subject.trim()) return;
		const item = {
			...input,
			id: uid("st"),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		const reward = calculateStudySessionXp(input.durationMinutes);
		applyAndNotify((prev) => applyXpEvent({
			...prev,
			studySessions: [item, ...prev.studySessions]
		}, {
			sourceId: `study_${item.id}`,
			idempotencyKey: `study:${item.id}`,
			sourceType: "study",
			amount: reward.xp,
			reason: `Study: ${item.subject} (${item.durationMinutes}m)`,
			attributeKey: resolveActivityAttribute("study"),
			attributeDelta: reward.attributeDelta,
			localDate: input.date
		}));
	}, [applyAndNotify]);
	const addReadingItem = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const item = {
			...input,
			id: uid("rd"),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			readingItems: [item, ...prev.readingItems]
		}));
	}, [mutate]);
	const updateReadingProgress = import_react.useCallback((id, currentPage) => {
		applyAndNotify((prev) => {
			const target = prev.readingItems.find((r) => r.id === id);
			if (!target) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const clamped = Math.max(0, Math.min(target.totalPages, currentPage));
			const status = clamped >= target.totalPages ? "completed" : clamped > 0 ? "reading" : "queued";
			const updated = {
				...prev,
				readingItems: prev.readingItems.map((r) => r.id === id ? {
					...r,
					currentPage: clamped,
					status,
					updatedAt: (/* @__PURE__ */ new Date()).toISOString()
				} : r)
			};
			if (status !== "completed") return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			return applyXpEvent(updated, {
				sourceId: `reading_done_${id}`,
				idempotencyKey: `reading:${id}`,
				sourceType: "reading",
				amount: FIXED_REWARD_XP.readingCompleted.xp,
				reason: `Finished reading: ${target.title}`,
				attributeKey: resolveActivityAttribute("reading"),
				attributeDelta: FIXED_REWARD_XP.readingCompleted.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const addKnowledgeNote = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const note = {
			...input,
			id: uid("kn"),
			createdAt: now,
			updatedAt: now
		};
		mutate((prev) => ({
			...prev,
			knowledgeNotes: [note, ...prev.knowledgeNotes]
		}));
	}, [mutate]);
	const addLearningSubject = import_react.useCallback((subject) => {
		const clean = subject.trim();
		if (!clean) return;
		mutate((prev) => {
			const existing = prev.learningSubjects ?? [];
			if (existing.some((s) => s.toLowerCase() === clean.toLowerCase())) return prev;
			return {
				...prev,
				learningSubjects: [...existing, clean]
			};
		});
	}, [mutate]);
	const deleteLearningSubject = import_react.useCallback((subject) => {
		mutate((prev) => ({
			...prev,
			learningSubjects: (prev.learningSubjects ?? []).filter((s) => s !== subject)
		}));
	}, [mutate]);
	const addLearningObjective = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const obj = {
			id: uid("lo"),
			title: input.title.trim(),
			subject: input.subject.trim() || "General",
			notes: input.notes?.trim() || void 0,
			targetDate: input.targetDate?.trim() || void 0,
			milestones: input.milestones.map((m) => m.trim()).filter(Boolean).map((title) => ({
				id: uid("lm"),
				title,
				completed: false
			})),
			progress: 0,
			completed: false,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			learningObjectives: [obj, ...prev.learningObjectives ?? []]
		}));
	}, [mutate]);
	const toggleLearningMilestone = import_react.useCallback((objectiveId, milestoneId) => {
		applyAndNotify((prev) => {
			const objectives = prev.learningObjectives ?? [];
			const obj = objectives.find((o) => o.id === objectiveId);
			if (!obj) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			let justCompleted = false;
			let msTitle = "";
			const milestones = obj.milestones.map((m) => {
				if (m.id !== milestoneId) return m;
				const nextCompleted = !m.completed;
				if (nextCompleted) {
					justCompleted = true;
					msTitle = m.title;
				}
				return {
					...m,
					completed: nextCompleted
				};
			});
			const doneCount = milestones.filter((m) => m.completed).length;
			const progress = milestones.length > 0 ? Math.round(doneCount / milestones.length * 100) : obj.progress;
			const completed = milestones.length > 0 && doneCount === milestones.length;
			const updated = {
				...prev,
				learningObjectives: objectives.map((o) => o.id === objectiveId ? {
					...o,
					milestones,
					progress,
					completed
				} : o)
			};
			if (!justCompleted) return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			return applyXpEvent(updated, {
				sourceId: `learning_ms_${milestoneId}`,
				idempotencyKey: `learning_ms:${objectiveId}:${milestoneId}`,
				sourceType: "study",
				amount: FIXED_REWARD_XP.learningMilestone.xp,
				reason: `Learning milestone: ${msTitle || obj.title}`,
				attributeKey: resolveActivityAttribute("study"),
				attributeDelta: FIXED_REWARD_XP.learningMilestone.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const deleteLearningObjective = import_react.useCallback((objectiveId) => {
		mutate((prev) => ({
			...prev,
			learningObjectives: (prev.learningObjectives ?? []).filter((o) => o.id !== objectiveId)
		}));
	}, [mutate]);
	const updateStudySession = import_react.useCallback((id, patch) => {
		mutate((prev) => ({
			...prev,
			studySessions: prev.studySessions.map((s) => s.id === id ? {
				...s,
				...patch,
				durationMinutes: patch.durationMinutes !== void 0 ? Math.max(5, patch.durationMinutes) : s.durationMinutes
			} : s)
		}));
	}, [mutate]);
	const deleteStudySession = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			studySessions: prev.studySessions.filter((s) => s.id !== id)
		}));
	}, [mutate]);
	const deleteReadingItem = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			readingItems: prev.readingItems.filter((r) => r.id !== id)
		}));
	}, [mutate]);
	const updateKnowledgeNote = import_react.useCallback((id, patch) => {
		mutate((prev) => ({
			...prev,
			knowledgeNotes: prev.knowledgeNotes.map((n) => n.id === id ? {
				...n,
				...patch,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			} : n)
		}));
	}, [mutate]);
	const deleteKnowledgeNote = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			knowledgeNotes: prev.knowledgeNotes.filter((n) => n.id !== id)
		}));
	}, [mutate]);
	const addWorkout = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const item = {
			...input,
			id: uid("wk"),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		const reward = calculateWorkoutXp(input.intensity);
		applyAndNotify((prev) => applyXpEvent({
			...prev,
			workouts: [item, ...prev.workouts]
		}, {
			sourceId: `workout_${item.id}`,
			idempotencyKey: `workout:${item.id}`,
			sourceType: "workout",
			amount: reward.xp,
			reason: `Workout: ${item.title}`,
			attributeKey: resolveActivityAttribute("workout"),
			attributeDelta: reward.attributeDelta,
			localDate: input.date
		}));
	}, [applyAndNotify]);
	const deleteWorkout = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			workouts: prev.workouts.filter((w) => w.id !== id)
		}));
	}, [mutate]);
	const savePhysicalDailyLog = import_react.useCallback((input) => {
		const log = {
			...input,
			id: input.date
		};
		mutate((prev) => ({
			...prev,
			physicalLogs: [log, ...prev.physicalLogs.filter((l) => l.id !== log.id)]
		}));
	}, [mutate]);
	const addSkill = import_react.useCallback((input) => {
		if (!input.name.trim()) return;
		const skill = {
			...input,
			id: uid("sk"),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			skills: [skill, ...prev.skills]
		}));
	}, [mutate]);
	const updateSkill = import_react.useCallback((skillId, patch) => {
		mutate((prev) => ({
			...prev,
			skills: prev.skills.map((s) => s.id === skillId ? {
				...s,
				...patch,
				name: patch.name !== void 0 ? patch.name.trim() || s.name : s.name
			} : s)
		}));
	}, [mutate]);
	const deleteSkill = import_react.useCallback((skillId) => {
		mutate((prev) => ({
			...prev,
			skills: prev.skills.filter((s) => s.id !== skillId)
		}));
	}, [mutate]);
	const logSkillPractice = import_react.useCallback((skillId, minutes) => {
		const safe = Math.max(5, Math.round(minutes));
		const idempKey = `skill:${skillId}:${safe}:${Math.floor(Date.now() / 5e3)}`;
		applyAndNotify((prev) => {
			const skill = prev.skills.find((s) => s.id === skillId);
			if (!skill) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			if (prev.xpEvents.some((e) => e.idempotencyKey === idempKey)) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const updated = {
				...prev,
				skills: prev.skills.map((s) => s.id === skillId ? {
					...s,
					practiceMinutes: s.practiceMinutes + safe
				} : s)
			};
			const reward = calculateSkillPracticeXp(safe);
			return applyXpEvent(updated, {
				sourceId: idempKey,
				idempotencyKey: idempKey,
				sourceType: "skill",
				amount: reward.xp,
				reason: `Skill practice: ${skill.name} (${safe}m)`,
				attributeKey: resolveActivityAttribute("skill"),
				attributeDelta: reward.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const toggleSkillMilestone = import_react.useCallback((skillId, milestoneId) => {
		applyAndNotify((prev) => {
			const skill = prev.skills.find((s) => s.id === skillId);
			if (!skill) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			let justCompleted = false;
			let msTitle = "";
			const roadmap = skill.roadmap.map((m) => {
				if (m.id !== milestoneId) return m;
				const nextCompleted = !m.completed;
				if (nextCompleted) {
					justCompleted = true;
					msTitle = m.title;
				}
				return {
					...m,
					completed: nextCompleted
				};
			});
			const updated = {
				...prev,
				skills: prev.skills.map((s) => s.id === skillId ? {
					...s,
					roadmap
				} : s)
			};
			if (!justCompleted) return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			return applyXpEvent(updated, {
				sourceId: `skill_ms_${milestoneId}`,
				idempotencyKey: `skill_ms:${skillId}:${milestoneId}`,
				sourceType: "skill",
				amount: FIXED_REWARD_XP.skillMilestone.xp,
				reason: `Skill milestone: ${skill.name} — ${msTitle}`,
				attributeKey: resolveActivityAttribute("skill"),
				attributeDelta: FIXED_REWARD_XP.skillMilestone.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const addSkillProject = import_react.useCallback((skillId, projectName) => {
		if (!projectName.trim()) return;
		mutate((prev) => ({
			...prev,
			skills: prev.skills.map((s) => s.id === skillId ? {
				...s,
				projects: [...s.projects, projectName.trim()]
			} : s)
		}));
	}, [mutate]);
	const addFinanceEntry = import_react.useCallback((input) => {
		const entry = {
			...input,
			id: uid("fn"),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			financeEntries: [entry, ...prev.financeEntries]
		}));
	}, [mutate]);
	const updateFinanceEntry = import_react.useCallback((id, patch) => {
		mutate((prev) => ({
			...prev,
			financeEntries: prev.financeEntries.map((f) => f.id === id ? {
				...f,
				...patch,
				amount: patch.amount !== void 0 ? Math.max(.01, patch.amount) : f.amount
			} : f)
		}));
	}, [mutate]);
	const deleteFinanceEntry = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			financeEntries: prev.financeEntries.filter((f) => f.id !== id)
		}));
	}, [mutate]);
	const addSavingsGoal = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const goal = {
			...input,
			id: uid("sg"),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			savingsGoals: [goal, ...prev.savingsGoals]
		}));
	}, [mutate]);
	const updateSavingsGoal = import_react.useCallback((id, currentAmount, patch) => {
		mutate((prev) => ({
			...prev,
			savingsGoals: prev.savingsGoals.map((g) => g.id === id ? {
				...g,
				...patch,
				currentAmount: Math.max(0, currentAmount)
			} : g)
		}));
	}, [mutate]);
	const deleteSavingsGoal = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			savingsGoals: prev.savingsGoals.filter((g) => g.id !== id)
		}));
	}, [mutate]);
	const addBusinessIdea = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const idea = {
			...input,
			id: uid("bi"),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			businessIdeas: [idea, ...prev.businessIdeas]
		}));
	}, [mutate]);
	const updateBusinessIdeaStatus = import_react.useCallback((id, status) => {
		mutate((prev) => ({
			...prev,
			businessIdeas: prev.businessIdeas.map((b) => b.id === id ? {
				...b,
				status
			} : b)
		}));
	}, [mutate]);
	const deleteBusinessIdea = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			businessIdeas: prev.businessIdeas.filter((b) => b.id !== id)
		}));
	}, [mutate]);
	const addJournalEntry = import_react.useCallback((input) => {
		const entry = {
			...input,
			id: uid("jr"),
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		applyAndNotify((prev) => applyXpEvent({
			...prev,
			journalEntries: [entry, ...prev.journalEntries]
		}, {
			sourceId: `journal_${entry.id}`,
			idempotencyKey: `journal:${entry.id}`,
			sourceType: "journal",
			amount: FIXED_REWARD_XP.journalEntry.xp,
			reason: `Reflection entry: ${entry.date}`,
			attributeKey: resolveActivityAttribute("journal"),
			attributeDelta: FIXED_REWARD_XP.journalEntry.attributeDelta,
			localDate: entry.date
		}));
	}, [applyAndNotify]);
	const updateJournalEntry = import_react.useCallback((id, patch) => {
		mutate((prev) => ({
			...prev,
			journalEntries: prev.journalEntries.map((j) => j.id === id ? {
				...j,
				...patch
			} : j)
		}));
	}, [mutate]);
	const deleteJournalEntry = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			journalEntries: prev.journalEntries.filter((j) => j.id !== id)
		}));
	}, [mutate]);
	const addPersonalChallenge = import_react.useCallback((input) => {
		if (!input.title.trim()) return;
		const item = {
			...input,
			id: uid("ch"),
			completedDays: 0,
			completed: false,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		mutate((prev) => ({
			...prev,
			personalChallenges: [item, ...prev.personalChallenges]
		}));
	}, [mutate]);
	const advanceChallengeDay = import_react.useCallback((id) => {
		applyAndNotify((prev) => {
			const ch = prev.personalChallenges.find((c) => c.id === id);
			if (!ch || ch.completed) return {
				next: prev,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			const nextDays = Math.min(ch.durationDays, ch.completedDays + 1);
			const completed = nextDays >= ch.durationDays;
			const updated = {
				...prev,
				personalChallenges: prev.personalChallenges.map((c) => c.id === id ? {
					...c,
					completedDays: nextDays,
					completed
				} : c)
			};
			if (!completed) return {
				next: updated,
				awarded: false,
				leveledUp: false,
				newlyUnlockedAchievements: []
			};
			return applyXpEvent(updated, {
				sourceId: `challenge_done_${id}`,
				idempotencyKey: `challenge:${id}`,
				sourceType: "challenge",
				amount: FIXED_REWARD_XP.challengeCompleted.xp,
				reason: `Challenge completed: ${ch.title}`,
				attributeKey: resolveActivityAttribute("challenge", { challengeArea: ch.area }),
				attributeDelta: FIXED_REWARD_XP.challengeCompleted.attributeDelta
			});
		});
	}, [applyAndNotify]);
	const deletePersonalChallenge = import_react.useCallback((id) => {
		mutate((prev) => ({
			...prev,
			personalChallenges: prev.personalChallenges.filter((c) => c.id !== id)
		}));
	}, [mutate]);
	const exportSnapshotJson = import_react.useCallback(() => {
		return JSON.stringify({
			...dataRef.current,
			exportedAt: (/* @__PURE__ */ new Date()).toISOString()
		}, null, 2);
	}, []);
	const previewBackupJson = import_react.useCallback((jsonText) => {
		return parseAndValidateBackup(jsonText);
	}, []);
	const restoreValidatedSnapshot = import_react.useCallback(async (snapshot) => {
		clearPendingSaveTimer();
		await writeQueueRef.current.waitForIdle();
		const committed = await restoreSnapshotAtomically(snapshot);
		saveRevisionRef.current += 1;
		autoWriteBlockedRef.current = false;
		hasLoadedRef.current = true;
		isDirtyRef.current = false;
		dataRef.current = committed;
		setData(committed);
		setStorageStatus("saved");
		setStorageError(null);
	}, [clearPendingSaveTimer]);
	const importSnapshotJson = import_react.useCallback(async (jsonText) => {
		const { snapshot } = parseAndValidateBackup(jsonText);
		await restoreValidatedSnapshot(snapshot);
	}, [restoreValidatedSnapshot]);
	const resetAllData = import_react.useCallback(async () => {
		clearPendingSaveTimer();
		await writeQueueRef.current.waitForIdle();
		const fresh = await resetIndexedDB();
		saveRevisionRef.current += 1;
		autoWriteBlockedRef.current = false;
		hasLoadedRef.current = true;
		isDirtyRef.current = false;
		dataRef.current = fresh;
		setData(fresh);
		setStorageStatus("saved");
		setStorageError(null);
	}, [clearPendingSaveTimer]);
	const useStreakFreeze = import_react.useCallback((targetDate = getTodayDateString()) => {
		const current = dataRef.current;
		const result = activateStreakFreeze(current.streakFreeze, targetDate);
		if (!result.activated) return false;
		triggerLightHaptic(18);
		const next = {
			...current,
			streakFreeze: result.nextState
		};
		isDirtyRef.current = true;
		dataRef.current = next;
		setData(next);
		const updatedStreak = computeStreak(collectActiveDates(next), result.nextState.frozenDates);
		showNotice({
			id: `freeze_use_${targetDate}_${Date.now()}`,
			kind: "streak_freeze",
			title: `Streak Freeze active for ${targetDate}`,
			subtitle: `${updatedStreak}-day streak protected · ${result.nextState.available} remaining`
		});
		return true;
	}, [showNotice]);
	const toggleStreakFreezeAutoProtect = import_react.useCallback(() => {
		mutate((prev) => ({
			...prev,
			streakFreeze: toggleStreakFreezeAutoArm(prev.streakFreeze)
		}));
	}, [mutate]);
	const totalXp = import_react.useMemo(() => Math.max(0, data.xpEvents.reduce((sum, e) => sum + e.amount, 0)), [data.xpEvents]);
	const todayStr = getTodayDateString();
	const dailyProgress = import_react.useMemo(() => getDailyProgressionSummary(data.xpEvents, data.preferences.dailyXpTarget, todayStr), [
		data.xpEvents,
		data.preferences.dailyXpTarget,
		todayStr
	]);
	const todayXp = dailyProgress.earnedToday;
	const activeDates = import_react.useMemo(() => collectActiveDates(data), [data]);
	const habitLogsCount = import_react.useMemo(() => data.habitLogs.filter((l) => l.completed).length, [data.habitLogs]);
	const streakFreeze = import_react.useMemo(() => data.streakFreeze ?? getDefaultStreakFreezeState(), [data.streakFreeze]);
	const streakProtection = import_react.useMemo(() => getStreakProtectionStatus(activeDates, streakFreeze, {
		totalXp,
		habitLogsCount
	}), [
		activeDates,
		streakFreeze,
		totalXp,
		habitLogsCount
	]);
	const streak = streakProtection.currentStreak;
	const levelInfo = import_react.useMemo(() => getLevelInfo(totalXp), [totalXp]);
	const value = {
		data,
		isLoading,
		storageStatus,
		storageError,
		retryLoadFromStorage: performLoad,
		retrySaveToStorage,
		totalXp,
		todayXp,
		streak,
		streakFreeze,
		streakProtection,
		useStreakFreeze,
		toggleStreakFreezeAutoProtect,
		levelInfo,
		dailyProgress,
		achievements: import_react.useMemo(() => evaluateAchievements({
			totalXp,
			level: levelInfo.level,
			streak,
			completedMissions: data.missions.filter((m) => m.completed).length,
			completedGoals: data.goals.filter((g) => g.completed).length,
			habitLogsCount: data.habitLogs.filter((l) => l.completed).length,
			journalCount: data.journalEntries.length
		}), [
			totalXp,
			levelInfo.level,
			streak,
			data.missions,
			data.goals,
			data.habitLogs,
			data.journalEntries
		]),
		achievementCollection: import_react.useMemo(() => getAchievementCollection(data), [data]),
		progressionHistory: import_react.useMemo(() => buildProgressionHistory(data), [data]),
		progressionNotice,
		dismissProgressionNotice,
		undoNotice,
		dismissUndoNotice,
		triggerUndoNotice,
		habitCelebrationKey,
		lastCelebratedHabitId,
		awardXp,
		recordXpCorrection,
		adjustAttributeManually,
		updatePreferences,
		completeOnboarding,
		addHabit,
		updateHabit,
		toggleHabitToday,
		markHabitSkipped,
		logHabitProgress,
		reduceHabitTarget,
		archiveHabit,
		deleteHabit,
		addGoal,
		updateGoal,
		addGoalMilestone,
		toggleGoalMilestone,
		toggleGoalComplete,
		toggleGoalPause,
		setGoalStatus,
		archiveGoal,
		deleteGoal,
		addDailyTask,
		updateDailyTask,
		moveTaskToDate,
		toggleDailyTask,
		deleteDailyTask,
		addWeeklyReview,
		deleteWeeklyReview,
		addMission,
		updateMission,
		completeMission,
		skipMission,
		reopenMission,
		deleteMission,
		addLearningSubject,
		deleteLearningSubject,
		addLearningObjective,
		toggleLearningMilestone,
		deleteLearningObjective,
		addStudySession,
		updateStudySession,
		deleteStudySession,
		addReadingItem,
		updateReadingProgress,
		deleteReadingItem,
		addKnowledgeNote,
		updateKnowledgeNote,
		deleteKnowledgeNote,
		addWorkout,
		deleteWorkout,
		savePhysicalDailyLog,
		addSkill,
		updateSkill,
		deleteSkill,
		logSkillPractice,
		toggleSkillMilestone,
		addSkillProject,
		addFinanceEntry,
		updateFinanceEntry,
		deleteFinanceEntry,
		addSavingsGoal,
		updateSavingsGoal,
		deleteSavingsGoal,
		addBusinessIdea,
		updateBusinessIdeaStatus,
		deleteBusinessIdea,
		addJournalEntry,
		updateJournalEntry,
		deleteJournalEntry,
		addPersonalChallenge,
		advanceChallengeDay,
		deletePersonalChallenge,
		exportSnapshotJson,
		previewBackupJson,
		restoreValidatedSnapshot,
		importSnapshotJson,
		resetAllData
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx(EvolveContext.Provider, {
		value,
		children
	});
};
function useEvolve() {
	const ctx = import_react.useContext(EvolveContext);
	if (!ctx) throw new Error("useEvolve must be used inside EvolveProvider");
	return ctx;
}
// src/hooks/useDocumentMeta.ts
var SECTION_SEO = {
	dashboard: {
		title: "OYL — Own Your Life | Local-First Life OS & Habit Tracker",
		description: "Build lasting habits, track goals, earn transparent XP, and protect streaks with OYL — a private, offline-first personal life OS. Free to start."
	},
	explore: {
		title: "Explore Modules — OYL | Own Your Life",
		description: "Browse, search, and pin personal growth modules inside OYL including habits, goals, quests, fitness, learning, finance, and reflection."
	},
	planner: {
		title: "Daily Planner — OYL | Own Your Life",
		description: "Organize daily tasks, priority time blocks, and focused execution offline inside your private OYL workspace."
	},
	habits: {
		title: "Daily Habits & Streak Protection — OYL",
		description: "Check off daily habits, visualize active streaks, and protect consistency with Streak Freeze items — zero accounts, 100% private."
	},
	goals: {
		title: "Goals & Milestones — OYL | Own Your Life",
		description: "Break long-term ambitions into clear milestones with honest progress tracking and fair XP rewards inside OYL."
	},
	missions: {
		title: "Daily Quests & Challenges — OYL",
		description: "Complete focused quests and challenges to earn transparent XP and reinforce consistent personal growth."
	},
	attributes: {
		title: "Progress & Achievements — OYL | Own Your Life",
		description: "Review your level, earned achievements, attribute balance, and append-only XP history privately on your device."
	},
	learning: {
		title: "Learning Tracker — OYL | Own Your Life",
		description: "Track books, courses, study sessions, and learning notes inside your local-first OYL workspace."
	},
	fitness: {
		title: "Fitness & Movement Log — OYL | Own Your Life",
		description: "Log workouts, movement routines, and physical progress offline with private on-device storage."
	},
	skills: {
		title: "Skills & Mastery — OYL | Own Your Life",
		description: "Develop practical skills with focused practice logs and clear milestone tracking inside OYL."
	},
	finance: {
		title: "Personal Finance Tracker — OYL | Own Your Life",
		description: "Track income, expenses, budgets, and savings goals privately on your own device without cloud syncing."
	},
	mental: {
		title: "Mind & Reflection — OYL | Own Your Life",
		description: "Capture daily mood check-ins, gratitude notes, and social reflections in complete local-first privacy."
	},
	analytics: {
		title: "Analytics & Weekly Insights — OYL",
		description: "Inspect completion rates, habit streaks, and growth trends generated locally from your own activity."
	},
	aetheria: {
		title: "Aetheria — Greywatch March | OYL",
		description: "Explore Greywatch March, unlock branching field dispatches through real-world consistency, pledge to one of five kingdoms, and collect canon lore."
	},
	guide: {
		title: "Guide & Help — OYL | Own Your Life",
		description: "Learn how OYL works: transparent XP, Streak Freeze protection, local backups, and offline-first privacy."
	},
	mentor: {
		title: "Self-Guided Reflection — OYL | Own Your Life",
		description: "Work through structured offline prompts for clarity, weekly reviews, and intentional decision making."
	},
	profile: {
		title: "Profile, Theme & Backup — OYL | Own Your Life",
		description: "Customize Light, Dark, or System themes, sound cues, install OYL as an app, and export or restore private JSON backups."
	}
};
function setMetaTag(selector, attribute, value) {
	const el = document.querySelector(selector);
	if (el) el.setAttribute(attribute, value);
}
function useDocumentMeta(section) {
	import_react.useEffect(() => {
		const meta = SECTION_SEO[section] ?? SECTION_SEO.dashboard;
		document.title = meta.title;
		setMetaTag("meta[name=\"description\"]", "content", meta.description);
		setMetaTag("meta[property=\"og:title\"]", "content", meta.title);
		setMetaTag("meta[property=\"og:description\"]", "content", meta.description);
		setMetaTag("meta[name=\"twitter:title\"]", "content", meta.title);
		setMetaTag("meta[name=\"twitter:description\"]", "content", meta.description);
		const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
		setMetaTag("link[rel=\"canonical\"]", "href", canonicalUrl);
		setMetaTag("meta[property=\"og:url\"]", "content", canonicalUrl);
	}, [section]);
}
// src/data/aetheriaWorld.ts
var AETHERIA_MASTERY_TIERS = [
	{
		tier: 1,
		name: "Unawakened",
		minResonance: 0
	},
	{
		tier: 2,
		name: "Initiate",
		minResonance: 60
	},
	{
		tier: 3,
		name: "Apprentice",
		minResonance: 180
	},
	{
		tier: 4,
		name: "Adept",
		minResonance: 400
	},
	{
		tier: 5,
		name: "Expert",
		minResonance: 750
	},
	{
		tier: 6,
		name: "Master",
		minResonance: 1250
	},
	{
		tier: 7,
		name: "Grandmaster",
		minResonance: 2e3
	},
	{
		tier: 8,
		name: "Transcendent",
		minResonance: 3200
	}
];
var AETHERIA_MARKET_ITEMS = [
	{
		id: "frame_crimson",
		kind: "frame",
		name: "Crimson Ring",
		description: "Standard OYL ember ring awarded to every traveler.",
		costMarks: 0,
		ringClass: "ring-2 ring-[#E53E4D] ring-offset-2 ring-offset-white",
		defaultUnlocked: true
	},
	{
		id: "frame_gilded",
		kind: "frame",
		name: "Gilded Concord",
		description: "Polished gold border minted by the House Valemont treasury.",
		costMarks: 40,
		ringClass: "ring-[3px] ring-[#F59E0B] ring-offset-2 ring-offset-white shadow-[0_0_16px_rgba(245,158,11,0.45)]"
	},
	{
		id: "frame_emerald",
		kind: "frame",
		name: "Verdant Ward",
		description: "Deep emerald ring worn by steadfast stewards of Sylvaran.",
		costMarks: 65,
		ringClass: "ring-[3px] ring-[#10B981] ring-offset-2 ring-offset-white shadow-[0_0_16px_rgba(16,185,129,0.4)]"
	},
	{
		id: "frame_obsidian",
		kind: "frame",
		name: "Obsidian Watch",
		description: "Double-glow crest reserved for relentless frontier veterans.",
		costMarks: 120,
		ringClass: "ring-[3px] ring-[#6D28D9] ring-offset-2 ring-offset-white shadow-[0_0_18px_rgba(109,40,217,0.5)]"
	},
	{
		id: "title_scout",
		kind: "title",
		name: "Frontier Scout",
		description: "Display “Frontier Scout” beneath your name on Home & Profile.",
		costMarks: 25,
		titleLabel: "Frontier Scout"
	},
	{
		id: "title_steward",
		kind: "title",
		name: "Vale Steward",
		description: "Trusted keeper of the Vale River crossings and supply roads.",
		costMarks: 60,
		titleLabel: "Vale Steward"
	},
	{
		id: "title_warden",
		kind: "title",
		name: "Aether Warden",
		description: "Highest civic honor granted by the Greywatch council.",
		costMarks: 110,
		titleLabel: "Aether Warden"
	},
	{
		id: "map_night",
		kind: "map_theme",
		name: "Greywatch Slate",
		description: "Classic twilight topographic survey of the March.",
		costMarks: 0,
		defaultUnlocked: true,
		mapPalette: {
			glowCenter: "#2A303D",
			glowEdge: "#0E1015",
			river: "#3B82F6",
			forest: "#1F3A32",
			beacon: "#FCD34D",
			accentRoad: "#E5484D"
		}
	},
	{
		id: "map_crimson",
		kind: "map_theme",
		name: "Crimson Lantern",
		description: "Warm ember cartography inspired by Valewatch night patrols.",
		costMarks: 35,
		mapPalette: {
			glowCenter: "#3B1D26",
			glowEdge: "#120A0E",
			river: "#F43F5E",
			forest: "#3A1F24",
			beacon: "#FDE68A",
			accentRoad: "#FB7185"
		}
	},
	{
		id: "map_river",
		kind: "map_theme",
		name: "Silver River",
		description: "Moonlit teal chart used by Thalassar river navigators.",
		costMarks: 75,
		mapPalette: {
			glowCenter: "#1A3442",
			glowEdge: "#081218",
			river: "#38BDF8",
			forest: "#164E4A",
			beacon: "#7DD3FC",
			accentRoad: "#F59E0B"
		}
	}
];
var AETHERIA_KINGDOMS = [
	{
		id: "aurelia",
		name: "Aurelia",
		epithet: "The Crownlands",
		capital: "Solenne",
		dynasty: "House Solaryn",
		academy: "Grand Arcanum of Aurelia",
		summary: "Hereditary monarchy anchored by fertile plains, noble charters, and the Grand Arcanum. Greywatch March guards its frontier roads.",
		affinityAttributes: ["intelligence", "knowledge"],
		accentHex: "#C92F3A",
		badgeBg: "bg-[#FCEEEF]",
		badgeText: "text-[#C92F3A]"
	},
	{
		id: "veyrhold",
		name: "Veyrhold",
		epithet: "The Iron Dominion",
		capital: "Khar Veyr",
		dynasty: "House Veyr",
		academy: "Royal Sword & Knight Academy",
		summary: "Disciplined northern fortress power famed for knightly orders, mountain citadels, mineral veins, and relentless physical training.",
		affinityAttributes: ["physical_fitness", "discipline"],
		accentHex: "#334155",
		badgeBg: "bg-[#F3F4F6]",
		badgeText: "text-[#111111]"
	},
	{
		id: "sylvaran",
		name: "Sylvaran",
		epithet: "The Verdant Throne",
		capital: "Lethariel",
		dynasty: "House Elarion",
		academy: "Sylvaran Verdant College",
		summary: "Ancient western woodland realm governed with grove stewards, preserving spirit pacts, calm reflection, and creative craft.",
		affinityAttributes: ["mental_strength", "creativity"],
		accentHex: "#047857",
		badgeBg: "bg-[#ECFDF5]",
		badgeText: "text-[#047857]"
	},
	{
		id: "thalassar",
		name: "Thalassar",
		epithet: "The Tidebound League",
		capital: "Pelagos",
		dynasty: "House Nereth",
		academy: "Navigator & Commerce Institute",
		summary: "Crowned maritime league whose merchant fleets, diplomatic envoys, and sea charts shape continental trade standards.",
		affinityAttributes: ["financial_intelligence", "social_intelligence"],
		accentHex: "#1D4ED8",
		badgeBg: "bg-[#EFF6FF]",
		badgeText: "text-[#1D4ED8]"
	},
	{
		id: "drazhkar",
		name: "Drazhkar",
		epithet: "The Ember Marches",
		capital: "Ashkar",
		dynasty: "House Drazh",
		academy: "Drazhkar Crucible Institute",
		summary: "Southern volcanic plateaus home to master artisan clans, precision metallurgy, and tireless focused execution.",
		affinityAttributes: ["skills", "productivity"],
		accentHex: "#B45309",
		badgeBg: "bg-[#FFFBEB]",
		badgeText: "text-[#B45309]"
	}
];
var GREYWATCH_MARCH_NODES = [
	{
		id: "valewatch",
		name: "Valewatch",
		kind: "settlement",
		travelNote: "Regional Seat · Hub of the March",
		summary: "Fortified market town holding House Valemont’s local hall, public court, healer’s house, garrison, and the Vale River crossing.",
		coordinates: {
			x: 46,
			y: 54
		},
		requirement: {
			label: "Open to all travelers",
			minResonance: 0
		},
		dispatch: {
			prompt: "Storm damage has strained the march treasury. The Margrave’s steward asks how you would allocate this week’s labor levy.",
			choices: [{
				id: "repair_channels",
				label: "Repair the irrigation channels",
				outcome: "Farmers at Ashcombe cheer the swift repair. River silt clears before planting, raising local standing and earning a surveyor’s stipend.",
				rewardMarks: 12,
				standingDelta: 20,
				codexUnlockId: "codex_house_valemont"
			}, {
				id: "reinforce_patrols",
				label: "Reinforce the Crown Road patrols",
				outcome: "Merchants travel safely from Millhaven again. The garrison captain records your strategic counsel and pays a modest escort fee.",
				rewardMarks: 16,
				standingDelta: 15,
				codexUnlockId: "codex_house_valemont"
			}]
		}
	},
	{
		id: "millhaven",
		name: "Millhaven",
		kind: "settlement",
		travelNote: "River Town · Half a day by cart",
		summary: "Grain mills, cooperages, granaries, and river barges working in steady rhythm along the Vale River.",
		coordinates: {
			x: 25,
			y: 62
		},
		requirement: {
			label: "Reach 50 Aether Resonance (about 1–2 completed habits or tasks)",
			minResonance: 50
		},
		dispatch: {
			prompt: "The master miller’s waterwheel jams twice each morning, halting flour shipments. You spot worn bronze bearings.",
			choices: [{
				id: "guide_apprentices",
				label: "Draft a preventative maintenance schedule",
				outcome: "Consistent morning checks stop the jamming completely. Apprentices adopt your logbook as guild habit.",
				rewardMarks: 18,
				standingDelta: 25,
				codexUnlockId: "codex_concord_economy"
			}, {
				id: "commission_drazh_iron",
				label: "Order tempered iron parts from a merchant convoy",
				outcome: "Expensive up front, yet the wheel turns stronger than ever. The guild master grants you a share in the surplus.",
				rewardMarks: 26,
				standingDelta: 12,
				codexUnlockId: "codex_concord_economy"
			}]
		}
	},
	{
		id: "ashcombe",
		name: "Ashcombe",
		kind: "settlement",
		travelNote: "Farming Village · Half a day by cart",
		summary: "Freeholders, livestock pens, communal well, village shrine, and a quiet schoolroom keeping records of past harvests.",
		coordinates: {
			x: 64,
			y: 68
		},
		requirement: {
			label: "2+ active days in real life (any XP or habit log)",
			minResonance: 80,
			minActiveDays: 2
		},
		dispatch: {
			prompt: "Three sheep vanished near the old woodland edge after sunset. Villagers are rattled and trade rumours of restless spirits.",
			choices: [{
				id: "calm_lantern_watch",
				label: "Organize a calm rotating lantern watch",
				outcome: "Discipline replaces panic. On the second night you find a loose ravine fence—and a hungry lynx, not a ghost.",
				rewardMarks: 22,
				standingDelta: 28
			}, {
				id: "audit_fence_lines",
				label: "Map the broken pasture boundary by daylight",
				outcome: "Your clear map exposes weak timber across the eastern ridge, saving the village winter flock before storms arrive.",
				rewardMarks: 20,
				standingDelta: 24
			}]
		}
	},
	{
		id: "thornrest",
		name: "Thornrest",
		kind: "settlement",
		travelNote: "Woodland Hamlet · One day by road",
		summary: "Foresters, charcoal burners, herbalists, and woodworkers tucked along the narrow Old Timber Road.",
		coordinates: {
			x: 76,
			y: 44
		},
		requirement: {
			label: "Log 15+ minutes of real skill practice",
			minResonance: 120,
			minSkillMinutes: 15
		},
		dispatch: {
			prompt: "An elder herbalist offers to share drying techniques for rare silvermoss if you help catalog the hamlet’s timber notes.",
			choices: [{
				id: "catalog_herbs",
				label: "Methodically index every sample with care",
				outcome: "Your patience unlocks notes referencing Aether-touched flora beyond the managed Greywood border.",
				rewardMarks: 28,
				standingDelta: 30,
				codexUnlockId: "codex_aether_laws"
			}, {
				id: "escort_timber_cart",
				label: "Walk the Old Timber Road to verify cart safety",
				outcome: "You clear fallen oak boughs and spot boot tracks heading toward the restricted Rootbound Hollow.",
				rewardMarks: 24,
				standingDelta: 26,
				codexUnlockId: "codex_aether_laws"
			}]
		}
	},
	{
		id: "old_northwatch",
		name: "Old Northwatch Ruin",
		kind: "exploration",
		travelNote: "Frontier Ruin · Watch Hills",
		summary: "Earlier stone watch post overlooking the Crown Road, tied to missing patrols and weathered boundary inscriptions.",
		coordinates: {
			x: 42,
			y: 24
		},
		requirement: {
			label: "Build a 3-day real streak (or 250 Resonance)",
			minResonance: 200,
			minStreak: 3
		},
		dispatch: {
			prompt: "Beneath moss-covered flagstones lies a dry signal locker containing two waxed packets: one bearing House Valemont’s old cipher, the other an unsealed patrol log.",
			choices: [{
				id: "return_to_hall",
				label: "Deliver both packets untouched to Valewatch",
				outcome: "Your integrity earns formal commendation in House Valemont’s archive and opens a sealed lore record on the Veilfall.",
				rewardMarks: 40,
				standingDelta: 40,
				codexUnlockId: "codex_veilfall"
			}, {
				id: "copy_boundary_map",
				label: "Transcribe the weathered ridge map before delivering",
				outcome: "The copied contour lines reveal an older high road bypassing the storm-damaged ravines.",
				rewardMarks: 35,
				standingDelta: 32,
				codexUnlockId: "codex_veilfall"
			}]
		}
	},
	{
		id: "flooded_vault",
		name: "Flooded Survey Vault",
		kind: "exploration",
		travelNote: "Submerged Archive · Vale River Bend",
		summary: "Storm-damaged stone vault preserving original Aurelian boundary records and ancient irrigation blueprints.",
		coordinates: {
			x: 20,
			y: 36
		},
		requirement: {
			label: "Log 60+ minutes of real skill practice & 300 Resonance",
			minResonance: 300,
			minSkillMinutes: 60
		},
		dispatch: {
			prompt: "Cold river water laps at the second shelf. Brass cylinders hold parchment plans that will crumble if pulled carelessly.",
			choices: [{
				id: "preserve_blueprints",
				label: "Dry and preserve the irrigation blueprints slowly",
				outcome: "The recovered sluice design saves Millhaven and Valewatch months of guesswork, earning significant Concord Marks.",
				rewardMarks: 55,
				standingDelta: 45,
				codexUnlockId: "codex_veilscar"
			}, {
				id: "recover_ciphers",
				label: "Secure the stone-cased royal charter ledger first",
				outcome: "Aurelia’s archivist honors your foresight; buried margins hint at disturbances far up in the Veil-scar.",
				rewardMarks: 50,
				standingDelta: 48,
				codexUnlockId: "codex_veilscar"
			}]
		}
	},
	{
		id: "veil_scar",
		name: "The Veil-scar",
		kind: "restricted",
		travelNote: "Restricted Highlands · Beyond Northwatch",
		summary: "High rocky plateau reporting strange weather shifts and minor Aether distortions. Not an open portal—entry demands steady preparation.",
		coordinates: {
			x: 74,
			y: 20
		},
		requirement: {
			label: "Reach Apprentice Tier (180+ Res) & 5-day streak",
			minResonance: 450,
			minStreak: 5
		}
	}
];
var AETHERIA_CODEX = [
	{
		id: "codex_five_kingdoms",
		category: "kingdoms",
		title: "The Five Sovereign Kingdoms",
		status: "Established",
		summary: "Aurelia, Veyrhold, Sylvaran, Thalassar, and Drazhkar balance charter law, martial orders, verdant pacts, maritime trade, and volcanic forgecraft across the known continent.",
		unlockRequirementLabel: "Available immediately",
		minResonance: 0
	},
	{
		id: "codex_house_valemont",
		category: "people",
		title: "House Valemont & Cayn Valemont",
		status: "Provisional",
		summary: "House Valemont holds the Greywatch March charter from Valewatch. Cayn Valemont—heir of the March—retains memories of another life yet must still earn every discipline, law, and technique through steady study.",
		unlockRequirementLabel: "Complete Valewatch dispatch or reach 200 Resonance",
		minResonance: 200,
		requiresNodeId: "valewatch"
	},
	{
		id: "codex_concord_economy",
		category: "economy",
		title: "The Concord Economy (Crowns, Marks & Bits)",
		status: "Established",
		summary: "1 Crown (Cr) = 100 silver Marks (M) = 10,000 copper Bits. A simple street meal costs 2–5 Bits; a skilled artisan earns 1–3 Marks daily; a quality sword runs 1–5 Crowns.",
		unlockRequirementLabel: "Complete Millhaven dispatch or reach 350 Resonance",
		minResonance: 350,
		requiresNodeId: "millhaven"
	},
	{
		id: "codex_aether_laws",
		category: "magic",
		title: "Three Laws of Aether Magic",
		status: "Established",
		summary: "Every casting requires Source (energy or prepared focus), Form (knowledge, technique, or affinity), and Cost/Limit (fatigue, materials, time, or consequence). No shortcut bypasses mastery.",
		unlockRequirementLabel: "Complete Thornrest dispatch or reach 500 Resonance & 45m skill practice",
		minResonance: 500,
		minSkillMinutes: 45,
		requiresNodeId: "thornrest"
	},
	{
		id: "codex_veilfall",
		category: "history",
		title: "The Ancient Veilfall",
		status: "Secret",
		summary: "Long ago, the Veilfall fractured boundaries between realms, altering Aether currents and leaving unstable ruins. Official histories, temples, and memory-keepers preserve conflicting accounts of its true cause.",
		unlockRequirementLabel: "Complete Old Northwatch Ruin dispatch or 5-day streak & 750 Resonance",
		minResonance: 750,
		minStreak: 5,
		requiresNodeId: "old_northwatch"
	},
	{
		id: "codex_veilscar",
		category: "history",
		title: "Disturbances of the Veil-scar",
		status: "Rumour",
		summary: "Patrol reports describe compass needles trembling and cold mist rising upward near the restricted Watch Hills ridge. Scholars debate whether old Veilfall fractures remain quietly active.",
		unlockRequirementLabel: "Complete Flooded Survey Vault or 120m skill practice & 1,000 Resonance",
		minResonance: 1e3,
		minSkillMinutes: 120,
		requiresNodeId: "flooded_vault"
	}
];
// src/engine/aetheriaEngine.ts
var AETHERIA_STORAGE_KEY = "oyl_aetheria_progress_v1";
var DEFAULT_AETHERIA_PROGRESS = {
	pledgedKingdomId: "aurelia",
	completedDispatches: {},
	marks: 0,
	standing: 0,
	claimedContracts: [],
	unlockedItems: ["frame_crimson", "map_night"],
	equippedFrameId: "frame_crimson",
	equippedTitleId: null,
	equippedMapThemeId: "map_night"
};
var AETHERIA_UPDATED_EVENT = "oyl:aetheria-updated";
/**
* Computes Aether Resonance strictly from real-world OYL activity.
* Zero fake idle clicking or pay-to-win grinding.
*/
function computeAetherResonance(input) {
	const resonance = Math.max(0, Math.floor(input.totalXp) + Math.max(0, input.streak) * 15 + Math.floor(Math.max(0, input.totalSkillMinutes) * 1.5) + Math.max(0, input.activeDaysLast30) * 10);
	let currentIndex = 0;
	for (let i = 0; i < AETHERIA_MASTERY_TIERS.length; i++) if (resonance >= AETHERIA_MASTERY_TIERS[i].minResonance) currentIndex = i;
	const current = AETHERIA_MASTERY_TIERS[currentIndex];
	const next = AETHERIA_MASTERY_TIERS[currentIndex + 1] ?? null;
	if (!next) return {
		resonance,
		tier: current.tier,
		tierName: current.name,
		nextTierName: null,
		progressPercent: 100,
		xpIntoTier: resonance - current.minResonance,
		xpNeededForNext: 0
	};
	const span = Math.max(1, next.minResonance - current.minResonance);
	const into = Math.max(0, resonance - current.minResonance);
	return {
		resonance,
		tier: current.tier,
		tierName: current.name,
		nextTierName: next.name,
		progressPercent: Math.min(100, Math.round(into / span * 100)),
		xpIntoTier: into,
		xpNeededForNext: span
	};
}
function formatConcordCurrency(totalMarks) {
	const safeMarks = Math.max(0, Math.floor(totalMarks));
	const crowns = Math.floor(safeMarks / 100);
	const marks = safeMarks % 100;
	if (crowns > 0) return `${crowns} Cr ${marks} M`;
	return `${marks} M`;
}
function getKingdomAlignment(kingdom, attributes) {
	return kingdom.affinityAttributes.reduce((sum, key) => {
		return sum + (attributes.find((a) => a.key === key)?.score ?? 0);
	}, 0);
}
function getTopAlignedKingdom(attributes) {
	let best = AETHERIA_KINGDOMS[0];
	let bestScore = -1;
	for (const kingdom of AETHERIA_KINGDOMS) {
		const score = getKingdomAlignment(kingdom, attributes);
		if (score > bestScore) {
			bestScore = score;
			best = kingdom;
		}
	}
	return best;
}
function isNodeUnlocked(node, stats) {
	const req = node.requirement;
	if (stats.resonance < req.minResonance) return false;
	if (req.minSkillMinutes !== void 0 && stats.totalSkillMinutes < req.minSkillMinutes) return false;
	if (req.minStreak !== void 0 && stats.streak < req.minStreak) return false;
	if (req.minActiveDays !== void 0 && stats.activeDaysLast30 < req.minActiveDays) return false;
	return true;
}
function isCodexUnlocked(entry, progress, stats) {
	if (entry.requiresNodeId && progress.completedDispatches[entry.requiresNodeId]) return true;
	if (stats.resonance < entry.minResonance) return false;
	if (entry.minSkillMinutes !== void 0 && stats.totalSkillMinutes < entry.minSkillMinutes) return false;
	if (entry.minStreak !== void 0 && stats.streak < entry.minStreak) return false;
	return true;
}
function applyDispatchChoice(progress, nodeId, choiceId) {
	if (progress.completedDispatches[nodeId]) return {
		nextProgress: progress,
		rewardMarks: 0,
		standingDelta: 0,
		applied: false
	};
	const node = GREYWATCH_MARCH_NODES.find((n) => n.id === nodeId);
	const choice = node?.dispatch?.choices.find((c) => c.id === choiceId);
	if (!node || !choice) return {
		nextProgress: progress,
		rewardMarks: 0,
		standingDelta: 0,
		applied: false
	};
	return {
		nextProgress: {
			...progress,
			completedDispatches: {
				...progress.completedDispatches,
				[nodeId]: choiceId
			},
			marks: progress.marks + choice.rewardMarks,
			standing: progress.standing + choice.standingDelta
		},
		rewardMarks: choice.rewardMarks,
		standingDelta: choice.standingDelta,
		applied: true
	};
}
function evaluateDailyAetherContract(input) {
	const claimed = Array.isArray(input.progress.claimedContracts) ? input.progress.claimedContracts.includes(input.today) : false;
	const ready = input.completedHabitToday && input.focusedEffortDoneToday && !claimed;
	return {
		date: input.today,
		habitDone: input.completedHabitToday,
		focusedEffortDone: input.focusedEffortDoneToday,
		ready,
		claimed,
		rewardMarks: 30,
		standingDelta: 25
	};
}
function claimDailyAetherContract(progress, input) {
	if (!evaluateDailyAetherContract({
		...input,
		progress
	}).ready) return {
		nextProgress: progress,
		rewardMarks: 0,
		standingDelta: 0,
		applied: false
	};
	const existing = Array.isArray(progress.claimedContracts) ? progress.claimedContracts : [];
	return {
		nextProgress: {
			...progress,
			marks: progress.marks + 30,
			standing: progress.standing + 25,
			claimedContracts: [...existing, input.today]
		},
		rewardMarks: 30,
		standingDelta: 25,
		applied: true
	};
}
function purchaseMarketItem(progress, itemId) {
	const item = AETHERIA_MARKET_ITEMS.find((i) => i.id === itemId) ?? null;
	if (!item) return {
		nextProgress: progress,
		purchased: false,
		item: null
	};
	const owned = new Set(progress.unlockedItems ?? ["frame_crimson", "map_night"]);
	if (owned.has(item.id) || item.defaultUnlocked) return {
		nextProgress: progress,
		purchased: false,
		item
	};
	if (progress.marks < item.costMarks) return {
		nextProgress: progress,
		purchased: false,
		item
	};
	owned.add(item.id);
	return {
		nextProgress: {
			...progress,
			marks: progress.marks - item.costMarks,
			unlockedItems: Array.from(owned),
			equippedFrameId: item.kind === "frame" ? item.id : progress.equippedFrameId,
			equippedTitleId: item.kind === "title" ? item.id : progress.equippedTitleId,
			equippedMapThemeId: item.kind === "map_theme" ? item.id : progress.equippedMapThemeId
		},
		purchased: true,
		item
	};
}
function equipMarketItem(progress, itemId, kind) {
	if (kind === "title" && itemId === null) return {
		...progress,
		equippedTitleId: null
	};
	const item = AETHERIA_MARKET_ITEMS.find((i) => i.id === itemId && i.kind === kind);
	if (!item) return progress;
	const owned = progress.unlockedItems ?? ["frame_crimson", "map_night"];
	if (!item.defaultUnlocked && !owned.includes(item.id)) return progress;
	return {
		...progress,
		equippedFrameId: kind === "frame" ? item.id : progress.equippedFrameId,
		equippedTitleId: kind === "title" ? item.id : progress.equippedTitleId,
		equippedMapThemeId: kind === "map_theme" ? item.id : progress.equippedMapThemeId
	};
}
function getEquippedCosmetics(progress) {
	return {
		frame: AETHERIA_MARKET_ITEMS.find((i) => i.kind === "frame" && i.id === progress.equippedFrameId) ?? AETHERIA_MARKET_ITEMS.find((i) => i.id === "frame_crimson"),
		title: progress.equippedTitleId ? AETHERIA_MARKET_ITEMS.find((i) => i.kind === "title" && i.id === progress.equippedTitleId) ?? null : null,
		mapTheme: AETHERIA_MARKET_ITEMS.find((i) => i.kind === "map_theme" && i.id === progress.equippedMapThemeId) ?? AETHERIA_MARKET_ITEMS.find((i) => i.id === "map_night")
	};
}
function loadAetheriaProgress() {
	try {
		if (typeof window === "undefined") return { ...DEFAULT_AETHERIA_PROGRESS };
		const raw = window.localStorage.getItem(AETHERIA_STORAGE_KEY);
		if (!raw) return { ...DEFAULT_AETHERIA_PROGRESS };
		const parsed = JSON.parse(raw);
		const validKingdom = AETHERIA_KINGDOMS.some((k) => k.id === parsed.pledgedKingdomId) ? parsed.pledgedKingdomId : "aurelia";
		const completedDispatches = {};
		if (parsed.completedDispatches && typeof parsed.completedDispatches === "object") {
			for (const [k, v] of Object.entries(parsed.completedDispatches)) if (typeof v === "string" && v.trim()) completedDispatches[k] = v;
		}
		const claimedContracts = Array.isArray(parsed.claimedContracts) ? parsed.claimedContracts.filter((d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)) : [];
		const defaultOwned = ["frame_crimson", "map_night"];
		const rawOwned = Array.isArray(parsed.unlockedItems) ? parsed.unlockedItems.filter((id) => typeof id === "string") : [];
		const unlockedItems = Array.from(/* @__PURE__ */ new Set([...defaultOwned, ...rawOwned]));
		const equippedFrameId = typeof parsed.equippedFrameId === "string" && unlockedItems.includes(parsed.equippedFrameId) ? parsed.equippedFrameId : "frame_crimson";
		const equippedTitleId = typeof parsed.equippedTitleId === "string" && unlockedItems.includes(parsed.equippedTitleId) ? parsed.equippedTitleId : null;
		const equippedMapThemeId = typeof parsed.equippedMapThemeId === "string" && unlockedItems.includes(parsed.equippedMapThemeId) ? parsed.equippedMapThemeId : "map_night";
		return {
			pledgedKingdomId: validKingdom,
			completedDispatches,
			marks: typeof parsed.marks === "number" && Number.isFinite(parsed.marks) ? Math.max(0, Math.floor(parsed.marks)) : 0,
			standing: typeof parsed.standing === "number" && Number.isFinite(parsed.standing) ? Math.max(0, Math.floor(parsed.standing)) : 0,
			claimedContracts,
			unlockedItems,
			equippedFrameId,
			equippedTitleId,
			equippedMapThemeId
		};
	} catch {
		return { ...DEFAULT_AETHERIA_PROGRESS };
	}
}
function saveAetheriaProgress(progress) {
	try {
		if (typeof window === "undefined") return;
		window.localStorage.setItem(AETHERIA_STORAGE_KEY, JSON.stringify(progress));
		window.dispatchEvent(new CustomEvent(AETHERIA_UPDATED_EVENT));
	} catch {}
}
function getUnlockedCodexCount(progress, stats) {
	return AETHERIA_CODEX.filter((entry) => isCodexUnlocked(entry, progress, stats)).length;
}
// src/data/docsContent.ts
var MEDIA_ASSETS = {
	introHero: "/src/assets/images/oyl_intro_hero_1798512678429.jpg",
	greywatchBanner: "/src/assets/images/aetheria_greywatch_banner_1798512677424.jpg",
	valemontCrest: "/src/assets/images/aetheria_valemont_crest_1798512678452.jpg"
};
/**
* User-facing rank tiers matching getRankTitle() in src/engine/progression.ts
* and the exact formula Total XP = 50 * L * (L - 1).
*/
var OYL_RANKS = [
	{
		range: "Levels 1–4",
		title: "Initiate",
		minXp: 0
	},
	{
		range: "Levels 5–9",
		title: "Apprentice",
		minXp: 1e3
	},
	{
		range: "Levels 10–14",
		title: "Practitioner",
		minXp: 4500
	},
	{
		range: "Levels 15–24",
		title: "Adept",
		minXp: 10500
	},
	{
		range: "Levels 25–34",
		title: "Vanguard",
		minXp: 3e4
	},
	{
		range: "Levels 35–49",
		title: "Architect",
		minXp: 59500
	},
	{
		range: "Level 50+",
		title: "Sovereign",
		minXp: 122500
	}
];
// src/engine/consistencyEngine.ts
function addDaysIso(isoDate, delta) {
	const [y, m, d] = isoDate.split("-").map(Number);
	const dt = new Date(Date.UTC(y, m - 1, d + delta));
	return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`;
}
function computeBestStreakEver(activeDates, frozenDates = []) {
	const activeSet = new Set(activeDates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)));
	const frozenSet = new Set(frozenDates.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)));
	if (activeSet.size === 0) return 0;
	const sortedActive = Array.from(activeSet).sort();
	let best = 0;
	let current = 0;
	let cursor = sortedActive[0];
	const end = sortedActive[sortedActive.length - 1];
	let safety = 0;
	while (cursor <= end && safety < 4e3) {
		if (activeSet.has(cursor)) {
			current += 1;
			if (current > best) best = current;
		} else if (frozenSet.has(cursor)) {} else current = 0;
		cursor = addDaysIso(cursor, 1);
		safety += 1;
	}
	return best;
}
function computeConsistencyInsights(snapshot, options) {
	const today = options?.today ?? getTodayDateString();
	const totalDays = options?.days ?? 84;
	const frozenSet = new Set(snapshot.streakFreeze?.frozenDates ?? []);
	const countByDate = /* @__PURE__ */ new Map();
	const xpByDate = /* @__PURE__ */ new Map();
	const activeDatesSet = /* @__PURE__ */ new Set();
	const skillActiveDates = /* @__PURE__ */ new Set();
	for (const log of snapshot.habitLogs) {
		if (!log.completed) continue;
		countByDate.set(log.date, (countByDate.get(log.date) ?? 0) + 1);
		activeDatesSet.add(log.date);
	}
	for (const ev of snapshot.xpEvents) {
		const dt = getXpEventLocalDate(ev);
		if (!/^\d{4}-\d{2}-\d{2}$/.test(dt)) continue;
		if (ev.amount > 0) {
			xpByDate.set(dt, (xpByDate.get(dt) ?? 0) + ev.amount);
			countByDate.set(dt, (countByDate.get(dt) ?? 0) + 1);
			activeDatesSet.add(dt);
			if (ev.sourceType === "skill") skillActiveDates.add(dt);
		}
	}
	const heatmap = [];
	let activeDaysLast30 = 0;
	let activeDaysLast84 = 0;
	for (let offset = totalDays - 1; offset >= 0; offset--) {
		const date = options?.today ? addDaysIso(today, -offset) : getPastDateString(offset);
		const count = countByDate.get(date) ?? 0;
		const xpEarned = xpByDate.get(date) ?? 0;
		const isFrozen = count === 0 && frozenSet.has(date);
		const level = count === 0 ? 0 : xpEarned >= 120 || count >= 5 ? 4 : xpEarned >= 70 || count >= 3 ? 3 : xpEarned >= 30 || count >= 2 ? 2 : 1;
		if (count > 0) {
			activeDaysLast84 += 1;
			if (offset < 30) activeDaysLast30 += 1;
		}
		heatmap.push({
			date,
			count,
			xpEarned,
			level,
			isFrozen,
			isToday: date === today
		});
	}
	const bestStreakEver = computeBestStreakEver(Array.from(activeDatesSet), Array.from(frozenSet));
	const totalSkillMinutes = snapshot.skills.reduce((sum, s) => sum + s.practiceMinutes, 0);
	const scoredAttrs = ATTRIBUTE_DEFINITIONS.map((def) => {
		const found = snapshot.attributes.find((a) => a.key === def.key);
		return {
			key: def.key,
			name: def.name,
			score: found?.score ?? 0
		};
	});
	const sortedDesc = [...scoredAttrs].sort((a, b) => b.score - a.score);
	const topAttribute = sortedDesc[0] && sortedDesc[0].score > 0 ? sortedDesc[0] : null;
	const selectedAreas = snapshot.preferences.selectedLifeAreas ?? [];
	const focusOpportunity = [...selectedAreas.length > 0 ? scoredAttrs.filter((a) => selectedAreas.includes(a.key)) : scoredAttrs].sort((a, b) => a.score - b.score)[0] ?? scoredAttrs[0];
	const activeHabits = snapshot.habits.filter((h) => !h.archived);
	const completedHabitToday = activeHabits.some((h) => snapshot.habitLogs.some((l) => l.habitId === h.id && l.date === today && l.completed));
	const openTasksToday = snapshot.dailyPlanTasks.filter((t) => t.date === today && !t.completed);
	const trainedSkillToday = skillActiveDates.has(today);
	let nextBestMove;
	if (activeHabits.length === 0) nextBestMove = {
		title: "Create one small daily habit",
		detail: "Start with a 5-minute anchor routine you can repeat effortlessly.",
		actionLabel: "Add Habit",
		target: "habits"
	};
	else if (!completedHabitToday) nextBestMove = {
		title: "Keep today’s streak alive",
		detail: "Complete just one active habit to record momentum and charge Aether Resonance.",
		actionLabel: "Open Habits",
		target: "habits"
	};
	else if (snapshot.skills.length === 0) nextBestMove = {
		title: "Track a craft you want to master",
		detail: "Add one real skill and run a focused 25-minute practice block.",
		actionLabel: "Add Skill",
		target: "skills"
	};
	else if (!trainedSkillToday) nextBestMove = {
		title: `Practice ${snapshot.skills[0].name}`,
		detail: "Run a 15- or 25-minute focused timer session to level up your skill stat.",
		actionLabel: "Start Timer",
		target: "skills"
	};
	else if (openTasksToday.length > 0) nextBestMove = {
		title: `Finish “${openTasksToday[0].title}”`,
		detail: `${openTasksToday.length} scheduled task${openTasksToday.length === 1 ? "" : "s"} remaining for today.`,
		actionLabel: "Open Planner",
		target: "planner"
	};
	else nextBestMove = {
		title: "Explore Greywatch March",
		detail: "Your real-world consistency today earned Aether Resonance — check unlocked lore and trials.",
		actionLabel: "Enter Aetheria",
		target: "aetheria"
	};
	return {
		heatmap,
		bestStreakEver,
		activeDaysLast30,
		activeDaysLast84,
		totalSkillMinutes,
		topAttribute,
		focusOpportunity,
		nextBestMove,
		skillConsistencyDays: skillActiveDates.size
	};
}
function computeDailyTriadStatus(snapshot, today = getTodayDateString()) {
	const triadKey = `daily_triad_${today}`;
	const habitDone = snapshot.habitLogs.some((l) => l.date === today && l.completed);
	const focusDone = snapshot.xpEvents.some((e) => getXpEventLocalDate(e) === today && (e.sourceType === "skill" || e.sourceType === "study" || e.sourceType === "workout")) || snapshot.studySessions.some((s) => s.date === today) || snapshot.workouts.some((w) => w.date === today);
	const reflectionDone = snapshot.journalEntries.some((j) => j.date === today);
	const completedCount = Number(habitDone) + Number(focusDone) + Number(reflectionDone);
	const claimed = snapshot.xpEvents.some((e) => e.idempotencyKey === triadKey);
	return {
		date: today,
		habitDone,
		focusDone,
		reflectionDone,
		completedCount,
		triadKey,
		claimed,
		ready: completedCount === 3 && !claimed,
		rewardXp: 150
	};
}
/**
* Counts real daily actions across habits, planner tasks, quests, skill/study/workout logs,
* and journal reflections so the Daily Mission Bonus stays consistent with the Daily Triad.
*/
function computeDailyActionProgress(snapshot, today = getTodayDateString()) {
	const habitsDone = snapshot.habitLogs.filter((l) => l.date === today && l.completed).length;
	const tasksDone = snapshot.dailyPlanTasks.filter((t) => t.date === today && t.completed).length;
	const missionsDone = snapshot.missions.filter((m) => m.completed && m.completedAt?.slice(0, 10) === today).length;
	const skillLogsDone = snapshot.xpEvents.filter((e) => getXpEventLocalDate(e) === today && e.sourceType === "skill" && e.amount > 0).length;
	const studyDone = snapshot.studySessions.filter((s) => s.date === today).length;
	const workoutsDone = snapshot.workouts.filter((w) => w.date === today).length;
	const focusSessionsDone = skillLogsDone + studyDone + workoutsDone;
	const reflectionsDone = snapshot.journalEntries.filter((j) => j.date === today).length;
	const totalActionsDone = habitsDone + tasksDone + missionsDone + focusSessionsDone + reflectionsDone;
	const dailyBonusKey = `daily_3_actions_${today}`;
	const dailyBonusClaimed = snapshot.xpEvents.some((ev) => ev.idempotencyKey === dailyBonusKey);
	return {
		date: today,
		habitsDone,
		tasksDone,
		missionsDone,
		focusSessionsDone,
		reflectionsDone,
		totalActionsDone,
		dailyBonusKey,
		dailyBonusClaimed,
		dailyBonusReady: totalActionsDone >= 3 && !dailyBonusClaimed,
		rewardXp: 100
	};
}
var SKILL_MASTERY_TIERS = [
	{
		id: "spark",
		label: "Spark",
		minMinutes: 15
	},
	{
		id: "apprentice",
		label: "Apprentice",
		minMinutes: 60
	},
	{
		id: "practitioner",
		label: "Practitioner",
		minMinutes: 180
	},
	{
		id: "specialist",
		label: "Specialist",
		minMinutes: 420
	},
	{
		id: "master",
		label: "Master",
		minMinutes: 900
	}
];
function computeSkillMasteryTree(input) {
	const effectiveMinutes = Math.max(0, Math.floor(input.practiceMinutes)) + Math.max(0, input.completedMilestones) * 30 + Math.max(0, input.projectCount) * 45;
	const nodes = SKILL_MASTERY_TIERS.map((tier) => ({
		...tier,
		unlocked: effectiveMinutes >= tier.minMinutes
	}));
	const unlockedCount = nodes.filter((n) => n.unlocked).length;
	const currentRank = unlockedCount > 0 ? nodes[unlockedCount - 1].label : "Novice";
	const nextNode = nodes.find((n) => !n.unlocked) ?? null;
	let progressToNext = 100;
	if (nextNode) {
		const prevMin = unlockedCount > 0 ? nodes[unlockedCount - 1].minMinutes : 0;
		const span = Math.max(1, nextNode.minMinutes - prevMin);
		progressToNext = Math.min(100, Math.round((effectiveMinutes - prevMin) / span * 100));
	}
	return {
		effectiveMinutes,
		nodes,
		unlockedCount,
		currentRank,
		nextNode,
		progressToNext
	};
}
// src/views/DashboardView.tsx
var DashboardView = ({ onNavigate }) => {
	const { data, levelInfo, totalXp, todayXp, dailyProgress, streak, streakProtection, useStreakFreeze, achievementCollection, habitCelebrationKey, toggleHabitToday, toggleDailyTask, completeMission, awardXp } = useEvolve();
	const xpBadgePulseClass = habitCelebrationKey > 0 ? habitCelebrationKey % 2 === 0 ? "oyl-celebrate-badge-a" : "oyl-celebrate-badge-b" : "";
	const streakCardPulseClass = habitCelebrationKey > 0 ? habitCelebrationKey % 2 === 0 ? "oyl-celebrate-card-a" : "oyl-celebrate-card-b" : "";
	const [quickAddOpen, setQuickAddOpen] = import_react.useState(false);
	const [backupReminderDismissed, setBackupReminderDismissed] = import_react.useState(false);
	const [aetheriaProgress, setAetheriaProgress] = import_react.useState(() => loadAetheriaProgress());
	import_react.useEffect(() => {
		const sync = () => setAetheriaProgress(loadAetheriaProgress());
		window.addEventListener(AETHERIA_UPDATED_EVENT, sync);
		return () => window.removeEventListener(AETHERIA_UPDATED_EVENT, sync);
	}, []);
	const cosmetics = import_react.useMemo(() => getEquippedCosmetics(aetheriaProgress), [aetheriaProgress]);
	const activeDaysCount = import_react.useMemo(() => {
		const dates = /* @__PURE__ */ new Set();
		for (const l of data.habitLogs) if (l.completed) dates.add(l.date);
		for (const e of data.xpEvents) if (e.amount > 0) dates.add(getXpEventLocalDate(e));
		return dates.size;
	}, [data.habitLogs, data.xpEvents]);
	const showBackupReminder = !backupReminderDismissed && shouldShowBackupReminder(totalXp >= 150 || activeDaysCount >= 2);
	const today = getTodayDateString();
	const activeHabits = data.habits.filter((h) => !h.archived);
	const completedTodayIds = new Set(data.habitLogs.filter((l) => l.date === today && l.completed).map((l) => l.habitId));
	const completedActiveHabitsToday = activeHabits.filter((h) => completedTodayIds.has(h.id)).length;
	const frozenDateSet = new Set(streakProtection.frozenDates);
	const last7Days = Array.from({ length: 7 }, (_, i) => {
		const dateStr = getPastDateString(6 - i);
		const parsed = /* @__PURE__ */ new Date(`${dateStr}T00:00:00`);
		const dayLabel = Number.isNaN(parsed.getTime()) ? dateStr.slice(8) : [
			"S",
			"M",
			"T",
			"W",
			"T",
			"F",
			"S"
		][parsed.getDay()];
		const hasCompletion = data.habitLogs.some((l) => l.date === dateStr && l.completed) || data.xpEvents.some((e) => getXpEventLocalDate(e) === dateStr);
		return {
			dateStr,
			dayLabel,
			hasCompletion,
			isFrozen: !hasCompletion && frozenDateSet.has(dateStr),
			isToday: dateStr === today
		};
	});
	const sortedHabits = [...activeHabits].sort((a, b) => Number(completedTodayIds.has(a.id)) - Number(completedTodayIds.has(b.id)));
	const todayTasks = data.dailyPlanTasks.filter((t) => t.date === today);
	const completedTodayTasks = todayTasks.filter((t) => t.completed).length;
	const scheduledTodayCount = activeHabits.length + todayTasks.length;
	const completedTodayCount = completedActiveHabitsToday + completedTodayTasks;
	const heroPercent = scheduledTodayCount > 0 ? Math.min(100, Math.round(completedTodayCount / scheduledTodayCount * 100)) : dailyProgress.progressPercent;
	const heroSubtitle = scheduledTodayCount > 0 ? `${completedTodayCount} of ${scheduledTodayCount} daily habits & tasks done` : dailyProgress.remainingXp > 0 ? `${dailyProgress.remainingXp} XP to today’s optional target` : "Today’s XP target reached";
	const openMissions = data.missions.filter((m) => !m.completed && !m.skipped);
	const activeGoals = data.goals.filter((g) => !g.archived && !g.completed && !g.paused);
	const unlockedAchievements = achievementCollection.filter((a) => a.unlocked);
	const consistencyInsights = import_react.useMemo(() => computeConsistencyInsights(data), [data]);
	const aetheriaResonance = import_react.useMemo(() => computeAetherResonance({
		totalXp,
		streak,
		totalSkillMinutes: consistencyInsights.totalSkillMinutes,
		activeDaysLast30: consistencyInsights.activeDaysLast30
	}), [
		totalXp,
		streak,
		consistencyInsights.totalSkillMinutes,
		consistencyInsights.activeDaysLast30
	]);
	const selectedAreas = data.preferences.selectedLifeAreas ?? [];
	const focusAttributes = selectedAreas.length > 0 ? data.attributes.filter((a) => selectedAreas.includes(a.key)).slice(0, 4) : data.attributes.slice(0, 4);
	const greetingHour = (/* @__PURE__ */ new Date()).getHours();
	const greeting = greetingHour < 12 ? "Good morning" : greetingHour < 18 ? "Good afternoon" : "Good evening";
	const friendlyToday = (() => {
		const dt = /* @__PURE__ */ new Date(`${today}T00:00:00`);
		if (Number.isNaN(dt.getTime())) return today;
		return dt.toLocaleDateString("en-US", {
			weekday: "short",
			month: "short",
			day: "numeric"
		});
	})();
	const dailyActions = import_react.useMemo(() => computeDailyActionProgress(data, today), [data, today]);
	const todayActionsDone = dailyActions.totalActionsDone;
	const dailyBonusKey = dailyActions.dailyBonusKey;
	const dailyBonusClaimed = dailyActions.dailyBonusClaimed;
	const dailyBonusReady = dailyActions.dailyBonusReady;
	const handleClaimDailyBonus = () => {
		if (!dailyBonusReady) return;
		awardXp({
			sourceId: dailyBonusKey,
			sourceType: "challenge",
			sourceModule: "missions",
			idempotencyKey: dailyBonusKey,
			amount: 100,
			reason: "Daily Mission Bonus: 3+ real actions completed today",
			attributeKey: "discipline"
		});
	};
	const dailyTriad = import_react.useMemo(() => computeDailyTriadStatus(data, today), [data, today]);
	const handleClaimTriad = () => {
		if (!dailyTriad.ready) return;
		awardXp({
			sourceId: dailyTriad.triadKey,
			sourceType: "challenge",
			sourceModule: "dashboard",
			idempotencyKey: dailyTriad.triadKey,
			amount: dailyTriad.rewardXp,
			reason: "Daily Triad Combo: Habit + Focus + Reflection sealed",
			attributeKey: "discipline"
		});
		playHabitCompleteChime();
		triggerLightHaptic(24);
	};
	const moduleMetaById = import_react.useMemo(() => ({
		planner: {
			count: `${todayTasks.length} today`,
			tint: "bg-[#EFF6FF] text-[#1D4ED8]"
		},
		goals: {
			count: `${activeGoals.length} active`,
			tint: "bg-[#EFF6FF] text-[#1D4ED8]"
		},
		habits: {
			count: `${completedActiveHabitsToday}/${activeHabits.length}`,
			tint: "bg-[#FDECEF] text-[#C92F3A]"
		},
		missions: {
			count: `${openMissions.length} open`,
			tint: "bg-[#F5F3FF] text-[#6D28D9]"
		},
		learning: {
			count: `${data.studySessions.length} logs`,
			tint: "bg-[#EEF2FF] text-[#4338CA]"
		},
		fitness: {
			count: `${data.workouts.length} logs`,
			tint: "bg-[#FDECEF] text-[#C92F3A]"
		},
		skills: {
			count: `${data.skills.length} tracked`,
			tint: "bg-[#FFFBEB] text-[#B45309]"
		},
		finance: {
			count: `${data.financeEntries.length} entries`,
			tint: "bg-[#ECFDF5] text-[#047857]"
		},
		mental: {
			count: `${data.journalEntries.length} notes`,
			tint: "bg-[#F5F3FF] text-[#6D28D9]"
		},
		analytics: {
			count: `${data.xpEvents.length} events`,
			tint: "bg-[#FDECEF] text-[#C92F3A]"
		},
		attributes: {
			count: `${unlockedAchievements.length}/${achievementCollection.length}`,
			tint: "bg-[#FFFBEB] text-[#B45309]"
		},
		mentor: {
			count: "Templates",
			tint: "bg-[#EFEEF5] text-[#12131A]"
		},
		guide: {
			count: "Help",
			tint: "bg-[#EFEEF5] text-[#12131A]"
		},
		profile: {
			count: "Backup",
			tint: "bg-[#EFEEF5] text-[#12131A]"
		},
		aetheria: {
			count: `Tier ${aetheriaResonance.tier}`,
			tint: "bg-[#12131A] text-[#FCD34D]"
		}
	}), [
		todayTasks.length,
		activeGoals.length,
		completedActiveHabitsToday,
		activeHabits.length,
		openMissions.length,
		data.studySessions.length,
		data.workouts.length,
		data.skills.length,
		data.financeEntries.length,
		data.journalEntries.length,
		data.xpEvents.length,
		unlockedAchievements.length,
		achievementCollection.length,
		aetheriaResonance.tier
	]);
	const pinnedIds = getPinnedModules().filter((id) => id in NAV_META && id !== "dashboard").slice(0, 6);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6 pb-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-start justify-between gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3.5 min-w-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => onNavigate("profile"),
						"aria-label": "Open profile and settings",
						className: "shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ProfileAvatar, {
							name: data.preferences.displayName,
							avatarDataUrl: data.preferences.avatarDataUrl,
							avatarPreset: data.preferences.avatarPreset,
							size: "lg",
							accentRing: true,
							frameClass: cosmetics.frame.ringClass
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0 space-y-0.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-[#6B7280]",
								children: [
									greeting,
									" · ",
									friendlyToday
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
								className: "text-xl sm:text-2xl font-semibold tracking-tight text-[#111111] truncate",
								children: data.preferences.displayName
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex items-center gap-2 flex-wrap",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(LevelBadge, {
									level: levelInfo.level,
									rankTitle: cosmetics.title?.titleLabel ?? levelInfo.rankTitle,
									pulseKey: habitCelebrationKey
								})
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "hidden sm:flex items-center gap-2 shrink-0",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						size: "sm",
						onClick: () => onNavigate("habits"),
						children: "Add Habit"
					})
				})]
			}),
			showBackupReminder && /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				subtle: true,
				className: "relative px-4 py-3 pr-12 sm:pr-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-[#374151] leading-relaxed",
					children: "Save a fresh local backup so your progress stays protected on this device."
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => onNavigate("profile"),
						className: "whitespace-nowrap",
						children: "Backup"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						"aria-label": "Dismiss backup reminder",
						onClick: () => {
							dismissBackupReminder();
							setBackupReminderDismissed(true);
						},
						className: "absolute top-1.5 right-1.5 sm:static inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#E5E7EB]/60 hover:text-[#111111] transition-colors",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "p-5 sm:p-6 space-y-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1.5 min-w-0",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-[#6B7280]",
								children: "Today’s Progress"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-baseline gap-2.5 flex-wrap",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-3xl sm:text-4xl font-semibold font-mono tabular-nums text-[#111111]",
										children: [heroPercent, "%"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: `inline-block font-mono text-sm font-semibold tabular-nums text-[#047857] px-1.5 py-0.5 -mx-1.5 ${xpBadgePulseClass}`,
										children: [
											"+",
											todayXp,
											" XP"
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-xs font-mono tabular-nums text-[#6B7280]",
										children: [
											"/ ",
											dailyProgress.dailyTarget,
											" goal"
										]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280] leading-relaxed",
								children: heroSubtitle
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressRing, {
						percent: heroPercent,
						size: 88,
						strokeWidth: 8,
						label: `${heroPercent}%`,
						sublabel: "today"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "pt-3 border-t border-[#E5E7EB]",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(XPProgressBar, {
						current: levelInfo.xpIntoLevel,
						max: levelInfo.xpForNextLevel,
						label: `Level ${levelInfo.level} → Level ${levelInfo.level + 1}`,
						sublabel: `${levelInfo.xpIntoLevel} / ${levelInfo.xpForNextLevel} XP`,
						heightClass: "h-1.5"
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: `p-5 space-y-4 ${streakCardPulseClass}`,
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCEEEF] text-[#C92F3A]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Flame, { className: "w-5 h-5" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0 space-y-0.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B7280]",
									children: "Daily streak"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-baseline gap-2 flex-wrap",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-2xl font-mono font-semibold tabular-nums text-[#111111]",
											children: [
												streak,
												" ",
												streak === 1 ? "day" : "days"
											]
										}),
										activeHabits.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-xs font-mono tabular-nums text-[#6B7280]",
											children: [
												"· ",
												completedActiveHabitsToday,
												"/",
												activeHabits.length,
												" habits"
											]
										}),
										(streakProtection.available > 0 || streakProtection.isTodayFrozen) && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "inline-flex items-center gap-1 text-xs font-mono tabular-nums text-[#1D4ED8]",
											children: [
												"· ",
												/* @__PURE__ */ import_jsx_runtime.jsx(Snowflake, { className: "w-3 h-3 shrink-0" }),
												streakProtection.isTodayFrozen ? "Frozen today" : `${streakProtection.available} ${streakProtection.available === 1 ? "freeze" : "freezes"}`
											]
										})
									]
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex items-center gap-1.5",
							role: "list",
							"aria-label": "Last 7 days activity",
							children: last7Days.map((day) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								role: "listitem",
								className: "flex flex-col items-center",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									title: `${day.dateStr}${day.hasCompletion ? " (Active)" : day.isFrozen ? " (Protected by Streak Freeze)" : " (No activity yet)"}`,
									className: `flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-mono font-medium transition-colors ${day.hasCompletion ? "bg-[#E5484D] text-white" : day.isFrozen ? "border border-[#93C5FD] bg-[#EFF6FF] text-[#1D4ED8]" : day.isToday ? "border border-[#E5484D] bg-[#FCEEEF]/50 text-[#C92F3A]" : "border border-[#E5E7EB] bg-[#FAFAFA] text-[#6B7280]"}`,
									children: day.dayLabel
								})
							}, day.dateStr))
						})]
					}),
					(streakProtection.canRescueYesterday || streakProtection.canProtectToday || streakProtection.isTodayFrozen) && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-lg border border-[#DBEAFE] bg-[#EFF6FF]/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 min-w-0 text-xs text-[#1E3A8A]",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Snowflake, { className: "w-4 h-4 shrink-0 text-[#1D4ED8]" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: streakProtection.canRescueYesterday ? `Missed yesterday? Use 1 Streak Freeze to rescue your ${streakProtection.rescuableStreak}-day streak.` : streakProtection.isTodayFrozen ? "Today is protected by a Streak Freeze — enjoy a calm rest day." : `Need a rest day? Protect today with 1 Streak Freeze (${streakProtection.available} ready).` })]
							}),
							streakProtection.canRescueYesterday && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => useStreakFreeze(streakProtection.yesterdayDate),
								className: "shrink-0 border-[#93C5FD] bg-white text-[#1D4ED8]",
								children: "Rescue Yesterday"
							}),
							!streakProtection.canRescueYesterday && streakProtection.canProtectToday && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => useStreakFreeze(streakProtection.todayDate),
								className: "shrink-0 border-[#93C5FD] bg-white text-[#1D4ED8]",
								children: "Freeze Today"
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-3.5 border-t border-[#E5E7EB] space-y-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-xs font-semibold text-[#111111]",
								children: "Today’s habits"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate("habits"),
								className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
								children: "Manage all"
							})]
						}), sortedHabits.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3 py-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280]",
								children: "Start with one repeatable daily habit to check off right from Home."
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => onNavigate("habits"),
								children: "Create First Habit"
							})]
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "divide-y divide-[#E5E7EB] rounded-lg border border-[#E5E7EB] overflow-hidden",
							children: sortedHabits.slice(0, 6).map((habit) => {
								const done = completedTodayIds.has(habit.id);
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									onClick: () => toggleHabitToday(habit.id),
									"aria-pressed": done,
									className: `w-full flex items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E5484D] ${done ? "bg-[#FAFAFA]" : "bg-white hover:bg-[#FAFAFA]"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${done ? "bg-[#E5484D] border-[#E5484D] text-white" : "border-[#D1D5DB] bg-white"}`,
											children: done && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" })
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: `text-sm font-medium truncate ${done ? "text-[#6B7280] line-through" : "text-[#111111]"}`,
												children: habit.title
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-xs text-[#6B7280] truncate",
												children: getAttributeName(habit.attributeKey)
											})]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono text-xs font-medium tabular-nums text-[#C92F3A] shrink-0",
										children: [
											"+",
											habit.xpReward,
											" XP"
										]
									})]
								}, habit.id);
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: `rounded-2xl p-4 sm:px-5 flex flex-wrap items-center justify-between gap-3 border transition-colors ${dailyBonusClaimed ? "border-[#A7F3D0] bg-[#ECFDF5]" : "border-transparent bg-gradient-to-r from-[#C92F3A] via-[#E53E4D] to-[#F2645A] text-white shadow-[0_8px_22px_rgba(229,62,77,0.22)]"}`,
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3 min-w-0 flex-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${dailyBonusClaimed ? "bg-[#047857]/15 text-[#047857]" : "bg-white/18 text-[#FCD34D]"}`,
						children: dailyBonusClaimed ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-5 h-5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Trophy, { className: "w-5 h-5" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0 flex-1 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-baseline gap-2 flex-wrap",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: `text-sm font-semibold ${dailyBonusClaimed ? "text-[#047857]" : "text-white"}`,
								children: "Daily Mission · Complete 3 Actions"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: `font-mono text-xs font-semibold tabular-nums ${dailyBonusClaimed ? "text-[#047857]" : "text-[#FDE68A]"}`,
								children: "+100 XP"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: `h-1.5 flex-1 max-w-[180px] rounded-full overflow-hidden ${dailyBonusClaimed ? "bg-[#047857]/15" : "bg-white/25"}`,
								children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: `h-full rounded-full transition-all duration-300 ${dailyBonusClaimed ? "bg-[#047857]" : "bg-[#FCD34D]"}`,
									style: { width: `${Math.min(100, Math.round(todayActionsDone / 3 * 100))}%` }
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: `font-mono text-[11px] tabular-nums ${dailyBonusClaimed ? "text-[#047857]" : "text-white/90"}`,
								children: dailyBonusClaimed ? "Claimed today" : `${Math.min(todayActionsDone, 3)}/3 today`
							})]
						})]
					})]
				}), dailyBonusReady ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: handleClaimDailyBonus,
					className: "shrink-0 min-h-[42px] inline-flex items-center justify-center rounded-full bg-white px-4 text-xs font-semibold text-[#C92F3A] shadow-sm hover:bg-[#FDECEF] active:scale-[0.97] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#C92F3A]",
					children: "Claim +100 XP"
				}) : !dailyBonusClaimed ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => onNavigate("missions"),
					className: "shrink-0 min-h-[38px] px-3.5 rounded-full bg-white/16 hover:bg-white/25 text-xs font-medium text-white transition-colors whitespace-nowrap",
					children: "View Quests"
				}) : null]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: `rounded-2xl p-4 sm:px-5 border flex flex-wrap items-center justify-between gap-3 transition-colors ${dailyTriad.claimed ? "border-[#FDE68A] bg-[#FFFBEB]" : "border-[#2C2C34] bg-gradient-to-br from-[#101426] via-[#15152A] to-[#231220] text-white shadow-[0_8px_22px_rgba(16,20,38,0.16)]"}`,
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2 min-w-0 flex-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 flex-wrap",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: `w-4 h-4 shrink-0 ${dailyTriad.claimed ? "text-[#B45309]" : "text-[#FCD34D]"}` }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: `text-xs font-semibold uppercase tracking-[0.08em] ${dailyTriad.claimed ? "text-[#B45309]" : "text-[#FCD34D]"}`,
								children: "Daily Triad Combo"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: `font-mono text-xs tabular-nums ${dailyTriad.claimed ? "text-[#92400E]" : "text-white/75"}`,
								children: dailyTriad.claimed ? "Golden Seal earned" : `${dailyTriad.completedCount}/3 · +${dailyTriad.rewardXp} XP`
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap gap-2",
						children: [
							{
								label: "Habit",
								done: dailyTriad.habitDone,
								target: "habits"
							},
							{
								label: "Focus",
								done: dailyTriad.focusDone,
								target: "skills"
							},
							{
								label: "Reflect",
								done: dailyTriad.reflectionDone,
								target: "mental"
							}
						].map((step) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onNavigate(step.target),
							className: `inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-colors min-h-[34px] ${step.done ? dailyTriad.claimed ? "border-[#F59E0B]/40 bg-white/80 text-[#B45309]" : "border-[#6EE7B7]/45 bg-[#047857]/30 text-[#A7F3D0]" : "border-white/20 bg-white/8 text-white/85 hover:bg-white/15"}`,
							children: [step.done && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }), step.label]
						}, step.label))
					})]
				}), dailyTriad.ready && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					size: "sm",
					onClick: handleClaimTriad,
					className: "shrink-0 rounded-full px-4 bg-[#F59E0B] text-[#12131A] hover:bg-[#FBBF24] border-transparent shadow-sm",
					children: [
						"Seal +",
						dailyTriad.rewardXp,
						" XP"
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
				className: "px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "min-w-0 space-y-0.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[11px] font-medium text-[#C92F3A]",
							children: "Next best move"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-semibold text-[#111111] truncate",
							children: consistencyInsights.nextBestMove.title
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-[#6B7280] leading-snug",
							children: consistencyInsights.nextBestMove.detail
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => onNavigate(consistencyInsights.nextBestMove.target),
					className: "shrink-0 min-h-[40px] whitespace-nowrap",
					children: [consistencyInsights.nextBestMove.actionLabel, /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
					title: "Quick access",
					action: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => onNavigate("explore"),
						className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
						children: "Customize"
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-3 sm:grid-cols-6 gap-2.5",
					children: pinnedIds.map((id) => {
						const Icon = NAV_META[id].Icon;
						const meta = moduleMetaById[id] ?? {
							count: "",
							tint: "bg-[#F3F4F6] text-[#111111]"
						};
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => onNavigate(id),
							className: "flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#E8E6F0] bg-white px-2 py-3.5 min-h-[88px] text-center shadow-[0_2px_10px_rgba(18,19,26,0.04)] hover:border-[#D5D2E0] hover:bg-[#FAFAFA] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D]",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `flex h-10 w-10 items-center justify-center rounded-xl ${meta.tint}`,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-[18px] h-[18px]" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-xs font-medium text-[#111111] truncate max-w-full",
									children: NAV_META[id].shortLabel
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] font-mono tabular-nums text-[#6B7280] truncate max-w-full",
									children: meta.count
								})
							]
						}, id);
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 gap-3 sm:gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(StatCard, {
					label: "Total XP",
					value: totalXp.toLocaleString(),
					detail: `Lv. ${levelInfo.level} · ${levelInfo.rankTitle}`,
					pulseKey: habitCelebrationKey,
					onClick: () => onNavigate("attributes")
				}), /* @__PURE__ */ import_jsx_runtime.jsx(StatCard, {
					label: "Achievements",
					value: `${unlockedAchievements.length}/${achievementCollection.length}`,
					detail: "Unlocked badges",
					onClick: () => onNavigate("attributes")
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-7 space-y-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Today’s planner tasks",
						subtitle: todayTasks.length > 0 ? `${completedTodayTasks} of ${todayTasks.length} scheduled tasks completed` : "Time-blocked priorities from your Daily Planner",
						action: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => onNavigate("planner"),
							className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
							children: "Open planner"
						})
					}), todayTasks.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No tasks scheduled for today",
						description: "Add a focused priority in the Daily Planner (+15 XP per task).",
						action: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => onNavigate("planner"),
							children: "Plan Today"
						})
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: todayTasks.slice(0, 5).map((task) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => toggleDailyTask(task.id),
							className: "w-full flex items-center justify-between gap-4 px-4 py-3 text-left hover:bg-[#FAFAFA] transition-colors min-h-[52px]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-3 min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${task.completed ? "bg-[#E5484D] border-[#E5484D] text-white" : "border-[#D1D5DB] bg-white"}`,
									children: task.completed ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(SquareCheckBig, { className: "w-3.5 h-3.5 text-transparent" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: `text-sm font-medium truncate ${task.completed ? "text-[#6B7280] line-through" : "text-[#111111]"}`,
										children: task.title
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-[#6B7280] truncate",
										children: [task.timeBlock, task.category ? ` · ${task.category}` : ""]
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-xs tabular-nums text-[#6B7280] shrink-0",
								children: "+15 XP"
							})]
						}, task.id))
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Open quests",
						action: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => onNavigate("missions"),
							className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
							children: "View all"
						})
					}), openMissions.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
						title: "No active quests",
						description: "Create a focused quest or pick one from your focus areas.",
						action: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => onNavigate("missions"),
							children: "Browse Quests"
						})
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: openMissions.slice(0, 4).map((mission) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-4 px-4 py-3.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-medium text-[#111111] truncate",
									children: mission.title
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-[#6B7280] capitalize truncate",
									children: [
										mission.difficulty,
										" · ",
										getAttributeName(mission.attributeKey),
										mission.deadline ? ` · Due ${mission.deadline}` : ""
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => completeMission(mission.id),
								className: "shrink-0",
								children: [
									"+",
									mission.xpReward,
									" XP"
								]
							})]
						}, mission.id))
					})] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "lg:col-span-5 space-y-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
							title: "Active goals",
							action: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate("goals"),
								className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
								children: "Manage"
							})
						}), activeGoals.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 space-y-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-medium text-[#111111]",
									children: "No active goals yet"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-[#6B7280] leading-relaxed",
									children: "Add a realistic goal with optional milestones."
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => onNavigate("goals"),
									children: "Create Goal"
								})
							]
						}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
							className: "divide-y divide-[#E5E7EB]",
							children: activeGoals.slice(0, 3).map((goal) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "p-4 space-y-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-medium text-[#111111] truncate",
										children: goal.title
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "font-mono text-xs tabular-nums text-[#6B7280] shrink-0",
										children: [goal.progress, "%"]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(ProgressBar, {
									value: goal.progress,
									max: 100,
									heightClass: "h-1.5"
								})]
							}, goal.id))
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
							title: "Focus life areas",
							action: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate("attributes"),
								className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
								children: "All 10"
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
							className: "divide-y divide-[#E5E7EB]",
							children: focusAttributes.map((attr) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-between gap-3 px-4 py-3 text-sm",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[#111111] font-medium truncate",
									children: getAttributeName(attr.key)
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono text-xs tabular-nums text-[#6B7280] shrink-0",
									children: [attr.score, " pts"]
								})]
							}, attr.key))
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
							title: "Recent achievements",
							action: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => onNavigate("attributes"),
								className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
								children: "View all"
							})
						}), unlockedAchievements.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							subtle: true,
							className: "p-4 flex items-start gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E5E7EB] text-[#9CA3AF]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-4 h-4" })
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#6B7280] leading-relaxed",
								children: "Complete your first habit, quest, study session, or workout to earn a badge."
							})]
						}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
							className: "divide-y divide-[#E5E7EB]",
							children: unlockedAchievements.slice(0, 3).map((ach) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-3 px-4 py-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FCEEEF] text-[#C92F3A]",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-4 h-4" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-sm font-medium text-[#111111] truncate",
										children: ach.title
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-[#6B7280] truncate",
										children: ach.description
									})]
								})]
							}, ach.id))
						})] })
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid lg:grid-cols-12 gap-6 items-start",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => onNavigate("aetheria"),
					className: "lg:col-span-5 group relative w-full rounded-2xl overflow-hidden border border-[#2C2C34] bg-[#0E0E14] text-left min-h-[164px] flex items-end shadow-[0_10px_28px_rgba(14,14,20,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D]",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: MEDIA_ASSETS.greywatchBanner,
							alt: "Greywatch March landscape gateway to Aetheria",
							referrerPolicy: "no-referrer",
							className: "absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15" }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative z-10 p-5 w-full text-white space-y-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] uppercase tracking-[0.14em] text-white/80",
									children: "Playable MVP · Greywatch March"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "font-fantasy text-xl font-semibold",
										children: "Aetheria"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4 text-white/90 transition-transform group-hover:translate-x-1" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs font-mono tabular-nums text-white/85",
									children: [
										"Tier ",
										aetheriaResonance.tier,
										" · ",
										aetheriaResonance.tierName,
										" ·",
										" ",
										aetheriaResonance.resonance,
										" Resonance"
									]
								})
							]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
					className: "lg:col-span-7",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectionHeader, {
						title: "Recent progress ledger",
						action: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => onNavigate("attributes"),
							className: "min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap",
							children: "Full history"
						})
					}), data.xpEvents.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						subtle: true,
						className: "p-4 text-xs text-[#6B7280]",
						children: "Complete a habit, quest, study session, workout, or reflection to record your first XP entry."
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Surface, {
						className: "divide-y divide-[#E5E7EB]",
						children: data.xpEvents.slice(0, 4).map((ev) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-3 px-4 py-2.5 text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[#111111] truncate",
									children: ev.reason
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[#6B7280] font-mono tabular-nums",
									children: [
										getXpEventLocalDate(ev),
										" · ",
										ev.sourceType
									]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "font-mono font-semibold tabular-nums text-[#047857] shrink-0",
								children: [ev.amount >= 0 ? `+${ev.amount}` : ev.amount, " XP"]
							})]
						}, ev.id))
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(FloatingActionButton, {
				label: "Quick add action",
				onClick: () => setQuickAddOpen(true),
				className: "lg:hidden"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Modal, {
				open: quickAddOpen,
				onClose: () => setQuickAddOpen(false),
				title: "Quick add",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-2 gap-2.5",
					children: [
						{
							id: "habits",
							label: "Habits",
							detail: "Track or add a daily habit"
						},
						{
							id: "goals",
							label: "Goals",
							detail: "Create a goal or milestone"
						},
						{
							id: "missions",
							label: "Quests",
							detail: "Add or complete a mission"
						},
						{
							id: "planner",
							label: "Daily Planner",
							detail: "Time-block today’s tasks"
						},
						{
							id: "learning",
							label: "Learning",
							detail: "Log a study session"
						},
						{
							id: "fitness",
							label: "Fitness",
							detail: "Record a workout"
						}
					].map((act) => {
						const Icon = NAV_META[act.id].Icon;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setQuickAddOpen(false);
								onNavigate(act.id);
							},
							className: "flex flex-col items-start gap-2 rounded-xl border border-[#E5E7EB] bg-white p-3.5 text-left hover:border-[#D1D5DB] hover:bg-[#FAFAFA] transition-colors min-h-[82px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "flex h-8 w-8 items-center justify-center rounded-lg bg-[#FCEEEF] text-[#C92F3A]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-4 h-4" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-0.5 min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-semibold text-[#111111] truncate",
									children: act.label
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[11px] text-[#6B7280] leading-snug",
									children: act.detail
								})]
							})]
						}, act.id);
					})
				})
			})
		]
	});
};
// src/views/OnboardingView.tsx
var OnboardingView = ({ onDone }) => {
	const { data, completeOnboarding, addHabit, addGoal } = useEvolve();
	const [step, setStep] = import_react.useState(1);
	const [displayName, setDisplayName] = import_react.useState(data.preferences.displayName === "Operator" ? "" : data.preferences.displayName);
	const [nameError, setNameError] = import_react.useState("");
	const [motto, setMotto] = import_react.useState(data.preferences.motto);
	const [avatarDataUrl, setAvatarDataUrl] = import_react.useState(data.preferences.avatarDataUrl);
	const [avatarPreset, setAvatarPreset] = import_react.useState(data.preferences.avatarPreset);
	const [avatarModalOpen, setAvatarModalOpen] = import_react.useState(false);
	const [selectedAreas, setSelectedAreas] = import_react.useState(data.preferences.selectedLifeAreas && data.preferences.selectedLifeAreas.length > 0 ? data.preferences.selectedLifeAreas : [
		"discipline",
		"knowledge",
		"physical_fitness",
		"productivity"
	]);
	const [starterHabit, setStarterHabit] = import_react.useState("Read 20 minutes daily");
	const [starterGoal, setStarterGoal] = import_react.useState("");
	const toggleArea = (key) => {
		setSelectedAreas((prev) => prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]);
	};
	const handleNextFromProfile = () => {
		if (displayName.trim().length > 40) {
			setNameError("Display name must be 40 characters or fewer.");
			return;
		}
		setNameError("");
		setStep(3);
	};
	const handleFinish = () => {
		const cleanName = displayName.trim() || "Operator";
		if (starterHabit.trim()) addHabit({
			title: starterHabit.trim(),
			category: "Daily Foundation",
			attributeKey: selectedAreas[0] ?? "discipline",
			xpReward: 20,
			targetDaysPerWeek: 5,
			trackingMode: "completion"
		});
		if (starterGoal.trim()) addGoal({
			title: starterGoal.trim(),
			description: "Created during first-run setup.",
			timeframe: "monthly",
			category: "Personal",
			targetDate: "",
			milestones: []
		});
		completeOnboarding({
			displayName: cleanName,
			motto: motto.trim() || "Dream Bigger, Grow Stronger",
			selectedLifeAreas: selectedAreas.length > 0 ? selectedAreas : ["discipline", "productivity"],
			avatarInitial: cleanName.slice(0, 1).toUpperCase(),
			avatarDataUrl,
			avatarPreset
		});
		onDone();
	};
	if (step === 1) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-[100dvh] bg-[#0D0D10] text-white relative flex flex-col justify-between overflow-hidden",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("img", {
				src: MEDIA_ASSETS.greywatchBanner,
				alt: "Distant citadel overlooking a misty mountain valley representing the world of OYL",
				referrerPolicy: "no-referrer",
				className: "absolute inset-0 w-full h-full object-cover object-center opacity-85"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-[#0D0D10]",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("header", {
				className: "relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 flex items-center justify-between gap-4 pt-safe",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(OylWordmark, {
					markSize: 28,
					dark: true,
					showTagline: true
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("main", {
				className: "relative z-10 w-full max-w-xl mx-auto px-5 sm:px-8 pb-10 pt-16 text-center space-y-6 pb-safe",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mx-auto flex justify-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(OylLogoMark, { size: 52 })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
								className: "font-fantasy text-3xl sm:text-5xl font-semibold tracking-tight text-white",
								children: "Welcome to OYL"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-medium text-white/85",
								children: "Own Your Life"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm sm:text-base text-white/80 leading-relaxed max-w-md mx-auto pt-1",
								children: "Plan, grow and level up in your real-life journey. Habits, goals, streaks, and transparent XP — privately on your device."
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "space-y-3 pt-2 max-w-xs mx-auto",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
							onClick: () => setStep(2),
							size: "lg",
							className: "w-full rounded-full",
							children: ["Get Started", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4" })]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-center gap-2 pt-1",
						"aria-label": "Step 1 of 3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-6 rounded-full bg-[#E5484D]" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-white/35" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-white/35" })
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-white/60",
						children: "Offline-first · Private on-device · Zero penalty on missed days"
					})
				]
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-[100dvh] bg-[#FAFAFA] text-[#111111] flex flex-col",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "w-full max-w-3xl mx-auto px-5 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-4 pt-safe",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(OylWordmark, { markSize: 24 }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-3",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "text-xs font-mono tabular-nums text-[#686B7B] whitespace-nowrap",
						children: [
							"Step ",
							step,
							" of 3"
						]
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("main", {
				className: "flex-1 w-full max-w-xl mx-auto px-5 sm:px-6 py-6 flex flex-col justify-center pb-safe",
				children: [step === 2 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-6 oyl-fade-up",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-center space-y-1.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]",
								children: "Create Your Profile"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-[#6B7280]",
								children: "Let's set up your character. Everything stays private and editable later."
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 sm:p-6 space-y-5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-col items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setAvatarModalOpen(true),
										"aria-label": "Choose profile photo or avatar",
										className: "rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] focus-visible:ring-offset-2",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(ProfileAvatar, {
											name: displayName || "O",
											avatarDataUrl,
											avatarPreset,
											size: "xl",
											accentRing: true,
											editable: true
										})
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => setAvatarModalOpen(true),
										className: "min-h-[36px] px-2 text-xs font-medium text-[#C92F3A] hover:underline",
										children: avatarDataUrl || avatarPreset ? "Change photo" : "Upload photo or choose style"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(FormField, {
									label: "Character Name",
									hint: "Leave blank to use Operator.",
									error: nameError,
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										placeholder: "Enter your name",
										value: displayName,
										maxLength: 44,
										onChange: (e) => {
											setDisplayName(e.target.value);
											if (nameError) setNameError("");
										}
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(FormField, {
									label: "Your Motto",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										placeholder: "Dream Bigger, Grow Stronger",
										value: motto,
										onChange: (e) => setMotto(e.target.value)
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs font-medium text-[#111111]",
										children: "Focus life areas"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "grid grid-cols-2 gap-1.5 sm:gap-2",
										children: ATTRIBUTE_DEFINITIONS.map((attr) => {
											const active = selectedAreas.includes(attr.key);
											return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => toggleArea(attr.key),
												className: `min-h-[40px] flex items-center justify-between gap-1.5 rounded-lg border px-2.5 sm:px-3.5 py-2 text-left text-[11px] sm:text-xs font-medium transition-colors ${active ? "border-[#E5484D] bg-[#FCEEEF] text-[#111111]" : "border-[#E5E7EB] bg-white text-[#4B5563] hover:bg-[#F3F4F6]"}`,
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "truncate",
													children: attr.name
												}), active && /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "w-3.5 h-3.5 text-[#C92F3A] shrink-0" })]
											}, attr.key);
										})
									})]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-center gap-2",
							"aria-label": "Step 2 of 3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-6 rounded-full bg-[#E5484D]" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "outline",
								onClick: () => setStep(1),
								children: "Back"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								onClick: handleNextFromProfile,
								children: ["Continue", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4" })]
							})]
						})
					]
				}), step === 3 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-6 oyl-fade-up",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-center space-y-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FCEEEF] text-[#C92F3A] ring-8 ring-[#FCEEEF]/50",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Compass, { className: "w-8 h-8" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
									className: "text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]",
									children: "Start Your Journey"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-[#6B7280] max-w-md mx-auto",
									children: "Create your first goal, build steady habits and earn XP. Leave either blank to start fresh."
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Surface, {
							className: "p-5 sm:p-6 space-y-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(FormField, {
								label: "First daily habit (optional)",
								hint: "Awards +20 XP each day you check it off. Never penalized if skipped.",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									placeholder: "e.g., Read 20 minutes daily",
									value: starterHabit,
									onChange: (e) => setStarterHabit(e.target.value)
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsx(FormField, {
								label: "First personal goal (optional)",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									placeholder: "e.g., Build a steady evening routine",
									value: starterGoal,
									onChange: (e) => setStarterGoal(e.target.value)
								})
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-center gap-2",
							"aria-label": "Step 3 of 3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "h-1.5 w-6 rounded-full bg-[#E5484D]" })
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "outline",
								onClick: () => setStep(2),
								children: "Back"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								onClick: handleFinish,
								children: ["Let's Go", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "w-4 h-4" })]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(AvatarPickerModal, {
				open: avatarModalOpen,
				onClose: () => setAvatarModalOpen(false),
				displayName: displayName || "O",
				avatarDataUrl,
				avatarPreset,
				onChange: ({ avatarDataUrl: nextImg, avatarPreset: nextPreset }) => {
					setAvatarDataUrl(nextImg);
					setAvatarPreset(nextPreset);
				}
			})
		]
	});
};
// src/App.tsx
var AetheriaView = import_react.lazy(() => __vitePreloadThunk(() => import("./AetheriaView-Bi7WEEFT.js").then((m) => () => ({ default: m.AetheriaView })), []));
var AnalyticsView = import_react.lazy(() => __vitePreloadThunk(() => import("./AnalyticsView-CnXMrb4U.js").then((m) => () => ({ default: m.AnalyticsView })), __vite__mapDeps([0,1,2])));
var AttributesView = import_react.lazy(() => __vitePreloadThunk(() => import("./AttributesView-DSNzXqT4.js").then((m) => () => ({ default: m.AttributesView })), __vite__mapDeps([3,4])));
var ExploreView = import_react.lazy(() => __vitePreloadThunk(() => import("./ExploreView-DsBCHQJM.js").then((m) => () => ({ default: m.ExploreView })), __vite__mapDeps([5,6])));
var FinanceView = import_react.lazy(() => __vitePreloadThunk(() => import("./FinanceView-CFbrwlzH.js").then((m) => () => ({ default: m.FinanceView })), __vite__mapDeps([7,8,2])));
var FitnessView = import_react.lazy(() => __vitePreloadThunk(() => import("./FitnessView-Do-jMa5k.js").then((m) => () => ({ default: m.FitnessView })), __vite__mapDeps([9,2])));
var GoalsView = import_react.lazy(() => __vitePreloadThunk(() => import("./GoalsView-BmsUNcj_.js").then((m) => () => ({ default: m.GoalsView })), __vite__mapDeps([10,11,12,8])));
var GuideView = import_react.lazy(() => __vitePreloadThunk(() => import("./GuideView-DPH28Tvz.js").then((m) => () => ({ default: m.GuideView })), []));
var HabitsView = import_react.lazy(() => __vitePreloadThunk(() => import("./HabitsView-B7dAKOp4.js").then((m) => () => ({ default: m.HabitsView })), __vite__mapDeps([13,11,8])));
var LearningView = import_react.lazy(() => __vitePreloadThunk(() => import("./LearningView-CzgmQ3z0.js").then((m) => () => ({ default: m.LearningView })), __vite__mapDeps([14,8])));
var MentalSocialView = import_react.lazy(() => __vitePreloadThunk(() => import("./MentalSocialView-BxAaihZw.js").then((m) => () => ({ default: m.MentalSocialView })), __vite__mapDeps([15,8,4])));
var MentorView = import_react.lazy(() => __vitePreloadThunk(() => import("./MentorView-DRvpXVOn.js").then((m) => () => ({ default: m.MentorView })), []));
var MissionsView = import_react.lazy(() => __vitePreloadThunk(() => import("./MissionsView-LR39F4Nz.js").then((m) => () => ({ default: m.MissionsView })), __vite__mapDeps([16,8,17])));
var PlannerView = import_react.lazy(() => __vitePreloadThunk(() => import("./PlannerView-sSFzqrUA.js").then((m) => () => ({ default: m.PlannerView })), __vite__mapDeps([18,8])));
var ProfileView = import_react.lazy(() => __vitePreloadThunk(() => import("./ProfileView-C8_d8kII.js").then((m) => () => ({ default: m.ProfileView })), __vite__mapDeps([19,6,1,4])));
var SkillsView = import_react.lazy(() => __vitePreloadThunk(() => import("./SkillsView-CnHmmYQy.js").then((m) => () => ({ default: m.SkillsView })), __vite__mapDeps([20,8,12,17])));
var OylShell = () => {
	const { data, isLoading, storageStatus, storageError, retryLoadFromStorage, retrySaveToStorage, progressionNotice, dismissProgressionNotice, undoNotice, dismissUndoNotice, triggerUndoNotice } = useEvolve();
	const [section, setSection] = import_react.useState("dashboard");
	const [drawerOpen, setDrawerOpen] = import_react.useState(false);
	const [exitToast, setExitToast] = import_react.useState(false);
	const [swUpdateHandler, setSwUpdateHandler] = import_react.useState(null);
	const [autostartBypass] = import_react.useState(() => {
		try {
			return new URLSearchParams(window.location.search).get("autostart") === "1";
		} catch {
			return false;
		}
	});
	const [avatarFrameClass, setAvatarFrameClass] = import_react.useState(() => {
		const p = loadAetheriaProgress();
		return p.equippedFrameId === "frame_crimson" ? "" : getEquippedCosmetics(p).frame.ringClass ?? "";
	});
	const historyStackRef = import_react.useRef([]);
	const lastBackPressRef = import_react.useRef(0);
	import_react.useEffect(() => {
		const syncFrame = () => {
			const p = loadAetheriaProgress();
			setAvatarFrameClass(p.equippedFrameId === "frame_crimson" ? "" : getEquippedCosmetics(p).frame.ringClass ?? "");
		};
		window.addEventListener(AETHERIA_UPDATED_EVENT, syncFrame);
		return () => window.removeEventListener(AETHERIA_UPDATED_EVENT, syncFrame);
	}, []);
	useDocumentMeta(section);
	import_react.useEffect(() => {
		const syncTheme = () => {
			configureNativeChrome(applyThemeToDocument(getThemePreference()));
		};
		syncTheme();
		const media = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
		if (!media) return;
		const onChange = () => {
			if (getThemePreference() === "system") syncTheme();
		};
		media.addEventListener?.("change", onChange);
		return () => media.removeEventListener?.("change", onChange);
	}, []);
	import_react.useEffect(() => {
		if (!isLoading) hideNativeSplash();
	}, [isLoading]);
	import_react.useEffect(() => {
		if (isLoading) return;
		maybeTriggerLocalDailyReminder();
		const timer = window.setInterval(maybeTriggerLocalDailyReminder, 6e4);
		return () => window.clearInterval(timer);
	}, [isLoading]);
	import_react.useEffect(() => {
		const onUpdateReady = (event) => {
			const detail = event.detail;
			if (detail?.applyUpdate) setSwUpdateHandler(() => detail.applyUpdate);
		};
		window.addEventListener("oyl:sw-update-ready", onUpdateReady);
		return () => window.removeEventListener("oyl:sw-update-ready", onUpdateReady);
	}, []);
	const navigate = import_react.useCallback((next) => {
		setDrawerOpen(false);
		if (next === section) {
			window.scrollTo({
				top: 0,
				behavior: "instant"
			});
			return;
		}
		setSection((current) => {
			if (next === "dashboard") historyStackRef.current = [];
			else {
				const stack = historyStackRef.current;
				if (stack[stack.length - 1] !== current) stack.push(current);
				if (stack.length > 20) stack.shift();
			}
			return next;
		});
		window.scrollTo({
			top: 0,
			behavior: "instant"
		});
		try {
			window.history.pushState({ oylSection: next }, "", `#${next}`);
		} catch {}
	}, [section]);
	const goBack = import_react.useCallback(() => {
		if (historyStackRef.current.length > 0) {
			const previous = historyStackRef.current.pop() ?? "dashboard";
			setSection(previous);
			window.scrollTo({
				top: 0,
				behavior: "instant"
			});
			return;
		}
		setSection("dashboard");
		window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}, []);
	import_react.useEffect(() => {
		return registerAndroidBackButton(() => {
			if (drawerOpen) {
				setDrawerOpen(false);
				return true;
			}
			if (historyStackRef.current.length > 0) {
				const previous = historyStackRef.current.pop() ?? "dashboard";
				setSection(previous);
				window.scrollTo({
					top: 0,
					behavior: "instant"
				});
				return true;
			}
			if (section !== "dashboard") {
				setSection("dashboard");
				window.scrollTo({
					top: 0,
					behavior: "instant"
				});
				return true;
			}
			const now = Date.now();
			if (now - lastBackPressRef.current < 2e3) return false;
			lastBackPressRef.current = now;
			setExitToast(true);
			window.setTimeout(() => setExitToast(false), 2e3);
			return true;
		});
	}, [drawerOpen, section]);
	import_react.useEffect(() => {
		const applyHashSection = () => {
			const rawHash = window.location.hash.replace(/^#/, "").trim();
			if (rawHash && rawHash in NAV_META) setSection(rawHash);
		};
		applyHashSection();
		window.addEventListener("hashchange", applyHashSection);
		return () => window.removeEventListener("hashchange", applyHashSection);
	}, []);
	import_react.useEffect(() => {
		const onPopState = (event) => {
			if (drawerOpen) {
				setDrawerOpen(false);
				return;
			}
			const prevSection = event.state?.oylSection;
			if (prevSection && NAV_META[prevSection]) setSection(prevSection);
			else setSection("dashboard");
		};
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, [drawerOpen]);
	if (isLoading) return /* @__PURE__ */ import_jsx_runtime.jsx(SplashScreen$1, {});
	if (!autostartBypass && !data.preferences.onboardingCompleted) return /* @__PURE__ */ import_jsx_runtime.jsx(OnboardingView, { onDone: () => {} });
	const renderContent = () => {
		switch (section) {
			case "dashboard": return /* @__PURE__ */ import_jsx_runtime.jsx(DashboardView, { onNavigate: navigate });
			case "explore": return /* @__PURE__ */ import_jsx_runtime.jsx(ExploreView, { onNavigate: navigate });
			case "planner": return /* @__PURE__ */ import_jsx_runtime.jsx(PlannerView, {});
			case "habits": return /* @__PURE__ */ import_jsx_runtime.jsx(HabitsView, {});
			case "goals": return /* @__PURE__ */ import_jsx_runtime.jsx(GoalsView, {});
			case "missions": return /* @__PURE__ */ import_jsx_runtime.jsx(MissionsView, {});
			case "attributes": return /* @__PURE__ */ import_jsx_runtime.jsx(AttributesView, {});
			case "learning": return /* @__PURE__ */ import_jsx_runtime.jsx(LearningView, {});
			case "fitness": return /* @__PURE__ */ import_jsx_runtime.jsx(FitnessView, {});
			case "skills": return /* @__PURE__ */ import_jsx_runtime.jsx(SkillsView, {});
			case "finance": return /* @__PURE__ */ import_jsx_runtime.jsx(FinanceView, {});
			case "mental": return /* @__PURE__ */ import_jsx_runtime.jsx(MentalSocialView, {});
			case "analytics": return /* @__PURE__ */ import_jsx_runtime.jsx(AnalyticsView, {});
			case "aetheria": return /* @__PURE__ */ import_jsx_runtime.jsx(AetheriaView, { onNavigate: navigate });
			case "guide": return /* @__PURE__ */ import_jsx_runtime.jsx(GuideView, { onNavigate: navigate });
			case "mentor": return /* @__PURE__ */ import_jsx_runtime.jsx(MentorView, { onNavigate: navigate });
			case "profile": return /* @__PURE__ */ import_jsx_runtime.jsx(ProfileView, { onNavigate: navigate });
			default: return /* @__PURE__ */ import_jsx_runtime.jsx(DashboardView, { onNavigate: navigate });
		}
	};
	const renderNavItems = (isDrawer = false) => NAV_GROUPS.map((group) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "px-3 pb-1 text-[11px] font-medium text-[#6B7280]",
			children: group.label
		}), group.items.map((id) => {
			const { label, Icon } = NAV_META[id];
			const active = section === id;
			return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				type: "button",
				"aria-current": active ? "page" : void 0,
				onClick: () => navigate(id),
				className: `w-full flex items-center gap-3 px-3 ${isDrawer ? "min-h-[44px]" : "min-h-[40px]"} rounded-lg text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${active ? "bg-[#FCEEEF] text-[#C92F3A]" : "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111111]"}`,
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "w-4 h-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "truncate",
					children: label
				})]
			}, id);
		})]
	}, group.label));
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-[100dvh] bg-[#F4F3F8] text-[#12131A] flex",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
				className: "hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-[#E5E7EB] bg-white sticky top-0 h-screen",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "px-5 py-3.5 border-b border-[#E5E7EB] h-14 flex items-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => navigate("dashboard"),
							className: "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] rounded-lg",
							"aria-label": "OYL Home",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(OylPrimaryLogo, { markSize: 26 })
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("nav", {
						"aria-label": "Workspace navigation",
						className: "flex-1 overflow-y-auto px-3 py-4 space-y-6",
						children: renderNavItems(false)
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "px-5 py-4 border-t border-[#E5E7EB] text-xs text-[#6B7280]",
						children: "Plan. Progress. Level Up."
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex-1 min-w-0 flex flex-col",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(AppHeader, {
						currentSection: section,
						sectionTitle: NAV_META[section].label,
						displayName: data.preferences.displayName,
						avatarDataUrl: data.preferences.avatarDataUrl,
						avatarPreset: data.preferences.avatarPreset,
						avatarFrameClass: avatarFrameClass || void 0,
						showBack: section !== "dashboard",
						onBack: goBack,
						onHome: () => navigate("dashboard"),
						onOpenProfile: () => navigate("profile"),
						onOpenMenu: () => setDrawerOpen(true)
					}),
					(storageStatus === "load_error" || storageStatus === "write_error") && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "bg-[#FCEEEF] border-b border-[#F3C6C8]",
						role: "alert",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs sm:text-sm text-[#7F1D1D]",
								children: storageStatus === "load_error" ? `Local storage could not be read (${storageError ?? "unknown error"}). Automatic saving is paused to protect existing data.` : `Local save failed (${storageError ?? "write error"}). Your unsaved changes remain in memory—retry save or export a JSON backup.`
							}), storageStatus === "load_error" ? /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => void retryLoadFromStorage(),
								children: "Retry Load"
							}) : /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => void retrySaveToStorage(),
								children: "Retry Save"
							})]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("main", {
						className: "flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 lg:pb-12",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
							fallback: /* @__PURE__ */ import_jsx_runtime.jsx(LoadingState, { label: "Loading screen..." }),
							children: renderContent()
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(BottomNavigation, {
						activeSection: section,
						onNavigate: navigate
					})
				]
			}),
			drawerOpen && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "lg:hidden fixed inset-0 z-50 bg-[#111111]/50 flex justify-end",
				onClick: () => setDrawerOpen(false),
				role: "dialog",
				"aria-modal": "true",
				"aria-label": "All OYL Modules",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-xs bg-white h-full border-l border-[#E5E7EB] flex flex-col oyl-fade-up",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between px-5 h-14 border-b border-[#E5E7EB] shrink-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(OylPrimaryLogo, { markSize: 22 }), /* @__PURE__ */ import_jsx_runtime.jsx(IconButton, {
								onClick: () => setDrawerOpen(false),
								"aria-label": "Close menu",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("nav", {
							"aria-label": "All modules navigation",
							className: "flex-1 overflow-y-auto px-3 py-4 space-y-5",
							children: renderNavItems(true)
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "border-t border-[#E8E6F0] px-4 py-3.5 shrink-0 pb-safe",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-[#686B7B] text-center",
								children: "Private Local-First · Own Your Life"
							})
						})
					]
				})
			}),
			exitToast && /* @__PURE__ */ import_jsx_runtime.jsx(ToastNotification, {
				title: "Press back again to exit OYL",
				tone: "neutral"
			}),
			swUpdateHandler && !exitToast && !progressionNotice && !undoNotice && /* @__PURE__ */ import_jsx_runtime.jsx(ToastNotification, {
				title: "New version ready",
				subtitle: "Refresh to load the latest offline update.",
				tone: "neutral",
				actionLabel: "Refresh",
				onAction: () => swUpdateHandler(),
				onDismiss: () => setSwUpdateHandler(null)
			}),
			undoNotice && !exitToast && !progressionNotice && /* @__PURE__ */ import_jsx_runtime.jsx(ToastNotification, {
				title: undoNotice.title,
				subtitle: undoNotice.subtitle,
				tone: "neutral",
				actionLabel: "Undo",
				onAction: triggerUndoNotice,
				onDismiss: dismissUndoNotice
			}),
			progressionNotice && progressionNotice.kind === "level_up" && !exitToast && /* @__PURE__ */ import_jsx_runtime.jsx(LevelUpOverlay, {
				title: progressionNotice.title,
				subtitle: progressionNotice.subtitle,
				badgeText: progressionNotice.badgeText,
				onDismiss: dismissProgressionNotice
			}),
			progressionNotice && (progressionNotice.kind === "achievement" || progressionNotice.kind === "streak_freeze") && !exitToast && /* @__PURE__ */ import_jsx_runtime.jsx(ToastNotification, {
				title: progressionNotice.title,
				subtitle: progressionNotice.subtitle,
				tone: "accent",
				onDismiss: dismissProgressionNotice
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(OfflineIndicator, {})
		]
	});
};
function App() {
	return /* @__PURE__ */ import_jsx_runtime.jsx(EvolveProvider, { children: /* @__PURE__ */ import_jsx_runtime.jsx(OylShell, {}) });
}
// src/main.tsx
configureNativeChrome();
if (!isNativePlatform() && "serviceWorker" in navigator) {
	const updateSW = registerSW({
		immediate: true,
		onNeedRefresh() {
			window.dispatchEvent(new CustomEvent("oyl:sw-update-ready", { detail: { applyUpdate: () => void updateSW(true) } }));
		},
		onOfflineReady() {
			window.dispatchEvent(new CustomEvent("oyl:sw-offline-ready"));
		},
		onRegisterError() {}
	});
}
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ import_jsx_runtime.jsx(App, {}));
export { getXpEventLocalDate as $, __vitePreloadThunk as $t, dismissWeeklyBackupReminder as A, Textarea as At, savePinnedModules as B, Shield as Bt, AETHERIA_KINGDOMS as C, Modal as Ct, SOUND_THEME_OPTIONS as D, SegmentedTabs as Dt, useEvolve as E, SectionHeader as Et, getSoundEffectsEnabled as F, Trophy as Ft, configureNativeChrome as G, Crown as Gt, saveSoundThemePreset as H, Plus as Ht, getSoundThemePreset as I, Trash2 as It, WebPlugin as J, Camera as Jt, isNativePlatform as K, Compass as Kt, getThemePreference as L, Star as Lt, getDaysSinceLastBackup as M, X as Mt, getLastBackupDate as N, Wrench as Nt, playHabitCompleteChime as O, Select as Ot, getPinnedModules as P, Upload as Pt, FIXED_REWARD_XP as Q, createLucideIcon as Qt, recordBackupExported as R, Sparkles as Rt, AETHERIA_CODEX as S, Input as St, GREYWATCH_MARCH_NODES as T, ProgressBar as Tt, saveThemePreference as U, Flame as Ut, saveSoundEffectsEnabled as V, ScrollText as Vt, shouldShowWeeklyBackupReminder as W, Dumbbell as Wt, registerPlugin as X, Award as Xt, buildRequestInit as Y, BookOpen as Yt, ACHIEVEMENT_CATEGORY_LABELS as Z, ArrowRight as Zt, isCodexUnlocked as _, NAV_META as _t, OYL_RANKS as a, getAttributeName as at, purchaseMarketItem as b, EmptyState as bt, claimDailyAetherContract as c, getSuggestedQuests as ct, evaluateDailyAetherContract as d, ConfirmationDialog as dt, require_react as en, toLocalDateString as et, formatConcordCurrency as f, LevelBadge as ft, getUnlockedCodexCount as g, XPProgressBar as gt, getTopAlignedKingdom as h, QuestCard as ht, MEDIA_ASSETS as i, getAttributeLevelInfo as it, getDailyReminderPref as j, require_jsx_runtime as jt, canUseBrowserNotifications as k, Surface as kt, computeAetherResonance as l, getTodayDateString as lt, getKingdomAlignment as m, ProgressRing as mt, computeDailyActionProgress as n, ATTRIBUTE_DEFINITIONS as nt, AETHERIA_UPDATED_EVENT as o, getLevelInfo as ot, getEquippedCosmetics as p, ProfileAvatar as pt, triggerLightHaptic as q, Check as qt, computeSkillMasteryTree as r, DIFFICULTY_XP as rt, applyDispatchChoice as s, getPastDateString as st, computeConsistencyInsights as t, __toESM as tn, summarizeSnapshot as tt, equipMarketItem as u, AchievementCard as ut, isNodeUnlocked as v, AvatarPickerModal as vt, AETHERIA_MARKET_ITEMS as w, PageContainer as wt, saveAetheriaProgress as x, IconButton as xt, loadAetheriaProgress as y, Button as yt, saveDailyReminderPref as z, Snowflake as zt };
