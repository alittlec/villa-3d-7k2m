(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();function of(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var vd={exports:{}},_a={},yd={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var eg;function _y(){if(eg)return xt;eg=1;var o=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),g=Symbol.iterator;function _(L){return L===null||typeof L!="object"?null:(L=g&&L[g]||L["@@iterator"],typeof L=="function"?L:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(L,G,xe){this.props=L,this.context=G,this.refs=E,this.updater=xe||x}S.prototype.isReactComponent={},S.prototype.setState=function(L,G){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,G,"setState")},S.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function y(){}y.prototype=S.prototype;function U(L,G,xe){this.props=L,this.context=G,this.refs=E,this.updater=xe||x}var I=U.prototype=new y;I.constructor=U,M(I,S.prototype),I.isPureReactComponent=!0;var b=Array.isArray,Y=Object.prototype.hasOwnProperty,P={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function O(L,G,xe){var $,se={},Se=null,me=null;if(G!=null)for($ in G.ref!==void 0&&(me=G.ref),G.key!==void 0&&(Se=""+G.key),G)Y.call(G,$)&&!D.hasOwnProperty($)&&(se[$]=G[$]);var ie=arguments.length-2;if(ie===1)se.children=xe;else if(1<ie){for(var Ce=Array(ie),re=0;re<ie;re++)Ce[re]=arguments[re+2];se.children=Ce}if(L&&L.defaultProps)for($ in ie=L.defaultProps,ie)se[$]===void 0&&(se[$]=ie[$]);return{$$typeof:o,type:L,key:Se,ref:me,props:se,_owner:P.current}}function R(L,G){return{$$typeof:o,type:L.type,key:G,ref:L.ref,props:L.props,_owner:L._owner}}function A(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function F(L){var G={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(xe){return G[xe]})}var te=/\/+/g;function j(L,G){return typeof L=="object"&&L!==null&&L.key!=null?F(""+L.key):G.toString(36)}function fe(L,G,xe,$,se){var Se=typeof L;(Se==="undefined"||Se==="boolean")&&(L=null);var me=!1;if(L===null)me=!0;else switch(Se){case"string":case"number":me=!0;break;case"object":switch(L.$$typeof){case o:case e:me=!0}}if(me)return me=L,se=se(me),L=$===""?"."+j(me,0):$,b(se)?(xe="",L!=null&&(xe=L.replace(te,"$&/")+"/"),fe(se,G,xe,"",function(re){return re})):se!=null&&(A(se)&&(se=R(se,xe+(!se.key||me&&me.key===se.key?"":(""+se.key).replace(te,"$&/")+"/")+L)),G.push(se)),1;if(me=0,$=$===""?".":$+":",b(L))for(var ie=0;ie<L.length;ie++){Se=L[ie];var Ce=$+j(Se,ie);me+=fe(Se,G,xe,Ce,se)}else if(Ce=_(L),typeof Ce=="function")for(L=Ce.call(L),ie=0;!(Se=L.next()).done;)Se=Se.value,Ce=$+j(Se,ie++),me+=fe(Se,G,xe,Ce,se);else if(Se==="object")throw G=String(L),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.");return me}function de(L,G,xe){if(L==null)return L;var $=[],se=0;return fe(L,$,"","",function(Se){return G.call(xe,Se,se++)}),$}function ue(L){if(L._status===-1){var G=L._result;G=G(),G.then(function(xe){(L._status===0||L._status===-1)&&(L._status=1,L._result=xe)},function(xe){(L._status===0||L._status===-1)&&(L._status=2,L._result=xe)}),L._status===-1&&(L._status=0,L._result=G)}if(L._status===1)return L._result.default;throw L._result}var _e={current:null},H={transition:null},ve={ReactCurrentDispatcher:_e,ReactCurrentBatchConfig:H,ReactCurrentOwner:P};function he(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:de,forEach:function(L,G,xe){de(L,function(){G.apply(this,arguments)},xe)},count:function(L){var G=0;return de(L,function(){G++}),G},toArray:function(L){return de(L,function(G){return G})||[]},only:function(L){if(!A(L))throw Error("React.Children.only expected to receive a single React element child.");return L}},xt.Component=S,xt.Fragment=t,xt.Profiler=s,xt.PureComponent=U,xt.StrictMode=i,xt.Suspense=h,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ve,xt.act=he,xt.cloneElement=function(L,G,xe){if(L==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+L+".");var $=M({},L.props),se=L.key,Se=L.ref,me=L._owner;if(G!=null){if(G.ref!==void 0&&(Se=G.ref,me=P.current),G.key!==void 0&&(se=""+G.key),L.type&&L.type.defaultProps)var ie=L.type.defaultProps;for(Ce in G)Y.call(G,Ce)&&!D.hasOwnProperty(Ce)&&($[Ce]=G[Ce]===void 0&&ie!==void 0?ie[Ce]:G[Ce])}var Ce=arguments.length-2;if(Ce===1)$.children=xe;else if(1<Ce){ie=Array(Ce);for(var re=0;re<Ce;re++)ie[re]=arguments[re+2];$.children=ie}return{$$typeof:o,type:L.type,key:se,ref:Se,props:$,_owner:me}},xt.createContext=function(L){return L={$$typeof:c,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},L.Provider={$$typeof:a,_context:L},L.Consumer=L},xt.createElement=O,xt.createFactory=function(L){var G=O.bind(null,L);return G.type=L,G},xt.createRef=function(){return{current:null}},xt.forwardRef=function(L){return{$$typeof:u,render:L}},xt.isValidElement=A,xt.lazy=function(L){return{$$typeof:p,_payload:{_status:-1,_result:L},_init:ue}},xt.memo=function(L,G){return{$$typeof:f,type:L,compare:G===void 0?null:G}},xt.startTransition=function(L){var G=H.transition;H.transition={};try{L()}finally{H.transition=G}},xt.unstable_act=he,xt.useCallback=function(L,G){return _e.current.useCallback(L,G)},xt.useContext=function(L){return _e.current.useContext(L)},xt.useDebugValue=function(){},xt.useDeferredValue=function(L){return _e.current.useDeferredValue(L)},xt.useEffect=function(L,G){return _e.current.useEffect(L,G)},xt.useId=function(){return _e.current.useId()},xt.useImperativeHandle=function(L,G,xe){return _e.current.useImperativeHandle(L,G,xe)},xt.useInsertionEffect=function(L,G){return _e.current.useInsertionEffect(L,G)},xt.useLayoutEffect=function(L,G){return _e.current.useLayoutEffect(L,G)},xt.useMemo=function(L,G){return _e.current.useMemo(L,G)},xt.useReducer=function(L,G,xe){return _e.current.useReducer(L,G,xe)},xt.useRef=function(L){return _e.current.useRef(L)},xt.useState=function(L){return _e.current.useState(L)},xt.useSyncExternalStore=function(L,G,xe){return _e.current.useSyncExternalStore(L,G,xe)},xt.useTransition=function(){return _e.current.useTransition()},xt.version="18.3.1",xt}var tg;function af(){return tg||(tg=1,yd.exports=_y()),yd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ng;function vy(){if(ng)return _a;ng=1;var o=af(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(u,h,f){var p,g={},_=null,x=null;f!==void 0&&(_=""+f),h.key!==void 0&&(_=""+h.key),h.ref!==void 0&&(x=h.ref);for(p in h)i.call(h,p)&&!a.hasOwnProperty(p)&&(g[p]=h[p]);if(u&&u.defaultProps)for(p in h=u.defaultProps,h)g[p]===void 0&&(g[p]=h[p]);return{$$typeof:e,type:u,key:_,ref:x,props:g,_owner:s.current}}return _a.Fragment=t,_a.jsx=c,_a.jsxs=c,_a}var ig;function yy(){return ig||(ig=1,vd.exports=vy()),vd.exports}var B=yy(),mt=af();const xy=of(mt);var jl={},xd={exports:{}},Yn={},Sd={exports:{}},Md={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rg;function Sy(){return rg||(rg=1,(function(o){function e(H,ve){var he=H.length;H.push(ve);e:for(;0<he;){var L=he-1>>>1,G=H[L];if(0<s(G,ve))H[L]=ve,H[he]=G,he=L;else break e}}function t(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var ve=H[0],he=H.pop();if(he!==ve){H[0]=he;e:for(var L=0,G=H.length,xe=G>>>1;L<xe;){var $=2*(L+1)-1,se=H[$],Se=$+1,me=H[Se];if(0>s(se,he))Se<G&&0>s(me,se)?(H[L]=me,H[Se]=he,L=Se):(H[L]=se,H[$]=he,L=$);else if(Se<G&&0>s(me,he))H[L]=me,H[Se]=he,L=Se;else break e}}return ve}function s(H,ve){var he=H.sortIndex-ve.sortIndex;return he!==0?he:H.id-ve.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;o.unstable_now=function(){return a.now()}}else{var c=Date,u=c.now();o.unstable_now=function(){return c.now()-u}}var h=[],f=[],p=1,g=null,_=3,x=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(H){for(var ve=t(f);ve!==null;){if(ve.callback===null)i(f);else if(ve.startTime<=H)i(f),ve.sortIndex=ve.expirationTime,e(h,ve);else break;ve=t(f)}}function b(H){if(E=!1,I(H),!M)if(t(h)!==null)M=!0,ue(Y);else{var ve=t(f);ve!==null&&_e(b,ve.startTime-H)}}function Y(H,ve){M=!1,E&&(E=!1,y(O),O=-1),x=!0;var he=_;try{for(I(ve),g=t(h);g!==null&&(!(g.expirationTime>ve)||H&&!F());){var L=g.callback;if(typeof L=="function"){g.callback=null,_=g.priorityLevel;var G=L(g.expirationTime<=ve);ve=o.unstable_now(),typeof G=="function"?g.callback=G:g===t(h)&&i(h),I(ve)}else i(h);g=t(h)}if(g!==null)var xe=!0;else{var $=t(f);$!==null&&_e(b,$.startTime-ve),xe=!1}return xe}finally{g=null,_=he,x=!1}}var P=!1,D=null,O=-1,R=5,A=-1;function F(){return!(o.unstable_now()-A<R)}function te(){if(D!==null){var H=o.unstable_now();A=H;var ve=!0;try{ve=D(!0,H)}finally{ve?j():(P=!1,D=null)}}else P=!1}var j;if(typeof U=="function")j=function(){U(te)};else if(typeof MessageChannel<"u"){var fe=new MessageChannel,de=fe.port2;fe.port1.onmessage=te,j=function(){de.postMessage(null)}}else j=function(){S(te,0)};function ue(H){D=H,P||(P=!0,j())}function _e(H,ve){O=S(function(){H(o.unstable_now())},ve)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(H){H.callback=null},o.unstable_continueExecution=function(){M||x||(M=!0,ue(Y))},o.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<H?Math.floor(1e3/H):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_getFirstCallbackNode=function(){return t(h)},o.unstable_next=function(H){switch(_){case 1:case 2:case 3:var ve=3;break;default:ve=_}var he=_;_=ve;try{return H()}finally{_=he}},o.unstable_pauseExecution=function(){},o.unstable_requestPaint=function(){},o.unstable_runWithPriority=function(H,ve){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var he=_;_=H;try{return ve()}finally{_=he}},o.unstable_scheduleCallback=function(H,ve,he){var L=o.unstable_now();switch(typeof he=="object"&&he!==null?(he=he.delay,he=typeof he=="number"&&0<he?L+he:L):he=L,H){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=he+G,H={id:p++,callback:ve,priorityLevel:H,startTime:he,expirationTime:G,sortIndex:-1},he>L?(H.sortIndex=he,e(f,H),t(h)===null&&H===t(f)&&(E?(y(O),O=-1):E=!0,_e(b,he-L))):(H.sortIndex=G,e(h,H),M||x||(M=!0,ue(Y))),H},o.unstable_shouldYield=F,o.unstable_wrapCallback=function(H){var ve=_;return function(){var he=_;_=ve;try{return H.apply(this,arguments)}finally{_=he}}}})(Md)),Md}var sg;function My(){return sg||(sg=1,Sd.exports=Sy()),Sd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var og;function Ey(){if(og)return Yn;og=1;var o=af(),e=My();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,s={};function a(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(s[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},g={};function _(n){return h.call(g,n)?!0:h.call(p,n)?!1:f.test(n)?g[n]=!0:(p[n]=!0,!1)}function x(n,r,l,d){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return d?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,l,d){if(r===null||typeof r>"u"||x(n,r,l,d))return!0;if(d)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,l,d,m,v,T){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=d,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=v,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];S[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function U(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(y,U);S[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(y,U);S[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(y,U);S[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function I(n,r,l,d){var m=S.hasOwnProperty(r)?S[r]:null;(m!==null?m.type!==0:d||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,l,m,d)&&(l=null),d||m===null?_(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):m.mustUseProperty?n[m.propertyName]=l===null?m.type===3?!1:"":l:(r=m.attributeName,d=m.attributeNamespace,l===null?n.removeAttribute(r):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,d?n.setAttributeNS(d,r,l):n.setAttribute(r,l))))}var b=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Y=Symbol.for("react.element"),P=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),F=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),fe=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),_e=Symbol.for("react.offscreen"),H=Symbol.iterator;function ve(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var he=Object.assign,L;function G(n){if(L===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);L=r&&r[1]||""}return`
`+L+n}var xe=!1;function $(n,r){if(!n||xe)return"";xe=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(oe){var d=oe}Reflect.construct(n,[],r)}else{try{r.call()}catch(oe){d=oe}n.call(r.prototype)}else{try{throw Error()}catch(oe){d=oe}n()}}catch(oe){if(oe&&d&&typeof oe.stack=="string"){for(var m=oe.stack.split(`
`),v=d.stack.split(`
`),T=m.length-1,k=v.length-1;1<=T&&0<=k&&m[T]!==v[k];)k--;for(;1<=T&&0<=k;T--,k--)if(m[T]!==v[k]){if(T!==1||k!==1)do if(T--,k--,0>k||m[T]!==v[k]){var z=`
`+m[T].replace(" at new "," at ");return n.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",n.displayName)),z}while(1<=T&&0<=k);break}}}finally{xe=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?G(n):""}function se(n){switch(n.tag){case 5:return G(n.type);case 16:return G("Lazy");case 13:return G("Suspense");case 19:return G("SuspenseList");case 0:case 2:case 15:return n=$(n.type,!1),n;case 11:return n=$(n.type.render,!1),n;case 1:return n=$(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case P:return"Portal";case R:return"Profiler";case O:return"StrictMode";case j:return"Suspense";case fe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case te:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case de:return r=n.displayName||null,r!==null?r:Se(n.type)||"Memo";case ue:r=n._payload,n=n._init;try{return Se(n(r))}catch{}}return null}function me(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(r);case 8:return r===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function ie(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ce(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function re(n){var r=Ce(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),d=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,v=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return m.call(this)},set:function(T){d=""+T,v.call(this,T)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return d},setValue:function(T){d=""+T},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Oe(n){n._valueTracker||(n._valueTracker=re(n))}function Be(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),d="";return n&&(d=Ce(n)?n.checked?"true":"false":n.value),n=d,n!==l?(r.setValue(n),!0):!1}function vt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function X(n,r){var l=r.checked;return he({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function Ft(n,r){var l=r.defaultValue==null?"":r.defaultValue,d=r.checked!=null?r.checked:r.defaultChecked;l=ie(r.value!=null?r.value:l),n._wrapperState={initialChecked:d,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function rt(n,r){r=r.checked,r!=null&&I(n,"checked",r,!1)}function Je(n,r){rt(n,r);var l=ie(r.value),d=r.type;if(l!=null)d==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(d==="submit"||d==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?pt(n,r.type,l):r.hasOwnProperty("defaultValue")&&pt(n,r.type,ie(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function Ve(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var d=r.type;if(!(d!=="submit"&&d!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function pt(n,r,l){(r!=="number"||vt(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Ue=Array.isArray;function N(n,r,l,d){if(n=n.options,r){r={};for(var m=0;m<l.length;m++)r["$"+l[m]]=!0;for(l=0;l<n.length;l++)m=r.hasOwnProperty("$"+n[l].value),n[l].selected!==m&&(n[l].selected=m),m&&d&&(n[l].defaultSelected=!0)}else{for(l=""+ie(l),r=null,m=0;m<n.length;m++){if(n[m].value===l){n[m].selected=!0,d&&(n[m].defaultSelected=!0);return}r!==null||n[m].disabled||(r=n[m])}r!==null&&(r.selected=!0)}}function w(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return he({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Q(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(Ue(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:ie(l)}}function pe(n,r){var l=ie(r.value),d=ie(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),d!=null&&(n.defaultValue=""+d)}function ye(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function ce(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function De(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?ce(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var J,be=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,d,m){MSApp.execUnsafeLocalFunction(function(){return n(r,l,d,m)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(J=J||document.createElement("div"),J.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=J.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function dt(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},He=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(n){He.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),we[r]=we[n]})});function Qe(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||we.hasOwnProperty(n)&&we[n]?(""+r).trim():r+"px"}function nt(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var d=l.indexOf("--")===0,m=Qe(l,r[l],d);l==="float"&&(l="cssFloat"),d?n.setProperty(l,m):n[l]=m}}var We=he({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,r){if(r){if(We[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function ct(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dt=null;function q(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ie=null,ge=null,Me=null;function Fe(n){if(n=na(n)){if(typeof Ie!="function")throw Error(t(280));var r=n.stateNode;r&&(r=ol(r),Ie(n.stateNode,n.type,r))}}function ke(n){ge?Me?Me.push(n):Me=[n]:ge=n}function ut(){if(ge){var n=ge,r=Me;if(Me=ge=null,Fe(n),r)for(n=0;n<r.length;n++)Fe(r[n])}}function Vt(n,r){return n(r)}function tn(){}var wt=!1;function zn(n,r,l){if(wt)return n(r,l);wt=!0;try{return Vt(n,r,l)}finally{wt=!1,(ge!==null||Me!==null)&&(tn(),ut())}}function Cn(n,r){var l=n.stateNode;if(l===null)return null;var d=ol(l);if(d===null)return null;l=d[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(n=n.type,d=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!d;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var Ps=!1;if(u)try{var yr={};Object.defineProperty(yr,"passive",{get:function(){Ps=!0}}),window.addEventListener("test",yr,yr),window.removeEventListener("test",yr,yr)}catch{Ps=!1}function ji(n,r,l,d,m,v,T,k,z){var oe=Array.prototype.slice.call(arguments,3);try{r.apply(l,oe)}catch(Te){this.onError(Te)}}var Xi=!1,ts=null,ns=!1,xr=null,za={onError:function(n){Xi=!0,ts=n}};function Ls(n,r,l,d,m,v,T,k,z){Xi=!1,ts=null,ji.apply(za,arguments)}function Ha(n,r,l,d,m,v,T,k,z){if(Ls.apply(this,arguments),Xi){if(Xi){var oe=ts;Xi=!1,ts=null}else throw Error(t(198));ns||(ns=!0,xr=oe)}}function Di(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function Va(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Ga(n){if(Di(n)!==n)throw Error(t(188))}function zc(n){var r=n.alternate;if(!r){if(r=Di(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,d=r;;){var m=l.return;if(m===null)break;var v=m.alternate;if(v===null){if(d=m.return,d!==null){l=d;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===l)return Ga(m),n;if(v===d)return Ga(m),r;v=v.sibling}throw Error(t(188))}if(l.return!==d.return)l=m,d=v;else{for(var T=!1,k=m.child;k;){if(k===l){T=!0,l=m,d=v;break}if(k===d){T=!0,d=m,l=v;break}k=k.sibling}if(!T){for(k=v.child;k;){if(k===l){T=!0,l=v,d=m;break}if(k===d){T=!0,d=v,l=m;break}k=k.sibling}if(!T)throw Error(t(189))}}if(l.alternate!==d)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function C(n){return n=zc(n),n!==null?K(n):null}function K(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=K(n);if(r!==null)return r;n=n.sibling}return null}var ae=e.unstable_scheduleCallback,le=e.unstable_cancelCallback,Z=e.unstable_shouldYield,Le=e.unstable_requestPaint,Re=e.unstable_now,qe=e.unstable_getCurrentPriorityLevel,Xe=e.unstable_ImmediatePriority,st=e.unstable_UserBlockingPriority,at=e.unstable_NormalPriority,Ke=e.unstable_LowPriority,Et=e.unstable_IdlePriority,Pt=null,Mt=null;function xn(n){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(Pt,n,void 0,(n.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Rt,Ze=Math.log,_i=Math.LN2;function Rt(n){return n>>>=0,n===0?32:31-(Ze(n)/_i|0)|0}var Sn=64,vi=4194304;function nn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ii(n,r){var l=n.pendingLanes;if(l===0)return 0;var d=0,m=n.suspendedLanes,v=n.pingedLanes,T=l&268435455;if(T!==0){var k=T&~m;k!==0?d=nn(k):(v&=T,v!==0&&(d=nn(v)))}else T=l&~m,T!==0?d=nn(T):v!==0&&(d=nn(v));if(d===0)return 0;if(r!==0&&r!==d&&(r&m)===0&&(m=d&-d,v=r&-r,m>=v||m===16&&(v&4194240)!==0))return r;if((d&4)!==0&&(d|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=d;0<r;)l=31-ht(r),m=1<<l,d|=n[l],r&=~m;return d}function zt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ii(n,r){for(var l=n.suspendedLanes,d=n.pingedLanes,m=n.expirationTimes,v=n.pendingLanes;0<v;){var T=31-ht(v),k=1<<T,z=m[T];z===-1?((k&l)===0||(k&d)!==0)&&(m[T]=zt(k,r)):z<=r&&(n.expiredLanes|=k),v&=~k}}function Yi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Pn(){var n=Sn;return Sn<<=1,(Sn&4194240)===0&&(Sn=64),n}function ri(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function Hn(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-ht(r),n[r]=l}function Wa(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var d=n.eventTimes;for(n=n.expirationTimes;0<l;){var m=31-ht(l),v=1<<m;r[m]=0,d[m]=-1,n[m]=-1,l&=~v}}function Hc(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var d=31-ht(l),m=1<<d;m&r|n[d]&r&&(n[d]|=r),l&=~m}}var Nt=0;function Df(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var If,Vc,Nf,Uf,kf,Gc=!1,ja=[],Sr=null,Mr=null,Er=null,zo=new Map,Ho=new Map,Tr=[],B0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ff(n,r){switch(n){case"focusin":case"focusout":Sr=null;break;case"dragenter":case"dragleave":Mr=null;break;case"mouseover":case"mouseout":Er=null;break;case"pointerover":case"pointerout":zo.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ho.delete(r.pointerId)}}function Vo(n,r,l,d,m,v){return n===null||n.nativeEvent!==v?(n={blockedOn:r,domEventName:l,eventSystemFlags:d,nativeEvent:v,targetContainers:[m]},r!==null&&(r=na(r),r!==null&&Vc(r)),n):(n.eventSystemFlags|=d,r=n.targetContainers,m!==null&&r.indexOf(m)===-1&&r.push(m),n)}function z0(n,r,l,d,m){switch(r){case"focusin":return Sr=Vo(Sr,n,r,l,d,m),!0;case"dragenter":return Mr=Vo(Mr,n,r,l,d,m),!0;case"mouseover":return Er=Vo(Er,n,r,l,d,m),!0;case"pointerover":var v=m.pointerId;return zo.set(v,Vo(zo.get(v)||null,n,r,l,d,m)),!0;case"gotpointercapture":return v=m.pointerId,Ho.set(v,Vo(Ho.get(v)||null,n,r,l,d,m)),!0}return!1}function Of(n){var r=is(n.target);if(r!==null){var l=Di(r);if(l!==null){if(r=l.tag,r===13){if(r=Va(l),r!==null){n.blockedOn=r,kf(n.priority,function(){Nf(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Xa(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=jc(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var d=new l.constructor(l.type,l);Dt=d,l.target.dispatchEvent(d),Dt=null}else return r=na(l),r!==null&&Vc(r),n.blockedOn=l,!1;r.shift()}return!0}function Bf(n,r,l){Xa(n)&&l.delete(r)}function H0(){Gc=!1,Sr!==null&&Xa(Sr)&&(Sr=null),Mr!==null&&Xa(Mr)&&(Mr=null),Er!==null&&Xa(Er)&&(Er=null),zo.forEach(Bf),Ho.forEach(Bf)}function Go(n,r){n.blockedOn===r&&(n.blockedOn=null,Gc||(Gc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,H0)))}function Wo(n){function r(m){return Go(m,n)}if(0<ja.length){Go(ja[0],n);for(var l=1;l<ja.length;l++){var d=ja[l];d.blockedOn===n&&(d.blockedOn=null)}}for(Sr!==null&&Go(Sr,n),Mr!==null&&Go(Mr,n),Er!==null&&Go(Er,n),zo.forEach(r),Ho.forEach(r),l=0;l<Tr.length;l++)d=Tr[l],d.blockedOn===n&&(d.blockedOn=null);for(;0<Tr.length&&(l=Tr[0],l.blockedOn===null);)Of(l),l.blockedOn===null&&Tr.shift()}var Ds=b.ReactCurrentBatchConfig,Ya=!0;function V0(n,r,l,d){var m=Nt,v=Ds.transition;Ds.transition=null;try{Nt=1,Wc(n,r,l,d)}finally{Nt=m,Ds.transition=v}}function G0(n,r,l,d){var m=Nt,v=Ds.transition;Ds.transition=null;try{Nt=4,Wc(n,r,l,d)}finally{Nt=m,Ds.transition=v}}function Wc(n,r,l,d){if(Ya){var m=jc(n,r,l,d);if(m===null)lu(n,r,d,qa,l),Ff(n,d);else if(z0(m,n,r,l,d))d.stopPropagation();else if(Ff(n,d),r&4&&-1<B0.indexOf(n)){for(;m!==null;){var v=na(m);if(v!==null&&If(v),v=jc(n,r,l,d),v===null&&lu(n,r,d,qa,l),v===m)break;m=v}m!==null&&d.stopPropagation()}else lu(n,r,d,null,l)}}var qa=null;function jc(n,r,l,d){if(qa=null,n=q(d),n=is(n),n!==null)if(r=Di(n),r===null)n=null;else if(l=r.tag,l===13){if(n=Va(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return qa=n,null}function zf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qe()){case Xe:return 1;case st:return 4;case at:case Ke:return 16;case Et:return 536870912;default:return 16}default:return 16}}var wr=null,Xc=null,Ka=null;function Hf(){if(Ka)return Ka;var n,r=Xc,l=r.length,d,m="value"in wr?wr.value:wr.textContent,v=m.length;for(n=0;n<l&&r[n]===m[n];n++);var T=l-n;for(d=1;d<=T&&r[l-d]===m[v-d];d++);return Ka=m.slice(n,1<d?1-d:void 0)}function $a(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Za(){return!0}function Vf(){return!1}function Kn(n){function r(l,d,m,v,T){this._reactName=l,this._targetInst=m,this.type=d,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(l=n[k],this[k]=l?l(v):v[k]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Za:Vf,this.isPropagationStopped=Vf,this}return he(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Za)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Za)},persist:function(){},isPersistent:Za}),r}var Is={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yc=Kn(Is),jo=he({},Is,{view:0,detail:0}),W0=Kn(jo),qc,Kc,Xo,Qa=he({},jo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Xo&&(Xo&&n.type==="mousemove"?(qc=n.screenX-Xo.screenX,Kc=n.screenY-Xo.screenY):Kc=qc=0,Xo=n),qc)},movementY:function(n){return"movementY"in n?n.movementY:Kc}}),Gf=Kn(Qa),j0=he({},Qa,{dataTransfer:0}),X0=Kn(j0),Y0=he({},jo,{relatedTarget:0}),$c=Kn(Y0),q0=he({},Is,{animationName:0,elapsedTime:0,pseudoElement:0}),K0=Kn(q0),$0=he({},Is,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Z0=Kn($0),Q0=he({},Is,{data:0}),Wf=Kn(Q0),J0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ev={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function nv(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=tv[n])?!!r[n]:!1}function Zc(){return nv}var iv=he({},jo,{key:function(n){if(n.key){var r=J0[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=$a(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?ev[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zc,charCode:function(n){return n.type==="keypress"?$a(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?$a(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),rv=Kn(iv),sv=he({},Qa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jf=Kn(sv),ov=he({},jo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zc}),av=Kn(ov),lv=he({},Is,{propertyName:0,elapsedTime:0,pseudoElement:0}),cv=Kn(lv),uv=he({},Qa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),dv=Kn(uv),hv=[9,13,27,32],Qc=u&&"CompositionEvent"in window,Yo=null;u&&"documentMode"in document&&(Yo=document.documentMode);var fv=u&&"TextEvent"in window&&!Yo,Xf=u&&(!Qc||Yo&&8<Yo&&11>=Yo),Yf=" ",qf=!1;function Kf(n,r){switch(n){case"keyup":return hv.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $f(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ns=!1;function pv(n,r){switch(n){case"compositionend":return $f(r);case"keypress":return r.which!==32?null:(qf=!0,Yf);case"textInput":return n=r.data,n===Yf&&qf?null:n;default:return null}}function mv(n,r){if(Ns)return n==="compositionend"||!Qc&&Kf(n,r)?(n=Hf(),Ka=Xc=wr=null,Ns=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return Xf&&r.locale!=="ko"?null:r.data;default:return null}}var gv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zf(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!gv[n.type]:r==="textarea"}function Qf(n,r,l,d){ke(d),r=il(r,"onChange"),0<r.length&&(l=new Yc("onChange","change",null,l,d),n.push({event:l,listeners:r}))}var qo=null,Ko=null;function _v(n){gp(n,0)}function Ja(n){var r=Bs(n);if(Be(r))return n}function vv(n,r){if(n==="change")return r}var Jf=!1;if(u){var Jc;if(u){var eu="oninput"in document;if(!eu){var ep=document.createElement("div");ep.setAttribute("oninput","return;"),eu=typeof ep.oninput=="function"}Jc=eu}else Jc=!1;Jf=Jc&&(!document.documentMode||9<document.documentMode)}function tp(){qo&&(qo.detachEvent("onpropertychange",np),Ko=qo=null)}function np(n){if(n.propertyName==="value"&&Ja(Ko)){var r=[];Qf(r,Ko,n,q(n)),zn(_v,r)}}function yv(n,r,l){n==="focusin"?(tp(),qo=r,Ko=l,qo.attachEvent("onpropertychange",np)):n==="focusout"&&tp()}function xv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ja(Ko)}function Sv(n,r){if(n==="click")return Ja(r)}function Mv(n,r){if(n==="input"||n==="change")return Ja(r)}function Ev(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var yi=typeof Object.is=="function"?Object.is:Ev;function $o(n,r){if(yi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),d=Object.keys(r);if(l.length!==d.length)return!1;for(d=0;d<l.length;d++){var m=l[d];if(!h.call(r,m)||!yi(n[m],r[m]))return!1}return!0}function ip(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function rp(n,r){var l=ip(n);n=0;for(var d;l;){if(l.nodeType===3){if(d=n+l.textContent.length,n<=r&&d>=r)return{node:l,offset:r-n};n=d}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=ip(l)}}function sp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?sp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function op(){for(var n=window,r=vt();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=vt(n.document)}return r}function tu(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function Tv(n){var r=op(),l=n.focusedElem,d=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&sp(l.ownerDocument.documentElement,l)){if(d!==null&&tu(l)){if(r=d.start,n=d.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var m=l.textContent.length,v=Math.min(d.start,m);d=d.end===void 0?v:Math.min(d.end,m),!n.extend&&v>d&&(m=d,d=v,v=m),m=rp(l,v);var T=rp(l,d);m&&T&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(r=r.createRange(),r.setStart(m.node,m.offset),n.removeAllRanges(),v>d?(n.addRange(r),n.extend(T.node,T.offset)):(r.setEnd(T.node,T.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var wv=u&&"documentMode"in document&&11>=document.documentMode,Us=null,nu=null,Zo=null,iu=!1;function ap(n,r,l){var d=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;iu||Us==null||Us!==vt(d)||(d=Us,"selectionStart"in d&&tu(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Zo&&$o(Zo,d)||(Zo=d,d=il(nu,"onSelect"),0<d.length&&(r=new Yc("onSelect","select",null,r,l),n.push({event:r,listeners:d}),r.target=Us)))}function el(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var ks={animationend:el("Animation","AnimationEnd"),animationiteration:el("Animation","AnimationIteration"),animationstart:el("Animation","AnimationStart"),transitionend:el("Transition","TransitionEnd")},ru={},lp={};u&&(lp=document.createElement("div").style,"AnimationEvent"in window||(delete ks.animationend.animation,delete ks.animationiteration.animation,delete ks.animationstart.animation),"TransitionEvent"in window||delete ks.transitionend.transition);function tl(n){if(ru[n])return ru[n];if(!ks[n])return n;var r=ks[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in lp)return ru[n]=r[l];return n}var cp=tl("animationend"),up=tl("animationiteration"),dp=tl("animationstart"),hp=tl("transitionend"),fp=new Map,pp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ar(n,r){fp.set(n,r),a(r,[n])}for(var su=0;su<pp.length;su++){var ou=pp[su],Av=ou.toLowerCase(),bv=ou[0].toUpperCase()+ou.slice(1);Ar(Av,"on"+bv)}Ar(cp,"onAnimationEnd"),Ar(up,"onAnimationIteration"),Ar(dp,"onAnimationStart"),Ar("dblclick","onDoubleClick"),Ar("focusin","onFocus"),Ar("focusout","onBlur"),Ar(hp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Rv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Qo));function mp(n,r,l){var d=n.type||"unknown-event";n.currentTarget=l,Ha(d,r,void 0,n),n.currentTarget=null}function gp(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var d=n[l],m=d.event;d=d.listeners;e:{var v=void 0;if(r)for(var T=d.length-1;0<=T;T--){var k=d[T],z=k.instance,oe=k.currentTarget;if(k=k.listener,z!==v&&m.isPropagationStopped())break e;mp(m,k,oe),v=z}else for(T=0;T<d.length;T++){if(k=d[T],z=k.instance,oe=k.currentTarget,k=k.listener,z!==v&&m.isPropagationStopped())break e;mp(m,k,oe),v=z}}}if(ns)throw n=xr,ns=!1,xr=null,n}function Gt(n,r){var l=r[pu];l===void 0&&(l=r[pu]=new Set);var d=n+"__bubble";l.has(d)||(_p(r,n,2,!1),l.add(d))}function au(n,r,l){var d=0;r&&(d|=4),_p(l,n,d,r)}var nl="_reactListening"+Math.random().toString(36).slice(2);function Jo(n){if(!n[nl]){n[nl]=!0,i.forEach(function(l){l!=="selectionchange"&&(Rv.has(l)||au(l,!1,n),au(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[nl]||(r[nl]=!0,au("selectionchange",!1,r))}}function _p(n,r,l,d){switch(zf(r)){case 1:var m=V0;break;case 4:m=G0;break;default:m=Wc}l=m.bind(null,r,l,n),m=void 0,!Ps||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(m=!0),d?m!==void 0?n.addEventListener(r,l,{capture:!0,passive:m}):n.addEventListener(r,l,!0):m!==void 0?n.addEventListener(r,l,{passive:m}):n.addEventListener(r,l,!1)}function lu(n,r,l,d,m){var v=d;if((r&1)===0&&(r&2)===0&&d!==null)e:for(;;){if(d===null)return;var T=d.tag;if(T===3||T===4){var k=d.stateNode.containerInfo;if(k===m||k.nodeType===8&&k.parentNode===m)break;if(T===4)for(T=d.return;T!==null;){var z=T.tag;if((z===3||z===4)&&(z=T.stateNode.containerInfo,z===m||z.nodeType===8&&z.parentNode===m))return;T=T.return}for(;k!==null;){if(T=is(k),T===null)return;if(z=T.tag,z===5||z===6){d=v=T;continue e}k=k.parentNode}}d=d.return}zn(function(){var oe=v,Te=q(l),Ae=[];e:{var Ee=fp.get(n);if(Ee!==void 0){var ze=Yc,je=n;switch(n){case"keypress":if($a(l)===0)break e;case"keydown":case"keyup":ze=rv;break;case"focusin":je="focus",ze=$c;break;case"focusout":je="blur",ze=$c;break;case"beforeblur":case"afterblur":ze=$c;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ze=Gf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ze=X0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ze=av;break;case cp:case up:case dp:ze=K0;break;case hp:ze=cv;break;case"scroll":ze=W0;break;case"wheel":ze=dv;break;case"copy":case"cut":case"paste":ze=Z0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ze=jf}var Ye=(r&4)!==0,$t=!Ye&&n==="scroll",ee=Ye?Ee!==null?Ee+"Capture":null:Ee;Ye=[];for(var W=oe,ne;W!==null;){ne=W;var Pe=ne.stateNode;if(ne.tag===5&&Pe!==null&&(ne=Pe,ee!==null&&(Pe=Cn(W,ee),Pe!=null&&Ye.push(ea(W,Pe,ne)))),$t)break;W=W.return}0<Ye.length&&(Ee=new ze(Ee,je,null,l,Te),Ae.push({event:Ee,listeners:Ye}))}}if((r&7)===0){e:{if(Ee=n==="mouseover"||n==="pointerover",ze=n==="mouseout"||n==="pointerout",Ee&&l!==Dt&&(je=l.relatedTarget||l.fromElement)&&(is(je)||je[qi]))break e;if((ze||Ee)&&(Ee=Te.window===Te?Te:(Ee=Te.ownerDocument)?Ee.defaultView||Ee.parentWindow:window,ze?(je=l.relatedTarget||l.toElement,ze=oe,je=je?is(je):null,je!==null&&($t=Di(je),je!==$t||je.tag!==5&&je.tag!==6)&&(je=null)):(ze=null,je=oe),ze!==je)){if(Ye=Gf,Pe="onMouseLeave",ee="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(Ye=jf,Pe="onPointerLeave",ee="onPointerEnter",W="pointer"),$t=ze==null?Ee:Bs(ze),ne=je==null?Ee:Bs(je),Ee=new Ye(Pe,W+"leave",ze,l,Te),Ee.target=$t,Ee.relatedTarget=ne,Pe=null,is(Te)===oe&&(Ye=new Ye(ee,W+"enter",je,l,Te),Ye.target=ne,Ye.relatedTarget=$t,Pe=Ye),$t=Pe,ze&&je)t:{for(Ye=ze,ee=je,W=0,ne=Ye;ne;ne=Fs(ne))W++;for(ne=0,Pe=ee;Pe;Pe=Fs(Pe))ne++;for(;0<W-ne;)Ye=Fs(Ye),W--;for(;0<ne-W;)ee=Fs(ee),ne--;for(;W--;){if(Ye===ee||ee!==null&&Ye===ee.alternate)break t;Ye=Fs(Ye),ee=Fs(ee)}Ye=null}else Ye=null;ze!==null&&vp(Ae,Ee,ze,Ye,!1),je!==null&&$t!==null&&vp(Ae,$t,je,Ye,!0)}}e:{if(Ee=oe?Bs(oe):window,ze=Ee.nodeName&&Ee.nodeName.toLowerCase(),ze==="select"||ze==="input"&&Ee.type==="file")var $e=vv;else if(Zf(Ee))if(Jf)$e=Mv;else{$e=xv;var et=yv}else(ze=Ee.nodeName)&&ze.toLowerCase()==="input"&&(Ee.type==="checkbox"||Ee.type==="radio")&&($e=Sv);if($e&&($e=$e(n,oe))){Qf(Ae,$e,l,Te);break e}et&&et(n,Ee,oe),n==="focusout"&&(et=Ee._wrapperState)&&et.controlled&&Ee.type==="number"&&pt(Ee,"number",Ee.value)}switch(et=oe?Bs(oe):window,n){case"focusin":(Zf(et)||et.contentEditable==="true")&&(Us=et,nu=oe,Zo=null);break;case"focusout":Zo=nu=Us=null;break;case"mousedown":iu=!0;break;case"contextmenu":case"mouseup":case"dragend":iu=!1,ap(Ae,l,Te);break;case"selectionchange":if(wv)break;case"keydown":case"keyup":ap(Ae,l,Te)}var tt;if(Qc)e:{switch(n){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else Ns?Kf(n,l)&&(ot="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(ot="onCompositionStart");ot&&(Xf&&l.locale!=="ko"&&(Ns||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&Ns&&(tt=Hf()):(wr=Te,Xc="value"in wr?wr.value:wr.textContent,Ns=!0)),et=il(oe,ot),0<et.length&&(ot=new Wf(ot,n,null,l,Te),Ae.push({event:ot,listeners:et}),tt?ot.data=tt:(tt=$f(l),tt!==null&&(ot.data=tt)))),(tt=fv?pv(n,l):mv(n,l))&&(oe=il(oe,"onBeforeInput"),0<oe.length&&(Te=new Wf("onBeforeInput","beforeinput",null,l,Te),Ae.push({event:Te,listeners:oe}),Te.data=tt))}gp(Ae,r)})}function ea(n,r,l){return{instance:n,listener:r,currentTarget:l}}function il(n,r){for(var l=r+"Capture",d=[];n!==null;){var m=n,v=m.stateNode;m.tag===5&&v!==null&&(m=v,v=Cn(n,l),v!=null&&d.unshift(ea(n,v,m)),v=Cn(n,r),v!=null&&d.push(ea(n,v,m))),n=n.return}return d}function Fs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function vp(n,r,l,d,m){for(var v=r._reactName,T=[];l!==null&&l!==d;){var k=l,z=k.alternate,oe=k.stateNode;if(z!==null&&z===d)break;k.tag===5&&oe!==null&&(k=oe,m?(z=Cn(l,v),z!=null&&T.unshift(ea(l,z,k))):m||(z=Cn(l,v),z!=null&&T.push(ea(l,z,k)))),l=l.return}T.length!==0&&n.push({event:r,listeners:T})}var Cv=/\r\n?/g,Pv=/\u0000|\uFFFD/g;function yp(n){return(typeof n=="string"?n:""+n).replace(Cv,`
`).replace(Pv,"")}function rl(n,r,l){if(r=yp(r),yp(n)!==r&&l)throw Error(t(425))}function sl(){}var cu=null,uu=null;function du(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var hu=typeof setTimeout=="function"?setTimeout:void 0,Lv=typeof clearTimeout=="function"?clearTimeout:void 0,xp=typeof Promise=="function"?Promise:void 0,Dv=typeof queueMicrotask=="function"?queueMicrotask:typeof xp<"u"?function(n){return xp.resolve(null).then(n).catch(Iv)}:hu;function Iv(n){setTimeout(function(){throw n})}function fu(n,r){var l=r,d=0;do{var m=l.nextSibling;if(n.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(d===0){n.removeChild(m),Wo(r);return}d--}else l!=="$"&&l!=="$?"&&l!=="$!"||d++;l=m}while(l);Wo(r)}function br(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Sp(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var Os=Math.random().toString(36).slice(2),Ni="__reactFiber$"+Os,ta="__reactProps$"+Os,qi="__reactContainer$"+Os,pu="__reactEvents$"+Os,Nv="__reactListeners$"+Os,Uv="__reactHandles$"+Os;function is(n){var r=n[Ni];if(r)return r;for(var l=n.parentNode;l;){if(r=l[qi]||l[Ni]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=Sp(n);n!==null;){if(l=n[Ni])return l;n=Sp(n)}return r}n=l,l=n.parentNode}return null}function na(n){return n=n[Ni]||n[qi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Bs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function ol(n){return n[ta]||null}var mu=[],zs=-1;function Rr(n){return{current:n}}function Wt(n){0>zs||(n.current=mu[zs],mu[zs]=null,zs--)}function Ht(n,r){zs++,mu[zs]=n.current,n.current=r}var Cr={},Mn=Rr(Cr),Vn=Rr(!1),rs=Cr;function Hs(n,r){var l=n.type.contextTypes;if(!l)return Cr;var d=n.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===r)return d.__reactInternalMemoizedMaskedChildContext;var m={},v;for(v in l)m[v]=r[v];return d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=m),m}function Gn(n){return n=n.childContextTypes,n!=null}function al(){Wt(Vn),Wt(Mn)}function Mp(n,r,l){if(Mn.current!==Cr)throw Error(t(168));Ht(Mn,r),Ht(Vn,l)}function Ep(n,r,l){var d=n.stateNode;if(r=r.childContextTypes,typeof d.getChildContext!="function")return l;d=d.getChildContext();for(var m in d)if(!(m in r))throw Error(t(108,me(n)||"Unknown",m));return he({},l,d)}function ll(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Cr,rs=Mn.current,Ht(Mn,n),Ht(Vn,Vn.current),!0}function Tp(n,r,l){var d=n.stateNode;if(!d)throw Error(t(169));l?(n=Ep(n,r,rs),d.__reactInternalMemoizedMergedChildContext=n,Wt(Vn),Wt(Mn),Ht(Mn,n)):Wt(Vn),Ht(Vn,l)}var Ki=null,cl=!1,gu=!1;function wp(n){Ki===null?Ki=[n]:Ki.push(n)}function kv(n){cl=!0,wp(n)}function Pr(){if(!gu&&Ki!==null){gu=!0;var n=0,r=Nt;try{var l=Ki;for(Nt=1;n<l.length;n++){var d=l[n];do d=d(!0);while(d!==null)}Ki=null,cl=!1}catch(m){throw Ki!==null&&(Ki=Ki.slice(n+1)),ae(Xe,Pr),m}finally{Nt=r,gu=!1}}return null}var Vs=[],Gs=0,ul=null,dl=0,si=[],oi=0,ss=null,$i=1,Zi="";function os(n,r){Vs[Gs++]=dl,Vs[Gs++]=ul,ul=n,dl=r}function Ap(n,r,l){si[oi++]=$i,si[oi++]=Zi,si[oi++]=ss,ss=n;var d=$i;n=Zi;var m=32-ht(d)-1;d&=~(1<<m),l+=1;var v=32-ht(r)+m;if(30<v){var T=m-m%5;v=(d&(1<<T)-1).toString(32),d>>=T,m-=T,$i=1<<32-ht(r)+m|l<<m|d,Zi=v+n}else $i=1<<v|l<<m|d,Zi=n}function _u(n){n.return!==null&&(os(n,1),Ap(n,1,0))}function vu(n){for(;n===ul;)ul=Vs[--Gs],Vs[Gs]=null,dl=Vs[--Gs],Vs[Gs]=null;for(;n===ss;)ss=si[--oi],si[oi]=null,Zi=si[--oi],si[oi]=null,$i=si[--oi],si[oi]=null}var $n=null,Zn=null,Xt=!1,xi=null;function bp(n,r){var l=ui(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function Rp(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,$n=n,Zn=br(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,$n=n,Zn=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=ss!==null?{id:$i,overflow:Zi}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=ui(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,$n=n,Zn=null,!0):!1;default:return!1}}function yu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function xu(n){if(Xt){var r=Zn;if(r){var l=r;if(!Rp(n,r)){if(yu(n))throw Error(t(418));r=br(l.nextSibling);var d=$n;r&&Rp(n,r)?bp(d,l):(n.flags=n.flags&-4097|2,Xt=!1,$n=n)}}else{if(yu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Xt=!1,$n=n}}}function Cp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$n=n}function hl(n){if(n!==$n)return!1;if(!Xt)return Cp(n),Xt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!du(n.type,n.memoizedProps)),r&&(r=Zn)){if(yu(n))throw Pp(),Error(t(418));for(;r;)bp(n,r),r=br(r.nextSibling)}if(Cp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){Zn=br(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}Zn=null}}else Zn=$n?br(n.stateNode.nextSibling):null;return!0}function Pp(){for(var n=Zn;n;)n=br(n.nextSibling)}function Ws(){Zn=$n=null,Xt=!1}function Su(n){xi===null?xi=[n]:xi.push(n)}var Fv=b.ReactCurrentBatchConfig;function ia(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var d=l.stateNode}if(!d)throw Error(t(147,n));var m=d,v=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===v?r.ref:(r=function(T){var k=m.refs;T===null?delete k[v]:k[v]=T},r._stringRef=v,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function fl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Lp(n){var r=n._init;return r(n._payload)}function Dp(n){function r(ee,W){if(n){var ne=ee.deletions;ne===null?(ee.deletions=[W],ee.flags|=16):ne.push(W)}}function l(ee,W){if(!n)return null;for(;W!==null;)r(ee,W),W=W.sibling;return null}function d(ee,W){for(ee=new Map;W!==null;)W.key!==null?ee.set(W.key,W):ee.set(W.index,W),W=W.sibling;return ee}function m(ee,W){return ee=Or(ee,W),ee.index=0,ee.sibling=null,ee}function v(ee,W,ne){return ee.index=ne,n?(ne=ee.alternate,ne!==null?(ne=ne.index,ne<W?(ee.flags|=2,W):ne):(ee.flags|=2,W)):(ee.flags|=1048576,W)}function T(ee){return n&&ee.alternate===null&&(ee.flags|=2),ee}function k(ee,W,ne,Pe){return W===null||W.tag!==6?(W=hd(ne,ee.mode,Pe),W.return=ee,W):(W=m(W,ne),W.return=ee,W)}function z(ee,W,ne,Pe){var $e=ne.type;return $e===D?Te(ee,W,ne.props.children,Pe,ne.key):W!==null&&(W.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ue&&Lp($e)===W.type)?(Pe=m(W,ne.props),Pe.ref=ia(ee,W,ne),Pe.return=ee,Pe):(Pe=Fl(ne.type,ne.key,ne.props,null,ee.mode,Pe),Pe.ref=ia(ee,W,ne),Pe.return=ee,Pe)}function oe(ee,W,ne,Pe){return W===null||W.tag!==4||W.stateNode.containerInfo!==ne.containerInfo||W.stateNode.implementation!==ne.implementation?(W=fd(ne,ee.mode,Pe),W.return=ee,W):(W=m(W,ne.children||[]),W.return=ee,W)}function Te(ee,W,ne,Pe,$e){return W===null||W.tag!==7?(W=ps(ne,ee.mode,Pe,$e),W.return=ee,W):(W=m(W,ne),W.return=ee,W)}function Ae(ee,W,ne){if(typeof W=="string"&&W!==""||typeof W=="number")return W=hd(""+W,ee.mode,ne),W.return=ee,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case Y:return ne=Fl(W.type,W.key,W.props,null,ee.mode,ne),ne.ref=ia(ee,null,W),ne.return=ee,ne;case P:return W=fd(W,ee.mode,ne),W.return=ee,W;case ue:var Pe=W._init;return Ae(ee,Pe(W._payload),ne)}if(Ue(W)||ve(W))return W=ps(W,ee.mode,ne,null),W.return=ee,W;fl(ee,W)}return null}function Ee(ee,W,ne,Pe){var $e=W!==null?W.key:null;if(typeof ne=="string"&&ne!==""||typeof ne=="number")return $e!==null?null:k(ee,W,""+ne,Pe);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case Y:return ne.key===$e?z(ee,W,ne,Pe):null;case P:return ne.key===$e?oe(ee,W,ne,Pe):null;case ue:return $e=ne._init,Ee(ee,W,$e(ne._payload),Pe)}if(Ue(ne)||ve(ne))return $e!==null?null:Te(ee,W,ne,Pe,null);fl(ee,ne)}return null}function ze(ee,W,ne,Pe,$e){if(typeof Pe=="string"&&Pe!==""||typeof Pe=="number")return ee=ee.get(ne)||null,k(W,ee,""+Pe,$e);if(typeof Pe=="object"&&Pe!==null){switch(Pe.$$typeof){case Y:return ee=ee.get(Pe.key===null?ne:Pe.key)||null,z(W,ee,Pe,$e);case P:return ee=ee.get(Pe.key===null?ne:Pe.key)||null,oe(W,ee,Pe,$e);case ue:var et=Pe._init;return ze(ee,W,ne,et(Pe._payload),$e)}if(Ue(Pe)||ve(Pe))return ee=ee.get(ne)||null,Te(W,ee,Pe,$e,null);fl(W,Pe)}return null}function je(ee,W,ne,Pe){for(var $e=null,et=null,tt=W,ot=W=0,pn=null;tt!==null&&ot<ne.length;ot++){tt.index>ot?(pn=tt,tt=null):pn=tt.sibling;var Ct=Ee(ee,tt,ne[ot],Pe);if(Ct===null){tt===null&&(tt=pn);break}n&&tt&&Ct.alternate===null&&r(ee,tt),W=v(Ct,W,ot),et===null?$e=Ct:et.sibling=Ct,et=Ct,tt=pn}if(ot===ne.length)return l(ee,tt),Xt&&os(ee,ot),$e;if(tt===null){for(;ot<ne.length;ot++)tt=Ae(ee,ne[ot],Pe),tt!==null&&(W=v(tt,W,ot),et===null?$e=tt:et.sibling=tt,et=tt);return Xt&&os(ee,ot),$e}for(tt=d(ee,tt);ot<ne.length;ot++)pn=ze(tt,ee,ot,ne[ot],Pe),pn!==null&&(n&&pn.alternate!==null&&tt.delete(pn.key===null?ot:pn.key),W=v(pn,W,ot),et===null?$e=pn:et.sibling=pn,et=pn);return n&&tt.forEach(function(Br){return r(ee,Br)}),Xt&&os(ee,ot),$e}function Ye(ee,W,ne,Pe){var $e=ve(ne);if(typeof $e!="function")throw Error(t(150));if(ne=$e.call(ne),ne==null)throw Error(t(151));for(var et=$e=null,tt=W,ot=W=0,pn=null,Ct=ne.next();tt!==null&&!Ct.done;ot++,Ct=ne.next()){tt.index>ot?(pn=tt,tt=null):pn=tt.sibling;var Br=Ee(ee,tt,Ct.value,Pe);if(Br===null){tt===null&&(tt=pn);break}n&&tt&&Br.alternate===null&&r(ee,tt),W=v(Br,W,ot),et===null?$e=Br:et.sibling=Br,et=Br,tt=pn}if(Ct.done)return l(ee,tt),Xt&&os(ee,ot),$e;if(tt===null){for(;!Ct.done;ot++,Ct=ne.next())Ct=Ae(ee,Ct.value,Pe),Ct!==null&&(W=v(Ct,W,ot),et===null?$e=Ct:et.sibling=Ct,et=Ct);return Xt&&os(ee,ot),$e}for(tt=d(ee,tt);!Ct.done;ot++,Ct=ne.next())Ct=ze(tt,ee,ot,Ct.value,Pe),Ct!==null&&(n&&Ct.alternate!==null&&tt.delete(Ct.key===null?ot:Ct.key),W=v(Ct,W,ot),et===null?$e=Ct:et.sibling=Ct,et=Ct);return n&&tt.forEach(function(gy){return r(ee,gy)}),Xt&&os(ee,ot),$e}function $t(ee,W,ne,Pe){if(typeof ne=="object"&&ne!==null&&ne.type===D&&ne.key===null&&(ne=ne.props.children),typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case Y:e:{for(var $e=ne.key,et=W;et!==null;){if(et.key===$e){if($e=ne.type,$e===D){if(et.tag===7){l(ee,et.sibling),W=m(et,ne.props.children),W.return=ee,ee=W;break e}}else if(et.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ue&&Lp($e)===et.type){l(ee,et.sibling),W=m(et,ne.props),W.ref=ia(ee,et,ne),W.return=ee,ee=W;break e}l(ee,et);break}else r(ee,et);et=et.sibling}ne.type===D?(W=ps(ne.props.children,ee.mode,Pe,ne.key),W.return=ee,ee=W):(Pe=Fl(ne.type,ne.key,ne.props,null,ee.mode,Pe),Pe.ref=ia(ee,W,ne),Pe.return=ee,ee=Pe)}return T(ee);case P:e:{for(et=ne.key;W!==null;){if(W.key===et)if(W.tag===4&&W.stateNode.containerInfo===ne.containerInfo&&W.stateNode.implementation===ne.implementation){l(ee,W.sibling),W=m(W,ne.children||[]),W.return=ee,ee=W;break e}else{l(ee,W);break}else r(ee,W);W=W.sibling}W=fd(ne,ee.mode,Pe),W.return=ee,ee=W}return T(ee);case ue:return et=ne._init,$t(ee,W,et(ne._payload),Pe)}if(Ue(ne))return je(ee,W,ne,Pe);if(ve(ne))return Ye(ee,W,ne,Pe);fl(ee,ne)}return typeof ne=="string"&&ne!==""||typeof ne=="number"?(ne=""+ne,W!==null&&W.tag===6?(l(ee,W.sibling),W=m(W,ne),W.return=ee,ee=W):(l(ee,W),W=hd(ne,ee.mode,Pe),W.return=ee,ee=W),T(ee)):l(ee,W)}return $t}var js=Dp(!0),Ip=Dp(!1),pl=Rr(null),ml=null,Xs=null,Mu=null;function Eu(){Mu=Xs=ml=null}function Tu(n){var r=pl.current;Wt(pl),n._currentValue=r}function wu(n,r,l){for(;n!==null;){var d=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,d!==null&&(d.childLanes|=r)):d!==null&&(d.childLanes&r)!==r&&(d.childLanes|=r),n===l)break;n=n.return}}function Ys(n,r){ml=n,Mu=Xs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Wn=!0),n.firstContext=null)}function ai(n){var r=n._currentValue;if(Mu!==n)if(n={context:n,memoizedValue:r,next:null},Xs===null){if(ml===null)throw Error(t(308));Xs=n,ml.dependencies={lanes:0,firstContext:n}}else Xs=Xs.next=n;return r}var as=null;function Au(n){as===null?as=[n]:as.push(n)}function Np(n,r,l,d){var m=r.interleaved;return m===null?(l.next=l,Au(r)):(l.next=m.next,m.next=l),r.interleaved=l,Qi(n,d)}function Qi(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var Lr=!1;function bu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Up(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ji(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Dr(n,r,l){var d=n.updateQueue;if(d===null)return null;if(d=d.shared,(At&2)!==0){var m=d.pending;return m===null?r.next=r:(r.next=m.next,m.next=r),d.pending=r,Qi(n,l)}return m=d.interleaved,m===null?(r.next=r,Au(d)):(r.next=m.next,m.next=r),d.interleaved=r,Qi(n,l)}function gl(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var d=r.lanes;d&=n.pendingLanes,l|=d,r.lanes=l,Hc(n,l)}}function kp(n,r){var l=n.updateQueue,d=n.alternate;if(d!==null&&(d=d.updateQueue,l===d)){var m=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var T={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};v===null?m=v=T:v=v.next=T,l=l.next}while(l!==null);v===null?m=v=r:v=v.next=r}else m=v=r;l={baseState:d.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:d.shared,effects:d.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function _l(n,r,l,d){var m=n.updateQueue;Lr=!1;var v=m.firstBaseUpdate,T=m.lastBaseUpdate,k=m.shared.pending;if(k!==null){m.shared.pending=null;var z=k,oe=z.next;z.next=null,T===null?v=oe:T.next=oe,T=z;var Te=n.alternate;Te!==null&&(Te=Te.updateQueue,k=Te.lastBaseUpdate,k!==T&&(k===null?Te.firstBaseUpdate=oe:k.next=oe,Te.lastBaseUpdate=z))}if(v!==null){var Ae=m.baseState;T=0,Te=oe=z=null,k=v;do{var Ee=k.lane,ze=k.eventTime;if((d&Ee)===Ee){Te!==null&&(Te=Te.next={eventTime:ze,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var je=n,Ye=k;switch(Ee=r,ze=l,Ye.tag){case 1:if(je=Ye.payload,typeof je=="function"){Ae=je.call(ze,Ae,Ee);break e}Ae=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ye.payload,Ee=typeof je=="function"?je.call(ze,Ae,Ee):je,Ee==null)break e;Ae=he({},Ae,Ee);break e;case 2:Lr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Ee=m.effects,Ee===null?m.effects=[k]:Ee.push(k))}else ze={eventTime:ze,lane:Ee,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Te===null?(oe=Te=ze,z=Ae):Te=Te.next=ze,T|=Ee;if(k=k.next,k===null){if(k=m.shared.pending,k===null)break;Ee=k,k=Ee.next,Ee.next=null,m.lastBaseUpdate=Ee,m.shared.pending=null}}while(!0);if(Te===null&&(z=Ae),m.baseState=z,m.firstBaseUpdate=oe,m.lastBaseUpdate=Te,r=m.shared.interleaved,r!==null){m=r;do T|=m.lane,m=m.next;while(m!==r)}else v===null&&(m.shared.lanes=0);us|=T,n.lanes=T,n.memoizedState=Ae}}function Fp(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var d=n[r],m=d.callback;if(m!==null){if(d.callback=null,d=l,typeof m!="function")throw Error(t(191,m));m.call(d)}}}var ra={},Ui=Rr(ra),sa=Rr(ra),oa=Rr(ra);function ls(n){if(n===ra)throw Error(t(174));return n}function Ru(n,r){switch(Ht(oa,r),Ht(sa,n),Ht(Ui,ra),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:De(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=De(r,n)}Wt(Ui),Ht(Ui,r)}function qs(){Wt(Ui),Wt(sa),Wt(oa)}function Op(n){ls(oa.current);var r=ls(Ui.current),l=De(r,n.type);r!==l&&(Ht(sa,n),Ht(Ui,l))}function Cu(n){sa.current===n&&(Wt(Ui),Wt(sa))}var Yt=Rr(0);function vl(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Pu=[];function Lu(){for(var n=0;n<Pu.length;n++)Pu[n]._workInProgressVersionPrimary=null;Pu.length=0}var yl=b.ReactCurrentDispatcher,Du=b.ReactCurrentBatchConfig,cs=0,qt=null,rn=null,hn=null,xl=!1,aa=!1,la=0,Ov=0;function En(){throw Error(t(321))}function Iu(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!yi(n[l],r[l]))return!1;return!0}function Nu(n,r,l,d,m,v){if(cs=v,qt=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,yl.current=n===null||n.memoizedState===null?Vv:Gv,n=l(d,m),aa){v=0;do{if(aa=!1,la=0,25<=v)throw Error(t(301));v+=1,hn=rn=null,r.updateQueue=null,yl.current=Wv,n=l(d,m)}while(aa)}if(yl.current=El,r=rn!==null&&rn.next!==null,cs=0,hn=rn=qt=null,xl=!1,r)throw Error(t(300));return n}function Uu(){var n=la!==0;return la=0,n}function ki(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?qt.memoizedState=hn=n:hn=hn.next=n,hn}function li(){if(rn===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=rn.next;var r=hn===null?qt.memoizedState:hn.next;if(r!==null)hn=r,rn=n;else{if(n===null)throw Error(t(310));rn=n,n={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},hn===null?qt.memoizedState=hn=n:hn=hn.next=n}return hn}function ca(n,r){return typeof r=="function"?r(n):r}function ku(n){var r=li(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var d=rn,m=d.baseQueue,v=l.pending;if(v!==null){if(m!==null){var T=m.next;m.next=v.next,v.next=T}d.baseQueue=m=v,l.pending=null}if(m!==null){v=m.next,d=d.baseState;var k=T=null,z=null,oe=v;do{var Te=oe.lane;if((cs&Te)===Te)z!==null&&(z=z.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),d=oe.hasEagerState?oe.eagerState:n(d,oe.action);else{var Ae={lane:Te,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};z===null?(k=z=Ae,T=d):z=z.next=Ae,qt.lanes|=Te,us|=Te}oe=oe.next}while(oe!==null&&oe!==v);z===null?T=d:z.next=k,yi(d,r.memoizedState)||(Wn=!0),r.memoizedState=d,r.baseState=T,r.baseQueue=z,l.lastRenderedState=d}if(n=l.interleaved,n!==null){m=n;do v=m.lane,qt.lanes|=v,us|=v,m=m.next;while(m!==n)}else m===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function Fu(n){var r=li(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var d=l.dispatch,m=l.pending,v=r.memoizedState;if(m!==null){l.pending=null;var T=m=m.next;do v=n(v,T.action),T=T.next;while(T!==m);yi(v,r.memoizedState)||(Wn=!0),r.memoizedState=v,r.baseQueue===null&&(r.baseState=v),l.lastRenderedState=v}return[v,d]}function Bp(){}function zp(n,r){var l=qt,d=li(),m=r(),v=!yi(d.memoizedState,m);if(v&&(d.memoizedState=m,Wn=!0),d=d.queue,Ou(Gp.bind(null,l,d,n),[n]),d.getSnapshot!==r||v||hn!==null&&hn.memoizedState.tag&1){if(l.flags|=2048,ua(9,Vp.bind(null,l,d,m,r),void 0,null),fn===null)throw Error(t(349));(cs&30)!==0||Hp(l,r,m)}return m}function Hp(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=qt.updateQueue,r===null?(r={lastEffect:null,stores:null},qt.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Vp(n,r,l,d){r.value=l,r.getSnapshot=d,Wp(r)&&jp(n)}function Gp(n,r,l){return l(function(){Wp(r)&&jp(n)})}function Wp(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!yi(n,l)}catch{return!0}}function jp(n){var r=Qi(n,1);r!==null&&Ti(r,n,1,-1)}function Xp(n){var r=ki();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:n},r.queue=n,n=n.dispatch=Hv.bind(null,qt,n),[r.memoizedState,n]}function ua(n,r,l,d){return n={tag:n,create:r,destroy:l,deps:d,next:null},r=qt.updateQueue,r===null?(r={lastEffect:null,stores:null},qt.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(d=l.next,l.next=n,n.next=d,r.lastEffect=n)),n}function Yp(){return li().memoizedState}function Sl(n,r,l,d){var m=ki();qt.flags|=n,m.memoizedState=ua(1|r,l,void 0,d===void 0?null:d)}function Ml(n,r,l,d){var m=li();d=d===void 0?null:d;var v=void 0;if(rn!==null){var T=rn.memoizedState;if(v=T.destroy,d!==null&&Iu(d,T.deps)){m.memoizedState=ua(r,l,v,d);return}}qt.flags|=n,m.memoizedState=ua(1|r,l,v,d)}function qp(n,r){return Sl(8390656,8,n,r)}function Ou(n,r){return Ml(2048,8,n,r)}function Kp(n,r){return Ml(4,2,n,r)}function $p(n,r){return Ml(4,4,n,r)}function Zp(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function Qp(n,r,l){return l=l!=null?l.concat([n]):null,Ml(4,4,Zp.bind(null,r,n),l)}function Bu(){}function Jp(n,r){var l=li();r=r===void 0?null:r;var d=l.memoizedState;return d!==null&&r!==null&&Iu(r,d[1])?d[0]:(l.memoizedState=[n,r],n)}function em(n,r){var l=li();r=r===void 0?null:r;var d=l.memoizedState;return d!==null&&r!==null&&Iu(r,d[1])?d[0]:(n=n(),l.memoizedState=[n,r],n)}function tm(n,r,l){return(cs&21)===0?(n.baseState&&(n.baseState=!1,Wn=!0),n.memoizedState=l):(yi(l,r)||(l=Pn(),qt.lanes|=l,us|=l,n.baseState=!0),r)}function Bv(n,r){var l=Nt;Nt=l!==0&&4>l?l:4,n(!0);var d=Du.transition;Du.transition={};try{n(!1),r()}finally{Nt=l,Du.transition=d}}function nm(){return li().memoizedState}function zv(n,r,l){var d=kr(n);if(l={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null},im(n))rm(r,l);else if(l=Np(n,r,l,d),l!==null){var m=Dn();Ti(l,n,d,m),sm(l,r,d)}}function Hv(n,r,l){var d=kr(n),m={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null};if(im(n))rm(r,m);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=r.lastRenderedReducer,v!==null))try{var T=r.lastRenderedState,k=v(T,l);if(m.hasEagerState=!0,m.eagerState=k,yi(k,T)){var z=r.interleaved;z===null?(m.next=m,Au(r)):(m.next=z.next,z.next=m),r.interleaved=m;return}}catch{}finally{}l=Np(n,r,m,d),l!==null&&(m=Dn(),Ti(l,n,d,m),sm(l,r,d))}}function im(n){var r=n.alternate;return n===qt||r!==null&&r===qt}function rm(n,r){aa=xl=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function sm(n,r,l){if((l&4194240)!==0){var d=r.lanes;d&=n.pendingLanes,l|=d,r.lanes=l,Hc(n,l)}}var El={readContext:ai,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},Vv={readContext:ai,useCallback:function(n,r){return ki().memoizedState=[n,r===void 0?null:r],n},useContext:ai,useEffect:qp,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,Sl(4194308,4,Zp.bind(null,r,n),l)},useLayoutEffect:function(n,r){return Sl(4194308,4,n,r)},useInsertionEffect:function(n,r){return Sl(4,2,n,r)},useMemo:function(n,r){var l=ki();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var d=ki();return r=l!==void 0?l(r):r,d.memoizedState=d.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},d.queue=n,n=n.dispatch=zv.bind(null,qt,n),[d.memoizedState,n]},useRef:function(n){var r=ki();return n={current:n},r.memoizedState=n},useState:Xp,useDebugValue:Bu,useDeferredValue:function(n){return ki().memoizedState=n},useTransition:function(){var n=Xp(!1),r=n[0];return n=Bv.bind(null,n[1]),ki().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var d=qt,m=ki();if(Xt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),fn===null)throw Error(t(349));(cs&30)!==0||Hp(d,r,l)}m.memoizedState=l;var v={value:l,getSnapshot:r};return m.queue=v,qp(Gp.bind(null,d,v,n),[n]),d.flags|=2048,ua(9,Vp.bind(null,d,v,l,r),void 0,null),l},useId:function(){var n=ki(),r=fn.identifierPrefix;if(Xt){var l=Zi,d=$i;l=(d&~(1<<32-ht(d)-1)).toString(32)+l,r=":"+r+"R"+l,l=la++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=Ov++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},Gv={readContext:ai,useCallback:Jp,useContext:ai,useEffect:Ou,useImperativeHandle:Qp,useInsertionEffect:Kp,useLayoutEffect:$p,useMemo:em,useReducer:ku,useRef:Yp,useState:function(){return ku(ca)},useDebugValue:Bu,useDeferredValue:function(n){var r=li();return tm(r,rn.memoizedState,n)},useTransition:function(){var n=ku(ca)[0],r=li().memoizedState;return[n,r]},useMutableSource:Bp,useSyncExternalStore:zp,useId:nm,unstable_isNewReconciler:!1},Wv={readContext:ai,useCallback:Jp,useContext:ai,useEffect:Ou,useImperativeHandle:Qp,useInsertionEffect:Kp,useLayoutEffect:$p,useMemo:em,useReducer:Fu,useRef:Yp,useState:function(){return Fu(ca)},useDebugValue:Bu,useDeferredValue:function(n){var r=li();return rn===null?r.memoizedState=n:tm(r,rn.memoizedState,n)},useTransition:function(){var n=Fu(ca)[0],r=li().memoizedState;return[n,r]},useMutableSource:Bp,useSyncExternalStore:zp,useId:nm,unstable_isNewReconciler:!1};function Si(n,r){if(n&&n.defaultProps){r=he({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function zu(n,r,l,d){r=n.memoizedState,l=l(d,r),l=l==null?r:he({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var Tl={isMounted:function(n){return(n=n._reactInternals)?Di(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var d=Dn(),m=kr(n),v=Ji(d,m);v.payload=r,l!=null&&(v.callback=l),r=Dr(n,v,m),r!==null&&(Ti(r,n,m,d),gl(r,n,m))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var d=Dn(),m=kr(n),v=Ji(d,m);v.tag=1,v.payload=r,l!=null&&(v.callback=l),r=Dr(n,v,m),r!==null&&(Ti(r,n,m,d),gl(r,n,m))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=Dn(),d=kr(n),m=Ji(l,d);m.tag=2,r!=null&&(m.callback=r),r=Dr(n,m,d),r!==null&&(Ti(r,n,d,l),gl(r,n,d))}};function om(n,r,l,d,m,v,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(d,v,T):r.prototype&&r.prototype.isPureReactComponent?!$o(l,d)||!$o(m,v):!0}function am(n,r,l){var d=!1,m=Cr,v=r.contextType;return typeof v=="object"&&v!==null?v=ai(v):(m=Gn(r)?rs:Mn.current,d=r.contextTypes,v=(d=d!=null)?Hs(n,m):Cr),r=new r(l,v),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Tl,n.stateNode=r,r._reactInternals=n,d&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=v),r}function lm(n,r,l,d){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,d),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,d),r.state!==n&&Tl.enqueueReplaceState(r,r.state,null)}function Hu(n,r,l,d){var m=n.stateNode;m.props=l,m.state=n.memoizedState,m.refs={},bu(n);var v=r.contextType;typeof v=="object"&&v!==null?m.context=ai(v):(v=Gn(r)?rs:Mn.current,m.context=Hs(n,v)),m.state=n.memoizedState,v=r.getDerivedStateFromProps,typeof v=="function"&&(zu(n,r,v,l),m.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(r=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),r!==m.state&&Tl.enqueueReplaceState(m,m.state,null),_l(n,l,m,d),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Ks(n,r){try{var l="",d=r;do l+=se(d),d=d.return;while(d);var m=l}catch(v){m=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:r,stack:m,digest:null}}function Vu(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function Gu(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var jv=typeof WeakMap=="function"?WeakMap:Map;function cm(n,r,l){l=Ji(-1,l),l.tag=3,l.payload={element:null};var d=r.value;return l.callback=function(){Ll||(Ll=!0,rd=d),Gu(n,r)},l}function um(n,r,l){l=Ji(-1,l),l.tag=3;var d=n.type.getDerivedStateFromError;if(typeof d=="function"){var m=r.value;l.payload=function(){return d(m)},l.callback=function(){Gu(n,r)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(l.callback=function(){Gu(n,r),typeof d!="function"&&(Nr===null?Nr=new Set([this]):Nr.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})}),l}function dm(n,r,l){var d=n.pingCache;if(d===null){d=n.pingCache=new jv;var m=new Set;d.set(r,m)}else m=d.get(r),m===void 0&&(m=new Set,d.set(r,m));m.has(l)||(m.add(l),n=sy.bind(null,n,r,l),r.then(n,n))}function hm(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function fm(n,r,l,d,m){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=Ji(-1,1),r.tag=2,Dr(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var Xv=b.ReactCurrentOwner,Wn=!1;function Ln(n,r,l,d){r.child=n===null?Ip(r,null,l,d):js(r,n.child,l,d)}function pm(n,r,l,d,m){l=l.render;var v=r.ref;return Ys(r,m),d=Nu(n,r,l,d,v,m),l=Uu(),n!==null&&!Wn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,er(n,r,m)):(Xt&&l&&_u(r),r.flags|=1,Ln(n,r,d,m),r.child)}function mm(n,r,l,d,m){if(n===null){var v=l.type;return typeof v=="function"&&!dd(v)&&v.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=v,gm(n,r,v,d,m)):(n=Fl(l.type,null,d,r,r.mode,m),n.ref=r.ref,n.return=r,r.child=n)}if(v=n.child,(n.lanes&m)===0){var T=v.memoizedProps;if(l=l.compare,l=l!==null?l:$o,l(T,d)&&n.ref===r.ref)return er(n,r,m)}return r.flags|=1,n=Or(v,d),n.ref=r.ref,n.return=r,r.child=n}function gm(n,r,l,d,m){if(n!==null){var v=n.memoizedProps;if($o(v,d)&&n.ref===r.ref)if(Wn=!1,r.pendingProps=d=v,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Wn=!0);else return r.lanes=n.lanes,er(n,r,m)}return Wu(n,r,l,d,m)}function _m(n,r,l){var d=r.pendingProps,m=d.children,v=n!==null?n.memoizedState:null;if(d.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(Zs,Qn),Qn|=l;else{if((l&1073741824)===0)return n=v!==null?v.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Ht(Zs,Qn),Qn|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=v!==null?v.baseLanes:l,Ht(Zs,Qn),Qn|=d}else v!==null?(d=v.baseLanes|l,r.memoizedState=null):d=l,Ht(Zs,Qn),Qn|=d;return Ln(n,r,m,l),r.child}function vm(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Wu(n,r,l,d,m){var v=Gn(l)?rs:Mn.current;return v=Hs(r,v),Ys(r,m),l=Nu(n,r,l,d,v,m),d=Uu(),n!==null&&!Wn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,er(n,r,m)):(Xt&&d&&_u(r),r.flags|=1,Ln(n,r,l,m),r.child)}function ym(n,r,l,d,m){if(Gn(l)){var v=!0;ll(r)}else v=!1;if(Ys(r,m),r.stateNode===null)Al(n,r),am(r,l,d),Hu(r,l,d,m),d=!0;else if(n===null){var T=r.stateNode,k=r.memoizedProps;T.props=k;var z=T.context,oe=l.contextType;typeof oe=="object"&&oe!==null?oe=ai(oe):(oe=Gn(l)?rs:Mn.current,oe=Hs(r,oe));var Te=l.getDerivedStateFromProps,Ae=typeof Te=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ae||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==d||z!==oe)&&lm(r,T,d,oe),Lr=!1;var Ee=r.memoizedState;T.state=Ee,_l(r,d,T,m),z=r.memoizedState,k!==d||Ee!==z||Vn.current||Lr?(typeof Te=="function"&&(zu(r,l,Te,d),z=r.memoizedState),(k=Lr||om(r,l,k,d,Ee,z,oe))?(Ae||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(r.flags|=4194308)):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=d,r.memoizedState=z),T.props=d,T.state=z,T.context=oe,d=k):(typeof T.componentDidMount=="function"&&(r.flags|=4194308),d=!1)}else{T=r.stateNode,Up(n,r),k=r.memoizedProps,oe=r.type===r.elementType?k:Si(r.type,k),T.props=oe,Ae=r.pendingProps,Ee=T.context,z=l.contextType,typeof z=="object"&&z!==null?z=ai(z):(z=Gn(l)?rs:Mn.current,z=Hs(r,z));var ze=l.getDerivedStateFromProps;(Te=typeof ze=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==Ae||Ee!==z)&&lm(r,T,d,z),Lr=!1,Ee=r.memoizedState,T.state=Ee,_l(r,d,T,m);var je=r.memoizedState;k!==Ae||Ee!==je||Vn.current||Lr?(typeof ze=="function"&&(zu(r,l,ze,d),je=r.memoizedState),(oe=Lr||om(r,l,oe,d,Ee,je,z)||!1)?(Te||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(d,je,z),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(d,je,z)),typeof T.componentDidUpdate=="function"&&(r.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Ee===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Ee===n.memoizedState||(r.flags|=1024),r.memoizedProps=d,r.memoizedState=je),T.props=d,T.state=je,T.context=z,d=oe):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Ee===n.memoizedState||(r.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Ee===n.memoizedState||(r.flags|=1024),d=!1)}return ju(n,r,l,d,v,m)}function ju(n,r,l,d,m,v){vm(n,r);var T=(r.flags&128)!==0;if(!d&&!T)return m&&Tp(r,l,!1),er(n,r,v);d=r.stateNode,Xv.current=r;var k=T&&typeof l.getDerivedStateFromError!="function"?null:d.render();return r.flags|=1,n!==null&&T?(r.child=js(r,n.child,null,v),r.child=js(r,null,k,v)):Ln(n,r,k,v),r.memoizedState=d.state,m&&Tp(r,l,!0),r.child}function xm(n){var r=n.stateNode;r.pendingContext?Mp(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Mp(n,r.context,!1),Ru(n,r.containerInfo)}function Sm(n,r,l,d,m){return Ws(),Su(m),r.flags|=256,Ln(n,r,l,d),r.child}var Xu={dehydrated:null,treeContext:null,retryLane:0};function Yu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Mm(n,r,l){var d=r.pendingProps,m=Yt.current,v=!1,T=(r.flags&128)!==0,k;if((k=T)||(k=n!==null&&n.memoizedState===null?!1:(m&2)!==0),k?(v=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Ht(Yt,m&1),n===null)return xu(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(T=d.children,n=d.fallback,v?(d=r.mode,v=r.child,T={mode:"hidden",children:T},(d&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=T):v=Ol(T,d,0,null),n=ps(n,d,l,null),v.return=r,n.return=r,v.sibling=n,r.child=v,r.child.memoizedState=Yu(l),r.memoizedState=Xu,n):qu(r,T));if(m=n.memoizedState,m!==null&&(k=m.dehydrated,k!==null))return Yv(n,r,T,d,k,m,l);if(v){v=d.fallback,T=r.mode,m=n.child,k=m.sibling;var z={mode:"hidden",children:d.children};return(T&1)===0&&r.child!==m?(d=r.child,d.childLanes=0,d.pendingProps=z,r.deletions=null):(d=Or(m,z),d.subtreeFlags=m.subtreeFlags&14680064),k!==null?v=Or(k,v):(v=ps(v,T,l,null),v.flags|=2),v.return=r,d.return=r,d.sibling=v,r.child=d,d=v,v=r.child,T=n.child.memoizedState,T=T===null?Yu(l):{baseLanes:T.baseLanes|l,cachePool:null,transitions:T.transitions},v.memoizedState=T,v.childLanes=n.childLanes&~l,r.memoizedState=Xu,d}return v=n.child,n=v.sibling,d=Or(v,{mode:"visible",children:d.children}),(r.mode&1)===0&&(d.lanes=l),d.return=r,d.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=d,r.memoizedState=null,d}function qu(n,r){return r=Ol({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function wl(n,r,l,d){return d!==null&&Su(d),js(r,n.child,null,l),n=qu(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function Yv(n,r,l,d,m,v,T){if(l)return r.flags&256?(r.flags&=-257,d=Vu(Error(t(422))),wl(n,r,T,d)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(v=d.fallback,m=r.mode,d=Ol({mode:"visible",children:d.children},m,0,null),v=ps(v,m,T,null),v.flags|=2,d.return=r,v.return=r,d.sibling=v,r.child=d,(r.mode&1)!==0&&js(r,n.child,null,T),r.child.memoizedState=Yu(T),r.memoizedState=Xu,v);if((r.mode&1)===0)return wl(n,r,T,null);if(m.data==="$!"){if(d=m.nextSibling&&m.nextSibling.dataset,d)var k=d.dgst;return d=k,v=Error(t(419)),d=Vu(v,d,void 0),wl(n,r,T,d)}if(k=(T&n.childLanes)!==0,Wn||k){if(d=fn,d!==null){switch(T&-T){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(d.suspendedLanes|T))!==0?0:m,m!==0&&m!==v.retryLane&&(v.retryLane=m,Qi(n,m),Ti(d,n,m,-1))}return ud(),d=Vu(Error(t(421))),wl(n,r,T,d)}return m.data==="$?"?(r.flags|=128,r.child=n.child,r=oy.bind(null,n),m._reactRetry=r,null):(n=v.treeContext,Zn=br(m.nextSibling),$n=r,Xt=!0,xi=null,n!==null&&(si[oi++]=$i,si[oi++]=Zi,si[oi++]=ss,$i=n.id,Zi=n.overflow,ss=r),r=qu(r,d.children),r.flags|=4096,r)}function Em(n,r,l){n.lanes|=r;var d=n.alternate;d!==null&&(d.lanes|=r),wu(n.return,r,l)}function Ku(n,r,l,d,m){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:d,tail:l,tailMode:m}:(v.isBackwards=r,v.rendering=null,v.renderingStartTime=0,v.last=d,v.tail=l,v.tailMode=m)}function Tm(n,r,l){var d=r.pendingProps,m=d.revealOrder,v=d.tail;if(Ln(n,r,d.children,l),d=Yt.current,(d&2)!==0)d=d&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Em(n,l,r);else if(n.tag===19)Em(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}d&=1}if(Ht(Yt,d),(r.mode&1)===0)r.memoizedState=null;else switch(m){case"forwards":for(l=r.child,m=null;l!==null;)n=l.alternate,n!==null&&vl(n)===null&&(m=l),l=l.sibling;l=m,l===null?(m=r.child,r.child=null):(m=l.sibling,l.sibling=null),Ku(r,!1,m,l,v);break;case"backwards":for(l=null,m=r.child,r.child=null;m!==null;){if(n=m.alternate,n!==null&&vl(n)===null){r.child=m;break}n=m.sibling,m.sibling=l,l=m,m=n}Ku(r,!0,l,null,v);break;case"together":Ku(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Al(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function er(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),us|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=Or(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=Or(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function qv(n,r,l){switch(r.tag){case 3:xm(r),Ws();break;case 5:Op(r);break;case 1:Gn(r.type)&&ll(r);break;case 4:Ru(r,r.stateNode.containerInfo);break;case 10:var d=r.type._context,m=r.memoizedProps.value;Ht(pl,d._currentValue),d._currentValue=m;break;case 13:if(d=r.memoizedState,d!==null)return d.dehydrated!==null?(Ht(Yt,Yt.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?Mm(n,r,l):(Ht(Yt,Yt.current&1),n=er(n,r,l),n!==null?n.sibling:null);Ht(Yt,Yt.current&1);break;case 19:if(d=(l&r.childLanes)!==0,(n.flags&128)!==0){if(d)return Tm(n,r,l);r.flags|=128}if(m=r.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ht(Yt,Yt.current),d)break;return null;case 22:case 23:return r.lanes=0,_m(n,r,l)}return er(n,r,l)}var wm,$u,Am,bm;wm=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},$u=function(){},Am=function(n,r,l,d){var m=n.memoizedProps;if(m!==d){n=r.stateNode,ls(Ui.current);var v=null;switch(l){case"input":m=X(n,m),d=X(n,d),v=[];break;case"select":m=he({},m,{value:void 0}),d=he({},d,{value:void 0}),v=[];break;case"textarea":m=w(n,m),d=w(n,d),v=[];break;default:typeof m.onClick!="function"&&typeof d.onClick=="function"&&(n.onclick=sl)}yt(l,d);var T;l=null;for(oe in m)if(!d.hasOwnProperty(oe)&&m.hasOwnProperty(oe)&&m[oe]!=null)if(oe==="style"){var k=m[oe];for(T in k)k.hasOwnProperty(T)&&(l||(l={}),l[T]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(s.hasOwnProperty(oe)?v||(v=[]):(v=v||[]).push(oe,null));for(oe in d){var z=d[oe];if(k=m!=null?m[oe]:void 0,d.hasOwnProperty(oe)&&z!==k&&(z!=null||k!=null))if(oe==="style")if(k){for(T in k)!k.hasOwnProperty(T)||z&&z.hasOwnProperty(T)||(l||(l={}),l[T]="");for(T in z)z.hasOwnProperty(T)&&k[T]!==z[T]&&(l||(l={}),l[T]=z[T])}else l||(v||(v=[]),v.push(oe,l)),l=z;else oe==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,k=k?k.__html:void 0,z!=null&&k!==z&&(v=v||[]).push(oe,z)):oe==="children"?typeof z!="string"&&typeof z!="number"||(v=v||[]).push(oe,""+z):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(s.hasOwnProperty(oe)?(z!=null&&oe==="onScroll"&&Gt("scroll",n),v||k===z||(v=[])):(v=v||[]).push(oe,z))}l&&(v=v||[]).push("style",l);var oe=v;(r.updateQueue=oe)&&(r.flags|=4)}},bm=function(n,r,l,d){l!==d&&(r.flags|=4)};function da(n,r){if(!Xt)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var d=null;l!==null;)l.alternate!==null&&(d=l),l=l.sibling;d===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:d.sibling=null}}function Tn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,d=0;if(r)for(var m=n.child;m!==null;)l|=m.lanes|m.childLanes,d|=m.subtreeFlags&14680064,d|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)l|=m.lanes|m.childLanes,d|=m.subtreeFlags,d|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=d,n.childLanes=l,r}function Kv(n,r,l){var d=r.pendingProps;switch(vu(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(r),null;case 1:return Gn(r.type)&&al(),Tn(r),null;case 3:return d=r.stateNode,qs(),Wt(Vn),Wt(Mn),Lu(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(n===null||n.child===null)&&(hl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,xi!==null&&(ad(xi),xi=null))),$u(n,r),Tn(r),null;case 5:Cu(r);var m=ls(oa.current);if(l=r.type,n!==null&&r.stateNode!=null)Am(n,r,l,d,m),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!d){if(r.stateNode===null)throw Error(t(166));return Tn(r),null}if(n=ls(Ui.current),hl(r)){d=r.stateNode,l=r.type;var v=r.memoizedProps;switch(d[Ni]=r,d[ta]=v,n=(r.mode&1)!==0,l){case"dialog":Gt("cancel",d),Gt("close",d);break;case"iframe":case"object":case"embed":Gt("load",d);break;case"video":case"audio":for(m=0;m<Qo.length;m++)Gt(Qo[m],d);break;case"source":Gt("error",d);break;case"img":case"image":case"link":Gt("error",d),Gt("load",d);break;case"details":Gt("toggle",d);break;case"input":Ft(d,v),Gt("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!v.multiple},Gt("invalid",d);break;case"textarea":Q(d,v),Gt("invalid",d)}yt(l,v),m=null;for(var T in v)if(v.hasOwnProperty(T)){var k=v[T];T==="children"?typeof k=="string"?d.textContent!==k&&(v.suppressHydrationWarning!==!0&&rl(d.textContent,k,n),m=["children",k]):typeof k=="number"&&d.textContent!==""+k&&(v.suppressHydrationWarning!==!0&&rl(d.textContent,k,n),m=["children",""+k]):s.hasOwnProperty(T)&&k!=null&&T==="onScroll"&&Gt("scroll",d)}switch(l){case"input":Oe(d),Ve(d,v,!0);break;case"textarea":Oe(d),ye(d);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(d.onclick=sl)}d=m,r.updateQueue=d,d!==null&&(r.flags|=4)}else{T=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ce(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof d.is=="string"?n=T.createElement(l,{is:d.is}):(n=T.createElement(l),l==="select"&&(T=n,d.multiple?T.multiple=!0:d.size&&(T.size=d.size))):n=T.createElementNS(n,l),n[Ni]=r,n[ta]=d,wm(n,r,!1,!1),r.stateNode=n;e:{switch(T=ct(l,d),l){case"dialog":Gt("cancel",n),Gt("close",n),m=d;break;case"iframe":case"object":case"embed":Gt("load",n),m=d;break;case"video":case"audio":for(m=0;m<Qo.length;m++)Gt(Qo[m],n);m=d;break;case"source":Gt("error",n),m=d;break;case"img":case"image":case"link":Gt("error",n),Gt("load",n),m=d;break;case"details":Gt("toggle",n),m=d;break;case"input":Ft(n,d),m=X(n,d),Gt("invalid",n);break;case"option":m=d;break;case"select":n._wrapperState={wasMultiple:!!d.multiple},m=he({},d,{value:void 0}),Gt("invalid",n);break;case"textarea":Q(n,d),m=w(n,d),Gt("invalid",n);break;default:m=d}yt(l,m),k=m;for(v in k)if(k.hasOwnProperty(v)){var z=k[v];v==="style"?nt(n,z):v==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&be(n,z)):v==="children"?typeof z=="string"?(l!=="textarea"||z!=="")&&dt(n,z):typeof z=="number"&&dt(n,""+z):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(s.hasOwnProperty(v)?z!=null&&v==="onScroll"&&Gt("scroll",n):z!=null&&I(n,v,z,T))}switch(l){case"input":Oe(n),Ve(n,d,!1);break;case"textarea":Oe(n),ye(n);break;case"option":d.value!=null&&n.setAttribute("value",""+ie(d.value));break;case"select":n.multiple=!!d.multiple,v=d.value,v!=null?N(n,!!d.multiple,v,!1):d.defaultValue!=null&&N(n,!!d.multiple,d.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=sl)}switch(l){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Tn(r),null;case 6:if(n&&r.stateNode!=null)bm(n,r,n.memoizedProps,d);else{if(typeof d!="string"&&r.stateNode===null)throw Error(t(166));if(l=ls(oa.current),ls(Ui.current),hl(r)){if(d=r.stateNode,l=r.memoizedProps,d[Ni]=r,(v=d.nodeValue!==l)&&(n=$n,n!==null))switch(n.tag){case 3:rl(d.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&rl(d.nodeValue,l,(n.mode&1)!==0)}v&&(r.flags|=4)}else d=(l.nodeType===9?l:l.ownerDocument).createTextNode(d),d[Ni]=r,r.stateNode=d}return Tn(r),null;case 13:if(Wt(Yt),d=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Xt&&Zn!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Pp(),Ws(),r.flags|=98560,v=!1;else if(v=hl(r),d!==null&&d.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=r.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Ni]=r}else Ws(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Tn(r),v=!1}else xi!==null&&(ad(xi),xi=null),v=!0;if(!v)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(d=d!==null,d!==(n!==null&&n.memoizedState!==null)&&d&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(Yt.current&1)!==0?sn===0&&(sn=3):ud())),r.updateQueue!==null&&(r.flags|=4),Tn(r),null);case 4:return qs(),$u(n,r),n===null&&Jo(r.stateNode.containerInfo),Tn(r),null;case 10:return Tu(r.type._context),Tn(r),null;case 17:return Gn(r.type)&&al(),Tn(r),null;case 19:if(Wt(Yt),v=r.memoizedState,v===null)return Tn(r),null;if(d=(r.flags&128)!==0,T=v.rendering,T===null)if(d)da(v,!1);else{if(sn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(T=vl(n),T!==null){for(r.flags|=128,da(v,!1),d=T.updateQueue,d!==null&&(r.updateQueue=d,r.flags|=4),r.subtreeFlags=0,d=l,l=r.child;l!==null;)v=l,n=d,v.flags&=14680066,T=v.alternate,T===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=T.childLanes,v.lanes=T.lanes,v.child=T.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=T.memoizedProps,v.memoizedState=T.memoizedState,v.updateQueue=T.updateQueue,v.type=T.type,n=T.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Ht(Yt,Yt.current&1|2),r.child}n=n.sibling}v.tail!==null&&Re()>Qs&&(r.flags|=128,d=!0,da(v,!1),r.lanes=4194304)}else{if(!d)if(n=vl(T),n!==null){if(r.flags|=128,d=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),da(v,!0),v.tail===null&&v.tailMode==="hidden"&&!T.alternate&&!Xt)return Tn(r),null}else 2*Re()-v.renderingStartTime>Qs&&l!==1073741824&&(r.flags|=128,d=!0,da(v,!1),r.lanes=4194304);v.isBackwards?(T.sibling=r.child,r.child=T):(l=v.last,l!==null?l.sibling=T:r.child=T,v.last=T)}return v.tail!==null?(r=v.tail,v.rendering=r,v.tail=r.sibling,v.renderingStartTime=Re(),r.sibling=null,l=Yt.current,Ht(Yt,d?l&1|2:l&1),r):(Tn(r),null);case 22:case 23:return cd(),d=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==d&&(r.flags|=8192),d&&(r.mode&1)!==0?(Qn&1073741824)!==0&&(Tn(r),r.subtreeFlags&6&&(r.flags|=8192)):Tn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function $v(n,r){switch(vu(r),r.tag){case 1:return Gn(r.type)&&al(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return qs(),Wt(Vn),Wt(Mn),Lu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Cu(r),null;case 13:if(Wt(Yt),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Ws()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Wt(Yt),null;case 4:return qs(),null;case 10:return Tu(r.type._context),null;case 22:case 23:return cd(),null;case 24:return null;default:return null}}var bl=!1,wn=!1,Zv=typeof WeakSet=="function"?WeakSet:Set,Ge=null;function $s(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(d){Kt(n,r,d)}else l.current=null}function Zu(n,r,l){try{l()}catch(d){Kt(n,r,d)}}var Rm=!1;function Qv(n,r){if(cu=Ya,n=op(),tu(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var d=l.getSelection&&l.getSelection();if(d&&d.rangeCount!==0){l=d.anchorNode;var m=d.anchorOffset,v=d.focusNode;d=d.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var T=0,k=-1,z=-1,oe=0,Te=0,Ae=n,Ee=null;t:for(;;){for(var ze;Ae!==l||m!==0&&Ae.nodeType!==3||(k=T+m),Ae!==v||d!==0&&Ae.nodeType!==3||(z=T+d),Ae.nodeType===3&&(T+=Ae.nodeValue.length),(ze=Ae.firstChild)!==null;)Ee=Ae,Ae=ze;for(;;){if(Ae===n)break t;if(Ee===l&&++oe===m&&(k=T),Ee===v&&++Te===d&&(z=T),(ze=Ae.nextSibling)!==null)break;Ae=Ee,Ee=Ae.parentNode}Ae=ze}l=k===-1||z===-1?null:{start:k,end:z}}else l=null}l=l||{start:0,end:0}}else l=null;for(uu={focusedElem:n,selectionRange:l},Ya=!1,Ge=r;Ge!==null;)if(r=Ge,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Ge=n;else for(;Ge!==null;){r=Ge;try{var je=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ye=je.memoizedProps,$t=je.memoizedState,ee=r.stateNode,W=ee.getSnapshotBeforeUpdate(r.elementType===r.type?Ye:Si(r.type,Ye),$t);ee.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var ne=r.stateNode.containerInfo;ne.nodeType===1?ne.textContent="":ne.nodeType===9&&ne.documentElement&&ne.removeChild(ne.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Pe){Kt(r,r.return,Pe)}if(n=r.sibling,n!==null){n.return=r.return,Ge=n;break}Ge=r.return}return je=Rm,Rm=!1,je}function ha(n,r,l){var d=r.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var m=d=d.next;do{if((m.tag&n)===n){var v=m.destroy;m.destroy=void 0,v!==void 0&&Zu(r,l,v)}m=m.next}while(m!==d)}}function Rl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var d=l.create;l.destroy=d()}l=l.next}while(l!==r)}}function Qu(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function Cm(n){var r=n.alternate;r!==null&&(n.alternate=null,Cm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Ni],delete r[ta],delete r[pu],delete r[Nv],delete r[Uv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Pm(n){return n.tag===5||n.tag===3||n.tag===4}function Lm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Pm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Ju(n,r,l){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=sl));else if(d!==4&&(n=n.child,n!==null))for(Ju(n,r,l),n=n.sibling;n!==null;)Ju(n,r,l),n=n.sibling}function ed(n,r,l){var d=n.tag;if(d===5||d===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(d!==4&&(n=n.child,n!==null))for(ed(n,r,l),n=n.sibling;n!==null;)ed(n,r,l),n=n.sibling}var _n=null,Mi=!1;function Ir(n,r,l){for(l=l.child;l!==null;)Dm(n,r,l),l=l.sibling}function Dm(n,r,l){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(Pt,l)}catch{}switch(l.tag){case 5:wn||$s(l,r);case 6:var d=_n,m=Mi;_n=null,Ir(n,r,l),_n=d,Mi=m,_n!==null&&(Mi?(n=_n,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):_n.removeChild(l.stateNode));break;case 18:_n!==null&&(Mi?(n=_n,l=l.stateNode,n.nodeType===8?fu(n.parentNode,l):n.nodeType===1&&fu(n,l),Wo(n)):fu(_n,l.stateNode));break;case 4:d=_n,m=Mi,_n=l.stateNode.containerInfo,Mi=!0,Ir(n,r,l),_n=d,Mi=m;break;case 0:case 11:case 14:case 15:if(!wn&&(d=l.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){m=d=d.next;do{var v=m,T=v.destroy;v=v.tag,T!==void 0&&((v&2)!==0||(v&4)!==0)&&Zu(l,r,T),m=m.next}while(m!==d)}Ir(n,r,l);break;case 1:if(!wn&&($s(l,r),d=l.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=l.memoizedProps,d.state=l.memoizedState,d.componentWillUnmount()}catch(k){Kt(l,r,k)}Ir(n,r,l);break;case 21:Ir(n,r,l);break;case 22:l.mode&1?(wn=(d=wn)||l.memoizedState!==null,Ir(n,r,l),wn=d):Ir(n,r,l);break;default:Ir(n,r,l)}}function Im(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Zv),r.forEach(function(d){var m=ay.bind(null,n,d);l.has(d)||(l.add(d),d.then(m,m))})}}function Ei(n,r){var l=r.deletions;if(l!==null)for(var d=0;d<l.length;d++){var m=l[d];try{var v=n,T=r,k=T;e:for(;k!==null;){switch(k.tag){case 5:_n=k.stateNode,Mi=!1;break e;case 3:_n=k.stateNode.containerInfo,Mi=!0;break e;case 4:_n=k.stateNode.containerInfo,Mi=!0;break e}k=k.return}if(_n===null)throw Error(t(160));Dm(v,T,m),_n=null,Mi=!1;var z=m.alternate;z!==null&&(z.return=null),m.return=null}catch(oe){Kt(m,r,oe)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)Nm(r,n),r=r.sibling}function Nm(n,r){var l=n.alternate,d=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ei(r,n),Fi(n),d&4){try{ha(3,n,n.return),Rl(3,n)}catch(Ye){Kt(n,n.return,Ye)}try{ha(5,n,n.return)}catch(Ye){Kt(n,n.return,Ye)}}break;case 1:Ei(r,n),Fi(n),d&512&&l!==null&&$s(l,l.return);break;case 5:if(Ei(r,n),Fi(n),d&512&&l!==null&&$s(l,l.return),n.flags&32){var m=n.stateNode;try{dt(m,"")}catch(Ye){Kt(n,n.return,Ye)}}if(d&4&&(m=n.stateNode,m!=null)){var v=n.memoizedProps,T=l!==null?l.memoizedProps:v,k=n.type,z=n.updateQueue;if(n.updateQueue=null,z!==null)try{k==="input"&&v.type==="radio"&&v.name!=null&&rt(m,v),ct(k,T);var oe=ct(k,v);for(T=0;T<z.length;T+=2){var Te=z[T],Ae=z[T+1];Te==="style"?nt(m,Ae):Te==="dangerouslySetInnerHTML"?be(m,Ae):Te==="children"?dt(m,Ae):I(m,Te,Ae,oe)}switch(k){case"input":Je(m,v);break;case"textarea":pe(m,v);break;case"select":var Ee=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!v.multiple;var ze=v.value;ze!=null?N(m,!!v.multiple,ze,!1):Ee!==!!v.multiple&&(v.defaultValue!=null?N(m,!!v.multiple,v.defaultValue,!0):N(m,!!v.multiple,v.multiple?[]:"",!1))}m[ta]=v}catch(Ye){Kt(n,n.return,Ye)}}break;case 6:if(Ei(r,n),Fi(n),d&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,v=n.memoizedProps;try{m.nodeValue=v}catch(Ye){Kt(n,n.return,Ye)}}break;case 3:if(Ei(r,n),Fi(n),d&4&&l!==null&&l.memoizedState.isDehydrated)try{Wo(r.containerInfo)}catch(Ye){Kt(n,n.return,Ye)}break;case 4:Ei(r,n),Fi(n);break;case 13:Ei(r,n),Fi(n),m=n.child,m.flags&8192&&(v=m.memoizedState!==null,m.stateNode.isHidden=v,!v||m.alternate!==null&&m.alternate.memoizedState!==null||(id=Re())),d&4&&Im(n);break;case 22:if(Te=l!==null&&l.memoizedState!==null,n.mode&1?(wn=(oe=wn)||Te,Ei(r,n),wn=oe):Ei(r,n),Fi(n),d&8192){if(oe=n.memoizedState!==null,(n.stateNode.isHidden=oe)&&!Te&&(n.mode&1)!==0)for(Ge=n,Te=n.child;Te!==null;){for(Ae=Ge=Te;Ge!==null;){switch(Ee=Ge,ze=Ee.child,Ee.tag){case 0:case 11:case 14:case 15:ha(4,Ee,Ee.return);break;case 1:$s(Ee,Ee.return);var je=Ee.stateNode;if(typeof je.componentWillUnmount=="function"){d=Ee,l=Ee.return;try{r=d,je.props=r.memoizedProps,je.state=r.memoizedState,je.componentWillUnmount()}catch(Ye){Kt(d,l,Ye)}}break;case 5:$s(Ee,Ee.return);break;case 22:if(Ee.memoizedState!==null){Fm(Ae);continue}}ze!==null?(ze.return=Ee,Ge=ze):Fm(Ae)}Te=Te.sibling}e:for(Te=null,Ae=n;;){if(Ae.tag===5){if(Te===null){Te=Ae;try{m=Ae.stateNode,oe?(v=m.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(k=Ae.stateNode,z=Ae.memoizedProps.style,T=z!=null&&z.hasOwnProperty("display")?z.display:null,k.style.display=Qe("display",T))}catch(Ye){Kt(n,n.return,Ye)}}}else if(Ae.tag===6){if(Te===null)try{Ae.stateNode.nodeValue=oe?"":Ae.memoizedProps}catch(Ye){Kt(n,n.return,Ye)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;Te===Ae&&(Te=null),Ae=Ae.return}Te===Ae&&(Te=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:Ei(r,n),Fi(n),d&4&&Im(n);break;case 21:break;default:Ei(r,n),Fi(n)}}function Fi(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(Pm(l)){var d=l;break e}l=l.return}throw Error(t(160))}switch(d.tag){case 5:var m=d.stateNode;d.flags&32&&(dt(m,""),d.flags&=-33);var v=Lm(n);ed(n,v,m);break;case 3:case 4:var T=d.stateNode.containerInfo,k=Lm(n);Ju(n,k,T);break;default:throw Error(t(161))}}catch(z){Kt(n,n.return,z)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function Jv(n,r,l){Ge=n,Um(n)}function Um(n,r,l){for(var d=(n.mode&1)!==0;Ge!==null;){var m=Ge,v=m.child;if(m.tag===22&&d){var T=m.memoizedState!==null||bl;if(!T){var k=m.alternate,z=k!==null&&k.memoizedState!==null||wn;k=bl;var oe=wn;if(bl=T,(wn=z)&&!oe)for(Ge=m;Ge!==null;)T=Ge,z=T.child,T.tag===22&&T.memoizedState!==null?Om(m):z!==null?(z.return=T,Ge=z):Om(m);for(;v!==null;)Ge=v,Um(v),v=v.sibling;Ge=m,bl=k,wn=oe}km(n)}else(m.subtreeFlags&8772)!==0&&v!==null?(v.return=m,Ge=v):km(n)}}function km(n){for(;Ge!==null;){var r=Ge;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:wn||Rl(5,r);break;case 1:var d=r.stateNode;if(r.flags&4&&!wn)if(l===null)d.componentDidMount();else{var m=r.elementType===r.type?l.memoizedProps:Si(r.type,l.memoizedProps);d.componentDidUpdate(m,l.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var v=r.updateQueue;v!==null&&Fp(r,v,d);break;case 3:var T=r.updateQueue;if(T!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}Fp(r,T,l)}break;case 5:var k=r.stateNode;if(l===null&&r.flags&4){l=k;var z=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&l.focus();break;case"img":z.src&&(l.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var oe=r.alternate;if(oe!==null){var Te=oe.memoizedState;if(Te!==null){var Ae=Te.dehydrated;Ae!==null&&Wo(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}wn||r.flags&512&&Qu(r)}catch(Ee){Kt(r,r.return,Ee)}}if(r===n){Ge=null;break}if(l=r.sibling,l!==null){l.return=r.return,Ge=l;break}Ge=r.return}}function Fm(n){for(;Ge!==null;){var r=Ge;if(r===n){Ge=null;break}var l=r.sibling;if(l!==null){l.return=r.return,Ge=l;break}Ge=r.return}}function Om(n){for(;Ge!==null;){var r=Ge;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{Rl(4,r)}catch(z){Kt(r,l,z)}break;case 1:var d=r.stateNode;if(typeof d.componentDidMount=="function"){var m=r.return;try{d.componentDidMount()}catch(z){Kt(r,m,z)}}var v=r.return;try{Qu(r)}catch(z){Kt(r,v,z)}break;case 5:var T=r.return;try{Qu(r)}catch(z){Kt(r,T,z)}}}catch(z){Kt(r,r.return,z)}if(r===n){Ge=null;break}var k=r.sibling;if(k!==null){k.return=r.return,Ge=k;break}Ge=r.return}}var ey=Math.ceil,Cl=b.ReactCurrentDispatcher,td=b.ReactCurrentOwner,ci=b.ReactCurrentBatchConfig,At=0,fn=null,Qt=null,vn=0,Qn=0,Zs=Rr(0),sn=0,fa=null,us=0,Pl=0,nd=0,pa=null,jn=null,id=0,Qs=1/0,tr=null,Ll=!1,rd=null,Nr=null,Dl=!1,Ur=null,Il=0,ma=0,sd=null,Nl=-1,Ul=0;function Dn(){return(At&6)!==0?Re():Nl!==-1?Nl:Nl=Re()}function kr(n){return(n.mode&1)===0?1:(At&2)!==0&&vn!==0?vn&-vn:Fv.transition!==null?(Ul===0&&(Ul=Pn()),Ul):(n=Nt,n!==0||(n=window.event,n=n===void 0?16:zf(n.type)),n)}function Ti(n,r,l,d){if(50<ma)throw ma=0,sd=null,Error(t(185));Hn(n,l,d),((At&2)===0||n!==fn)&&(n===fn&&((At&2)===0&&(Pl|=l),sn===4&&Fr(n,vn)),Xn(n,d),l===1&&At===0&&(r.mode&1)===0&&(Qs=Re()+500,cl&&Pr()))}function Xn(n,r){var l=n.callbackNode;ii(n,r);var d=Ii(n,n===fn?vn:0);if(d===0)l!==null&&le(l),n.callbackNode=null,n.callbackPriority=0;else if(r=d&-d,n.callbackPriority!==r){if(l!=null&&le(l),r===1)n.tag===0?kv(zm.bind(null,n)):wp(zm.bind(null,n)),Dv(function(){(At&6)===0&&Pr()}),l=null;else{switch(Df(d)){case 1:l=Xe;break;case 4:l=st;break;case 16:l=at;break;case 536870912:l=Et;break;default:l=at}l=qm(l,Bm.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function Bm(n,r){if(Nl=-1,Ul=0,(At&6)!==0)throw Error(t(327));var l=n.callbackNode;if(Js()&&n.callbackNode!==l)return null;var d=Ii(n,n===fn?vn:0);if(d===0)return null;if((d&30)!==0||(d&n.expiredLanes)!==0||r)r=kl(n,d);else{r=d;var m=At;At|=2;var v=Vm();(fn!==n||vn!==r)&&(tr=null,Qs=Re()+500,hs(n,r));do try{iy();break}catch(k){Hm(n,k)}while(!0);Eu(),Cl.current=v,At=m,Qt!==null?r=0:(fn=null,vn=0,r=sn)}if(r!==0){if(r===2&&(m=Yi(n),m!==0&&(d=m,r=od(n,m))),r===1)throw l=fa,hs(n,0),Fr(n,d),Xn(n,Re()),l;if(r===6)Fr(n,d);else{if(m=n.current.alternate,(d&30)===0&&!ty(m)&&(r=kl(n,d),r===2&&(v=Yi(n),v!==0&&(d=v,r=od(n,v))),r===1))throw l=fa,hs(n,0),Fr(n,d),Xn(n,Re()),l;switch(n.finishedWork=m,n.finishedLanes=d,r){case 0:case 1:throw Error(t(345));case 2:fs(n,jn,tr);break;case 3:if(Fr(n,d),(d&130023424)===d&&(r=id+500-Re(),10<r)){if(Ii(n,0)!==0)break;if(m=n.suspendedLanes,(m&d)!==d){Dn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=hu(fs.bind(null,n,jn,tr),r);break}fs(n,jn,tr);break;case 4:if(Fr(n,d),(d&4194240)===d)break;for(r=n.eventTimes,m=-1;0<d;){var T=31-ht(d);v=1<<T,T=r[T],T>m&&(m=T),d&=~v}if(d=m,d=Re()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*ey(d/1960))-d,10<d){n.timeoutHandle=hu(fs.bind(null,n,jn,tr),d);break}fs(n,jn,tr);break;case 5:fs(n,jn,tr);break;default:throw Error(t(329))}}}return Xn(n,Re()),n.callbackNode===l?Bm.bind(null,n):null}function od(n,r){var l=pa;return n.current.memoizedState.isDehydrated&&(hs(n,r).flags|=256),n=kl(n,r),n!==2&&(r=jn,jn=l,r!==null&&ad(r)),n}function ad(n){jn===null?jn=n:jn.push.apply(jn,n)}function ty(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var d=0;d<l.length;d++){var m=l[d],v=m.getSnapshot;m=m.value;try{if(!yi(v(),m))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Fr(n,r){for(r&=~nd,r&=~Pl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-ht(r),d=1<<l;n[l]=-1,r&=~d}}function zm(n){if((At&6)!==0)throw Error(t(327));Js();var r=Ii(n,0);if((r&1)===0)return Xn(n,Re()),null;var l=kl(n,r);if(n.tag!==0&&l===2){var d=Yi(n);d!==0&&(r=d,l=od(n,d))}if(l===1)throw l=fa,hs(n,0),Fr(n,r),Xn(n,Re()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,fs(n,jn,tr),Xn(n,Re()),null}function ld(n,r){var l=At;At|=1;try{return n(r)}finally{At=l,At===0&&(Qs=Re()+500,cl&&Pr())}}function ds(n){Ur!==null&&Ur.tag===0&&(At&6)===0&&Js();var r=At;At|=1;var l=ci.transition,d=Nt;try{if(ci.transition=null,Nt=1,n)return n()}finally{Nt=d,ci.transition=l,At=r,(At&6)===0&&Pr()}}function cd(){Qn=Zs.current,Wt(Zs)}function hs(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,Lv(l)),Qt!==null)for(l=Qt.return;l!==null;){var d=l;switch(vu(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&al();break;case 3:qs(),Wt(Vn),Wt(Mn),Lu();break;case 5:Cu(d);break;case 4:qs();break;case 13:Wt(Yt);break;case 19:Wt(Yt);break;case 10:Tu(d.type._context);break;case 22:case 23:cd()}l=l.return}if(fn=n,Qt=n=Or(n.current,null),vn=Qn=r,sn=0,fa=null,nd=Pl=us=0,jn=pa=null,as!==null){for(r=0;r<as.length;r++)if(l=as[r],d=l.interleaved,d!==null){l.interleaved=null;var m=d.next,v=l.pending;if(v!==null){var T=v.next;v.next=m,d.next=T}l.pending=d}as=null}return n}function Hm(n,r){do{var l=Qt;try{if(Eu(),yl.current=El,xl){for(var d=qt.memoizedState;d!==null;){var m=d.queue;m!==null&&(m.pending=null),d=d.next}xl=!1}if(cs=0,hn=rn=qt=null,aa=!1,la=0,td.current=null,l===null||l.return===null){sn=1,fa=r,Qt=null;break}e:{var v=n,T=l.return,k=l,z=r;if(r=vn,k.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var oe=z,Te=k,Ae=Te.tag;if((Te.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var Ee=Te.alternate;Ee?(Te.updateQueue=Ee.updateQueue,Te.memoizedState=Ee.memoizedState,Te.lanes=Ee.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var ze=hm(T);if(ze!==null){ze.flags&=-257,fm(ze,T,k,v,r),ze.mode&1&&dm(v,oe,r),r=ze,z=oe;var je=r.updateQueue;if(je===null){var Ye=new Set;Ye.add(z),r.updateQueue=Ye}else je.add(z);break e}else{if((r&1)===0){dm(v,oe,r),ud();break e}z=Error(t(426))}}else if(Xt&&k.mode&1){var $t=hm(T);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),fm($t,T,k,v,r),Su(Ks(z,k));break e}}v=z=Ks(z,k),sn!==4&&(sn=2),pa===null?pa=[v]:pa.push(v),v=T;do{switch(v.tag){case 3:v.flags|=65536,r&=-r,v.lanes|=r;var ee=cm(v,z,r);kp(v,ee);break e;case 1:k=z;var W=v.type,ne=v.stateNode;if((v.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||ne!==null&&typeof ne.componentDidCatch=="function"&&(Nr===null||!Nr.has(ne)))){v.flags|=65536,r&=-r,v.lanes|=r;var Pe=um(v,k,r);kp(v,Pe);break e}}v=v.return}while(v!==null)}Wm(l)}catch($e){r=$e,Qt===l&&l!==null&&(Qt=l=l.return);continue}break}while(!0)}function Vm(){var n=Cl.current;return Cl.current=El,n===null?El:n}function ud(){(sn===0||sn===3||sn===2)&&(sn=4),fn===null||(us&268435455)===0&&(Pl&268435455)===0||Fr(fn,vn)}function kl(n,r){var l=At;At|=2;var d=Vm();(fn!==n||vn!==r)&&(tr=null,hs(n,r));do try{ny();break}catch(m){Hm(n,m)}while(!0);if(Eu(),At=l,Cl.current=d,Qt!==null)throw Error(t(261));return fn=null,vn=0,sn}function ny(){for(;Qt!==null;)Gm(Qt)}function iy(){for(;Qt!==null&&!Z();)Gm(Qt)}function Gm(n){var r=Ym(n.alternate,n,Qn);n.memoizedProps=n.pendingProps,r===null?Wm(n):Qt=r,td.current=null}function Wm(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=Kv(l,r,Qn),l!==null){Qt=l;return}}else{if(l=$v(l,r),l!==null){l.flags&=32767,Qt=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{sn=6,Qt=null;return}}if(r=r.sibling,r!==null){Qt=r;return}Qt=r=n}while(r!==null);sn===0&&(sn=5)}function fs(n,r,l){var d=Nt,m=ci.transition;try{ci.transition=null,Nt=1,ry(n,r,l,d)}finally{ci.transition=m,Nt=d}return null}function ry(n,r,l,d){do Js();while(Ur!==null);if((At&6)!==0)throw Error(t(327));l=n.finishedWork;var m=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=l.lanes|l.childLanes;if(Wa(n,v),n===fn&&(Qt=fn=null,vn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Dl||(Dl=!0,qm(at,function(){return Js(),null})),v=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||v){v=ci.transition,ci.transition=null;var T=Nt;Nt=1;var k=At;At|=4,td.current=null,Qv(n,l),Nm(l,n),Tv(uu),Ya=!!cu,uu=cu=null,n.current=l,Jv(l),Le(),At=k,Nt=T,ci.transition=v}else n.current=l;if(Dl&&(Dl=!1,Ur=n,Il=m),v=n.pendingLanes,v===0&&(Nr=null),xn(l.stateNode),Xn(n,Re()),r!==null)for(d=n.onRecoverableError,l=0;l<r.length;l++)m=r[l],d(m.value,{componentStack:m.stack,digest:m.digest});if(Ll)throw Ll=!1,n=rd,rd=null,n;return(Il&1)!==0&&n.tag!==0&&Js(),v=n.pendingLanes,(v&1)!==0?n===sd?ma++:(ma=0,sd=n):ma=0,Pr(),null}function Js(){if(Ur!==null){var n=Df(Il),r=ci.transition,l=Nt;try{if(ci.transition=null,Nt=16>n?16:n,Ur===null)var d=!1;else{if(n=Ur,Ur=null,Il=0,(At&6)!==0)throw Error(t(331));var m=At;for(At|=4,Ge=n.current;Ge!==null;){var v=Ge,T=v.child;if((Ge.flags&16)!==0){var k=v.deletions;if(k!==null){for(var z=0;z<k.length;z++){var oe=k[z];for(Ge=oe;Ge!==null;){var Te=Ge;switch(Te.tag){case 0:case 11:case 15:ha(8,Te,v)}var Ae=Te.child;if(Ae!==null)Ae.return=Te,Ge=Ae;else for(;Ge!==null;){Te=Ge;var Ee=Te.sibling,ze=Te.return;if(Cm(Te),Te===oe){Ge=null;break}if(Ee!==null){Ee.return=ze,Ge=Ee;break}Ge=ze}}}var je=v.alternate;if(je!==null){var Ye=je.child;if(Ye!==null){je.child=null;do{var $t=Ye.sibling;Ye.sibling=null,Ye=$t}while(Ye!==null)}}Ge=v}}if((v.subtreeFlags&2064)!==0&&T!==null)T.return=v,Ge=T;else e:for(;Ge!==null;){if(v=Ge,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:ha(9,v,v.return)}var ee=v.sibling;if(ee!==null){ee.return=v.return,Ge=ee;break e}Ge=v.return}}var W=n.current;for(Ge=W;Ge!==null;){T=Ge;var ne=T.child;if((T.subtreeFlags&2064)!==0&&ne!==null)ne.return=T,Ge=ne;else e:for(T=W;Ge!==null;){if(k=Ge,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Rl(9,k)}}catch($e){Kt(k,k.return,$e)}if(k===T){Ge=null;break e}var Pe=k.sibling;if(Pe!==null){Pe.return=k.return,Ge=Pe;break e}Ge=k.return}}if(At=m,Pr(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(Pt,n)}catch{}d=!0}return d}finally{Nt=l,ci.transition=r}}return!1}function jm(n,r,l){r=Ks(l,r),r=cm(n,r,1),n=Dr(n,r,1),r=Dn(),n!==null&&(Hn(n,1,r),Xn(n,r))}function Kt(n,r,l){if(n.tag===3)jm(n,n,l);else for(;r!==null;){if(r.tag===3){jm(r,n,l);break}else if(r.tag===1){var d=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Nr===null||!Nr.has(d))){n=Ks(l,n),n=um(r,n,1),r=Dr(r,n,1),n=Dn(),r!==null&&(Hn(r,1,n),Xn(r,n));break}}r=r.return}}function sy(n,r,l){var d=n.pingCache;d!==null&&d.delete(r),r=Dn(),n.pingedLanes|=n.suspendedLanes&l,fn===n&&(vn&l)===l&&(sn===4||sn===3&&(vn&130023424)===vn&&500>Re()-id?hs(n,0):nd|=l),Xn(n,r)}function Xm(n,r){r===0&&((n.mode&1)===0?r=1:(r=vi,vi<<=1,(vi&130023424)===0&&(vi=4194304)));var l=Dn();n=Qi(n,r),n!==null&&(Hn(n,r,l),Xn(n,l))}function oy(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),Xm(n,l)}function ay(n,r){var l=0;switch(n.tag){case 13:var d=n.stateNode,m=n.memoizedState;m!==null&&(l=m.retryLane);break;case 19:d=n.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(r),Xm(n,l)}var Ym;Ym=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||Vn.current)Wn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return Wn=!1,qv(n,r,l);Wn=(n.flags&131072)!==0}else Wn=!1,Xt&&(r.flags&1048576)!==0&&Ap(r,dl,r.index);switch(r.lanes=0,r.tag){case 2:var d=r.type;Al(n,r),n=r.pendingProps;var m=Hs(r,Mn.current);Ys(r,l),m=Nu(null,r,d,n,m,l);var v=Uu();return r.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Gn(d)?(v=!0,ll(r)):v=!1,r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,bu(r),m.updater=Tl,r.stateNode=m,m._reactInternals=r,Hu(r,d,n,l),r=ju(null,r,d,!0,v,l)):(r.tag=0,Xt&&v&&_u(r),Ln(null,r,m,l),r=r.child),r;case 16:d=r.elementType;e:{switch(Al(n,r),n=r.pendingProps,m=d._init,d=m(d._payload),r.type=d,m=r.tag=cy(d),n=Si(d,n),m){case 0:r=Wu(null,r,d,n,l);break e;case 1:r=ym(null,r,d,n,l);break e;case 11:r=pm(null,r,d,n,l);break e;case 14:r=mm(null,r,d,Si(d.type,n),l);break e}throw Error(t(306,d,""))}return r;case 0:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:Si(d,m),Wu(n,r,d,m,l);case 1:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:Si(d,m),ym(n,r,d,m,l);case 3:e:{if(xm(r),n===null)throw Error(t(387));d=r.pendingProps,v=r.memoizedState,m=v.element,Up(n,r),_l(r,d,null,l);var T=r.memoizedState;if(d=T.element,v.isDehydrated)if(v={element:d,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},r.updateQueue.baseState=v,r.memoizedState=v,r.flags&256){m=Ks(Error(t(423)),r),r=Sm(n,r,d,l,m);break e}else if(d!==m){m=Ks(Error(t(424)),r),r=Sm(n,r,d,l,m);break e}else for(Zn=br(r.stateNode.containerInfo.firstChild),$n=r,Xt=!0,xi=null,l=Ip(r,null,d,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ws(),d===m){r=er(n,r,l);break e}Ln(n,r,d,l)}r=r.child}return r;case 5:return Op(r),n===null&&xu(r),d=r.type,m=r.pendingProps,v=n!==null?n.memoizedProps:null,T=m.children,du(d,m)?T=null:v!==null&&du(d,v)&&(r.flags|=32),vm(n,r),Ln(n,r,T,l),r.child;case 6:return n===null&&xu(r),null;case 13:return Mm(n,r,l);case 4:return Ru(r,r.stateNode.containerInfo),d=r.pendingProps,n===null?r.child=js(r,null,d,l):Ln(n,r,d,l),r.child;case 11:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:Si(d,m),pm(n,r,d,m,l);case 7:return Ln(n,r,r.pendingProps,l),r.child;case 8:return Ln(n,r,r.pendingProps.children,l),r.child;case 12:return Ln(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(d=r.type._context,m=r.pendingProps,v=r.memoizedProps,T=m.value,Ht(pl,d._currentValue),d._currentValue=T,v!==null)if(yi(v.value,T)){if(v.children===m.children&&!Vn.current){r=er(n,r,l);break e}}else for(v=r.child,v!==null&&(v.return=r);v!==null;){var k=v.dependencies;if(k!==null){T=v.child;for(var z=k.firstContext;z!==null;){if(z.context===d){if(v.tag===1){z=Ji(-1,l&-l),z.tag=2;var oe=v.updateQueue;if(oe!==null){oe=oe.shared;var Te=oe.pending;Te===null?z.next=z:(z.next=Te.next,Te.next=z),oe.pending=z}}v.lanes|=l,z=v.alternate,z!==null&&(z.lanes|=l),wu(v.return,l,r),k.lanes|=l;break}z=z.next}}else if(v.tag===10)T=v.type===r.type?null:v.child;else if(v.tag===18){if(T=v.return,T===null)throw Error(t(341));T.lanes|=l,k=T.alternate,k!==null&&(k.lanes|=l),wu(T,l,r),T=v.sibling}else T=v.child;if(T!==null)T.return=v;else for(T=v;T!==null;){if(T===r){T=null;break}if(v=T.sibling,v!==null){v.return=T.return,T=v;break}T=T.return}v=T}Ln(n,r,m.children,l),r=r.child}return r;case 9:return m=r.type,d=r.pendingProps.children,Ys(r,l),m=ai(m),d=d(m),r.flags|=1,Ln(n,r,d,l),r.child;case 14:return d=r.type,m=Si(d,r.pendingProps),m=Si(d.type,m),mm(n,r,d,m,l);case 15:return gm(n,r,r.type,r.pendingProps,l);case 17:return d=r.type,m=r.pendingProps,m=r.elementType===d?m:Si(d,m),Al(n,r),r.tag=1,Gn(d)?(n=!0,ll(r)):n=!1,Ys(r,l),am(r,d,m),Hu(r,d,m,l),ju(null,r,d,!0,n,l);case 19:return Tm(n,r,l);case 22:return _m(n,r,l)}throw Error(t(156,r.tag))};function qm(n,r){return ae(n,r)}function ly(n,r,l,d){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(n,r,l,d){return new ly(n,r,l,d)}function dd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function cy(n){if(typeof n=="function")return dd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===de)return 14}return 2}function Or(n,r){var l=n.alternate;return l===null?(l=ui(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Fl(n,r,l,d,m,v){var T=2;if(d=n,typeof n=="function")dd(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case D:return ps(l.children,m,v,r);case O:T=8,m|=8;break;case R:return n=ui(12,l,r,m|2),n.elementType=R,n.lanes=v,n;case j:return n=ui(13,l,r,m),n.elementType=j,n.lanes=v,n;case fe:return n=ui(19,l,r,m),n.elementType=fe,n.lanes=v,n;case _e:return Ol(l,m,v,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:T=10;break e;case F:T=9;break e;case te:T=11;break e;case de:T=14;break e;case ue:T=16,d=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=ui(T,l,r,m),r.elementType=n,r.type=d,r.lanes=v,r}function ps(n,r,l,d){return n=ui(7,n,d,r),n.lanes=l,n}function Ol(n,r,l,d){return n=ui(22,n,d,r),n.elementType=_e,n.lanes=l,n.stateNode={isHidden:!1},n}function hd(n,r,l){return n=ui(6,n,null,r),n.lanes=l,n}function fd(n,r,l){return r=ui(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function uy(n,r,l,d,m){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ri(0),this.expirationTimes=ri(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ri(0),this.identifierPrefix=d,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function pd(n,r,l,d,m,v,T,k,z){return n=new uy(n,r,l,k,z),r===1?(r=1,v===!0&&(r|=8)):r=0,v=ui(3,null,null,r),n.current=v,v.stateNode=n,v.memoizedState={element:d,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},bu(v),n}function dy(n,r,l){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:P,key:d==null?null:""+d,children:n,containerInfo:r,implementation:l}}function Km(n){if(!n)return Cr;n=n._reactInternals;e:{if(Di(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Gn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(Gn(l))return Ep(n,l,r)}return r}function $m(n,r,l,d,m,v,T,k,z){return n=pd(l,d,!0,n,m,v,T,k,z),n.context=Km(null),l=n.current,d=Dn(),m=kr(l),v=Ji(d,m),v.callback=r??null,Dr(l,v,m),n.current.lanes=m,Hn(n,m,d),Xn(n,d),n}function Bl(n,r,l,d){var m=r.current,v=Dn(),T=kr(m);return l=Km(l),r.context===null?r.context=l:r.pendingContext=l,r=Ji(v,T),r.payload={element:n},d=d===void 0?null:d,d!==null&&(r.callback=d),n=Dr(m,r,T),n!==null&&(Ti(n,m,T,v),gl(n,m,T)),T}function zl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Zm(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function md(n,r){Zm(n,r),(n=n.alternate)&&Zm(n,r)}function hy(){return null}var Qm=typeof reportError=="function"?reportError:function(n){console.error(n)};function gd(n){this._internalRoot=n}Hl.prototype.render=gd.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Bl(n,r,null,null)},Hl.prototype.unmount=gd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;ds(function(){Bl(null,n,null,null)}),r[qi]=null}};function Hl(n){this._internalRoot=n}Hl.prototype.unstable_scheduleHydration=function(n){if(n){var r=Uf();n={blockedOn:null,target:n,priority:r};for(var l=0;l<Tr.length&&r!==0&&r<Tr[l].priority;l++);Tr.splice(l,0,n),l===0&&Of(n)}};function _d(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Vl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Jm(){}function fy(n,r,l,d,m){if(m){if(typeof d=="function"){var v=d;d=function(){var oe=zl(T);v.call(oe)}}var T=$m(r,d,n,0,null,!1,!1,"",Jm);return n._reactRootContainer=T,n[qi]=T.current,Jo(n.nodeType===8?n.parentNode:n),ds(),T}for(;m=n.lastChild;)n.removeChild(m);if(typeof d=="function"){var k=d;d=function(){var oe=zl(z);k.call(oe)}}var z=pd(n,0,!1,null,null,!1,!1,"",Jm);return n._reactRootContainer=z,n[qi]=z.current,Jo(n.nodeType===8?n.parentNode:n),ds(function(){Bl(r,z,l,d)}),z}function Gl(n,r,l,d,m){var v=l._reactRootContainer;if(v){var T=v;if(typeof m=="function"){var k=m;m=function(){var z=zl(T);k.call(z)}}Bl(r,T,n,m)}else T=fy(l,r,n,m,d);return zl(T)}If=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=nn(r.pendingLanes);l!==0&&(Hc(r,l|1),Xn(r,Re()),(At&6)===0&&(Qs=Re()+500,Pr()))}break;case 13:ds(function(){var d=Qi(n,1);if(d!==null){var m=Dn();Ti(d,n,1,m)}}),md(n,1)}},Vc=function(n){if(n.tag===13){var r=Qi(n,134217728);if(r!==null){var l=Dn();Ti(r,n,134217728,l)}md(n,134217728)}},Nf=function(n){if(n.tag===13){var r=kr(n),l=Qi(n,r);if(l!==null){var d=Dn();Ti(l,n,r,d)}md(n,r)}},Uf=function(){return Nt},kf=function(n,r){var l=Nt;try{return Nt=n,r()}finally{Nt=l}},Ie=function(n,r,l){switch(r){case"input":if(Je(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var d=l[r];if(d!==n&&d.form===n.form){var m=ol(d);if(!m)throw Error(t(90));Be(d),Je(d,m)}}}break;case"textarea":pe(n,l);break;case"select":r=l.value,r!=null&&N(n,!!l.multiple,r,!1)}},Vt=ld,tn=ds;var py={usingClientEntryPoint:!1,Events:[na,Bs,ol,ke,ut,ld]},ga={findFiberByHostInstance:is,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},my={bundleType:ga.bundleType,version:ga.version,rendererPackageName:ga.rendererPackageName,rendererConfig:ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=C(n),n===null?null:n.stateNode},findFiberByHostInstance:ga.findFiberByHostInstance||hy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wl.isDisabled&&Wl.supportsFiber)try{Pt=Wl.inject(my),Mt=Wl}catch{}}return Yn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=py,Yn.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_d(r))throw Error(t(200));return dy(n,r,null,l)},Yn.createRoot=function(n,r){if(!_d(n))throw Error(t(299));var l=!1,d="",m=Qm;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(d=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),r=pd(n,1,!1,null,null,l,!1,d,m),n[qi]=r.current,Jo(n.nodeType===8?n.parentNode:n),new gd(r)},Yn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=C(r),n=n===null?null:n.stateNode,n},Yn.flushSync=function(n){return ds(n)},Yn.hydrate=function(n,r,l){if(!Vl(r))throw Error(t(200));return Gl(null,n,r,!0,l)},Yn.hydrateRoot=function(n,r,l){if(!_d(n))throw Error(t(405));var d=l!=null&&l.hydratedSources||null,m=!1,v="",T=Qm;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(v=l.identifierPrefix),l.onRecoverableError!==void 0&&(T=l.onRecoverableError)),r=$m(r,null,n,1,l??null,m,!1,v,T),n[qi]=r.current,Jo(n),d)for(n=0;n<d.length;n++)l=d[n],m=l._getVersion,m=m(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,m]:r.mutableSourceEagerHydrationData.push(l,m);return new Hl(r)},Yn.render=function(n,r,l){if(!Vl(r))throw Error(t(200));return Gl(null,n,r,!1,l)},Yn.unmountComponentAtNode=function(n){if(!Vl(n))throw Error(t(40));return n._reactRootContainer?(ds(function(){Gl(null,null,n,!1,function(){n._reactRootContainer=null,n[qi]=null})}),!0):!1},Yn.unstable_batchedUpdates=ld,Yn.unstable_renderSubtreeIntoContainer=function(n,r,l,d){if(!Vl(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Gl(n,r,l,!1,d)},Yn.version="18.3.1-next-f1338f8080-20240426",Yn}var ag;function Ty(){if(ag)return xd.exports;ag=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xd.exports=Ey(),xd.exports}var lg;function wy(){if(lg)return jl;lg=1;var o=Ty();return jl.createRoot=o.createRoot,jl.hydrateRoot=o.hydrateRoot,jl}var Ay=wy();const by=of(Ay);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ry=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),X_=(...o)=>o.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Cy={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Py=mt.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:s="",children:a,iconNode:c,...u},h)=>mt.createElement("svg",{ref:h,...Cy,width:e,height:e,stroke:o,strokeWidth:i?Number(t)*24/Number(e):t,className:X_("lucide",s),...u},[...c.map(([f,p])=>mt.createElement(f,p)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zt=(o,e)=>{const t=mt.forwardRef(({className:i,...s},a)=>mt.createElement(Py,{ref:a,iconNode:e,className:X_(`lucide-${Ry(o)}`,i),...s}));return t.displayName=`${o}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ly=Zt("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dy=Zt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iy=Zt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=Zt("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uy=Zt("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ky=Zt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fy=Zt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oy=Zt("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const By=Zt("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zy=Zt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hy=Zt("Footprints",[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z",key:"1dudjm"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z",key:"l2t8xc"}],["path",{d:"M16 17h4",key:"1dejxt"}],["path",{d:"M4 13h4",key:"1bwh8b"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vy=Zt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gy=Zt("Images",[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wy=Zt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jy=Zt("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=Zt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=Zt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cg=Zt("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qy=Zt("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ky=Zt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=Zt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lf="170",yo={ROTATE:0,DOLLY:1,PAN:2},_o={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$y=0,dg=1,Zy=2,Y_=1,q_=2,lr=3,mr=0,Rn=1,pi=2,$r=0,xo=1,hg=2,fg=3,pg=4,Qy=5,Ts=100,Jy=101,ex=102,tx=103,nx=104,ix=200,rx=201,sx=202,ox=203,uh=204,dh=205,ax=206,lx=207,cx=208,ux=209,dx=210,hx=211,fx=212,px=213,mx=214,hh=0,fh=1,ph=2,To=3,mh=4,gh=5,_h=6,vh=7,K_=0,gx=1,_x=2,Zr=0,vx=1,yx=2,xx=3,$_=4,Sx=5,Mx=6,Ex=7,mg="attached",Tx="detached",Z_=300,wo=301,Ao=302,yh=303,xh=304,Ic=306,Jr=1e3,qr=1001,Rc=1002,kn=1003,Q_=1004,ba=1005,ti=1006,Sc=1007,dr=1008,gr=1009,J_=1010,e0=1011,Ia=1012,cf=1013,As=1014,Pi=1015,Fa=1016,uf=1017,df=1018,bo=1020,t0=35902,n0=1021,i0=1022,mi=1023,r0=1024,s0=1025,So=1026,Ro=1027,hf=1028,ff=1029,o0=1030,pf=1031,mf=1033,Mc=33776,Ec=33777,Tc=33778,wc=33779,Sh=35840,Mh=35841,Eh=35842,Th=35843,wh=36196,Ah=37492,bh=37496,Rh=37808,Ch=37809,Ph=37810,Lh=37811,Dh=37812,Ih=37813,Nh=37814,Uh=37815,kh=37816,Fh=37817,Oh=37818,Bh=37819,zh=37820,Hh=37821,Ac=36492,Vh=36494,Gh=36495,a0=36283,Wh=36284,jh=36285,Xh=36286,Na=2300,Ua=2301,Ed=2302,gg=2400,_g=2401,vg=2402,wx=2500,Ax=0,l0=1,Yh=2,bx=3200,Rx=3201,c0=0,Cx=1,ur="",an="srgb",On="srgb-linear",Nc="linear",Ot="srgb",eo=7680,yg=519,Px=512,Lx=513,Dx=514,u0=515,Ix=516,Nx=517,Ux=518,kx=519,qh=35044,xg="300 es",hr=2e3,Cc=2001;class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,c=s.length;a<c;a++)s[a].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sg=1234567;const Pa=Math.PI/180,Co=180/Math.PI;function Li(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[o&255]+An[o>>8&255]+An[o>>16&255]+An[o>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function yn(o,e,t){return Math.max(e,Math.min(t,o))}function gf(o,e){return(o%e+e)%e}function Fx(o,e,t,i,s){return i+(o-e)*(s-i)/(t-e)}function Ox(o,e,t){return o!==e?(t-o)/(e-o):0}function La(o,e,t){return(1-t)*o+t*e}function Bx(o,e,t,i){return La(o,e,1-Math.exp(-t*i))}function zx(o,e=1){return e-Math.abs(gf(o,e*2)-e)}function Hx(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Vx(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Gx(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Wx(o,e){return o+Math.random()*(e-o)}function jx(o){return o*(.5-Math.random())}function Xx(o){o!==void 0&&(Sg=o);let e=Sg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yx(o){return o*Pa}function qx(o){return o*Co}function Kx(o){return(o&o-1)===0&&o!==0}function $x(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Zx(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Qx(o,e,t,i,s){const a=Math.cos,c=Math.sin,u=a(t/2),h=c(t/2),f=a((e+i)/2),p=c((e+i)/2),g=a((e-i)/2),_=c((e-i)/2),x=a((i-e)/2),M=c((i-e)/2);switch(s){case"XYX":o.set(u*p,h*g,h*_,u*f);break;case"YZY":o.set(h*_,u*p,h*g,u*f);break;case"ZXZ":o.set(h*g,h*_,u*p,u*f);break;case"XZX":o.set(u*p,h*M,h*x,u*f);break;case"YXY":o.set(h*x,u*p,h*M,u*f);break;case"ZYZ":o.set(h*M,h*x,u*p,u*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ri(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ut(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const fi={DEG2RAD:Pa,RAD2DEG:Co,generateUUID:Li,clamp:yn,euclideanModulo:gf,mapLinear:Fx,inverseLerp:Ox,lerp:La,damp:Bx,pingpong:zx,smoothstep:Hx,smootherstep:Vx,randInt:Gx,randFloat:Wx,randFloatSpread:jx,seededRandom:Xx,degToRad:Yx,radToDeg:qx,isPowerOfTwo:Kx,ceilPowerOfTwo:$x,floorPowerOfTwo:Zx,setQuaternionFromProperEuler:Qx,normalize:Ut,denormalize:Ri};class it{constructor(e=0,t=0){it.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*i-c*s+e.x,this.y=a*s+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,i,s,a,c,u,h,f){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,c,u,h,f)}set(e,t,i,s,a,c,u,h,f){const p=this.elements;return p[0]=e,p[1]=s,p[2]=u,p[3]=t,p[4]=a,p[5]=h,p[6]=i,p[7]=c,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,c=i[0],u=i[3],h=i[6],f=i[1],p=i[4],g=i[7],_=i[2],x=i[5],M=i[8],E=s[0],S=s[3],y=s[6],U=s[1],I=s[4],b=s[7],Y=s[2],P=s[5],D=s[8];return a[0]=c*E+u*U+h*Y,a[3]=c*S+u*I+h*P,a[6]=c*y+u*b+h*D,a[1]=f*E+p*U+g*Y,a[4]=f*S+p*I+g*P,a[7]=f*y+p*b+g*D,a[2]=_*E+x*U+M*Y,a[5]=_*S+x*I+M*P,a[8]=_*y+x*b+M*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],h=e[6],f=e[7],p=e[8];return t*c*p-t*u*f-i*a*p+i*u*h+s*a*f-s*c*h}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],h=e[6],f=e[7],p=e[8],g=p*c-u*f,_=u*h-p*a,x=f*a-c*h,M=t*g+i*_+s*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=g*E,e[1]=(s*f-p*i)*E,e[2]=(u*i-s*c)*E,e[3]=_*E,e[4]=(p*t-s*h)*E,e[5]=(s*a-u*t)*E,e[6]=x*E,e[7]=(i*h-f*t)*E,e[8]=(c*t-i*a)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,c,u){const h=Math.cos(a),f=Math.sin(a);return this.set(i*h,i*f,-i*(h*c+f*u)+c+e,-s*f,s*h,-s*(-f*c+h*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Td.makeScale(e,t)),this}rotate(e){return this.premultiply(Td.makeRotation(-e)),this}translate(e,t){return this.premultiply(Td.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Td=new gt;function d0(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function ka(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Jx(){const o=ka("canvas");return o.style.display="block",o}const Mg={};function Ra(o){o in Mg||(Mg[o]=!0,console.warn(o))}function eS(o,e,t){return new Promise(function(i,s){function a(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function tS(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function nS(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Tt={enabled:!0,workingColorSpace:On,spaces:{},convert:function(o,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ot&&(o.r=pr(o.r),o.g=pr(o.g),o.b=pr(o.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ot&&(o.r=Mo(o.r),o.g=Mo(o.g),o.b=Mo(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ur?Nc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,t){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function pr(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Eg=[.64,.33,.3,.6,.15,.06],Tg=[.2126,.7152,.0722],wg=[.3127,.329],Ag=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bg=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt.define({[On]:{primaries:Eg,whitePoint:wg,transfer:Nc,toXYZ:Ag,fromXYZ:bg,luminanceCoefficients:Tg,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Eg,whitePoint:wg,transfer:Ot,toXYZ:Ag,fromXYZ:bg,luminanceCoefficients:Tg,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});let to;class iS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{to===void 0&&(to=ka("canvas")),to.width=e.width,to.height=e.height;const i=to.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=to}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ka("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let c=0;c<a.length;c++)a[c]=pr(a[c]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pr(t[i]/255)*255):t[i]=pr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rS=0;class h0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rS++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let c=0,u=s.length;c<u;c++)s[c].isDataTexture?a.push(wd(s[c].image)):a.push(wd(s[c]))}else a=wd(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function wd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?iS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sS=0;class ln extends Rs{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,i=qr,s=qr,a=ti,c=dr,u=mi,h=gr,f=ln.DEFAULT_ANISOTROPY,p=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sS++}),this.uuid=Li(),this.name="",this.source=new h0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=c,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Z_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jr:e.x=e.x-Math.floor(e.x);break;case qr:e.x=e.x<0?0:1;break;case Rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jr:e.y=e.y-Math.floor(e.y);break;case qr:e.y=e.y<0?0:1;break;case Rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Z_;ln.DEFAULT_ANISOTROPY=1;class Lt{constructor(e=0,t=0,i=0,s=1){Lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*s+c[12]*a,this.y=c[1]*t+c[5]*i+c[9]*s+c[13]*a,this.z=c[2]*t+c[6]*i+c[10]*s+c[14]*a,this.w=c[3]*t+c[7]*i+c[11]*s+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const h=e.elements,f=h[0],p=h[4],g=h[8],_=h[1],x=h[5],M=h[9],E=h[2],S=h[6],y=h[10];if(Math.abs(p-_)<.01&&Math.abs(g-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+E)<.1&&Math.abs(M+S)<.1&&Math.abs(f+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(f+1)/2,b=(x+1)/2,Y=(y+1)/2,P=(p+_)/4,D=(g+E)/4,O=(M+S)/4;return I>b&&I>Y?I<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(I),s=P/i,a=D/i):b>Y?b<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),i=P/s,a=O/s):Y<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(Y),i=D/a,s=O/a),this.set(i,s,a,t),this}let U=Math.sqrt((S-M)*(S-M)+(g-E)*(g-E)+(_-p)*(_-p));return Math.abs(U)<.001&&(U=1),this.x=(S-M)/U,this.y=(g-E)/U,this.z=(_-p)/U,this.w=Math.acos((f+x+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oS extends Rs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const c=i.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new h0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bs extends oS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class f0 extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class aS extends ln{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hi{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,c,u){let h=i[s+0],f=i[s+1],p=i[s+2],g=i[s+3];const _=a[c+0],x=a[c+1],M=a[c+2],E=a[c+3];if(u===0){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=g;return}if(u===1){e[t+0]=_,e[t+1]=x,e[t+2]=M,e[t+3]=E;return}if(g!==E||h!==_||f!==x||p!==M){let S=1-u;const y=h*_+f*x+p*M+g*E,U=y>=0?1:-1,I=1-y*y;if(I>Number.EPSILON){const Y=Math.sqrt(I),P=Math.atan2(Y,y*U);S=Math.sin(S*P)/Y,u=Math.sin(u*P)/Y}const b=u*U;if(h=h*S+_*b,f=f*S+x*b,p=p*S+M*b,g=g*S+E*b,S===1-u){const Y=1/Math.sqrt(h*h+f*f+p*p+g*g);h*=Y,f*=Y,p*=Y,g*=Y}}e[t]=h,e[t+1]=f,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,s,a,c){const u=i[s],h=i[s+1],f=i[s+2],p=i[s+3],g=a[c],_=a[c+1],x=a[c+2],M=a[c+3];return e[t]=u*M+p*g+h*x-f*_,e[t+1]=h*M+p*_+f*g-u*x,e[t+2]=f*M+p*x+u*_-h*g,e[t+3]=p*M-u*g-h*_-f*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,c=e._order,u=Math.cos,h=Math.sin,f=u(i/2),p=u(s/2),g=u(a/2),_=h(i/2),x=h(s/2),M=h(a/2);switch(c){case"XYZ":this._x=_*p*g+f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g-_*x*M;break;case"YXZ":this._x=_*p*g+f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g+_*x*M;break;case"ZXY":this._x=_*p*g-f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g-_*x*M;break;case"ZYX":this._x=_*p*g-f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g+_*x*M;break;case"YZX":this._x=_*p*g+f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g-_*x*M;break;case"XZY":this._x=_*p*g-f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g+_*x*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],c=t[1],u=t[5],h=t[9],f=t[2],p=t[6],g=t[10],_=i+u+g;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-h)*x,this._y=(a-f)*x,this._z=(c-s)*x}else if(i>u&&i>g){const x=2*Math.sqrt(1+i-u-g);this._w=(p-h)/x,this._x=.25*x,this._y=(s+c)/x,this._z=(a+f)/x}else if(u>g){const x=2*Math.sqrt(1+u-i-g);this._w=(a-f)/x,this._x=(s+c)/x,this._y=.25*x,this._z=(h+p)/x}else{const x=2*Math.sqrt(1+g-i-u);this._w=(c-s)/x,this._x=(a+f)/x,this._y=(h+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,c=e._w,u=t._x,h=t._y,f=t._z,p=t._w;return this._x=i*p+c*u+s*f-a*h,this._y=s*p+c*h+a*u-i*f,this._z=a*p+c*f+i*h-s*u,this._w=c*p-i*u-s*h-a*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,a=this._z,c=this._w;let u=c*e._w+i*e._x+s*e._y+a*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=i,this._y=s,this._z=a,this;const h=1-u*u;if(h<=Number.EPSILON){const x=1-t;return this._w=x*c+t*this._w,this._x=x*i+t*this._x,this._y=x*s+t*this._y,this._z=x*a+t*this._z,this.normalize(),this}const f=Math.sqrt(h),p=Math.atan2(f,u),g=Math.sin((1-t)*p)/f,_=Math.sin(t*p)/f;return this._w=c*g+this._w*_,this._x=i*g+this._x*_,this._y=s*g+this._y*_,this._z=a*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,i=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,c=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*c,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*c,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,c=e.y,u=e.z,h=e.w,f=2*(c*s-u*i),p=2*(u*t-a*s),g=2*(a*i-c*t);return this.x=t+h*f+c*g-u*p,this.y=i+h*p+u*f-a*g,this.z=s+h*g+a*p-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,c=t.x,u=t.y,h=t.z;return this.x=s*h-a*u,this.y=a*c-i*h,this.z=i*u-s*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(yn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ad=new V,Rg=new Hi;class vr{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,wi):wi.fromBufferAttribute(a,c),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}const s=e.children;for(let a=0,c=s.length;a<c;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(va),Yl.subVectors(this.max,va),no.subVectors(e.a,va),io.subVectors(e.b,va),ro.subVectors(e.c,va),zr.subVectors(io,no),Hr.subVectors(ro,io),ms.subVectors(no,ro);let t=[0,-zr.z,zr.y,0,-Hr.z,Hr.y,0,-ms.z,ms.y,zr.z,0,-zr.x,Hr.z,0,-Hr.x,ms.z,0,-ms.x,-zr.y,zr.x,0,-Hr.y,Hr.x,0,-ms.y,ms.x,0];return!bd(t,no,io,ro,Yl)||(t=[1,0,0,0,1,0,0,0,1],!bd(t,no,io,ro,Yl))?!1:(ql.crossVectors(zr,Hr),t=[ql.x,ql.y,ql.z],bd(t,no,io,ro,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const nr=[new V,new V,new V,new V,new V,new V,new V,new V],wi=new V,Xl=new vr,no=new V,io=new V,ro=new V,zr=new V,Hr=new V,ms=new V,va=new V,Yl=new V,ql=new V,gs=new V;function bd(o,e,t,i,s){for(let a=0,c=o.length-3;a<=c;a+=3){gs.fromArray(o,a);const u=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),h=e.dot(gs),f=t.dot(gs),p=i.dot(gs);if(Math.max(-Math.max(h,f,p),Math.min(h,f,p))>u)return!1}return!0}const lS=new vr,ya=new V,Rd=new V;class Vi{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):lS.setFromPoints(e).getCenter(i);let s=0;for(let a=0,c=e.length;a<c;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);const t=ya.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ya,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(Rd)),this.expandByPoint(ya.copy(e.center).sub(Rd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ir=new V,Cd=new V,Kl=new V,Vr=new V,Pd=new V,$l=new V,Ld=new V;class Uo{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Cd.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(Cd);const a=e.distanceTo(t)*.5,c=-this.direction.dot(Kl),u=Vr.dot(this.direction),h=-Vr.dot(Kl),f=Vr.lengthSq(),p=Math.abs(1-c*c);let g,_,x,M;if(p>0)if(g=c*h-u,_=c*u-h,M=a*p,g>=0)if(_>=-M)if(_<=M){const E=1/p;g*=E,_*=E,x=g*(g+c*_+2*u)+_*(c*g+_+2*h)+f}else _=a,g=Math.max(0,-(c*_+u)),x=-g*g+_*(_+2*h)+f;else _=-a,g=Math.max(0,-(c*_+u)),x=-g*g+_*(_+2*h)+f;else _<=-M?(g=Math.max(0,-(-c*a+u)),_=g>0?-a:Math.min(Math.max(-a,-h),a),x=-g*g+_*(_+2*h)+f):_<=M?(g=0,_=Math.min(Math.max(-a,-h),a),x=_*(_+2*h)+f):(g=Math.max(0,-(c*a+u)),_=g>0?a:Math.min(Math.max(-a,-h),a),x=-g*g+_*(_+2*h)+f);else _=c>0?-a:a,g=Math.max(0,-(c*_+u)),x=-g*g+_*(_+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Cd).addScaledVector(Kl,_),x}intersectSphere(e,t){ir.subVectors(e.center,this.origin);const i=ir.dot(this.direction),s=ir.dot(ir)-i*i,a=e.radius*e.radius;if(s>a)return null;const c=Math.sqrt(a-s),u=i-c,h=i+c;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,c,u,h;const f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return f>=0?(i=(e.min.x-_.x)*f,s=(e.max.x-_.x)*f):(i=(e.max.x-_.x)*f,s=(e.min.x-_.x)*f),p>=0?(a=(e.min.y-_.y)*p,c=(e.max.y-_.y)*p):(a=(e.max.y-_.y)*p,c=(e.min.y-_.y)*p),i>c||a>s||((a>i||isNaN(i))&&(i=a),(c<s||isNaN(s))&&(s=c),g>=0?(u=(e.min.z-_.z)*g,h=(e.max.z-_.z)*g):(u=(e.max.z-_.z)*g,h=(e.min.z-_.z)*g),i>h||u>s)||((u>i||i!==i)&&(i=u),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,i,s,a){Pd.subVectors(t,e),$l.subVectors(i,e),Ld.crossVectors(Pd,$l);let c=this.direction.dot(Ld),u;if(c>0){if(s)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Vr.subVectors(this.origin,e);const h=u*this.direction.dot($l.crossVectors(Vr,$l));if(h<0)return null;const f=u*this.direction.dot(Pd.cross(Vr));if(f<0||h+f>c)return null;const p=-u*Vr.dot(Ld);return p<0?null:this.at(p/c,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,i,s,a,c,u,h,f,p,g,_,x,M,E,S){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,c,u,h,f,p,g,_,x,M,E,S)}set(e,t,i,s,a,c,u,h,f,p,g,_,x,M,E,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=a,y[5]=c,y[9]=u,y[13]=h,y[2]=f,y[6]=p,y[10]=g,y[14]=_,y[3]=x,y[7]=M,y[11]=E,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/so.setFromMatrixColumn(e,0).length(),a=1/so.setFromMatrixColumn(e,1).length(),c=1/so.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,c=Math.cos(i),u=Math.sin(i),h=Math.cos(s),f=Math.sin(s),p=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){const _=c*p,x=c*g,M=u*p,E=u*g;t[0]=h*p,t[4]=-h*g,t[8]=f,t[1]=x+M*f,t[5]=_-E*f,t[9]=-u*h,t[2]=E-_*f,t[6]=M+x*f,t[10]=c*h}else if(e.order==="YXZ"){const _=h*p,x=h*g,M=f*p,E=f*g;t[0]=_+E*u,t[4]=M*u-x,t[8]=c*f,t[1]=c*g,t[5]=c*p,t[9]=-u,t[2]=x*u-M,t[6]=E+_*u,t[10]=c*h}else if(e.order==="ZXY"){const _=h*p,x=h*g,M=f*p,E=f*g;t[0]=_-E*u,t[4]=-c*g,t[8]=M+x*u,t[1]=x+M*u,t[5]=c*p,t[9]=E-_*u,t[2]=-c*f,t[6]=u,t[10]=c*h}else if(e.order==="ZYX"){const _=c*p,x=c*g,M=u*p,E=u*g;t[0]=h*p,t[4]=M*f-x,t[8]=_*f+E,t[1]=h*g,t[5]=E*f+_,t[9]=x*f-M,t[2]=-f,t[6]=u*h,t[10]=c*h}else if(e.order==="YZX"){const _=c*h,x=c*f,M=u*h,E=u*f;t[0]=h*p,t[4]=E-_*g,t[8]=M*g+x,t[1]=g,t[5]=c*p,t[9]=-u*p,t[2]=-f*p,t[6]=x*g+M,t[10]=_-E*g}else if(e.order==="XZY"){const _=c*h,x=c*f,M=u*h,E=u*f;t[0]=h*p,t[4]=-g,t[8]=f*p,t[1]=_*g+E,t[5]=c*p,t[9]=x*g-M,t[2]=M*g-x,t[6]=u*p,t[10]=E*g+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cS,e,uS)}lookAt(e,t,i){const s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Gr.crossVectors(i,Jn),Gr.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Gr.crossVectors(i,Jn)),Gr.normalize(),Zl.crossVectors(Jn,Gr),s[0]=Gr.x,s[4]=Zl.x,s[8]=Jn.x,s[1]=Gr.y,s[5]=Zl.y,s[9]=Jn.y,s[2]=Gr.z,s[6]=Zl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,c=i[0],u=i[4],h=i[8],f=i[12],p=i[1],g=i[5],_=i[9],x=i[13],M=i[2],E=i[6],S=i[10],y=i[14],U=i[3],I=i[7],b=i[11],Y=i[15],P=s[0],D=s[4],O=s[8],R=s[12],A=s[1],F=s[5],te=s[9],j=s[13],fe=s[2],de=s[6],ue=s[10],_e=s[14],H=s[3],ve=s[7],he=s[11],L=s[15];return a[0]=c*P+u*A+h*fe+f*H,a[4]=c*D+u*F+h*de+f*ve,a[8]=c*O+u*te+h*ue+f*he,a[12]=c*R+u*j+h*_e+f*L,a[1]=p*P+g*A+_*fe+x*H,a[5]=p*D+g*F+_*de+x*ve,a[9]=p*O+g*te+_*ue+x*he,a[13]=p*R+g*j+_*_e+x*L,a[2]=M*P+E*A+S*fe+y*H,a[6]=M*D+E*F+S*de+y*ve,a[10]=M*O+E*te+S*ue+y*he,a[14]=M*R+E*j+S*_e+y*L,a[3]=U*P+I*A+b*fe+Y*H,a[7]=U*D+I*F+b*de+Y*ve,a[11]=U*O+I*te+b*ue+Y*he,a[15]=U*R+I*j+b*_e+Y*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],c=e[1],u=e[5],h=e[9],f=e[13],p=e[2],g=e[6],_=e[10],x=e[14],M=e[3],E=e[7],S=e[11],y=e[15];return M*(+a*h*g-s*f*g-a*u*_+i*f*_+s*u*x-i*h*x)+E*(+t*h*x-t*f*_+a*c*_-s*c*x+s*f*p-a*h*p)+S*(+t*f*g-t*u*x-a*c*g+i*c*x+a*u*p-i*f*p)+y*(-s*u*p-t*h*g+t*u*_+s*c*g-i*c*_+i*h*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],c=e[4],u=e[5],h=e[6],f=e[7],p=e[8],g=e[9],_=e[10],x=e[11],M=e[12],E=e[13],S=e[14],y=e[15],U=g*S*f-E*_*f+E*h*x-u*S*x-g*h*y+u*_*y,I=M*_*f-p*S*f-M*h*x+c*S*x+p*h*y-c*_*y,b=p*E*f-M*g*f+M*u*x-c*E*x-p*u*y+c*g*y,Y=M*g*h-p*E*h-M*u*_+c*E*_+p*u*S-c*g*S,P=t*U+i*I+s*b+a*Y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return e[0]=U*D,e[1]=(E*_*a-g*S*a-E*s*x+i*S*x+g*s*y-i*_*y)*D,e[2]=(u*S*a-E*h*a+E*s*f-i*S*f-u*s*y+i*h*y)*D,e[3]=(g*h*a-u*_*a-g*s*f+i*_*f+u*s*x-i*h*x)*D,e[4]=I*D,e[5]=(p*S*a-M*_*a+M*s*x-t*S*x-p*s*y+t*_*y)*D,e[6]=(M*h*a-c*S*a-M*s*f+t*S*f+c*s*y-t*h*y)*D,e[7]=(c*_*a-p*h*a+p*s*f-t*_*f-c*s*x+t*h*x)*D,e[8]=b*D,e[9]=(M*g*a-p*E*a-M*i*x+t*E*x+p*i*y-t*g*y)*D,e[10]=(c*E*a-M*u*a+M*i*f-t*E*f-c*i*y+t*u*y)*D,e[11]=(p*u*a-c*g*a-p*i*f+t*g*f+c*i*x-t*u*x)*D,e[12]=Y*D,e[13]=(p*E*s-M*g*s+M*i*_-t*E*_-p*i*S+t*g*S)*D,e[14]=(M*u*s-c*E*s-M*i*h+t*E*h+c*i*S-t*u*S)*D,e[15]=(c*g*s-p*u*s+p*i*h-t*g*h-c*i*_+t*u*_)*D,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,c=e.x,u=e.y,h=e.z,f=a*c,p=a*u;return this.set(f*c+i,f*u-s*h,f*h+s*u,0,f*u+s*h,p*u+i,p*h-s*c,0,f*h-s*u,p*h+s*c,a*h*h+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,c){return this.set(1,i,a,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,c=t._y,u=t._z,h=t._w,f=a+a,p=c+c,g=u+u,_=a*f,x=a*p,M=a*g,E=c*p,S=c*g,y=u*g,U=h*f,I=h*p,b=h*g,Y=i.x,P=i.y,D=i.z;return s[0]=(1-(E+y))*Y,s[1]=(x+b)*Y,s[2]=(M-I)*Y,s[3]=0,s[4]=(x-b)*P,s[5]=(1-(_+y))*P,s[6]=(S+U)*P,s[7]=0,s[8]=(M+I)*D,s[9]=(S-U)*D,s[10]=(1-(_+E))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let a=so.set(s[0],s[1],s[2]).length();const c=so.set(s[4],s[5],s[6]).length(),u=so.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Ai.copy(this);const f=1/a,p=1/c,g=1/u;return Ai.elements[0]*=f,Ai.elements[1]*=f,Ai.elements[2]*=f,Ai.elements[4]*=p,Ai.elements[5]*=p,Ai.elements[6]*=p,Ai.elements[8]*=g,Ai.elements[9]*=g,Ai.elements[10]*=g,t.setFromRotationMatrix(Ai),i.x=a,i.y=c,i.z=u,this}makePerspective(e,t,i,s,a,c,u=hr){const h=this.elements,f=2*a/(t-e),p=2*a/(i-s),g=(t+e)/(t-e),_=(i+s)/(i-s);let x,M;if(u===hr)x=-(c+a)/(c-a),M=-2*c*a/(c-a);else if(u===Cc)x=-c/(c-a),M=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=f,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=p,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,a,c,u=hr){const h=this.elements,f=1/(t-e),p=1/(i-s),g=1/(c-a),_=(t+e)*f,x=(i+s)*p;let M,E;if(u===hr)M=(c+a)*g,E=-2*g;else if(u===Cc)M=a*g,E=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-_,h[1]=0,h[5]=2*p,h[9]=0,h[13]=-x,h[2]=0,h[6]=0,h[10]=E,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const so=new V,Ai=new ft,cS=new V(0,0,0),uS=new V(1,1,1),Gr=new V,Zl=new V,Jn=new V,Cg=new ft,Pg=new Hi;class ni{constructor(e=0,t=0,i=0,s=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],c=s[4],u=s[8],h=s[1],f=s[5],p=s[9],g=s[2],_=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(yn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-yn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(yn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-yn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(yn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-yn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pg.setFromEuler(this),this.setFromQuaternion(Pg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class _f{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dS=0;const Lg=new V,oo=new Hi,rr=new ft,Ql=new V,xa=new V,hS=new V,fS=new Hi,Dg=new V(1,0,0),Ig=new V(0,1,0),Ng=new V(0,0,1),Ug={type:"added"},pS={type:"removed"},ao={type:"childadded",child:null},Dd={type:"childremoved",child:null};class jt extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dS++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new V,t=new ni,i=new Hi,s=new V(1,1,1);function a(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new gt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _f,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(Dg,e)}rotateY(e){return this.rotateOnAxis(Ig,e)}rotateZ(e){return this.rotateOnAxis(Ng,e)}translateOnAxis(e,t){return Lg.copy(e).applyQuaternion(this.quaternion),this.position.add(Lg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dg,e)}translateY(e){return this.translateOnAxis(Ig,e)}translateZ(e){return this.translateOnAxis(Ng,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ql.copy(e):Ql.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(xa,Ql,this.up):rr.lookAt(Ql,xa,this.up),this.quaternion.setFromRotationMatrix(rr),s&&(rr.extractRotation(s.matrixWorld),oo.setFromRotationMatrix(rr),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ug),ao.child=e,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pS),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rr.multiply(e.parent.matrixWorld)),e.applyMatrix4(rr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ug),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,hS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,fS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let a=0,c=s.length;a<c;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let f=0,p=h.length;f<p;f++){const g=h[f];a(e.shapes,g)}else a(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(a(e.materials,this.material[h]));s.material=u}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];s.animations.push(a(e.animations,h))}}if(t){const u=c(e.geometries),h=c(e.materials),f=c(e.textures),p=c(e.images),g=c(e.shapes),_=c(e.skeletons),x=c(e.animations),M=c(e.nodes);u.length>0&&(i.geometries=u),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),g.length>0&&(i.shapes=g),_.length>0&&(i.skeletons=_),x.length>0&&(i.animations=x),M.length>0&&(i.nodes=M)}return i.object=s,i;function c(u){const h=[];for(const f in u){const p=u[f];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}jt.DEFAULT_UP=new V(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bi=new V,sr=new V,Id=new V,or=new V,lo=new V,co=new V,kg=new V,Nd=new V,Ud=new V,kd=new V,Fd=new Lt,Od=new Lt,Bd=new Lt;class Ci{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),bi.subVectors(e,t),s.cross(bi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){bi.subVectors(s,t),sr.subVectors(i,t),Id.subVectors(e,t);const c=bi.dot(bi),u=bi.dot(sr),h=bi.dot(Id),f=sr.dot(sr),p=sr.dot(Id),g=c*f-u*u;if(g===0)return a.set(0,0,0),null;const _=1/g,x=(f*h-u*p)*_,M=(c*p-u*h)*_;return a.set(1-x-M,M,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(e,t,i,s,a,c,u,h){return this.getBarycoord(e,t,i,s,or)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,or.x),h.addScaledVector(c,or.y),h.addScaledVector(u,or.z),h)}static getInterpolatedAttribute(e,t,i,s,a,c){return Fd.setScalar(0),Od.setScalar(0),Bd.setScalar(0),Fd.fromBufferAttribute(e,t),Od.fromBufferAttribute(e,i),Bd.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(Fd,a.x),c.addScaledVector(Od,a.y),c.addScaledVector(Bd,a.z),c}static isFrontFacing(e,t,i,s){return bi.subVectors(i,t),sr.subVectors(e,t),bi.cross(sr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),sr.subVectors(this.a,this.b),bi.cross(sr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return Ci.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return Ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let c,u;lo.subVectors(s,i),co.subVectors(a,i),Nd.subVectors(e,i);const h=lo.dot(Nd),f=co.dot(Nd);if(h<=0&&f<=0)return t.copy(i);Ud.subVectors(e,s);const p=lo.dot(Ud),g=co.dot(Ud);if(p>=0&&g<=p)return t.copy(s);const _=h*g-p*f;if(_<=0&&h>=0&&p<=0)return c=h/(h-p),t.copy(i).addScaledVector(lo,c);kd.subVectors(e,a);const x=lo.dot(kd),M=co.dot(kd);if(M>=0&&x<=M)return t.copy(a);const E=x*f-h*M;if(E<=0&&f>=0&&M<=0)return u=f/(f-M),t.copy(i).addScaledVector(co,u);const S=p*M-x*g;if(S<=0&&g-p>=0&&x-M>=0)return kg.subVectors(a,s),u=(g-p)/(g-p+(x-M)),t.copy(s).addScaledVector(kg,u);const y=1/(S+E+_);return c=E*y,u=_*y,t.copy(i).addScaledVector(lo,c).addScaledVector(co,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const p0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function zd(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}class lt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Tt.workingColorSpace){if(e=gf(e,1),t=yn(t,0,1),i=yn(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,c=2*i-a;this.r=zd(c,a,e+1/3),this.g=zd(c,a,e),this.b=zd(c,a,e-1/3)}return Tt.toWorkingColorSpace(this,s),this}setStyle(e,t=an){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=s[1],u=s[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const i=p0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Tt.fromWorkingColorSpace(bn.copy(this),e),Math.round(yn(bn.r*255,0,255))*65536+Math.round(yn(bn.g*255,0,255))*256+Math.round(yn(bn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(bn.copy(this),t);const i=bn.r,s=bn.g,a=bn.b,c=Math.max(i,s,a),u=Math.min(i,s,a);let h,f;const p=(u+c)/2;if(u===c)h=0,f=0;else{const g=c-u;switch(f=p<=.5?g/(c+u):g/(2-c-u),c){case i:h=(s-a)/g+(s<a?6:0);break;case s:h=(a-i)/g+2;break;case a:h=(i-s)/g+4;break}h/=6}return e.h=h,e.s=f,e.l=p,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=an){Tt.fromWorkingColorSpace(bn.copy(this),e);const t=bn.r,i=bn.g,s=bn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(Jl);const i=La(Wr.h,Jl.h,t),s=La(Wr.s,Jl.s,t),a=La(Wr.l,Jl.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new lt;lt.NAMES=p0;let mS=0;class zi extends Rs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mS++}),this.uuid=Li(),this.name="",this.blending=xo,this.side=mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=To,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(i.blending=this.blending),this.side!==mr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==uh&&(i.blendSrc=this.blendSrc),this.blendDst!==dh&&(i.blendDst=this.blendDst),this.blendEquation!==Ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==To&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const c=[];for(const u in a){const h=a[u];delete h.metadata,c.push(h)}return c}if(t){const a=s(e.textures),c=s(e.images);a.length>0&&(i.textures=a),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bi extends zi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=K_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new V,ec=new it;class Fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),a=Ut(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qh&&(e.usage=this.usage),e}}class m0 extends Fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class g0 extends Fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class cn extends Fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let gS=0;const di=new ft,Hd=new jt,uo=new V,ei=new vr,Sa=new vr,mn=new V;class Bn extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gS++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d0(e)?g0:m0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new gt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return Hd.lookAt(e),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const c=e[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new cn(i,3))}else{for(let i=0,s=t.count;i<s;i++){const a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];ei.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const u=t[a];Sa.setFromBufferAttribute(u),this.morphTargetsRelative?(mn.addVectors(ei.min,Sa.min),ei.expandByPoint(mn),mn.addVectors(ei.max,Sa.max),ei.expandByPoint(mn)):(ei.expandByPoint(Sa.min),ei.expandByPoint(Sa.max))}ei.getCenter(i);let s=0;for(let a=0,c=e.count;a<c;a++)mn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(mn));if(t)for(let a=0,c=t.length;a<c;a++){const u=t[a],h=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++)mn.fromBufferAttribute(u,f),h&&(uo.fromBufferAttribute(e,f),mn.add(uo)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),u=[],h=[];for(let O=0;O<i.count;O++)u[O]=new V,h[O]=new V;const f=new V,p=new V,g=new V,_=new it,x=new it,M=new it,E=new V,S=new V;function y(O,R,A){f.fromBufferAttribute(i,O),p.fromBufferAttribute(i,R),g.fromBufferAttribute(i,A),_.fromBufferAttribute(a,O),x.fromBufferAttribute(a,R),M.fromBufferAttribute(a,A),p.sub(f),g.sub(f),x.sub(_),M.sub(_);const F=1/(x.x*M.y-M.x*x.y);isFinite(F)&&(E.copy(p).multiplyScalar(M.y).addScaledVector(g,-x.y).multiplyScalar(F),S.copy(g).multiplyScalar(x.x).addScaledVector(p,-M.x).multiplyScalar(F),u[O].add(E),u[R].add(E),u[A].add(E),h[O].add(S),h[R].add(S),h[A].add(S))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let O=0,R=U.length;O<R;++O){const A=U[O],F=A.start,te=A.count;for(let j=F,fe=F+te;j<fe;j+=3)y(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const I=new V,b=new V,Y=new V,P=new V;function D(O){Y.fromBufferAttribute(s,O),P.copy(Y);const R=u[O];I.copy(R),I.sub(Y.multiplyScalar(Y.dot(R))).normalize(),b.crossVectors(P,R);const F=b.dot(h[O])<0?-1:1;c.setXYZW(O,I.x,I.y,I.z,F)}for(let O=0,R=U.length;O<R;++O){const A=U[O],F=A.start,te=A.count;for(let j=F,fe=F+te;j<fe;j+=3)D(e.getX(j+0)),D(e.getX(j+1)),D(e.getX(j+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let _=0,x=i.count;_<x;_++)i.setXYZ(_,0,0,0);const s=new V,a=new V,c=new V,u=new V,h=new V,f=new V,p=new V,g=new V;if(e)for(let _=0,x=e.count;_<x;_+=3){const M=e.getX(_+0),E=e.getX(_+1),S=e.getX(_+2);s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),p.subVectors(c,a),g.subVectors(s,a),p.cross(g),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),u.add(p),h.add(p),f.add(p),i.setXYZ(M,u.x,u.y,u.z),i.setXYZ(E,h.x,h.y,h.z),i.setXYZ(S,f.x,f.y,f.z)}else for(let _=0,x=t.count;_<x;_+=3)s.fromBufferAttribute(t,_+0),a.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),p.subVectors(c,a),g.subVectors(s,a),p.cross(g),i.setXYZ(_+0,p.x,p.y,p.z),i.setXYZ(_+1,p.x,p.y,p.z),i.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(u,h){const f=u.array,p=u.itemSize,g=u.normalized,_=new f.constructor(h.length*p);let x=0,M=0;for(let E=0,S=h.length;E<S;E++){u.isInterleavedBufferAttribute?x=h[E]*u.data.stride+u.offset:x=h[E]*p;for(let y=0;y<p;y++)_[M++]=f[x++]}return new Fn(_,p,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Bn,i=this.index.array,s=this.attributes;for(const u in s){const h=s[u],f=e(h,i);t.setAttribute(u,f)}const a=this.morphAttributes;for(const u in a){const h=[],f=a[u];for(let p=0,g=f.length;p<g;p++){const _=f[p],x=e(_,i);h.push(x)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,h=c.length;u<h;u++){const f=c[u];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const h in i){const f=i[h];e.data.attributes[h]=f.toJSON(e.data)}const s={};let a=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],p=[];for(let g=0,_=f.length;g<_;g++){const x=f[g];p.push(x.toJSON(e.data))}p.length>0&&(s[h]=p,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const f in s){const p=s[f];this.setAttribute(f,p.clone(t))}const a=e.morphAttributes;for(const f in a){const p=[],g=a[f];for(let _=0,x=g.length;_<x;_++)p.push(g[_].clone(t));this.morphAttributes[f]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,p=c.length;f<p;f++){const g=c[f];this.addGroup(g.start,g.count,g.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fg=new ft,_s=new Uo,tc=new Vi,Og=new V,nc=new V,ic=new V,rc=new V,Vd=new V,sc=new V,Bg=new V,oc=new V;class It extends jt{constructor(e=new Bn,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(a&&u){sc.set(0,0,0);for(let h=0,f=a.length;h<f;h++){const p=u[h],g=a[h];p!==0&&(Vd.fromBufferAttribute(g,e),c?sc.addScaledVector(Vd,p):sc.addScaledVector(Vd.sub(t),p))}t.add(sc)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(a),_s.copy(e.ray).recast(e.near),!(tc.containsPoint(_s.origin)===!1&&(_s.intersectSphere(tc,Og)===null||_s.origin.distanceToSquared(Og)>(e.far-e.near)**2))&&(Fg.copy(a).invert(),_s.copy(e.ray).applyMatrix4(Fg),!(i.boundingBox!==null&&_s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,i){let s;const a=this.geometry,c=this.material,u=a.index,h=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,g=a.attributes.normal,_=a.groups,x=a.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,E=_.length;M<E;M++){const S=_[M],y=c[S.materialIndex],U=Math.max(S.start,x.start),I=Math.min(u.count,Math.min(S.start+S.count,x.start+x.count));for(let b=U,Y=I;b<Y;b+=3){const P=u.getX(b),D=u.getX(b+1),O=u.getX(b+2);s=ac(this,y,e,i,f,p,g,P,D,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{const M=Math.max(0,x.start),E=Math.min(u.count,x.start+x.count);for(let S=M,y=E;S<y;S+=3){const U=u.getX(S),I=u.getX(S+1),b=u.getX(S+2);s=ac(this,c,e,i,f,p,g,U,I,b),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(c))for(let M=0,E=_.length;M<E;M++){const S=_[M],y=c[S.materialIndex],U=Math.max(S.start,x.start),I=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let b=U,Y=I;b<Y;b+=3){const P=b,D=b+1,O=b+2;s=ac(this,y,e,i,f,p,g,P,D,O),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{const M=Math.max(0,x.start),E=Math.min(h.count,x.start+x.count);for(let S=M,y=E;S<y;S+=3){const U=S,I=S+1,b=S+2;s=ac(this,c,e,i,f,p,g,U,I,b),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}}function _S(o,e,t,i,s,a,c,u){let h;if(e.side===Rn?h=i.intersectTriangle(c,a,s,!0,u):h=i.intersectTriangle(s,a,c,e.side===mr,u),h===null)return null;oc.copy(u),oc.applyMatrix4(o.matrixWorld);const f=t.ray.origin.distanceTo(oc);return f<t.near||f>t.far?null:{distance:f,point:oc.clone(),object:o}}function ac(o,e,t,i,s,a,c,u,h,f){o.getVertexPosition(u,nc),o.getVertexPosition(h,ic),o.getVertexPosition(f,rc);const p=_S(o,e,t,i,nc,ic,rc,Bg);if(p){const g=new V;Ci.getBarycoord(Bg,nc,ic,rc,g),s&&(p.uv=Ci.getInterpolatedAttribute(s,u,h,f,g,new it)),a&&(p.uv1=Ci.getInterpolatedAttribute(a,u,h,f,g,new it)),c&&(p.normal=Ci.getInterpolatedAttribute(c,u,h,f,g,new V),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const _={a:u,b:h,c:f,normal:new V,materialIndex:0};Ci.getNormal(nc,ic,rc,_.normal),p.face=_,p.barycoord=g}return p}class Cs extends Bn{constructor(e=1,t=1,i=1,s=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:c};const u=this;s=Math.floor(s),a=Math.floor(a),c=Math.floor(c);const h=[],f=[],p=[],g=[];let _=0,x=0;M("z","y","x",-1,-1,i,t,e,c,a,0),M("z","y","x",1,-1,i,t,-e,c,a,1),M("x","z","y",1,1,e,i,t,s,c,2),M("x","z","y",1,-1,e,i,-t,s,c,3),M("x","y","z",1,-1,e,t,i,s,a,4),M("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(h),this.setAttribute("position",new cn(f,3)),this.setAttribute("normal",new cn(p,3)),this.setAttribute("uv",new cn(g,2));function M(E,S,y,U,I,b,Y,P,D,O,R){const A=b/D,F=Y/O,te=b/2,j=Y/2,fe=P/2,de=D+1,ue=O+1;let _e=0,H=0;const ve=new V;for(let he=0;he<ue;he++){const L=he*F-j;for(let G=0;G<de;G++){const xe=G*A-te;ve[E]=xe*U,ve[S]=L*I,ve[y]=fe,f.push(ve.x,ve.y,ve.z),ve[E]=0,ve[S]=0,ve[y]=P>0?1:-1,p.push(ve.x,ve.y,ve.z),g.push(G/D),g.push(1-he/O),_e+=1}}for(let he=0;he<O;he++)for(let L=0;L<D;L++){const G=_+L+de*he,xe=_+L+de*(he+1),$=_+(L+1)+de*(he+1),se=_+(L+1)+de*he;h.push(G,xe,se),h.push(xe,$,se),H+=6}u.addGroup(x,H,R),x+=H,_+=_e}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Po(o){const e={};for(const t in o){e[t]={};for(const i in o[t]){const s=o[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Nn(o){const e={};for(let t=0;t<o.length;t++){const i=Po(o[t]);for(const s in i)e[s]=i[s]}return e}function vS(o){const e=[];for(let t=0;t<o.length;t++)e.push(o[t].clone());return e}function _0(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const v0={clone:Po,merge:Nn};var yS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _r extends zi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yS,this.fragmentShader=xS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=vS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class y0 extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=hr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jr=new V,zg=new it,Hg=new it;class Un extends y0{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jr.x,jr.y).multiplyScalar(-e/jr.z),jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jr.x,jr.y).multiplyScalar(-e/jr.z)}getViewSize(e,t){return this.getViewBounds(e,zg,Hg),t.subVectors(Hg,zg)}setViewOffset(e,t,i,s,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,f=c.fullHeight;a+=c.offsetX*s/h,t-=c.offsetY*i/f,s*=c.width/h,i*=c.height/f}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ho=-90,fo=1;class SS extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(ho,fo,e,t);s.layers=this.layers,this.add(s);const a=new Un(ho,fo,e,t);a.layers=this.layers,this.add(a);const c=new Un(ho,fo,e,t);c.layers=this.layers,this.add(c);const u=new Un(ho,fo,e,t);u.layers=this.layers,this.add(u);const h=new Un(ho,fo,e,t);h.layers=this.layers,this.add(h);const f=new Un(ho,fo,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,c,u,h]=t;for(const f of t)this.remove(f);if(e===hr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Cc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,u,h,f,p]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,c),e.setRenderTarget(i,2,s),e.render(t,u),e.setRenderTarget(i,3,s),e.render(t,h),e.setRenderTarget(i,4,s),e.render(t,f),i.texture.generateMipmaps=E,e.setRenderTarget(i,5,s),e.render(t,p),e.setRenderTarget(g,_,x),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}}class x0 extends ln{constructor(e,t,i,s,a,c,u,h,f,p){e=e!==void 0?e:[],t=t!==void 0?t:wo,super(e,t,i,s,a,c,u,h,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class MS extends bs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new x0(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ti}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Cs(5,5,5),a=new _r({name:"CubemapFromEquirect",uniforms:Po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:$r});a.uniforms.tEquirect.value=t;const c=new It(s,a),u=t.minFilter;return t.minFilter===dr&&(t.minFilter=ti),new SS(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,i,s){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,s);e.setRenderTarget(a)}}const Gd=new V,ES=new V,TS=new gt;class Yr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Gd.subVectors(i,t).cross(ES.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Gd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||TS.getNormalMatrix(e),s=this.coplanarPoint(Gd).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vs=new Vi,lc=new V;class vf{constructor(e=new Yr,t=new Yr,i=new Yr,s=new Yr,a=new Yr,c=new Yr){this.planes=[e,t,i,s,a,c]}set(e,t,i,s,a,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(s),u[4].copy(a),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hr){const i=this.planes,s=e.elements,a=s[0],c=s[1],u=s[2],h=s[3],f=s[4],p=s[5],g=s[6],_=s[7],x=s[8],M=s[9],E=s[10],S=s[11],y=s[12],U=s[13],I=s[14],b=s[15];if(i[0].setComponents(h-a,_-f,S-x,b-y).normalize(),i[1].setComponents(h+a,_+f,S+x,b+y).normalize(),i[2].setComponents(h+c,_+p,S+M,b+U).normalize(),i[3].setComponents(h-c,_-p,S-M,b-U).normalize(),i[4].setComponents(h-u,_-g,S-E,b-I).normalize(),t===hr)i[5].setComponents(h+u,_+g,S+E,b+I).normalize();else if(t===Cc)i[5].setComponents(u,g,E,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(lc.x=s.normal.x>0?e.max.x:e.min.x,lc.y=s.normal.y>0?e.max.y:e.min.y,lc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function S0(){let o=null,e=!1,t=null,i=null;function s(a,c){t(a,c),i=o.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=o.requestAnimationFrame(s),e=!0)},stop:function(){o.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){o=a}}}function wS(o){const e=new WeakMap;function t(u,h){const f=u.array,p=u.usage,g=f.byteLength,_=o.createBuffer();o.bindBuffer(h,_),o.bufferData(h,f,p),u.onUploadCallback();let x;if(f instanceof Float32Array)x=o.FLOAT;else if(f instanceof Uint16Array)u.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=o.SHORT;else if(f instanceof Uint32Array)x=o.UNSIGNED_INT;else if(f instanceof Int32Array)x=o.INT;else if(f instanceof Int8Array)x=o.BYTE;else if(f instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:g}}function i(u,h,f){const p=h.array,g=h.updateRanges;if(o.bindBuffer(f,u),g.length===0)o.bufferSubData(f,0,p);else{g.sort((x,M)=>x.start-M.start);let _=0;for(let x=1;x<g.length;x++){const M=g[_],E=g[x];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++_,g[_]=E)}g.length=_+1;for(let x=0,M=g.length;x<M;x++){const E=g[x];o.bufferSubData(f,E.start*p.BYTES_PER_ELEMENT,p,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(o.deleteBuffer(h.buffer),e.delete(u))}function c(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const p=e.get(u);(!p||p.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const f=e.get(u);if(f===void 0)e.set(u,t(u,h));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,u,h),f.version=u.version}}return{get:s,remove:a,update:c}}class Uc extends Bn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,c=t/2,u=Math.floor(i),h=Math.floor(s),f=u+1,p=h+1,g=e/u,_=t/h,x=[],M=[],E=[],S=[];for(let y=0;y<p;y++){const U=y*_-c;for(let I=0;I<f;I++){const b=I*g-a;M.push(b,-U,0),E.push(0,0,1),S.push(I/u),S.push(1-y/h)}}for(let y=0;y<h;y++)for(let U=0;U<u;U++){const I=U+f*y,b=U+f*(y+1),Y=U+1+f*(y+1),P=U+1+f*y;x.push(I,b,P),x.push(b,Y,P)}this.setIndex(x),this.setAttribute("position",new cn(M,3)),this.setAttribute("normal",new cn(E,3)),this.setAttribute("uv",new cn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.width,e.height,e.widthSegments,e.heightSegments)}}var AS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,RS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,CS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,PS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,LS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,DS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,IS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,NS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,US=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,FS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,BS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,HS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,VS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,GS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,WS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,XS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,YS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,KS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$S=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ZS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,QS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,JS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nM="gl_FragColor = linearToOutputTexel( gl_FragColor );",iM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,aM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_M=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,vM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,yM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,EM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,TM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,AM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,UM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,FM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,OM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,VM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,WM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,KM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$M=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,tE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,lE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_E=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,SE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ME=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,EE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,TE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,DE=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,IE=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,NE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,UE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FE=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,OE=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,BE=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zE=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HE=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,VE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,GE=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,WE=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jE=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,XE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,YE=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KE=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$E=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZE=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JE=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,iT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_t={alphahash_fragment:AS,alphahash_pars_fragment:bS,alphamap_fragment:RS,alphamap_pars_fragment:CS,alphatest_fragment:PS,alphatest_pars_fragment:LS,aomap_fragment:DS,aomap_pars_fragment:IS,batching_pars_vertex:NS,batching_vertex:US,begin_vertex:kS,beginnormal_vertex:FS,bsdfs:OS,iridescence_fragment:BS,bumpmap_pars_fragment:zS,clipping_planes_fragment:HS,clipping_planes_pars_fragment:VS,clipping_planes_pars_vertex:GS,clipping_planes_vertex:WS,color_fragment:jS,color_pars_fragment:XS,color_pars_vertex:YS,color_vertex:qS,common:KS,cube_uv_reflection_fragment:$S,defaultnormal_vertex:ZS,displacementmap_pars_vertex:QS,displacementmap_vertex:JS,emissivemap_fragment:eM,emissivemap_pars_fragment:tM,colorspace_fragment:nM,colorspace_pars_fragment:iM,envmap_fragment:rM,envmap_common_pars_fragment:sM,envmap_pars_fragment:oM,envmap_pars_vertex:aM,envmap_physical_pars_fragment:vM,envmap_vertex:lM,fog_vertex:cM,fog_pars_vertex:uM,fog_fragment:dM,fog_pars_fragment:hM,gradientmap_pars_fragment:fM,lightmap_pars_fragment:pM,lights_lambert_fragment:mM,lights_lambert_pars_fragment:gM,lights_pars_begin:_M,lights_toon_fragment:yM,lights_toon_pars_fragment:xM,lights_phong_fragment:SM,lights_phong_pars_fragment:MM,lights_physical_fragment:EM,lights_physical_pars_fragment:TM,lights_fragment_begin:wM,lights_fragment_maps:AM,lights_fragment_end:bM,logdepthbuf_fragment:RM,logdepthbuf_pars_fragment:CM,logdepthbuf_pars_vertex:PM,logdepthbuf_vertex:LM,map_fragment:DM,map_pars_fragment:IM,map_particle_fragment:NM,map_particle_pars_fragment:UM,metalnessmap_fragment:kM,metalnessmap_pars_fragment:FM,morphinstance_vertex:OM,morphcolor_vertex:BM,morphnormal_vertex:zM,morphtarget_pars_vertex:HM,morphtarget_vertex:VM,normal_fragment_begin:GM,normal_fragment_maps:WM,normal_pars_fragment:jM,normal_pars_vertex:XM,normal_vertex:YM,normalmap_pars_fragment:qM,clearcoat_normal_fragment_begin:KM,clearcoat_normal_fragment_maps:$M,clearcoat_pars_fragment:ZM,iridescence_pars_fragment:QM,opaque_fragment:JM,packing:eE,premultiplied_alpha_fragment:tE,project_vertex:nE,dithering_fragment:iE,dithering_pars_fragment:rE,roughnessmap_fragment:sE,roughnessmap_pars_fragment:oE,shadowmap_pars_fragment:aE,shadowmap_pars_vertex:lE,shadowmap_vertex:cE,shadowmask_pars_fragment:uE,skinbase_vertex:dE,skinning_pars_vertex:hE,skinning_vertex:fE,skinnormal_vertex:pE,specularmap_fragment:mE,specularmap_pars_fragment:gE,tonemapping_fragment:_E,tonemapping_pars_fragment:vE,transmission_fragment:yE,transmission_pars_fragment:xE,uv_pars_fragment:SE,uv_pars_vertex:ME,uv_vertex:EE,worldpos_vertex:TE,background_vert:wE,background_frag:AE,backgroundCube_vert:bE,backgroundCube_frag:RE,cube_vert:CE,cube_frag:PE,depth_vert:LE,depth_frag:DE,distanceRGBA_vert:IE,distanceRGBA_frag:NE,equirect_vert:UE,equirect_frag:kE,linedashed_vert:FE,linedashed_frag:OE,meshbasic_vert:BE,meshbasic_frag:zE,meshlambert_vert:HE,meshlambert_frag:VE,meshmatcap_vert:GE,meshmatcap_frag:WE,meshnormal_vert:jE,meshnormal_frag:XE,meshphong_vert:YE,meshphong_frag:qE,meshphysical_vert:KE,meshphysical_frag:$E,meshtoon_vert:ZE,meshtoon_frag:QE,points_vert:JE,points_frag:eT,shadow_vert:tT,shadow_frag:nT,sprite_vert:iT,sprite_frag:rT},Ne={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Oi={basic:{uniforms:Nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Nn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Nn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Nn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new lt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Nn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Nn([Ne.points,Ne.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Nn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Nn([Ne.common,Ne.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Nn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Nn([Ne.sprite,Ne.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:Nn([Ne.common,Ne.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:Nn([Ne.lights,Ne.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Oi.physical={uniforms:Nn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};const cc={r:0,b:0,g:0},ys=new ni,sT=new ft;function oT(o,e,t,i,s,a,c){const u=new lt(0);let h=a===!0?0:1,f,p,g=null,_=0,x=null;function M(U){let I=U.isScene===!0?U.background:null;return I&&I.isTexture&&(I=(U.backgroundBlurriness>0?t:e).get(I)),I}function E(U){let I=!1;const b=M(U);b===null?y(u,h):b&&b.isColor&&(y(b,1),I=!0);const Y=o.xr.getEnvironmentBlendMode();Y==="additive"?i.buffers.color.setClear(0,0,0,1,c):Y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(U,I){const b=M(I);b&&(b.isCubeTexture||b.mapping===Ic)?(p===void 0&&(p=new It(new Cs(1,1,1),new _r({name:"BackgroundCubeMaterial",uniforms:Po(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(Y,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),ys.copy(I.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),p.material.uniforms.envMap.value=b,p.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(sT.makeRotationFromEuler(ys)),p.material.toneMapped=Tt.getTransfer(b.colorSpace)!==Ot,(g!==b||_!==b.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,g=b,_=b.version,x=o.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null)):b&&b.isTexture&&(f===void 0&&(f=new It(new Uc(2,2),new _r({name:"BackgroundMaterial",uniforms:Po(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:mr,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(f)),f.material.uniforms.t2D.value=b,f.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,f.material.toneMapped=Tt.getTransfer(b.colorSpace)!==Ot,b.matrixAutoUpdate===!0&&b.updateMatrix(),f.material.uniforms.uvTransform.value.copy(b.matrix),(g!==b||_!==b.version||x!==o.toneMapping)&&(f.material.needsUpdate=!0,g=b,_=b.version,x=o.toneMapping),f.layers.enableAll(),U.unshift(f,f.geometry,f.material,0,0,null))}function y(U,I){U.getRGB(cc,_0(o)),i.buffers.color.setClear(cc.r,cc.g,cc.b,I,c)}return{getClearColor:function(){return u},setClearColor:function(U,I=1){u.set(U),h=I,y(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(U){h=U,y(u,h)},render:E,addToRenderList:S}}function aT(o,e){const t=o.getParameter(o.MAX_VERTEX_ATTRIBS),i={},s=_(null);let a=s,c=!1;function u(A,F,te,j,fe){let de=!1;const ue=g(j,te,F);a!==ue&&(a=ue,f(a.object)),de=x(A,j,te,fe),de&&M(A,j,te,fe),fe!==null&&e.update(fe,o.ELEMENT_ARRAY_BUFFER),(de||c)&&(c=!1,b(A,F,te,j),fe!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(fe).buffer))}function h(){return o.createVertexArray()}function f(A){return o.bindVertexArray(A)}function p(A){return o.deleteVertexArray(A)}function g(A,F,te){const j=te.wireframe===!0;let fe=i[A.id];fe===void 0&&(fe={},i[A.id]=fe);let de=fe[F.id];de===void 0&&(de={},fe[F.id]=de);let ue=de[j];return ue===void 0&&(ue=_(h()),de[j]=ue),ue}function _(A){const F=[],te=[],j=[];for(let fe=0;fe<t;fe++)F[fe]=0,te[fe]=0,j[fe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:te,attributeDivisors:j,object:A,attributes:{},index:null}}function x(A,F,te,j){const fe=a.attributes,de=F.attributes;let ue=0;const _e=te.getAttributes();for(const H in _e)if(_e[H].location>=0){const he=fe[H];let L=de[H];if(L===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(L=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(L=A.instanceColor)),he===void 0||he.attribute!==L||L&&he.data!==L.data)return!0;ue++}return a.attributesNum!==ue||a.index!==j}function M(A,F,te,j){const fe={},de=F.attributes;let ue=0;const _e=te.getAttributes();for(const H in _e)if(_e[H].location>=0){let he=de[H];he===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(he=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(he=A.instanceColor));const L={};L.attribute=he,he&&he.data&&(L.data=he.data),fe[H]=L,ue++}a.attributes=fe,a.attributesNum=ue,a.index=j}function E(){const A=a.newAttributes;for(let F=0,te=A.length;F<te;F++)A[F]=0}function S(A){y(A,0)}function y(A,F){const te=a.newAttributes,j=a.enabledAttributes,fe=a.attributeDivisors;te[A]=1,j[A]===0&&(o.enableVertexAttribArray(A),j[A]=1),fe[A]!==F&&(o.vertexAttribDivisor(A,F),fe[A]=F)}function U(){const A=a.newAttributes,F=a.enabledAttributes;for(let te=0,j=F.length;te<j;te++)F[te]!==A[te]&&(o.disableVertexAttribArray(te),F[te]=0)}function I(A,F,te,j,fe,de,ue){ue===!0?o.vertexAttribIPointer(A,F,te,fe,de):o.vertexAttribPointer(A,F,te,j,fe,de)}function b(A,F,te,j){E();const fe=j.attributes,de=te.getAttributes(),ue=F.defaultAttributeValues;for(const _e in de){const H=de[_e];if(H.location>=0){let ve=fe[_e];if(ve===void 0&&(_e==="instanceMatrix"&&A.instanceMatrix&&(ve=A.instanceMatrix),_e==="instanceColor"&&A.instanceColor&&(ve=A.instanceColor)),ve!==void 0){const he=ve.normalized,L=ve.itemSize,G=e.get(ve);if(G===void 0)continue;const xe=G.buffer,$=G.type,se=G.bytesPerElement,Se=$===o.INT||$===o.UNSIGNED_INT||ve.gpuType===cf;if(ve.isInterleavedBufferAttribute){const me=ve.data,ie=me.stride,Ce=ve.offset;if(me.isInstancedInterleavedBuffer){for(let re=0;re<H.locationSize;re++)y(H.location+re,me.meshPerAttribute);A.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let re=0;re<H.locationSize;re++)S(H.location+re);o.bindBuffer(o.ARRAY_BUFFER,xe);for(let re=0;re<H.locationSize;re++)I(H.location+re,L/H.locationSize,$,he,ie*se,(Ce+L/H.locationSize*re)*se,Se)}else{if(ve.isInstancedBufferAttribute){for(let me=0;me<H.locationSize;me++)y(H.location+me,ve.meshPerAttribute);A.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let me=0;me<H.locationSize;me++)S(H.location+me);o.bindBuffer(o.ARRAY_BUFFER,xe);for(let me=0;me<H.locationSize;me++)I(H.location+me,L/H.locationSize,$,he,L*se,L/H.locationSize*me*se,Se)}}else if(ue!==void 0){const he=ue[_e];if(he!==void 0)switch(he.length){case 2:o.vertexAttrib2fv(H.location,he);break;case 3:o.vertexAttrib3fv(H.location,he);break;case 4:o.vertexAttrib4fv(H.location,he);break;default:o.vertexAttrib1fv(H.location,he)}}}}U()}function Y(){O();for(const A in i){const F=i[A];for(const te in F){const j=F[te];for(const fe in j)p(j[fe].object),delete j[fe];delete F[te]}delete i[A]}}function P(A){if(i[A.id]===void 0)return;const F=i[A.id];for(const te in F){const j=F[te];for(const fe in j)p(j[fe].object),delete j[fe];delete F[te]}delete i[A.id]}function D(A){for(const F in i){const te=i[F];if(te[A.id]===void 0)continue;const j=te[A.id];for(const fe in j)p(j[fe].object),delete j[fe];delete te[A.id]}}function O(){R(),c=!0,a!==s&&(a=s,f(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:O,resetDefaultState:R,dispose:Y,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:E,enableAttribute:S,disableUnusedAttributes:U}}function lT(o,e,t){let i;function s(f){i=f}function a(f,p){o.drawArrays(i,f,p),t.update(p,i,1)}function c(f,p,g){g!==0&&(o.drawArraysInstanced(i,f,p,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,p,0,g);let x=0;for(let M=0;M<g;M++)x+=p[M];t.update(x,i,1)}function h(f,p,g,_){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<f.length;M++)c(f[M],p[M],_[M]);else{x.multiDrawArraysInstancedWEBGL(i,f,0,p,0,_,0,g);let M=0;for(let E=0;E<g;E++)M+=p[E]*_[E];t.update(M,i,1)}}this.setMode=s,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function cT(o,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");s=o.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(D){return!(D!==mi&&i.convert(D)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(D){const O=D===Fa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==gr&&i.convert(D)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Pi&&!O)}function h(D){if(D==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const p=h(f);p!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);const g=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),M=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),b=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),Y=M>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:x,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:U,maxVaryings:I,maxFragmentUniforms:b,vertexTextures:Y,maxSamples:P}}function uT(o){const e=this;let t=null,i=0,s=!1,a=!1;const c=new Yr,u=new gt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const x=g.length!==0||_||i!==0||s;return s=_,i=g.length,x},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,_){t=p(g,_,0)},this.setState=function(g,_,x){const M=g.clippingPlanes,E=g.clipIntersection,S=g.clipShadows,y=o.get(g);if(!s||M===null||M.length===0||a&&!S)a?p(null):f();else{const U=a?0:i,I=U*4;let b=y.clippingState||null;h.value=b,b=p(M,_,I,x);for(let Y=0;Y!==I;++Y)b[Y]=t[Y];y.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=U}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(g,_,x,M){const E=g!==null?g.length:0;let S=null;if(E!==0){if(S=h.value,M!==!0||S===null){const y=x+E*4,U=_.matrixWorldInverse;u.getNormalMatrix(U),(S===null||S.length<y)&&(S=new Float32Array(y));for(let I=0,b=x;I!==E;++I,b+=4)c.copy(g[I]).applyMatrix4(U,u),c.normal.toArray(S,b),S[b+3]=c.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function dT(o){let e=new WeakMap;function t(c,u){return u===yh?c.mapping=wo:u===xh&&(c.mapping=Ao),c}function i(c){if(c&&c.isTexture){const u=c.mapping;if(u===yh||u===xh)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const f=new MS(h.height);return f.fromEquirectangularTexture(o,c),e.set(c,f),c.addEventListener("dispose",s),t(f.texture,c.mapping)}else return null}}return c}function s(c){const u=c.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}class yf extends y0{constructor(e=-1,t=1,i=1,s=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,c=i+e,u=s+t,h=s-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,c=a+f*this.view.width,u-=p*this.view.offsetY,h=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const vo=4,Vg=[.125,.215,.35,.446,.526,.582],ws=20,Wd=new yf,Gg=new lt;let jd=null,Xd=0,Yd=0,qd=!1;const Es=(1+Math.sqrt(5))/2,po=1/Es,Wg=[new V(-Es,po,0),new V(Es,po,0),new V(-po,0,Es),new V(po,0,Es),new V(0,Es,-po),new V(0,Es,po),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class Kh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){jd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jd,Xd,Yd),this._renderer.xr.enabled=qd,e.scissorTest=!1,uc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wo||e.mapping===Ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Fa,format:mi,colorSpace:On,depthBuffer:!1},s=jg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jg(e,t,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hT(a)),this._blurMaterial=fT(a,e,t)}return s}_compileMaterial(e){const t=new It(this._lodPlanes[0],e);this._renderer.compile(t,Wd)}_sceneToCubeUV(e,t,i,s){const u=new Un(90,1,t,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],p=this._renderer,g=p.autoClear,_=p.toneMapping;p.getClearColor(Gg),p.toneMapping=Zr,p.autoClear=!1;const x=new Bi({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),M=new It(new Cs,x);let E=!1;const S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,E=!0):(x.color.copy(Gg),E=!0);for(let y=0;y<6;y++){const U=y%3;U===0?(u.up.set(0,h[y],0),u.lookAt(f[y],0,0)):U===1?(u.up.set(0,0,h[y]),u.lookAt(0,f[y],0)):(u.up.set(0,h[y],0),u.lookAt(0,0,f[y]));const I=this._cubeSize;uc(s,U*I,y>2?I:0,I,I),p.setRenderTarget(s),E&&p.render(M,u),p.render(e,u)}M.geometry.dispose(),M.material.dispose(),p.toneMapping=_,p.autoClear=g,e.background=S}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===wo||e.mapping===Ao;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xg());const a=s?this._cubemapMaterial:this._equirectMaterial,c=new It(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=e;const h=this._cubeSize;uc(t,0,0,3*h,2*h),i.setRenderTarget(t),i.render(c,Wd)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=Wg[(s-a-1)%Wg.length];this._blur(e,a-1,a,c,u)}t.autoClear=i}_blur(e,t,i,s,a){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,s,"latitudinal",a),this._halfBlur(c,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,c,u){const h=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,g=new It(this._lodPlanes[s],f),_=f.uniforms,x=this._sizeLods[i]-1,M=isFinite(a)?Math.PI/(2*x):2*Math.PI/(2*ws-1),E=a/M,S=isFinite(a)?1+Math.floor(p*E):ws;S>ws&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${ws}`);const y=[];let U=0;for(let D=0;D<ws;++D){const O=D/E,R=Math.exp(-O*O/2);y.push(R),D===0?U+=R:D<S&&(U+=2*R)}for(let D=0;D<y.length;D++)y[D]=y[D]/U;_.envMap.value=e.texture,_.samples.value=S,_.weights.value=y,_.latitudinal.value=c==="latitudinal",u&&(_.poleAxis.value=u);const{_lodMax:I}=this;_.dTheta.value=M,_.mipInt.value=I-i;const b=this._sizeLods[s],Y=3*b*(s>I-vo?s-I+vo:0),P=4*(this._cubeSize-b);uc(t,Y,P,3*b,2*b),h.setRenderTarget(t),h.render(g,Wd)}}function hT(o){const e=[],t=[],i=[];let s=o;const a=o-vo+1+Vg.length;for(let c=0;c<a;c++){const u=Math.pow(2,s);t.push(u);let h=1/u;c>o-vo?h=Vg[c-o+vo-1]:c===0&&(h=0),i.push(h);const f=1/(u-2),p=-f,g=1+f,_=[p,p,g,p,g,g,p,p,g,g,p,g],x=6,M=6,E=3,S=2,y=1,U=new Float32Array(E*M*x),I=new Float32Array(S*M*x),b=new Float32Array(y*M*x);for(let P=0;P<x;P++){const D=P%3*2/3-1,O=P>2?0:-1,R=[D,O,0,D+2/3,O,0,D+2/3,O+1,0,D,O,0,D+2/3,O+1,0,D,O+1,0];U.set(R,E*M*P),I.set(_,S*M*P);const A=[P,P,P,P,P,P];b.set(A,y*M*P)}const Y=new Bn;Y.setAttribute("position",new Fn(U,E)),Y.setAttribute("uv",new Fn(I,S)),Y.setAttribute("faceIndex",new Fn(b,y)),e.push(Y),s>vo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jg(o,e,t){const i=new bs(o,e,t);return i.texture.mapping=Ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uc(o,e,t,i,s){o.viewport.set(e,t,i,s),o.scissor.set(e,t,i,s)}function fT(o,e,t){const i=new Float32Array(ws),s=new V(0,1,0);return new _r({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Xg(){return new _r({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Yg(){return new _r({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function xf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pT(o){let e=new WeakMap,t=null;function i(u){if(u&&u.isTexture){const h=u.mapping,f=h===yh||h===xh,p=h===wo||h===Ao;if(f||p){let g=e.get(u);const _=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return t===null&&(t=new Kh(o)),g=f?t.fromEquirectangular(u,g):t.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return f&&x&&x.height>0||p&&x&&s(x)?(t===null&&(t=new Kh(o)),g=f?t.fromEquirectangular(u):t.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",a),g.texture):null}}}return u}function s(u){let h=0;const f=6;for(let p=0;p<f;p++)u[p]!==void 0&&h++;return h===f}function a(u){const h=u.target;h.removeEventListener("dispose",a);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:c}}function mT(o){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=o.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gT(o,e,t,i){const s={},a=new WeakMap;function c(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const M in _.attributes)e.remove(_.attributes[M]);for(const M in _.morphAttributes){const E=_.morphAttributes[M];for(let S=0,y=E.length;S<y;S++)e.remove(E[S])}_.removeEventListener("dispose",c),delete s[_.id];const x=a.get(_);x&&(e.remove(x),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function u(g,_){return s[_.id]===!0||(_.addEventListener("dispose",c),s[_.id]=!0,t.memory.geometries++),_}function h(g){const _=g.attributes;for(const M in _)e.update(_[M],o.ARRAY_BUFFER);const x=g.morphAttributes;for(const M in x){const E=x[M];for(let S=0,y=E.length;S<y;S++)e.update(E[S],o.ARRAY_BUFFER)}}function f(g){const _=[],x=g.index,M=g.attributes.position;let E=0;if(x!==null){const U=x.array;E=x.version;for(let I=0,b=U.length;I<b;I+=3){const Y=U[I+0],P=U[I+1],D=U[I+2];_.push(Y,P,P,D,D,Y)}}else if(M!==void 0){const U=M.array;E=M.version;for(let I=0,b=U.length/3-1;I<b;I+=3){const Y=I+0,P=I+1,D=I+2;_.push(Y,P,P,D,D,Y)}}else return;const S=new(d0(_)?g0:m0)(_,1);S.version=E;const y=a.get(g);y&&e.remove(y),a.set(g,S)}function p(g){const _=a.get(g);if(_){const x=g.index;x!==null&&_.version<x.version&&f(g)}else f(g);return a.get(g)}return{get:u,update:h,getWireframeAttribute:p}}function _T(o,e,t){let i;function s(_){i=_}let a,c;function u(_){a=_.type,c=_.bytesPerElement}function h(_,x){o.drawElements(i,x,a,_*c),t.update(x,i,1)}function f(_,x,M){M!==0&&(o.drawElementsInstanced(i,x,a,_*c,M),t.update(x,i,M))}function p(_,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,_,0,M);let S=0;for(let y=0;y<M;y++)S+=x[y];t.update(S,i,1)}function g(_,x,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<_.length;y++)f(_[y]/c,x[y],E[y]);else{S.multiDrawElementsInstancedWEBGL(i,x,0,a,_,0,E,0,M);let y=0;for(let U=0;U<M;U++)y+=x[U]*E[U];t.update(y,i,1)}}this.setMode=s,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=p,this.renderMultiDrawInstances=g}function vT(o){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,c,u){switch(t.calls++,c){case o.TRIANGLES:t.triangles+=u*(a/3);break;case o.LINES:t.lines+=u*(a/2);break;case o.LINE_STRIP:t.lines+=u*(a-1);break;case o.LINE_LOOP:t.lines+=u*a;break;case o.POINTS:t.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function yT(o,e,t){const i=new WeakMap,s=new Lt;function a(c,u,h){const f=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0;let _=i.get(u);if(_===void 0||_.count!==g){let A=function(){O.dispose(),i.delete(u),u.removeEventListener("dispose",A)};var x=A;_!==void 0&&_.texture.dispose();const M=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],U=u.morphAttributes.normal||[],I=u.morphAttributes.color||[];let b=0;M===!0&&(b=1),E===!0&&(b=2),S===!0&&(b=3);let Y=u.attributes.position.count*b,P=1;Y>e.maxTextureSize&&(P=Math.ceil(Y/e.maxTextureSize),Y=e.maxTextureSize);const D=new Float32Array(Y*P*4*g),O=new f0(D,Y,P,g);O.type=Pi,O.needsUpdate=!0;const R=b*4;for(let F=0;F<g;F++){const te=y[F],j=U[F],fe=I[F],de=Y*P*4*F;for(let ue=0;ue<te.count;ue++){const _e=ue*R;M===!0&&(s.fromBufferAttribute(te,ue),D[de+_e+0]=s.x,D[de+_e+1]=s.y,D[de+_e+2]=s.z,D[de+_e+3]=0),E===!0&&(s.fromBufferAttribute(j,ue),D[de+_e+4]=s.x,D[de+_e+5]=s.y,D[de+_e+6]=s.z,D[de+_e+7]=0),S===!0&&(s.fromBufferAttribute(fe,ue),D[de+_e+8]=s.x,D[de+_e+9]=s.y,D[de+_e+10]=s.z,D[de+_e+11]=fe.itemSize===4?s.w:1)}}_={count:g,texture:O,size:new it(Y,P)},i.set(u,_),u.addEventListener("dispose",A)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(o,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<f.length;S++)M+=f[S];const E=u.morphTargetsRelative?1:1-M;h.getUniforms().setValue(o,"morphTargetBaseInfluence",E),h.getUniforms().setValue(o,"morphTargetInfluences",f)}h.getUniforms().setValue(o,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:a}}function xT(o,e,t,i){let s=new WeakMap;function a(h){const f=i.render.frame,p=h.geometry,g=e.get(h,p);if(s.get(g)!==f&&(e.update(g),s.set(g,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),s.get(h)!==f&&(t.update(h.instanceMatrix,o.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,o.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){const _=h.skeleton;s.get(_)!==f&&(_.update(),s.set(_,f))}return g}function c(){s=new WeakMap}function u(h){const f=h.target;f.removeEventListener("dispose",u),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:c}}class M0 extends ln{constructor(e,t,i,s,a,c,u,h,f,p=So){if(p!==So&&p!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&p===So&&(i=As),i===void 0&&p===Ro&&(i=bo),super(null,s,a,c,u,h,p,i,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:kn,this.minFilter=h!==void 0?h:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const E0=new ln,qg=new M0(1,1),T0=new f0,w0=new aS,A0=new x0,Kg=[],$g=[],Zg=new Float32Array(16),Qg=new Float32Array(9),Jg=new Float32Array(4);function ko(o,e,t){const i=o[0];if(i<=0||i>0)return o;const s=e*t;let a=Kg[s];if(a===void 0&&(a=new Float32Array(s),Kg[s]=a),e!==0){i.toArray(a,0);for(let c=1,u=0;c!==e;++c)u+=t,o[c].toArray(a,u)}return a}function un(o,e){if(o.length!==e.length)return!1;for(let t=0,i=o.length;t<i;t++)if(o[t]!==e[t])return!1;return!0}function dn(o,e){for(let t=0,i=e.length;t<i;t++)o[t]=e[t]}function kc(o,e){let t=$g[e];t===void 0&&(t=new Int32Array(e),$g[e]=t);for(let i=0;i!==e;++i)t[i]=o.allocateTextureUnit();return t}function ST(o,e){const t=this.cache;t[0]!==e&&(o.uniform1f(this.addr,e),t[0]=e)}function MT(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;o.uniform2fv(this.addr,e),dn(t,e)}}function ET(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;o.uniform3fv(this.addr,e),dn(t,e)}}function TT(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;o.uniform4fv(this.addr,e),dn(t,e)}}function wT(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;o.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,i))return;Jg.set(i),o.uniformMatrix2fv(this.addr,!1,Jg),dn(t,i)}}function AT(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;o.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,i))return;Qg.set(i),o.uniformMatrix3fv(this.addr,!1,Qg),dn(t,i)}}function bT(o,e){const t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;o.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,i))return;Zg.set(i),o.uniformMatrix4fv(this.addr,!1,Zg),dn(t,i)}}function RT(o,e){const t=this.cache;t[0]!==e&&(o.uniform1i(this.addr,e),t[0]=e)}function CT(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;o.uniform2iv(this.addr,e),dn(t,e)}}function PT(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;o.uniform3iv(this.addr,e),dn(t,e)}}function LT(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;o.uniform4iv(this.addr,e),dn(t,e)}}function DT(o,e){const t=this.cache;t[0]!==e&&(o.uniform1ui(this.addr,e),t[0]=e)}function IT(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;o.uniform2uiv(this.addr,e),dn(t,e)}}function NT(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;o.uniform3uiv(this.addr,e),dn(t,e)}}function UT(o,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;o.uniform4uiv(this.addr,e),dn(t,e)}}function kT(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s);let a;this.type===o.SAMPLER_2D_SHADOW?(qg.compareFunction=u0,a=qg):a=E0,t.setTexture2D(e||a,s)}function FT(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||w0,s)}function OT(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||A0,s)}function BT(o,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(o.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||T0,s)}function zT(o){switch(o){case 5126:return ST;case 35664:return MT;case 35665:return ET;case 35666:return TT;case 35674:return wT;case 35675:return AT;case 35676:return bT;case 5124:case 35670:return RT;case 35667:case 35671:return CT;case 35668:case 35672:return PT;case 35669:case 35673:return LT;case 5125:return DT;case 36294:return IT;case 36295:return NT;case 36296:return UT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return FT;case 35680:case 36300:case 36308:case 36293:return OT;case 36289:case 36303:case 36311:case 36292:return BT}}function HT(o,e){o.uniform1fv(this.addr,e)}function VT(o,e){const t=ko(e,this.size,2);o.uniform2fv(this.addr,t)}function GT(o,e){const t=ko(e,this.size,3);o.uniform3fv(this.addr,t)}function WT(o,e){const t=ko(e,this.size,4);o.uniform4fv(this.addr,t)}function jT(o,e){const t=ko(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,t)}function XT(o,e){const t=ko(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,t)}function YT(o,e){const t=ko(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,t)}function qT(o,e){o.uniform1iv(this.addr,e)}function KT(o,e){o.uniform2iv(this.addr,e)}function $T(o,e){o.uniform3iv(this.addr,e)}function ZT(o,e){o.uniform4iv(this.addr,e)}function QT(o,e){o.uniform1uiv(this.addr,e)}function JT(o,e){o.uniform2uiv(this.addr,e)}function e1(o,e){o.uniform3uiv(this.addr,e)}function t1(o,e){o.uniform4uiv(this.addr,e)}function n1(o,e,t){const i=this.cache,s=e.length,a=kc(t,s);un(i,a)||(o.uniform1iv(this.addr,a),dn(i,a));for(let c=0;c!==s;++c)t.setTexture2D(e[c]||E0,a[c])}function i1(o,e,t){const i=this.cache,s=e.length,a=kc(t,s);un(i,a)||(o.uniform1iv(this.addr,a),dn(i,a));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||w0,a[c])}function r1(o,e,t){const i=this.cache,s=e.length,a=kc(t,s);un(i,a)||(o.uniform1iv(this.addr,a),dn(i,a));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||A0,a[c])}function s1(o,e,t){const i=this.cache,s=e.length,a=kc(t,s);un(i,a)||(o.uniform1iv(this.addr,a),dn(i,a));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||T0,a[c])}function o1(o){switch(o){case 5126:return HT;case 35664:return VT;case 35665:return GT;case 35666:return WT;case 35674:return jT;case 35675:return XT;case 35676:return YT;case 5124:case 35670:return qT;case 35667:case 35671:return KT;case 35668:case 35672:return $T;case 35669:case 35673:return ZT;case 5125:return QT;case 36294:return JT;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return s1}}class a1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zT(t.type)}}class l1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}}class c1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,c=s.length;a!==c;++a){const u=s[a];u.setValue(e,t[u.id],i)}}}const Kd=/(\w+)(\])?(\[|\.)?/g;function e_(o,e){o.seq.push(e),o.map[e.id]=e}function u1(o,e,t){const i=o.name,s=i.length;for(Kd.lastIndex=0;;){const a=Kd.exec(i),c=Kd.lastIndex;let u=a[1];const h=a[2]==="]",f=a[3];if(h&&(u=u|0),f===void 0||f==="["&&c+2===s){e_(t,f===void 0?new a1(u,o,e):new l1(u,o,e));break}else{let g=t.map[u];g===void 0&&(g=new c1(u),e_(t,g)),t=g}}}class bc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=e.getActiveUniform(t,s),c=e.getUniformLocation(t,a.name);u1(a,c,this)}}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,c=t.length;a!==c;++a){const u=t[a],h=i[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const c=e[s];c.id in t&&i.push(c)}return i}}function t_(o,e,t){const i=o.createShader(e);return o.shaderSource(i,t),o.compileShader(i),i}const d1=37297;let h1=0;function f1(o,e){const t=o.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=s;c<a;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const n_=new gt;function p1(o){Tt._getMatrix(n_,Tt.workingColorSpace,o);const e=`mat3( ${n_.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(o)){case Nc:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function i_(o,e,t){const i=o.getShaderParameter(e,o.COMPILE_STATUS),s=o.getShaderInfoLog(e).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+f1(o.getShaderSource(e),c)}else return s}function m1(o,e){const t=p1(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g1(o,e){let t;switch(e){case vx:t="Linear";break;case yx:t="Reinhard";break;case xx:t="Cineon";break;case $_:t="ACESFilmic";break;case Mx:t="AgX";break;case Ex:t="Neutral";break;case Sx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+o+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dc=new V;function _1(){Tt.getLuminanceCoefficients(dc);const o=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function y1(o){const e=[];for(const t in o){const i=o[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x1(o,e){const t={},i=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=o.getActiveAttrib(e,s),c=a.name;let u=1;a.type===o.FLOAT_MAT2&&(u=2),a.type===o.FLOAT_MAT3&&(u=3),a.type===o.FLOAT_MAT4&&(u=4),t[c]={type:a.type,location:o.getAttribLocation(e,c),locationSize:u}}return t}function Ca(o){return o!==""}function r_(o,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function s_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(o){return o.replace(S1,E1)}const M1=new Map;function E1(o,e){let t=_t[e];if(t===void 0){const i=M1.get(e);if(i!==void 0)t=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $h(t)}const T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o_(o){return o.replace(T1,w1)}function w1(o,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function a_(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A1(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Y_?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===q_?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===lr&&(e="SHADOWMAP_TYPE_VSM"),e}function b1(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case wo:case Ao:e="ENVMAP_TYPE_CUBE";break;case Ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R1(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ao:e="ENVMAP_MODE_REFRACTION";break}return e}function C1(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case K_:e="ENVMAP_BLENDING_MULTIPLY";break;case gx:e="ENVMAP_BLENDING_MIX";break;case _x:e="ENVMAP_BLENDING_ADD";break}return e}function P1(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function L1(o,e,t,i){const s=o.getContext(),a=t.defines;let c=t.vertexShader,u=t.fragmentShader;const h=A1(t),f=b1(t),p=R1(t),g=C1(t),_=P1(t),x=v1(t),M=y1(a),E=s.createProgram();let S,y,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ca).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ca).join(`
`),y.length>0&&(y+=`
`)):(S=[a_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),y=[a_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zr?"#define TONE_MAPPING":"",t.toneMapping!==Zr?_t.tonemapping_pars_fragment:"",t.toneMapping!==Zr?g1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,m1("linearToOutputTexel",t.outputColorSpace),_1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ca).join(`
`)),c=$h(c),c=r_(c,t),c=s_(c,t),u=$h(u),u=r_(u,t),u=s_(u,t),c=o_(c),u=o_(u),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===xg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const I=U+S+c,b=U+y+u,Y=t_(s,s.VERTEX_SHADER,I),P=t_(s,s.FRAGMENT_SHADER,b);s.attachShader(E,Y),s.attachShader(E,P),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function D(F){if(o.debug.checkShaderErrors){const te=s.getProgramInfoLog(E).trim(),j=s.getShaderInfoLog(Y).trim(),fe=s.getShaderInfoLog(P).trim();let de=!0,ue=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(de=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,E,Y,P);else{const _e=i_(s,Y,"vertex"),H=i_(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+te+`
`+_e+`
`+H)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(j===""||fe==="")&&(ue=!1);ue&&(F.diagnostics={runnable:de,programLog:te,vertexShader:{log:j,prefix:S},fragmentShader:{log:fe,prefix:y}})}s.deleteShader(Y),s.deleteShader(P),O=new bc(s,E),R=x1(s,E)}let O;this.getUniforms=function(){return O===void 0&&D(this),O};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(E,d1)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h1++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=Y,this.fragmentShader=P,this}let D1=0;class I1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new N1(e),t.set(e,i)),i}}class N1{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}}function U1(o,e,t,i,s,a,c){const u=new _f,h=new I1,f=new Set,p=[],g=s.logarithmicDepthBuffer,_=s.vertexTextures;let x=s.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(R){return f.add(R),R===0?"uv":`uv${R}`}function S(R,A,F,te,j){const fe=te.fog,de=j.geometry,ue=R.isMeshStandardMaterial?te.environment:null,_e=(R.isMeshStandardMaterial?t:e).get(R.envMap||ue),H=_e&&_e.mapping===Ic?_e.image.height:null,ve=M[R.type];R.precision!==null&&(x=s.getMaxPrecision(R.precision),x!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",x,"instead."));const he=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,L=he!==void 0?he.length:0;let G=0;de.morphAttributes.position!==void 0&&(G=1),de.morphAttributes.normal!==void 0&&(G=2),de.morphAttributes.color!==void 0&&(G=3);let xe,$,se,Se;if(ve){const wt=Oi[ve];xe=wt.vertexShader,$=wt.fragmentShader}else xe=R.vertexShader,$=R.fragmentShader,h.update(R),se=h.getVertexShaderID(R),Se=h.getFragmentShaderID(R);const me=o.getRenderTarget(),ie=o.state.buffers.depth.getReversed(),Ce=j.isInstancedMesh===!0,re=j.isBatchedMesh===!0,Oe=!!R.map,Be=!!R.matcap,vt=!!_e,X=!!R.aoMap,Ft=!!R.lightMap,rt=!!R.bumpMap,Je=!!R.normalMap,Ve=!!R.displacementMap,pt=!!R.emissiveMap,Ue=!!R.metalnessMap,N=!!R.roughnessMap,w=R.anisotropy>0,Q=R.clearcoat>0,pe=R.dispersion>0,ye=R.iridescence>0,ce=R.sheen>0,De=R.transmission>0,J=w&&!!R.anisotropyMap,be=Q&&!!R.clearcoatMap,dt=Q&&!!R.clearcoatNormalMap,we=Q&&!!R.clearcoatRoughnessMap,He=ye&&!!R.iridescenceMap,Qe=ye&&!!R.iridescenceThicknessMap,nt=ce&&!!R.sheenColorMap,We=ce&&!!R.sheenRoughnessMap,yt=!!R.specularMap,ct=!!R.specularColorMap,Dt=!!R.specularIntensityMap,q=De&&!!R.transmissionMap,Ie=De&&!!R.thicknessMap,ge=!!R.gradientMap,Me=!!R.alphaMap,Fe=R.alphaTest>0,ke=!!R.alphaHash,ut=!!R.extensions;let Vt=Zr;R.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Vt=o.toneMapping);const tn={shaderID:ve,shaderType:R.type,shaderName:R.name,vertexShader:xe,fragmentShader:$,defines:R.defines,customVertexShaderID:se,customFragmentShaderID:Se,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:x,batching:re,batchingColor:re&&j._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&j.instanceColor!==null,instancingMorph:Ce&&j.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:me===null?o.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:On,alphaToCoverage:!!R.alphaToCoverage,map:Oe,matcap:Be,envMap:vt,envMapMode:vt&&_e.mapping,envMapCubeUVHeight:H,aoMap:X,lightMap:Ft,bumpMap:rt,normalMap:Je,displacementMap:_&&Ve,emissiveMap:pt,normalMapObjectSpace:Je&&R.normalMapType===Cx,normalMapTangentSpace:Je&&R.normalMapType===c0,metalnessMap:Ue,roughnessMap:N,anisotropy:w,anisotropyMap:J,clearcoat:Q,clearcoatMap:be,clearcoatNormalMap:dt,clearcoatRoughnessMap:we,dispersion:pe,iridescence:ye,iridescenceMap:He,iridescenceThicknessMap:Qe,sheen:ce,sheenColorMap:nt,sheenRoughnessMap:We,specularMap:yt,specularColorMap:ct,specularIntensityMap:Dt,transmission:De,transmissionMap:q,thicknessMap:Ie,gradientMap:ge,opaque:R.transparent===!1&&R.blending===xo&&R.alphaToCoverage===!1,alphaMap:Me,alphaTest:Fe,alphaHash:ke,combine:R.combine,mapUv:Oe&&E(R.map.channel),aoMapUv:X&&E(R.aoMap.channel),lightMapUv:Ft&&E(R.lightMap.channel),bumpMapUv:rt&&E(R.bumpMap.channel),normalMapUv:Je&&E(R.normalMap.channel),displacementMapUv:Ve&&E(R.displacementMap.channel),emissiveMapUv:pt&&E(R.emissiveMap.channel),metalnessMapUv:Ue&&E(R.metalnessMap.channel),roughnessMapUv:N&&E(R.roughnessMap.channel),anisotropyMapUv:J&&E(R.anisotropyMap.channel),clearcoatMapUv:be&&E(R.clearcoatMap.channel),clearcoatNormalMapUv:dt&&E(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&E(R.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&E(R.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&E(R.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&E(R.sheenColorMap.channel),sheenRoughnessMapUv:We&&E(R.sheenRoughnessMap.channel),specularMapUv:yt&&E(R.specularMap.channel),specularColorMapUv:ct&&E(R.specularColorMap.channel),specularIntensityMapUv:Dt&&E(R.specularIntensityMap.channel),transmissionMapUv:q&&E(R.transmissionMap.channel),thicknessMapUv:Ie&&E(R.thicknessMap.channel),alphaMapUv:Me&&E(R.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(Je||w),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!de.attributes.uv&&(Oe||Me),fog:!!fe,useFog:R.fog===!0,fogExp2:!!fe&&fe.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:ie,skinning:j.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:G,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:R.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Oe&&R.map.isVideoTexture===!0&&Tt.getTransfer(R.map.colorSpace)===Ot,decodeVideoTextureEmissive:pt&&R.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(R.emissiveMap.colorSpace)===Ot,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===pi,flipSided:R.side===Rn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ut&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&R.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return tn.vertexUv1s=f.has(1),tn.vertexUv2s=f.has(2),tn.vertexUv3s=f.has(3),f.clear(),tn}function y(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const F in R.defines)A.push(F),A.push(R.defines[F]);return R.isRawShaderMaterial===!1&&(U(A,R),I(A,R),A.push(o.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function U(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function I(R,A){u.disableAll(),A.supportsVertexTextures&&u.enable(0),A.instancing&&u.enable(1),A.instancingColor&&u.enable(2),A.instancingMorph&&u.enable(3),A.matcap&&u.enable(4),A.envMap&&u.enable(5),A.normalMapObjectSpace&&u.enable(6),A.normalMapTangentSpace&&u.enable(7),A.clearcoat&&u.enable(8),A.iridescence&&u.enable(9),A.alphaTest&&u.enable(10),A.vertexColors&&u.enable(11),A.vertexAlphas&&u.enable(12),A.vertexUv1s&&u.enable(13),A.vertexUv2s&&u.enable(14),A.vertexUv3s&&u.enable(15),A.vertexTangents&&u.enable(16),A.anisotropy&&u.enable(17),A.alphaHash&&u.enable(18),A.batching&&u.enable(19),A.dispersion&&u.enable(20),A.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),A.fog&&u.enable(0),A.useFog&&u.enable(1),A.flatShading&&u.enable(2),A.logarithmicDepthBuffer&&u.enable(3),A.reverseDepthBuffer&&u.enable(4),A.skinning&&u.enable(5),A.morphTargets&&u.enable(6),A.morphNormals&&u.enable(7),A.morphColors&&u.enable(8),A.premultipliedAlpha&&u.enable(9),A.shadowMapEnabled&&u.enable(10),A.doubleSided&&u.enable(11),A.flipSided&&u.enable(12),A.useDepthPacking&&u.enable(13),A.dithering&&u.enable(14),A.transmission&&u.enable(15),A.sheen&&u.enable(16),A.opaque&&u.enable(17),A.pointsUvs&&u.enable(18),A.decodeVideoTexture&&u.enable(19),A.decodeVideoTextureEmissive&&u.enable(20),A.alphaToCoverage&&u.enable(21),R.push(u.mask)}function b(R){const A=M[R.type];let F;if(A){const te=Oi[A];F=v0.clone(te.uniforms)}else F=R.uniforms;return F}function Y(R,A){let F;for(let te=0,j=p.length;te<j;te++){const fe=p[te];if(fe.cacheKey===A){F=fe,++F.usedTimes;break}}return F===void 0&&(F=new L1(o,A,R,a),p.push(F)),F}function P(R){if(--R.usedTimes===0){const A=p.indexOf(R);p[A]=p[p.length-1],p.pop(),R.destroy()}}function D(R){h.remove(R)}function O(){h.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:b,acquireProgram:Y,releaseProgram:P,releaseShaderCache:D,programs:p,dispose:O}}function k1(){let o=new WeakMap;function e(c){return o.has(c)}function t(c){let u=o.get(c);return u===void 0&&(u={},o.set(c,u)),u}function i(c){o.delete(c)}function s(c,u,h){o.get(c)[u]=h}function a(){o=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function F1(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function l_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function c_(){const o=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function c(g,_,x,M,E,S){let y=o[e];return y===void 0?(y={id:g.id,object:g,geometry:_,material:x,groupOrder:M,renderOrder:g.renderOrder,z:E,group:S},o[e]=y):(y.id=g.id,y.object=g,y.geometry=_,y.material=x,y.groupOrder=M,y.renderOrder=g.renderOrder,y.z=E,y.group=S),e++,y}function u(g,_,x,M,E,S){const y=c(g,_,x,M,E,S);x.transmission>0?i.push(y):x.transparent===!0?s.push(y):t.push(y)}function h(g,_,x,M,E,S){const y=c(g,_,x,M,E,S);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function f(g,_){t.length>1&&t.sort(g||F1),i.length>1&&i.sort(_||l_),s.length>1&&s.sort(_||l_)}function p(){for(let g=e,_=o.length;g<_;g++){const x=o[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:u,unshift:h,finish:p,sort:f}}function O1(){let o=new WeakMap;function e(i,s){const a=o.get(i);let c;return a===void 0?(c=new c_,o.set(i,[c])):s>=a.length?(c=new c_,a.push(c)):c=a[s],c}function t(){o=new WeakMap}return{get:e,dispose:t}}function B1(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new lt};break;case"SpotLight":t={position:new V,direction:new V,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new V,halfWidth:new V,halfHeight:new V};break}return o[e.id]=t,t}}}function z1(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=t,t}}}let H1=0;function V1(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function G1(o){const e=new B1,t=z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new V);const s=new V,a=new ft,c=new ft;function u(f){let p=0,g=0,_=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let x=0,M=0,E=0,S=0,y=0,U=0,I=0,b=0,Y=0,P=0,D=0;f.sort(V1);for(let R=0,A=f.length;R<A;R++){const F=f[R],te=F.color,j=F.intensity,fe=F.distance,de=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=te.r*j,g+=te.g*j,_+=te.b*j;else if(F.isLightProbe){for(let ue=0;ue<9;ue++)i.probe[ue].addScaledVector(F.sh.coefficients[ue],j);D++}else if(F.isDirectionalLight){const ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const _e=F.shadow,H=t.get(F);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,i.directionalShadow[x]=H,i.directionalShadowMap[x]=de,i.directionalShadowMatrix[x]=F.shadow.matrix,U++}i.directional[x]=ue,x++}else if(F.isSpotLight){const ue=e.get(F);ue.position.setFromMatrixPosition(F.matrixWorld),ue.color.copy(te).multiplyScalar(j),ue.distance=fe,ue.coneCos=Math.cos(F.angle),ue.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ue.decay=F.decay,i.spot[E]=ue;const _e=F.shadow;if(F.map&&(i.spotLightMap[Y]=F.map,Y++,_e.updateMatrices(F),F.castShadow&&P++),i.spotLightMatrix[E]=_e.matrix,F.castShadow){const H=t.get(F);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,i.spotShadow[E]=H,i.spotShadowMap[E]=de,b++}E++}else if(F.isRectAreaLight){const ue=e.get(F);ue.color.copy(te).multiplyScalar(j),ue.halfWidth.set(F.width*.5,0,0),ue.halfHeight.set(0,F.height*.5,0),i.rectArea[S]=ue,S++}else if(F.isPointLight){const ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),ue.distance=F.distance,ue.decay=F.decay,F.castShadow){const _e=F.shadow,H=t.get(F);H.shadowIntensity=_e.intensity,H.shadowBias=_e.bias,H.shadowNormalBias=_e.normalBias,H.shadowRadius=_e.radius,H.shadowMapSize=_e.mapSize,H.shadowCameraNear=_e.camera.near,H.shadowCameraFar=_e.camera.far,i.pointShadow[M]=H,i.pointShadowMap[M]=de,i.pointShadowMatrix[M]=F.shadow.matrix,I++}i.point[M]=ue,M++}else if(F.isHemisphereLight){const ue=e.get(F);ue.skyColor.copy(F.color).multiplyScalar(j),ue.groundColor.copy(F.groundColor).multiplyScalar(j),i.hemi[y]=ue,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=g,i.ambient[2]=_;const O=i.hash;(O.directionalLength!==x||O.pointLength!==M||O.spotLength!==E||O.rectAreaLength!==S||O.hemiLength!==y||O.numDirectionalShadows!==U||O.numPointShadows!==I||O.numSpotShadows!==b||O.numSpotMaps!==Y||O.numLightProbes!==D)&&(i.directional.length=x,i.spot.length=E,i.rectArea.length=S,i.point.length=M,i.hemi.length=y,i.directionalShadow.length=U,i.directionalShadowMap.length=U,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=U,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=b+Y-P,i.spotLightMap.length=Y,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,O.directionalLength=x,O.pointLength=M,O.spotLength=E,O.rectAreaLength=S,O.hemiLength=y,O.numDirectionalShadows=U,O.numPointShadows=I,O.numSpotShadows=b,O.numSpotMaps=Y,O.numLightProbes=D,i.version=H1++)}function h(f,p){let g=0,_=0,x=0,M=0,E=0;const S=p.matrixWorldInverse;for(let y=0,U=f.length;y<U;y++){const I=f[y];if(I.isDirectionalLight){const b=i.directional[g];b.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(S),g++}else if(I.isSpotLight){const b=i.spot[x];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(S),b.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(S),x++}else if(I.isRectAreaLight){const b=i.rectArea[M];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(S),c.identity(),a.copy(I.matrixWorld),a.premultiply(S),c.extractRotation(a),b.halfWidth.set(I.width*.5,0,0),b.halfHeight.set(0,I.height*.5,0),b.halfWidth.applyMatrix4(c),b.halfHeight.applyMatrix4(c),M++}else if(I.isPointLight){const b=i.point[_];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(S),_++}else if(I.isHemisphereLight){const b=i.hemi[E];b.direction.setFromMatrixPosition(I.matrixWorld),b.direction.transformDirection(S),E++}}}return{setup:u,setupView:h,state:i}}function u_(o){const e=new G1(o),t=[],i=[];function s(p){f.camera=p,t.length=0,i.length=0}function a(p){t.push(p)}function c(p){i.push(p)}function u(){e.setup(t)}function h(p){e.setupView(t,p)}const f={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:f,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:c}}function W1(o){let e=new WeakMap;function t(s,a=0){const c=e.get(s);let u;return c===void 0?(u=new u_(o),e.set(s,[u])):a>=c.length?(u=new u_(o),c.push(u)):u=c[a],u}function i(){e=new WeakMap}return{get:t,dispose:i}}class j1 extends zi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class X1 extends zi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function K1(o,e,t){let i=new vf;const s=new it,a=new it,c=new Lt,u=new j1({depthPacking:Rx}),h=new X1,f={},p=t.maxTextureSize,g={[mr]:Rn,[Rn]:mr,[pi]:pi},_=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Y1,fragmentShader:q1}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const M=new Bn;M.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new It(M,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Y_;let y=this.type;this.render=function(P,D,O){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;const R=o.getRenderTarget(),A=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),te=o.state;te.setBlending($r),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const j=y!==lr&&this.type===lr,fe=y===lr&&this.type!==lr;for(let de=0,ue=P.length;de<ue;de++){const _e=P[de],H=_e.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",_e,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ve=H.getFrameExtents();if(s.multiply(ve),a.copy(H.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/ve.x),s.x=a.x*ve.x,H.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/ve.y),s.y=a.y*ve.y,H.mapSize.y=a.y)),H.map===null||j===!0||fe===!0){const L=this.type!==lr?{minFilter:kn,magFilter:kn}:{};H.map!==null&&H.map.dispose(),H.map=new bs(s.x,s.y,L),H.map.texture.name=_e.name+".shadowMap",H.camera.updateProjectionMatrix()}o.setRenderTarget(H.map),o.clear();const he=H.getViewportCount();for(let L=0;L<he;L++){const G=H.getViewport(L);c.set(a.x*G.x,a.y*G.y,a.x*G.z,a.y*G.w),te.viewport(c),H.updateMatrices(_e,L),i=H.getFrustum(),b(D,O,H.camera,_e,this.type)}H.isPointLightShadow!==!0&&this.type===lr&&U(H,O),H.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(R,A,F)};function U(P,D){const O=e.update(E);_.defines.VSM_SAMPLES!==P.blurSamples&&(_.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new bs(s.x,s.y)),_.uniforms.shadow_pass.value=P.map.texture,_.uniforms.resolution.value=P.mapSize,_.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(D,null,O,_,E,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(D,null,O,x,E,null)}function I(P,D,O,R){let A=null;const F=O.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(F!==void 0)A=F;else if(A=O.isPointLight===!0?h:u,o.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const te=A.uuid,j=D.uuid;let fe=f[te];fe===void 0&&(fe={},f[te]=fe);let de=fe[j];de===void 0&&(de=A.clone(),fe[j]=de,D.addEventListener("dispose",Y)),A=de}if(A.visible=D.visible,A.wireframe=D.wireframe,R===lr?A.side=D.shadowSide!==null?D.shadowSide:D.side:A.side=D.shadowSide!==null?D.shadowSide:g[D.side],A.alphaMap=D.alphaMap,A.alphaTest=D.alphaTest,A.map=D.map,A.clipShadows=D.clipShadows,A.clippingPlanes=D.clippingPlanes,A.clipIntersection=D.clipIntersection,A.displacementMap=D.displacementMap,A.displacementScale=D.displacementScale,A.displacementBias=D.displacementBias,A.wireframeLinewidth=D.wireframeLinewidth,A.linewidth=D.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const te=o.properties.get(A);te.light=O}return A}function b(P,D,O,R,A){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&A===lr)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,P.matrixWorld);const j=e.update(P),fe=P.material;if(Array.isArray(fe)){const de=j.groups;for(let ue=0,_e=de.length;ue<_e;ue++){const H=de[ue],ve=fe[H.materialIndex];if(ve&&ve.visible){const he=I(P,ve,R,A);P.onBeforeShadow(o,P,D,O,j,he,H),o.renderBufferDirect(O,null,j,he,P,H),P.onAfterShadow(o,P,D,O,j,he,H)}}}else if(fe.visible){const de=I(P,fe,R,A);P.onBeforeShadow(o,P,D,O,j,de,null),o.renderBufferDirect(O,null,j,de,P,null),P.onAfterShadow(o,P,D,O,j,de,null)}}const te=P.children;for(let j=0,fe=te.length;j<fe;j++)b(te[j],D,O,R,A)}function Y(P){P.target.removeEventListener("dispose",Y);for(const O in f){const R=f[O],A=P.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const $1={[hh]:fh,[ph]:_h,[mh]:vh,[To]:gh,[fh]:hh,[_h]:ph,[vh]:mh,[gh]:To};function Z1(o,e){function t(){let q=!1;const Ie=new Lt;let ge=null;const Me=new Lt(0,0,0,0);return{setMask:function(Fe){ge!==Fe&&!q&&(o.colorMask(Fe,Fe,Fe,Fe),ge=Fe)},setLocked:function(Fe){q=Fe},setClear:function(Fe,ke,ut,Vt,tn){tn===!0&&(Fe*=Vt,ke*=Vt,ut*=Vt),Ie.set(Fe,ke,ut,Vt),Me.equals(Ie)===!1&&(o.clearColor(Fe,ke,ut,Vt),Me.copy(Ie))},reset:function(){q=!1,ge=null,Me.set(-1,0,0,0)}}}function i(){let q=!1,Ie=!1,ge=null,Me=null,Fe=null;return{setReversed:function(ke){if(Ie!==ke){const ut=e.get("EXT_clip_control");Ie?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);const Vt=Fe;Fe=null,this.setClear(Vt)}Ie=ke},getReversed:function(){return Ie},setTest:function(ke){ke?me(o.DEPTH_TEST):ie(o.DEPTH_TEST)},setMask:function(ke){ge!==ke&&!q&&(o.depthMask(ke),ge=ke)},setFunc:function(ke){if(Ie&&(ke=$1[ke]),Me!==ke){switch(ke){case hh:o.depthFunc(o.NEVER);break;case fh:o.depthFunc(o.ALWAYS);break;case ph:o.depthFunc(o.LESS);break;case To:o.depthFunc(o.LEQUAL);break;case mh:o.depthFunc(o.EQUAL);break;case gh:o.depthFunc(o.GEQUAL);break;case _h:o.depthFunc(o.GREATER);break;case vh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Me=ke}},setLocked:function(ke){q=ke},setClear:function(ke){Fe!==ke&&(Ie&&(ke=1-ke),o.clearDepth(ke),Fe=ke)},reset:function(){q=!1,ge=null,Me=null,Fe=null,Ie=!1}}}function s(){let q=!1,Ie=null,ge=null,Me=null,Fe=null,ke=null,ut=null,Vt=null,tn=null;return{setTest:function(wt){q||(wt?me(o.STENCIL_TEST):ie(o.STENCIL_TEST))},setMask:function(wt){Ie!==wt&&!q&&(o.stencilMask(wt),Ie=wt)},setFunc:function(wt,zn,Cn){(ge!==wt||Me!==zn||Fe!==Cn)&&(o.stencilFunc(wt,zn,Cn),ge=wt,Me=zn,Fe=Cn)},setOp:function(wt,zn,Cn){(ke!==wt||ut!==zn||Vt!==Cn)&&(o.stencilOp(wt,zn,Cn),ke=wt,ut=zn,Vt=Cn)},setLocked:function(wt){q=wt},setClear:function(wt){tn!==wt&&(o.clearStencil(wt),tn=wt)},reset:function(){q=!1,Ie=null,ge=null,Me=null,Fe=null,ke=null,ut=null,Vt=null,tn=null}}}const a=new t,c=new i,u=new s,h=new WeakMap,f=new WeakMap;let p={},g={},_=new WeakMap,x=[],M=null,E=!1,S=null,y=null,U=null,I=null,b=null,Y=null,P=null,D=new lt(0,0,0),O=0,R=!1,A=null,F=null,te=null,j=null,fe=null;const de=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,_e=0;const H=o.getParameter(o.VERSION);H.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(H)[1]),ue=_e>=1):H.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ue=_e>=2);let ve=null,he={};const L=o.getParameter(o.SCISSOR_BOX),G=o.getParameter(o.VIEWPORT),xe=new Lt().fromArray(L),$=new Lt().fromArray(G);function se(q,Ie,ge,Me){const Fe=new Uint8Array(4),ke=o.createTexture();o.bindTexture(q,ke),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ut=0;ut<ge;ut++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(Ie,0,o.RGBA,1,1,Me,0,o.RGBA,o.UNSIGNED_BYTE,Fe):o.texImage2D(Ie+ut,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Fe);return ke}const Se={};Se[o.TEXTURE_2D]=se(o.TEXTURE_2D,o.TEXTURE_2D,1),Se[o.TEXTURE_CUBE_MAP]=se(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[o.TEXTURE_2D_ARRAY]=se(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Se[o.TEXTURE_3D]=se(o.TEXTURE_3D,o.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),me(o.DEPTH_TEST),c.setFunc(To),rt(!1),Je(dg),me(o.CULL_FACE),X($r);function me(q){p[q]!==!0&&(o.enable(q),p[q]=!0)}function ie(q){p[q]!==!1&&(o.disable(q),p[q]=!1)}function Ce(q,Ie){return g[q]!==Ie?(o.bindFramebuffer(q,Ie),g[q]=Ie,q===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Ie),q===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Ie),!0):!1}function re(q,Ie){let ge=x,Me=!1;if(q){ge=_.get(Ie),ge===void 0&&(ge=[],_.set(Ie,ge));const Fe=q.textures;if(ge.length!==Fe.length||ge[0]!==o.COLOR_ATTACHMENT0){for(let ke=0,ut=Fe.length;ke<ut;ke++)ge[ke]=o.COLOR_ATTACHMENT0+ke;ge.length=Fe.length,Me=!0}}else ge[0]!==o.BACK&&(ge[0]=o.BACK,Me=!0);Me&&o.drawBuffers(ge)}function Oe(q){return M!==q?(o.useProgram(q),M=q,!0):!1}const Be={[Ts]:o.FUNC_ADD,[Jy]:o.FUNC_SUBTRACT,[ex]:o.FUNC_REVERSE_SUBTRACT};Be[tx]=o.MIN,Be[nx]=o.MAX;const vt={[ix]:o.ZERO,[rx]:o.ONE,[sx]:o.SRC_COLOR,[uh]:o.SRC_ALPHA,[dx]:o.SRC_ALPHA_SATURATE,[cx]:o.DST_COLOR,[ax]:o.DST_ALPHA,[ox]:o.ONE_MINUS_SRC_COLOR,[dh]:o.ONE_MINUS_SRC_ALPHA,[ux]:o.ONE_MINUS_DST_COLOR,[lx]:o.ONE_MINUS_DST_ALPHA,[hx]:o.CONSTANT_COLOR,[fx]:o.ONE_MINUS_CONSTANT_COLOR,[px]:o.CONSTANT_ALPHA,[mx]:o.ONE_MINUS_CONSTANT_ALPHA};function X(q,Ie,ge,Me,Fe,ke,ut,Vt,tn,wt){if(q===$r){E===!0&&(ie(o.BLEND),E=!1);return}if(E===!1&&(me(o.BLEND),E=!0),q!==Qy){if(q!==S||wt!==R){if((y!==Ts||b!==Ts)&&(o.blendEquation(o.FUNC_ADD),y=Ts,b=Ts),wt)switch(q){case xo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case hg:o.blendFunc(o.ONE,o.ONE);break;case fg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case pg:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case xo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case hg:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case fg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case pg:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}U=null,I=null,Y=null,P=null,D.set(0,0,0),O=0,S=q,R=wt}return}Fe=Fe||Ie,ke=ke||ge,ut=ut||Me,(Ie!==y||Fe!==b)&&(o.blendEquationSeparate(Be[Ie],Be[Fe]),y=Ie,b=Fe),(ge!==U||Me!==I||ke!==Y||ut!==P)&&(o.blendFuncSeparate(vt[ge],vt[Me],vt[ke],vt[ut]),U=ge,I=Me,Y=ke,P=ut),(Vt.equals(D)===!1||tn!==O)&&(o.blendColor(Vt.r,Vt.g,Vt.b,tn),D.copy(Vt),O=tn),S=q,R=!1}function Ft(q,Ie){q.side===pi?ie(o.CULL_FACE):me(o.CULL_FACE);let ge=q.side===Rn;Ie&&(ge=!ge),rt(ge),q.blending===xo&&q.transparent===!1?X($r):X(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),c.setFunc(q.depthFunc),c.setTest(q.depthTest),c.setMask(q.depthWrite),a.setMask(q.colorWrite);const Me=q.stencilWrite;u.setTest(Me),Me&&(u.setMask(q.stencilWriteMask),u.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),u.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),pt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?me(o.SAMPLE_ALPHA_TO_COVERAGE):ie(o.SAMPLE_ALPHA_TO_COVERAGE)}function rt(q){A!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),A=q)}function Je(q){q!==$y?(me(o.CULL_FACE),q!==F&&(q===dg?o.cullFace(o.BACK):q===Zy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):ie(o.CULL_FACE),F=q}function Ve(q){q!==te&&(ue&&o.lineWidth(q),te=q)}function pt(q,Ie,ge){q?(me(o.POLYGON_OFFSET_FILL),(j!==Ie||fe!==ge)&&(o.polygonOffset(Ie,ge),j=Ie,fe=ge)):ie(o.POLYGON_OFFSET_FILL)}function Ue(q){q?me(o.SCISSOR_TEST):ie(o.SCISSOR_TEST)}function N(q){q===void 0&&(q=o.TEXTURE0+de-1),ve!==q&&(o.activeTexture(q),ve=q)}function w(q,Ie,ge){ge===void 0&&(ve===null?ge=o.TEXTURE0+de-1:ge=ve);let Me=he[ge];Me===void 0&&(Me={type:void 0,texture:void 0},he[ge]=Me),(Me.type!==q||Me.texture!==Ie)&&(ve!==ge&&(o.activeTexture(ge),ve=ge),o.bindTexture(q,Ie||Se[q]),Me.type=q,Me.texture=Ie)}function Q(){const q=he[ve];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function pe(){try{o.compressedTexImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ye(){try{o.compressedTexImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ce(){try{o.texSubImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(){try{o.texSubImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function J(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function be(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{o.texStorage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function we(){try{o.texStorage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function He(){try{o.texImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Qe(){try{o.texImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nt(q){xe.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),xe.copy(q))}function We(q){$.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),$.copy(q))}function yt(q,Ie){let ge=f.get(Ie);ge===void 0&&(ge=new WeakMap,f.set(Ie,ge));let Me=ge.get(q);Me===void 0&&(Me=o.getUniformBlockIndex(Ie,q.name),ge.set(q,Me))}function ct(q,Ie){const Me=f.get(Ie).get(q);h.get(Ie)!==Me&&(o.uniformBlockBinding(Ie,Me,q.__bindingPointIndex),h.set(Ie,Me))}function Dt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),c.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),p={},ve=null,he={},g={},_=new WeakMap,x=[],M=null,E=!1,S=null,y=null,U=null,I=null,b=null,Y=null,P=null,D=new lt(0,0,0),O=0,R=!1,A=null,F=null,te=null,j=null,fe=null,xe.set(0,0,o.canvas.width,o.canvas.height),$.set(0,0,o.canvas.width,o.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:me,disable:ie,bindFramebuffer:Ce,drawBuffers:re,useProgram:Oe,setBlending:X,setMaterial:Ft,setFlipSided:rt,setCullFace:Je,setLineWidth:Ve,setPolygonOffset:pt,setScissorTest:Ue,activeTexture:N,bindTexture:w,unbindTexture:Q,compressedTexImage2D:pe,compressedTexImage3D:ye,texImage2D:He,texImage3D:Qe,updateUBOMapping:yt,uniformBlockBinding:ct,texStorage2D:dt,texStorage3D:we,texSubImage2D:ce,texSubImage3D:De,compressedTexSubImage2D:J,compressedTexSubImage3D:be,scissor:nt,viewport:We,reset:Dt}}function d_(o,e,t,i){const s=Q1(i);switch(t){case n0:return o*e;case r0:return o*e;case s0:return o*e*2;case hf:return o*e/s.components*s.byteLength;case ff:return o*e/s.components*s.byteLength;case o0:return o*e*2/s.components*s.byteLength;case pf:return o*e*2/s.components*s.byteLength;case i0:return o*e*3/s.components*s.byteLength;case mi:return o*e*4/s.components*s.byteLength;case mf:return o*e*4/s.components*s.byteLength;case Mc:case Ec:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tc:case wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Mh:case Th:return Math.max(o,16)*Math.max(e,8)/4;case Sh:case Eh:return Math.max(o,8)*Math.max(e,8)/2;case wh:case Ah:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Rh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case kh:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case zh:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Vh:case Gh:return Math.ceil(o/4)*Math.ceil(e/4)*16;case a0:case Wh:return Math.ceil(o/4)*Math.ceil(e/4)*8;case jh:case Xh:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q1(o){switch(o){case gr:case J_:return{byteLength:1,components:1};case Ia:case e0:case Fa:return{byteLength:2,components:1};case uf:case df:return{byteLength:2,components:4};case As:case cf:case Pi:return{byteLength:4,components:1};case t0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function J1(o,e,t,i,s,a,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new it,p=new WeakMap;let g;const _=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,w){return x?new OffscreenCanvas(N,w):ka("canvas")}function E(N,w,Q){let pe=1;const ye=Ue(N);if((ye.width>Q||ye.height>Q)&&(pe=Q/Math.max(ye.width,ye.height)),pe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ce=Math.floor(pe*ye.width),De=Math.floor(pe*ye.height);g===void 0&&(g=M(ce,De));const J=w?M(ce,De):g;return J.width=ce,J.height=De,J.getContext("2d").drawImage(N,0,0,ce,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ce+"x"+De+")."),J}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){o.generateMipmap(N)}function U(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function I(N,w,Q,pe,ye=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ce=w;if(w===o.RED&&(Q===o.FLOAT&&(ce=o.R32F),Q===o.HALF_FLOAT&&(ce=o.R16F),Q===o.UNSIGNED_BYTE&&(ce=o.R8)),w===o.RED_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ce=o.R8UI),Q===o.UNSIGNED_SHORT&&(ce=o.R16UI),Q===o.UNSIGNED_INT&&(ce=o.R32UI),Q===o.BYTE&&(ce=o.R8I),Q===o.SHORT&&(ce=o.R16I),Q===o.INT&&(ce=o.R32I)),w===o.RG&&(Q===o.FLOAT&&(ce=o.RG32F),Q===o.HALF_FLOAT&&(ce=o.RG16F),Q===o.UNSIGNED_BYTE&&(ce=o.RG8)),w===o.RG_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ce=o.RG8UI),Q===o.UNSIGNED_SHORT&&(ce=o.RG16UI),Q===o.UNSIGNED_INT&&(ce=o.RG32UI),Q===o.BYTE&&(ce=o.RG8I),Q===o.SHORT&&(ce=o.RG16I),Q===o.INT&&(ce=o.RG32I)),w===o.RGB_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ce=o.RGB8UI),Q===o.UNSIGNED_SHORT&&(ce=o.RGB16UI),Q===o.UNSIGNED_INT&&(ce=o.RGB32UI),Q===o.BYTE&&(ce=o.RGB8I),Q===o.SHORT&&(ce=o.RGB16I),Q===o.INT&&(ce=o.RGB32I)),w===o.RGBA_INTEGER&&(Q===o.UNSIGNED_BYTE&&(ce=o.RGBA8UI),Q===o.UNSIGNED_SHORT&&(ce=o.RGBA16UI),Q===o.UNSIGNED_INT&&(ce=o.RGBA32UI),Q===o.BYTE&&(ce=o.RGBA8I),Q===o.SHORT&&(ce=o.RGBA16I),Q===o.INT&&(ce=o.RGBA32I)),w===o.RGB&&Q===o.UNSIGNED_INT_5_9_9_9_REV&&(ce=o.RGB9_E5),w===o.RGBA){const De=ye?Nc:Tt.getTransfer(pe);Q===o.FLOAT&&(ce=o.RGBA32F),Q===o.HALF_FLOAT&&(ce=o.RGBA16F),Q===o.UNSIGNED_BYTE&&(ce=De===Ot?o.SRGB8_ALPHA8:o.RGBA8),Q===o.UNSIGNED_SHORT_4_4_4_4&&(ce=o.RGBA4),Q===o.UNSIGNED_SHORT_5_5_5_1&&(ce=o.RGB5_A1)}return(ce===o.R16F||ce===o.R32F||ce===o.RG16F||ce===o.RG32F||ce===o.RGBA16F||ce===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function b(N,w){let Q;return N?w===null||w===As||w===bo?Q=o.DEPTH24_STENCIL8:w===Pi?Q=o.DEPTH32F_STENCIL8:w===Ia&&(Q=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===As||w===bo?Q=o.DEPTH_COMPONENT24:w===Pi?Q=o.DEPTH_COMPONENT32F:w===Ia&&(Q=o.DEPTH_COMPONENT16),Q}function Y(N,w){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==kn&&N.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function P(N){const w=N.target;w.removeEventListener("dispose",P),O(w),w.isVideoTexture&&p.delete(w)}function D(N){const w=N.target;w.removeEventListener("dispose",D),A(w)}function O(N){const w=i.get(N);if(w.__webglInit===void 0)return;const Q=N.source,pe=_.get(Q);if(pe){const ye=pe[w.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&R(N),Object.keys(pe).length===0&&_.delete(Q)}i.remove(N)}function R(N){const w=i.get(N);o.deleteTexture(w.__webglTexture);const Q=N.source,pe=_.get(Q);delete pe[w.__cacheKey],c.memory.textures--}function A(N){const w=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(w.__webglFramebuffer[pe]))for(let ye=0;ye<w.__webglFramebuffer[pe].length;ye++)o.deleteFramebuffer(w.__webglFramebuffer[pe][ye]);else o.deleteFramebuffer(w.__webglFramebuffer[pe]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[pe])}else{if(Array.isArray(w.__webglFramebuffer))for(let pe=0;pe<w.__webglFramebuffer.length;pe++)o.deleteFramebuffer(w.__webglFramebuffer[pe]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pe=0;pe<w.__webglColorRenderbuffer.length;pe++)w.__webglColorRenderbuffer[pe]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[pe]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Q=N.textures;for(let pe=0,ye=Q.length;pe<ye;pe++){const ce=i.get(Q[pe]);ce.__webglTexture&&(o.deleteTexture(ce.__webglTexture),c.memory.textures--),i.remove(Q[pe])}i.remove(N)}let F=0;function te(){F=0}function j(){const N=F;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),F+=1,N}function fe(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function de(N,w){const Q=i.get(N);if(N.isVideoTexture&&Ve(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){const pe=N.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(Q,N,w);return}}t.bindTexture(o.TEXTURE_2D,Q.__webglTexture,o.TEXTURE0+w)}function ue(N,w){const Q=i.get(N);if(N.version>0&&Q.__version!==N.version){$(Q,N,w);return}t.bindTexture(o.TEXTURE_2D_ARRAY,Q.__webglTexture,o.TEXTURE0+w)}function _e(N,w){const Q=i.get(N);if(N.version>0&&Q.__version!==N.version){$(Q,N,w);return}t.bindTexture(o.TEXTURE_3D,Q.__webglTexture,o.TEXTURE0+w)}function H(N,w){const Q=i.get(N);if(N.version>0&&Q.__version!==N.version){se(Q,N,w);return}t.bindTexture(o.TEXTURE_CUBE_MAP,Q.__webglTexture,o.TEXTURE0+w)}const ve={[Jr]:o.REPEAT,[qr]:o.CLAMP_TO_EDGE,[Rc]:o.MIRRORED_REPEAT},he={[kn]:o.NEAREST,[Q_]:o.NEAREST_MIPMAP_NEAREST,[ba]:o.NEAREST_MIPMAP_LINEAR,[ti]:o.LINEAR,[Sc]:o.LINEAR_MIPMAP_NEAREST,[dr]:o.LINEAR_MIPMAP_LINEAR},L={[Px]:o.NEVER,[kx]:o.ALWAYS,[Lx]:o.LESS,[u0]:o.LEQUAL,[Dx]:o.EQUAL,[Ux]:o.GEQUAL,[Ix]:o.GREATER,[Nx]:o.NOTEQUAL};function G(N,w){if(w.type===Pi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ti||w.magFilter===Sc||w.magFilter===ba||w.magFilter===dr||w.minFilter===ti||w.minFilter===Sc||w.minFilter===ba||w.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,ve[w.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,ve[w.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,ve[w.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,he[w.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,he[w.minFilter]),w.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,L[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kn||w.minFilter!==ba&&w.minFilter!==dr||w.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function xe(N,w){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",P));const pe=w.source;let ye=_.get(pe);ye===void 0&&(ye={},_.set(pe,ye));const ce=fe(w);if(ce!==N.__cacheKey){ye[ce]===void 0&&(ye[ce]={texture:o.createTexture(),usedTimes:0},c.memory.textures++,Q=!0),ye[ce].usedTimes++;const De=ye[N.__cacheKey];De!==void 0&&(ye[N.__cacheKey].usedTimes--,De.usedTimes===0&&R(w)),N.__cacheKey=ce,N.__webglTexture=ye[ce].texture}return Q}function $(N,w,Q){let pe=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=o.TEXTURE_3D);const ye=xe(N,w),ce=w.source;t.bindTexture(pe,N.__webglTexture,o.TEXTURE0+Q);const De=i.get(ce);if(ce.version!==De.__version||ye===!0){t.activeTexture(o.TEXTURE0+Q);const J=Tt.getPrimaries(Tt.workingColorSpace),be=w.colorSpace===ur?null:Tt.getPrimaries(w.colorSpace),dt=w.colorSpace===ur||J===be?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let we=E(w.image,!1,s.maxTextureSize);we=pt(w,we);const He=a.convert(w.format,w.colorSpace),Qe=a.convert(w.type);let nt=I(w.internalFormat,He,Qe,w.colorSpace,w.isVideoTexture);G(pe,w);let We;const yt=w.mipmaps,ct=w.isVideoTexture!==!0,Dt=De.__version===void 0||ye===!0,q=ce.dataReady,Ie=Y(w,we);if(w.isDepthTexture)nt=b(w.format===Ro,w.type),Dt&&(ct?t.texStorage2D(o.TEXTURE_2D,1,nt,we.width,we.height):t.texImage2D(o.TEXTURE_2D,0,nt,we.width,we.height,0,He,Qe,null));else if(w.isDataTexture)if(yt.length>0){ct&&Dt&&t.texStorage2D(o.TEXTURE_2D,Ie,nt,yt[0].width,yt[0].height);for(let ge=0,Me=yt.length;ge<Me;ge++)We=yt[ge],ct?q&&t.texSubImage2D(o.TEXTURE_2D,ge,0,0,We.width,We.height,He,Qe,We.data):t.texImage2D(o.TEXTURE_2D,ge,nt,We.width,We.height,0,He,Qe,We.data);w.generateMipmaps=!1}else ct?(Dt&&t.texStorage2D(o.TEXTURE_2D,Ie,nt,we.width,we.height),q&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,we.width,we.height,He,Qe,we.data)):t.texImage2D(o.TEXTURE_2D,0,nt,we.width,we.height,0,He,Qe,we.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ct&&Dt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ie,nt,yt[0].width,yt[0].height,we.depth);for(let ge=0,Me=yt.length;ge<Me;ge++)if(We=yt[ge],w.format!==mi)if(He!==null)if(ct){if(q)if(w.layerUpdates.size>0){const Fe=d_(We.width,We.height,w.format,w.type);for(const ke of w.layerUpdates){const ut=We.data.subarray(ke*Fe/We.data.BYTES_PER_ELEMENT,(ke+1)*Fe/We.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ge,0,0,ke,We.width,We.height,1,He,ut)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ge,0,0,0,We.width,We.height,we.depth,He,We.data)}else t.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ge,nt,We.width,We.height,we.depth,0,We.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?q&&t.texSubImage3D(o.TEXTURE_2D_ARRAY,ge,0,0,0,We.width,We.height,we.depth,He,Qe,We.data):t.texImage3D(o.TEXTURE_2D_ARRAY,ge,nt,We.width,We.height,we.depth,0,He,Qe,We.data)}else{ct&&Dt&&t.texStorage2D(o.TEXTURE_2D,Ie,nt,yt[0].width,yt[0].height);for(let ge=0,Me=yt.length;ge<Me;ge++)We=yt[ge],w.format!==mi?He!==null?ct?q&&t.compressedTexSubImage2D(o.TEXTURE_2D,ge,0,0,We.width,We.height,He,We.data):t.compressedTexImage2D(o.TEXTURE_2D,ge,nt,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?q&&t.texSubImage2D(o.TEXTURE_2D,ge,0,0,We.width,We.height,He,Qe,We.data):t.texImage2D(o.TEXTURE_2D,ge,nt,We.width,We.height,0,He,Qe,We.data)}else if(w.isDataArrayTexture)if(ct){if(Dt&&t.texStorage3D(o.TEXTURE_2D_ARRAY,Ie,nt,we.width,we.height,we.depth),q)if(w.layerUpdates.size>0){const ge=d_(we.width,we.height,w.format,w.type);for(const Me of w.layerUpdates){const Fe=we.data.subarray(Me*ge/we.data.BYTES_PER_ELEMENT,(Me+1)*ge/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Me,we.width,we.height,1,He,Qe,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,He,Qe,we.data)}else t.texImage3D(o.TEXTURE_2D_ARRAY,0,nt,we.width,we.height,we.depth,0,He,Qe,we.data);else if(w.isData3DTexture)ct?(Dt&&t.texStorage3D(o.TEXTURE_3D,Ie,nt,we.width,we.height,we.depth),q&&t.texSubImage3D(o.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,He,Qe,we.data)):t.texImage3D(o.TEXTURE_3D,0,nt,we.width,we.height,we.depth,0,He,Qe,we.data);else if(w.isFramebufferTexture){if(Dt)if(ct)t.texStorage2D(o.TEXTURE_2D,Ie,nt,we.width,we.height);else{let ge=we.width,Me=we.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(o.TEXTURE_2D,Fe,nt,ge,Me,0,He,Qe,null),ge>>=1,Me>>=1}}else if(yt.length>0){if(ct&&Dt){const ge=Ue(yt[0]);t.texStorage2D(o.TEXTURE_2D,Ie,nt,ge.width,ge.height)}for(let ge=0,Me=yt.length;ge<Me;ge++)We=yt[ge],ct?q&&t.texSubImage2D(o.TEXTURE_2D,ge,0,0,He,Qe,We):t.texImage2D(o.TEXTURE_2D,ge,nt,He,Qe,We);w.generateMipmaps=!1}else if(ct){if(Dt){const ge=Ue(we);t.texStorage2D(o.TEXTURE_2D,Ie,nt,ge.width,ge.height)}q&&t.texSubImage2D(o.TEXTURE_2D,0,0,0,He,Qe,we)}else t.texImage2D(o.TEXTURE_2D,0,nt,He,Qe,we);S(w)&&y(pe),De.__version=ce.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function se(N,w,Q){if(w.image.length!==6)return;const pe=xe(N,w),ye=w.source;t.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+Q);const ce=i.get(ye);if(ye.version!==ce.__version||pe===!0){t.activeTexture(o.TEXTURE0+Q);const De=Tt.getPrimaries(Tt.workingColorSpace),J=w.colorSpace===ur?null:Tt.getPrimaries(w.colorSpace),be=w.colorSpace===ur||De===J?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const dt=w.isCompressedTexture||w.image[0].isCompressedTexture,we=w.image[0]&&w.image[0].isDataTexture,He=[];for(let Me=0;Me<6;Me++)!dt&&!we?He[Me]=E(w.image[Me],!0,s.maxCubemapSize):He[Me]=we?w.image[Me].image:w.image[Me],He[Me]=pt(w,He[Me]);const Qe=He[0],nt=a.convert(w.format,w.colorSpace),We=a.convert(w.type),yt=I(w.internalFormat,nt,We,w.colorSpace),ct=w.isVideoTexture!==!0,Dt=ce.__version===void 0||pe===!0,q=ye.dataReady;let Ie=Y(w,Qe);G(o.TEXTURE_CUBE_MAP,w);let ge;if(dt){ct&&Dt&&t.texStorage2D(o.TEXTURE_CUBE_MAP,Ie,yt,Qe.width,Qe.height);for(let Me=0;Me<6;Me++){ge=He[Me].mipmaps;for(let Fe=0;Fe<ge.length;Fe++){const ke=ge[Fe];w.format!==mi?nt!==null?ct?q&&t.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,0,0,ke.width,ke.height,nt,ke.data):t.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,yt,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?q&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,0,0,ke.width,ke.height,nt,We,ke.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,yt,ke.width,ke.height,0,nt,We,ke.data)}}}else{if(ge=w.mipmaps,ct&&Dt){ge.length>0&&Ie++;const Me=Ue(He[0]);t.texStorage2D(o.TEXTURE_CUBE_MAP,Ie,yt,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(we){ct?q&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,He[Me].width,He[Me].height,nt,We,He[Me].data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,yt,He[Me].width,He[Me].height,0,nt,We,He[Me].data);for(let Fe=0;Fe<ge.length;Fe++){const ut=ge[Fe].image[Me].image;ct?q&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,0,0,ut.width,ut.height,nt,We,ut.data):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,yt,ut.width,ut.height,0,nt,We,ut.data)}}else{ct?q&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,nt,We,He[Me]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,yt,nt,We,He[Me]);for(let Fe=0;Fe<ge.length;Fe++){const ke=ge[Fe];ct?q&&t.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,0,0,nt,We,ke.image[Me]):t.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,yt,nt,We,ke.image[Me])}}}S(w)&&y(o.TEXTURE_CUBE_MAP),ce.__version=ye.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Se(N,w,Q,pe,ye,ce){const De=a.convert(Q.format,Q.colorSpace),J=a.convert(Q.type),be=I(Q.internalFormat,De,J,Q.colorSpace),dt=i.get(w),we=i.get(Q);if(we.__renderTarget=w,!dt.__hasExternalTextures){const He=Math.max(1,w.width>>ce),Qe=Math.max(1,w.height>>ce);ye===o.TEXTURE_3D||ye===o.TEXTURE_2D_ARRAY?t.texImage3D(ye,ce,be,He,Qe,w.depth,0,De,J,null):t.texImage2D(ye,ce,be,He,Qe,0,De,J,null)}t.bindFramebuffer(o.FRAMEBUFFER,N),Je(w)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,pe,ye,we.__webglTexture,0,rt(w)):(ye===o.TEXTURE_2D||ye>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,pe,ye,we.__webglTexture,ce),t.bindFramebuffer(o.FRAMEBUFFER,null)}function me(N,w,Q){if(o.bindRenderbuffer(o.RENDERBUFFER,N),w.depthBuffer){const pe=w.depthTexture,ye=pe&&pe.isDepthTexture?pe.type:null,ce=b(w.stencilBuffer,ye),De=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,J=rt(w);Je(w)?u.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,J,ce,w.width,w.height):Q?o.renderbufferStorageMultisample(o.RENDERBUFFER,J,ce,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,ce,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,De,o.RENDERBUFFER,N)}else{const pe=w.textures;for(let ye=0;ye<pe.length;ye++){const ce=pe[ye],De=a.convert(ce.format,ce.colorSpace),J=a.convert(ce.type),be=I(ce.internalFormat,De,J,ce.colorSpace),dt=rt(w);Q&&Je(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,be,w.width,w.height):Je(w)?u.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,dt,be,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,be,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ie(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(o.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=i.get(w.depthTexture);pe.__renderTarget=w,(!pe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),de(w.depthTexture,0);const ye=pe.__webglTexture,ce=rt(w);if(w.depthTexture.format===So)Je(w)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0,ce):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,ye,0);else if(w.depthTexture.format===Ro)Je(w)?u.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0,ce):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Ce(N){const w=i.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const pe=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){const ye=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",ye)};pe.addEventListener("dispose",ye),w.__depthDisposeCallback=ye}w.__boundDepthTexture=pe}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");ie(w.__webglFramebuffer,N)}else if(Q){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=o.createRenderbuffer(),me(w.__webglDepthbuffer[pe],N,!1);else{const ye=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer[pe];o.bindRenderbuffer(o.RENDERBUFFER,ce),o.framebufferRenderbuffer(o.FRAMEBUFFER,ye,o.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),me(w.__webglDepthbuffer,N,!1);else{const pe=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,ye),o.framebufferRenderbuffer(o.FRAMEBUFFER,pe,o.RENDERBUFFER,ye)}t.bindFramebuffer(o.FRAMEBUFFER,null)}function re(N,w,Q){const pe=i.get(N);w!==void 0&&Se(pe.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Q!==void 0&&Ce(N)}function Oe(N){const w=N.texture,Q=i.get(N),pe=i.get(w);N.addEventListener("dispose",D);const ye=N.textures,ce=N.isWebGLCubeRenderTarget===!0,De=ye.length>1;if(De||(pe.__webglTexture===void 0&&(pe.__webglTexture=o.createTexture()),pe.__version=w.version,c.memory.textures++),ce){Q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[J]=[];for(let be=0;be<w.mipmaps.length;be++)Q.__webglFramebuffer[J][be]=o.createFramebuffer()}else Q.__webglFramebuffer[J]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)Q.__webglFramebuffer[J]=o.createFramebuffer()}else Q.__webglFramebuffer=o.createFramebuffer();if(De)for(let J=0,be=ye.length;J<be;J++){const dt=i.get(ye[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=o.createTexture(),c.memory.textures++)}if(N.samples>0&&Je(N)===!1){Q.__webglMultisampledFramebuffer=o.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(o.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let J=0;J<ye.length;J++){const be=ye[J];Q.__webglColorRenderbuffer[J]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Q.__webglColorRenderbuffer[J]);const dt=a.convert(be.format,be.colorSpace),we=a.convert(be.type),He=I(be.internalFormat,dt,we,be.colorSpace,N.isXRRenderTarget===!0),Qe=rt(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Qe,He,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+J,o.RENDERBUFFER,Q.__webglColorRenderbuffer[J])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=o.createRenderbuffer(),me(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ce){t.bindTexture(o.TEXTURE_CUBE_MAP,pe.__webglTexture),G(o.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)Se(Q.__webglFramebuffer[J][be],N,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+J,be);else Se(Q.__webglFramebuffer[J],N,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(w)&&y(o.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let J=0,be=ye.length;J<be;J++){const dt=ye[J],we=i.get(dt);t.bindTexture(o.TEXTURE_2D,we.__webglTexture),G(o.TEXTURE_2D,dt),Se(Q.__webglFramebuffer,N,dt,o.COLOR_ATTACHMENT0+J,o.TEXTURE_2D,0),S(dt)&&y(o.TEXTURE_2D)}t.unbindTexture()}else{let J=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(J=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),t.bindTexture(J,pe.__webglTexture),G(J,w),w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)Se(Q.__webglFramebuffer[be],N,w,o.COLOR_ATTACHMENT0,J,be);else Se(Q.__webglFramebuffer,N,w,o.COLOR_ATTACHMENT0,J,0);S(w)&&y(J),t.unbindTexture()}N.depthBuffer&&Ce(N)}function Be(N){const w=N.textures;for(let Q=0,pe=w.length;Q<pe;Q++){const ye=w[Q];if(S(ye)){const ce=U(N),De=i.get(ye).__webglTexture;t.bindTexture(ce,De),y(ce),t.unbindTexture()}}}const vt=[],X=[];function Ft(N){if(N.samples>0){if(Je(N)===!1){const w=N.textures,Q=N.width,pe=N.height;let ye=o.COLOR_BUFFER_BIT;const ce=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,De=i.get(N),J=w.length>1;if(J)for(let be=0;be<w.length;be++)t.bindFramebuffer(o.FRAMEBUFFER,De.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.RENDERBUFFER,null),t.bindFramebuffer(o.FRAMEBUFFER,De.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.TEXTURE_2D,null,0);t.bindFramebuffer(o.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let be=0;be<w.length;be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ye|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ye|=o.STENCIL_BUFFER_BIT)),J){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const dt=i.get(w[be]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,dt,0)}o.blitFramebuffer(0,0,Q,pe,0,0,Q,pe,ye,o.NEAREST),h===!0&&(vt.length=0,X.length=0,vt.push(o.COLOR_ATTACHMENT0+be),N.depthBuffer&&N.resolveDepthBuffer===!1&&(vt.push(ce),X.push(ce),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,X)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(o.READ_FRAMEBUFFER,null),t.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),J)for(let be=0;be<w.length;be++){t.bindFramebuffer(o.FRAMEBUFFER,De.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const dt=i.get(w[be]).__webglTexture;t.bindFramebuffer(o.FRAMEBUFFER,De.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+be,o.TEXTURE_2D,dt,0)}t.bindFramebuffer(o.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const w=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function rt(N){return Math.min(s.maxSamples,N.samples)}function Je(N){const w=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ve(N){const w=c.render.frame;p.get(N)!==w&&(p.set(N,w),N.update())}function pt(N,w){const Q=N.colorSpace,pe=N.format,ye=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==On&&Q!==ur&&(Tt.getTransfer(Q)===Ot?(pe!==mi||ye!==gr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function Ue(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=j,this.resetTextureUnits=te,this.setTexture2D=de,this.setTexture2DArray=ue,this.setTexture3D=_e,this.setTextureCube=H,this.rebindTextures=re,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Je}function ew(o,e){function t(i,s=ur){let a;const c=Tt.getTransfer(s);if(i===gr)return o.UNSIGNED_BYTE;if(i===uf)return o.UNSIGNED_SHORT_4_4_4_4;if(i===df)return o.UNSIGNED_SHORT_5_5_5_1;if(i===t0)return o.UNSIGNED_INT_5_9_9_9_REV;if(i===J_)return o.BYTE;if(i===e0)return o.SHORT;if(i===Ia)return o.UNSIGNED_SHORT;if(i===cf)return o.INT;if(i===As)return o.UNSIGNED_INT;if(i===Pi)return o.FLOAT;if(i===Fa)return o.HALF_FLOAT;if(i===n0)return o.ALPHA;if(i===i0)return o.RGB;if(i===mi)return o.RGBA;if(i===r0)return o.LUMINANCE;if(i===s0)return o.LUMINANCE_ALPHA;if(i===So)return o.DEPTH_COMPONENT;if(i===Ro)return o.DEPTH_STENCIL;if(i===hf)return o.RED;if(i===ff)return o.RED_INTEGER;if(i===o0)return o.RG;if(i===pf)return o.RG_INTEGER;if(i===mf)return o.RGBA_INTEGER;if(i===Mc||i===Ec||i===Tc||i===wc)if(c===Ot)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Mc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Mc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===Mh||i===Eh||i===Th)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Sh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Th)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wh||i===Ah||i===bh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===wh||i===Ah)return c===Ot?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===bh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rh||i===Ch||i===Ph||i===Lh||i===Dh||i===Ih||i===Nh||i===Uh||i===kh||i===Fh||i===Oh||i===Bh||i===zh||i===Hh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Rh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ch)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ph)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hh)return c===Ot?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Vh||i===Gh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ac)return c===Ot?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===a0||i===Wh||i===jh||i===Xh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ac)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Wh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bo?o.UNSIGNED_INT_24_8:o[i]!==void 0?o[i]:null}return{convert:t}}class tw extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class fr extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nw={type:"move"};class $d{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,c=null;const u=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,i),y=this._getHandJoint(f,E);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],_=p.position.distanceTo(g.position),x=.02,M=.005;f.inputState.pinching&&_>x+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&_<=x-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(nw)))}return u!==null&&(u.visible=s!==null),h!==null&&(h.visible=a!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new fr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const iw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class sw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new ln,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new _r({vertexShader:iw,fragmentShader:rw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Uc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ow extends Rs{constructor(e,t){super();const i=this;let s=null,a=1,c=null,u="local-floor",h=1,f=null,p=null,g=null,_=null,x=null,M=null;const E=new sw,S=t.getContextAttributes();let y=null,U=null;const I=[],b=[],Y=new it;let P=null;const D=new Un;D.viewport=new Lt;const O=new Un;O.viewport=new Lt;const R=[D,O],A=new tw;let F=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=I[$];return se===void 0&&(se=new $d,I[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=I[$];return se===void 0&&(se=new $d,I[$]=se),se.getGripSpace()},this.getHand=function($){let se=I[$];return se===void 0&&(se=new $d,I[$]=se),se.getHandSpace()};function j($){const se=b.indexOf($.inputSource);if(se===-1)return;const Se=I[se];Se!==void 0&&(Se.update($.inputSource,$.frame,f||c),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function fe(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",fe),s.removeEventListener("inputsourceschange",de);for(let $=0;$<I.length;$++){const se=b[$];se!==null&&(b[$]=null,I[$].disconnect(se))}F=null,te=null,E.reset(),e.setRenderTarget(y),x=null,_=null,g=null,s=null,U=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(Y.width,Y.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){u=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function($){f=$},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",fe),s.addEventListener("inputsourceschange",de),S.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(Y),s.renderState.layers===void 0){const se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),U=new bs(x.framebufferWidth,x.framebufferHeight,{format:mi,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let se=null,Se=null,me=null;S.depth&&(me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=S.stencil?Ro:So,Se=S.stencil?bo:As);const ie={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};g=new XRWebGLBinding(s,t),_=g.createProjectionLayer(ie),s.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),U=new bs(_.textureWidth,_.textureHeight,{format:mi,type:gr,depthTexture:new M0(_.textureWidth,_.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(h),f=null,c=await s.requestReferenceSpace(u),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function de($){for(let se=0;se<$.removed.length;se++){const Se=$.removed[se],me=b.indexOf(Se);me>=0&&(b[me]=null,I[me].disconnect(Se))}for(let se=0;se<$.added.length;se++){const Se=$.added[se];let me=b.indexOf(Se);if(me===-1){for(let Ce=0;Ce<I.length;Ce++)if(Ce>=b.length){b.push(Se),me=Ce;break}else if(b[Ce]===null){b[Ce]=Se,me=Ce;break}if(me===-1)break}const ie=I[me];ie&&ie.connect(Se)}}const ue=new V,_e=new V;function H($,se,Se){ue.setFromMatrixPosition(se.matrixWorld),_e.setFromMatrixPosition(Se.matrixWorld);const me=ue.distanceTo(_e),ie=se.projectionMatrix.elements,Ce=Se.projectionMatrix.elements,re=ie[14]/(ie[10]-1),Oe=ie[14]/(ie[10]+1),Be=(ie[9]+1)/ie[5],vt=(ie[9]-1)/ie[5],X=(ie[8]-1)/ie[0],Ft=(Ce[8]+1)/Ce[0],rt=re*X,Je=re*Ft,Ve=me/(-X+Ft),pt=Ve*-X;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(pt),$.translateZ(Ve),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ie[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Ue=re+Ve,N=Oe+Ve,w=rt-pt,Q=Je+(me-pt),pe=Be*Oe/N*Ue,ye=vt*Oe/N*Ue;$.projectionMatrix.makePerspective(w,Q,pe,ye,Ue,N),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ve($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,Se=$.far;E.texture!==null&&(E.depthNear>0&&(se=E.depthNear),E.depthFar>0&&(Se=E.depthFar)),A.near=O.near=D.near=se,A.far=O.far=D.far=Se,(F!==A.near||te!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,te=A.far),D.layers.mask=$.layers.mask|2,O.layers.mask=$.layers.mask|4,A.layers.mask=D.layers.mask|O.layers.mask;const me=$.parent,ie=A.cameras;ve(A,me);for(let Ce=0;Ce<ie.length;Ce++)ve(ie[Ce],me);ie.length===2?H(A,D,O):A.projectionMatrix.copy(D.projectionMatrix),he($,A,me)};function he($,se,Se){Se===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Co*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(_===null&&x===null))return h},this.setFoveation=function($){h=$,_!==null&&(_.fixedFoveation=$),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=$)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(A)};let L=null;function G($,se){if(p=se.getViewerPose(f||c),M=se,p!==null){const Se=p.views;x!==null&&(e.setRenderTargetFramebuffer(U,x.framebuffer),e.setRenderTarget(U));let me=!1;Se.length!==A.cameras.length&&(A.cameras.length=0,me=!0);for(let Ce=0;Ce<Se.length;Ce++){const re=Se[Ce];let Oe=null;if(x!==null)Oe=x.getViewport(re);else{const vt=g.getViewSubImage(_,re);Oe=vt.viewport,Ce===0&&(e.setRenderTargetTextures(U,vt.colorTexture,_.ignoreDepthValues?void 0:vt.depthStencilTexture),e.setRenderTarget(U))}let Be=R[Ce];Be===void 0&&(Be=new Un,Be.layers.enable(Ce),Be.viewport=new Lt,R[Ce]=Be),Be.matrix.fromArray(re.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(re.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ce===0&&(A.matrix.copy(Be.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),me===!0&&A.cameras.push(Be)}const ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const Ce=g.getDepthInformation(Se[0]);Ce&&Ce.isValid&&Ce.texture&&E.init(e,Ce,s.renderState)}}for(let Se=0;Se<I.length;Se++){const me=b[Se],ie=I[Se];me!==null&&ie!==void 0&&ie.update(me,se,f||c)}L&&L($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),M=null}const xe=new S0;xe.setAnimationLoop(G),this.setAnimationLoop=function($){L=$},this.dispose=function(){}}}const xs=new ni,aw=new ft;function lw(o,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function i(S,y){y.color.getRGB(S.fogColor.value,_0(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function s(S,y,U,I,b){y.isMeshBasicMaterial||y.isMeshLambertMaterial?a(S,y):y.isMeshToonMaterial?(a(S,y),g(S,y)):y.isMeshPhongMaterial?(a(S,y),p(S,y)):y.isMeshStandardMaterial?(a(S,y),_(S,y),y.isMeshPhysicalMaterial&&x(S,y,b)):y.isMeshMatcapMaterial?(a(S,y),M(S,y)):y.isMeshDepthMaterial?a(S,y):y.isMeshDistanceMaterial?(a(S,y),E(S,y)):y.isMeshNormalMaterial?a(S,y):y.isLineBasicMaterial?(c(S,y),y.isLineDashedMaterial&&u(S,y)):y.isPointsMaterial?h(S,y,U,I):y.isSpriteMaterial?f(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Rn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Rn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const U=e.get(y),I=U.envMap,b=U.envMapRotation;I&&(S.envMap.value=I,xs.copy(b),xs.x*=-1,xs.y*=-1,xs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),S.envMapRotation.value.setFromMatrix4(aw.makeRotationFromEuler(xs)),S.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function c(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function u(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function h(S,y,U,I){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*U,S.scale.value=I*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function f(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function p(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function g(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,U){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Rn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=U.texture,S.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,y){y.matcap&&(S.matcap.value=y.matcap)}function E(S,y){const U=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(U.matrixWorld),S.nearDistance.value=U.shadow.camera.near,S.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cw(o,e,t,i){let s={},a={},c=[];const u=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function h(U,I){const b=I.program;i.uniformBlockBinding(U,b)}function f(U,I){let b=s[U.id];b===void 0&&(M(U),b=p(U),s[U.id]=b,U.addEventListener("dispose",S));const Y=I.program;i.updateUBOMapping(U,Y);const P=e.render.frame;a[U.id]!==P&&(_(U),a[U.id]=P)}function p(U){const I=g();U.__bindingPointIndex=I;const b=o.createBuffer(),Y=U.__size,P=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,b),o.bufferData(o.UNIFORM_BUFFER,Y,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,I,b),b}function g(){for(let U=0;U<u;U++)if(c.indexOf(U)===-1)return c.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(U){const I=s[U.id],b=U.uniforms,Y=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let P=0,D=b.length;P<D;P++){const O=Array.isArray(b[P])?b[P]:[b[P]];for(let R=0,A=O.length;R<A;R++){const F=O[R];if(x(F,P,R,Y)===!0){const te=F.__offset,j=Array.isArray(F.value)?F.value:[F.value];let fe=0;for(let de=0;de<j.length;de++){const ue=j[de],_e=E(ue);typeof ue=="number"||typeof ue=="boolean"?(F.__data[0]=ue,o.bufferSubData(o.UNIFORM_BUFFER,te+fe,F.__data)):ue.isMatrix3?(F.__data[0]=ue.elements[0],F.__data[1]=ue.elements[1],F.__data[2]=ue.elements[2],F.__data[3]=0,F.__data[4]=ue.elements[3],F.__data[5]=ue.elements[4],F.__data[6]=ue.elements[5],F.__data[7]=0,F.__data[8]=ue.elements[6],F.__data[9]=ue.elements[7],F.__data[10]=ue.elements[8],F.__data[11]=0):(ue.toArray(F.__data,fe),fe+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,te,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(U,I,b,Y){const P=U.value,D=I+"_"+b;if(Y[D]===void 0)return typeof P=="number"||typeof P=="boolean"?Y[D]=P:Y[D]=P.clone(),!0;{const O=Y[D];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return Y[D]=P,!0}else if(O.equals(P)===!1)return O.copy(P),!0}return!1}function M(U){const I=U.uniforms;let b=0;const Y=16;for(let D=0,O=I.length;D<O;D++){const R=Array.isArray(I[D])?I[D]:[I[D]];for(let A=0,F=R.length;A<F;A++){const te=R[A],j=Array.isArray(te.value)?te.value:[te.value];for(let fe=0,de=j.length;fe<de;fe++){const ue=j[fe],_e=E(ue),H=b%Y,ve=H%_e.boundary,he=H+ve;b+=ve,he!==0&&Y-he<_e.storage&&(b+=Y-he),te.__data=new Float32Array(_e.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=b,b+=_e.storage}}}const P=b%Y;return P>0&&(b+=Y-P),U.__size=b,U.__cache={},this}function E(U){const I={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(I.boundary=4,I.storage=4):U.isVector2?(I.boundary=8,I.storage=8):U.isVector3||U.isColor?(I.boundary=16,I.storage=12):U.isVector4?(I.boundary=16,I.storage=16):U.isMatrix3?(I.boundary=48,I.storage=48):U.isMatrix4?(I.boundary=64,I.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),I}function S(U){const I=U.target;I.removeEventListener("dispose",S);const b=c.indexOf(I.__bindingPointIndex);c.splice(b,1),o.deleteBuffer(s[I.id]),delete s[I.id],delete a[I.id]}function y(){for(const U in s)o.deleteBuffer(s[U]);c=[],s={},a={}}return{bind:h,update:f,dispose:y}}class uw{constructor(e={}){const{canvas:t=Jx(),context:i=null,depth:s=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=c;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,y=null;const U=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Zr,this.toneMappingExposure=1;const b=this;let Y=!1,P=0,D=0,O=null,R=-1,A=null;const F=new Lt,te=new Lt;let j=null;const fe=new lt(0);let de=0,ue=t.width,_e=t.height,H=1,ve=null,he=null;const L=new Lt(0,0,ue,_e),G=new Lt(0,0,ue,_e);let xe=!1;const $=new vf;let se=!1,Se=!1;const me=new ft,ie=new ft,Ce=new V,re=new Lt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function vt(){return O===null?H:1}let X=i;function Ft(C,K){return t.getContext(C,K)}try{const C={alpha:!0,depth:s,stencil:a,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lf}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ke,!1),X===null){const K="webgl2";if(X=Ft(K,C),X===null)throw Ft(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let rt,Je,Ve,pt,Ue,N,w,Q,pe,ye,ce,De,J,be,dt,we,He,Qe,nt,We,yt,ct,Dt,q;function Ie(){rt=new mT(X),rt.init(),ct=new ew(X,rt),Je=new cT(X,rt,e,ct),Ve=new Z1(X,rt),Je.reverseDepthBuffer&&_&&Ve.buffers.depth.setReversed(!0),pt=new vT(X),Ue=new k1,N=new J1(X,rt,Ve,Ue,Je,ct,pt),w=new dT(b),Q=new pT(b),pe=new wS(X),Dt=new aT(X,pe),ye=new gT(X,pe,pt,Dt),ce=new xT(X,ye,pe,pt),nt=new yT(X,Je,N),we=new uT(Ue),De=new U1(b,w,Q,rt,Je,Dt,we),J=new lw(b,Ue),be=new O1,dt=new W1(rt),Qe=new oT(b,w,Q,Ve,ce,x,h),He=new K1(b,ce,Je),q=new cw(X,pt,Je,Ve),We=new lT(X,rt,pt),yt=new _T(X,rt,pt),pt.programs=De.programs,b.capabilities=Je,b.extensions=rt,b.properties=Ue,b.renderLists=be,b.shadowMap=He,b.state=Ve,b.info=pt}Ie();const ge=new ow(b,X);this.xr=ge,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(ue,_e,!1))},this.getSize=function(C){return C.set(ue,_e)},this.setSize=function(C,K,ae=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=C,_e=K,t.width=Math.floor(C*H),t.height=Math.floor(K*H),ae===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(ue*H,_e*H).floor()},this.setDrawingBufferSize=function(C,K,ae){ue=C,_e=K,H=ae,t.width=Math.floor(C*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(L)},this.setViewport=function(C,K,ae,le){C.isVector4?L.set(C.x,C.y,C.z,C.w):L.set(C,K,ae,le),Ve.viewport(F.copy(L).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(G)},this.setScissor=function(C,K,ae,le){C.isVector4?G.set(C.x,C.y,C.z,C.w):G.set(C,K,ae,le),Ve.scissor(te.copy(G).multiplyScalar(H).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){Ve.setScissorTest(xe=C)},this.setOpaqueSort=function(C){ve=C},this.setTransparentSort=function(C){he=C},this.getClearColor=function(C){return C.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(C=!0,K=!0,ae=!0){let le=0;if(C){let Z=!1;if(O!==null){const Le=O.texture.format;Z=Le===mf||Le===pf||Le===ff}if(Z){const Le=O.texture.type,Re=Le===gr||Le===As||Le===Ia||Le===bo||Le===uf||Le===df,qe=Qe.getClearColor(),Xe=Qe.getClearAlpha(),st=qe.r,at=qe.g,Ke=qe.b;Re?(M[0]=st,M[1]=at,M[2]=Ke,M[3]=Xe,X.clearBufferuiv(X.COLOR,0,M)):(E[0]=st,E[1]=at,E[2]=Ke,E[3]=Xe,X.clearBufferiv(X.COLOR,0,E))}else le|=X.COLOR_BUFFER_BIT}K&&(le|=X.DEPTH_BUFFER_BIT),ae&&(le|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),be.dispose(),dt.dispose(),Ue.dispose(),w.dispose(),Q.dispose(),ce.dispose(),Dt.dispose(),q.dispose(),De.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ps),ge.removeEventListener("sessionend",yr),ji.stop()};function Me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Y=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),Y=!1;const C=pt.autoReset,K=He.enabled,ae=He.autoUpdate,le=He.needsUpdate,Z=He.type;Ie(),pt.autoReset=C,He.enabled=K,He.autoUpdate=ae,He.needsUpdate=le,He.type=Z}function ke(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ut(C){const K=C.target;K.removeEventListener("dispose",ut),Vt(K)}function Vt(C){tn(C),Ue.remove(C)}function tn(C){const K=Ue.get(C).programs;K!==void 0&&(K.forEach(function(ae){De.releaseProgram(ae)}),C.isShaderMaterial&&De.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,ae,le,Z,Le){K===null&&(K=Oe);const Re=Z.isMesh&&Z.matrixWorld.determinant()<0,qe=Va(C,K,ae,le,Z);Ve.setMaterial(le,Re);let Xe=ae.index,st=1;if(le.wireframe===!0){if(Xe=ye.getWireframeAttribute(ae),Xe===void 0)return;st=2}const at=ae.drawRange,Ke=ae.attributes.position;let Et=at.start*st,Pt=(at.start+at.count)*st;Le!==null&&(Et=Math.max(Et,Le.start*st),Pt=Math.min(Pt,(Le.start+Le.count)*st)),Xe!==null?(Et=Math.max(Et,0),Pt=Math.min(Pt,Xe.count)):Ke!=null&&(Et=Math.max(Et,0),Pt=Math.min(Pt,Ke.count));const Mt=Pt-Et;if(Mt<0||Mt===1/0)return;Dt.setup(Z,le,qe,ae,Xe);let xn,ht=We;if(Xe!==null&&(xn=pe.get(Xe),ht=yt,ht.setIndex(xn)),Z.isMesh)le.wireframe===!0?(Ve.setLineWidth(le.wireframeLinewidth*vt()),ht.setMode(X.LINES)):ht.setMode(X.TRIANGLES);else if(Z.isLine){let Ze=le.linewidth;Ze===void 0&&(Ze=1),Ve.setLineWidth(Ze*vt()),Z.isLineSegments?ht.setMode(X.LINES):Z.isLineLoop?ht.setMode(X.LINE_LOOP):ht.setMode(X.LINE_STRIP)}else Z.isPoints?ht.setMode(X.POINTS):Z.isSprite&&ht.setMode(X.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ht.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ht.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Ze=Z._multiDrawStarts,_i=Z._multiDrawCounts,Rt=Z._multiDrawCount,Sn=Xe?pe.get(Xe).bytesPerElement:1,vi=Ue.get(le).currentProgram.getUniforms();for(let nn=0;nn<Rt;nn++)vi.setValue(X,"_gl_DrawID",nn),ht.render(Ze[nn]/Sn,_i[nn])}else if(Z.isInstancedMesh)ht.renderInstances(Et,Mt,Z.count);else if(ae.isInstancedBufferGeometry){const Ze=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,_i=Math.min(ae.instanceCount,Ze);ht.renderInstances(Et,Mt,_i)}else ht.render(Et,Mt)};function wt(C,K,ae){C.transparent===!0&&C.side===pi&&C.forceSinglePass===!1?(C.side=Rn,C.needsUpdate=!0,Ls(C,K,ae),C.side=mr,C.needsUpdate=!0,Ls(C,K,ae),C.side=pi):Ls(C,K,ae)}this.compile=function(C,K,ae=null){ae===null&&(ae=C),y=dt.get(ae),y.init(K),I.push(y),ae.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),C!==ae&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights();const le=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Le=Z.material;if(Le)if(Array.isArray(Le))for(let Re=0;Re<Le.length;Re++){const qe=Le[Re];wt(qe,ae,Z),le.add(qe)}else wt(Le,ae,Z),le.add(Le)}),I.pop(),y=null,le},this.compileAsync=function(C,K,ae=null){const le=this.compile(C,K,ae);return new Promise(Z=>{function Le(){if(le.forEach(function(Re){Ue.get(Re).currentProgram.isReady()&&le.delete(Re)}),le.size===0){Z(C);return}setTimeout(Le,10)}rt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let zn=null;function Cn(C){zn&&zn(C)}function Ps(){ji.stop()}function yr(){ji.start()}const ji=new S0;ji.setAnimationLoop(Cn),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(C){zn=C,ge.setAnimationLoop(C),C===null?ji.stop():ji.start()},ge.addEventListener("sessionstart",Ps),ge.addEventListener("sessionend",yr),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(K),K=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,K,O),y=dt.get(C,I.length),y.init(K),I.push(y),ie.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),$.setFromProjectionMatrix(ie),Se=this.localClippingEnabled,se=we.init(this.clippingPlanes,Se),S=be.get(C,U.length),S.init(),U.push(S),ge.enabled===!0&&ge.isPresenting===!0){const Le=b.xr.getDepthSensingMesh();Le!==null&&Xi(Le,K,-1/0,b.sortObjects)}Xi(C,K,0,b.sortObjects),S.finish(),b.sortObjects===!0&&S.sort(ve,he),Be=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Be&&Qe.addToRenderList(S,C),this.info.render.frame++,se===!0&&we.beginShadows();const ae=y.state.shadowsArray;He.render(ae,C,K),se===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=S.opaque,Z=S.transmissive;if(y.setupLights(),K.isArrayCamera){const Le=K.cameras;if(Z.length>0)for(let Re=0,qe=Le.length;Re<qe;Re++){const Xe=Le[Re];ns(le,Z,C,Xe)}Be&&Qe.render(C);for(let Re=0,qe=Le.length;Re<qe;Re++){const Xe=Le[Re];ts(S,C,Xe,Xe.viewport)}}else Z.length>0&&ns(le,Z,C,K),Be&&Qe.render(C),ts(S,C,K);O!==null&&(N.updateMultisampleRenderTarget(O),N.updateRenderTargetMipmap(O)),C.isScene===!0&&C.onAfterRender(b,C,K),Dt.resetDefaultState(),R=-1,A=null,I.pop(),I.length>0?(y=I[I.length-1],se===!0&&we.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?S=U[U.length-1]:S=null};function Xi(C,K,ae,le){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||$.intersectsSprite(C)){le&&re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ie);const Re=ce.update(C),qe=C.material;qe.visible&&S.push(C,Re,qe,ae,re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||$.intersectsObject(C))){const Re=ce.update(C),qe=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),re.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),re.copy(Re.boundingSphere.center)),re.applyMatrix4(C.matrixWorld).applyMatrix4(ie)),Array.isArray(qe)){const Xe=Re.groups;for(let st=0,at=Xe.length;st<at;st++){const Ke=Xe[st],Et=qe[Ke.materialIndex];Et&&Et.visible&&S.push(C,Re,Et,ae,re.z,Ke)}}else qe.visible&&S.push(C,Re,qe,ae,re.z,null)}}const Le=C.children;for(let Re=0,qe=Le.length;Re<qe;Re++)Xi(Le[Re],K,ae,le)}function ts(C,K,ae,le){const Z=C.opaque,Le=C.transmissive,Re=C.transparent;y.setupLightsView(ae),se===!0&&we.setGlobalState(b.clippingPlanes,ae),le&&Ve.viewport(F.copy(le)),Z.length>0&&xr(Z,K,ae),Le.length>0&&xr(Le,K,ae),Re.length>0&&xr(Re,K,ae),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function ns(C,K,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[le.id]===void 0&&(y.state.transmissionRenderTarget[le.id]=new bs(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Fa:gr,minFilter:dr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));const Le=y.state.transmissionRenderTarget[le.id],Re=le.viewport||F;Le.setSize(Re.z,Re.w);const qe=b.getRenderTarget();b.setRenderTarget(Le),b.getClearColor(fe),de=b.getClearAlpha(),de<1&&b.setClearColor(16777215,.5),b.clear(),Be&&Qe.render(ae);const Xe=b.toneMapping;b.toneMapping=Zr;const st=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),y.setupLightsView(le),se===!0&&we.setGlobalState(b.clippingPlanes,le),xr(C,ae,le),N.updateMultisampleRenderTarget(Le),N.updateRenderTargetMipmap(Le),rt.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Ke=0,Et=K.length;Ke<Et;Ke++){const Pt=K[Ke],Mt=Pt.object,xn=Pt.geometry,ht=Pt.material,Ze=Pt.group;if(ht.side===pi&&Mt.layers.test(le.layers)){const _i=ht.side;ht.side=Rn,ht.needsUpdate=!0,za(Mt,ae,le,xn,ht,Ze),ht.side=_i,ht.needsUpdate=!0,at=!0}}at===!0&&(N.updateMultisampleRenderTarget(Le),N.updateRenderTargetMipmap(Le))}b.setRenderTarget(qe),b.setClearColor(fe,de),st!==void 0&&(le.viewport=st),b.toneMapping=Xe}function xr(C,K,ae){const le=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Le=C.length;Z<Le;Z++){const Re=C[Z],qe=Re.object,Xe=Re.geometry,st=le===null?Re.material:le,at=Re.group;qe.layers.test(ae.layers)&&za(qe,K,ae,Xe,st,at)}}function za(C,K,ae,le,Z,Le){C.onBeforeRender(b,K,ae,le,Z,Le),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(b,K,ae,le,C,Le),Z.transparent===!0&&Z.side===pi&&Z.forceSinglePass===!1?(Z.side=Rn,Z.needsUpdate=!0,b.renderBufferDirect(ae,K,le,Z,C,Le),Z.side=mr,Z.needsUpdate=!0,b.renderBufferDirect(ae,K,le,Z,C,Le),Z.side=pi):b.renderBufferDirect(ae,K,le,Z,C,Le),C.onAfterRender(b,K,ae,le,Z,Le)}function Ls(C,K,ae){K.isScene!==!0&&(K=Oe);const le=Ue.get(C),Z=y.state.lights,Le=y.state.shadowsArray,Re=Z.state.version,qe=De.getParameters(C,Z.state,Le,K,ae),Xe=De.getProgramCacheKey(qe);let st=le.programs;le.environment=C.isMeshStandardMaterial?K.environment:null,le.fog=K.fog,le.envMap=(C.isMeshStandardMaterial?Q:w).get(C.envMap||le.environment),le.envMapRotation=le.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,st===void 0&&(C.addEventListener("dispose",ut),st=new Map,le.programs=st);let at=st.get(Xe);if(at!==void 0){if(le.currentProgram===at&&le.lightsStateVersion===Re)return Di(C,qe),at}else qe.uniforms=De.getUniforms(C),C.onBeforeCompile(qe,b),at=De.acquireProgram(qe,Xe),st.set(Xe,at),le.uniforms=qe.uniforms;const Ke=le.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ke.clippingPlanes=we.uniform),Di(C,qe),le.needsLights=zc(C),le.lightsStateVersion=Re,le.needsLights&&(Ke.ambientLightColor.value=Z.state.ambient,Ke.lightProbe.value=Z.state.probe,Ke.directionalLights.value=Z.state.directional,Ke.directionalLightShadows.value=Z.state.directionalShadow,Ke.spotLights.value=Z.state.spot,Ke.spotLightShadows.value=Z.state.spotShadow,Ke.rectAreaLights.value=Z.state.rectArea,Ke.ltc_1.value=Z.state.rectAreaLTC1,Ke.ltc_2.value=Z.state.rectAreaLTC2,Ke.pointLights.value=Z.state.point,Ke.pointLightShadows.value=Z.state.pointShadow,Ke.hemisphereLights.value=Z.state.hemi,Ke.directionalShadowMap.value=Z.state.directionalShadowMap,Ke.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ke.spotShadowMap.value=Z.state.spotShadowMap,Ke.spotLightMatrix.value=Z.state.spotLightMatrix,Ke.spotLightMap.value=Z.state.spotLightMap,Ke.pointShadowMap.value=Z.state.pointShadowMap,Ke.pointShadowMatrix.value=Z.state.pointShadowMatrix),le.currentProgram=at,le.uniformsList=null,at}function Ha(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=bc.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Di(C,K){const ae=Ue.get(C);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.batchingColor=K.batchingColor,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.instancingMorph=K.instancingMorph,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function Va(C,K,ae,le,Z){K.isScene!==!0&&(K=Oe),N.resetTextureUnits();const Le=K.fog,Re=le.isMeshStandardMaterial?K.environment:null,qe=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:On,Xe=(le.isMeshStandardMaterial?Q:w).get(le.envMap||Re),st=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,at=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ke=!!ae.morphAttributes.position,Et=!!ae.morphAttributes.normal,Pt=!!ae.morphAttributes.color;let Mt=Zr;le.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Mt=b.toneMapping);const xn=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,ht=xn!==void 0?xn.length:0,Ze=Ue.get(le),_i=y.state.lights;if(se===!0&&(Se===!0||C!==A)){const Pn=C===A&&le.id===R;we.setState(le,C,Pn)}let Rt=!1;le.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==_i.state.version||Ze.outputColorSpace!==qe||Z.isBatchedMesh&&Ze.batching===!1||!Z.isBatchedMesh&&Ze.batching===!0||Z.isBatchedMesh&&Ze.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ze.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ze.instancing===!1||!Z.isInstancedMesh&&Ze.instancing===!0||Z.isSkinnedMesh&&Ze.skinning===!1||!Z.isSkinnedMesh&&Ze.skinning===!0||Z.isInstancedMesh&&Ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ze.instancingMorph===!1&&Z.morphTexture!==null||Ze.envMap!==Xe||le.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==we.numPlanes||Ze.numIntersection!==we.numIntersection)||Ze.vertexAlphas!==st||Ze.vertexTangents!==at||Ze.morphTargets!==Ke||Ze.morphNormals!==Et||Ze.morphColors!==Pt||Ze.toneMapping!==Mt||Ze.morphTargetsCount!==ht)&&(Rt=!0):(Rt=!0,Ze.__version=le.version);let Sn=Ze.currentProgram;Rt===!0&&(Sn=Ls(le,K,Z));let vi=!1,nn=!1,Ii=!1;const zt=Sn.getUniforms(),ii=Ze.uniforms;if(Ve.useProgram(Sn.program)&&(vi=!0,nn=!0,Ii=!0),le.id!==R&&(R=le.id,nn=!0),vi||A!==C){Ve.buffers.depth.getReversed()?(me.copy(C.projectionMatrix),tS(me),nS(me),zt.setValue(X,"projectionMatrix",me)):zt.setValue(X,"projectionMatrix",C.projectionMatrix),zt.setValue(X,"viewMatrix",C.matrixWorldInverse);const ri=zt.map.cameraPosition;ri!==void 0&&ri.setValue(X,Ce.setFromMatrixPosition(C.matrixWorld)),Je.logarithmicDepthBuffer&&zt.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&zt.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),A!==C&&(A=C,nn=!0,Ii=!0)}if(Z.isSkinnedMesh){zt.setOptional(X,Z,"bindMatrix"),zt.setOptional(X,Z,"bindMatrixInverse");const Pn=Z.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),zt.setValue(X,"boneTexture",Pn.boneTexture,N))}Z.isBatchedMesh&&(zt.setOptional(X,Z,"batchingTexture"),zt.setValue(X,"batchingTexture",Z._matricesTexture,N),zt.setOptional(X,Z,"batchingIdTexture"),zt.setValue(X,"batchingIdTexture",Z._indirectTexture,N),zt.setOptional(X,Z,"batchingColorTexture"),Z._colorsTexture!==null&&zt.setValue(X,"batchingColorTexture",Z._colorsTexture,N));const Yi=ae.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&nt.update(Z,ae,Sn),(nn||Ze.receiveShadow!==Z.receiveShadow)&&(Ze.receiveShadow=Z.receiveShadow,zt.setValue(X,"receiveShadow",Z.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(ii.envMap.value=Xe,ii.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&K.environment!==null&&(ii.envMapIntensity.value=K.environmentIntensity),nn&&(zt.setValue(X,"toneMappingExposure",b.toneMappingExposure),Ze.needsLights&&Ga(ii,Ii),Le&&le.fog===!0&&J.refreshFogUniforms(ii,Le),J.refreshMaterialUniforms(ii,le,H,_e,y.state.transmissionRenderTarget[C.id]),bc.upload(X,Ha(Ze),ii,N)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(bc.upload(X,Ha(Ze),ii,N),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&zt.setValue(X,"center",Z.center),zt.setValue(X,"modelViewMatrix",Z.modelViewMatrix),zt.setValue(X,"normalMatrix",Z.normalMatrix),zt.setValue(X,"modelMatrix",Z.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const Pn=le.uniformsGroups;for(let ri=0,Hn=Pn.length;ri<Hn;ri++){const Wa=Pn[ri];q.update(Wa,Sn),q.bind(Wa,Sn)}}return Sn}function Ga(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function zc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,K,ae){Ue.get(C.texture).__webglTexture=K,Ue.get(C.depthTexture).__webglTexture=ae;const le=Ue.get(C);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,K){const ae=Ue.get(C);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,ae=0){O=C,P=K,D=ae;let le=!0,Z=null,Le=!1,Re=!1;if(C){const Xe=Ue.get(C);if(Xe.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(X.FRAMEBUFFER,null),le=!1;else if(Xe.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(Xe.__hasExternalTextures)N.rebindTextures(C,Ue.get(C.texture).__webglTexture,Ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ke=C.depthTexture;if(Xe.__boundDepthTexture!==Ke){if(Ke!==null&&Ue.has(Ke)&&(C.width!==Ke.image.width||C.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const st=C.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Re=!0);const at=Ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(at[K])?Z=at[K][ae]:Z=at[K],Le=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?Z=Ue.get(C).__webglMultisampledFramebuffer:Array.isArray(at)?Z=at[ae]:Z=at,F.copy(C.viewport),te.copy(C.scissor),j=C.scissorTest}else F.copy(L).multiplyScalar(H).floor(),te.copy(G).multiplyScalar(H).floor(),j=xe;if(Ve.bindFramebuffer(X.FRAMEBUFFER,Z)&&le&&Ve.drawBuffers(C,Z),Ve.viewport(F),Ve.scissor(te),Ve.setScissorTest(j),Le){const Xe=Ue.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+K,Xe.__webglTexture,ae)}else if(Re){const Xe=Ue.get(C.texture),st=K||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.__webglTexture,ae||0,st)}R=-1},this.readRenderTargetPixels=function(C,K,ae,le,Z,Le,Re){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(qe=qe[Re]),qe){Ve.bindFramebuffer(X.FRAMEBUFFER,qe);try{const Xe=C.texture,st=Xe.format,at=Xe.type;if(!Je.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-le&&ae>=0&&ae<=C.height-Z&&X.readPixels(K,ae,le,Z,ct.convert(st),ct.convert(at),Le)}finally{const Xe=O!==null?Ue.get(O).__webglFramebuffer:null;Ve.bindFramebuffer(X.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(C,K,ae,le,Z,Le,Re){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Re!==void 0&&(qe=qe[Re]),qe){const Xe=C.texture,st=Xe.format,at=Xe.type;if(!Je.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=C.width-le&&ae>=0&&ae<=C.height-Z){Ve.bindFramebuffer(X.FRAMEBUFFER,qe);const Ke=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ke),X.bufferData(X.PIXEL_PACK_BUFFER,Le.byteLength,X.STREAM_READ),X.readPixels(K,ae,le,Z,ct.convert(st),ct.convert(at),0);const Et=O!==null?Ue.get(O).__webglFramebuffer:null;Ve.bindFramebuffer(X.FRAMEBUFFER,Et);const Pt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await eS(X,Pt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ke),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Le),X.deleteBuffer(Ke),X.deleteSync(Pt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,K=null,ae=0){C.isTexture!==!0&&(Ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1]);const le=Math.pow(2,-ae),Z=Math.floor(C.image.width*le),Le=Math.floor(C.image.height*le),Re=K!==null?K.x:0,qe=K!==null?K.y:0;N.setTexture2D(C,0),X.copyTexSubImage2D(X.TEXTURE_2D,ae,0,0,Re,qe,Z,Le),Ve.unbindTexture()},this.copyTextureToTexture=function(C,K,ae=null,le=null,Z=0){C.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,C=arguments[1],K=arguments[2],Z=arguments[3]||0,ae=null);let Le,Re,qe,Xe,st,at,Ke,Et,Pt;const Mt=C.isCompressedTexture?C.mipmaps[Z]:C.image;ae!==null?(Le=ae.max.x-ae.min.x,Re=ae.max.y-ae.min.y,qe=ae.isBox3?ae.max.z-ae.min.z:1,Xe=ae.min.x,st=ae.min.y,at=ae.isBox3?ae.min.z:0):(Le=Mt.width,Re=Mt.height,qe=Mt.depth||1,Xe=0,st=0,at=0),le!==null?(Ke=le.x,Et=le.y,Pt=le.z):(Ke=0,Et=0,Pt=0);const xn=ct.convert(K.format),ht=ct.convert(K.type);let Ze;K.isData3DTexture?(N.setTexture3D(K,0),Ze=X.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(N.setTexture2DArray(K,0),Ze=X.TEXTURE_2D_ARRAY):(N.setTexture2D(K,0),Ze=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,K.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,K.unpackAlignment);const _i=X.getParameter(X.UNPACK_ROW_LENGTH),Rt=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Sn=X.getParameter(X.UNPACK_SKIP_PIXELS),vi=X.getParameter(X.UNPACK_SKIP_ROWS),nn=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Mt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Xe),X.pixelStorei(X.UNPACK_SKIP_ROWS,st),X.pixelStorei(X.UNPACK_SKIP_IMAGES,at);const Ii=C.isDataArrayTexture||C.isData3DTexture,zt=K.isDataArrayTexture||K.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ii=Ue.get(C),Yi=Ue.get(K),Pn=Ue.get(ii.__renderTarget),ri=Ue.get(Yi.__renderTarget);Ve.bindFramebuffer(X.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Ve.bindFramebuffer(X.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let Hn=0;Hn<qe;Hn++)Ii&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ue.get(C).__webglTexture,Z,at+Hn),C.isDepthTexture?(zt&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ue.get(K).__webglTexture,Z,Pt+Hn),X.blitFramebuffer(Xe,st,Le,Re,Ke,Et,Le,Re,X.DEPTH_BUFFER_BIT,X.NEAREST)):zt?X.copyTexSubImage3D(Ze,Z,Ke,Et,Pt+Hn,Xe,st,Le,Re):X.copyTexSubImage2D(Ze,Z,Ke,Et,Pt+Hn,Xe,st,Le,Re);Ve.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else zt?C.isDataTexture||C.isData3DTexture?X.texSubImage3D(Ze,Z,Ke,Et,Pt,Le,Re,qe,xn,ht,Mt.data):K.isCompressedArrayTexture?X.compressedTexSubImage3D(Ze,Z,Ke,Et,Pt,Le,Re,qe,xn,Mt.data):X.texSubImage3D(Ze,Z,Ke,Et,Pt,Le,Re,qe,xn,ht,Mt):C.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Z,Ke,Et,Le,Re,xn,ht,Mt.data):C.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Z,Ke,Et,Mt.width,Mt.height,xn,Mt.data):X.texSubImage2D(X.TEXTURE_2D,Z,Ke,Et,Le,Re,xn,ht,Mt);X.pixelStorei(X.UNPACK_ROW_LENGTH,_i),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Rt),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Sn),X.pixelStorei(X.UNPACK_SKIP_ROWS,vi),X.pixelStorei(X.UNPACK_SKIP_IMAGES,nn),Z===0&&K.generateMipmaps&&X.generateMipmap(Ze),Ve.unbindTexture()},this.copyTextureToTexture3D=function(C,K,ae=null,le=null,Z=0){return C.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,C=arguments[2],K=arguments[3],Z=arguments[4]||0),Ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,K,ae,le,Z)},this.initRenderTarget=function(C){Ue.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Ve.unbindTexture()},this.resetState=function(){P=0,D=0,O=null,Ve.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}class Sf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new lt(e),this.density=t}clone(){return new Sf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class b0 extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class dw{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const In=new V;class Mf{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ri(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),a=Ut(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const h_=new V,f_=new Lt,p_=new Lt,hw=new V,m_=new ft,hc=new V,Zd=new Vi,g_=new ft,Qd=new Uo;class fw extends It{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mg,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vr),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hc),this.boundingBox.expandByPoint(hc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,hc),this.boundingSphere.expandByPoint(hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zd.copy(this.boundingSphere),Zd.applyMatrix4(s),e.ray.intersectsSphere(Zd)!==!1&&(g_.copy(s).invert(),Qd.copy(e.ray).applyMatrix4(g_),!(this.boundingBox!==null&&Qd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===mg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,s=this.geometry;f_.fromBufferAttribute(s.attributes.skinIndex,e),p_.fromBufferAttribute(s.attributes.skinWeight,e),h_.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let a=0;a<4;a++){const c=p_.getComponent(a);if(c!==0){const u=f_.getComponent(a);m_.multiplyMatrices(i.bones[u].matrixWorld,i.boneInverses[u]),t.addScaledVector(hw.copy(h_).applyMatrix4(m_),c)}}return t.applyMatrix4(this.bindMatrixInverse)}}class R0 extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class C0 extends ln{constructor(e=null,t=1,i=1,s,a,c,u,h,f=kn,p=kn,g,_){super(null,c,u,h,f,p,s,a,g,_),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const __=new ft,pw=new ft;class Ef{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new ft;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,c=e.length;a<c;a++){const u=e[a]?e[a].matrixWorld:pw;__.multiplyMatrices(u,t[a]),__.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ef(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new C0(t,e,e,mi,Pi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){const a=e.bones[i];let c=t[a];c===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),c=new R0),this.bones.push(c),this.boneInverses.push(new ft().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){const c=t[s];e.bones.push(c.uuid);const u=i[s];e.boneInverses.push(u.toArray())}return e}}class Zh extends Fn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new ft,v_=new ft,fc=[],y_=new vr,mw=new ft,Ma=new It,Ea=new Vi;class gw extends It{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),y_.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(y_)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,mo),Ea.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,c=e*a+1;for(let u=0;u<i.length;u++)i[u]=s[c+u]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ma.geometry=this.geometry,Ma.material=this.material,Ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),e.ray.intersectsSphere(Ea)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,mo),v_.multiplyMatrices(i,mo),Ma.matrixWorld=v_,Ma.raycast(e,fc);for(let c=0,u=fc.length;c<u;c++){const h=fc[c];h.instanceId=a,h.object=this,t.push(h)}fc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new C0(new Float32Array(s*this.count),s,this.count,hf,Pi));const a=this.morphTexture.source.data.data;let c=0;for(let f=0;f<i.length;f++)c+=i[f];const u=this.geometry.morphTargetsRelative?1:1-c,h=s*e;a[h]=u,a.set(i,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Fc extends zi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pc=new V,Lc=new V,x_=new ft,Ta=new Uo,pc=new Vi,Jd=new V,S_=new V;class Oa extends jt{constructor(e=new Bn,t=new Fc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Pc.fromBufferAttribute(t,s-1),Lc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Pc.distanceTo(Lc);e.setAttribute("lineDistance",new cn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(s),pc.radius+=a,e.ray.intersectsSphere(pc)===!1)return;x_.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(x_);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=this.isLineSegments?2:1,p=i.index,_=i.attributes.position;if(p!==null){const x=Math.max(0,c.start),M=Math.min(p.count,c.start+c.count);for(let E=x,S=M-1;E<S;E+=f){const y=p.getX(E),U=p.getX(E+1),I=mc(this,e,Ta,h,y,U);I&&t.push(I)}if(this.isLineLoop){const E=p.getX(M-1),S=p.getX(x),y=mc(this,e,Ta,h,E,S);y&&t.push(y)}}else{const x=Math.max(0,c.start),M=Math.min(_.count,c.start+c.count);for(let E=x,S=M-1;E<S;E+=f){const y=mc(this,e,Ta,h,E,E+1);y&&t.push(y)}if(this.isLineLoop){const E=mc(this,e,Ta,h,M-1,x);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function mc(o,e,t,i,s,a){const c=o.geometry.attributes.position;if(Pc.fromBufferAttribute(c,s),Lc.fromBufferAttribute(c,a),t.distanceSqToSegment(Pc,Lc,Jd,S_)>i)return;Jd.applyMatrix4(o.matrixWorld);const h=e.ray.origin.distanceTo(Jd);if(!(h<e.near||h>e.far))return{distance:h,point:S_.clone().applyMatrix4(o.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:o}}const M_=new V,E_=new V;class _w extends Oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)M_.fromBufferAttribute(t,s),E_.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+M_.distanceTo(E_);e.setAttribute("lineDistance",new cn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vw extends Oa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class P0 extends zi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const T_=new ft,Qh=new Uo,gc=new Vi,_c=new V;class yw extends jt{constructor(e=new Bn,t=new P0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,c=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(s),gc.radius+=a,e.ray.intersectsSphere(gc)===!1)return;T_.copy(s).invert(),Qh.copy(e.ray).applyMatrix4(T_);const u=a/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,f=i.index,g=i.attributes.position;if(f!==null){const _=Math.max(0,c.start),x=Math.min(f.count,c.start+c.count);for(let M=_,E=x;M<E;M++){const S=f.getX(M);_c.fromBufferAttribute(g,S),w_(_c,S,h,s,e,t,this)}}else{const _=Math.max(0,c.start),x=Math.min(g.count,c.start+c.count);for(let M=_,E=x;M<E;M++)_c.fromBufferAttribute(g,M),w_(_c,M,h,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=s.length;a<c;a++){const u=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}}function w_(o,e,t,i,s,a,c){const u=Qh.distanceSqToPoint(o);if(u<t){const h=new V;Qh.closestPointToPoint(o,h),h.applyMatrix4(i);const f=s.ray.origin.distanceTo(h);if(f<s.near||f>s.far)return;a.push({distance:f,distanceToRay:Math.sqrt(u),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class xw extends ln{constructor(e,t,i,s,a,c,u,h,f){super(e,t,i,s,a,c,u,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tf extends Bn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],c=[],u=[],h=[],f=new V,p=new it;c.push(0,0,0),u.push(0,0,1),h.push(.5,.5);for(let g=0,_=3;g<=t;g++,_+=3){const x=i+g/t*s;f.x=e*Math.cos(x),f.y=e*Math.sin(x),c.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(c[_]/e+1)/2,p.y=(c[_+1]/e+1)/2,h.push(p.x,p.y)}for(let g=1;g<=t;g++)a.push(g,g+1,0);this.setIndex(a),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tf(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class wf extends Bn{constructor(e=1,t=1,i=1,s=32,a=1,c=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:c,thetaStart:u,thetaLength:h};const f=this;s=Math.floor(s),a=Math.floor(a);const p=[],g=[],_=[],x=[];let M=0;const E=[],S=i/2;let y=0;U(),c===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(p),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(_,3)),this.setAttribute("uv",new cn(x,2));function U(){const b=new V,Y=new V;let P=0;const D=(t-e)/i;for(let O=0;O<=a;O++){const R=[],A=O/a,F=A*(t-e)+e;for(let te=0;te<=s;te++){const j=te/s,fe=j*h+u,de=Math.sin(fe),ue=Math.cos(fe);Y.x=F*de,Y.y=-A*i+S,Y.z=F*ue,g.push(Y.x,Y.y,Y.z),b.set(de,D,ue).normalize(),_.push(b.x,b.y,b.z),x.push(j,1-A),R.push(M++)}E.push(R)}for(let O=0;O<s;O++)for(let R=0;R<a;R++){const A=E[R][O],F=E[R+1][O],te=E[R+1][O+1],j=E[R][O+1];(e>0||R!==0)&&(p.push(A,F,j),P+=3),(t>0||R!==a-1)&&(p.push(F,te,j),P+=3)}f.addGroup(y,P,0),y+=P}function I(b){const Y=M,P=new it,D=new V;let O=0;const R=b===!0?e:t,A=b===!0?1:-1;for(let te=1;te<=s;te++)g.push(0,S*A,0),_.push(0,A,0),x.push(.5,.5),M++;const F=M;for(let te=0;te<=s;te++){const fe=te/s*h+u,de=Math.cos(fe),ue=Math.sin(fe);D.x=R*ue,D.y=S*A,D.z=R*de,g.push(D.x,D.y,D.z),_.push(0,A,0),P.x=de*.5+.5,P.y=ue*.5*A+.5,x.push(P.x,P.y),M++}for(let te=0;te<s;te++){const j=Y+te,fe=F+te;b===!0?p.push(fe,fe+1,j):p.push(fe+1,fe,j),O+=3}f.addGroup(y,O,b===!0?1:2),y+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wf(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Af extends Bn{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const h=Math.min(c+u,Math.PI);let f=0;const p=[],g=new V,_=new V,x=[],M=[],E=[],S=[];for(let y=0;y<=i;y++){const U=[],I=y/i;let b=0;y===0&&c===0?b=.5/t:y===i&&h===Math.PI&&(b=-.5/t);for(let Y=0;Y<=t;Y++){const P=Y/t;g.x=-e*Math.cos(s+P*a)*Math.sin(c+I*u),g.y=e*Math.cos(c+I*u),g.z=e*Math.sin(s+P*a)*Math.sin(c+I*u),M.push(g.x,g.y,g.z),_.copy(g).normalize(),E.push(_.x,_.y,_.z),S.push(P+b,1-I),U.push(f++)}p.push(U)}for(let y=0;y<i;y++)for(let U=0;U<t;U++){const I=p[y][U+1],b=p[y][U],Y=p[y+1][U],P=p[y+1][U+1];(y!==0||c>0)&&x.push(I,b,P),(y!==i-1||h<Math.PI)&&x.push(b,Y,P)}this.setIndex(x),this.setAttribute("position",new cn(M,3)),this.setAttribute("normal",new cn(E,3)),this.setAttribute("uv",new cn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Af(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Lo extends zi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=c0,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gi extends Lo{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function vc(o,e,t){return!o||!t&&o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Sw(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function Mw(o){function e(s,a){return o[s]-o[a]}const t=o.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function A_(o,e,t){const i=o.length,s=new o.constructor(i);for(let a=0,c=0;c!==i;++a){const u=t[a]*e;for(let h=0;h!==e;++h)s[c++]=o[u+h]}return s}function L0(o,e,t,i){let s=1,a=o[0];for(;a!==void 0&&a[i]===void 0;)a=o[s++];if(a===void 0)return;let c=a[i];if(c!==void 0)if(Array.isArray(c))do c=a[i],c!==void 0&&(e.push(a.time),t.push.apply(t,c)),a=o[s++];while(a!==void 0);else if(c.toArray!==void 0)do c=a[i],c!==void 0&&(e.push(a.time),c.toArray(t,t.length)),a=o[s++];while(a!==void 0);else do c=a[i],c!==void 0&&(e.push(a.time),t.push(c)),a=o[s++];while(a!==void 0)}class Ba{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,s=t[i],a=t[i-1];e:{t:{let c;n:{i:if(!(e<s)){for(let u=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(a=s,s=t[++i],e<s)break t}c=t.length;break n}if(!(e>=a)){const u=t[1];e<u&&(i=2,a=u);for(let h=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=a,a=t[--i-1],e>=a)break t}c=i,i=0;break n}break e}for(;i<c;){const u=i+c>>>1;e<t[u]?c=u:i=u+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let c=0;c!==s;++c)t[c]=i[a+c];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ew extends Ba{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gg,endingEnd:gg}}intervalChanged_(e,t,i){const s=this.parameterPositions;let a=e-2,c=e+1,u=s[a],h=s[c];if(u===void 0)switch(this.getSettings_().endingStart){case _g:a=e,u=2*t-i;break;case vg:a=s.length-2,u=t+s[a]-s[a+1];break;default:a=e,u=i}if(h===void 0)switch(this.getSettings_().endingEnd){case _g:c=e,h=2*i-t;break;case vg:c=1,h=i+s[1]-s[0];break;default:c=e-1,h=t}const f=(i-t)*.5,p=this.valueSize;this._weightPrev=f/(t-u),this._weightNext=f/(h-i),this._offsetPrev=a*p,this._offsetNext=c*p}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=e*u,f=h-u,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,x=this._weightNext,M=(i-t)/(s-t),E=M*M,S=E*M,y=-_*S+2*_*E-_*M,U=(1+_)*S+(-1.5-2*_)*E+(-.5+_)*M+1,I=(-1-x)*S+(1.5+x)*E+.5*M,b=x*S-x*E;for(let Y=0;Y!==u;++Y)a[Y]=y*c[p+Y]+U*c[f+Y]+I*c[h+Y]+b*c[g+Y];return a}}class Tw extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=e*u,f=h-u,p=(i-t)/(s-t),g=1-p;for(let _=0;_!==u;++_)a[_]=c[f+_]*g+c[h+_]*p;return a}}class ww extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Wi{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vc(t,this.TimeBufferType),this.values=vc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vc(e.times,Array),values:vc(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ww(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tw(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ew(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Na:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ed:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ed}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){const i=this.times,s=i.length;let a=0,c=s-1;for(;a!==s&&i[a]<e;)++a;for(;c!==-1&&i[c]>t;)--c;if(++c,a!==0||c!==s){a>=c&&(c=Math.max(c,1),a=c-1);const u=this.getValueSize();this.times=i.slice(a,c),this.values=this.values.slice(a*u,c*u)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let u=0;u!==a;u++){const h=i[u];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,h),e=!1;break}if(c!==null&&c>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,h,c),e=!1;break}c=h}if(s!==void 0&&Sw(s))for(let u=0,h=s.length;u!==h;++u){const f=s[u];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ed,a=e.length-1;let c=1;for(let u=1;u<a;++u){let h=!1;const f=e[u],p=e[u+1];if(f!==p&&(u!==1||f!==e[0]))if(s)h=!0;else{const g=u*i,_=g-i,x=g+i;for(let M=0;M!==i;++M){const E=t[g+M];if(E!==t[_+M]||E!==t[x+M]){h=!0;break}}}if(h){if(u!==c){e[c]=e[u];const g=u*i,_=c*i;for(let x=0;x!==i;++x)t[_+x]=t[g+x]}++c}}if(a>0){e[c]=e[a];for(let u=a*i,h=c*i,f=0;f!==i;++f)t[h+f]=t[u+f];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Ua;class Fo extends Wi{constructor(e,t,i){super(e,t,i)}}Fo.prototype.ValueTypeName="bool";Fo.prototype.ValueBufferType=Array;Fo.prototype.DefaultInterpolation=Na;Fo.prototype.InterpolantFactoryMethodLinear=void 0;Fo.prototype.InterpolantFactoryMethodSmooth=void 0;class D0 extends Wi{}D0.prototype.ValueTypeName="color";class Do extends Wi{}Do.prototype.ValueTypeName="number";class Aw extends Ba{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=(i-t)/(s-t);let f=e*u;for(let p=f+u;f!==p;f+=4)Hi.slerpFlat(a,0,c,f-u,c,f,h);return a}}class Io extends Wi{InterpolantFactoryMethodLinear(e){return new Aw(this.times,this.values,this.getValueSize(),e)}}Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;class Oo extends Wi{constructor(e,t,i){super(e,t,i)}}Oo.prototype.ValueTypeName="string";Oo.prototype.ValueBufferType=Array;Oo.prototype.DefaultInterpolation=Na;Oo.prototype.InterpolantFactoryMethodLinear=void 0;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;class No extends Wi{}No.prototype.ValueTypeName="vector";class bw{constructor(e="",t=-1,i=[],s=wx){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Li(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,s=1/(e.fps||1);for(let c=0,u=i.length;c!==u;++c)t.push(Cw(i[c]).scale(s));const a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a}static toJSON(e){const t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let a=0,c=i.length;a!==c;++a)t.push(Wi.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){const a=t.length,c=[];for(let u=0;u<a;u++){let h=[],f=[];h.push((u+a-1)%a,u,(u+1)%a),f.push(0,1,0);const p=Mw(h);h=A_(h,1,p),f=A_(f,1,p),!s&&h[0]===0&&(h.push(a),f.push(f[0])),c.push(new Do(".morphTargetInfluences["+t[u].name+"]",h,f).scale(1/i))}return new this(e,-1,c)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const s={},a=/^([\w-]*?)([\d]+)$/;for(let u=0,h=e.length;u<h;u++){const f=e[u],p=f.name.match(a);if(p&&p.length>1){const g=p[1];let _=s[g];_||(s[g]=_=[]),_.push(f)}}const c=[];for(const u in s)c.push(this.CreateFromMorphTargetSequence(u,s[u],t,i));return c}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(g,_,x,M,E){if(x.length!==0){const S=[],y=[];L0(x,S,y,M),S.length!==0&&E.push(new g(_,S,y))}},s=[],a=e.name||"default",c=e.fps||30,u=e.blendMode;let h=e.length||-1;const f=e.hierarchy||[];for(let g=0;g<f.length;g++){const _=f[g].keys;if(!(!_||_.length===0))if(_[0].morphTargets){const x={};let M;for(M=0;M<_.length;M++)if(_[M].morphTargets)for(let E=0;E<_[M].morphTargets.length;E++)x[_[M].morphTargets[E]]=-1;for(const E in x){const S=[],y=[];for(let U=0;U!==_[M].morphTargets.length;++U){const I=_[M];S.push(I.time),y.push(I.morphTarget===E?1:0)}s.push(new Do(".morphTargetInfluence["+E+"]",S,y))}h=x.length*c}else{const x=".bones["+t[g].name+"]";i(No,x+".position",_,"pos",s),i(Io,x+".quaternion",_,"rot",s),i(No,x+".scale",_,"scl",s)}}return s.length===0?null:new this(a,h,s,u)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,s=e.length;i!==s;++i){const a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Rw(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Do;case"vector":case"vector2":case"vector3":case"vector4":return No;case"color":return D0;case"quaternion":return Io;case"bool":case"boolean":return Fo;case"string":return Oo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Cw(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Rw(o.type);if(o.times===void 0){const t=[],i=[];L0(o.keys,t,i,"value"),o.times=t,o.values=i}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const Kr={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Pw{constructor(e,t,i){const s=this;let a=!1,c=0,u=0,h;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(p){u++,a===!1&&s.onStart!==void 0&&s.onStart(p,c,u),a=!0},this.itemEnd=function(p){c++,s.onProgress!==void 0&&s.onProgress(p,c,u),c===u&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,g){return f.push(p,g),this},this.removeHandler=function(p){const g=f.indexOf(p);return g!==-1&&f.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=f.length;g<_;g+=2){const x=f[g],M=f[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return M}return null}}}const Lw=new Pw;class Bo{constructor(e){this.manager=e!==void 0?e:Lw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";const ar={};class Dw extends Error{constructor(e,t){super(e),this.response=t}}class I0 extends Bo{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Kr.get(e);if(a!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0),a;if(ar[e]!==void 0){ar[e].push({onLoad:t,onProgress:i,onError:s});return}ar[e]=[],ar[e].push({onLoad:t,onProgress:i,onError:s});const c=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),u=this.mimeType,h=this.responseType;fetch(c).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const p=ar[e],g=f.body.getReader(),_=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),x=_?parseInt(_):0,M=x!==0;let E=0;const S=new ReadableStream({start(y){U();function U(){g.read().then(({done:I,value:b})=>{if(I)y.close();else{E+=b.byteLength;const Y=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:x});for(let P=0,D=p.length;P<D;P++){const O=p[P];O.onProgress&&O.onProgress(Y)}y.enqueue(b),U()}},I=>{y.error(I)})}}});return new Response(S)}else throw new Dw(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(h){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(p=>new DOMParser().parseFromString(p,u));case"json":return f.json();default:if(u===void 0)return f.text();{const g=/charset="?([^;"\s]*)"?/i.exec(u),_=g&&g[1]?g[1].toLowerCase():void 0,x=new TextDecoder(_);return f.arrayBuffer().then(M=>x.decode(M))}}}).then(f=>{Kr.add(e,f);const p=ar[e];delete ar[e];for(let g=0,_=p.length;g<_;g++){const x=p[g];x.onLoad&&x.onLoad(f)}}).catch(f=>{const p=ar[e];if(p===void 0)throw this.manager.itemError(e),f;delete ar[e];for(let g=0,_=p.length;g<_;g++){const x=p[g];x.onError&&x.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Iw extends Bo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,c=Kr.get(e);if(c!==void 0)return a.manager.itemStart(e),setTimeout(function(){t&&t(c),a.manager.itemEnd(e)},0),c;const u=ka("img");function h(){p(),Kr.add(e,this),t&&t(this),a.manager.itemEnd(e)}function f(g){p(),s&&s(g),a.manager.itemError(e),a.manager.itemEnd(e)}function p(){u.removeEventListener("load",h,!1),u.removeEventListener("error",f,!1)}return u.addEventListener("load",h,!1),u.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),a.manager.itemStart(e),u.src=e,u}}class Nw extends Bo{constructor(e){super(e)}load(e,t,i,s){const a=new ln,c=new Iw(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(u){a.image=u,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class Oc extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Uw extends Oc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const eh=new ft,b_=new V,R_=new V;class bf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vf,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;b_.setFromMatrixPosition(e.matrixWorld),t.position.copy(b_),R_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(R_),t.updateMatrixWorld(),eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class kw extends bf{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Co*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Fw extends Oc{constructor(e,t,i=0,s=Math.PI/3,a=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=i,this.angle=s,this.penumbra=a,this.decay=c,this.map=null,this.shadow=new kw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const C_=new ft,wa=new V,th=new V;class Ow extends bf{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new Lt(2,1,1,1),new Lt(0,1,1,1),new Lt(3,1,1,1),new Lt(1,1,1,1),new Lt(3,0,1,1),new Lt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),i.position.copy(wa),th.copy(i.position),th.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(th),i.updateMatrixWorld(),s.makeTranslation(-wa.x,-wa.y,-wa.z),C_.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(C_)}}class Rf extends Oc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Ow}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Bw extends bf{constructor(){super(new yf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class N0 extends Oc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Bw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Da{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class zw extends Bo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,c=Kr.get(e);if(c!==void 0){if(a.manager.itemStart(e),c.then){c.then(f=>{t&&t(f),a.manager.itemEnd(e)}).catch(f=>{s&&s(f)});return}return setTimeout(function(){t&&t(c),a.manager.itemEnd(e)},0),c}const u={};u.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",u.headers=this.requestHeader;const h=fetch(e,u).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(f){return Kr.add(e,f),t&&t(f),a.manager.itemEnd(e),f}).catch(function(f){s&&s(f),Kr.remove(e),a.manager.itemError(e),a.manager.itemEnd(e)});Kr.add(e,h),a.manager.itemStart(e)}}class Hw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=P_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=P_();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function P_(){return performance.now()}const Cf="\\[\\]\\.:\\/",Vw=new RegExp("["+Cf+"]","g"),Pf="[^"+Cf+"]",Gw="[^"+Cf.replace("\\.","")+"]",Ww=/((?:WC+[\/:])*)/.source.replace("WC",Pf),jw=/(WCOD+)?/.source.replace("WCOD",Gw),Xw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),Yw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),qw=new RegExp("^"+Ww+jw+Xw+Yw+"$"),Kw=["material","materials","bones","map"];class $w{constructor(e,t,i){const s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class kt{constructor(e,t,i){this.path=t,this.parsedPath=i||kt.parseTrackName(t),this.node=kt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new kt.Composite(e,t,i):new kt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vw,"")}static parseTrackName(e){const t=qw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const a=i.nodeName.substring(s+1);Kw.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(a){for(let c=0;c<a.length;c++){const u=a[c];if(u.name===t||u.uuid===t)return u;const h=i(u.children);if(h)return h}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,s=t.propertyName;let a=t.propertyIndex;if(e||(e=kt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===f){f=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const c=e[s];if(c===void 0){const f=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let u=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?u=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}h=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(h=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}kt.Composite=$w;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const L_=new ft;class Zw{constructor(e,t,i=0,s=1/0){this.ray=new Uo(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new _f,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return L_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(L_),this}intersectObject(e,t=!0,i=[]){return Jh(e,this,i,t),i.sort(D_),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Jh(e[s],this,i,t);return i.sort(D_),i}}function D_(o,e){return o.distance-e.distance}function Jh(o,e,t,i){let s=!0;if(o.layers.test(e.layers)&&o.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=o.children;for(let c=0,u=a.length;c<u;c++)Jh(a[c],e,t,!0)}}class I_{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(yn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const N_=new V;let yc,nh;class Qw extends jt{constructor(e=new V(0,0,1),t=new V(0,0,0),i=1,s=16776960,a=i*.2,c=a*.2){super(),this.type="ArrowHelper",yc===void 0&&(yc=new Bn,yc.setAttribute("position",new cn([0,0,0,0,1,0],3)),nh=new wf(0,.5,1,5,1),nh.translate(0,-.5,0)),this.position.copy(t),this.line=new Oa(yc,new Fc({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new It(nh,new Bi({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,c)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{N_.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(N_,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class Jw extends Rs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lf);const U_={type:"change"},Lf={type:"start"},U0={type:"end"},xc=new Uo,k_=new Yr,eA=Math.cos(70*fi.DEG2RAD),on=new V,qn=2*Math.PI,Bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ih=1e-6;class tA extends Jw{constructor(e,t=null){super(e,t),this.state=Bt.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yo.ROTATE,MIDDLE:yo.DOLLY,RIGHT:yo.PAN},this.touches={ONE:_o.ROTATE,TWO:_o.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Hi,this._lastTargetPosition=new V,this._quat=new Hi().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new I_,this._sphericalDelta=new I_,this._scale=1,this._panOffset=new V,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new V,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iA.bind(this),this._onPointerDown=nA.bind(this),this._onPointerUp=rA.bind(this),this._onContextMenu=dA.bind(this),this._onMouseWheel=aA.bind(this),this._onKeyDown=lA.bind(this),this._onTouchStart=cA.bind(this),this._onTouchMove=uA.bind(this),this._onMouseDown=sA.bind(this),this._onMouseMove=oA.bind(this),this._interceptControlDown=hA.bind(this),this._interceptControlUp=fA.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(U_),this.update(),this.state=Bt.NONE}update(e=null){const t=this.object.position;on.copy(t).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qn:i>Math.PI&&(i-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=c!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),t.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const u=on.length();c=this._clampDistance(u*this._scale);const h=u-c;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),a=!!h}else if(this.object.isOrthographicCamera){const u=new V(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=h!==this.object.zoom;const f=new V(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),c=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(xc.origin.copy(this.object.position),xc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xc.direction))<eA?this.object.lookAt(this.target):(k_.setFromNormalAndCoplanarPoint(this.object.up,this.target),xc.intersectPlane(k_,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ih||this._lastTargetPosition.distanceToSquared(this.target)>ih?(this.dispatchEvent(U_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?qn/60*this.autoRotateSpeed*e:qn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){on.setFromMatrixColumn(t,0),on.multiplyScalar(-e),this._panOffset.add(on)}_panUp(e,t){this.screenSpacePanning===!0?on.setFromMatrixColumn(t,1):(on.setFromMatrixColumn(t,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(e),this._panOffset.add(on)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;on.copy(s).sub(this.target);let a=on.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,c=i.width,u=i.height;this._mouse.x=s/c*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-qn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/t.clientHeight),this._rotateUp(qn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(c,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new it,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function nA(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function iA(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function rA(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(U0),this.state=Bt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function sA(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case yo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Bt.DOLLY;break;case yo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Bt.ROTATE}break;case yo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Bt.PAN}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(Lf)}function oA(o){switch(this.state){case Bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function aA(o){this.enabled===!1||this.enableZoom===!1||this.state!==Bt.NONE||(o.preventDefault(),this.dispatchEvent(Lf),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(U0))}function lA(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function cA(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case _o.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Bt.TOUCH_ROTATE;break;case _o.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Bt.TOUCH_PAN;break;default:this.state=Bt.NONE}break;case 2:switch(this.touches.TWO){case _o.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Bt.TOUCH_DOLLY_PAN;break;case _o.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Bt.TOUCH_DOLLY_ROTATE;break;default:this.state=Bt.NONE}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(Lf)}function uA(o){switch(this._trackPointer(o),this.state){case Bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Bt.NONE}}function dA(o){this.enabled!==!1&&o.preventDefault()}function hA(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fA(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function F_(o,e){if(e===Ax)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Yh||e===l0){let t=o.getIndex();if(t===null){const c=[],u=o.getAttribute("position");if(u!==void 0){for(let h=0;h<u.count;h++)c.push(h);o.setIndex(c),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const i=t.count-2,s=[];if(e===Yh)for(let c=1;c<=i;c++)s.push(t.getX(0)),s.push(t.getX(c)),s.push(t.getX(c+1));else for(let c=0;c<i;c++)c%2===0?(s.push(t.getX(c)),s.push(t.getX(c+1)),s.push(t.getX(c+2))):(s.push(t.getX(c+2)),s.push(t.getX(c+1)),s.push(t.getX(c)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=o.clone();return a.setIndex(s),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class pA extends Bo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yA(t)}),this.register(function(t){return new xA(t)}),this.register(function(t){return new CA(t)}),this.register(function(t){return new PA(t)}),this.register(function(t){return new LA(t)}),this.register(function(t){return new MA(t)}),this.register(function(t){return new EA(t)}),this.register(function(t){return new TA(t)}),this.register(function(t){return new wA(t)}),this.register(function(t){return new vA(t)}),this.register(function(t){return new AA(t)}),this.register(function(t){return new SA(t)}),this.register(function(t){return new RA(t)}),this.register(function(t){return new bA(t)}),this.register(function(t){return new gA(t)}),this.register(function(t){return new DA(t)}),this.register(function(t){return new IA(t)})}load(e,t,i,s){const a=this;let c;if(this.resourcePath!=="")c=this.resourcePath;else if(this.path!==""){const f=Da.extractUrlBase(e);c=Da.resolveURL(f,this.path)}else c=Da.extractUrlBase(e);this.manager.itemStart(e);const u=function(f){s?s(f):console.error(f),a.manager.itemError(e),a.manager.itemEnd(e)},h=new I0(this.manager);h.setPath(this.path),h.setResponseType("arraybuffer"),h.setRequestHeader(this.requestHeader),h.setWithCredentials(this.withCredentials),h.load(e,function(f){try{a.parse(f,c,function(p){t(p),a.manager.itemEnd(e)},u)}catch(p){u(p)}},i,u)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a;const c={},u={},h=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(h.decode(new Uint8Array(e,0,4))===k0){try{c[St.KHR_BINARY_GLTF]=new NA(e)}catch(g){s&&s(g);return}a=JSON.parse(c[St.KHR_BINARY_GLTF].content)}else a=JSON.parse(h.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new YA(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let p=0;p<this.pluginCallbacks.length;p++){const g=this.pluginCallbacks[p](f);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),u[g.name]=g,c[g.name]=!0}if(a.extensionsUsed)for(let p=0;p<a.extensionsUsed.length;++p){const g=a.extensionsUsed[p],_=a.extensionsRequired||[];switch(g){case St.KHR_MATERIALS_UNLIT:c[g]=new _A;break;case St.KHR_DRACO_MESH_COMPRESSION:c[g]=new UA(a,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:c[g]=new kA;break;case St.KHR_MESH_QUANTIZATION:c[g]=new FA;break;default:_.indexOf(g)>=0&&u[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}f.setExtensions(c),f.setPlugins(u),f.parse(i,s)}parseAsync(e,t){const i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}}function mA(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class gA{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let s=t.cache.get(i);if(s)return s;const a=t.json,h=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let f;const p=new lt(16777215);h.color!==void 0&&p.setRGB(h.color[0],h.color[1],h.color[2],On);const g=h.range!==void 0?h.range:0;switch(h.type){case"directional":f=new N0(p),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new Rf(p),f.distance=g;break;case"spot":f=new Fw(p),f.distance=g,h.spot=h.spot||{},h.spot.innerConeAngle=h.spot.innerConeAngle!==void 0?h.spot.innerConeAngle:0,h.spot.outerConeAngle=h.spot.outerConeAngle!==void 0?h.spot.outerConeAngle:Math.PI/4,f.angle=h.spot.outerConeAngle,f.penumbra=1-h.spot.innerConeAngle/h.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+h.type)}return f.position.set(0,0,0),f.decay=2,cr(f,h),h.intensity!==void 0&&(f.intensity=h.intensity),f.name=t.createUniqueName(h.name||"light_"+e),s=Promise.resolve(f),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,a=i.json.nodes[e],u=(a.extensions&&a.extensions[this.name]||{}).light;return u===void 0?null:this._loadLight(u).then(function(h){return i._getNodeRef(t.cache,u,h)})}}class _A{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return Bi}extendParams(e,t,i){const s=[];e.color=new lt(1,1,1),e.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const c=a.baseColorFactor;e.color.setRGB(c[0],c[1],c[2],On),e.opacity=c[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,an))}return Promise.all(s)}}class vA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name].emissiveStrength;return a!==void 0&&(t.emissiveIntensity=a),Promise.resolve()}}class yA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];if(c.clearcoatFactor!==void 0&&(t.clearcoat=c.clearcoatFactor),c.clearcoatTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatMap",c.clearcoatTexture)),c.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=c.clearcoatRoughnessFactor),c.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"clearcoatRoughnessMap",c.clearcoatRoughnessTexture)),c.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(t,"clearcoatNormalMap",c.clearcoatNormalTexture)),c.clearcoatNormalTexture.scale!==void 0)){const u=c.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(u,u)}return Promise.all(a)}}class xA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class SA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.iridescenceFactor!==void 0&&(t.iridescence=c.iridescenceFactor),c.iridescenceTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceMap",c.iridescenceTexture)),c.iridescenceIor!==void 0&&(t.iridescenceIOR=c.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),c.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=c.iridescenceThicknessMinimum),c.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=c.iridescenceThicknessMaximum),c.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(t,"iridescenceThicknessMap",c.iridescenceThicknessTexture)),Promise.all(a)}}class MA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[];t.sheenColor=new lt(0,0,0),t.sheenRoughness=0,t.sheen=1;const c=s.extensions[this.name];if(c.sheenColorFactor!==void 0){const u=c.sheenColorFactor;t.sheenColor.setRGB(u[0],u[1],u[2],On)}return c.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=c.sheenRoughnessFactor),c.sheenColorTexture!==void 0&&a.push(i.assignTexture(t,"sheenColorMap",c.sheenColorTexture,an)),c.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(t,"sheenRoughnessMap",c.sheenRoughnessTexture)),Promise.all(a)}}class EA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.transmissionFactor!==void 0&&(t.transmission=c.transmissionFactor),c.transmissionTexture!==void 0&&a.push(i.assignTexture(t,"transmissionMap",c.transmissionTexture)),Promise.all(a)}}class TA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];t.thickness=c.thicknessFactor!==void 0?c.thicknessFactor:0,c.thicknessTexture!==void 0&&a.push(i.assignTexture(t,"thicknessMap",c.thicknessTexture)),t.attenuationDistance=c.attenuationDistance||1/0;const u=c.attenuationColor||[1,1,1];return t.attenuationColor=new lt().setRGB(u[0],u[1],u[2],On),Promise.all(a)}}class wA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=s.extensions[this.name];return t.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class AA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];t.specularIntensity=c.specularFactor!==void 0?c.specularFactor:1,c.specularTexture!==void 0&&a.push(i.assignTexture(t,"specularIntensityMap",c.specularTexture));const u=c.specularColorFactor||[1,1,1];return t.specularColor=new lt().setRGB(u[0],u[1],u[2],On),c.specularColorTexture!==void 0&&a.push(i.assignTexture(t,"specularColorMap",c.specularColorTexture,an)),Promise.all(a)}}class bA{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return t.bumpScale=c.bumpFactor!==void 0?c.bumpFactor:1,c.bumpTexture!==void 0&&a.push(i.assignTexture(t,"bumpMap",c.bumpTexture)),Promise.all(a)}}class RA{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Gi}extendMaterialParams(e,t){const i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const a=[],c=s.extensions[this.name];return c.anisotropyStrength!==void 0&&(t.anisotropy=c.anisotropyStrength),c.anisotropyRotation!==void 0&&(t.anisotropyRotation=c.anisotropyRotation),c.anisotropyTexture!==void 0&&a.push(i.assignTexture(t,"anisotropyMap",c.anisotropyTexture)),Promise.all(a)}}class CA{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const a=s.extensions[this.name],c=t.options.ktx2Loader;if(!c){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,c)}}class PA{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const c=a.extensions[t],u=s.images[c.source];let h=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(h=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,h);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class LA{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;const c=a.extensions[t],u=s.images[c.source];let h=i.textureLoader;if(u.uri){const f=i.options.manager.getHandler(u.uri);f!==null&&(h=f)}return this.detectSupport().then(function(f){if(f)return i.loadTextureImage(e,c.source,h);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class DA{constructor(e){this.name=St.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),c=this.parser.options.meshoptDecoder;if(!c||!c.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(u){const h=s.byteOffset||0,f=s.byteLength||0,p=s.count,g=s.byteStride,_=new Uint8Array(u,h,f);return c.decodeGltfBufferAsync?c.decodeGltfBufferAsync(p,g,_,s.mode,s.filter).then(function(x){return x.buffer}):c.ready.then(function(){const x=new ArrayBuffer(p*g);return c.decodeGltfBuffer(new Uint8Array(x),p,g,_,s.mode,s.filter),x})})}else return null}}class IA{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const s=t.meshes[i.mesh];for(const f of s.primitives)if(f.mode!==hi.TRIANGLES&&f.mode!==hi.TRIANGLE_STRIP&&f.mode!==hi.TRIANGLE_FAN&&f.mode!==void 0)return null;const c=i.extensions[this.name].attributes,u=[],h={};for(const f in c)u.push(this.parser.getDependency("accessor",c[f]).then(p=>(h[f]=p,h[f])));return u.length<1?null:(u.push(this.parser.createNodeMesh(e)),Promise.all(u).then(f=>{const p=f.pop(),g=p.isGroup?p.children:[p],_=f[0].count,x=[];for(const M of g){const E=new ft,S=new V,y=new Hi,U=new V(1,1,1),I=new gw(M.geometry,M.material,_);for(let b=0;b<_;b++)h.TRANSLATION&&S.fromBufferAttribute(h.TRANSLATION,b),h.ROTATION&&y.fromBufferAttribute(h.ROTATION,b),h.SCALE&&U.fromBufferAttribute(h.SCALE,b),I.setMatrixAt(b,E.compose(S,y,U));for(const b in h)if(b==="_COLOR_0"){const Y=h[b];I.instanceColor=new Zh(Y.array,Y.itemSize,Y.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&M.geometry.setAttribute(b,h[b]);jt.prototype.copy.call(I,M),this.parser.assignFinalMaterial(I),x.push(I)}return p.isGroup?(p.clear(),p.add(...x),p):x[0]}))}}const k0="glTF",Aa=12,O_={JSON:1313821514,BIN:5130562};class NA{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Aa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==k0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Aa,a=new DataView(e,Aa);let c=0;for(;c<s;){const u=a.getUint32(c,!0);c+=4;const h=a.getUint32(c,!0);if(c+=4,h===O_.JSON){const f=new Uint8Array(e,Aa+c,u);this.content=i.decode(f)}else if(h===O_.BIN){const f=Aa+c;this.body=e.slice(f,f+u)}c+=u}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class UA{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,c=e.extensions[this.name].attributes,u={},h={},f={};for(const p in c){const g=ef[p]||p.toLowerCase();u[g]=c[p]}for(const p in e.attributes){const g=ef[p]||p.toLowerCase();if(c[p]!==void 0){const _=i.accessors[e.attributes[p]],x=Eo[_.componentType];f[g]=x.name,h[g]=_.normalized===!0}}return t.getDependency("bufferView",a).then(function(p){return new Promise(function(g,_){s.decodeDracoFile(p,function(x){for(const M in x.attributes){const E=x.attributes[M],S=h[M];S!==void 0&&(E.normalized=S)}g(x)},u,f,On,_)})})}}class kA{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class FA{constructor(){this.name=St.KHR_MESH_QUANTIZATION}}class F0 extends Ba{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let c=0;c!==s;c++)t[c]=i[a+c];return t}interpolate_(e,t,i,s){const a=this.resultBuffer,c=this.sampleValues,u=this.valueSize,h=u*2,f=u*3,p=s-t,g=(i-t)/p,_=g*g,x=_*g,M=e*f,E=M-f,S=-2*x+3*_,y=x-_,U=1-S,I=y-_+g;for(let b=0;b!==u;b++){const Y=c[E+b+u],P=c[E+b+h]*p,D=c[M+b+u],O=c[M+b]*p;a[b]=U*Y+I*P+S*D+y*O}return a}}const OA=new Hi;class BA extends F0{interpolate_(e,t,i,s){const a=super.interpolate_(e,t,i,s);return OA.fromArray(a).normalize().toArray(a),a}}const hi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},B_={9728:kn,9729:ti,9984:Q_,9985:Sc,9986:ba,9987:dr},z_={33071:qr,33648:Rc,10497:Jr},rh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zA={CUBICSPLINE:void 0,LINEAR:Ua,STEP:Na},sh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function HA(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new Lo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mr})),o.DefaultMaterial}function Ss(o,e,t){for(const i in t.extensions)o[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function cr(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function VA(o,e,t){let i=!1,s=!1,a=!1;for(let f=0,p=e.length;f<p;f++){const g=e[f];if(g.POSITION!==void 0&&(i=!0),g.NORMAL!==void 0&&(s=!0),g.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(o);const c=[],u=[],h=[];for(let f=0,p=e.length;f<p;f++){const g=e[f];if(i){const _=g.POSITION!==void 0?t.getDependency("accessor",g.POSITION):o.attributes.position;c.push(_)}if(s){const _=g.NORMAL!==void 0?t.getDependency("accessor",g.NORMAL):o.attributes.normal;u.push(_)}if(a){const _=g.COLOR_0!==void 0?t.getDependency("accessor",g.COLOR_0):o.attributes.color;h.push(_)}}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(h)]).then(function(f){const p=f[0],g=f[1],_=f[2];return i&&(o.morphAttributes.position=p),s&&(o.morphAttributes.normal=g),a&&(o.morphAttributes.color=_),o.morphTargetsRelative=!0,o})}function GA(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)o.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function WA(o){let e;const t=o.extensions&&o.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+oh(t.attributes):e=o.indices+":"+oh(o.attributes)+":"+o.mode,o.targets!==void 0)for(let i=0,s=o.targets.length;i<s;i++)e+=":"+oh(o.targets[i]);return e}function oh(o){let e="";const t=Object.keys(o).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+o[t[i]]+";";return e}function tf(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jA(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const XA=new ft;class YA{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new mA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,a=!1,c=-1;if(typeof navigator<"u"){const u=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(u)===!0;const h=u.match(/Version\/(\d+)/);s=i&&h?parseInt(h[1],10):-1,a=u.indexOf("Firefox")>-1,c=a?u.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&c<98?this.textureLoader=new Nw(this.options.manager):this.textureLoader=new zw(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new I0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(c){return c._markDefs&&c._markDefs()}),Promise.all(this._invokeAll(function(c){return c.beforeRoot&&c.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(c){const u={scene:c[0][s.scene||0],scenes:c[0],animations:c[1],cameras:c[2],asset:s.asset,parser:i,userData:{}};return Ss(a,u,s),cr(u,s),Promise.all(i._invokeAll(function(h){return h.afterRoot&&h.afterRoot(u)})).then(function(){for(const h of u.scenes)h.updateMatrixWorld();e(u)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){const c=t[s].joints;for(let u=0,h=c.length;u<h;u++)e[c[u]].isBone=!0}for(let s=0,a=e.length;s<a;s++){const c=e[s];c.mesh!==void 0&&(this._addNodeRef(this.meshCache,c.mesh),c.skin!==void 0&&(i[c.mesh].isSkinnedMesh=!0)),c.camera!==void 0&&this._addNodeRef(this.cameraCache,c.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const s=i.clone(),a=(c,u)=>{const h=this.associations.get(c);h!=null&&this.associations.set(u,h);for(const[f,p]of c.children.entries())a(p,u.children[f])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const s=e(t[i]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let s=0;s<t.length;s++){const a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){const i=e+":"+t;let s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,c){return i.getDependency(e,c)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(a,c){i.load(Da.resolveURL(t.uri,s.path),a,void 0,function(){c(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){const t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const c=rh[s.type],u=Eo[s.componentType],h=s.normalized===!0,f=new u(s.count*c);return Promise.resolve(new Fn(f,c,h))}const a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(c){const u=c[0],h=rh[s.type],f=Eo[s.componentType],p=f.BYTES_PER_ELEMENT,g=p*h,_=s.byteOffset||0,x=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,M=s.normalized===!0;let E,S;if(x&&x!==g){const y=Math.floor(_/x),U="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+y+":"+s.count;let I=t.cache.get(U);I||(E=new f(u,y*x,s.count*x/p),I=new dw(E,x/p),t.cache.add(U,I)),S=new Mf(I,h,_%x/p,M)}else u===null?E=new f(s.count*h):E=new f(u,_,s.count*h),S=new Fn(E,h,M);if(s.sparse!==void 0){const y=rh.SCALAR,U=Eo[s.sparse.indices.componentType],I=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,Y=new U(c[1],I,s.sparse.count*y),P=new f(c[2],b,s.sparse.count*h);u!==null&&(S=new Fn(S.array.slice(),S.itemSize,S.normalized)),S.normalized=!1;for(let D=0,O=Y.length;D<O;D++){const R=Y[D];if(S.setX(R,P[D*h]),h>=2&&S.setY(R,P[D*h+1]),h>=3&&S.setZ(R,P[D*h+2]),h>=4&&S.setW(R,P[D*h+3]),h>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}S.normalized=M}return S})}loadTexture(e){const t=this.json,i=this.options,a=t.textures[e].source,c=t.images[a];let u=this.textureLoader;if(c.uri){const h=i.manager.getHandler(c.uri);h!==null&&(u=h)}return this.loadTextureImage(e,a,u)}loadTextureImage(e,t,i){const s=this,a=this.json,c=a.textures[e],u=a.images[t],h=(u.uri||u.bufferView)+":"+c.sampler;if(this.textureCache[h])return this.textureCache[h];const f=this.loadImageSource(t,i).then(function(p){p.flipY=!1,p.name=c.name||u.name||"",p.name===""&&typeof u.uri=="string"&&u.uri.startsWith("data:image/")===!1&&(p.name=u.uri);const _=(a.samplers||{})[c.sampler]||{};return p.magFilter=B_[_.magFilter]||ti,p.minFilter=B_[_.minFilter]||dr,p.wrapS=z_[_.wrapS]||Jr,p.wrapT=z_[_.wrapT]||Jr,p.generateMipmaps=!p.isCompressedTexture&&p.minFilter!==kn&&p.minFilter!==ti,s.associations.set(p,{textures:e}),p}).catch(function(){return null});return this.textureCache[h]=f,f}loadImageSource(e,t){const i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());const c=s.images[e],u=self.URL||self.webkitURL;let h=c.uri||"",f=!1;if(c.bufferView!==void 0)h=i.getDependency("bufferView",c.bufferView).then(function(g){f=!0;const _=new Blob([g],{type:c.mimeType});return h=u.createObjectURL(_),h});else if(c.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const p=Promise.resolve(h).then(function(g){return new Promise(function(_,x){let M=_;t.isImageBitmapLoader===!0&&(M=function(E){const S=new ln(E);S.needsUpdate=!0,_(S)}),t.load(Da.resolveURL(g,a.path),M,void 0,x)})}).then(function(g){return f===!0&&u.revokeObjectURL(h),cr(g,c),g.userData.mimeType=c.mimeType||jA(c.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",h),g});return this.sourceCache[e]=p,p}assignTexture(e,t,i,s){const a=this;return this.getDependency("texture",i.index).then(function(c){if(!c)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(c=c.clone(),c.channel=i.texCoord),a.extensions[St.KHR_TEXTURE_TRANSFORM]){const u=i.extensions!==void 0?i.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(u){const h=a.associations.get(c);c=a.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(c,u),a.associations.set(c,h)}}return s!==void 0&&(c.colorSpace=s),e[t]=c,c})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,c=t.attributes.normal===void 0;if(e.isPoints){const u="PointsMaterial:"+i.uuid;let h=this.cache.get(u);h||(h=new P0,zi.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,h.sizeAttenuation=!1,this.cache.add(u,h)),i=h}else if(e.isLine){const u="LineBasicMaterial:"+i.uuid;let h=this.cache.get(u);h||(h=new Fc,zi.prototype.copy.call(h,i),h.color.copy(i.color),h.map=i.map,this.cache.add(u,h)),i=h}if(s||a||c){let u="ClonedMaterial:"+i.uuid+":";s&&(u+="derivative-tangents:"),a&&(u+="vertex-colors:"),c&&(u+="flat-shading:");let h=this.cache.get(u);h||(h=i.clone(),a&&(h.vertexColors=!0),c&&(h.flatShading=!0),s&&(h.normalScale&&(h.normalScale.y*=-1),h.clearcoatNormalScale&&(h.clearcoatNormalScale.y*=-1)),this.cache.add(u,h),this.associations.set(h,this.associations.get(i))),i=h}e.material=i}getMaterialType(){return Lo}loadMaterial(e){const t=this,i=this.json,s=this.extensions,a=i.materials[e];let c;const u={},h=a.extensions||{},f=[];if(h[St.KHR_MATERIALS_UNLIT]){const g=s[St.KHR_MATERIALS_UNLIT];c=g.getMaterialType(),f.push(g.extendParams(u,a,t))}else{const g=a.pbrMetallicRoughness||{};if(u.color=new lt(1,1,1),u.opacity=1,Array.isArray(g.baseColorFactor)){const _=g.baseColorFactor;u.color.setRGB(_[0],_[1],_[2],On),u.opacity=_[3]}g.baseColorTexture!==void 0&&f.push(t.assignTexture(u,"map",g.baseColorTexture,an)),u.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,u.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(f.push(t.assignTexture(u,"metalnessMap",g.metallicRoughnessTexture)),f.push(t.assignTexture(u,"roughnessMap",g.metallicRoughnessTexture))),c=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(e,u)})))}a.doubleSided===!0&&(u.side=pi);const p=a.alphaMode||sh.OPAQUE;if(p===sh.BLEND?(u.transparent=!0,u.depthWrite=!1):(u.transparent=!1,p===sh.MASK&&(u.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&c!==Bi&&(f.push(t.assignTexture(u,"normalMap",a.normalTexture)),u.normalScale=new it(1,1),a.normalTexture.scale!==void 0)){const g=a.normalTexture.scale;u.normalScale.set(g,g)}if(a.occlusionTexture!==void 0&&c!==Bi&&(f.push(t.assignTexture(u,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(u.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&c!==Bi){const g=a.emissiveFactor;u.emissive=new lt().setRGB(g[0],g[1],g[2],On)}return a.emissiveTexture!==void 0&&c!==Bi&&f.push(t.assignTexture(u,"emissiveMap",a.emissiveTexture,an)),Promise.all(f).then(function(){const g=new c(u);return a.name&&(g.name=a.name),cr(g,a),t.associations.set(g,{materials:e}),a.extensions&&Ss(s,g,a),g})}createUniqueName(e){const t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,s=this.primitiveCache;function a(u){return i[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(u,t).then(function(h){return H_(h,u,t)})}const c=[];for(let u=0,h=e.length;u<h;u++){const f=e[u],p=WA(f),g=s[p];if(g)c.push(g.promise);else{let _;f.extensions&&f.extensions[St.KHR_DRACO_MESH_COMPRESSION]?_=a(f):_=H_(new Bn,f,t),s[p]={primitive:f,promise:_},c.push(_)}}return Promise.all(c)}loadMesh(e){const t=this,i=this.json,s=this.extensions,a=i.meshes[e],c=a.primitives,u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h].material===void 0?HA(this.cache):this.getDependency("material",c[h].material);u.push(p)}return u.push(t.loadGeometries(c)),Promise.all(u).then(function(h){const f=h.slice(0,h.length-1),p=h[h.length-1],g=[];for(let x=0,M=p.length;x<M;x++){const E=p[x],S=c[x];let y;const U=f[x];if(S.mode===hi.TRIANGLES||S.mode===hi.TRIANGLE_STRIP||S.mode===hi.TRIANGLE_FAN||S.mode===void 0)y=a.isSkinnedMesh===!0?new fw(E,U):new It(E,U),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),S.mode===hi.TRIANGLE_STRIP?y.geometry=F_(y.geometry,l0):S.mode===hi.TRIANGLE_FAN&&(y.geometry=F_(y.geometry,Yh));else if(S.mode===hi.LINES)y=new _w(E,U);else if(S.mode===hi.LINE_STRIP)y=new Oa(E,U);else if(S.mode===hi.LINE_LOOP)y=new vw(E,U);else if(S.mode===hi.POINTS)y=new yw(E,U);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+S.mode);Object.keys(y.geometry.morphAttributes).length>0&&GA(y,a),y.name=t.createUniqueName(a.name||"mesh_"+e),cr(y,a),S.extensions&&Ss(s,y,S),t.assignFinalMaterial(y),g.push(y)}for(let x=0,M=g.length;x<M;x++)t.associations.set(g[x],{meshes:e,primitives:x});if(g.length===1)return a.extensions&&Ss(s,g[0],a),g[0];const _=new fr;a.extensions&&Ss(s,_,a),t.associations.set(_,{meshes:e});for(let x=0,M=g.length;x<M;x++)_.add(g[x]);return _})}loadCamera(e){let t;const i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Un(fi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new yf(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),cr(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){const a=s.pop(),c=s,u=[],h=[];for(let f=0,p=c.length;f<p;f++){const g=c[f];if(g){u.push(g);const _=new ft;a!==null&&_.fromArray(a.array,f*16),h.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[f])}return new Ef(u,h)})}loadAnimation(e){const t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,c=[],u=[],h=[],f=[],p=[];for(let g=0,_=s.channels.length;g<_;g++){const x=s.channels[g],M=s.samplers[x.sampler],E=x.target,S=E.node,y=s.parameters!==void 0?s.parameters[M.input]:M.input,U=s.parameters!==void 0?s.parameters[M.output]:M.output;E.node!==void 0&&(c.push(this.getDependency("node",S)),u.push(this.getDependency("accessor",y)),h.push(this.getDependency("accessor",U)),f.push(M),p.push(E))}return Promise.all([Promise.all(c),Promise.all(u),Promise.all(h),Promise.all(f),Promise.all(p)]).then(function(g){const _=g[0],x=g[1],M=g[2],E=g[3],S=g[4],y=[];for(let U=0,I=_.length;U<I;U++){const b=_[U],Y=x[U],P=M[U],D=E[U],O=S[U];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const R=i._createAnimationTracks(b,Y,P,D,O);if(R)for(let A=0;A<R.length;A++)y.push(R[A])}return new bw(a,void 0,y)})}createNodeMesh(e){const t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){const c=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&c.traverse(function(u){if(u.isMesh)for(let h=0,f=s.weights.length;h<f;h++)u.morphTargetInfluences[h]=s.weights[h]}),c})}loadNode(e){const t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),c=[],u=s.children||[];for(let f=0,p=u.length;f<p;f++)c.push(i.getDependency("node",u[f]));const h=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(c),h]).then(function(f){const p=f[0],g=f[1],_=f[2];_!==null&&p.traverse(function(x){x.isSkinnedMesh&&x.bind(_,XA)});for(let x=0,M=g.length;x<M;x++)p.add(g[x]);return p})}_loadNodeShallow(e){const t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=t.nodes[e],c=a.name?s.createUniqueName(a.name):"",u=[],h=s._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return h&&u.push(h),a.camera!==void 0&&u.push(s.getDependency("camera",a.camera).then(function(f){return s._getNodeRef(s.cameraCache,a.camera,f)})),s._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){u.push(f)}),this.nodeCache[e]=Promise.all(u).then(function(f){let p;if(a.isBone===!0?p=new R0:f.length>1?p=new fr:f.length===1?p=f[0]:p=new jt,p!==f[0])for(let g=0,_=f.length;g<_;g++)p.add(f[g]);if(a.name&&(p.userData.name=a.name,p.name=c),cr(p,a),a.extensions&&Ss(i,p,a),a.matrix!==void 0){const g=new ft;g.fromArray(a.matrix),p.applyMatrix4(g)}else a.translation!==void 0&&p.position.fromArray(a.translation),a.rotation!==void 0&&p.quaternion.fromArray(a.rotation),a.scale!==void 0&&p.scale.fromArray(a.scale);return s.associations.has(p)||s.associations.set(p,{}),s.associations.get(p).nodes=e,p}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],s=this,a=new fr;i.name&&(a.name=s.createUniqueName(i.name)),cr(a,i),i.extensions&&Ss(t,a,i);const c=i.nodes||[],u=[];for(let h=0,f=c.length;h<f;h++)u.push(s.getDependency("node",c[h]));return Promise.all(u).then(function(h){for(let p=0,g=h.length;p<g;p++)a.add(h[p]);const f=p=>{const g=new Map;for(const[_,x]of s.associations)(_ instanceof zi||_ instanceof ln)&&g.set(_,x);return p.traverse(_=>{const x=s.associations.get(_);x!=null&&g.set(_,x)}),g};return s.associations=f(a),a})}_createAnimationTracks(e,t,i,s,a){const c=[],u=e.name?e.name:e.uuid,h=[];Xr[a.path]===Xr.weights?e.traverse(function(_){_.morphTargetInfluences&&h.push(_.name?_.name:_.uuid)}):h.push(u);let f;switch(Xr[a.path]){case Xr.weights:f=Do;break;case Xr.rotation:f=Io;break;case Xr.position:case Xr.scale:f=No;break;default:switch(i.itemSize){case 1:f=Do;break;case 2:case 3:default:f=No;break}break}const p=s.interpolation!==void 0?zA[s.interpolation]:Ua,g=this._getArrayFromAccessor(i);for(let _=0,x=h.length;_<x;_++){const M=new f(h[_]+"."+Xr[a.path],t.array,g,p);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),c.push(M)}return c}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=tf(t.constructor),s=new Float32Array(t.length);for(let a=0,c=t.length;a<c;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const s=this instanceof Io?BA:F0;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function qA(o,e,t){const i=e.attributes,s=new vr;if(i.POSITION!==void 0){const u=t.json.accessors[i.POSITION],h=u.min,f=u.max;if(h!==void 0&&f!==void 0){if(s.set(new V(h[0],h[1],h[2]),new V(f[0],f[1],f[2])),u.normalized){const p=tf(Eo[u.componentType]);s.min.multiplyScalar(p),s.max.multiplyScalar(p)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const u=new V,h=new V;for(let f=0,p=a.length;f<p;f++){const g=a[f];if(g.POSITION!==void 0){const _=t.json.accessors[g.POSITION],x=_.min,M=_.max;if(x!==void 0&&M!==void 0){if(h.setX(Math.max(Math.abs(x[0]),Math.abs(M[0]))),h.setY(Math.max(Math.abs(x[1]),Math.abs(M[1]))),h.setZ(Math.max(Math.abs(x[2]),Math.abs(M[2]))),_.normalized){const E=tf(Eo[_.componentType]);h.multiplyScalar(E)}u.max(h)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(u)}o.boundingBox=s;const c=new Vi;s.getCenter(c.center),c.radius=s.min.distanceTo(s.max)/2,o.boundingSphere=c}function H_(o,e,t){const i=e.attributes,s=[];function a(c,u){return t.getDependency("accessor",c).then(function(h){o.setAttribute(u,h)})}for(const c in i){const u=ef[c]||c.toLowerCase();u in o.attributes||s.push(a(i[c],u))}if(e.indices!==void 0&&!o.index){const c=t.getDependency("accessor",e.indices).then(function(u){o.setIndex(u)});s.push(c)}return Tt.workingColorSpace!==On&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tt.workingColorSpace}" not supported.`),cr(o,e),qA(o,e,t),Promise.all(s).then(function(){return e.targets!==void 0?VA(o,e.targets,t):o})}class KA extends b0{constructor(){super();const e=new Cs;e.deleteAttribute("uv");const t=new Lo({side:Rn}),i=new Lo,s=new Rf(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new It(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const c=new It(e,i);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);const u=new It(e,i);u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),this.add(u);const h=new It(e,i);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);const f=new It(e,i);f.position.set(-2.017,.018,6.124),f.rotation.set(0,.333,0),f.scale.set(2.002,4.566,2.064),this.add(f);const p=new It(e,i);p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),this.add(p);const g=new It(e,i);g.position.set(-2.193,-.369,-5.547),g.rotation.set(0,.516,0),g.scale.set(3.875,3.487,2.986),this.add(g);const _=new It(e,go(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);const x=new It(e,go(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);const M=new It(e,go(17));M.position.set(14.904,12.198,-1.832),M.scale.set(.15,4.265,6.331),this.add(M);const E=new It(e,go(43));E.position.set(-.462,8.89,14.52),E.scale.set(4.38,5.441,.088),this.add(E);const S=new It(e,go(20));S.position.set(3.235,11.486,-12.541),S.scale.set(2.5,2,.1),this.add(S);const y=new It(e,go(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function go(o){const e=new Bi;return e.color.setScalar(o),e}class Bc extends It{constructor(){const e=Bc.SkyShader,t=new _r({name:e.name,uniforms:v0.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Rn,depthWrite:!1});super(new Cs(1,1,1),t),this.isSky=!0}}Bc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new V},up:{value:new V(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ah={exports:{}},V_;function $A(){return V_||(V_=1,(function(o,e){(function(){var t=Math.PI,i=Math.sin,s=Math.cos,a=Math.tan,c=Math.asin,u=Math.atan2,h=Math.acos,f=t/180,p=1e3*60*60*24,g=2440588,_=2451545;function x(L){return L.valueOf()/p-.5+g}function M(L){return new Date((L+.5-g)*p)}function E(L){return x(L)-_}var S=f*23.4397;function y(L,G){return u(i(L)*s(S)-a(G)*i(S),s(L))}function U(L,G){return c(i(G)*s(S)+s(G)*i(S)*i(L))}function I(L,G,xe){return u(i(L),s(L)*i(G)-a(xe)*s(G))}function b(L,G,xe){return c(i(G)*i(xe)+s(G)*s(xe)*s(L))}function Y(L,G){return f*(280.16+360.9856235*L)-G}function P(L){return L<0&&(L=0),2967e-7/Math.tan(L+.00312536/(L+.08901179))}function D(L){return f*(357.5291+.98560028*L)}function O(L){var G=f*(1.9148*i(L)+.02*i(2*L)+3e-4*i(3*L)),xe=f*102.9372;return L+G+xe+t}function R(L){var G=D(L),xe=O(G);return{dec:U(xe,0),ra:y(xe,0)}}var A={};A.getPosition=function(L,G,xe){var $=f*-xe,se=f*G,Se=E(L),me=R(Se),ie=Y(Se,$)-me.ra;return{azimuth:I(ie,se,me.dec),altitude:b(ie,se,me.dec)}};var F=A.times=[[-.833,"sunrise","sunset"],[-.3,"sunriseEnd","sunsetStart"],[-6,"dawn","dusk"],[-12,"nauticalDawn","nauticalDusk"],[-18,"nightEnd","night"],[6,"goldenHourEnd","goldenHour"]];A.addTime=function(L,G,xe){F.push([L,G,xe])};var te=9e-4;function j(L,G){return Math.round(L-te-G/(2*t))}function fe(L,G,xe){return te+(L+G)/(2*t)+xe}function de(L,G,xe){return _+L+.0053*i(G)-.0069*i(2*xe)}function ue(L,G,xe){return h((i(L)-i(G)*i(xe))/(s(G)*s(xe)))}function _e(L){return-2.076*Math.sqrt(L)/60}function H(L,G,xe,$,se,Se,me){var ie=ue(L,xe,$),Ce=fe(ie,G,se);return de(Ce,Se,me)}A.getTimes=function(L,G,xe,$){$=$||0;var se=f*-xe,Se=f*G,me=_e($),ie=E(L),Ce=j(ie,se),re=fe(0,se,Ce),Oe=D(re),Be=O(Oe),vt=U(Be,0),X=de(re,Oe,Be),Ft,rt,Je,Ve,pt,Ue,N={solarNoon:M(X),nadir:M(X-.5)};for(Ft=0,rt=F.length;Ft<rt;Ft+=1)Je=F[Ft],Ve=(Je[0]+me)*f,pt=H(Ve,se,Se,vt,Ce,Oe,Be),Ue=X-(pt-X),N[Je[1]]=M(Ue),N[Je[2]]=M(pt);return N};function ve(L){var G=f*(218.316+13.176396*L),xe=f*(134.963+13.064993*L),$=f*(93.272+13.22935*L),se=G+f*6.289*i(xe),Se=f*5.128*i($),me=385001-20905*s(xe);return{ra:y(se,Se),dec:U(se,Se),dist:me}}A.getMoonPosition=function(L,G,xe){var $=f*-xe,se=f*G,Se=E(L),me=ve(Se),ie=Y(Se,$)-me.ra,Ce=b(ie,se,me.dec),re=u(i(ie),a(se)*s(me.dec)-i(me.dec)*s(ie));return Ce=Ce+P(Ce),{azimuth:I(ie,se,me.dec),altitude:Ce,distance:me.dist,parallacticAngle:re}},A.getMoonIllumination=function(L){var G=E(L||new Date),xe=R(G),$=ve(G),se=149598e3,Se=h(i(xe.dec)*i($.dec)+s(xe.dec)*s($.dec)*s(xe.ra-$.ra)),me=u(se*i(Se),$.dist-se*s(Se)),ie=u(s(xe.dec)*i(xe.ra-$.ra),i(xe.dec)*s($.dec)-s(xe.dec)*i($.dec)*s(xe.ra-$.ra));return{fraction:(1+s(me))/2,phase:.5+.5*me*(ie<0?-1:1)/Math.PI,angle:ie}};function he(L,G){return new Date(L.valueOf()+G*p/24)}A.getMoonTimes=function(L,G,xe,$){var se=new Date(L);$?se.setUTCHours(0,0,0,0):se.setHours(0,0,0,0);for(var Se=.133*f,me=A.getMoonPosition(se,G,xe).altitude-Se,ie,Ce,re,Oe,Be,vt,X,Ft,rt,Je,Ve,pt,Ue,N=1;N<=24&&(ie=A.getMoonPosition(he(se,N),G,xe).altitude-Se,Ce=A.getMoonPosition(he(se,N+1),G,xe).altitude-Se,Be=(me+Ce)/2-ie,vt=(Ce-me)/2,X=-vt/(2*Be),Ft=(Be*X+vt)*X+ie,rt=vt*vt-4*Be*ie,Je=0,rt>=0&&(Ue=Math.sqrt(rt)/(Math.abs(Be)*2),Ve=X-Ue,pt=X+Ue,Math.abs(Ve)<=1&&Je++,Math.abs(pt)<=1&&Je++,Ve<-1&&(Ve=pt)),Je===1?me<0?re=N+Ve:Oe=N+Ve:Je===2&&(re=N+(Ft<0?pt:Ve),Oe=N+(Ft<0?Ve:pt)),!(re&&Oe));N+=2)me=Ce;var w={};return re&&(w.rise=he(se,re)),Oe&&(w.set=he(se,Oe)),!re&&!Oe&&(w[Ft>0?"alwaysUp":"alwaysDown"]=!0),w},o.exports=A})()})(ah)),ah.exports}var ZA=$A();const QA=of(ZA),JA=39.47,eb=-.38,nf=167;function G_(o,e,t){return[o,t,-e]}const rf=[{id:"living_room",label:"Living Room",group:"Interior",pos:[-3.1,2.95,2.1],target:[-.1,2.3,5.4],walkable:!0},{id:"dining_area",label:"Dining Area",group:"Interior",pos:[-1.2,2.85,2.2],target:[-4.2,2.35,4.1],walkable:!0},{id:"kitchen",label:"Cocina (2023)",group:"Interior",pos:[1.9,2.95,3.3],target:[5.2,2.45,1.4],walkable:!0},{id:"master_suite",label:"Master Bedroom",group:"Interior",pos:[9.35,2.9,-1.45],target:[7.3,2.35,-2.55],walkable:!0},{id:"master_bath",label:"Master Spa Bath",group:"Interior",pos:[10.65,2.9,-3.55],target:[12,2.55,-2.65],walkable:!0},{id:"kids_bath",label:"Kids Bath (Tub)",group:"Interior",pos:[6.8,2.8,1.9],target:[7.4,2.25,3.2],walkable:!0},{id:"office_ensuite",label:"Office En-Suite",group:"Interior",pos:[7.4,2.8,8.2],target:[8.1,2.4,9.2],walkable:!0},{id:"downstairs_office",label:"Downstairs Office",group:"Interior",pos:[7.7,2.85,5.3],target:[7.7,2.35,7.4],walkable:!0},{id:"tower_study",label:"Tower 1F Office",group:"Upper Floor",pos:[-9.8,6.65,4.6],target:[-8.2,6.15,6.2],walkable:!0},{id:"reno_suite",label:"+60m² Master Suite",group:"Upper Floor",pos:[-5.1,6.45,4.1],target:[-2.2,5.95,1.6],walkable:!0},{id:"reno_terrace",label:"+60m² Sky Terrace",group:"Upper Floor",pos:[-6.5,6.65,-2],target:[1.5,5.2,-8.5],walkable:!0},{id:"aerial_pool",label:"Aerial Pool & Villa",group:"Exterior",pos:[5,16.5,-24.5],target:[-1.5,2.5,1],walkable:!1},{id:"poolside",label:"Poolside Hero",group:"Exterior",pos:[5,3.2,-13.5],target:[-3,3.5,1.5],walkable:!0},{id:"tower_garden",label:"Tower & South Garden",group:"Exterior",pos:[-18.5,9,14],target:[-3,3.5,2.5],walkable:!1},{id:"basement",label:"Basement Garage (-1)",group:"Exterior",pos:[10,.4,-5.5],target:[7.5,.2,3],walkable:!0},{id:"top_plan",label:"Top-Down Plan",group:"Exterior",pos:[-1,42,-1.5],target:[-1,1.5,-1.4],walkable:!1}],O0={Mat_Wall_Interior:{scope:"interior",label:"Interior Wall Paint (Whole House)",swatches:[{id:"warm_white",name:"Warm Gallery White",color:"#f3f1ec",roughness:.78,metallic:0,pattern:"plaster"},{id:"chalk_linen",name:"Soft Chalk Linen",color:"#ebe4d8",roughness:.8,metallic:0,pattern:"plaster"},{id:"warm_sand",name:"Mediterranean Sand",color:"#ddd0bd",roughness:.82,metallic:0,pattern:"plaster"},{id:"greige_stone",name:"Architectural Greige",color:"#cfc9be",roughness:.8,metallic:0,pattern:"plaster"},{id:"pale_olive",name:"Pale Sage Mist",color:"#d7ddd3",roughness:.8,metallic:0,pattern:"plaster"},{id:"soft_clay",name:"Warm Blush Clay",color:"#dfcfc4",roughness:.82,metallic:0,pattern:"plaster"}]},Mat_Floor_Interior:{scope:"interior",label:"Interior Flooring (~255 m²)",swatches:[{id:"oak_plank",name:"Wide-Plank Natural Oak",color:"#c49b6c",roughness:.44,metallic:0,pattern:"wood_plank"},{id:"herringbone_oak",name:"French Herringbone Oak",color:"#bc9160",roughness:.42,metallic:0,pattern:"herringbone"},{id:"smoked_oak",name:"Smoked Walnut Oak",color:"#7d5c40",roughness:.46,metallic:0,pattern:"wood_plank"},{id:"porcelain_90",name:"90×90 Light Porcelain",color:"#dad5cb",roughness:.28,metallic:0,pattern:"porcelain"},{id:"microcement",name:"Warm Microcement",color:"#c2bbb0",roughness:.44,metallic:0,pattern:"microcement"},{id:"marble_cream",name:"Existing Cream Marble",color:"#d8c9b2",roughness:.24,metallic:0,pattern:"marble_tile"}]},Mat_Bath_Wall_Tile:{scope:"interior",label:"Bathroom Wall Tile (3 Rebuilt Baths)",swatches:[{id:"travertine_spa",name:"Warm Travertine Slabs",color:"#d8cbb7",roughness:.42,metallic:0,pattern:"porcelain"},{id:"fluted_white",name:"Vertical Fluted White",color:"#efede8",roughness:.26,metallic:0,pattern:"fluted_tile"},{id:"spa_microcement",name:"Seamless Microcement",color:"#cbc4b8",roughness:.5,metallic:0,pattern:"microcement"},{id:"terrazzo_med",name:"Mediterranean Terrazzo",color:"#e2dbd0",roughness:.3,metallic:0,pattern:"terrazzo"},{id:"sage_zellige",name:"Sage Zellige Tile",color:"#8ea391",roughness:.24,metallic:0,pattern:"zellige"},{id:"charcoal_slate",name:"Dark Architectural Slate",color:"#454a50",roughness:.38,metallic:0,pattern:"porcelain"}]},Mat_Brassware:{scope:"interior",label:"Bathroom Taps, Showers & Mirrors",swatches:[{id:"brushed_brass",name:"Brushed Brass Gold",color:"#c8a45c",roughness:.24,metallic:.9,pattern:"solid"},{id:"matte_black",name:"Matte Black",color:"#1f2226",roughness:.36,metallic:.65,pattern:"solid"},{id:"brushed_chrome",name:"Brushed Nickel / Chrome",color:"#cfd3d8",roughness:.18,metallic:.94,pattern:"solid"},{id:"brushed_copper",name:"Warm Brushed Copper",color:"#b87654",roughness:.26,metallic:.88,pattern:"solid"}]},Mat_Wood_Door:{scope:"interior",label:"Interior Doors & Skirting Trim",swatches:[{id:"lacquer_white",name:"Lacquered Matte White",color:"#f2f1ed",roughness:.38,metallic:0,pattern:"solid"},{id:"natural_oak",name:"Natural Oak Veneer",color:"#b5895a",roughness:.46,metallic:0,pattern:"wood_plank"},{id:"existing_cherry",name:"Existing Warm Wood",color:"#8f623c",roughness:.44,metallic:0,pattern:"wood_plank"},{id:"cashmere_grey",name:"Soft Cashmere Greige",color:"#c9c2b8",roughness:.4,metallic:0,pattern:"solid"}]},Mat_Furniture_Fabric:{scope:"interior",label:"Living Sofa & Upholstery",swatches:[{id:"ivory_boucle",name:"Ivory Bouclé",color:"#ece7de",roughness:.88,metallic:0,pattern:"fabric"},{id:"oatmeal_linen",name:"Warm Oatmeal Linen",color:"#d7cbb9",roughness:.88,metallic:0,pattern:"fabric"},{id:"olive_velvet",name:"Mediterranean Olive",color:"#6b7760",roughness:.84,metallic:0,pattern:"fabric"},{id:"terracotta_linen",name:"Warm Terracotta",color:"#b56e52",roughness:.86,metallic:0,pattern:"fabric"},{id:"charcoal_weave",name:"Charcoal Weave",color:"#44484f",roughness:.86,metallic:0,pattern:"fabric"}]},Mat_Window_Frame:{scope:"exterior",label:"Window & Slider Frames (RPT)",swatches:[{id:"grey_existing",name:"Dark Grey Alu (Now)",color:"#454a4f",roughness:.36,metallic:.62,pattern:"solid"},{id:"anthracite",name:"Jet Black RPT",color:"#1d2024",roughness:.3,metallic:.68,pattern:"solid"},{id:"bronze",name:"Warm Bronze RPT",color:"#5b483c",roughness:.36,metallic:.72,pattern:"solid"},{id:"matte_white",name:"Matte White RPT",color:"#ece9e2",roughness:.42,metallic:.25,pattern:"solid"},{id:"champagne",name:"Champagne Anodised",color:"#baa68b",roughness:.3,metallic:.78,pattern:"solid"},{id:"sage",name:"Mediterranean Olive",color:"#5c6958",roughness:.42,metallic:.45,pattern:"solid"}]},Mat_Brick_DayWing:{scope:"exterior",label:"Day Wing Facade (Real Red Brick)",swatches:[{id:"real_brick",name:"Red Caravista Brick (Now)",color:"#9c4b32",roughness:.78,metallic:0,pattern:"brick"},{id:"render_white",name:"Render Ibiza White",color:"#f3f2ee",roughness:.74,metallic:0,pattern:"plaster"},{id:"render_limestone",name:"Render Sand Limestone",color:"#d4c3aa",roughness:.8,metallic:0,pattern:"plaster"},{id:"render_greige",name:"Render Soft Greige",color:"#c4bfb6",roughness:.78,metallic:0,pattern:"plaster"},{id:"render_slate",name:"Modern Dark Slate",color:"#3e4349",roughness:.76,metallic:0,pattern:"plaster"}]},Mat_Tower_Stone:{scope:"exterior",label:"Round Tower Cladding (Real Stone)",swatches:[{id:"real_stone",name:"Golden Limestone (Now)",color:"#c0a67e",roughness:.88,metallic:0,pattern:"stone"},{id:"tower_white",name:"Render Crisp White",color:"#f3f2ee",roughness:.74,metallic:0,pattern:"plaster"},{id:"tower_pale",name:"Limewash Pale Stone",color:"#dfd3be",roughness:.84,metallic:0,pattern:"stone"},{id:"tower_charcoal",name:"Dark Basalt Stone",color:"#4c4f54",roughness:.84,metallic:0,pattern:"stone"}]},Mat_Stucco_Exterior:{scope:"exterior",label:"Night Wing & Porch Stucco",swatches:[{id:"ibiza_white",name:"Crisp White (Now)",color:"#f4f3ef",roughness:.74,metallic:0,pattern:"plaster"},{id:"valencia_cream",name:"Valencian Cream",color:"#e6d8be",roughness:.8,metallic:0,pattern:"plaster"},{id:"sand_limestone",name:"Sand Limestone",color:"#d4c3aa",roughness:.82,metallic:0,pattern:"plaster"},{id:"soft_greige",name:"Modern Greige",color:"#cbc6bd",roughness:.78,metallic:0,pattern:"plaster"}]},Mat_Pool_Tile:{scope:"exterior",label:"Pool Interior Tile (Gresite)",swatches:[{id:"classic_blue",name:"Light Blue Mosaic (Now)",color:"#2b9cd4",roughness:.2,metallic:0,pattern:"zellige"},{id:"bali_green",name:"Bali Green Stone",color:"#2b6f63",roughness:.28,metallic:0,pattern:"zellige"},{id:"sand_turquoise",name:"White Sand / Lagoon",color:"#d7cdb8",roughness:.32,metallic:0,pattern:"microcement"},{id:"deep_cobalt",name:"Deep Med Cobalt",color:"#133d6e",roughness:.2,metallic:0,pattern:"zellige"}]},Mat_Pool_Deck:{scope:"exterior",label:"Pool Deck Surround (Tarima)",swatches:[{id:"espresso_now",name:"Espresso Wood (Now)",color:"#523428",roughness:.68,metallic:0,pattern:"decking"},{id:"teak_tarima",name:"Warm Teak Composite",color:"#8f623d",roughness:.62,metallic:0,pattern:"decking"},{id:"travertine",name:"Light Travertine",color:"#d9cbb3",roughness:.6,metallic:0,pattern:"porcelain"},{id:"porcelain_grey",name:"Anti-Slip Porcelain",color:"#a8aaa8",roughness:.58,metallic:0,pattern:"porcelain"}]},Mat_Terrace_Deck:{scope:"exterior",label:"Main Garden Terrace",swatches:[{id:"turf_now",name:"Green Turf (Now)",color:"#397332",roughness:.92,metallic:0,pattern:"solid"},{id:"travertine",name:"Warm Travertine Tile",color:"#d9cbb3",roughness:.6,metallic:0,pattern:"porcelain"},{id:"porcelain_grey",name:"Large Grey Porcelain",color:"#a5a7a5",roughness:.58,metallic:0,pattern:"porcelain"},{id:"teak_tarima",name:"Full Teak Decking",color:"#8f623d",roughness:.62,metallic:0,pattern:"decking"}]}},tb=[{id:"med_warm_reno",scope:"interior",name:"Warm Mediterranean Oak & Brass",desc:"Wide-plank oak floors, chalk linen walls, white doors, travertine spa baths & brushed brass",materials:{Mat_Wall_Interior:"chalk_linen",Mat_Floor_Interior:"oak_plank",Mat_Bath_Wall_Tile:"travertine_spa",Mat_Brassware:"brushed_brass",Mat_Wood_Door:"lacquer_white",Mat_Furniture_Fabric:"ivory_boucle",Mat_Window_Frame:"bronze"}},{id:"arch_microcement",scope:"interior",name:"Minimalist Microcement & Matte Black",desc:"Gallery white walls, seamless microcement floors, fluted white baths & matte black hardware",materials:{Mat_Wall_Interior:"warm_white",Mat_Floor_Interior:"microcement",Mat_Bath_Wall_Tile:"fluted_white",Mat_Brassware:"matte_black",Mat_Wood_Door:"lacquer_white",Mat_Furniture_Fabric:"oatmeal_linen",Mat_Window_Frame:"anthracite"}},{id:"herringbone_sage",scope:"interior",name:"French Herringbone & Sage Zellige",desc:"Herringbone oak parquet, warm sand walls, oak doors, sage zellige spa baths & brassware",materials:{Mat_Wall_Interior:"warm_sand",Mat_Floor_Interior:"herringbone_oak",Mat_Bath_Wall_Tile:"sage_zellige",Mat_Brassware:"brushed_brass",Mat_Wood_Door:"natural_oak",Mat_Furniture_Fabric:"ivory_boucle",Mat_Window_Frame:"sage"}},{id:"as_built",scope:"exterior",name:"Real House Today (2026)",desc:"Red caravista brick, natural stone tower, white night wing, espresso deck & green turf",materials:{Mat_Brick_DayWing:"real_brick",Mat_Tower_Stone:"real_stone",Mat_Window_Frame:"grey_existing",Mat_Stucco_Exterior:"ibiza_white",Mat_Floor_Interior:"marble_cream",Mat_Pool_Tile:"classic_blue",Mat_Pool_Deck:"espresso_now",Mat_Terrace_Deck:"turf_now",Mat_Wall_Interior:"warm_white",Mat_Bath_Wall_Tile:"travertine_spa",Mat_Brassware:"brushed_chrome",Mat_Wood_Door:"existing_cherry",Mat_Furniture_Fabric:"ivory_boucle"}},{id:"ibiza_warm",scope:"exterior",name:"Ibiza Full-White & Bronze",desc:"Render over the brick in crisp white, keep golden stone tower, bronze RPT & lagoon pool",materials:{Mat_Brick_DayWing:"render_white",Mat_Tower_Stone:"real_stone",Mat_Window_Frame:"bronze",Mat_Stucco_Exterior:"ibiza_white",Mat_Pool_Tile:"sand_turquoise",Mat_Pool_Deck:"travertine",Mat_Terrace_Deck:"turf_now"}},{id:"arch_black",scope:"exterior",name:"Keep Brick + Modern Black & Bali Pool",desc:"Celebrate red brick & stone tower with jet-black RPT frames, Bali green pool & teak deck",materials:{Mat_Brick_DayWing:"real_brick",Mat_Tower_Stone:"real_stone",Mat_Window_Frame:"anthracite",Mat_Stucco_Exterior:"ibiza_white",Mat_Pool_Tile:"bali_green",Mat_Pool_Deck:"teak_tarima",Mat_Terrace_Deck:"turf_now"}}],nb={Mat_Wall_Interior:"warm_white",Mat_Floor_Interior:"oak_plank",Mat_Bath_Wall_Tile:"travertine_spa",Mat_Brassware:"brushed_brass",Mat_Wood_Door:"lacquer_white",Mat_Furniture_Fabric:"ivory_boucle",Mat_Brick_DayWing:"real_brick",Mat_Tower_Stone:"real_stone",Mat_Window_Frame:"grey_existing",Mat_Stucco_Exterior:"ibiza_white",Mat_Pool_Tile:"classic_blue",Mat_Pool_Deck:"espresso_now",Mat_Terrace_Deck:"turf_now"},Dc=[{id:"day",label:"Sunny Day",hour:11.25,interiorIntensity:1.35,envIntensity:.72},{id:"golden",label:"Golden Hour",hour:18.6,interiorIntensity:2.1,envIntensity:.58},{id:"evening",label:"Evening LEDs",hour:20.6,interiorIntensity:3.6,envIntensity:.3}],ib=[{id:"office_oak_bronze",title:"Upstairs Office — Option 1: Warm Oak & Bronze",subtitle:"Photo-anchored · Wide-plank oak, chalk-linen limewash, brushed-bronze RPT frames, bouclé chair & olive tree",src:"./renders/office_01_med_oak_bronze.jpg",tag:"Office · Photo Concept"},{id:"office_microcement_walnut",title:"Upstairs Office — Option 2: Microcement & Fluted Walnut",subtitle:"Photo-anchored · Seamless sand microcement, curved acoustic walnut slats, jet-black RPT & curved ceiling LED",src:"./renders/office_02_microcement_walnut.jpg",tag:"Office · Photo Concept"},{id:"office_herringbone_sage",title:"Upstairs Office — Option 3: Herringbone & Olive-Sage",subtitle:"Photo-anchored · French herringbone honey oak, olive-sage RPT frames, curved oak shelving & pleated pendant",src:"./renders/office_03_herringbone_sage.jpg",tag:"Office · Photo Concept"},{id:"office_reverse_oak",title:"Upstairs Office (Reverse) — Built-In Wardrobe & Gym",subtitle:"Photo-anchored · Seamless floor-to-ceiling wardrobe with oak pulls, arched brass gym mirror & tidy Peloton corner",src:"./renders/office_04_reverse_builtin_oak.jpg",tag:"Office · Photo Concept"},{id:"living",title:"Living Room (Salón-Comedor)",subtitle:"Ray-traced Cycles · Herringbone oak, sculpted armchair, fluted-oak OLED wall & natural sun bounce",src:"./renders/photoreal_01_living_room.jpg",tag:"Interior"},{id:"kitchen",title:"2023 Open-Plan Kitchen",subtitle:"Ray-traced Cycles · Calacatta marble peninsula, smoked-glass LED display wall & grey porcelain tiles",src:"./renders/photoreal_02_kitchen_2023.jpg",tag:"Interior"},{id:"master_bath",title:"Master Spa Bathroom (Renovation Concept)",subtitle:"Ray-traced Cycles · Twin backlit LED mirrors, fluted oak vanity, vessel basins, travertine & brushed brass",src:"./renders/photoreal_03_master_bathroom.jpg",tag:"Bathroom Reno"},{id:"master_bed",title:"Master Bedroom Suite",subtitle:"Ray-traced Cycles · Oak headboard wall, warm bedside globes, sheer wave curtains & herringbone oak",src:"./renders/photoreal_04_master_bedroom.jpg",tag:"Interior"},{id:"reno_suite",title:"Proposed +60 m² Upstairs Master Suite",subtitle:"Ray-traced Cycles · New second-floor suite with floor-to-ceiling glazing & herringbone oak",src:"./renders/photoreal_05_new_60m2_suite.jpg",tag:"+60m² Extension"},{id:"ext_after",title:"Exterior — With +60 m² Second Floor (Option A)",subtitle:"Ray-traced Cycles · Panoramic upper suite reflected in the pool above the red-brick day wing",src:"./renders/photoreal_06_exterior_optionA.jpg",tag:"Exterior After"},{id:"ext_before",title:"Exterior — Existing Villa Today (Baseline)",subtitle:"Ray-traced Cycles · Red brick day wing, natural stone tower + cupola, espresso deck & pool",src:"./renders/photoreal_00_existing_poolside.jpg",tag:"Exterior Now"}],sf=[{id:"summer",label:"Summer Solstice (Jun 21)",month:5,day:21},{id:"equinox",label:"Spring / Autumn (Sep 21)",month:8,day:21},{id:"winter",label:"Winter Solstice (Dec 21)",month:11,day:21},{id:"today",label:"Today",month:null,day:null}],lh=new Map;function gn(o=512){const e=document.createElement("canvas");return e.width=o,e.height=o,e}function en(o,e=2,t=2,i=!0){const s=new xw(o);return s.wrapS=Jr,s.wrapT=Jr,s.repeat.set(e,t),s.anisotropy=8,s.colorSpace=i?an:ur,s.needsUpdate=!0,s}function es(o){const e=parseInt(o.replace("#",""),16);return[e>>16&255,e>>8&255,e&255]}function Qr(o){return Math.max(0,Math.min(255,Math.round(o)))}function gi([o,e,t],i){return`rgb(${Qr(o+i)},${Qr(e+i)},${Qr(t+i)})`}function bt(o){const e=Math.sin(o*127.1+311.7)*43758.5453;return e-Math.floor(e)}function W_(o,e=!1){const i=gn(512),s=gn(512),a=i.getContext("2d"),c=s.getContext("2d"),u=es(o);if(a.fillStyle=o,a.fillRect(0,0,512,512),c.fillStyle="#c8c8c8",c.fillRect(0,0,512,512),e){for(let p=-8;p<16;p++)for(let g=-8;g<16;g++){const _=p*64,x=g*64,M=(p+g)%2===0,E=(bt(p*31+g*13)-.5)*28;a.save(),c.save(),a.translate(_,x),c.translate(_,x),a.rotate(M?Math.PI/4:-Math.PI/4),c.rotate(M?Math.PI/4:-Math.PI/4),a.fillStyle=gi(u,E),a.fillRect(0,0,64*1.42,64*.48),a.strokeStyle="rgba(30,18,8,0.35)",a.lineWidth=1.6,a.strokeRect(0,0,64*1.42,64*.48),c.fillStyle="#d0d0d0",c.fillRect(0,0,64*1.42,64*.48),c.strokeStyle="#383838",c.lineWidth=2,c.strokeRect(0,0,64*1.42,64*.48),a.restore(),c.restore()}return{map:en(i,1.8,1.8,!0),bumpMap:en(s,1.8,1.8,!1),bumpScale:.014}}else{const f=85.33333333333333;for(let p=0;p<6;p++){const g=p*f,_=(bt(p*17+3)-.5)*26;a.fillStyle=gi(u,_),a.fillRect(0,g,512,f);for(let M=0;M<36;M++){const E=g+bt(p*100+M)*f,S=.04+bt(p*200+M)*.09;a.strokeStyle=bt(M+p)>.45?`rgba(45,25,10,${S})`:`rgba(255,245,225,${S*.6})`,a.lineWidth=1+bt(M*3)*2,a.beginPath(),a.moveTo(0,E),a.bezierCurveTo(512*.33,E+(bt(M)-.5)*6,512*.66,E+(bt(M+7)-.5)*6,512,E),a.stroke()}a.fillStyle="rgba(28,16,8,0.38)",a.fillRect(0,g,512,2),c.fillStyle="#383838",c.fillRect(0,g,512,2);const x=Math.floor((p*.37+.2)%1*512);a.fillRect(x,g,2,f),c.fillRect(x,g,2,f)}return{map:en(i,1.3,1.3,!0),bumpMap:en(s,1.3,1.3,!1),bumpScale:.012}}}function ch(o,e=2,t=.22){const s=gn(512),a=gn(512),c=s.getContext("2d"),u=a.getContext("2d"),h=es(o);c.fillStyle=o,c.fillRect(0,0,512,512),u.fillStyle="#dadada",u.fillRect(0,0,512,512);const f=512/e;for(let p=0;p<e;p++)for(let g=0;g<e;g++){const _=(bt(p*19+g*7)-.5)*10;c.fillStyle=gi(h,_),c.fillRect(p*f,g*f,f,f);for(let x=0;x<8;x++)c.strokeStyle=`rgba(110,105,98,${.03+bt(x+p*9)*.05})`,c.lineWidth=1.5+bt(x*3)*3,c.beginPath(),c.moveTo(p*f+bt(x*11)*f,g*f),c.quadraticCurveTo(p*f+bt(x*23)*f,g*f+f*.5,p*f+bt(x*37)*f,g*f+f),c.stroke()}c.strokeStyle=`rgba(65,62,58,${t})`,c.lineWidth=3,u.strokeStyle="#303030",u.lineWidth=4;for(let p=0;p<=e;p++){const g=p*f;c.beginPath(),c.moveTo(g,0),c.lineTo(g,512),c.stroke(),c.beginPath(),c.moveTo(0,g),c.lineTo(512,g),c.stroke(),u.beginPath(),u.moveTo(g,0),u.lineTo(g,512),u.stroke(),u.beginPath(),u.moveTo(0,g),u.lineTo(512,g),u.stroke()}return{map:en(s,1.2,1.2,!0),bumpMap:en(a,1.2,1.2,!1),bumpScale:.01}}function rb(o="#f5f4f0"){const t=gn(512),i=t.getContext("2d");i.fillStyle=o,i.fillRect(0,0,512,512);for(let s=0;s<32;s++){const a=bt(s*11)*512,c=bt(s*23)*512,u=40+bt(s*7)*90,h=i.createRadialGradient(a,c,4,a,c,u);h.addColorStop(0,"rgba(185,176,162,0.12)"),h.addColorStop(1,"rgba(245,244,240,0)"),i.fillStyle=h,i.fillRect(0,0,512,512)}for(let s=0;s<14;s++){const a=s%3===0;i.strokeStyle=a?"rgba(176,146,102,0.28)":"rgba(128,128,132,0.24)",i.lineWidth=a?1.5:2.6,i.beginPath();let c=bt(s*17)*512,u=0;i.moveTo(c,u);for(let h=1;h<=12;h++)c+=(bt(s*97+h*13)-.42)*58,u=512*h/12,i.lineTo(c,u);i.stroke()}return{map:en(t,1,1,!0),bumpMap:null,bumpScale:0}}function j_(o,e=14){const i=gn(512),s=gn(512),a=i.getContext("2d"),c=s.getContext("2d"),u=es(o);a.fillStyle=o,a.fillRect(0,0,512,512),c.fillStyle="#808080",c.fillRect(0,0,512,512);for(let h=0;h<180;h++){const f=bt(h*19)*512,p=bt(h*41)*512,g=18+bt(h*7)*68,_=(bt(h*31)-.5)*e,x=a.createRadialGradient(f,p,2,f,p,g);x.addColorStop(0,gi(u,_).replace("rgb(","rgba(").replace(")",",0.18)")),x.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=x,a.fillRect(f-g,p-g,g*2,g*2);const M=Qr(128+_*2.2);c.fillStyle=`rgba(${M},${M},${M},0.16)`,c.beginPath(),c.arc(f,p,g*.6,0,Math.PI*2),c.fill()}return{map:en(i,1.4,1.4,!0),bumpMap:en(s,1.4,1.4,!1),bumpScale:.008}}function sb(o){const t=gn(512),i=gn(512),s=t.getContext("2d"),a=i.getContext("2d"),c=es(o),u=24,h=512/u;for(let f=0;f<u;f++){const p=s.createLinearGradient(f*h,0,(f+1)*h,0);p.addColorStop(0,gi(c,-22)),p.addColorStop(.5,gi(c,10)),p.addColorStop(1,gi(c,-22)),s.fillStyle=p,s.fillRect(f*h,0,h,512);const g=a.createLinearGradient(f*h,0,(f+1)*h,0);g.addColorStop(0,"#303030"),g.addColorStop(.5,"#f0f0f0"),g.addColorStop(1,"#303030"),a.fillStyle=g,a.fillRect(f*h,0,h,512)}return s.fillStyle="rgba(60,55,50,0.22)",s.fillRect(0,512/2,512,2),{map:en(t,1.6,1.6,!0),bumpMap:en(i,1.6,1.6,!1),bumpScale:.022}}function ob(o){const t=gn(512),i=t.getContext("2d");i.fillStyle=o,i.fillRect(0,0,512,512);const s=["#b8a48c","#7d6e5d","#d6c8b6","#9a684e","#5d665c","#e8e2d8"];for(let a=0;a<420;a++){const c=bt(a*17)*512,u=bt(a*29)*512,h=3+bt(a*11)*12;i.fillStyle=s[a%s.length],i.beginPath(),i.moveTo(c,u),i.lineTo(c+h,u+(bt(a*3)-.5)*h),i.lineTo(c+h*.5,u+h),i.closePath(),i.fill()}return{map:en(t,1.6,1.6,!0),bumpMap:null,bumpScale:0}}function ab(o){const t=gn(256),i=gn(256),s=t.getContext("2d"),a=i.getContext("2d"),c=es(o);s.fillStyle=o,s.fillRect(0,0,256,256),a.fillStyle="#808080",a.fillRect(0,0,256,256);for(let u=0;u<256;u+=4)for(let h=0;h<256;h+=4){const f=((h+u)%8===0?10:-10)+(bt(h*13+u*7)-.5)*14;s.fillStyle=gi(c,f),s.fillRect(h,u,3,3);const p=Qr(128+f*3);a.fillStyle=`rgb(${p},${p},${p})`,a.fillRect(h,u,3,3)}return{map:en(t,5,5,!0),bumpMap:en(i,5,5,!1),bumpScale:.01}}function lb(o){const t=gn(512),i=gn(512),s=t.getContext("2d"),a=i.getContext("2d"),c=es(o);s.fillStyle="#b9b2a8",s.fillRect(0,0,512,512),a.fillStyle="#303030",a.fillRect(0,0,512,512);const u=16,h=6,f=512/u,p=512/h;for(let g=0;g<u;g++){const _=g%2*(p/2);for(let x=-1;x<=h;x++){const M=(bt(g*41+x*17)-.5)*24;s.fillStyle=gi(c,M),s.fillRect(x*p+_+2,g*f+2,p-4,f-4),a.fillStyle="#dcdcdc",a.fillRect(x*p+_+2,g*f+2,p-4,f-4)}}return{map:en(t,1.5,1.5,!0),bumpMap:en(i,1.5,1.5,!1),bumpScale:.024}}function cb(o){const t=gn(512),i=gn(512),s=t.getContext("2d"),a=i.getContext("2d"),c=es(o);s.fillStyle=gi(c,-45),s.fillRect(0,0,512,512),a.fillStyle="#282828",a.fillRect(0,0,512,512);const u=10,h=512/u;for(let f=0;f<u;f++){let p=-(bt(f*11)*40),g=0;for(;p<552;){const _=48+bt(f*37+g*13)*78,x=(bt(f*53+g*23)-.5)*38;s.fillStyle=gi(c,x),s.fillRect(p+2,f*h+2,_-4,h-4),a.fillStyle=`rgb(${Qr(185+x)},${Qr(185+x)},${Qr(185+x)})`,a.fillRect(p+2,f*h+2,_-4,h-4),p+=_,g++}}return{map:en(t,1.4,1.4,!0),bumpMap:en(i,1.4,1.4,!1),bumpScale:.032}}function ub(o){const t=gn(512),i=gn(512),s=t.getContext("2d"),a=i.getContext("2d"),c=es(o),u=12,h=512/u;for(let f=0;f<u;f++){const p=(bt(f*19)-.5)*18;s.fillStyle=gi(c,p),s.fillRect(0,f*h+2,512,h-3),s.fillStyle="rgba(15,10,8,0.55)",s.fillRect(0,f*h,512,2),a.fillStyle="#d4d4d4",a.fillRect(0,f*h+2,512,h-3),a.fillStyle="#202020",a.fillRect(0,f*h,512,2)}return{map:en(t,2.2,2.2,!0),bumpMap:en(i,2.2,2.2,!1),bumpScale:.018}}function Ms(o,e){if(!o||o==="solid")return{map:null,bumpMap:null,bumpScale:0};const t=`${o}:${e}`;if(lh.has(t))return lh.get(t);let i;switch(o){case"wood_plank":i=W_(e,!1);break;case"herringbone":i=W_(e,!0);break;case"porcelain":i=ch(e,2,.24);break;case"marble_tile":i=ch(e,2,.16);break;case"calacatta":i=rb(e);break;case"microcement":i=j_(e,22);break;case"plaster":i=j_(e,9);break;case"fluted_tile":i=sb(e);break;case"terrazzo":i=ob(e);break;case"zellige":i=ch(e,6,.3);break;case"fabric":i=ab(e);break;case"brick":i=lb(e);break;case"stone":i=cb(e);break;case"decking":i=ub(e);break;default:i={map:null,bumpMap:null,bumpScale:0}}return lh.set(t,i),i}function db(o,e){const t=sf.find(M=>M.id===o)||sf[0],i=new Date,s=t.month!==null?new Date(Date.UTC(2026,t.month,t.day,Math.floor(e)-1,Math.round(e%1*60))):new Date(Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate(),Math.floor(e)-1,Math.round(e%1*60))),a=QA.getPosition(s,JA,eb),c=a.altitude,u=a.azimuth+Math.PI,h=fi.degToRad(nf),f=fi.degToRad(nf-90),p=new V(Math.cos(h),0,-Math.sin(h)),g=new V(Math.cos(f),0,-Math.sin(f)),_=new V().addScaledVector(p,Math.cos(u)).addScaledVector(g,Math.sin(u)).multiplyScalar(Math.cos(c));return{dir:new V(_.x,Math.sin(c),_.z).normalize(),altitudeDeg:fi.radToDeg(c),azimuthDeg:(fi.radToDeg(u)%360+360)%360}}function hb({viewMode:o,cameraPresetTrigger:e,renovationVariant:t,layers:i,materialChoices:s,lightingMood:a,sunConfig:c,measureActive:u,onSunMetrics:h,onMeasureUpdate:f,onRoomHover:p,screenshotTrigger:g,spec:_,walkInputRef:x}){const M=mt.useRef(null),E=mt.useRef(null),[S,y]=mt.useState(!0),[U,I]=mt.useState(null),b=mt.useRef({scene:null,camera:null,renderer:null,controls:null,sky:null,sunLight:null,hemiLight:null,interiorLights:[],modelRoot:null,groups:{},materialsByName:{},walkState:{keys:{},yaw:0,pitch:0,dragging:!1,lastX:0,lastY:0},measurePts:[],measureGroup:null,rooms:[],viewMode:"orbit",showRooms:!0,measureActive:!1});mt.useEffect(()=>{b.current.viewMode=o,b.current.showRooms=i.rooms,b.current.measureActive=u;const P=b.current;if(P.controls&&P.camera)if(o==="walk"){P.controls.enabled=!1;const D=new ni().setFromQuaternion(P.camera.quaternion,"YXZ");P.walkState.yaw=D.y,P.walkState.pitch=fi.clamp(D.x,-1.2,1.2),P.camera.position.y>9.5&&(P.camera.position.set(-4.4,3.15,4.1),P.walkState.yaw=-.65,P.walkState.pitch=-.04)}else P.controls.enabled=!0,o==="dollhouse"&&(P.camera.position.set(2,22,-18),P.controls.target.set(-1,2,1),P.controls.update())},[o,i.rooms,u]),mt.useEffect(()=>{var P;b.current.rooms=(_==null?void 0:_.rooms)||((P=_==null?void 0:_.house)==null?void 0:P.rooms)||[]},[_]),mt.useEffect(()=>{const P=M.current;if(!P)return;const D=new b0;D.fog=new Sf(14477556,.0038);const O=new Un(48,P.clientWidth/P.clientHeight,.12,400);O.position.set(5,16.5,-24.5);const R=new uw({antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});R.setPixelRatio(Math.min(window.devicePixelRatio,2)),R.setSize(P.clientWidth,P.clientHeight),R.shadowMap.enabled=!0,R.shadowMap.type=q_,R.toneMapping=$_,R.toneMappingExposure=1.02,R.outputColorSpace=an,R.domElement.className="viewport-canvas",P.appendChild(R.domElement);const A=new tA(O,R.domElement);A.enableDamping=!0,A.dampingFactor=.06,A.maxPolarAngle=Math.PI*.495,A.minDistance=2,A.maxDistance=95,A.target.set(-1.5,2.5,1),A.update();const F=new Bc;F.scale.setScalar(250),D.add(F);const te=F.material.uniforms;te.turbidity.value=3.2,te.rayleigh.value=1.6,te.mieCoefficient.value=.004,te.mieDirectionalG.value=.82;const j=new N0(16774628,2.8);j.castShadow=!0,j.shadow.mapSize.set(2048,2048),j.shadow.camera.near=2,j.shadow.camera.far=120;const fe=32;j.shadow.camera.left=-fe,j.shadow.camera.right=fe,j.shadow.camera.top=fe,j.shadow.camera.bottom=-fe,j.shadow.bias=-4e-4,j.shadow.normalBias=.03,D.add(j);const de=new Uw(14479103,11049863,.92);D.add(de);const ue=new Kh(R),_e=ue.fromScene(new KA,.04).texture;D.environment=_e,D.environmentIntensity=.68,ue.dispose();const ve=[[-1.4,-4.4,3.85,8.5,11,16773336],[-3.9,-3.7,3.3,6.5,9,16770237],[4.3,-2.2,3.95,10,10,16774112],[7.8,2.4,3.85,6.5,9,16772048],[11.2,2.8,3.85,8,8,16774890],[7.2,-2.9,3.85,6,7,16774890],[7.8,-8.8,3.85,5,6,16774890],[10.9,-8.8,3.85,5,6,16774890],[-8.9,-5.4,7.2,6,8,16773336],[-3,-2.6,7.35,9,11,16773336]].map(([w,Q,pe,ye,ce,De])=>{const J=new Rf(De,ye,ce,1.55);return J.position.set(...G_(w,Q,pe)),J.userData.baseIntensity=ye,D.add(J),J}),he=new Tf(140,48);he.rotateX(-Math.PI/2);const L=new Lo({color:13157042,roughness:.96,metalness:0}),G=new It(he,L);G.position.y=-2.25,G.receiveShadow=!0,D.add(G);const xe=new fr,$=fi.degToRad(nf),se=new V(Math.cos($),0,-Math.sin($)).normalize(),Se=new Qw(se,new V(-19.5,1.5,-17),4.2,14753096,1.1,.7);xe.add(Se),D.add(xe);const me=new fr;D.add(me);const ie=b.current;ie.scene=D,ie.camera=O,ie.renderer=R,ie.controls=A,ie.sky=F,ie.sunLight=j,ie.hemiLight=de,ie.interiorLights=ve,ie.measureGroup=me,new pA().load("./house.glb",w=>{const Q=w.scene,pe={},ye={};Q.traverse(ce=>{ce.name&&ce.name.startsWith("GRP_")&&(pe[ce.name]=ce),ce.isMesh&&(ce.castShadow=!0,ce.receiveShadow=!0,(Array.isArray(ce.material)?ce.material:[ce.material]).forEach(J=>{if(!(!J||!J.name)){if(ye[J.name]=J,J.name==="Mat_Glass"||J.name==="Mat_Reno_Glass_Rail")J.transparent=!0,J.opacity=.34,J.roughness=.08,J.metalness=.1,J.depthWrite=!1,ce.castShadow=!1;else if(J.name==="Mat_Pool_Water")J.transparent=!0,J.opacity=.62,J.roughness=.05,J.metalness=.08,ce.castShadow=!1;else if(J.name==="Mat_PGOU_Envelope")J.transparent=!0,J.opacity=.18,J.depthWrite=!1,J.side=pi,ce.castShadow=!1;else if(J.name==="Mat_Curtain")J.transparent=!0,J.opacity=.88,J.roughness=.9,J.side=pi;else if(J.name==="Mat_LED_Warm")J.emissive=new lt(16768934),J.emissiveIntensity=2.6;else if(J.name==="Mat_Mirror")J.color.set("#e8edf2"),J.metalness=.96,J.roughness=.04;else if(J.name==="Mat_Kitchen_Counter"){const be=Ms("calacatta","#f5f4f0");J.color.set("#ffffff"),J.map=be.map,J.roughness=.16,J.needsUpdate=!0}else if(J.name==="Mat_Floor_Kitchen"){const be=Ms("porcelain","#88857f");J.color.set("#ffffff"),J.map=be.map,J.bumpMap=be.bumpMap,J.bumpScale=be.bumpScale,J.roughness=.34,J.needsUpdate=!0}else if(J.name==="Mat_Wood_Slat"||J.name==="Mat_Bath_Vanity"||J.name==="Mat_Furniture_Wood"){const be=Ms("wood_plank",J.name==="Mat_Wood_Slat"?"#9c6e44":"#b88c5c");J.color.set("#ffffff"),J.map=be.map,J.bumpMap=be.bumpMap,J.bumpScale=be.bumpScale,J.roughness=.48,J.needsUpdate=!0}else if(J.name==="Mat_Rug"||J.name==="Mat_Sofa_Accent"){const be=Ms("fabric",J.name==="Mat_Rug"?"#ddd6ca":"#b57b5b");J.color.set("#ffffff"),J.map=be.map,J.bumpMap=be.bumpMap,J.bumpScale=be.bumpScale,J.roughness=.92,J.needsUpdate=!0}else if(J.name==="Mat_Stone_Retaining"){const be=Ms("stone","#bda37c");J.color.set("#ffffff"),J.map=be.map,J.bumpMap=be.bumpMap,J.bumpScale=be.bumpScale,J.needsUpdate=!0}}}))}),D.add(Q),ie.modelRoot=Q,ie.groups=pe,ie.materialsByName=ye,y(!1),window.dispatchEvent(new Event("house-glb-loaded"))},void 0,w=>{console.error("Failed to load /house.glb:",w),I(String(w)),y(!1)});const re=w=>{["INPUT","TEXTAREA","SELECT"].includes(w.target.tagName)||(ie.walkState.keys[w.code]=!0)},Oe=w=>{ie.walkState.keys[w.code]=!1},Be=new Zw,vt=new it,X=w=>{if(ie.measureActive&&w.button===0){const Q=R.domElement.getBoundingClientRect();if(vt.x=(w.clientX-Q.left)/Q.width*2-1,vt.y=-((w.clientY-Q.top)/Q.height)*2+1,Be.setFromCamera(vt,O),ie.modelRoot){const pe=Be.intersectObject(ie.modelRoot,!0).filter(ye=>ye.object.visible);if(pe.length>0){const ye=pe[0].point.clone();if(ie.measurePts.length>=2)for(ie.measurePts=[];ie.measureGroup.children.length;)ie.measureGroup.remove(ie.measureGroup.children[0]);ie.measurePts.push(ye);const ce=new It(new Af(.14,14,14),new Bi({color:3718648}));if(ce.position.copy(ye),ie.measureGroup.add(ce),ie.measurePts.length===2){const[De,J]=ie.measurePts,be=new Bn().setFromPoints([De,J]),dt=new Oa(be,new Fc({color:3718648,linewidth:2}));ie.measureGroup.add(dt);const we=De.distanceTo(J),He=Math.hypot(J.x-De.x,J.z-De.z),Qe=J.y-De.y;f==null||f({total:we,horizontal:He,vertical:Qe})}else f==null||f({pending:!0})}}return}ie.viewMode==="walk"&&w.button===0&&(ie.walkState.dragging=!0,ie.walkState.lastX=w.clientX,ie.walkState.lastY=w.clientY)},Ft=w=>{if(ie.viewMode==="walk"&&ie.walkState.dragging){const Q=w.clientX-ie.walkState.lastX,pe=w.clientY-ie.walkState.lastY;ie.walkState.lastX=w.clientX,ie.walkState.lastY=w.clientY,ie.walkState.yaw-=Q*.0042,ie.walkState.pitch=fi.clamp(ie.walkState.pitch-pe*.0035,-1.25,1.25)}},rt=()=>{ie.walkState.dragging=!1};window.addEventListener("keydown",re),window.addEventListener("keyup",Oe),R.domElement.addEventListener("pointerdown",X),window.addEventListener("pointermove",Ft),window.addEventListener("pointerup",rt);const Je=()=>{P&&(O.aspect=P.clientWidth/P.clientHeight,O.updateProjectionMatrix(),R.setSize(P.clientWidth,P.clientHeight))};window.addEventListener("resize",Je);let Ve=0;const pt=new Hw,Ue=new V,N=()=>{Ve=requestAnimationFrame(N);const w=Math.min(pt.getDelta(),.05);if(ie.viewMode==="walk"){const pe=ie.walkState,ye=(x==null?void 0:x.current)||{};O.quaternion.setFromEuler(new ni(pe.pitch,pe.yaw,0,"YXZ"));const ce=(pe.keys.ShiftLeft||pe.keys.ShiftRight?7.5:3.6)*w,De=new V(0,0,-1).applyQuaternion(O.quaternion);De.y=0,De.normalize();const J=new V(1,0,0).applyQuaternion(O.quaternion);J.y=0,J.normalize(),(pe.keys.KeyW||pe.keys.ArrowUp||ye.fwd)&&O.position.addScaledVector(De,ce),(pe.keys.KeyS||pe.keys.ArrowDown||ye.back)&&O.position.addScaledVector(De,-ce),(pe.keys.KeyD||pe.keys.ArrowRight||ye.right)&&O.position.addScaledVector(J,ce),(pe.keys.KeyA||pe.keys.ArrowLeft||ye.left)&&O.position.addScaledVector(J,-ce),(pe.keys.KeyE||pe.keys.Space||ye.up)&&(O.position.y+=ce*.75),(pe.keys.KeyQ||pe.keys.KeyC||ye.down)&&(O.position.y-=ce*.75),O.position.y=fi.clamp(O.position.y,-.2,14)}else A.update();R.render(D,O);const Q=E.current;if(Q)if(!ie.showRooms||ie.rooms.length===0)Q.childElementCount>0&&(Q.innerHTML="");else{const pe=P.clientWidth,ye=P.clientHeight;Q.childElementCount!==ie.rooms.length&&(Q.innerHTML=ie.rooms.map(De=>`<div class="room-pin"><span>${De.name}</span><span class="area">${De.area_m2}m²</span></div>`).join(""));const ce=Q.children;for(let De=0;De<ie.rooms.length;De++){const J=ie.rooms[De],be=ce[De];if(!be)continue;const[dt,we,He]=G_(J.pos[0],J.pos[1],J.z+1.3);Ue.set(dt,we,He);const Qe=Ue.distanceTo(O.position);Ue.project(O),Ue.z<1&&Ue.x>-.95&&Ue.x<.95&&Ue.y>-.95&&Ue.y<.95&&Qe<55?(be.style.display="block",be.style.left=`${(Ue.x*.5+.5)*pe}px`,be.style.top=`${(-Ue.y*.5+.5)*ye}px`):be.style.display="none"}}};return N(),()=>{cancelAnimationFrame(Ve),window.removeEventListener("keydown",re),window.removeEventListener("keyup",Oe),window.removeEventListener("pointermove",Ft),window.removeEventListener("pointerup",rt),window.removeEventListener("resize",Je),R.domElement.removeEventListener("pointerdown",X),A.dispose(),R.dispose(),R.domElement.parentNode===P&&P.removeChild(R.domElement)}},[]);const Y=()=>{const P=b.current,D=P.groups;if(!D||Object.keys(D).length===0)return;const O=o==="dollhouse"||!i.roofs;D.GRP_Roofs_Existing&&(D.GRP_Roofs_Existing.visible=!O),D.GRP_Tower_Upper_Existing&&(D.GRP_Tower_Upper_Existing.visible=i.towerUpper),D.GRP_Furniture&&(D.GRP_Furniture.visible=i.furniture),D.GRP_Pergola&&(D.GRP_Pergola.visible=i.pergola),D.GRP_Trees&&(D.GRP_Trees.visible=i.trees),D.GRP_Basement&&(D.GRP_Basement.visible=i.basement),D.GRP_PGOU_Envelope&&(D.GRP_PGOU_Envelope.visible=i.pgou),D.GRP_Solar_PV&&(D.GRP_Solar_PV.visible=i.solar&&!O&&t==="existing"),D.GRP_Renovation_OptionA_60m2&&(D.GRP_Renovation_OptionA_60m2.visible=t==="option_a"&&o!=="dollhouse"),D.GRP_Renovation_OptionB_40m2&&(D.GRP_Renovation_OptionB_40m2.visible=t==="option_b"&&o!=="dollhouse"),Object.entries(s).forEach(([R,A])=>{const F=P.materialsByName[R],te=O0[R];if(!F||!te)return;const j=te.swatches.find(de=>de.id===A);if(!j)return;const fe=Ms(j.pattern||"solid",j.color);if(fe.map?(F.map=fe.map,F.color.set("#ffffff")):(F.map=null,F.color.set(j.color)),F.bumpMap=fe.bumpMap||null,F.bumpScale=fe.bumpScale||0,F.roughness=j.roughness,F.metalness=j.metallic,F.needsUpdate=!0,R==="Mat_Stucco_Exterior"&&P.materialsByName.Mat_Reno_Stucco&&P.materialsByName.Mat_Reno_Stucco.color.set(j.color),R==="Mat_Wood_Door"&&P.materialsByName.Mat_Skirting){const de=P.materialsByName.Mat_Skirting;de.color.set(j.id==="lacquer_white"?"#f3f2ee":j.color),de.roughness=.42,de.needsUpdate=!0}if(R==="Mat_Bath_Wall_Tile"&&P.materialsByName.Mat_Floor_Bathroom){const de=P.materialsByName.Mat_Floor_Bathroom,ue=Ms(j.pattern==="fluted_tile"?"porcelain":j.pattern,j.color);de.map=ue.map,de.color.set(ue.map?"#ffffff":j.color),de.bumpMap=ue.bumpMap||null,de.bumpScale=ue.bumpScale||0,de.roughness=.34,de.needsUpdate=!0}})};return mt.useEffect(()=>{Y();const P=()=>Y();return window.addEventListener("house-glb-loaded",P),()=>window.removeEventListener("house-glb-loaded",P)},[t,i,s,o]),mt.useEffect(()=>{var te;const P=b.current;if(!P.sunLight||!P.sky)return;const{dir:D,altitudeDeg:O,azimuthDeg:R}=db(c.season,c.hour);P.sunLight.position.copy(D).multiplyScalar(55),P.sky.material.uniforms.sunPosition.value.copy(D);const A=Dc.find(j=>j.id===a)||Dc[0],F=fi.clamp((O+4)/28,.04,1);P.sunLight.intensity=O>0?1.2+2.2*F:.06,P.sunLight.color.setHSL(.09+.03*F,.45-.3*F,.72+.24*F),P.hemiLight.intensity=.3+.65*F,P.renderer.toneMappingExposure=a==="evening"?1.06:.88+.2*F,P.scene&&(P.scene.environmentIntensity=A.envIntensity),P.interiorLights&&P.interiorLights.forEach(j=>{j.intensity=j.userData.baseIntensity*A.interiorIntensity}),(te=P.materialsByName)!=null&&te.Mat_LED_Warm&&(P.materialsByName.Mat_LED_Warm.emissiveIntensity=a==="evening"?5:a==="golden"?3.2:1.8),h==null||h({altitudeDeg:O,azimuthDeg:R})},[c,a]),mt.useEffect(()=>{if(!u&&b.current.measureGroup){b.current.measurePts=[];const P=b.current.measureGroup;for(;P.children.length;)P.remove(P.children[0]);f==null||f(null)}},[u]),mt.useEffect(()=>{if(!e)return;const P=rf.find(R=>R.id===e.id),D=b.current;if(!P||!D.camera||!D.controls)return;D.camera.position.set(...P.pos),D.controls.target.set(...P.target),D.camera.lookAt(...P.target),D.controls.update();const O=new ni().setFromQuaternion(D.camera.quaternion,"YXZ");D.walkState.yaw=O.y,D.walkState.pitch=fi.clamp(O.x,-1.2,1.2)},[e]),mt.useEffect(()=>{if(!g||!b.current.renderer)return;const{renderer:P,scene:D,camera:O}=b.current;P.render(D,O);const R=P.domElement.toDataURL("image/png"),A=document.createElement("a");A.href=R,A.download=`villa-3d-${Date.now()}.png`,A.click()},[g]),B.jsxs("div",{ref:M,style:{position:"absolute",inset:0},children:[B.jsx("div",{ref:E,className:"room-pins-layer"}),S&&B.jsxs("div",{className:"loading-overlay",children:[B.jsx("div",{className:"spinner"}),B.jsx("div",{style:{fontSize:13,color:"#cbd5e1"},children:"Loading CAD-accurate 3D villa model…"})]}),U&&B.jsxs("div",{className:"loading-overlay",children:[B.jsx("div",{style:{color:"#f87171",fontSize:14},children:"Could not load 3D model"}),B.jsx("div",{style:{color:"#94a3b8",fontSize:12},children:U})]})]})}function fb(o){const e=Math.floor(o),t=Math.round((o-e)*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function pb(){const[o,e]=mt.useState(null),[t,i]=mt.useState("explore"),[s,a]=mt.useState(()=>typeof window<"u"?window.innerWidth>=860:!0),[c,u]=mt.useState("orbit"),[h,f]=mt.useState("aerial_pool"),[p,g]=mt.useState(null),_=mt.useRef({fwd:!1,back:!1,left:!1,right:!1,up:!1,down:!1}),[x,M]=mt.useState("existing"),[E,S]=mt.useState({roofs:!0,towerUpper:!0,furniture:!0,pergola:!0,solar:!0,trees:!0,basement:!0,pgou:!1,rooms:!1}),[y,U]=mt.useState("med_warm_reno"),[I,b]=mt.useState("interior"),[Y,P]=mt.useState(nb),[D,O]=mt.useState("day"),[R,A]=mt.useState({season:"summer",hour:11.25}),[F,te]=mt.useState(!1),[j,fe]=mt.useState({altitudeDeg:55,azimuthDeg:135}),[de,ue]=mt.useState(!1),[_e,H]=mt.useState(null),[ve,he]=mt.useState(0),[L,G]=mt.useState(null);mt.useEffect(()=>{fetch("./rooms_public.json").then(re=>re.json()).then(e).catch(()=>{})},[]),mt.useEffect(()=>{if(!F)return;const re=setInterval(()=>{A(Oe=>({...Oe,hour:Oe.hour>=20.5?6.5:+(Oe.hour+.08).toFixed(2)}))},60);return()=>clearInterval(re)},[F]);const xe=re=>{f(re),g({id:re,ts:Date.now()});const Oe=rf.find(Be=>Be.id===re);Oe&&(Oe.group==="Interior"||re==="reno_suite"||re==="tower_study")&&(u("walk"),b("interior")),(re==="reno_terrace"||re==="reno_suite")&&x==="existing"&&M("option_a")},$=re=>{U(re.id),P(Oe=>({...Oe,...re.materials}))},se=re=>{O(re);const Oe=Dc.find(Be=>Be.id===re);Oe&&(te(!1),A(Be=>({...Be,hour:Oe.hour})))},Se=(re,Oe)=>{U("custom"),P(Be=>({...Be,[re]:Oe}))},me=re=>S(Oe=>({...Oe,[re]:!Oe[re]})),ie=["Interior","Upper Floor","Exterior"],Ce=re=>({onPointerDown:Oe=>{Oe.preventDefault(),_.current[re]=!0},onPointerUp:()=>{_.current[re]=!1},onPointerLeave:()=>{_.current[re]=!1},onPointerCancel:()=>{_.current[re]=!1}});return B.jsxs("div",{className:"studio-root",children:[B.jsx(hb,{viewMode:c,cameraPresetTrigger:p,renovationVariant:x,layers:E,materialChoices:Y,lightingMood:D,sunConfig:R,measureActive:de,onSunMetrics:fe,onMeasureUpdate:H,screenshotTrigger:ve,spec:o,walkInputRef:_}),B.jsxs("div",{className:`top-bar ${s?"with-panel":""}`,children:[B.jsxs("div",{className:"brand-pill",children:[B.jsx(Vy,{size:16,color:"#38bdf8"}),B.jsxs("div",{children:[B.jsx("h1",{children:"Villa 3D Studio"}),B.jsx("span",{children:"437 m² built · 952 m² plot · Interactive Model"})]})]}),B.jsxs("div",{className:"top-actions",children:[B.jsxs("div",{className:"mode-bar",children:[B.jsxs("button",{className:`mode-btn ${c==="orbit"?"active":""}`,onClick:()=>u("orbit"),children:[B.jsx(zy,{size:14})," ",B.jsx("span",{className:"mode-label",children:"Orbit"})]}),B.jsxs("button",{className:`mode-btn ${c==="dollhouse"?"active":""}`,onClick:()=>u("dollhouse"),children:[B.jsx(Wy,{size:14})," ",B.jsx("span",{className:"mode-label",children:"Dollhouse"})]}),B.jsxs("button",{className:`mode-btn ${c==="walk"?"active":""}`,onClick:()=>u("walk"),children:[B.jsx(Hy,{size:14})," ",B.jsx("span",{className:"mode-label",children:"Walk"})]})]}),B.jsxs("button",{className:`panel-toggle-btn ${s?"active":""}`,onClick:()=>a(re=>!re),"aria-label":"Toggle studio controls",children:[s?B.jsx(ug,{size:15}):B.jsx(qy,{size:15}),B.jsx("span",{children:s?"Hide":"Controls"})]})]})]}),c==="walk"&&B.jsxs("div",{className:"walk-dpad",children:[B.jsxs("div",{className:"dpad-grid",children:[B.jsx("div",{}),B.jsx("button",{className:"dpad-btn",...Ce("fwd"),"aria-label":"Move forward",children:B.jsx(Ny,{size:16})}),B.jsx("div",{}),B.jsx("button",{className:"dpad-btn",...Ce("left"),"aria-label":"Move left",children:B.jsx(Dy,{size:16})}),B.jsx("button",{className:"dpad-btn",...Ce("back"),"aria-label":"Move backward",children:B.jsx(Ly,{size:16})}),B.jsx("button",{className:"dpad-btn",...Ce("right"),"aria-label":"Move right",children:B.jsx(Iy,{size:16})})]}),B.jsxs("div",{className:"dpad-vert",children:[B.jsx("button",{className:"dpad-btn",...Ce("up"),"aria-label":"Move up",children:B.jsx(Oy,{size:16})}),B.jsx("button",{className:"dpad-btn",...Ce("down"),"aria-label":"Move down",children:B.jsx(Fy,{size:16})})]})]}),B.jsxs("div",{className:"bottom-hud",children:[c==="walk"?B.jsxs("div",{className:"hud-pill desktop-hint",children:[B.jsx("strong",{children:"Walk:"})," Drag to look · WASD or D-pad to move · Q/E change floor"]}):B.jsxs("div",{className:"hud-pill desktop-hint",children:[B.jsx("strong",{children:"Orbit:"})," Drag rotate · Pinch/Scroll zoom · Red arrow = North"]}),de&&B.jsxs("div",{className:"hud-pill",style:{borderColor:"#38bdf8",color:"#e0f2fe"},children:[B.jsx(cg,{size:13,color:"#38bdf8"}),_e!=null&&_e.total?B.jsxs("span",{children:[B.jsxs("strong",{children:[_e.total.toFixed(2)," m"]})," (horiz ",_e.horizontal.toFixed(2)," m · ΔZ ",_e.vertical>=0?"+":"",_e.vertical.toFixed(2)," m)"]}):B.jsx("span",{children:"Tap two 3D points to measure"})]})]}),s&&B.jsxs("aside",{className:"side-panel",children:[B.jsxs("div",{className:"tabs tabs-5",children:[B.jsxs("button",{className:`tab-btn ${t==="explore"?"active":""}`,onClick:()=>i("explore"),children:[B.jsx(By,{size:15})," Explore"]}),B.jsxs("button",{className:`tab-btn ${t==="renders"?"active":""}`,onClick:()=>i("renders"),children:[B.jsx(Gy,{size:15})," Renders"]}),B.jsxs("button",{className:`tab-btn ${t==="renovate"?"active":""}`,onClick:()=>i("renovate"),children:[B.jsx(Uy,{size:15})," Renovate"]}),B.jsxs("button",{className:`tab-btn ${t==="decorate"?"active":""}`,onClick:()=>i("decorate"),children:[B.jsx(jy,{size:15})," Decorate"]}),B.jsxs("button",{className:`tab-btn ${t==="sun"?"active":""}`,onClick:()=>i("sun"),children:[B.jsx(Ky,{size:15})," Sun"]})]}),B.jsxs("div",{className:"panel-body",children:[t==="explore"&&B.jsxs(B.Fragment,{children:[B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Quick Camera Viewpoints"}),ie.map(re=>{const Oe=rf.filter(Be=>Be.group===re);return B.jsxs("div",{style:{marginBottom:10},children:[B.jsx("div",{style:{fontSize:10,color:"#64748b",marginBottom:5,fontWeight:600},children:re}),B.jsx("div",{className:"chip-grid",children:Oe.map(Be=>B.jsx("button",{className:`chip-btn ${h===Be.id?"active":""}`,onClick:()=>xe(Be.id),children:Be.label},Be.id))})]},re)})]}),B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Scene Overlays"}),B.jsxs("label",{className:"toggle-row",children:[B.jsx("span",{children:"Show Room Names & Official Areas (m²)"}),B.jsx("input",{type:"checkbox",checked:E.rooms,onChange:()=>me("rooms")})]}),B.jsxs("label",{className:"toggle-row",children:[B.jsx("span",{children:"Show Furniture Layout"}),B.jsx("input",{type:"checkbox",checked:E.furniture,onChange:()=>me("furniture")})]}),B.jsxs("label",{className:"toggle-row",children:[B.jsx("span",{children:"Show Flat Roofs (uncheck for cutaway)"}),B.jsx("input",{type:"checkbox",checked:E.roofs,onChange:()=>me("roofs")})]}),B.jsxs("label",{className:"toggle-row",children:[B.jsx("span",{children:"Show Pergola & Garden Trees"}),B.jsx("input",{type:"checkbox",checked:E.pergola&&E.trees,onChange:()=>S(re=>({...re,pergola:!(re.pergola&&re.trees),trees:!(re.pergola&&re.trees)}))})]})]})]}),t==="renders"&&B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Ray-Traced Photoreal Renders (Cycles)"}),B.jsx("p",{style:{fontSize:11,color:"#94a3b8",marginBottom:10,lineHeight:1.45},children:"High-resolution path-traced Cycles renders with scanned 2K PBR oak, marble, travertine, plaster & sculpted botanical assets. Tap any image to view full-screen."}),B.jsx("div",{className:"render-gallery",children:ib.map(re=>B.jsxs("div",{className:"render-card",onClick:()=>G(re),children:[B.jsxs("div",{className:"render-thumb-wrap",children:[B.jsx("img",{src:re.src,alt:re.title,loading:"lazy"}),B.jsx("span",{className:"render-tag",children:re.tag})]}),B.jsxs("div",{className:"render-meta",children:[B.jsx("h4",{children:re.title}),B.jsx("p",{children:re.subtitle})]})]},re.id))})]}),t==="renovate"&&B.jsxs(B.Fragment,{children:[B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Second-Floor What-If Options"}),B.jsxs("div",{className:`variant-card ${x==="existing"?"active":""}`,onClick:()=>M("existing"),children:[B.jsx("h3",{children:"Existing House (2008 As-Built)"}),B.jsx("p",{children:"255 m² ground floor + 24 m² tower 1F (Estudio Torreón) + 115 m² basement garage."})]}),B.jsxs("div",{className:`variant-card ${x==="option_a"?"active":""}`,onClick:()=>M("option_a"),children:[B.jsx("h3",{children:"Option A · +60 m² Suite + Pool Terrace"}),B.jsx("p",{children:"Extends directly from Tower 1F across the 45° day wing with floor-to-ceiling pool glazing + frameless glass terrace. Est. €70–107k structure (~€285k full reno)."})]}),B.jsxs("div",{className:`variant-card ${x==="option_b"?"active":""}`,onClick:()=>M("option_b"),children:[B.jsx("h3",{children:"Option B · +40 m² Glass Studio + Sky Deck"}),B.jsx("p",{children:"Lighter footprint over living room with an oversized wrap-around rooftop lounge terrace and timber sky pergola."})]})]}),B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Planning Envelope Check (PB + 1)"}),B.jsxs("label",{className:"toggle-row",style:{border:E.pgou?"1px solid #f59e0b":"none"},children:[B.jsx("span",{children:"Show 3m/4m Setback & 7m Cornice Envelope"}),B.jsx("input",{type:"checkbox",checked:E.pgou,onChange:()=>me("pgou")})]}),B.jsxs("div",{className:"stat-grid",children:[B.jsxs("div",{className:"stat-card",children:[B.jsx("div",{className:"k",children:"Max Storeys"}),B.jsx("div",{className:"v",children:"PB + 1 (7 m)"})]}),B.jsxs("div",{className:"stat-card",children:[B.jsx("div",{className:"k",children:"Unused 1F Cap."}),B.jsx("div",{className:"v",children:"~260 m²"})]}),B.jsxs("div",{className:"stat-card",children:[B.jsx("div",{className:"k",children:"Proposed Floor"}),B.jsx("div",{className:"v",children:x==="option_a"?"+58.9 m²":x==="option_b"?"+39.5 m²":"0 m²"})]}),B.jsxs("div",{className:"stat-card",children:[B.jsx("div",{className:"k",children:"PGOU Verdict"}),B.jsx("div",{className:"v",style:{color:"#4ade80"},children:"Fits (~85%)"})]})]})]}),B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Architectural Layers"}),B.jsxs("label",{className:"toggle-row",children:[B.jsx("span",{children:"Existing Tower Upper Floor (24 m²)"}),B.jsx("input",{type:"checkbox",checked:E.towerUpper,onChange:()=>me("towerUpper")})]}),B.jsxs("label",{className:"toggle-row",children:[B.jsx("span",{children:"Solar PV Array (Day Wing Roof)"}),B.jsx("input",{type:"checkbox",checked:E.solar,onChange:()=>me("solar")})]}),B.jsxs("label",{className:"toggle-row",children:[B.jsx("span",{children:"Basement Garage (-1.30 m)"}),B.jsx("input",{type:"checkbox",checked:E.basement,onChange:()=>me("basement")})]})]})]}),t==="decorate"&&B.jsxs(B.Fragment,{children:[B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Interior / Exterior Focus"}),B.jsxs("div",{className:"chip-grid",style:{marginBottom:10},children:[B.jsx("button",{className:`chip-btn ${I==="interior"?"active":""}`,onClick:()=>b("interior"),children:"Interior Finishes"}),B.jsx("button",{className:`chip-btn ${I==="exterior"?"active":""}`,onClick:()=>b("exterior"),children:"Exterior & Pool"})]}),B.jsx("div",{className:"section-title",children:"Lighting Mood"}),B.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:6},children:Dc.map(re=>B.jsx("button",{className:`chip-btn ${D===re.id?"active":""}`,style:{textAlign:"center",padding:"7px 4px",fontSize:11},onClick:()=>se(re.id),children:re.label},re.id))})]}),B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:I==="interior"?"Curated Interior Schemes":"Exterior Architectural Themes"}),tb.filter(re=>re.scope===I).map(re=>B.jsxs("div",{className:`variant-card ${y===re.id?"active":""}`,onClick:()=>$(re),children:[B.jsx("h3",{children:re.name}),B.jsx("p",{children:re.desc})]},re.id))]}),B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:I==="interior"?"Fine-Tune Interior Materials (PBR)":"Fine-Tune Exterior & Pool"}),Object.entries(O0).filter(([,re])=>re.scope===I).map(([re,Oe])=>B.jsxs("div",{className:"swatch-group",children:[B.jsx("div",{style:{fontSize:12,fontWeight:500,marginBottom:6},children:Oe.label}),B.jsx("div",{className:"swatch-row",children:Oe.swatches.map(Be=>B.jsxs("button",{className:`swatch-btn ${Y[re]===Be.id?"active":""}`,onClick:()=>Se(re,Be.id),children:[B.jsx("span",{className:"swatch-dot",style:{background:Be.color}}),Be.name]},Be.id))})]},re))]})]}),t==="sun"&&B.jsxs(B.Fragment,{children:[B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Valencia Solar & Shadow Study"}),B.jsxs("div",{className:"slider-box",children:[B.jsxs("div",{className:"slider-header",children:[B.jsx("span",{children:"Local Solar Time (Valencia)"}),B.jsx("strong",{style:{color:"#fbbf24"},children:fb(R.hour)})]}),B.jsx("input",{type:"range",min:6.5,max:20.5,step:.05,value:R.hour,onChange:re=>A(Oe=>({...Oe,hour:parseFloat(re.target.value)}))}),B.jsx("div",{style:{display:"flex",gap:6,marginTop:10},children:B.jsxs("button",{className:"action-btn",onClick:()=>te(re=>!re),children:[F?B.jsx(Xy,{size:14}):B.jsx(Yy,{size:14}),F?"Pause Sun Path":"Animate Day"]})}),B.jsxs("div",{className:"stat-grid",children:[B.jsxs("div",{className:"stat-card",children:[B.jsx("div",{className:"k",children:"Sun Altitude"}),B.jsxs("div",{className:"v",children:[j.altitudeDeg.toFixed(1),"°"]})]}),B.jsxs("div",{className:"stat-card",children:[B.jsx("div",{className:"k",children:"Compass Azimuth"}),B.jsxs("div",{className:"v",children:[j.azimuthDeg.toFixed(0),"°"]})]})]})]}),B.jsxs("div",{style:{marginTop:10},children:[B.jsx("div",{className:"section-title",children:"Season"}),B.jsx("div",{className:"chip-grid",children:sf.map(re=>B.jsx("button",{className:`chip-btn ${R.season===re.id?"active":""}`,onClick:()=>A(Oe=>({...Oe,season:re.id})),children:re.label},re.id))})]})]}),B.jsxs("div",{children:[B.jsx("div",{className:"section-title",children:"Measurement & Export"}),B.jsxs("button",{className:`action-btn ${de?"primary":""}`,style:{marginBottom:8},onClick:()=>ue(re=>!re),children:[B.jsx(cg,{size:15}),de?"Stop 3D Laser Measure":"3D Laser Tape Measure"]}),B.jsxs("button",{className:"action-btn",onClick:()=>he(re=>re+1),children:[B.jsx(ky,{size:15})," Save Viewport Snapshot (PNG)"]})]})]})]})]}),L&&B.jsx("div",{className:"lightbox-backdrop",onClick:()=>G(null),children:B.jsxs("div",{className:"lightbox-inner",onClick:re=>re.stopPropagation(),children:[B.jsxs("div",{className:"lightbox-header",children:[B.jsxs("div",{children:[B.jsx("h3",{children:L.title}),B.jsx("span",{children:L.subtitle})]}),B.jsxs("div",{style:{display:"flex",gap:8},children:[B.jsx("a",{href:L.src,download:`${L.id}.jpg`,className:"panel-toggle-btn",style:{textDecoration:"none"},children:"Download JPG"}),B.jsxs("button",{className:"panel-toggle-btn",onClick:()=>G(null),children:[B.jsx(ug,{size:15})," Close"]})]})]}),B.jsx("img",{src:L.src,alt:L.title,className:"lightbox-img"})]})})]})}by.createRoot(document.getElementById("root")).render(B.jsx(xy.StrictMode,{children:B.jsx(pb,{})}));
