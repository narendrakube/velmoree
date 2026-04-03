function _f(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const o in r)if(o!=="default"&&!(o in e)){const l=Object.getOwnPropertyDescriptor(r,o);l&&Object.defineProperty(e,o,l.get?l:{enumerable:!0,get:()=>r[o]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const i of l.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function xf(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Cu={exports:{}},Wo={},ju={exports:{}},A={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Er=Symbol.for("react.element"),wf=Symbol.for("react.portal"),Sf=Symbol.for("react.fragment"),kf=Symbol.for("react.strict_mode"),Ef=Symbol.for("react.profiler"),Nf=Symbol.for("react.provider"),Cf=Symbol.for("react.context"),jf=Symbol.for("react.forward_ref"),Rf=Symbol.for("react.suspense"),Pf=Symbol.for("react.memo"),Tf=Symbol.for("react.lazy"),Hs=Symbol.iterator;function Of(e){return e===null||typeof e!="object"?null:(e=Hs&&e[Hs]||e["@@iterator"],typeof e=="function"?e:null)}var Ru={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Pu=Object.assign,Tu={};function On(e,t,n){this.props=e,this.context=t,this.refs=Tu,this.updater=n||Ru}On.prototype.isReactComponent={};On.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};On.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ou(){}Ou.prototype=On.prototype;function Vi(e,t,n){this.props=e,this.context=t,this.refs=Tu,this.updater=n||Ru}var Wi=Vi.prototype=new Ou;Wi.constructor=Vi;Pu(Wi,On.prototype);Wi.isPureReactComponent=!0;var Qs=Array.isArray,Lu=Object.prototype.hasOwnProperty,Hi={current:null},zu={key:!0,ref:!0,__self:!0,__source:!0};function Fu(e,t,n){var r,o={},l=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(l=""+t.key),t)Lu.call(t,r)&&!zu.hasOwnProperty(r)&&(o[r]=t[r]);var s=arguments.length-2;if(s===1)o.children=n;else if(1<s){for(var a=Array(s),u=0;u<s;u++)a[u]=arguments[u+2];o.children=a}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)o[r]===void 0&&(o[r]=s[r]);return{$$typeof:Er,type:e,key:l,ref:i,props:o,_owner:Hi.current}}function Lf(e,t){return{$$typeof:Er,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Qi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Er}function zf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var qs=/\/+/g;function fl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?zf(""+e.key):t.toString(36)}function no(e,t,n,r,o){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(l){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case Er:case wf:i=!0}}if(i)return i=e,o=o(i),e=r===""?"."+fl(i,0):r,Qs(o)?(n="",e!=null&&(n=e.replace(qs,"$&/")+"/"),no(o,t,n,"",function(u){return u})):o!=null&&(Qi(o)&&(o=Lf(o,n+(!o.key||i&&i.key===o.key?"":(""+o.key).replace(qs,"$&/")+"/")+e)),t.push(o)),1;if(i=0,r=r===""?".":r+":",Qs(e))for(var s=0;s<e.length;s++){l=e[s];var a=r+fl(l,s);i+=no(l,t,n,a,o)}else if(a=Of(e),typeof a=="function")for(e=a.call(e),s=0;!(l=e.next()).done;)l=l.value,a=r+fl(l,s++),i+=no(l,t,n,a,o);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function Ur(e,t,n){if(e==null)return e;var r=[],o=0;return no(e,r,"","",function(l){return t.call(n,l,o++)}),r}function Ff(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var me={current:null},ro={transition:null},Af={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:ro,ReactCurrentOwner:Hi};function Au(){throw Error("act(...) is not supported in production builds of React.")}A.Children={map:Ur,forEach:function(e,t,n){Ur(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ur(e,function(){t++}),t},toArray:function(e){return Ur(e,function(t){return t})||[]},only:function(e){if(!Qi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};A.Component=On;A.Fragment=Sf;A.Profiler=Ef;A.PureComponent=Vi;A.StrictMode=kf;A.Suspense=Rf;A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Af;A.act=Au;A.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Pu({},e.props),o=e.key,l=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,i=Hi.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(a in t)Lu.call(t,a)&&!zu.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&s!==void 0?s[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){s=Array(a);for(var u=0;u<a;u++)s[u]=arguments[u+2];r.children=s}return{$$typeof:Er,type:e.type,key:o,ref:l,props:r,_owner:i}};A.createContext=function(e){return e={$$typeof:Cf,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Nf,_context:e},e.Consumer=e};A.createElement=Fu;A.createFactory=function(e){var t=Fu.bind(null,e);return t.type=e,t};A.createRef=function(){return{current:null}};A.forwardRef=function(e){return{$$typeof:jf,render:e}};A.isValidElement=Qi;A.lazy=function(e){return{$$typeof:Tf,_payload:{_status:-1,_result:e},_init:Ff}};A.memo=function(e,t){return{$$typeof:Pf,type:e,compare:t===void 0?null:t}};A.startTransition=function(e){var t=ro.transition;ro.transition={};try{e()}finally{ro.transition=t}};A.unstable_act=Au;A.useCallback=function(e,t){return me.current.useCallback(e,t)};A.useContext=function(e){return me.current.useContext(e)};A.useDebugValue=function(){};A.useDeferredValue=function(e){return me.current.useDeferredValue(e)};A.useEffect=function(e,t){return me.current.useEffect(e,t)};A.useId=function(){return me.current.useId()};A.useImperativeHandle=function(e,t,n){return me.current.useImperativeHandle(e,t,n)};A.useInsertionEffect=function(e,t){return me.current.useInsertionEffect(e,t)};A.useLayoutEffect=function(e,t){return me.current.useLayoutEffect(e,t)};A.useMemo=function(e,t){return me.current.useMemo(e,t)};A.useReducer=function(e,t,n){return me.current.useReducer(e,t,n)};A.useRef=function(e){return me.current.useRef(e)};A.useState=function(e){return me.current.useState(e)};A.useSyncExternalStore=function(e,t,n){return me.current.useSyncExternalStore(e,t,n)};A.useTransition=function(){return me.current.useTransition()};A.version="18.3.1";ju.exports=A;var E=ju.exports;const Du=xf(E),Df=_f({__proto__:null,default:Du},[E]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var If=E,Uf=Symbol.for("react.element"),Mf=Symbol.for("react.fragment"),bf=Object.prototype.hasOwnProperty,Bf=If.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,$f={key:!0,ref:!0,__self:!0,__source:!0};function Iu(e,t,n){var r,o={},l=null,i=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)bf.call(t,r)&&!$f.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:Uf,type:e,key:l,ref:i,props:o,_owner:Bf.current}}Wo.Fragment=Mf;Wo.jsx=Iu;Wo.jsxs=Iu;Cu.exports=Wo;var c=Cu.exports,Vl={},Uu={exports:{}},Re={},Mu={exports:{}},bu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(C,L){var z=C.length;C.push(L);e:for(;0<z;){var I=z-1>>>1,B=C[I];if(0<o(B,L))C[I]=L,C[z]=B,z=I;else break e}}function n(C){return C.length===0?null:C[0]}function r(C){if(C.length===0)return null;var L=C[0],z=C.pop();if(z!==L){C[0]=z;e:for(var I=0,B=C.length,dt=B>>>1;I<dt;){var Te=2*(I+1)-1,nn=C[Te],Ft=Te+1,Ir=C[Ft];if(0>o(nn,z))Ft<B&&0>o(Ir,nn)?(C[I]=Ir,C[Ft]=z,I=Ft):(C[I]=nn,C[Te]=z,I=Te);else if(Ft<B&&0>o(Ir,z))C[I]=Ir,C[Ft]=z,I=Ft;else break e}}return L}function o(C,L){var z=C.sortIndex-L.sortIndex;return z!==0?z:C.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var i=Date,s=i.now();e.unstable_now=function(){return i.now()-s}}var a=[],u=[],d=1,f=null,g=3,w=!1,v=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(C){for(var L=n(u);L!==null;){if(L.callback===null)r(u);else if(L.startTime<=C)r(u),L.sortIndex=L.expirationTime,t(a,L);else break;L=n(u)}}function S(C){if(y=!1,h(C),!v)if(n(a)!==null)v=!0,te(N);else{var L=n(u);L!==null&&tn(S,L.startTime-C)}}function N(C,L){v=!1,y&&(y=!1,m(T),T=-1),w=!0;var z=g;try{for(h(L),f=n(a);f!==null&&(!(f.expirationTime>L)||C&&!ge());){var I=f.callback;if(typeof I=="function"){f.callback=null,g=f.priorityLevel;var B=I(f.expirationTime<=L);L=e.unstable_now(),typeof B=="function"?f.callback=B:f===n(a)&&r(a),h(L)}else r(a);f=n(a)}if(f!==null)var dt=!0;else{var Te=n(u);Te!==null&&tn(S,Te.startTime-L),dt=!1}return dt}finally{f=null,g=z,w=!1}}var P=!1,j=null,T=-1,M=5,F=-1;function ge(){return!(e.unstable_now()-F<M)}function qe(){if(j!==null){var C=e.unstable_now();F=C;var L=!0;try{L=j(!0,C)}finally{L?Ue():(P=!1,j=null)}}else P=!1}var Ue;if(typeof p=="function")Ue=function(){p(qe)};else if(typeof MessageChannel<"u"){var Ke=new MessageChannel,Dr=Ke.port2;Ke.port1.onmessage=qe,Ue=function(){Dr.postMessage(null)}}else Ue=function(){x(qe,0)};function te(C){j=C,P||(P=!0,Ue())}function tn(C,L){T=x(function(){C(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(C){C.callback=null},e.unstable_continueExecution=function(){v||w||(v=!0,te(N))},e.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<C?Math.floor(1e3/C):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return n(a)},e.unstable_next=function(C){switch(g){case 1:case 2:case 3:var L=3;break;default:L=g}var z=g;g=L;try{return C()}finally{g=z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(C,L){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var z=g;g=C;try{return L()}finally{g=z}},e.unstable_scheduleCallback=function(C,L,z){var I=e.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?I+z:I):z=I,C){case 1:var B=-1;break;case 2:B=250;break;case 5:B=1073741823;break;case 4:B=1e4;break;default:B=5e3}return B=z+B,C={id:d++,callback:L,priorityLevel:C,startTime:z,expirationTime:B,sortIndex:-1},z>I?(C.sortIndex=z,t(u,C),n(a)===null&&C===n(u)&&(y?(m(T),T=-1):y=!0,tn(S,z-I))):(C.sortIndex=B,t(a,C),v||w||(v=!0,te(N))),C},e.unstable_shouldYield=ge,e.unstable_wrapCallback=function(C){var L=g;return function(){var z=g;g=L;try{return C.apply(this,arguments)}finally{g=z}}}})(bu);Mu.exports=bu;var Vf=Mu.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wf=E,je=Vf;function k(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Bu=new Set,lr={};function Yt(e,t){kn(e,t),kn(e+"Capture",t)}function kn(e,t){for(lr[e]=t,e=0;e<t.length;e++)Bu.add(t[e])}var it=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wl=Object.prototype.hasOwnProperty,Hf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ks={},Xs={};function Qf(e){return Wl.call(Xs,e)?!0:Wl.call(Ks,e)?!1:Hf.test(e)?Xs[e]=!0:(Ks[e]=!0,!1)}function qf(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Kf(e,t,n,r){if(t===null||typeof t>"u"||qf(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function he(e,t,n,r,o,l,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=i}var ie={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ie[e]=new he(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ie[t]=new he(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ie[e]=new he(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ie[e]=new he(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ie[e]=new he(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ie[e]=new he(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ie[e]=new he(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ie[e]=new he(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ie[e]=new he(e,5,!1,e.toLowerCase(),null,!1,!1)});var qi=/[\-:]([a-z])/g;function Ki(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(qi,Ki);ie[t]=new he(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(qi,Ki);ie[t]=new he(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(qi,Ki);ie[t]=new he(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ie[e]=new he(e,1,!1,e.toLowerCase(),null,!1,!1)});ie.xlinkHref=new he("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ie[e]=new he(e,1,!1,e.toLowerCase(),null,!0,!0)});function Xi(e,t,n,r){var o=ie.hasOwnProperty(t)?ie[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Kf(t,n,o,r)&&(n=null),r||o===null?Qf(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var ct=Wf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Mr=Symbol.for("react.element"),on=Symbol.for("react.portal"),ln=Symbol.for("react.fragment"),Yi=Symbol.for("react.strict_mode"),Hl=Symbol.for("react.profiler"),$u=Symbol.for("react.provider"),Vu=Symbol.for("react.context"),Ji=Symbol.for("react.forward_ref"),Ql=Symbol.for("react.suspense"),ql=Symbol.for("react.suspense_list"),Gi=Symbol.for("react.memo"),pt=Symbol.for("react.lazy"),Wu=Symbol.for("react.offscreen"),Ys=Symbol.iterator;function Dn(e){return e===null||typeof e!="object"?null:(e=Ys&&e[Ys]||e["@@iterator"],typeof e=="function"?e:null)}var K=Object.assign,pl;function Hn(e){if(pl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);pl=t&&t[1]||""}return`
`+pl+e}var ml=!1;function hl(e,t){if(!e||ml)return"";ml=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var o=u.stack.split(`
`),l=r.stack.split(`
`),i=o.length-1,s=l.length-1;1<=i&&0<=s&&o[i]!==l[s];)s--;for(;1<=i&&0<=s;i--,s--)if(o[i]!==l[s]){if(i!==1||s!==1)do if(i--,s--,0>s||o[i]!==l[s]){var a=`
`+o[i].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=i&&0<=s);break}}}finally{ml=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Hn(e):""}function Xf(e){switch(e.tag){case 5:return Hn(e.type);case 16:return Hn("Lazy");case 13:return Hn("Suspense");case 19:return Hn("SuspenseList");case 0:case 2:case 15:return e=hl(e.type,!1),e;case 11:return e=hl(e.type.render,!1),e;case 1:return e=hl(e.type,!0),e;default:return""}}function Kl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ln:return"Fragment";case on:return"Portal";case Hl:return"Profiler";case Yi:return"StrictMode";case Ql:return"Suspense";case ql:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Vu:return(e.displayName||"Context")+".Consumer";case $u:return(e._context.displayName||"Context")+".Provider";case Ji:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Gi:return t=e.displayName||null,t!==null?t:Kl(e.type)||"Memo";case pt:t=e._payload,e=e._init;try{return Kl(e(t))}catch{}}return null}function Yf(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Kl(t);case 8:return t===Yi?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Pt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Hu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Jf(e){var t=Hu(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(i){r=""+i,l.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function br(e){e._valueTracker||(e._valueTracker=Jf(e))}function Qu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Hu(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function yo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xl(e,t){var n=t.checked;return K({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Js(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Pt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function qu(e,t){t=t.checked,t!=null&&Xi(e,"checked",t,!1)}function Yl(e,t){qu(e,t);var n=Pt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Jl(e,t.type,n):t.hasOwnProperty("defaultValue")&&Jl(e,t.type,Pt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Gs(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Jl(e,t,n){(t!=="number"||yo(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Qn=Array.isArray;function vn(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Pt(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Gl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(k(91));return K({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Zs(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(k(92));if(Qn(n)){if(1<n.length)throw Error(k(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Pt(n)}}function Ku(e,t){var n=Pt(t.value),r=Pt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ea(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Xu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Zl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Xu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Br,Yu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Br=Br||document.createElement("div"),Br.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Br.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ir(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Yn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Gf=["Webkit","ms","Moz","O"];Object.keys(Yn).forEach(function(e){Gf.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Yn[t]=Yn[e]})});function Ju(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Yn.hasOwnProperty(e)&&Yn[e]?(""+t).trim():t+"px"}function Gu(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=Ju(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Zf=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ei(e,t){if(t){if(Zf[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(k(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(k(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(k(61))}if(t.style!=null&&typeof t.style!="object")throw Error(k(62))}}function ti(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ni=null;function Zi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ri=null,yn=null,_n=null;function ta(e){if(e=jr(e)){if(typeof ri!="function")throw Error(k(280));var t=e.stateNode;t&&(t=Xo(t),ri(e.stateNode,e.type,t))}}function Zu(e){yn?_n?_n.push(e):_n=[e]:yn=e}function ec(){if(yn){var e=yn,t=_n;if(_n=yn=null,ta(e),t)for(e=0;e<t.length;e++)ta(t[e])}}function tc(e,t){return e(t)}function nc(){}var gl=!1;function rc(e,t,n){if(gl)return e(t,n);gl=!0;try{return tc(e,t,n)}finally{gl=!1,(yn!==null||_n!==null)&&(nc(),ec())}}function sr(e,t){var n=e.stateNode;if(n===null)return null;var r=Xo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(k(231,t,typeof n));return n}var oi=!1;if(it)try{var In={};Object.defineProperty(In,"passive",{get:function(){oi=!0}}),window.addEventListener("test",In,In),window.removeEventListener("test",In,In)}catch{oi=!1}function ep(e,t,n,r,o,l,i,s,a){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(d){this.onError(d)}}var Jn=!1,_o=null,xo=!1,li=null,tp={onError:function(e){Jn=!0,_o=e}};function np(e,t,n,r,o,l,i,s,a){Jn=!1,_o=null,ep.apply(tp,arguments)}function rp(e,t,n,r,o,l,i,s,a){if(np.apply(this,arguments),Jn){if(Jn){var u=_o;Jn=!1,_o=null}else throw Error(k(198));xo||(xo=!0,li=u)}}function Jt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function oc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function na(e){if(Jt(e)!==e)throw Error(k(188))}function op(e){var t=e.alternate;if(!t){if(t=Jt(e),t===null)throw Error(k(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return na(o),e;if(l===r)return na(o),t;l=l.sibling}throw Error(k(188))}if(n.return!==r.return)n=o,r=l;else{for(var i=!1,s=o.child;s;){if(s===n){i=!0,n=o,r=l;break}if(s===r){i=!0,r=o,n=l;break}s=s.sibling}if(!i){for(s=l.child;s;){if(s===n){i=!0,n=l,r=o;break}if(s===r){i=!0,r=l,n=o;break}s=s.sibling}if(!i)throw Error(k(189))}}if(n.alternate!==r)throw Error(k(190))}if(n.tag!==3)throw Error(k(188));return n.stateNode.current===n?e:t}function lc(e){return e=op(e),e!==null?ic(e):null}function ic(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ic(e);if(t!==null)return t;e=e.sibling}return null}var sc=je.unstable_scheduleCallback,ra=je.unstable_cancelCallback,lp=je.unstable_shouldYield,ip=je.unstable_requestPaint,Y=je.unstable_now,sp=je.unstable_getCurrentPriorityLevel,es=je.unstable_ImmediatePriority,ac=je.unstable_UserBlockingPriority,wo=je.unstable_NormalPriority,ap=je.unstable_LowPriority,uc=je.unstable_IdlePriority,Ho=null,Ge=null;function up(e){if(Ge&&typeof Ge.onCommitFiberRoot=="function")try{Ge.onCommitFiberRoot(Ho,e,void 0,(e.current.flags&128)===128)}catch{}}var Ve=Math.clz32?Math.clz32:fp,cp=Math.log,dp=Math.LN2;function fp(e){return e>>>=0,e===0?32:31-(cp(e)/dp|0)|0}var $r=64,Vr=4194304;function qn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function So(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,i=n&268435455;if(i!==0){var s=i&~o;s!==0?r=qn(s):(l&=i,l!==0&&(r=qn(l)))}else i=n&~o,i!==0?r=qn(i):l!==0&&(r=qn(l));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Ve(t),o=1<<n,r|=e[n],t&=~o;return r}function pp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mp(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var i=31-Ve(l),s=1<<i,a=o[i];a===-1?(!(s&n)||s&r)&&(o[i]=pp(s,t)):a<=t&&(e.expiredLanes|=s),l&=~s}}function ii(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function cc(){var e=$r;return $r<<=1,!($r&4194240)&&($r=64),e}function vl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Nr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ve(t),e[t]=n}function hp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Ve(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function ts(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ve(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var U=0;function dc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var fc,ns,pc,mc,hc,si=!1,Wr=[],xt=null,wt=null,St=null,ar=new Map,ur=new Map,ht=[],gp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function oa(e,t){switch(e){case"focusin":case"focusout":xt=null;break;case"dragenter":case"dragleave":wt=null;break;case"mouseover":case"mouseout":St=null;break;case"pointerover":case"pointerout":ar.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ur.delete(t.pointerId)}}function Un(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=jr(t),t!==null&&ns(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function vp(e,t,n,r,o){switch(t){case"focusin":return xt=Un(xt,e,t,n,r,o),!0;case"dragenter":return wt=Un(wt,e,t,n,r,o),!0;case"mouseover":return St=Un(St,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return ar.set(l,Un(ar.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,ur.set(l,Un(ur.get(l)||null,e,t,n,r,o)),!0}return!1}function gc(e){var t=It(e.target);if(t!==null){var n=Jt(t);if(n!==null){if(t=n.tag,t===13){if(t=oc(n),t!==null){e.blockedOn=t,hc(e.priority,function(){pc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function oo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ai(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ni=r,n.target.dispatchEvent(r),ni=null}else return t=jr(n),t!==null&&ns(t),e.blockedOn=n,!1;t.shift()}return!0}function la(e,t,n){oo(e)&&n.delete(t)}function yp(){si=!1,xt!==null&&oo(xt)&&(xt=null),wt!==null&&oo(wt)&&(wt=null),St!==null&&oo(St)&&(St=null),ar.forEach(la),ur.forEach(la)}function Mn(e,t){e.blockedOn===t&&(e.blockedOn=null,si||(si=!0,je.unstable_scheduleCallback(je.unstable_NormalPriority,yp)))}function cr(e){function t(o){return Mn(o,e)}if(0<Wr.length){Mn(Wr[0],e);for(var n=1;n<Wr.length;n++){var r=Wr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(xt!==null&&Mn(xt,e),wt!==null&&Mn(wt,e),St!==null&&Mn(St,e),ar.forEach(t),ur.forEach(t),n=0;n<ht.length;n++)r=ht[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<ht.length&&(n=ht[0],n.blockedOn===null);)gc(n),n.blockedOn===null&&ht.shift()}var xn=ct.ReactCurrentBatchConfig,ko=!0;function _p(e,t,n,r){var o=U,l=xn.transition;xn.transition=null;try{U=1,rs(e,t,n,r)}finally{U=o,xn.transition=l}}function xp(e,t,n,r){var o=U,l=xn.transition;xn.transition=null;try{U=4,rs(e,t,n,r)}finally{U=o,xn.transition=l}}function rs(e,t,n,r){if(ko){var o=ai(e,t,n,r);if(o===null)jl(e,t,r,Eo,n),oa(e,r);else if(vp(o,e,t,n,r))r.stopPropagation();else if(oa(e,r),t&4&&-1<gp.indexOf(e)){for(;o!==null;){var l=jr(o);if(l!==null&&fc(l),l=ai(e,t,n,r),l===null&&jl(e,t,r,Eo,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else jl(e,t,r,null,n)}}var Eo=null;function ai(e,t,n,r){if(Eo=null,e=Zi(r),e=It(e),e!==null)if(t=Jt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=oc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Eo=e,null}function vc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(sp()){case es:return 1;case ac:return 4;case wo:case ap:return 16;case uc:return 536870912;default:return 16}default:return 16}}var vt=null,os=null,lo=null;function yc(){if(lo)return lo;var e,t=os,n=t.length,r,o="value"in vt?vt.value:vt.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===o[l-r];r++);return lo=o.slice(e,1<r?1-r:void 0)}function io(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Hr(){return!0}function ia(){return!1}function Pe(e){function t(n,r,o,l,i){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(l):l[s]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Hr:ia,this.isPropagationStopped=ia,this}return K(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Hr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Hr)},persist:function(){},isPersistent:Hr}),t}var Ln={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ls=Pe(Ln),Cr=K({},Ln,{view:0,detail:0}),wp=Pe(Cr),yl,_l,bn,Qo=K({},Cr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:is,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==bn&&(bn&&e.type==="mousemove"?(yl=e.screenX-bn.screenX,_l=e.screenY-bn.screenY):_l=yl=0,bn=e),yl)},movementY:function(e){return"movementY"in e?e.movementY:_l}}),sa=Pe(Qo),Sp=K({},Qo,{dataTransfer:0}),kp=Pe(Sp),Ep=K({},Cr,{relatedTarget:0}),xl=Pe(Ep),Np=K({},Ln,{animationName:0,elapsedTime:0,pseudoElement:0}),Cp=Pe(Np),jp=K({},Ln,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Rp=Pe(jp),Pp=K({},Ln,{data:0}),aa=Pe(Pp),Tp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Op={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Lp[e])?!!t[e]:!1}function is(){return zp}var Fp=K({},Cr,{key:function(e){if(e.key){var t=Tp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=io(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Op[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:is,charCode:function(e){return e.type==="keypress"?io(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?io(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ap=Pe(Fp),Dp=K({},Qo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ua=Pe(Dp),Ip=K({},Cr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:is}),Up=Pe(Ip),Mp=K({},Ln,{propertyName:0,elapsedTime:0,pseudoElement:0}),bp=Pe(Mp),Bp=K({},Qo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),$p=Pe(Bp),Vp=[9,13,27,32],ss=it&&"CompositionEvent"in window,Gn=null;it&&"documentMode"in document&&(Gn=document.documentMode);var Wp=it&&"TextEvent"in window&&!Gn,_c=it&&(!ss||Gn&&8<Gn&&11>=Gn),ca=" ",da=!1;function xc(e,t){switch(e){case"keyup":return Vp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var sn=!1;function Hp(e,t){switch(e){case"compositionend":return wc(t);case"keypress":return t.which!==32?null:(da=!0,ca);case"textInput":return e=t.data,e===ca&&da?null:e;default:return null}}function Qp(e,t){if(sn)return e==="compositionend"||!ss&&xc(e,t)?(e=yc(),lo=os=vt=null,sn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _c&&t.locale!=="ko"?null:t.data;default:return null}}var qp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!qp[e.type]:t==="textarea"}function Sc(e,t,n,r){Zu(r),t=No(t,"onChange"),0<t.length&&(n=new ls("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Zn=null,dr=null;function Kp(e){zc(e,0)}function qo(e){var t=cn(e);if(Qu(t))return e}function Xp(e,t){if(e==="change")return t}var kc=!1;if(it){var wl;if(it){var Sl="oninput"in document;if(!Sl){var pa=document.createElement("div");pa.setAttribute("oninput","return;"),Sl=typeof pa.oninput=="function"}wl=Sl}else wl=!1;kc=wl&&(!document.documentMode||9<document.documentMode)}function ma(){Zn&&(Zn.detachEvent("onpropertychange",Ec),dr=Zn=null)}function Ec(e){if(e.propertyName==="value"&&qo(dr)){var t=[];Sc(t,dr,e,Zi(e)),rc(Kp,t)}}function Yp(e,t,n){e==="focusin"?(ma(),Zn=t,dr=n,Zn.attachEvent("onpropertychange",Ec)):e==="focusout"&&ma()}function Jp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return qo(dr)}function Gp(e,t){if(e==="click")return qo(t)}function Zp(e,t){if(e==="input"||e==="change")return qo(t)}function em(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var He=typeof Object.is=="function"?Object.is:em;function fr(e,t){if(He(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!Wl.call(t,o)||!He(e[o],t[o]))return!1}return!0}function ha(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ga(e,t){var n=ha(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ha(n)}}function Nc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Nc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Cc(){for(var e=window,t=yo();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=yo(e.document)}return t}function as(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function tm(e){var t=Cc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Nc(n.ownerDocument.documentElement,n)){if(r!==null&&as(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=ga(n,l);var i=ga(n,r);o&&i&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var nm=it&&"documentMode"in document&&11>=document.documentMode,an=null,ui=null,er=null,ci=!1;function va(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ci||an==null||an!==yo(r)||(r=an,"selectionStart"in r&&as(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),er&&fr(er,r)||(er=r,r=No(ui,"onSelect"),0<r.length&&(t=new ls("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=an)))}function Qr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var un={animationend:Qr("Animation","AnimationEnd"),animationiteration:Qr("Animation","AnimationIteration"),animationstart:Qr("Animation","AnimationStart"),transitionend:Qr("Transition","TransitionEnd")},kl={},jc={};it&&(jc=document.createElement("div").style,"AnimationEvent"in window||(delete un.animationend.animation,delete un.animationiteration.animation,delete un.animationstart.animation),"TransitionEvent"in window||delete un.transitionend.transition);function Ko(e){if(kl[e])return kl[e];if(!un[e])return e;var t=un[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in jc)return kl[e]=t[n];return e}var Rc=Ko("animationend"),Pc=Ko("animationiteration"),Tc=Ko("animationstart"),Oc=Ko("transitionend"),Lc=new Map,ya="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ot(e,t){Lc.set(e,t),Yt(t,[e])}for(var El=0;El<ya.length;El++){var Nl=ya[El],rm=Nl.toLowerCase(),om=Nl[0].toUpperCase()+Nl.slice(1);Ot(rm,"on"+om)}Ot(Rc,"onAnimationEnd");Ot(Pc,"onAnimationIteration");Ot(Tc,"onAnimationStart");Ot("dblclick","onDoubleClick");Ot("focusin","onFocus");Ot("focusout","onBlur");Ot(Oc,"onTransitionEnd");kn("onMouseEnter",["mouseout","mouseover"]);kn("onMouseLeave",["mouseout","mouseover"]);kn("onPointerEnter",["pointerout","pointerover"]);kn("onPointerLeave",["pointerout","pointerover"]);Yt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Yt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Yt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Yt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Yt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Yt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Kn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),lm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Kn));function _a(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,rp(r,t,void 0,e),e.currentTarget=null}function zc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var i=r.length-1;0<=i;i--){var s=r[i],a=s.instance,u=s.currentTarget;if(s=s.listener,a!==l&&o.isPropagationStopped())break e;_a(o,s,u),l=a}else for(i=0;i<r.length;i++){if(s=r[i],a=s.instance,u=s.currentTarget,s=s.listener,a!==l&&o.isPropagationStopped())break e;_a(o,s,u),l=a}}}if(xo)throw e=li,xo=!1,li=null,e}function $(e,t){var n=t[hi];n===void 0&&(n=t[hi]=new Set);var r=e+"__bubble";n.has(r)||(Fc(t,e,2,!1),n.add(r))}function Cl(e,t,n){var r=0;t&&(r|=4),Fc(n,e,r,t)}var qr="_reactListening"+Math.random().toString(36).slice(2);function pr(e){if(!e[qr]){e[qr]=!0,Bu.forEach(function(n){n!=="selectionchange"&&(lm.has(n)||Cl(n,!1,e),Cl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[qr]||(t[qr]=!0,Cl("selectionchange",!1,t))}}function Fc(e,t,n,r){switch(vc(t)){case 1:var o=_p;break;case 4:o=xp;break;default:o=rs}n=o.bind(null,t,n,e),o=void 0,!oi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function jl(e,t,n,r,o){var l=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var s=r.stateNode.containerInfo;if(s===o||s.nodeType===8&&s.parentNode===o)break;if(i===4)for(i=r.return;i!==null;){var a=i.tag;if((a===3||a===4)&&(a=i.stateNode.containerInfo,a===o||a.nodeType===8&&a.parentNode===o))return;i=i.return}for(;s!==null;){if(i=It(s),i===null)return;if(a=i.tag,a===5||a===6){r=l=i;continue e}s=s.parentNode}}r=r.return}rc(function(){var u=l,d=Zi(n),f=[];e:{var g=Lc.get(e);if(g!==void 0){var w=ls,v=e;switch(e){case"keypress":if(io(n)===0)break e;case"keydown":case"keyup":w=Ap;break;case"focusin":v="focus",w=xl;break;case"focusout":v="blur",w=xl;break;case"beforeblur":case"afterblur":w=xl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=sa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=kp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Up;break;case Rc:case Pc:case Tc:w=Cp;break;case Oc:w=bp;break;case"scroll":w=wp;break;case"wheel":w=$p;break;case"copy":case"cut":case"paste":w=Rp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=ua}var y=(t&4)!==0,x=!y&&e==="scroll",m=y?g!==null?g+"Capture":null:g;y=[];for(var p=u,h;p!==null;){h=p;var S=h.stateNode;if(h.tag===5&&S!==null&&(h=S,m!==null&&(S=sr(p,m),S!=null&&y.push(mr(p,S,h)))),x)break;p=p.return}0<y.length&&(g=new w(g,v,null,n,d),f.push({event:g,listeners:y}))}}if(!(t&7)){e:{if(g=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",g&&n!==ni&&(v=n.relatedTarget||n.fromElement)&&(It(v)||v[st]))break e;if((w||g)&&(g=d.window===d?d:(g=d.ownerDocument)?g.defaultView||g.parentWindow:window,w?(v=n.relatedTarget||n.toElement,w=u,v=v?It(v):null,v!==null&&(x=Jt(v),v!==x||v.tag!==5&&v.tag!==6)&&(v=null)):(w=null,v=u),w!==v)){if(y=sa,S="onMouseLeave",m="onMouseEnter",p="mouse",(e==="pointerout"||e==="pointerover")&&(y=ua,S="onPointerLeave",m="onPointerEnter",p="pointer"),x=w==null?g:cn(w),h=v==null?g:cn(v),g=new y(S,p+"leave",w,n,d),g.target=x,g.relatedTarget=h,S=null,It(d)===u&&(y=new y(m,p+"enter",v,n,d),y.target=h,y.relatedTarget=x,S=y),x=S,w&&v)t:{for(y=w,m=v,p=0,h=y;h;h=rn(h))p++;for(h=0,S=m;S;S=rn(S))h++;for(;0<p-h;)y=rn(y),p--;for(;0<h-p;)m=rn(m),h--;for(;p--;){if(y===m||m!==null&&y===m.alternate)break t;y=rn(y),m=rn(m)}y=null}else y=null;w!==null&&xa(f,g,w,y,!1),v!==null&&x!==null&&xa(f,x,v,y,!0)}}e:{if(g=u?cn(u):window,w=g.nodeName&&g.nodeName.toLowerCase(),w==="select"||w==="input"&&g.type==="file")var N=Xp;else if(fa(g))if(kc)N=Zp;else{N=Jp;var P=Yp}else(w=g.nodeName)&&w.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(N=Gp);if(N&&(N=N(e,u))){Sc(f,N,n,d);break e}P&&P(e,g,u),e==="focusout"&&(P=g._wrapperState)&&P.controlled&&g.type==="number"&&Jl(g,"number",g.value)}switch(P=u?cn(u):window,e){case"focusin":(fa(P)||P.contentEditable==="true")&&(an=P,ui=u,er=null);break;case"focusout":er=ui=an=null;break;case"mousedown":ci=!0;break;case"contextmenu":case"mouseup":case"dragend":ci=!1,va(f,n,d);break;case"selectionchange":if(nm)break;case"keydown":case"keyup":va(f,n,d)}var j;if(ss)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else sn?xc(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(_c&&n.locale!=="ko"&&(sn||T!=="onCompositionStart"?T==="onCompositionEnd"&&sn&&(j=yc()):(vt=d,os="value"in vt?vt.value:vt.textContent,sn=!0)),P=No(u,T),0<P.length&&(T=new aa(T,e,null,n,d),f.push({event:T,listeners:P}),j?T.data=j:(j=wc(n),j!==null&&(T.data=j)))),(j=Wp?Hp(e,n):Qp(e,n))&&(u=No(u,"onBeforeInput"),0<u.length&&(d=new aa("onBeforeInput","beforeinput",null,n,d),f.push({event:d,listeners:u}),d.data=j))}zc(f,t)})}function mr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function No(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=sr(e,n),l!=null&&r.unshift(mr(e,l,o)),l=sr(e,t),l!=null&&r.push(mr(e,l,o))),e=e.return}return r}function rn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function xa(e,t,n,r,o){for(var l=t._reactName,i=[];n!==null&&n!==r;){var s=n,a=s.alternate,u=s.stateNode;if(a!==null&&a===r)break;s.tag===5&&u!==null&&(s=u,o?(a=sr(n,l),a!=null&&i.unshift(mr(n,a,s))):o||(a=sr(n,l),a!=null&&i.push(mr(n,a,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var im=/\r\n?/g,sm=/\u0000|\uFFFD/g;function wa(e){return(typeof e=="string"?e:""+e).replace(im,`
`).replace(sm,"")}function Kr(e,t,n){if(t=wa(t),wa(e)!==t&&n)throw Error(k(425))}function Co(){}var di=null,fi=null;function pi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mi=typeof setTimeout=="function"?setTimeout:void 0,am=typeof clearTimeout=="function"?clearTimeout:void 0,Sa=typeof Promise=="function"?Promise:void 0,um=typeof queueMicrotask=="function"?queueMicrotask:typeof Sa<"u"?function(e){return Sa.resolve(null).then(e).catch(cm)}:mi;function cm(e){setTimeout(function(){throw e})}function Rl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),cr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);cr(t)}function kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ka(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var zn=Math.random().toString(36).slice(2),Je="__reactFiber$"+zn,hr="__reactProps$"+zn,st="__reactContainer$"+zn,hi="__reactEvents$"+zn,dm="__reactListeners$"+zn,fm="__reactHandles$"+zn;function It(e){var t=e[Je];if(t)return t;for(var n=e.parentNode;n;){if(t=n[st]||n[Je]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ka(e);e!==null;){if(n=e[Je])return n;e=ka(e)}return t}e=n,n=e.parentNode}return null}function jr(e){return e=e[Je]||e[st],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function cn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(k(33))}function Xo(e){return e[hr]||null}var gi=[],dn=-1;function Lt(e){return{current:e}}function V(e){0>dn||(e.current=gi[dn],gi[dn]=null,dn--)}function b(e,t){dn++,gi[dn]=e.current,e.current=t}var Tt={},de=Lt(Tt),_e=Lt(!1),Wt=Tt;function En(e,t){var n=e.type.contextTypes;if(!n)return Tt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function xe(e){return e=e.childContextTypes,e!=null}function jo(){V(_e),V(de)}function Ea(e,t,n){if(de.current!==Tt)throw Error(k(168));b(de,t),b(_e,n)}function Ac(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(k(108,Yf(e)||"Unknown",o));return K({},n,r)}function Ro(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Tt,Wt=de.current,b(de,e),b(_e,_e.current),!0}function Na(e,t,n){var r=e.stateNode;if(!r)throw Error(k(169));n?(e=Ac(e,t,Wt),r.__reactInternalMemoizedMergedChildContext=e,V(_e),V(de),b(de,e)):V(_e),b(_e,n)}var nt=null,Yo=!1,Pl=!1;function Dc(e){nt===null?nt=[e]:nt.push(e)}function pm(e){Yo=!0,Dc(e)}function zt(){if(!Pl&&nt!==null){Pl=!0;var e=0,t=U;try{var n=nt;for(U=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}nt=null,Yo=!1}catch(o){throw nt!==null&&(nt=nt.slice(e+1)),sc(es,zt),o}finally{U=t,Pl=!1}}return null}var fn=[],pn=0,Po=null,To=0,Le=[],ze=0,Ht=null,rt=1,ot="";function At(e,t){fn[pn++]=To,fn[pn++]=Po,Po=e,To=t}function Ic(e,t,n){Le[ze++]=rt,Le[ze++]=ot,Le[ze++]=Ht,Ht=e;var r=rt;e=ot;var o=32-Ve(r)-1;r&=~(1<<o),n+=1;var l=32-Ve(t)+o;if(30<l){var i=o-o%5;l=(r&(1<<i)-1).toString(32),r>>=i,o-=i,rt=1<<32-Ve(t)+o|n<<o|r,ot=l+e}else rt=1<<l|n<<o|r,ot=e}function us(e){e.return!==null&&(At(e,1),Ic(e,1,0))}function cs(e){for(;e===Po;)Po=fn[--pn],fn[pn]=null,To=fn[--pn],fn[pn]=null;for(;e===Ht;)Ht=Le[--ze],Le[ze]=null,ot=Le[--ze],Le[ze]=null,rt=Le[--ze],Le[ze]=null}var Ce=null,Ne=null,W=!1,$e=null;function Uc(e,t){var n=Fe(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ca(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ce=e,Ne=kt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ce=e,Ne=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Ht!==null?{id:rt,overflow:ot}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Fe(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ce=e,Ne=null,!0):!1;default:return!1}}function vi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function yi(e){if(W){var t=Ne;if(t){var n=t;if(!Ca(e,t)){if(vi(e))throw Error(k(418));t=kt(n.nextSibling);var r=Ce;t&&Ca(e,t)?Uc(r,n):(e.flags=e.flags&-4097|2,W=!1,Ce=e)}}else{if(vi(e))throw Error(k(418));e.flags=e.flags&-4097|2,W=!1,Ce=e}}}function ja(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ce=e}function Xr(e){if(e!==Ce)return!1;if(!W)return ja(e),W=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!pi(e.type,e.memoizedProps)),t&&(t=Ne)){if(vi(e))throw Mc(),Error(k(418));for(;t;)Uc(e,t),t=kt(t.nextSibling)}if(ja(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Ne=kt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Ne=null}}else Ne=Ce?kt(e.stateNode.nextSibling):null;return!0}function Mc(){for(var e=Ne;e;)e=kt(e.nextSibling)}function Nn(){Ne=Ce=null,W=!1}function ds(e){$e===null?$e=[e]:$e.push(e)}var mm=ct.ReactCurrentBatchConfig;function Bn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(k(309));var r=n.stateNode}if(!r)throw Error(k(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(i){var s=o.refs;i===null?delete s[l]:s[l]=i},t._stringRef=l,t)}if(typeof e!="string")throw Error(k(284));if(!n._owner)throw Error(k(290,e))}return e}function Yr(e,t){throw e=Object.prototype.toString.call(t),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ra(e){var t=e._init;return t(e._payload)}function bc(e){function t(m,p){if(e){var h=m.deletions;h===null?(m.deletions=[p],m.flags|=16):h.push(p)}}function n(m,p){if(!e)return null;for(;p!==null;)t(m,p),p=p.sibling;return null}function r(m,p){for(m=new Map;p!==null;)p.key!==null?m.set(p.key,p):m.set(p.index,p),p=p.sibling;return m}function o(m,p){return m=jt(m,p),m.index=0,m.sibling=null,m}function l(m,p,h){return m.index=h,e?(h=m.alternate,h!==null?(h=h.index,h<p?(m.flags|=2,p):h):(m.flags|=2,p)):(m.flags|=1048576,p)}function i(m){return e&&m.alternate===null&&(m.flags|=2),m}function s(m,p,h,S){return p===null||p.tag!==6?(p=Dl(h,m.mode,S),p.return=m,p):(p=o(p,h),p.return=m,p)}function a(m,p,h,S){var N=h.type;return N===ln?d(m,p,h.props.children,S,h.key):p!==null&&(p.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===pt&&Ra(N)===p.type)?(S=o(p,h.props),S.ref=Bn(m,p,h),S.return=m,S):(S=mo(h.type,h.key,h.props,null,m.mode,S),S.ref=Bn(m,p,h),S.return=m,S)}function u(m,p,h,S){return p===null||p.tag!==4||p.stateNode.containerInfo!==h.containerInfo||p.stateNode.implementation!==h.implementation?(p=Il(h,m.mode,S),p.return=m,p):(p=o(p,h.children||[]),p.return=m,p)}function d(m,p,h,S,N){return p===null||p.tag!==7?(p=$t(h,m.mode,S,N),p.return=m,p):(p=o(p,h),p.return=m,p)}function f(m,p,h){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Dl(""+p,m.mode,h),p.return=m,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Mr:return h=mo(p.type,p.key,p.props,null,m.mode,h),h.ref=Bn(m,null,p),h.return=m,h;case on:return p=Il(p,m.mode,h),p.return=m,p;case pt:var S=p._init;return f(m,S(p._payload),h)}if(Qn(p)||Dn(p))return p=$t(p,m.mode,h,null),p.return=m,p;Yr(m,p)}return null}function g(m,p,h,S){var N=p!==null?p.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return N!==null?null:s(m,p,""+h,S);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Mr:return h.key===N?a(m,p,h,S):null;case on:return h.key===N?u(m,p,h,S):null;case pt:return N=h._init,g(m,p,N(h._payload),S)}if(Qn(h)||Dn(h))return N!==null?null:d(m,p,h,S,null);Yr(m,h)}return null}function w(m,p,h,S,N){if(typeof S=="string"&&S!==""||typeof S=="number")return m=m.get(h)||null,s(p,m,""+S,N);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Mr:return m=m.get(S.key===null?h:S.key)||null,a(p,m,S,N);case on:return m=m.get(S.key===null?h:S.key)||null,u(p,m,S,N);case pt:var P=S._init;return w(m,p,h,P(S._payload),N)}if(Qn(S)||Dn(S))return m=m.get(h)||null,d(p,m,S,N,null);Yr(p,S)}return null}function v(m,p,h,S){for(var N=null,P=null,j=p,T=p=0,M=null;j!==null&&T<h.length;T++){j.index>T?(M=j,j=null):M=j.sibling;var F=g(m,j,h[T],S);if(F===null){j===null&&(j=M);break}e&&j&&F.alternate===null&&t(m,j),p=l(F,p,T),P===null?N=F:P.sibling=F,P=F,j=M}if(T===h.length)return n(m,j),W&&At(m,T),N;if(j===null){for(;T<h.length;T++)j=f(m,h[T],S),j!==null&&(p=l(j,p,T),P===null?N=j:P.sibling=j,P=j);return W&&At(m,T),N}for(j=r(m,j);T<h.length;T++)M=w(j,m,T,h[T],S),M!==null&&(e&&M.alternate!==null&&j.delete(M.key===null?T:M.key),p=l(M,p,T),P===null?N=M:P.sibling=M,P=M);return e&&j.forEach(function(ge){return t(m,ge)}),W&&At(m,T),N}function y(m,p,h,S){var N=Dn(h);if(typeof N!="function")throw Error(k(150));if(h=N.call(h),h==null)throw Error(k(151));for(var P=N=null,j=p,T=p=0,M=null,F=h.next();j!==null&&!F.done;T++,F=h.next()){j.index>T?(M=j,j=null):M=j.sibling;var ge=g(m,j,F.value,S);if(ge===null){j===null&&(j=M);break}e&&j&&ge.alternate===null&&t(m,j),p=l(ge,p,T),P===null?N=ge:P.sibling=ge,P=ge,j=M}if(F.done)return n(m,j),W&&At(m,T),N;if(j===null){for(;!F.done;T++,F=h.next())F=f(m,F.value,S),F!==null&&(p=l(F,p,T),P===null?N=F:P.sibling=F,P=F);return W&&At(m,T),N}for(j=r(m,j);!F.done;T++,F=h.next())F=w(j,m,T,F.value,S),F!==null&&(e&&F.alternate!==null&&j.delete(F.key===null?T:F.key),p=l(F,p,T),P===null?N=F:P.sibling=F,P=F);return e&&j.forEach(function(qe){return t(m,qe)}),W&&At(m,T),N}function x(m,p,h,S){if(typeof h=="object"&&h!==null&&h.type===ln&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Mr:e:{for(var N=h.key,P=p;P!==null;){if(P.key===N){if(N=h.type,N===ln){if(P.tag===7){n(m,P.sibling),p=o(P,h.props.children),p.return=m,m=p;break e}}else if(P.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===pt&&Ra(N)===P.type){n(m,P.sibling),p=o(P,h.props),p.ref=Bn(m,P,h),p.return=m,m=p;break e}n(m,P);break}else t(m,P);P=P.sibling}h.type===ln?(p=$t(h.props.children,m.mode,S,h.key),p.return=m,m=p):(S=mo(h.type,h.key,h.props,null,m.mode,S),S.ref=Bn(m,p,h),S.return=m,m=S)}return i(m);case on:e:{for(P=h.key;p!==null;){if(p.key===P)if(p.tag===4&&p.stateNode.containerInfo===h.containerInfo&&p.stateNode.implementation===h.implementation){n(m,p.sibling),p=o(p,h.children||[]),p.return=m,m=p;break e}else{n(m,p);break}else t(m,p);p=p.sibling}p=Il(h,m.mode,S),p.return=m,m=p}return i(m);case pt:return P=h._init,x(m,p,P(h._payload),S)}if(Qn(h))return v(m,p,h,S);if(Dn(h))return y(m,p,h,S);Yr(m,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,p!==null&&p.tag===6?(n(m,p.sibling),p=o(p,h),p.return=m,m=p):(n(m,p),p=Dl(h,m.mode,S),p.return=m,m=p),i(m)):n(m,p)}return x}var Cn=bc(!0),Bc=bc(!1),Oo=Lt(null),Lo=null,mn=null,fs=null;function ps(){fs=mn=Lo=null}function ms(e){var t=Oo.current;V(Oo),e._currentValue=t}function _i(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function wn(e,t){Lo=e,fs=mn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ye=!0),e.firstContext=null)}function De(e){var t=e._currentValue;if(fs!==e)if(e={context:e,memoizedValue:t,next:null},mn===null){if(Lo===null)throw Error(k(308));mn=e,Lo.dependencies={lanes:0,firstContext:e}}else mn=mn.next=e;return t}var Ut=null;function hs(e){Ut===null?Ut=[e]:Ut.push(e)}function $c(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,hs(t)):(n.next=o.next,o.next=n),t.interleaved=n,at(e,r)}function at(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var mt=!1;function gs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function lt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Et(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,D&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,at(e,n)}return o=r.interleaved,o===null?(t.next=t,hs(r)):(t.next=o.next,o.next=t),r.interleaved=t,at(e,n)}function so(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ts(e,n)}}function Pa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=i:l=l.next=i,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function zo(e,t,n,r){var o=e.updateQueue;mt=!1;var l=o.firstBaseUpdate,i=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var a=s,u=a.next;a.next=null,i===null?l=u:i.next=u,i=a;var d=e.alternate;d!==null&&(d=d.updateQueue,s=d.lastBaseUpdate,s!==i&&(s===null?d.firstBaseUpdate=u:s.next=u,d.lastBaseUpdate=a))}if(l!==null){var f=o.baseState;i=0,d=u=a=null,s=l;do{var g=s.lane,w=s.eventTime;if((r&g)===g){d!==null&&(d=d.next={eventTime:w,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var v=e,y=s;switch(g=t,w=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){f=v.call(w,f,g);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,g=typeof v=="function"?v.call(w,f,g):v,g==null)break e;f=K({},f,g);break e;case 2:mt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,g=o.effects,g===null?o.effects=[s]:g.push(s))}else w={eventTime:w,lane:g,tag:s.tag,payload:s.payload,callback:s.callback,next:null},d===null?(u=d=w,a=f):d=d.next=w,i|=g;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;g=s,s=g.next,g.next=null,o.lastBaseUpdate=g,o.shared.pending=null}}while(!0);if(d===null&&(a=f),o.baseState=a,o.firstBaseUpdate=u,o.lastBaseUpdate=d,t=o.shared.interleaved,t!==null){o=t;do i|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);qt|=i,e.lanes=i,e.memoizedState=f}}function Ta(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(k(191,o));o.call(r)}}}var Rr={},Ze=Lt(Rr),gr=Lt(Rr),vr=Lt(Rr);function Mt(e){if(e===Rr)throw Error(k(174));return e}function vs(e,t){switch(b(vr,t),b(gr,e),b(Ze,Rr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Zl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Zl(t,e)}V(Ze),b(Ze,t)}function jn(){V(Ze),V(gr),V(vr)}function Wc(e){Mt(vr.current);var t=Mt(Ze.current),n=Zl(t,e.type);t!==n&&(b(gr,e),b(Ze,n))}function ys(e){gr.current===e&&(V(Ze),V(gr))}var Q=Lt(0);function Fo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Tl=[];function _s(){for(var e=0;e<Tl.length;e++)Tl[e]._workInProgressVersionPrimary=null;Tl.length=0}var ao=ct.ReactCurrentDispatcher,Ol=ct.ReactCurrentBatchConfig,Qt=0,q=null,Z=null,ne=null,Ao=!1,tr=!1,yr=0,hm=0;function se(){throw Error(k(321))}function xs(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!He(e[n],t[n]))return!1;return!0}function ws(e,t,n,r,o,l){if(Qt=l,q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,ao.current=e===null||e.memoizedState===null?_m:xm,e=n(r,o),tr){l=0;do{if(tr=!1,yr=0,25<=l)throw Error(k(301));l+=1,ne=Z=null,t.updateQueue=null,ao.current=wm,e=n(r,o)}while(tr)}if(ao.current=Do,t=Z!==null&&Z.next!==null,Qt=0,ne=Z=q=null,Ao=!1,t)throw Error(k(300));return e}function Ss(){var e=yr!==0;return yr=0,e}function Ye(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ne===null?q.memoizedState=ne=e:ne=ne.next=e,ne}function Ie(){if(Z===null){var e=q.alternate;e=e!==null?e.memoizedState:null}else e=Z.next;var t=ne===null?q.memoizedState:ne.next;if(t!==null)ne=t,Z=e;else{if(e===null)throw Error(k(310));Z=e,e={memoizedState:Z.memoizedState,baseState:Z.baseState,baseQueue:Z.baseQueue,queue:Z.queue,next:null},ne===null?q.memoizedState=ne=e:ne=ne.next=e}return ne}function _r(e,t){return typeof t=="function"?t(e):t}function Ll(e){var t=Ie(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=Z,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var i=o.next;o.next=l.next,l.next=i}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var s=i=null,a=null,u=l;do{var d=u.lane;if((Qt&d)===d)a!==null&&(a=a.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};a===null?(s=a=f,i=r):a=a.next=f,q.lanes|=d,qt|=d}u=u.next}while(u!==null&&u!==l);a===null?i=r:a.next=s,He(r,t.memoizedState)||(ye=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,q.lanes|=l,qt|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function zl(e){var t=Ie(),n=t.queue;if(n===null)throw Error(k(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var i=o=o.next;do l=e(l,i.action),i=i.next;while(i!==o);He(l,t.memoizedState)||(ye=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function Hc(){}function Qc(e,t){var n=q,r=Ie(),o=t(),l=!He(r.memoizedState,o);if(l&&(r.memoizedState=o,ye=!0),r=r.queue,ks(Xc.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||ne!==null&&ne.memoizedState.tag&1){if(n.flags|=2048,xr(9,Kc.bind(null,n,r,o,t),void 0,null),re===null)throw Error(k(349));Qt&30||qc(n,t,o)}return o}function qc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=q.updateQueue,t===null?(t={lastEffect:null,stores:null},q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Kc(e,t,n,r){t.value=n,t.getSnapshot=r,Yc(t)&&Jc(e)}function Xc(e,t,n){return n(function(){Yc(t)&&Jc(e)})}function Yc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!He(e,n)}catch{return!0}}function Jc(e){var t=at(e,1);t!==null&&We(t,e,1,-1)}function Oa(e){var t=Ye();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_r,lastRenderedState:e},t.queue=e,e=e.dispatch=ym.bind(null,q,e),[t.memoizedState,e]}function xr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=q.updateQueue,t===null?(t={lastEffect:null,stores:null},q.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Gc(){return Ie().memoizedState}function uo(e,t,n,r){var o=Ye();q.flags|=e,o.memoizedState=xr(1|t,n,void 0,r===void 0?null:r)}function Jo(e,t,n,r){var o=Ie();r=r===void 0?null:r;var l=void 0;if(Z!==null){var i=Z.memoizedState;if(l=i.destroy,r!==null&&xs(r,i.deps)){o.memoizedState=xr(t,n,l,r);return}}q.flags|=e,o.memoizedState=xr(1|t,n,l,r)}function La(e,t){return uo(8390656,8,e,t)}function ks(e,t){return Jo(2048,8,e,t)}function Zc(e,t){return Jo(4,2,e,t)}function ed(e,t){return Jo(4,4,e,t)}function td(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function nd(e,t,n){return n=n!=null?n.concat([e]):null,Jo(4,4,td.bind(null,t,e),n)}function Es(){}function rd(e,t){var n=Ie();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&xs(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function od(e,t){var n=Ie();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&xs(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function ld(e,t,n){return Qt&21?(He(n,t)||(n=cc(),q.lanes|=n,qt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ye=!0),e.memoizedState=n)}function gm(e,t){var n=U;U=n!==0&&4>n?n:4,e(!0);var r=Ol.transition;Ol.transition={};try{e(!1),t()}finally{U=n,Ol.transition=r}}function id(){return Ie().memoizedState}function vm(e,t,n){var r=Ct(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},sd(e))ad(t,n);else if(n=$c(e,t,n,r),n!==null){var o=pe();We(n,e,r,o),ud(n,t,r)}}function ym(e,t,n){var r=Ct(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(sd(e))ad(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var i=t.lastRenderedState,s=l(i,n);if(o.hasEagerState=!0,o.eagerState=s,He(s,i)){var a=t.interleaved;a===null?(o.next=o,hs(t)):(o.next=a.next,a.next=o),t.interleaved=o;return}}catch{}finally{}n=$c(e,t,o,r),n!==null&&(o=pe(),We(n,e,r,o),ud(n,t,r))}}function sd(e){var t=e.alternate;return e===q||t!==null&&t===q}function ad(e,t){tr=Ao=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ud(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ts(e,n)}}var Do={readContext:De,useCallback:se,useContext:se,useEffect:se,useImperativeHandle:se,useInsertionEffect:se,useLayoutEffect:se,useMemo:se,useReducer:se,useRef:se,useState:se,useDebugValue:se,useDeferredValue:se,useTransition:se,useMutableSource:se,useSyncExternalStore:se,useId:se,unstable_isNewReconciler:!1},_m={readContext:De,useCallback:function(e,t){return Ye().memoizedState=[e,t===void 0?null:t],e},useContext:De,useEffect:La,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,uo(4194308,4,td.bind(null,t,e),n)},useLayoutEffect:function(e,t){return uo(4194308,4,e,t)},useInsertionEffect:function(e,t){return uo(4,2,e,t)},useMemo:function(e,t){var n=Ye();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ye();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=vm.bind(null,q,e),[r.memoizedState,e]},useRef:function(e){var t=Ye();return e={current:e},t.memoizedState=e},useState:Oa,useDebugValue:Es,useDeferredValue:function(e){return Ye().memoizedState=e},useTransition:function(){var e=Oa(!1),t=e[0];return e=gm.bind(null,e[1]),Ye().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=q,o=Ye();if(W){if(n===void 0)throw Error(k(407));n=n()}else{if(n=t(),re===null)throw Error(k(349));Qt&30||qc(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,La(Xc.bind(null,r,l,e),[e]),r.flags|=2048,xr(9,Kc.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=Ye(),t=re.identifierPrefix;if(W){var n=ot,r=rt;n=(r&~(1<<32-Ve(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=yr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=hm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},xm={readContext:De,useCallback:rd,useContext:De,useEffect:ks,useImperativeHandle:nd,useInsertionEffect:Zc,useLayoutEffect:ed,useMemo:od,useReducer:Ll,useRef:Gc,useState:function(){return Ll(_r)},useDebugValue:Es,useDeferredValue:function(e){var t=Ie();return ld(t,Z.memoizedState,e)},useTransition:function(){var e=Ll(_r)[0],t=Ie().memoizedState;return[e,t]},useMutableSource:Hc,useSyncExternalStore:Qc,useId:id,unstable_isNewReconciler:!1},wm={readContext:De,useCallback:rd,useContext:De,useEffect:ks,useImperativeHandle:nd,useInsertionEffect:Zc,useLayoutEffect:ed,useMemo:od,useReducer:zl,useRef:Gc,useState:function(){return zl(_r)},useDebugValue:Es,useDeferredValue:function(e){var t=Ie();return Z===null?t.memoizedState=e:ld(t,Z.memoizedState,e)},useTransition:function(){var e=zl(_r)[0],t=Ie().memoizedState;return[e,t]},useMutableSource:Hc,useSyncExternalStore:Qc,useId:id,unstable_isNewReconciler:!1};function be(e,t){if(e&&e.defaultProps){t=K({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function xi(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:K({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Go={isMounted:function(e){return(e=e._reactInternals)?Jt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pe(),o=Ct(e),l=lt(r,o);l.payload=t,n!=null&&(l.callback=n),t=Et(e,l,o),t!==null&&(We(t,e,o,r),so(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pe(),o=Ct(e),l=lt(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Et(e,l,o),t!==null&&(We(t,e,o,r),so(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pe(),r=Ct(e),o=lt(n,r);o.tag=2,t!=null&&(o.callback=t),t=Et(e,o,r),t!==null&&(We(t,e,r,n),so(t,e,r))}};function za(e,t,n,r,o,l,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,i):t.prototype&&t.prototype.isPureReactComponent?!fr(n,r)||!fr(o,l):!0}function cd(e,t,n){var r=!1,o=Tt,l=t.contextType;return typeof l=="object"&&l!==null?l=De(l):(o=xe(t)?Wt:de.current,r=t.contextTypes,l=(r=r!=null)?En(e,o):Tt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Go,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function Fa(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Go.enqueueReplaceState(t,t.state,null)}function wi(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},gs(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=De(l):(l=xe(t)?Wt:de.current,o.context=En(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(xi(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Go.enqueueReplaceState(o,o.state,null),zo(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Rn(e,t){try{var n="",r=t;do n+=Xf(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function Fl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Si(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Sm=typeof WeakMap=="function"?WeakMap:Map;function dd(e,t,n){n=lt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Uo||(Uo=!0,Li=r),Si(e,t)},n}function fd(e,t,n){n=lt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Si(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){Si(e,t),typeof r!="function"&&(Nt===null?Nt=new Set([this]):Nt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Aa(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Sm;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Dm.bind(null,e,t,n),t.then(e,e))}function Da(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ia(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=lt(-1,1),t.tag=2,Et(n,t,1))),n.lanes|=1),e)}var km=ct.ReactCurrentOwner,ye=!1;function fe(e,t,n,r){t.child=e===null?Bc(t,null,n,r):Cn(t,e.child,n,r)}function Ua(e,t,n,r,o){n=n.render;var l=t.ref;return wn(t,o),r=ws(e,t,n,r,l,o),n=Ss(),e!==null&&!ye?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,ut(e,t,o)):(W&&n&&us(t),t.flags|=1,fe(e,t,r,o),t.child)}function Ma(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!Ls(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,pd(e,t,l,r,o)):(e=mo(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&o)){var i=l.memoizedProps;if(n=n.compare,n=n!==null?n:fr,n(i,r)&&e.ref===t.ref)return ut(e,t,o)}return t.flags|=1,e=jt(l,r),e.ref=t.ref,e.return=t,t.child=e}function pd(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(fr(l,r)&&e.ref===t.ref)if(ye=!1,t.pendingProps=r=l,(e.lanes&o)!==0)e.flags&131072&&(ye=!0);else return t.lanes=e.lanes,ut(e,t,o)}return ki(e,t,n,r,o)}function md(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},b(gn,Ee),Ee|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,b(gn,Ee),Ee|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,b(gn,Ee),Ee|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,b(gn,Ee),Ee|=r;return fe(e,t,o,n),t.child}function hd(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ki(e,t,n,r,o){var l=xe(n)?Wt:de.current;return l=En(t,l),wn(t,o),n=ws(e,t,n,r,l,o),r=Ss(),e!==null&&!ye?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,ut(e,t,o)):(W&&r&&us(t),t.flags|=1,fe(e,t,n,o),t.child)}function ba(e,t,n,r,o){if(xe(n)){var l=!0;Ro(t)}else l=!1;if(wn(t,o),t.stateNode===null)co(e,t),cd(t,n,r),wi(t,n,r,o),r=!0;else if(e===null){var i=t.stateNode,s=t.memoizedProps;i.props=s;var a=i.context,u=n.contextType;typeof u=="object"&&u!==null?u=De(u):(u=xe(n)?Wt:de.current,u=En(t,u));var d=n.getDerivedStateFromProps,f=typeof d=="function"||typeof i.getSnapshotBeforeUpdate=="function";f||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==r||a!==u)&&Fa(t,i,r,u),mt=!1;var g=t.memoizedState;i.state=g,zo(t,r,i,o),a=t.memoizedState,s!==r||g!==a||_e.current||mt?(typeof d=="function"&&(xi(t,n,d,r),a=t.memoizedState),(s=mt||za(t,n,s,r,g,a,u))?(f||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),i.props=r,i.state=a,i.context=u,r=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,Vc(e,t),s=t.memoizedProps,u=t.type===t.elementType?s:be(t.type,s),i.props=u,f=t.pendingProps,g=i.context,a=n.contextType,typeof a=="object"&&a!==null?a=De(a):(a=xe(n)?Wt:de.current,a=En(t,a));var w=n.getDerivedStateFromProps;(d=typeof w=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==f||g!==a)&&Fa(t,i,r,a),mt=!1,g=t.memoizedState,i.state=g,zo(t,r,i,o);var v=t.memoizedState;s!==f||g!==v||_e.current||mt?(typeof w=="function"&&(xi(t,n,w,r),v=t.memoizedState),(u=mt||za(t,n,u,r,g,v,a)||!1)?(d||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,v,a),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,v,a)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),i.props=r,i.state=v,i.context=a,r=u):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Ei(e,t,n,r,l,o)}function Ei(e,t,n,r,o,l){hd(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return o&&Na(t,n,!1),ut(e,t,l);r=t.stateNode,km.current=t;var s=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=Cn(t,e.child,null,l),t.child=Cn(t,null,s,l)):fe(e,t,s,l),t.memoizedState=r.state,o&&Na(t,n,!0),t.child}function gd(e){var t=e.stateNode;t.pendingContext?Ea(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ea(e,t.context,!1),vs(e,t.containerInfo)}function Ba(e,t,n,r,o){return Nn(),ds(o),t.flags|=256,fe(e,t,n,r),t.child}var Ni={dehydrated:null,treeContext:null,retryLane:0};function Ci(e){return{baseLanes:e,cachePool:null,transitions:null}}function vd(e,t,n){var r=t.pendingProps,o=Q.current,l=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(o&2)!==0),s?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),b(Q,o&1),e===null)return yi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,l?(r=t.mode,l=t.child,i={mode:"hidden",children:i},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=i):l=tl(i,r,0,null),e=$t(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Ci(n),t.memoizedState=Ni,e):Ns(t,i));if(o=e.memoizedState,o!==null&&(s=o.dehydrated,s!==null))return Em(e,t,i,r,s,o,n);if(l){l=r.fallback,i=t.mode,o=e.child,s=o.sibling;var a={mode:"hidden",children:r.children};return!(i&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=jt(o,a),r.subtreeFlags=o.subtreeFlags&14680064),s!==null?l=jt(s,l):(l=$t(l,i,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,i=e.child.memoizedState,i=i===null?Ci(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},l.memoizedState=i,l.childLanes=e.childLanes&~n,t.memoizedState=Ni,r}return l=e.child,e=l.sibling,r=jt(l,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ns(e,t){return t=tl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Jr(e,t,n,r){return r!==null&&ds(r),Cn(t,e.child,null,n),e=Ns(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Em(e,t,n,r,o,l,i){if(n)return t.flags&256?(t.flags&=-257,r=Fl(Error(k(422))),Jr(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=tl({mode:"visible",children:r.children},o,0,null),l=$t(l,o,i,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,t.mode&1&&Cn(t,e.child,null,i),t.child.memoizedState=Ci(i),t.memoizedState=Ni,l);if(!(t.mode&1))return Jr(e,t,i,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,l=Error(k(419)),r=Fl(l,r,void 0),Jr(e,t,i,r)}if(s=(i&e.childLanes)!==0,ye||s){if(r=re,r!==null){switch(i&-i){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|i)?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,at(e,o),We(r,e,o,-1))}return Os(),r=Fl(Error(k(421))),Jr(e,t,i,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Im.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,Ne=kt(o.nextSibling),Ce=t,W=!0,$e=null,e!==null&&(Le[ze++]=rt,Le[ze++]=ot,Le[ze++]=Ht,rt=e.id,ot=e.overflow,Ht=t),t=Ns(t,r.children),t.flags|=4096,t)}function $a(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),_i(e.return,t,n)}function Al(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function yd(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if(fe(e,t,r.children,n),r=Q.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&$a(e,n,t);else if(e.tag===19)$a(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(b(Q,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Fo(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),Al(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Fo(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}Al(t,!0,n,null,l);break;case"together":Al(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function co(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function ut(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),qt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(k(153));if(t.child!==null){for(e=t.child,n=jt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=jt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nm(e,t,n){switch(t.tag){case 3:gd(t),Nn();break;case 5:Wc(t);break;case 1:xe(t.type)&&Ro(t);break;case 4:vs(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;b(Oo,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(b(Q,Q.current&1),t.flags|=128,null):n&t.child.childLanes?vd(e,t,n):(b(Q,Q.current&1),e=ut(e,t,n),e!==null?e.sibling:null);b(Q,Q.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return yd(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),b(Q,Q.current),r)break;return null;case 22:case 23:return t.lanes=0,md(e,t,n)}return ut(e,t,n)}var _d,ji,xd,wd;_d=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ji=function(){};xd=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Mt(Ze.current);var l=null;switch(n){case"input":o=Xl(e,o),r=Xl(e,r),l=[];break;case"select":o=K({},o,{value:void 0}),r=K({},r,{value:void 0}),l=[];break;case"textarea":o=Gl(e,o),r=Gl(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Co)}ei(n,r);var i;n=null;for(u in o)if(!r.hasOwnProperty(u)&&o.hasOwnProperty(u)&&o[u]!=null)if(u==="style"){var s=o[u];for(i in s)s.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(lr.hasOwnProperty(u)?l||(l=[]):(l=l||[]).push(u,null));for(u in r){var a=r[u];if(s=o!=null?o[u]:void 0,r.hasOwnProperty(u)&&a!==s&&(a!=null||s!=null))if(u==="style")if(s){for(i in s)!s.hasOwnProperty(i)||a&&a.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in a)a.hasOwnProperty(i)&&s[i]!==a[i]&&(n||(n={}),n[i]=a[i])}else n||(l||(l=[]),l.push(u,n)),n=a;else u==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,s=s?s.__html:void 0,a!=null&&s!==a&&(l=l||[]).push(u,a)):u==="children"?typeof a!="string"&&typeof a!="number"||(l=l||[]).push(u,""+a):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(lr.hasOwnProperty(u)?(a!=null&&u==="onScroll"&&$("scroll",e),l||s===a||(l=[])):(l=l||[]).push(u,a))}n&&(l=l||[]).push("style",n);var u=l;(t.updateQueue=u)&&(t.flags|=4)}};wd=function(e,t,n,r){n!==r&&(t.flags|=4)};function $n(e,t){if(!W)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ae(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Cm(e,t,n){var r=t.pendingProps;switch(cs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ae(t),null;case 1:return xe(t.type)&&jo(),ae(t),null;case 3:return r=t.stateNode,jn(),V(_e),V(de),_s(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Xr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,$e!==null&&(Ai($e),$e=null))),ji(e,t),ae(t),null;case 5:ys(t);var o=Mt(vr.current);if(n=t.type,e!==null&&t.stateNode!=null)xd(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(k(166));return ae(t),null}if(e=Mt(Ze.current),Xr(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Je]=t,r[hr]=l,e=(t.mode&1)!==0,n){case"dialog":$("cancel",r),$("close",r);break;case"iframe":case"object":case"embed":$("load",r);break;case"video":case"audio":for(o=0;o<Kn.length;o++)$(Kn[o],r);break;case"source":$("error",r);break;case"img":case"image":case"link":$("error",r),$("load",r);break;case"details":$("toggle",r);break;case"input":Js(r,l),$("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},$("invalid",r);break;case"textarea":Zs(r,l),$("invalid",r)}ei(n,l),o=null;for(var i in l)if(l.hasOwnProperty(i)){var s=l[i];i==="children"?typeof s=="string"?r.textContent!==s&&(l.suppressHydrationWarning!==!0&&Kr(r.textContent,s,e),o=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(l.suppressHydrationWarning!==!0&&Kr(r.textContent,s,e),o=["children",""+s]):lr.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&$("scroll",r)}switch(n){case"input":br(r),Gs(r,l,!0);break;case"textarea":br(r),ea(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Co)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Xu(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Je]=t,e[hr]=r,_d(e,t,!1,!1),t.stateNode=e;e:{switch(i=ti(n,r),n){case"dialog":$("cancel",e),$("close",e),o=r;break;case"iframe":case"object":case"embed":$("load",e),o=r;break;case"video":case"audio":for(o=0;o<Kn.length;o++)$(Kn[o],e);o=r;break;case"source":$("error",e),o=r;break;case"img":case"image":case"link":$("error",e),$("load",e),o=r;break;case"details":$("toggle",e),o=r;break;case"input":Js(e,r),o=Xl(e,r),$("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=K({},r,{value:void 0}),$("invalid",e);break;case"textarea":Zs(e,r),o=Gl(e,r),$("invalid",e);break;default:o=r}ei(n,o),s=o;for(l in s)if(s.hasOwnProperty(l)){var a=s[l];l==="style"?Gu(e,a):l==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&Yu(e,a)):l==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&ir(e,a):typeof a=="number"&&ir(e,""+a):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(lr.hasOwnProperty(l)?a!=null&&l==="onScroll"&&$("scroll",e):a!=null&&Xi(e,l,a,i))}switch(n){case"input":br(e),Gs(e,r,!1);break;case"textarea":br(e),ea(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Pt(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?vn(e,!!r.multiple,l,!1):r.defaultValue!=null&&vn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Co)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ae(t),null;case 6:if(e&&t.stateNode!=null)wd(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(k(166));if(n=Mt(vr.current),Mt(Ze.current),Xr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Je]=t,(l=r.nodeValue!==n)&&(e=Ce,e!==null))switch(e.tag){case 3:Kr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Kr(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Je]=t,t.stateNode=r}return ae(t),null;case 13:if(V(Q),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(W&&Ne!==null&&t.mode&1&&!(t.flags&128))Mc(),Nn(),t.flags|=98560,l=!1;else if(l=Xr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(k(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(k(317));l[Je]=t}else Nn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ae(t),l=!1}else $e!==null&&(Ai($e),$e=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||Q.current&1?ee===0&&(ee=3):Os())),t.updateQueue!==null&&(t.flags|=4),ae(t),null);case 4:return jn(),ji(e,t),e===null&&pr(t.stateNode.containerInfo),ae(t),null;case 10:return ms(t.type._context),ae(t),null;case 17:return xe(t.type)&&jo(),ae(t),null;case 19:if(V(Q),l=t.memoizedState,l===null)return ae(t),null;if(r=(t.flags&128)!==0,i=l.rendering,i===null)if(r)$n(l,!1);else{if(ee!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Fo(e),i!==null){for(t.flags|=128,$n(l,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,i=l.alternate,i===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,l.type=i.type,e=i.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return b(Q,Q.current&1|2),t.child}e=e.sibling}l.tail!==null&&Y()>Pn&&(t.flags|=128,r=!0,$n(l,!1),t.lanes=4194304)}else{if(!r)if(e=Fo(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),$n(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!W)return ae(t),null}else 2*Y()-l.renderingStartTime>Pn&&n!==1073741824&&(t.flags|=128,r=!0,$n(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(n=l.last,n!==null?n.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Y(),t.sibling=null,n=Q.current,b(Q,r?n&1|2:n&1),t):(ae(t),null);case 22:case 23:return Ts(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Ee&1073741824&&(ae(t),t.subtreeFlags&6&&(t.flags|=8192)):ae(t),null;case 24:return null;case 25:return null}throw Error(k(156,t.tag))}function jm(e,t){switch(cs(t),t.tag){case 1:return xe(t.type)&&jo(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return jn(),V(_e),V(de),_s(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return ys(t),null;case 13:if(V(Q),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(k(340));Nn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return V(Q),null;case 4:return jn(),null;case 10:return ms(t.type._context),null;case 22:case 23:return Ts(),null;case 24:return null;default:return null}}var Gr=!1,ue=!1,Rm=typeof WeakSet=="function"?WeakSet:Set,R=null;function hn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){X(e,t,r)}else n.current=null}function Ri(e,t,n){try{n()}catch(r){X(e,t,r)}}var Va=!1;function Pm(e,t){if(di=ko,e=Cc(),as(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var i=0,s=-1,a=-1,u=0,d=0,f=e,g=null;t:for(;;){for(var w;f!==n||o!==0&&f.nodeType!==3||(s=i+o),f!==l||r!==0&&f.nodeType!==3||(a=i+r),f.nodeType===3&&(i+=f.nodeValue.length),(w=f.firstChild)!==null;)g=f,f=w;for(;;){if(f===e)break t;if(g===n&&++u===o&&(s=i),g===l&&++d===r&&(a=i),(w=f.nextSibling)!==null)break;f=g,g=f.parentNode}f=w}n=s===-1||a===-1?null:{start:s,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(fi={focusedElem:e,selectionRange:n},ko=!1,R=t;R!==null;)if(t=R,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,R=e;else for(;R!==null;){t=R;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,x=v.memoizedState,m=t.stateNode,p=m.getSnapshotBeforeUpdate(t.elementType===t.type?y:be(t.type,y),x);m.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(k(163))}}catch(S){X(t,t.return,S)}if(e=t.sibling,e!==null){e.return=t.return,R=e;break}R=t.return}return v=Va,Va=!1,v}function nr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&Ri(t,n,l)}o=o.next}while(o!==r)}}function Zo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Pi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Sd(e){var t=e.alternate;t!==null&&(e.alternate=null,Sd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Je],delete t[hr],delete t[hi],delete t[dm],delete t[fm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function kd(e){return e.tag===5||e.tag===3||e.tag===4}function Wa(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||kd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ti(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Co));else if(r!==4&&(e=e.child,e!==null))for(Ti(e,t,n),e=e.sibling;e!==null;)Ti(e,t,n),e=e.sibling}function Oi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Oi(e,t,n),e=e.sibling;e!==null;)Oi(e,t,n),e=e.sibling}var oe=null,Be=!1;function ft(e,t,n){for(n=n.child;n!==null;)Ed(e,t,n),n=n.sibling}function Ed(e,t,n){if(Ge&&typeof Ge.onCommitFiberUnmount=="function")try{Ge.onCommitFiberUnmount(Ho,n)}catch{}switch(n.tag){case 5:ue||hn(n,t);case 6:var r=oe,o=Be;oe=null,ft(e,t,n),oe=r,Be=o,oe!==null&&(Be?(e=oe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):oe.removeChild(n.stateNode));break;case 18:oe!==null&&(Be?(e=oe,n=n.stateNode,e.nodeType===8?Rl(e.parentNode,n):e.nodeType===1&&Rl(e,n),cr(e)):Rl(oe,n.stateNode));break;case 4:r=oe,o=Be,oe=n.stateNode.containerInfo,Be=!0,ft(e,t,n),oe=r,Be=o;break;case 0:case 11:case 14:case 15:if(!ue&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,i=l.destroy;l=l.tag,i!==void 0&&(l&2||l&4)&&Ri(n,t,i),o=o.next}while(o!==r)}ft(e,t,n);break;case 1:if(!ue&&(hn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){X(n,t,s)}ft(e,t,n);break;case 21:ft(e,t,n);break;case 22:n.mode&1?(ue=(r=ue)||n.memoizedState!==null,ft(e,t,n),ue=r):ft(e,t,n);break;default:ft(e,t,n)}}function Ha(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Rm),t.forEach(function(r){var o=Um.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Me(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,i=t,s=i;e:for(;s!==null;){switch(s.tag){case 5:oe=s.stateNode,Be=!1;break e;case 3:oe=s.stateNode.containerInfo,Be=!0;break e;case 4:oe=s.stateNode.containerInfo,Be=!0;break e}s=s.return}if(oe===null)throw Error(k(160));Ed(l,i,o),oe=null,Be=!1;var a=o.alternate;a!==null&&(a.return=null),o.return=null}catch(u){X(o,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Nd(t,e),t=t.sibling}function Nd(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Me(t,e),Xe(e),r&4){try{nr(3,e,e.return),Zo(3,e)}catch(y){X(e,e.return,y)}try{nr(5,e,e.return)}catch(y){X(e,e.return,y)}}break;case 1:Me(t,e),Xe(e),r&512&&n!==null&&hn(n,n.return);break;case 5:if(Me(t,e),Xe(e),r&512&&n!==null&&hn(n,n.return),e.flags&32){var o=e.stateNode;try{ir(o,"")}catch(y){X(e,e.return,y)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,i=n!==null?n.memoizedProps:l,s=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{s==="input"&&l.type==="radio"&&l.name!=null&&qu(o,l),ti(s,i);var u=ti(s,l);for(i=0;i<a.length;i+=2){var d=a[i],f=a[i+1];d==="style"?Gu(o,f):d==="dangerouslySetInnerHTML"?Yu(o,f):d==="children"?ir(o,f):Xi(o,d,f,u)}switch(s){case"input":Yl(o,l);break;case"textarea":Ku(o,l);break;case"select":var g=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var w=l.value;w!=null?vn(o,!!l.multiple,w,!1):g!==!!l.multiple&&(l.defaultValue!=null?vn(o,!!l.multiple,l.defaultValue,!0):vn(o,!!l.multiple,l.multiple?[]:"",!1))}o[hr]=l}catch(y){X(e,e.return,y)}}break;case 6:if(Me(t,e),Xe(e),r&4){if(e.stateNode===null)throw Error(k(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(y){X(e,e.return,y)}}break;case 3:if(Me(t,e),Xe(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{cr(t.containerInfo)}catch(y){X(e,e.return,y)}break;case 4:Me(t,e),Xe(e);break;case 13:Me(t,e),Xe(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(Rs=Y())),r&4&&Ha(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(ue=(u=ue)||d,Me(t,e),ue=u):Me(t,e),Xe(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(R=e,d=e.child;d!==null;){for(f=R=d;R!==null;){switch(g=R,w=g.child,g.tag){case 0:case 11:case 14:case 15:nr(4,g,g.return);break;case 1:hn(g,g.return);var v=g.stateNode;if(typeof v.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(y){X(r,n,y)}}break;case 5:hn(g,g.return);break;case 22:if(g.memoizedState!==null){qa(f);continue}}w!==null?(w.return=g,R=w):qa(f)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{o=f.stateNode,u?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(s=f.stateNode,a=f.memoizedProps.style,i=a!=null&&a.hasOwnProperty("display")?a.display:null,s.style.display=Ju("display",i))}catch(y){X(e,e.return,y)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(y){X(e,e.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Me(t,e),Xe(e),r&4&&Ha(e);break;case 21:break;default:Me(t,e),Xe(e)}}function Xe(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(kd(n)){var r=n;break e}n=n.return}throw Error(k(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(ir(o,""),r.flags&=-33);var l=Wa(e);Oi(e,l,o);break;case 3:case 4:var i=r.stateNode.containerInfo,s=Wa(e);Ti(e,s,i);break;default:throw Error(k(161))}}catch(a){X(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Tm(e,t,n){R=e,Cd(e)}function Cd(e,t,n){for(var r=(e.mode&1)!==0;R!==null;){var o=R,l=o.child;if(o.tag===22&&r){var i=o.memoizedState!==null||Gr;if(!i){var s=o.alternate,a=s!==null&&s.memoizedState!==null||ue;s=Gr;var u=ue;if(Gr=i,(ue=a)&&!u)for(R=o;R!==null;)i=R,a=i.child,i.tag===22&&i.memoizedState!==null?Ka(o):a!==null?(a.return=i,R=a):Ka(o);for(;l!==null;)R=l,Cd(l),l=l.sibling;R=o,Gr=s,ue=u}Qa(e)}else o.subtreeFlags&8772&&l!==null?(l.return=o,R=l):Qa(e)}}function Qa(e){for(;R!==null;){var t=R;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ue||Zo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ue)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:be(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&Ta(t,l,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ta(t,i,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&cr(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(k(163))}ue||t.flags&512&&Pi(t)}catch(g){X(t,t.return,g)}}if(t===e){R=null;break}if(n=t.sibling,n!==null){n.return=t.return,R=n;break}R=t.return}}function qa(e){for(;R!==null;){var t=R;if(t===e){R=null;break}var n=t.sibling;if(n!==null){n.return=t.return,R=n;break}R=t.return}}function Ka(e){for(;R!==null;){var t=R;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Zo(4,t)}catch(a){X(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(a){X(t,o,a)}}var l=t.return;try{Pi(t)}catch(a){X(t,l,a)}break;case 5:var i=t.return;try{Pi(t)}catch(a){X(t,i,a)}}}catch(a){X(t,t.return,a)}if(t===e){R=null;break}var s=t.sibling;if(s!==null){s.return=t.return,R=s;break}R=t.return}}var Om=Math.ceil,Io=ct.ReactCurrentDispatcher,Cs=ct.ReactCurrentOwner,Ae=ct.ReactCurrentBatchConfig,D=0,re=null,J=null,le=0,Ee=0,gn=Lt(0),ee=0,wr=null,qt=0,el=0,js=0,rr=null,ve=null,Rs=0,Pn=1/0,tt=null,Uo=!1,Li=null,Nt=null,Zr=!1,yt=null,Mo=0,or=0,zi=null,fo=-1,po=0;function pe(){return D&6?Y():fo!==-1?fo:fo=Y()}function Ct(e){return e.mode&1?D&2&&le!==0?le&-le:mm.transition!==null?(po===0&&(po=cc()),po):(e=U,e!==0||(e=window.event,e=e===void 0?16:vc(e.type)),e):1}function We(e,t,n,r){if(50<or)throw or=0,zi=null,Error(k(185));Nr(e,n,r),(!(D&2)||e!==re)&&(e===re&&(!(D&2)&&(el|=n),ee===4&&gt(e,le)),we(e,r),n===1&&D===0&&!(t.mode&1)&&(Pn=Y()+500,Yo&&zt()))}function we(e,t){var n=e.callbackNode;mp(e,t);var r=So(e,e===re?le:0);if(r===0)n!==null&&ra(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ra(n),t===1)e.tag===0?pm(Xa.bind(null,e)):Dc(Xa.bind(null,e)),um(function(){!(D&6)&&zt()}),n=null;else{switch(dc(r)){case 1:n=es;break;case 4:n=ac;break;case 16:n=wo;break;case 536870912:n=uc;break;default:n=wo}n=Fd(n,jd.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function jd(e,t){if(fo=-1,po=0,D&6)throw Error(k(327));var n=e.callbackNode;if(Sn()&&e.callbackNode!==n)return null;var r=So(e,e===re?le:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=bo(e,r);else{t=r;var o=D;D|=2;var l=Pd();(re!==e||le!==t)&&(tt=null,Pn=Y()+500,Bt(e,t));do try{Fm();break}catch(s){Rd(e,s)}while(!0);ps(),Io.current=l,D=o,J!==null?t=0:(re=null,le=0,t=ee)}if(t!==0){if(t===2&&(o=ii(e),o!==0&&(r=o,t=Fi(e,o))),t===1)throw n=wr,Bt(e,0),gt(e,r),we(e,Y()),n;if(t===6)gt(e,r);else{if(o=e.current.alternate,!(r&30)&&!Lm(o)&&(t=bo(e,r),t===2&&(l=ii(e),l!==0&&(r=l,t=Fi(e,l))),t===1))throw n=wr,Bt(e,0),gt(e,r),we(e,Y()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(k(345));case 2:Dt(e,ve,tt);break;case 3:if(gt(e,r),(r&130023424)===r&&(t=Rs+500-Y(),10<t)){if(So(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){pe(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=mi(Dt.bind(null,e,ve,tt),t);break}Dt(e,ve,tt);break;case 4:if(gt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var i=31-Ve(r);l=1<<i,i=t[i],i>o&&(o=i),r&=~l}if(r=o,r=Y()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Om(r/1960))-r,10<r){e.timeoutHandle=mi(Dt.bind(null,e,ve,tt),r);break}Dt(e,ve,tt);break;case 5:Dt(e,ve,tt);break;default:throw Error(k(329))}}}return we(e,Y()),e.callbackNode===n?jd.bind(null,e):null}function Fi(e,t){var n=rr;return e.current.memoizedState.isDehydrated&&(Bt(e,t).flags|=256),e=bo(e,t),e!==2&&(t=ve,ve=n,t!==null&&Ai(t)),e}function Ai(e){ve===null?ve=e:ve.push.apply(ve,e)}function Lm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!He(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function gt(e,t){for(t&=~js,t&=~el,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Ve(t),r=1<<n;e[n]=-1,t&=~r}}function Xa(e){if(D&6)throw Error(k(327));Sn();var t=So(e,0);if(!(t&1))return we(e,Y()),null;var n=bo(e,t);if(e.tag!==0&&n===2){var r=ii(e);r!==0&&(t=r,n=Fi(e,r))}if(n===1)throw n=wr,Bt(e,0),gt(e,t),we(e,Y()),n;if(n===6)throw Error(k(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Dt(e,ve,tt),we(e,Y()),null}function Ps(e,t){var n=D;D|=1;try{return e(t)}finally{D=n,D===0&&(Pn=Y()+500,Yo&&zt())}}function Kt(e){yt!==null&&yt.tag===0&&!(D&6)&&Sn();var t=D;D|=1;var n=Ae.transition,r=U;try{if(Ae.transition=null,U=1,e)return e()}finally{U=r,Ae.transition=n,D=t,!(D&6)&&zt()}}function Ts(){Ee=gn.current,V(gn)}function Bt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,am(n)),J!==null)for(n=J.return;n!==null;){var r=n;switch(cs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&jo();break;case 3:jn(),V(_e),V(de),_s();break;case 5:ys(r);break;case 4:jn();break;case 13:V(Q);break;case 19:V(Q);break;case 10:ms(r.type._context);break;case 22:case 23:Ts()}n=n.return}if(re=e,J=e=jt(e.current,null),le=Ee=t,ee=0,wr=null,js=el=qt=0,ve=rr=null,Ut!==null){for(t=0;t<Ut.length;t++)if(n=Ut[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var i=l.next;l.next=o,r.next=i}n.pending=r}Ut=null}return e}function Rd(e,t){do{var n=J;try{if(ps(),ao.current=Do,Ao){for(var r=q.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Ao=!1}if(Qt=0,ne=Z=q=null,tr=!1,yr=0,Cs.current=null,n===null||n.return===null){ee=1,wr=t,J=null;break}e:{var l=e,i=n.return,s=n,a=t;if(t=le,s.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var u=a,d=s,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var g=d.alternate;g?(d.updateQueue=g.updateQueue,d.memoizedState=g.memoizedState,d.lanes=g.lanes):(d.updateQueue=null,d.memoizedState=null)}var w=Da(i);if(w!==null){w.flags&=-257,Ia(w,i,s,l,t),w.mode&1&&Aa(l,u,t),t=w,a=u;var v=t.updateQueue;if(v===null){var y=new Set;y.add(a),t.updateQueue=y}else v.add(a);break e}else{if(!(t&1)){Aa(l,u,t),Os();break e}a=Error(k(426))}}else if(W&&s.mode&1){var x=Da(i);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Ia(x,i,s,l,t),ds(Rn(a,s));break e}}l=a=Rn(a,s),ee!==4&&(ee=2),rr===null?rr=[l]:rr.push(l),l=i;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var m=dd(l,a,t);Pa(l,m);break e;case 1:s=a;var p=l.type,h=l.stateNode;if(!(l.flags&128)&&(typeof p.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Nt===null||!Nt.has(h)))){l.flags|=65536,t&=-t,l.lanes|=t;var S=fd(l,s,t);Pa(l,S);break e}}l=l.return}while(l!==null)}Od(n)}catch(N){t=N,J===n&&n!==null&&(J=n=n.return);continue}break}while(!0)}function Pd(){var e=Io.current;return Io.current=Do,e===null?Do:e}function Os(){(ee===0||ee===3||ee===2)&&(ee=4),re===null||!(qt&268435455)&&!(el&268435455)||gt(re,le)}function bo(e,t){var n=D;D|=2;var r=Pd();(re!==e||le!==t)&&(tt=null,Bt(e,t));do try{zm();break}catch(o){Rd(e,o)}while(!0);if(ps(),D=n,Io.current=r,J!==null)throw Error(k(261));return re=null,le=0,ee}function zm(){for(;J!==null;)Td(J)}function Fm(){for(;J!==null&&!lp();)Td(J)}function Td(e){var t=zd(e.alternate,e,Ee);e.memoizedProps=e.pendingProps,t===null?Od(e):J=t,Cs.current=null}function Od(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=jm(n,t),n!==null){n.flags&=32767,J=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ee=6,J=null;return}}else if(n=Cm(n,t,Ee),n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ee===0&&(ee=5)}function Dt(e,t,n){var r=U,o=Ae.transition;try{Ae.transition=null,U=1,Am(e,t,n,r)}finally{Ae.transition=o,U=r}return null}function Am(e,t,n,r){do Sn();while(yt!==null);if(D&6)throw Error(k(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(k(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(hp(e,l),e===re&&(J=re=null,le=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Zr||(Zr=!0,Fd(wo,function(){return Sn(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=Ae.transition,Ae.transition=null;var i=U;U=1;var s=D;D|=4,Cs.current=null,Pm(e,n),Nd(n,e),tm(fi),ko=!!di,fi=di=null,e.current=n,Tm(n),ip(),D=s,U=i,Ae.transition=l}else e.current=n;if(Zr&&(Zr=!1,yt=e,Mo=o),l=e.pendingLanes,l===0&&(Nt=null),up(n.stateNode),we(e,Y()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Uo)throw Uo=!1,e=Li,Li=null,e;return Mo&1&&e.tag!==0&&Sn(),l=e.pendingLanes,l&1?e===zi?or++:(or=0,zi=e):or=0,zt(),null}function Sn(){if(yt!==null){var e=dc(Mo),t=Ae.transition,n=U;try{if(Ae.transition=null,U=16>e?16:e,yt===null)var r=!1;else{if(e=yt,yt=null,Mo=0,D&6)throw Error(k(331));var o=D;for(D|=4,R=e.current;R!==null;){var l=R,i=l.child;if(R.flags&16){var s=l.deletions;if(s!==null){for(var a=0;a<s.length;a++){var u=s[a];for(R=u;R!==null;){var d=R;switch(d.tag){case 0:case 11:case 15:nr(8,d,l)}var f=d.child;if(f!==null)f.return=d,R=f;else for(;R!==null;){d=R;var g=d.sibling,w=d.return;if(Sd(d),d===u){R=null;break}if(g!==null){g.return=w,R=g;break}R=w}}}var v=l.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var x=y.sibling;y.sibling=null,y=x}while(y!==null)}}R=l}}if(l.subtreeFlags&2064&&i!==null)i.return=l,R=i;else e:for(;R!==null;){if(l=R,l.flags&2048)switch(l.tag){case 0:case 11:case 15:nr(9,l,l.return)}var m=l.sibling;if(m!==null){m.return=l.return,R=m;break e}R=l.return}}var p=e.current;for(R=p;R!==null;){i=R;var h=i.child;if(i.subtreeFlags&2064&&h!==null)h.return=i,R=h;else e:for(i=p;R!==null;){if(s=R,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:Zo(9,s)}}catch(N){X(s,s.return,N)}if(s===i){R=null;break e}var S=s.sibling;if(S!==null){S.return=s.return,R=S;break e}R=s.return}}if(D=o,zt(),Ge&&typeof Ge.onPostCommitFiberRoot=="function")try{Ge.onPostCommitFiberRoot(Ho,e)}catch{}r=!0}return r}finally{U=n,Ae.transition=t}}return!1}function Ya(e,t,n){t=Rn(n,t),t=dd(e,t,1),e=Et(e,t,1),t=pe(),e!==null&&(Nr(e,1,t),we(e,t))}function X(e,t,n){if(e.tag===3)Ya(e,e,n);else for(;t!==null;){if(t.tag===3){Ya(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Nt===null||!Nt.has(r))){e=Rn(n,e),e=fd(t,e,1),t=Et(t,e,1),e=pe(),t!==null&&(Nr(t,1,e),we(t,e));break}}t=t.return}}function Dm(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=pe(),e.pingedLanes|=e.suspendedLanes&n,re===e&&(le&n)===n&&(ee===4||ee===3&&(le&130023424)===le&&500>Y()-Rs?Bt(e,0):js|=n),we(e,t)}function Ld(e,t){t===0&&(e.mode&1?(t=Vr,Vr<<=1,!(Vr&130023424)&&(Vr=4194304)):t=1);var n=pe();e=at(e,t),e!==null&&(Nr(e,t,n),we(e,n))}function Im(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ld(e,n)}function Um(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(k(314))}r!==null&&r.delete(t),Ld(e,n)}var zd;zd=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||_e.current)ye=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ye=!1,Nm(e,t,n);ye=!!(e.flags&131072)}else ye=!1,W&&t.flags&1048576&&Ic(t,To,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;co(e,t),e=t.pendingProps;var o=En(t,de.current);wn(t,n),o=ws(null,t,r,e,o,n);var l=Ss();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,xe(r)?(l=!0,Ro(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,gs(t),o.updater=Go,t.stateNode=o,o._reactInternals=t,wi(t,r,e,n),t=Ei(null,t,r,!0,l,n)):(t.tag=0,W&&l&&us(t),fe(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(co(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=bm(r),e=be(r,e),o){case 0:t=ki(null,t,r,e,n);break e;case 1:t=ba(null,t,r,e,n);break e;case 11:t=Ua(null,t,r,e,n);break e;case 14:t=Ma(null,t,r,be(r.type,e),n);break e}throw Error(k(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:be(r,o),ki(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:be(r,o),ba(e,t,r,o,n);case 3:e:{if(gd(t),e===null)throw Error(k(387));r=t.pendingProps,l=t.memoizedState,o=l.element,Vc(e,t),zo(t,r,null,n);var i=t.memoizedState;if(r=i.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=Rn(Error(k(423)),t),t=Ba(e,t,r,n,o);break e}else if(r!==o){o=Rn(Error(k(424)),t),t=Ba(e,t,r,n,o);break e}else for(Ne=kt(t.stateNode.containerInfo.firstChild),Ce=t,W=!0,$e=null,n=Bc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Nn(),r===o){t=ut(e,t,n);break e}fe(e,t,r,n)}t=t.child}return t;case 5:return Wc(t),e===null&&yi(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,i=o.children,pi(r,o)?i=null:l!==null&&pi(r,l)&&(t.flags|=32),hd(e,t),fe(e,t,i,n),t.child;case 6:return e===null&&yi(t),null;case 13:return vd(e,t,n);case 4:return vs(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Cn(t,null,r,n):fe(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:be(r,o),Ua(e,t,r,o,n);case 7:return fe(e,t,t.pendingProps,n),t.child;case 8:return fe(e,t,t.pendingProps.children,n),t.child;case 12:return fe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,i=o.value,b(Oo,r._currentValue),r._currentValue=i,l!==null)if(He(l.value,i)){if(l.children===o.children&&!_e.current){t=ut(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var s=l.dependencies;if(s!==null){i=l.child;for(var a=s.firstContext;a!==null;){if(a.context===r){if(l.tag===1){a=lt(-1,n&-n),a.tag=2;var u=l.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?a.next=a:(a.next=d.next,d.next=a),u.pending=a}}l.lanes|=n,a=l.alternate,a!==null&&(a.lanes|=n),_i(l.return,n,t),s.lanes|=n;break}a=a.next}}else if(l.tag===10)i=l.type===t.type?null:l.child;else if(l.tag===18){if(i=l.return,i===null)throw Error(k(341));i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),_i(i,n,t),i=l.sibling}else i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===t){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}fe(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,wn(t,n),o=De(o),r=r(o),t.flags|=1,fe(e,t,r,n),t.child;case 14:return r=t.type,o=be(r,t.pendingProps),o=be(r.type,o),Ma(e,t,r,o,n);case 15:return pd(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:be(r,o),co(e,t),t.tag=1,xe(r)?(e=!0,Ro(t)):e=!1,wn(t,n),cd(t,r,o),wi(t,r,o,n),Ei(null,t,r,!0,e,n);case 19:return yd(e,t,n);case 22:return md(e,t,n)}throw Error(k(156,t.tag))};function Fd(e,t){return sc(e,t)}function Mm(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fe(e,t,n,r){return new Mm(e,t,n,r)}function Ls(e){return e=e.prototype,!(!e||!e.isReactComponent)}function bm(e){if(typeof e=="function")return Ls(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ji)return 11;if(e===Gi)return 14}return 2}function jt(e,t){var n=e.alternate;return n===null?(n=Fe(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function mo(e,t,n,r,o,l){var i=2;if(r=e,typeof e=="function")Ls(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case ln:return $t(n.children,o,l,t);case Yi:i=8,o|=8;break;case Hl:return e=Fe(12,n,t,o|2),e.elementType=Hl,e.lanes=l,e;case Ql:return e=Fe(13,n,t,o),e.elementType=Ql,e.lanes=l,e;case ql:return e=Fe(19,n,t,o),e.elementType=ql,e.lanes=l,e;case Wu:return tl(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case $u:i=10;break e;case Vu:i=9;break e;case Ji:i=11;break e;case Gi:i=14;break e;case pt:i=16,r=null;break e}throw Error(k(130,e==null?e:typeof e,""))}return t=Fe(i,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function $t(e,t,n,r){return e=Fe(7,e,r,t),e.lanes=n,e}function tl(e,t,n,r){return e=Fe(22,e,r,t),e.elementType=Wu,e.lanes=n,e.stateNode={isHidden:!1},e}function Dl(e,t,n){return e=Fe(6,e,null,t),e.lanes=n,e}function Il(e,t,n){return t=Fe(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Bm(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=vl(0),this.expirationTimes=vl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function zs(e,t,n,r,o,l,i,s,a){return e=new Bm(e,t,n,s,a),t===1?(t=1,l===!0&&(t|=8)):t=0,l=Fe(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},gs(l),e}function $m(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:on,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Ad(e){if(!e)return Tt;e=e._reactInternals;e:{if(Jt(e)!==e||e.tag!==1)throw Error(k(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(k(171))}if(e.tag===1){var n=e.type;if(xe(n))return Ac(e,n,t)}return t}function Dd(e,t,n,r,o,l,i,s,a){return e=zs(n,r,!0,e,o,l,i,s,a),e.context=Ad(null),n=e.current,r=pe(),o=Ct(n),l=lt(r,o),l.callback=t??null,Et(n,l,o),e.current.lanes=o,Nr(e,o,r),we(e,r),e}function nl(e,t,n,r){var o=t.current,l=pe(),i=Ct(o);return n=Ad(n),t.context===null?t.context=n:t.pendingContext=n,t=lt(l,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Et(o,t,i),e!==null&&(We(e,o,i,l),so(e,o,i)),i}function Bo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ja(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Fs(e,t){Ja(e,t),(e=e.alternate)&&Ja(e,t)}function Vm(){return null}var Id=typeof reportError=="function"?reportError:function(e){console.error(e)};function As(e){this._internalRoot=e}rl.prototype.render=As.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(k(409));nl(e,t,null,null)};rl.prototype.unmount=As.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Kt(function(){nl(null,e,null,null)}),t[st]=null}};function rl(e){this._internalRoot=e}rl.prototype.unstable_scheduleHydration=function(e){if(e){var t=mc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ht.length&&t!==0&&t<ht[n].priority;n++);ht.splice(n,0,e),n===0&&gc(e)}};function Ds(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ol(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ga(){}function Wm(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var u=Bo(i);l.call(u)}}var i=Dd(t,r,e,0,null,!1,!1,"",Ga);return e._reactRootContainer=i,e[st]=i.current,pr(e.nodeType===8?e.parentNode:e),Kt(),i}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var s=r;r=function(){var u=Bo(a);s.call(u)}}var a=zs(e,0,!1,null,null,!1,!1,"",Ga);return e._reactRootContainer=a,e[st]=a.current,pr(e.nodeType===8?e.parentNode:e),Kt(function(){nl(t,a,n,r)}),a}function ll(e,t,n,r,o){var l=n._reactRootContainer;if(l){var i=l;if(typeof o=="function"){var s=o;o=function(){var a=Bo(i);s.call(a)}}nl(t,i,e,o)}else i=Wm(n,t,e,o,r);return Bo(i)}fc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=qn(t.pendingLanes);n!==0&&(ts(t,n|1),we(t,Y()),!(D&6)&&(Pn=Y()+500,zt()))}break;case 13:Kt(function(){var r=at(e,1);if(r!==null){var o=pe();We(r,e,1,o)}}),Fs(e,1)}};ns=function(e){if(e.tag===13){var t=at(e,134217728);if(t!==null){var n=pe();We(t,e,134217728,n)}Fs(e,134217728)}};pc=function(e){if(e.tag===13){var t=Ct(e),n=at(e,t);if(n!==null){var r=pe();We(n,e,t,r)}Fs(e,t)}};mc=function(){return U};hc=function(e,t){var n=U;try{return U=e,t()}finally{U=n}};ri=function(e,t,n){switch(t){case"input":if(Yl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Xo(r);if(!o)throw Error(k(90));Qu(r),Yl(r,o)}}}break;case"textarea":Ku(e,n);break;case"select":t=n.value,t!=null&&vn(e,!!n.multiple,t,!1)}};tc=Ps;nc=Kt;var Hm={usingClientEntryPoint:!1,Events:[jr,cn,Xo,Zu,ec,Ps]},Vn={findFiberByHostInstance:It,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Qm={bundleType:Vn.bundleType,version:Vn.version,rendererPackageName:Vn.rendererPackageName,rendererConfig:Vn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ct.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=lc(e),e===null?null:e.stateNode},findFiberByHostInstance:Vn.findFiberByHostInstance||Vm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var eo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!eo.isDisabled&&eo.supportsFiber)try{Ho=eo.inject(Qm),Ge=eo}catch{}}Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Hm;Re.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ds(t))throw Error(k(200));return $m(e,t,null,n)};Re.createRoot=function(e,t){if(!Ds(e))throw Error(k(299));var n=!1,r="",o=Id;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=zs(e,1,!1,null,null,n,!1,r,o),e[st]=t.current,pr(e.nodeType===8?e.parentNode:e),new As(t)};Re.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=lc(t),e=e===null?null:e.stateNode,e};Re.flushSync=function(e){return Kt(e)};Re.hydrate=function(e,t,n){if(!ol(t))throw Error(k(200));return ll(null,e,t,!0,n)};Re.hydrateRoot=function(e,t,n){if(!Ds(e))throw Error(k(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",i=Id;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=Dd(t,null,e,1,n??null,o,!1,l,i),e[st]=t.current,pr(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new rl(t)};Re.render=function(e,t,n){if(!ol(t))throw Error(k(200));return ll(null,e,t,!1,n)};Re.unmountComponentAtNode=function(e){if(!ol(e))throw Error(k(40));return e._reactRootContainer?(Kt(function(){ll(null,null,e,!1,function(){e._reactRootContainer=null,e[st]=null})}),!0):!1};Re.unstable_batchedUpdates=Ps;Re.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ol(n))throw Error(k(200));if(e==null||e._reactInternals===void 0)throw Error(k(38));return ll(e,t,n,!1,r)};Re.version="18.3.1-next-f1338f8080-20240426";function Ud(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ud)}catch(e){console.error(e)}}Ud(),Uu.exports=Re;var qm=Uu.exports,Za=qm;Vl.createRoot=Za.createRoot,Vl.hydrateRoot=Za.hydrateRoot;/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Sr(){return Sr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Sr.apply(this,arguments)}var _t;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(_t||(_t={}));const eu="popstate";function Km(e){e===void 0&&(e={});function t(r,o){let{pathname:l,search:i,hash:s}=r.location;return Di("",{pathname:l,search:i,hash:s},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(r,o){return typeof o=="string"?o:$o(o)}return Ym(t,n,null,e)}function G(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Is(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Xm(){return Math.random().toString(36).substr(2,8)}function tu(e,t){return{usr:e.state,key:e.key,idx:t}}function Di(e,t,n,r){return n===void 0&&(n=null),Sr({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Fn(t):t,{state:n,key:t&&t.key||r||Xm()})}function $o(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function Fn(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function Ym(e,t,n,r){r===void 0&&(r={});let{window:o=document.defaultView,v5Compat:l=!1}=r,i=o.history,s=_t.Pop,a=null,u=d();u==null&&(u=0,i.replaceState(Sr({},i.state,{idx:u}),""));function d(){return(i.state||{idx:null}).idx}function f(){s=_t.Pop;let x=d(),m=x==null?null:x-u;u=x,a&&a({action:s,location:y.location,delta:m})}function g(x,m){s=_t.Push;let p=Di(y.location,x,m);u=d()+1;let h=tu(p,u),S=y.createHref(p);try{i.pushState(h,"",S)}catch(N){if(N instanceof DOMException&&N.name==="DataCloneError")throw N;o.location.assign(S)}l&&a&&a({action:s,location:y.location,delta:1})}function w(x,m){s=_t.Replace;let p=Di(y.location,x,m);u=d();let h=tu(p,u),S=y.createHref(p);i.replaceState(h,"",S),l&&a&&a({action:s,location:y.location,delta:0})}function v(x){let m=o.location.origin!=="null"?o.location.origin:o.location.href,p=typeof x=="string"?x:$o(x);return p=p.replace(/ $/,"%20"),G(m,"No window.location.(origin|href) available to create URL for href: "+p),new URL(p,m)}let y={get action(){return s},get location(){return e(o,i)},listen(x){if(a)throw new Error("A history only accepts one active listener");return o.addEventListener(eu,f),a=x,()=>{o.removeEventListener(eu,f),a=null}},createHref(x){return t(o,x)},createURL:v,encodeLocation(x){let m=v(x);return{pathname:m.pathname,search:m.search,hash:m.hash}},push:g,replace:w,go(x){return i.go(x)}};return y}var nu;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(nu||(nu={}));function Jm(e,t,n){return n===void 0&&(n="/"),Gm(e,t,n)}function Gm(e,t,n,r){let o=typeof t=="string"?Fn(t):t,l=Us(o.pathname||"/",n);if(l==null)return null;let i=Md(e);Zm(i);let s=null;for(let a=0;s==null&&a<i.length;++a){let u=dh(l);s=ah(i[a],u)}return s}function Md(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let o=(l,i,s)=>{let a={relativePath:s===void 0?l.path||"":s,caseSensitive:l.caseSensitive===!0,childrenIndex:i,route:l};a.relativePath.startsWith("/")&&(G(a.relativePath.startsWith(r),'Absolute route path "'+a.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),a.relativePath=a.relativePath.slice(r.length));let u=Rt([r,a.relativePath]),d=n.concat(a);l.children&&l.children.length>0&&(G(l.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),Md(l.children,t,d,u)),!(l.path==null&&!l.index)&&t.push({path:u,score:ih(u,l.index),routesMeta:d})};return e.forEach((l,i)=>{var s;if(l.path===""||!((s=l.path)!=null&&s.includes("?")))o(l,i);else for(let a of bd(l.path))o(l,i,a)}),t}function bd(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,o=n.endsWith("?"),l=n.replace(/\?$/,"");if(r.length===0)return o?[l,""]:[l];let i=bd(r.join("/")),s=[];return s.push(...i.map(a=>a===""?l:[l,a].join("/"))),o&&s.push(...i),s.map(a=>e.startsWith("/")&&a===""?"/":a)}function Zm(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:sh(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const eh=/^:[\w-]+$/,th=3,nh=2,rh=1,oh=10,lh=-2,ru=e=>e==="*";function ih(e,t){let n=e.split("/"),r=n.length;return n.some(ru)&&(r+=lh),t&&(r+=nh),n.filter(o=>!ru(o)).reduce((o,l)=>o+(eh.test(l)?th:l===""?rh:oh),r)}function sh(e,t){return e.length===t.length&&e.slice(0,-1).every((r,o)=>r===t[o])?e[e.length-1]-t[t.length-1]:0}function ah(e,t,n){let{routesMeta:r}=e,o={},l="/",i=[];for(let s=0;s<r.length;++s){let a=r[s],u=s===r.length-1,d=l==="/"?t:t.slice(l.length)||"/",f=uh({path:a.relativePath,caseSensitive:a.caseSensitive,end:u},d),g=a.route;if(!f)return null;Object.assign(o,f.params),i.push({params:o,pathname:Rt([l,f.pathname]),pathnameBase:gh(Rt([l,f.pathnameBase])),route:g}),f.pathnameBase!=="/"&&(l=Rt([l,f.pathnameBase]))}return i}function uh(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=ch(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let l=o[0],i=l.replace(/(.)\/+$/,"$1"),s=o.slice(1);return{params:r.reduce((u,d,f)=>{let{paramName:g,isOptional:w}=d;if(g==="*"){let y=s[f]||"";i=l.slice(0,l.length-y.length).replace(/(.)\/+$/,"$1")}const v=s[f];return w&&!v?u[g]=void 0:u[g]=(v||"").replace(/%2F/g,"/"),u},{}),pathname:l,pathnameBase:i,pattern:e}}function ch(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Is(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(i,s,a)=>(r.push({paramName:s,isOptional:a!=null}),a?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),r]}function dh(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Is(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function Us(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}const fh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ph=e=>fh.test(e);function mh(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:o=""}=typeof e=="string"?Fn(e):e,l;if(n)if(ph(n))l=n;else{if(n.includes("//")){let i=n;n=n.replace(/\/\/+/g,"/"),Is(!1,"Pathnames cannot have embedded double slashes - normalizing "+(i+" -> "+n))}n.startsWith("/")?l=ou(n.substring(1),"/"):l=ou(n,t)}else l=t;return{pathname:l,search:vh(r),hash:yh(o)}}function ou(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function Ul(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function hh(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Bd(e,t){let n=hh(e);return t?n.map((r,o)=>o===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function $d(e,t,n,r){r===void 0&&(r=!1);let o;typeof e=="string"?o=Fn(e):(o=Sr({},e),G(!o.pathname||!o.pathname.includes("?"),Ul("?","pathname","search",o)),G(!o.pathname||!o.pathname.includes("#"),Ul("#","pathname","hash",o)),G(!o.search||!o.search.includes("#"),Ul("#","search","hash",o)));let l=e===""||o.pathname==="",i=l?"/":o.pathname,s;if(i==null)s=n;else{let f=t.length-1;if(!r&&i.startsWith("..")){let g=i.split("/");for(;g[0]==="..";)g.shift(),f-=1;o.pathname=g.join("/")}s=f>=0?t[f]:"/"}let a=mh(o,s),u=i&&i!=="/"&&i.endsWith("/"),d=(l||i===".")&&n.endsWith("/");return!a.pathname.endsWith("/")&&(u||d)&&(a.pathname+="/"),a}const Rt=e=>e.join("/").replace(/\/\/+/g,"/"),gh=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),vh=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,yh=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function _h(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Vd=["post","put","patch","delete"];new Set(Vd);const xh=["get",...Vd];new Set(xh);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function kr(){return kr=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},kr.apply(this,arguments)}const Ms=E.createContext(null),wh=E.createContext(null),Gt=E.createContext(null),il=E.createContext(null),Zt=E.createContext({outlet:null,matches:[],isDataRoute:!1}),Wd=E.createContext(null);function Sh(e,t){let{relative:n}=t===void 0?{}:t;Pr()||G(!1);let{basename:r,navigator:o}=E.useContext(Gt),{hash:l,pathname:i,search:s}=Qd(e,{relative:n}),a=i;return r!=="/"&&(a=i==="/"?r:Rt([r,i])),o.createHref({pathname:a,search:s,hash:l})}function Pr(){return E.useContext(il)!=null}function Tr(){return Pr()||G(!1),E.useContext(il).location}function Hd(e){E.useContext(Gt).static||E.useLayoutEffect(e)}function kh(){let{isDataRoute:e}=E.useContext(Zt);return e?Dh():Eh()}function Eh(){Pr()||G(!1);let e=E.useContext(Ms),{basename:t,future:n,navigator:r}=E.useContext(Gt),{matches:o}=E.useContext(Zt),{pathname:l}=Tr(),i=JSON.stringify(Bd(o,n.v7_relativeSplatPath)),s=E.useRef(!1);return Hd(()=>{s.current=!0}),E.useCallback(function(u,d){if(d===void 0&&(d={}),!s.current)return;if(typeof u=="number"){r.go(u);return}let f=$d(u,JSON.parse(i),l,d.relative==="path");e==null&&t!=="/"&&(f.pathname=f.pathname==="/"?t:Rt([t,f.pathname])),(d.replace?r.replace:r.push)(f,d.state,d)},[t,r,i,l,e])}function Qd(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=E.useContext(Gt),{matches:o}=E.useContext(Zt),{pathname:l}=Tr(),i=JSON.stringify(Bd(o,r.v7_relativeSplatPath));return E.useMemo(()=>$d(e,JSON.parse(i),l,n==="path"),[e,i,l,n])}function Nh(e,t){return Ch(e,t)}function Ch(e,t,n,r){Pr()||G(!1);let{navigator:o}=E.useContext(Gt),{matches:l}=E.useContext(Zt),i=l[l.length-1],s=i?i.params:{};i&&i.pathname;let a=i?i.pathnameBase:"/";i&&i.route;let u=Tr(),d;if(t){var f;let x=typeof t=="string"?Fn(t):t;a==="/"||(f=x.pathname)!=null&&f.startsWith(a)||G(!1),d=x}else d=u;let g=d.pathname||"/",w=g;if(a!=="/"){let x=a.replace(/^\//,"").split("/");w="/"+g.replace(/^\//,"").split("/").slice(x.length).join("/")}let v=Jm(e,{pathname:w}),y=Oh(v&&v.map(x=>Object.assign({},x,{params:Object.assign({},s,x.params),pathname:Rt([a,o.encodeLocation?o.encodeLocation(x.pathname).pathname:x.pathname]),pathnameBase:x.pathnameBase==="/"?a:Rt([a,o.encodeLocation?o.encodeLocation(x.pathnameBase).pathname:x.pathnameBase])})),l,n,r);return t&&y?E.createElement(il.Provider,{value:{location:kr({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:_t.Pop}},y):y}function jh(){let e=Ah(),t=_h(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return E.createElement(E.Fragment,null,E.createElement("h2",null,"Unexpected Application Error!"),E.createElement("h3",{style:{fontStyle:"italic"}},t),n?E.createElement("pre",{style:o},n):null,null)}const Rh=E.createElement(jh,null);class Ph extends E.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?E.createElement(Zt.Provider,{value:this.props.routeContext},E.createElement(Wd.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Th(e){let{routeContext:t,match:n,children:r}=e,o=E.useContext(Ms);return o&&o.static&&o.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=n.route.id),E.createElement(Zt.Provider,{value:t},r)}function Oh(e,t,n,r){var o;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var l;if(!n)return null;if(n.errors)e=n.matches;else if((l=r)!=null&&l.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let i=e,s=(o=n)==null?void 0:o.errors;if(s!=null){let d=i.findIndex(f=>f.route.id&&(s==null?void 0:s[f.route.id])!==void 0);d>=0||G(!1),i=i.slice(0,Math.min(i.length,d+1))}let a=!1,u=-1;if(n&&r&&r.v7_partialHydration)for(let d=0;d<i.length;d++){let f=i[d];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(u=d),f.route.id){let{loaderData:g,errors:w}=n,v=f.route.loader&&g[f.route.id]===void 0&&(!w||w[f.route.id]===void 0);if(f.route.lazy||v){a=!0,u>=0?i=i.slice(0,u+1):i=[i[0]];break}}}return i.reduceRight((d,f,g)=>{let w,v=!1,y=null,x=null;n&&(w=s&&f.route.id?s[f.route.id]:void 0,y=f.route.errorElement||Rh,a&&(u<0&&g===0?(Ih("route-fallback"),v=!0,x=null):u===g&&(v=!0,x=f.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,g+1)),p=()=>{let h;return w?h=y:v?h=x:f.route.Component?h=E.createElement(f.route.Component,null):f.route.element?h=f.route.element:h=d,E.createElement(Th,{match:f,routeContext:{outlet:d,matches:m,isDataRoute:n!=null},children:h})};return n&&(f.route.ErrorBoundary||f.route.errorElement||g===0)?E.createElement(Ph,{location:n.location,revalidation:n.revalidation,component:y,error:w,children:p(),routeContext:{outlet:null,matches:m,isDataRoute:!0}}):p()},null)}var qd=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(qd||{}),Kd=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Kd||{});function Lh(e){let t=E.useContext(Ms);return t||G(!1),t}function zh(e){let t=E.useContext(wh);return t||G(!1),t}function Fh(e){let t=E.useContext(Zt);return t||G(!1),t}function Xd(e){let t=Fh(),n=t.matches[t.matches.length-1];return n.route.id||G(!1),n.route.id}function Ah(){var e;let t=E.useContext(Wd),n=zh(),r=Xd();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function Dh(){let{router:e}=Lh(qd.UseNavigateStable),t=Xd(Kd.UseNavigateStable),n=E.useRef(!1);return Hd(()=>{n.current=!0}),E.useCallback(function(o,l){l===void 0&&(l={}),n.current&&(typeof o=="number"?e.navigate(o):e.navigate(o,kr({fromRouteId:t},l)))},[e,t])}const lu={};function Ih(e,t,n){lu[e]||(lu[e]=!0)}function Uh(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Xn(e){G(!1)}function Mh(e){let{basename:t="/",children:n=null,location:r,navigationType:o=_t.Pop,navigator:l,static:i=!1,future:s}=e;Pr()&&G(!1);let a=t.replace(/^\/*/,"/"),u=E.useMemo(()=>({basename:a,navigator:l,static:i,future:kr({v7_relativeSplatPath:!1},s)}),[a,s,l,i]);typeof r=="string"&&(r=Fn(r));let{pathname:d="/",search:f="",hash:g="",state:w=null,key:v="default"}=r,y=E.useMemo(()=>{let x=Us(d,a);return x==null?null:{location:{pathname:x,search:f,hash:g,state:w,key:v},navigationType:o}},[a,d,f,g,w,v,o]);return y==null?null:E.createElement(Gt.Provider,{value:u},E.createElement(il.Provider,{children:n,value:y}))}function bh(e){let{children:t,location:n}=e;return Nh(Ii(t),n)}new Promise(()=>{});function Ii(e,t){t===void 0&&(t=[]);let n=[];return E.Children.forEach(e,(r,o)=>{if(!E.isValidElement(r))return;let l=[...t,o];if(r.type===E.Fragment){n.push.apply(n,Ii(r.props.children,l));return}r.type!==Xn&&G(!1),!r.props.index||!r.props.children||G(!1);let i={id:r.props.id||l.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(i.children=Ii(r.props.children,l)),n.push(i)}),n}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ui(){return Ui=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ui.apply(this,arguments)}function Bh(e,t){if(e==null)return{};var n={},r=Object.keys(e),o,l;for(l=0;l<r.length;l++)o=r[l],!(t.indexOf(o)>=0)&&(n[o]=e[o]);return n}function $h(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Vh(e,t){return e.button===0&&(!t||t==="_self")&&!$h(e)}const Wh=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Hh="6";try{window.__reactRouterVersion=Hh}catch{}const Qh="startTransition",iu=Df[Qh];function qh(e){let{basename:t,children:n,future:r,window:o}=e,l=E.useRef();l.current==null&&(l.current=Km({window:o,v5Compat:!0}));let i=l.current,[s,a]=E.useState({action:i.action,location:i.location}),{v7_startTransition:u}=r||{},d=E.useCallback(f=>{u&&iu?iu(()=>a(f)):a(f)},[a,u]);return E.useLayoutEffect(()=>i.listen(d),[i,d]),E.useEffect(()=>Uh(r),[r]),E.createElement(Mh,{basename:t,children:n,location:s.location,navigationType:s.action,navigator:i,future:r})}const Kh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Xh=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,et=E.forwardRef(function(t,n){let{onClick:r,relative:o,reloadDocument:l,replace:i,state:s,target:a,to:u,preventScrollReset:d,viewTransition:f}=t,g=Bh(t,Wh),{basename:w}=E.useContext(Gt),v,y=!1;if(typeof u=="string"&&Xh.test(u)&&(v=u,Kh))try{let h=new URL(window.location.href),S=u.startsWith("//")?new URL(h.protocol+u):new URL(u),N=Us(S.pathname,w);S.origin===h.origin&&N!=null?u=N+S.search+S.hash:y=!0}catch{}let x=Sh(u,{relative:o}),m=Yh(u,{replace:i,state:s,target:a,preventScrollReset:d,relative:o,viewTransition:f});function p(h){r&&r(h),h.defaultPrevented||m(h)}return E.createElement("a",Ui({},g,{href:v||x,onClick:y||l?r:p,ref:n,target:a}))});var su;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(su||(su={}));var au;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(au||(au={}));function Yh(e,t){let{target:n,replace:r,state:o,preventScrollReset:l,relative:i,viewTransition:s}=t===void 0?{}:t,a=kh(),u=Tr(),d=Qd(e,{relative:i});return E.useCallback(f=>{if(Vh(f,n)){f.preventDefault();let g=r!==void 0?r:$o(u)===$o(d);a(e,{replace:g,state:o,preventScrollReset:l,relative:i,viewTransition:s})}},[u,a,d,r,o,n,e,l,i,s])}function Jh(){const[e,t]=E.useState(!1),[n,r]=E.useState(!1),o=Tr();E.useEffect(()=>{const i=()=>{t(window.scrollY>50)};return window.addEventListener("scroll",i),()=>window.removeEventListener("scroll",i)},[]),E.useEffect(()=>{r(!1)},[o]);const l=[{to:"/",label:"Home"},{to:"/products",label:"Products"},{to:"/about",label:"About"},{to:"/contact",label:"Contact"}];return c.jsxs("nav",{className:`navbar ${e?"navbar--scrolled":""}`,children:[c.jsxs("div",{className:"navbar__container",children:[c.jsx(et,{to:"/",className:"navbar__logo",children:c.jsx("span",{className:"navbar__logo-text",children:"Velmoree"})}),c.jsx("ul",{className:"navbar__links",children:l.map(({to:i,label:s})=>c.jsx("li",{children:c.jsx(et,{to:i,className:`navbar__link ${o.pathname===i?"navbar__link--active":""}`,children:s})},i))}),c.jsx("button",{className:"navbar__mobile-toggle",onClick:()=>r(!n),"aria-label":"Toggle menu",children:c.jsxs("span",{className:`navbar__hamburger ${n?"navbar__hamburger--open":""}`,children:[c.jsx("span",{}),c.jsx("span",{}),c.jsx("span",{})]})})]}),c.jsx("div",{className:`navbar__mobile-menu ${n?"navbar__mobile-menu--open":""}`,children:c.jsx("ul",{className:"navbar__mobile-links",children:l.map(({to:i,label:s})=>c.jsx("li",{children:c.jsx(et,{to:i,className:`navbar__mobile-link ${o.pathname===i?"navbar__mobile-link--active":""}`,children:s})},i))})}),c.jsx("style",{children:`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.3s ease;
        }

        .navbar--scrolled {
          background: rgba(26, 10, 0, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
        }

        .navbar__container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar__logo {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-secondary);
          letter-spacing: 0.05em;
        }

        .navbar__links {
          display: flex;
          list-style: none;
          gap: 3rem;
        }

        .navbar__link {
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-text-light);
          position: relative;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
        }

        .navbar__link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--color-secondary);
          transition: width 0.3s ease;
        }

        .navbar__link:hover,
        .navbar__link--active {
          color: var(--color-secondary);
        }

        .navbar__link:hover::after,
        .navbar__link--active::after {
          width: 100%;
        }

        .navbar__mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
        }

        .navbar__hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 24px;
        }

        .navbar__hamburger span {
          display: block;
          height: 2px;
          background: var(--color-text-light);
          transition: all 0.3s ease;
        }

        .navbar__hamburger--open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .navbar__hamburger--open span:nth-child(2) {
          opacity: 0;
        }

        .navbar__hamburger--open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        .navbar__mobile-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: rgba(26, 10, 0, 0.98);
          backdrop-filter: blur(10px);
          padding: 0;
          max-height: 0;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .navbar__mobile-menu--open {
          max-height: 300px;
          padding: 2rem 0;
        }

        .navbar__mobile-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .navbar__mobile-link {
          font-family: var(--font-body);
          font-size: 1rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-text-light);
        }

        .navbar__mobile-link--active {
          color: var(--color-secondary);
        }

        @media (max-width: 768px) {
          .navbar__links {
            display: none;
          }

          .navbar__mobile-toggle {
            display: block;
          }

          .navbar__mobile-menu {
            display: block;
          }
        }
      `})]})}function Gh(){const e=new Date().getFullYear(),t=[{to:"/",label:"Home"},{to:"/products",label:"Products"},{to:"/about",label:"About"},{to:"/contact",label:"Contact"}],n=[{label:"Instagram",href:"#"},{label:"LinkedIn",href:"#"},{label:"Twitter",href:"#"}];return c.jsxs("footer",{className:"footer",children:[c.jsx("div",{className:"footer__main",children:c.jsx("div",{className:"container",children:c.jsxs("div",{className:"footer__grid",children:[c.jsxs("div",{className:"footer__brand",children:[c.jsx(et,{to:"/",className:"footer__logo",children:"Velmoree"}),c.jsx("p",{className:"footer__tagline",children:"Premium chocolate ingredients and confections, crafted for those who demand excellence."})]}),c.jsxs("div",{className:"footer__nav",children:[c.jsx("h4",{className:"footer__heading",children:"Navigation"}),c.jsx("ul",{className:"footer__links",children:t.map(({to:r,label:o})=>c.jsx("li",{children:c.jsx(et,{to:r,className:"footer__link",children:o})},r))})]}),c.jsxs("div",{className:"footer__social",children:[c.jsx("h4",{className:"footer__heading",children:"Connect"}),c.jsx("div",{className:"footer__social-links",children:n.map(({label:r,href:o})=>c.jsx("a",{href:o,className:"footer__social-link",target:"_blank",rel:"noopener noreferrer",children:r},r))})]}),c.jsxs("div",{className:"footer__contact",children:[c.jsx("h4",{className:"footer__heading",children:"Contact"}),c.jsx("p",{className:"footer__contact-text",children:"hello@velmoree.com"}),c.jsx("p",{className:"footer__contact-text",children:"+1 (415) 555-0132"})]})]})})}),c.jsx("div",{className:"footer__bottom",children:c.jsx("div",{className:"container",children:c.jsxs("p",{className:"footer__copyright",children:["© ",e," Velmoree. All rights reserved."]})})}),c.jsx("style",{children:`
        .footer {
          background: var(--color-primary);
          border-top: 1px solid rgba(200, 151, 58, 0.1);
        }

        .footer__main {
          padding: 5rem 0 3rem;
        }

        .footer__grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
        }

        .footer__logo {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-secondary);
          display: block;
          margin-bottom: 1rem;
        }

        .footer__tagline {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.7;
          max-width: 300px;
        }

        .footer__heading {
          font-family: var(--font-body);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-secondary);
          margin-bottom: 1.25rem;
        }

        .footer__links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer__link {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          transition: color 0.3s ease;
        }

        .footer__link:hover {
          color: var(--color-text-light);
        }

        .footer__social-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer__social-link {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          transition: color 0.3s ease;
        }

        .footer__social-link:hover {
          color: var(--color-secondary);
        }

        .footer__contact-text {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          margin-bottom: 0.5rem;
        }

        .footer__bottom {
          padding: 1.5rem 0;
          border-top: 1px solid rgba(200, 151, 58, 0.1);
        }

        .footer__copyright {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          text-align: center;
        }

        @media (max-width: 900px) {
          .footer__grid {
            grid-template-columns: 1fr 1fr;
          }

          .footer__brand {
            grid-column: span 2;
          }
        }

        @media (max-width: 600px) {
          .footer__grid {
            grid-template-columns: 1fr;
          }

          .footer__brand {
            grid-column: span 1;
          }
        }
      `})]})}function Zh(){return c.jsxs("section",{className:"hero",children:[c.jsxs("div",{className:"hero__background",children:[c.jsx("div",{className:"hero__gradient"}),c.jsx("div",{className:"hero__texture"})]}),c.jsxs("div",{className:"hero__content",children:[c.jsx("p",{className:"hero__tagline accent-text",children:"Premium Chocolate Since 2019"}),c.jsxs("h1",{className:"hero__title",children:[c.jsx("span",{className:"hero__title-line",children:"Born from Bean."}),c.jsx("span",{className:"hero__title-line hero__title-line--accent",children:"Crafted for Excellence."})]}),c.jsx("p",{className:"hero__subtitle",children:"Premium Chocolate Ingredients & Confections"}),c.jsxs("div",{className:"hero__cta",children:[c.jsx(et,{to:"/products",className:"btn btn-primary",children:"Explore Products"}),c.jsx(et,{to:"/about",className:"btn btn-secondary",children:"Our Story"})]})]}),c.jsxs("div",{className:"hero__scroll-indicator",children:[c.jsx("div",{className:"hero__scroll-line"}),c.jsx("span",{className:"hero__scroll-text",children:"Scroll"})]}),c.jsx("style",{children:`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero__background {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero__gradient {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center top, rgba(46, 21, 3, 0.8) 0%, rgba(26, 10, 0, 1) 70%);
        }

        .hero__texture {
          position: absolute;
          inset: 0;
          opacity: 0.15;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        .hero__content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 900px;
          padding: 2rem;
        }

        .hero__tagline {
          font-family: var(--font-accent);
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--color-secondary);
          margin-bottom: 1.5rem;
          opacity: 0;
          animation: fadeInUp 0.8s ease forwards;
        }

        .hero__title {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 7vw, 5rem);
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        .hero__title-line {
          display: block;
          opacity: 0;
          animation: fadeInUp 0.8s ease forwards;
        }

        .hero__title-line:nth-child(1) {
          animation-delay: 0.2s;
        }

        .hero__title-line:nth-child(2) {
          animation-delay: 0.4s;
          color: var(--color-secondary);
        }

        .hero__subtitle {
          font-family: var(--font-body);
          font-size: clamp(1rem, 2vw, 1.25rem);
          color: var(--color-text-muted);
          margin-bottom: 3rem;
          opacity: 0;
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.6s;
        }

        .hero__cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          opacity: 0;
          animation: fadeInUp 0.8s ease forwards;
          animation-delay: 0.8s;
        }

        .hero__scroll-indicator {
          position: absolute;
          bottom: 3rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          opacity: 0;
          animation: fadeIn 1s ease forwards;
          animation-delay: 1.2s;
        }

        .hero__scroll-line {
          width: 1px;
          height: 60px;
          background: linear-gradient(to bottom, var(--color-secondary), transparent);
          animation: scrollIndicator 2s ease-in-out infinite;
        }

        .hero__scroll-text {
          font-family: var(--font-body);
          font-size: 0.7rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--color-text-muted);
        }

        @media (max-width: 768px) {
          .hero__cta {
            flex-direction: column;
            align-items: center;
          }
        }
      `})]})}function eg(){const e="PURE COCOA · SMALL BATCH · ARTISAN GRADE · VELMOREE · SINGLE ORIGIN · CRAFTED WITH CARE · ";return c.jsxs("section",{className:"marquee-strip",children:[c.jsx("div",{className:"marquee-strip__track",children:c.jsx("div",{className:"marquee-strip__content",children:[...Array(2)].map((t,n)=>c.jsx("span",{className:"marquee-strip__text",children:e},n))})}),c.jsx("style",{children:`
        .marquee-strip {
          background: var(--color-primary);
          border-top: 1px solid rgba(200, 151, 58, 0.2);
          border-bottom: 1px solid rgba(200, 151, 58, 0.2);
          padding: 1.25rem 0;
          overflow: hidden;
        }

        .marquee-strip__track {
          display: flex;
          width: 100%;
        }

        .marquee-strip__content {
          display: flex;
          white-space: nowrap;
          animation: marquee 30s linear infinite;
        }

        .marquee-strip__text {
          font-family: var(--font-display);
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-secondary);
          padding-right: 0;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `})]})}function Yd(e,t){return function(){return e.apply(t,arguments)}}const{toString:tg}=Object.prototype,{getPrototypeOf:bs}=Object,{iterator:sl,toStringTag:Jd}=Symbol,al=(e=>t=>{const n=tg.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),Qe=e=>(e=e.toLowerCase(),t=>al(t)===e),ul=e=>t=>typeof t===e,{isArray:An}=Array,Tn=ul("undefined");function Or(e){return e!==null&&!Tn(e)&&e.constructor!==null&&!Tn(e.constructor)&&Se(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const Gd=Qe("ArrayBuffer");function ng(e){let t;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?t=ArrayBuffer.isView(e):t=e&&e.buffer&&Gd(e.buffer),t}const rg=ul("string"),Se=ul("function"),Zd=ul("number"),Lr=e=>e!==null&&typeof e=="object",og=e=>e===!0||e===!1,ho=e=>{if(al(e)!=="object")return!1;const t=bs(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Jd in e)&&!(sl in e)},lg=e=>{if(!Lr(e)||Or(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},ig=Qe("Date"),sg=Qe("File"),ag=e=>!!(e&&typeof e.uri<"u"),ug=e=>e&&typeof e.getParts<"u",cg=Qe("Blob"),dg=Qe("FileList"),fg=e=>Lr(e)&&Se(e.pipe);function pg(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const uu=pg(),cu=typeof uu.FormData<"u"?uu.FormData:void 0,mg=e=>{let t;return e&&(cu&&e instanceof cu||Se(e.append)&&((t=al(e))==="formdata"||t==="object"&&Se(e.toString)&&e.toString()==="[object FormData]"))},hg=Qe("URLSearchParams"),[gg,vg,yg,_g]=["ReadableStream","Request","Response","Headers"].map(Qe),xg=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function zr(e,t,{allOwnKeys:n=!1}={}){if(e===null||typeof e>"u")return;let r,o;if(typeof e!="object"&&(e=[e]),An(e))for(r=0,o=e.length;r<o;r++)t.call(null,e[r],r,e);else{if(Or(e))return;const l=n?Object.getOwnPropertyNames(e):Object.keys(e),i=l.length;let s;for(r=0;r<i;r++)s=l[r],t.call(null,e[s],s,e)}}function ef(e,t){if(Or(e))return null;t=t.toLowerCase();const n=Object.keys(e);let r=n.length,o;for(;r-- >0;)if(o=n[r],t===o.toLowerCase())return o;return null}const bt=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,tf=e=>!Tn(e)&&e!==bt;function Mi(){const{caseless:e,skipUndefined:t}=tf(this)&&this||{},n={},r=(o,l)=>{if(l==="__proto__"||l==="constructor"||l==="prototype")return;const i=e&&ef(n,l)||l;ho(n[i])&&ho(o)?n[i]=Mi(n[i],o):ho(o)?n[i]=Mi({},o):An(o)?n[i]=o.slice():(!t||!Tn(o))&&(n[i]=o)};for(let o=0,l=arguments.length;o<l;o++)arguments[o]&&zr(arguments[o],r);return n}const wg=(e,t,n,{allOwnKeys:r}={})=>(zr(t,(o,l)=>{n&&Se(o)?Object.defineProperty(e,l,{value:Yd(o,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,l,{value:o,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),e),Sg=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),kg=(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),Object.defineProperty(e.prototype,"constructor",{value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{value:t.prototype}),n&&Object.assign(e.prototype,n)},Eg=(e,t,n,r)=>{let o,l,i;const s={};if(t=t||{},e==null)return t;do{for(o=Object.getOwnPropertyNames(e),l=o.length;l-- >0;)i=o[l],(!r||r(i,e,t))&&!s[i]&&(t[i]=e[i],s[i]=!0);e=n!==!1&&bs(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},Ng=(e,t,n)=>{e=String(e),(n===void 0||n>e.length)&&(n=e.length),n-=t.length;const r=e.indexOf(t,n);return r!==-1&&r===n},Cg=e=>{if(!e)return null;if(An(e))return e;let t=e.length;if(!Zd(t))return null;const n=new Array(t);for(;t-- >0;)n[t]=e[t];return n},jg=(e=>t=>e&&t instanceof e)(typeof Uint8Array<"u"&&bs(Uint8Array)),Rg=(e,t)=>{const r=(e&&e[sl]).call(e);let o;for(;(o=r.next())&&!o.done;){const l=o.value;t.call(e,l[0],l[1])}},Pg=(e,t)=>{let n;const r=[];for(;(n=e.exec(t))!==null;)r.push(n);return r},Tg=Qe("HTMLFormElement"),Og=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(n,r,o){return r.toUpperCase()+o}),du=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),Lg=Qe("RegExp"),nf=(e,t)=>{const n=Object.getOwnPropertyDescriptors(e),r={};zr(n,(o,l)=>{let i;(i=t(o,l,e))!==!1&&(r[l]=i||o)}),Object.defineProperties(e,r)},zg=e=>{nf(e,(t,n)=>{if(Se(e)&&["arguments","caller","callee"].indexOf(n)!==-1)return!1;const r=e[n];if(Se(r)){if(t.enumerable=!1,"writable"in t){t.writable=!1;return}t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")})}})},Fg=(e,t)=>{const n={},r=o=>{o.forEach(l=>{n[l]=!0})};return An(e)?r(e):r(String(e).split(t)),n},Ag=()=>{},Dg=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t;function Ig(e){return!!(e&&Se(e.append)&&e[Jd]==="FormData"&&e[sl])}const Ug=e=>{const t=new Array(10),n=(r,o)=>{if(Lr(r)){if(t.indexOf(r)>=0)return;if(Or(r))return r;if(!("toJSON"in r)){t[o]=r;const l=An(r)?[]:{};return zr(r,(i,s)=>{const a=n(i,o+1);!Tn(a)&&(l[s]=a)}),t[o]=void 0,l}}return r};return n(e,0)},Mg=Qe("AsyncFunction"),bg=e=>e&&(Lr(e)||Se(e))&&Se(e.then)&&Se(e.catch),rf=((e,t)=>e?setImmediate:t?((n,r)=>(bt.addEventListener("message",({source:o,data:l})=>{o===bt&&l===n&&r.length&&r.shift()()},!1),o=>{r.push(o),bt.postMessage(n,"*")}))(`axios@${Math.random()}`,[]):n=>setTimeout(n))(typeof setImmediate=="function",Se(bt.postMessage)),Bg=typeof queueMicrotask<"u"?queueMicrotask.bind(bt):typeof process<"u"&&process.nextTick||rf,$g=e=>e!=null&&Se(e[sl]),_={isArray:An,isArrayBuffer:Gd,isBuffer:Or,isFormData:mg,isArrayBufferView:ng,isString:rg,isNumber:Zd,isBoolean:og,isObject:Lr,isPlainObject:ho,isEmptyObject:lg,isReadableStream:gg,isRequest:vg,isResponse:yg,isHeaders:_g,isUndefined:Tn,isDate:ig,isFile:sg,isReactNativeBlob:ag,isReactNative:ug,isBlob:cg,isRegExp:Lg,isFunction:Se,isStream:fg,isURLSearchParams:hg,isTypedArray:jg,isFileList:dg,forEach:zr,merge:Mi,extend:wg,trim:xg,stripBOM:Sg,inherits:kg,toFlatObject:Eg,kindOf:al,kindOfTest:Qe,endsWith:Ng,toArray:Cg,forEachEntry:Rg,matchAll:Pg,isHTMLForm:Tg,hasOwnProperty:du,hasOwnProp:du,reduceDescriptors:nf,freezeMethods:zg,toObjectSet:Fg,toCamelCase:Og,noop:Ag,toFiniteNumber:Dg,findKey:ef,global:bt,isContextDefined:tf,isSpecCompliantForm:Ig,toJSONObject:Ug,isAsyncFn:Mg,isThenable:bg,setImmediate:rf,asap:Bg,isIterable:$g};let O=class of extends Error{static from(t,n,r,o,l,i){const s=new of(t.message,n||t.code,r,o,l);return s.cause=t,s.name=t.name,t.status!=null&&s.status==null&&(s.status=t.status),i&&Object.assign(s,i),s}constructor(t,n,r,o,l){super(t),Object.defineProperty(this,"message",{value:t,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,n&&(this.code=n),r&&(this.config=r),o&&(this.request=o),l&&(this.response=l,this.status=l.status)}toJSON(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:_.toJSONObject(this.config),code:this.code,status:this.status}}};O.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";O.ERR_BAD_OPTION="ERR_BAD_OPTION";O.ECONNABORTED="ECONNABORTED";O.ETIMEDOUT="ETIMEDOUT";O.ERR_NETWORK="ERR_NETWORK";O.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";O.ERR_DEPRECATED="ERR_DEPRECATED";O.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";O.ERR_BAD_REQUEST="ERR_BAD_REQUEST";O.ERR_CANCELED="ERR_CANCELED";O.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";O.ERR_INVALID_URL="ERR_INVALID_URL";const Vg=null;function bi(e){return _.isPlainObject(e)||_.isArray(e)}function lf(e){return _.endsWith(e,"[]")?e.slice(0,-2):e}function Ml(e,t,n){return e?e.concat(t).map(function(o,l){return o=lf(o),!n&&l?"["+o+"]":o}).join(n?".":""):t}function Wg(e){return _.isArray(e)&&!e.some(bi)}const Hg=_.toFlatObject(_,{},null,function(t){return/^is[A-Z]/.test(t)});function cl(e,t,n){if(!_.isObject(e))throw new TypeError("target must be an object");t=t||new FormData,n=_.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(y,x){return!_.isUndefined(x[y])});const r=n.metaTokens,o=n.visitor||d,l=n.dots,i=n.indexes,a=(n.Blob||typeof Blob<"u"&&Blob)&&_.isSpecCompliantForm(t);if(!_.isFunction(o))throw new TypeError("visitor must be a function");function u(v){if(v===null)return"";if(_.isDate(v))return v.toISOString();if(_.isBoolean(v))return v.toString();if(!a&&_.isBlob(v))throw new O("Blob is not supported. Use a Buffer instead.");return _.isArrayBuffer(v)||_.isTypedArray(v)?a&&typeof Blob=="function"?new Blob([v]):Buffer.from(v):v}function d(v,y,x){let m=v;if(_.isReactNative(t)&&_.isReactNativeBlob(v))return t.append(Ml(x,y,l),u(v)),!1;if(v&&!x&&typeof v=="object"){if(_.endsWith(y,"{}"))y=r?y:y.slice(0,-2),v=JSON.stringify(v);else if(_.isArray(v)&&Wg(v)||(_.isFileList(v)||_.endsWith(y,"[]"))&&(m=_.toArray(v)))return y=lf(y),m.forEach(function(h,S){!(_.isUndefined(h)||h===null)&&t.append(i===!0?Ml([y],S,l):i===null?y:y+"[]",u(h))}),!1}return bi(v)?!0:(t.append(Ml(x,y,l),u(v)),!1)}const f=[],g=Object.assign(Hg,{defaultVisitor:d,convertValue:u,isVisitable:bi});function w(v,y){if(!_.isUndefined(v)){if(f.indexOf(v)!==-1)throw Error("Circular reference detected in "+y.join("."));f.push(v),_.forEach(v,function(m,p){(!(_.isUndefined(m)||m===null)&&o.call(t,m,_.isString(p)?p.trim():p,y,g))===!0&&w(m,y?y.concat(p):[p])}),f.pop()}}if(!_.isObject(e))throw new TypeError("data must be an object");return w(e),t}function fu(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g,function(r){return t[r]})}function Bs(e,t){this._pairs=[],e&&cl(e,this,t)}const sf=Bs.prototype;sf.append=function(t,n){this._pairs.push([t,n])};sf.toString=function(t){const n=t?function(r){return t.call(this,r,fu)}:fu;return this._pairs.map(function(o){return n(o[0])+"="+n(o[1])},"").join("&")};function Qg(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function af(e,t,n){if(!t)return e;const r=n&&n.encode||Qg,o=_.isFunction(n)?{serialize:n}:n,l=o&&o.serialize;let i;if(l?i=l(t,o):i=_.isURLSearchParams(t)?t.toString():new Bs(t,o).toString(r),i){const s=e.indexOf("#");s!==-1&&(e=e.slice(0,s)),e+=(e.indexOf("?")===-1?"?":"&")+i}return e}class pu{constructor(){this.handlers=[]}use(t,n,r){return this.handlers.push({fulfilled:t,rejected:n,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(t){this.handlers[t]&&(this.handlers[t]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(t){_.forEach(this.handlers,function(r){r!==null&&t(r)})}}const $s={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0},qg=typeof URLSearchParams<"u"?URLSearchParams:Bs,Kg=typeof FormData<"u"?FormData:null,Xg=typeof Blob<"u"?Blob:null,Yg={isBrowser:!0,classes:{URLSearchParams:qg,FormData:Kg,Blob:Xg},protocols:["http","https","file","blob","url","data"]},Vs=typeof window<"u"&&typeof document<"u",Bi=typeof navigator=="object"&&navigator||void 0,Jg=Vs&&(!Bi||["ReactNative","NativeScript","NS"].indexOf(Bi.product)<0),Gg=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",Zg=Vs&&window.location.href||"http://localhost",ev=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Vs,hasStandardBrowserEnv:Jg,hasStandardBrowserWebWorkerEnv:Gg,navigator:Bi,origin:Zg},Symbol.toStringTag,{value:"Module"})),ce={...ev,...Yg};function tv(e,t){return cl(e,new ce.classes.URLSearchParams,{visitor:function(n,r,o,l){return ce.isNode&&_.isBuffer(n)?(this.append(r,n.toString("base64")),!1):l.defaultVisitor.apply(this,arguments)},...t})}function nv(e){return _.matchAll(/\w+|\[(\w*)]/g,e).map(t=>t[0]==="[]"?"":t[1]||t[0])}function rv(e){const t={},n=Object.keys(e);let r;const o=n.length;let l;for(r=0;r<o;r++)l=n[r],t[l]=e[l];return t}function uf(e){function t(n,r,o,l){let i=n[l++];if(i==="__proto__")return!0;const s=Number.isFinite(+i),a=l>=n.length;return i=!i&&_.isArray(o)?o.length:i,a?(_.hasOwnProp(o,i)?o[i]=[o[i],r]:o[i]=r,!s):((!o[i]||!_.isObject(o[i]))&&(o[i]=[]),t(n,r,o[i],l)&&_.isArray(o[i])&&(o[i]=rv(o[i])),!s)}if(_.isFormData(e)&&_.isFunction(e.entries)){const n={};return _.forEachEntry(e,(r,o)=>{t(nv(r),o,n,0)}),n}return null}function ov(e,t,n){if(_.isString(e))try{return(t||JSON.parse)(e),_.trim(e)}catch(r){if(r.name!=="SyntaxError")throw r}return(n||JSON.stringify)(e)}const Fr={transitional:$s,adapter:["xhr","http","fetch"],transformRequest:[function(t,n){const r=n.getContentType()||"",o=r.indexOf("application/json")>-1,l=_.isObject(t);if(l&&_.isHTMLForm(t)&&(t=new FormData(t)),_.isFormData(t))return o?JSON.stringify(uf(t)):t;if(_.isArrayBuffer(t)||_.isBuffer(t)||_.isStream(t)||_.isFile(t)||_.isBlob(t)||_.isReadableStream(t))return t;if(_.isArrayBufferView(t))return t.buffer;if(_.isURLSearchParams(t))return n.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),t.toString();let s;if(l){if(r.indexOf("application/x-www-form-urlencoded")>-1)return tv(t,this.formSerializer).toString();if((s=_.isFileList(t))||r.indexOf("multipart/form-data")>-1){const a=this.env&&this.env.FormData;return cl(s?{"files[]":t}:t,a&&new a,this.formSerializer)}}return l||o?(n.setContentType("application/json",!1),ov(t)):t}],transformResponse:[function(t){const n=this.transitional||Fr.transitional,r=n&&n.forcedJSONParsing,o=this.responseType==="json";if(_.isResponse(t)||_.isReadableStream(t))return t;if(t&&_.isString(t)&&(r&&!this.responseType||o)){const i=!(n&&n.silentJSONParsing)&&o;try{return JSON.parse(t,this.parseReviver)}catch(s){if(i)throw s.name==="SyntaxError"?O.from(s,O.ERR_BAD_RESPONSE,this,null,this.response):s}}return t}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:ce.classes.FormData,Blob:ce.classes.Blob},validateStatus:function(t){return t>=200&&t<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};_.forEach(["delete","get","head","post","put","patch"],e=>{Fr.headers[e]={}});const lv=_.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),iv=e=>{const t={};let n,r,o;return e&&e.split(`
`).forEach(function(i){o=i.indexOf(":"),n=i.substring(0,o).trim().toLowerCase(),r=i.substring(o+1).trim(),!(!n||t[n]&&lv[n])&&(n==="set-cookie"?t[n]?t[n].push(r):t[n]=[r]:t[n]=t[n]?t[n]+", "+r:r)}),t},mu=Symbol("internals");function Wn(e){return e&&String(e).trim().toLowerCase()}function go(e){return e===!1||e==null?e:_.isArray(e)?e.map(go):String(e).replace(/[\r\n]+$/,"")}function sv(e){const t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=n.exec(e);)t[r[1]]=r[2];return t}const av=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function bl(e,t,n,r,o){if(_.isFunction(r))return r.call(this,t,n);if(o&&(t=n),!!_.isString(t)){if(_.isString(r))return t.indexOf(r)!==-1;if(_.isRegExp(r))return r.test(t)}}function uv(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(t,n,r)=>n.toUpperCase()+r)}function cv(e,t){const n=_.toCamelCase(" "+t);["get","set","has"].forEach(r=>{Object.defineProperty(e,r+n,{value:function(o,l,i){return this[r].call(this,t,o,l,i)},configurable:!0})})}let ke=class{constructor(t){t&&this.set(t)}set(t,n,r){const o=this;function l(s,a,u){const d=Wn(a);if(!d)throw new Error("header name must be a non-empty string");const f=_.findKey(o,d);(!f||o[f]===void 0||u===!0||u===void 0&&o[f]!==!1)&&(o[f||a]=go(s))}const i=(s,a)=>_.forEach(s,(u,d)=>l(u,d,a));if(_.isPlainObject(t)||t instanceof this.constructor)i(t,n);else if(_.isString(t)&&(t=t.trim())&&!av(t))i(iv(t),n);else if(_.isObject(t)&&_.isIterable(t)){let s={},a,u;for(const d of t){if(!_.isArray(d))throw TypeError("Object iterator must return a key-value pair");s[u=d[0]]=(a=s[u])?_.isArray(a)?[...a,d[1]]:[a,d[1]]:d[1]}i(s,n)}else t!=null&&l(n,t,r);return this}get(t,n){if(t=Wn(t),t){const r=_.findKey(this,t);if(r){const o=this[r];if(!n)return o;if(n===!0)return sv(o);if(_.isFunction(n))return n.call(this,o,r);if(_.isRegExp(n))return n.exec(o);throw new TypeError("parser must be boolean|regexp|function")}}}has(t,n){if(t=Wn(t),t){const r=_.findKey(this,t);return!!(r&&this[r]!==void 0&&(!n||bl(this,this[r],r,n)))}return!1}delete(t,n){const r=this;let o=!1;function l(i){if(i=Wn(i),i){const s=_.findKey(r,i);s&&(!n||bl(r,r[s],s,n))&&(delete r[s],o=!0)}}return _.isArray(t)?t.forEach(l):l(t),o}clear(t){const n=Object.keys(this);let r=n.length,o=!1;for(;r--;){const l=n[r];(!t||bl(this,this[l],l,t,!0))&&(delete this[l],o=!0)}return o}normalize(t){const n=this,r={};return _.forEach(this,(o,l)=>{const i=_.findKey(r,l);if(i){n[i]=go(o),delete n[l];return}const s=t?uv(l):String(l).trim();s!==l&&delete n[l],n[s]=go(o),r[s]=!0}),this}concat(...t){return this.constructor.concat(this,...t)}toJSON(t){const n=Object.create(null);return _.forEach(this,(r,o)=>{r!=null&&r!==!1&&(n[o]=t&&_.isArray(r)?r.join(", "):r)}),n}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([t,n])=>t+": "+n).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(t){return t instanceof this?t:new this(t)}static concat(t,...n){const r=new this(t);return n.forEach(o=>r.set(o)),r}static accessor(t){const r=(this[mu]=this[mu]={accessors:{}}).accessors,o=this.prototype;function l(i){const s=Wn(i);r[s]||(cv(o,i),r[s]=!0)}return _.isArray(t)?t.forEach(l):l(t),this}};ke.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);_.reduceDescriptors(ke.prototype,({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(r){this[n]=r}}});_.freezeMethods(ke);function Bl(e,t){const n=this||Fr,r=t||n,o=ke.from(r.headers);let l=r.data;return _.forEach(e,function(s){l=s.call(n,l,o.normalize(),t?t.status:void 0)}),o.normalize(),l}function cf(e){return!!(e&&e.__CANCEL__)}let Ar=class extends O{constructor(t,n,r){super(t??"canceled",O.ERR_CANCELED,n,r),this.name="CanceledError",this.__CANCEL__=!0}};function df(e,t,n){const r=n.config.validateStatus;!n.status||!r||r(n.status)?e(n):t(new O("Request failed with status code "+n.status,[O.ERR_BAD_REQUEST,O.ERR_BAD_RESPONSE][Math.floor(n.status/100)-4],n.config,n.request,n))}function dv(e){const t=/^([-+\w]{1,25})(:?\/\/|:)/.exec(e);return t&&t[1]||""}function fv(e,t){e=e||10;const n=new Array(e),r=new Array(e);let o=0,l=0,i;return t=t!==void 0?t:1e3,function(a){const u=Date.now(),d=r[l];i||(i=u),n[o]=a,r[o]=u;let f=l,g=0;for(;f!==o;)g+=n[f++],f=f%e;if(o=(o+1)%e,o===l&&(l=(l+1)%e),u-i<t)return;const w=d&&u-d;return w?Math.round(g*1e3/w):void 0}}function pv(e,t){let n=0,r=1e3/t,o,l;const i=(u,d=Date.now())=>{n=d,o=null,l&&(clearTimeout(l),l=null),e(...u)};return[(...u)=>{const d=Date.now(),f=d-n;f>=r?i(u,d):(o=u,l||(l=setTimeout(()=>{l=null,i(o)},r-f)))},()=>o&&i(o)]}const Vo=(e,t,n=3)=>{let r=0;const o=fv(50,250);return pv(l=>{const i=l.loaded,s=l.lengthComputable?l.total:void 0,a=i-r,u=o(a),d=i<=s;r=i;const f={loaded:i,total:s,progress:s?i/s:void 0,bytes:a,rate:u||void 0,estimated:u&&s&&d?(s-i)/u:void 0,event:l,lengthComputable:s!=null,[t?"download":"upload"]:!0};e(f)},n)},hu=(e,t)=>{const n=e!=null;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},gu=e=>(...t)=>_.asap(()=>e(...t)),mv=ce.hasStandardBrowserEnv?((e,t)=>n=>(n=new URL(n,ce.origin),e.protocol===n.protocol&&e.host===n.host&&(t||e.port===n.port)))(new URL(ce.origin),ce.navigator&&/(msie|trident)/i.test(ce.navigator.userAgent)):()=>!0,hv=ce.hasStandardBrowserEnv?{write(e,t,n,r,o,l,i){if(typeof document>"u")return;const s=[`${e}=${encodeURIComponent(t)}`];_.isNumber(n)&&s.push(`expires=${new Date(n).toUTCString()}`),_.isString(r)&&s.push(`path=${r}`),_.isString(o)&&s.push(`domain=${o}`),l===!0&&s.push("secure"),_.isString(i)&&s.push(`SameSite=${i}`),document.cookie=s.join("; ")},read(e){if(typeof document>"u")return null;const t=document.cookie.match(new RegExp("(?:^|; )"+e+"=([^;]*)"));return t?decodeURIComponent(t[1]):null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function gv(e){return typeof e!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function vv(e,t){return t?e.replace(/\/?\/$/,"")+"/"+t.replace(/^\/+/,""):e}function ff(e,t,n){let r=!gv(t);return e&&(r||n==!1)?vv(e,t):t}const vu=e=>e instanceof ke?{...e}:e;function Xt(e,t){t=t||{};const n={};function r(u,d,f,g){return _.isPlainObject(u)&&_.isPlainObject(d)?_.merge.call({caseless:g},u,d):_.isPlainObject(d)?_.merge({},d):_.isArray(d)?d.slice():d}function o(u,d,f,g){if(_.isUndefined(d)){if(!_.isUndefined(u))return r(void 0,u,f,g)}else return r(u,d,f,g)}function l(u,d){if(!_.isUndefined(d))return r(void 0,d)}function i(u,d){if(_.isUndefined(d)){if(!_.isUndefined(u))return r(void 0,u)}else return r(void 0,d)}function s(u,d,f){if(f in t)return r(u,d);if(f in e)return r(void 0,u)}const a={url:l,method:l,data:l,baseURL:i,transformRequest:i,transformResponse:i,paramsSerializer:i,timeout:i,timeoutMessage:i,withCredentials:i,withXSRFToken:i,adapter:i,responseType:i,xsrfCookieName:i,xsrfHeaderName:i,onUploadProgress:i,onDownloadProgress:i,decompress:i,maxContentLength:i,maxBodyLength:i,beforeRedirect:i,transport:i,httpAgent:i,httpsAgent:i,cancelToken:i,socketPath:i,responseEncoding:i,validateStatus:s,headers:(u,d,f)=>o(vu(u),vu(d),f,!0)};return _.forEach(Object.keys({...e,...t}),function(d){if(d==="__proto__"||d==="constructor"||d==="prototype")return;const f=_.hasOwnProp(a,d)?a[d]:o,g=f(e[d],t[d],d);_.isUndefined(g)&&f!==s||(n[d]=g)}),n}const pf=e=>{const t=Xt({},e);let{data:n,withXSRFToken:r,xsrfHeaderName:o,xsrfCookieName:l,headers:i,auth:s}=t;if(t.headers=i=ke.from(i),t.url=af(ff(t.baseURL,t.url,t.allowAbsoluteUrls),e.params,e.paramsSerializer),s&&i.set("Authorization","Basic "+btoa((s.username||"")+":"+(s.password?unescape(encodeURIComponent(s.password)):""))),_.isFormData(n)){if(ce.hasStandardBrowserEnv||ce.hasStandardBrowserWebWorkerEnv)i.setContentType(void 0);else if(_.isFunction(n.getHeaders)){const a=n.getHeaders(),u=["content-type","content-length"];Object.entries(a).forEach(([d,f])=>{u.includes(d.toLowerCase())&&i.set(d,f)})}}if(ce.hasStandardBrowserEnv&&(r&&_.isFunction(r)&&(r=r(t)),r||r!==!1&&mv(t.url))){const a=o&&l&&hv.read(l);a&&i.set(o,a)}return t},yv=typeof XMLHttpRequest<"u",_v=yv&&function(e){return new Promise(function(n,r){const o=pf(e);let l=o.data;const i=ke.from(o.headers).normalize();let{responseType:s,onUploadProgress:a,onDownloadProgress:u}=o,d,f,g,w,v;function y(){w&&w(),v&&v(),o.cancelToken&&o.cancelToken.unsubscribe(d),o.signal&&o.signal.removeEventListener("abort",d)}let x=new XMLHttpRequest;x.open(o.method.toUpperCase(),o.url,!0),x.timeout=o.timeout;function m(){if(!x)return;const h=ke.from("getAllResponseHeaders"in x&&x.getAllResponseHeaders()),N={data:!s||s==="text"||s==="json"?x.responseText:x.response,status:x.status,statusText:x.statusText,headers:h,config:e,request:x};df(function(j){n(j),y()},function(j){r(j),y()},N),x=null}"onloadend"in x?x.onloadend=m:x.onreadystatechange=function(){!x||x.readyState!==4||x.status===0&&!(x.responseURL&&x.responseURL.indexOf("file:")===0)||setTimeout(m)},x.onabort=function(){x&&(r(new O("Request aborted",O.ECONNABORTED,e,x)),x=null)},x.onerror=function(S){const N=S&&S.message?S.message:"Network Error",P=new O(N,O.ERR_NETWORK,e,x);P.event=S||null,r(P),x=null},x.ontimeout=function(){let S=o.timeout?"timeout of "+o.timeout+"ms exceeded":"timeout exceeded";const N=o.transitional||$s;o.timeoutErrorMessage&&(S=o.timeoutErrorMessage),r(new O(S,N.clarifyTimeoutError?O.ETIMEDOUT:O.ECONNABORTED,e,x)),x=null},l===void 0&&i.setContentType(null),"setRequestHeader"in x&&_.forEach(i.toJSON(),function(S,N){x.setRequestHeader(N,S)}),_.isUndefined(o.withCredentials)||(x.withCredentials=!!o.withCredentials),s&&s!=="json"&&(x.responseType=o.responseType),u&&([g,v]=Vo(u,!0),x.addEventListener("progress",g)),a&&x.upload&&([f,w]=Vo(a),x.upload.addEventListener("progress",f),x.upload.addEventListener("loadend",w)),(o.cancelToken||o.signal)&&(d=h=>{x&&(r(!h||h.type?new Ar(null,e,x):h),x.abort(),x=null)},o.cancelToken&&o.cancelToken.subscribe(d),o.signal&&(o.signal.aborted?d():o.signal.addEventListener("abort",d)));const p=dv(o.url);if(p&&ce.protocols.indexOf(p)===-1){r(new O("Unsupported protocol "+p+":",O.ERR_BAD_REQUEST,e));return}x.send(l||null)})},xv=(e,t)=>{const{length:n}=e=e?e.filter(Boolean):[];if(t||n){let r=new AbortController,o;const l=function(u){if(!o){o=!0,s();const d=u instanceof Error?u:this.reason;r.abort(d instanceof O?d:new Ar(d instanceof Error?d.message:d))}};let i=t&&setTimeout(()=>{i=null,l(new O(`timeout of ${t}ms exceeded`,O.ETIMEDOUT))},t);const s=()=>{e&&(i&&clearTimeout(i),i=null,e.forEach(u=>{u.unsubscribe?u.unsubscribe(l):u.removeEventListener("abort",l)}),e=null)};e.forEach(u=>u.addEventListener("abort",l));const{signal:a}=r;return a.unsubscribe=()=>_.asap(s),a}},wv=function*(e,t){let n=e.byteLength;if(n<t){yield e;return}let r=0,o;for(;r<n;)o=r+t,yield e.slice(r,o),r=o},Sv=async function*(e,t){for await(const n of kv(e))yield*wv(n,t)},kv=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const t=e.getReader();try{for(;;){const{done:n,value:r}=await t.read();if(n)break;yield r}}finally{await t.cancel()}},yu=(e,t,n,r)=>{const o=Sv(e,t);let l=0,i,s=a=>{i||(i=!0,r&&r(a))};return new ReadableStream({async pull(a){try{const{done:u,value:d}=await o.next();if(u){s(),a.close();return}let f=d.byteLength;if(n){let g=l+=f;n(g)}a.enqueue(new Uint8Array(d))}catch(u){throw s(u),u}},cancel(a){return s(a),o.return()}},{highWaterMark:2})},_u=64*1024,{isFunction:to}=_,Ev=(({Request:e,Response:t})=>({Request:e,Response:t}))(_.global),{ReadableStream:xu,TextEncoder:wu}=_.global,Su=(e,...t)=>{try{return!!e(...t)}catch{return!1}},Nv=e=>{e=_.merge.call({skipUndefined:!0},Ev,e);const{fetch:t,Request:n,Response:r}=e,o=t?to(t):typeof fetch=="function",l=to(n),i=to(r);if(!o)return!1;const s=o&&to(xu),a=o&&(typeof wu=="function"?(v=>y=>v.encode(y))(new wu):async v=>new Uint8Array(await new n(v).arrayBuffer())),u=l&&s&&Su(()=>{let v=!1;const y=new xu,x=new n(ce.origin,{body:y,method:"POST",get duplex(){return v=!0,"half"}}).headers.has("Content-Type");return y.cancel(),v&&!x}),d=i&&s&&Su(()=>_.isReadableStream(new r("").body)),f={stream:d&&(v=>v.body)};o&&["text","arrayBuffer","blob","formData","stream"].forEach(v=>{!f[v]&&(f[v]=(y,x)=>{let m=y&&y[v];if(m)return m.call(y);throw new O(`Response type '${v}' is not supported`,O.ERR_NOT_SUPPORT,x)})});const g=async v=>{if(v==null)return 0;if(_.isBlob(v))return v.size;if(_.isSpecCompliantForm(v))return(await new n(ce.origin,{method:"POST",body:v}).arrayBuffer()).byteLength;if(_.isArrayBufferView(v)||_.isArrayBuffer(v))return v.byteLength;if(_.isURLSearchParams(v)&&(v=v+""),_.isString(v))return(await a(v)).byteLength},w=async(v,y)=>{const x=_.toFiniteNumber(v.getContentLength());return x??g(y)};return async v=>{let{url:y,method:x,data:m,signal:p,cancelToken:h,timeout:S,onDownloadProgress:N,onUploadProgress:P,responseType:j,headers:T,withCredentials:M="same-origin",fetchOptions:F}=pf(v),ge=t||fetch;j=j?(j+"").toLowerCase():"text";let qe=xv([p,h&&h.toAbortSignal()],S),Ue=null;const Ke=qe&&qe.unsubscribe&&(()=>{qe.unsubscribe()});let Dr;try{if(P&&u&&x!=="get"&&x!=="head"&&(Dr=await w(T,m))!==0){let I=new n(y,{method:"POST",body:m,duplex:"half"}),B;if(_.isFormData(m)&&(B=I.headers.get("content-type"))&&T.setContentType(B),I.body){const[dt,Te]=hu(Dr,Vo(gu(P)));m=yu(I.body,_u,dt,Te)}}_.isString(M)||(M=M?"include":"omit");const te=l&&"credentials"in n.prototype,tn={...F,signal:qe,method:x.toUpperCase(),headers:T.normalize().toJSON(),body:m,duplex:"half",credentials:te?M:void 0};Ue=l&&new n(y,tn);let C=await(l?ge(Ue,F):ge(y,tn));const L=d&&(j==="stream"||j==="response");if(d&&(N||L&&Ke)){const I={};["status","statusText","headers"].forEach(nn=>{I[nn]=C[nn]});const B=_.toFiniteNumber(C.headers.get("content-length")),[dt,Te]=N&&hu(B,Vo(gu(N),!0))||[];C=new r(yu(C.body,_u,dt,()=>{Te&&Te(),Ke&&Ke()}),I)}j=j||"text";let z=await f[_.findKey(f,j)||"text"](C,v);return!L&&Ke&&Ke(),await new Promise((I,B)=>{df(I,B,{data:z,headers:ke.from(C.headers),status:C.status,statusText:C.statusText,config:v,request:Ue})})}catch(te){throw Ke&&Ke(),te&&te.name==="TypeError"&&/Load failed|fetch/i.test(te.message)?Object.assign(new O("Network Error",O.ERR_NETWORK,v,Ue,te&&te.response),{cause:te.cause||te}):O.from(te,te&&te.code,v,Ue,te&&te.response)}}},Cv=new Map,mf=e=>{let t=e&&e.env||{};const{fetch:n,Request:r,Response:o}=t,l=[r,o,n];let i=l.length,s=i,a,u,d=Cv;for(;s--;)a=l[s],u=d.get(a),u===void 0&&d.set(a,u=s?new Map:Nv(t)),d=u;return u};mf();const Ws={http:Vg,xhr:_v,fetch:{get:mf}};_.forEach(Ws,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{value:t})}catch{}Object.defineProperty(e,"adapterName",{value:t})}});const ku=e=>`- ${e}`,jv=e=>_.isFunction(e)||e===null||e===!1;function Rv(e,t){e=_.isArray(e)?e:[e];const{length:n}=e;let r,o;const l={};for(let i=0;i<n;i++){r=e[i];let s;if(o=r,!jv(r)&&(o=Ws[(s=String(r)).toLowerCase()],o===void 0))throw new O(`Unknown adapter '${s}'`);if(o&&(_.isFunction(o)||(o=o.get(t))))break;l[s||"#"+i]=o}if(!o){const i=Object.entries(l).map(([a,u])=>`adapter ${a} `+(u===!1?"is not supported by the environment":"is not available in the build"));let s=n?i.length>1?`since :
`+i.map(ku).join(`
`):" "+ku(i[0]):"as no adapter specified";throw new O("There is no suitable adapter to dispatch the request "+s,"ERR_NOT_SUPPORT")}return o}const hf={getAdapter:Rv,adapters:Ws};function $l(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new Ar(null,e)}function Eu(e){return $l(e),e.headers=ke.from(e.headers),e.data=Bl.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),hf.getAdapter(e.adapter||Fr.adapter,e)(e).then(function(r){return $l(e),r.data=Bl.call(e,e.transformResponse,r),r.headers=ke.from(r.headers),r},function(r){return cf(r)||($l(e),r&&r.response&&(r.response.data=Bl.call(e,e.transformResponse,r.response),r.response.headers=ke.from(r.response.headers))),Promise.reject(r)})}const gf="1.14.0",dl={};["object","boolean","number","function","string","symbol"].forEach((e,t)=>{dl[e]=function(r){return typeof r===e||"a"+(t<1?"n ":" ")+e}});const Nu={};dl.transitional=function(t,n,r){function o(l,i){return"[Axios v"+gf+"] Transitional option '"+l+"'"+i+(r?". "+r:"")}return(l,i,s)=>{if(t===!1)throw new O(o(i," has been removed"+(n?" in "+n:"")),O.ERR_DEPRECATED);return n&&!Nu[i]&&(Nu[i]=!0,console.warn(o(i," has been deprecated since v"+n+" and will be removed in the near future"))),t?t(l,i,s):!0}};dl.spelling=function(t){return(n,r)=>(console.warn(`${r} is likely a misspelling of ${t}`),!0)};function Pv(e,t,n){if(typeof e!="object")throw new O("options must be an object",O.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let o=r.length;for(;o-- >0;){const l=r[o],i=t[l];if(i){const s=e[l],a=s===void 0||i(s,l,e);if(a!==!0)throw new O("option "+l+" must be "+a,O.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new O("Unknown option "+l,O.ERR_BAD_OPTION)}}const vo={assertOptions:Pv,validators:dl},Oe=vo.validators;let Vt=class{constructor(t){this.defaults=t||{},this.interceptors={request:new pu,response:new pu}}async request(t,n){try{return await this._request(t,n)}catch(r){if(r instanceof Error){let o={};Error.captureStackTrace?Error.captureStackTrace(o):o=new Error;const l=o.stack?o.stack.replace(/^.+\n/,""):"";try{r.stack?l&&!String(r.stack).endsWith(l.replace(/^.+\n.+\n/,""))&&(r.stack+=`
`+l):r.stack=l}catch{}}throw r}}_request(t,n){typeof t=="string"?(n=n||{},n.url=t):n=t||{},n=Xt(this.defaults,n);const{transitional:r,paramsSerializer:o,headers:l}=n;r!==void 0&&vo.assertOptions(r,{silentJSONParsing:Oe.transitional(Oe.boolean),forcedJSONParsing:Oe.transitional(Oe.boolean),clarifyTimeoutError:Oe.transitional(Oe.boolean),legacyInterceptorReqResOrdering:Oe.transitional(Oe.boolean)},!1),o!=null&&(_.isFunction(o)?n.paramsSerializer={serialize:o}:vo.assertOptions(o,{encode:Oe.function,serialize:Oe.function},!0)),n.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?n.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:n.allowAbsoluteUrls=!0),vo.assertOptions(n,{baseUrl:Oe.spelling("baseURL"),withXsrfToken:Oe.spelling("withXSRFToken")},!0),n.method=(n.method||this.defaults.method||"get").toLowerCase();let i=l&&_.merge(l.common,l[n.method]);l&&_.forEach(["delete","get","head","post","put","patch","common"],v=>{delete l[v]}),n.headers=ke.concat(i,l);const s=[];let a=!0;this.interceptors.request.forEach(function(y){if(typeof y.runWhen=="function"&&y.runWhen(n)===!1)return;a=a&&y.synchronous;const x=n.transitional||$s;x&&x.legacyInterceptorReqResOrdering?s.unshift(y.fulfilled,y.rejected):s.push(y.fulfilled,y.rejected)});const u=[];this.interceptors.response.forEach(function(y){u.push(y.fulfilled,y.rejected)});let d,f=0,g;if(!a){const v=[Eu.bind(this),void 0];for(v.unshift(...s),v.push(...u),g=v.length,d=Promise.resolve(n);f<g;)d=d.then(v[f++],v[f++]);return d}g=s.length;let w=n;for(;f<g;){const v=s[f++],y=s[f++];try{w=v(w)}catch(x){y.call(this,x);break}}try{d=Eu.call(this,w)}catch(v){return Promise.reject(v)}for(f=0,g=u.length;f<g;)d=d.then(u[f++],u[f++]);return d}getUri(t){t=Xt(this.defaults,t);const n=ff(t.baseURL,t.url,t.allowAbsoluteUrls);return af(n,t.params,t.paramsSerializer)}};_.forEach(["delete","get","head","options"],function(t){Vt.prototype[t]=function(n,r){return this.request(Xt(r||{},{method:t,url:n,data:(r||{}).data}))}});_.forEach(["post","put","patch"],function(t){function n(r){return function(l,i,s){return this.request(Xt(s||{},{method:t,headers:r?{"Content-Type":"multipart/form-data"}:{},url:l,data:i}))}}Vt.prototype[t]=n(),Vt.prototype[t+"Form"]=n(!0)});let Tv=class vf{constructor(t){if(typeof t!="function")throw new TypeError("executor must be a function.");let n;this.promise=new Promise(function(l){n=l});const r=this;this.promise.then(o=>{if(!r._listeners)return;let l=r._listeners.length;for(;l-- >0;)r._listeners[l](o);r._listeners=null}),this.promise.then=o=>{let l;const i=new Promise(s=>{r.subscribe(s),l=s}).then(o);return i.cancel=function(){r.unsubscribe(l)},i},t(function(l,i,s){r.reason||(r.reason=new Ar(l,i,s),n(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(t){if(this.reason){t(this.reason);return}this._listeners?this._listeners.push(t):this._listeners=[t]}unsubscribe(t){if(!this._listeners)return;const n=this._listeners.indexOf(t);n!==-1&&this._listeners.splice(n,1)}toAbortSignal(){const t=new AbortController,n=r=>{t.abort(r)};return this.subscribe(n),t.signal.unsubscribe=()=>this.unsubscribe(n),t.signal}static source(){let t;return{token:new vf(function(o){t=o}),cancel:t}}};function Ov(e){return function(n){return e.apply(null,n)}}function Lv(e){return _.isObject(e)&&e.isAxiosError===!0}const $i={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries($i).forEach(([e,t])=>{$i[t]=e});function yf(e){const t=new Vt(e),n=Yd(Vt.prototype.request,t);return _.extend(n,Vt.prototype,t,{allOwnKeys:!0}),_.extend(n,t,null,{allOwnKeys:!0}),n.create=function(o){return yf(Xt(e,o))},n}const H=yf(Fr);H.Axios=Vt;H.CanceledError=Ar;H.CancelToken=Tv;H.isCancel=cf;H.VERSION=gf;H.toFormData=cl;H.AxiosError=O;H.Cancel=H.CanceledError;H.all=function(t){return Promise.all(t)};H.spread=Ov;H.isAxiosError=Lv;H.mergeConfig=Xt;H.AxiosHeaders=ke;H.formToJSON=e=>uf(_.isHTMLForm(e)?new FormData(e):e);H.getAdapter=hf.getAdapter;H.HttpStatusCode=$i;H.default=H;const{Axios:Xv,AxiosError:Yv,CanceledError:Jv,isCancel:Gv,CancelToken:Zv,VERSION:ey,all:ty,Cancel:ny,isAxiosError:ry,spread:oy,toFormData:ly,AxiosHeaders:iy,HttpStatusCode:sy,formToJSON:ay,getAdapter:uy,mergeConfig:cy}=H;function zv({product:e}){const t=n=>({ingredients:"◆","dark-chocolate":"■",beverages:"●"})[n]||"◆";return c.jsxs("article",{className:"product-card reveal",children:[c.jsxs("div",{className:"product-card__image-container",children:[c.jsx("div",{className:"product-card__image-placeholder",children:c.jsx("span",{className:"product-card__icon",children:t(e.category)})}),e.intensity&&c.jsxs("span",{className:"product-card__intensity",children:[e.intensity,"%"]})]}),c.jsxs("div",{className:"product-card__content",children:[c.jsx("span",{className:"product-card__category",children:e.category.replace("-"," ")}),c.jsx("h3",{className:"product-card__title",children:e.name}),c.jsx("p",{className:"product-card__description",children:e.description}),c.jsxs(et,{to:"/products",className:"product-card__cta",children:["Learn More",c.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:c.jsx("path",{d:"M5 12h14M12 5l7 7-7 7"})})]})]}),c.jsx("style",{children:`
        .product-card {
          background: var(--color-surface);
          border-radius: var(--border-radius-md);
          overflow: hidden;
          transition: all 0.4s ease;
          border: 1px solid rgba(200, 151, 58, 0.1);
          min-width: 300px;
          flex-shrink: 0;
        }

        .product-card:hover {
          transform: translateY(-8px);
          border-color: var(--color-secondary);
          box-shadow: var(--shadow-glow);
        }

        .product-card__image-container {
          position: relative;
          aspect-ratio: 4/3;
          overflow: hidden;
        }

        .product-card__image-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-surface) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-card__icon {
          font-size: 4rem;
          color: var(--color-secondary);
          opacity: 0.6;
        }

        .product-card__intensity {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--color-secondary);
          color: var(--color-primary);
          font-family: var(--font-display);
          font-size: 0.9rem;
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: var(--border-radius-sm);
        }

        .product-card__content {
          padding: 1.5rem;
        }

        .product-card__category {
          font-family: var(--font-body);
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-secondary);
        }

        .product-card__title {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0.5rem 0;
          color: var(--color-text-light);
        }

        .product-card__description {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.6;
          margin-bottom: 1.25rem;
        }

        .product-card__cta {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-body);
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-secondary);
          transition: gap 0.3s ease;
        }

        .product-card__cta:hover {
          gap: 0.75rem;
        }

        .product-card__cta svg {
          transition: transform 0.3s ease;
        }

        .product-card__cta:hover svg {
          transform: translateX(4px);
        }
      `})]})}function Fv(){const[e,t]=E.useState([]),[n,r]=E.useState(!0);return E.useEffect(()=>{(async()=>{try{const i=(await H.get("/api/products")).data.filter(s=>s.featured);t(i)}catch(l){console.error("Failed to fetch products:",l)}finally{r(!1)}})()},[]),n?c.jsx("section",{className:"product-showcase section",children:c.jsx("div",{className:"container",children:c.jsx("div",{className:"loading",children:c.jsx("div",{className:"loading-spinner"})})})}):c.jsxs("section",{className:"product-showcase section",children:[c.jsxs("div",{className:"container",children:[c.jsxs("div",{className:"product-showcase__header reveal",children:[c.jsx("span",{className:"accent-text",children:"Our Collection"}),c.jsx("h2",{children:"Signature Products"}),c.jsx("p",{className:"product-showcase__subtitle",children:"From pure cocoa ingredients to decadent confections, each product embodies our commitment to exceptional chocolate."})]}),c.jsx("div",{className:"product-showcase__grid",children:e.map((o,l)=>c.jsx("div",{className:"reveal",style:{animationDelay:`${l*100}ms`},children:c.jsx(zv,{product:o})},o.id))})]}),c.jsx("style",{children:`
        .product-showcase {
          background: var(--color-primary);
        }

        .product-showcase__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .product-showcase__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .product-showcase__header h2 {
          margin: 0.5rem 0 1rem;
          color: var(--color-text-light);
        }

        .product-showcase__subtitle {
          max-width: 600px;
          margin: 0 auto;
          color: var(--color-text-muted);
        }

        .product-showcase__grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .product-showcase__grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 1.5rem;
            padding-bottom: 1rem;
            -webkit-overflow-scrolling: touch;
          }

          .product-showcase__grid > div {
            min-width: 85vw;
            scroll-snap-align: start;
          }
        }
      `})]})}function en(e={}){const t=E.useRef(null),[n,r]=E.useState(!1);return E.useEffect(()=>{const o=t.current;if(!o)return;const l=new IntersectionObserver(([i])=>{i.isIntersecting&&(r(!0),e.once!==!1&&l.unobserve(o))},{threshold:e.threshold||.1,rootMargin:e.rootMargin||"0px 0px -50px 0px"});return l.observe(o),()=>l.disconnect()},[e.threshold,e.rootMargin,e.once]),[t,n]}const Av=[{icon:c.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 48 48",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[c.jsx("circle",{cx:"24",cy:"24",r:"20"}),c.jsx("path",{d:"M24 14v10l6 6"}),c.jsx("circle",{cx:"24",cy:"24",r:"4"})]}),title:"100% Pure Ingredients",description:"No fillers, no additives. Just pure cocoa essence in its most authentic form."},{icon:c.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 48 48",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[c.jsx("path",{d:"M24 4L4 14v16c0 10 8.5 18.5 20 22 11.5-3.5 20-12 20-22V14L24 4z"}),c.jsx("path",{d:"M14 24l6 6 14-14"})]}),title:"Ethically Sourced Cacao",description:"We partner directly with farmers who share our commitment to sustainable practices."},{icon:c.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 48 48",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[c.jsx("path",{d:"M24 4v8M24 36v8M4 24h8M36 24h8"}),c.jsx("path",{d:"M12 12l5 5M31 31l5 5M12 36l5-5M31 17l5-5"}),c.jsx("circle",{cx:"24",cy:"24",r:"10"})]}),title:"Chef & Industry Grade",description:"Trusted by professional chocolatiers and culinary experts worldwide."}];function Dv(){const[e,t]=en({threshold:.2});return c.jsxs("section",{className:"why-velmoree section",ref:e,children:[c.jsxs("div",{className:"container",children:[c.jsxs("div",{className:`why-velmoree__header reveal ${t?"visible":""}`,children:[c.jsx("span",{className:"accent-text",children:"Why Choose Us"}),c.jsx("h2",{children:"The Velmoree Difference"})]}),c.jsx("div",{className:"why-velmoree__grid",children:Av.map((n,r)=>c.jsxs("div",{className:`why-velmoree__card reveal ${t?"visible":""}`,style:{transitionDelay:`${r*150}ms`},children:[c.jsx("div",{className:"why-velmoree__icon",children:n.icon}),c.jsx("h3",{className:"why-velmoree__title",children:n.title}),c.jsx("p",{className:"why-velmoree__description",children:n.description})]},r))})]}),c.jsx("style",{children:`
        .why-velmoree {
          background: var(--color-surface);
        }

        .why-velmoree__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .why-velmoree__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .why-velmoree__header h2 {
          margin: 0.5rem 0;
          color: var(--color-text-light);
        }

        .why-velmoree__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
        }

        .why-velmoree__card {
          text-align: center;
          padding: 2.5rem 1.5rem;
          background: var(--color-primary);
          border-radius: var(--border-radius-md);
          border: 1px solid rgba(200, 151, 58, 0.1);
          transition: all 0.4s ease;
        }

        .why-velmoree__card:hover {
          border-color: var(--color-secondary);
          transform: translateY(-4px);
        }

        .why-velmoree__icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          margin-bottom: 1.5rem;
          color: var(--color-secondary);
          border: 1px solid rgba(200, 151, 58, 0.3);
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .why-velmoree__card:hover .why-velmoree__icon {
          background: rgba(200, 151, 58, 0.1);
          border-color: var(--color-secondary);
        }

        .why-velmoree__title {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-text-light);
          margin-bottom: 1rem;
        }

        .why-velmoree__description {
          font-size: 0.95rem;
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        @media (max-width: 900px) {
          .why-velmoree__grid {
            grid-template-columns: 1fr;
            gap: 2rem;
            max-width: 500px;
            margin: 0 auto;
          }
        }
      `})]})}function Iv(){const[e,t]=E.useState([]),[n,r]=E.useState(null),[o,l]=en({threshold:.2});E.useEffect(()=>{(async()=>{try{const u=(await H.get("/api/products")).data.filter(d=>d.category==="dark-chocolate");t(u),u.length>0&&r(u[0])}catch(a){console.error("Failed to fetch dark chocolates:",a)}})()},[]);const i=[70,80,85,90];return c.jsxs("section",{className:"dark-range section",ref:o,children:[c.jsxs("div",{className:"container",children:[c.jsxs("div",{className:`dark-range__header reveal ${l?"visible":""}`,children:[c.jsx("span",{className:"accent-text",children:"The Spectrum of Intensity"}),c.jsx("h2",{children:"Dark Chocolate Range"}),c.jsx("p",{className:"dark-range__subtitle",children:"From subtly bold to purely intense, our dark chocolate collection spans the full spectrum of cocoa expression."})]}),c.jsx("div",{className:`dark-range__spectrum reveal ${l?"visible":""}`,style:{transitionDelay:"150ms"},children:i.map((s,a)=>{const u=e.find(f=>f.intensity===s),d=(n==null?void 0:n.intensity)===s;return c.jsx("button",{className:`dark-range__bar ${d?"dark-range__bar--selected":""}`,onClick:()=>u&&r(u),style:{"--bar-intensity":s,"--bar-color":`rgba(200, 151, 58, ${.3+(s-70)*.025})`},children:c.jsxs("span",{className:"dark-range__percentage",children:[s,"%"]})},s)})}),n&&c.jsxs("div",{className:`dark-range__detail reveal ${l?"visible":""}`,style:{transitionDelay:"300ms"},children:[c.jsxs("div",{className:"dark-range__detail-content",children:[c.jsxs("span",{className:"dark-range__detail-intensity",children:[n.intensity,"%"]}),c.jsx("h3",{className:"dark-range__detail-title",children:n.name}),c.jsx("p",{className:"dark-range__detail-description",children:n.longDescription})]}),c.jsx("div",{className:"dark-range__detail-visual",children:c.jsx("div",{className:"dark-range__color-block",style:{"--intensity":n.intensity}})})]})]}),c.jsx("style",{children:`
        .dark-range {
          background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-surface) 100%);
        }

        .dark-range__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .dark-range__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .dark-range__header h2 {
          margin: 0.5rem 0 1rem;
          color: var(--color-text-light);
        }

        .dark-range__subtitle {
          max-width: 600px;
          margin: 0 auto;
          color: var(--color-text-muted);
        }

        .dark-range__spectrum {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .dark-range__bar {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding: 1rem 2rem;
          background: var(--color-surface);
          border: 2px solid transparent;
          border-radius: var(--border-radius-md);
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 120px;
        }

        .dark-range__bar:hover {
          border-color: var(--color-secondary);
          transform: translateY(-4px);
        }

        .dark-range__bar--selected {
          border-color: var(--color-secondary);
          background: rgba(200, 151, 58, 0.1);
        }

        .dark-range__percentage {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 700;
          color: var(--color-secondary);
        }

        .dark-range__detail {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          background: var(--color-surface);
          border-radius: var(--border-radius-lg);
          padding: 3rem;
          border: 1px solid rgba(200, 151, 58, 0.2);
        }

        .dark-range__detail-intensity {
          font-family: var(--font-display);
          font-size: 4rem;
          font-weight: 700;
          color: var(--color-secondary);
          line-height: 1;
        }

        .dark-range__detail-title {
          font-family: var(--font-display);
          font-size: 1.75rem;
          color: var(--color-text-light);
          margin: 0.5rem 0 1rem;
        }

        .dark-range__detail-description {
          color: var(--color-text-muted);
          line-height: 1.8;
        }

        .dark-range__detail-visual {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dark-range__color-block {
          width: 200px;
          height: 200px;
          background: linear-gradient(
            135deg,
            hsl(25, ${20+20*.5}%, ${15+20*.3}%) 0%,
            hsl(20, 60%, ${10+20*.3}%) 100%
          );
          border-radius: var(--border-radius-lg);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        }

        @media (max-width: 900px) {
          .dark-range__detail {
            grid-template-columns: 1fr;
            gap: 2rem;
            padding: 2rem;
          }

          .dark-range__detail-visual {
            order: -1;
          }

          .dark-range__color-block {
            width: 150px;
            height: 150px;
          }
        }
      `})]})}const Uv=[{quote:"Velmoree's chocolate mass has transformed our praline recipes. The depth of flavor is unmatched by any supplier we've worked with.",author:"Marcus Chen",role:"Executive Chocolatier",company:"Noir Patisserie, San Francisco"},{quote:"Finally, a supplier who understands that professional kitchens need ingredient-grade chocolate, not confectionery-grade. Velmoree delivers consistency every single time.",author:"Isabella Romano",role:"Head Chef",company:"Café Cacao, New York"},{quote:"The 90% dark chocolate is exceptional. Clean, intense, with remarkable complexity. Our customers can't get enough of it.",author:"Thomas Bergström",role:"Owner",company:"Bergström Choklad, Stockholm"}];function Mv(){const[e,t]=en({threshold:.2});return c.jsxs("section",{className:"testimonials section",ref:e,children:[c.jsxs("div",{className:"container",children:[c.jsxs("div",{className:`testimonials__header reveal ${t?"visible":""}`,children:[c.jsx("span",{className:"accent-text",children:"What Our Partners Say"}),c.jsx("h2",{children:"Trusted by Professionals"})]}),c.jsx("div",{className:"testimonials__grid",children:Uv.map((n,r)=>c.jsxs("blockquote",{className:`testimonials__card reveal ${t?"visible":""}`,style:{transitionDelay:`${r*150}ms`},children:[c.jsx("div",{className:"testimonials__quote-mark",children:'"'}),c.jsx("p",{className:"testimonials__quote",children:n.quote}),c.jsxs("footer",{className:"testimonials__author",children:[c.jsx("span",{className:"testimonials__name",children:n.author}),c.jsx("span",{className:"testimonials__role",children:n.role}),c.jsx("span",{className:"testimonials__company",children:n.company})]})]},r))})]}),c.jsx("style",{children:`
        .testimonials {
          background: var(--color-primary);
        }

        .testimonials__header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .testimonials__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .testimonials__header h2 {
          margin: 0.5rem 0;
          color: var(--color-text-light);
        }

        .testimonials__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .testimonials__card {
          background: var(--color-surface);
          border-radius: var(--border-radius-md);
          padding: 2rem;
          border: 1px solid rgba(200, 151, 58, 0.1);
          transition: all 0.4s ease;
          position: relative;
        }

        .testimonials__card:hover {
          border-color: rgba(200, 151, 58, 0.3);
          transform: translateY(-4px);
        }

        .testimonials__quote-mark {
          font-family: var(--font-display);
          font-size: 4rem;
          line-height: 1;
          color: var(--color-secondary);
          opacity: 0.3;
          position: absolute;
          top: 1rem;
          left: 1.5rem;
        }

        .testimonials__quote {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-text-light);
          line-height: 1.7;
          margin-bottom: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .testimonials__author {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          border-top: 1px solid rgba(200, 151, 58, 0.2);
          padding-top: 1rem;
        }

        .testimonials__name {
          font-family: var(--font-display);
          font-weight: 600;
          color: var(--color-secondary);
        }

        .testimonials__role {
          font-size: 0.85rem;
          color: var(--color-text-muted);
        }

        .testimonials__company {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          opacity: 0.7;
        }

        @media (max-width: 1000px) {
          .testimonials__grid {
            grid-template-columns: 1fr;
            max-width: 600px;
            margin: 0 auto;
          }
        }
      `})]})}function bv(){const[e,t]=en({threshold:.3});return c.jsxs("section",{className:"cta-section section",ref:e,children:[c.jsx("div",{className:"cta-section__background"}),c.jsx("div",{className:"container",children:c.jsxs("div",{className:`cta-section__content reveal ${t?"visible":""}`,children:[c.jsx("span",{className:"accent-text",children:"Let's Create Together"}),c.jsx("h2",{children:"Ready to Work With Us?"}),c.jsx("p",{className:"cta-section__subtitle",children:"Whether you're a chef, baker, or chocolatier, we're here to partner with your vision. Get in touch to discuss wholesale options, custom formulations, or just to say hello."}),c.jsxs("div",{className:"cta-section__actions",children:[c.jsx(et,{to:"/contact",className:"btn btn-primary",children:"Get in Touch"}),c.jsx(et,{to:"/products",className:"btn btn-secondary",children:"View Products"})]})]})}),c.jsx("style",{children:`
        .cta-section {
          position: relative;
          overflow: hidden;
        }

        .cta-section__background {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            var(--color-surface) 0%,
            var(--color-primary) 50%,
            var(--color-surface) 100%
          );
        }

        .cta-section__background::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            rgba(200, 151, 58, 0.1) 0%,
            transparent 70%
          );
        }

        .cta-section__content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .cta-section__content .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .cta-section__content h2 {
          margin: 0.5rem 0 1.5rem;
          color: var(--color-text-light);
        }

        .cta-section__subtitle {
          color: var(--color-text-muted);
          margin-bottom: 2.5rem;
          line-height: 1.8;
        }

        .cta-section__actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .cta-section__actions {
            flex-direction: column;
            align-items: center;
          }
        }
      `})]})}function Bv(){return c.jsxs("div",{className:"home",children:[c.jsx(Zh,{}),c.jsx(eg,{}),c.jsx(Fv,{}),c.jsx(Dv,{}),c.jsx(Iv,{}),c.jsx(Mv,{}),c.jsx(bv,{})]})}function $v(){const[e,t]=E.useState([]),[n,r]=E.useState(!0),[o,l]=E.useState("all"),[i,s]=en({threshold:.1});E.useEffect(()=>{(async()=>{try{const g=await H.get("/api/products");t(g.data)}catch(g){console.error("Failed to fetch products:",g)}finally{r(!1)}})()},[]);const a=[{id:"all",label:"All Products"},{id:"ingredients",label:"Cocoa Ingredients"},{id:"dark-chocolate",label:"Dark Chocolates"},{id:"beverages",label:"Beverages"}],u=o==="all"?e:e.filter(f=>f.category===o),d=f=>({ingredients:"◆","dark-chocolate":"■",beverages:"●"})[f]||"◆";return n?c.jsx("div",{className:"products-page",children:c.jsx("div",{className:"products-page__hero",children:c.jsx("div",{className:"container",children:c.jsx("div",{className:"loading",children:c.jsx("div",{className:"loading-spinner"})})})})}):c.jsxs("div",{className:"products-page",children:[c.jsx("div",{className:"products-page__hero",children:c.jsx("div",{className:"container",children:c.jsxs("div",{className:`products-page__header reveal ${s?"visible":""}`,ref:i,children:[c.jsx("span",{className:"accent-text",children:"Our Collection"}),c.jsx("h1",{children:"Products"}),c.jsx("p",{className:"products-page__description",children:"From pure cocoa ingredients to exquisite dark chocolate bars, each product embodies our commitment to exceptional quality."})]})})}),c.jsx("section",{className:"products-page__content section",children:c.jsxs("div",{className:"container",children:[c.jsx("div",{className:"products-page__filters",children:a.map(({id:f,label:g})=>c.jsx("button",{className:`products-page__filter ${o===f?"products-page__filter--active":""}`,onClick:()=>l(f),children:g},f))}),c.jsx("div",{className:"products-page__grid",children:u.map((f,g)=>c.jsxs("article",{className:"product-item reveal visible",style:{transitionDelay:`${g*80}ms`},children:[c.jsxs("div",{className:"product-item__image",children:[c.jsx("div",{className:"product-item__placeholder",children:c.jsx("span",{className:"product-item__icon",children:d(f.category)})}),f.intensity&&c.jsxs("span",{className:"product-item__badge",children:[f.intensity,"%"]})]}),c.jsxs("div",{className:"product-item__content",children:[c.jsx("span",{className:"product-item__category",children:f.category.replace("-"," ")}),c.jsx("h3",{className:"product-item__name",children:f.name}),c.jsx("p",{className:"product-item__description",children:f.description}),c.jsx("div",{className:"product-item__tags",children:f.tags.slice(0,3).map(w=>c.jsx("span",{className:"product-item__tag",children:w},w))})]})]},f.id))})]})}),c.jsx("style",{children:`
        .products-page__hero {
          padding: 12rem 0 5rem;
          background: linear-gradient(180deg, var(--color-surface) 0%, var(--color-primary) 100%);
        }

        .products-page__header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .products-page__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .products-page__header h1 {
          margin: 0.5rem 0 1rem;
          color: var(--color-text-light);
        }

        .products-page__description {
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        .products-page__filters {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 4rem;
          flex-wrap: wrap;
        }

        .products-page__filter {
          padding: 0.75rem 1.5rem;
          font-family: var(--font-body);
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-text-muted);
          background: transparent;
          border: 1px solid rgba(200, 151, 58, 0.2);
          border-radius: var(--border-radius-sm);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .products-page__filter:hover {
          border-color: var(--color-secondary);
          color: var(--color-text-light);
        }

        .products-page__filter--active {
          background: var(--color-secondary);
          border-color: var(--color-secondary);
          color: var(--color-primary);
        }

        .products-page__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        .product-item {
          background: var(--color-surface);
          border-radius: var(--border-radius-md);
          overflow: hidden;
          border: 1px solid rgba(200, 151, 58, 0.1);
          transition: all 0.4s ease;
          display: flex;
          flex-direction: column;
        }

        .product-item:hover {
          border-color: var(--color-secondary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-glow);
        }

        .product-item__image {
          position: relative;
          aspect-ratio: 16/10;
        }

        .product-item__placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-surface) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-item__icon {
          font-size: 3rem;
          color: var(--color-secondary);
          opacity: 0.5;
        }

        .product-item__badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--color-secondary);
          color: var(--color-primary);
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: var(--border-radius-sm);
        }

        .product-item__content {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .product-item__category {
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-secondary);
        }

        .product-item__name {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--color-text-light);
          margin: 0.5rem 0;
        }

        .product-item__description {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.6;
          flex: 1;
        }

        .product-item__tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(200, 151, 58, 0.1);
        }

        .product-item__tag {
          font-size: 0.75rem;
          color: var(--color-text-muted);
          background: rgba(200, 151, 58, 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: var(--border-radius-sm);
        }

        @media (max-width: 768px) {
          .products-page__grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function Vv(){const[e,t]=en({threshold:.1});return c.jsxs("div",{className:"about-page",children:[c.jsx("div",{className:"about-page__hero",children:c.jsx("div",{className:"container",children:c.jsxs("div",{className:`about-page__header reveal ${t?"visible":""}`,ref:e,children:[c.jsx("span",{className:"accent-text",children:"Our Story"}),c.jsx("h1",{children:"About Velmoree"})]})})}),c.jsx("section",{className:"about-page__content section",children:c.jsx("div",{className:"container",children:c.jsxs("div",{className:"about-page__grid",children:[c.jsxs("div",{className:"about-page__text",children:[c.jsx("h2",{children:"Crafting Chocolate Excellence"}),c.jsx("p",{children:"Founded in 2019, Velmoree emerged from a simple belief: that exceptional chocolate begins with exceptional ingredients. We set out to create a supplier that professional chocolatiers, bakers, and culinary artists could trust — one that would never compromise on purity or quality."}),c.jsx("p",{children:'Our name, inspired by the French word for "more beautiful," reflects our commitment to elevating the craft of chocolate making. Every product we create is a testament to this dedication — from our single-origin cocoa powders to our precisely tempered dark chocolate bars.'}),c.jsx("h3",{children:"Our Philosophy"}),c.jsx("p",{children:"We believe that great chocolate should speak for itself. No artificial flavors, no fillers, no shortcuts. Just carefully sourced cacao, traditional techniques, and an unwavering focus on purity. This philosophy guides every decision we make, from bean selection to packaging design."})]}),c.jsxs("div",{className:"about-page__values",children:[c.jsxs("div",{className:"about-page__value-card",children:[c.jsx("span",{className:"about-page__value-number",children:"01"}),c.jsx("h4",{children:"Purity Above All"}),c.jsx("p",{children:"100% cocoa, zero compromises. Every product meets our exacting standards for purity and flavor."})]}),c.jsxs("div",{className:"about-page__value-card",children:[c.jsx("span",{className:"about-page__value-number",children:"02"}),c.jsx("h4",{children:"Ethical Sourcing"}),c.jsx("p",{children:"We partner directly with cacao farmers who share our commitment to sustainable, ethical practices."})]}),c.jsxs("div",{className:"about-page__value-card",children:[c.jsx("span",{className:"about-page__value-number",children:"03"}),c.jsx("h4",{children:"Craftsmanship"}),c.jsx("p",{children:"Small batches, meticulous quality control, and techniques refined over years of chocolate making."})]})]})]})})}),c.jsx("section",{className:"about-page__manifesto section",children:c.jsx("div",{className:"container",children:c.jsx("div",{className:"about-page__manifesto-content",children:c.jsx("blockquote",{className:"about-page__quote",children:`"We don't just sell chocolate ingredients. We craft the foundation upon which culinary masterpieces are built."`})})})}),c.jsx("style",{children:`
        .about-page__hero {
          padding: 12rem 0 5rem;
          background: linear-gradient(180deg, var(--color-surface) 0%, var(--color-primary) 100%);
        }

        .about-page__header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .about-page__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .about-page__header h1 {
          margin: 0.5rem 0;
          color: var(--color-text-light);
        }

        .about-page__content {
          background: var(--color-primary);
        }

        .about-page__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
        }

        .about-page__text h2 {
          font-family: var(--font-display);
          font-size: 2rem;
          color: var(--color-text-light);
          margin-bottom: 1.5rem;
        }

        .about-page__text h3 {
          font-family: var(--font-display);
          font-size: 1.5rem;
          color: var(--color-secondary);
          margin: 2rem 0 1rem;
        }

        .about-page__text p {
          color: var(--color-text-muted);
          line-height: 1.8;
          margin-bottom: 1.25rem;
        }

        .about-page__values {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .about-page__value-card {
          background: var(--color-surface);
          padding: 2rem;
          border-radius: var(--border-radius-md);
          border: 1px solid rgba(200, 151, 58, 0.1);
          transition: all 0.3s ease;
        }

        .about-page__value-card:hover {
          border-color: rgba(200, 151, 58, 0.3);
          transform: translateX(8px);
        }

        .about-page__value-number {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--color-secondary);
          opacity: 0.3;
          display: block;
          line-height: 1;
          margin-bottom: 0.5rem;
        }

        .about-page__value-card h4 {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--color-text-light);
          margin-bottom: 0.75rem;
        }

        .about-page__value-card p {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.6;
        }

        .about-page__manifesto {
          background: var(--color-surface);
        }

        .about-page__manifesto-content {
          max-width: 900px;
          margin: 0 auto;
          text-align: center;
        }

        .about-page__quote {
          font-family: var(--font-accent);
          font-size: clamp(1.5rem, 3vw, 2.25rem);
          font-style: italic;
          color: var(--color-text-light);
          line-height: 1.5;
          position: relative;
          padding: 2rem;
        }

        .about-page__quote::before {
          content: '"';
          font-family: var(--font-display);
          font-size: 6rem;
          color: var(--color-secondary);
          opacity: 0.2;
          position: absolute;
          top: -1rem;
          left: 0;
        }

        @media (max-width: 900px) {
          .about-page__grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `})]})}function Wv(){const[e,t]=E.useState({name:"",email:"",company:"",message:""}),[n,r]=E.useState({}),[o,l]=E.useState(!1),[i,s]=E.useState(null),[a,u]=en({threshold:.1}),d=()=>{const w={};return e.name.trim()||(w.name="Name is required"),e.email.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)||(w.email="Please enter a valid email"):w.email="Email is required",e.message.trim()||(w.message="Message is required"),r(w),Object.keys(w).length===0},f=w=>{const{name:v,value:y}=w.target;t(x=>({...x,[v]:y})),n[v]&&r(x=>({...x,[v]:null}))},g=async w=>{var v,y;if(w.preventDefault(),!!d()){l(!0),s(null);try{await H.post("/api/contact",e),s({type:"success",message:"Thank you for reaching out. We will be in touch soon."}),t({name:"",email:"",company:"",message:""})}catch(x){s({type:"error",message:((y=(v=x.response)==null?void 0:v.data)==null?void 0:y.error)||"Something went wrong. Please try again."})}finally{l(!1)}}};return c.jsxs("div",{className:"contact-page",children:[c.jsx("div",{className:"contact-page__hero",children:c.jsx("div",{className:"container",children:c.jsxs("div",{className:`contact-page__header reveal ${u?"visible":""}`,ref:a,children:[c.jsx("span",{className:"accent-text",children:"Get in Touch"}),c.jsx("h1",{children:"Contact Us"}),c.jsx("p",{className:"contact-page__description",children:"Whether you're interested in our products, partnership opportunities, or just want to say hello, we'd love to hear from you."})]})})}),c.jsx("section",{className:"contact-page__content section",children:c.jsx("div",{className:"container",children:c.jsxs("div",{className:"contact-page__grid",children:[c.jsx("div",{className:"contact-page__form-wrapper",children:c.jsxs("form",{className:"contact-form",onSubmit:g,noValidate:!0,children:[c.jsxs("div",{className:"contact-form__group",children:[c.jsx("label",{htmlFor:"name",className:"contact-form__label",children:"Name *"}),c.jsx("input",{type:"text",id:"name",name:"name",value:e.name,onChange:f,className:`contact-form__input ${n.name?"contact-form__input--error":""}`,placeholder:"Your full name",disabled:o}),n.name&&c.jsx("span",{className:"contact-form__error",children:n.name})]}),c.jsxs("div",{className:"contact-form__group",children:[c.jsx("label",{htmlFor:"email",className:"contact-form__label",children:"Email *"}),c.jsx("input",{type:"email",id:"email",name:"email",value:e.email,onChange:f,className:`contact-form__input ${n.email?"contact-form__input--error":""}`,placeholder:"your.email@company.com",disabled:o}),n.email&&c.jsx("span",{className:"contact-form__error",children:n.email})]}),c.jsxs("div",{className:"contact-form__group",children:[c.jsx("label",{htmlFor:"company",className:"contact-form__label",children:"Company"}),c.jsx("input",{type:"text",id:"company",name:"company",value:e.company,onChange:f,className:"contact-form__input",placeholder:"Your company name (optional)",disabled:o})]}),c.jsxs("div",{className:"contact-form__group",children:[c.jsx("label",{htmlFor:"message",className:"contact-form__label",children:"Message *"}),c.jsx("textarea",{id:"message",name:"message",value:e.message,onChange:f,className:`contact-form__textarea ${n.message?"contact-form__input--error":""}`,placeholder:"How can we help you?",rows:5,disabled:o}),n.message&&c.jsx("span",{className:"contact-form__error",children:n.message})]}),c.jsx("button",{type:"submit",className:"btn btn-primary contact-form__submit",disabled:o,children:o?"Sending...":"Send Message"}),i&&c.jsx("div",{className:`contact-form__status contact-form__status--${i.type}`,children:i.message})]})}),c.jsxs("div",{className:"contact-page__info",children:[c.jsxs("div",{className:"contact-page__info-card",children:[c.jsx("h3",{children:"Direct Contact"}),c.jsx("p",{children:"hello@velmoree.com"}),c.jsx("p",{children:"+1 (415) 555-0132"})]}),c.jsxs("div",{className:"contact-page__info-card",children:[c.jsx("h3",{children:"Location"}),c.jsx("p",{children:"San Francisco, CA"}),c.jsx("p",{children:"United States"})]}),c.jsxs("div",{className:"contact-page__info-card",children:[c.jsx("h3",{children:"Business Hours"}),c.jsx("p",{children:"Monday - Friday"}),c.jsx("p",{children:"9:00 AM - 6:00 PM PST"})]})]})]})})}),c.jsx("style",{children:`
        .contact-page__hero {
          padding: 12rem 0 5rem;
          background: linear-gradient(180deg, var(--color-surface) 0%, var(--color-primary) 100%);
        }

        .contact-page__header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .contact-page__header .accent-text {
          font-family: var(--font-accent);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-secondary);
        }

        .contact-page__header h1 {
          margin: 0.5rem 0 1rem;
          color: var(--color-text-light);
        }

        .contact-page__description {
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        .contact-page__content {
          background: var(--color-primary);
        }

        .contact-page__grid {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 5rem;
          align-items: start;
        }

        .contact-form {
          background: var(--color-surface);
          padding: 3rem;
          border-radius: var(--border-radius-lg);
          border: 1px solid rgba(200, 151, 58, 0.1);
        }

        .contact-form__group {
          margin-bottom: 1.5rem;
        }

        .contact-form__label {
          display: block;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--color-text-light);
          margin-bottom: 0.5rem;
        }

        .contact-form__input,
        .contact-form__textarea {
          width: 100%;
          padding: 1rem;
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--color-text-light);
          background: var(--color-primary);
          border: 1px solid rgba(200, 151, 58, 0.2);
          border-radius: var(--border-radius-sm);
          transition: all 0.3s ease;
        }

        .contact-form__input::placeholder,
        .contact-form__textarea::placeholder {
          color: var(--color-text-muted);
        }

        .contact-form__input:focus,
        .contact-form__textarea:focus {
          outline: none;
          border-color: var(--color-secondary);
          box-shadow: 0 0 0 3px rgba(200, 151, 58, 0.1);
        }

        .contact-form__input--error {
          border-color: #e74c3c;
        }

        .contact-form__textarea {
          resize: vertical;
          min-height: 120px;
        }

        .contact-form__error {
          display: block;
          font-size: 0.8rem;
          color: #e74c3c;
          margin-top: 0.5rem;
        }

        .contact-form__submit {
          width: 100%;
          padding: 1rem 2rem;
          font-size: 1rem;
        }

        .contact-form__submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .contact-form__status {
          margin-top: 1.5rem;
          padding: 1rem;
          border-radius: var(--border-radius-sm);
          text-align: center;
          font-size: 0.9rem;
        }

        .contact-form__status--success {
          background: rgba(39, 174, 96, 0.1);
          color: #27ae60;
          border: 1px solid rgba(39, 174, 96, 0.3);
        }

        .contact-form__status--error {
          background: rgba(231, 76, 60, 0.1);
          color: #e74c3c;
          border: 1px solid rgba(231, 76, 60, 0.3);
        }

        .contact-page__info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-page__info-card {
          background: var(--color-surface);
          padding: 2rem;
          border-radius: var(--border-radius-md);
          border: 1px solid rgba(200, 151, 58, 0.1);
        }

        .contact-page__info-card h3 {
          font-family: var(--font-display);
          font-size: 1.1rem;
          color: var(--color-secondary);
          margin-bottom: 1rem;
        }

        .contact-page__info-card p {
          font-size: 0.95rem;
          color: var(--color-text-muted);
          margin-bottom: 0.25rem;
        }

        @media (max-width: 900px) {
          .contact-page__grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `})]})}function Hv(){return c.jsxs("div",{className:"app",children:[c.jsx(Jh,{}),c.jsx("main",{children:c.jsxs(bh,{children:[c.jsx(Xn,{path:"/",element:c.jsx(Bv,{})}),c.jsx(Xn,{path:"/products",element:c.jsx($v,{})}),c.jsx(Xn,{path:"/about",element:c.jsx(Vv,{})}),c.jsx(Xn,{path:"/contact",element:c.jsx(Wv,{})})]})}),c.jsx(Gh,{})]})}Vl.createRoot(document.getElementById("root")).render(c.jsx(Du.StrictMode,{children:c.jsx(qh,{children:c.jsx(Hv,{})})}));
