(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const d of c)if(d.type==="childList")for(const p of d.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&s(p)}).observe(document,{childList:!0,subtree:!0});function i(c){const d={};return c.integrity&&(d.integrity=c.integrity),c.referrerPolicy&&(d.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?d.credentials="include":c.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function s(c){if(c.ep)return;c.ep=!0;const d=i(c);fetch(c.href,d)}})();function lu(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Cc={exports:{}},Ti={},Ec={exports:{}},We={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yp;function jx(){if(Yp)return We;Yp=1;var n=Symbol.for("react.element"),a=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),d=Symbol.for("react.provider"),p=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),y=Symbol.iterator;function w(C){return C===null||typeof C!="object"?null:(C=y&&C[y]||C["@@iterator"],typeof C=="function"?C:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,j={};function k(C,z,V){this.props=C,this.context=z,this.refs=j,this.updater=V||_}k.prototype.isReactComponent={},k.prototype.setState=function(C,z){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,z,"setState")},k.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function S(){}S.prototype=k.prototype;function I(C,z,V){this.props=C,this.context=z,this.refs=j,this.updater=V||_}var F=I.prototype=new S;F.constructor=I,b(F,k.prototype),F.isPureReactComponent=!0;var Q=Array.isArray,M=Object.prototype.hasOwnProperty,R={current:null},J={key:!0,ref:!0,__self:!0,__source:!0};function Z(C,z,V){var O,H={},N=null,ie=null;if(z!=null)for(O in z.ref!==void 0&&(ie=z.ref),z.key!==void 0&&(N=""+z.key),z)M.call(z,O)&&!J.hasOwnProperty(O)&&(H[O]=z[O]);var X=arguments.length-2;if(X===1)H.children=V;else if(1<X){for(var he=Array(X),de=0;de<X;de++)he[de]=arguments[de+2];H.children=he}if(C&&C.defaultProps)for(O in X=C.defaultProps,X)H[O]===void 0&&(H[O]=X[O]);return{$$typeof:n,type:C,key:N,ref:ie,props:H,_owner:R.current}}function re(C,z){return{$$typeof:n,type:C.type,key:z,ref:C.ref,props:C.props,_owner:C._owner}}function se(C){return typeof C=="object"&&C!==null&&C.$$typeof===n}function ue(C){var z={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(V){return z[V]})}var pe=/\/+/g;function ce(C,z){return typeof C=="object"&&C!==null&&C.key!=null?ue(""+C.key):z.toString(36)}function Te(C,z,V,O,H){var N=typeof C;(N==="undefined"||N==="boolean")&&(C=null);var ie=!1;if(C===null)ie=!0;else switch(N){case"string":case"number":ie=!0;break;case"object":switch(C.$$typeof){case n:case a:ie=!0}}if(ie)return ie=C,H=H(ie),C=O===""?"."+ce(ie,0):O,Q(H)?(V="",C!=null&&(V=C.replace(pe,"$&/")+"/"),Te(H,z,V,"",function(de){return de})):H!=null&&(se(H)&&(H=re(H,V+(!H.key||ie&&ie.key===H.key?"":(""+H.key).replace(pe,"$&/")+"/")+C)),z.push(H)),1;if(ie=0,O=O===""?".":O+":",Q(C))for(var X=0;X<C.length;X++){N=C[X];var he=O+ce(N,X);ie+=Te(N,z,V,he,H)}else if(he=w(C),typeof he=="function")for(C=he.call(C),X=0;!(N=C.next()).done;)N=N.value,he=O+ce(N,X++),ie+=Te(N,z,V,he,H);else if(N==="object")throw z=String(C),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.");return ie}function ze(C,z,V){if(C==null)return C;var O=[],H=0;return Te(C,O,"","",function(N){return z.call(V,N,H++)}),O}function we(C){if(C._status===-1){var z=C._result;z=z(),z.then(function(V){(C._status===0||C._status===-1)&&(C._status=1,C._result=V)},function(V){(C._status===0||C._status===-1)&&(C._status=2,C._result=V)}),C._status===-1&&(C._status=0,C._result=z)}if(C._status===1)return C._result.default;throw C._result}var je={current:null},$={transition:null},U={ReactCurrentDispatcher:je,ReactCurrentBatchConfig:$,ReactCurrentOwner:R};function A(){throw Error("act(...) is not supported in production builds of React.")}return We.Children={map:ze,forEach:function(C,z,V){ze(C,function(){z.apply(this,arguments)},V)},count:function(C){var z=0;return ze(C,function(){z++}),z},toArray:function(C){return ze(C,function(z){return z})||[]},only:function(C){if(!se(C))throw Error("React.Children.only expected to receive a single React element child.");return C}},We.Component=k,We.Fragment=i,We.Profiler=c,We.PureComponent=I,We.StrictMode=s,We.Suspense=m,We.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=U,We.act=A,We.cloneElement=function(C,z,V){if(C==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+C+".");var O=b({},C.props),H=C.key,N=C.ref,ie=C._owner;if(z!=null){if(z.ref!==void 0&&(N=z.ref,ie=R.current),z.key!==void 0&&(H=""+z.key),C.type&&C.type.defaultProps)var X=C.type.defaultProps;for(he in z)M.call(z,he)&&!J.hasOwnProperty(he)&&(O[he]=z[he]===void 0&&X!==void 0?X[he]:z[he])}var he=arguments.length-2;if(he===1)O.children=V;else if(1<he){X=Array(he);for(var de=0;de<he;de++)X[de]=arguments[de+2];O.children=X}return{$$typeof:n,type:C.type,key:H,ref:N,props:O,_owner:ie}},We.createContext=function(C){return C={$$typeof:p,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},C.Provider={$$typeof:d,_context:C},C.Consumer=C},We.createElement=Z,We.createFactory=function(C){var z=Z.bind(null,C);return z.type=C,z},We.createRef=function(){return{current:null}},We.forwardRef=function(C){return{$$typeof:h,render:C}},We.isValidElement=se,We.lazy=function(C){return{$$typeof:x,_payload:{_status:-1,_result:C},_init:we}},We.memo=function(C,z){return{$$typeof:g,type:C,compare:z===void 0?null:z}},We.startTransition=function(C){var z=$.transition;$.transition={};try{C()}finally{$.transition=z}},We.unstable_act=A,We.useCallback=function(C,z){return je.current.useCallback(C,z)},We.useContext=function(C){return je.current.useContext(C)},We.useDebugValue=function(){},We.useDeferredValue=function(C){return je.current.useDeferredValue(C)},We.useEffect=function(C,z){return je.current.useEffect(C,z)},We.useId=function(){return je.current.useId()},We.useImperativeHandle=function(C,z,V){return je.current.useImperativeHandle(C,z,V)},We.useInsertionEffect=function(C,z){return je.current.useInsertionEffect(C,z)},We.useLayoutEffect=function(C,z){return je.current.useLayoutEffect(C,z)},We.useMemo=function(C,z){return je.current.useMemo(C,z)},We.useReducer=function(C,z,V){return je.current.useReducer(C,z,V)},We.useRef=function(C){return je.current.useRef(C)},We.useState=function(C){return je.current.useState(C)},We.useSyncExternalStore=function(C,z,V){return je.current.useSyncExternalStore(C,z,V)},We.useTransition=function(){return je.current.useTransition()},We.version="18.3.1",We}var Kp;function Ts(){return Kp||(Kp=1,Ec.exports=jx()),Ec.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gp;function Sx(){if(Gp)return Ti;Gp=1;var n=Ts(),a=Symbol.for("react.element"),i=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,c=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function p(h,m,g){var x,y={},w=null,_=null;g!==void 0&&(w=""+g),m.key!==void 0&&(w=""+m.key),m.ref!==void 0&&(_=m.ref);for(x in m)s.call(m,x)&&!d.hasOwnProperty(x)&&(y[x]=m[x]);if(h&&h.defaultProps)for(x in m=h.defaultProps,m)y[x]===void 0&&(y[x]=m[x]);return{$$typeof:a,type:h,key:w,ref:_,props:y,_owner:c.current}}return Ti.Fragment=i,Ti.jsx=p,Ti.jsxs=p,Ti}var Xp;function kx(){return Xp||(Xp=1,Cc.exports=Sx()),Cc.exports}var o=kx(),T=Ts();const Qe=lu(T);var ns={},Nc={exports:{}},cn={},Tc={exports:{}},_c={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function Cx(){return Jp||(Jp=1,function(n){function a($,U){var A=$.length;$.push(U);e:for(;0<A;){var C=A-1>>>1,z=$[C];if(0<c(z,U))$[C]=U,$[A]=z,A=C;else break e}}function i($){return $.length===0?null:$[0]}function s($){if($.length===0)return null;var U=$[0],A=$.pop();if(A!==U){$[0]=A;e:for(var C=0,z=$.length,V=z>>>1;C<V;){var O=2*(C+1)-1,H=$[O],N=O+1,ie=$[N];if(0>c(H,A))N<z&&0>c(ie,H)?($[C]=ie,$[N]=A,C=N):($[C]=H,$[O]=A,C=O);else if(N<z&&0>c(ie,A))$[C]=ie,$[N]=A,C=N;else break e}}return U}function c($,U){var A=$.sortIndex-U.sortIndex;return A!==0?A:$.id-U.id}if(typeof performance=="object"&&typeof performance.now=="function"){var d=performance;n.unstable_now=function(){return d.now()}}else{var p=Date,h=p.now();n.unstable_now=function(){return p.now()-h}}var m=[],g=[],x=1,y=null,w=3,_=!1,b=!1,j=!1,k=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function F($){for(var U=i(g);U!==null;){if(U.callback===null)s(g);else if(U.startTime<=$)s(g),U.sortIndex=U.expirationTime,a(m,U);else break;U=i(g)}}function Q($){if(j=!1,F($),!b)if(i(m)!==null)b=!0,we(M);else{var U=i(g);U!==null&&je(Q,U.startTime-$)}}function M($,U){b=!1,j&&(j=!1,S(Z),Z=-1),_=!0;var A=w;try{for(F(U),y=i(m);y!==null&&(!(y.expirationTime>U)||$&&!ue());){var C=y.callback;if(typeof C=="function"){y.callback=null,w=y.priorityLevel;var z=C(y.expirationTime<=U);U=n.unstable_now(),typeof z=="function"?y.callback=z:y===i(m)&&s(m),F(U)}else s(m);y=i(m)}if(y!==null)var V=!0;else{var O=i(g);O!==null&&je(Q,O.startTime-U),V=!1}return V}finally{y=null,w=A,_=!1}}var R=!1,J=null,Z=-1,re=5,se=-1;function ue(){return!(n.unstable_now()-se<re)}function pe(){if(J!==null){var $=n.unstable_now();se=$;var U=!0;try{U=J(!0,$)}finally{U?ce():(R=!1,J=null)}}else R=!1}var ce;if(typeof I=="function")ce=function(){I(pe)};else if(typeof MessageChannel<"u"){var Te=new MessageChannel,ze=Te.port2;Te.port1.onmessage=pe,ce=function(){ze.postMessage(null)}}else ce=function(){k(pe,0)};function we($){J=$,R||(R=!0,ce())}function je($,U){Z=k(function(){$(n.unstable_now())},U)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function($){$.callback=null},n.unstable_continueExecution=function(){b||_||(b=!0,we(M))},n.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):re=0<$?Math.floor(1e3/$):5},n.unstable_getCurrentPriorityLevel=function(){return w},n.unstable_getFirstCallbackNode=function(){return i(m)},n.unstable_next=function($){switch(w){case 1:case 2:case 3:var U=3;break;default:U=w}var A=w;w=U;try{return $()}finally{w=A}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function($,U){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var A=w;w=$;try{return U()}finally{w=A}},n.unstable_scheduleCallback=function($,U,A){var C=n.unstable_now();switch(typeof A=="object"&&A!==null?(A=A.delay,A=typeof A=="number"&&0<A?C+A:C):A=C,$){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=A+z,$={id:x++,callback:U,priorityLevel:$,startTime:A,expirationTime:z,sortIndex:-1},A>C?($.sortIndex=A,a(g,$),i(m)===null&&$===i(g)&&(j?(S(Z),Z=-1):j=!0,je(Q,A-C))):($.sortIndex=z,a(m,$),b||_||(b=!0,we(M))),$},n.unstable_shouldYield=ue,n.unstable_wrapCallback=function($){var U=w;return function(){var A=w;w=U;try{return $.apply(this,arguments)}finally{w=A}}}}(_c)),_c}var Zp;function Ex(){return Zp||(Zp=1,Tc.exports=Cx()),Tc.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ef;function Nx(){if(ef)return cn;ef=1;var n=Ts(),a=Ex();function i(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,c={};function d(e,t){p(e,t),p(e+"Capture",t)}function p(e,t){for(c[e]=t,e=0;e<t.length;e++)s.add(t[e])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},y={};function w(e){return m.call(y,e)?!0:m.call(x,e)?!1:g.test(e)?y[e]=!0:(x[e]=!0,!1)}function _(e,t,r,l){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return l?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function b(e,t,r,l){if(t===null||typeof t>"u"||_(e,t,r,l))return!0;if(l)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function j(e,t,r,l,u,f,v){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=l,this.attributeNamespace=u,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=f,this.removeEmptyString=v}var k={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){k[e]=new j(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];k[t]=new j(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){k[e]=new j(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){k[e]=new j(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){k[e]=new j(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){k[e]=new j(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){k[e]=new j(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){k[e]=new j(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){k[e]=new j(e,5,!1,e.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function I(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(S,I);k[t]=new j(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(S,I);k[t]=new j(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(S,I);k[t]=new j(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){k[e]=new j(e,1,!1,e.toLowerCase(),null,!1,!1)}),k.xlinkHref=new j("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){k[e]=new j(e,1,!1,e.toLowerCase(),null,!0,!0)});function F(e,t,r,l){var u=k.hasOwnProperty(t)?k[t]:null;(u!==null?u.type!==0:l||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(b(t,r,u,l)&&(r=null),l||u===null?w(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):u.mustUseProperty?e[u.propertyName]=r===null?u.type===3?!1:"":r:(t=u.attributeName,l=u.attributeNamespace,r===null?e.removeAttribute(t):(u=u.type,r=u===3||u===4&&r===!0?"":""+r,l?e.setAttributeNS(l,t,r):e.setAttribute(t,r))))}var Q=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,M=Symbol.for("react.element"),R=Symbol.for("react.portal"),J=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),re=Symbol.for("react.profiler"),se=Symbol.for("react.provider"),ue=Symbol.for("react.context"),pe=Symbol.for("react.forward_ref"),ce=Symbol.for("react.suspense"),Te=Symbol.for("react.suspense_list"),ze=Symbol.for("react.memo"),we=Symbol.for("react.lazy"),je=Symbol.for("react.offscreen"),$=Symbol.iterator;function U(e){return e===null||typeof e!="object"?null:(e=$&&e[$]||e["@@iterator"],typeof e=="function"?e:null)}var A=Object.assign,C;function z(e){if(C===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);C=t&&t[1]||""}return`
`+C+e}var V=!1;function O(e,t){if(!e||V)return"";V=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(K){var l=K}Reflect.construct(e,[],t)}else{try{t.call()}catch(K){l=K}e.call(t.prototype)}else{try{throw Error()}catch(K){l=K}e()}}catch(K){if(K&&l&&typeof K.stack=="string"){for(var u=K.stack.split(`
`),f=l.stack.split(`
`),v=u.length-1,E=f.length-1;1<=v&&0<=E&&u[v]!==f[E];)E--;for(;1<=v&&0<=E;v--,E--)if(u[v]!==f[E]){if(v!==1||E!==1)do if(v--,E--,0>E||u[v]!==f[E]){var L=`
`+u[v].replace(" at new "," at ");return e.displayName&&L.includes("<anonymous>")&&(L=L.replace("<anonymous>",e.displayName)),L}while(1<=v&&0<=E);break}}}finally{V=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?z(e):""}function H(e){switch(e.tag){case 5:return z(e.type);case 16:return z("Lazy");case 13:return z("Suspense");case 19:return z("SuspenseList");case 0:case 2:case 15:return e=O(e.type,!1),e;case 11:return e=O(e.type.render,!1),e;case 1:return e=O(e.type,!0),e;default:return""}}function N(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case J:return"Fragment";case R:return"Portal";case re:return"Profiler";case Z:return"StrictMode";case ce:return"Suspense";case Te:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ue:return(e.displayName||"Context")+".Consumer";case se:return(e._context.displayName||"Context")+".Provider";case pe:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ze:return t=e.displayName||null,t!==null?t:N(e.type)||"Memo";case we:t=e._payload,e=e._init;try{return N(e(t))}catch{}}return null}function ie(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return N(t);case 8:return t===Z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function X(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function he(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function de(e){var t=he(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),l=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return u.call(this)},set:function(v){l=""+v,f.call(this,v)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return l},setValue:function(v){l=""+v},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ee(e){e._valueTracker||(e._valueTracker=de(e))}function be(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),l="";return e&&(l=he(e)?e.checked?"true":"false":e.value),e=l,e!==r?(t.setValue(e),!0):!1}function Je(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Fe(e,t){var r=t.checked;return A({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Pe(e,t){var r=t.defaultValue==null?"":t.defaultValue,l=t.checked!=null?t.checked:t.defaultChecked;r=X(t.value!=null?t.value:r),e._wrapperState={initialChecked:l,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function $e(e,t){t=t.checked,t!=null&&F(e,"checked",t,!1)}function Ue(e,t){$e(e,t);var r=X(t.value),l=t.type;if(r!=null)l==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(l==="submit"||l==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Jt(e,t.type,r):t.hasOwnProperty("defaultValue")&&Jt(e,t.type,X(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function st(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var l=t.type;if(!(l!=="submit"&&l!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Jt(e,t,r){(t!=="number"||Je(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var Ze=Array.isArray;function Ft(e,t,r,l){if(e=e.options,t){t={};for(var u=0;u<r.length;u++)t["$"+r[u]]=!0;for(r=0;r<e.length;r++)u=t.hasOwnProperty("$"+e[r].value),e[r].selected!==u&&(e[r].selected=u),u&&l&&(e[r].defaultSelected=!0)}else{for(r=""+X(r),t=null,u=0;u<e.length;u++){if(e[u].value===r){e[u].selected=!0,l&&(e[u].defaultSelected=!0);return}t!==null||e[u].disabled||(t=e[u])}t!==null&&(t.selected=!0)}}function jt(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(i(91));return A({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function dt(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(i(92));if(Ze(r)){if(1<r.length)throw Error(i(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:X(r)}}function Le(e,t){var r=X(t.value),l=X(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),l!=null&&(e.defaultValue=""+l)}function tt(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function zt(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function St(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?zt(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var kt,rr=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,l,u){MSApp.execUnsafeLocalFunction(function(){return e(t,r,l,u)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(kt=kt||document.createElement("div"),kt.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=kt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function bn(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var Mt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ar=["Webkit","ms","Moz","O"];Object.keys(Mt).forEach(function(e){ar.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Mt[t]=Mt[e]})});function yr(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||Mt.hasOwnProperty(e)&&Mt[e]?(""+t).trim():t+"px"}function Hn(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var l=r.indexOf("--")===0,u=yr(r,t[r],l);r==="float"&&(r="cssFloat"),l?e.setProperty(r,u):e[r]=u}}var xa=A({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ln(e,t){if(t){if(xa[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(i(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(i(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(i(61))}if(t.style!=null&&typeof t.style!="object")throw Error(i(62))}}function Wn(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var jn=null;function at(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Vn=null,Zt=null,Qn=null;function Wr(e){if(e=fi(e)){if(typeof Vn!="function")throw Error(i(280));var t=e.stateNode;t&&(t=xo(t),Vn(e.stateNode,e.type,t))}}function ir(e){Zt?Qn?Qn.push(e):Qn=[e]:Zt=e}function Yn(){if(Zt){var e=Zt,t=Qn;if(Qn=Zt=null,Wr(e),t)for(e=0;e<t.length;e++)Wr(t[e])}}function ya(e,t){return e(t)}function Vr(){}var P=!1;function B(e,t,r){if(P)return e(t,r);P=!0;try{return ya(e,t,r)}finally{P=!1,(Zt!==null||Qn!==null)&&(Vr(),Yn())}}function Y(e,t){var r=e.stateNode;if(r===null)return null;var l=xo(r);if(l===null)return null;r=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(i(231,t,typeof r));return r}var ne=!1;if(h)try{var le={};Object.defineProperty(le,"passive",{get:function(){ne=!0}}),window.addEventListener("test",le,le),window.removeEventListener("test",le,le)}catch{ne=!1}function Ne(e,t,r,l,u,f,v,E,L){var K=Array.prototype.slice.call(arguments,3);try{t.apply(r,K)}catch(te){this.onError(te)}}var Re=!1,fe=null,Se=!1,ge=null,Me={onError:function(e){Re=!0,fe=e}};function _e(e,t,r,l,u,f,v,E,L){Re=!1,fe=null,Ne.apply(Me,arguments)}function De(e,t,r,l,u,f,v,E,L){if(_e.apply(this,arguments),Re){if(Re){var K=fe;Re=!1,fe=null}else throw Error(i(198));Se||(Se=!0,ge=K)}}function Ke(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function ht(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Nt(e){if(Ke(e)!==e)throw Error(i(188))}function Qt(e){var t=e.alternate;if(!t){if(t=Ke(e),t===null)throw Error(i(188));return t!==e?null:e}for(var r=e,l=t;;){var u=r.return;if(u===null)break;var f=u.alternate;if(f===null){if(l=u.return,l!==null){r=l;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===r)return Nt(u),e;if(f===l)return Nt(u),t;f=f.sibling}throw Error(i(188))}if(r.return!==l.return)r=u,l=f;else{for(var v=!1,E=u.child;E;){if(E===r){v=!0,r=u,l=f;break}if(E===l){v=!0,l=u,r=f;break}E=E.sibling}if(!v){for(E=f.child;E;){if(E===r){v=!0,r=f,l=u;break}if(E===l){v=!0,l=f,r=u;break}E=E.sibling}if(!v)throw Error(i(189))}}if(r.alternate!==l)throw Error(i(190))}if(r.tag!==3)throw Error(i(188));return r.stateNode.current===r?e:t}function Ye(e){return e=Qt(e),e!==null?vr(e):null}function vr(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=vr(e);if(t!==null)return t;e=e.sibling}return null}var Kn=a.unstable_scheduleCallback,wr=a.unstable_cancelCallback,en=a.unstable_shouldYield,Qr=a.unstable_requestPaint,it=a.unstable_now,Ya=a.unstable_getCurrentPriorityLevel,On=a.unstable_ImmediatePriority,Yr=a.unstable_UserBlockingPriority,Ge=a.unstable_NormalPriority,tn=a.unstable_LowPriority,An=a.unstable_IdlePriority,or=null,nn=null;function gt(e){if(nn&&typeof nn.onCommitFiberRoot=="function")try{nn.onCommitFiberRoot(or,e,void 0,(e.current.flags&128)===128)}catch{}}var Pt=Math.clz32?Math.clz32:$h,Xi=Math.log,Ws=Math.LN2;function $h(e){return e>>>=0,e===0?32:31-(Xi(e)/Ws|0)|0}var Ji=64,Zi=4194304;function Ka(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function eo(e,t){var r=e.pendingLanes;if(r===0)return 0;var l=0,u=e.suspendedLanes,f=e.pingedLanes,v=r&268435455;if(v!==0){var E=v&~u;E!==0?l=Ka(E):(f&=v,f!==0&&(l=Ka(f)))}else v=r&~u,v!==0?l=Ka(v):f!==0&&(l=Ka(f));if(l===0)return 0;if(t!==0&&t!==l&&(t&u)===0&&(u=l&-l,f=t&-t,u>=f||u===16&&(f&4194240)!==0))return t;if((l&4)!==0&&(l|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=l;0<t;)r=31-Pt(t),u=1<<r,l|=e[r],t&=~u;return l}function Bh(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Uh(e,t){for(var r=e.suspendedLanes,l=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes;0<f;){var v=31-Pt(f),E=1<<v,L=u[v];L===-1?((E&r)===0||(E&l)!==0)&&(u[v]=Bh(E,t)):L<=t&&(e.expiredLanes|=E),f&=~E}}function Vs(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Cu(){var e=Ji;return Ji<<=1,(Ji&4194240)===0&&(Ji=64),e}function Qs(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Ga(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Pt(t),e[t]=r}function qh(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var l=e.eventTimes;for(e=e.expirationTimes;0<r;){var u=31-Pt(r),f=1<<u;t[u]=0,l[u]=-1,e[u]=-1,r&=~f}}function Ys(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var l=31-Pt(r),u=1<<l;u&t|e[l]&t&&(e[l]|=t),r&=~u}}var rt=0;function Eu(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Nu,Ks,Tu,_u,Ru,Gs=!1,to=[],br=null,jr=null,Sr=null,Xa=new Map,Ja=new Map,kr=[],Hh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zu(e,t){switch(e){case"focusin":case"focusout":br=null;break;case"dragenter":case"dragleave":jr=null;break;case"mouseover":case"mouseout":Sr=null;break;case"pointerover":case"pointerout":Xa.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ja.delete(t.pointerId)}}function Za(e,t,r,l,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:t,domEventName:r,eventSystemFlags:l,nativeEvent:f,targetContainers:[u]},t!==null&&(t=fi(t),t!==null&&Ks(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,u!==null&&t.indexOf(u)===-1&&t.push(u),e)}function Wh(e,t,r,l,u){switch(t){case"focusin":return br=Za(br,e,t,r,l,u),!0;case"dragenter":return jr=Za(jr,e,t,r,l,u),!0;case"mouseover":return Sr=Za(Sr,e,t,r,l,u),!0;case"pointerover":var f=u.pointerId;return Xa.set(f,Za(Xa.get(f)||null,e,t,r,l,u)),!0;case"gotpointercapture":return f=u.pointerId,Ja.set(f,Za(Ja.get(f)||null,e,t,r,l,u)),!0}return!1}function Pu(e){var t=Kr(e.target);if(t!==null){var r=Ke(t);if(r!==null){if(t=r.tag,t===13){if(t=ht(r),t!==null){e.blockedOn=t,Ru(e.priority,function(){Tu(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function no(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=Js(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var l=new r.constructor(r.type,r);jn=l,r.target.dispatchEvent(l),jn=null}else return t=fi(r),t!==null&&Ks(t),e.blockedOn=r,!1;t.shift()}return!0}function Lu(e,t,r){no(e)&&r.delete(t)}function Vh(){Gs=!1,br!==null&&no(br)&&(br=null),jr!==null&&no(jr)&&(jr=null),Sr!==null&&no(Sr)&&(Sr=null),Xa.forEach(Lu),Ja.forEach(Lu)}function ei(e,t){e.blockedOn===t&&(e.blockedOn=null,Gs||(Gs=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,Vh)))}function ti(e){function t(u){return ei(u,e)}if(0<to.length){ei(to[0],e);for(var r=1;r<to.length;r++){var l=to[r];l.blockedOn===e&&(l.blockedOn=null)}}for(br!==null&&ei(br,e),jr!==null&&ei(jr,e),Sr!==null&&ei(Sr,e),Xa.forEach(t),Ja.forEach(t),r=0;r<kr.length;r++)l=kr[r],l.blockedOn===e&&(l.blockedOn=null);for(;0<kr.length&&(r=kr[0],r.blockedOn===null);)Pu(r),r.blockedOn===null&&kr.shift()}var va=Q.ReactCurrentBatchConfig,ro=!0;function Qh(e,t,r,l){var u=rt,f=va.transition;va.transition=null;try{rt=1,Xs(e,t,r,l)}finally{rt=u,va.transition=f}}function Yh(e,t,r,l){var u=rt,f=va.transition;va.transition=null;try{rt=4,Xs(e,t,r,l)}finally{rt=u,va.transition=f}}function Xs(e,t,r,l){if(ro){var u=Js(e,t,r,l);if(u===null)hl(e,t,l,ao,r),zu(e,l);else if(Wh(u,e,t,r,l))l.stopPropagation();else if(zu(e,l),t&4&&-1<Hh.indexOf(e)){for(;u!==null;){var f=fi(u);if(f!==null&&Nu(f),f=Js(e,t,r,l),f===null&&hl(e,t,l,ao,r),f===u)break;u=f}u!==null&&l.stopPropagation()}else hl(e,t,l,null,r)}}var ao=null;function Js(e,t,r,l){if(ao=null,e=at(l),e=Kr(e),e!==null)if(t=Ke(e),t===null)e=null;else if(r=t.tag,r===13){if(e=ht(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ao=e,null}function Ou(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ya()){case On:return 1;case Yr:return 4;case Ge:case tn:return 16;case An:return 536870912;default:return 16}default:return 16}}var Cr=null,Zs=null,io=null;function Au(){if(io)return io;var e,t=Zs,r=t.length,l,u="value"in Cr?Cr.value:Cr.textContent,f=u.length;for(e=0;e<r&&t[e]===u[e];e++);var v=r-e;for(l=1;l<=v&&t[r-l]===u[f-l];l++);return io=u.slice(e,1<l?1-l:void 0)}function oo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function so(){return!0}function Mu(){return!1}function hn(e){function t(r,l,u,f,v){this._reactName=r,this._targetInst=u,this.type=l,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var E in e)e.hasOwnProperty(E)&&(r=e[E],this[E]=r?r(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?so:Mu,this.isPropagationStopped=Mu,this}return A(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=so)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=so)},persist:function(){},isPersistent:so}),t}var wa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},el=hn(wa),ni=A({},wa,{view:0,detail:0}),Kh=hn(ni),tl,nl,ri,lo=A({},ni,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:al,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ri&&(ri&&e.type==="mousemove"?(tl=e.screenX-ri.screenX,nl=e.screenY-ri.screenY):nl=tl=0,ri=e),tl)},movementY:function(e){return"movementY"in e?e.movementY:nl}}),Iu=hn(lo),Gh=A({},lo,{dataTransfer:0}),Xh=hn(Gh),Jh=A({},ni,{relatedTarget:0}),rl=hn(Jh),Zh=A({},wa,{animationName:0,elapsedTime:0,pseudoElement:0}),eg=hn(Zh),tg=A({},wa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ng=hn(tg),rg=A({},wa,{data:0}),Du=hn(rg),ag={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ig={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},og={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=og[e])?!!t[e]:!1}function al(){return sg}var lg=A({},ni,{key:function(e){if(e.key){var t=ag[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=oo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ig[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:al,charCode:function(e){return e.type==="keypress"?oo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?oo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cg=hn(lg),ug=A({},lo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fu=hn(ug),dg=A({},ni,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:al}),pg=hn(dg),fg=A({},wa,{propertyName:0,elapsedTime:0,pseudoElement:0}),mg=hn(fg),hg=A({},lo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),gg=hn(hg),xg=[9,13,27,32],il=h&&"CompositionEvent"in window,ai=null;h&&"documentMode"in document&&(ai=document.documentMode);var yg=h&&"TextEvent"in window&&!ai,$u=h&&(!il||ai&&8<ai&&11>=ai),Bu=" ",Uu=!1;function qu(e,t){switch(e){case"keyup":return xg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ba=!1;function vg(e,t){switch(e){case"compositionend":return Hu(t);case"keypress":return t.which!==32?null:(Uu=!0,Bu);case"textInput":return e=t.data,e===Bu&&Uu?null:e;default:return null}}function wg(e,t){if(ba)return e==="compositionend"||!il&&qu(e,t)?(e=Au(),io=Zs=Cr=null,ba=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return $u&&t.locale!=="ko"?null:t.data;default:return null}}var bg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bg[e.type]:t==="textarea"}function Vu(e,t,r,l){ir(l),t=mo(t,"onChange"),0<t.length&&(r=new el("onChange","change",null,r,l),e.push({event:r,listeners:t}))}var ii=null,oi=null;function jg(e){ud(e,0)}function co(e){var t=Ea(e);if(be(t))return e}function Sg(e,t){if(e==="change")return t}var Qu=!1;if(h){var ol;if(h){var sl="oninput"in document;if(!sl){var Yu=document.createElement("div");Yu.setAttribute("oninput","return;"),sl=typeof Yu.oninput=="function"}ol=sl}else ol=!1;Qu=ol&&(!document.documentMode||9<document.documentMode)}function Ku(){ii&&(ii.detachEvent("onpropertychange",Gu),oi=ii=null)}function Gu(e){if(e.propertyName==="value"&&co(oi)){var t=[];Vu(t,oi,e,at(e)),B(jg,t)}}function kg(e,t,r){e==="focusin"?(Ku(),ii=t,oi=r,ii.attachEvent("onpropertychange",Gu)):e==="focusout"&&Ku()}function Cg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return co(oi)}function Eg(e,t){if(e==="click")return co(t)}function Ng(e,t){if(e==="input"||e==="change")return co(t)}function Tg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Mn=typeof Object.is=="function"?Object.is:Tg;function si(e,t){if(Mn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),l=Object.keys(t);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var u=r[l];if(!m.call(t,u)||!Mn(e[u],t[u]))return!1}return!0}function Xu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ju(e,t){var r=Xu(e);e=0;for(var l;r;){if(r.nodeType===3){if(l=e+r.textContent.length,e<=t&&l>=t)return{node:r,offset:t-e};e=l}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Xu(r)}}function Zu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Zu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ed(){for(var e=window,t=Je();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Je(e.document)}return t}function ll(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function _g(e){var t=ed(),r=e.focusedElem,l=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&Zu(r.ownerDocument.documentElement,r)){if(l!==null&&ll(r)){if(t=l.start,e=l.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var u=r.textContent.length,f=Math.min(l.start,u);l=l.end===void 0?f:Math.min(l.end,u),!e.extend&&f>l&&(u=l,l=f,f=u),u=Ju(r,f);var v=Ju(r,l);u&&v&&(e.rangeCount!==1||e.anchorNode!==u.node||e.anchorOffset!==u.offset||e.focusNode!==v.node||e.focusOffset!==v.offset)&&(t=t.createRange(),t.setStart(u.node,u.offset),e.removeAllRanges(),f>l?(e.addRange(t),e.extend(v.node,v.offset)):(t.setEnd(v.node,v.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Rg=h&&"documentMode"in document&&11>=document.documentMode,ja=null,cl=null,li=null,ul=!1;function td(e,t,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ul||ja==null||ja!==Je(l)||(l=ja,"selectionStart"in l&&ll(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),li&&si(li,l)||(li=l,l=mo(cl,"onSelect"),0<l.length&&(t=new el("onSelect","select",null,t,r),e.push({event:t,listeners:l}),t.target=ja)))}function uo(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var Sa={animationend:uo("Animation","AnimationEnd"),animationiteration:uo("Animation","AnimationIteration"),animationstart:uo("Animation","AnimationStart"),transitionend:uo("Transition","TransitionEnd")},dl={},nd={};h&&(nd=document.createElement("div").style,"AnimationEvent"in window||(delete Sa.animationend.animation,delete Sa.animationiteration.animation,delete Sa.animationstart.animation),"TransitionEvent"in window||delete Sa.transitionend.transition);function po(e){if(dl[e])return dl[e];if(!Sa[e])return e;var t=Sa[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in nd)return dl[e]=t[r];return e}var rd=po("animationend"),ad=po("animationiteration"),id=po("animationstart"),od=po("transitionend"),sd=new Map,ld="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Er(e,t){sd.set(e,t),d(t,[e])}for(var pl=0;pl<ld.length;pl++){var fl=ld[pl],zg=fl.toLowerCase(),Pg=fl[0].toUpperCase()+fl.slice(1);Er(zg,"on"+Pg)}Er(rd,"onAnimationEnd"),Er(ad,"onAnimationIteration"),Er(id,"onAnimationStart"),Er("dblclick","onDoubleClick"),Er("focusin","onFocus"),Er("focusout","onBlur"),Er(od,"onTransitionEnd"),p("onMouseEnter",["mouseout","mouseover"]),p("onMouseLeave",["mouseout","mouseover"]),p("onPointerEnter",["pointerout","pointerover"]),p("onPointerLeave",["pointerout","pointerover"]),d("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),d("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),d("onBeforeInput",["compositionend","keypress","textInput","paste"]),d("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),d("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),d("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ci="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lg=new Set("cancel close invalid load scroll toggle".split(" ").concat(ci));function cd(e,t,r){var l=e.type||"unknown-event";e.currentTarget=r,De(l,t,void 0,e),e.currentTarget=null}function ud(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var l=e[r],u=l.event;l=l.listeners;e:{var f=void 0;if(t)for(var v=l.length-1;0<=v;v--){var E=l[v],L=E.instance,K=E.currentTarget;if(E=E.listener,L!==f&&u.isPropagationStopped())break e;cd(u,E,K),f=L}else for(v=0;v<l.length;v++){if(E=l[v],L=E.instance,K=E.currentTarget,E=E.listener,L!==f&&u.isPropagationStopped())break e;cd(u,E,K),f=L}}}if(Se)throw e=ge,Se=!1,ge=null,e}function lt(e,t){var r=t[bl];r===void 0&&(r=t[bl]=new Set);var l=e+"__bubble";r.has(l)||(dd(t,e,2,!1),r.add(l))}function ml(e,t,r){var l=0;t&&(l|=4),dd(r,e,l,t)}var fo="_reactListening"+Math.random().toString(36).slice(2);function ui(e){if(!e[fo]){e[fo]=!0,s.forEach(function(r){r!=="selectionchange"&&(Lg.has(r)||ml(r,!1,e),ml(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fo]||(t[fo]=!0,ml("selectionchange",!1,t))}}function dd(e,t,r,l){switch(Ou(t)){case 1:var u=Qh;break;case 4:u=Yh;break;default:u=Xs}r=u.bind(null,t,r,e),u=void 0,!ne||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(u=!0),l?u!==void 0?e.addEventListener(t,r,{capture:!0,passive:u}):e.addEventListener(t,r,!0):u!==void 0?e.addEventListener(t,r,{passive:u}):e.addEventListener(t,r,!1)}function hl(e,t,r,l,u){var f=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var v=l.tag;if(v===3||v===4){var E=l.stateNode.containerInfo;if(E===u||E.nodeType===8&&E.parentNode===u)break;if(v===4)for(v=l.return;v!==null;){var L=v.tag;if((L===3||L===4)&&(L=v.stateNode.containerInfo,L===u||L.nodeType===8&&L.parentNode===u))return;v=v.return}for(;E!==null;){if(v=Kr(E),v===null)return;if(L=v.tag,L===5||L===6){l=f=v;continue e}E=E.parentNode}}l=l.return}B(function(){var K=f,te=at(r),ae=[];e:{var ee=sd.get(e);if(ee!==void 0){var me=el,ye=e;switch(e){case"keypress":if(oo(r)===0)break e;case"keydown":case"keyup":me=cg;break;case"focusin":ye="focus",me=rl;break;case"focusout":ye="blur",me=rl;break;case"beforeblur":case"afterblur":me=rl;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":me=Iu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":me=Xh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":me=pg;break;case rd:case ad:case id:me=eg;break;case od:me=mg;break;case"scroll":me=Kh;break;case"wheel":me=gg;break;case"copy":case"cut":case"paste":me=ng;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":me=Fu}var ve=(t&4)!==0,wt=!ve&&e==="scroll",q=ve?ee!==null?ee+"Capture":null:ee;ve=[];for(var D=K,W;D!==null;){W=D;var oe=W.stateNode;if(W.tag===5&&oe!==null&&(W=oe,q!==null&&(oe=Y(D,q),oe!=null&&ve.push(di(D,oe,W)))),wt)break;D=D.return}0<ve.length&&(ee=new me(ee,ye,null,r,te),ae.push({event:ee,listeners:ve}))}}if((t&7)===0){e:{if(ee=e==="mouseover"||e==="pointerover",me=e==="mouseout"||e==="pointerout",ee&&r!==jn&&(ye=r.relatedTarget||r.fromElement)&&(Kr(ye)||ye[sr]))break e;if((me||ee)&&(ee=te.window===te?te:(ee=te.ownerDocument)?ee.defaultView||ee.parentWindow:window,me?(ye=r.relatedTarget||r.toElement,me=K,ye=ye?Kr(ye):null,ye!==null&&(wt=Ke(ye),ye!==wt||ye.tag!==5&&ye.tag!==6)&&(ye=null)):(me=null,ye=K),me!==ye)){if(ve=Iu,oe="onMouseLeave",q="onMouseEnter",D="mouse",(e==="pointerout"||e==="pointerover")&&(ve=Fu,oe="onPointerLeave",q="onPointerEnter",D="pointer"),wt=me==null?ee:Ea(me),W=ye==null?ee:Ea(ye),ee=new ve(oe,D+"leave",me,r,te),ee.target=wt,ee.relatedTarget=W,oe=null,Kr(te)===K&&(ve=new ve(q,D+"enter",ye,r,te),ve.target=W,ve.relatedTarget=wt,oe=ve),wt=oe,me&&ye)t:{for(ve=me,q=ye,D=0,W=ve;W;W=ka(W))D++;for(W=0,oe=q;oe;oe=ka(oe))W++;for(;0<D-W;)ve=ka(ve),D--;for(;0<W-D;)q=ka(q),W--;for(;D--;){if(ve===q||q!==null&&ve===q.alternate)break t;ve=ka(ve),q=ka(q)}ve=null}else ve=null;me!==null&&pd(ae,ee,me,ve,!1),ye!==null&&wt!==null&&pd(ae,wt,ye,ve,!0)}}e:{if(ee=K?Ea(K):window,me=ee.nodeName&&ee.nodeName.toLowerCase(),me==="select"||me==="input"&&ee.type==="file")var ke=Sg;else if(Wu(ee))if(Qu)ke=Ng;else{ke=Cg;var Oe=kg}else(me=ee.nodeName)&&me.toLowerCase()==="input"&&(ee.type==="checkbox"||ee.type==="radio")&&(ke=Eg);if(ke&&(ke=ke(e,K))){Vu(ae,ke,r,te);break e}Oe&&Oe(e,ee,K),e==="focusout"&&(Oe=ee._wrapperState)&&Oe.controlled&&ee.type==="number"&&Jt(ee,"number",ee.value)}switch(Oe=K?Ea(K):window,e){case"focusin":(Wu(Oe)||Oe.contentEditable==="true")&&(ja=Oe,cl=K,li=null);break;case"focusout":li=cl=ja=null;break;case"mousedown":ul=!0;break;case"contextmenu":case"mouseup":case"dragend":ul=!1,td(ae,r,te);break;case"selectionchange":if(Rg)break;case"keydown":case"keyup":td(ae,r,te)}var Ae;if(il)e:{switch(e){case"compositionstart":var Ie="onCompositionStart";break e;case"compositionend":Ie="onCompositionEnd";break e;case"compositionupdate":Ie="onCompositionUpdate";break e}Ie=void 0}else ba?qu(e,r)&&(Ie="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(Ie="onCompositionStart");Ie&&($u&&r.locale!=="ko"&&(ba||Ie!=="onCompositionStart"?Ie==="onCompositionEnd"&&ba&&(Ae=Au()):(Cr=te,Zs="value"in Cr?Cr.value:Cr.textContent,ba=!0)),Oe=mo(K,Ie),0<Oe.length&&(Ie=new Du(Ie,e,null,r,te),ae.push({event:Ie,listeners:Oe}),Ae?Ie.data=Ae:(Ae=Hu(r),Ae!==null&&(Ie.data=Ae)))),(Ae=yg?vg(e,r):wg(e,r))&&(K=mo(K,"onBeforeInput"),0<K.length&&(te=new Du("onBeforeInput","beforeinput",null,r,te),ae.push({event:te,listeners:K}),te.data=Ae))}ud(ae,t)})}function di(e,t,r){return{instance:e,listener:t,currentTarget:r}}function mo(e,t){for(var r=t+"Capture",l=[];e!==null;){var u=e,f=u.stateNode;u.tag===5&&f!==null&&(u=f,f=Y(e,r),f!=null&&l.unshift(di(e,f,u)),f=Y(e,t),f!=null&&l.push(di(e,f,u))),e=e.return}return l}function ka(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function pd(e,t,r,l,u){for(var f=t._reactName,v=[];r!==null&&r!==l;){var E=r,L=E.alternate,K=E.stateNode;if(L!==null&&L===l)break;E.tag===5&&K!==null&&(E=K,u?(L=Y(r,f),L!=null&&v.unshift(di(r,L,E))):u||(L=Y(r,f),L!=null&&v.push(di(r,L,E)))),r=r.return}v.length!==0&&e.push({event:t,listeners:v})}var Og=/\r\n?/g,Ag=/\u0000|\uFFFD/g;function fd(e){return(typeof e=="string"?e:""+e).replace(Og,`
`).replace(Ag,"")}function ho(e,t,r){if(t=fd(t),fd(e)!==t&&r)throw Error(i(425))}function go(){}var gl=null,xl=null;function yl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var vl=typeof setTimeout=="function"?setTimeout:void 0,Mg=typeof clearTimeout=="function"?clearTimeout:void 0,md=typeof Promise=="function"?Promise:void 0,Ig=typeof queueMicrotask=="function"?queueMicrotask:typeof md<"u"?function(e){return md.resolve(null).then(e).catch(Dg)}:vl;function Dg(e){setTimeout(function(){throw e})}function wl(e,t){var r=t,l=0;do{var u=r.nextSibling;if(e.removeChild(r),u&&u.nodeType===8)if(r=u.data,r==="/$"){if(l===0){e.removeChild(u),ti(t);return}l--}else r!=="$"&&r!=="$?"&&r!=="$!"||l++;r=u}while(r);ti(t)}function Nr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function hd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var Ca=Math.random().toString(36).slice(2),Gn="__reactFiber$"+Ca,pi="__reactProps$"+Ca,sr="__reactContainer$"+Ca,bl="__reactEvents$"+Ca,Fg="__reactListeners$"+Ca,$g="__reactHandles$"+Ca;function Kr(e){var t=e[Gn];if(t)return t;for(var r=e.parentNode;r;){if(t=r[sr]||r[Gn]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=hd(e);e!==null;){if(r=e[Gn])return r;e=hd(e)}return t}e=r,r=e.parentNode}return null}function fi(e){return e=e[Gn]||e[sr],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ea(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(i(33))}function xo(e){return e[pi]||null}var jl=[],Na=-1;function Tr(e){return{current:e}}function ct(e){0>Na||(e.current=jl[Na],jl[Na]=null,Na--)}function ot(e,t){Na++,jl[Na]=e.current,e.current=t}var _r={},$t=Tr(_r),rn=Tr(!1),Gr=_r;function Ta(e,t){var r=e.type.contextTypes;if(!r)return _r;var l=e.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===t)return l.__reactInternalMemoizedMaskedChildContext;var u={},f;for(f in r)u[f]=t[f];return l&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=u),u}function an(e){return e=e.childContextTypes,e!=null}function yo(){ct(rn),ct($t)}function gd(e,t,r){if($t.current!==_r)throw Error(i(168));ot($t,t),ot(rn,r)}function xd(e,t,r){var l=e.stateNode;if(t=t.childContextTypes,typeof l.getChildContext!="function")return r;l=l.getChildContext();for(var u in l)if(!(u in t))throw Error(i(108,ie(e)||"Unknown",u));return A({},r,l)}function vo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_r,Gr=$t.current,ot($t,e),ot(rn,rn.current),!0}function yd(e,t,r){var l=e.stateNode;if(!l)throw Error(i(169));r?(e=xd(e,t,Gr),l.__reactInternalMemoizedMergedChildContext=e,ct(rn),ct($t),ot($t,e)):ct(rn),ot(rn,r)}var lr=null,wo=!1,Sl=!1;function vd(e){lr===null?lr=[e]:lr.push(e)}function Bg(e){wo=!0,vd(e)}function Rr(){if(!Sl&&lr!==null){Sl=!0;var e=0,t=rt;try{var r=lr;for(rt=1;e<r.length;e++){var l=r[e];do l=l(!0);while(l!==null)}lr=null,wo=!1}catch(u){throw lr!==null&&(lr=lr.slice(e+1)),Kn(On,Rr),u}finally{rt=t,Sl=!1}}return null}var _a=[],Ra=0,bo=null,jo=0,Sn=[],kn=0,Xr=null,cr=1,ur="";function Jr(e,t){_a[Ra++]=jo,_a[Ra++]=bo,bo=e,jo=t}function wd(e,t,r){Sn[kn++]=cr,Sn[kn++]=ur,Sn[kn++]=Xr,Xr=e;var l=cr;e=ur;var u=32-Pt(l)-1;l&=~(1<<u),r+=1;var f=32-Pt(t)+u;if(30<f){var v=u-u%5;f=(l&(1<<v)-1).toString(32),l>>=v,u-=v,cr=1<<32-Pt(t)+u|r<<u|l,ur=f+e}else cr=1<<f|r<<u|l,ur=e}function kl(e){e.return!==null&&(Jr(e,1),wd(e,1,0))}function Cl(e){for(;e===bo;)bo=_a[--Ra],_a[Ra]=null,jo=_a[--Ra],_a[Ra]=null;for(;e===Xr;)Xr=Sn[--kn],Sn[kn]=null,ur=Sn[--kn],Sn[kn]=null,cr=Sn[--kn],Sn[kn]=null}var gn=null,xn=null,ut=!1,In=null;function bd(e,t){var r=Tn(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function jd(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,gn=e,xn=Nr(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,gn=e,xn=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=Xr!==null?{id:cr,overflow:ur}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=Tn(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,gn=e,xn=null,!0):!1;default:return!1}}function El(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Nl(e){if(ut){var t=xn;if(t){var r=t;if(!jd(e,t)){if(El(e))throw Error(i(418));t=Nr(r.nextSibling);var l=gn;t&&jd(e,t)?bd(l,r):(e.flags=e.flags&-4097|2,ut=!1,gn=e)}}else{if(El(e))throw Error(i(418));e.flags=e.flags&-4097|2,ut=!1,gn=e}}}function Sd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;gn=e}function So(e){if(e!==gn)return!1;if(!ut)return Sd(e),ut=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!yl(e.type,e.memoizedProps)),t&&(t=xn)){if(El(e))throw kd(),Error(i(418));for(;t;)bd(e,t),t=Nr(t.nextSibling)}if(Sd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(i(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){xn=Nr(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}xn=null}}else xn=gn?Nr(e.stateNode.nextSibling):null;return!0}function kd(){for(var e=xn;e;)e=Nr(e.nextSibling)}function za(){xn=gn=null,ut=!1}function Tl(e){In===null?In=[e]:In.push(e)}var Ug=Q.ReactCurrentBatchConfig;function mi(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(i(309));var l=r.stateNode}if(!l)throw Error(i(147,e));var u=l,f=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===f?t.ref:(t=function(v){var E=u.refs;v===null?delete E[f]:E[f]=v},t._stringRef=f,t)}if(typeof e!="string")throw Error(i(284));if(!r._owner)throw Error(i(290,e))}return e}function ko(e,t){throw e=Object.prototype.toString.call(t),Error(i(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Cd(e){var t=e._init;return t(e._payload)}function Ed(e){function t(q,D){if(e){var W=q.deletions;W===null?(q.deletions=[D],q.flags|=16):W.push(D)}}function r(q,D){if(!e)return null;for(;D!==null;)t(q,D),D=D.sibling;return null}function l(q,D){for(q=new Map;D!==null;)D.key!==null?q.set(D.key,D):q.set(D.index,D),D=D.sibling;return q}function u(q,D){return q=Dr(q,D),q.index=0,q.sibling=null,q}function f(q,D,W){return q.index=W,e?(W=q.alternate,W!==null?(W=W.index,W<D?(q.flags|=2,D):W):(q.flags|=2,D)):(q.flags|=1048576,D)}function v(q){return e&&q.alternate===null&&(q.flags|=2),q}function E(q,D,W,oe){return D===null||D.tag!==6?(D=vc(W,q.mode,oe),D.return=q,D):(D=u(D,W),D.return=q,D)}function L(q,D,W,oe){var ke=W.type;return ke===J?te(q,D,W.props.children,oe,W.key):D!==null&&(D.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===we&&Cd(ke)===D.type)?(oe=u(D,W.props),oe.ref=mi(q,D,W),oe.return=q,oe):(oe=Yo(W.type,W.key,W.props,null,q.mode,oe),oe.ref=mi(q,D,W),oe.return=q,oe)}function K(q,D,W,oe){return D===null||D.tag!==4||D.stateNode.containerInfo!==W.containerInfo||D.stateNode.implementation!==W.implementation?(D=wc(W,q.mode,oe),D.return=q,D):(D=u(D,W.children||[]),D.return=q,D)}function te(q,D,W,oe,ke){return D===null||D.tag!==7?(D=oa(W,q.mode,oe,ke),D.return=q,D):(D=u(D,W),D.return=q,D)}function ae(q,D,W){if(typeof D=="string"&&D!==""||typeof D=="number")return D=vc(""+D,q.mode,W),D.return=q,D;if(typeof D=="object"&&D!==null){switch(D.$$typeof){case M:return W=Yo(D.type,D.key,D.props,null,q.mode,W),W.ref=mi(q,null,D),W.return=q,W;case R:return D=wc(D,q.mode,W),D.return=q,D;case we:var oe=D._init;return ae(q,oe(D._payload),W)}if(Ze(D)||U(D))return D=oa(D,q.mode,W,null),D.return=q,D;ko(q,D)}return null}function ee(q,D,W,oe){var ke=D!==null?D.key:null;if(typeof W=="string"&&W!==""||typeof W=="number")return ke!==null?null:E(q,D,""+W,oe);if(typeof W=="object"&&W!==null){switch(W.$$typeof){case M:return W.key===ke?L(q,D,W,oe):null;case R:return W.key===ke?K(q,D,W,oe):null;case we:return ke=W._init,ee(q,D,ke(W._payload),oe)}if(Ze(W)||U(W))return ke!==null?null:te(q,D,W,oe,null);ko(q,W)}return null}function me(q,D,W,oe,ke){if(typeof oe=="string"&&oe!==""||typeof oe=="number")return q=q.get(W)||null,E(D,q,""+oe,ke);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case M:return q=q.get(oe.key===null?W:oe.key)||null,L(D,q,oe,ke);case R:return q=q.get(oe.key===null?W:oe.key)||null,K(D,q,oe,ke);case we:var Oe=oe._init;return me(q,D,W,Oe(oe._payload),ke)}if(Ze(oe)||U(oe))return q=q.get(W)||null,te(D,q,oe,ke,null);ko(D,oe)}return null}function ye(q,D,W,oe){for(var ke=null,Oe=null,Ae=D,Ie=D=0,At=null;Ae!==null&&Ie<W.length;Ie++){Ae.index>Ie?(At=Ae,Ae=null):At=Ae.sibling;var et=ee(q,Ae,W[Ie],oe);if(et===null){Ae===null&&(Ae=At);break}e&&Ae&&et.alternate===null&&t(q,Ae),D=f(et,D,Ie),Oe===null?ke=et:Oe.sibling=et,Oe=et,Ae=At}if(Ie===W.length)return r(q,Ae),ut&&Jr(q,Ie),ke;if(Ae===null){for(;Ie<W.length;Ie++)Ae=ae(q,W[Ie],oe),Ae!==null&&(D=f(Ae,D,Ie),Oe===null?ke=Ae:Oe.sibling=Ae,Oe=Ae);return ut&&Jr(q,Ie),ke}for(Ae=l(q,Ae);Ie<W.length;Ie++)At=me(Ae,q,Ie,W[Ie],oe),At!==null&&(e&&At.alternate!==null&&Ae.delete(At.key===null?Ie:At.key),D=f(At,D,Ie),Oe===null?ke=At:Oe.sibling=At,Oe=At);return e&&Ae.forEach(function(Fr){return t(q,Fr)}),ut&&Jr(q,Ie),ke}function ve(q,D,W,oe){var ke=U(W);if(typeof ke!="function")throw Error(i(150));if(W=ke.call(W),W==null)throw Error(i(151));for(var Oe=ke=null,Ae=D,Ie=D=0,At=null,et=W.next();Ae!==null&&!et.done;Ie++,et=W.next()){Ae.index>Ie?(At=Ae,Ae=null):At=Ae.sibling;var Fr=ee(q,Ae,et.value,oe);if(Fr===null){Ae===null&&(Ae=At);break}e&&Ae&&Fr.alternate===null&&t(q,Ae),D=f(Fr,D,Ie),Oe===null?ke=Fr:Oe.sibling=Fr,Oe=Fr,Ae=At}if(et.done)return r(q,Ae),ut&&Jr(q,Ie),ke;if(Ae===null){for(;!et.done;Ie++,et=W.next())et=ae(q,et.value,oe),et!==null&&(D=f(et,D,Ie),Oe===null?ke=et:Oe.sibling=et,Oe=et);return ut&&Jr(q,Ie),ke}for(Ae=l(q,Ae);!et.done;Ie++,et=W.next())et=me(Ae,q,Ie,et.value,oe),et!==null&&(e&&et.alternate!==null&&Ae.delete(et.key===null?Ie:et.key),D=f(et,D,Ie),Oe===null?ke=et:Oe.sibling=et,Oe=et);return e&&Ae.forEach(function(bx){return t(q,bx)}),ut&&Jr(q,Ie),ke}function wt(q,D,W,oe){if(typeof W=="object"&&W!==null&&W.type===J&&W.key===null&&(W=W.props.children),typeof W=="object"&&W!==null){switch(W.$$typeof){case M:e:{for(var ke=W.key,Oe=D;Oe!==null;){if(Oe.key===ke){if(ke=W.type,ke===J){if(Oe.tag===7){r(q,Oe.sibling),D=u(Oe,W.props.children),D.return=q,q=D;break e}}else if(Oe.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===we&&Cd(ke)===Oe.type){r(q,Oe.sibling),D=u(Oe,W.props),D.ref=mi(q,Oe,W),D.return=q,q=D;break e}r(q,Oe);break}else t(q,Oe);Oe=Oe.sibling}W.type===J?(D=oa(W.props.children,q.mode,oe,W.key),D.return=q,q=D):(oe=Yo(W.type,W.key,W.props,null,q.mode,oe),oe.ref=mi(q,D,W),oe.return=q,q=oe)}return v(q);case R:e:{for(Oe=W.key;D!==null;){if(D.key===Oe)if(D.tag===4&&D.stateNode.containerInfo===W.containerInfo&&D.stateNode.implementation===W.implementation){r(q,D.sibling),D=u(D,W.children||[]),D.return=q,q=D;break e}else{r(q,D);break}else t(q,D);D=D.sibling}D=wc(W,q.mode,oe),D.return=q,q=D}return v(q);case we:return Oe=W._init,wt(q,D,Oe(W._payload),oe)}if(Ze(W))return ye(q,D,W,oe);if(U(W))return ve(q,D,W,oe);ko(q,W)}return typeof W=="string"&&W!==""||typeof W=="number"?(W=""+W,D!==null&&D.tag===6?(r(q,D.sibling),D=u(D,W),D.return=q,q=D):(r(q,D),D=vc(W,q.mode,oe),D.return=q,q=D),v(q)):r(q,D)}return wt}var Pa=Ed(!0),Nd=Ed(!1),Co=Tr(null),Eo=null,La=null,_l=null;function Rl(){_l=La=Eo=null}function zl(e){var t=Co.current;ct(Co),e._currentValue=t}function Pl(e,t,r){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===r)break;e=e.return}}function Oa(e,t){Eo=e,_l=La=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(on=!0),e.firstContext=null)}function Cn(e){var t=e._currentValue;if(_l!==e)if(e={context:e,memoizedValue:t,next:null},La===null){if(Eo===null)throw Error(i(308));La=e,Eo.dependencies={lanes:0,firstContext:e}}else La=La.next=e;return t}var Zr=null;function Ll(e){Zr===null?Zr=[e]:Zr.push(e)}function Td(e,t,r,l){var u=t.interleaved;return u===null?(r.next=r,Ll(t)):(r.next=u.next,u.next=r),t.interleaved=r,dr(e,l)}function dr(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var zr=!1;function Ol(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _d(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function pr(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Pr(e,t,r){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Xe&2)!==0){var u=l.pending;return u===null?t.next=t:(t.next=u.next,u.next=t),l.pending=t,dr(e,r)}return u=l.interleaved,u===null?(t.next=t,Ll(l)):(t.next=u.next,u.next=t),l.interleaved=t,dr(e,r)}function No(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var l=t.lanes;l&=e.pendingLanes,r|=l,t.lanes=r,Ys(e,r)}}function Rd(e,t){var r=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var u=null,f=null;if(r=r.firstBaseUpdate,r!==null){do{var v={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};f===null?u=f=v:f=f.next=v,r=r.next}while(r!==null);f===null?u=f=t:f=f.next=t}else u=f=t;r={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:l.shared,effects:l.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function To(e,t,r,l){var u=e.updateQueue;zr=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var L=E,K=L.next;L.next=null,v===null?f=K:v.next=K,v=L;var te=e.alternate;te!==null&&(te=te.updateQueue,E=te.lastBaseUpdate,E!==v&&(E===null?te.firstBaseUpdate=K:E.next=K,te.lastBaseUpdate=L))}if(f!==null){var ae=u.baseState;v=0,te=K=L=null,E=f;do{var ee=E.lane,me=E.eventTime;if((l&ee)===ee){te!==null&&(te=te.next={eventTime:me,lane:0,tag:E.tag,payload:E.payload,callback:E.callback,next:null});e:{var ye=e,ve=E;switch(ee=t,me=r,ve.tag){case 1:if(ye=ve.payload,typeof ye=="function"){ae=ye.call(me,ae,ee);break e}ae=ye;break e;case 3:ye.flags=ye.flags&-65537|128;case 0:if(ye=ve.payload,ee=typeof ye=="function"?ye.call(me,ae,ee):ye,ee==null)break e;ae=A({},ae,ee);break e;case 2:zr=!0}}E.callback!==null&&E.lane!==0&&(e.flags|=64,ee=u.effects,ee===null?u.effects=[E]:ee.push(E))}else me={eventTime:me,lane:ee,tag:E.tag,payload:E.payload,callback:E.callback,next:null},te===null?(K=te=me,L=ae):te=te.next=me,v|=ee;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;ee=E,E=ee.next,ee.next=null,u.lastBaseUpdate=ee,u.shared.pending=null}}while(!0);if(te===null&&(L=ae),u.baseState=L,u.firstBaseUpdate=K,u.lastBaseUpdate=te,t=u.shared.interleaved,t!==null){u=t;do v|=u.lane,u=u.next;while(u!==t)}else f===null&&(u.shared.lanes=0);na|=v,e.lanes=v,e.memoizedState=ae}}function zd(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var l=e[t],u=l.callback;if(u!==null){if(l.callback=null,l=r,typeof u!="function")throw Error(i(191,u));u.call(l)}}}var hi={},Xn=Tr(hi),gi=Tr(hi),xi=Tr(hi);function ea(e){if(e===hi)throw Error(i(174));return e}function Al(e,t){switch(ot(xi,t),ot(gi,e),ot(Xn,hi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:St(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=St(t,e)}ct(Xn),ot(Xn,t)}function Aa(){ct(Xn),ct(gi),ct(xi)}function Pd(e){ea(xi.current);var t=ea(Xn.current),r=St(t,e.type);t!==r&&(ot(gi,e),ot(Xn,r))}function Ml(e){gi.current===e&&(ct(Xn),ct(gi))}var pt=Tr(0);function _o(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Il=[];function Dl(){for(var e=0;e<Il.length;e++)Il[e]._workInProgressVersionPrimary=null;Il.length=0}var Ro=Q.ReactCurrentDispatcher,Fl=Q.ReactCurrentBatchConfig,ta=0,ft=null,Tt=null,Lt=null,zo=!1,yi=!1,vi=0,qg=0;function Bt(){throw Error(i(321))}function $l(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!Mn(e[r],t[r]))return!1;return!0}function Bl(e,t,r,l,u,f){if(ta=f,ft=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ro.current=e===null||e.memoizedState===null?Qg:Yg,e=r(l,u),yi){f=0;do{if(yi=!1,vi=0,25<=f)throw Error(i(301));f+=1,Lt=Tt=null,t.updateQueue=null,Ro.current=Kg,e=r(l,u)}while(yi)}if(Ro.current=Oo,t=Tt!==null&&Tt.next!==null,ta=0,Lt=Tt=ft=null,zo=!1,t)throw Error(i(300));return e}function Ul(){var e=vi!==0;return vi=0,e}function Jn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Lt===null?ft.memoizedState=Lt=e:Lt=Lt.next=e,Lt}function En(){if(Tt===null){var e=ft.alternate;e=e!==null?e.memoizedState:null}else e=Tt.next;var t=Lt===null?ft.memoizedState:Lt.next;if(t!==null)Lt=t,Tt=e;else{if(e===null)throw Error(i(310));Tt=e,e={memoizedState:Tt.memoizedState,baseState:Tt.baseState,baseQueue:Tt.baseQueue,queue:Tt.queue,next:null},Lt===null?ft.memoizedState=Lt=e:Lt=Lt.next=e}return Lt}function wi(e,t){return typeof t=="function"?t(e):t}function ql(e){var t=En(),r=t.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=e;var l=Tt,u=l.baseQueue,f=r.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}l.baseQueue=u=f,r.pending=null}if(u!==null){f=u.next,l=l.baseState;var E=v=null,L=null,K=f;do{var te=K.lane;if((ta&te)===te)L!==null&&(L=L.next={lane:0,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),l=K.hasEagerState?K.eagerState:e(l,K.action);else{var ae={lane:te,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null};L===null?(E=L=ae,v=l):L=L.next=ae,ft.lanes|=te,na|=te}K=K.next}while(K!==null&&K!==f);L===null?v=l:L.next=E,Mn(l,t.memoizedState)||(on=!0),t.memoizedState=l,t.baseState=v,t.baseQueue=L,r.lastRenderedState=l}if(e=r.interleaved,e!==null){u=e;do f=u.lane,ft.lanes|=f,na|=f,u=u.next;while(u!==e)}else u===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function Hl(e){var t=En(),r=t.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=e;var l=r.dispatch,u=r.pending,f=t.memoizedState;if(u!==null){r.pending=null;var v=u=u.next;do f=e(f,v.action),v=v.next;while(v!==u);Mn(f,t.memoizedState)||(on=!0),t.memoizedState=f,t.baseQueue===null&&(t.baseState=f),r.lastRenderedState=f}return[f,l]}function Ld(){}function Od(e,t){var r=ft,l=En(),u=t(),f=!Mn(l.memoizedState,u);if(f&&(l.memoizedState=u,on=!0),l=l.queue,Wl(Id.bind(null,r,l,e),[e]),l.getSnapshot!==t||f||Lt!==null&&Lt.memoizedState.tag&1){if(r.flags|=2048,bi(9,Md.bind(null,r,l,u,t),void 0,null),Ot===null)throw Error(i(349));(ta&30)!==0||Ad(r,t,u)}return u}function Ad(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=ft.updateQueue,t===null?(t={lastEffect:null,stores:null},ft.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function Md(e,t,r,l){t.value=r,t.getSnapshot=l,Dd(t)&&Fd(e)}function Id(e,t,r){return r(function(){Dd(t)&&Fd(e)})}function Dd(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!Mn(e,r)}catch{return!0}}function Fd(e){var t=dr(e,1);t!==null&&Bn(t,e,1,-1)}function $d(e){var t=Jn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wi,lastRenderedState:e},t.queue=e,e=e.dispatch=Vg.bind(null,ft,e),[t.memoizedState,e]}function bi(e,t,r,l){return e={tag:e,create:t,destroy:r,deps:l,next:null},t=ft.updateQueue,t===null?(t={lastEffect:null,stores:null},ft.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(l=r.next,r.next=e,e.next=l,t.lastEffect=e)),e}function Bd(){return En().memoizedState}function Po(e,t,r,l){var u=Jn();ft.flags|=e,u.memoizedState=bi(1|t,r,void 0,l===void 0?null:l)}function Lo(e,t,r,l){var u=En();l=l===void 0?null:l;var f=void 0;if(Tt!==null){var v=Tt.memoizedState;if(f=v.destroy,l!==null&&$l(l,v.deps)){u.memoizedState=bi(t,r,f,l);return}}ft.flags|=e,u.memoizedState=bi(1|t,r,f,l)}function Ud(e,t){return Po(8390656,8,e,t)}function Wl(e,t){return Lo(2048,8,e,t)}function qd(e,t){return Lo(4,2,e,t)}function Hd(e,t){return Lo(4,4,e,t)}function Wd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Vd(e,t,r){return r=r!=null?r.concat([e]):null,Lo(4,4,Wd.bind(null,t,e),r)}function Vl(){}function Qd(e,t){var r=En();t=t===void 0?null:t;var l=r.memoizedState;return l!==null&&t!==null&&$l(t,l[1])?l[0]:(r.memoizedState=[e,t],e)}function Yd(e,t){var r=En();t=t===void 0?null:t;var l=r.memoizedState;return l!==null&&t!==null&&$l(t,l[1])?l[0]:(e=e(),r.memoizedState=[e,t],e)}function Kd(e,t,r){return(ta&21)===0?(e.baseState&&(e.baseState=!1,on=!0),e.memoizedState=r):(Mn(r,t)||(r=Cu(),ft.lanes|=r,na|=r,e.baseState=!0),t)}function Hg(e,t){var r=rt;rt=r!==0&&4>r?r:4,e(!0);var l=Fl.transition;Fl.transition={};try{e(!1),t()}finally{rt=r,Fl.transition=l}}function Gd(){return En().memoizedState}function Wg(e,t,r){var l=Mr(e);if(r={lane:l,action:r,hasEagerState:!1,eagerState:null,next:null},Xd(e))Jd(t,r);else if(r=Td(e,t,r,l),r!==null){var u=Kt();Bn(r,e,l,u),Zd(r,t,l)}}function Vg(e,t,r){var l=Mr(e),u={lane:l,action:r,hasEagerState:!1,eagerState:null,next:null};if(Xd(e))Jd(t,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=t.lastRenderedReducer,f!==null))try{var v=t.lastRenderedState,E=f(v,r);if(u.hasEagerState=!0,u.eagerState=E,Mn(E,v)){var L=t.interleaved;L===null?(u.next=u,Ll(t)):(u.next=L.next,L.next=u),t.interleaved=u;return}}catch{}finally{}r=Td(e,t,u,l),r!==null&&(u=Kt(),Bn(r,e,l,u),Zd(r,t,l))}}function Xd(e){var t=e.alternate;return e===ft||t!==null&&t===ft}function Jd(e,t){yi=zo=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Zd(e,t,r){if((r&4194240)!==0){var l=t.lanes;l&=e.pendingLanes,r|=l,t.lanes=r,Ys(e,r)}}var Oo={readContext:Cn,useCallback:Bt,useContext:Bt,useEffect:Bt,useImperativeHandle:Bt,useInsertionEffect:Bt,useLayoutEffect:Bt,useMemo:Bt,useReducer:Bt,useRef:Bt,useState:Bt,useDebugValue:Bt,useDeferredValue:Bt,useTransition:Bt,useMutableSource:Bt,useSyncExternalStore:Bt,useId:Bt,unstable_isNewReconciler:!1},Qg={readContext:Cn,useCallback:function(e,t){return Jn().memoizedState=[e,t===void 0?null:t],e},useContext:Cn,useEffect:Ud,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,Po(4194308,4,Wd.bind(null,t,e),r)},useLayoutEffect:function(e,t){return Po(4194308,4,e,t)},useInsertionEffect:function(e,t){return Po(4,2,e,t)},useMemo:function(e,t){var r=Jn();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var l=Jn();return t=r!==void 0?r(t):t,l.memoizedState=l.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},l.queue=e,e=e.dispatch=Wg.bind(null,ft,e),[l.memoizedState,e]},useRef:function(e){var t=Jn();return e={current:e},t.memoizedState=e},useState:$d,useDebugValue:Vl,useDeferredValue:function(e){return Jn().memoizedState=e},useTransition:function(){var e=$d(!1),t=e[0];return e=Hg.bind(null,e[1]),Jn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var l=ft,u=Jn();if(ut){if(r===void 0)throw Error(i(407));r=r()}else{if(r=t(),Ot===null)throw Error(i(349));(ta&30)!==0||Ad(l,t,r)}u.memoizedState=r;var f={value:r,getSnapshot:t};return u.queue=f,Ud(Id.bind(null,l,f,e),[e]),l.flags|=2048,bi(9,Md.bind(null,l,f,r,t),void 0,null),r},useId:function(){var e=Jn(),t=Ot.identifierPrefix;if(ut){var r=ur,l=cr;r=(l&~(1<<32-Pt(l)-1)).toString(32)+r,t=":"+t+"R"+r,r=vi++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=qg++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Yg={readContext:Cn,useCallback:Qd,useContext:Cn,useEffect:Wl,useImperativeHandle:Vd,useInsertionEffect:qd,useLayoutEffect:Hd,useMemo:Yd,useReducer:ql,useRef:Bd,useState:function(){return ql(wi)},useDebugValue:Vl,useDeferredValue:function(e){var t=En();return Kd(t,Tt.memoizedState,e)},useTransition:function(){var e=ql(wi)[0],t=En().memoizedState;return[e,t]},useMutableSource:Ld,useSyncExternalStore:Od,useId:Gd,unstable_isNewReconciler:!1},Kg={readContext:Cn,useCallback:Qd,useContext:Cn,useEffect:Wl,useImperativeHandle:Vd,useInsertionEffect:qd,useLayoutEffect:Hd,useMemo:Yd,useReducer:Hl,useRef:Bd,useState:function(){return Hl(wi)},useDebugValue:Vl,useDeferredValue:function(e){var t=En();return Tt===null?t.memoizedState=e:Kd(t,Tt.memoizedState,e)},useTransition:function(){var e=Hl(wi)[0],t=En().memoizedState;return[e,t]},useMutableSource:Ld,useSyncExternalStore:Od,useId:Gd,unstable_isNewReconciler:!1};function Dn(e,t){if(e&&e.defaultProps){t=A({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function Ql(e,t,r,l){t=e.memoizedState,r=r(l,t),r=r==null?t:A({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ao={isMounted:function(e){return(e=e._reactInternals)?Ke(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var l=Kt(),u=Mr(e),f=pr(l,u);f.payload=t,r!=null&&(f.callback=r),t=Pr(e,f,u),t!==null&&(Bn(t,e,u,l),No(t,e,u))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var l=Kt(),u=Mr(e),f=pr(l,u);f.tag=1,f.payload=t,r!=null&&(f.callback=r),t=Pr(e,f,u),t!==null&&(Bn(t,e,u,l),No(t,e,u))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=Kt(),l=Mr(e),u=pr(r,l);u.tag=2,t!=null&&(u.callback=t),t=Pr(e,u,l),t!==null&&(Bn(t,e,l,r),No(t,e,l))}};function ep(e,t,r,l,u,f,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,f,v):t.prototype&&t.prototype.isPureReactComponent?!si(r,l)||!si(u,f):!0}function tp(e,t,r){var l=!1,u=_r,f=t.contextType;return typeof f=="object"&&f!==null?f=Cn(f):(u=an(t)?Gr:$t.current,l=t.contextTypes,f=(l=l!=null)?Ta(e,u):_r),t=new t(r,f),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ao,e.stateNode=t,t._reactInternals=e,l&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=u,e.__reactInternalMemoizedMaskedChildContext=f),t}function np(e,t,r,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,l),t.state!==e&&Ao.enqueueReplaceState(t,t.state,null)}function Yl(e,t,r,l){var u=e.stateNode;u.props=r,u.state=e.memoizedState,u.refs={},Ol(e);var f=t.contextType;typeof f=="object"&&f!==null?u.context=Cn(f):(f=an(t)?Gr:$t.current,u.context=Ta(e,f)),u.state=e.memoizedState,f=t.getDerivedStateFromProps,typeof f=="function"&&(Ql(e,t,f,r),u.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(t=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),t!==u.state&&Ao.enqueueReplaceState(u,u.state,null),To(e,r,u,l),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308)}function Ma(e,t){try{var r="",l=t;do r+=H(l),l=l.return;while(l);var u=r}catch(f){u=`
Error generating stack: `+f.message+`
`+f.stack}return{value:e,source:t,stack:u,digest:null}}function Kl(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function Gl(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var Gg=typeof WeakMap=="function"?WeakMap:Map;function rp(e,t,r){r=pr(-1,r),r.tag=3,r.payload={element:null};var l=t.value;return r.callback=function(){Uo||(Uo=!0,dc=l),Gl(e,t)},r}function ap(e,t,r){r=pr(-1,r),r.tag=3;var l=e.type.getDerivedStateFromError;if(typeof l=="function"){var u=t.value;r.payload=function(){return l(u)},r.callback=function(){Gl(e,t)}}var f=e.stateNode;return f!==null&&typeof f.componentDidCatch=="function"&&(r.callback=function(){Gl(e,t),typeof l!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var v=t.stack;this.componentDidCatch(t.value,{componentStack:v!==null?v:""})}),r}function ip(e,t,r){var l=e.pingCache;if(l===null){l=e.pingCache=new Gg;var u=new Set;l.set(t,u)}else u=l.get(t),u===void 0&&(u=new Set,l.set(t,u));u.has(r)||(u.add(r),e=ux.bind(null,e,t,r),t.then(e,e))}function op(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function sp(e,t,r,l,u){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=pr(-1,1),t.tag=2,Pr(r,t,1))),r.lanes|=1),e):(e.flags|=65536,e.lanes=u,e)}var Xg=Q.ReactCurrentOwner,on=!1;function Yt(e,t,r,l){t.child=e===null?Nd(t,null,r,l):Pa(t,e.child,r,l)}function lp(e,t,r,l,u){r=r.render;var f=t.ref;return Oa(t,u),l=Bl(e,t,r,l,f,u),r=Ul(),e!==null&&!on?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~u,fr(e,t,u)):(ut&&r&&kl(t),t.flags|=1,Yt(e,t,l,u),t.child)}function cp(e,t,r,l,u){if(e===null){var f=r.type;return typeof f=="function"&&!yc(f)&&f.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=f,up(e,t,f,l,u)):(e=Yo(r.type,null,l,t,t.mode,u),e.ref=t.ref,e.return=t,t.child=e)}if(f=e.child,(e.lanes&u)===0){var v=f.memoizedProps;if(r=r.compare,r=r!==null?r:si,r(v,l)&&e.ref===t.ref)return fr(e,t,u)}return t.flags|=1,e=Dr(f,l),e.ref=t.ref,e.return=t,t.child=e}function up(e,t,r,l,u){if(e!==null){var f=e.memoizedProps;if(si(f,l)&&e.ref===t.ref)if(on=!1,t.pendingProps=l=f,(e.lanes&u)!==0)(e.flags&131072)!==0&&(on=!0);else return t.lanes=e.lanes,fr(e,t,u)}return Xl(e,t,r,l,u)}function dp(e,t,r){var l=t.pendingProps,u=l.children,f=e!==null?e.memoizedState:null;if(l.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ot(Da,yn),yn|=r;else{if((r&1073741824)===0)return e=f!==null?f.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ot(Da,yn),yn|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=f!==null?f.baseLanes:r,ot(Da,yn),yn|=l}else f!==null?(l=f.baseLanes|r,t.memoizedState=null):l=r,ot(Da,yn),yn|=l;return Yt(e,t,u,r),t.child}function pp(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function Xl(e,t,r,l,u){var f=an(r)?Gr:$t.current;return f=Ta(t,f),Oa(t,u),r=Bl(e,t,r,l,f,u),l=Ul(),e!==null&&!on?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~u,fr(e,t,u)):(ut&&l&&kl(t),t.flags|=1,Yt(e,t,r,u),t.child)}function fp(e,t,r,l,u){if(an(r)){var f=!0;vo(t)}else f=!1;if(Oa(t,u),t.stateNode===null)Io(e,t),tp(t,r,l),Yl(t,r,l,u),l=!0;else if(e===null){var v=t.stateNode,E=t.memoizedProps;v.props=E;var L=v.context,K=r.contextType;typeof K=="object"&&K!==null?K=Cn(K):(K=an(r)?Gr:$t.current,K=Ta(t,K));var te=r.getDerivedStateFromProps,ae=typeof te=="function"||typeof v.getSnapshotBeforeUpdate=="function";ae||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(E!==l||L!==K)&&np(t,v,l,K),zr=!1;var ee=t.memoizedState;v.state=ee,To(t,l,v,u),L=t.memoizedState,E!==l||ee!==L||rn.current||zr?(typeof te=="function"&&(Ql(t,r,te,l),L=t.memoizedState),(E=zr||ep(t,r,E,l,ee,L,K))?(ae||typeof v.UNSAFE_componentWillMount!="function"&&typeof v.componentWillMount!="function"||(typeof v.componentWillMount=="function"&&v.componentWillMount(),typeof v.UNSAFE_componentWillMount=="function"&&v.UNSAFE_componentWillMount()),typeof v.componentDidMount=="function"&&(t.flags|=4194308)):(typeof v.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=L),v.props=l,v.state=L,v.context=K,l=E):(typeof v.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{v=t.stateNode,_d(e,t),E=t.memoizedProps,K=t.type===t.elementType?E:Dn(t.type,E),v.props=K,ae=t.pendingProps,ee=v.context,L=r.contextType,typeof L=="object"&&L!==null?L=Cn(L):(L=an(r)?Gr:$t.current,L=Ta(t,L));var me=r.getDerivedStateFromProps;(te=typeof me=="function"||typeof v.getSnapshotBeforeUpdate=="function")||typeof v.UNSAFE_componentWillReceiveProps!="function"&&typeof v.componentWillReceiveProps!="function"||(E!==ae||ee!==L)&&np(t,v,l,L),zr=!1,ee=t.memoizedState,v.state=ee,To(t,l,v,u);var ye=t.memoizedState;E!==ae||ee!==ye||rn.current||zr?(typeof me=="function"&&(Ql(t,r,me,l),ye=t.memoizedState),(K=zr||ep(t,r,K,l,ee,ye,L)||!1)?(te||typeof v.UNSAFE_componentWillUpdate!="function"&&typeof v.componentWillUpdate!="function"||(typeof v.componentWillUpdate=="function"&&v.componentWillUpdate(l,ye,L),typeof v.UNSAFE_componentWillUpdate=="function"&&v.UNSAFE_componentWillUpdate(l,ye,L)),typeof v.componentDidUpdate=="function"&&(t.flags|=4),typeof v.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof v.componentDidUpdate!="function"||E===e.memoizedProps&&ee===e.memoizedState||(t.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||E===e.memoizedProps&&ee===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=ye),v.props=l,v.state=ye,v.context=L,l=K):(typeof v.componentDidUpdate!="function"||E===e.memoizedProps&&ee===e.memoizedState||(t.flags|=4),typeof v.getSnapshotBeforeUpdate!="function"||E===e.memoizedProps&&ee===e.memoizedState||(t.flags|=1024),l=!1)}return Jl(e,t,r,l,f,u)}function Jl(e,t,r,l,u,f){pp(e,t);var v=(t.flags&128)!==0;if(!l&&!v)return u&&yd(t,r,!1),fr(e,t,f);l=t.stateNode,Xg.current=t;var E=v&&typeof r.getDerivedStateFromError!="function"?null:l.render();return t.flags|=1,e!==null&&v?(t.child=Pa(t,e.child,null,f),t.child=Pa(t,null,E,f)):Yt(e,t,E,f),t.memoizedState=l.state,u&&yd(t,r,!0),t.child}function mp(e){var t=e.stateNode;t.pendingContext?gd(e,t.pendingContext,t.pendingContext!==t.context):t.context&&gd(e,t.context,!1),Al(e,t.containerInfo)}function hp(e,t,r,l,u){return za(),Tl(u),t.flags|=256,Yt(e,t,r,l),t.child}var Zl={dehydrated:null,treeContext:null,retryLane:0};function ec(e){return{baseLanes:e,cachePool:null,transitions:null}}function gp(e,t,r){var l=t.pendingProps,u=pt.current,f=!1,v=(t.flags&128)!==0,E;if((E=v)||(E=e!==null&&e.memoizedState===null?!1:(u&2)!==0),E?(f=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(u|=1),ot(pt,u&1),e===null)return Nl(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(v=l.children,e=l.fallback,f?(l=t.mode,f=t.child,v={mode:"hidden",children:v},(l&1)===0&&f!==null?(f.childLanes=0,f.pendingProps=v):f=Ko(v,l,0,null),e=oa(e,l,r,null),f.return=t,e.return=t,f.sibling=e,t.child=f,t.child.memoizedState=ec(r),t.memoizedState=Zl,e):tc(t,v));if(u=e.memoizedState,u!==null&&(E=u.dehydrated,E!==null))return Jg(e,t,v,l,E,u,r);if(f){f=l.fallback,v=t.mode,u=e.child,E=u.sibling;var L={mode:"hidden",children:l.children};return(v&1)===0&&t.child!==u?(l=t.child,l.childLanes=0,l.pendingProps=L,t.deletions=null):(l=Dr(u,L),l.subtreeFlags=u.subtreeFlags&14680064),E!==null?f=Dr(E,f):(f=oa(f,v,r,null),f.flags|=2),f.return=t,l.return=t,l.sibling=f,t.child=l,l=f,f=t.child,v=e.child.memoizedState,v=v===null?ec(r):{baseLanes:v.baseLanes|r,cachePool:null,transitions:v.transitions},f.memoizedState=v,f.childLanes=e.childLanes&~r,t.memoizedState=Zl,l}return f=e.child,e=f.sibling,l=Dr(f,{mode:"visible",children:l.children}),(t.mode&1)===0&&(l.lanes=r),l.return=t,l.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=l,t.memoizedState=null,l}function tc(e,t){return t=Ko({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Mo(e,t,r,l){return l!==null&&Tl(l),Pa(t,e.child,null,r),e=tc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Jg(e,t,r,l,u,f,v){if(r)return t.flags&256?(t.flags&=-257,l=Kl(Error(i(422))),Mo(e,t,v,l)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(f=l.fallback,u=t.mode,l=Ko({mode:"visible",children:l.children},u,0,null),f=oa(f,u,v,null),f.flags|=2,l.return=t,f.return=t,l.sibling=f,t.child=l,(t.mode&1)!==0&&Pa(t,e.child,null,v),t.child.memoizedState=ec(v),t.memoizedState=Zl,f);if((t.mode&1)===0)return Mo(e,t,v,null);if(u.data==="$!"){if(l=u.nextSibling&&u.nextSibling.dataset,l)var E=l.dgst;return l=E,f=Error(i(419)),l=Kl(f,l,void 0),Mo(e,t,v,l)}if(E=(v&e.childLanes)!==0,on||E){if(l=Ot,l!==null){switch(v&-v){case 4:u=2;break;case 16:u=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:u=32;break;case 536870912:u=268435456;break;default:u=0}u=(u&(l.suspendedLanes|v))!==0?0:u,u!==0&&u!==f.retryLane&&(f.retryLane=u,dr(e,u),Bn(l,e,u,-1))}return xc(),l=Kl(Error(i(421))),Mo(e,t,v,l)}return u.data==="$?"?(t.flags|=128,t.child=e.child,t=dx.bind(null,e),u._reactRetry=t,null):(e=f.treeContext,xn=Nr(u.nextSibling),gn=t,ut=!0,In=null,e!==null&&(Sn[kn++]=cr,Sn[kn++]=ur,Sn[kn++]=Xr,cr=e.id,ur=e.overflow,Xr=t),t=tc(t,l.children),t.flags|=4096,t)}function xp(e,t,r){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),Pl(e.return,t,r)}function nc(e,t,r,l,u){var f=e.memoizedState;f===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:u}:(f.isBackwards=t,f.rendering=null,f.renderingStartTime=0,f.last=l,f.tail=r,f.tailMode=u)}function yp(e,t,r){var l=t.pendingProps,u=l.revealOrder,f=l.tail;if(Yt(e,t,l.children,r),l=pt.current,(l&2)!==0)l=l&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&xp(e,r,t);else if(e.tag===19)xp(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}l&=1}if(ot(pt,l),(t.mode&1)===0)t.memoizedState=null;else switch(u){case"forwards":for(r=t.child,u=null;r!==null;)e=r.alternate,e!==null&&_o(e)===null&&(u=r),r=r.sibling;r=u,r===null?(u=t.child,t.child=null):(u=r.sibling,r.sibling=null),nc(t,!1,u,r,f);break;case"backwards":for(r=null,u=t.child,t.child=null;u!==null;){if(e=u.alternate,e!==null&&_o(e)===null){t.child=u;break}e=u.sibling,u.sibling=r,r=u,u=e}nc(t,!0,r,null,f);break;case"together":nc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Io(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function fr(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),na|=t.lanes,(r&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,r=Dr(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=Dr(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Zg(e,t,r){switch(t.tag){case 3:mp(t),za();break;case 5:Pd(t);break;case 1:an(t.type)&&vo(t);break;case 4:Al(t,t.stateNode.containerInfo);break;case 10:var l=t.type._context,u=t.memoizedProps.value;ot(Co,l._currentValue),l._currentValue=u;break;case 13:if(l=t.memoizedState,l!==null)return l.dehydrated!==null?(ot(pt,pt.current&1),t.flags|=128,null):(r&t.child.childLanes)!==0?gp(e,t,r):(ot(pt,pt.current&1),e=fr(e,t,r),e!==null?e.sibling:null);ot(pt,pt.current&1);break;case 19:if(l=(r&t.childLanes)!==0,(e.flags&128)!==0){if(l)return yp(e,t,r);t.flags|=128}if(u=t.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ot(pt,pt.current),l)break;return null;case 22:case 23:return t.lanes=0,dp(e,t,r)}return fr(e,t,r)}var vp,rc,wp,bp;vp=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},rc=function(){},wp=function(e,t,r,l){var u=e.memoizedProps;if(u!==l){e=t.stateNode,ea(Xn.current);var f=null;switch(r){case"input":u=Fe(e,u),l=Fe(e,l),f=[];break;case"select":u=A({},u,{value:void 0}),l=A({},l,{value:void 0}),f=[];break;case"textarea":u=jt(e,u),l=jt(e,l),f=[];break;default:typeof u.onClick!="function"&&typeof l.onClick=="function"&&(e.onclick=go)}Ln(r,l);var v;r=null;for(K in u)if(!l.hasOwnProperty(K)&&u.hasOwnProperty(K)&&u[K]!=null)if(K==="style"){var E=u[K];for(v in E)E.hasOwnProperty(v)&&(r||(r={}),r[v]="")}else K!=="dangerouslySetInnerHTML"&&K!=="children"&&K!=="suppressContentEditableWarning"&&K!=="suppressHydrationWarning"&&K!=="autoFocus"&&(c.hasOwnProperty(K)?f||(f=[]):(f=f||[]).push(K,null));for(K in l){var L=l[K];if(E=u!=null?u[K]:void 0,l.hasOwnProperty(K)&&L!==E&&(L!=null||E!=null))if(K==="style")if(E){for(v in E)!E.hasOwnProperty(v)||L&&L.hasOwnProperty(v)||(r||(r={}),r[v]="");for(v in L)L.hasOwnProperty(v)&&E[v]!==L[v]&&(r||(r={}),r[v]=L[v])}else r||(f||(f=[]),f.push(K,r)),r=L;else K==="dangerouslySetInnerHTML"?(L=L?L.__html:void 0,E=E?E.__html:void 0,L!=null&&E!==L&&(f=f||[]).push(K,L)):K==="children"?typeof L!="string"&&typeof L!="number"||(f=f||[]).push(K,""+L):K!=="suppressContentEditableWarning"&&K!=="suppressHydrationWarning"&&(c.hasOwnProperty(K)?(L!=null&&K==="onScroll"&&lt("scroll",e),f||E===L||(f=[])):(f=f||[]).push(K,L))}r&&(f=f||[]).push("style",r);var K=f;(t.updateQueue=K)&&(t.flags|=4)}},bp=function(e,t,r,l){r!==l&&(t.flags|=4)};function ji(e,t){if(!ut)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Ut(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,l=0;if(t)for(var u=e.child;u!==null;)r|=u.lanes|u.childLanes,l|=u.subtreeFlags&14680064,l|=u.flags&14680064,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)r|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=l,e.childLanes=r,t}function ex(e,t,r){var l=t.pendingProps;switch(Cl(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ut(t),null;case 1:return an(t.type)&&yo(),Ut(t),null;case 3:return l=t.stateNode,Aa(),ct(rn),ct($t),Dl(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(So(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,In!==null&&(mc(In),In=null))),rc(e,t),Ut(t),null;case 5:Ml(t);var u=ea(xi.current);if(r=t.type,e!==null&&t.stateNode!=null)wp(e,t,r,l,u),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!l){if(t.stateNode===null)throw Error(i(166));return Ut(t),null}if(e=ea(Xn.current),So(t)){l=t.stateNode,r=t.type;var f=t.memoizedProps;switch(l[Gn]=t,l[pi]=f,e=(t.mode&1)!==0,r){case"dialog":lt("cancel",l),lt("close",l);break;case"iframe":case"object":case"embed":lt("load",l);break;case"video":case"audio":for(u=0;u<ci.length;u++)lt(ci[u],l);break;case"source":lt("error",l);break;case"img":case"image":case"link":lt("error",l),lt("load",l);break;case"details":lt("toggle",l);break;case"input":Pe(l,f),lt("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!f.multiple},lt("invalid",l);break;case"textarea":dt(l,f),lt("invalid",l)}Ln(r,f),u=null;for(var v in f)if(f.hasOwnProperty(v)){var E=f[v];v==="children"?typeof E=="string"?l.textContent!==E&&(f.suppressHydrationWarning!==!0&&ho(l.textContent,E,e),u=["children",E]):typeof E=="number"&&l.textContent!==""+E&&(f.suppressHydrationWarning!==!0&&ho(l.textContent,E,e),u=["children",""+E]):c.hasOwnProperty(v)&&E!=null&&v==="onScroll"&&lt("scroll",l)}switch(r){case"input":Ee(l),st(l,f,!0);break;case"textarea":Ee(l),tt(l);break;case"select":case"option":break;default:typeof f.onClick=="function"&&(l.onclick=go)}l=u,t.updateQueue=l,l!==null&&(t.flags|=4)}else{v=u.nodeType===9?u:u.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=zt(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=v.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof l.is=="string"?e=v.createElement(r,{is:l.is}):(e=v.createElement(r),r==="select"&&(v=e,l.multiple?v.multiple=!0:l.size&&(v.size=l.size))):e=v.createElementNS(e,r),e[Gn]=t,e[pi]=l,vp(e,t,!1,!1),t.stateNode=e;e:{switch(v=Wn(r,l),r){case"dialog":lt("cancel",e),lt("close",e),u=l;break;case"iframe":case"object":case"embed":lt("load",e),u=l;break;case"video":case"audio":for(u=0;u<ci.length;u++)lt(ci[u],e);u=l;break;case"source":lt("error",e),u=l;break;case"img":case"image":case"link":lt("error",e),lt("load",e),u=l;break;case"details":lt("toggle",e),u=l;break;case"input":Pe(e,l),u=Fe(e,l),lt("invalid",e);break;case"option":u=l;break;case"select":e._wrapperState={wasMultiple:!!l.multiple},u=A({},l,{value:void 0}),lt("invalid",e);break;case"textarea":dt(e,l),u=jt(e,l),lt("invalid",e);break;default:u=l}Ln(r,u),E=u;for(f in E)if(E.hasOwnProperty(f)){var L=E[f];f==="style"?Hn(e,L):f==="dangerouslySetInnerHTML"?(L=L?L.__html:void 0,L!=null&&rr(e,L)):f==="children"?typeof L=="string"?(r!=="textarea"||L!=="")&&bn(e,L):typeof L=="number"&&bn(e,""+L):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(c.hasOwnProperty(f)?L!=null&&f==="onScroll"&&lt("scroll",e):L!=null&&F(e,f,L,v))}switch(r){case"input":Ee(e),st(e,l,!1);break;case"textarea":Ee(e),tt(e);break;case"option":l.value!=null&&e.setAttribute("value",""+X(l.value));break;case"select":e.multiple=!!l.multiple,f=l.value,f!=null?Ft(e,!!l.multiple,f,!1):l.defaultValue!=null&&Ft(e,!!l.multiple,l.defaultValue,!0);break;default:typeof u.onClick=="function"&&(e.onclick=go)}switch(r){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ut(t),null;case 6:if(e&&t.stateNode!=null)bp(e,t,e.memoizedProps,l);else{if(typeof l!="string"&&t.stateNode===null)throw Error(i(166));if(r=ea(xi.current),ea(Xn.current),So(t)){if(l=t.stateNode,r=t.memoizedProps,l[Gn]=t,(f=l.nodeValue!==r)&&(e=gn,e!==null))switch(e.tag){case 3:ho(l.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ho(l.nodeValue,r,(e.mode&1)!==0)}f&&(t.flags|=4)}else l=(r.nodeType===9?r:r.ownerDocument).createTextNode(l),l[Gn]=t,t.stateNode=l}return Ut(t),null;case 13:if(ct(pt),l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ut&&xn!==null&&(t.mode&1)!==0&&(t.flags&128)===0)kd(),za(),t.flags|=98560,f=!1;else if(f=So(t),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(i(318));if(f=t.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(i(317));f[Gn]=t}else za(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ut(t),f=!1}else In!==null&&(mc(In),In=null),f=!0;if(!f)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=r,t):(l=l!==null,l!==(e!==null&&e.memoizedState!==null)&&l&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(pt.current&1)!==0?_t===0&&(_t=3):xc())),t.updateQueue!==null&&(t.flags|=4),Ut(t),null);case 4:return Aa(),rc(e,t),e===null&&ui(t.stateNode.containerInfo),Ut(t),null;case 10:return zl(t.type._context),Ut(t),null;case 17:return an(t.type)&&yo(),Ut(t),null;case 19:if(ct(pt),f=t.memoizedState,f===null)return Ut(t),null;if(l=(t.flags&128)!==0,v=f.rendering,v===null)if(l)ji(f,!1);else{if(_t!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(v=_o(e),v!==null){for(t.flags|=128,ji(f,!1),l=v.updateQueue,l!==null&&(t.updateQueue=l,t.flags|=4),t.subtreeFlags=0,l=r,r=t.child;r!==null;)f=r,e=l,f.flags&=14680066,v=f.alternate,v===null?(f.childLanes=0,f.lanes=e,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=v.childLanes,f.lanes=v.lanes,f.child=v.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=v.memoizedProps,f.memoizedState=v.memoizedState,f.updateQueue=v.updateQueue,f.type=v.type,e=v.dependencies,f.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return ot(pt,pt.current&1|2),t.child}e=e.sibling}f.tail!==null&&it()>Fa&&(t.flags|=128,l=!0,ji(f,!1),t.lanes=4194304)}else{if(!l)if(e=_o(v),e!==null){if(t.flags|=128,l=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),ji(f,!0),f.tail===null&&f.tailMode==="hidden"&&!v.alternate&&!ut)return Ut(t),null}else 2*it()-f.renderingStartTime>Fa&&r!==1073741824&&(t.flags|=128,l=!0,ji(f,!1),t.lanes=4194304);f.isBackwards?(v.sibling=t.child,t.child=v):(r=f.last,r!==null?r.sibling=v:t.child=v,f.last=v)}return f.tail!==null?(t=f.tail,f.rendering=t,f.tail=t.sibling,f.renderingStartTime=it(),t.sibling=null,r=pt.current,ot(pt,l?r&1|2:r&1),t):(Ut(t),null);case 22:case 23:return gc(),l=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==l&&(t.flags|=8192),l&&(t.mode&1)!==0?(yn&1073741824)!==0&&(Ut(t),t.subtreeFlags&6&&(t.flags|=8192)):Ut(t),null;case 24:return null;case 25:return null}throw Error(i(156,t.tag))}function tx(e,t){switch(Cl(t),t.tag){case 1:return an(t.type)&&yo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Aa(),ct(rn),ct($t),Dl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ml(t),null;case 13:if(ct(pt),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));za()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ct(pt),null;case 4:return Aa(),null;case 10:return zl(t.type._context),null;case 22:case 23:return gc(),null;case 24:return null;default:return null}}var Do=!1,qt=!1,nx=typeof WeakSet=="function"?WeakSet:Set,xe=null;function Ia(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(l){xt(e,t,l)}else r.current=null}function ac(e,t,r){try{r()}catch(l){xt(e,t,l)}}var jp=!1;function rx(e,t){if(gl=ro,e=ed(),ll(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,f=l.focusNode;l=l.focusOffset;try{r.nodeType,f.nodeType}catch{r=null;break e}var v=0,E=-1,L=-1,K=0,te=0,ae=e,ee=null;t:for(;;){for(var me;ae!==r||u!==0&&ae.nodeType!==3||(E=v+u),ae!==f||l!==0&&ae.nodeType!==3||(L=v+l),ae.nodeType===3&&(v+=ae.nodeValue.length),(me=ae.firstChild)!==null;)ee=ae,ae=me;for(;;){if(ae===e)break t;if(ee===r&&++K===u&&(E=v),ee===f&&++te===l&&(L=v),(me=ae.nextSibling)!==null)break;ae=ee,ee=ae.parentNode}ae=me}r=E===-1||L===-1?null:{start:E,end:L}}else r=null}r=r||{start:0,end:0}}else r=null;for(xl={focusedElem:e,selectionRange:r},ro=!1,xe=t;xe!==null;)if(t=xe,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,xe=e;else for(;xe!==null;){t=xe;try{var ye=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(ye!==null){var ve=ye.memoizedProps,wt=ye.memoizedState,q=t.stateNode,D=q.getSnapshotBeforeUpdate(t.elementType===t.type?ve:Dn(t.type,ve),wt);q.__reactInternalSnapshotBeforeUpdate=D}break;case 3:var W=t.stateNode.containerInfo;W.nodeType===1?W.textContent="":W.nodeType===9&&W.documentElement&&W.removeChild(W.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(oe){xt(t,t.return,oe)}if(e=t.sibling,e!==null){e.return=t.return,xe=e;break}xe=t.return}return ye=jp,jp=!1,ye}function Si(e,t,r){var l=t.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var u=l=l.next;do{if((u.tag&e)===e){var f=u.destroy;u.destroy=void 0,f!==void 0&&ac(t,r,f)}u=u.next}while(u!==l)}}function Fo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var l=r.create;r.destroy=l()}r=r.next}while(r!==t)}}function ic(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function Sp(e){var t=e.alternate;t!==null&&(e.alternate=null,Sp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Gn],delete t[pi],delete t[bl],delete t[Fg],delete t[$g])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function kp(e){return e.tag===5||e.tag===3||e.tag===4}function Cp(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||kp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function oc(e,t,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=go));else if(l!==4&&(e=e.child,e!==null))for(oc(e,t,r),e=e.sibling;e!==null;)oc(e,t,r),e=e.sibling}function sc(e,t,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(l!==4&&(e=e.child,e!==null))for(sc(e,t,r),e=e.sibling;e!==null;)sc(e,t,r),e=e.sibling}var It=null,Fn=!1;function Lr(e,t,r){for(r=r.child;r!==null;)Ep(e,t,r),r=r.sibling}function Ep(e,t,r){if(nn&&typeof nn.onCommitFiberUnmount=="function")try{nn.onCommitFiberUnmount(or,r)}catch{}switch(r.tag){case 5:qt||Ia(r,t);case 6:var l=It,u=Fn;It=null,Lr(e,t,r),It=l,Fn=u,It!==null&&(Fn?(e=It,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):It.removeChild(r.stateNode));break;case 18:It!==null&&(Fn?(e=It,r=r.stateNode,e.nodeType===8?wl(e.parentNode,r):e.nodeType===1&&wl(e,r),ti(e)):wl(It,r.stateNode));break;case 4:l=It,u=Fn,It=r.stateNode.containerInfo,Fn=!0,Lr(e,t,r),It=l,Fn=u;break;case 0:case 11:case 14:case 15:if(!qt&&(l=r.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){u=l=l.next;do{var f=u,v=f.destroy;f=f.tag,v!==void 0&&((f&2)!==0||(f&4)!==0)&&ac(r,t,v),u=u.next}while(u!==l)}Lr(e,t,r);break;case 1:if(!qt&&(Ia(r,t),l=r.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=r.memoizedProps,l.state=r.memoizedState,l.componentWillUnmount()}catch(E){xt(r,t,E)}Lr(e,t,r);break;case 21:Lr(e,t,r);break;case 22:r.mode&1?(qt=(l=qt)||r.memoizedState!==null,Lr(e,t,r),qt=l):Lr(e,t,r);break;default:Lr(e,t,r)}}function Np(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new nx),t.forEach(function(l){var u=px.bind(null,e,l);r.has(l)||(r.add(l),l.then(u,u))})}}function $n(e,t){var r=t.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l];try{var f=e,v=t,E=v;e:for(;E!==null;){switch(E.tag){case 5:It=E.stateNode,Fn=!1;break e;case 3:It=E.stateNode.containerInfo,Fn=!0;break e;case 4:It=E.stateNode.containerInfo,Fn=!0;break e}E=E.return}if(It===null)throw Error(i(160));Ep(f,v,u),It=null,Fn=!1;var L=u.alternate;L!==null&&(L.return=null),u.return=null}catch(K){xt(u,t,K)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Tp(t,e),t=t.sibling}function Tp(e,t){var r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if($n(t,e),Zn(e),l&4){try{Si(3,e,e.return),Fo(3,e)}catch(ve){xt(e,e.return,ve)}try{Si(5,e,e.return)}catch(ve){xt(e,e.return,ve)}}break;case 1:$n(t,e),Zn(e),l&512&&r!==null&&Ia(r,r.return);break;case 5:if($n(t,e),Zn(e),l&512&&r!==null&&Ia(r,r.return),e.flags&32){var u=e.stateNode;try{bn(u,"")}catch(ve){xt(e,e.return,ve)}}if(l&4&&(u=e.stateNode,u!=null)){var f=e.memoizedProps,v=r!==null?r.memoizedProps:f,E=e.type,L=e.updateQueue;if(e.updateQueue=null,L!==null)try{E==="input"&&f.type==="radio"&&f.name!=null&&$e(u,f),Wn(E,v);var K=Wn(E,f);for(v=0;v<L.length;v+=2){var te=L[v],ae=L[v+1];te==="style"?Hn(u,ae):te==="dangerouslySetInnerHTML"?rr(u,ae):te==="children"?bn(u,ae):F(u,te,ae,K)}switch(E){case"input":Ue(u,f);break;case"textarea":Le(u,f);break;case"select":var ee=u._wrapperState.wasMultiple;u._wrapperState.wasMultiple=!!f.multiple;var me=f.value;me!=null?Ft(u,!!f.multiple,me,!1):ee!==!!f.multiple&&(f.defaultValue!=null?Ft(u,!!f.multiple,f.defaultValue,!0):Ft(u,!!f.multiple,f.multiple?[]:"",!1))}u[pi]=f}catch(ve){xt(e,e.return,ve)}}break;case 6:if($n(t,e),Zn(e),l&4){if(e.stateNode===null)throw Error(i(162));u=e.stateNode,f=e.memoizedProps;try{u.nodeValue=f}catch(ve){xt(e,e.return,ve)}}break;case 3:if($n(t,e),Zn(e),l&4&&r!==null&&r.memoizedState.isDehydrated)try{ti(t.containerInfo)}catch(ve){xt(e,e.return,ve)}break;case 4:$n(t,e),Zn(e);break;case 13:$n(t,e),Zn(e),u=e.child,u.flags&8192&&(f=u.memoizedState!==null,u.stateNode.isHidden=f,!f||u.alternate!==null&&u.alternate.memoizedState!==null||(uc=it())),l&4&&Np(e);break;case 22:if(te=r!==null&&r.memoizedState!==null,e.mode&1?(qt=(K=qt)||te,$n(t,e),qt=K):$n(t,e),Zn(e),l&8192){if(K=e.memoizedState!==null,(e.stateNode.isHidden=K)&&!te&&(e.mode&1)!==0)for(xe=e,te=e.child;te!==null;){for(ae=xe=te;xe!==null;){switch(ee=xe,me=ee.child,ee.tag){case 0:case 11:case 14:case 15:Si(4,ee,ee.return);break;case 1:Ia(ee,ee.return);var ye=ee.stateNode;if(typeof ye.componentWillUnmount=="function"){l=ee,r=ee.return;try{t=l,ye.props=t.memoizedProps,ye.state=t.memoizedState,ye.componentWillUnmount()}catch(ve){xt(l,r,ve)}}break;case 5:Ia(ee,ee.return);break;case 22:if(ee.memoizedState!==null){zp(ae);continue}}me!==null?(me.return=ee,xe=me):zp(ae)}te=te.sibling}e:for(te=null,ae=e;;){if(ae.tag===5){if(te===null){te=ae;try{u=ae.stateNode,K?(f=u.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none"):(E=ae.stateNode,L=ae.memoizedProps.style,v=L!=null&&L.hasOwnProperty("display")?L.display:null,E.style.display=yr("display",v))}catch(ve){xt(e,e.return,ve)}}}else if(ae.tag===6){if(te===null)try{ae.stateNode.nodeValue=K?"":ae.memoizedProps}catch(ve){xt(e,e.return,ve)}}else if((ae.tag!==22&&ae.tag!==23||ae.memoizedState===null||ae===e)&&ae.child!==null){ae.child.return=ae,ae=ae.child;continue}if(ae===e)break e;for(;ae.sibling===null;){if(ae.return===null||ae.return===e)break e;te===ae&&(te=null),ae=ae.return}te===ae&&(te=null),ae.sibling.return=ae.return,ae=ae.sibling}}break;case 19:$n(t,e),Zn(e),l&4&&Np(e);break;case 21:break;default:$n(t,e),Zn(e)}}function Zn(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(kp(r)){var l=r;break e}r=r.return}throw Error(i(160))}switch(l.tag){case 5:var u=l.stateNode;l.flags&32&&(bn(u,""),l.flags&=-33);var f=Cp(e);sc(e,f,u);break;case 3:case 4:var v=l.stateNode.containerInfo,E=Cp(e);oc(e,E,v);break;default:throw Error(i(161))}}catch(L){xt(e,e.return,L)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ax(e,t,r){xe=e,_p(e)}function _p(e,t,r){for(var l=(e.mode&1)!==0;xe!==null;){var u=xe,f=u.child;if(u.tag===22&&l){var v=u.memoizedState!==null||Do;if(!v){var E=u.alternate,L=E!==null&&E.memoizedState!==null||qt;E=Do;var K=qt;if(Do=v,(qt=L)&&!K)for(xe=u;xe!==null;)v=xe,L=v.child,v.tag===22&&v.memoizedState!==null?Pp(u):L!==null?(L.return=v,xe=L):Pp(u);for(;f!==null;)xe=f,_p(f),f=f.sibling;xe=u,Do=E,qt=K}Rp(e)}else(u.subtreeFlags&8772)!==0&&f!==null?(f.return=u,xe=f):Rp(e)}}function Rp(e){for(;xe!==null;){var t=xe;if((t.flags&8772)!==0){var r=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:qt||Fo(5,t);break;case 1:var l=t.stateNode;if(t.flags&4&&!qt)if(r===null)l.componentDidMount();else{var u=t.elementType===t.type?r.memoizedProps:Dn(t.type,r.memoizedProps);l.componentDidUpdate(u,r.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var f=t.updateQueue;f!==null&&zd(t,f,l);break;case 3:var v=t.updateQueue;if(v!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}zd(t,v,r)}break;case 5:var E=t.stateNode;if(r===null&&t.flags&4){r=E;var L=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":L.autoFocus&&r.focus();break;case"img":L.src&&(r.src=L.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var K=t.alternate;if(K!==null){var te=K.memoizedState;if(te!==null){var ae=te.dehydrated;ae!==null&&ti(ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}qt||t.flags&512&&ic(t)}catch(ee){xt(t,t.return,ee)}}if(t===e){xe=null;break}if(r=t.sibling,r!==null){r.return=t.return,xe=r;break}xe=t.return}}function zp(e){for(;xe!==null;){var t=xe;if(t===e){xe=null;break}var r=t.sibling;if(r!==null){r.return=t.return,xe=r;break}xe=t.return}}function Pp(e){for(;xe!==null;){var t=xe;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{Fo(4,t)}catch(L){xt(t,r,L)}break;case 1:var l=t.stateNode;if(typeof l.componentDidMount=="function"){var u=t.return;try{l.componentDidMount()}catch(L){xt(t,u,L)}}var f=t.return;try{ic(t)}catch(L){xt(t,f,L)}break;case 5:var v=t.return;try{ic(t)}catch(L){xt(t,v,L)}}}catch(L){xt(t,t.return,L)}if(t===e){xe=null;break}var E=t.sibling;if(E!==null){E.return=t.return,xe=E;break}xe=t.return}}var ix=Math.ceil,$o=Q.ReactCurrentDispatcher,lc=Q.ReactCurrentOwner,Nn=Q.ReactCurrentBatchConfig,Xe=0,Ot=null,Ct=null,Dt=0,yn=0,Da=Tr(0),_t=0,ki=null,na=0,Bo=0,cc=0,Ci=null,sn=null,uc=0,Fa=1/0,mr=null,Uo=!1,dc=null,Or=null,qo=!1,Ar=null,Ho=0,Ei=0,pc=null,Wo=-1,Vo=0;function Kt(){return(Xe&6)!==0?it():Wo!==-1?Wo:Wo=it()}function Mr(e){return(e.mode&1)===0?1:(Xe&2)!==0&&Dt!==0?Dt&-Dt:Ug.transition!==null?(Vo===0&&(Vo=Cu()),Vo):(e=rt,e!==0||(e=window.event,e=e===void 0?16:Ou(e.type)),e)}function Bn(e,t,r,l){if(50<Ei)throw Ei=0,pc=null,Error(i(185));Ga(e,r,l),((Xe&2)===0||e!==Ot)&&(e===Ot&&((Xe&2)===0&&(Bo|=r),_t===4&&Ir(e,Dt)),ln(e,l),r===1&&Xe===0&&(t.mode&1)===0&&(Fa=it()+500,wo&&Rr()))}function ln(e,t){var r=e.callbackNode;Uh(e,t);var l=eo(e,e===Ot?Dt:0);if(l===0)r!==null&&wr(r),e.callbackNode=null,e.callbackPriority=0;else if(t=l&-l,e.callbackPriority!==t){if(r!=null&&wr(r),t===1)e.tag===0?Bg(Op.bind(null,e)):vd(Op.bind(null,e)),Ig(function(){(Xe&6)===0&&Rr()}),r=null;else{switch(Eu(l)){case 1:r=On;break;case 4:r=Yr;break;case 16:r=Ge;break;case 536870912:r=An;break;default:r=Ge}r=Up(r,Lp.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function Lp(e,t){if(Wo=-1,Vo=0,(Xe&6)!==0)throw Error(i(327));var r=e.callbackNode;if($a()&&e.callbackNode!==r)return null;var l=eo(e,e===Ot?Dt:0);if(l===0)return null;if((l&30)!==0||(l&e.expiredLanes)!==0||t)t=Qo(e,l);else{t=l;var u=Xe;Xe|=2;var f=Mp();(Ot!==e||Dt!==t)&&(mr=null,Fa=it()+500,aa(e,t));do try{lx();break}catch(E){Ap(e,E)}while(!0);Rl(),$o.current=f,Xe=u,Ct!==null?t=0:(Ot=null,Dt=0,t=_t)}if(t!==0){if(t===2&&(u=Vs(e),u!==0&&(l=u,t=fc(e,u))),t===1)throw r=ki,aa(e,0),Ir(e,l),ln(e,it()),r;if(t===6)Ir(e,l);else{if(u=e.current.alternate,(l&30)===0&&!ox(u)&&(t=Qo(e,l),t===2&&(f=Vs(e),f!==0&&(l=f,t=fc(e,f))),t===1))throw r=ki,aa(e,0),Ir(e,l),ln(e,it()),r;switch(e.finishedWork=u,e.finishedLanes=l,t){case 0:case 1:throw Error(i(345));case 2:ia(e,sn,mr);break;case 3:if(Ir(e,l),(l&130023424)===l&&(t=uc+500-it(),10<t)){if(eo(e,0)!==0)break;if(u=e.suspendedLanes,(u&l)!==l){Kt(),e.pingedLanes|=e.suspendedLanes&u;break}e.timeoutHandle=vl(ia.bind(null,e,sn,mr),t);break}ia(e,sn,mr);break;case 4:if(Ir(e,l),(l&4194240)===l)break;for(t=e.eventTimes,u=-1;0<l;){var v=31-Pt(l);f=1<<v,v=t[v],v>u&&(u=v),l&=~f}if(l=u,l=it()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*ix(l/1960))-l,10<l){e.timeoutHandle=vl(ia.bind(null,e,sn,mr),l);break}ia(e,sn,mr);break;case 5:ia(e,sn,mr);break;default:throw Error(i(329))}}}return ln(e,it()),e.callbackNode===r?Lp.bind(null,e):null}function fc(e,t){var r=Ci;return e.current.memoizedState.isDehydrated&&(aa(e,t).flags|=256),e=Qo(e,t),e!==2&&(t=sn,sn=r,t!==null&&mc(t)),e}function mc(e){sn===null?sn=e:sn.push.apply(sn,e)}function ox(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var l=0;l<r.length;l++){var u=r[l],f=u.getSnapshot;u=u.value;try{if(!Mn(f(),u))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ir(e,t){for(t&=~cc,t&=~Bo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Pt(t),l=1<<r;e[r]=-1,t&=~l}}function Op(e){if((Xe&6)!==0)throw Error(i(327));$a();var t=eo(e,0);if((t&1)===0)return ln(e,it()),null;var r=Qo(e,t);if(e.tag!==0&&r===2){var l=Vs(e);l!==0&&(t=l,r=fc(e,l))}if(r===1)throw r=ki,aa(e,0),Ir(e,t),ln(e,it()),r;if(r===6)throw Error(i(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,ia(e,sn,mr),ln(e,it()),null}function hc(e,t){var r=Xe;Xe|=1;try{return e(t)}finally{Xe=r,Xe===0&&(Fa=it()+500,wo&&Rr())}}function ra(e){Ar!==null&&Ar.tag===0&&(Xe&6)===0&&$a();var t=Xe;Xe|=1;var r=Nn.transition,l=rt;try{if(Nn.transition=null,rt=1,e)return e()}finally{rt=l,Nn.transition=r,Xe=t,(Xe&6)===0&&Rr()}}function gc(){yn=Da.current,ct(Da)}function aa(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,Mg(r)),Ct!==null)for(r=Ct.return;r!==null;){var l=r;switch(Cl(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&yo();break;case 3:Aa(),ct(rn),ct($t),Dl();break;case 5:Ml(l);break;case 4:Aa();break;case 13:ct(pt);break;case 19:ct(pt);break;case 10:zl(l.type._context);break;case 22:case 23:gc()}r=r.return}if(Ot=e,Ct=e=Dr(e.current,null),Dt=yn=t,_t=0,ki=null,cc=Bo=na=0,sn=Ci=null,Zr!==null){for(t=0;t<Zr.length;t++)if(r=Zr[t],l=r.interleaved,l!==null){r.interleaved=null;var u=l.next,f=r.pending;if(f!==null){var v=f.next;f.next=u,l.next=v}r.pending=l}Zr=null}return e}function Ap(e,t){do{var r=Ct;try{if(Rl(),Ro.current=Oo,zo){for(var l=ft.memoizedState;l!==null;){var u=l.queue;u!==null&&(u.pending=null),l=l.next}zo=!1}if(ta=0,Lt=Tt=ft=null,yi=!1,vi=0,lc.current=null,r===null||r.return===null){_t=1,ki=t,Ct=null;break}e:{var f=e,v=r.return,E=r,L=t;if(t=Dt,E.flags|=32768,L!==null&&typeof L=="object"&&typeof L.then=="function"){var K=L,te=E,ae=te.tag;if((te.mode&1)===0&&(ae===0||ae===11||ae===15)){var ee=te.alternate;ee?(te.updateQueue=ee.updateQueue,te.memoizedState=ee.memoizedState,te.lanes=ee.lanes):(te.updateQueue=null,te.memoizedState=null)}var me=op(v);if(me!==null){me.flags&=-257,sp(me,v,E,f,t),me.mode&1&&ip(f,K,t),t=me,L=K;var ye=t.updateQueue;if(ye===null){var ve=new Set;ve.add(L),t.updateQueue=ve}else ye.add(L);break e}else{if((t&1)===0){ip(f,K,t),xc();break e}L=Error(i(426))}}else if(ut&&E.mode&1){var wt=op(v);if(wt!==null){(wt.flags&65536)===0&&(wt.flags|=256),sp(wt,v,E,f,t),Tl(Ma(L,E));break e}}f=L=Ma(L,E),_t!==4&&(_t=2),Ci===null?Ci=[f]:Ci.push(f),f=v;do{switch(f.tag){case 3:f.flags|=65536,t&=-t,f.lanes|=t;var q=rp(f,L,t);Rd(f,q);break e;case 1:E=L;var D=f.type,W=f.stateNode;if((f.flags&128)===0&&(typeof D.getDerivedStateFromError=="function"||W!==null&&typeof W.componentDidCatch=="function"&&(Or===null||!Or.has(W)))){f.flags|=65536,t&=-t,f.lanes|=t;var oe=ap(f,E,t);Rd(f,oe);break e}}f=f.return}while(f!==null)}Dp(r)}catch(ke){t=ke,Ct===r&&r!==null&&(Ct=r=r.return);continue}break}while(!0)}function Mp(){var e=$o.current;return $o.current=Oo,e===null?Oo:e}function xc(){(_t===0||_t===3||_t===2)&&(_t=4),Ot===null||(na&268435455)===0&&(Bo&268435455)===0||Ir(Ot,Dt)}function Qo(e,t){var r=Xe;Xe|=2;var l=Mp();(Ot!==e||Dt!==t)&&(mr=null,aa(e,t));do try{sx();break}catch(u){Ap(e,u)}while(!0);if(Rl(),Xe=r,$o.current=l,Ct!==null)throw Error(i(261));return Ot=null,Dt=0,_t}function sx(){for(;Ct!==null;)Ip(Ct)}function lx(){for(;Ct!==null&&!en();)Ip(Ct)}function Ip(e){var t=Bp(e.alternate,e,yn);e.memoizedProps=e.pendingProps,t===null?Dp(e):Ct=t,lc.current=null}function Dp(e){var t=e;do{var r=t.alternate;if(e=t.return,(t.flags&32768)===0){if(r=ex(r,t,yn),r!==null){Ct=r;return}}else{if(r=tx(r,t),r!==null){r.flags&=32767,Ct=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{_t=6,Ct=null;return}}if(t=t.sibling,t!==null){Ct=t;return}Ct=t=e}while(t!==null);_t===0&&(_t=5)}function ia(e,t,r){var l=rt,u=Nn.transition;try{Nn.transition=null,rt=1,cx(e,t,r,l)}finally{Nn.transition=u,rt=l}return null}function cx(e,t,r,l){do $a();while(Ar!==null);if((Xe&6)!==0)throw Error(i(327));r=e.finishedWork;var u=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(i(177));e.callbackNode=null,e.callbackPriority=0;var f=r.lanes|r.childLanes;if(qh(e,f),e===Ot&&(Ct=Ot=null,Dt=0),(r.subtreeFlags&2064)===0&&(r.flags&2064)===0||qo||(qo=!0,Up(Ge,function(){return $a(),null})),f=(r.flags&15990)!==0,(r.subtreeFlags&15990)!==0||f){f=Nn.transition,Nn.transition=null;var v=rt;rt=1;var E=Xe;Xe|=4,lc.current=null,rx(e,r),Tp(r,e),_g(xl),ro=!!gl,xl=gl=null,e.current=r,ax(r),Qr(),Xe=E,rt=v,Nn.transition=f}else e.current=r;if(qo&&(qo=!1,Ar=e,Ho=u),f=e.pendingLanes,f===0&&(Or=null),gt(r.stateNode),ln(e,it()),t!==null)for(l=e.onRecoverableError,r=0;r<t.length;r++)u=t[r],l(u.value,{componentStack:u.stack,digest:u.digest});if(Uo)throw Uo=!1,e=dc,dc=null,e;return(Ho&1)!==0&&e.tag!==0&&$a(),f=e.pendingLanes,(f&1)!==0?e===pc?Ei++:(Ei=0,pc=e):Ei=0,Rr(),null}function $a(){if(Ar!==null){var e=Eu(Ho),t=Nn.transition,r=rt;try{if(Nn.transition=null,rt=16>e?16:e,Ar===null)var l=!1;else{if(e=Ar,Ar=null,Ho=0,(Xe&6)!==0)throw Error(i(331));var u=Xe;for(Xe|=4,xe=e.current;xe!==null;){var f=xe,v=f.child;if((xe.flags&16)!==0){var E=f.deletions;if(E!==null){for(var L=0;L<E.length;L++){var K=E[L];for(xe=K;xe!==null;){var te=xe;switch(te.tag){case 0:case 11:case 15:Si(8,te,f)}var ae=te.child;if(ae!==null)ae.return=te,xe=ae;else for(;xe!==null;){te=xe;var ee=te.sibling,me=te.return;if(Sp(te),te===K){xe=null;break}if(ee!==null){ee.return=me,xe=ee;break}xe=me}}}var ye=f.alternate;if(ye!==null){var ve=ye.child;if(ve!==null){ye.child=null;do{var wt=ve.sibling;ve.sibling=null,ve=wt}while(ve!==null)}}xe=f}}if((f.subtreeFlags&2064)!==0&&v!==null)v.return=f,xe=v;else e:for(;xe!==null;){if(f=xe,(f.flags&2048)!==0)switch(f.tag){case 0:case 11:case 15:Si(9,f,f.return)}var q=f.sibling;if(q!==null){q.return=f.return,xe=q;break e}xe=f.return}}var D=e.current;for(xe=D;xe!==null;){v=xe;var W=v.child;if((v.subtreeFlags&2064)!==0&&W!==null)W.return=v,xe=W;else e:for(v=D;xe!==null;){if(E=xe,(E.flags&2048)!==0)try{switch(E.tag){case 0:case 11:case 15:Fo(9,E)}}catch(ke){xt(E,E.return,ke)}if(E===v){xe=null;break e}var oe=E.sibling;if(oe!==null){oe.return=E.return,xe=oe;break e}xe=E.return}}if(Xe=u,Rr(),nn&&typeof nn.onPostCommitFiberRoot=="function")try{nn.onPostCommitFiberRoot(or,e)}catch{}l=!0}return l}finally{rt=r,Nn.transition=t}}return!1}function Fp(e,t,r){t=Ma(r,t),t=rp(e,t,1),e=Pr(e,t,1),t=Kt(),e!==null&&(Ga(e,1,t),ln(e,t))}function xt(e,t,r){if(e.tag===3)Fp(e,e,r);else for(;t!==null;){if(t.tag===3){Fp(t,e,r);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Or===null||!Or.has(l))){e=Ma(r,e),e=ap(t,e,1),t=Pr(t,e,1),e=Kt(),t!==null&&(Ga(t,1,e),ln(t,e));break}}t=t.return}}function ux(e,t,r){var l=e.pingCache;l!==null&&l.delete(t),t=Kt(),e.pingedLanes|=e.suspendedLanes&r,Ot===e&&(Dt&r)===r&&(_t===4||_t===3&&(Dt&130023424)===Dt&&500>it()-uc?aa(e,0):cc|=r),ln(e,t)}function $p(e,t){t===0&&((e.mode&1)===0?t=1:(t=Zi,Zi<<=1,(Zi&130023424)===0&&(Zi=4194304)));var r=Kt();e=dr(e,t),e!==null&&(Ga(e,t,r),ln(e,r))}function dx(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),$p(e,r)}function px(e,t){var r=0;switch(e.tag){case 13:var l=e.stateNode,u=e.memoizedState;u!==null&&(r=u.retryLane);break;case 19:l=e.stateNode;break;default:throw Error(i(314))}l!==null&&l.delete(t),$p(e,r)}var Bp;Bp=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||rn.current)on=!0;else{if((e.lanes&r)===0&&(t.flags&128)===0)return on=!1,Zg(e,t,r);on=(e.flags&131072)!==0}else on=!1,ut&&(t.flags&1048576)!==0&&wd(t,jo,t.index);switch(t.lanes=0,t.tag){case 2:var l=t.type;Io(e,t),e=t.pendingProps;var u=Ta(t,$t.current);Oa(t,r),u=Bl(null,t,l,e,u,r);var f=Ul();return t.flags|=1,typeof u=="object"&&u!==null&&typeof u.render=="function"&&u.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,an(l)?(f=!0,vo(t)):f=!1,t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,Ol(t),u.updater=Ao,t.stateNode=u,u._reactInternals=t,Yl(t,l,e,r),t=Jl(null,t,l,!0,f,r)):(t.tag=0,ut&&f&&kl(t),Yt(null,t,u,r),t=t.child),t;case 16:l=t.elementType;e:{switch(Io(e,t),e=t.pendingProps,u=l._init,l=u(l._payload),t.type=l,u=t.tag=mx(l),e=Dn(l,e),u){case 0:t=Xl(null,t,l,e,r);break e;case 1:t=fp(null,t,l,e,r);break e;case 11:t=lp(null,t,l,e,r);break e;case 14:t=cp(null,t,l,Dn(l.type,e),r);break e}throw Error(i(306,l,""))}return t;case 0:return l=t.type,u=t.pendingProps,u=t.elementType===l?u:Dn(l,u),Xl(e,t,l,u,r);case 1:return l=t.type,u=t.pendingProps,u=t.elementType===l?u:Dn(l,u),fp(e,t,l,u,r);case 3:e:{if(mp(t),e===null)throw Error(i(387));l=t.pendingProps,f=t.memoizedState,u=f.element,_d(e,t),To(t,l,null,r);var v=t.memoizedState;if(l=v.element,f.isDehydrated)if(f={element:l,isDehydrated:!1,cache:v.cache,pendingSuspenseBoundaries:v.pendingSuspenseBoundaries,transitions:v.transitions},t.updateQueue.baseState=f,t.memoizedState=f,t.flags&256){u=Ma(Error(i(423)),t),t=hp(e,t,l,r,u);break e}else if(l!==u){u=Ma(Error(i(424)),t),t=hp(e,t,l,r,u);break e}else for(xn=Nr(t.stateNode.containerInfo.firstChild),gn=t,ut=!0,In=null,r=Nd(t,null,l,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(za(),l===u){t=fr(e,t,r);break e}Yt(e,t,l,r)}t=t.child}return t;case 5:return Pd(t),e===null&&Nl(t),l=t.type,u=t.pendingProps,f=e!==null?e.memoizedProps:null,v=u.children,yl(l,u)?v=null:f!==null&&yl(l,f)&&(t.flags|=32),pp(e,t),Yt(e,t,v,r),t.child;case 6:return e===null&&Nl(t),null;case 13:return gp(e,t,r);case 4:return Al(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Pa(t,null,l,r):Yt(e,t,l,r),t.child;case 11:return l=t.type,u=t.pendingProps,u=t.elementType===l?u:Dn(l,u),lp(e,t,l,u,r);case 7:return Yt(e,t,t.pendingProps,r),t.child;case 8:return Yt(e,t,t.pendingProps.children,r),t.child;case 12:return Yt(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(l=t.type._context,u=t.pendingProps,f=t.memoizedProps,v=u.value,ot(Co,l._currentValue),l._currentValue=v,f!==null)if(Mn(f.value,v)){if(f.children===u.children&&!rn.current){t=fr(e,t,r);break e}}else for(f=t.child,f!==null&&(f.return=t);f!==null;){var E=f.dependencies;if(E!==null){v=f.child;for(var L=E.firstContext;L!==null;){if(L.context===l){if(f.tag===1){L=pr(-1,r&-r),L.tag=2;var K=f.updateQueue;if(K!==null){K=K.shared;var te=K.pending;te===null?L.next=L:(L.next=te.next,te.next=L),K.pending=L}}f.lanes|=r,L=f.alternate,L!==null&&(L.lanes|=r),Pl(f.return,r,t),E.lanes|=r;break}L=L.next}}else if(f.tag===10)v=f.type===t.type?null:f.child;else if(f.tag===18){if(v=f.return,v===null)throw Error(i(341));v.lanes|=r,E=v.alternate,E!==null&&(E.lanes|=r),Pl(v,r,t),v=f.sibling}else v=f.child;if(v!==null)v.return=f;else for(v=f;v!==null;){if(v===t){v=null;break}if(f=v.sibling,f!==null){f.return=v.return,v=f;break}v=v.return}f=v}Yt(e,t,u.children,r),t=t.child}return t;case 9:return u=t.type,l=t.pendingProps.children,Oa(t,r),u=Cn(u),l=l(u),t.flags|=1,Yt(e,t,l,r),t.child;case 14:return l=t.type,u=Dn(l,t.pendingProps),u=Dn(l.type,u),cp(e,t,l,u,r);case 15:return up(e,t,t.type,t.pendingProps,r);case 17:return l=t.type,u=t.pendingProps,u=t.elementType===l?u:Dn(l,u),Io(e,t),t.tag=1,an(l)?(e=!0,vo(t)):e=!1,Oa(t,r),tp(t,l,u),Yl(t,l,u,r),Jl(null,t,l,!0,e,r);case 19:return yp(e,t,r);case 22:return dp(e,t,r)}throw Error(i(156,t.tag))};function Up(e,t){return Kn(e,t)}function fx(e,t,r,l){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Tn(e,t,r,l){return new fx(e,t,r,l)}function yc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mx(e){if(typeof e=="function")return yc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===pe)return 11;if(e===ze)return 14}return 2}function Dr(e,t){var r=e.alternate;return r===null?(r=Tn(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Yo(e,t,r,l,u,f){var v=2;if(l=e,typeof e=="function")yc(e)&&(v=1);else if(typeof e=="string")v=5;else e:switch(e){case J:return oa(r.children,u,f,t);case Z:v=8,u|=8;break;case re:return e=Tn(12,r,t,u|2),e.elementType=re,e.lanes=f,e;case ce:return e=Tn(13,r,t,u),e.elementType=ce,e.lanes=f,e;case Te:return e=Tn(19,r,t,u),e.elementType=Te,e.lanes=f,e;case je:return Ko(r,u,f,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case se:v=10;break e;case ue:v=9;break e;case pe:v=11;break e;case ze:v=14;break e;case we:v=16,l=null;break e}throw Error(i(130,e==null?e:typeof e,""))}return t=Tn(v,r,t,u),t.elementType=e,t.type=l,t.lanes=f,t}function oa(e,t,r,l){return e=Tn(7,e,l,t),e.lanes=r,e}function Ko(e,t,r,l){return e=Tn(22,e,l,t),e.elementType=je,e.lanes=r,e.stateNode={isHidden:!1},e}function vc(e,t,r){return e=Tn(6,e,null,t),e.lanes=r,e}function wc(e,t,r){return t=Tn(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function hx(e,t,r,l,u){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qs(0),this.expirationTimes=Qs(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qs(0),this.identifierPrefix=l,this.onRecoverableError=u,this.mutableSourceEagerHydrationData=null}function bc(e,t,r,l,u,f,v,E,L){return e=new hx(e,t,r,E,L),t===1?(t=1,f===!0&&(t|=8)):t=0,f=Tn(3,null,null,t),e.current=f,f.stateNode=e,f.memoizedState={element:l,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ol(f),e}function gx(e,t,r){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:R,key:l==null?null:""+l,children:e,containerInfo:t,implementation:r}}function qp(e){if(!e)return _r;e=e._reactInternals;e:{if(Ke(e)!==e||e.tag!==1)throw Error(i(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(an(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(i(171))}if(e.tag===1){var r=e.type;if(an(r))return xd(e,r,t)}return t}function Hp(e,t,r,l,u,f,v,E,L){return e=bc(r,l,!0,e,u,f,v,E,L),e.context=qp(null),r=e.current,l=Kt(),u=Mr(r),f=pr(l,u),f.callback=t??null,Pr(r,f,u),e.current.lanes=u,Ga(e,u,l),ln(e,l),e}function Go(e,t,r,l){var u=t.current,f=Kt(),v=Mr(u);return r=qp(r),t.context===null?t.context=r:t.pendingContext=r,t=pr(f,v),t.payload={element:e},l=l===void 0?null:l,l!==null&&(t.callback=l),e=Pr(u,t,v),e!==null&&(Bn(e,u,v,f),No(e,u,v)),v}function Xo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Wp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function jc(e,t){Wp(e,t),(e=e.alternate)&&Wp(e,t)}function xx(){return null}var Vp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Sc(e){this._internalRoot=e}Jo.prototype.render=Sc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));Go(e,t,null,null)},Jo.prototype.unmount=Sc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ra(function(){Go(null,e,null,null)}),t[sr]=null}};function Jo(e){this._internalRoot=e}Jo.prototype.unstable_scheduleHydration=function(e){if(e){var t=_u();e={blockedOn:null,target:e,priority:t};for(var r=0;r<kr.length&&t!==0&&t<kr[r].priority;r++);kr.splice(r,0,e),r===0&&Pu(e)}};function kc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Zo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Qp(){}function yx(e,t,r,l,u){if(u){if(typeof l=="function"){var f=l;l=function(){var K=Xo(v);f.call(K)}}var v=Hp(t,l,e,0,null,!1,!1,"",Qp);return e._reactRootContainer=v,e[sr]=v.current,ui(e.nodeType===8?e.parentNode:e),ra(),v}for(;u=e.lastChild;)e.removeChild(u);if(typeof l=="function"){var E=l;l=function(){var K=Xo(L);E.call(K)}}var L=bc(e,0,!1,null,null,!1,!1,"",Qp);return e._reactRootContainer=L,e[sr]=L.current,ui(e.nodeType===8?e.parentNode:e),ra(function(){Go(t,L,r,l)}),L}function es(e,t,r,l,u){var f=r._reactRootContainer;if(f){var v=f;if(typeof u=="function"){var E=u;u=function(){var L=Xo(v);E.call(L)}}Go(t,v,e,u)}else v=yx(r,t,e,u,l);return Xo(v)}Nu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=Ka(t.pendingLanes);r!==0&&(Ys(t,r|1),ln(t,it()),(Xe&6)===0&&(Fa=it()+500,Rr()))}break;case 13:ra(function(){var l=dr(e,1);if(l!==null){var u=Kt();Bn(l,e,1,u)}}),jc(e,1)}},Ks=function(e){if(e.tag===13){var t=dr(e,134217728);if(t!==null){var r=Kt();Bn(t,e,134217728,r)}jc(e,134217728)}},Tu=function(e){if(e.tag===13){var t=Mr(e),r=dr(e,t);if(r!==null){var l=Kt();Bn(r,e,t,l)}jc(e,t)}},_u=function(){return rt},Ru=function(e,t){var r=rt;try{return rt=e,t()}finally{rt=r}},Vn=function(e,t,r){switch(t){case"input":if(Ue(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var l=r[t];if(l!==e&&l.form===e.form){var u=xo(l);if(!u)throw Error(i(90));be(l),Ue(l,u)}}}break;case"textarea":Le(e,r);break;case"select":t=r.value,t!=null&&Ft(e,!!r.multiple,t,!1)}},ya=hc,Vr=ra;var vx={usingClientEntryPoint:!1,Events:[fi,Ea,xo,ir,Yn,hc]},Ni={findFiberByHostInstance:Kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wx={bundleType:Ni.bundleType,version:Ni.version,rendererPackageName:Ni.rendererPackageName,rendererConfig:Ni.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Q.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ye(e),e===null?null:e.stateNode},findFiberByHostInstance:Ni.findFiberByHostInstance||xx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ts=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ts.isDisabled&&ts.supportsFiber)try{or=ts.inject(wx),nn=ts}catch{}}return cn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vx,cn.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!kc(t))throw Error(i(200));return gx(e,t,null,r)},cn.createRoot=function(e,t){if(!kc(e))throw Error(i(299));var r=!1,l="",u=Vp;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=bc(e,1,!1,null,null,r,!1,l,u),e[sr]=t.current,ui(e.nodeType===8?e.parentNode:e),new Sc(t)},cn.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(i(188)):(e=Object.keys(e).join(","),Error(i(268,e)));return e=Ye(t),e=e===null?null:e.stateNode,e},cn.flushSync=function(e){return ra(e)},cn.hydrate=function(e,t,r){if(!Zo(t))throw Error(i(200));return es(null,e,t,!0,r)},cn.hydrateRoot=function(e,t,r){if(!kc(e))throw Error(i(405));var l=r!=null&&r.hydratedSources||null,u=!1,f="",v=Vp;if(r!=null&&(r.unstable_strictMode===!0&&(u=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onRecoverableError!==void 0&&(v=r.onRecoverableError)),t=Hp(t,null,e,1,r??null,u,!1,f,v),e[sr]=t.current,ui(e),l)for(e=0;e<l.length;e++)r=l[e],u=r._getVersion,u=u(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,u]:t.mutableSourceEagerHydrationData.push(r,u);return new Jo(t)},cn.render=function(e,t,r){if(!Zo(t))throw Error(i(200));return es(null,e,t,!1,r)},cn.unmountComponentAtNode=function(e){if(!Zo(e))throw Error(i(40));return e._reactRootContainer?(ra(function(){es(null,null,e,!1,function(){e._reactRootContainer=null,e[sr]=null})}),!0):!1},cn.unstable_batchedUpdates=hc,cn.unstable_renderSubtreeIntoContainer=function(e,t,r,l){if(!Zo(r))throw Error(i(200));if(e==null||e._reactInternals===void 0)throw Error(i(38));return es(e,t,r,!1,l)},cn.version="18.3.1-next-f1338f8080-20240426",cn}var tf;function im(){if(tf)return Nc.exports;tf=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(a){console.error(a)}}return n(),Nc.exports=Nx(),Nc.exports}var nf;function Tx(){if(nf)return ns;nf=1;var n=im();return ns.createRoot=n.createRoot,ns.hydrateRoot=n.hydrateRoot,ns}var _x=Tx();function om(n){var a,i,s="";if(typeof n=="string"||typeof n=="number")s+=n;else if(typeof n=="object")if(Array.isArray(n)){var c=n.length;for(a=0;a<c;a++)n[a]&&(i=om(n[a]))&&(s&&(s+=" "),s+=i)}else for(i in n)n[i]&&(s&&(s+=" "),s+=i);return s}function ua(){for(var n,a,i=0,s="",c=arguments.length;i<c;i++)(n=arguments[i])&&(a=om(n))&&(s&&(s+=" "),s+=a);return s}function Rx(n){if(typeof document>"u")return;let a=document.head||document.getElementsByTagName("head")[0],i=document.createElement("style");i.type="text/css",a.firstChild?a.insertBefore(i,a.firstChild):a.appendChild(i),i.styleSheet?i.styleSheet.cssText=n:i.appendChild(document.createTextNode(n))}Rx(`:root{--toastify-color-light: #fff;--toastify-color-dark: #121212;--toastify-color-info: #3498db;--toastify-color-success: #07bc0c;--toastify-color-warning: #f1c40f;--toastify-color-error: hsl(6, 78%, 57%);--toastify-color-transparent: rgba(255, 255, 255, .7);--toastify-icon-color-info: var(--toastify-color-info);--toastify-icon-color-success: var(--toastify-color-success);--toastify-icon-color-warning: var(--toastify-color-warning);--toastify-icon-color-error: var(--toastify-color-error);--toastify-container-width: fit-content;--toastify-toast-width: 320px;--toastify-toast-offset: 16px;--toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));--toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));--toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));--toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));--toastify-toast-background: #fff;--toastify-toast-padding: 14px;--toastify-toast-min-height: 64px;--toastify-toast-max-height: 800px;--toastify-toast-bd-radius: 6px;--toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, .1);--toastify-font-family: sans-serif;--toastify-z-index: 9999;--toastify-text-color-light: #757575;--toastify-text-color-dark: #fff;--toastify-text-color-info: #fff;--toastify-text-color-success: #fff;--toastify-text-color-warning: #fff;--toastify-text-color-error: #fff;--toastify-spinner-color: #616161;--toastify-spinner-color-empty-area: #e0e0e0;--toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);--toastify-color-progress-dark: #bb86fc;--toastify-color-progress-info: var(--toastify-color-info);--toastify-color-progress-success: var(--toastify-color-success);--toastify-color-progress-warning: var(--toastify-color-warning);--toastify-color-progress-error: var(--toastify-color-error);--toastify-color-progress-bgo: .2}.Toastify__toast-container{z-index:var(--toastify-z-index);-webkit-transform:translate3d(0,0,var(--toastify-z-index));position:fixed;width:var(--toastify-container-width);box-sizing:border-box;color:#fff;display:flex;flex-direction:column}.Toastify__toast-container--top-left{top:var(--toastify-toast-top);left:var(--toastify-toast-left)}.Toastify__toast-container--top-center{top:var(--toastify-toast-top);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--top-right{top:var(--toastify-toast-top);right:var(--toastify-toast-right);align-items:end}.Toastify__toast-container--bottom-left{bottom:var(--toastify-toast-bottom);left:var(--toastify-toast-left)}.Toastify__toast-container--bottom-center{bottom:var(--toastify-toast-bottom);left:50%;transform:translate(-50%);align-items:center}.Toastify__toast-container--bottom-right{bottom:var(--toastify-toast-bottom);right:var(--toastify-toast-right);align-items:end}.Toastify__toast{--y: 0;position:relative;touch-action:none;width:var(--toastify-toast-width);min-height:var(--toastify-toast-min-height);box-sizing:border-box;margin-bottom:1rem;padding:var(--toastify-toast-padding);border-radius:var(--toastify-toast-bd-radius);box-shadow:var(--toastify-toast-shadow);max-height:var(--toastify-toast-max-height);font-family:var(--toastify-font-family);z-index:0;display:flex;flex:1 auto;align-items:center;word-break:break-word}@media only screen and (max-width: 480px){.Toastify__toast-container{width:100vw;left:env(safe-area-inset-left);margin:0}.Toastify__toast-container--top-left,.Toastify__toast-container--top-center,.Toastify__toast-container--top-right{top:env(safe-area-inset-top);transform:translate(0)}.Toastify__toast-container--bottom-left,.Toastify__toast-container--bottom-center,.Toastify__toast-container--bottom-right{bottom:env(safe-area-inset-bottom);transform:translate(0)}.Toastify__toast-container--rtl{right:env(safe-area-inset-right);left:initial}.Toastify__toast{--toastify-toast-width: 100%;margin-bottom:0;border-radius:0}}.Toastify__toast-container[data-stacked=true]{width:var(--toastify-toast-width)}.Toastify__toast--stacked{position:absolute;width:100%;transform:translate3d(0,var(--y),0) scale(var(--s));transition:transform .3s}.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,.Toastify__toast--stacked[data-collapsed] .Toastify__close-button{transition:opacity .1s}.Toastify__toast--stacked[data-collapsed=false]{overflow:visible}.Toastify__toast--stacked[data-collapsed=true]:not(:last-child)>*{opacity:0}.Toastify__toast--stacked:after{content:"";position:absolute;left:0;right:0;height:calc(var(--g) * 1px);bottom:100%}.Toastify__toast--stacked[data-pos=top]{top:0}.Toastify__toast--stacked[data-pos=bot]{bottom:0}.Toastify__toast--stacked[data-pos=bot].Toastify__toast--stacked:before{transform-origin:top}.Toastify__toast--stacked[data-pos=top].Toastify__toast--stacked:before{transform-origin:bottom}.Toastify__toast--stacked:before{content:"";position:absolute;left:0;right:0;bottom:0;height:100%;transform:scaleY(3);z-index:-1}.Toastify__toast--rtl{direction:rtl}.Toastify__toast--close-on-click{cursor:pointer}.Toastify__toast-icon{margin-inline-end:10px;width:22px;flex-shrink:0;display:flex}.Toastify--animate{animation-fill-mode:both;animation-duration:.5s}.Toastify--animate-icon{animation-fill-mode:both;animation-duration:.3s}.Toastify__toast-theme--dark{background:var(--toastify-color-dark);color:var(--toastify-text-color-dark)}.Toastify__toast-theme--light,.Toastify__toast-theme--colored.Toastify__toast--default{background:var(--toastify-color-light);color:var(--toastify-text-color-light)}.Toastify__toast-theme--colored.Toastify__toast--info{color:var(--toastify-text-color-info);background:var(--toastify-color-info)}.Toastify__toast-theme--colored.Toastify__toast--success{color:var(--toastify-text-color-success);background:var(--toastify-color-success)}.Toastify__toast-theme--colored.Toastify__toast--warning{color:var(--toastify-text-color-warning);background:var(--toastify-color-warning)}.Toastify__toast-theme--colored.Toastify__toast--error{color:var(--toastify-text-color-error);background:var(--toastify-color-error)}.Toastify__progress-bar-theme--light{background:var(--toastify-color-progress-light)}.Toastify__progress-bar-theme--dark{background:var(--toastify-color-progress-dark)}.Toastify__progress-bar--info{background:var(--toastify-color-progress-info)}.Toastify__progress-bar--success{background:var(--toastify-color-progress-success)}.Toastify__progress-bar--warning{background:var(--toastify-color-progress-warning)}.Toastify__progress-bar--error{background:var(--toastify-color-progress-error)}.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error{background:var(--toastify-color-transparent)}.Toastify__close-button{color:#fff;position:absolute;top:6px;right:6px;background:transparent;outline:none;border:none;padding:0;cursor:pointer;opacity:.7;transition:.3s ease;z-index:1}.Toastify__toast--rtl .Toastify__close-button{left:6px;right:unset}.Toastify__close-button--light{color:#000;opacity:.3}.Toastify__close-button>svg{fill:currentColor;height:16px;width:14px}.Toastify__close-button:hover,.Toastify__close-button:focus{opacity:1}@keyframes Toastify__trackProgress{0%{transform:scaleX(1)}to{transform:scaleX(0)}}.Toastify__progress-bar{position:absolute;bottom:0;left:0;width:100%;height:100%;z-index:1;opacity:.7;transform-origin:left}.Toastify__progress-bar--animated{animation:Toastify__trackProgress linear 1 forwards}.Toastify__progress-bar--controlled{transition:transform .2s}.Toastify__progress-bar--rtl{right:0;left:initial;transform-origin:right;border-bottom-left-radius:initial}.Toastify__progress-bar--wrp{position:absolute;overflow:hidden;bottom:0;left:0;width:100%;height:5px;border-bottom-left-radius:var(--toastify-toast-bd-radius);border-bottom-right-radius:var(--toastify-toast-bd-radius)}.Toastify__progress-bar--wrp[data-hidden=true]{opacity:0}.Toastify__progress-bar--bg{opacity:var(--toastify-color-progress-bgo);width:100%;height:100%}.Toastify__spinner{width:20px;height:20px;box-sizing:border-box;border:2px solid;border-radius:100%;border-color:var(--toastify-spinner-color-empty-area);border-right-color:var(--toastify-spinner-color);animation:Toastify__spin .65s linear infinite}@keyframes Toastify__bounceInRight{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(3000px,0,0)}60%{opacity:1;transform:translate3d(-25px,0,0)}75%{transform:translate3d(10px,0,0)}90%{transform:translate3d(-5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutRight{20%{opacity:1;transform:translate3d(-20px,var(--y),0)}to{opacity:0;transform:translate3d(2000px,var(--y),0)}}@keyframes Toastify__bounceInLeft{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(-3000px,0,0)}60%{opacity:1;transform:translate3d(25px,0,0)}75%{transform:translate3d(-10px,0,0)}90%{transform:translate3d(5px,0,0)}to{transform:none}}@keyframes Toastify__bounceOutLeft{20%{opacity:1;transform:translate3d(20px,var(--y),0)}to{opacity:0;transform:translate3d(-2000px,var(--y),0)}}@keyframes Toastify__bounceInUp{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,3000px,0)}60%{opacity:1;transform:translate3d(0,-20px,0)}75%{transform:translate3d(0,10px,0)}90%{transform:translate3d(0,-5px,0)}to{transform:translateZ(0)}}@keyframes Toastify__bounceOutUp{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,-2000px,0)}}@keyframes Toastify__bounceInDown{0%,60%,75%,90%,to{animation-timing-function:cubic-bezier(.215,.61,.355,1)}0%{opacity:0;transform:translate3d(0,-3000px,0)}60%{opacity:1;transform:translate3d(0,25px,0)}75%{transform:translate3d(0,-10px,0)}90%{transform:translate3d(0,5px,0)}to{transform:none}}@keyframes Toastify__bounceOutDown{20%{transform:translate3d(0,calc(var(--y) - 10px),0)}40%,45%{opacity:1;transform:translate3d(0,calc(var(--y) + 20px),0)}to{opacity:0;transform:translate3d(0,2000px,0)}}.Toastify__bounce-enter--top-left,.Toastify__bounce-enter--bottom-left{animation-name:Toastify__bounceInLeft}.Toastify__bounce-enter--top-right,.Toastify__bounce-enter--bottom-right{animation-name:Toastify__bounceInRight}.Toastify__bounce-enter--top-center{animation-name:Toastify__bounceInDown}.Toastify__bounce-enter--bottom-center{animation-name:Toastify__bounceInUp}.Toastify__bounce-exit--top-left,.Toastify__bounce-exit--bottom-left{animation-name:Toastify__bounceOutLeft}.Toastify__bounce-exit--top-right,.Toastify__bounce-exit--bottom-right{animation-name:Toastify__bounceOutRight}.Toastify__bounce-exit--top-center{animation-name:Toastify__bounceOutUp}.Toastify__bounce-exit--bottom-center{animation-name:Toastify__bounceOutDown}@keyframes Toastify__zoomIn{0%{opacity:0;transform:scale3d(.3,.3,.3)}50%{opacity:1}}@keyframes Toastify__zoomOut{0%{opacity:1}50%{opacity:0;transform:translate3d(0,var(--y),0) scale3d(.3,.3,.3)}to{opacity:0}}.Toastify__zoom-enter{animation-name:Toastify__zoomIn}.Toastify__zoom-exit{animation-name:Toastify__zoomOut}@keyframes Toastify__flipIn{0%{transform:perspective(400px) rotateX(90deg);animation-timing-function:ease-in;opacity:0}40%{transform:perspective(400px) rotateX(-20deg);animation-timing-function:ease-in}60%{transform:perspective(400px) rotateX(10deg);opacity:1}80%{transform:perspective(400px) rotateX(-5deg)}to{transform:perspective(400px)}}@keyframes Toastify__flipOut{0%{transform:translate3d(0,var(--y),0) perspective(400px)}30%{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(-20deg);opacity:1}to{transform:translate3d(0,var(--y),0) perspective(400px) rotateX(90deg);opacity:0}}.Toastify__flip-enter{animation-name:Toastify__flipIn}.Toastify__flip-exit{animation-name:Toastify__flipOut}@keyframes Toastify__slideInRight{0%{transform:translate3d(110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInLeft{0%{transform:translate3d(-110%,0,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInUp{0%{transform:translate3d(0,110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideInDown{0%{transform:translate3d(0,-110%,0);visibility:visible}to{transform:translate3d(0,var(--y),0)}}@keyframes Toastify__slideOutRight{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(110%,var(--y),0)}}@keyframes Toastify__slideOutLeft{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(-110%,var(--y),0)}}@keyframes Toastify__slideOutDown{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,500px,0)}}@keyframes Toastify__slideOutUp{0%{transform:translate3d(0,var(--y),0)}to{visibility:hidden;transform:translate3d(0,-500px,0)}}.Toastify__slide-enter--top-left,.Toastify__slide-enter--bottom-left{animation-name:Toastify__slideInLeft}.Toastify__slide-enter--top-right,.Toastify__slide-enter--bottom-right{animation-name:Toastify__slideInRight}.Toastify__slide-enter--top-center{animation-name:Toastify__slideInDown}.Toastify__slide-enter--bottom-center{animation-name:Toastify__slideInUp}.Toastify__slide-exit--top-left,.Toastify__slide-exit--bottom-left{animation-name:Toastify__slideOutLeft;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-right,.Toastify__slide-exit--bottom-right{animation-name:Toastify__slideOutRight;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--top-center{animation-name:Toastify__slideOutUp;animation-timing-function:ease-in;animation-duration:.3s}.Toastify__slide-exit--bottom-center{animation-name:Toastify__slideOutDown;animation-timing-function:ease-in;animation-duration:.3s}@keyframes Toastify__spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}
`);var Ui=n=>typeof n=="number"&&!isNaN(n),pa=n=>typeof n=="string",gr=n=>typeof n=="function",zx=n=>pa(n)||Ui(n),Hc=n=>pa(n)||gr(n)?n:null,Px=(n,a)=>n===!1||Ui(n)&&n>0?n:a,Wc=n=>T.isValidElement(n)||pa(n)||gr(n)||Ui(n);function Lx(n,a,i=300){let{scrollHeight:s,style:c}=n;requestAnimationFrame(()=>{c.minHeight="initial",c.height=s+"px",c.transition=`all ${i}ms`,requestAnimationFrame(()=>{c.height="0",c.padding="0",c.margin="0",setTimeout(a,i)})})}function Ox({enter:n,exit:a,appendPosition:i=!1,collapse:s=!0,collapseDuration:c=300}){return function({children:d,position:p,preventExitTransition:h,done:m,nodeRef:g,isIn:x,playToast:y}){let w=i?`${n}--${p}`:n,_=i?`${a}--${p}`:a,b=T.useRef(0);return T.useLayoutEffect(()=>{let j=g.current,k=w.split(" "),S=I=>{I.target===g.current&&(y(),j.removeEventListener("animationend",S),j.removeEventListener("animationcancel",S),b.current===0&&I.type!=="animationcancel"&&j.classList.remove(...k))};j.classList.add(...k),j.addEventListener("animationend",S),j.addEventListener("animationcancel",S)},[]),T.useEffect(()=>{let j=g.current,k=()=>{j.removeEventListener("animationend",k),s?Lx(j,m,c):m()};x||(h?k():(b.current=1,j.className+=` ${_}`,j.addEventListener("animationend",k)))},[x]),Qe.createElement(Qe.Fragment,null,d)}}function rf(n,a){return{content:sm(n.content,n.props),containerId:n.props.containerId,id:n.props.toastId,theme:n.props.theme,type:n.props.type,data:n.props.data||{},isLoading:n.props.isLoading,icon:n.props.icon,reason:n.removalReason,status:a}}function sm(n,a,i=!1){return T.isValidElement(n)&&!pa(n.type)?T.cloneElement(n,{closeToast:a.closeToast,toastProps:a,data:a.data,isPaused:i}):gr(n)?n({closeToast:a.closeToast,toastProps:a,data:a.data,isPaused:i}):n}function Ax({closeToast:n,theme:a,ariaLabel:i="close"}){return Qe.createElement("button",{className:`Toastify__close-button Toastify__close-button--${a}`,type:"button",onClick:s=>{s.stopPropagation(),n(!0)},"aria-label":i},Qe.createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},Qe.createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}function Mx({delay:n,isRunning:a,closeToast:i,type:s="default",hide:c,className:d,controlledProgress:p,progress:h,rtl:m,isIn:g,theme:x}){let y=c||p&&h===0,w={animationDuration:`${n}ms`,animationPlayState:a?"running":"paused"};p&&(w.transform=`scaleX(${h})`);let _=ua("Toastify__progress-bar",p?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${x}`,`Toastify__progress-bar--${s}`,{"Toastify__progress-bar--rtl":m}),b=gr(d)?d({rtl:m,type:s,defaultClassName:_}):ua(_,d),j={[p&&h>=1?"onTransitionEnd":"onAnimationEnd"]:p&&h<1?null:()=>{g&&i()}};return Qe.createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":y},Qe.createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${x} Toastify__progress-bar--${s}`}),Qe.createElement("div",{role:"progressbar","aria-hidden":y?"true":"false","aria-label":"notification timer",className:b,style:w,...j}))}var Ix=1,lm=()=>`${Ix++}`;function Dx(n,a,i){let s=1,c=0,d=[],p=[],h=a,m=new Map,g=new Set,x=I=>(g.add(I),()=>g.delete(I)),y=()=>{p=Array.from(m.values()),g.forEach(I=>I())},w=({containerId:I,toastId:F,updateId:Q})=>{let M=I?I!==n:n!==1,R=m.has(F)&&Q==null;return M||R},_=(I,F)=>{m.forEach(Q=>{var M;(F==null||F===Q.props.toastId)&&((M=Q.toggle)==null||M.call(Q,I))})},b=I=>{var F,Q;(Q=(F=I.props)==null?void 0:F.onClose)==null||Q.call(F,I.removalReason),I.isActive=!1},j=I=>{if(I==null)m.forEach(b);else{let F=m.get(I);F&&b(F)}y()},k=()=>{c-=d.length,d=[]},S=I=>{var F,Q;let{toastId:M,updateId:R}=I.props,J=R==null;I.staleId&&m.delete(I.staleId),I.isActive=!0,m.set(M,I),y(),i(rf(I,J?"added":"updated")),J&&((Q=(F=I.props).onOpen)==null||Q.call(F))};return{id:n,props:h,observe:x,toggle:_,removeToast:j,toasts:m,clearQueue:k,buildToast:(I,F)=>{if(w(F))return;let{toastId:Q,updateId:M,data:R,staleId:J,delay:Z}=F,re=M==null;re&&c++;let se={...h,style:h.toastStyle,key:s++,...Object.fromEntries(Object.entries(F).filter(([pe,ce])=>ce!=null)),toastId:Q,updateId:M,data:R,isIn:!1,className:Hc(F.className||h.toastClassName),progressClassName:Hc(F.progressClassName||h.progressClassName),autoClose:F.isLoading?!1:Px(F.autoClose,h.autoClose),closeToast(pe){m.get(Q).removalReason=pe,j(Q)},deleteToast(){let pe=m.get(Q);if(pe!=null){if(i(rf(pe,"removed")),m.delete(Q),c--,c<0&&(c=0),d.length>0){S(d.shift());return}y()}}};se.closeButton=h.closeButton,F.closeButton===!1||Wc(F.closeButton)?se.closeButton=F.closeButton:F.closeButton===!0&&(se.closeButton=Wc(h.closeButton)?h.closeButton:!0);let ue={content:I,props:se,staleId:J};h.limit&&h.limit>0&&c>h.limit&&re?d.push(ue):Ui(Z)?setTimeout(()=>{S(ue)},Z):S(ue)},setProps(I){h=I},setToggle:(I,F)=>{let Q=m.get(I);Q&&(Q.toggle=F)},isToastActive:I=>{var F;return(F=m.get(I))==null?void 0:F.isActive},getSnapshot:()=>p}}var Gt=new Map,Ii=[],Vc=new Set,Fx=n=>Vc.forEach(a=>a(n)),cm=()=>Gt.size>0;function $x(){Ii.forEach(n=>dm(n.content,n.options)),Ii=[]}var Bx=(n,{containerId:a})=>{var i;return(i=Gt.get(a||1))==null?void 0:i.toasts.get(n)};function um(n,a){var i;if(a)return!!((i=Gt.get(a))!=null&&i.isToastActive(n));let s=!1;return Gt.forEach(c=>{c.isToastActive(n)&&(s=!0)}),s}function Ux(n){if(!cm()){Ii=Ii.filter(a=>n!=null&&a.options.toastId!==n);return}if(n==null||zx(n))Gt.forEach(a=>{a.removeToast(n)});else if(n&&("containerId"in n||"id"in n)){let a=Gt.get(n.containerId);a?a.removeToast(n.id):Gt.forEach(i=>{i.removeToast(n.id)})}}var qx=(n={})=>{Gt.forEach(a=>{a.props.limit&&(!n.containerId||a.id===n.containerId)&&a.clearQueue()})};function dm(n,a){Wc(n)&&(cm()||Ii.push({content:n,options:a}),Gt.forEach(i=>{i.buildToast(n,a)}))}function Hx(n){var a;(a=Gt.get(n.containerId||1))==null||a.setToggle(n.id,n.fn)}function pm(n,a){Gt.forEach(i=>{(a==null||!(a!=null&&a.containerId)||(a==null?void 0:a.containerId)===i.id)&&i.toggle(n,a==null?void 0:a.id)})}function Wx(n){let a=n.containerId||1;return{subscribe(i){let s=Dx(a,n,Fx);Gt.set(a,s);let c=s.observe(i);return $x(),()=>{c(),Gt.delete(a)}},setProps(i){var s;(s=Gt.get(a))==null||s.setProps(i)},getSnapshot(){var i;return(i=Gt.get(a))==null?void 0:i.getSnapshot()}}}function Vx(n){return Vc.add(n),()=>{Vc.delete(n)}}function Qx(n){return n&&(pa(n.toastId)||Ui(n.toastId))?n.toastId:lm()}function qi(n,a){return dm(n,a),a.toastId}function _s(n,a){return{...a,type:a&&a.type||n,toastId:Qx(a)}}function Rs(n){return(a,i)=>qi(a,_s(n,i))}function Ce(n,a){return qi(n,_s("default",a))}Ce.loading=(n,a)=>qi(n,_s("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...a}));function Yx(n,{pending:a,error:i,success:s},c){let d;a&&(d=pa(a)?Ce.loading(a,c):Ce.loading(a.render,{...c,...a}));let p={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},h=(g,x,y)=>{if(x==null){Ce.dismiss(d);return}let w={type:g,...p,...c,data:y},_=pa(x)?{render:x}:x;return d?Ce.update(d,{...w,..._}):Ce(_.render,{...w,..._}),y},m=gr(n)?n():n;return m.then(g=>h("success",s,g)).catch(g=>h("error",i,g)),m}Ce.promise=Yx;Ce.success=Rs("success");Ce.info=Rs("info");Ce.error=Rs("error");Ce.warning=Rs("warning");Ce.warn=Ce.warning;Ce.dark=(n,a)=>qi(n,_s("default",{theme:"dark",...a}));function Kx(n){Ux(n)}Ce.dismiss=Kx;Ce.clearWaitingQueue=qx;Ce.isActive=um;Ce.update=(n,a={})=>{let i=Bx(n,a);if(i){let{props:s,content:c}=i,d={delay:100,...s,...a,toastId:a.toastId||n,updateId:lm()};d.toastId!==n&&(d.staleId=n);let p=d.render||c;delete d.render,qi(p,d)}};Ce.done=n=>{Ce.update(n,{progress:1})};Ce.onChange=Vx;Ce.play=n=>pm(!0,n);Ce.pause=n=>pm(!1,n);function Gx(n){var a;let{subscribe:i,getSnapshot:s,setProps:c}=T.useRef(Wx(n)).current;c(n);let d=(a=T.useSyncExternalStore(i,s,s))==null?void 0:a.slice();function p(h){if(!d)return[];let m=new Map;return n.newestOnTop&&d.reverse(),d.forEach(g=>{let{position:x}=g.props;m.has(x)||m.set(x,[]),m.get(x).push(g)}),Array.from(m,g=>h(g[0],g[1]))}return{getToastToRender:p,isToastActive:um,count:d==null?void 0:d.length}}function Xx(n){let[a,i]=T.useState(!1),[s,c]=T.useState(!1),d=T.useRef(null),p=T.useRef({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:h,pauseOnHover:m,closeToast:g,onClick:x,closeOnClick:y}=n;Hx({id:n.toastId,containerId:n.containerId,fn:i}),T.useEffect(()=>{if(n.pauseOnFocusLoss)return w(),()=>{_()}},[n.pauseOnFocusLoss]);function w(){document.hasFocus()||S(),window.addEventListener("focus",k),window.addEventListener("blur",S)}function _(){window.removeEventListener("focus",k),window.removeEventListener("blur",S)}function b(J){if(n.draggable===!0||n.draggable===J.pointerType){I();let Z=d.current;p.canCloseOnClick=!0,p.canDrag=!0,Z.style.transition="none",n.draggableDirection==="x"?(p.start=J.clientX,p.removalDistance=Z.offsetWidth*(n.draggablePercent/100)):(p.start=J.clientY,p.removalDistance=Z.offsetHeight*(n.draggablePercent===80?n.draggablePercent*1.5:n.draggablePercent)/100)}}function j(J){let{top:Z,bottom:re,left:se,right:ue}=d.current.getBoundingClientRect();J.nativeEvent.type!=="touchend"&&n.pauseOnHover&&J.clientX>=se&&J.clientX<=ue&&J.clientY>=Z&&J.clientY<=re?S():k()}function k(){i(!0)}function S(){i(!1)}function I(){p.didMove=!1,document.addEventListener("pointermove",Q),document.addEventListener("pointerup",M)}function F(){document.removeEventListener("pointermove",Q),document.removeEventListener("pointerup",M)}function Q(J){let Z=d.current;if(p.canDrag&&Z){p.didMove=!0,a&&S(),n.draggableDirection==="x"?p.delta=J.clientX-p.start:p.delta=J.clientY-p.start,p.start!==J.clientX&&(p.canCloseOnClick=!1);let re=n.draggableDirection==="x"?`${p.delta}px, var(--y)`:`0, calc(${p.delta}px + var(--y))`;Z.style.transform=`translate3d(${re},0)`,Z.style.opacity=`${1-Math.abs(p.delta/p.removalDistance)}`}}function M(){F();let J=d.current;if(p.canDrag&&p.didMove&&J){if(p.canDrag=!1,Math.abs(p.delta)>p.removalDistance){c(!0),n.closeToast(!0),n.collapseAll();return}J.style.transition="transform 0.2s, opacity 0.2s",J.style.removeProperty("transform"),J.style.removeProperty("opacity")}}let R={onPointerDown:b,onPointerUp:j};return h&&m&&(R.onMouseEnter=S,n.stacked||(R.onMouseLeave=k)),y&&(R.onClick=J=>{x&&x(J),p.canCloseOnClick&&g(!0)}),{playToast:k,pauseToast:S,isRunning:a,preventExitTransition:s,toastRef:d,eventHandlers:R}}var Jx=typeof window<"u"?T.useLayoutEffect:T.useEffect,zs=({theme:n,type:a,isLoading:i,...s})=>Qe.createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:n==="colored"?"currentColor":`var(--toastify-icon-color-${a})`,...s});function Zx(n){return Qe.createElement(zs,{...n},Qe.createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))}function e0(n){return Qe.createElement(zs,{...n},Qe.createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))}function t0(n){return Qe.createElement(zs,{...n},Qe.createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))}function n0(n){return Qe.createElement(zs,{...n},Qe.createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))}function r0(){return Qe.createElement("div",{className:"Toastify__spinner"})}var Qc={info:e0,warning:Zx,success:t0,error:n0,spinner:r0},a0=n=>n in Qc;function i0({theme:n,type:a,isLoading:i,icon:s}){let c=null,d={theme:n,type:a};return s===!1||(gr(s)?c=s({...d,isLoading:i}):T.isValidElement(s)?c=T.cloneElement(s,d):i?c=Qc.spinner():a0(a)&&(c=Qc[a](d))),c}var o0=n=>{let{isRunning:a,preventExitTransition:i,toastRef:s,eventHandlers:c,playToast:d}=Xx(n),{closeButton:p,children:h,autoClose:m,onClick:g,type:x,hideProgressBar:y,closeToast:w,transition:_,position:b,className:j,style:k,progressClassName:S,updateId:I,role:F,progress:Q,rtl:M,toastId:R,deleteToast:J,isIn:Z,isLoading:re,closeOnClick:se,theme:ue,ariaLabel:pe}=n,ce=ua("Toastify__toast",`Toastify__toast-theme--${ue}`,`Toastify__toast--${x}`,{"Toastify__toast--rtl":M},{"Toastify__toast--close-on-click":se}),Te=gr(j)?j({rtl:M,position:b,type:x,defaultClassName:ce}):ua(ce,j),ze=i0(n),we=!!Q||!m,je={closeToast:w,type:x,theme:ue},$=null;return p===!1||(gr(p)?$=p(je):T.isValidElement(p)?$=T.cloneElement(p,je):$=Ax(je)),Qe.createElement(_,{isIn:Z,done:J,position:b,preventExitTransition:i,nodeRef:s,playToast:d},Qe.createElement("div",{id:R,tabIndex:0,onClick:g,"data-in":Z,className:Te,...c,style:k,ref:s,...Z&&{role:F,"aria-label":pe}},ze!=null&&Qe.createElement("div",{className:ua("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!re})},ze),sm(h,n,!a),$,!n.customProgressBar&&Qe.createElement(Mx,{...I&&!we?{key:`p-${I}`}:{},rtl:M,theme:ue,delay:m,isRunning:a,isIn:Z,closeToast:w,hide:y,type:x,className:S,controlledProgress:we,progress:Q||0})))},s0=(n,a=!1)=>({enter:`Toastify--animate Toastify__${n}-enter`,exit:`Toastify--animate Toastify__${n}-exit`,appendPosition:a}),l0=Ox(s0("bounce",!0)),c0={position:"top-right",transition:l0,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:n=>n.altKey&&n.code==="KeyT"};function u0(n){let a={...c0,...n},i=n.stacked,[s,c]=T.useState(!0),d=T.useRef(null),{getToastToRender:p,isToastActive:h,count:m}=Gx(a),{className:g,style:x,rtl:y,containerId:w,hotKeys:_}=a;function b(k){let S=ua("Toastify__toast-container",`Toastify__toast-container--${k}`,{"Toastify__toast-container--rtl":y});return gr(g)?g({position:k,rtl:y,defaultClassName:S}):ua(S,Hc(g))}function j(){i&&(c(!0),Ce.play())}return Jx(()=>{var k;if(i){let S=d.current.querySelectorAll('[data-in="true"]'),I=12,F=(k=a.position)==null?void 0:k.includes("top"),Q=0,M=0;Array.from(S).reverse().forEach((R,J)=>{let Z=R;Z.classList.add("Toastify__toast--stacked"),J>0&&(Z.dataset.collapsed=`${s}`),Z.dataset.pos||(Z.dataset.pos=F?"top":"bot");let re=Q*(s?.2:1)+(s?0:I*J);Z.style.setProperty("--y",`${F?re:re*-1}px`),Z.style.setProperty("--g",`${I}`),Z.style.setProperty("--s",`${1-(s?M:0)}`),Q+=Z.offsetHeight,M+=.025})}},[s,m,i]),T.useEffect(()=>{function k(S){var I;let F=d.current;_(S)&&((I=F.querySelector('[tabIndex="0"]'))==null||I.focus(),c(!1),Ce.pause()),S.key==="Escape"&&(document.activeElement===F||F!=null&&F.contains(document.activeElement))&&(c(!0),Ce.play())}return document.addEventListener("keydown",k),()=>{document.removeEventListener("keydown",k)}},[_]),Qe.createElement("section",{ref:d,className:"Toastify",id:w,onMouseEnter:()=>{i&&(c(!1),Ce.pause())},onMouseLeave:j,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":a["aria-label"]},p((k,S)=>{let I=S.length?{...x}:{...x,pointerEvents:"none"};return Qe.createElement("div",{tabIndex:-1,className:b(k),"data-stacked":i,style:I,key:`c-${k}`},S.map(({content:F,props:Q})=>Qe.createElement(o0,{...Q,stacked:i,collapseAll:j,isIn:h(Q.toastId,Q.containerId),key:`t-${Q.key}`},F)))}))}var _i={},af;function d0(){if(af)return _i;af=1,Object.defineProperty(_i,"__esModule",{value:!0}),_i.parse=p,_i.serialize=g;const n=/^[\u0021-\u003A\u003C\u003E-\u007E]+$/,a=/^[\u0021-\u003A\u003C-\u007E]*$/,i=/^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,s=/^[\u0020-\u003A\u003D-\u007E]*$/,c=Object.prototype.toString,d=(()=>{const w=function(){};return w.prototype=Object.create(null),w})();function p(w,_){const b=new d,j=w.length;if(j<2)return b;const k=(_==null?void 0:_.decode)||x;let S=0;do{const I=w.indexOf("=",S);if(I===-1)break;const F=w.indexOf(";",S),Q=F===-1?j:F;if(I>Q){S=w.lastIndexOf(";",I-1)+1;continue}const M=h(w,S,I),R=m(w,I,M),J=w.slice(M,R);if(b[J]===void 0){let Z=h(w,I+1,Q),re=m(w,Q,Z);const se=k(w.slice(Z,re));b[J]=se}S=Q+1}while(S<j);return b}function h(w,_,b){do{const j=w.charCodeAt(_);if(j!==32&&j!==9)return _}while(++_<b);return b}function m(w,_,b){for(;_>b;){const j=w.charCodeAt(--_);if(j!==32&&j!==9)return _+1}return b}function g(w,_,b){const j=(b==null?void 0:b.encode)||encodeURIComponent;if(!n.test(w))throw new TypeError(`argument name is invalid: ${w}`);const k=j(_);if(!a.test(k))throw new TypeError(`argument val is invalid: ${_}`);let S=w+"="+k;if(!b)return S;if(b.maxAge!==void 0){if(!Number.isInteger(b.maxAge))throw new TypeError(`option maxAge is invalid: ${b.maxAge}`);S+="; Max-Age="+b.maxAge}if(b.domain){if(!i.test(b.domain))throw new TypeError(`option domain is invalid: ${b.domain}`);S+="; Domain="+b.domain}if(b.path){if(!s.test(b.path))throw new TypeError(`option path is invalid: ${b.path}`);S+="; Path="+b.path}if(b.expires){if(!y(b.expires)||!Number.isFinite(b.expires.valueOf()))throw new TypeError(`option expires is invalid: ${b.expires}`);S+="; Expires="+b.expires.toUTCString()}if(b.httpOnly&&(S+="; HttpOnly"),b.secure&&(S+="; Secure"),b.partitioned&&(S+="; Partitioned"),b.priority)switch(typeof b.priority=="string"?b.priority.toLowerCase():void 0){case"low":S+="; Priority=Low";break;case"medium":S+="; Priority=Medium";break;case"high":S+="; Priority=High";break;default:throw new TypeError(`option priority is invalid: ${b.priority}`)}if(b.sameSite)switch(typeof b.sameSite=="string"?b.sameSite.toLowerCase():b.sameSite){case!0:case"strict":S+="; SameSite=Strict";break;case"lax":S+="; SameSite=Lax";break;case"none":S+="; SameSite=None";break;default:throw new TypeError(`option sameSite is invalid: ${b.sameSite}`)}return S}function x(w){if(w.indexOf("%")===-1)return w;try{return decodeURIComponent(w)}catch{return w}}function y(w){return c.call(w)==="[object Date]"}return _i}d0();/**
 * react-router v7.6.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var fm=n=>{throw TypeError(n)},p0=(n,a,i)=>a.has(n)||fm("Cannot "+i),Rc=(n,a,i)=>(p0(n,a,"read from private field"),i?i.call(n):a.get(n)),f0=(n,a,i)=>a.has(n)?fm("Cannot add the same private member more than once"):a instanceof WeakSet?a.add(n):a.set(n,i),of="popstate";function m0(n={}){function a(s,c){let{pathname:d,search:p,hash:h}=s.location;return Di("",{pathname:d,search:p,hash:h},c.state&&c.state.usr||null,c.state&&c.state.key||"default")}function i(s,c){return typeof c=="string"?c:qr(c)}return g0(a,i,null,n)}function Ve(n,a){if(n===!1||n===null||typeof n>"u")throw new Error(a)}function Et(n,a){if(!n){typeof console<"u"&&console.warn(a);try{throw new Error(a)}catch{}}}function h0(){return Math.random().toString(36).substring(2,10)}function sf(n,a){return{usr:n.state,key:n.key,idx:a}}function Di(n,a,i=null,s){return{pathname:typeof n=="string"?n:n.pathname,search:"",hash:"",...typeof a=="string"?Hr(a):a,state:i,key:a&&a.key||s||h0()}}function qr({pathname:n="/",search:a="",hash:i=""}){return a&&a!=="?"&&(n+=a.charAt(0)==="?"?a:"?"+a),i&&i!=="#"&&(n+=i.charAt(0)==="#"?i:"#"+i),n}function Hr(n){let a={};if(n){let i=n.indexOf("#");i>=0&&(a.hash=n.substring(i),n=n.substring(0,i));let s=n.indexOf("?");s>=0&&(a.search=n.substring(s),n=n.substring(0,s)),n&&(a.pathname=n)}return a}function g0(n,a,i,s={}){let{window:c=document.defaultView,v5Compat:d=!1}=s,p=c.history,h="POP",m=null,g=x();g==null&&(g=0,p.replaceState({...p.state,idx:g},""));function x(){return(p.state||{idx:null}).idx}function y(){h="POP";let k=x(),S=k==null?null:k-g;g=k,m&&m({action:h,location:j.location,delta:S})}function w(k,S){h="PUSH";let I=Di(j.location,k,S);g=x()+1;let F=sf(I,g),Q=j.createHref(I);try{p.pushState(F,"",Q)}catch(M){if(M instanceof DOMException&&M.name==="DataCloneError")throw M;c.location.assign(Q)}d&&m&&m({action:h,location:j.location,delta:1})}function _(k,S){h="REPLACE";let I=Di(j.location,k,S);g=x();let F=sf(I,g),Q=j.createHref(I);p.replaceState(F,"",Q),d&&m&&m({action:h,location:j.location,delta:0})}function b(k){return mm(k)}let j={get action(){return h},get location(){return n(c,p)},listen(k){if(m)throw new Error("A history only accepts one active listener");return c.addEventListener(of,y),m=k,()=>{c.removeEventListener(of,y),m=null}},createHref(k){return a(c,k)},createURL:b,encodeLocation(k){let S=b(k);return{pathname:S.pathname,search:S.search,hash:S.hash}},push:w,replace:_,go(k){return p.go(k)}};return j}function mm(n,a=!1){let i="http://localhost";typeof window<"u"&&(i=window.location.origin!=="null"?window.location.origin:window.location.href),Ve(i,"No window.location.(origin|href) available to create URL");let s=typeof n=="string"?n:qr(n);return s=s.replace(/ $/,"%20"),!a&&s.startsWith("//")&&(s=i+s),new URL(s,i)}var Oi,lf=class{constructor(n){if(f0(this,Oi,new Map),n)for(let[a,i]of n)this.set(a,i)}get(n){if(Rc(this,Oi).has(n))return Rc(this,Oi).get(n);if(n.defaultValue!==void 0)return n.defaultValue;throw new Error("No value found for context")}set(n,a){Rc(this,Oi).set(n,a)}};Oi=new WeakMap;var x0=new Set(["lazy","caseSensitive","path","id","index","children"]);function y0(n){return x0.has(n)}var v0=new Set(["lazy","caseSensitive","path","id","index","unstable_middleware","children"]);function w0(n){return v0.has(n)}function b0(n){return n.index===!0}function ys(n,a,i=[],s={}){return n.map((c,d)=>{let p=[...i,String(d)],h=typeof c.id=="string"?c.id:p.join("-");if(Ve(c.index!==!0||!c.children,"Cannot specify children on an index route"),Ve(!s[h],`Found a route id collision on id "${h}".  Route id's must be globally unique within Data Router usages`),b0(c)){let m={...c,...a(c),id:h};return s[h]=m,m}else{let m={...c,...a(c),id:h,children:void 0};return s[h]=m,c.children&&(m.children=ys(c.children,a,p,s)),m}})}function Br(n,a,i="/"){return ds(n,a,i,!1)}function ds(n,a,i,s){let c=typeof a=="string"?Hr(a):a,d=zn(c.pathname||"/",i);if(d==null)return null;let p=hm(n);S0(p);let h=null;for(let m=0;h==null&&m<p.length;++m){let g=O0(d);h=P0(p[m],g,s)}return h}function j0(n,a){let{route:i,pathname:s,params:c}=n;return{id:i.id,pathname:s,params:c,data:a[i.id],handle:i.handle}}function hm(n,a=[],i=[],s=""){let c=(d,p,h)=>{let m={relativePath:h===void 0?d.path||"":h,caseSensitive:d.caseSensitive===!0,childrenIndex:p,route:d};m.relativePath.startsWith("/")&&(Ve(m.relativePath.startsWith(s),`Absolute route path "${m.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),m.relativePath=m.relativePath.slice(s.length));let g=tr([s,m.relativePath]),x=i.concat(m);d.children&&d.children.length>0&&(Ve(d.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${g}".`),hm(d.children,a,x,g)),!(d.path==null&&!d.index)&&a.push({path:g,score:R0(g,d.index),routesMeta:x})};return n.forEach((d,p)=>{var h;if(d.path===""||!((h=d.path)!=null&&h.includes("?")))c(d,p);else for(let m of gm(d.path))c(d,p,m)}),a}function gm(n){let a=n.split("/");if(a.length===0)return[];let[i,...s]=a,c=i.endsWith("?"),d=i.replace(/\?$/,"");if(s.length===0)return c?[d,""]:[d];let p=gm(s.join("/")),h=[];return h.push(...p.map(m=>m===""?d:[d,m].join("/"))),c&&h.push(...p),h.map(m=>n.startsWith("/")&&m===""?"/":m)}function S0(n){n.sort((a,i)=>a.score!==i.score?i.score-a.score:z0(a.routesMeta.map(s=>s.childrenIndex),i.routesMeta.map(s=>s.childrenIndex)))}var k0=/^:[\w-]+$/,C0=3,E0=2,N0=1,T0=10,_0=-2,cf=n=>n==="*";function R0(n,a){let i=n.split("/"),s=i.length;return i.some(cf)&&(s+=_0),a&&(s+=E0),i.filter(c=>!cf(c)).reduce((c,d)=>c+(k0.test(d)?C0:d===""?N0:T0),s)}function z0(n,a){return n.length===a.length&&n.slice(0,-1).every((s,c)=>s===a[c])?n[n.length-1]-a[a.length-1]:0}function P0(n,a,i=!1){let{routesMeta:s}=n,c={},d="/",p=[];for(let h=0;h<s.length;++h){let m=s[h],g=h===s.length-1,x=d==="/"?a:a.slice(d.length)||"/",y=vs({path:m.relativePath,caseSensitive:m.caseSensitive,end:g},x),w=m.route;if(!y&&g&&i&&!s[s.length-1].route.index&&(y=vs({path:m.relativePath,caseSensitive:m.caseSensitive,end:!1},x)),!y)return null;Object.assign(c,y.params),p.push({params:c,pathname:tr([d,y.pathname]),pathnameBase:I0(tr([d,y.pathnameBase])),route:w}),y.pathnameBase!=="/"&&(d=tr([d,y.pathnameBase]))}return p}function vs(n,a){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[i,s]=L0(n.path,n.caseSensitive,n.end),c=a.match(i);if(!c)return null;let d=c[0],p=d.replace(/(.)\/+$/,"$1"),h=c.slice(1);return{params:s.reduce((g,{paramName:x,isOptional:y},w)=>{if(x==="*"){let b=h[w]||"";p=d.slice(0,d.length-b.length).replace(/(.)\/+$/,"$1")}const _=h[w];return y&&!_?g[x]=void 0:g[x]=(_||"").replace(/%2F/g,"/"),g},{}),pathname:d,pathnameBase:p,pattern:n}}function L0(n,a=!1,i=!0){Et(n==="*"||!n.endsWith("*")||n.endsWith("/*"),`Route path "${n}" will be treated as if it were "${n.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/,"/*")}".`);let s=[],c="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(p,h,m)=>(s.push({paramName:h,isOptional:m!=null}),m?"/?([^\\/]+)?":"/([^\\/]+)"));return n.endsWith("*")?(s.push({paramName:"*"}),c+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):i?c+="\\/*$":n!==""&&n!=="/"&&(c+="(?:(?=\\/|$))"),[new RegExp(c,a?void 0:"i"),s]}function O0(n){try{return n.split("/").map(a=>decodeURIComponent(a).replace(/\//g,"%2F")).join("/")}catch(a){return Et(!1,`The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${a}).`),n}}function zn(n,a){if(a==="/")return n;if(!n.toLowerCase().startsWith(a.toLowerCase()))return null;let i=a.endsWith("/")?a.length-1:a.length,s=n.charAt(i);return s&&s!=="/"?null:n.slice(i)||"/"}function A0(n,a="/"){let{pathname:i,search:s="",hash:c=""}=typeof n=="string"?Hr(n):n;return{pathname:i?i.startsWith("/")?i:M0(i,a):a,search:D0(s),hash:F0(c)}}function M0(n,a){let i=a.replace(/\/+$/,"").split("/");return n.split("/").forEach(c=>{c===".."?i.length>1&&i.pop():c!=="."&&i.push(c)}),i.length>1?i.join("/"):"/"}function zc(n,a,i,s){return`Cannot include a '${n}' character in a manually specified \`to.${a}\` field [${JSON.stringify(s)}].  Please separate it out to the \`to.${i}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function xm(n){return n.filter((a,i)=>i===0||a.route.path&&a.route.path.length>0)}function cu(n){let a=xm(n);return a.map((i,s)=>s===a.length-1?i.pathname:i.pathnameBase)}function uu(n,a,i,s=!1){let c;typeof n=="string"?c=Hr(n):(c={...n},Ve(!c.pathname||!c.pathname.includes("?"),zc("?","pathname","search",c)),Ve(!c.pathname||!c.pathname.includes("#"),zc("#","pathname","hash",c)),Ve(!c.search||!c.search.includes("#"),zc("#","search","hash",c)));let d=n===""||c.pathname==="",p=d?"/":c.pathname,h;if(p==null)h=i;else{let y=a.length-1;if(!s&&p.startsWith("..")){let w=p.split("/");for(;w[0]==="..";)w.shift(),y-=1;c.pathname=w.join("/")}h=y>=0?a[y]:"/"}let m=A0(c,h),g=p&&p!=="/"&&p.endsWith("/"),x=(d||p===".")&&i.endsWith("/");return!m.pathname.endsWith("/")&&(g||x)&&(m.pathname+="/"),m}var tr=n=>n.join("/").replace(/\/\/+/g,"/"),I0=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),D0=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,F0=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n,dn=(n,a=302)=>{let i=a;typeof i=="number"?i={status:i}:typeof i.status>"u"&&(i.status=302);let s=new Headers(i.headers);return s.set("Location",n),new Response(null,{...i,headers:s})},ws=class{constructor(n,a,i,s=!1){this.status=n,this.statusText=a||"",this.internal=s,i instanceof Error?(this.data=i.toString(),this.error=i):this.data=i}};function Fi(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}var ym=["POST","PUT","PATCH","DELETE"],$0=new Set(ym),B0=["GET",...ym],U0=new Set(B0),q0=new Set([301,302,303,307,308]),H0=new Set([307,308]),Pc={state:"idle",location:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},W0={state:"idle",data:void 0,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0},Ri={state:"unblocked",proceed:void 0,reset:void 0,location:void 0},du=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,V0=n=>({hasErrorBoundary:!!n.hasErrorBoundary}),vm="remix-router-transitions",wm=Symbol("ResetLoaderData");function Q0(n){const a=n.window?n.window:typeof window<"u"?window:void 0,i=typeof a<"u"&&typeof a.document<"u"&&typeof a.document.createElement<"u";Ve(n.routes.length>0,"You must provide a non-empty routes array to createRouter");let s=n.hydrationRouteProperties||[],c=n.mapRouteProperties||V0,d={},p=ys(n.routes,c,void 0,d),h,m=n.basename||"/",g=n.dataStrategy||J0,x={unstable_middleware:!1,...n.future},y=null,w=new Set,_=null,b=null,j=null,k=n.hydrationData!=null,S=Br(p,n.history.location,m),I=!1,F=null,Q;if(S==null&&!n.patchRoutesOnNavigation){let P=Rn(404,{pathname:n.history.location.pathname}),{matches:B,route:Y}=bf(p);Q=!0,S=B,F={[Y.id]:P}}else if(S&&!n.hydrationData&&ir(S,p,n.history.location.pathname).active&&(S=null),S)if(S.some(P=>P.route.lazy))Q=!1;else if(!S.some(P=>P.route.loader))Q=!0;else{let P=n.hydrationData?n.hydrationData.loaderData:null,B=n.hydrationData?n.hydrationData.errors:null;if(B){let Y=S.findIndex(ne=>B[ne.route.id]!==void 0);Q=S.slice(0,Y+1).every(ne=>!Kc(ne.route,P,B))}else Q=S.every(Y=>!Kc(Y.route,P,B))}else{Q=!1,S=[];let P=ir(null,p,n.history.location.pathname);P.active&&P.matches&&(I=!0,S=P.matches)}let M,R={historyAction:n.history.action,location:n.history.location,matches:S,initialized:Q,navigation:Pc,restoreScrollPosition:n.hydrationData!=null?!1:null,preventScrollReset:!1,revalidation:"idle",loaderData:n.hydrationData&&n.hydrationData.loaderData||{},actionData:n.hydrationData&&n.hydrationData.actionData||null,errors:n.hydrationData&&n.hydrationData.errors||F,fetchers:new Map,blockers:new Map},J="POP",Z=!1,re,se=!1,ue=new Map,pe=null,ce=!1,Te=!1,ze=new Set,we=new Map,je=0,$=-1,U=new Map,A=new Set,C=new Map,z=new Map,V=new Set,O=new Map,H,N=null;function ie(){if(y=n.history.listen(({action:P,location:B,delta:Y})=>{if(H){H(),H=void 0;return}Et(O.size===0||Y!=null,"You are trying to use a blocker on a POP navigation to a location that was not created by @remix-run/router. This will fail silently in production. This can happen if you are navigating outside the router via `window.history.pushState`/`window.location.hash` instead of using router navigation APIs.  This can also happen if you are using createHashRouter and the user manually changes the URL.");let ne=jn({currentLocation:R.location,nextLocation:B,historyAction:P});if(ne&&Y!=null){let le=new Promise(Ne=>{H=Ne});n.history.go(Y*-1),Wn(ne,{state:"blocked",location:B,proceed(){Wn(ne,{state:"proceeding",proceed:void 0,reset:void 0,location:B}),le.then(()=>n.history.go(Y))},reset(){let Ne=new Map(R.blockers);Ne.set(ne,Ri),de({blockers:Ne})}});return}return Fe(P,B)}),i){c1(a,ue);let P=()=>u1(a,ue);a.addEventListener("pagehide",P),pe=()=>a.removeEventListener("pagehide",P)}return R.initialized||Fe("POP",R.location,{initialHydration:!0}),M}function X(){y&&y(),pe&&pe(),w.clear(),re&&re.abort(),R.fetchers.forEach((P,B)=>rr(B)),R.blockers.forEach((P,B)=>Ln(B))}function he(P){return w.add(P),()=>w.delete(P)}function de(P,B={}){R={...R,...P};let Y=[],ne=[];R.fetchers.forEach((le,Ne)=>{le.state==="idle"&&(V.has(Ne)?Y.push(Ne):ne.push(Ne))}),V.forEach(le=>{!R.fetchers.has(le)&&!we.has(le)&&Y.push(le)}),[...w].forEach(le=>le(R,{deletedFetchers:Y,viewTransitionOpts:B.viewTransitionOpts,flushSync:B.flushSync===!0})),Y.forEach(le=>rr(le)),ne.forEach(le=>R.fetchers.delete(le))}function Ee(P,B,{flushSync:Y}={}){var ge,Me;let ne=R.actionData!=null&&R.navigation.formMethod!=null&&wn(R.navigation.formMethod)&&R.navigation.state==="loading"&&((ge=P.state)==null?void 0:ge._isRedirect)!==!0,le;B.actionData?Object.keys(B.actionData).length>0?le=B.actionData:le=null:ne?le=R.actionData:le=null;let Ne=B.loaderData?vf(R.loaderData,B.loaderData,B.matches||[],B.errors):R.loaderData,Re=R.blockers;Re.size>0&&(Re=new Map(Re),Re.forEach((_e,De)=>Re.set(De,Ri)));let fe=Z===!0||R.navigation.formMethod!=null&&wn(R.navigation.formMethod)&&((Me=P.state)==null?void 0:Me._isRedirect)!==!0;h&&(p=h,h=void 0),ce||J==="POP"||(J==="PUSH"?n.history.push(P,P.state):J==="REPLACE"&&n.history.replace(P,P.state));let Se;if(J==="POP"){let _e=ue.get(R.location.pathname);_e&&_e.has(P.pathname)?Se={currentLocation:R.location,nextLocation:P}:ue.has(P.pathname)&&(Se={currentLocation:P,nextLocation:R.location})}else if(se){let _e=ue.get(R.location.pathname);_e?_e.add(P.pathname):(_e=new Set([P.pathname]),ue.set(R.location.pathname,_e)),Se={currentLocation:R.location,nextLocation:P}}de({...B,actionData:le,loaderData:Ne,historyAction:J,location:P,initialized:!0,navigation:Pc,revalidation:"idle",restoreScrollPosition:Wr(P,B.matches||R.matches),preventScrollReset:fe,blockers:Re},{viewTransitionOpts:Se,flushSync:Y===!0}),J="POP",Z=!1,se=!1,ce=!1,Te=!1,N==null||N.resolve(),N=null}async function be(P,B){if(typeof P=="number"){n.history.go(P);return}let Y=Yc(R.location,R.matches,m,P,B==null?void 0:B.fromRouteId,B==null?void 0:B.relative),{path:ne,submission:le,error:Ne}=uf(!1,Y,B),Re=R.location,fe=Di(R.location,ne,B&&B.state);fe={...fe,...n.history.encodeLocation(fe)};let Se=B&&B.replace!=null?B.replace:void 0,ge="PUSH";Se===!0?ge="REPLACE":Se===!1||le!=null&&wn(le.formMethod)&&le.formAction===R.location.pathname+R.location.search&&(ge="REPLACE");let Me=B&&"preventScrollReset"in B?B.preventScrollReset===!0:void 0,_e=(B&&B.flushSync)===!0,De=jn({currentLocation:Re,nextLocation:fe,historyAction:ge});if(De){Wn(De,{state:"blocked",location:fe,proceed(){Wn(De,{state:"proceeding",proceed:void 0,reset:void 0,location:fe}),be(P,B)},reset(){let Ke=new Map(R.blockers);Ke.set(De,Ri),de({blockers:Ke})}});return}await Fe(ge,fe,{submission:le,pendingError:Ne,preventScrollReset:Me,replace:B&&B.replace,enableViewTransition:B&&B.viewTransition,flushSync:_e})}function Je(){N||(N=d1()),tt(),de({revalidation:"loading"});let P=N.promise;return R.navigation.state==="submitting"?P:R.navigation.state==="idle"?(Fe(R.historyAction,R.location,{startUninterruptedRevalidation:!0}),P):(Fe(J||R.historyAction,R.navigation.location,{overrideNavigation:R.navigation,enableViewTransition:se===!0}),P)}async function Fe(P,B,Y){re&&re.abort(),re=null,J=P,ce=(Y&&Y.startUninterruptedRevalidation)===!0,Qn(R.location,R.matches),Z=(Y&&Y.preventScrollReset)===!0,se=(Y&&Y.enableViewTransition)===!0;let ne=h||p,le=Y&&Y.overrideNavigation,Ne=Y!=null&&Y.initialHydration&&R.matches&&R.matches.length>0&&!I?R.matches:Br(ne,B,m),Re=(Y&&Y.flushSync)===!0;if(Ne&&R.initialized&&!Te&&a1(R.location,B)&&!(Y&&Y.submission&&wn(Y.submission.formMethod))){Ee(B,{matches:Ne},{flushSync:Re});return}let fe=ir(Ne,ne,B.pathname);if(fe.active&&fe.matches&&(Ne=fe.matches),!Ne){let{error:Nt,notFoundMatches:Qt,route:Ye}=at(B.pathname);Ee(B,{matches:Qt,loaderData:{},errors:{[Ye.id]:Nt}},{flushSync:Re});return}re=new AbortController;let Se=Ba(n.history,B,re.signal,Y&&Y.submission),ge=new lf(n.unstable_getContext?await n.unstable_getContext():void 0),Me;if(Y&&Y.pendingError)Me=[sa(Ne).route.id,{type:"error",error:Y.pendingError}];else if(Y&&Y.submission&&wn(Y.submission.formMethod)){let Nt=await Pe(Se,B,Y.submission,Ne,ge,fe.active,Y&&Y.initialHydration===!0,{replace:Y.replace,flushSync:Re});if(Nt.shortCircuited)return;if(Nt.pendingActionResult){let[Qt,Ye]=Nt.pendingActionResult;if(vn(Ye)&&Fi(Ye.error)&&Ye.error.status===404){re=null,Ee(B,{matches:Nt.matches,loaderData:{},errors:{[Qt]:Ye.error}});return}}Ne=Nt.matches||Ne,Me=Nt.pendingActionResult,le=Lc(B,Y.submission),Re=!1,fe.active=!1,Se=Ba(n.history,Se.url,Se.signal)}let{shortCircuited:_e,matches:De,loaderData:Ke,errors:ht}=await $e(Se,B,Ne,ge,fe.active,le,Y&&Y.submission,Y&&Y.fetcherSubmission,Y&&Y.replace,Y&&Y.initialHydration===!0,Re,Me);_e||(re=null,Ee(B,{matches:De||Ne,...wf(Me),loaderData:Ke,errors:ht}))}async function Pe(P,B,Y,ne,le,Ne,Re,fe={}){tt();let Se=s1(B,Y);if(de({navigation:Se},{flushSync:fe.flushSync===!0}),Ne){let _e=await Yn(ne,B.pathname,P.signal);if(_e.type==="aborted")return{shortCircuited:!0};if(_e.type==="error"){let De=sa(_e.partialMatches).route.id;return{matches:_e.partialMatches,pendingActionResult:[De,{type:"error",error:_e.error}]}}else if(_e.matches)ne=_e.matches;else{let{notFoundMatches:De,error:Ke,route:ht}=at(B.pathname);return{matches:De,pendingActionResult:[ht.id,{type:"error",error:Ke}]}}}let ge,Me=Ai(ne,B);if(!Me.route.action&&!Me.route.lazy)ge={type:"error",error:Rn(405,{method:P.method,pathname:B.pathname,routeId:Me.route.id})};else{let _e=qa(c,d,P,ne,Me,Re?[]:s,le),De=await dt(P,_e,le,null);if(ge=De[Me.route.id],!ge){for(let Ke of ne)if(De[Ke.route.id]){ge=De[Ke.route.id];break}}if(P.signal.aborted)return{shortCircuited:!0}}if(la(ge)){let _e;return fe&&fe.replace!=null?_e=fe.replace:_e=gf(ge.response.headers.get("Location"),new URL(P.url),m)===R.location.pathname+R.location.search,await jt(P,ge,!0,{submission:Y,replace:_e}),{shortCircuited:!0}}if(vn(ge)){let _e=sa(ne,Me.route.id);return(fe&&fe.replace)!==!0&&(J="PUSH"),{matches:ne,pendingActionResult:[_e.route.id,ge,Me.route.id]}}return{matches:ne,pendingActionResult:[Me.route.id,ge]}}async function $e(P,B,Y,ne,le,Ne,Re,fe,Se,ge,Me,_e){let De=Ne||Lc(B,Re),Ke=Re||fe||Sf(De),ht=!ce&&!ge;if(le){if(ht){let tn=Ue(_e);de({navigation:De,...tn!==void 0?{actionData:tn}:{}},{flushSync:Me})}let Ge=await Yn(Y,B.pathname,P.signal);if(Ge.type==="aborted")return{shortCircuited:!0};if(Ge.type==="error"){let tn=sa(Ge.partialMatches).route.id;return{matches:Ge.partialMatches,loaderData:{},errors:{[tn]:Ge.error}}}else if(Ge.matches)Y=Ge.matches;else{let{error:tn,notFoundMatches:An,route:or}=at(B.pathname);return{matches:An,loaderData:{},errors:{[or.id]:tn}}}}let Nt=h||p,{dsMatches:Qt,revalidatingFetchers:Ye}=df(P,ne,c,d,n.history,R,Y,Ke,B,ge?[]:s,ge===!0,Te,ze,V,C,A,Nt,m,n.patchRoutesOnNavigation!=null,_e);if($=++je,!n.dataStrategy&&!Qt.some(Ge=>Ge.shouldLoad)&&Ye.length===0){let Ge=yr();return Ee(B,{matches:Y,loaderData:{},errors:_e&&vn(_e[1])?{[_e[0]]:_e[1].error}:null,...wf(_e),...Ge?{fetchers:new Map(R.fetchers)}:{}},{flushSync:Me}),{shortCircuited:!0}}if(ht){let Ge={};if(!le){Ge.navigation=De;let tn=Ue(_e);tn!==void 0&&(Ge.actionData=tn)}Ye.length>0&&(Ge.fetchers=st(Ye)),de(Ge,{flushSync:Me})}Ye.forEach(Ge=>{Mt(Ge.key),Ge.controller&&we.set(Ge.key,Ge.controller)});let vr=()=>Ye.forEach(Ge=>Mt(Ge.key));re&&re.signal.addEventListener("abort",vr);let{loaderResults:Kn,fetcherResults:wr}=await Le(Qt,Ye,P,ne);if(P.signal.aborted)return{shortCircuited:!0};re&&re.signal.removeEventListener("abort",vr),Ye.forEach(Ge=>we.delete(Ge.key));let en=rs(Kn);if(en)return await jt(P,en.result,!0,{replace:Se}),{shortCircuited:!0};if(en=rs(wr),en)return A.add(en.key),await jt(P,en.result,!0,{replace:Se}),{shortCircuited:!0};let{loaderData:Qr,errors:it}=yf(R,Y,Kn,_e,Ye,wr);ge&&R.errors&&(it={...R.errors,...it});let Ya=yr(),On=Hn($),Yr=Ya||On||Ye.length>0;return{matches:Y,loaderData:Qr,errors:it,...Yr?{fetchers:new Map(R.fetchers)}:{}}}function Ue(P){if(P&&!vn(P[1]))return{[P[0]]:P[1].data};if(R.actionData)return Object.keys(R.actionData).length===0?null:R.actionData}function st(P){return P.forEach(B=>{let Y=R.fetchers.get(B.key),ne=zi(void 0,Y?Y.data:void 0);R.fetchers.set(B.key,ne)}),new Map(R.fetchers)}async function Jt(P,B,Y,ne){Mt(P);let le=(ne&&ne.flushSync)===!0,Ne=h||p,Re=Yc(R.location,R.matches,m,Y,B,ne==null?void 0:ne.relative),fe=Br(Ne,Re,m),Se=ir(fe,Ne,Re);if(Se.active&&Se.matches&&(fe=Se.matches),!fe){St(P,B,Rn(404,{pathname:Re}),{flushSync:le});return}let{path:ge,submission:Me,error:_e}=uf(!0,Re,ne);if(_e){St(P,B,_e,{flushSync:le});return}let De=Ai(fe,ge),Ke=new lf(n.unstable_getContext?await n.unstable_getContext():void 0),ht=(ne&&ne.preventScrollReset)===!0;if(Me&&wn(Me.formMethod)){await Ze(P,B,ge,De,fe,Ke,Se.active,le,ht,Me);return}C.set(P,{routeId:B,path:ge}),await Ft(P,B,ge,De,fe,Ke,Se.active,le,ht,Me)}async function Ze(P,B,Y,ne,le,Ne,Re,fe,Se,ge){tt(),C.delete(P);function Me(gt){if(!gt.route.action&&!gt.route.lazy){let Pt=Rn(405,{method:ge.formMethod,pathname:Y,routeId:B});return St(P,B,Pt,{flushSync:fe}),!0}return!1}if(!Re&&Me(ne))return;let _e=R.fetchers.get(P);zt(P,l1(ge,_e),{flushSync:fe});let De=new AbortController,Ke=Ba(n.history,Y,De.signal,ge);if(Re){let gt=await Yn(le,Y,Ke.signal,P);if(gt.type==="aborted")return;if(gt.type==="error"){St(P,B,gt.error,{flushSync:fe});return}else if(gt.matches){if(le=gt.matches,ne=Ai(le,Y),Me(ne))return}else{St(P,B,Rn(404,{pathname:Y}),{flushSync:fe});return}}we.set(P,De);let ht=je,Nt=qa(c,d,Ke,le,ne,s,Ne),Ye=(await dt(Ke,Nt,Ne,P))[ne.route.id];if(Ke.signal.aborted){we.get(P)===De&&we.delete(P);return}if(V.has(P)){if(la(Ye)||vn(Ye)){zt(P,$r(void 0));return}}else{if(la(Ye))if(we.delete(P),$>ht){zt(P,$r(void 0));return}else return A.add(P),zt(P,zi(ge)),jt(Ke,Ye,!1,{fetcherSubmission:ge,preventScrollReset:Se});if(vn(Ye)){St(P,B,Ye.error);return}}let vr=R.navigation.location||R.location,Kn=Ba(n.history,vr,De.signal),wr=h||p,en=R.navigation.state!=="idle"?Br(wr,R.navigation.location,m):R.matches;Ve(en,"Didn't find any matches after fetcher action");let Qr=++je;U.set(P,Qr);let it=zi(ge,Ye.data);R.fetchers.set(P,it);let{dsMatches:Ya,revalidatingFetchers:On}=df(Kn,Ne,c,d,n.history,R,en,ge,vr,s,!1,Te,ze,V,C,A,wr,m,n.patchRoutesOnNavigation!=null,[ne.route.id,Ye]);On.filter(gt=>gt.key!==P).forEach(gt=>{let Pt=gt.key,Xi=R.fetchers.get(Pt),Ws=zi(void 0,Xi?Xi.data:void 0);R.fetchers.set(Pt,Ws),Mt(Pt),gt.controller&&we.set(Pt,gt.controller)}),de({fetchers:new Map(R.fetchers)});let Yr=()=>On.forEach(gt=>Mt(gt.key));De.signal.addEventListener("abort",Yr);let{loaderResults:Ge,fetcherResults:tn}=await Le(Ya,On,Kn,Ne);if(De.signal.aborted)return;if(De.signal.removeEventListener("abort",Yr),U.delete(P),we.delete(P),On.forEach(gt=>we.delete(gt.key)),R.fetchers.has(P)){let gt=$r(Ye.data);R.fetchers.set(P,gt)}let An=rs(Ge);if(An)return jt(Kn,An.result,!1,{preventScrollReset:Se});if(An=rs(tn),An)return A.add(An.key),jt(Kn,An.result,!1,{preventScrollReset:Se});let{loaderData:or,errors:nn}=yf(R,en,Ge,void 0,On,tn);Hn(Qr),R.navigation.state==="loading"&&Qr>$?(Ve(J,"Expected pending action"),re&&re.abort(),Ee(R.navigation.location,{matches:en,loaderData:or,errors:nn,fetchers:new Map(R.fetchers)})):(de({errors:nn,loaderData:vf(R.loaderData,or,en,nn),fetchers:new Map(R.fetchers)}),Te=!1)}async function Ft(P,B,Y,ne,le,Ne,Re,fe,Se,ge){let Me=R.fetchers.get(P);zt(P,zi(ge,Me?Me.data:void 0),{flushSync:fe});let _e=new AbortController,De=Ba(n.history,Y,_e.signal);if(Re){let Ye=await Yn(le,Y,De.signal,P);if(Ye.type==="aborted")return;if(Ye.type==="error"){St(P,B,Ye.error,{flushSync:fe});return}else if(Ye.matches)le=Ye.matches,ne=Ai(le,Y);else{St(P,B,Rn(404,{pathname:Y}),{flushSync:fe});return}}we.set(P,_e);let Ke=je,ht=qa(c,d,De,le,ne,s,Ne),Qt=(await dt(De,ht,Ne,P))[ne.route.id];if(we.get(P)===_e&&we.delete(P),!De.signal.aborted){if(V.has(P)){zt(P,$r(void 0));return}if(la(Qt))if($>Ke){zt(P,$r(void 0));return}else{A.add(P),await jt(De,Qt,!1,{preventScrollReset:Se});return}if(vn(Qt)){St(P,B,Qt.error);return}zt(P,$r(Qt.data))}}async function jt(P,B,Y,{submission:ne,fetcherSubmission:le,preventScrollReset:Ne,replace:Re}={}){B.response.headers.has("X-Remix-Revalidate")&&(Te=!0);let fe=B.response.headers.get("Location");Ve(fe,"Expected a Location header on the redirect Response"),fe=gf(fe,new URL(P.url),m);let Se=Di(R.location,fe,{_isRedirect:!0});if(i){let ht=!1;if(B.response.headers.has("X-Remix-Reload-Document"))ht=!0;else if(du.test(fe)){const Nt=mm(fe,!0);ht=Nt.origin!==a.location.origin||zn(Nt.pathname,m)==null}if(ht){Re?a.location.replace(fe):a.location.assign(fe);return}}re=null;let ge=Re===!0||B.response.headers.has("X-Remix-Replace")?"REPLACE":"PUSH",{formMethod:Me,formAction:_e,formEncType:De}=R.navigation;!ne&&!le&&Me&&_e&&De&&(ne=Sf(R.navigation));let Ke=ne||le;if(H0.has(B.response.status)&&Ke&&wn(Ke.formMethod))await Fe(ge,Se,{submission:{...Ke,formAction:fe},preventScrollReset:Ne||Z,enableViewTransition:Y?se:void 0});else{let ht=Lc(Se,ne);await Fe(ge,Se,{overrideNavigation:ht,fetcherSubmission:le,preventScrollReset:Ne||Z,enableViewTransition:Y?se:void 0})}}async function dt(P,B,Y,ne){let le,Ne={};try{le=await Z0(g,P,B,ne,Y,!1)}catch(Re){return B.filter(fe=>fe.shouldLoad).forEach(fe=>{Ne[fe.route.id]={type:"error",error:Re}}),Ne}if(P.signal.aborted)return Ne;for(let[Re,fe]of Object.entries(le))if(i1(fe)){let Se=fe.result;Ne[Re]={type:"redirect",response:n1(Se,P,Re,B,m)}}else Ne[Re]=await t1(fe);return Ne}async function Le(P,B,Y,ne){let le=dt(Y,P,ne,null),Ne=Promise.all(B.map(async Se=>{if(Se.matches&&Se.match&&Se.request&&Se.controller){let Me=(await dt(Se.request,Se.matches,ne,Se.key))[Se.match.route.id];return{[Se.key]:Me}}else return Promise.resolve({[Se.key]:{type:"error",error:Rn(404,{pathname:Se.path})}})})),Re=await le,fe=(await Ne).reduce((Se,ge)=>Object.assign(Se,ge),{});return{loaderResults:Re,fetcherResults:fe}}function tt(){Te=!0,C.forEach((P,B)=>{we.has(B)&&ze.add(B),Mt(B)})}function zt(P,B,Y={}){R.fetchers.set(P,B),de({fetchers:new Map(R.fetchers)},{flushSync:(Y&&Y.flushSync)===!0})}function St(P,B,Y,ne={}){let le=sa(R.matches,B);rr(P),de({errors:{[le.route.id]:Y},fetchers:new Map(R.fetchers)},{flushSync:(ne&&ne.flushSync)===!0})}function kt(P){return z.set(P,(z.get(P)||0)+1),V.has(P)&&V.delete(P),R.fetchers.get(P)||W0}function rr(P){let B=R.fetchers.get(P);we.has(P)&&!(B&&B.state==="loading"&&U.has(P))&&Mt(P),C.delete(P),U.delete(P),A.delete(P),V.delete(P),ze.delete(P),R.fetchers.delete(P)}function bn(P){let B=(z.get(P)||0)-1;B<=0?(z.delete(P),V.add(P)):z.set(P,B),de({fetchers:new Map(R.fetchers)})}function Mt(P){let B=we.get(P);B&&(B.abort(),we.delete(P))}function ar(P){for(let B of P){let Y=kt(B),ne=$r(Y.data);R.fetchers.set(B,ne)}}function yr(){let P=[],B=!1;for(let Y of A){let ne=R.fetchers.get(Y);Ve(ne,`Expected fetcher: ${Y}`),ne.state==="loading"&&(A.delete(Y),P.push(Y),B=!0)}return ar(P),B}function Hn(P){let B=[];for(let[Y,ne]of U)if(ne<P){let le=R.fetchers.get(Y);Ve(le,`Expected fetcher: ${Y}`),le.state==="loading"&&(Mt(Y),U.delete(Y),B.push(Y))}return ar(B),B.length>0}function xa(P,B){let Y=R.blockers.get(P)||Ri;return O.get(P)!==B&&O.set(P,B),Y}function Ln(P){R.blockers.delete(P),O.delete(P)}function Wn(P,B){let Y=R.blockers.get(P)||Ri;Ve(Y.state==="unblocked"&&B.state==="blocked"||Y.state==="blocked"&&B.state==="blocked"||Y.state==="blocked"&&B.state==="proceeding"||Y.state==="blocked"&&B.state==="unblocked"||Y.state==="proceeding"&&B.state==="unblocked",`Invalid blocker state transition: ${Y.state} -> ${B.state}`);let ne=new Map(R.blockers);ne.set(P,B),de({blockers:ne})}function jn({currentLocation:P,nextLocation:B,historyAction:Y}){if(O.size===0)return;O.size>1&&Et(!1,"A router only supports one blocker at a time");let ne=Array.from(O.entries()),[le,Ne]=ne[ne.length-1],Re=R.blockers.get(le);if(!(Re&&Re.state==="proceeding")&&Ne({currentLocation:P,nextLocation:B,historyAction:Y}))return le}function at(P){let B=Rn(404,{pathname:P}),Y=h||p,{matches:ne,route:le}=bf(Y);return{notFoundMatches:ne,route:le,error:B}}function Vn(P,B,Y){if(_=P,j=B,b=Y||null,!k&&R.navigation===Pc){k=!0;let ne=Wr(R.location,R.matches);ne!=null&&de({restoreScrollPosition:ne})}return()=>{_=null,j=null,b=null}}function Zt(P,B){return b&&b(P,B.map(ne=>j0(ne,R.loaderData)))||P.key}function Qn(P,B){if(_&&j){let Y=Zt(P,B);_[Y]=j()}}function Wr(P,B){if(_){let Y=Zt(P,B),ne=_[Y];if(typeof ne=="number")return ne}return null}function ir(P,B,Y){if(n.patchRoutesOnNavigation)if(P){if(Object.keys(P[0].params).length>0)return{active:!0,matches:ds(B,Y,m,!0)}}else return{active:!0,matches:ds(B,Y,m,!0)||[]};return{active:!1,matches:null}}async function Yn(P,B,Y,ne){if(!n.patchRoutesOnNavigation)return{type:"success",matches:P};let le=P;for(;;){let Ne=h==null,Re=h||p,fe=d;try{await n.patchRoutesOnNavigation({signal:Y,path:B,matches:le,fetcherKey:ne,patch:(Me,_e)=>{Y.aborted||pf(Me,_e,Re,fe,c)}})}catch(Me){return{type:"error",error:Me,partialMatches:le}}finally{Ne&&!Y.aborted&&(p=[...p])}if(Y.aborted)return{type:"aborted"};let Se=Br(Re,B,m);if(Se)return{type:"success",matches:Se};let ge=ds(Re,B,m,!0);if(!ge||le.length===ge.length&&le.every((Me,_e)=>Me.route.id===ge[_e].route.id))return{type:"success",matches:null};le=ge}}function ya(P){d={},h=ys(P,c,void 0,d)}function Vr(P,B){let Y=h==null;pf(P,B,h||p,d,c),Y&&(p=[...p],de({}))}return M={get basename(){return m},get future(){return x},get state(){return R},get routes(){return p},get window(){return a},initialize:ie,subscribe:he,enableScrollRestoration:Vn,navigate:be,fetch:Jt,revalidate:Je,createHref:P=>n.history.createHref(P),encodeLocation:P=>n.history.encodeLocation(P),getFetcher:kt,deleteFetcher:bn,dispose:X,getBlocker:xa,deleteBlocker:Ln,patchRoutes:Vr,_internalFetchControllers:we,_internalSetRoutes:ya},M}function Y0(n){return n!=null&&("formData"in n&&n.formData!=null||"body"in n&&n.body!==void 0)}function Yc(n,a,i,s,c,d){let p,h;if(c){p=[];for(let g of a)if(p.push(g),g.route.id===c){h=g;break}}else p=a,h=a[a.length-1];let m=uu(s||".",cu(p),zn(n.pathname,i)||n.pathname,d==="path");if(s==null&&(m.search=n.search,m.hash=n.hash),(s==null||s===""||s===".")&&h){let g=pu(m.search);if(h.route.index&&!g)m.search=m.search?m.search.replace(/^\?/,"?index&"):"?index";else if(!h.route.index&&g){let x=new URLSearchParams(m.search),y=x.getAll("index");x.delete("index"),y.filter(_=>_).forEach(_=>x.append("index",_));let w=x.toString();m.search=w?`?${w}`:""}}return i!=="/"&&(m.pathname=m.pathname==="/"?i:tr([i,m.pathname])),qr(m)}function uf(n,a,i){if(!i||!Y0(i))return{path:a};if(i.formMethod&&!o1(i.formMethod))return{path:a,error:Rn(405,{method:i.formMethod})};let s=()=>({path:a,error:Rn(400,{type:"invalid-body"})}),d=(i.formMethod||"get").toUpperCase(),p=Em(a);if(i.body!==void 0){if(i.formEncType==="text/plain"){if(!wn(d))return s();let y=typeof i.body=="string"?i.body:i.body instanceof FormData||i.body instanceof URLSearchParams?Array.from(i.body.entries()).reduce((w,[_,b])=>`${w}${_}=${b}
`,""):String(i.body);return{path:a,submission:{formMethod:d,formAction:p,formEncType:i.formEncType,formData:void 0,json:void 0,text:y}}}else if(i.formEncType==="application/json"){if(!wn(d))return s();try{let y=typeof i.body=="string"?JSON.parse(i.body):i.body;return{path:a,submission:{formMethod:d,formAction:p,formEncType:i.formEncType,formData:void 0,json:y,text:void 0}}}catch{return s()}}}Ve(typeof FormData=="function","FormData is not available in this environment");let h,m;if(i.formData)h=Xc(i.formData),m=i.formData;else if(i.body instanceof FormData)h=Xc(i.body),m=i.body;else if(i.body instanceof URLSearchParams)h=i.body,m=xf(h);else if(i.body==null)h=new URLSearchParams,m=new FormData;else try{h=new URLSearchParams(i.body),m=xf(h)}catch{return s()}let g={formMethod:d,formAction:p,formEncType:i&&i.formEncType||"application/x-www-form-urlencoded",formData:m,json:void 0,text:void 0};if(wn(g.formMethod))return{path:a,submission:g};let x=Hr(a);return n&&x.search&&pu(x.search)&&h.append("index",""),x.search=`?${h}`,{path:qr(x),submission:g}}function df(n,a,i,s,c,d,p,h,m,g,x,y,w,_,b,j,k,S,I,F){var ce;let Q=F?vn(F[1])?F[1].error:F[1].data:void 0,M=c.createURL(d.location),R=c.createURL(m),J;if(x&&d.errors){let Te=Object.keys(d.errors)[0];J=p.findIndex(ze=>ze.route.id===Te)}else if(F&&vn(F[1])){let Te=F[0];J=p.findIndex(ze=>ze.route.id===Te)-1}let Z=F?F[1].statusCode:void 0,re=Z&&Z>=400,se={currentUrl:M,currentParams:((ce=d.matches[0])==null?void 0:ce.params)||{},nextUrl:R,nextParams:p[0].params,...h,actionResult:Q,actionStatus:Z},ue=p.map((Te,ze)=>{let{route:we}=Te,je=null;if(J!=null&&ze>J?je=!1:we.lazy?je=!0:we.loader==null?je=!1:x?je=Kc(we,d.loaderData,d.errors):K0(d.loaderData,d.matches[ze],Te)&&(je=!0),je!==null)return Gc(i,s,n,Te,g,a,je);let $=re?!1:y||M.pathname+M.search===R.pathname+R.search||M.search!==R.search||G0(d.matches[ze],Te),U={...se,defaultShouldRevalidate:$},A=bs(Te,U);return Gc(i,s,n,Te,g,a,A,U)}),pe=[];return b.forEach((Te,ze)=>{if(x||!p.some(V=>V.route.id===Te.routeId)||_.has(ze))return;let we=d.fetchers.get(ze),je=we&&we.state!=="idle"&&we.data===void 0,$=Br(k,Te.path,S);if(!$){if(I&&je)return;pe.push({key:ze,routeId:Te.routeId,path:Te.path,matches:null,match:null,request:null,controller:null});return}if(j.has(ze))return;let U=Ai($,Te.path),A=new AbortController,C=Ba(c,Te.path,A.signal),z=null;if(w.has(ze))w.delete(ze),z=qa(i,s,C,$,U,g,a);else if(je)y&&(z=qa(i,s,C,$,U,g,a));else{let V={...se,defaultShouldRevalidate:re?!1:y};bs(U,V)&&(z=qa(i,s,C,$,U,g,a,V))}z&&pe.push({key:ze,routeId:Te.routeId,path:Te.path,matches:z,match:U,request:C,controller:A})}),{dsMatches:ue,revalidatingFetchers:pe}}function Kc(n,a,i){if(n.lazy)return!0;if(!n.loader)return!1;let s=a!=null&&n.id in a,c=i!=null&&i[n.id]!==void 0;return!s&&c?!1:typeof n.loader=="function"&&n.loader.hydrate===!0?!0:!s&&!c}function K0(n,a,i){let s=!a||i.route.id!==a.route.id,c=!n.hasOwnProperty(i.route.id);return s||c}function G0(n,a){let i=n.route.path;return n.pathname!==a.pathname||i!=null&&i.endsWith("*")&&n.params["*"]!==a.params["*"]}function bs(n,a){if(n.route.shouldRevalidate){let i=n.route.shouldRevalidate(a);if(typeof i=="boolean")return i}return a.defaultShouldRevalidate}function pf(n,a,i,s,c){let d;if(n){let m=s[n];Ve(m,`No route found to patch children into: routeId = ${n}`),m.children||(m.children=[]),d=m.children}else d=i;let p=a.filter(m=>!d.some(g=>bm(m,g))),h=ys(p,c,[n||"_","patch",String((d==null?void 0:d.length)||"0")],s);d.push(...h)}function bm(n,a){return"id"in n&&"id"in a&&n.id===a.id?!0:n.index===a.index&&n.path===a.path&&n.caseSensitive===a.caseSensitive?(!n.children||n.children.length===0)&&(!a.children||a.children.length===0)?!0:n.children.every((i,s)=>{var c;return(c=a.children)==null?void 0:c.some(d=>bm(i,d))}):!1}var ff=new WeakMap,jm=({key:n,route:a,manifest:i,mapRouteProperties:s})=>{let c=i[a.id];if(Ve(c,"No route found in manifest"),!c.lazy||typeof c.lazy!="object")return;let d=c.lazy[n];if(!d)return;let p=ff.get(c);p||(p={},ff.set(c,p));let h=p[n];if(h)return h;let m=(async()=>{let g=y0(n),y=c[n]!==void 0&&n!=="hasErrorBoundary";if(g)Et(!g,"Route property "+n+" is not a supported lazy route property. This property will be ignored."),p[n]=Promise.resolve();else if(y)Et(!1,`Route "${c.id}" has a static property "${n}" defined. The lazy property will be ignored.`);else{let w=await d();w!=null&&(Object.assign(c,{[n]:w}),Object.assign(c,s(c)))}typeof c.lazy=="object"&&(c.lazy[n]=void 0,Object.values(c.lazy).every(w=>w===void 0)&&(c.lazy=void 0))})();return p[n]=m,m},mf=new WeakMap;function X0(n,a,i,s,c){let d=i[n.id];if(Ve(d,"No route found in manifest"),!n.lazy)return{lazyRoutePromise:void 0,lazyHandlerPromise:void 0};if(typeof n.lazy=="function"){let x=mf.get(d);if(x)return{lazyRoutePromise:x,lazyHandlerPromise:x};let y=(async()=>{Ve(typeof n.lazy=="function","No lazy route function found");let w=await n.lazy(),_={};for(let b in w){let j=w[b];if(j===void 0)continue;let k=w0(b),I=d[b]!==void 0&&b!=="hasErrorBoundary";k?Et(!k,"Route property "+b+" is not a supported property to be returned from a lazy route function. This property will be ignored."):I?Et(!I,`Route "${d.id}" has a static property "${b}" defined but its lazy function is also returning a value for this property. The lazy route property "${b}" will be ignored.`):_[b]=j}Object.assign(d,_),Object.assign(d,{...s(d),lazy:void 0})})();return mf.set(d,y),y.catch(()=>{}),{lazyRoutePromise:y,lazyHandlerPromise:y}}let p=Object.keys(n.lazy),h=[],m;for(let x of p){if(c&&c.includes(x))continue;let y=jm({key:x,route:n,manifest:i,mapRouteProperties:s});y&&(h.push(y),x===a&&(m=y))}let g=h.length>0?Promise.all(h).then(()=>{}):void 0;return g==null||g.catch(()=>{}),m==null||m.catch(()=>{}),{lazyRoutePromise:g,lazyHandlerPromise:m}}async function hf(n){let a=n.matches.filter(c=>c.shouldLoad),i={};return(await Promise.all(a.map(c=>c.resolve()))).forEach((c,d)=>{i[a[d].route.id]=c}),i}async function J0(n){return n.matches.some(a=>a.route.unstable_middleware)?Sm(n,!1,()=>hf(n),(a,i)=>({[i]:{type:"error",result:a}})):hf(n)}async function Sm(n,a,i,s){let{matches:c,request:d,params:p,context:h}=n,m={handlerResult:void 0};try{let g=c.flatMap(y=>y.route.unstable_middleware?y.route.unstable_middleware.map(w=>[y.route.id,w]):[]),x=await km({request:d,params:p,context:h},g,a,m,i);return a?x:m.handlerResult}catch(g){if(!m.middlewareError)throw g;let x=await s(m.middlewareError.error,m.middlewareError.routeId);return m.handlerResult?Object.assign(m.handlerResult,x):x}}async function km(n,a,i,s,c,d=0){let{request:p}=n;if(p.signal.aborted)throw p.signal.reason?p.signal.reason:new Error(`Request aborted without an \`AbortSignal.reason\`: ${p.method} ${p.url}`);let h=a[d];if(!h)return s.handlerResult=await c(),s.handlerResult;let[m,g]=h,x=!1,y,w=async()=>{if(x)throw new Error("You may only call `next()` once per middleware");x=!0,await km(n,a,i,s,c,d+1)};try{let _=await g({request:n.request,params:n.params,context:n.context},w);return x?_===void 0?y:_:w()}catch(_){throw s.middlewareError?s.middlewareError.error!==_&&(s.middlewareError={routeId:m,error:_}):s.middlewareError={routeId:m,error:_},_}}function Cm(n,a,i,s,c){let d=jm({key:"unstable_middleware",route:s.route,manifest:a,mapRouteProperties:n}),p=X0(s.route,wn(i.method)?"action":"loader",a,n,c);return{middleware:d,route:p.lazyRoutePromise,handler:p.lazyHandlerPromise}}function Gc(n,a,i,s,c,d,p,h=null){let m=!1,g=Cm(n,a,i,s,c);return{...s,_lazyPromises:g,shouldLoad:p,unstable_shouldRevalidateArgs:h,unstable_shouldCallHandler(x){return m=!0,h?typeof x=="boolean"?bs(s,{...h,defaultShouldRevalidate:x}):bs(s,h):p},resolve(x){return m||p||x&&i.method==="GET"&&(s.route.lazy||s.route.loader)?e1({request:i,match:s,lazyHandlerPromise:g==null?void 0:g.handler,lazyRoutePromise:g==null?void 0:g.route,handlerOverride:x,scopedContext:d}):Promise.resolve({type:"data",result:void 0})}}}function qa(n,a,i,s,c,d,p,h=null){return s.map(m=>m.route.id!==c.route.id?{...m,shouldLoad:!1,unstable_shouldRevalidateArgs:h,unstable_shouldCallHandler:()=>!1,_lazyPromises:Cm(n,a,i,m,d),resolve:()=>Promise.resolve({type:"data",result:void 0})}:Gc(n,a,i,m,d,p,!0,h))}async function Z0(n,a,i,s,c,d){i.some(g=>{var x;return(x=g._lazyPromises)==null?void 0:x.middleware})&&await Promise.all(i.map(g=>{var x;return(x=g._lazyPromises)==null?void 0:x.middleware}));let p={request:a,params:i[0].params,context:c,matches:i},m=await n({...p,fetcherKey:s,unstable_runClientMiddleware:g=>{let x=p;return Sm(x,!1,()=>g({...x,fetcherKey:s,unstable_runClientMiddleware:()=>{throw new Error("Cannot call `unstable_runClientMiddleware()` from within an `unstable_runClientMiddleware` handler")}}),(y,w)=>({[w]:{type:"error",result:y}}))}});try{await Promise.all(i.flatMap(g=>{var x,y;return[(x=g._lazyPromises)==null?void 0:x.handler,(y=g._lazyPromises)==null?void 0:y.route]}))}catch{}return m}async function e1({request:n,match:a,lazyHandlerPromise:i,lazyRoutePromise:s,handlerOverride:c,scopedContext:d}){let p,h,m=wn(n.method),g=m?"action":"loader",x=y=>{let w,_=new Promise((k,S)=>w=S);h=()=>w(),n.signal.addEventListener("abort",h);let b=k=>typeof y!="function"?Promise.reject(new Error(`You cannot call the handler for a route which defines a boolean "${g}" [routeId: ${a.route.id}]`)):y({request:n,params:a.params,context:d},...k!==void 0?[k]:[]),j=(async()=>{try{return{type:"data",result:await(c?c(S=>b(S)):b())}}catch(k){return{type:"error",result:k}}})();return Promise.race([j,_])};try{let y=m?a.route.action:a.route.loader;if(i||s)if(y){let w,[_]=await Promise.all([x(y).catch(b=>{w=b}),i,s]);if(w!==void 0)throw w;p=_}else{await i;let w=m?a.route.action:a.route.loader;if(w)[p]=await Promise.all([x(w),s]);else if(g==="action"){let _=new URL(n.url),b=_.pathname+_.search;throw Rn(405,{method:n.method,pathname:b,routeId:a.route.id})}else return{type:"data",result:void 0}}else if(y)p=await x(y);else{let w=new URL(n.url),_=w.pathname+w.search;throw Rn(404,{pathname:_})}}catch(y){return{type:"error",result:y}}finally{h&&n.signal.removeEventListener("abort",h)}return p}async function t1(n){var s,c,d,p,h,m;let{result:a,type:i}=n;if(Nm(a)){let g;try{let x=a.headers.get("Content-Type");x&&/\bapplication\/json\b/.test(x)?a.body==null?g=null:g=await a.json():g=await a.text()}catch(x){return{type:"error",error:x}}return i==="error"?{type:"error",error:new ws(a.status,a.statusText,g),statusCode:a.status,headers:a.headers}:{type:"data",data:g,statusCode:a.status,headers:a.headers}}return i==="error"?jf(a)?a.data instanceof Error?{type:"error",error:a.data,statusCode:(s=a.init)==null?void 0:s.status,headers:(c=a.init)!=null&&c.headers?new Headers(a.init.headers):void 0}:{type:"error",error:new ws(((d=a.init)==null?void 0:d.status)||500,void 0,a.data),statusCode:Fi(a)?a.status:void 0,headers:(p=a.init)!=null&&p.headers?new Headers(a.init.headers):void 0}:{type:"error",error:a,statusCode:Fi(a)?a.status:void 0}:jf(a)?{type:"data",data:a.data,statusCode:(h=a.init)==null?void 0:h.status,headers:(m=a.init)!=null&&m.headers?new Headers(a.init.headers):void 0}:{type:"data",data:a}}function n1(n,a,i,s,c){let d=n.headers.get("Location");if(Ve(d,"Redirects returned/thrown from loaders/actions must have a Location header"),!du.test(d)){let p=s.slice(0,s.findIndex(h=>h.route.id===i)+1);d=Yc(new URL(a.url),p,c,d),n.headers.set("Location",d)}return n}function gf(n,a,i){if(du.test(n)){let s=n,c=s.startsWith("//")?new URL(a.protocol+s):new URL(s),d=zn(c.pathname,i)!=null;if(c.origin===a.origin&&d)return c.pathname+c.search+c.hash}return n}function Ba(n,a,i,s){let c=n.createURL(Em(a)).toString(),d={signal:i};if(s&&wn(s.formMethod)){let{formMethod:p,formEncType:h}=s;d.method=p.toUpperCase(),h==="application/json"?(d.headers=new Headers({"Content-Type":h}),d.body=JSON.stringify(s.json)):h==="text/plain"?d.body=s.text:h==="application/x-www-form-urlencoded"&&s.formData?d.body=Xc(s.formData):d.body=s.formData}return new Request(c,d)}function Xc(n){let a=new URLSearchParams;for(let[i,s]of n.entries())a.append(i,typeof s=="string"?s:s.name);return a}function xf(n){let a=new FormData;for(let[i,s]of n.entries())a.append(i,s);return a}function r1(n,a,i,s=!1,c=!1){let d={},p=null,h,m=!1,g={},x=i&&vn(i[1])?i[1].error:void 0;return n.forEach(y=>{if(!(y.route.id in a))return;let w=y.route.id,_=a[w];if(Ve(!la(_),"Cannot handle redirect results in processLoaderData"),vn(_)){let b=_.error;if(x!==void 0&&(b=x,x=void 0),p=p||{},c)p[w]=b;else{let j=sa(n,w);p[j.route.id]==null&&(p[j.route.id]=b)}s||(d[w]=wm),m||(m=!0,h=Fi(_.error)?_.error.status:500),_.headers&&(g[w]=_.headers)}else d[w]=_.data,_.statusCode&&_.statusCode!==200&&!m&&(h=_.statusCode),_.headers&&(g[w]=_.headers)}),x!==void 0&&i&&(p={[i[0]]:x},i[2]&&(d[i[2]]=void 0)),{loaderData:d,errors:p,statusCode:h||200,loaderHeaders:g}}function yf(n,a,i,s,c,d){let{loaderData:p,errors:h}=r1(a,i,s);return c.filter(m=>!m.matches||m.matches.some(g=>g.shouldLoad)).forEach(m=>{let{key:g,match:x,controller:y}=m,w=d[g];if(Ve(w,"Did not find corresponding fetcher result"),!(y&&y.signal.aborted))if(vn(w)){let _=sa(n.matches,x==null?void 0:x.route.id);h&&h[_.route.id]||(h={...h,[_.route.id]:w.error}),n.fetchers.delete(g)}else if(la(w))Ve(!1,"Unhandled fetcher revalidation redirect");else{let _=$r(w.data);n.fetchers.set(g,_)}}),{loaderData:p,errors:h}}function vf(n,a,i,s){let c=Object.entries(a).filter(([,d])=>d!==wm).reduce((d,[p,h])=>(d[p]=h,d),{});for(let d of i){let p=d.route.id;if(!a.hasOwnProperty(p)&&n.hasOwnProperty(p)&&d.route.loader&&(c[p]=n[p]),s&&s.hasOwnProperty(p))break}return c}function wf(n){return n?vn(n[1])?{actionData:{}}:{actionData:{[n[0]]:n[1].data}}:{}}function sa(n,a){return(a?n.slice(0,n.findIndex(s=>s.route.id===a)+1):[...n]).reverse().find(s=>s.route.hasErrorBoundary===!0)||n[0]}function bf(n){let a=n.length===1?n[0]:n.find(i=>i.index||!i.path||i.path==="/")||{id:"__shim-error-route__"};return{matches:[{params:{},pathname:"",pathnameBase:"",route:a}],route:a}}function Rn(n,{pathname:a,routeId:i,method:s,type:c,message:d}={}){let p="Unknown Server Error",h="Unknown @remix-run/router error";return n===400?(p="Bad Request",s&&a&&i?h=`You made a ${s} request to "${a}" but did not provide a \`loader\` for route "${i}", so there is no way to handle the request.`:c==="invalid-body"&&(h="Unable to encode submission body")):n===403?(p="Forbidden",h=`Route "${i}" does not match URL "${a}"`):n===404?(p="Not Found",h=`No route matches URL "${a}"`):n===405&&(p="Method Not Allowed",s&&a&&i?h=`You made a ${s.toUpperCase()} request to "${a}" but did not provide an \`action\` for route "${i}", so there is no way to handle the request.`:s&&(h=`Invalid request method "${s.toUpperCase()}"`)),new ws(n||500,p,new Error(h),!0)}function rs(n){let a=Object.entries(n);for(let i=a.length-1;i>=0;i--){let[s,c]=a[i];if(la(c))return{key:s,result:c}}}function Em(n){let a=typeof n=="string"?Hr(n):n;return qr({...a,hash:""})}function a1(n,a){return n.pathname!==a.pathname||n.search!==a.search?!1:n.hash===""?a.hash!=="":n.hash===a.hash?!0:a.hash!==""}function i1(n){return Nm(n.result)&&q0.has(n.result.status)}function vn(n){return n.type==="error"}function la(n){return(n&&n.type)==="redirect"}function jf(n){return typeof n=="object"&&n!=null&&"type"in n&&"data"in n&&"init"in n&&n.type==="DataWithResponseInit"}function Nm(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.headers=="object"&&typeof n.body<"u"}function o1(n){return U0.has(n.toUpperCase())}function wn(n){return $0.has(n.toUpperCase())}function pu(n){return new URLSearchParams(n).getAll("index").some(a=>a==="")}function Ai(n,a){let i=typeof a=="string"?Hr(a).search:a.search;if(n[n.length-1].route.index&&pu(i||""))return n[n.length-1];let s=xm(n);return s[s.length-1]}function Sf(n){let{formMethod:a,formAction:i,formEncType:s,text:c,formData:d,json:p}=n;if(!(!a||!i||!s)){if(c!=null)return{formMethod:a,formAction:i,formEncType:s,formData:void 0,json:void 0,text:c};if(d!=null)return{formMethod:a,formAction:i,formEncType:s,formData:d,json:void 0,text:void 0};if(p!==void 0)return{formMethod:a,formAction:i,formEncType:s,formData:void 0,json:p,text:void 0}}}function Lc(n,a){return a?{state:"loading",location:n,formMethod:a.formMethod,formAction:a.formAction,formEncType:a.formEncType,formData:a.formData,json:a.json,text:a.text}:{state:"loading",location:n,formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0}}function s1(n,a){return{state:"submitting",location:n,formMethod:a.formMethod,formAction:a.formAction,formEncType:a.formEncType,formData:a.formData,json:a.json,text:a.text}}function zi(n,a){return n?{state:"loading",formMethod:n.formMethod,formAction:n.formAction,formEncType:n.formEncType,formData:n.formData,json:n.json,text:n.text,data:a}:{state:"loading",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:a}}function l1(n,a){return{state:"submitting",formMethod:n.formMethod,formAction:n.formAction,formEncType:n.formEncType,formData:n.formData,json:n.json,text:n.text,data:a?a.data:void 0}}function $r(n){return{state:"idle",formMethod:void 0,formAction:void 0,formEncType:void 0,formData:void 0,json:void 0,text:void 0,data:n}}function c1(n,a){try{let i=n.sessionStorage.getItem(vm);if(i){let s=JSON.parse(i);for(let[c,d]of Object.entries(s||{}))d&&Array.isArray(d)&&a.set(c,new Set(d||[]))}}catch{}}function u1(n,a){if(a.size>0){let i={};for(let[s,c]of a)i[s]=[...c];try{n.sessionStorage.setItem(vm,JSON.stringify(i))}catch(s){Et(!1,`Failed to save applied view transitions in sessionStorage (${s}).`)}}}function d1(){let n,a,i=new Promise((s,c)=>{n=async d=>{s(d);try{await i}catch{}},a=async d=>{c(d);try{await i}catch{}}});return{promise:i,resolve:n,reject:a}}var ma=T.createContext(null);ma.displayName="DataRouter";var Hi=T.createContext(null);Hi.displayName="DataRouterState";var fu=T.createContext({isTransitioning:!1});fu.displayName="ViewTransition";var Tm=T.createContext(new Map);Tm.displayName="Fetchers";var p1=T.createContext(null);p1.displayName="Await";var nr=T.createContext(null);nr.displayName="Navigation";var Ps=T.createContext(null);Ps.displayName="Location";var Un=T.createContext({outlet:null,matches:[],isDataRoute:!1});Un.displayName="Route";var mu=T.createContext(null);mu.displayName="RouteError";function f1(n,{relative:a}={}){Ve(Wi(),"useHref() may be used only in the context of a <Router> component.");let{basename:i,navigator:s}=T.useContext(nr),{hash:c,pathname:d,search:p}=Vi(n,{relative:a}),h=d;return i!=="/"&&(h=d==="/"?i:tr([i,d])),s.createHref({pathname:h,search:p,hash:c})}function Wi(){return T.useContext(Ps)!=null}function Pn(){return Ve(Wi(),"useLocation() may be used only in the context of a <Router> component."),T.useContext(Ps).location}var _m="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Rm(n){T.useContext(nr).static||T.useLayoutEffect(n)}function Vt(){let{isDataRoute:n}=T.useContext(Un);return n?N1():m1()}function m1(){Ve(Wi(),"useNavigate() may be used only in the context of a <Router> component.");let n=T.useContext(ma),{basename:a,navigator:i}=T.useContext(nr),{matches:s}=T.useContext(Un),{pathname:c}=Pn(),d=JSON.stringify(cu(s)),p=T.useRef(!1);return Rm(()=>{p.current=!0}),T.useCallback((m,g={})=>{if(Et(p.current,_m),!p.current)return;if(typeof m=="number"){i.go(m);return}let x=uu(m,JSON.parse(d),c,g.relative==="path");n==null&&a!=="/"&&(x.pathname=x.pathname==="/"?a:tr([a,x.pathname])),(g.replace?i.replace:i.push)(x,g.state,g)},[a,i,d,c,n])}var h1=T.createContext(null);function g1(n){let a=T.useContext(Un).outlet;return a&&T.createElement(h1.Provider,{value:n},a)}function ha(){let{matches:n}=T.useContext(Un),a=n[n.length-1];return a?a.params:{}}function Vi(n,{relative:a}={}){let{matches:i}=T.useContext(Un),{pathname:s}=Pn(),c=JSON.stringify(cu(i));return T.useMemo(()=>uu(n,JSON.parse(c),s,a==="path"),[n,c,s,a])}function x1(n,a,i,s){Ve(Wi(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:c}=T.useContext(nr),{matches:d}=T.useContext(Un),p=d[d.length-1],h=p?p.params:{},m=p?p.pathname:"/",g=p?p.pathnameBase:"/",x=p&&p.route;{let S=x&&x.path||"";Lm(m,!x||S.endsWith("*")||S.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${S}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${S}"> to <Route path="${S==="/"?"*":`${S}/*`}">.`)}let y=Pn(),w;w=y;let _=w.pathname||"/",b=_;if(g!=="/"){let S=g.replace(/^\//,"").split("/");b="/"+_.replace(/^\//,"").split("/").slice(S.length).join("/")}let j=Br(n,{pathname:b});return Et(x||j!=null,`No routes matched location "${w.pathname}${w.search}${w.hash}" `),Et(j==null||j[j.length-1].route.element!==void 0||j[j.length-1].route.Component!==void 0||j[j.length-1].route.lazy!==void 0,`Matched leaf route at location "${w.pathname}${w.search}${w.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`),j1(j&&j.map(S=>Object.assign({},S,{params:Object.assign({},h,S.params),pathname:tr([g,c.encodeLocation?c.encodeLocation(S.pathname).pathname:S.pathname]),pathnameBase:S.pathnameBase==="/"?g:tr([g,c.encodeLocation?c.encodeLocation(S.pathnameBase).pathname:S.pathnameBase])})),d,i,s)}function y1(){let n=Pm(),a=Fi(n)?`${n.status} ${n.statusText}`:n instanceof Error?n.message:JSON.stringify(n),i=n instanceof Error?n.stack:null,s="rgba(200,200,200, 0.5)",c={padding:"0.5rem",backgroundColor:s},d={padding:"2px 4px",backgroundColor:s},p=null;return console.error("Error handled by React Router default ErrorBoundary:",n),p=T.createElement(T.Fragment,null,T.createElement("p",null,"💿 Hey developer 👋"),T.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",T.createElement("code",{style:d},"ErrorBoundary")," or"," ",T.createElement("code",{style:d},"errorElement")," prop on your route.")),T.createElement(T.Fragment,null,T.createElement("h2",null,"Unexpected Application Error!"),T.createElement("h3",{style:{fontStyle:"italic"}},a),i?T.createElement("pre",{style:c},i):null,p)}var v1=T.createElement(y1,null),w1=class extends T.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,a){return a.location!==n.location||a.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:a.error,location:a.location,revalidation:n.revalidation||a.revalidation}}componentDidCatch(n,a){console.error("React Router caught the following error during render",n,a)}render(){return this.state.error!==void 0?T.createElement(Un.Provider,{value:this.props.routeContext},T.createElement(mu.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function b1({routeContext:n,match:a,children:i}){let s=T.useContext(ma);return s&&s.static&&s.staticContext&&(a.route.errorElement||a.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=a.route.id),T.createElement(Un.Provider,{value:n},i)}function j1(n,a=[],i=null,s=null){if(n==null){if(!i)return null;if(i.errors)n=i.matches;else if(a.length===0&&!i.initialized&&i.matches.length>0)n=i.matches;else return null}let c=n,d=i==null?void 0:i.errors;if(d!=null){let m=c.findIndex(g=>g.route.id&&(d==null?void 0:d[g.route.id])!==void 0);Ve(m>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`),c=c.slice(0,Math.min(c.length,m+1))}let p=!1,h=-1;if(i)for(let m=0;m<c.length;m++){let g=c[m];if((g.route.HydrateFallback||g.route.hydrateFallbackElement)&&(h=m),g.route.id){let{loaderData:x,errors:y}=i,w=g.route.loader&&!x.hasOwnProperty(g.route.id)&&(!y||y[g.route.id]===void 0);if(g.route.lazy||w){p=!0,h>=0?c=c.slice(0,h+1):c=[c[0]];break}}}return c.reduceRight((m,g,x)=>{let y,w=!1,_=null,b=null;i&&(y=d&&g.route.id?d[g.route.id]:void 0,_=g.route.errorElement||v1,p&&(h<0&&x===0?(Lm("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),w=!0,b=null):h===x&&(w=!0,b=g.route.hydrateFallbackElement||null)));let j=a.concat(c.slice(0,x+1)),k=()=>{let S;return y?S=_:w?S=b:g.route.Component?S=T.createElement(g.route.Component,null):g.route.element?S=g.route.element:S=m,T.createElement(b1,{match:g,routeContext:{outlet:m,matches:j,isDataRoute:i!=null},children:S})};return i&&(g.route.ErrorBoundary||g.route.errorElement||x===0)?T.createElement(w1,{location:i.location,revalidation:i.revalidation,component:_,error:y,children:k(),routeContext:{outlet:null,matches:j,isDataRoute:!0}}):k()},null)}function hu(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function S1(n){let a=T.useContext(ma);return Ve(a,hu(n)),a}function Ls(n){let a=T.useContext(Hi);return Ve(a,hu(n)),a}function k1(n){let a=T.useContext(Un);return Ve(a,hu(n)),a}function Qi(n){let a=k1(n),i=a.matches[a.matches.length-1];return Ve(i.route.id,`${n} can only be used on routes that contain a unique "id"`),i.route.id}function C1(){return Qi("useRouteId")}function mn(){let n=Ls("useLoaderData"),a=Qi("useLoaderData");return n.loaderData[a]}function E1(n){return Ls("useRouteLoaderData").loaderData[n]}function zm(){let n=Ls("useActionData"),a=Qi("useLoaderData");return n.actionData?n.actionData[a]:void 0}function Pm(){var s;let n=T.useContext(mu),a=Ls("useRouteError"),i=Qi("useRouteError");return n!==void 0?n:(s=a.errors)==null?void 0:s[i]}function N1(){let{router:n}=S1("useNavigate"),a=Qi("useNavigate"),i=T.useRef(!1);return Rm(()=>{i.current=!0}),T.useCallback(async(c,d={})=>{Et(i.current,_m),i.current&&(typeof c=="number"?n.navigate(c):await n.navigate(c,{fromRouteId:a,...d}))},[n,a])}var kf={};function Lm(n,a,i){!a&&!kf[n]&&(kf[n]=!0,Et(!1,i))}var Cf={};function Ef(n,a){!n&&!Cf[a]&&(Cf[a]=!0,console.warn(a))}function T1(n){let a={hasErrorBoundary:n.hasErrorBoundary||n.ErrorBoundary!=null||n.errorElement!=null};return n.Component&&(n.element&&Et(!1,"You should not include both `Component` and `element` on your route - `Component` will be used."),Object.assign(a,{element:T.createElement(n.Component),Component:void 0})),n.HydrateFallback&&(n.hydrateFallbackElement&&Et(!1,"You should not include both `HydrateFallback` and `hydrateFallbackElement` on your route - `HydrateFallback` will be used."),Object.assign(a,{hydrateFallbackElement:T.createElement(n.HydrateFallback),HydrateFallback:void 0})),n.ErrorBoundary&&(n.errorElement&&Et(!1,"You should not include both `ErrorBoundary` and `errorElement` on your route - `ErrorBoundary` will be used."),Object.assign(a,{errorElement:T.createElement(n.ErrorBoundary),ErrorBoundary:void 0})),a}var _1=["HydrateFallback","hydrateFallbackElement"],R1=class{constructor(){this.status="pending",this.promise=new Promise((n,a)=>{this.resolve=i=>{this.status==="pending"&&(this.status="resolved",n(i))},this.reject=i=>{this.status==="pending"&&(this.status="rejected",a(i))}})}};function z1({router:n,flushSync:a}){let[i,s]=T.useState(n.state),[c,d]=T.useState(),[p,h]=T.useState({isTransitioning:!1}),[m,g]=T.useState(),[x,y]=T.useState(),[w,_]=T.useState(),b=T.useRef(new Map),j=T.useCallback((F,{deletedFetchers:Q,flushSync:M,viewTransitionOpts:R})=>{F.fetchers.forEach((Z,re)=>{Z.data!==void 0&&b.current.set(re,Z.data)}),Q.forEach(Z=>b.current.delete(Z)),Ef(M===!1||a!=null,'You provided the `flushSync` option to a router update, but you are not using the `<RouterProvider>` from `react-router/dom` so `ReactDOM.flushSync()` is unavailable.  Please update your app to `import { RouterProvider } from "react-router/dom"` and ensure you have `react-dom` installed as a dependency to use the `flushSync` option.');let J=n.window!=null&&n.window.document!=null&&typeof n.window.document.startViewTransition=="function";if(Ef(R==null||J,"You provided the `viewTransition` option to a router update, but you do not appear to be running in a DOM environment as `window.startViewTransition` is not available."),!R||!J){a&&M?a(()=>s(F)):T.startTransition(()=>s(F));return}if(a&&M){a(()=>{x&&(m&&m.resolve(),x.skipTransition()),h({isTransitioning:!0,flushSync:!0,currentLocation:R.currentLocation,nextLocation:R.nextLocation})});let Z=n.window.document.startViewTransition(()=>{a(()=>s(F))});Z.finished.finally(()=>{a(()=>{g(void 0),y(void 0),d(void 0),h({isTransitioning:!1})})}),a(()=>y(Z));return}x?(m&&m.resolve(),x.skipTransition(),_({state:F,currentLocation:R.currentLocation,nextLocation:R.nextLocation})):(d(F),h({isTransitioning:!0,flushSync:!1,currentLocation:R.currentLocation,nextLocation:R.nextLocation}))},[n.window,a,x,m]);T.useLayoutEffect(()=>n.subscribe(j),[n,j]),T.useEffect(()=>{p.isTransitioning&&!p.flushSync&&g(new R1)},[p]),T.useEffect(()=>{if(m&&c&&n.window){let F=c,Q=m.promise,M=n.window.document.startViewTransition(async()=>{T.startTransition(()=>s(F)),await Q});M.finished.finally(()=>{g(void 0),y(void 0),d(void 0),h({isTransitioning:!1})}),y(M)}},[c,m,n.window]),T.useEffect(()=>{m&&c&&i.location.key===c.location.key&&m.resolve()},[m,x,i.location,c]),T.useEffect(()=>{!p.isTransitioning&&w&&(d(w.state),h({isTransitioning:!0,flushSync:!1,currentLocation:w.currentLocation,nextLocation:w.nextLocation}),_(void 0))},[p.isTransitioning,w]);let k=T.useMemo(()=>({createHref:n.createHref,encodeLocation:n.encodeLocation,go:F=>n.navigate(F),push:(F,Q,M)=>n.navigate(F,{state:Q,preventScrollReset:M==null?void 0:M.preventScrollReset}),replace:(F,Q,M)=>n.navigate(F,{replace:!0,state:Q,preventScrollReset:M==null?void 0:M.preventScrollReset})}),[n]),S=n.basename||"/",I=T.useMemo(()=>({router:n,navigator:k,static:!1,basename:S}),[n,k,S]);return T.createElement(T.Fragment,null,T.createElement(ma.Provider,{value:I},T.createElement(Hi.Provider,{value:i},T.createElement(Tm.Provider,{value:b.current},T.createElement(fu.Provider,{value:p},T.createElement(O1,{basename:S,location:i.location,navigationType:i.historyAction,navigator:k},T.createElement(P1,{routes:n.routes,future:n.future,state:i})))))),null)}var P1=T.memo(L1);function L1({routes:n,future:a,state:i}){return x1(n,void 0,i,a)}function Os(n){return g1(n.context)}function O1({basename:n="/",children:a=null,location:i,navigationType:s="POP",navigator:c,static:d=!1}){Ve(!Wi(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let p=n.replace(/^\/*/,"/"),h=T.useMemo(()=>({basename:p,navigator:c,static:d,future:{}}),[p,c,d]);typeof i=="string"&&(i=Hr(i));let{pathname:m="/",search:g="",hash:x="",state:y=null,key:w="default"}=i,_=T.useMemo(()=>{let b=zn(m,p);return b==null?null:{location:{pathname:b,search:g,hash:x,state:y,key:w},navigationType:s}},[p,m,g,x,y,w,s]);return Et(_!=null,`<Router basename="${p}"> is not able to match the URL "${m}${g}${x}" because it does not start with the basename, so the <Router> won't render anything.`),_==null?null:T.createElement(nr.Provider,{value:h},T.createElement(Ps.Provider,{children:a,value:_}))}var ps="get",fs="application/x-www-form-urlencoded";function As(n){return n!=null&&typeof n.tagName=="string"}function A1(n){return As(n)&&n.tagName.toLowerCase()==="button"}function M1(n){return As(n)&&n.tagName.toLowerCase()==="form"}function I1(n){return As(n)&&n.tagName.toLowerCase()==="input"}function D1(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function F1(n,a){return n.button===0&&(!a||a==="_self")&&!D1(n)}var as=null;function $1(){if(as===null)try{new FormData(document.createElement("form"),0),as=!1}catch{as=!0}return as}var B1=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Oc(n){return n!=null&&!B1.has(n)?(Et(!1,`"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${fs}"`),null):n}function U1(n,a){let i,s,c,d,p;if(M1(n)){let h=n.getAttribute("action");s=h?zn(h,a):null,i=n.getAttribute("method")||ps,c=Oc(n.getAttribute("enctype"))||fs,d=new FormData(n)}else if(A1(n)||I1(n)&&(n.type==="submit"||n.type==="image")){let h=n.form;if(h==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let m=n.getAttribute("formaction")||h.getAttribute("action");if(s=m?zn(m,a):null,i=n.getAttribute("formmethod")||h.getAttribute("method")||ps,c=Oc(n.getAttribute("formenctype"))||Oc(h.getAttribute("enctype"))||fs,d=new FormData(h,n),!$1()){let{name:g,type:x,value:y}=n;if(x==="image"){let w=g?`${g}.`:"";d.append(`${w}x`,"0"),d.append(`${w}y`,"0")}else g&&d.append(g,y)}}else{if(As(n))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');i=ps,s=null,c=fs,p=n}return d&&c==="text/plain"&&(p=d,d=void 0),{action:s,method:i.toLowerCase(),encType:c,formData:d,body:p}}function gu(n,a){if(n===!1||n===null||typeof n>"u")throw new Error(a)}async function q1(n,a){if(n.id in a)return a[n.id];try{let i=await import(n.module);return a[n.id]=i,i}catch(i){return console.error(`Error loading route module \`${n.module}\`, reloading page...`),console.error(i),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function H1(n){return n==null?!1:n.href==null?n.rel==="preload"&&typeof n.imageSrcSet=="string"&&typeof n.imageSizes=="string":typeof n.rel=="string"&&typeof n.href=="string"}async function W1(n,a,i){let s=await Promise.all(n.map(async c=>{let d=a.routes[c.route.id];if(d){let p=await q1(d,i);return p.links?p.links():[]}return[]}));return K1(s.flat(1).filter(H1).filter(c=>c.rel==="stylesheet"||c.rel==="preload").map(c=>c.rel==="stylesheet"?{...c,rel:"prefetch",as:"style"}:{...c,rel:"prefetch"}))}function Nf(n,a,i,s,c,d){let p=(m,g)=>i[g]?m.route.id!==i[g].route.id:!0,h=(m,g)=>{var x;return i[g].pathname!==m.pathname||((x=i[g].route.path)==null?void 0:x.endsWith("*"))&&i[g].params["*"]!==m.params["*"]};return d==="assets"?a.filter((m,g)=>p(m,g)||h(m,g)):d==="data"?a.filter((m,g)=>{var y;let x=s.routes[m.route.id];if(!x||!x.hasLoader)return!1;if(p(m,g)||h(m,g))return!0;if(m.route.shouldRevalidate){let w=m.route.shouldRevalidate({currentUrl:new URL(c.pathname+c.search+c.hash,window.origin),currentParams:((y=i[0])==null?void 0:y.params)||{},nextUrl:new URL(n,window.origin),nextParams:m.params,defaultShouldRevalidate:!0});if(typeof w=="boolean")return w}return!0}):[]}function V1(n,a,{includeHydrateFallback:i}={}){return Q1(n.map(s=>{let c=a.routes[s.route.id];if(!c)return[];let d=[c.module];return c.clientActionModule&&(d=d.concat(c.clientActionModule)),c.clientLoaderModule&&(d=d.concat(c.clientLoaderModule)),i&&c.hydrateFallbackModule&&(d=d.concat(c.hydrateFallbackModule)),c.imports&&(d=d.concat(c.imports)),d}).flat(1))}function Q1(n){return[...new Set(n)]}function Y1(n){let a={},i=Object.keys(n).sort();for(let s of i)a[s]=n[s];return a}function K1(n,a){let i=new Set;return new Set(a),n.reduce((s,c)=>{let d=JSON.stringify(Y1(c));return i.has(d)||(i.add(d),s.push({key:d,link:c})),s},[])}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var G1=new Set([100,101,204,205]);function X1(n,a){let i=typeof n=="string"?new URL(n,typeof window>"u"?"server://singlefetch/":window.location.origin):n;return i.pathname==="/"?i.pathname="_root.data":a&&zn(i.pathname,a)==="/"?i.pathname=`${a.replace(/\/$/,"")}/_root.data`:i.pathname=`${i.pathname.replace(/\/$/,"")}.data`,i}function Om(){let n=T.useContext(ma);return gu(n,"You must render this element inside a <DataRouterContext.Provider> element"),n}function J1(){let n=T.useContext(Hi);return gu(n,"You must render this element inside a <DataRouterStateContext.Provider> element"),n}var xu=T.createContext(void 0);xu.displayName="FrameworkContext";function Am(){let n=T.useContext(xu);return gu(n,"You must render this element inside a <HydratedRouter> element"),n}function Z1(n,a){let i=T.useContext(xu),[s,c]=T.useState(!1),[d,p]=T.useState(!1),{onFocus:h,onBlur:m,onMouseEnter:g,onMouseLeave:x,onTouchStart:y}=a,w=T.useRef(null);T.useEffect(()=>{if(n==="render"&&p(!0),n==="viewport"){let j=S=>{S.forEach(I=>{p(I.isIntersecting)})},k=new IntersectionObserver(j,{threshold:.5});return w.current&&k.observe(w.current),()=>{k.disconnect()}}},[n]),T.useEffect(()=>{if(s){let j=setTimeout(()=>{p(!0)},100);return()=>{clearTimeout(j)}}},[s]);let _=()=>{c(!0)},b=()=>{c(!1),p(!1)};return i?n!=="intent"?[d,w,{}]:[d,w,{onFocus:Pi(h,_),onBlur:Pi(m,b),onMouseEnter:Pi(g,_),onMouseLeave:Pi(x,b),onTouchStart:Pi(y,_)}]:[!1,w,{}]}function Pi(n,a){return i=>{n&&n(i),i.defaultPrevented||a(i)}}function ey({page:n,...a}){let{router:i}=Om(),s=T.useMemo(()=>Br(i.routes,n,i.basename),[i.routes,n,i.basename]);return s?T.createElement(ny,{page:n,matches:s,...a}):null}function ty(n){let{manifest:a,routeModules:i}=Am(),[s,c]=T.useState([]);return T.useEffect(()=>{let d=!1;return W1(n,a,i).then(p=>{d||c(p)}),()=>{d=!0}},[n,a,i]),s}function ny({page:n,matches:a,...i}){let s=Pn(),{manifest:c,routeModules:d}=Am(),{basename:p}=Om(),{loaderData:h,matches:m}=J1(),g=T.useMemo(()=>Nf(n,a,m,c,s,"data"),[n,a,m,c,s]),x=T.useMemo(()=>Nf(n,a,m,c,s,"assets"),[n,a,m,c,s]),y=T.useMemo(()=>{if(n===s.pathname+s.search+s.hash)return[];let b=new Set,j=!1;if(a.forEach(S=>{var F;let I=c.routes[S.route.id];!I||!I.hasLoader||(!g.some(Q=>Q.route.id===S.route.id)&&S.route.id in h&&((F=d[S.route.id])!=null&&F.shouldRevalidate)||I.hasClientLoader?j=!0:b.add(S.route.id))}),b.size===0)return[];let k=X1(n,p);return j&&b.size>0&&k.searchParams.set("_routes",a.filter(S=>b.has(S.route.id)).map(S=>S.route.id).join(",")),[k.pathname+k.search]},[p,h,s,c,g,a,n,d]),w=T.useMemo(()=>V1(x,c),[x,c]),_=ty(x);return T.createElement(T.Fragment,null,y.map(b=>T.createElement("link",{key:b,rel:"prefetch",as:"fetch",href:b,...i})),w.map(b=>T.createElement("link",{key:b,rel:"modulepreload",href:b,...i})),_.map(({key:b,link:j})=>T.createElement("link",{key:b,...j})))}function ry(...n){return a=>{n.forEach(i=>{typeof i=="function"?i(a):i!=null&&(i.current=a)})}}var Mm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Mm&&(window.__reactRouterVersion="7.6.3")}catch{}function ay(n,a){return Q0({basename:a==null?void 0:a.basename,unstable_getContext:a==null?void 0:a.unstable_getContext,future:a==null?void 0:a.future,history:m0({window:a==null?void 0:a.window}),hydrationData:iy(),routes:n,mapRouteProperties:T1,hydrationRouteProperties:_1,dataStrategy:a==null?void 0:a.dataStrategy,patchRoutesOnNavigation:a==null?void 0:a.patchRoutesOnNavigation,window:a==null?void 0:a.window}).initialize()}function iy(){let n=window==null?void 0:window.__staticRouterHydrationData;return n&&n.errors&&(n={...n,errors:oy(n.errors)}),n}function oy(n){if(!n)return null;let a=Object.entries(n),i={};for(let[s,c]of a)if(c&&c.__type==="RouteErrorResponse")i[s]=new ws(c.status,c.statusText,c.data,c.internal===!0);else if(c&&c.__type==="Error"){if(c.__subType){let d=window[c.__subType];if(typeof d=="function")try{let p=new d(c.message);p.stack="",i[s]=p}catch{}}if(i[s]==null){let d=new Error(c.message);d.stack="",i[s]=d}}else i[s]=c;return i}var Im=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Rt=T.forwardRef(function({onClick:a,discover:i="render",prefetch:s="none",relative:c,reloadDocument:d,replace:p,state:h,target:m,to:g,preventScrollReset:x,viewTransition:y,...w},_){let{basename:b}=T.useContext(nr),j=typeof g=="string"&&Im.test(g),k,S=!1;if(typeof g=="string"&&j&&(k=g,Mm))try{let re=new URL(window.location.href),se=g.startsWith("//")?new URL(re.protocol+g):new URL(g),ue=zn(se.pathname,b);se.origin===re.origin&&ue!=null?g=ue+se.search+se.hash:S=!0}catch{Et(!1,`<Link to="${g}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let I=f1(g,{relative:c}),[F,Q,M]=Z1(s,w),R=ly(g,{replace:p,state:h,target:m,preventScrollReset:x,relative:c,viewTransition:y});function J(re){a&&a(re),re.defaultPrevented||R(re)}let Z=T.createElement("a",{...w,...M,href:k||I,onClick:S||d?a:J,ref:ry(_,Q),target:m,"data-discover":!j&&i==="render"?"true":void 0});return F&&!j?T.createElement(T.Fragment,null,Z,T.createElement(ey,{page:I})):Z});Rt.displayName="Link";var Dm=T.forwardRef(function({"aria-current":a="page",caseSensitive:i=!1,className:s="",end:c=!1,style:d,to:p,viewTransition:h,children:m,...g},x){let y=Vi(p,{relative:g.relative}),w=Pn(),_=T.useContext(Hi),{navigator:b,basename:j}=T.useContext(nr),k=_!=null&&py(y)&&h===!0,S=b.encodeLocation?b.encodeLocation(y).pathname:y.pathname,I=w.pathname,F=_&&_.navigation&&_.navigation.location?_.navigation.location.pathname:null;i||(I=I.toLowerCase(),F=F?F.toLowerCase():null,S=S.toLowerCase()),F&&j&&(F=zn(F,j)||F);const Q=S!=="/"&&S.endsWith("/")?S.length-1:S.length;let M=I===S||!c&&I.startsWith(S)&&I.charAt(Q)==="/",R=F!=null&&(F===S||!c&&F.startsWith(S)&&F.charAt(S.length)==="/"),J={isActive:M,isPending:R,isTransitioning:k},Z=M?a:void 0,re;typeof s=="function"?re=s(J):re=[s,M?"active":null,R?"pending":null,k?"transitioning":null].filter(Boolean).join(" ");let se=typeof d=="function"?d(J):d;return T.createElement(Rt,{...g,"aria-current":Z,className:re,ref:x,style:se,to:p,viewTransition:h},typeof m=="function"?m(J):m)});Dm.displayName="NavLink";var Wt=T.forwardRef(({discover:n="render",fetcherKey:a,navigate:i,reloadDocument:s,replace:c,state:d,method:p=ps,action:h,onSubmit:m,relative:g,preventScrollReset:x,viewTransition:y,...w},_)=>{let b=yu(),j=dy(h,{relative:g}),k=p.toLowerCase()==="get"?"get":"post",S=typeof h=="string"&&Im.test(h),I=F=>{if(m&&m(F),F.defaultPrevented)return;F.preventDefault();let Q=F.nativeEvent.submitter,M=(Q==null?void 0:Q.getAttribute("formmethod"))||p;b(Q||F.currentTarget,{fetcherKey:a,method:M,navigate:i,replace:c,state:d,relative:g,preventScrollReset:x,viewTransition:y})};return T.createElement("form",{ref:_,method:k,action:j,onSubmit:s?m:I,...w,"data-discover":!S&&n==="render"?"true":void 0})});Wt.displayName="Form";function sy(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Fm(n){let a=T.useContext(ma);return Ve(a,sy(n)),a}function ly(n,{target:a,replace:i,state:s,preventScrollReset:c,relative:d,viewTransition:p}={}){let h=Vt(),m=Pn(),g=Vi(n,{relative:d});return T.useCallback(x=>{if(F1(x,a)){x.preventDefault();let y=i!==void 0?i:qr(m)===qr(g);h(n,{replace:y,state:s,preventScrollReset:c,relative:d,viewTransition:p})}},[m,h,g,i,s,a,n,c,d,p])}var cy=0,uy=()=>`__${String(++cy)}__`;function yu(){let{router:n}=Fm("useSubmit"),{basename:a}=T.useContext(nr),i=C1();return T.useCallback(async(s,c={})=>{let{action:d,method:p,encType:h,formData:m,body:g}=U1(s,a);if(c.navigate===!1){let x=c.fetcherKey||uy();await n.fetch(x,i,c.action||d,{preventScrollReset:c.preventScrollReset,formData:m,body:g,formMethod:c.method||p,formEncType:c.encType||h,flushSync:c.flushSync})}else await n.navigate(c.action||d,{preventScrollReset:c.preventScrollReset,formData:m,body:g,formMethod:c.method||p,formEncType:c.encType||h,replace:c.replace,state:c.state,fromRouteId:i,flushSync:c.flushSync,viewTransition:c.viewTransition})},[n,a,i])}function dy(n,{relative:a}={}){let{basename:i}=T.useContext(nr),s=T.useContext(Un);Ve(s,"useFormAction must be used inside a RouteContext");let[c]=s.matches.slice(-1),d={...Vi(n||".",{relative:a})},p=Pn();if(n==null){d.search=p.search;let h=new URLSearchParams(d.search),m=h.getAll("index");if(m.some(x=>x==="")){h.delete("index"),m.filter(y=>y).forEach(y=>h.append("index",y));let x=h.toString();d.search=x?`?${x}`:""}}return(!n||n===".")&&c.route.index&&(d.search=d.search?d.search.replace(/^\?/,"?index&"):"?index"),i!=="/"&&(d.pathname=d.pathname==="/"?i:tr([i,d.pathname])),qr(d)}function py(n,a={}){let i=T.useContext(fu);Ve(i!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:s}=Fm("useViewTransitionState"),c=Vi(n,{relative:a.relative});if(!i.isTransitioning)return!1;let d=zn(i.currentLocation.pathname,s)||i.currentLocation.pathname,p=zn(i.nextLocation.pathname,s)||i.nextLocation.pathname;return vs(c.pathname,p)!=null||vs(c.pathname,d)!=null}[...G1];var fy=im();/**
 * react-router v7.6.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function my(n){return T.createElement(z1,{flushSync:fy.flushSync,...n})}function $m(n,a){return function(){return n.apply(a,arguments)}}const{toString:hy}=Object.prototype,{getPrototypeOf:vu}=Object,{iterator:Ms,toStringTag:Bm}=Symbol,Is=(n=>a=>{const i=hy.call(a);return n[i]||(n[i]=i.slice(8,-1).toLowerCase())})(Object.create(null)),qn=n=>(n=n.toLowerCase(),a=>Is(a)===n),Ds=n=>a=>typeof a===n,{isArray:Va}=Array,$i=Ds("undefined");function gy(n){return n!==null&&!$i(n)&&n.constructor!==null&&!$i(n.constructor)&&pn(n.constructor.isBuffer)&&n.constructor.isBuffer(n)}const Um=qn("ArrayBuffer");function xy(n){let a;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?a=ArrayBuffer.isView(n):a=n&&n.buffer&&Um(n.buffer),a}const yy=Ds("string"),pn=Ds("function"),qm=Ds("number"),Fs=n=>n!==null&&typeof n=="object",vy=n=>n===!0||n===!1,ms=n=>{if(Is(n)!=="object")return!1;const a=vu(n);return(a===null||a===Object.prototype||Object.getPrototypeOf(a)===null)&&!(Bm in n)&&!(Ms in n)},wy=qn("Date"),by=qn("File"),jy=qn("Blob"),Sy=qn("FileList"),ky=n=>Fs(n)&&pn(n.pipe),Cy=n=>{let a;return n&&(typeof FormData=="function"&&n instanceof FormData||pn(n.append)&&((a=Is(n))==="formdata"||a==="object"&&pn(n.toString)&&n.toString()==="[object FormData]"))},Ey=qn("URLSearchParams"),[Ny,Ty,_y,Ry]=["ReadableStream","Request","Response","Headers"].map(qn),zy=n=>n.trim?n.trim():n.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Yi(n,a,{allOwnKeys:i=!1}={}){if(n===null||typeof n>"u")return;let s,c;if(typeof n!="object"&&(n=[n]),Va(n))for(s=0,c=n.length;s<c;s++)a.call(null,n[s],s,n);else{const d=i?Object.getOwnPropertyNames(n):Object.keys(n),p=d.length;let h;for(s=0;s<p;s++)h=d[s],a.call(null,n[h],h,n)}}function Hm(n,a){a=a.toLowerCase();const i=Object.keys(n);let s=i.length,c;for(;s-- >0;)if(c=i[s],a===c.toLowerCase())return c;return null}const ca=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Wm=n=>!$i(n)&&n!==ca;function Jc(){const{caseless:n}=Wm(this)&&this||{},a={},i=(s,c)=>{const d=n&&Hm(a,c)||c;ms(a[d])&&ms(s)?a[d]=Jc(a[d],s):ms(s)?a[d]=Jc({},s):Va(s)?a[d]=s.slice():a[d]=s};for(let s=0,c=arguments.length;s<c;s++)arguments[s]&&Yi(arguments[s],i);return a}const Py=(n,a,i,{allOwnKeys:s}={})=>(Yi(a,(c,d)=>{i&&pn(c)?n[d]=$m(c,i):n[d]=c},{allOwnKeys:s}),n),Ly=n=>(n.charCodeAt(0)===65279&&(n=n.slice(1)),n),Oy=(n,a,i,s)=>{n.prototype=Object.create(a.prototype,s),n.prototype.constructor=n,Object.defineProperty(n,"super",{value:a.prototype}),i&&Object.assign(n.prototype,i)},Ay=(n,a,i,s)=>{let c,d,p;const h={};if(a=a||{},n==null)return a;do{for(c=Object.getOwnPropertyNames(n),d=c.length;d-- >0;)p=c[d],(!s||s(p,n,a))&&!h[p]&&(a[p]=n[p],h[p]=!0);n=i!==!1&&vu(n)}while(n&&(!i||i(n,a))&&n!==Object.prototype);return a},My=(n,a,i)=>{n=String(n),(i===void 0||i>n.length)&&(i=n.length),i-=a.length;const s=n.indexOf(a,i);return s!==-1&&s===i},Iy=n=>{if(!n)return null;if(Va(n))return n;let a=n.length;if(!qm(a))return null;const i=new Array(a);for(;a-- >0;)i[a]=n[a];return i},Dy=(n=>a=>n&&a instanceof n)(typeof Uint8Array<"u"&&vu(Uint8Array)),Fy=(n,a)=>{const s=(n&&n[Ms]).call(n);let c;for(;(c=s.next())&&!c.done;){const d=c.value;a.call(n,d[0],d[1])}},$y=(n,a)=>{let i;const s=[];for(;(i=n.exec(a))!==null;)s.push(i);return s},By=qn("HTMLFormElement"),Uy=n=>n.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(i,s,c){return s.toUpperCase()+c}),Tf=(({hasOwnProperty:n})=>(a,i)=>n.call(a,i))(Object.prototype),qy=qn("RegExp"),Vm=(n,a)=>{const i=Object.getOwnPropertyDescriptors(n),s={};Yi(i,(c,d)=>{let p;(p=a(c,d,n))!==!1&&(s[d]=p||c)}),Object.defineProperties(n,s)},Hy=n=>{Vm(n,(a,i)=>{if(pn(n)&&["arguments","caller","callee"].indexOf(i)!==-1)return!1;const s=n[i];if(pn(s)){if(a.enumerable=!1,"writable"in a){a.writable=!1;return}a.set||(a.set=()=>{throw Error("Can not rewrite read-only method '"+i+"'")})}})},Wy=(n,a)=>{const i={},s=c=>{c.forEach(d=>{i[d]=!0})};return Va(n)?s(n):s(String(n).split(a)),i},Vy=()=>{},Qy=(n,a)=>n!=null&&Number.isFinite(n=+n)?n:a;function Yy(n){return!!(n&&pn(n.append)&&n[Bm]==="FormData"&&n[Ms])}const Ky=n=>{const a=new Array(10),i=(s,c)=>{if(Fs(s)){if(a.indexOf(s)>=0)return;if(!("toJSON"in s)){a[c]=s;const d=Va(s)?[]:{};return Yi(s,(p,h)=>{const m=i(p,c+1);!$i(m)&&(d[h]=m)}),a[c]=void 0,d}}return s};return i(n,0)},Gy=qn("AsyncFunction"),Xy=n=>n&&(Fs(n)||pn(n))&&pn(n.then)&&pn(n.catch),Qm=((n,a)=>n?setImmediate:a?((i,s)=>(ca.addEventListener("message",({source:c,data:d})=>{c===ca&&d===i&&s.length&&s.shift()()},!1),c=>{s.push(c),ca.postMessage(i,"*")}))(`axios@${Math.random()}`,[]):i=>setTimeout(i))(typeof setImmediate=="function",pn(ca.postMessage)),Jy=typeof queueMicrotask<"u"?queueMicrotask.bind(ca):typeof process<"u"&&process.nextTick||Qm,Zy=n=>n!=null&&pn(n[Ms]),G={isArray:Va,isArrayBuffer:Um,isBuffer:gy,isFormData:Cy,isArrayBufferView:xy,isString:yy,isNumber:qm,isBoolean:vy,isObject:Fs,isPlainObject:ms,isReadableStream:Ny,isRequest:Ty,isResponse:_y,isHeaders:Ry,isUndefined:$i,isDate:wy,isFile:by,isBlob:jy,isRegExp:qy,isFunction:pn,isStream:ky,isURLSearchParams:Ey,isTypedArray:Dy,isFileList:Sy,forEach:Yi,merge:Jc,extend:Py,trim:zy,stripBOM:Ly,inherits:Oy,toFlatObject:Ay,kindOf:Is,kindOfTest:qn,endsWith:My,toArray:Iy,forEachEntry:Fy,matchAll:$y,isHTMLForm:By,hasOwnProperty:Tf,hasOwnProp:Tf,reduceDescriptors:Vm,freezeMethods:Hy,toObjectSet:Wy,toCamelCase:Uy,noop:Vy,toFiniteNumber:Qy,findKey:Hm,global:ca,isContextDefined:Wm,isSpecCompliantForm:Yy,toJSONObject:Ky,isAsyncFn:Gy,isThenable:Xy,setImmediate:Qm,asap:Jy,isIterable:Zy};function qe(n,a,i,s,c){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=n,this.name="AxiosError",a&&(this.code=a),i&&(this.config=i),s&&(this.request=s),c&&(this.response=c,this.status=c.status?c.status:null)}G.inherits(qe,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:G.toJSONObject(this.config),code:this.code,status:this.status}}});const Ym=qe.prototype,Km={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(n=>{Km[n]={value:n}});Object.defineProperties(qe,Km);Object.defineProperty(Ym,"isAxiosError",{value:!0});qe.from=(n,a,i,s,c,d)=>{const p=Object.create(Ym);return G.toFlatObject(n,p,function(m){return m!==Error.prototype},h=>h!=="isAxiosError"),qe.call(p,n.message,a,i,s,c),p.cause=n,p.name=n.name,d&&Object.assign(p,d),p};const ev=null;function Zc(n){return G.isPlainObject(n)||G.isArray(n)}function Gm(n){return G.endsWith(n,"[]")?n.slice(0,-2):n}function _f(n,a,i){return n?n.concat(a).map(function(c,d){return c=Gm(c),!i&&d?"["+c+"]":c}).join(i?".":""):a}function tv(n){return G.isArray(n)&&!n.some(Zc)}const nv=G.toFlatObject(G,{},null,function(a){return/^is[A-Z]/.test(a)});function $s(n,a,i){if(!G.isObject(n))throw new TypeError("target must be an object");a=a||new FormData,i=G.toFlatObject(i,{metaTokens:!0,dots:!1,indexes:!1},!1,function(j,k){return!G.isUndefined(k[j])});const s=i.metaTokens,c=i.visitor||x,d=i.dots,p=i.indexes,m=(i.Blob||typeof Blob<"u"&&Blob)&&G.isSpecCompliantForm(a);if(!G.isFunction(c))throw new TypeError("visitor must be a function");function g(b){if(b===null)return"";if(G.isDate(b))return b.toISOString();if(G.isBoolean(b))return b.toString();if(!m&&G.isBlob(b))throw new qe("Blob is not supported. Use a Buffer instead.");return G.isArrayBuffer(b)||G.isTypedArray(b)?m&&typeof Blob=="function"?new Blob([b]):Buffer.from(b):b}function x(b,j,k){let S=b;if(b&&!k&&typeof b=="object"){if(G.endsWith(j,"{}"))j=s?j:j.slice(0,-2),b=JSON.stringify(b);else if(G.isArray(b)&&tv(b)||(G.isFileList(b)||G.endsWith(j,"[]"))&&(S=G.toArray(b)))return j=Gm(j),S.forEach(function(F,Q){!(G.isUndefined(F)||F===null)&&a.append(p===!0?_f([j],Q,d):p===null?j:j+"[]",g(F))}),!1}return Zc(b)?!0:(a.append(_f(k,j,d),g(b)),!1)}const y=[],w=Object.assign(nv,{defaultVisitor:x,convertValue:g,isVisitable:Zc});function _(b,j){if(!G.isUndefined(b)){if(y.indexOf(b)!==-1)throw Error("Circular reference detected in "+j.join("."));y.push(b),G.forEach(b,function(S,I){(!(G.isUndefined(S)||S===null)&&c.call(a,S,G.isString(I)?I.trim():I,j,w))===!0&&_(S,j?j.concat(I):[I])}),y.pop()}}if(!G.isObject(n))throw new TypeError("data must be an object");return _(n),a}function Rf(n){const a={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(n).replace(/[!'()~]|%20|%00/g,function(s){return a[s]})}function wu(n,a){this._pairs=[],n&&$s(n,this,a)}const Xm=wu.prototype;Xm.append=function(a,i){this._pairs.push([a,i])};Xm.toString=function(a){const i=a?function(s){return a.call(this,s,Rf)}:Rf;return this._pairs.map(function(c){return i(c[0])+"="+i(c[1])},"").join("&")};function rv(n){return encodeURIComponent(n).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function Jm(n,a,i){if(!a)return n;const s=i&&i.encode||rv;G.isFunction(i)&&(i={serialize:i});const c=i&&i.serialize;let d;if(c?d=c(a,i):d=G.isURLSearchParams(a)?a.toString():new wu(a,i).toString(s),d){const p=n.indexOf("#");p!==-1&&(n=n.slice(0,p)),n+=(n.indexOf("?")===-1?"?":"&")+d}return n}class zf{constructor(){this.handlers=[]}use(a,i,s){return this.handlers.push({fulfilled:a,rejected:i,synchronous:s?s.synchronous:!1,runWhen:s?s.runWhen:null}),this.handlers.length-1}eject(a){this.handlers[a]&&(this.handlers[a]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(a){G.forEach(this.handlers,function(s){s!==null&&a(s)})}}const Zm={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},av=typeof URLSearchParams<"u"?URLSearchParams:wu,iv=typeof FormData<"u"?FormData:null,ov=typeof Blob<"u"?Blob:null,sv={isBrowser:!0,classes:{URLSearchParams:av,FormData:iv,Blob:ov},protocols:["http","https","file","blob","url","data"]},bu=typeof window<"u"&&typeof document<"u",eu=typeof navigator=="object"&&navigator||void 0,lv=bu&&(!eu||["ReactNative","NativeScript","NS"].indexOf(eu.product)<0),cv=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",uv=bu&&window.location.href||"http://localhost",dv=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:bu,hasStandardBrowserEnv:lv,hasStandardBrowserWebWorkerEnv:cv,navigator:eu,origin:uv},Symbol.toStringTag,{value:"Module"})),Ht={...dv,...sv};function pv(n,a){return $s(n,new Ht.classes.URLSearchParams,Object.assign({visitor:function(i,s,c,d){return Ht.isNode&&G.isBuffer(i)?(this.append(s,i.toString("base64")),!1):d.defaultVisitor.apply(this,arguments)}},a))}function fv(n){return G.matchAll(/\w+|\[(\w*)]/g,n).map(a=>a[0]==="[]"?"":a[1]||a[0])}function mv(n){const a={},i=Object.keys(n);let s;const c=i.length;let d;for(s=0;s<c;s++)d=i[s],a[d]=n[d];return a}function eh(n){function a(i,s,c,d){let p=i[d++];if(p==="__proto__")return!0;const h=Number.isFinite(+p),m=d>=i.length;return p=!p&&G.isArray(c)?c.length:p,m?(G.hasOwnProp(c,p)?c[p]=[c[p],s]:c[p]=s,!h):((!c[p]||!G.isObject(c[p]))&&(c[p]=[]),a(i,s,c[p],d)&&G.isArray(c[p])&&(c[p]=mv(c[p])),!h)}if(G.isFormData(n)&&G.isFunction(n.entries)){const i={};return G.forEachEntry(n,(s,c)=>{a(fv(s),c,i,0)}),i}return null}function hv(n,a,i){if(G.isString(n))try{return(a||JSON.parse)(n),G.trim(n)}catch(s){if(s.name!=="SyntaxError")throw s}return(i||JSON.stringify)(n)}const Ki={transitional:Zm,adapter:["xhr","http","fetch"],transformRequest:[function(a,i){const s=i.getContentType()||"",c=s.indexOf("application/json")>-1,d=G.isObject(a);if(d&&G.isHTMLForm(a)&&(a=new FormData(a)),G.isFormData(a))return c?JSON.stringify(eh(a)):a;if(G.isArrayBuffer(a)||G.isBuffer(a)||G.isStream(a)||G.isFile(a)||G.isBlob(a)||G.isReadableStream(a))return a;if(G.isArrayBufferView(a))return a.buffer;if(G.isURLSearchParams(a))return i.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),a.toString();let h;if(d){if(s.indexOf("application/x-www-form-urlencoded")>-1)return pv(a,this.formSerializer).toString();if((h=G.isFileList(a))||s.indexOf("multipart/form-data")>-1){const m=this.env&&this.env.FormData;return $s(h?{"files[]":a}:a,m&&new m,this.formSerializer)}}return d||c?(i.setContentType("application/json",!1),hv(a)):a}],transformResponse:[function(a){const i=this.transitional||Ki.transitional,s=i&&i.forcedJSONParsing,c=this.responseType==="json";if(G.isResponse(a)||G.isReadableStream(a))return a;if(a&&G.isString(a)&&(s&&!this.responseType||c)){const p=!(i&&i.silentJSONParsing)&&c;try{return JSON.parse(a)}catch(h){if(p)throw h.name==="SyntaxError"?qe.from(h,qe.ERR_BAD_RESPONSE,this,null,this.response):h}}return a}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Ht.classes.FormData,Blob:Ht.classes.Blob},validateStatus:function(a){return a>=200&&a<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};G.forEach(["delete","get","head","post","put","patch"],n=>{Ki.headers[n]={}});const gv=G.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),xv=n=>{const a={};let i,s,c;return n&&n.split(`
`).forEach(function(p){c=p.indexOf(":"),i=p.substring(0,c).trim().toLowerCase(),s=p.substring(c+1).trim(),!(!i||a[i]&&gv[i])&&(i==="set-cookie"?a[i]?a[i].push(s):a[i]=[s]:a[i]=a[i]?a[i]+", "+s:s)}),a},Pf=Symbol("internals");function Li(n){return n&&String(n).trim().toLowerCase()}function hs(n){return n===!1||n==null?n:G.isArray(n)?n.map(hs):String(n)}function yv(n){const a=Object.create(null),i=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let s;for(;s=i.exec(n);)a[s[1]]=s[2];return a}const vv=n=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(n.trim());function Ac(n,a,i,s,c){if(G.isFunction(s))return s.call(this,a,i);if(c&&(a=i),!!G.isString(a)){if(G.isString(s))return a.indexOf(s)!==-1;if(G.isRegExp(s))return s.test(a)}}function wv(n){return n.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(a,i,s)=>i.toUpperCase()+s)}function bv(n,a){const i=G.toCamelCase(" "+a);["get","set","has"].forEach(s=>{Object.defineProperty(n,s+i,{value:function(c,d,p){return this[s].call(this,a,c,d,p)},configurable:!0})})}let fn=class{constructor(a){a&&this.set(a)}set(a,i,s){const c=this;function d(h,m,g){const x=Li(m);if(!x)throw new Error("header name must be a non-empty string");const y=G.findKey(c,x);(!y||c[y]===void 0||g===!0||g===void 0&&c[y]!==!1)&&(c[y||m]=hs(h))}const p=(h,m)=>G.forEach(h,(g,x)=>d(g,x,m));if(G.isPlainObject(a)||a instanceof this.constructor)p(a,i);else if(G.isString(a)&&(a=a.trim())&&!vv(a))p(xv(a),i);else if(G.isObject(a)&&G.isIterable(a)){let h={},m,g;for(const x of a){if(!G.isArray(x))throw TypeError("Object iterator must return a key-value pair");h[g=x[0]]=(m=h[g])?G.isArray(m)?[...m,x[1]]:[m,x[1]]:x[1]}p(h,i)}else a!=null&&d(i,a,s);return this}get(a,i){if(a=Li(a),a){const s=G.findKey(this,a);if(s){const c=this[s];if(!i)return c;if(i===!0)return yv(c);if(G.isFunction(i))return i.call(this,c,s);if(G.isRegExp(i))return i.exec(c);throw new TypeError("parser must be boolean|regexp|function")}}}has(a,i){if(a=Li(a),a){const s=G.findKey(this,a);return!!(s&&this[s]!==void 0&&(!i||Ac(this,this[s],s,i)))}return!1}delete(a,i){const s=this;let c=!1;function d(p){if(p=Li(p),p){const h=G.findKey(s,p);h&&(!i||Ac(s,s[h],h,i))&&(delete s[h],c=!0)}}return G.isArray(a)?a.forEach(d):d(a),c}clear(a){const i=Object.keys(this);let s=i.length,c=!1;for(;s--;){const d=i[s];(!a||Ac(this,this[d],d,a,!0))&&(delete this[d],c=!0)}return c}normalize(a){const i=this,s={};return G.forEach(this,(c,d)=>{const p=G.findKey(s,d);if(p){i[p]=hs(c),delete i[d];return}const h=a?wv(d):String(d).trim();h!==d&&delete i[d],i[h]=hs(c),s[h]=!0}),this}concat(...a){return this.constructor.concat(this,...a)}toJSON(a){const i=Object.create(null);return G.forEach(this,(s,c)=>{s!=null&&s!==!1&&(i[c]=a&&G.isArray(s)?s.join(", "):s)}),i}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([a,i])=>a+": "+i).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(a){return a instanceof this?a:new this(a)}static concat(a,...i){const s=new this(a);return i.forEach(c=>s.set(c)),s}static accessor(a){const s=(this[Pf]=this[Pf]={accessors:{}}).accessors,c=this.prototype;function d(p){const h=Li(p);s[h]||(bv(c,p),s[h]=!0)}return G.isArray(a)?a.forEach(d):d(a),this}};fn.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);G.reduceDescriptors(fn.prototype,({value:n},a)=>{let i=a[0].toUpperCase()+a.slice(1);return{get:()=>n,set(s){this[i]=s}}});G.freezeMethods(fn);function Mc(n,a){const i=this||Ki,s=a||i,c=fn.from(s.headers);let d=s.data;return G.forEach(n,function(h){d=h.call(i,d,c.normalize(),a?a.status:void 0)}),c.normalize(),d}function th(n){return!!(n&&n.__CANCEL__)}function Qa(n,a,i){qe.call(this,n??"canceled",qe.ERR_CANCELED,a,i),this.name="CanceledError"}G.inherits(Qa,qe,{__CANCEL__:!0});function nh(n,a,i){const s=i.config.validateStatus;!i.status||!s||s(i.status)?n(i):a(new qe("Request failed with status code "+i.status,[qe.ERR_BAD_REQUEST,qe.ERR_BAD_RESPONSE][Math.floor(i.status/100)-4],i.config,i.request,i))}function jv(n){const a=/^([-+\w]{1,25})(:?\/\/|:)/.exec(n);return a&&a[1]||""}function Sv(n,a){n=n||10;const i=new Array(n),s=new Array(n);let c=0,d=0,p;return a=a!==void 0?a:1e3,function(m){const g=Date.now(),x=s[d];p||(p=g),i[c]=m,s[c]=g;let y=d,w=0;for(;y!==c;)w+=i[y++],y=y%n;if(c=(c+1)%n,c===d&&(d=(d+1)%n),g-p<a)return;const _=x&&g-x;return _?Math.round(w*1e3/_):void 0}}function kv(n,a){let i=0,s=1e3/a,c,d;const p=(g,x=Date.now())=>{i=x,c=null,d&&(clearTimeout(d),d=null),n.apply(null,g)};return[(...g)=>{const x=Date.now(),y=x-i;y>=s?p(g,x):(c=g,d||(d=setTimeout(()=>{d=null,p(c)},s-y)))},()=>c&&p(c)]}const js=(n,a,i=3)=>{let s=0;const c=Sv(50,250);return kv(d=>{const p=d.loaded,h=d.lengthComputable?d.total:void 0,m=p-s,g=c(m),x=p<=h;s=p;const y={loaded:p,total:h,progress:h?p/h:void 0,bytes:m,rate:g||void 0,estimated:g&&h&&x?(h-p)/g:void 0,event:d,lengthComputable:h!=null,[a?"download":"upload"]:!0};n(y)},i)},Lf=(n,a)=>{const i=n!=null;return[s=>a[0]({lengthComputable:i,total:n,loaded:s}),a[1]]},Of=n=>(...a)=>G.asap(()=>n(...a)),Cv=Ht.hasStandardBrowserEnv?((n,a)=>i=>(i=new URL(i,Ht.origin),n.protocol===i.protocol&&n.host===i.host&&(a||n.port===i.port)))(new URL(Ht.origin),Ht.navigator&&/(msie|trident)/i.test(Ht.navigator.userAgent)):()=>!0,Ev=Ht.hasStandardBrowserEnv?{write(n,a,i,s,c,d){const p=[n+"="+encodeURIComponent(a)];G.isNumber(i)&&p.push("expires="+new Date(i).toGMTString()),G.isString(s)&&p.push("path="+s),G.isString(c)&&p.push("domain="+c),d===!0&&p.push("secure"),document.cookie=p.join("; ")},read(n){const a=document.cookie.match(new RegExp("(^|;\\s*)("+n+")=([^;]*)"));return a?decodeURIComponent(a[3]):null},remove(n){this.write(n,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function Nv(n){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(n)}function Tv(n,a){return a?n.replace(/\/?\/$/,"")+"/"+a.replace(/^\/+/,""):n}function rh(n,a,i){let s=!Nv(a);return n&&(s||i==!1)?Tv(n,a):a}const Af=n=>n instanceof fn?{...n}:n;function fa(n,a){a=a||{};const i={};function s(g,x,y,w){return G.isPlainObject(g)&&G.isPlainObject(x)?G.merge.call({caseless:w},g,x):G.isPlainObject(x)?G.merge({},x):G.isArray(x)?x.slice():x}function c(g,x,y,w){if(G.isUndefined(x)){if(!G.isUndefined(g))return s(void 0,g,y,w)}else return s(g,x,y,w)}function d(g,x){if(!G.isUndefined(x))return s(void 0,x)}function p(g,x){if(G.isUndefined(x)){if(!G.isUndefined(g))return s(void 0,g)}else return s(void 0,x)}function h(g,x,y){if(y in a)return s(g,x);if(y in n)return s(void 0,g)}const m={url:d,method:d,data:d,baseURL:p,transformRequest:p,transformResponse:p,paramsSerializer:p,timeout:p,timeoutMessage:p,withCredentials:p,withXSRFToken:p,adapter:p,responseType:p,xsrfCookieName:p,xsrfHeaderName:p,onUploadProgress:p,onDownloadProgress:p,decompress:p,maxContentLength:p,maxBodyLength:p,beforeRedirect:p,transport:p,httpAgent:p,httpsAgent:p,cancelToken:p,socketPath:p,responseEncoding:p,validateStatus:h,headers:(g,x,y)=>c(Af(g),Af(x),y,!0)};return G.forEach(Object.keys(Object.assign({},n,a)),function(x){const y=m[x]||c,w=y(n[x],a[x],x);G.isUndefined(w)&&y!==h||(i[x]=w)}),i}const ah=n=>{const a=fa({},n);let{data:i,withXSRFToken:s,xsrfHeaderName:c,xsrfCookieName:d,headers:p,auth:h}=a;a.headers=p=fn.from(p),a.url=Jm(rh(a.baseURL,a.url,a.allowAbsoluteUrls),n.params,n.paramsSerializer),h&&p.set("Authorization","Basic "+btoa((h.username||"")+":"+(h.password?unescape(encodeURIComponent(h.password)):"")));let m;if(G.isFormData(i)){if(Ht.hasStandardBrowserEnv||Ht.hasStandardBrowserWebWorkerEnv)p.setContentType(void 0);else if((m=p.getContentType())!==!1){const[g,...x]=m?m.split(";").map(y=>y.trim()).filter(Boolean):[];p.setContentType([g||"multipart/form-data",...x].join("; "))}}if(Ht.hasStandardBrowserEnv&&(s&&G.isFunction(s)&&(s=s(a)),s||s!==!1&&Cv(a.url))){const g=c&&d&&Ev.read(d);g&&p.set(c,g)}return a},_v=typeof XMLHttpRequest<"u",Rv=_v&&function(n){return new Promise(function(i,s){const c=ah(n);let d=c.data;const p=fn.from(c.headers).normalize();let{responseType:h,onUploadProgress:m,onDownloadProgress:g}=c,x,y,w,_,b;function j(){_&&_(),b&&b(),c.cancelToken&&c.cancelToken.unsubscribe(x),c.signal&&c.signal.removeEventListener("abort",x)}let k=new XMLHttpRequest;k.open(c.method.toUpperCase(),c.url,!0),k.timeout=c.timeout;function S(){if(!k)return;const F=fn.from("getAllResponseHeaders"in k&&k.getAllResponseHeaders()),M={data:!h||h==="text"||h==="json"?k.responseText:k.response,status:k.status,statusText:k.statusText,headers:F,config:n,request:k};nh(function(J){i(J),j()},function(J){s(J),j()},M),k=null}"onloadend"in k?k.onloadend=S:k.onreadystatechange=function(){!k||k.readyState!==4||k.status===0&&!(k.responseURL&&k.responseURL.indexOf("file:")===0)||setTimeout(S)},k.onabort=function(){k&&(s(new qe("Request aborted",qe.ECONNABORTED,n,k)),k=null)},k.onerror=function(){s(new qe("Network Error",qe.ERR_NETWORK,n,k)),k=null},k.ontimeout=function(){let Q=c.timeout?"timeout of "+c.timeout+"ms exceeded":"timeout exceeded";const M=c.transitional||Zm;c.timeoutErrorMessage&&(Q=c.timeoutErrorMessage),s(new qe(Q,M.clarifyTimeoutError?qe.ETIMEDOUT:qe.ECONNABORTED,n,k)),k=null},d===void 0&&p.setContentType(null),"setRequestHeader"in k&&G.forEach(p.toJSON(),function(Q,M){k.setRequestHeader(M,Q)}),G.isUndefined(c.withCredentials)||(k.withCredentials=!!c.withCredentials),h&&h!=="json"&&(k.responseType=c.responseType),g&&([w,b]=js(g,!0),k.addEventListener("progress",w)),m&&k.upload&&([y,_]=js(m),k.upload.addEventListener("progress",y),k.upload.addEventListener("loadend",_)),(c.cancelToken||c.signal)&&(x=F=>{k&&(s(!F||F.type?new Qa(null,n,k):F),k.abort(),k=null)},c.cancelToken&&c.cancelToken.subscribe(x),c.signal&&(c.signal.aborted?x():c.signal.addEventListener("abort",x)));const I=jv(c.url);if(I&&Ht.protocols.indexOf(I)===-1){s(new qe("Unsupported protocol "+I+":",qe.ERR_BAD_REQUEST,n));return}k.send(d||null)})},zv=(n,a)=>{const{length:i}=n=n?n.filter(Boolean):[];if(a||i){let s=new AbortController,c;const d=function(g){if(!c){c=!0,h();const x=g instanceof Error?g:this.reason;s.abort(x instanceof qe?x:new Qa(x instanceof Error?x.message:x))}};let p=a&&setTimeout(()=>{p=null,d(new qe(`timeout ${a} of ms exceeded`,qe.ETIMEDOUT))},a);const h=()=>{n&&(p&&clearTimeout(p),p=null,n.forEach(g=>{g.unsubscribe?g.unsubscribe(d):g.removeEventListener("abort",d)}),n=null)};n.forEach(g=>g.addEventListener("abort",d));const{signal:m}=s;return m.unsubscribe=()=>G.asap(h),m}},Pv=function*(n,a){let i=n.byteLength;if(i<a){yield n;return}let s=0,c;for(;s<i;)c=s+a,yield n.slice(s,c),s=c},Lv=async function*(n,a){for await(const i of Ov(n))yield*Pv(i,a)},Ov=async function*(n){if(n[Symbol.asyncIterator]){yield*n;return}const a=n.getReader();try{for(;;){const{done:i,value:s}=await a.read();if(i)break;yield s}}finally{await a.cancel()}},Mf=(n,a,i,s)=>{const c=Lv(n,a);let d=0,p,h=m=>{p||(p=!0,s&&s(m))};return new ReadableStream({async pull(m){try{const{done:g,value:x}=await c.next();if(g){h(),m.close();return}let y=x.byteLength;if(i){let w=d+=y;i(w)}m.enqueue(new Uint8Array(x))}catch(g){throw h(g),g}},cancel(m){return h(m),c.return()}},{highWaterMark:2})},Bs=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",ih=Bs&&typeof ReadableStream=="function",Av=Bs&&(typeof TextEncoder=="function"?(n=>a=>n.encode(a))(new TextEncoder):async n=>new Uint8Array(await new Response(n).arrayBuffer())),oh=(n,...a)=>{try{return!!n(...a)}catch{return!1}},Mv=ih&&oh(()=>{let n=!1;const a=new Request(Ht.origin,{body:new ReadableStream,method:"POST",get duplex(){return n=!0,"half"}}).headers.has("Content-Type");return n&&!a}),If=64*1024,tu=ih&&oh(()=>G.isReadableStream(new Response("").body)),Ss={stream:tu&&(n=>n.body)};Bs&&(n=>{["text","arrayBuffer","blob","formData","stream"].forEach(a=>{!Ss[a]&&(Ss[a]=G.isFunction(n[a])?i=>i[a]():(i,s)=>{throw new qe(`Response type '${a}' is not supported`,qe.ERR_NOT_SUPPORT,s)})})})(new Response);const Iv=async n=>{if(n==null)return 0;if(G.isBlob(n))return n.size;if(G.isSpecCompliantForm(n))return(await new Request(Ht.origin,{method:"POST",body:n}).arrayBuffer()).byteLength;if(G.isArrayBufferView(n)||G.isArrayBuffer(n))return n.byteLength;if(G.isURLSearchParams(n)&&(n=n+""),G.isString(n))return(await Av(n)).byteLength},Dv=async(n,a)=>{const i=G.toFiniteNumber(n.getContentLength());return i??Iv(a)},Fv=Bs&&(async n=>{let{url:a,method:i,data:s,signal:c,cancelToken:d,timeout:p,onDownloadProgress:h,onUploadProgress:m,responseType:g,headers:x,withCredentials:y="same-origin",fetchOptions:w}=ah(n);g=g?(g+"").toLowerCase():"text";let _=zv([c,d&&d.toAbortSignal()],p),b;const j=_&&_.unsubscribe&&(()=>{_.unsubscribe()});let k;try{if(m&&Mv&&i!=="get"&&i!=="head"&&(k=await Dv(x,s))!==0){let M=new Request(a,{method:"POST",body:s,duplex:"half"}),R;if(G.isFormData(s)&&(R=M.headers.get("content-type"))&&x.setContentType(R),M.body){const[J,Z]=Lf(k,js(Of(m)));s=Mf(M.body,If,J,Z)}}G.isString(y)||(y=y?"include":"omit");const S="credentials"in Request.prototype;b=new Request(a,{...w,signal:_,method:i.toUpperCase(),headers:x.normalize().toJSON(),body:s,duplex:"half",credentials:S?y:void 0});let I=await fetch(b,w);const F=tu&&(g==="stream"||g==="response");if(tu&&(h||F&&j)){const M={};["status","statusText","headers"].forEach(re=>{M[re]=I[re]});const R=G.toFiniteNumber(I.headers.get("content-length")),[J,Z]=h&&Lf(R,js(Of(h),!0))||[];I=new Response(Mf(I.body,If,J,()=>{Z&&Z(),j&&j()}),M)}g=g||"text";let Q=await Ss[G.findKey(Ss,g)||"text"](I,n);return!F&&j&&j(),await new Promise((M,R)=>{nh(M,R,{data:Q,headers:fn.from(I.headers),status:I.status,statusText:I.statusText,config:n,request:b})})}catch(S){throw j&&j(),S&&S.name==="TypeError"&&/Load failed|fetch/i.test(S.message)?Object.assign(new qe("Network Error",qe.ERR_NETWORK,n,b),{cause:S.cause||S}):qe.from(S,S&&S.code,n,b)}}),nu={http:ev,xhr:Rv,fetch:Fv};G.forEach(nu,(n,a)=>{if(n){try{Object.defineProperty(n,"name",{value:a})}catch{}Object.defineProperty(n,"adapterName",{value:a})}});const Df=n=>`- ${n}`,$v=n=>G.isFunction(n)||n===null||n===!1,sh={getAdapter:n=>{n=G.isArray(n)?n:[n];const{length:a}=n;let i,s;const c={};for(let d=0;d<a;d++){i=n[d];let p;if(s=i,!$v(i)&&(s=nu[(p=String(i)).toLowerCase()],s===void 0))throw new qe(`Unknown adapter '${p}'`);if(s)break;c[p||"#"+d]=s}if(!s){const d=Object.entries(c).map(([h,m])=>`adapter ${h} `+(m===!1?"is not supported by the environment":"is not available in the build"));let p=a?d.length>1?`since :
`+d.map(Df).join(`
`):" "+Df(d[0]):"as no adapter specified";throw new qe("There is no suitable adapter to dispatch the request "+p,"ERR_NOT_SUPPORT")}return s},adapters:nu};function Ic(n){if(n.cancelToken&&n.cancelToken.throwIfRequested(),n.signal&&n.signal.aborted)throw new Qa(null,n)}function Ff(n){return Ic(n),n.headers=fn.from(n.headers),n.data=Mc.call(n,n.transformRequest),["post","put","patch"].indexOf(n.method)!==-1&&n.headers.setContentType("application/x-www-form-urlencoded",!1),sh.getAdapter(n.adapter||Ki.adapter)(n).then(function(s){return Ic(n),s.data=Mc.call(n,n.transformResponse,s),s.headers=fn.from(s.headers),s},function(s){return th(s)||(Ic(n),s&&s.response&&(s.response.data=Mc.call(n,n.transformResponse,s.response),s.response.headers=fn.from(s.response.headers))),Promise.reject(s)})}const lh="1.10.0",Us={};["object","boolean","number","function","string","symbol"].forEach((n,a)=>{Us[n]=function(s){return typeof s===n||"a"+(a<1?"n ":" ")+n}});const $f={};Us.transitional=function(a,i,s){function c(d,p){return"[Axios v"+lh+"] Transitional option '"+d+"'"+p+(s?". "+s:"")}return(d,p,h)=>{if(a===!1)throw new qe(c(p," has been removed"+(i?" in "+i:"")),qe.ERR_DEPRECATED);return i&&!$f[p]&&($f[p]=!0,console.warn(c(p," has been deprecated since v"+i+" and will be removed in the near future"))),a?a(d,p,h):!0}};Us.spelling=function(a){return(i,s)=>(console.warn(`${s} is likely a misspelling of ${a}`),!0)};function Bv(n,a,i){if(typeof n!="object")throw new qe("options must be an object",qe.ERR_BAD_OPTION_VALUE);const s=Object.keys(n);let c=s.length;for(;c-- >0;){const d=s[c],p=a[d];if(p){const h=n[d],m=h===void 0||p(h,d,n);if(m!==!0)throw new qe("option "+d+" must be "+m,qe.ERR_BAD_OPTION_VALUE);continue}if(i!==!0)throw new qe("Unknown option "+d,qe.ERR_BAD_OPTION)}}const gs={assertOptions:Bv,validators:Us},er=gs.validators;let da=class{constructor(a){this.defaults=a||{},this.interceptors={request:new zf,response:new zf}}async request(a,i){try{return await this._request(a,i)}catch(s){if(s instanceof Error){let c={};Error.captureStackTrace?Error.captureStackTrace(c):c=new Error;const d=c.stack?c.stack.replace(/^.+\n/,""):"";try{s.stack?d&&!String(s.stack).endsWith(d.replace(/^.+\n.+\n/,""))&&(s.stack+=`
`+d):s.stack=d}catch{}}throw s}}_request(a,i){typeof a=="string"?(i=i||{},i.url=a):i=a||{},i=fa(this.defaults,i);const{transitional:s,paramsSerializer:c,headers:d}=i;s!==void 0&&gs.assertOptions(s,{silentJSONParsing:er.transitional(er.boolean),forcedJSONParsing:er.transitional(er.boolean),clarifyTimeoutError:er.transitional(er.boolean)},!1),c!=null&&(G.isFunction(c)?i.paramsSerializer={serialize:c}:gs.assertOptions(c,{encode:er.function,serialize:er.function},!0)),i.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?i.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:i.allowAbsoluteUrls=!0),gs.assertOptions(i,{baseUrl:er.spelling("baseURL"),withXsrfToken:er.spelling("withXSRFToken")},!0),i.method=(i.method||this.defaults.method||"get").toLowerCase();let p=d&&G.merge(d.common,d[i.method]);d&&G.forEach(["delete","get","head","post","put","patch","common"],b=>{delete d[b]}),i.headers=fn.concat(p,d);const h=[];let m=!0;this.interceptors.request.forEach(function(j){typeof j.runWhen=="function"&&j.runWhen(i)===!1||(m=m&&j.synchronous,h.unshift(j.fulfilled,j.rejected))});const g=[];this.interceptors.response.forEach(function(j){g.push(j.fulfilled,j.rejected)});let x,y=0,w;if(!m){const b=[Ff.bind(this),void 0];for(b.unshift.apply(b,h),b.push.apply(b,g),w=b.length,x=Promise.resolve(i);y<w;)x=x.then(b[y++],b[y++]);return x}w=h.length;let _=i;for(y=0;y<w;){const b=h[y++],j=h[y++];try{_=b(_)}catch(k){j.call(this,k);break}}try{x=Ff.call(this,_)}catch(b){return Promise.reject(b)}for(y=0,w=g.length;y<w;)x=x.then(g[y++],g[y++]);return x}getUri(a){a=fa(this.defaults,a);const i=rh(a.baseURL,a.url,a.allowAbsoluteUrls);return Jm(i,a.params,a.paramsSerializer)}};G.forEach(["delete","get","head","options"],function(a){da.prototype[a]=function(i,s){return this.request(fa(s||{},{method:a,url:i,data:(s||{}).data}))}});G.forEach(["post","put","patch"],function(a){function i(s){return function(d,p,h){return this.request(fa(h||{},{method:a,headers:s?{"Content-Type":"multipart/form-data"}:{},url:d,data:p}))}}da.prototype[a]=i(),da.prototype[a+"Form"]=i(!0)});let Uv=class ch{constructor(a){if(typeof a!="function")throw new TypeError("executor must be a function.");let i;this.promise=new Promise(function(d){i=d});const s=this;this.promise.then(c=>{if(!s._listeners)return;let d=s._listeners.length;for(;d-- >0;)s._listeners[d](c);s._listeners=null}),this.promise.then=c=>{let d;const p=new Promise(h=>{s.subscribe(h),d=h}).then(c);return p.cancel=function(){s.unsubscribe(d)},p},a(function(d,p,h){s.reason||(s.reason=new Qa(d,p,h),i(s.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(a){if(this.reason){a(this.reason);return}this._listeners?this._listeners.push(a):this._listeners=[a]}unsubscribe(a){if(!this._listeners)return;const i=this._listeners.indexOf(a);i!==-1&&this._listeners.splice(i,1)}toAbortSignal(){const a=new AbortController,i=s=>{a.abort(s)};return this.subscribe(i),a.signal.unsubscribe=()=>this.unsubscribe(i),a.signal}static source(){let a;return{token:new ch(function(c){a=c}),cancel:a}}};function qv(n){return function(i){return n.apply(null,i)}}function Hv(n){return G.isObject(n)&&n.isAxiosError===!0}const ru={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(ru).forEach(([n,a])=>{ru[a]=n});function uh(n){const a=new da(n),i=$m(da.prototype.request,a);return G.extend(i,da.prototype,a,{allOwnKeys:!0}),G.extend(i,a,null,{allOwnKeys:!0}),i.create=function(c){return uh(fa(n,c))},i}const bt=uh(Ki);bt.Axios=da;bt.CanceledError=Qa;bt.CancelToken=Uv;bt.isCancel=th;bt.VERSION=lh;bt.toFormData=$s;bt.AxiosError=qe;bt.Cancel=bt.CanceledError;bt.all=function(a){return Promise.all(a)};bt.spread=qv;bt.isAxiosError=Hv;bt.mergeConfig=fa;bt.AxiosHeaders=fn;bt.formToJSON=n=>eh(G.isHTMLForm(n)?new FormData(n):n);bt.getAdapter=sh.getAdapter;bt.HttpStatusCode=ru;bt.default=bt;const{Axios:x3,AxiosError:y3,CanceledError:v3,isCancel:w3,CancelToken:b3,VERSION:j3,all:S3,Cancel:k3,isAxiosError:C3,spread:E3,toFormData:N3,AxiosHeaders:T3,HttpStatusCode:_3,formToJSON:R3,getAdapter:z3,mergeConfig:P3}=bt,He=bt.create({baseURL:"/api/v1",withCredentials:!0});var Dc={exports:{}},nt={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bf;function Wv(){if(Bf)return nt;Bf=1;var n=typeof Symbol=="function"&&Symbol.for,a=n?Symbol.for("react.element"):60103,i=n?Symbol.for("react.portal"):60106,s=n?Symbol.for("react.fragment"):60107,c=n?Symbol.for("react.strict_mode"):60108,d=n?Symbol.for("react.profiler"):60114,p=n?Symbol.for("react.provider"):60109,h=n?Symbol.for("react.context"):60110,m=n?Symbol.for("react.async_mode"):60111,g=n?Symbol.for("react.concurrent_mode"):60111,x=n?Symbol.for("react.forward_ref"):60112,y=n?Symbol.for("react.suspense"):60113,w=n?Symbol.for("react.suspense_list"):60120,_=n?Symbol.for("react.memo"):60115,b=n?Symbol.for("react.lazy"):60116,j=n?Symbol.for("react.block"):60121,k=n?Symbol.for("react.fundamental"):60117,S=n?Symbol.for("react.responder"):60118,I=n?Symbol.for("react.scope"):60119;function F(M){if(typeof M=="object"&&M!==null){var R=M.$$typeof;switch(R){case a:switch(M=M.type,M){case m:case g:case s:case d:case c:case y:return M;default:switch(M=M&&M.$$typeof,M){case h:case x:case b:case _:case p:return M;default:return R}}case i:return R}}}function Q(M){return F(M)===g}return nt.AsyncMode=m,nt.ConcurrentMode=g,nt.ContextConsumer=h,nt.ContextProvider=p,nt.Element=a,nt.ForwardRef=x,nt.Fragment=s,nt.Lazy=b,nt.Memo=_,nt.Portal=i,nt.Profiler=d,nt.StrictMode=c,nt.Suspense=y,nt.isAsyncMode=function(M){return Q(M)||F(M)===m},nt.isConcurrentMode=Q,nt.isContextConsumer=function(M){return F(M)===h},nt.isContextProvider=function(M){return F(M)===p},nt.isElement=function(M){return typeof M=="object"&&M!==null&&M.$$typeof===a},nt.isForwardRef=function(M){return F(M)===x},nt.isFragment=function(M){return F(M)===s},nt.isLazy=function(M){return F(M)===b},nt.isMemo=function(M){return F(M)===_},nt.isPortal=function(M){return F(M)===i},nt.isProfiler=function(M){return F(M)===d},nt.isStrictMode=function(M){return F(M)===c},nt.isSuspense=function(M){return F(M)===y},nt.isValidElementType=function(M){return typeof M=="string"||typeof M=="function"||M===s||M===g||M===d||M===c||M===y||M===w||typeof M=="object"&&M!==null&&(M.$$typeof===b||M.$$typeof===_||M.$$typeof===p||M.$$typeof===h||M.$$typeof===x||M.$$typeof===k||M.$$typeof===S||M.$$typeof===I||M.$$typeof===j)},nt.typeOf=F,nt}var Uf;function dh(){return Uf||(Uf=1,Dc.exports=Wv()),Dc.exports}var ph=dh();function Vv(n){function a(z,V,O,H,N){for(var ie=0,X=0,he=0,de=0,Ee,be,Je=0,Fe=0,Pe,$e=Pe=Ee=0,Ue=0,st=0,Jt=0,Ze=0,Ft=O.length,jt=Ft-1,dt,Le="",tt="",zt="",St="",kt;Ue<Ft;){if(be=O.charCodeAt(Ue),Ue===jt&&X+de+he+ie!==0&&(X!==0&&(be=X===47?10:47),de=he=ie=0,Ft++,jt++),X+de+he+ie===0){if(Ue===jt&&(0<st&&(Le=Le.replace(w,"")),0<Le.trim().length)){switch(be){case 32:case 9:case 59:case 13:case 10:break;default:Le+=O.charAt(Ue)}be=59}switch(be){case 123:for(Le=Le.trim(),Ee=Le.charCodeAt(0),Pe=1,Ze=++Ue;Ue<Ft;){switch(be=O.charCodeAt(Ue)){case 123:Pe++;break;case 125:Pe--;break;case 47:switch(be=O.charCodeAt(Ue+1)){case 42:case 47:e:{for($e=Ue+1;$e<jt;++$e)switch(O.charCodeAt($e)){case 47:if(be===42&&O.charCodeAt($e-1)===42&&Ue+2!==$e){Ue=$e+1;break e}break;case 10:if(be===47){Ue=$e+1;break e}}Ue=$e}}break;case 91:be++;case 40:be++;case 34:case 39:for(;Ue++<jt&&O.charCodeAt(Ue)!==be;);}if(Pe===0)break;Ue++}switch(Pe=O.substring(Ze,Ue),Ee===0&&(Ee=(Le=Le.replace(y,"").trim()).charCodeAt(0)),Ee){case 64:switch(0<st&&(Le=Le.replace(w,"")),be=Le.charCodeAt(1),be){case 100:case 109:case 115:case 45:st=V;break;default:st=we}if(Pe=a(V,st,Pe,be,N+1),Ze=Pe.length,0<$&&(st=i(we,Le,Jt),kt=h(3,Pe,st,V,ce,pe,Ze,be,N,H),Le=st.join(""),kt!==void 0&&(Ze=(Pe=kt.trim()).length)===0&&(be=0,Pe="")),0<Ze)switch(be){case 115:Le=Le.replace(R,p);case 100:case 109:case 45:Pe=Le+"{"+Pe+"}";break;case 107:Le=Le.replace(I,"$1 $2"),Pe=Le+"{"+Pe+"}",Pe=ze===1||ze===2&&d("@"+Pe,3)?"@-webkit-"+Pe+"@"+Pe:"@"+Pe;break;default:Pe=Le+Pe,H===112&&(Pe=(tt+=Pe,""))}else Pe="";break;default:Pe=a(V,i(V,Le,Jt),Pe,H,N+1)}zt+=Pe,Pe=Jt=st=$e=Ee=0,Le="",be=O.charCodeAt(++Ue);break;case 125:case 59:if(Le=(0<st?Le.replace(w,""):Le).trim(),1<(Ze=Le.length))switch($e===0&&(Ee=Le.charCodeAt(0),Ee===45||96<Ee&&123>Ee)&&(Ze=(Le=Le.replace(" ",":")).length),0<$&&(kt=h(1,Le,V,z,ce,pe,tt.length,H,N,H))!==void 0&&(Ze=(Le=kt.trim()).length)===0&&(Le="\0\0"),Ee=Le.charCodeAt(0),be=Le.charCodeAt(1),Ee){case 0:break;case 64:if(be===105||be===99){St+=Le+O.charAt(Ue);break}default:Le.charCodeAt(Ze-1)!==58&&(tt+=c(Le,Ee,be,Le.charCodeAt(2)))}Jt=st=$e=Ee=0,Le="",be=O.charCodeAt(++Ue)}}switch(be){case 13:case 10:X===47?X=0:1+Ee===0&&H!==107&&0<Le.length&&(st=1,Le+="\0"),0<$*A&&h(0,Le,V,z,ce,pe,tt.length,H,N,H),pe=1,ce++;break;case 59:case 125:if(X+de+he+ie===0){pe++;break}default:switch(pe++,dt=O.charAt(Ue),be){case 9:case 32:if(de+ie+X===0)switch(Je){case 44:case 58:case 9:case 32:dt="";break;default:be!==32&&(dt=" ")}break;case 0:dt="\\0";break;case 12:dt="\\f";break;case 11:dt="\\v";break;case 38:de+X+ie===0&&(st=Jt=1,dt="\f"+dt);break;case 108:if(de+X+ie+Te===0&&0<$e)switch(Ue-$e){case 2:Je===112&&O.charCodeAt(Ue-3)===58&&(Te=Je);case 8:Fe===111&&(Te=Fe)}break;case 58:de+X+ie===0&&($e=Ue);break;case 44:X+he+de+ie===0&&(st=1,dt+="\r");break;case 34:case 39:X===0&&(de=de===be?0:de===0?be:de);break;case 91:de+X+he===0&&ie++;break;case 93:de+X+he===0&&ie--;break;case 41:de+X+ie===0&&he--;break;case 40:if(de+X+ie===0){if(Ee===0)switch(2*Je+3*Fe){case 533:break;default:Ee=1}he++}break;case 64:X+he+de+ie+$e+Pe===0&&(Pe=1);break;case 42:case 47:if(!(0<de+ie+he))switch(X){case 0:switch(2*be+3*O.charCodeAt(Ue+1)){case 235:X=47;break;case 220:Ze=Ue,X=42}break;case 42:be===47&&Je===42&&Ze+2!==Ue&&(O.charCodeAt(Ze+2)===33&&(tt+=O.substring(Ze,Ue+1)),dt="",X=0)}}X===0&&(Le+=dt)}Fe=Je,Je=be,Ue++}if(Ze=tt.length,0<Ze){if(st=V,0<$&&(kt=h(2,tt,st,z,ce,pe,Ze,H,N,H),kt!==void 0&&(tt=kt).length===0))return St+tt+zt;if(tt=st.join(",")+"{"+tt+"}",ze*Te!==0){switch(ze!==2||d(tt,2)||(Te=0),Te){case 111:tt=tt.replace(Q,":-moz-$1")+tt;break;case 112:tt=tt.replace(F,"::-webkit-input-$1")+tt.replace(F,"::-moz-$1")+tt.replace(F,":-ms-input-$1")+tt}Te=0}}return St+tt+zt}function i(z,V,O){var H=V.trim().split(k);V=H;var N=H.length,ie=z.length;switch(ie){case 0:case 1:var X=0;for(z=ie===0?"":z[0]+" ";X<N;++X)V[X]=s(z,V[X],O).trim();break;default:var he=X=0;for(V=[];X<N;++X)for(var de=0;de<ie;++de)V[he++]=s(z[de]+" ",H[X],O).trim()}return V}function s(z,V,O){var H=V.charCodeAt(0);switch(33>H&&(H=(V=V.trim()).charCodeAt(0)),H){case 38:return V.replace(S,"$1"+z.trim());case 58:return z.trim()+V.replace(S,"$1"+z.trim());default:if(0<1*O&&0<V.indexOf("\f"))return V.replace(S,(z.charCodeAt(0)===58?"":"$1")+z.trim())}return z+V}function c(z,V,O,H){var N=z+";",ie=2*V+3*O+4*H;if(ie===944){z=N.indexOf(":",9)+1;var X=N.substring(z,N.length-1).trim();return X=N.substring(0,z).trim()+X+";",ze===1||ze===2&&d(X,1)?"-webkit-"+X+X:X}if(ze===0||ze===2&&!d(N,1))return N;switch(ie){case 1015:return N.charCodeAt(10)===97?"-webkit-"+N+N:N;case 951:return N.charCodeAt(3)===116?"-webkit-"+N+N:N;case 963:return N.charCodeAt(5)===110?"-webkit-"+N+N:N;case 1009:if(N.charCodeAt(4)!==100)break;case 969:case 942:return"-webkit-"+N+N;case 978:return"-webkit-"+N+"-moz-"+N+N;case 1019:case 983:return"-webkit-"+N+"-moz-"+N+"-ms-"+N+N;case 883:if(N.charCodeAt(8)===45)return"-webkit-"+N+N;if(0<N.indexOf("image-set(",11))return N.replace(ue,"$1-webkit-$2")+N;break;case 932:if(N.charCodeAt(4)===45)switch(N.charCodeAt(5)){case 103:return"-webkit-box-"+N.replace("-grow","")+"-webkit-"+N+"-ms-"+N.replace("grow","positive")+N;case 115:return"-webkit-"+N+"-ms-"+N.replace("shrink","negative")+N;case 98:return"-webkit-"+N+"-ms-"+N.replace("basis","preferred-size")+N}return"-webkit-"+N+"-ms-"+N+N;case 964:return"-webkit-"+N+"-ms-flex-"+N+N;case 1023:if(N.charCodeAt(8)!==99)break;return X=N.substring(N.indexOf(":",15)).replace("flex-","").replace("space-between","justify"),"-webkit-box-pack"+X+"-webkit-"+N+"-ms-flex-pack"+X+N;case 1005:return b.test(N)?N.replace(_,":-webkit-")+N.replace(_,":-moz-")+N:N;case 1e3:switch(X=N.substring(13).trim(),V=X.indexOf("-")+1,X.charCodeAt(0)+X.charCodeAt(V)){case 226:X=N.replace(M,"tb");break;case 232:X=N.replace(M,"tb-rl");break;case 220:X=N.replace(M,"lr");break;default:return N}return"-webkit-"+N+"-ms-"+X+N;case 1017:if(N.indexOf("sticky",9)===-1)break;case 975:switch(V=(N=z).length-10,X=(N.charCodeAt(V)===33?N.substring(0,V):N).substring(z.indexOf(":",7)+1).trim(),ie=X.charCodeAt(0)+(X.charCodeAt(7)|0)){case 203:if(111>X.charCodeAt(8))break;case 115:N=N.replace(X,"-webkit-"+X)+";"+N;break;case 207:case 102:N=N.replace(X,"-webkit-"+(102<ie?"inline-":"")+"box")+";"+N.replace(X,"-webkit-"+X)+";"+N.replace(X,"-ms-"+X+"box")+";"+N}return N+";";case 938:if(N.charCodeAt(5)===45)switch(N.charCodeAt(6)){case 105:return X=N.replace("-items",""),"-webkit-"+N+"-webkit-box-"+X+"-ms-flex-"+X+N;case 115:return"-webkit-"+N+"-ms-flex-item-"+N.replace(Z,"")+N;default:return"-webkit-"+N+"-ms-flex-line-pack"+N.replace("align-content","").replace(Z,"")+N}break;case 973:case 989:if(N.charCodeAt(3)!==45||N.charCodeAt(4)===122)break;case 931:case 953:if(se.test(z)===!0)return(X=z.substring(z.indexOf(":")+1)).charCodeAt(0)===115?c(z.replace("stretch","fill-available"),V,O,H).replace(":fill-available",":stretch"):N.replace(X,"-webkit-"+X)+N.replace(X,"-moz-"+X.replace("fill-",""))+N;break;case 962:if(N="-webkit-"+N+(N.charCodeAt(5)===102?"-ms-"+N:"")+N,O+H===211&&N.charCodeAt(13)===105&&0<N.indexOf("transform",10))return N.substring(0,N.indexOf(";",27)+1).replace(j,"$1-webkit-$2")+N}return N}function d(z,V){var O=z.indexOf(V===1?":":"{"),H=z.substring(0,V!==3?O:10);return O=z.substring(O+1,z.length-1),U(V!==2?H:H.replace(re,"$1"),O,V)}function p(z,V){var O=c(V,V.charCodeAt(0),V.charCodeAt(1),V.charCodeAt(2));return O!==V+";"?O.replace(J," or ($1)").substring(4):"("+V+")"}function h(z,V,O,H,N,ie,X,he,de,Ee){for(var be=0,Je=V,Fe;be<$;++be)switch(Fe=je[be].call(x,z,Je,O,H,N,ie,X,he,de,Ee)){case void 0:case!1:case!0:case null:break;default:Je=Fe}if(Je!==V)return Je}function m(z){switch(z){case void 0:case null:$=je.length=0;break;default:if(typeof z=="function")je[$++]=z;else if(typeof z=="object")for(var V=0,O=z.length;V<O;++V)m(z[V]);else A=!!z|0}return m}function g(z){return z=z.prefix,z!==void 0&&(U=null,z?typeof z!="function"?ze=1:(ze=2,U=z):ze=0),g}function x(z,V){var O=z;if(33>O.charCodeAt(0)&&(O=O.trim()),C=O,O=[C],0<$){var H=h(-1,V,O,O,ce,pe,0,0,0,0);H!==void 0&&typeof H=="string"&&(V=H)}var N=a(we,O,V,0,0);return 0<$&&(H=h(-2,N,O,O,ce,pe,N.length,0,0,0),H!==void 0&&(N=H)),C="",Te=0,pe=ce=1,N}var y=/^\0+/g,w=/[\0\r\f]/g,_=/: */g,b=/zoo|gra/,j=/([,: ])(transform)/g,k=/,\r+?/g,S=/([\t\r\n ])*\f?&/g,I=/@(k\w+)\s*(\S*)\s*/,F=/::(place)/g,Q=/:(read-only)/g,M=/[svh]\w+-[tblr]{2}/,R=/\(\s*(.*)\s*\)/g,J=/([\s\S]*?);/g,Z=/-self|flex-/g,re=/[^]*?(:[rp][el]a[\w-]+)[^]*/,se=/stretch|:\s*\w+\-(?:conte|avail)/,ue=/([^-])(image-set\()/,pe=1,ce=1,Te=0,ze=1,we=[],je=[],$=0,U=null,A=0,C="";return x.use=m,x.set=g,n!==void 0&&g(n),x}var Qv={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function Yv(n){var a=Object.create(null);return function(i){return a[i]===void 0&&(a[i]=n(i)),a[i]}}var Kv=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,qf=Yv(function(n){return Kv.test(n)||n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)<91}),Fc,Hf;function Gv(){if(Hf)return Fc;Hf=1;var n=dh(),a={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},s={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},c={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},d={};d[n.ForwardRef]=s,d[n.Memo]=c;function p(b){return n.isMemo(b)?c:d[b.$$typeof]||a}var h=Object.defineProperty,m=Object.getOwnPropertyNames,g=Object.getOwnPropertySymbols,x=Object.getOwnPropertyDescriptor,y=Object.getPrototypeOf,w=Object.prototype;function _(b,j,k){if(typeof j!="string"){if(w){var S=y(j);S&&S!==w&&_(b,S,k)}var I=m(j);g&&(I=I.concat(g(j)));for(var F=p(b),Q=p(j),M=0;M<I.length;++M){var R=I[M];if(!i[R]&&!(k&&k[R])&&!(Q&&Q[R])&&!(F&&F[R])){var J=x(j,R);try{h(b,R,J)}catch{}}}}return b}return Fc=_,Fc}var Xv=Gv();const Jv=lu(Xv);var _n={};function hr(){return(hr=Object.assign||function(n){for(var a=1;a<arguments.length;a++){var i=arguments[a];for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(n[s]=i[s])}return n}).apply(this,arguments)}var Wf=function(n,a){for(var i=[n[0]],s=0,c=a.length;s<c;s+=1)i.push(a[s],n[s+1]);return i},au=function(n){return n!==null&&typeof n=="object"&&(n.toString?n.toString():Object.prototype.toString.call(n))==="[object Object]"&&!ph.typeOf(n)},ks=Object.freeze([]),Ur=Object.freeze({});function Bi(n){return typeof n=="function"}function Vf(n){return n.displayName||n.name||"Component"}function ju(n){return n&&typeof n.styledComponentId=="string"}var Ha=typeof process<"u"&&_n!==void 0&&(_n.REACT_APP_SC_ATTR||_n.SC_ATTR)||"data-styled",Su=typeof window<"u"&&"HTMLElement"in window,Zv=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&_n!==void 0&&(_n.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&_n.REACT_APP_SC_DISABLE_SPEEDY!==""?_n.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&_n.REACT_APP_SC_DISABLE_SPEEDY:_n.SC_DISABLE_SPEEDY!==void 0&&_n.SC_DISABLE_SPEEDY!==""&&_n.SC_DISABLE_SPEEDY!=="false"&&_n.SC_DISABLE_SPEEDY));function Gi(n){for(var a=arguments.length,i=new Array(a>1?a-1:0),s=1;s<a;s++)i[s-1]=arguments[s];throw new Error("An error occurred. See https://git.io/JUIaE#"+n+" for more information."+(i.length>0?" Args: "+i.join(", "):""))}var ew=function(){function n(i){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=i}var a=n.prototype;return a.indexOfGroup=function(i){for(var s=0,c=0;c<i;c++)s+=this.groupSizes[c];return s},a.insertRules=function(i,s){if(i>=this.groupSizes.length){for(var c=this.groupSizes,d=c.length,p=d;i>=p;)(p<<=1)<0&&Gi(16,""+i);this.groupSizes=new Uint32Array(p),this.groupSizes.set(c),this.length=p;for(var h=d;h<p;h++)this.groupSizes[h]=0}for(var m=this.indexOfGroup(i+1),g=0,x=s.length;g<x;g++)this.tag.insertRule(m,s[g])&&(this.groupSizes[i]++,m++)},a.clearGroup=function(i){if(i<this.length){var s=this.groupSizes[i],c=this.indexOfGroup(i),d=c+s;this.groupSizes[i]=0;for(var p=c;p<d;p++)this.tag.deleteRule(c)}},a.getGroup=function(i){var s="";if(i>=this.length||this.groupSizes[i]===0)return s;for(var c=this.groupSizes[i],d=this.indexOfGroup(i),p=d+c,h=d;h<p;h++)s+=this.tag.getRule(h)+`/*!sc*/
`;return s},n}(),xs=new Map,Cs=new Map,Mi=1,is=function(n){if(xs.has(n))return xs.get(n);for(;Cs.has(Mi);)Mi++;var a=Mi++;return xs.set(n,a),Cs.set(a,n),a},tw=function(n){return Cs.get(n)},nw=function(n,a){a>=Mi&&(Mi=a+1),xs.set(n,a),Cs.set(a,n)},rw="style["+Ha+'][data-styled-version="5.3.10"]',aw=new RegExp("^"+Ha+'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'),iw=function(n,a,i){for(var s,c=i.split(","),d=0,p=c.length;d<p;d++)(s=c[d])&&n.registerName(a,s)},ow=function(n,a){for(var i=(a.textContent||"").split(`/*!sc*/
`),s=[],c=0,d=i.length;c<d;c++){var p=i[c].trim();if(p){var h=p.match(aw);if(h){var m=0|parseInt(h[1],10),g=h[2];m!==0&&(nw(g,m),iw(n,g,h[3]),n.getTag().insertRules(m,s)),s.length=0}else s.push(p)}}},sw=function(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null},fh=function(n){var a=document.head,i=n||a,s=document.createElement("style"),c=function(h){for(var m=h.childNodes,g=m.length;g>=0;g--){var x=m[g];if(x&&x.nodeType===1&&x.hasAttribute(Ha))return x}}(i),d=c!==void 0?c.nextSibling:null;s.setAttribute(Ha,"active"),s.setAttribute("data-styled-version","5.3.10");var p=sw();return p&&s.setAttribute("nonce",p),i.insertBefore(s,d),s},lw=function(){function n(i){var s=this.element=fh(i);s.appendChild(document.createTextNode("")),this.sheet=function(c){if(c.sheet)return c.sheet;for(var d=document.styleSheets,p=0,h=d.length;p<h;p++){var m=d[p];if(m.ownerNode===c)return m}Gi(17)}(s),this.length=0}var a=n.prototype;return a.insertRule=function(i,s){try{return this.sheet.insertRule(s,i),this.length++,!0}catch{return!1}},a.deleteRule=function(i){this.sheet.deleteRule(i),this.length--},a.getRule=function(i){var s=this.sheet.cssRules[i];return s!==void 0&&typeof s.cssText=="string"?s.cssText:""},n}(),cw=function(){function n(i){var s=this.element=fh(i);this.nodes=s.childNodes,this.length=0}var a=n.prototype;return a.insertRule=function(i,s){if(i<=this.length&&i>=0){var c=document.createTextNode(s),d=this.nodes[i];return this.element.insertBefore(c,d||null),this.length++,!0}return!1},a.deleteRule=function(i){this.element.removeChild(this.nodes[i]),this.length--},a.getRule=function(i){return i<this.length?this.nodes[i].textContent:""},n}(),uw=function(){function n(i){this.rules=[],this.length=0}var a=n.prototype;return a.insertRule=function(i,s){return i<=this.length&&(this.rules.splice(i,0,s),this.length++,!0)},a.deleteRule=function(i){this.rules.splice(i,1),this.length--},a.getRule=function(i){return i<this.length?this.rules[i]:""},n}(),Qf=Su,dw={isServer:!Su,useCSSOMInjection:!Zv},mh=function(){function n(i,s,c){i===void 0&&(i=Ur),s===void 0&&(s={}),this.options=hr({},dw,{},i),this.gs=s,this.names=new Map(c),this.server=!!i.isServer,!this.server&&Su&&Qf&&(Qf=!1,function(d){for(var p=document.querySelectorAll(rw),h=0,m=p.length;h<m;h++){var g=p[h];g&&g.getAttribute(Ha)!=="active"&&(ow(d,g),g.parentNode&&g.parentNode.removeChild(g))}}(this))}n.registerId=function(i){return is(i)};var a=n.prototype;return a.reconstructWithOptions=function(i,s){return s===void 0&&(s=!0),new n(hr({},this.options,{},i),this.gs,s&&this.names||void 0)},a.allocateGSInstance=function(i){return this.gs[i]=(this.gs[i]||0)+1},a.getTag=function(){return this.tag||(this.tag=(c=(s=this.options).isServer,d=s.useCSSOMInjection,p=s.target,i=c?new uw(p):d?new lw(p):new cw(p),new ew(i)));var i,s,c,d,p},a.hasNameForId=function(i,s){return this.names.has(i)&&this.names.get(i).has(s)},a.registerName=function(i,s){if(is(i),this.names.has(i))this.names.get(i).add(s);else{var c=new Set;c.add(s),this.names.set(i,c)}},a.insertRules=function(i,s,c){this.registerName(i,s),this.getTag().insertRules(is(i),c)},a.clearNames=function(i){this.names.has(i)&&this.names.get(i).clear()},a.clearRules=function(i){this.getTag().clearGroup(is(i)),this.clearNames(i)},a.clearTag=function(){this.tag=void 0},a.toString=function(){return function(i){for(var s=i.getTag(),c=s.length,d="",p=0;p<c;p++){var h=tw(p);if(h!==void 0){var m=i.names.get(h),g=s.getGroup(p);if(m&&g&&m.size){var x=Ha+".g"+p+'[id="'+h+'"]',y="";m!==void 0&&m.forEach(function(w){w.length>0&&(y+=w+",")}),d+=""+g+x+'{content:"'+y+`"}/*!sc*/
`}}}return d}(this)},n}(),pw=/(a)(d)/gi,Yf=function(n){return String.fromCharCode(n+(n>25?39:97))};function iu(n){var a,i="";for(a=Math.abs(n);a>52;a=a/52|0)i=Yf(a%52)+i;return(Yf(a%52)+i).replace(pw,"$1-$2")}var Ua=function(n,a){for(var i=a.length;i;)n=33*n^a.charCodeAt(--i);return n},hh=function(n){return Ua(5381,n)};function fw(n){for(var a=0;a<n.length;a+=1){var i=n[a];if(Bi(i)&&!ju(i))return!1}return!0}var mw=hh("5.3.10"),hw=function(){function n(a,i,s){this.rules=a,this.staticRulesId="",this.isStatic=(s===void 0||s.isStatic)&&fw(a),this.componentId=i,this.baseHash=Ua(mw,i),this.baseStyle=s,mh.registerId(i)}return n.prototype.generateAndInjectStyles=function(a,i,s){var c=this.componentId,d=[];if(this.baseStyle&&d.push(this.baseStyle.generateAndInjectStyles(a,i,s)),this.isStatic&&!s.hash)if(this.staticRulesId&&i.hasNameForId(c,this.staticRulesId))d.push(this.staticRulesId);else{var p=Wa(this.rules,a,i,s).join(""),h=iu(Ua(this.baseHash,p)>>>0);if(!i.hasNameForId(c,h)){var m=s(p,"."+h,void 0,c);i.insertRules(c,h,m)}d.push(h),this.staticRulesId=h}else{for(var g=this.rules.length,x=Ua(this.baseHash,s.hash),y="",w=0;w<g;w++){var _=this.rules[w];if(typeof _=="string")y+=_;else if(_){var b=Wa(_,a,i,s),j=Array.isArray(b)?b.join(""):b;x=Ua(x,j+w),y+=j}}if(y){var k=iu(x>>>0);if(!i.hasNameForId(c,k)){var S=s(y,"."+k,void 0,c);i.insertRules(c,k,S)}d.push(k)}}return d.join(" ")},n}(),gw=/^\s*\/\/.*$/gm,xw=[":","[",".","#"];function yw(n){var a,i,s,c,d=Ur,p=d.options,h=p===void 0?Ur:p,m=d.plugins,g=m===void 0?ks:m,x=new Vv(h),y=[],w=function(j){function k(S){if(S)try{j(S+"}")}catch{}}return function(S,I,F,Q,M,R,J,Z,re,se){switch(S){case 1:if(re===0&&I.charCodeAt(0)===64)return j(I+";"),"";break;case 2:if(Z===0)return I+"/*|*/";break;case 3:switch(Z){case 102:case 112:return j(F[0]+I),"";default:return I+(se===0?"/*|*/":"")}case-2:I.split("/*|*/}").forEach(k)}}}(function(j){y.push(j)}),_=function(j,k,S){return k===0&&xw.indexOf(S[i.length])!==-1||S.match(c)?j:"."+a};function b(j,k,S,I){I===void 0&&(I="&");var F=j.replace(gw,""),Q=k&&S?S+" "+k+" { "+F+" }":F;return a=I,i=k,s=new RegExp("\\"+i+"\\b","g"),c=new RegExp("(\\"+i+"\\b){2,}"),x(S||!k?"":k,Q)}return x.use([].concat(g,[function(j,k,S){j===2&&S.length&&S[0].lastIndexOf(i)>0&&(S[0]=S[0].replace(s,_))},w,function(j){if(j===-2){var k=y;return y=[],k}}])),b.hash=g.length?g.reduce(function(j,k){return k.name||Gi(15),Ua(j,k.name)},5381).toString():"",b}var gh=Qe.createContext();gh.Consumer;var xh=Qe.createContext(),vw=(xh.Consumer,new mh),ou=yw();function ww(){return T.useContext(gh)||vw}function bw(){return T.useContext(xh)||ou}var jw=function(){function n(a,i){var s=this;this.inject=function(c,d){d===void 0&&(d=ou);var p=s.name+d.hash;c.hasNameForId(s.id,p)||c.insertRules(s.id,p,d(s.rules,p,"@keyframes"))},this.toString=function(){return Gi(12,String(s.name))},this.name=a,this.id="sc-keyframes-"+a,this.rules=i}return n.prototype.getName=function(a){return a===void 0&&(a=ou),this.name+a.hash},n}(),Sw=/([A-Z])/,kw=/([A-Z])/g,Cw=/^ms-/,Ew=function(n){return"-"+n.toLowerCase()};function Kf(n){return Sw.test(n)?n.replace(kw,Ew).replace(Cw,"-ms-"):n}var Gf=function(n){return n==null||n===!1||n===""};function Wa(n,a,i,s){if(Array.isArray(n)){for(var c,d=[],p=0,h=n.length;p<h;p+=1)(c=Wa(n[p],a,i,s))!==""&&(Array.isArray(c)?d.push.apply(d,c):d.push(c));return d}if(Gf(n))return"";if(ju(n))return"."+n.styledComponentId;if(Bi(n)){if(typeof(g=n)!="function"||g.prototype&&g.prototype.isReactComponent||!a)return n;var m=n(a);return Wa(m,a,i,s)}var g;return n instanceof jw?i?(n.inject(i,s),n.getName(s)):n:au(n)?function x(y,w){var _,b,j=[];for(var k in y)y.hasOwnProperty(k)&&!Gf(y[k])&&(Array.isArray(y[k])&&y[k].isCss||Bi(y[k])?j.push(Kf(k)+":",y[k],";"):au(y[k])?j.push.apply(j,x(y[k],k)):j.push(Kf(k)+": "+(_=k,(b=y[k])==null||typeof b=="boolean"||b===""?"":typeof b!="number"||b===0||_ in Qv||_.startsWith("--")?String(b).trim():b+"px")+";"));return w?[w+" {"].concat(j,["}"]):j}(n):n.toString()}var Xf=function(n){return Array.isArray(n)&&(n.isCss=!0),n};function Nw(n){for(var a=arguments.length,i=new Array(a>1?a-1:0),s=1;s<a;s++)i[s-1]=arguments[s];return Bi(n)||au(n)?Xf(Wa(Wf(ks,[n].concat(i)))):i.length===0&&n.length===1&&typeof n[0]=="string"?n:Xf(Wa(Wf(n,i)))}var Tw=function(n,a,i){return i===void 0&&(i=Ur),n.theme!==i.theme&&n.theme||a||i.theme},_w=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Rw=/(^-|-$)/g;function $c(n){return n.replace(_w,"-").replace(Rw,"")}var zw=function(n){return iu(hh(n)>>>0)};function os(n){return typeof n=="string"&&!0}var su=function(n){return typeof n=="function"||typeof n=="object"&&n!==null&&!Array.isArray(n)},Pw=function(n){return n!=="__proto__"&&n!=="constructor"&&n!=="prototype"};function Lw(n,a,i){var s=n[i];su(a)&&su(s)?yh(s,a):n[i]=a}function yh(n){for(var a=arguments.length,i=new Array(a>1?a-1:0),s=1;s<a;s++)i[s-1]=arguments[s];for(var c=0,d=i;c<d.length;c++){var p=d[c];if(su(p))for(var h in p)Pw(h)&&Lw(n,p[h],h)}return n}var vh=Qe.createContext();vh.Consumer;var Bc={};function wh(n,a,i){var s=ju(n),c=!os(n),d=a.attrs,p=d===void 0?ks:d,h=a.componentId,m=h===void 0?function(I,F){var Q=typeof I!="string"?"sc":$c(I);Bc[Q]=(Bc[Q]||0)+1;var M=Q+"-"+zw("5.3.10"+Q+Bc[Q]);return F?F+"-"+M:M}(a.displayName,a.parentComponentId):h,g=a.displayName,x=g===void 0?function(I){return os(I)?"styled."+I:"Styled("+Vf(I)+")"}(n):g,y=a.displayName&&a.componentId?$c(a.displayName)+"-"+a.componentId:a.componentId||m,w=s&&n.attrs?Array.prototype.concat(n.attrs,p).filter(Boolean):p,_=a.shouldForwardProp;s&&n.shouldForwardProp&&(_=a.shouldForwardProp?function(I,F,Q){return n.shouldForwardProp(I,F,Q)&&a.shouldForwardProp(I,F,Q)}:n.shouldForwardProp);var b,j=new hw(i,y,s?n.componentStyle:void 0),k=j.isStatic&&p.length===0,S=function(I,F){return function(Q,M,R,J){var Z=Q.attrs,re=Q.componentStyle,se=Q.defaultProps,ue=Q.foldedComponentIds,pe=Q.shouldForwardProp,ce=Q.styledComponentId,Te=Q.target,ze=function(H,N,ie){H===void 0&&(H=Ur);var X=hr({},N,{theme:H}),he={};return ie.forEach(function(de){var Ee,be,Je,Fe=de;for(Ee in Bi(Fe)&&(Fe=Fe(X)),Fe)X[Ee]=he[Ee]=Ee==="className"?(be=he[Ee],Je=Fe[Ee],be&&Je?be+" "+Je:be||Je):Fe[Ee]}),[X,he]}(Tw(M,T.useContext(vh),se)||Ur,M,Z),we=ze[0],je=ze[1],$=function(H,N,ie,X){var he=ww(),de=bw(),Ee=N?H.generateAndInjectStyles(Ur,he,de):H.generateAndInjectStyles(ie,he,de);return Ee}(re,J,we),U=R,A=je.$as||M.$as||je.as||M.as||Te,C=os(A),z=je!==M?hr({},M,{},je):M,V={};for(var O in z)O[0]!=="$"&&O!=="as"&&(O==="forwardedAs"?V.as=z[O]:(pe?pe(O,qf,A):!C||qf(O))&&(V[O]=z[O]));return M.style&&je.style!==M.style&&(V.style=hr({},M.style,{},je.style)),V.className=Array.prototype.concat(ue,ce,$!==ce?$:null,M.className,je.className).filter(Boolean).join(" "),V.ref=U,T.createElement(A,V)}(b,I,F,k)};return S.displayName=x,(b=Qe.forwardRef(S)).attrs=w,b.componentStyle=j,b.displayName=x,b.shouldForwardProp=_,b.foldedComponentIds=s?Array.prototype.concat(n.foldedComponentIds,n.styledComponentId):ks,b.styledComponentId=y,b.target=s?n.target:n,b.withComponent=function(I){var F=a.componentId,Q=function(R,J){if(R==null)return{};var Z,re,se={},ue=Object.keys(R);for(re=0;re<ue.length;re++)Z=ue[re],J.indexOf(Z)>=0||(se[Z]=R[Z]);return se}(a,["componentId"]),M=F&&F+"-"+(os(I)?I:$c(Vf(I)));return wh(I,hr({},Q,{attrs:w,componentId:M}),i)},Object.defineProperty(b,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(I){this._foldedDefaultProps=s?yh({},n.defaultProps,I):I}}),Object.defineProperty(b,"toString",{value:function(){return"."+b.styledComponentId}}),c&&Jv(b,n,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0,withComponent:!0}),b}var Be=function(n){return function a(i,s,c){if(c===void 0&&(c=Ur),!ph.isValidElementType(s))return Gi(1,String(s));var d=function(){return i(s,c,Nw.apply(void 0,arguments))};return d.withConfig=function(p){return a(i,s,hr({},c,{},p))},d.attrs=function(p){return a(i,s,hr({},c,{attrs:Array.prototype.concat(c.attrs,p).filter(Boolean)}))},d}(wh,n)};["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","textPath","tspan"].forEach(function(n){Be[n]=Be(n)});const Ow=Be.div`
  width: 100%;
  max-width: 30%;
  .form-box {
    padding: 25px;
    width: 22rem;
    background-color: aqua;
    border-radius: 5px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    background-color: var(--primary-100);
  }
  .form-box h3 {
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: 0.8px;
    padding: 20px 0;
    color: var(--primary-37);
    margin: 10px 0;
  }

  .form-context {
    display: grid;
    max-width: 100vw;
    margin-bottom: 19px;
  }

  .text-context p {
    line-height: 1.375rem;
  }

  .form-label {
    padding-bottom: 10px;
    text-transform: capitalize;
  }
  .form-input {
    padding: 8px 10px;
    border-radius: 5px;
    border: 1px solid var(--small-text-color);
    font-size: 17px;
    letter-spacing: 1px;
    font-family: var(--roboto);
  }

  .btn {
    text-transform: capitalize;
    margin: 30px 0;
  }
`,xr="/assets/logo-D-hsyS3U.png",Aw=()=>{const{isAuth:n,userName:a}=E1("root")||{};return o.jsx("nav",{className:"navbar-hero",children:o.jsxs("div",{className:"nav-container",children:[o.jsx("div",{className:"logo-box",children:o.jsx("img",{src:xr,alt:"OK_OFFICER_LOGO",className:"logo"})}),n?o.jsx(Wt,{method:"post",action:"/logout",children:o.jsxs("button",{type:"submit",className:"btn",children:["Logout",a?` (${a})`:""]})}):o.jsx(Rt,{to:"/login",type:"button",className:"btn",children:"Login"})]})})};var bh={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Jf=Qe.createContext&&Qe.createContext(bh),Mw=["attr","size","title"];function Iw(n,a){if(n==null)return{};var i=Dw(n,a),s,c;if(Object.getOwnPropertySymbols){var d=Object.getOwnPropertySymbols(n);for(c=0;c<d.length;c++)s=d[c],!(a.indexOf(s)>=0)&&Object.prototype.propertyIsEnumerable.call(n,s)&&(i[s]=n[s])}return i}function Dw(n,a){if(n==null)return{};var i={};for(var s in n)if(Object.prototype.hasOwnProperty.call(n,s)){if(a.indexOf(s)>=0)continue;i[s]=n[s]}return i}function Es(){return Es=Object.assign?Object.assign.bind():function(n){for(var a=1;a<arguments.length;a++){var i=arguments[a];for(var s in i)Object.prototype.hasOwnProperty.call(i,s)&&(n[s]=i[s])}return n},Es.apply(this,arguments)}function Zf(n,a){var i=Object.keys(n);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(n);a&&(s=s.filter(function(c){return Object.getOwnPropertyDescriptor(n,c).enumerable})),i.push.apply(i,s)}return i}function Ns(n){for(var a=1;a<arguments.length;a++){var i=arguments[a]!=null?arguments[a]:{};a%2?Zf(Object(i),!0).forEach(function(s){Fw(n,s,i[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(i)):Zf(Object(i)).forEach(function(s){Object.defineProperty(n,s,Object.getOwnPropertyDescriptor(i,s))})}return n}function Fw(n,a,i){return a=$w(a),a in n?Object.defineProperty(n,a,{value:i,enumerable:!0,configurable:!0,writable:!0}):n[a]=i,n}function $w(n){var a=Bw(n,"string");return typeof a=="symbol"?a:a+""}function Bw(n,a){if(typeof n!="object"||!n)return n;var i=n[Symbol.toPrimitive];if(i!==void 0){var s=i.call(n,a);if(typeof s!="object")return s;throw new TypeError("@@toPrimitive must return a primitive value.")}return(a==="string"?String:Number)(n)}function jh(n){return n&&n.map((a,i)=>Qe.createElement(a.tag,Ns({key:i},a.attr),jh(a.child)))}function vt(n){return a=>Qe.createElement(Uw,Es({attr:Ns({},n.attr)},a),jh(n.child))}function Uw(n){var a=i=>{var{attr:s,size:c,title:d}=n,p=Iw(n,Mw),h=c||i.size||"1em",m;return i.className&&(m=i.className),n.className&&(m=(m?m+" ":"")+n.className),Qe.createElement("svg",Es({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},i.attr,s,p,{className:m,style:Ns(Ns({color:n.color||i.color},i.style),n.style),height:h,width:h,xmlns:"http://www.w3.org/2000/svg"}),d&&Qe.createElement("title",null,d),n.children)};return Jf!==void 0?Qe.createElement(Jf.Consumer,null,i=>a(i)):a(bh)}function qw(n){return vt({attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M20 10.999h2C22 5.869 18.127 2 12.99 2v2C17.052 4 20 6.943 20 10.999z"},child:[]},{tag:"path",attr:{d:"M13 8c2.103 0 3 .897 3 3h2c0-3.225-1.775-5-5-5v2zm3.422 5.443a1.001 1.001 0 0 0-1.391.043l-2.393 2.461c-.576-.11-1.734-.471-2.926-1.66-1.192-1.193-1.553-2.354-1.66-2.926l2.459-2.394a1 1 0 0 0 .043-1.391L6.859 3.513a1 1 0 0 0-1.391-.087l-2.17 1.861a1 1 0 0 0-.29.649c-.015.25-.301 6.172 4.291 10.766C11.305 20.707 16.323 21 17.705 21c.202 0 .326-.006.359-.008a.992.992 0 0 0 .648-.291l1.86-2.171a1 1 0 0 0-.086-1.391l-4.064-3.696z"},child:[]}]})(n)}function Hw(n){return vt({attr:{viewBox:"0 0 256 256",fill:"currentColor"},child:[{tag:"path",attr:{d:"M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z"},child:[]}]})(n)}function Ww(n){return vt({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z"},child:[]}]})(n)}function Vw(n){return vt({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"},child:[]}]})(n)}function Qw(n){return vt({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M211.2 96a64 64 0 1 0 -128 0 64 64 0 1 0 128 0zM32 256c0 17.7 14.3 32 32 32l85.6 0c10.1-39.4 38.6-71.5 75.8-86.6c-9.7-6-21.2-9.4-33.4-9.4l-96 0c-35.3 0-64 28.7-64 64zm461.6 32l82.4 0c17.7 0 32-14.3 32-32c0-35.3-28.7-64-64-64l-96 0c-11.7 0-22.7 3.1-32.1 8.6c38.1 14.8 67.4 47.3 77.7 87.4zM391.2 226.4c-6.9-1.6-14.2-2.4-21.6-2.4l-96 0c-8.5 0-16.7 1.1-24.5 3.1c-30.8 8.1-55.6 31.1-66.1 60.9c-3.5 10-5.5 20.8-5.5 32c0 17.7 14.3 32 32 32l224 0c17.7 0 32-14.3 32-32c0-11.2-1.9-22-5.5-32c-10.8-30.7-36.8-54.2-68.9-61.6zM563.2 96a64 64 0 1 0 -128 0 64 64 0 1 0 128 0zM321.6 192a80 80 0 1 0 0-160 80 80 0 1 0 0 160zM32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l576 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416z"},child:[]}]})(n)}function Yw(n){return vt({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm121.8 169.9l-40.7 191.8c-3 13.6-11.1 16.9-22.4 10.5l-62-45.7-29.9 28.8c-3.3 3.3-6.1 6.1-12.5 6.1l4.4-63.1 114.9-103.8c5-4.4-1.1-6.9-7.7-2.5l-142 89.4-61.2-19.1c-13.3-4.2-13.6-13.3 2.8-19.7l239.1-92.2c11.1-4 20.8 2.7 17.2 19.5z"},child:[]}]})(n)}function Kw(n){return vt({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M448 75.2v361.7c0 24.3-19 43.2-43.2 43.2H43.2C19.3 480 0 461.4 0 436.8V75.2C0 51.1 18.8 32 43.2 32h361.7c24 0 43.1 18.8 43.1 43.2zm-37.3 361.6V75.2c0-3-2.6-5.8-5.8-5.8h-9.3L285.3 144 224 94.1 162.8 144 52.5 69.3h-9.3c-3.2 0-5.8 2.8-5.8 5.8v361.7c0 3 2.6 5.8 5.8 5.8h361.7c3.2.1 5.8-2.7 5.8-5.8zM150.2 186v37H76.7v-37h73.5zm0 74.4v37.3H76.7v-37.3h73.5zm11.1-147.3l54-43.7H96.8l64.5 43.7zm210 72.9v37h-196v-37h196zm0 74.4v37.3h-196v-37.3h196zm-84.6-147.3l64.5-43.7H232.8l53.9 43.7zM371.3 335v37.3h-99.4V335h99.4z"},child:[]}]})(n)}function Gw(n){return vt({attr:{viewBox:"0 0 352 512"},child:[{tag:"path",attr:{d:"M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"},child:[]}]})(n)}function Xw(n){return vt({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm0 96c48.6 0 88 39.4 88 88s-39.4 88-88 88-88-39.4-88-88 39.4-88 88-88zm0 344c-58.7 0-111.3-26.6-146.5-68.2 18.8-35.4 55.6-59.8 98.5-59.8 2.4 0 4.8.4 7.1 1.1 13 4.2 26.6 6.9 40.9 6.9 14.3 0 28-2.7 40.9-6.9 2.3-.7 4.7-1.1 7.1-1.1 42.9 0 79.7 24.4 98.5 59.8C359.3 421.4 306.7 448 248 448z"},child:[]}]})(n)}function Sh(n){return vt({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M319.4 320.6L224 416l-95.4-95.4C57.1 323.7 0 382.2 0 454.4v9.6c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-9.6c0-72.2-57.1-130.7-128.6-133.8zM13.6 79.8l6.4 1.5v58.4c-7 4.2-12 11.5-12 20.3 0 8.4 4.6 15.4 11.1 19.7L3.5 242c-1.7 6.9 2.1 14 7.6 14h41.8c5.5 0 9.3-7.1 7.6-14l-15.6-62.3C51.4 175.4 56 168.4 56 160c0-8.8-5-16.1-12-20.3V87.1l66 15.9c-8.6 17.2-14 36.4-14 57 0 70.7 57.3 128 128 128s128-57.3 128-128c0-20.6-5.3-39.8-14-57l96.3-23.2c18.2-4.4 18.2-27.1 0-31.5l-190.4-46c-13-3.1-26.7-3.1-39.7 0L13.6 48.2c-18.1 4.4-18.1 27.2 0 31.6z"},child:[]}]})(n)}function Jw(n){return vt({attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"},child:[]}]})(n)}const Zw=Be.footer`
  .footer-section {
    width: 100%;
  }
  .footer-context {
    max-width: 1300px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    padding: 15px;
    margin: 0 auto;
  }

  .call-section {
    color: var(--primary-37);
    display: flex;
    font-size: 22px;
    letter-spacing: 1px;
    font-weight: 600;
    padding-bottom: 10px;
  }

  .call-section span {
    font-size: 18px;
    margin-left: 10px;
    font-weight: 500;
    color: var(--primary-37);
  }

  .social-media {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  .social-media a {
    font-size: 20px;
    padding: 0 3px;
    color: var(--primary-37);
  }

  .social-icons:nth-child(1) {
    font-size: 23px;
  }
  .social-icons:nth-child(3) {
    font-size: 22px;
  }
  .social-icons:nth-child(4) {
    font-size: 22px;
  }

  @media screen and (max-width: 768px) {
    .footer-context {
      height: 60px;
      justify-content: center;
      flex-direction: column;
      padding: 15px;
    }
  }

  /* Footer Section Ends */

  @media screen and (max-width: 768px) {
    .logo {
      width: 180px;
    }
  }
`,kh=()=>o.jsx(Zw,{children:o.jsx("div",{className:"footer-section",children:o.jsxs("footer",{className:"footer-context",children:[o.jsxs("div",{className:"call-section",children:[o.jsx(qw,{}),o.jsx("span",{children:"+91-8310643443"})]}),o.jsxs("div",{className:"social-media",children:[o.jsx(Rt,{to:"https://www.instagram.com/ok_officer/?igsh=a2k5MDc2dTU1dXll#",className:"social-icons instagram",children:o.jsx(Hw,{})}),o.jsx(Rt,{to:"https://www.facebook.com/people/OK-Officer/61572941964016/#",className:"social-icons",children:o.jsx(Ww,{})}),o.jsx(Rt,{to:"https://t.me/okofficer999",className:"social-icons linked-in",children:o.jsx(Yw,{})}),o.jsx(Rt,{to:"https://www.youtube.com/@okofficer",className:"social-icons",children:o.jsx(Jw,{})})]})]})})}),mt=({type:n,name:a,labelText:i,defaultValue:s,required:c})=>o.jsxs("div",{className:"form-context",children:[o.jsx("label",{htmlFor:a,className:"form-label",children:a&&i}),o.jsx("input",{type:n,name:a,id:a,defaultValue:s,required:c,className:"form-input"})]}),eb=Be.aside`
  @media (min-width: 992px) {
    display: none;
  }
  .sidebar-container {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: -1;
    opacity: 0;
    transition: var(--transition);
    visibility: hidden;
  }
  .show-sidebar {
    z-index: 99;
    opacity: 1;
    visibility: visible;
  }
  .content {
    background: var(--background-secondary-color);
    width: 400px;
    height: 81vh;
    border-radius: var(--border-radius);
    padding: 4rem 2rem;
    position: relative;
    display: flex;
    align-items: center;
    flex-direction: column;
  }
  .close-btn {
    position: absolute;
    top: 10px;
    left: 10px;
    background: transparent;
    border-color: transparent;
    font-size: 2rem;
    color: var(--primary-37);
    cursor: pointer;
  }
  .nav-links {
    padding-top: 2rem;
    display: flex;
    flex-direction: column;
  }
  .nav-link {
    display: flex;
    align-items: center;
    color: var(--text-secondary-color);
    padding: 1rem 0;
    text-transform: capitalize;
    transition: var(--transition);
  }
  .nav-link:hover {
    color: var(--primary-37);
  }
  .icon {
    font-size: 1.5rem;
    margin-right: 1rem;
    display: grid;
    place-items: center;
  }
  .active {
    color: var(--primary-37);
  }
`,Ch=T.createContext(),qs=()=>T.useContext(Ch);function tb(n){return vt({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M496 496H16V16h32v448h448v32z"},child:[]},{tag:"path",attr:{d:"M192 432H80V208h112zm144 0H224V160h112zm143.64 0h-112V96h112z"},child:[]}]})(n)}function nb(n){return vt({attr:{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"},child:[{tag:"path",attr:{d:"M12 19h-6a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v4.5"},child:[]},{tag:"path",attr:{d:"M3 10h18"},child:[]},{tag:"path",attr:{d:"M16 19h6"},child:[]},{tag:"path",attr:{d:"M19 16l3 3l-3 3"},child:[]},{tag:"path",attr:{d:"M7.005 15h.005"},child:[]},{tag:"path",attr:{d:"M11 15h2"},child:[]}]})(n)}function rb(n){return vt({attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",strokeWidth:"2",d:"M5,18 L8,18 L8,6 L5,6 L5,18 Z M12,2 L12,22 L12,2 Z M1,22 L23,22 L23,2 L1,2 L1,22 Z"},child:[]}]})(n)}function ab(n){return vt({attr:{viewBox:"0 0 1024 1024",fill:"currentColor",fillRule:"evenodd"},child:[{tag:"path",attr:{d:"M557.208 129c3.69 0 6.715 2.952 6.715 6.648v114.55h243.802c3.742 0 6.636 3.111 6.649 6.847.013 23.918-6.052 54.683-19.855 54.683H563.936v81.1h166.189c7.684 0 13.803 6.515 13.245 14.186l-.114 1.506c-.693 90.203-30.622 180.642-79.52 259.653l8.719 3.815c77.295 33.478 162.142 60.85 267.142 64.14 11.758.373 20.925 10.294 20.38 22.067l-.203 3.95C956.441 821.72 939.781 895 879.932 895c-8.805 0-17.288-.55-25.48-1.61-78.043-9.254-156.284-57.05-236.322-110.267l-17.33-11.576-13.15-8.825c-21.444 21.146-44.82 40.396-69.989 57.25-6.193 4.013-12.734 7.703-19.573 11.076-65.509 39.18-142.208 62.608-227.418 62.62-118.203 0-204.921-77.972-206.644-175.9L64 714.815l.026-1.699c1.666-98.12 84.776-175.172 203.013-176.719l3.63-.023c102.924 0 186.663 33.532 270.481 73.137l.444.381 1.703-3.469c21.265-44.145 36.438-94.95 42.736-152.06l-324.798-.005a6.638 6.638 0 0 1-6.636-6.621c-.04-21.857 5.999-54.909 19.854-54.909h162.088v-81.1H191.93c-3.743 0-6.636-3.098-6.636-6.847-.014-22.615 6.052-54.683 19.854-54.683h231.393v-64.853l.029-1.985c.908-30.931 23.72-54.36 120.638-54.36M256.896 619c-74.766 0-136.529 39.934-137.877 95.601L119 715.86l.079 3.241a92.55 92.55 0 0 0 1.584 13.643C140.92 829.238 340.818 862.454 485 696.15l-8.031-4.72C405.949 650.109 332.94 619 256.896 619"},child:[]}]})(n)}const ib=[{text:"topic test",path:".",icon:o.jsx(tb,{})},{text:"sectional test",path:"sectional-exam",icon:o.jsx(rb,{})},{text:"all students",path:"all-student-list",icon:o.jsx(Kw,{})},{text:"payed",path:"payed-students",icon:o.jsx(nb,{})},{text:"create admin",path:"add-admin",icon:o.jsx(Qw,{})},{text:"Set Price",path:"set-price",icon:o.jsx(ab,{})}],Eh=({isBigSidebar:n})=>{const{toggleSidebar:a,role:i}=qs(),s=ib.filter(c=>i?!(i!=="superadmin"&&["all students","payed","create admin"].includes(c.text)):!0);return o.jsx("div",{className:"nav-links",children:s.map(c=>{const{text:d,path:p,icon:h}=c;return o.jsxs(Dm,{to:p,className:"nav-link",onClick:n?null:a,end:!0,children:[o.jsx("span",{className:"icon",children:h}),d]},d)})})},ob=()=>{const{showSidebar:n,toggleSidebar:a}=qs();return o.jsx(eb,{children:o.jsx("div",{className:n?"sidebar-container show-sidebar":"sidebar-container",children:o.jsxs("div",{className:"content",children:[o.jsx("button",{type:"button",className:"close-btn",onClick:a,children:o.jsx(Gw,{})}),o.jsx("header",{children:o.jsx("img",{src:xr,alt:"logo-image",width:163,className:"logo"})}),o.jsx(Eh,{toggleBar:a})]})})})},sb=Be.aside`
  display: none;
  @media (min-width: 992px) {
    display: block;
    box-shadow: 1px 0px 0px 0px rgba(0, 0, 0, 0.1);
    .sidebar-container {
      background: var(--background-secondary-color);
      min-height: 100vh;
      height: 100%;
      width: 250px;
      margin-left: -250px;
      transition: margin-left 0.3s ease-in-out;
    }
    .content {
      position: sticky;
      top: 0;
    }
    .show-sidebar {
      margin-left: 0;
    }
    header {
      height: 6rem;
      display: flex;
      align-items: center;
      padding-left: 2.5rem;
    }
    .nav-links {
      padding-top: 2rem;
      display: flex;
      flex-direction: column;
    }
    .nav-link {
      display: flex;
      align-items: center;
      color: var(--text-secondary-color);
      padding: 1rem 0;
      padding-left: 2.5rem;
      text-transform: capitalize;
      transition: padding-left 0.3s ease-in-out;
    }
    .nav-link:hover {
      padding-left: 3rem;
      color: var(--primary-37);
      transition: var(--transition);
    }
    .icon {
      font-size: 1.5rem;
      margin-right: 1rem;
      display: grid;
      place-items: center;
    }
    .active {
      color: var(--primary-37);
    }
    .pending {
      background: var(--background-color);
    }
  }
`,lb=()=>{const{showSidebar:n,toggleSidebar:a}=qs();return o.jsx(sb,{children:o.jsx("div",{className:n?"sidebar-container ":"sidebar-container show-sidebar",children:o.jsxs("div",{className:"content",children:[o.jsx("header",{children:o.jsx("img",{src:xr,alt:"logo-image",width:163,className:"logo"})}),o.jsx(Eh,{isBigSidebar:!0})]})})})},cb=Be.nav`
  height: var(--nav-height);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 0 0 rgba(0, 0, 0, 0.1);
  background: var(--background-secondary-color);
  nav {
    margin: 0 !important;
  }
  .nav-center {
    display: flex;
    width: 90vw;
    align-items: center;
    justify-content: space-between;
  }
  .toggle-btn {
    background: transparent;
    border-color: transparent;
    font-size: 1.75rem;
    color: var(--primary-37);
    cursor: pointer;
    display: flex;
    align-items: center;
  }
  h4 {
    font-size: 22px;
    letter-spacing: 1px;
  }
  .logo-text {
    display: none;
  }
  .logo {
    display: flex;
    align-items: center;
    width: 100px;
  }
  .btn-container {
    display: flex;
    align-items: center;
  }
  @media (min-width: 992px) {
    position: sticky;
    top: 0;
    .nav-center {
      width: 90%;
    }
    .logo {
      display: none;
    }
    .logo-text {
      display: block;
    }
  }
`,ub=()=>{const{toggleSidebar:n,logoutUser:a}=qs();return o.jsx(cb,{children:o.jsxs("div",{className:"nav-center",children:[o.jsx("button",{type:"button",className:"toggle-btn",onClick:n,children:o.jsx(Vw,{})}),o.jsxs("div",{children:[o.jsx("img",{src:xr,alt:"logo",width:163,className:"logo"}),o.jsx("h4",{className:"logo-text",children:"Dashboard"})]}),o.jsx("div",{className:"btn-container",children:o.jsx("button",{type:"button",className:"btn logout-btn",onClick:a,children:"logout"})})]})})},db=Be.section`
  .title-container {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;

    span {
      width: 9px;
      height: 36px;
      background-color: var(--primary-37);
      display: inline-block;
    }
    h1 {
      font-size: 25px;
      letter-spacing: 1px;
      text-transform: capitalize;
    }
  }
`,ga=({titleHere:n})=>o.jsx(db,{children:o.jsx("div",{className:"titleSection",children:o.jsxs("div",{className:"title-container",children:[o.jsx("span",{}),o.jsx("h1",{children:n})]})})}),Nh=()=>o.jsx("span",{className:"pay-section not-payed",children:"not"}),Th=()=>o.jsx("span",{className:"pay-section payed",children:"paid"}),pb=({isOpen:n,onConfirm:a,onCancel:i,title:s="Confirm Action",message:c="Are you sure you want to proceed?",confirmText:d="Confirm",cancelText:p="Cancel",type:h="danger"})=>n?o.jsx(fb,{children:o.jsxs(mb,{children:[o.jsxs(hb,{type:h,children:[o.jsxs(gb,{type:h,children:[h==="danger"&&"⚠️",h==="warning"&&"⚠️",h==="info"&&"ℹ️"]}),o.jsx(xb,{children:s})]}),o.jsx(yb,{children:o.jsx(vb,{dangerouslySetInnerHTML:{__html:c}})}),o.jsxs(wb,{children:[o.jsx(bb,{onClick:i,children:p}),o.jsx(jb,{type:h,onClick:a,children:d})]})]})}):null,fb=Be.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
  animation: fadeIn 0.3s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`,mb=Be.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-width: 400px;
  width: 90%;
  animation: slideIn 0.3s ease-out;
  overflow: hidden;

  @keyframes slideIn {
    from {
      transform: translateY(-20px) scale(0.95);
      opacity: 0;
    }
    to {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
  }
`,hb=Be.div`
  padding: 24px 24px 16px;
  text-align: center;
  background: ${n=>{switch(n.type){case"danger":return"linear-gradient(135deg, #ff6b6b, #ee5a52)";case"warning":return"linear-gradient(135deg, #ffa726, #ff9800)";case"info":return"linear-gradient(135deg, #42a5f5, #2196f3)";default:return"linear-gradient(135deg, #ff6b6b, #ee5a52)"}}};
  color: white;
`,gb=Be.div`
  font-size: 48px;
  margin-bottom: 12px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
`,xb=Be.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.5px;
`,yb=Be.div`
  padding: 20px 24px;
`,vb=Be.div`
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
  color: #374151;
  text-align: center;

  /* Style for highlighted text */
  .highlight {
    font-weight: bold;
    color: #ef4444;
  }
`,wb=Be.div`
  padding: 16px 24px 24px;
  display: flex;
  gap: 12px;
  justify-content: center;
`,_h=Be.button`
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 100px;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
  }
`,bb=Be(_h)`
  background-color: #f3f4f6;
  color: #374151;

  &:hover {
    background-color: #e5e7eb;
  }
`,jb=Be(_h)`
  background: ${n=>{switch(n.type){case"danger":return"linear-gradient(135deg, #ef4444, #dc2626)";case"warning":return"linear-gradient(135deg, #f59e0b, #d97706)";case"info":return"linear-gradient(135deg, #3b82f6, #2563eb)";default:return"linear-gradient(135deg, #ef4444, #dc2626)"}}};
  color: white;

  &:hover {
    background: ${n=>{switch(n.type){case"danger":return"linear-gradient(135deg, #dc2626, #b91c1c)";case"warning":return"linear-gradient(135deg, #d97706, #b45309)";case"info":return"linear-gradient(135deg, #2563eb, #1d4ed8)";default:return"linear-gradient(135deg, #dc2626, #b91c1c)"}}};
  }
`,Sb=({studentId:n,userName:a,mobileNumber:i,city:s,payment:c,Id:d,onDelete:p})=>{const h=c,[m,g]=T.useState(h),[x,y]=T.useState(!1),[w,_]=T.useState(!1),b=()=>{_(!0)},j=async()=>{y(!0),_(!1);try{const S=await He.delete(`/admin/delete-student/${d}`);Ce.success(`${a} has been deleted successfully`),p&&p(d)}catch(S){console.error("Error deleting student:",S),Ce.error("Failed to delete student")}finally{y(!1)}},k=()=>{_(!1)};return o.jsxs(o.Fragment,{children:[o.jsxs("tr",{children:[o.jsx("td",{className:"ellipsis-cell",children:n}),o.jsx("td",{className:"ellipsis-cell",children:a}),o.jsx("td",{className:"ellipsis-cell",children:`+91-${i}`}),o.jsx("td",{children:s}),o.jsx("td",{children:m?o.jsx(Th,{}):o.jsx(Nh,{})}),o.jsx("td",{children:o.jsxs("div",{className:"button-section",children:[o.jsx(Rt,{to:`/admin-dashboard/student-info/${d}`,className:"viewBtn",type:"button",children:"view"}),o.jsx(Rt,{to:`/admin-dashboard/edit-student/${d}`,type:"button",className:"viewBtn",children:"edit"}),o.jsx("button",{type:"button",onClick:b,disabled:x,className:"deleteBtn",children:x?"Deleting...":"delete"})]})})]}),o.jsx(pb,{isOpen:w,onConfirm:j,onCancel:k,title:"Delete Student",message:`Are you sure you want to delete <span class="highlight">${a} ? </span>  This action cannot be undone.`,confirmText:"Delete",cancelText:"Cancel",type:"danger"})]})},kb=Be.section`
  .user-profile-section {
    width: 100%;
    background-color: var(--primary-95);
  }
  .user-profile {
    max-width: var(--max-width);
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    color: green;
  }
  .user-context {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 10px;
    p {
      margin: 0 5px;
      letter-spacing: 1px;
      font-weight: 400;
      font-family: var(--ubuntu);
      color: #000;
      text-transform: capitalize;
    }
    background-color: #f8fafc;
    padding: 10px;
    /* color: #000; */
    border-radius: 6px;
  }

  .user-context svg:nth-child(3) {
    color: green;
    font-weight: 800;
  }

  .image-slider-section {
    max-width: 100%;
  }
  .slider-container {
    max-width: var(--max-width);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  @media screen and (max-width: 768px) {
    .user-context {
      font-size: 12px;
    }

    .user-profile {
      max-width: 768px;
      justify-content: center;
    }
  }

  @media screen and (max-width: 425px) {
    .user-context {
      font-size: 12px;
    }

    .user-profile {
      max-width: 425px;
      justify-content: center;
    }
  }
`;function Cb(n){return vt({attr:{viewBox:"0 0 24 24"},child:[{tag:"path",attr:{fill:"none",d:"M0 0h24v24H0z"},child:[]},{tag:"path",attr:{d:"M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"},child:[]}]})(n)}const Eb=({userName:n})=>o.jsx(kb,{children:o.jsx("div",{className:"user-profile-section",children:o.jsx("div",{className:"user-profile",children:o.jsxs("div",{className:"user-context",children:[o.jsx(Xw,{}),o.jsx("p",{children:n}),o.jsx(Cb,{})]})})})}),Nb=Be.section`
  nav {
    width: 100%;
    margin: 15px 0;
  }
  .nav-container {
    max-width: 1300px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .logo {
    width: 180px;
  }

  ul {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  li {
    display: flex;
    margin-right: 10px;
    align-items: center;
    justify-content: center;
    width: 2.7em;
    height: 2.7em;
    background-color: var(--primary-37);
    border-radius: 25%;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
      rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
    transition: all 0.3s ease-in-out;
  }
  li a {
    color: #fff;
    font-size: 1.4rem;
  }

  li:hover,
  li a:hover {
    transform: scale(1.05);
  }

  @media screen and (max-width: 768px) {
    .nav-container {
      max-width: 673px;
    }
  }
  @media screen and (max-width: 425px) {
    .nav-container {
      max-width: 395px;
    }
    .logo {
      width: 150px;
    }
  }
  @media screen and (max-width: 375px) {
    .nav-container {
      max-width: 350px;
    }
    .logo {
      width: 150px;
    }
  }
  @media screen and (max-width: 320px) {
    .nav-container {
      max-width: 300px;
    }
    .logo {
      width: 150px;
    }
  }
`;function Tb(n){return vt({attr:{version:"1.2",baseProfile:"tiny",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M22.262 10.468c-3.39-2.854-9.546-8.171-9.607-8.225l-.655-.563-.652.563c-.062.053-6.221 5.368-9.66 8.248-.438.394-.688.945-.688 1.509 0 1.104.896 2 2 2h1v6c0 1.104.896 2 2 2h12c1.104 0 2-.896 2-2v-6h1c1.104 0 2-.896 2-2 0-.598-.275-1.161-.738-1.532zm-8.262 9.532h-4v-5h4v5zm4-8l.002 8h-3.002v-6h-6v6h-3v-8h-3.001c2.765-2.312 7.315-6.227 9.001-7.68 1.686 1.453 6.234 5.367 9 7.681l-3-.001z"},child:[]}]})(n)}const _b=async()=>{try{await He.get("/student/logout"),Ce.success("Logged out")}catch{Ce.error("Logout failed")}return dn("/")},Rb=()=>o.jsx(Nb,{children:o.jsx("nav",{children:o.jsxs("div",{className:"nav-container",children:[o.jsx("div",{className:"logo-box",children:o.jsx("img",{src:xr,alt:"OK_OFFICER_LOGO",className:"logo"})}),o.jsxs("ul",{children:[o.jsx("li",{children:o.jsx(Rt,{to:"/dashboard",children:o.jsx(Tb,{})})}),o.jsx(Wt,{method:"post",action:"logout",children:o.jsx("button",{type:"submit",className:"btn",children:"Logout"})})]})]})})}),zb=Be.section`
  .image-slider-section {
    width: 100%;
    margin: 20px 0;
  }
  .slider-container {
    max-width: var(--max-width);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  @media screen and (max-width: 768px) {
    .image-slider-section {
      width: 100% !important;
    }
    .slider-container {
      max-width: 768px !important;
      margin: 0 auto !important;
    }
    .slider-container div:first-of-type {
      margin: 0 auto !important;
      width: 700px !important;
      height: 195px !important;
    }
    .rsis-container {
      width: 700px !important;
      height: 140px !important;
    }
    .rsis-image {
      width: 700px !important;
      height: 140px !important;
    }
    .slider-container button img {
      visibility: hidden;
    }
  }
  @media screen and (max-width: 425px) {
    .image-slider-section {
      width: 100% !important;
    }
    .slider-container {
      max-width: 425px !important;
      margin: 0 auto !important;
    }
    .slider-container div:first-child {
      max-width: 425px !important;
      margin: 0 auto !important;
      width: 350px !important;
      height: 97px !important;
    }
    .rsis-container {
      width: 350px !important;
      height: 97px !important;
    }
    .rsis-image {
      width: 350px !important;
      height: 97px !important;
    }
    .slider-container button img {
      visibility: hidden;
    }
  }
`;var Uc,em;function Pb(){if(em)return Uc;em=1;function n($,U){return d($)||c($,U)||i($,U)||a()}function a(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function i($,U){if($){if(typeof $=="string")return s($,U);var A=Object.prototype.toString.call($).slice(8,-1);if(A==="Object"&&$.constructor&&(A=$.constructor.name),A==="Map"||A==="Set")return Array.from($);if(A==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(A))return s($,U)}}function s($,U){(U==null||U>$.length)&&(U=$.length);for(var A=0,C=new Array(U);A<U;A++)C[A]=$[A];return C}function c($,U){var A=$==null?null:typeof Symbol<"u"&&$[Symbol.iterator]||$["@@iterator"];if(A!=null){var C=[],z=!0,V=!1,O,H;try{for(A=A.call($);!(z=(O=A.next()).done)&&(C.push(O.value),!(U&&C.length===U));z=!0);}catch(N){V=!0,H=N}finally{try{!z&&A.return!=null&&A.return()}finally{if(V)throw H}}return C}}function d($){if(Array.isArray($))return $}function p($,U){var A=Object.keys($);if(Object.getOwnPropertySymbols){var C=Object.getOwnPropertySymbols($);U&&(C=C.filter(function(z){return Object.getOwnPropertyDescriptor($,z).enumerable})),A.push.apply(A,C)}return A}function h($){for(var U=1;U<arguments.length;U++){var A=arguments[U]!=null?arguments[U]:{};U%2?p(Object(A),!0).forEach(function(C){m($,C,A[C])}):Object.getOwnPropertyDescriptors?Object.defineProperties($,Object.getOwnPropertyDescriptors(A)):p(Object(A)).forEach(function(C){Object.defineProperty($,C,Object.getOwnPropertyDescriptor(A,C))})}return $}function m($,U,A){return U in $?Object.defineProperty($,U,{value:A,enumerable:!0,configurable:!0,writable:!0}):$[U]=A,$}function g($){"@babel/helpers - typeof";return typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?g=function(A){return typeof A}:g=function(A){return A&&typeof Symbol=="function"&&A.constructor===Symbol&&A!==Symbol.prototype?"symbol":typeof A},g($)}var x=Ts();function y($){return $&&g($)==="object"&&"default"in $?$:{default:$}}var w=y(x),_=function(){var $={},U=[],A=3,C,z=function(){typeof Image=="function"&&(C=new Array(A).fill(0).map(function(){return new Image}))};return z(),{load:function(O){if(!C){z();return}if(!(!O||$[O]))if(C.length===0)U.push(O);else{var H=C.shift();H.src=O,H.onload=function(){$[O]=!0,U.length>0?H.src=U.shift():C.push(H)}}}}}(),b="data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='24' height='24' viewBox='0 0 24 24'%3e %3cdefs%3e %3cfilter id='0ls8o9a99a' width='168.9%25' height='218.6%25' x='-34.5%25' y='-59.3%25' filterUnits='objectBoundingBox'%3e %3cfeOffset in='SourceAlpha' result='shadowOffsetOuter1'/%3e %3cfeGaussianBlur in='shadowOffsetOuter1' result='shadowBlurOuter1' stdDeviation='2'/%3e %3cfeColorMatrix in='shadowBlurOuter1' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0'/%3e %3c/filter%3e %3cpath id='rs87bry78b' d='M19 7L20.413 8.414 11.707 17.12 2.999 8.414 4.413 7 11.707 14.291z'/%3e %3c/defs%3e %3cg fill='none' fill-rule='evenodd'%3e %3cg%3e %3cg%3e %3cg transform='translate(-24 -27) translate(24 27) rotate(90 11.707 12.06)'%3e %3cuse fill='black' filter='url(%230ls8o9a99a)' xlink:href='%23rs87bry78b'/%3e %3cuse fill='white' xlink:href='%23rs87bry78b'/%3e %3c/g%3e %3c/g%3e %3c/g%3e %3c/g%3e%3c/svg%3e",j="data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='24' height='24' viewBox='0 0 24 24'%3e %3cdefs%3e %3cfilter id='8utpkffr2a' width='171.8%25' height='232.4%25' x='-35.9%25' y='-66.2%25' filterUnits='objectBoundingBox'%3e %3cfeOffset in='SourceAlpha' result='shadowOffsetOuter1'/%3e %3cfeGaussianBlur in='shadowOffsetOuter1' result='shadowBlurOuter1' stdDeviation='2'/%3e %3cfeColorMatrix in='shadowBlurOuter1' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.4 0'/%3e %3c/filter%3e %3cpath id='6inzdknobb' d='M20 6.999L20.707 7.706 12.354 16.06 4 7.706 4.707 6.999 12.354 14.646z'/%3e %3c/defs%3e %3cg fill='none' fill-rule='evenodd'%3e %3cg%3e %3cg%3e %3cg transform='translate(-67 -27) translate(67 27) rotate(90 12.354 11.53)'%3e %3cuse fill='black' filter='url(%238utpkffr2a)' xlink:href='%236inzdknobb'/%3e %3cuse fill='white' xlink:href='%236inzdknobb'/%3e %3c/g%3e %3c/g%3e %3c/g%3e %3c/g%3e%3c/svg%3e",k;(function($){$[$.NORMAL=1]="NORMAL",$[$.BOLD=2]="BOLD"})(k||(k={}));var S;(function($){$.LEFT="left",$.RIGHT="right"})(S||(S={}));var I="slide to left",F="slide to right",Q=function(U){return w.default.createElement(w.default.Fragment,null,U.visible&&w.default.createElement("button",{type:"button",style:ce.getNavStyle(U.direction,U.size,U.margin),onClick:U.onClickNav(U.direction)},w.default.createElement("img",{src:U.type===k.NORMAL?j:b,style:h({width:"100%"},U.direction===S.RIGHT&&{transform:"rotate(180deg)"}),alt:U.direction===S.LEFT?I:F})))},M={display:"block",margin:"0",padding:"0",border:"0"},R={position:"absolute",left:0,top:0,width:"100%",height:"100%"},J={position:"absolute",left:0,top:0,width:"100%",height:"100%",backgroundSize:"cover"},Z={position:"absolute",top:"50%",cursor:"pointer",outline:"none",background:"none"},re={position:"absolute",left:"50%",bottom:"15px"},se=15,ue=3,pe={display:"inline-block",cursor:"pointer",outline:"none",background:"none",boxShadow:"1px 1px 1px 0px #1a1a1a",borderRadius:"50%",border:"1px solid #FFFFFF",width:"".concat(se,"px"),height:"".concat(se,"px"),marginLeft:"".concat(ue,"px"),marginRight:"".concat(ue,"px")},ce={ImageSlider:h(h({},M),R),ImageSlideCurrent:h(h({},J),{},{overflow:"hidden"}),ImageSlideNext:h(h({},J),{},{overflow:"hidden"}),NavLeft:h(h(h({},M),Z),{},{left:"30px",marginTop:"-25px"}),NavRight:h(h(h({},M),Z),{},{right:"30px",marginTop:"-25px"}),BulletNormal:h(h({},M),pe),BulletActive:h(h(h({},M),pe),{},{background:"#FFF"}),getRootContainer:function(U,A,C){return h(h({},M),{},{overflow:"hidden",width:U,height:A,backgroundColor:C})},getSubContainer:function(U,A){return h(h({},M),{},{position:"absolute",overflow:"hidden",width:U,height:A})},getBulletContainer:function(U){return h(h(h({},M),re),{},{marginLeft:"-".concat(U*(se+ue*2)/2,"px")})},getImageSlide:function(U,A,C,z){return h(h({},J),{},{overflow:"hidden",transition:"".concat(A,"s"),backgroundImage:"url(".concat(U,")"),transform:z?"translate3d(".concat(C*100,"%, 0px, 0px)"):"translate(".concat(C*100,"%, 0px)")})},getNavStyle:function(U,A,C){return h(h(h(h({},M),Z),U===S.LEFT?{left:"".concat(C,"px")}:{right:"".concat(C,"px")}),{},{marginTop:"-".concat(Math.floor(A/2),"px"),width:"".concat(A,"px")})}},Te=function(U){var A=U.visible,C=U.length,z=U.currentIdx,V=U.onClickBullets;return w.default.createElement(w.default.Fragment,null,A&&C>0&&w.default.createElement("div",{style:ce.getBulletContainer(C)},Array.from(Array(C).keys()).map(function(O){return w.default.createElement("button",{key:"bullet-".concat(O),type:"button","data-id":"bullet-".concat(O),style:O===z?ce.BulletActive:ce.BulletNormal,onClick:function(){return V(O)}})})))},ze=function(U){var A=U.startIndex,C=U.imageCount,z=U.autoPlay,V=U.autoPlayDelay,O=x.useState(A<C?A:0),H=n(O,2),N=H[0],ie=H[1],X=x.useRef(!0),he=x.useRef(N),de=x.useRef(null),Ee=function($e){!z||de.current||(de.current=setTimeout(function(){Fe($e)},V*1e3))},be=function(){de.current!==null&&(clearTimeout(de.current),de.current=null)},Je=function($e){return $e>=C?0:$e<0?C-1:$e},Fe=function($e){X.current=$e>N,he.current=N,ie(Je($e))};return x.useEffect(function(){return be(),Ee(N+1),be},[N]),{slideIdx:N,updateSlideIdx:Fe,getNextLoopingIdx:Je,isRightDirection:X.current,previousSlideIdx:he.current}},we=function(U,A){var C;return((C=U[A])===null||C===void 0?void 0:C.url)||U[A]},je=function(U){var A=U.width,C=U.height,z=U.images,V=U.showNavs,O=U.showBullets,H=U.loop,N=H===void 0?!0:H,ie=U.autoPlay,X=ie===void 0?!1:ie,he=U.autoPlayDelay,de=he===void 0?2:he,Ee=U.startIndex,be=Ee===void 0?0:Ee,Je=U.style,Fe=Je===void 0?void 0:Je,Pe=U.slideDuration,$e=Pe===void 0?.5:Pe,Ue=U.bgColor,st=Ue===void 0?"#000":Ue,Jt=U.useGPURender,Ze=Jt===void 0?!0:Jt,Ft=U.navSize,jt=Ft===void 0?50:Ft,dt=U.navMargin,Le=dt===void 0?30:dt,tt=U.navStyle,zt=tt===void 0?k.NORMAL:tt,St=U.onClick,kt=St===void 0?void 0:St,rr=U.onClickNav,bn=rr===void 0?void 0:rr,Mt=U.onClickBullets,ar=Mt===void 0?void 0:Mt,yr=U.onStartSlide,Hn=yr===void 0?void 0:yr,xa=U.onCompleteSlide,Ln=xa===void 0?void 0:xa,Wn=x.useMemo(function(){return ce.getRootContainer(A,C,st)},[A,C,st]),jn=ze({imageCount:z.length,startIndex:be,autoPlay:X,autoPlayDelay:de+$e}),at=jn.slideIdx,Vn=jn.updateSlideIdx,Zt=jn.isRightDirection,Qn=jn.getNextLoopingIdx,Wr=jn.previousSlideIdx,ir=x.useState(ce.getImageSlide(we(z,be),$e,0,Ze)),Yn=n(ir,2),ya=Yn[0],Vr=Yn[1],P=x.useState(ce.getImageSlide(we(z,be+1),$e,1,Ze)),B=n(P,2),Y=B[0],ne=B[1],le=x.useRef(!1),Ne=x.useCallback(function(ge){kt==null||kt(at,ge)},[at]),Re=x.useCallback(function(ge){return function(){if(!le.current){var Me=ge===S.RIGHT;bn==null||bn(Me),Vn(Me?at+1:at-1)}}},[bn,at,Vn]),fe=x.useCallback(function(ge){ge===at||le.current||(ar==null||ar(ge),Vn(ge))},[ar,at,Vn]);x.useEffect(function(){if(at!==Wr){var ge=we(z,Qn(Zt?at-1:at+1)),Me=we(z,at),_e=Zt?-1:1,De=Zt?1:-1;Hn==null||Hn(at+1,z.length),ne(ce.getImageSlide(Me,0,De,Ze)),setTimeout(function(){le.current=!0,Vr(ce.getImageSlide(ge,$e,_e,Ze)),ne(ce.getImageSlide(Me,$e,0,Ze))},50)}},[Hn,at,Zt]);var Se=x.useCallback(function(){le.current=!1,_.load(we(z,at+2)),Vr(ce.getImageSlide(we(z,at),0,0,Ze)),Ln==null||Ln(at+1,z.length)},[Ln,at]);return w.default.createElement("div",{style:h(h({},Wn),Fe)},w.default.createElement("div",{style:ce.getSubContainer(A,C)},w.default.createElement("div",{style:ce.ImageSlider,onClick:Ne,className:"rsis-container"},w.default.createElement("div",{style:ya,onTransitionEnd:Se,className:"rsis-image"}),z.length>1&&w.default.createElement("div",{style:Y})),(N||at>0)&&w.default.createElement(Q,{direction:S.LEFT,visible:V&&z.length>0,type:zt,size:jt,margin:Le,onClickNav:Re}),(N||at<z.length-1)&&w.default.createElement(Q,{direction:S.RIGHT,visible:V&&z.length>0,type:zt,size:jt,margin:Le,onClickNav:Re}),w.default.createElement(Te,{visible:O,length:z.length,currentIdx:at,onClickBullets:fe})))};return Uc=je,Uc}var Lb=Pb();const Ob=lu(Lb),Ab="/assets/img1-DuDwtObo.png",Mb="/assets/img2-BIDw5vV-.png",Ib="/assets/img3-L7UrG26X.png",Db="/assets/img4-C5EWjB0-.png",Fb="/assets/img5-w-jMfDac.png",$b="/assets/img6-94fgjyg0.png",Bb=[{url:Ab},{url:Mb},{url:Ib},{url:Db},{url:Fb},{url:$b}],Ub=()=>o.jsx(zb,{children:o.jsx("div",{className:"image-slider-section",children:o.jsx("div",{className:"slider-container",children:o.jsx(Ob,{width:1200,height:336,images:Bb,showBullets:!1,showNavs:!0,autoPlay:!0,loop:!0,slideDuration:.7,navSize:30})})})}),qb=Be.section`
  background-color: #fff;
  width: 200px;
  height: 337px;
  padding: 13px;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
    rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
  transition: 0.3s ease-in-out;

  &:hover {
    transform: scale(1.05);
  }

  img {
    width: 200px;
  }
  a .card-link {
    background-color: antiquewhite;
    width: 300px;
    height: 400px;
  }
  .image-section {
    margin-bottom: 20px;
  }

  h2 {
    font-size: 15px;
    letter-spacing: 1px;
    margin-bottom: 10px;
    line-height: 20px;
  }
  p {
    margin: 10px 0;
  }
  .btn-block {
    background-color: #000;
    color: #fff;
    border-radius: 7px;
    padding: 7px 12px;
    font-size: 15px;
    cursor: pointer;
    text-transform: capitalize;
    margin-top: 10px;
    border: none;
  }

  @media screen and (max-width: 768px) {
    width: 259px;
    height: 106px;
    border-radius: 12px;
    a {
      display: flex;
      align-items: flex-start;
      justify-content: flex-start;
    }
    .card-text-btn {
      margin-left: 15px;
    }
    img {
      width: 100px;
      border-radius: 11px;
    }
    h2 {
      font-size: 15px;
      font-weight: 600;
    }
    p {
      font-size: 12px;
      margin: 0;
    }
    .btn-block {
      font-size: 12px;
      padding: 7px 12px;
    }
  }
  @media screen and (max-width: 425px) {
    width: 300px;
    height: 106px;
  }
`,ss=({headText:n,paths:a,mainImg:i,topicTestNumber:s})=>o.jsx(qb,{children:o.jsxs(Rt,{to:a,className:"card-link",children:[o.jsx("div",{className:"image-section",children:o.jsx("img",{src:i,alt:""})}),o.jsxs("div",{className:"card-text-btn",children:[o.jsx("h2",{children:n}),o.jsx("p",{children:s}),o.jsx("button",{className:"btn-block",children:"click me"})]})]})}),Hb=Be.div`
  max-width: 1300px;
  margin: 60px auto;
  .card-section {
    width: 100%;
    margin: 30px 0px;
  }
  .card-container {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }

  @media screen and (max-width: 768px) {
    max-width: 768px;
    .card-container {
      justify-content: space-around;
      gap: 20px;
    }
  }
`,Rh="/assets/1-CzezWnSh.png",zh="/assets/2-DnpoMHVC.png",Ph="/assets/3-Dd7Yp-0Q.png",Lh="/assets/4-H0SLBt6P.png",Wb=()=>o.jsxs(Hb,{children:[o.jsx(yt,{titleText:"Topic Test Series"}),o.jsx("div",{className:"card-section",children:o.jsxs("div",{className:"card-container",children:[o.jsx(ss,{headText:"Quantitative Aptitude",paths:"quantitative-selection",mainImg:Rh,topicTestNumber:"100+ Topic Tests"}),o.jsx(ss,{headText:"Reasoning Ability",paths:"reasoning-ability",mainImg:zh,topicTestNumber:"100+ Topic Tests"}),o.jsx(ss,{headText:"English Test Series",paths:"english",mainImg:Ph,topicTestNumber:"100+ Topic Tests"}),o.jsx(ss,{headText:"Computer Awareness",paths:"computer-awareness",mainImg:Lh,topicTestNumber:"100+ Topic Tests"})]})})]}),Vb=Be.section`
  margin-top: 50px;
  .topic-text-section {
    width: 100%;
  }
  .topic-test-heading {
    max-width: 1300px;
    display: flex;
    align-items: center;
    margin: 30px auto;
  }
  .topic-test-heading div {
    width: 9px;
    height: 35px;
    background-color: var(--primary-37);
    margin-right: 20px;
  }

  .topic-test-heading h1 {
    font-size: 30px;
    letter-spacing: 1px;
    text-transform: capitalize;
  }

  @media screen and (max-width: 768px) {
    .topic-test-heading {
      margin-top: 15px;
      margin-left: 34px;
    }
    .topic-test-heading div {
      width: 7px;
      margin-right: 15px;
    }
    .topic-test-heading h1 {
      font-size: 25px;
      line-height: 35px;
    }
    .topic-test-heading {
      max-width: 768px;
    }
  }
  @media screen and (max-width: 425px) {
    .topic-text-section {
      margin-top: 32px;
    }

    .topic-test-heading {
      max-width: 100px;
    }
    .topic-test-heading {
      margin-top: 15px;
      margin-left: 25px;
    }
    .topic-test-heading div {
      width: 7px;
      margin-right: 15px;
    }
    .topic-test-heading h1 {
      font-size: 19px;
      line-height: 28px;
    }
    .topic-test-heading {
      max-width: 280px;
    }
  }
`,yt=({titleText:n})=>o.jsx(Vb,{children:o.jsx("div",{className:"topic-text-section",children:o.jsxs("div",{className:"topic-test-heading",children:[o.jsx("div",{}),o.jsx("h1",{children:n})]})})}),Qb=Be.div`
  max-width: 1300px;
  margin: 0 auto;
  .card-section {
    width: 100%;
    margin: 30px 0px;
  }
  .card-container {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }

  .cardOne {
    background-color: #fcb4b5 !important;
  }

  @media screen and (max-width: 768px) {
    max-width: 768px;
    .card-container {
      justify-content: space-around;
      gap: 20px;
    }
  }
`,Yb=Be.section`
  width: 200px;
  height: 337px;
  padding: 13px;
  border-radius: 10px;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
    rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
  transition: 0.3s ease-in-out;

  &:hover {
    transform: scale(1.05);
  }

  img {
    width: 200px;
  }
  a .card-link {
    background-color: antiquewhite;
    width: 300px;
    height: 400px;
  }
  .image-section {
    margin-bottom: 20px;
  }

  h2 {
    font-size: 15px;
    letter-spacing: 1px;
    margin-bottom: 10px;
    line-height: 20px;
  }
  p {
    margin: 10px 0;
  }

  @media screen and (max-width: 768px) {
    width: 259px;
    height: 106px;
    border-radius: 12px;

    a {
      display: flex;
      align-items: flex-start;
      justify-content: flex-start;
    }
    .card-text-btn {
      margin-left: 15px;
    }

    img {
      width: 100px;
    }
    h2 {
      font-size: 15px;
    }
    p {
      font-size: 12px;
      margin: 0;
    }
    .btn-block {
      font-size: 12px;
      padding: 7px 12px;
    }
  }

  @media screen and (max-width: 425px) {
    width: 300px;
    height: 106px;
  }
`,ls=({questionNumbers:n,cardClass:a,paths:i,mainImg:s,headText:c})=>o.jsx(Yb,{className:`${a} `,children:o.jsxs(Rt,{to:i,className:"card-link",children:[o.jsx("div",{className:"image-section",children:o.jsx("img",{src:s,alt:""})}),o.jsxs("div",{className:"card-text-btn",children:[o.jsx("h2",{children:c}),o.jsx("p",{children:n}),o.jsx("button",{className:"btn-block",children:"click me"})]})]})}),Kb=()=>o.jsxs(Qb,{children:[o.jsx(yt,{titleText:"Sectional Test Series"}),o.jsx("div",{className:"card-section",children:o.jsxs("div",{className:"card-container",children:[o.jsx(ls,{headText:"Quantitative Aptitude",paths:"sectional-quantitative-selection",mainImg:Rh,cardClass:"cardOne",questionNumbers:"30+ Questions Per Test"}),o.jsx(ls,{headText:"Reasoning Ability",paths:"sectional-reasoning-ability",mainImg:zh,cardClass:"cardTwo",questionNumbers:"30+ Questions Per Test"}),o.jsx(ls,{headText:"English Test Series",paths:"sectional-english",mainImg:Ph,cardClass:"cardThree",questionNumbers:"30+ Questions Per Test"}),o.jsx(ls,{headText:"Computer Awareness",paths:"sectional-computer-awareness",mainImg:Lh,cardClass:"cardFore",questionNumbers:"30+ Questions Per Test"})]})})]}),cs=()=>o.jsxs(Rt,{to:"#",className:"main-card-links",children:[o.jsxs("div",{className:"img-text",children:[o.jsx("img",{src:"https://upload.wikimedia.org/wikipedia/commons/1/1b/Seal_of_the_Reserve_Bank_of_India.svg",alt:"",width:43}),o.jsx("p",{children:"Full Length Test"})]}),o.jsxs("div",{className:"button-context",children:[o.jsx("p",{children:"Coming Soon"}),o.jsx("p",{children:"Click Here "})]})]}),Gb=Be.section`
  .main-exam-section {
    width: 100%;
    margin: 64px 0;
    margin-top: 4px;
  }
  .main-exam-container {
    max-width: 1300px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .main-exam-container a {
    width: 248px;
    height: 115px;
    padding: 25px 26px;
    background-color: var(--primary-100);
    border: none;
    border-radius: 8px;
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
    transition: 0.3s ease-in-out;
    text-align: left;
    cursor: pointer;
  }
  .img-text {
    display: flex;
    align-items: center;
    p {
      margin-left: 10px;
      font-size: 20px;
      font-weight: 800;
      letter-spacing: 1px;
      color: #1166dd;
    }
    margin-bottom: 19px;
  }

  .btn-block {
    padding: 10px 15px;
    font-size: 12px;
  }

  .button-context p:nth-child(1) {
    font-size: 16px;
    font-weight: 400;
    letter-spacing: 1px;
    color: rgb(71, 71, 71);
    margin-bottom: 5px;
    line-height: 20px;
  }
  .button-context p:nth-child(2) {
    color: var(--primary-37);
    letter-spacing: 1px;
    line-height: 25px;
  }

  .main-exam-container a:hover {
    transform: scale(1.06);
  }
  .button-and-title {
    max-width: 1300px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .btn-blue {
    position: absolute;
    top: 982px;
    right: 352px;
    font-size: 15px !important;
    padding: 5px 10px !important;
    background-color: rgb(0, 0, 0);
  }

  .btn-blue:hover {
    transform: none;
  }

  @media screen and (max-width: 768px) {
    .main-exam-container {
      max-width: 768px;
      margin: 0px auto;
      display: flex;
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
    }
    .main-exam-container a {
      width: 259px;
      height: 106px;
      border-radius: 12px;
      text-align: left;
      padding: 25px 26px;
      margin: 20px;
      border: none;
      border-radius: 8px;
      box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      transition: 0.3s ease-in-out;
      color: rgb(71, 71, 71);
      cursor: pointer;
    }
    .button-and-title {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      a {
        margin-right: 50px;
      }
      .topic-test-heading {
        margin: 30px 0px 0px 34px;
      }
    }
    .btn-block {
      margin-top: 30px;
    }
  }
  @media screen and (max-width: 425px) {
    .main-exam-container a {
      width: 290px;
      height: auto;
      text-align: left;
      padding: 25px 26px;
      margin: 20px;
      border: none;
      border-radius: 8px;
      box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      transition: 0.3s ease-in-out;
      color: rgb(71, 71, 71);
      cursor: pointer;
    }
    .btn-block {
      margin-top: 30px;
    }
    .button-and-title a {
      margin-right: 29px;
      font-size: 12px;
    }
  }
`,Xb=()=>o.jsxs(Gb,{children:[o.jsxs("div",{className:"button-and-title",children:[o.jsx(yt,{titleText:"full length mock test series"}),o.jsx(Rt,{to:"#",className:"btn-block",children:"more"})]}),o.jsx("div",{className:"main-exam-section",children:o.jsxs("div",{className:"main-exam-container",children:[o.jsx(cs,{}),o.jsx(cs,{}),o.jsx(cs,{}),o.jsx(cs,{})]})})]}),Jb=({name:n,labelText:a,optionText:i,checked:s,onChange:c})=>{const d=()=>{c(!s)};return o.jsx("div",{className:"answer-section-with-form",children:o.jsxs("form",{className:"chick-box-list",children:[o.jsx("div",{className:"labels-section",children:o.jsx("label",{htmlFor:`${n}-${a}`,children:a})}),o.jsx("div",{className:"input-section",children:o.jsx("input",{type:"checkbox",id:`${n}-${a}`,name:n,checked:s,onChange:d})}),o.jsx("div",{className:"answers-list",children:o.jsx("span",{children:i})})]})})},Oh=({numbers:n,onClick:a,className:i="",active:s})=>o.jsx("button",{type:"button",className:`exam-btn ${i} ${s?"active":""}`,onClick:a,children:n}),Zb=({titleText:n,resultId:a})=>{const{topic:i}=ha(),s=Vt(),[c,d]=T.useState({rank:0,total_students:0,score:0,cutoff:0,correct:0,incorrect:0,accuracy:0,percentile:0,total_questions:0,attempted:0,max_score:0}),[p,h]=T.useState(null),[m,g]=T.useState(null);return T.useEffect(()=>{let x=!0;return(async()=>{try{if(!a)return;const{data:w}=await He.get("/student/result-metrics",{params:{resultId:a}});x&&(w!=null&&w.metrics)&&(d(w.metrics),h((w==null?void 0:w.topic)||null),g((w==null?void 0:w.mode)||null))}catch{}})(),()=>{x=!1}},[a]),o.jsxs(o.Fragment,{children:[o.jsx(yt,{titleText:n||i}),o.jsx("div",{className:"result-section",children:o.jsxs("div",{className:"result-container",children:[(()=>{const x=Number(c.score)>=Number(c.cutoff);return o.jsx("p",{className:x?"green":"red",children:x?"Congratulations, you have reached the desired cut-off!":"Sorry, you have not reached the desired cut-off! You need little more practice"})})(),o.jsx("div",{className:"rank-score-cut-btn",children:o.jsxs("div",{className:"rank-score-cut-btn-container",children:[o.jsxs("div",{className:"ranks",children:[o.jsx("span",{className:"red-color-text",children:"Rank"}),o.jsxs("span",{className:"number-text",children:[c.rank," / ",c.total_students]})]}),o.jsxs("div",{className:"ranks",children:[o.jsx("span",{className:"red-color-text",children:"Score"}),o.jsxs("span",{className:"number-text",children:[Number(c.score).toFixed(2)," / ",c.max_score]})]}),o.jsxs("div",{className:"ranks",children:[o.jsx("span",{className:"red-color-text",children:"Cut-Off"}),o.jsxs("span",{className:"number-text",children:[Number(c.cutoff).toFixed(2)," / ",c.max_score]})]}),o.jsxs("div",{className:"ranks-button",children:[o.jsx(Rt,{className:"btn",to:`/answers/${i}`,state:{mode:m,resultId:a},children:"Answers"}),o.jsx("button",{type:"button",className:"btn",onClick:async()=>{const x=i||p,y=m||null;try{await He.delete("/student/clear-results",{params:{topic:x,mode:y}})}catch{}try{x&&y&&localStorage.removeItem(`examProgress:${x}:${y}`)}catch{}y?s(`/exam-page/${x}`,{state:{mode:y}}):s(`/dashboard/test-mode/${x}`)},children:"Re-Attempt"})]})]})}),o.jsx("div",{className:"rank-score-cut-btn",children:o.jsxs("div",{className:"rank-score-cut-btn-container",children:[o.jsxs("div",{className:"second-box",children:[o.jsx("span",{className:"box-title",children:"Correct"}),o.jsx("span",{className:"box-num",children:c.correct})]}),o.jsxs("div",{className:"second-box",children:[o.jsx("span",{className:"box-title",children:"Incorrect"}),o.jsx("span",{className:"box-num",children:c.incorrect})]}),o.jsxs("div",{className:"second-box",children:[o.jsx("span",{className:"box-title",children:"Accuracy"}),o.jsxs("span",{className:"box-num",children:[Number(c.accuracy).toFixed(2),"%"]})]}),o.jsxs("div",{className:"second-box",children:[o.jsx("span",{className:"box-title",children:"Percentile"}),o.jsxs("span",{className:"box-num",children:[Number(c.percentile).toFixed(2),"%"]})]})]})}),o.jsx("div",{className:"rank-score-cut-btn",children:o.jsxs("div",{className:"rank-score-cut-btn-container",children:[o.jsxs("div",{className:"second-box2",children:[o.jsx("span",{className:"box-title",children:"Questions"}),o.jsx("span",{className:"box-num",children:c.total_questions})]}),o.jsxs("div",{className:"second-box2",children:[o.jsx("span",{className:"box-title",children:"Answered"}),o.jsx("span",{className:"box-num",children:c.attempted})]}),o.jsxs("div",{className:"second-box2",children:[o.jsx("span",{className:"box-title",children:"Correct"}),o.jsx("span",{className:"box-num",children:c.correct})]}),o.jsxs("div",{className:"second-box2",children:[o.jsx("span",{className:"box-title",children:"Incorrect"}),o.jsx("span",{className:"box-num",children:Number(c.score).toFixed(2)})]}),o.jsxs("div",{className:"second-box2",children:[o.jsx("span",{className:"box-title",children:"Percentile"}),o.jsxs("span",{className:"box-num",children:[Number(c.percentile).toFixed(2),"%"]})]})]})})]})})]})},e2=async({request:n})=>{var s,c;const a=await n.formData(),i=Object.fromEntries(a);try{const d=await He.post("/admin/add-admin",i);return Ce.success(d.data.msg||"Admin created successfully!"),dn("/admin-dashboard")}catch(d){return Ce.error(((c=(s=d==null?void 0:d.response)==null?void 0:s.data)==null?void 0:c.msg)||"Failed to create admin"),null}},t2=()=>o.jsxs(Ow,{children:[o.jsx(ga,{titleHere:"Add Users Role"}),o.jsxs(Wt,{method:"post",children:[o.jsx(mt,{type:"text",name:"userName",labelText:"full name",required:!0}),o.jsx(mt,{type:"email",name:"email",labelText:"email",required:!0}),o.jsx(mt,{type:"password",name:"password",labelText:"password",required:!0}),o.jsx("button",{type:"submit",className:"btn",children:"submit"})]})]}),Hs=Be.section`
  .login-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .logo {
    margin-bottom: 20px;
  }
  .form-box {
    margin: 25px;
    padding: 20px 40px;
    width: 25rem;
    background-color: aqua;
    border-radius: 5px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    background-color: var(--primary-100);
  }
  .form-box h3 {
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: 0.8px;
    padding: 20px 0;
    color: var(--primary-37);
    margin: 10px 0;
  }

  .form-context {
    display: grid;
    max-width: 100vw;
    margin-bottom: 19px;
  }

  .text-context p {
    line-height: 1.375rem;
  }

  .form-label {
    padding-bottom: 10px;
    text-transform: capitalize;
  }
  .form-input {
    padding: 8px 10px;
    border-radius: 5px;
    border: 1px solid var(--small-text-color);
    font-size: 17px;
    letter-spacing: 1px;
    font-family: var(--roboto);
  }

  .button-box-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .btn {
    margin: 10px 0;
  }

  .btn-red {
    margin: 10px 0;
  }

  .forgot-password {
    text-decoration: underline;
    color: var(--primary-37);
    cursor: pointer;
  }
  .set-hight {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
  }

  @media screen and (max-width: 768px) {
    .form-box h3 {
      margin: 10px 0;
    }
    .form-box {
      padding: 20px 40px;
      width: 25rem;
    }
  }

  @media screen and (max-width: 425px) {
    .form-box h3 {
      margin: 10px 0;
    }
    .form-box {
      padding: 20px 40px;
      width: 18rem;
    }
  }
`;function Ah(n){return vt({attr:{viewBox:"0 0 24 24",fill:"currentColor"},child:[{tag:"path",attr:{d:"M12 14V22H4C4 17.5817 7.58172 14 12 14ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM21 17H22V22H14V17H15V16C15 14.3431 16.3431 13 18 13C19.6569 13 21 14.3431 21 16V17ZM19 17V16C19 15.4477 18.5523 15 18 15C17.4477 15 17 15.4477 17 16V17H19Z"},child:[]}]})(n)}const n2=async({request:n})=>{var s,c,d,p,h,m,g,x,y,w,_;const a=await n.formData(),i=Object.fromEntries(a);try{const b=await He.post("/admin/login",i);console.log(b);const j=((s=b==null?void 0:b.data)==null?void 0:s.role)??((d=(c=b==null?void 0:b.data)==null?void 0:c.user)==null?void 0:d.role)??((h=(p=b==null?void 0:b.data)==null?void 0:p.admin)==null?void 0:h.role)??((g=(m=b==null?void 0:b.data)==null?void 0:m.data)==null?void 0:g.role)??null;return j?j!=="admin"&&j!=="superadmin"?(Ce.error("You do not have admin access"),{error:"You do not have admin access."}):(localStorage.setItem("role",j),Ce.success(j==="superadmin"?"Welcome Super Admin":"Welcome Admin"),dn("/admin-dashboard")):(Ce.error("Login succeeded but role is missing in response"),{error:"Login succeeded but role is missing in response."})}catch(b){const j=((y=(x=b==null?void 0:b.response)==null?void 0:x.data)==null?void 0:y.msg)||((_=(w=b==null?void 0:b.response)==null?void 0:w.data)==null?void 0:_.message)||(b==null?void 0:b.message)||"Login failed";return Array.isArray(j)?(j.forEach((k,S)=>setTimeout(()=>Ce.error(k),S*1e3)),{error:j.join(", ")}):(Ce.error(j),{error:j})}},r2=()=>{const n=zm();return o.jsx(Hs,{children:o.jsxs("div",{className:"login-container",children:[o.jsx("img",{src:xr,alt:"logo",className:"logo",width:180}),o.jsxs("div",{className:"form-box",children:[o.jsxs("h3",{children:["Login ",o.jsx(Ah,{})]}),(n==null?void 0:n.error)&&o.jsx("div",{style:{color:"red",marginBottom:"1rem"},children:n.error}),o.jsxs(Wt,{method:"post",className:"form-content",children:[o.jsx(mt,{type:"email",name:"email",labelText:"email"}),o.jsx(mt,{type:"password",name:"password",labelText:"password"}),o.jsx("div",{className:"button-box-link",children:o.jsx("button",{type:"submit",className:"btn",children:"Submit"})})]})]})]})})},a2=Be.section`
  .dashboard {
    display: grid;
    grid-template-columns: 1fr;
  }
  .dashboard-page {
    width: 90vw;
    margin: 0 auto;
    padding: 2rem 0;
  }
  @media (min-width: 992px) {
    .dashboard {
      grid-template-columns: auto 1fr;
    }
    .dashboard-page {
      width: 90%;
    }
  }
`,i2=()=>{const n=Vt(),a=Pn(),[i,s]=T.useState(!1),[c,d]=T.useState(()=>localStorage.getItem("role")),p=()=>{s(!i)},h=async()=>{try{await He.get("/admin/admin-logout"),Ce.success("Admin logout successful"),n("/")}catch(m){console.error("Logout failed",m)}};return T.useEffect(()=>{const m=localStorage.getItem("role");d(m);const g=["all-student-list","payed-students","add-admin"],x=a.pathname||"",y=g.some(w=>x.includes(w));m!=="superadmin"&&y&&n("/admin-dashboard",{replace:!0})},[a.pathname,n]),o.jsxs(Ch.Provider,{value:{showSidebar:i,toggleSidebar:p,logoutUser:h,role:c},children:[o.jsx(a2,{children:o.jsxs("main",{className:"dashboard",children:[o.jsx(ob,{}),o.jsx(lb,{}),o.jsxs("div",{children:[o.jsx(ub,{}),o.jsx("div",{className:"dashboard-page",children:o.jsx(Os,{})})]})]})}),";"]})},o2=Be.div`
  /* Table Styles */
  .table-container {
    width: 100%;
    color: #000;
  }

  table,
  th,
  td {
    border-bottom: 1px solid #ddd;
    border-collapse: collapse;
    border-color: rgb(125, 125, 126);
    text-transform: capitalize;
    text-align: center;
  }

  th {
    background-color: var(--primary-37);
    padding: 10px 65px;
    text-align: center;
    letter-spacing: 1px;
    text-transform: capitalize;
    font-size: 17px;
    font-weight: 600;
    color: #fff;
  }
  td {
    padding: 5px 10px;
    letter-spacing: 1px;
  }
  tr,
  td {
    white-space: nowrap !important;
    overflow-x: hidden !important;
    text-overflow: ellipsis !important;
  }

  tr:hover {
    background-color: #d6eeee;
  }

  .ellipsis-cell {
    max-width: 300px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .button-section {
    display: flex;
    justify-content: center;
    align-items: center;
    button {
      padding: 5px 10px;
      font-size: 15px;
      margin: 0 10px;
      border: none;
      text-transform: capitalize;
      letter-spacing: 1px;
      border-radius: 5px;
      cursor: pointer;
      font-weight: 500;
    }
  }

  .button-section .viewBtn {
    padding: 5px 10px;
    font-size: 15px;
    margin: 0 10px;
    border: none;
    text-transform: capitalize;
    letter-spacing: 1px;
    border-radius: 5px;
    cursor: pointer;
    font-weight: 400;
  }

  .button-section a:nth-child(1) {
    background-color: #0096ff;
    color: #fff;
  }
  .button-section a:nth-child(2) {
    background-color: orange;
    color: #fff;
  }
  .button-section button:nth-child(3) {
    background-color: var(--primary-37);
    color: #fff;
  }
  .no-data-message {
    text-align: center;
    padding: 60px 20px;
    background-color: #f8f9fa;
    border-radius: 8px;
    border: 2px dashed #dee2e6;
    margin: 20px 0;
  }

  .no-data-message h3 {
    color: #6c757d;
    font-size: 24px;
    margin-bottom: 10px;
    font-weight: 600;
  }

  .no-data-message p {
    color: #868e96;
    font-size: 16px;
    margin: 0;
  }
`,s2=()=>{const[n,a]=T.useState([]),i=async()=>{try{const c=await He.get("/admin/all-students");a(c.data.students)}catch(c){console.error("Error fetching students:",c)}};T.useEffect(()=>{i()},[]);const s=c=>{a(n.filter(d=>d._id!==c))};return o.jsxs(o2,{children:[o.jsx(ga,{titleHere:"all student list"}),o.jsx("div",{className:"table-container",children:n.length===0?o.jsxs("div",{className:"no-data-message",children:[o.jsx("h3",{children:"No Student Data Present at the moment"}),o.jsx("p",{children:"There are currently no students registered in the system."})]}):o.jsxs("table",{children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx("th",{children:"student ID"}),o.jsx("th",{children:"name"}),o.jsx("th",{children:"mobile number"}),o.jsx("th",{children:"city"}),o.jsx("th",{children:"payment status"}),o.jsx("th",{children:"action"})]})}),o.jsx("tbody",{children:n.map(c=>{const{_id:d,studentId:p,userName:h,mobileNumber:m,city:g,payment:x}=c;return o.jsx(Sb,{studentId:p,userName:h,mobileNumber:m,city:g,payment:x,Id:d,onDelete:s},d)})})]})})]})},l2="/assets/not-found-CMCGDJ3L.svg",tm=Be.section`
  min-height: 100vh;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  img {
    width: 90vw;
    max-width: 600px;
    display: block;
    margin-bottom: 2rem;
    margin-top: -3rem;
  }
  h3 {
    margin-bottom: 0.5rem;
  }
  p {
    line-height: 1.5;
    margin-top: 0.5rem;
    margin-bottom: 1rem;
    color: var(--text-secondary-color);
  }
  a {
    color: var(--primary-37);
    text-transform: capitalize;
  }

  @media screen and (max-width: 765px) {
    div {
      margin: 20px;
      padding: 15px;
    }
  }
`,c2=()=>Pm().status===404?o.jsx(tm,{children:o.jsxs("div",{children:[o.jsx("img",{src:l2,alt:"not found"}),o.jsx("h3",{children:"Ohh! page not found"}),o.jsx("p",{children:"we can't seem to find the page you are looking for "}),o.jsx(Rt,{to:"/",children:"back home"})]})}):o.jsx(tm,{children:o.jsx("div",{children:o.jsx("h3",{children:"something went wrong"})})}),u2=Be.div`
  width: 100%;
  max-width: 30%;
  .form-box {
    padding: 25px;
    width: 22rem;
    background-color: aqua;
    border-radius: 5px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    background-color: var(--primary-100);
  }
  .form-box h3 {
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: 0.8px;
    padding: 20px 0;
    color: var(--primary-37);
    margin: 10px 0;
  }

  .form-context {
    display: grid;
    max-width: 100vw;
    margin-bottom: 19px;
  }

  .text-context p {
    line-height: 1.375rem;
  }

  .form-label {
    padding-bottom: 10px;
    text-transform: capitalize;
  }
  .form-input {
    padding: 8px 10px;
    border-radius: 5px;
    border: 1px solid var(--small-text-color);
    font-size: 17px;
    letter-spacing: 1px;
    font-family: var(--roboto);
  }

  .btn {
    text-transform: capitalize;
    margin: 30px 0;
  }
`,d2=async({params:n})=>(await He.get(`/admin/student-info/${n.id}`)).data.student,p2=async({request:n,params:a})=>{const i=await n.formData(),s=Object.fromEntries(i);try{return await He.patch(`/admin/edit-student/${a.id}`,s),Ce.success("Student updated"),dn("/admin-dashboard/all-student-list")}catch(c){console.log(c)}},f2=()=>{const n=mn();return o.jsxs(u2,{children:[o.jsx(ga,{titleHere:"edit student details"}),o.jsxs(Wt,{method:"post",children:[o.jsx(mt,{type:"text",name:"userName",labelText:"full name",defaultValue:n.userName,required:!1}),o.jsx(mt,{type:"number",name:"mobileNumber",labelText:"mobile number",defaultValue:n.mobileNumber,required:!1}),o.jsx(mt,{type:"email",name:"email",labelText:"email",defaultValue:n.email,required:!1}),o.jsx(mt,{type:"password",name:"password",labelText:"password",defaultValue:"new password",required:!1}),o.jsx(mt,{type:"text",name:"city",labelText:"city",defaultValue:n.city,required:!1}),o.jsx("button",{type:"submit",className:"btn",children:"submit"})]})]})},m2=async({request:n})=>{var s,c;const i=(await n.formData()).get("email");try{return await He.post("/student/forgot-password",{email:i}),Ce.success("Reset link sent to your email."),dn("/login")}catch(d){Ce.error(((c=(s=d==null?void 0:d.response)==null?void 0:s.data)==null?void 0:c.msg)||"Failed to send reset link.")}},h2=()=>o.jsx(Hs,{children:o.jsxs("div",{className:"login-container set-hight",children:[o.jsx("img",{src:xr,alt:"logo",className:"logo",width:180}),o.jsxs("div",{className:"form-box",children:[o.jsx("h3",{children:"Reset Password"}),o.jsxs(Wt,{method:"post",className:"form-content",children:[o.jsx(mt,{type:"email",name:"email",labelText:"email"}),o.jsx("div",{className:"button-box-link",children:o.jsx("button",{type:"submit",className:"btn",children:"Send"})})]})]})]})}),g2=()=>o.jsx("div",{children:o.jsx(Os,{})}),x2=Be.section`
  .hero-section {
    width: 100%;
    margin: 15px 0;
  }
  .hero-container {
    max-width: 1300px;
    height: 78vh;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .navbar-hero {
    padding: 15px 0;
  }

  @media screen and (max-width: 768px) {
    .hero-container {
      flex-direction: column;
      height: 98vh;
      max-width: 673px;
      padding: 20px;
    }
  }

  .hero-image-section img {
    width: 750px;
    margin-top: 55px;
    margin-bottom: 10px;
  }
  .hero-text h2 {
    font-size: 54px;
    letter-spacing: 1px;
    font-weight: 700;
    padding: 5px;
    margin-top: 15px;
  }
  .hero-text h2 span {
    color: var(--primary-37);
  }
  .hero-text p {
    width: 606px;
    padding: 5px;
    font-size: 13px;
    line-height: 22px;
    letter-spacing: 1px;
  }

  .form-box {
    padding: 25px;
    width: 22rem;
    background-color: aqua;
    border-radius: 5px;
    box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
    background-color: var(--primary-100);
  }
  .form-box h3 {
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: 0.8px;
    padding: 20px 0;
    color: var(--primary-37);
    margin: 10px 0;
  }

  .form-context {
    display: grid;
    max-width: 100vw;
    margin-bottom: 19px;
  }

  .text-context p {
    line-height: 1.375rem;
  }

  .form-label {
    padding-bottom: 10px;
    text-transform: capitalize;
  }
  .form-input {
    padding: 8px 10px;
    border-radius: 5px;
    border: 1px solid var(--small-text-color);
    font-size: 17px;
    letter-spacing: 1px;
    font-family: var(--roboto);
  }

  @media screen and (max-width: 768px) {
    .nav-container {
      max-width: 673px;
    }
    .hero-image-section img {
      display: none;
    }
    .hero-text {
      text-align: center;
    }
  }
  @media screen and (max-width: 425px) {
    .nav-container {
      max-width: 395px;
    }
    .logo {
      width: 150px;
    }
    .hero-section {
      max-width: 425px;
    }
    .hero-image-section img {
      display: none;
    }
    .hero-text {
      text-align: center;
    }
    .hero-text h2 {
      font-size: 31px;
      letter-spacing: 1px;
      font-weight: 700;
      padding: 5px;
      margin-top: 15px;
    }
    .hero-text p {
      width: 379px;
      padding: 5px;
      font-size: 13px;
      line-height: 22px;
      letter-spacing: 1px;
    }
    .form-box {
      width: 19rem;
    }
  }
  @media screen and (max-width: 375px) {
    .nav-container {
      max-width: 350px;
    }
    .logo {
      width: 150px;
    }
    .hero-text p {
      width: 374px;
      font-size: 12px;
    }
    .hero-text h2 {
      font-size: 29px;
    }
    .form-box {
      width: 16rem;
    }
  }
  @media screen and (max-width: 320px) {
    .nav-container {
      max-width: 300px;
    }
    .logo {
      width: 150px;
    }
    .hero-text p {
      width: 320px;
      font-size: 13px;
    }
    .hero-text h2 {
      font-size: 26px;
    }
  }
`,y2="/assets/computer_man-BOTrBNd-.svg",v2=async({request:n})=>{const a=await n.formData(),i=Object.fromEntries(a);console.log(i);try{return await He.post("/student/register",i),Ce.success("Registration successful"),dn("/login")}catch(s){return s}},w2=()=>o.jsxs(x2,{children:[o.jsx(Aw,{}),o.jsx("div",{className:"hero-section",children:o.jsxs("div",{className:"hero-container",children:[o.jsxs("div",{className:"hero-image-section",children:[o.jsx("img",{src:y2,alt:"HERO_IMAGE_",className:"hero-img"}),o.jsxs("div",{className:"hero-text",children:[o.jsxs("h2",{children:["Welcome to ",o.jsx("span",{children:"Ok Officer"})]}),o.jsx("p",{children:"Your one-stop for all your backing exam needs. we are committed to guiding you through your exam journey, guaranteeing your success and mastery."})]})]}),o.jsxs("div",{className:"form-box",children:[o.jsx("h3",{children:"Register"}),o.jsxs(Wt,{method:"post",className:"form-content",noValidate:!0,children:[o.jsx(mt,{type:"text",name:"userName",labelText:"full name"}),o.jsx(mt,{type:"number",name:"mobileNumber",labelText:"mobile number"}),o.jsx(mt,{type:"email",name:"email",labelText:"email"}),o.jsx(mt,{type:"password",name:"password",labelText:"password"}),o.jsx(mt,{type:"text",name:"city",labelText:"city"}),o.jsx("button",{type:"submit",className:"full_width_btn",children:"Submit"})]})]})]})}),o.jsx(kh,{})]}),b2=Be.section`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  .button-container {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 80px 0;
  }
  .btn {
    margin: 10px 0;
  }
  .special-btn {
    margin: 0 80px !important;
    padding: 5px 10px;
    .text-span {
      padding: 20px 0;
    }

    svg {
      padding-right: 7px;
      font-size: 20px;
      font-weight: bold;
    }
  }
  .std {
    padding: 5px 15px;
  }
  .login-container {
    height: 500px;
  }
  @media screen and (max-width: 425px) {
    .form-box {
      width: 16rem;
    }
    .button-container {
      max-width: 300px;
    }
    .special-btn {
      padding: 5px 10px;
      margin: 0px 20px !important;
    }
  }
`,j2=()=>o.jsx(o.Fragment,{children:o.jsxs(b2,{children:[o.jsxs("div",{className:"button-container",children:[o.jsxs(Rt,{to:"/login/admin-login",className:"btn special-btn",children:[o.jsx(Ah,{})," ",o.jsx("span",{className:"text-span",children:"Admin"})]}),o.jsxs(Rt,{to:"/login",className:"btn special-btn std",children:[o.jsx(Sh,{})," ",o.jsx("span",{className:"text-span",children:"Student"})]})]}),o.jsx(Os,{})]})}),S2=async({request:n,params:a})=>{var d,p;const i=await n.formData(),s=i.get("password"),c=i.get("confirmPassword");if(s!==c)return Ce.error("Passwords do not match"),null;try{return await He.post(`/student/reset-password/${a.token}`,{newPassword:s}),Ce.success("Password reset successful. Please login."),dn("/login")}catch(h){Ce.error(((p=(d=h==null?void 0:h.response)==null?void 0:d.data)==null?void 0:p.msg)||"Reset failed.")}},k2=()=>{const{token:n}=ha();return o.jsx(Hs,{children:o.jsxs("div",{className:"login-container set-hight",children:[o.jsx("img",{src:xr,alt:"logo",className:"logo",width:180}),o.jsxs("div",{className:"form-box",children:[o.jsx("h3",{children:"Reset Password"}),o.jsxs(Wt,{method:"post",className:"form-content",children:[o.jsx(mt,{type:"password",name:"password",labelText:"password"}),o.jsx(mt,{type:"password",name:"confirmPassword",labelText:"Confirm password"}),o.jsx("div",{className:"button-box-link",children:o.jsx("button",{type:"submit",className:"btn",children:"Reset"})})]})]})]})})},ku=Be.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 2rem;

  .button-list {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    button {
      margin: 10px 20px;
    }
  }
  .clear-btn {
    background: #2c3e50 !important;
  }

  .clear-btn:hover {
    color: #2c3e50;
  }

  .category-section {
    margin: 1.5rem 0;
    display: flex;
    flex-direction: column;
    label {
      font-size: 1.1rem;
      font-weight: 500;
    }
    input {
      width: 30%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      margin: 10px;
    }

    textarea {
      width: 100%;
      height: 150px;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      margin-top: 10px;
    }
  }

  select {
    width: 20%;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 2px;
    font-size: 1rem;
    margin: 10px 12px;
    font-weight: 600;

    option {
      font-size: 1rem;
      padding: 0.5rem;
      font-weight: 600;
    }
  }

  .options-title {
    margin: 1rem 0 !important;
    margin-bottom: 0.5rem;
    color: #2c3e50;
  }

  .option-item {
    display: flex;
    align-items: center;
    margin-bottom: 0.5rem;

    input[type="text"] {
      width: 70%;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      margin-right: 10px;
    }

    input[type="radio"] {
      margin-right: 10px;
    }
  }

  .explanation-section {
    margin: 2rem 0 !important;
    textarea {
      width: 100%;
      height: 100px;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }
  }

  .image-option {
    font-size: 1.1rem;
    font-weight: 500 !important;
  }

  .file-input {
    margin: 1rem 0;
    input[type="file"] {
      display: none;
    }

    ::file-selector-button {
      border: none;
      padding: 10px 15px;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 5px;
      background-color: gray;
      margin-right: 10px;
      color: white;
      box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
      cursor: pointer;
    }

    label {
      display: inline-block;
      padding: 0.5rem 1rem;
      background-color: #3498db;
      color: white;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
    }
    .image-preview {
      width: 50%;
      margin-top: 10px;
      img {
        max-width: 50%;
        height: auto;
        border-radius: 4px;
      }
    }
  }

  .btn {
    margin: 30px 0;
    width: 200px;
    text-transform: capitalize;
  }

  .image-condition-container {
    color: #d32f2f; /* Material red */
    font-size: 0.85rem;
    margin-bottom: 1rem;
  }
  .image-condition-list {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    margin: 0;
    padding-left: 1.2em;
    list-style-type: disc;
  }
  .image-condition-item {
    margin-bottom: 0.2em;
    line-height: 1.3;
  }
`;function un(n){return vt({attr:{fill:"currentColor",viewBox:"0 0 16 16"},child:[{tag:"path",attr:{d:"M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"},child:[]}]})(n)}const C2=["A","B","C","D","E"],E2=async({request:n})=>{const a=await n.formData();try{return await He.post("/sectional-test",a),Ce.success("Sectional test uploaded")}catch(i){return console.log("Error uploading topic test:",i)}},N2=()=>{const n=()=>({category:"",topic:"",questionText_1:"",questionText_2:"",questionText_3:"",options:C2.map(y=>({label:y,text:""})),correctAnswer:"",explanation1:"",explanation2:"",explanation3:"",explanation4:"",explanation5:"",explanation6:"",explanation7:"",explanation8:"",explanation9:"",explanation10:"",image1:null,image2:null,image3:null,image4:null,image5:null,image6:null,image7:null,image8:null,image9:null,image10:null,image11:null,image12:null,image13:null,mode:""}),a=yu(),i=T.useRef(null),[s,c]=T.useState(n()),d=()=>{var y;c(n()),(y=i.current)==null||y.reset()},p=(y,w)=>{c(_=>({..._,[y]:w}))},h=(y,w)=>{c(_=>{const b=[..._.options];return b[y].text=w,{..._,options:b}})},m=y=>{c(w=>({...w,correctAnswer:y}))},g=y=>{const{name:w,files:_}=y.target;if(_.length>0){const b=_[0],j=20*1024*1024;if(b.size>j){Ce.error(`File ${w} is too large. Maximum size is 20MB.`),y.target.value="";return}if(!b.type.startsWith("image/")){Ce.error(`File ${w} is not an image. Please select an image file.`),y.target.value="";return}c(k=>({...k,[w]:b}))}},x=y=>{y.preventDefault();const w=new FormData;w.append("category",s.category),w.append("topic",s.topic),w.append("questionText_1",s.questionText_1),w.append("questionText_2",s.questionText_2),w.append("questionText_3",s.questionText_3),w.append("explanation1",s.explanation1),w.append("explanation2",s.explanation2),w.append("explanation3",s.explanation3),w.append("explanation4",s.explanation4),w.append("explanation5",s.explanation5),w.append("explanation6",s.explanation6),w.append("explanation7",s.explanation7),w.append("explanation8",s.explanation8),w.append("explanation9",s.explanation9),w.append("explanation10",s.explanation10),w.append("correctAnswer",s.correctAnswer),w.append("mode",s.mode),s.options.forEach((_,b)=>{w.append(`options[${b}][label]`,_.label),w.append(`options[${b}][text]`,_.text)}),s.image1&&w.append("image1",s.image1),s.image2&&w.append("image2",s.image2),s.image3&&w.append("image3",s.image3),s.image4&&w.append("image4",s.image4),s.image5&&w.append("image5",s.image5),s.image6&&w.append("image6",s.image6),s.image7&&w.append("image7",s.image7),s.image8&&w.append("image8",s.image8),s.image9&&w.append("image9",s.image9),s.image10&&w.append("image10",s.image10),s.image11&&w.append("image11",s.image11),s.image12&&w.append("image12",s.image12),s.image13&&w.append("image13",s.image13),a(w,{method:"POST",encType:"multipart/form-data"})};return o.jsxs("div",{children:[o.jsx(ga,{titleHere:"Sectional Test Section"}),o.jsx(ku,{children:o.jsxs(Wt,{method:"post",encType:"multipart/form-data",ref:i,onSubmit:x,children:[o.jsx("div",{className:"image-condition-container",children:o.jsxs("ol",{className:"image-condition-list",children:[o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Only images allowed: PNG, JPG, JPEG"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Dimensions: w 761 px × h 318 px"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Max file size: 20MB per image"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," One image per field"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Add all text in small letters"]})]})}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Category:",o.jsx("input",{type:"text",value:s.category,onChange:y=>p("category",y.target.value),required:!0})]})}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Topic:",o.jsx("input",{type:"text",value:s.topic,onChange:y=>p("topic",y.target.value),required:!0})]})}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Mode:",o.jsxs("select",{value:s.mode,onChange:y=>p("mode",y.target.value),required:!0,children:[o.jsx("option",{value:"",children:"select mode"}),o.jsx("option",{value:"Easy",children:"Easy"}),o.jsx("option",{value:"Moderate",children:"Moderate"}),o.jsx("option",{value:"Hard",children:"Hard"})]})]})}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Question Text:",o.jsx("textarea",{value:s.questionText_1,onChange:y=>p("questionText_1",y.target.value),required:!0})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Question Image-1 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image1",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Question Text:",o.jsx("textarea",{value:s.questionText_2,onChange:y=>p("questionText_2",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Question Image-2 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image2",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Question Text:",o.jsx("textarea",{value:s.questionText_3,onChange:y=>p("questionText_3",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Question Image-3 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image3",accept:"image/*",onChange:g})]}),o.jsxs("div",{children:[o.jsx("h3",{className:"options-title",children:"Options:"}),s.options.map((y,w)=>o.jsxs("div",{className:"option-item",children:[o.jsx("input",{type:"radio",name:"correct",checked:s.correctAnswer===y.label,onChange:()=>m(y.label),required:!0}),o.jsxs("span",{style:{marginRight:8},children:[y.label,"."]}),o.jsx("input",{className:"option-input",type:"text",placeholder:`Option ${y.label}`,value:y.text,onChange:_=>h(w,_.target.value),required:!0})]},y.label))]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation1,onChange:y=>p("explanation1",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-1 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image4",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation2,onChange:y=>p("explanation2",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-2 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image5",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation3,onChange:y=>p("explanation3",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-3 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image6",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation4,onChange:y=>p("explanation4",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-4 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image7",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation5,onChange:y=>p("explanation5",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-5 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image8",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation6,onChange:y=>p("explanation6",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-6 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image9",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation7,onChange:y=>p("explanation7",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-7 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image10",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation8,onChange:y=>p("explanation8",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-8 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image11",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation9,onChange:y=>p("explanation9",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-9 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image12",accept:"image/*",onChange:g})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:s.explanation10,onChange:y=>p("explanation10",y.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-10 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image13",accept:"image/*",onChange:g})]}),o.jsxs("div",{className:"button-list",children:[o.jsx("button",{className:"btn",type:"submit",style:{marginTop:20,padding:"8px 24px",fontSize:16},children:"Submit"}),o.jsx("button",{type:"button",className:"btn clear-btn",onClick:d,style:{marginTop:20,padding:"8px 24px",fontSize:16},children:"clear"})]})]})})]})},T2=()=>{const{userName:n}=mn();return o.jsxs("div",{children:[o.jsx(Eb,{userName:n}),o.jsx(Rb,{}),o.jsx(Os,{}),o.jsx(kh,{})]})},_2=async({request:n})=>{var s,c,d,p;const a=await n.formData(),i=Object.fromEntries(a);try{const h=await He.post("/student/login",i);return Ce.success("Welcome to OK Officer"),dn("/dashboard")}catch(h){const m=((c=(s=h==null?void 0:h.response)==null?void 0:s.data)==null?void 0:c.msg)||((p=(d=h==null?void 0:h.response)==null?void 0:d.data)==null?void 0:p.message)||(h==null?void 0:h.message)||"Login failed";return Array.isArray(m)?(m.forEach((g,x)=>setTimeout(()=>Ce.error(g),x*1e3)),{error:m.join(", ")}):(Ce.error(m),{error:m})}},R2=()=>(zm(),o.jsx(Hs,{children:o.jsxs("div",{className:"login-container",children:[o.jsx("img",{src:xr,alt:"logo",className:"logo",width:180}),o.jsxs("div",{className:"form-box",children:[o.jsxs("h3",{children:["Login ",o.jsx(Sh,{})]}),o.jsxs(Wt,{method:"post",className:"form-content",children:[o.jsx(mt,{type:"email",name:"email",labelText:"email"}),o.jsx(mt,{type:"password",name:"password",labelText:"password"}),o.jsxs("div",{className:"button-box-link",children:[o.jsx("button",{type:"submit",className:"btn",children:"Submit"}),o.jsx(Rt,{to:"/password-forgot",className:"forgot-password",children:"forgot password"})]})]})]})]})})),z2=["A","B","C","D","E"],P2=async({request:n})=>{var i,s;const a=await n.formData();try{return await He.post("/topic-test",a),Ce.success("Topic test uploaded")}catch(c){return Ce.error(((s=(i=c==null?void 0:c.response)==null?void 0:i.data)==null?void 0:s.msg)||"Error uploading topic test"),console.log("Error uploading topic test:",c)}},L2=()=>{const n=()=>({category:"",topic:"",questionText_1:"",questionText_2:"",questionText_3:"",options:z2.map(g=>({label:g,text:""})),correctAnswer:"",explanation1:"",explanation2:"",explanation3:"",explanation4:"",explanation5:"",explanation6:"",explanation7:"",explanation8:"",explanation9:"",explanation10:"",image1:null,image2:null,image3:null,image4:null,image5:null,image6:null,image7:null,image8:null,image9:null,image10:null,image11:null,image12:null,image13:null,mode:""}),a=T.useRef(null),[i,s]=T.useState(n()),c=()=>{var g;s(n()),(g=a.current)==null||g.reset()},d=(g,x)=>{s(y=>({...y,[g]:x}))},p=(g,x)=>{s(y=>{const w=[...y.options];return w[g].text=x,{...y,options:w}})},h=g=>{s(x=>({...x,correctAnswer:g}))},m=g=>{const{name:x,files:y}=g.target;if(y.length>0){const w=y[0],_=20*1024*1024;if(w.size>_){Ce.error(`File ${x} is too large. Maximum size is 20MB.`),g.target.value="";return}if(!w.type.startsWith("image/")){Ce.error(`File ${x} is not an image. Please select an image file.`),g.target.value="";return}s(b=>({...b,[x]:w}))}};return o.jsxs("div",{children:[o.jsx(ga,{titleHere:"Topic Test Section"}),o.jsx(ku,{children:o.jsxs(Wt,{method:"post",encType:"multipart/form-data",ref:a,children:[o.jsx("div",{className:"image-condition-container",children:o.jsxs("ol",{className:"image-condition-list",children:[o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Only images allowed: PNG, JPG, JPEG"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Dimensions: w 761 px × h 318 px"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Max file size: 20MB per image"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," One image per field"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Add all text in small letters"]})]})}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Category:",o.jsx("input",{type:"text",name:"category",value:i.category,onChange:g=>d("category",g.target.value),required:!0})]})}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Topic:",o.jsx("input",{type:"text",name:"topic",value:i.topic,onChange:g=>d("topic",g.target.value),required:!0})]})}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Mode:",o.jsxs("select",{name:"mode",value:i.mode,onChange:g=>d("mode",g.target.value),required:!0,children:[o.jsx("option",{value:"",children:"select mode"}),o.jsx("option",{value:"Easy",children:"Easy"}),o.jsx("option",{value:"Moderate",children:"Moderate"}),o.jsx("option",{value:"Hard",children:"Hard"})]})]})}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Question Text:",o.jsx("textarea",{name:"questionText_1",value:i.questionText_1,onChange:g=>d("questionText_1",g.target.value),required:!0})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Question Image-1 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image1",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Question Text:",o.jsx("textarea",{name:"questionText_2",value:i.questionText_2,onChange:g=>d("questionText_2",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Question Image-2 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image2",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Question Text:",o.jsx("textarea",{name:"questionText_3",value:i.questionText_3,onChange:g=>d("questionText_3",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Question Image-3 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image3",accept:"image/*",onChange:m})]}),o.jsxs("div",{children:[o.jsx("h3",{className:"options-title",children:"Options:"}),i.options.map((g,x)=>o.jsxs("div",{className:"option-item",children:[o.jsx("input",{type:"radio",name:"correctAnswer",value:g.label,checked:i.correctAnswer===g.label,onChange:()=>h(g.label),required:!0}),o.jsxs("span",{style:{marginRight:8},children:[g.label,"."]}),o.jsx("input",{className:"option-input",type:"text",name:`options[${x}][label]`,value:g.label,readOnly:!0,style:{display:"none"}}),o.jsx("input",{className:"option-input",type:"text",name:`options[${x}][text]`,placeholder:`Option ${g.label}`,value:g.text,onChange:y=>p(x,y.target.value),required:!0})]},g.label))]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation1",value:i.explanation1,onChange:g=>d("explanation1",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-1 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image4",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation2",value:i.explanation2,onChange:g=>d("explanation2",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-2 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image5",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation3",value:i.explanation3,onChange:g=>d("explanation3",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-3 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image6",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation4",value:i.explanation4,onChange:g=>d("explanation4",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-4 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image7",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation5",value:i.explanation5,onChange:g=>d("explanation5",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-5 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image8",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation6",value:i.explanation6,onChange:g=>d("explanation6",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-6 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image9",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation7",value:i.explanation7,onChange:g=>d("explanation7",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-7 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image10",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation8",value:i.explanation8,onChange:g=>d("explanation8",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-8 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image11",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation9",value:i.explanation9,onChange:g=>d("explanation9",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-9 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image12",accept:"image/*",onChange:m})]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{name:"explanation10",value:i.explanation10,onChange:g=>d("explanation10",g.target.value)})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Explanation Image-10 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image13",accept:"image/*",onChange:m})]}),o.jsxs("div",{className:"button-list",children:[o.jsx("button",{className:"btn",type:"submit",style:{marginTop:20,padding:"8px 24px",fontSize:16},children:"Submit"}),o.jsx("button",{type:"button",className:"btn clear-btn",onClick:c,style:{marginTop:20,padding:"8px 24px",fontSize:16},children:"clear"})]})]})})]})},O2=Be.section`
  width: 100%;
  .user-info-container {
    width: 100%;
    display: flex;
    align-items: center;
    padding: 2rem 0;
  }

  h2 {
    padding: 10px 0;
    font-size: 1.5rem;
    margin: 10px 0;
  }
  p {
    padding: 10px 0;
    font-size: 1.2rem;
    margin: 10px 0;
  }
  strong {
    margin-right: 10px;
  }
`,A2=()=>{const{id:n}=ha(),[a,i]=T.useState({}),[s,c]=T.useState(!0),[d,p]=T.useState(!0),[h,m]=T.useState(null);return T.useEffect(()=>{(async()=>{try{const x=await He.get(`/admin/student-info/${n}`);i(x.data.student),p(!1)}catch{m("Student not found or error fetching data."),p(!1)}})()},[n]),d?o.jsx("div",{children:"Loading..."}):h?o.jsx("div",{children:h}):o.jsxs(O2,{children:[o.jsx(ga,{titleHere:"user info"}),o.jsx("div",{className:"user-info-container",children:o.jsxs("div",{className:"user-info",children:[o.jsx("h2",{children:"User Details"}),o.jsxs("p",{children:[o.jsx("strong",{children:"Name:"})," ",a.userName]}),o.jsxs("p",{children:[o.jsx("strong",{children:"Student ID:"})," ",a.studentId]}),o.jsxs("p",{children:[o.jsx("strong",{children:"Mobile Number:"})," ",a.mobileNumber]}),o.jsxs("p",{children:[o.jsx("strong",{children:"City:"})," ",a.city]}),o.jsxs("p",{children:[o.jsx("strong",{children:"Payment Status:"}),s?o.jsx(Th,{}):o.jsx(Nh,{})]})]})})]})},M2=["A","B","C","D","E"],I2=()=>{const n=Pn(),s=new URLSearchParams(n.search).get("type")==="mains"?"Add Mains Questions":"Add Prelims Questions",c=()=>({question:"",options:M2.map(j=>({label:j,text:""})),correctAnswer:"",explanation:"",image1:null,image2:null,image3:null}),d=yu(),p=T.useRef(null),[h,m]=T.useState(c()),g=()=>{var j;m(c()),(j=p.current)==null||j.reset()},x=(j,k)=>{m(S=>({...S,[j]:k}))},y=(j,k)=>{m(S=>{const I=[...S.options];return I[j].text=k,{...S,options:I}})},w=j=>{m(k=>({...k,correctAnswer:j}))},_=j=>{const{name:k,files:S}=j.target;if(S.length>0){const I=S[0],F=20*1024*1024;if(I.size>F){toast.error(`File ${k} is too large. Maximum size is 20MB.`),j.target.value="";return}if(!I.type.startsWith("image/")){toast.error(`File ${k} is not an image. Please select an image file.`),j.target.value="";return}m(Q=>({...Q,[k]:I}))}},b=j=>{j.preventDefault();const k=new FormData;k.append("question",h.question),k.append("explanation",h.explanation),k.append("correctAnswer",h.correctAnswer),h.options.forEach((S,I)=>{k.append(`options[${I}][label]`,S.label),k.append(`options[${I}][text]`,S.text)}),h.image1&&k.append("image1",h.image1),h.image2&&k.append("image2",h.image2),h.image3&&k.append("image3",h.image3),d(k,{method:"POST",encType:"multipart/form-data"})};return o.jsxs("div",{children:[o.jsx(ga,{titleHere:s}),o.jsx(ku,{children:o.jsxs(Wt,{method:"post",encType:"multipart/form-data",ref:p,onSubmit:b,children:[o.jsx("div",{className:"category-section",children:o.jsxs("label",{children:["Question Text:",o.jsx("textarea",{value:h.question,onChange:j=>x("question",j.target.value),required:!0})]})}),o.jsxs("div",{children:[o.jsx("h3",{className:"options-title",children:"Options:"}),h.options.map((j,k)=>o.jsxs("div",{className:"option-item",children:[o.jsx("input",{type:"radio",name:"correct",checked:h.correctAnswer===j.label,onChange:()=>w(j.label),required:!0}),o.jsxs("span",{style:{marginRight:8},children:[j.label,"."]}),o.jsx("input",{className:"option-input",type:"text",placeholder:`Option ${j.label}`,value:j.text,onChange:S=>y(k,S.target.value),required:!0})]},j.label))]}),o.jsx("div",{className:"category-section explanation-section",children:o.jsxs("label",{children:["Explanation:",o.jsx("textarea",{value:h.explanation,onChange:j=>x("explanation",j.target.value),required:!0})]})}),o.jsx("div",{className:"image-condition-container",children:o.jsxs("ol",{className:"image-condition-list",children:[o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Only images allowed: PNG, JPG, JPEG"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Dimensions: w 761 px × h 318 px"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," Max file size: 20MB per image"]}),o.jsxs("span",{className:"image-condition-item",children:[o.jsx(un,{})," One image per field"]})]})}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Upload Image-1 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image1",accept:"image/*",onChange:_})]}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Upload Image-2 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image2",accept:"image/*",onChange:_})]}),o.jsxs("div",{children:[o.jsx("h4",{className:"image-option",children:"Upload Image-3 (Optional):"}),o.jsx("input",{className:"file-input",type:"file",name:"image3",accept:"image/*",onChange:_})]}),o.jsxs("div",{className:"button-list",children:[o.jsx("button",{className:"btn",type:"submit",style:{marginTop:20,padding:"8px 24px",fontSize:16},children:"Submit"}),o.jsx("button",{type:"button",className:"btn clear-btn",onClick:g,style:{marginTop:20,padding:"8px 24px",fontSize:16},children:"clear"})]})]})})]})},D2=()=>o.jsxs("div",{children:[o.jsx(Ub,{}),o.jsx(Wb,{}),o.jsx(Kb,{}),o.jsx(Xb,{})]}),Xt=Be.section`
  .test-section {
    width: 100%;
    height: 65vh;
  }
  .test-container {
    width: 100%;
    max-width: 1280px;
    display: flex;
    margin: 0 auto;
    flex-direction: column;
    align-items: flex-start;
  }
  .test-form {
    max-width: 1300px !important;
    align-items: center;
    justify-content: space-between;
    margin: 0px auto;
    margin: 5px 0;
    display: flex;
    flex-wrap: wrap;
  }
  .test-context {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 15px 0;
  }
  .test-contexts {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin: 15px 31px 15px 0px;
  }
  label {
    padding-bottom: 15px;
    font-size: 20px;
    font-weight: 600;
    text-transform: capitalize;
  }
  option {
    border-radius: 0px;
    text-transform: capitalize;
  }
  select {
    /* styling */
    width: 363px;
    height: auto;
    background-color: white;
    border: thin solid #ccc;
    border-radius: 5px;
    display: flex;
    align-items: center;
    font: inherit;
    line-height: 1.5em;
    padding: 0.5em 3.5em 0.5em 1em;

    /* reset */

    margin: 0;
    -webkit-box-sizing: border-box;
    -moz-box-sizing: border-box;
    box-sizing: border-box;
    -webkit-appearance: none;
    -moz-appearance: none;
  }

  select.minimal {
    background-image: linear-gradient(45deg, transparent 50%, gray 50%),
      linear-gradient(135deg, gray 50%, transparent 50%),
      linear-gradient(to right, #ccc, #ccc);
    background-position: calc(100% - 20px) calc(1em + 2px),
      calc(100% - 15px) calc(1em + 2px), calc(100% - 2.5em) 0.5em;
    background-size: 5px 5px, 5px 5px, 1px 1.5em;
    background-repeat: no-repeat;
  }

  select.minimal:focus {
    background-image: linear-gradient(45deg, green 50%, transparent 50%),
      linear-gradient(135deg, transparent 50%, green 50%),
      linear-gradient(to right, #ccc, #ccc);
    background-position: calc(100% - 15px) 1em, calc(100% - 20px) 1em,
      calc(100% - 2.5em) 0.5em;
    background-size: 5px 5px, 5px 5px, 1px 1.5em;
    background-repeat: no-repeat;
    border-color: green;
    outline: 0;
  }

  @media screen and (max-width: 768px) {
    .test-section {
      height: 67vh;
    }

    .test-form {
      justify-content: center;
      align-items: center;
    }
    .test-container {
      max-width: 91vw;
    }
    .test-form {
      max-width: 80vw;
    }
  }
  @media screen and (max-width: 425px) {
    .test-form {
      justify-content: center;
      align-items: center;
    }
    select {
      width: 300px;
    }
  }
`,F2=async()=>await He("/topic-test/aptitude/all"),$2=()=>{const n=Vt(),[a,i]=T.useState(null),s=mn();if(!s||!s.data||!s.data.questions)return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"aptitude topic test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("p",{children:"No aptitude questions available or loading..."})})})]});const c=s.data.questions,d=["speed math","arithmetic","mensuration","data interpretation"],p=[...new Set(c.map(m=>m.category))].filter(m=>d.includes(m.toLowerCase())),h=m=>{const g=m.target.value;i(g),g!=="none"&&n(`/dashboard/test-mode/${g.toLowerCase()}`)};return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"aptitude topic test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("div",{className:"test-form",children:p.map(m=>{const g=[...new Set(c.filter(x=>x.category===m).map(x=>x.topic))];return o.jsxs("div",{className:"test-context",children:[o.jsx("label",{htmlFor:m,children:m}),o.jsxs("select",{className:"minimal",onChange:h,disabled:a&&a!==m,children:[o.jsx("option",{value:"none",children:"Select Topic"}),g.map(x=>o.jsx("option",{value:x,children:x},x))]})]},m)})})})})]})},B2=async()=>await He("/topic-test/reasoning/all"),U2=()=>{const n=Vt(),[a,i]=T.useState(null),s=mn();if(!s||!s.data||!s.data.questions)return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"reasoning topic test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("p",{children:"No reasoning questions available or loading..."})})})]});const c=s.data.questions,d=["miscellaneous topics","seating arrangements","puzzles"],p=[...new Set(c.map(m=>m.category))].filter(m=>d.includes(m.toLowerCase())),h=m=>{const g=m.target.value;i(g),g!=="none"&&n(`/dashboard/test-mode/${g.toLowerCase()}`)};return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"reasoning topic test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("div",{className:"test-form",children:p.map(m=>{const g=[...new Set(c.filter(x=>x.category===m).map(x=>x.topic))];return o.jsxs("div",{className:"test-context",children:[o.jsx("label",{htmlFor:m,children:m}),o.jsxs("select",{className:"minimal",onChange:h,disabled:a&&a!==m,children:[o.jsx("option",{value:"none",children:"Select Topic"}),g.map(x=>o.jsx("option",{value:x,children:x},x))]})]},m)})})})})]})},q2=async()=>await He("/topic-test/english/all"),H2=()=>{const n=Vt(),[a,i]=T.useState(null),s=mn();if(!s||!s.data||!s.data.questions)return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"english topic test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("p",{children:"No english questions available or loading..."})})})]});const c=s.data.questions,d=["grammar","vocabulary","reading comprehension","sentence correction","english language","comprehension","word swap & rearrangement","sentence rearrangement","match the column","sentence fillers with words","spotting sentence based errors","spotting spelling error detection","synonyms & antonyms","english test"],p=[...new Set(c.map(m=>m.category))].filter(m=>d.includes(m.toLowerCase())),h=m=>{const g=m.target.value;i(g),g!=="none"&&n(`/dashboard/test-mode/${g.toLowerCase()}`)};return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"english topic test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("div",{className:"test-form",children:p.map(m=>{const g=[...new Set(c.filter(x=>x.category===m).map(x=>x.topic))];return o.jsxs("div",{className:"test-context",children:[o.jsx("label",{htmlFor:m,children:m}),o.jsxs("select",{className:"minimal",onChange:h,disabled:a&&a!==m,children:[o.jsx("option",{value:"none",children:"Select Topic"}),g.map(x=>o.jsx("option",{value:x,children:x},x))]})]},m)})})})})]})},W2=async()=>await He("/topic-test/computer/all"),V2=()=>{const n=Vt(),[a,i]=T.useState(null),s=mn();if(!s||!s.data||!s.data.questions)return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"computer awareness test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("p",{children:"No computer awareness questions available or loading..."})})})]});const c=s.data.questions,d=["computer awareness"],p=[...new Set(c.map(m=>m.category))].filter(m=>d.some(g=>g.toLowerCase()===m.toLowerCase())),h=m=>{const g=m.target.value;i(g),g!=="none"&&n(`/dashboard/test-mode/${g.toLowerCase()}`)};return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"computer awareness test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("div",{className:"test-form",children:p.map(m=>{const g=[...new Set(c.filter(x=>{var y;return((y=x.category)==null?void 0:y.toLowerCase())===m.toLowerCase()}).map(x=>x.topic))];return o.jsxs("div",{className:"test-context",children:[o.jsx("label",{htmlFor:m,children:m}),o.jsxs("select",{className:"minimal",onChange:h,disabled:a&&a!==m,children:[o.jsx("option",{value:"none",children:"Select Topic"}),g.map(x=>o.jsx("option",{value:x,children:x},x))]})]},m)})})})})]})},Mh=Be.section`
  .test-mode-section {
    width: 100%;
    height: 58vh;
    margin: 35px 0;
  }
  .test-mode-container {
    max-width: var(--max-width);
    margin: 0 auto;
  }
  .test-mode-box {
    width: 40vw;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row;
    padding: 20px;
    margin: 20px 0;
    background-color: #fff;
    border: 1px solid #ccc;
    border-radius: 10px;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 2px 5px -1px,
      rgba(0, 0, 0, 0.3) 0px 1px 3px -1px;
  }

  .test-box-context h1 {
    font-size: 22px;
    letter-spacing: 1px;
    margin-bottom: 10px;
    line-height: 22px;
    text-transform: capitalize;
  }

  .test-box-context p {
    font-size: 15px;
    letter-spacing: 1px;
    line-height: 20px;
  }

  .test-box-context p .easy-mode {
    color: #5b913b;
    font-weight: 600;
    text-transform: capitalize;
  }
  .test-box-context p .moderate-mode {
    color: #f6dc43;
    font-weight: 600;
    text-transform: capitalize;
  }
  .test-box-context p .hard-mode {
    color: #d84040;
    font-weight: 600;
    text-transform: capitalize;
  }

  .test-btn {
    padding: 12px 22px;
    margin: 10px;
    transition: 0.3s ease-in-out;
  }

  .modal-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  }
  .modal-content {
    width: 450px;
    height: auto;
    background-color: #fff;
    border-radius: 10px;
    padding: 25px;
    box-shadow: rgba(0, 0, 0, 0.15) 0px 5px 15px;
  }
  .topic-and-close-btn {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .btn-close {
      background: none;
      border: none;
      svg {
        font-size: 25px;
        color: var(--primary-37);
        cursor: pointer;
      }
    }
    h3 {
      font-size: 25px;
      color: #000;
      font-weight: 600;
      line-height: 35px;
      letter-spacing: 1px;
      text-transform: capitalize;
    }
    margin-bottom: 20px;
  }

  .details-and-numbers {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 30px 0;
    p {
      font-size: 18px;
      color: #000;
      font-weight: 400;
      margin-bottom: 10px;
      padding: 5px 0;
    }
  }
  .detail-content {
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    flex-direction: column;
  }
  .detail-content p {
    font-weight: 600;
  }
  .start-button-section {
    width: 100%;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 20px;
  }
  .btn {
    text-transform: uppercase;
  }
  .btn-disabled {
    border-radius: 5px;
  }

  .detail-content p:nth-child(3) {
    color: var(--primary-blue);
  }
  .detail-content p:nth-child(4) {
    color: green;
  }
  .detail-content p:nth-child(5) {
    color: var(--primary-37);
  }

  @media screen and (max-width: 768px) {
    .test-mode-section {
      width: 100%;
      height: auto;
    }
    .test-mode-container {
      max-width: 100vw;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
      margin: 0 auto;
    }
    .test-mode-box {
      width: 58vw;
      margin: 20px auto;
      align-items: center;
      justify-content: space-between;
      flex-direction: row;
      flex-wrap: wrap;
    }
    .test-btn {
      padding: 10px 20px;
      margin-top: 20px;
    }

    .test-box-context h1 {
      font-size: 18px;
      letter-spacing: 1px;
      margin-bottom: 10px;
      line-height: 22px;
    }
    .test-box-context p {
      font-size: 15px;
      letter-spacing: 1px;
      line-height: 20px;
    }
    .modal-content {
      width: 320px;
    }
    .topic-and-close-btn {
      .btn-close {
        background: none;
        border: none;
        svg {
          font-size: 22px;
        }
      }
      h3 {
        font-size: 18px;
      }
    }
    .modal-content p {
      font-size: 15px;
    }
  }
`;function Ih(n){return vt({attr:{viewBox:"0 0 24 24",fill:"none"},child:[{tag:"path",attr:{d:"M16.3956 7.75734C16.7862 8.14786 16.7862 8.78103 16.3956 9.17155L13.4142 12.153L16.0896 14.8284C16.4802 15.2189 16.4802 15.8521 16.0896 16.2426C15.6991 16.6331 15.0659 16.6331 14.6754 16.2426L12 13.5672L9.32458 16.2426C8.93405 16.6331 8.30089 16.6331 7.91036 16.2426C7.51984 15.8521 7.51984 15.2189 7.91036 14.8284L10.5858 12.153L7.60436 9.17155C7.21383 8.78103 7.21383 8.14786 7.60436 7.75734C7.99488 7.36681 8.62805 7.36681 9.01857 7.75734L12 10.7388L14.9814 7.75734C15.372 7.36681 16.0051 7.36681 16.3956 7.75734Z",fill:"currentColor"},child:[]},{tag:"path",attr:{fillRule:"evenodd",clipRule:"evenodd",d:"M4 1C2.34315 1 1 2.34315 1 4V20C1 21.6569 2.34315 23 4 23H20C21.6569 23 23 21.6569 23 20V4C23 2.34315 21.6569 1 20 1H4ZM20 3H4C3.44772 3 3 3.44772 3 4V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V4C21 3.44772 20.5523 3 20 3Z",fill:"currentColor"},child:[]}]})(n)}const Q2=async({params:n})=>{const a=n.topic.toLowerCase(),i=["fundamentals of computer","computer languages & software","ms office & its application","internet & network","computer shortcut keys","computer awareness"],s=["grammar","vocabulary","reading comprehension","sentence correction","english language","comprehension","word swap & rearrangement","sentence rearrangement","match the column","sentence fillers with words","spotting sentence based errors","spotting spelling error detection","synonyms & antonyms","english test"],c=["miscellaneous topics","seating arrangements","puzzles"];let d;return i.some(h=>a.includes(h.toLowerCase())||h.toLowerCase().includes(a))?d="/topic-test/computer/all":s.some(h=>a.includes(h.toLowerCase())||h.toLowerCase().includes(a))?d="/topic-test/english/all":c.some(h=>a.includes(h.toLowerCase())||h.toLowerCase().includes(a))?d="/topic-test/reasoning/all":d="/topic-test/aptitude/all",await He(d)},Y2=()=>{var j,k,S,I,F,Q,M;const{topic:n}=ha(),[a,i]=T.useState(!1),s=Vt(),[c,d]=T.useState(null),[p,h]=T.useState({}),m=(R,J)=>`examProgress:${R}:${J}`,g=mn(),x=((j=g==null?void 0:g.data)==null?void 0:j.questions)||[],y=R=>{const J=x.filter(Z=>{var ue,pe,ce;const re=((ue=Z.topic)==null?void 0:ue.toLowerCase().includes(n.toLowerCase()))||n.toLowerCase().includes((pe=Z.topic)==null?void 0:pe.toLowerCase()),se=((ce=Z.mode)==null?void 0:ce.toLowerCase())===R.toLowerCase();return re&&se}).length;return console.log(`Question count for ${n} - ${R}: ${J}`),J},w=R=>y(R)>=10;T.useEffect(()=>{const R=["Easy","Moderate","Hard"];let J=!1;async function Z(){const re={};await Promise.all(R.map(async se=>{try{const{data:pe}=await He.get("/student/latest-result",{params:{topic:n,mode:se}});if(pe!=null&&pe.exists&&(pe!=null&&pe.resultId)){re[se]={label:"See result",resultId:pe.resultId};return}}catch{}if(localStorage.getItem(m(n,se))){if(!w(se)){try{localStorage.removeItem(m(n,se))}catch{}re[se]={label:"Coming Soon"};return}re[se]={label:"Resume"};return}else re[se]={label:w(se)?"Take test":"Coming Soon"}})),J||h(re)}return Z(),()=>{J=!0}},[n]);const _=R=>{var Z,re;const J=((Z=p[R])==null?void 0:Z.label)||"Take test";if(J!=="Coming Soon"){if(J==="See result"){const se=(re=p[R])==null?void 0:re.resultId;return s(`/dashboard/result-page/${n}`,{state:{resultId:se}})}if(J==="Resume")return s(`/exam-page/${n}`,{state:{mode:R}});d(R),i(!0)}},b=()=>{s(`/exam-page/${n}`,{state:{mode:c}})};return o.jsxs(Mh,{children:[o.jsx(yt,{titleText:`${n.replace("_"," ")} topic test series`}),o.jsx("div",{className:"test-mode-section",children:o.jsxs("div",{className:"test-mode-container",children:[o.jsxs("div",{className:"test-mode-box",children:[o.jsxs("div",{className:"test-box-context",children:[o.jsxs("h1",{children:[n.replace("_"," ")," Test"]}),o.jsxs("p",{children:["ques:",y("Easy")," | Time: 9 mins |",o.jsx("span",{className:"easy-mode",children:" easy"})]})]}),o.jsx("button",{type:"submit",className:`test-btn ${((k=p.Easy)==null?void 0:k.label)==="Coming Soon"?"btn-disabled":"btn-blue"}`,onClick:()=>_("Easy"),disabled:!w("Easy"),children:((S=p.Easy)==null?void 0:S.label)||"Take test"})]}),o.jsxs("div",{className:"test-mode-box",children:[o.jsxs("div",{className:"test-box-context",children:[o.jsxs("h1",{children:[n.replace("_"," ")," Test"]}),o.jsxs("p",{children:["ques:",y("Moderate")," | Time: 9 mins |",o.jsx("span",{className:"moderate-mode",children:" moderate"})]})]}),o.jsx("button",{type:"submit",className:`test-btn ${((I=p.Moderate)==null?void 0:I.label)==="Coming Soon"?"btn-disabled":"btn-blue"}`,onClick:()=>_("Moderate"),disabled:!w("Moderate"),children:((F=p.Moderate)==null?void 0:F.label)||"Take test"})]}),o.jsxs("div",{className:"test-mode-box",children:[o.jsxs("div",{className:"test-box-context",children:[o.jsxs("h1",{children:[n.replace("_"," ")," Test "]}),o.jsxs("p",{children:["ques:",y("Hard")," | Time: 9 mins |",o.jsx("span",{className:"hard-mode",children:" hard"})]})]}),o.jsx("button",{type:"submit",className:`test-btn ${((Q=p.Hard)==null?void 0:Q.label)==="Coming Soon"?"btn-disabled":"btn-blue"}`,onClick:()=>_("Hard"),disabled:!w("Hard"),children:((M=p.Hard)==null?void 0:M.label)||"Take test"})]})]})}),a&&o.jsx("div",{className:"modal-container",children:o.jsxs("div",{className:"modal-content",children:[o.jsxs("div",{className:"topic-and-close-btn",children:[o.jsxs("h3",{children:[n.replace("_"," ")," Topic Test"]}),o.jsx("button",{type:"button",className:"btn-close",onClick:()=>i(!1),children:o.jsx(Ih,{})})]}),o.jsxs("div",{className:"details-and-numbers",children:[o.jsxs("div",{className:"text-content",children:[o.jsx("p",{children:"No Of Questions"}),o.jsx("p",{children:"Total marks"}),o.jsx("p",{children:"Total Time"}),o.jsx("p",{children:"Correct Answer"}),o.jsx("p",{children:"Wrong Answer"})]}),o.jsxs("div",{className:"detail-content",children:[o.jsx("p",{children:y(c)}),o.jsx("p",{children:y(c)}),o.jsx("p",{children:"8 min"}),o.jsx("p",{children:"+1"}),o.jsx("p",{children:"-0.25"})]})]}),o.jsx("div",{className:"start-button-section",children:o.jsx("button",{className:" btn-blue",onClick:b,children:"start"})})]})})]})},K2=Be.section`
  margin-bottom: 40px;
  .result-section {
    width: 100%;
  }
  .result-container {
    max-width: 1300px;
    margin: 0 auto;
    align-items: center;
    justify-content: center;
    padding: 10px 0;
    p {
      padding: 10px 0;
      letter-spacing: 1px;
      margin: 10px 0;
      font-size: 17px;
      margin-left: 15px;
    }

    .red {
      color: var(--primary-37);
    }
    .green {
      color: var(--green-500, #16a34a);
    }

    .rank-score-cut-btn {
      width: 100%;
    }
    .rank-score-cut-btn-container {
      width: 850px;
      height: auto;
      display: flex;
      align-items: center;
    }
    .ranks {
      width: 145px;
      height: 72px;
      display: flex;
      flex-direction: column;
      padding: 25px 30px;
      border: 1px solid black;
      margin: 10px;
      border-radius: 8px;
      span {
        text-align: center;
        letter-spacing: 1px;
        padding: 8px 0;
      }
    }
    .red-color-text {
      font-size: 25px;
      font-weight: 700;
      color: var(--primary-37);
    }
    .number-text {
      font-family: var(--roboto);
      font-size: 25px;
      font-weight: 900;
      letter-spacing: 1px;
    }
    .ranks-button {
      display: flex;
      flex-direction: column;
      align-content: center;
      justify-content: center;
      text-align: center;
      margin-left: 5px;
    }

    .btn {
      width: 145px;
      height: 45px;
      /* background-color: blue; */
    }
    .second-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border: 1px solid black;
      width: 171px;
      height: 60px;
      padding: 10px;
      margin: 10px;
      border-radius: 8px;
    }
    .second-box2 {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border: 1px solid black;
      width: 171px;
      height: 60px;
      padding: 10px;
      margin: 10px;
      border-radius: 8px;
    }
    .box-title {
      font-size: 19px;
      margin-bottom: 10px;
      font-weight: 600;
      letter-spacing: 1px;
    }
    .box-num {
      font-family: var(--roboto);
      font-size: 21px;
      letter-spacing: 1px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px;
      width: 171px;
    }
    th {
      border: 1px solid black;
      padding: 10px 39.3px;
      letter-spacing: 1px;
      font-size: 18px;
    }
    td {
      border: 1px solid black;
      padding: 10px;
      text-align: center;
      font-size: 18px;
      font-family: var(--roboto);
    }
  }

  @media screen and (max-width: 768px) {
    .result-container .rank-score-cut-btn-container {
      width: 681px;
      display: flex;
      flex-wrap: wrap;
      align-content: center;
      justify-content: center;
      align-items: center;
    }

    .topic-test-heading {
      margin-bottom: 0px;
    }

    .result-container .green {
      text-align: center;
    }
    .result-container .ranks {
      width: 69px;
      height: 38px;
      padding: 8px 14px;
    }
    .result-container .btn {
      width: 112px;
      height: 39px;
      font-size: 13px;
    }

    .red-color-text {
      font-size: 17px !important;
    }

    .number-text {
      font-size: 17px !important;
    }

    .result-container {
      max-width: 660px;
    }

    .result-container .ranks {
      width: 106px;
      height: 60px;
    }
    .result-container .second-box {
      width: 109px;
      height: 60px;
    }
    .result-container th {
      padding: 10px 30.3px;
    }
    .result-container p {
      font-size: 15px;
    }
    .result-container .box-title {
      font-size: 15px;
    }
    .result-container .box-num {
      font-size: 15px;
    }
    .second-box2 {
      width: 134px;
      height: 60px;
    }
    .result-container p {
      margin-top: 0px;
    }
  }

  @media screen and (max-width: 425px) {
    width: auto;
    .result-container {
      max-width: 351px;
    }

    .rank-score-cut-btn {
      flex-wrap: wrap;
    }
    .result-container .rank-score-cut-btn-container {
      width: 350px;
      align-items: center;
      justify-content: space-between;
    }
    .result-container .ranks {
      width: 106px;
      height: 60px;
    }
    .result-container .second-box2 {
      width: 110px;
      height: 60px;
    }
    .rank-score-cut-btn {
      margin: 30px 0;
    }
    .result-container p {
      font-size: 15px;
      line-height: 20px;
    }
  }
  @media screen and (max-width: 375px) {
    .result-container .rank-score-cut-btn-container {
      width: 320px;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: center;
      justify-content: space-between;
    }
    .result-container {
      max-width: 325px;
    }
    .result-container p {
      font-size: 15px;
      line-height: 20px;
    }
    .result-container .rank-score-cut-btn-container {
    }
  }
`,G2=()=>{var s;const n=Pn(),a=Vt(),i=((s=n.state)==null?void 0:s.resultId)||null;return Qe.useEffect(()=>{const c=d=>{a("/dashboard",{replace:!0})};return window.addEventListener("popstate",c),()=>window.removeEventListener("popstate",c)},[a]),o.jsx(K2,{children:o.jsx(Zb,{resultId:i})})},X2=Be.section`
  position: relative;
  overflow-x: hidden;
  overflow-y: hidden;
  /* Stage 1 */
  .title-with-timer {
    width: 100;
    background-color: #205781;
    padding: 15px;
  }
  .title-container {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .title-container h2 {
    color: #fff;
    letter-spacing: 1px;
    font-weight: 500;
    text-transform: capitalize;
  }
  .full-test-timer {
    background-color: #fff;
    width: 190px;
    height: 15px;
    border-radius: 5px;
    padding: 10px;
    letter-spacing: 1px;
  }
  .full-test-timer span:nth-child(1) {
    margin: 5px;
  }
  .full-test-timer span:nth-child(3) {
    margin: 5px;
  }

  /* Stage 2 */
  .question-numbers {
    width: 100%;
    background-color: #dbdbdb;
  }
  .question-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    letter-spacing: 1px;
    padding: 10px;
  }

  .q-number {
    font-size: 18px;
    font-weight: 600;
  }
  .q-number span:nth-child(1) {
    font-weight: 700;
    font-size: 18px;
    margin-right: 5px;
  }

  .q-timer-marks {
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: space-around;
  }

  .q-timer {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 20px;
    width: 163px;
    height: 30px;
  }
  .q-timer {
    background-color: #fff;
    border-radius: 5px;
    letter-spacing: 1px;
  }

  .q-timer span:nth-child(1) {
    margin-right: 5px;
  }
  .q-timer span:nth-child(3) {
    margin-left: 5px;
  }

  .q-marks span:nth-child(1) {
    font-size: 18px;
    font-weight: 700;
    margin-right: 5px;
  }
  .q-marks span:nth-child(3) {
    margin: 0 5px;
  }

  .q-marks span:nth-child(2) {
    color: green;
    font-weight: 600;
  }
  .q-marks span:nth-child(4) {
    color: red;
    font-weight: 600;
  }

  /* Stage 3 */
  .question-and-answer {
    width: 100%;
  }
  .que-ans-container {
    width: 100%;
    height: 73.1vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    max-width: 1780px;
    align-items: baseline;
    margin: 0 auto;
    justify-content: space-evenly;
    padding: 15px;
  }
  .question-section {
    padding: 29px;
    h2 {
      font-size: 18px;
      margin-bottom: 20px;
      letter-spacing: 1px;
      line-height: 20px;
    }
    overflow-y: auto;
    overflow-x: hidden;
    scroll-behavior: smooth;
    height: 68vh;
    scrollbar-width: thin;
    scrollbar-color: #4f959d transparent;
  }
  .question-section::-webkit-scrollbar {
    width: 6px;
  }
  .question-section::-webkit-scrollbar-track {
    background: transparent;
  }
  .question-section::-webkit-scrollbar-thumb {
    background: #4f959d;
    border-radius: 3px;
  }
  .answer-section {
    padding: 15px;
    h2 {
      font-size: 18px;
      margin-bottom: 20px;
      letter-spacing: 1px;
      line-height: 20px;
    }
  }
  .question-section p {
    letter-spacing: 1px;
    margin: 5px;
    padding: 10px;
    line-height: 23px;
  }

  .question-section img {
    width: 100%;
    max-width: 761px;
    height: auto;
    margin: 15px 0;
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .answer-section-with-form {
    display: flex;
    flex-direction: column;
    margin: 15px;
  }

  .chick-box-list {
    display: flex;
  }

  .labels-section {
    display: flex;
    flex-direction: column;
    label {
      padding: 10px;
    }
  }
  .input-section {
    display: flex;
    flex-direction: column;
    input {
      margin: 8.1px;
    }
  }
  .answers-list {
    display: flex;
    flex-direction: column;
    span {
      padding: 10px;
    }
  }

  /* Stage 4 */
  .next-prev-buttons-section {
    width: 100%;
    background-color: #205781;
    padding: 15px 0;
  }
  .next-prev-buttons-container {
    max-width: 1200px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    margin: 0 auto;
    gap: 15px;
  }
  .button {
    background-color: #fff;
    color: #205781;
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    min-height: 48px;
    flex: 1;
    max-width: 200px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-transform: capitalize;
  }
  .button:hover:not(:disabled) {
    background-color: #f0f8ff;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  .button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* Stage 5 */
  .menu-section {
    width: 20%;
    height: 100vh;
    background-color: #98d2c0;
    position: absolute;
    top: 0;
    right: 0;
    z-index: 999;
  }
  .menu-moment-btn {
    position: absolute;
    top: 25%;
    left: -6%;
    width: 30px;
    height: 58px;
    font-size: 20px;
    color: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #98d2c0;
    border: none;
    border-radius: 5px 0 0 5px;
  }
  .menu-section-close {
    width: 20%;
    height: 100vh;
    background-color: #98d2c0;
    position: absolute;
    top: 0;
    right: -385px;
    z-index: 999;
  }
  .user-img {
    width: 28px;
    height: 28px;
    background-color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    svg {
      font-size: 24px;
    }
  }
  .user-name-section {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    background-color: #4f959d;
  }
  .user-name {
    font-size: 16px;
    color: #fff;
    font-weight: 500;
    letter-spacing: 1px;
  }
  .button-types {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    padding: 15px 0;
    justify-items: center;
    text-transform: capitalize;
    background-color: #fff;
  }
  .button-answered1,
  .button-answered2,
  .button-answered3,
  .button-answered4 {
    padding: 5px;
    font-size: 15px;
  }

  .btn-style {
    padding: 8px 13px;
    margin-right: 5px;
    margin-bottom: 10px;
    font-size: 15px;
    font-weight: 700;
    border: none;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
  }

  .button-answered1 .btn-style {
    border-radius: 20px 20px 0 0;
    background-color: green;
    color: #fff;
  }

  .button-answered2 .btn-style {
    border-radius: 0 0 20px 20px;
    background-color: var(--primary-37);
    color: #fff;
  }

  .button-answered3 .btn-style {
    border-radius: 5px;
    background-color: #fff;
    border: 1px solid #7a7d7b;
    color: #000;
  }

  .button-answered4 .btn-style {
    border-radius: 20px;
    background-color: #69247c;
    color: #fff;
  }
  /* Button Types Section */
  .button-type-section {
    width: 100%;
    background-color: #fff;
  }
  .button-type-context {
    max-width: 100vw;
    margin: 0 30px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr;
    text-align: center;
  }

  .btns {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    margin: 10px;
  }

  .btns span {
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .color-btn-type-one {
    width: 35px;
    height: 35px;
    text-align: center;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    background-color: #5d8736;
    border-radius: 25px 25px 0px 0px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;

    border: none;
  }
  .color-btn-type-two {
    width: 35px !important;
    height: 35px !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    color: #fff !important;
    background-color: var(--primary-37) !important;
    border-radius: 0px 0px 25px 25px !important;
    text-align: center !important;
    margin: 10px !important;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset !important;
    border: none !important;
  }
  .color-btn-type-three {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    color: #000;
    background-color: #ffffff;
    border-radius: 5px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;

    border: none;
  }

  .color-btn-type-four {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    padding: 0 3px;
    color: #fff;
    background-color: #69247c;
    border-radius: 25px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
    border: none;
  }

  .buttons-section {
    width: 100%;
    margin: 0 auto;
    height: 72.1vh;
  }
  .buttons-container {
    width: 17vw;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    align-items: start;
    justify-content: center;
    margin: 5px auto;
    overflow-y: scroll;
    padding: 28px;
    scroll-behavior: smooth;
    -ms-overflow-style: none; /* IE and Edge */
    scrollbar-width: none;
  }

  .submit-container {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  .submit-button {
    transition: 0.2s ease-in-out;
  }

  .submit-button:hover {
    transform: scale(1.05);
    background-color: green;
    color: #fff;
  }

  .btn-submit-type {
    padding: 10px 20px;
    font-size: 18px;
    text-transform: capitalize;
    border: none;
    border-radius: 5px;
    color: #205781;
    background-color: #fff;
    letter-spacing: 1px;
    font-weight: 600;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
      rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
    transition: all 0.3s ease-in-out;
  }

  /* Exam BUttons Section */
  .exam-btn {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    border-radius: 5px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
    border: none;
    cursor: pointer;
  }

  .answered {
    color: #fff;
    background-color: #5d8736;
    border-radius: 25px 25px 0px 0px;
  }

  .answered:hover {
    background-color: #416421;
  }

  .not-answered {
    color: #fff;
    background-color: #df6d2d;
    border-radius: 0px 0px 25px 25px;
  }
  .not-answered:hover {
    background-color: #aa501c;
  }

  .not-visited {
    color: #000;
    background-color: #fff;
    border-radius: 5px;
  }

  .not-visited:hover {
    background-color: #cbccc6;
  }

  .marks-as-review {
    color: #fff;
    background-color: #69247c;
    border-radius: 25px;
  }

  .marks-as-review:hover {
    background-color: #541864;
  }

  /* Confirmation modal styles */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(17, 24, 39, 0.45);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    z-index: 2000;
  }

  .modal {
    width: min(560px, 95vw);
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
    animation: modalIn 200ms ease;
    overflow: hidden;
  }

  .modal-header {
    background: linear-gradient(135deg, #205781, #4f959d);
    color: #fff;
    padding: 16px 20px;
  }

  .modal-header h3 {
    margin: 0;
    font-weight: 600;
    letter-spacing: 0.5px;
  }

  .modal-body {
    padding: 20px;
  }

  .modal-topic {
    font-weight: 600;
    margin-bottom: 12px;
    color: #205781;
    letter-spacing: 0.3px;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 16px;
  }

  .stat-card {
    background: #f8fafc;
    border: 1px solid #e6eef5;
    border-radius: 10px;
    padding: 12px;
    text-align: center;
  }

  .stat-card .stat-label {
    font-size: 12px;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
  }

  .stat-card .stat-value {
    font-size: 22px;
    font-weight: 700;
    color: #1f2937;
  }

  .stat-card.success {
    background: #eef9f0;
    border-color: #cdeed3;
  }
  .stat-card.success .stat-value {
    color: #2f7d32;
  }

  .stat-card.warning {
    background: #fff6ed;
    border-color: #ffd8b3;
  }
  .stat-card.warning .stat-value {
    color: #b45309;
  }

  .confirm-text {
    font-size: 15px;
    color: #374151;
    margin-top: 6px;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 14px 20px 20px;
    border-top: 1px solid #eef2f7;
  }

  .btn {
    border: none;
    border-radius: 8px;
    padding: 10px 14px;
    font-weight: 600;
    letter-spacing: 0.3px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-primary {
    background: #205781;
    color: #fff;
  }
  .btn-primary:hover {
    background: #17415f;
    transform: translateY(-1px);
  }

  .btn-secondary {
    background: #e5e7eb;
    color: #111827;
  }
  .btn-secondary:hover {
    background: #d1d5db;
    transform: translateY(-1px);
  }

  @keyframes modalIn {
    from {
      transform: translateY(8px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* Responsive Modal Styles */
  @media screen and (max-width: 768px) {
    .modal {
      width: min(500px, 90vw);
      margin: 20px;
    }

    .modal-header {
      padding: 14px 18px;
    }

    .modal-header h3 {
      font-size: 16px;
    }

    .modal-body {
      padding: 18px;
    }

    .modal-topic {
      font-size: 14px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .stat-card {
      padding: 10px;
    }

    .stat-card .stat-value {
      font-size: 20px;
    }

    .modal-actions {
      padding: 12px 18px 18px;
      gap: 8px;
    }

    .btn {
      padding: 8px 12px;
      font-size: 14px;
    }
  }

  @media screen and (max-width: 425px) {
    .modal {
      width: min(380px, 95vw);
      margin: 15px;
    }

    .modal-header {
      padding: 12px 15px;
    }

    .modal-header h3 {
      font-size: 14px;
    }

    .modal-body {
      padding: 15px;
    }

    .modal-topic {
      font-size: 13px;
      margin-bottom: 10px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 8px;
    }

    .stat-card {
      padding: 8px;
    }

    .stat-card .stat-label {
      font-size: 10px;
    }

    .stat-card .stat-value {
      font-size: 18px;
    }

    .confirm-text {
      font-size: 13px;
    }

    .modal-actions {
      padding: 10px 15px 15px;
      gap: 6px;
      flex-direction: column;
    }

    .btn {
      padding: 10px 16px;
      font-size: 13px;
      width: 100%;
    }
  }

  @media screen and (max-width: 375px) {
    .modal {
      width: min(340px, 98vw);
      margin: 10px;
    }

    .modal-header {
      padding: 10px 12px;
    }

    .modal-header h3 {
      font-size: 13px;
    }

    .modal-body {
      padding: 12px;
    }

    .modal-topic {
      font-size: 12px;
      margin-bottom: 8px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 6px;
      margin-bottom: 12px;
    }

    .stat-card {
      padding: 6px;
    }

    .stat-card .stat-label {
      font-size: 9px;
    }

    .stat-card .stat-value {
      font-size: 16px;
    }

    .confirm-text {
      font-size: 12px;
    }

    .modal-actions {
      padding: 8px 12px 12px;
      gap: 5px;
      flex-direction: column;
    }

    .btn {
      padding: 8px 14px;
      font-size: 12px;
      width: 100%;
    }
  }

  @media screen and (max-width: 768px) {
    .menu-section {
      width: 50%;
      height: 100vh;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      position: absolute;
      top: 0;
      right: 0;
      z-index: 999;
      box-shadow: -5px 0 15px rgba(0, 0, 0, 0.2);
    }

    .menu-section-close {
      width: 50%;
      height: 100vh;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      position: absolute;
      top: 0;
      right: -50%;
      z-index: 999;
      box-shadow: -5px 0 15px rgba(0, 0, 0, 0.2);
    }

    .menu-moment-btn {
      position: absolute;
      top: 50%;
      left: -12%;
      width: 45px;
      height: 80px;
      font-size: 18px;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #205781, #4f959d);
      border: none;
      border-radius: 8px 0 0 8px;
      box-shadow: -3px 0 10px rgba(0, 0, 0, 0.3);
      transform: translateY(-50%);
    }

    .user-name-section {
      background: linear-gradient(135deg, #205781, #4f959d);
      padding: 15px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .user-name {
      font-size: 16px;
      font-weight: 600;
    }

    .button-types {
      background: rgba(255, 255, 255, 0.95);
      padding: 20px 15px;
      margin: 10px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      backdrop-filter: blur(10px);
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 8px;
      font-size: 14px;
      font-weight: 500;
    }

    .buttons-section {
      height: 60vh;
      margin: 10px;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .buttons-container {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      padding: 15px;
      overflow-y: auto;
      scroll-behavior: smooth;
      scrollbar-width: thin;
      scrollbar-color: #4f959d transparent;
    }

    .buttons-container::-webkit-scrollbar {
      width: 6px;
    }

    .buttons-container::-webkit-scrollbar-track {
      background: transparent;
    }

    .buttons-container::-webkit-scrollbar-thumb {
      background: #4f959d;
      border-radius: 3px;
    }

    .submit-container {
      background: linear-gradient(135deg, #205781, #4f959d);
      margin: 10px;
      border-radius: 0 0 12px 12px;
      box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
    }

    .next-prev-buttons-container {
      max-width: 720px;
      padding: 0 15px;
      gap: 10px;
    }

    .button {
      padding: 10px 15px;
      font-size: 14px;
      min-height: 44px;
      max-width: 150px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 30px;
      max-width: 720px;
      overflow-y: auto;
      max-height: calc(-228px + 100vh);
    }

    .question-section {
      height: auto;
    }

    .title-container {
      max-width: 750px;
    }
    .title-container h2 {
      font-size: 20px;
    }

    .q-marks span:nth-child(1) {
      font-size: 14px;
    }
    .q-number {
      font-size: 15px;
    }
    .q-timer {
      width: 141px;
      height: 29px;
      font-size: 13px;
    }
    .question-section img {
      width: 100%;
      max-width: 640px;
      height: auto;
    }

    .stats-grid {
      grid-template-columns: 1fr;
    }
  }
  @media screen and (max-width: 425px) {
    .menu-section {
      width: 75%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      box-shadow: -3px 0 12px rgba(0, 0, 0, 0.25);
    }

    .menu-section-close {
      width: 75%;
      right: -75%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .menu-moment-btn {
      left: -8%;
      width: 35px;
      height: 70px;
      font-size: 16px;
      border-radius: 6px 0 0 6px;
    }

    .user-name-section {
      padding: 12px;
    }

    .user-name {
      font-size: 14px;
    }

    .user-img {
      width: 24px;
      height: 24px;
      margin-right: 10px;
    }

    .button-types {
      margin: 8px;
      padding: 15px 10px;
      border-radius: 10px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 6px;
      font-size: 12px;
    }

    .btn-style {
      padding: 6px 10px;
      font-size: 13px;
    }

    .buttons-section {
      height: 55vh;
      margin: 8px;
      border-radius: 10px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      padding: 12px;
    }

    .submit-container {
      margin: 8px;
      border-radius: 0 0 10px 10px;
      height: 60px;
    }

    .btn-submit-type {
      padding: 8px 16px;
      font-size: 16px;
    }

    .next-prev-buttons-container {
      max-width: 395px;
      padding: 0 10px;
      gap: 8px;
    }

    .button {
      padding: 8px 12px;
      font-size: 13px;
      min-height: 40px;
      max-width: 120px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 30px;
      max-width: 395px;
      overflow-y: auto;
      max-height: calc(-266px + 100vh);
    }

    .question-section {
      height: auto;
    }

    .title-container {
      max-width: 420px;
    }
    .title-container h2 {
      font-size: 15px;
    }
    .full-test-timer {
      background-color: #fff;
      display: flex;
      flex-direction: column;
      width: 73px;
      height: 35px;
      border-radius: 5px;
      padding: 10px;
      letter-spacing: 1px;
      text-align: center;
      font-size: 13px;
    }
    .full-test-timer span:nth-child(2) {
      display: none;
    }
    .full-test-timer span:nth-child(1) {
      margin: 5px 0;
    }
    .full-test-timer span:nth-child(3) {
      margin: 0px;
    }
    .q-timer-marks {
      justify-content: space-evenly;
    }
    .q-marks {
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 12px;
    }
    .q-marks span:nth-child(3) {
      display: none;
    }
    .q-timer-marks {
      justify-content: space-evenly;
    }
    .q-number span:nth-child(1) {
      margin: 0;
    }
    .q-marks:nth-child(1) {
      font-size: 5px;
    }
    .question-section img {
      width: 100%;
      max-width: 335px;
      height: auto;
      margin: 0;
    }
  }
  @media screen and (max-width: 375px) {
    .menu-section {
      width: 85%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .menu-section-close {
      width: 85%;
      right: -85%;
    }

    .menu-moment-btn {
      left: -6%;
      width: 30px;
      height: 60px;
      font-size: 14px;
      border-radius: 5px 0 0 5px;
    }

    .user-name-section {
      padding: 10px;
    }

    .user-name {
      font-size: 13px;
    }

    .user-img {
      width: 22px;
      height: 22px;
      margin-right: 8px;
    }

    .button-types {
      margin: 6px;
      padding: 12px 8px;
      border-radius: 8px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 4px;
      font-size: 11px;
    }

    .btn-style {
      padding: 5px 8px;
      font-size: 12px;
    }

    .buttons-section {
      height: 50vh;
      margin: 6px;
      border-radius: 8px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 5px;
      padding: 10px;
    }

    .exam-btn {
      width: 30px;
      height: 30px;
      font-size: 13px;
      margin: 5px;
    }

    .submit-container {
      margin: 6px;
      border-radius: 0 0 8px 8px;
      height: 55px;
    }

    .btn-submit-type {
      padding: 7px 14px;
      font-size: 15px;
    }

    .next-prev-buttons-container {
      max-width: 340px;
      padding: 0 8px;
      gap: 6px;
    }

    .button {
      padding: 7px 10px;
      font-size: 12px;
      min-height: 38px;
      max-width: 100px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 20px;
      max-width: 340px;
      overflow-y: auto;
      max-height: calc(-266px + 100vh);
    }

    .question-section {
      height: auto;
    }

    .title-container {
      max-width: 350px;
    }
    .title-container h2 {
      font-size: 15px;
    }
    .full-test-timer {
      background-color: #fff;
      display: flex;
      flex-direction: column;
      width: 73px;
      height: 35px;
      border-radius: 5px;
      padding: 10px;
      letter-spacing: 1px;
      text-align: center;
      font-size: 13px;
    }
    .full-test-timer span:nth-child(2) {
      display: none;
    }
    .full-test-timer span:nth-child(1) {
      margin: 5px 0;
    }
    .full-test-timer span:nth-child(3) {
      margin: 0px;
    }
    .question-section img {
      width: 100%;
      max-width: 300px;
      height: auto;
      margin: 0;
      padding: 0;
    }
  }
  @media screen and (max-width: 320px) {
    .menu-section {
      width: 90%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .menu-section-close {
      width: 90%;
      right: -90%;
    }

    .menu-moment-btn {
      left: -5%;
      width: 28px;
      height: 55px;
      font-size: 12px;
      border-radius: 4px 0 0 4px;
    }

    .user-name-section {
      padding: 8px;
    }

    .user-name {
      font-size: 12px;
    }

    .user-img {
      width: 20px;
      height: 20px;
      margin-right: 6px;
    }

    .button-types {
      margin: 5px;
      padding: 10px 6px;
      border-radius: 6px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 3px;
      font-size: 10px;
    }

    .btn-style {
      padding: 4px 6px;
      font-size: 11px;
    }

    .buttons-section {
      height: 45vh;
      margin: 5px;
      border-radius: 6px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      padding: 8px;
    }

    .exam-btn {
      width: 28px;
      height: 28px;
      font-size: 12px;
      margin: 4px;
    }

    .submit-container {
      margin: 5px;
      border-radius: 0 0 6px 6px;
      height: 50px;
    }

    .btn-submit-type {
      padding: 6px 12px;
      font-size: 14px;
    }

    .next-prev-buttons-container {
      max-width: 290px;
      padding: 0 6px;
      gap: 5px;
    }

    .button {
      padding: 6px 8px;
      font-size: 11px;
      min-height: 36px;
      max-width: 90px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 20px;
      max-width: 290px;
      overflow-y: auto;
      max-height: calc(100vh - 150px);
    }

    .question-section {
      height: auto;
      max-height: 40vh;
      overflow-y: auto;
    }

    .title-container {
      max-width: 300px;
    }
    .title-container h2 {
      font-size: 12px;
    }
    .full-test-timer {
      background-color: #fff;
      display: flex;
      flex-direction: column;
      width: 68px;
      height: 34px;
      border-radius: 5px;
      padding: 10px;
      letter-spacing: 1px;
      text-align: center;
      font-size: 12px;
    }
    .q-number {
      font-size: 15px;
    }
    .q-number span:nth-child(1) {
      font-size: 15px;
    }
    .q-timer {
      margin: 0 15px;
      font-size: 12px;
      width: 145px;
    }
    .full-test-timer span:nth-child(2) {
      display: none;
    }
    .full-test-timer span:nth-child(1) {
      margin: 5px 0;
    }
    .full-test-timer span:nth-child(3) {
      margin: 0px;
    }
    .question-section img {
      width: 100%;
      max-width: 280px;
      height: auto;
      margin: 0;
      padding: 0;
    }
  }
`;function Dh(n){return vt({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M217.9 256L345 129c9.4-9.4 9.4-24.6 0-33.9-9.4-9.4-24.6-9.3-34 0L167 239c-9.1 9.1-9.3 23.7-.7 33.1L310.9 417c4.7 4.7 10.9 7 17 7s12.3-2.3 17-7c9.4-9.4 9.4-24.6 0-33.9L217.9 256z"},child:[]}]})(n)}function Fh(n){return vt({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M294.1 256L167 129c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.3 34 0L345 239c9.1 9.1 9.3 23.7.7 33.1L201.1 417c-4.7 4.7-10.9 7-17 7s-12.3-2.3-17-7c-9.4-9.4-9.4-24.6 0-33.9l127-127.1z"},child:[]}]})(n)}const qc=480,us=async({params:n})=>{var h;let a;const i=n.topic.toLowerCase();if((typeof window<"u"?window.location.pathname:"").includes("sectional-exam")){const m=["fundamentals of computer","computer languages & software","ms office & its application","internet & network","computer shortcut keys","computer awareness"],g=["grammar","vocabulary","reading comprehension","sentence correction","english language","comprehension","word swap & rearrangement","sentence rearrangement","match the column","sentence fillers with words","spotting sentence based errors","spotting spelling error detection","synonyms & antonyms","english test"],x=["miscellaneous topics","seating arrangements","puzzles"],y=i.toLowerCase();m.some(w=>y.includes(w.toLowerCase())||w.toLowerCase().includes(y))||y.includes("computer")||y.includes("languages")||y.includes("software")?a="/sectional-test/sectional-computer/all":g.some(w=>y.includes(w.toLowerCase())||w.toLowerCase().includes(y))?a="/sectional-test/sectional-english/all":x.some(w=>y.includes(w.toLowerCase())||w.toLowerCase().includes(y))?a="/sectional-test/sectional-reasoning/all":a="/sectional-test/sectional-aptitude/all"}else{const m=["fundamentals of computer","computer languages & software","ms office & its application","internet & network","computer shortcut keys","computer awareness"],g=["grammar","vocabulary","reading comprehension","sentence correction","english language","comprehension","word swap & rearrangement","sentence rearrangement","match the column","sentence fillers with words","spotting sentence based errors","spotting spelling error detection","synonyms & antonyms","english test"],x=["miscellaneous topics","seating arrangements","puzzles"],y=i.toLowerCase();m.some(w=>y.includes(w.toLowerCase())||w.toLowerCase().includes(y))?a="/topic-test/computer/all":g.some(w=>y.includes(w.toLowerCase())||w.toLowerCase().includes(y))?a="/topic-test/english/all":x.some(w=>y.includes(w.toLowerCase())||w.toLowerCase().includes(y))?a="/topic-test/reasoning/all":a="/topic-test/aptitude/all"}const[d,p]=await Promise.all([He.get(a),He.get("/student/current-user").catch(()=>({data:{userName:"Student"}}))]);return{category:d.data,userName:((h=p.data)==null?void 0:h.userName)||"Student"}},nm=()=>{var V;const{category:n,userName:a}=mn(),i=Pn(),{topic:s}=ha();let c=(V=i.state)==null?void 0:V.mode;c||(window.location.pathname.includes("sectional-exam")?c="sectional-Easy":c="Easy");const d=Vt(),p=async()=>{var O,H;try{const N={topic:s,mode:c,answers:m.map((X,he)=>{var de,Ee;return{questionId:(X==null?void 0:X._id)||null,selectedLabel:((de=_[he])==null?void 0:de.label)??null,selectedText:((Ee=_[he])==null?void 0:Ee.text)??null,timeSpentSeconds:F[he]||0}}),duration:qc-j,totalTimeSeconds:qc,timeLeftSeconds:j,fullTimerFormatted:U(j),perQuestionTimers:F.map(X=>U(X||0))},{data:ie}=await He.post("/student/submit-exam",N);Ce.success("Answers submitted"),d(`/dashboard/result-page/${s}`,{state:{resultId:ie==null?void 0:ie.resultId}})}catch(N){const ie=((H=(O=N==null?void 0:N.response)==null?void 0:O.data)==null?void 0:H.msg)||"Failed to submit answers";Ce.error(ie)}};T.useEffect(()=>{const O=H=>{d("/dashboard",{replace:!0})};return window.addEventListener("popstate",O),()=>window.removeEventListener("popstate",O)},[d]),T.useEffect(()=>{(s.toLowerCase().includes("computer")||s.toLowerCase().includes("languages")||s.toLowerCase().includes("software")||s.toLowerCase().includes("fundamentals"))&&!sessionStorage.getItem(`reloaded-${s}`)&&(sessionStorage.setItem(`reloaded-${s}`,"true"),window.location.reload())},[s]);const h=Array.isArray(n==null?void 0:n.questions)?n.questions:[],m=c?h.filter(O=>{var he,de,Ee;window.location.pathname.includes("sectional-exam");const N=((he=O.topic)==null?void 0:he.toLowerCase().includes(s.toLowerCase()))||s.toLowerCase().includes((de=O.topic)==null?void 0:de.toLowerCase()),ie=c.replace("sectional-",""),X=((Ee=O.mode)==null?void 0:Ee.toLowerCase())===ie.toLowerCase();return N&&X}):[],[g,x]=T.useState(!0),[y,w]=T.useState(0),[_,b]=T.useState({}),[j,k]=T.useState(qc),[S,I]=T.useState([]),[F,Q]=T.useState([]),M=T.useRef(!1),[R,J]=T.useState(!1),[Z,re]=T.useState(!1),[se,ue]=T.useState(!1),pe=`examProgress:${s}:${c}`,ce=m[y],Te=(O,H)=>{b(N=>{if(O)return{...N,[y]:H};{const ie={...N};return delete ie[y],ie}}),I(N=>{const ie=[...N];return ie[y]=O?"answered":"color-btn-type-two",ie})},ze=()=>{I(O=>{const H=[...O];return H[y]="marks-as-review",H})},we=O=>{_[y]||I(H=>{const N=[...H];return N[y]="color-btn-type-two",N}),w(O)},je=()=>{_[y]||I(O=>{const H=[...O];return H[y]="color-btn-type-two",H}),y<m.length-1&&w(O=>O+1)};T.useEffect(()=>{if(!se)return;const O=setInterval(()=>{k(H=>H>0?H-1:0)},1e3);return()=>clearInterval(O)},[se]),T.useEffect(()=>{if(Z||!se)return;const O=setInterval(()=>{Q(H=>{const N=[...H];return N[y]=(N[y]||0)+1,N})},1e3);return()=>clearInterval(O)},[y,Z,se]),T.useEffect(()=>{j===0&&!M.current&&(M.current=!0,re(!0),J(!0))},[j]),T.useEffect(()=>{try{const O=localStorage.getItem(pe);if(!O){I(Array(m.length).fill("color-btn-type-three")),Q(Array(m.length).fill(0)),ue(!0);return}const H=JSON.parse(O);H&&H.topic===s&&H.mode===c?(Array.isArray(H.questionStatus)&&H.questionStatus.length===m.length?I(H.questionStatus):I(Array(m.length).fill("color-btn-type-three")),Array.isArray(H.questionTimes)&&H.questionTimes.length===m.length?Q(H.questionTimes):Q(Array(m.length).fill(0)),typeof H.currentQuestionIndex=="number"&&w(Math.min(Math.max(H.currentQuestionIndex,0),Math.max(m.length-1,0))),typeof H.timeLeft=="number"&&k(Math.max(H.timeLeft,0)),H.answers&&typeof H.answers=="object"&&b(H.answers)):(I(Array(m.length).fill("color-btn-type-three")),Q(Array(m.length).fill(0))),ue(!0)}catch{I(Array(m.length).fill("color-btn-type-three")),Q(Array(m.length).fill(0)),ue(!0)}},[pe,m.length,s,c]),T.useEffect(()=>{if(!se)return;const O={topic:s,mode:c,currentQuestionIndex:y,timeLeft:j,answers:_,questionStatus:S,questionTimes:F};try{localStorage.setItem(pe,JSON.stringify(O))}catch{}},[pe,s,c,y,j,_,S,F,se]);const $=O=>{const H=String(Math.floor(O/3600)).padStart(2,"0"),N=String(Math.floor(O%3600/60)).padStart(2,"0"),ie=String(O%60).padStart(2,"0");return`${H}:${N}:${ie}`},U=O=>{const H=String(Math.floor((O||0)/60)).padStart(2,"0"),N=String((O||0)%60).padStart(2,"0");return`${H}:${N}`},A=m.length,C=Object.keys(_).length,z=Math.max(A-C,0);return o.jsxs(X2,{children:[o.jsx("div",{className:"title-with-timer",children:o.jsxs("div",{className:"title-container",children:[o.jsxs("h2",{children:[ce==null?void 0:ce.topic," topic test"]}),o.jsxs("div",{className:"full-test-timer",children:[o.jsx("span",{children:"Timer Left"}),o.jsx("span",{children:"|"}),o.jsx("span",{children:$(j)})]})]})}),o.jsx("div",{className:"question-numbers",children:o.jsxs("div",{className:"question-container",children:[o.jsxs("div",{className:"q-number",children:[o.jsx("span",{children:"Q: "}),o.jsxs("span",{children:[y+1," | ",m.length]})]}),o.jsxs("div",{className:"q-timer-marks",children:[o.jsxs("div",{className:"q-timer",children:[o.jsx("span",{children:"Qn. Time"}),o.jsx("span",{children:"|"}),o.jsx("span",{children:(()=>{const O=F[y]||0,H=String(Math.floor(O/60)).padStart(2,"0"),N=String(O%60).padStart(2,"0");return`${H}:${N}`})()})]}),o.jsxs("div",{className:"q-marks",children:[o.jsx("span",{children:"marks"}),o.jsx("span",{children:"+1.00"}),o.jsx("span",{children:"|"}),o.jsx("span",{children:"-0.25"})]})]})]})}),o.jsx("div",{className:"question-and-answer",children:o.jsxs("div",{className:"que-ans-container",children:[o.jsxs("div",{className:"question-section",children:[o.jsx("h2",{children:"Read the question carefully and select the answer"}),o.jsx("p",{children:ce?o.jsxs(o.Fragment,{children:[ce.questionText_1&&o.jsx("span",{children:ce.questionText_1}),ce.questionText_2&&o.jsx("br",{}),ce.questionText_2&&o.jsx("span",{children:ce.questionText_2}),ce.questionText_3&&o.jsx("br",{}),ce.questionText_3&&o.jsx("span",{children:ce.questionText_3})]}):"Loading..."}),(ce==null?void 0:ce.question_image)&&ce.question_image.length>0&&ce.question_image.map((O,H)=>O&&o.jsx("img",{src:O,alt:`Question ${H+1}`,style:{maxWidth:"100%",height:"auto",marginTop:"10px"}},H))]}),o.jsxs("div",{className:"answer-section",children:[o.jsx("h2",{children:"Select answer carefully the timer is given above"}),ce&&ce.options?ce.options.map((O,H)=>{var N;return o.jsx(Jb,{name:"answer",labelText:`${O.label})`,optionText:O.text,checked:((N=_[y])==null?void 0:N.label)===O.label,onChange:ie=>Te(ie,O)},O._id||H)}):o.jsx("p",{children:"Loading options..."})]})]})}),o.jsx("div",{className:"next-prev-buttons-section",children:o.jsxs("div",{className:"next-prev-buttons-container",children:[o.jsx("button",{type:"submit",className:"button btn-blue",onClick:()=>w(O=>O>0?O-1:O),disabled:y===0,children:"prev"}),o.jsx("button",{type:"submit",className:"button btn-blue",onClick:ze,children:"Mark for review"}),o.jsx("button",{type:"submit",className:"button btn-blue",onClick:je,disabled:y===m.length-1,children:"Next"})]})}),o.jsxs("div",{className:g?"menu-section":"menu-section-close",children:[o.jsx("button",{type:"button",onClick:()=>x(!g),className:"menu-moment-btn",children:g?o.jsx(Dh,{}):o.jsx(Fh,{})}),o.jsxs("div",{className:"menu-section-container",children:[o.jsxs("div",{className:"user-name-section",children:[o.jsx("div",{className:"user-img",children:o.jsxs("svg",{stroke:"currentColor",fill:"currentColor",strokeWidth:"0",version:"1",viewBox:"0 0 48 48",enableBackground:"new 0 0 48 48",height:"1em",width:"1em",xmlns:"http://www.w3.org/2000/svg",children:[o.jsx("polygon",{fill:"#FF9800",points:"24,37 19,31 19,25 29,25 29,31"}),o.jsxs("g",{fill:"#FFA726",children:[o.jsx("circle",{cx:"33",cy:"19",r:"2"}),o.jsx("circle",{cx:"15",cy:"19",r:"2"})]}),o.jsx("path",{fill:"#FFB74D",d:"M33,13c0-7.6-18-5-18,0c0,1.1,0,5.9,0,7c0,5,4,9,9,9s9-4,9-9C33,18.9,33,14.1,33,13z"}),o.jsx("path",{fill:"#424242",d:"M24,4c-6.1,0-10,4.9-10,11c0,0.8,0,2.3,0,2.3l2,1.7v-5l12-4l4,4v5l2-1.7c0,0,0-1.5,0-2.3c0-4-1-8-6-9l-1-2 H24z"}),o.jsxs("g",{fill:"#784719",children:[o.jsx("circle",{cx:"28",cy:"19",r:"1"}),o.jsx("circle",{cx:"20",cy:"19",r:"1"})]}),o.jsx("polygon",{fill:"#fff",points:"24,43 19,31 24,32 29,31"}),o.jsx("polygon",{fill:"#D32F2F",points:"23,35 22.3,39.5 24,43.5 25.7,39.5 25,35 26,34 24,32 22,34"}),o.jsx("path",{fill:"#546E7A",d:"M29,31L29,31l-5,12l-5-12c0,0-11,2-11,13h32C40,33,29,31,29,31z"})]})}),o.jsx("div",{className:"user-name",children:a})]}),o.jsxs("div",{className:"button-types",children:[o.jsxs("div",{className:"button-answered1",children:[o.jsx("button",{className:"btn-style",children:S.filter(O=>O==="answered").length})," ",o.jsx("span",{children:"answered"})]}),o.jsxs("div",{className:"button-answered2",children:[o.jsx("button",{className:"btn-style",children:S.filter(O=>O==="color-btn-type-two").length})," ",o.jsx("span",{children:"not answered"})]}),o.jsxs("div",{className:"button-answered3",children:[o.jsx("button",{className:"btn-style",children:S.filter(O=>O==="color-btn-type-three").length})," ",o.jsx("span",{children:"not visited"})]}),o.jsxs("div",{className:"button-answered4",children:[o.jsx("button",{className:"btn-style",children:S.filter(O=>O==="marks-as-review").length}),o.jsx("span",{children:"mark as review"})]})]}),o.jsx("div",{className:"buttons-section",children:o.jsx("div",{className:"buttons-container",children:m.map((O,H)=>o.jsx(Oh,{numbers:H+1,onClick:()=>we(H),className:S[H]||"color-btn-type-three",active:y===H},H))})}),o.jsx("div",{className:"submit-container",children:o.jsx("button",{type:"button",onClick:()=>J(!0),className:"submit-button btn-submit-type",children:"submit"})})]})]}),R&&o.jsx("div",{className:"modal-overlay",onClick:()=>{Z||J(!1)},children:o.jsxs("div",{className:"modal",onClick:O=>O.stopPropagation(),children:[o.jsx("div",{className:"modal-header",children:o.jsx("h3",{children:"Submit Test"})}),o.jsxs("div",{className:"modal-body",children:[o.jsxs("div",{className:"modal-topic",children:["Topic: ",s]}),o.jsxs("div",{className:"stats-grid",children:[o.jsxs("div",{className:"stat-card",children:[o.jsx("div",{className:"stat-label",children:"Total Questions"}),o.jsx("div",{className:"stat-value",children:A})]}),o.jsxs("div",{className:"stat-card success",children:[o.jsx("div",{className:"stat-label",children:"Answered"}),o.jsx("div",{className:"stat-value",children:C})]}),o.jsxs("div",{className:"stat-card warning",children:[o.jsx("div",{className:"stat-label",children:"Not Answered"}),o.jsx("div",{className:"stat-value",children:z})]})]}),o.jsx("p",{className:"confirm-text",children:Z?"Your given time is over. Please click Yes to submit the test and view your result.":"Are you sure you want to submit the test?"})]}),o.jsxs("div",{className:"modal-actions",children:[o.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>{Z||J(!1)},disabled:Z,children:"No"}),o.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>{try{localStorage.removeItem(pe)}catch{}p()},children:"Yes"})]})]})})]})},rm=Be.section`
  position: relative;
  overflow-x: hidden;
  overflow-y: hidden;
  /* Stage 1 */
  .title-with-timer {
    width: 100;
    background-color: #205781;
    padding: 15px;
  }
  .title-container {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .title-container h2 {
    color: #fff;
    letter-spacing: 1px;
    font-weight: 500;
    text-transform: capitalize;
  }
  .full-test-timer {
    background-color: #fff;
    width: 245px;
    height: 15px;
    border-radius: 5px;
    padding: 10px;
    letter-spacing: 1px;
  }
  .full-test-timer span:nth-child(1) {
    margin: 5px;
  }
  .full-test-timer span:nth-child(3) {
    margin: 5px;
  }

  /* Stage 2 */
  .question-numbers {
    width: 100%;
    background-color: #dbdbdb;
  }
  .question-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    letter-spacing: 1px;
    padding: 10px;
  }

  .q-number {
    font-size: 18px;
    font-weight: 600;
  }
  .q-number span:nth-child(1) {
    font-weight: 700;
    font-size: 18px;
    margin-right: 5px;
  }

  .q-timer-marks {
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: space-around;
  }

  .q-timer {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 20px;
    width: 187px;
    height: 30px;
  }
  .q-timer {
    background-color: #fff;
    border-radius: 5px;
    letter-spacing: 1px;
  }

  .q-timer span:nth-child(1) {
    margin-right: 5px;
  }
  .q-timer span:nth-child(3) {
    margin-left: 5px;
  }

  .q-marks span:nth-child(1) {
    font-size: 18px;
    font-weight: 700;
    margin-right: 5px;
  }
  .q-marks span:nth-child(3) {
    margin: 0 5px;
  }

  .q-marks span:nth-child(2) {
    color: green;
    font-weight: 600;
  }
  .q-marks span:nth-child(4) {
    color: red;
    font-weight: 600;
  }

  /* Stage 3 */
  .question-and-answer {
    width: 100%;
    height: 76.5vh;
  }
  .que-ans-container {
    width: 100%;
    height: 77.1vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    max-width: 1780px;
    align-items: baseline;
    margin: 0 auto;
    justify-content: space-evenly;
    padding: 15px;
  }
  .question-section {
    padding: 15px;
    h2 {
      font-size: 18px;
      margin-bottom: 20px;
      letter-spacing: 1px;
      line-height: 20px;
    }
    overflow-y: auto;
    overflow-x: hidden;
    scroll-behavior: smooth;
    height: 71vh;
    scrollbar-width: thin;
    scrollbar-color: #4f959d transparent;
  }
  .question-section::-webkit-scrollbar {
    width: 6px;
  }
  .question-section::-webkit-scrollbar-track {
    background: transparent;
  }
  .question-section::-webkit-scrollbar-thumb {
    background: #4f959d;
    border-radius: 3px;
  }

  .explanation-container {
    padding-top: 32px;
  }
  .explain-text h3 {
    padding-bottom: 10px;
  }
  .explanation-container p {
    padding: 25px 0;
  }
  .answer-section {
    padding: 15px;
    overflow: scroll;
    overflow-x: hidden;
    height: 71vh;
    scroll-behavior: smooth;
    scrollbar-width: thin;
    scrollbar-color: rgb(79, 149, 157) transparent;
    h2 {
      font-size: 18px;
      margin-bottom: 20px;
      letter-spacing: 1px;
      line-height: 20px;
    }
  }
  .question-section p {
    letter-spacing: 1px;
    margin: 5px;
    padding: 10px;
    line-height: 23px;
  }

  .question-section img {
    width: 100%;
    max-width: 761px;
    height: auto;
    margin: 15px 0;
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .answer-section-with-form {
    display: flex;
    flex-direction: column;
    margin: 15px;
  }

  .chick-box-list {
    display: flex;
  }

  .labels-section {
    display: flex;
    flex-direction: column;
    label {
      padding: 10px;
    }
  }
  .input-section {
    display: flex;
    flex-direction: column;
    input {
      margin: 8.1px;
    }
  }
  .answers-list {
    display: flex;
    flex-direction: column;
    span {
      padding: 10px;
    }
  }

  /* Stage 4 */
  .next-prev-buttons-section {
    width: 100%;
    background-color: #205781;
    padding: 15px 0;
  }
  .next-prev-buttons-container {
    max-width: 1200px;
    display: flex;
    align-items: center;
    justify-content: space-around;
    margin: 0 auto;
    gap: 15px;
  }
  .button {
    background-color: #fff;
    color: #205781;
    padding: 12px 20px;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    min-height: 48px;
    flex: 1;
    max-width: 200px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-transform: capitalize;
  }
  .button:hover:not(:disabled) {
    background-color: #f0f8ff;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
  .button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* Stage 5 */
  .menu-section {
    width: 20%;
    height: 100vh;
    background-color: #98d2c0;
    position: absolute;
    top: 0;
    right: 0;
    z-index: 999;
  }
  .menu-moment-btn {
    position: absolute;
    top: 25%;
    left: -6%;
    width: 30px;
    height: 58px;
    font-size: 20px;
    color: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #98d2c0;
    border: none;
    border-radius: 5px 0 0 5px;
  }
  .menu-section-close {
    width: 20%;
    height: 100vh;
    background-color: #98d2c0;
    position: absolute;
    top: 0;
    right: -385px;
    z-index: 999;
  }
  .user-img {
    width: 28px;
    height: 28px;
    background-color: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 15px;
    svg {
      font-size: 24px;
    }
  }
  .user-name-section {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    background-color: #4f959d;
  }
  .user-name {
    font-size: 16px;
    color: #fff;
    font-weight: 500;
    letter-spacing: 1px;
  }
  .button-types {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    padding: 15px 0;
    justify-items: center;
    text-transform: capitalize;
    background-color: #fff;
  }
  .button-answered1,
  .button-answered2,
  .button-answered3,
  .button-answered4 {
    padding: 5px;
    font-size: 15px;
  }

  .btn-style {
    padding: 8px 13px;
    margin-right: 5px;
    margin-bottom: 10px;
    font-size: 15px;
    font-weight: 700;
    border: none;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
  }

  .button-answered1 .btn-style {
    border-radius: 20px 20px 0 0;
    background-color: green;
    color: #fff;
  }

  .button-answered2 .btn-style {
    border-radius: 0 0 20px 20px;
    background-color: var(--primary-37);
    color: #fff;
  }

  .button-answered3 .btn-style {
    border-radius: 5px;
    background-color: #fff;
    border: 1px solid #7a7d7b;
    color: #000;
  }

  .button-answered4 .btn-style {
    border-radius: 20px;
    background-color: #69247c;
    color: #fff;
  }
  /* Button Types Section */
  .button-type-section {
    width: 100%;
    background-color: #fff;
  }
  .button-type-context {
    max-width: 100vw;
    margin: 0 30px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr;
    text-align: center;
  }

  .btns {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    margin: 10px;
  }

  .btns span {
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .color-btn-type-one {
    width: 35px;
    height: 35px;
    text-align: center;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    background-color: #5d8736;
    border-radius: 25px 25px 0px 0px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;

    border: none;
  }
  .color-btn-type-two {
    width: 35px !important;
    height: 35px !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    color: #fff !important;
    background-color: var(--primary-37) !important;
    border-radius: 0px 0px 25px 25px !important;
    text-align: center !important;
    margin: 10px !important;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset !important;
    border: none !important;
  }
  .color-btn-type-three {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    color: #000;
    background-color: #ffffff;
    border-radius: 5px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;

    border: none;
  }

  .color-btn-type-four {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    padding: 0 3px;
    color: #fff;
    background-color: #69247c;
    border-radius: 25px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
    border: none;
  }

  .buttons-section {
    width: 100%;
    margin: 0 auto;
    height: 72.1vh;
  }
  .buttons-container {
    width: 17vw;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    align-items: start;
    justify-content: center;
    margin: 5px auto;
    overflow-y: scroll;
    padding: 28px;
    scroll-behavior: smooth;
    -ms-overflow-style: none; /* IE and Edge */
    scrollbar-width: none;
  }

  .submit-container {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto;
  }

  .submit-button {
    transition: 0.2s ease-in-out;
  }

  .submit-button:hover {
    transform: scale(1.05);
    background-color: green;
    color: #fff;
  }

  .btn-submit-type {
    padding: 10px 20px;
    font-size: 18px;
    text-transform: capitalize;
    border: none;
    border-radius: 5px;
    color: #205781;
    background-color: #fff;
    letter-spacing: 1px;
    font-weight: 600;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
      rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
    transition: all 0.3s ease-in-out;
  }

  /* Exam BUttons Section */
  .exam-btn {
    width: 35px;
    height: 35px;
    font-size: 15px;
    font-weight: 700;
    border-radius: 5px;
    text-align: center;
    margin: 10px;
    box-shadow: rgba(0, 0, 0, 0.25) 0px 0.0625em 0.0625em,
      rgba(0, 0, 0, 0.25) 0px 0.125em 0.5em,
      rgba(255, 255, 255, 0.1) 0px 0px 0px 1px inset;
    border: none;
    cursor: pointer;
  }

  .answered {
    color: #fff;
    background-color: #5d8736;
    border-radius: 25px 25px 0px 0px;
  }

  .answered:hover {
    background-color: #416421;
  }

  .not-answered {
    color: #fff;
    background-color: #df6d2d;
    border-radius: 0px 0px 25px 25px;
  }
  .not-answered:hover {
    background-color: #aa501c;
  }

  .not-visited {
    color: #000;
    background-color: #fff;
    border-radius: 5px;
  }

  .not-visited:hover {
    background-color: #cbccc6;
  }

  .marks-as-review {
    color: #fff;
    background-color: #69247c;
    border-radius: 25px;
  }

  .marks-as-review:hover {
    background-color: #541864;
  }

  /* Confirmation modal styles */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(17, 24, 39, 0.45);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    z-index: 2000;
  }

  .modal {
    width: min(560px, 95vw);
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
    animation: modalIn 200ms ease;
    overflow: hidden;
  }

  .modal-header {
    background: linear-gradient(135deg, #205781, #4f959d);
    color: #fff;
    padding: 16px 20px;
  }

  .modal-header h3 {
    margin: 0;
    font-weight: 600;
    letter-spacing: 0.5px;
  }

  .modal-body {
    padding: 20px;
  }

  .modal-topic {
    font-weight: 600;
    margin-bottom: 12px;
    color: #205781;
    letter-spacing: 0.3px;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 16px;
  }

  .stat-card {
    background: #f8fafc;
    border: 1px solid #e6eef5;
    border-radius: 10px;
    padding: 12px;
    text-align: center;
  }

  .stat-card .stat-label {
    font-size: 12px;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
  }

  .stat-card .stat-value {
    font-size: 22px;
    font-weight: 700;
    color: #1f2937;
  }

  .stat-card.success {
    background: #eef9f0;
    border-color: #cdeed3;
  }
  .stat-card.success .stat-value {
    color: #2f7d32;
  }

  .stat-card.warning {
    background: #fff6ed;
    border-color: #ffd8b3;
  }
  .stat-card.warning .stat-value {
    color: #b45309;
  }

  .confirm-text {
    font-size: 15px;
    color: #374151;
    margin-top: 6px;
  }

  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    padding: 14px 20px 20px;
    border-top: 1px solid #eef2f7;
  }

  .btn {
    border: none;
    border-radius: 8px;
    padding: 10px 14px;
    font-weight: 600;
    letter-spacing: 0.3px;
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .btn-primary {
    background: #205781;
    color: #fff;
  }
  .btn-primary:hover {
    background: #17415f;
    transform: translateY(-1px);
  }

  .btn-secondary {
    background: #e5e7eb;
    color: #111827;
  }
  .btn-secondary:hover {
    background: #d1d5db;
    transform: translateY(-1px);
  }

  @keyframes modalIn {
    from {
      transform: translateY(8px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* Responsive Modal Styles */
  @media screen and (max-width: 768px) {
    .modal {
      width: min(500px, 90vw);
      margin: 20px;
    }

    .modal-header {
      padding: 14px 18px;
    }

    .modal-header h3 {
      font-size: 16px;
    }

    .modal-body {
      padding: 18px;
    }

    .modal-topic {
      font-size: 14px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .stat-card {
      padding: 10px;
    }

    .stat-card .stat-value {
      font-size: 20px;
    }

    .modal-actions {
      padding: 12px 18px 18px;
      gap: 8px;
    }

    .btn {
      padding: 8px 12px;
      font-size: 14px;
    }
  }

  @media screen and (max-width: 425px) {
    .modal {
      width: min(380px, 95vw);
      margin: 15px;
    }

    .modal-header {
      padding: 12px 15px;
    }

    .modal-header h3 {
      font-size: 14px;
    }

    .modal-body {
      padding: 15px;
    }

    .modal-topic {
      font-size: 13px;
      margin-bottom: 10px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 8px;
    }

    .stat-card {
      padding: 8px;
    }

    .stat-card .stat-label {
      font-size: 10px;
    }

    .stat-card .stat-value {
      font-size: 18px;
    }

    .confirm-text {
      font-size: 13px;
    }

    .modal-actions {
      padding: 10px 15px 15px;
      gap: 6px;
      flex-direction: column;
    }

    .btn {
      padding: 10px 16px;
      font-size: 13px;
      width: 100%;
    }
  }

  @media screen and (max-width: 375px) {
    .modal {
      width: min(340px, 98vw);
      margin: 10px;
    }

    .modal-header {
      padding: 10px 12px;
    }

    .modal-header h3 {
      font-size: 13px;
    }

    .modal-body {
      padding: 12px;
    }

    .modal-topic {
      font-size: 12px;
      margin-bottom: 8px;
    }

    .stats-grid {
      grid-template-columns: 1fr;
      gap: 6px;
      margin-bottom: 12px;
    }

    .stat-card {
      padding: 6px;
    }

    .stat-card .stat-label {
      font-size: 9px;
    }

    .stat-card .stat-value {
      font-size: 16px;
    }

    .confirm-text {
      font-size: 12px;
    }

    .modal-actions {
      padding: 8px 12px 12px;
      gap: 5px;
      flex-direction: column;
    }

    .btn {
      padding: 8px 14px;
      font-size: 12px;
      width: 100%;
    }
  }

  @media screen and (max-width: 768px) {
    .full-test-timer {
      width: 254px;
    }

    .menu-section {
      width: 50%;
      height: 100vh;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      position: absolute;
      top: 0;
      right: 0;
      z-index: 999;
      box-shadow: -5px 0 15px rgba(0, 0, 0, 0.2);
    }

    .menu-section-close {
      width: 50%;
      height: 100vh;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      position: absolute;
      top: 0;
      right: -50%;
      z-index: 999;
      box-shadow: -5px 0 15px rgba(0, 0, 0, 0.2);
    }

    .menu-moment-btn {
      position: absolute;
      top: 50%;
      left: -12%;
      width: 45px;
      height: 80px;
      font-size: 18px;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #205781, #4f959d);
      border: none;
      border-radius: 8px 0 0 8px;
      box-shadow: -3px 0 10px rgba(0, 0, 0, 0.3);
      transform: translateY(-50%);
    }

    .user-name-section {
      background: linear-gradient(135deg, #205781, #4f959d);
      padding: 15px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .user-name {
      font-size: 16px;
      font-weight: 600;
    }

    .button-types {
      background: rgba(255, 255, 255, 0.95);
      padding: 20px 15px;
      margin: 10px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      backdrop-filter: blur(10px);
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 8px;
      font-size: 14px;
      font-weight: 500;
    }

    .buttons-section {
      height: 60vh;
      margin: 10px;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .buttons-container {
      width: 100%;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      padding: 15px;
      overflow-y: auto;
      scroll-behavior: smooth;
      scrollbar-width: thin;
      scrollbar-color: #4f959d transparent;
    }

    .buttons-container::-webkit-scrollbar {
      width: 6px;
    }

    .buttons-container::-webkit-scrollbar-track {
      background: transparent;
    }

    .buttons-container::-webkit-scrollbar-thumb {
      background: #4f959d;
      border-radius: 3px;
    }

    .submit-container {
      background: linear-gradient(135deg, #205781, #4f959d);
      margin: 10px;
      border-radius: 0 0 12px 12px;
      box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
    }

    .next-prev-buttons-container {
      max-width: 720px;
      padding: 0 15px;
      gap: 10px;
    }

    .button {
      padding: 10px 15px;
      font-size: 14px;
      min-height: 44px;
      max-width: 150px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 30px;
      max-width: 720px;
      overflow-y: auto;
      max-height: calc(-228px + 100vh);
    }

    .question-section {
      height: auto;
    }
    .question-container {
      margin: 0px 13px;
    }

    .title-container {
      max-width: 750px;
    }
    .title-container h2 {
      font-size: 20px;
    }

    .q-marks span:nth-child(1) {
      font-size: 14px;
    }
    .q-number {
      font-size: 15px;
    }
    .q-timer {
      width: 172px;
      height: 29px;
      font-size: 13px;
    }
    .question-section img {
      width: 100%;
      max-width: 640px;
      height: auto;
    }

    .stats-grid {
      grid-template-columns: 1fr;
    }
  }
  @media screen and (max-width: 425px) {
    .menu-section {
      width: 75%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
      box-shadow: -3px 0 12px rgba(0, 0, 0, 0.25);
    }

    .menu-section-close {
      width: 75%;
      right: -75%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .full-test-timer {
      width: 200px;
    }

    .menu-moment-btn {
      left: -8%;
      width: 35px;
      height: 70px;
      font-size: 16px;
      border-radius: 6px 0 0 6px;
    }

    .user-name-section {
      padding: 12px;
    }

    .user-name {
      font-size: 14px;
    }

    .user-img {
      width: 24px;
      height: 24px;
      margin-right: 10px;
    }

    .button-types {
      margin: 8px;
      padding: 15px 10px;
      border-radius: 10px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 6px;
      font-size: 12px;
    }

    .btn-style {
      padding: 6px 10px;
      font-size: 13px;
    }

    .buttons-section {
      height: 55vh;
      margin: 8px;
      border-radius: 10px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      padding: 12px;
    }

    .submit-container {
      margin: 8px;
      border-radius: 0 0 10px 10px;
      height: 60px;
    }

    .btn-submit-type {
      padding: 8px 16px;
      font-size: 16px;
    }

    .next-prev-buttons-container {
      max-width: 395px;
      padding: 0 10px;
      gap: 8px;
    }

    .button {
      padding: 8px 12px;
      font-size: 13px;
      min-height: 40px;
      max-width: 120px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 30px;
      max-width: 395px;
      overflow-y: auto;
      max-height: calc(-266px + 100vh);
    }

    .question-section {
      width: 82%;
      height: auto;
      padding: 25px;
      scroll-behavior: none;
      overflow-y: visible;
    }
    .answer-section {
      width: 95%;
    }

    /* Responsive Header */
    .title-with-timer {
      padding: 12px 0;
    }

    .title-container {
      max-width: 400px;
      padding: 0 15px;
      flex-direction: column;
      gap: 12px;
      text-align: center;
    }

    .title-container h2 {
      font-size: 16px;
      margin: 0;
    }

    .full-test-timer {
      padding: 8px 12px;
      border-radius: 8px;
      min-width: 160px;
    }

    .full-test-timer span {
      font-size: 12px;
    }

    .question-container {
      margin: 0px auto;
      padding: 12px 15px;
      border-radius: 10px;
      max-width: 400px;
      flex-direction: row;
      gap: 12px;
      text-align: center;
    }

    .q-number {
      font-size: 15px;
    }

    .q-timer-marks {
      flex-direction: column;
      gap: 10px;
    }

    .q-timer {
      padding: 6px 10px;
      border-radius: 6px;
      min-width: 120px;
    }

    .q-timer span {
      font-size: 11px;
    }

    .q-marks {
      min-width: 70px;
    }

    .q-marks span:first-child {
      font-size: 11px;
    }

    .q-marks span:last-child {
      font-size: 12px;
    }
    .question-section img {
      width: 100%;
      max-width: 335px;
      height: auto;
      margin: 0;
    }
  }
  @media screen and (max-width: 375px) {
    .menu-section {
      width: 85%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .menu-section-close {
      width: 85%;
      right: -85%;
    }

    .menu-moment-btn {
      left: -6%;
      width: 30px;
      height: 60px;
      font-size: 14px;
      border-radius: 5px 0 0 5px;
    }

    .user-name-section {
      padding: 10px;
    }

    .user-name {
      font-size: 13px;
    }

    .user-img {
      width: 22px;
      height: 22px;
      margin-right: 8px;
    }

    .button-types {
      margin: 6px;
      padding: 12px 8px;
      border-radius: 8px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 4px;
      font-size: 11px;
    }

    .btn-style {
      padding: 5px 8px;
      font-size: 12px;
    }

    .buttons-section {
      height: 50vh;
      margin: 6px;
      border-radius: 8px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 5px;
      padding: 10px;
    }

    .exam-btn {
      width: 30px;
      height: 30px;
      font-size: 13px;
      margin: 5px;
    }

    .submit-container {
      margin: 6px;
      border-radius: 0 0 8px 8px;
      height: 55px;
    }

    .btn-submit-type {
      padding: 7px 14px;
      font-size: 15px;
    }

    .next-prev-buttons-container {
      max-width: 340px;
      padding: 0 8px;
      gap: 6px;
    }

    .button {
      padding: 7px 10px;
      font-size: 12px;
      min-height: 38px;
      max-width: 100px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 20px;
      max-width: 340px;
      overflow-y: auto;
      max-height: calc(-266px + 100vh);
    }

    .question-section {
      width: 79%;
      height: auto;
      padding: 25px;
      scroll-behavior: none;
      overflow-y: visible;
    }
    .answer-section {
      width: 88%;
    }

    /* Ultra-Compact Header */
    .title-with-timer {
      padding: 10px 0;
    }

    .title-container {
      max-width: 350px;
      padding: 0 12px;
      flex-direction: column;
      gap: 10px;
      text-align: center;
    }

    .title-container h2 {
      font-size: 14px;
      margin: 0;
      line-height: 1.3;
    }

    .full-test-timer {
      padding: 6px 10px;
      border-radius: 6px;
      min-width: 140px;
    }

    .full-test-timer span {
      font-size: 11px;
    }

    .question-container {
      margin: 0px auto;
      padding: 12px 15px;
      border-radius: 10px;
      max-width: 400px;
      flex-direction: row;
      gap: 12px;
      text-align: center;
    }

    .q-number {
      font-size: 13px;
    }

    .q-timer-marks {
      flex-direction: column;
      gap: 8px;
    }

    .q-timer {
      padding: 4px 8px;
      border-radius: 4px;
      min-width: 100px;
    }

    .q-timer span {
      font-size: 10px;
    }

    .q-marks {
      min-width: 60px;
    }

    .q-marks span:first-child {
      font-size: 10px;
    }

    .q-marks span:last-child {
      font-size: 11px;
    }
    .question-section img {
      width: 100%;
      max-width: 300px;
      height: auto;
      margin: 0;
      padding: 0;
    }
  }
  @media screen and (max-width: 320px) {
    .menu-section {
      width: 90%;
      background: linear-gradient(135deg, #4f959d, #98d2c0);
    }

    .menu-section-close {
      width: 90%;
      right: -90%;
    }

    .menu-moment-btn {
      left: -5%;
      width: 28px;
      height: 55px;
      font-size: 12px;
      border-radius: 4px 0 0 4px;
    }

    .user-name-section {
      padding: 8px;
    }

    .user-name {
      font-size: 12px;
    }

    .user-img {
      width: 20px;
      height: 20px;
      margin-right: 6px;
    }

    .button-types {
      margin: 5px;
      padding: 10px 6px;
      border-radius: 6px;
    }

    .button-answered1,
    .button-answered2,
    .button-answered3,
    .button-answered4 {
      padding: 3px;
      font-size: 10px;
    }

    .btn-style {
      padding: 4px 6px;
      font-size: 11px;
    }

    .buttons-section {
      height: 45vh;
      margin: 5px;
      border-radius: 6px;
    }

    .buttons-container {
      grid-template-columns: repeat(3, 1fr);
      gap: 4px;
      padding: 8px;
    }

    .exam-btn {
      width: 28px;
      height: 28px;
      font-size: 12px;
      margin: 4px;
    }

    .submit-container {
      margin: 5px;
      border-radius: 0 0 6px 6px;
      height: 50px;
    }

    .btn-submit-type {
      padding: 6px 12px;
      font-size: 14px;
    }

    .next-prev-buttons-container {
      max-width: 290px;
      padding: 0 6px;
      gap: 5px;
    }

    .button {
      padding: 6px 8px;
      font-size: 11px;
      min-height: 36px;
      max-width: 90px;
    }

    .que-ans-container {
      grid-template-columns: 1fr;
      height: auto;
      gap: 20px;
      max-width: 290px;
      overflow-y: auto;
      max-height: calc(100vh - 150px);
    }

    .question-section {
      height: auto;
      max-height: 40vh;
      overflow-y: auto;
    }

    .title-container {
      max-width: 300px;
    }
    .title-container h2 {
      font-size: 12px;
    }
    .full-test-timer {
      background-color: #fff;
      display: flex;
      flex-direction: column;
      width: 68px;
      height: 34px;
      border-radius: 5px;
      padding: 10px;
      letter-spacing: 1px;
      text-align: center;
      font-size: 12px;
    }
    .q-number {
      font-size: 15px;
    }
    .q-number span:nth-child(1) {
      font-size: 15px;
    }
    .q-timer {
      margin: 0 15px;
      font-size: 12px;
      width: 145px;
    }
    .full-test-timer span:nth-child(2) {
      display: none;
    }
    .full-test-timer span:nth-child(1) {
      margin: 5px 0;
    }
    .full-test-timer span:nth-child(3) {
      margin: 0px;
    }
    .question-section img {
      width: 100%;
      max-width: 280px;
      height: auto;
      margin: 0;
      padding: 0;
    }
  }
`,am=()=>{var $,U;const{category:n,userName:a}=mn(),i=Pn(),s=($=i.state)==null?void 0:$.mode,c=(U=i.state)==null?void 0:U.resultId,{topic:d}=ha(),p=Vt(),h=Array.isArray(n==null?void 0:n.questions)?n.questions:[];console.log("=== ANSWERS PAGE DEBUG ==="),console.log("Topic:",d),console.log("Selected Mode:",s),console.log("Total questions loaded:",h.length),console.log("Sample questions:",h.slice(0,2).map(A=>({topic:A.topic,mode:A.mode,category:A.category})));const m=h.filter(A=>{var H,N,ie,X;const z=window.location.pathname.includes("sectional-answers");let V=!1;if(z){const he=d.toLowerCase().split(/[\s&]+/),de=(A.topic||"").toLowerCase().split(/[\s&]+/);V=he.some(Ee=>de.some(be=>be.includes(Ee)||Ee.includes(be)))}else V=((H=A.topic)==null?void 0:H.toLowerCase().includes(d.toLowerCase()))||d.toLowerCase().includes((N=A.topic)==null?void 0:N.toLowerCase());let O=!0;if(s){const he=s.replace("sectional-","");O=((ie=A.mode)==null?void 0:ie.toLowerCase())===he.toLowerCase(),O||(O=((X=A.mode)==null?void 0:X.toLowerCase())===s.toLowerCase())}return console.log(`Filtering: ${A.topic} (${A.mode}) vs ${d} (${s}) - Topic: ${V}, Mode: ${O}`),V&&O});console.log("Filtered questions for answers:",m.length);const[g,x]=T.useState(null),[y,w]=T.useState({}),[_,b]=T.useState(!0),[j,k]=T.useState(!0),[S,I]=T.useState(0),[F,Q]=T.useState({}),[M,R]=T.useState([]),[J,Z]=T.useState([]),[re,se]=T.useState(0);T.useEffect(()=>{if(!c||!s){Ce.error("Missing exam data. Please go back to results page."),p("/dashboard",{replace:!0});return}},[c,s,p]),T.useEffect(()=>{(async()=>{var V,O,H;if(!c){b(!1);return}const z=(typeof window<"u"?window.location.pathname:"").includes("sectional-answers");try{const{data:N}=await He.get("/student/exam-result",{params:{resultId:c}});if(N!=null&&N.result){x(N.result),se(N.result.duration||0);const ie={};(V=N.result.answers)==null||V.forEach((Fe,Pe)=>{Fe.selectedLabel&&(ie[Pe]={label:Fe.selectedLabel,text:Fe.selectedText})}),Q(ie);const X=((O=N.result.perQuestionTimers)==null?void 0:O.map(Fe=>{const[Pe,$e]=Fe.split(":").map(Number);return Pe*60+$e}))||Array(m.length).fill(0);Z(X);const he=m.map(Fe=>Fe._id);if(he.length===0){console.log("No questions found, skipping correct answers fetch"),w({});return}const de=z?"/sectional-test/questions":"/topic-test/questions",{data:Ee}=await He.get(de,{params:{questionIds:he.join(",")}}),be={};(H=Ee==null?void 0:Ee.questions)==null||H.forEach(Fe=>{const Pe=m.findIndex($e=>$e._id===Fe._id);Pe!==-1&&(be[Pe]=Fe.correctAnswer)}),w(be);const Je=m.map((Fe,Pe)=>{const $e=ie[Pe],Ue=be[Pe];return $e?$e.label===Ue?"answered":"color-btn-type-two":"color-btn-type-three"});R(Je)}}catch(N){console.error("Error loading exam result:",N),Ce.error("Failed to load exam result")}finally{b(!1)}})()},[c,m.length]),T.useEffect(()=>{const A=C=>{p(`/dashboard/result-page/${d}`,{state:{resultId:c},replace:!0})};return window.addEventListener("popstate",A),()=>window.removeEventListener("popstate",A)},[p,d,c]);const ue=m[S],pe=A=>{I(A)},ce=A=>{const C=String(Math.floor(A/3600)).padStart(2,"0"),z=String(Math.floor(A%3600/60)).padStart(2,"0"),V=String(A%60).padStart(2,"0");return`${C}:${z}:${V}`},Te=A=>{const C=String(Math.floor((A||0)/60)).padStart(2,"0"),z=String((A||0)%60).padStart(2,"0");return`${C}:${z}`};m.length;const ze=M.filter(A=>A==="answered").length,we=M.filter(A=>A==="color-btn-type-two").length,je=M.filter(A=>A==="color-btn-type-three").length;return _||!c||!s?o.jsx(rm,{children:o.jsx("div",{style:{textAlign:"center",padding:"50px"},children:o.jsx("h2",{children:"Loading exam answers..."})})}):o.jsxs(rm,{children:[o.jsx("div",{className:"title-with-timer",children:o.jsxs("div",{className:"title-container",children:[o.jsxs("h2",{children:[ue==null?void 0:ue.topic," topic test - Answers"]}),o.jsxs("div",{className:"full-test-timer",children:[o.jsx("span",{children:"Total Time Taken"}),o.jsx("span",{children:"|"}),o.jsx("span",{children:ce(re)})]})]})}),o.jsx("div",{className:"question-numbers",children:o.jsxs("div",{className:"question-container",children:[o.jsxs("div",{className:"q-number",children:[o.jsx("span",{children:"Q: "}),o.jsxs("span",{children:[S+1," | ",m.length]})]}),o.jsxs("div",{className:"q-timer-marks",children:[o.jsxs("div",{className:"q-timer",children:[o.jsx("span",{children:"Time Taken"}),o.jsx("span",{children:"|"}),o.jsx("span",{children:Te(J[S]||0)})]}),o.jsxs("div",{className:"q-marks",children:[o.jsx("span",{children:"Status"}),o.jsx("span",{style:{color:M[S]==="answered"?"green":M[S]==="color-btn-type-two"?"red":"orange"},children:M[S]==="answered"?"Correct":M[S]==="color-btn-type-two"?"Wrong":"Not Attempted"})]})]})]})}),o.jsx("div",{className:"question-and-answer",children:o.jsxs("div",{className:"que-ans-container",children:[o.jsxs("div",{className:"question-section",children:[o.jsxs("h2",{children:["Question ",S+1]}),o.jsx("p",{children:ue?o.jsxs(o.Fragment,{children:[ue.questionText_1&&o.jsx("span",{children:ue.questionText_1}),ue.questionText_2&&o.jsx("br",{}),ue.questionText_2&&o.jsx("span",{children:ue.questionText_2}),ue.questionText_3&&o.jsx("br",{}),ue.questionText_3&&o.jsx("span",{children:ue.questionText_3})]}):"Loading..."}),(ue==null?void 0:ue.question_image)&&ue.question_image.length>0&&ue.question_image.map((A,C)=>A&&o.jsx("img",{src:A,alt:`Question ${C+1}`,style:{maxWidth:"100%",height:"auto",marginTop:"10px"}},C))]}),o.jsxs("div",{className:"answer-section",children:[o.jsx("h2",{children:"Your Answer vs Correct Answer"}),ue&&ue.options?ue.options.map((A,C)=>{var N;const z=((N=F[S])==null?void 0:N.label)===A.label,V=y[S]===A.label;F[S],y[S];let O={},H="";return z&&V?(O={backgroundColor:"#d4edda",border:"2px solid #28a745"},H="✓ Your Answer (Correct)"):z&&!V?(O={backgroundColor:"#f8d7da",border:"2px solid #dc3545"},H="✗ Your Answer (Wrong)"):V&&(O={backgroundColor:"#d4edda",border:"2px solid #28a745"},H="✓ Correct Answer"),o.jsx("div",{style:{marginBottom:"10px"},children:o.jsxs("div",{style:{padding:"10px",border:"1px solid #ddd",borderRadius:"5px",...O},children:[o.jsxs("strong",{children:[A.label,")"]})," ",A.text,H&&o.jsx("div",{style:{marginTop:"5px",fontSize:"14px",fontWeight:"bold",color:z&&V?"#28a745":z&&!V?"#dc3545":"#28a745"},children:H})]})},A._id||C)}):o.jsx("p",{children:"Loading options..."}),!F[S]&&o.jsx("div",{style:{padding:"10px",backgroundColor:"#fff3cd",border:"1px solid #ffeaa7",borderRadius:"5px",marginTop:"10px"},children:o.jsx("strong",{children:"You did not attempt this question"})}),o.jsx("div",{className:"explanation-section",children:[...Array(10)].map((A,C)=>{const z=ue&&ue[`explanation${C+1}`],V=ue&&Array.isArray(ue.explanation_image)?ue.explanation_image[C]:void 0;return!z&&!V?null:o.jsxs("div",{className:"explanation-container",children:[o.jsx("div",{className:"explain-text",children:o.jsxs("h3",{children:["Explanation ",C+1]})}),z&&o.jsx("p",{children:z}),V&&o.jsx("img",{src:V,alt:`Explanation ${C+1}`,style:{maxWidth:"100%",height:"auto",marginTop:"10px"}})]},C)})})]})]})}),o.jsx("div",{className:"next-prev-buttons-section",children:o.jsxs("div",{className:"next-prev-buttons-container",children:[o.jsx("button",{type:"button",className:"button btn-blue",onClick:()=>I(A=>A>0?A-1:A),disabled:S===0,children:"Previous"}),o.jsx("button",{type:"button",className:"button btn-blue",onClick:()=>I(A=>A<m.length-1?A+1:A),disabled:S===m.length-1,children:"Next"})]})}),o.jsxs("div",{className:j?"menu-section":"menu-section-close",children:[o.jsx("button",{type:"button",onClick:()=>k(!j),className:"menu-moment-btn",children:j?o.jsx(Dh,{}):o.jsx(Fh,{})}),o.jsxs("div",{className:"menu-section-container",children:[o.jsxs("div",{className:"user-name-section",children:[o.jsx("div",{className:"user-img",children:o.jsxs("svg",{stroke:"currentColor",fill:"currentColor",strokeWidth:"0",version:"1",viewBox:"0 0 48 48",enableBackground:"new 0 0 48 48",height:"1em",width:"1em",xmlns:"http://www.w3.org/2000/svg",children:[o.jsx("polygon",{fill:"#FF9800",points:"24,37 19,31 19,25 29,25 29,31"}),o.jsxs("g",{fill:"#FFA726",children:[o.jsx("circle",{cx:"33",cy:"19",r:"2"}),o.jsx("circle",{cx:"15",cy:"19",r:"2"})]}),o.jsx("path",{fill:"#FFB74D",d:"M33,13c0-7.6-18-5-18,0c0,1.1,0,5.9,0,7c0,5,4,9,9,9s9-4,9-9C33,18.9,33,14.1,33,13z"}),o.jsx("path",{fill:"#424242",d:"M24,4c-6.1,0-10,4.9-10,11c0,0.8,0,2.3,0,2.3l2,1.7v-5l12-4l4,4v5l2-1.7c0,0,0-1.5,0-2.3c0-4-1-8-6-9l-1-2 H24z"}),o.jsxs("g",{fill:"#784719",children:[o.jsx("circle",{cx:"28",cy:"19",r:"1"}),o.jsx("circle",{cx:"20",cy:"19",r:"1"})]}),o.jsx("polygon",{fill:"#fff",points:"24,43 19,31 24,32 29,31"}),o.jsx("polygon",{fill:"#D32F2F",points:"23,35 22.3,39.5 24,43.5 25.7,39.5 25,35 26,34 24,32 22,34"}),o.jsx("path",{fill:"#546E7A",d:"M29,31L29,31l-5,12l-5-12c0,0-11,2-11,13h32C40,33,29,31,29,31z"})]})}),o.jsx("div",{className:"user-name",children:a})]}),o.jsxs("div",{className:"button-types",children:[o.jsxs("div",{className:"button-answered1",children:[o.jsx("button",{className:"btn-style",children:ze})," ",o.jsx("span",{children:"correct"})]}),o.jsxs("div",{className:"button-answered2",children:[o.jsx("button",{className:"btn-style",children:we})," ",o.jsx("span",{children:"wrong"})]}),o.jsxs("div",{className:"button-answered3",children:[o.jsx("button",{className:"btn-style",children:je})," ",o.jsx("span",{children:"not attempted"})]})]}),o.jsx("div",{className:"buttons-section",children:o.jsx("div",{className:"buttons-container",children:m.map((A,C)=>o.jsx(Oh,{numbers:C+1,onClick:()=>pe(C),className:M[C]||"color-btn-type-three",active:S===C},C))})}),o.jsx("div",{className:"submit-container",children:o.jsx("button",{type:"button",onClick:()=>p(`/dashboard/result-page/${d}`,{state:{resultId:c}}),className:"submit-button btn-submit-type",children:"Back to Results"})})]})]})]})},J2=Be.section`
  .setPriceSection {
    width: 100%;
    letter-spacing: 1px;
    line-height: 20px;
  }
  .setPrice-container {
    max-width: 1200px;
    display: flex;
    align-items: start;
    justify-content: space-between;
  }
  .form-context {
    display: grid;
    max-width: 100vw;
    margin-bottom: 19px;
  }
  .form-label {
    padding-bottom: 10px;
    text-transform: capitalize;
  }
  .form-input {
    padding: 8px 10px;
    border-radius: 5px;
    border: 1px solid var(--small-text-color);
    font-size: 17px;
    letter-spacing: 1px;
    font-family: var(--roboto);
  }
  .form-section {
    margin: 50px 0;
    padding: 20px;
  }
  .btn {
    margin: 0;
  }
  form {
    width: 300px;
  }
  .price-list {
    display: flex;
    max-width: 350px;
    padding: 20px 10px;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 5px;
    background-color: rgb(244, 252, 255);
    box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
  }
  .show-list {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    margin: 20px 10px;
    h3 {
      padding: 5px 0;
    }
    span {
      font-family: var(--roboto);
    }
  }
  .amount-list {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    p {
      padding: 5px;
    }
  }
`,Z2=()=>o.jsxs(J2,{children:[o.jsx(yt,{titleText:"Set Price for Exam"}),o.jsxs("div",{className:"setPriceSection",children:[o.jsxs("div",{className:"setPrice-container",children:[o.jsx("div",{className:"form-section",children:o.jsxs(Wt,{method:"post",children:[o.jsx(mt,{labelText:"Topic Test",name:"topicTest",type:"number"}),o.jsx("button",{className:"btn",children:"Submit"})]})}),o.jsx("div",{className:"form-section",children:o.jsxs(Wt,{method:"post",children:[o.jsx(mt,{labelText:"Sectional Test",name:"sectionalTest",type:"number"}),o.jsx("button",{className:"btn",children:"Submit"})]})}),o.jsx("div",{className:"form-section",children:o.jsxs(Wt,{method:"post",children:[o.jsx(mt,{labelText:"Mains Exam",name:"mainsExam",type:"number"}),o.jsx("button",{className:"btn",children:"Submit"})]})})]}),o.jsxs("div",{className:"price-list",children:[o.jsxs("div",{className:"show-list",children:[o.jsxs("h3",{children:["Topic Test Price ",o.jsx("span",{children:"₹"})," :"]}),o.jsxs("h3",{children:["Sectional Test Price ",o.jsx("span",{children:"₹"})," :"]}),o.jsxs("h3",{children:["Mains Exam Price ",o.jsx("span",{children:"₹"})," :"]}),o.jsx("h3",{children:"Total Price"})]}),o.jsxs("div",{className:"amount-list",children:[o.jsx("p",{children:"20"}),o.jsx("p",{children:"20"}),o.jsx("p",{children:"1000"}),o.jsx("p",{children:"1040"})]})]})]})]}),e3=async()=>await He("/sectional-test/"),t3=()=>{const n=Vt(),[a,i]=T.useState(null),c=mn().data.questions,d=["speed math","arithmetic","mensuration","data interpretation"],p=[...new Set(c.map(m=>m.category))].filter(m=>d.includes(m.toLowerCase())),h=m=>{const g=m.target.value;i(g),g!=="none"&&n(`/dashboard/sectional-test-mode/${g.toLowerCase()}`)};return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"aptitude sectional test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("div",{className:"test-form",children:p.map(m=>{const g=[...new Set(c.filter(x=>x.category===m).map(x=>x.topic))];return o.jsxs("div",{className:"test-context",children:[o.jsx("label",{htmlFor:m,children:m}),o.jsxs("select",{className:"minimal",onChange:h,disabled:a&&a!==m,children:[o.jsx("option",{value:"none",children:"Select Topic"}),g.map(x=>o.jsx("option",{value:x,children:x},x))]})]},m)})})})})]})},n3=async()=>await He("/sectional-test/"),r3=()=>{const n=Vt(),[a,i]=T.useState(null),s=mn();if(!s||!s.data||!s.data.questions)return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"sectional reasoning ability test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("p",{children:"No sectional reasoning questions available or loading..."})})})]});const c=s.data.questions,d=["miscellaneous topics","seating arrangements","puzzles","logical reasoning","verbal reasoning","non-verbal reasoning"],p=[...new Set(c.map(m=>m.category))].filter(m=>d.includes(m.toLowerCase())),h=m=>{const g=m.target.value;i(g),g!=="none"&&n(`/dashboard/sectional-test-mode/${g.toLowerCase()}`)};return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"sectional reasoning ability test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("div",{className:"test-form",children:p.map(m=>{const g=[...new Set(c.filter(x=>x.category===m).map(x=>x.topic))];return o.jsxs("div",{className:"test-context",children:[o.jsx("label",{htmlFor:m,children:m}),o.jsxs("select",{className:"minimal",onChange:h,disabled:a&&a!==m,children:[o.jsx("option",{value:"none",children:"Select Topic"}),g.map(x=>o.jsx("option",{value:x,children:x},x))]})]},m)})})})})]})},a3=async()=>await He("/sectional-test/"),i3=()=>{const n=Vt(),[a,i]=T.useState(null),s=mn();if(!s||!s.data||!s.data.questions)return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"sectional english test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("p",{children:"No sectional english questions available or loading..."})})})]});const c=s.data.questions,d=["english test"],p=[...new Set(c.map(m=>m.category))].filter(m=>d.includes(m.toLowerCase())),h=m=>{const g=m.target.value;i(g),g!=="none"&&n(`/dashboard/sectional-test-mode/${g.toLowerCase()}`)};return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"sectional english test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("div",{className:"test-form",children:p.map(m=>{const g=[...new Set(c.filter(x=>x.category===m).map(x=>x.topic))];return o.jsxs("div",{className:"test-context",children:[o.jsx("label",{htmlFor:m,children:m}),o.jsxs("select",{className:"minimal",onChange:h,disabled:a&&a!==m,children:[o.jsx("option",{value:"none",children:"Select Topic"}),g.map(x=>o.jsx("option",{value:x,children:x},x))]})]},m)})})})})]})},o3=async()=>await He("/sectional-test/sectional-computer/all"),s3=()=>{const n=Vt(),[a,i]=T.useState(null),s=mn();if(!s||!s.data||!s.data.questions)return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"sectional computer awareness test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("p",{children:"No sectional computer awareness questions available or loading..."})})})]});const c=s.data.questions,d=["computer awareness"],p=[...new Set(c.map(m=>m.category))].filter(m=>d.some(g=>g.toLowerCase()===m.toLowerCase())),h=m=>{const g=m.target.value;i(g),g!=="none"&&n(`/dashboard/sectional-test-mode/${g.toLowerCase()}`)};return o.jsxs(Xt,{children:[o.jsx(yt,{titleText:"sectional computer awareness test series"}),o.jsx("div",{className:"test-section",children:o.jsx("div",{className:"test-container",children:o.jsx("div",{className:"test-form",children:p.map(m=>{const g=[...new Set(c.filter(x=>{var y;return((y=x.category)==null?void 0:y.toLowerCase())===m.toLowerCase()}).map(x=>x.topic))];return o.jsxs("div",{className:"test-context",children:[o.jsx("label",{htmlFor:m,children:m}),o.jsxs("select",{className:"minimal",onChange:h,disabled:a&&a!==m,children:[o.jsx("option",{value:"none",children:"Select Topic"}),g.map(x=>o.jsx("option",{value:x,children:x},x))]})]},m)})})})})]})},l3=async({params:n})=>{const a=n.topic.toLowerCase(),i=["fundamentals of computer","computer languages & software","ms office & its application","internet & network","computer shortcut keys","computer awareness"],s=["grammar","vocabulary","reading comprehension","sentence correction","english language","comprehension","word swap & rearrangement","sentence rearrangement","match the column","sentence fillers with words","spotting sentence based errors","spotting spelling error detection","synonyms & antonyms","english test"],c=["miscellaneous topics","seating arrangements","puzzles"];let d;return i.some(h=>a.includes(h.toLowerCase())||h.toLowerCase().includes(a))?d="/sectional-test/sectional-computer/all":s.some(h=>a.includes(h.toLowerCase())||h.toLowerCase().includes(a))?d="/sectional-test/sectional-english/all":c.some(h=>a.includes(h.toLowerCase())||h.toLowerCase().includes(a))?d="/sectional-test/sectional-reasoning/all":d="/sectional-test/sectional-aptitude/all",await He(d)},c3=()=>{var j,k,S,I,F,Q,M;const{topic:n}=ha(),[a,i]=T.useState(!1),s=Vt(),[c,d]=T.useState(null),[p,h]=T.useState({}),m=(R,J)=>`examProgress:${R}:${J}`,g=mn(),x=((j=g==null?void 0:g.data)==null?void 0:j.questions)||[],y=R=>x.filter(Z=>{var ue,pe,ce;const re=((ue=Z.topic)==null?void 0:ue.toLowerCase().includes(n.toLowerCase()))||n.toLowerCase().includes((pe=Z.topic)==null?void 0:pe.toLowerCase()),se=((ce=Z.mode)==null?void 0:ce.toLowerCase())===R.toLowerCase();return re&&se}).length,w=R=>y(R)>=30;T.useEffect(()=>{const R=["Easy","Moderate","Hard"];let J=!1;async function Z(){const re={};await Promise.all(R.map(async se=>{try{const{data:pe}=await He.get("/student/latest-result",{params:{topic:n,mode:`sectional-${se}`}});if(pe!=null&&pe.exists&&(pe!=null&&pe.resultId)){re[se]={label:"See result",resultId:pe.resultId};return}}catch{}if(localStorage.getItem(m(n,`sectional-${se}`))){if(!w(se)){try{localStorage.removeItem(m(n,`sectional-${se}`))}catch{}re[se]={label:"Coming Soon"};return}re[se]={label:"Resume"};return}else re[se]={label:w(se)?"Take test":"Coming Soon"}})),J||h(re)}return Z(),()=>{J=!0}},[n]);const _=R=>{var Z,re;const J=((Z=p[R])==null?void 0:Z.label)||"Take test";if(J!=="Coming Soon"){if(J==="See result"){const se=(re=p[R])==null?void 0:re.resultId;return s(`/dashboard/result-page/${n}`,{state:{resultId:se}})}if(J==="Resume")return s(`/sectional-exam-page/${n}`,{state:{mode:`sectional-${R}`}});d(R),i(!0)}},b=()=>{s(`/sectional-exam-page/${n}`,{state:{mode:`sectional-${c}`}})};return o.jsxs(Mh,{children:[o.jsx(yt,{titleText:`${n.replace("_"," ")} sectional test series`}),o.jsx("div",{className:"test-mode-section",children:o.jsxs("div",{className:"test-mode-container",children:[o.jsxs("div",{className:"test-mode-box",children:[o.jsxs("div",{className:"test-box-context",children:[o.jsxs("h1",{children:[n.replace("_"," ")," Sectional Test "]}),o.jsxs("p",{children:["ques:",y("Easy")," | Time: 25 mins |",o.jsx("span",{className:"easy-mode",children:" easy"})]})]}),o.jsx("button",{type:"submit",className:`test-btn ${((k=p.Easy)==null?void 0:k.label)==="Coming Soon"?"btn-disabled":"btn-blue"}`,onClick:()=>_("Easy"),disabled:!w("Easy"),children:((S=p.Easy)==null?void 0:S.label)||"Take test"})]}),o.jsxs("div",{className:"test-mode-box",children:[o.jsxs("div",{className:"test-box-context",children:[o.jsxs("h1",{children:[n.replace("_"," ")," Sectional Test "]}),o.jsxs("p",{children:["ques:",y("Moderate")," | Time: 25 mins |",o.jsx("span",{className:"moderate-mode",children:" moderate"})]})]}),o.jsx("button",{type:"submit",className:`test-btn ${((I=p.Moderate)==null?void 0:I.label)==="Coming Soon"?"btn-disabled":"btn-blue"}`,onClick:()=>_("Moderate"),disabled:!w("Moderate"),children:((F=p.Moderate)==null?void 0:F.label)||"Take test"})]}),o.jsxs("div",{className:"test-mode-box",children:[o.jsxs("div",{className:"test-box-context",children:[o.jsxs("h1",{children:[n.replace("_"," ")," Sectional Test "]}),o.jsxs("p",{children:["ques:",y("Hard")," | Time: 25 mins |",o.jsx("span",{className:"hard-mode",children:" hard"})]})]}),o.jsx("button",{type:"submit",className:`test-btn ${((Q=p.Hard)==null?void 0:Q.label)==="Coming Soon"?"btn-disabled":"btn-blue"}`,onClick:()=>_("Hard"),disabled:!w("Hard"),children:((M=p.Hard)==null?void 0:M.label)||"Take test"})]})]})}),a&&o.jsx("div",{className:"modal-container",children:o.jsxs("div",{className:"modal-content",children:[o.jsxs("div",{className:"topic-and-close-btn",children:[o.jsxs("h3",{children:[n.replace("_"," ")," Sectional Test"]}),o.jsx("button",{type:"button",className:"btn-close",onClick:()=>i(!1),children:o.jsx(Ih,{})})]}),o.jsxs("div",{className:"details-and-numbers",children:[o.jsxs("div",{className:"text-content",children:[o.jsx("p",{children:"No Of Questions"}),o.jsx("p",{children:"Total marks"}),o.jsx("p",{children:"Total Time"}),o.jsx("p",{children:"Correct Answer"}),o.jsx("p",{children:"Wrong Answer"})]}),o.jsxs("div",{className:"detail-content",children:[o.jsx("p",{children:y(c)}),o.jsx("p",{children:y(c)}),o.jsx("p",{children:"25 min"}),o.jsx("p",{children:"+1"}),o.jsx("p",{children:"-0.25"})]})]}),o.jsx("div",{className:"start-button-section",children:o.jsx("button",{className:" btn-blue",onClick:b,children:"start"})})]})})]})};async function u3({request:n}){const a=new URL(n.url),i=a.searchParams.get("type"),s=a.searchParams.get("id"),c=await n.formData(),d=`/api/v1/mains-exam/${s}/${i}`,p=await fetch(d,{method:"POST",body:c});if(!p.ok){const h=await p.json();throw new Error(h.msg||"Failed to add question")}}const d3=async()=>{try{return(await He.get("/admin/current-admin")).data}catch{return dn("/login/admin-login")}},p3=async()=>{try{const{data:n}=await He.get("/student/current-user");return{userName:n.userName||"Student"}}catch{return dn("/login")}},f3=ay([{path:"/",element:o.jsx(g2,{}),errorElement:o.jsx(c2,{}),children:[{index:!0,element:o.jsx(w2,{}),action:v2},{path:"/login",element:o.jsx(j2,{}),children:[{index:!0,element:o.jsx(R2,{}),action:_2},{path:"admin-login",element:o.jsx(r2,{}),action:n2}]},{path:"/password-forgot",element:o.jsx(h2,{}),action:m2},{path:"/reset-password/:token",element:o.jsx(k2,{}),action:S2},{path:"admin-dashboard",element:o.jsx(i2,{}),loader:d3,children:[{index:!0,element:o.jsx(L2,{}),action:P2},{path:"sectional-exam",element:o.jsx(N2,{}),action:E2},{path:"add-full-test",element:o.jsx(I2,{}),action:u3},{path:"all-student-list",element:o.jsx(s2,{})},{path:"student-info/:id",element:o.jsx(A2,{})},{path:"payed-students",element:o.jsx("h1",{children:"Payment"})},{path:"edit-student/:id",element:o.jsx(f2,{}),action:p2,loader:d2},{path:"add-admin",element:o.jsx(t2,{}),action:e2},{path:"set-price",element:o.jsx(Z2,{})}]},{path:"dashboard",element:o.jsx(T2,{}),loader:p3,children:[{index:!0,element:o.jsx(D2,{})},{path:"quantitative-selection",element:o.jsx($2,{}),loader:F2},{path:"reasoning-ability",element:o.jsx(U2,{}),loader:B2},{path:"english",element:o.jsx(H2,{}),loader:q2},{path:"computer-awareness",element:o.jsx(V2,{}),loader:W2},{path:"test-mode/:topic",element:o.jsx(Y2,{}),loader:Q2},{path:"result-page/:topic",element:o.jsx(G2,{})},{path:"sectional-quantitative-selection",element:o.jsx(t3,{}),loader:e3},{path:"sectional-reasoning-ability",element:o.jsx(r3,{}),loader:n3},{path:"sectional-english",element:o.jsx(i3,{}),loader:a3},{path:"sectional-computer-awareness",element:o.jsx(s3,{}),loader:o3},{path:"sectional-test-mode/:topic",element:o.jsx(c3,{}),loader:l3},{path:"logout",action:_b}]},{path:"exam-page/:topic",element:o.jsx(nm,{}),loader:async({params:n})=>{try{return await He.get("/student/current-user"),us({params:n})}catch{return dn("/login")}}},{path:"answers/:topic",element:o.jsx(am,{}),loader:async({params:n})=>{try{return await He.get("/student/current-user"),us({params:n})}catch{return dn("/login")}}},{path:"sectional-exam-page/:topic",element:o.jsx(nm,{}),loader:async({params:n})=>{try{return await He.get("/student/current-user"),us({params:n})}catch{return dn("/login")}}},{path:"sectional-answers/:topic",element:o.jsx(am,{}),loader:async({params:n})=>{try{return await He.get("/student/current-user"),us({params:n})}catch{return dn("/login")}}}]}]),m3=()=>o.jsx(my,{router:f3});_x.createRoot(document.getElementById("root")).render(o.jsxs(T.StrictMode,{children:[o.jsx(m3,{}),o.jsx(u0,{className:"responsive",position:"top-center"})]}));
