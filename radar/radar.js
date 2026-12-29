var Ef={exports:{}},Ta={},wf={exports:{}},Bt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dm;function w_(){if(Dm)return Bt;Dm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function m(O){return O===null||typeof O!="object"?null:(O=_&&O[_]||O["@@iterator"],typeof O=="function"?O:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function x(O,ue,Ee){this.props=O,this.context=ue,this.refs=E,this.updater=Ee||y}x.prototype.isReactComponent={},x.prototype.setState=function(O,ue){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ue,"setState")},x.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function S(){}S.prototype=x.prototype;function D(O,ue,Ee){this.props=O,this.context=ue,this.refs=E,this.updater=Ee||y}var P=D.prototype=new S;P.constructor=D,M(P,x.prototype),P.isPureReactComponent=!0;var L=Array.isArray,H=Object.prototype.hasOwnProperty,z={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function Z(O,ue,Ee){var J,fe={},be=null,Le=null;if(ue!=null)for(J in ue.ref!==void 0&&(Le=ue.ref),ue.key!==void 0&&(be=""+ue.key),ue)H.call(ue,J)&&!U.hasOwnProperty(J)&&(fe[J]=ue[J]);var Ye=arguments.length-2;if(Ye===1)fe.children=Ee;else if(1<Ye){for(var Be=Array(Ye),ut=0;ut<Ye;ut++)Be[ut]=arguments[ut+2];fe.children=Be}if(O&&O.defaultProps)for(J in Ye=O.defaultProps,Ye)fe[J]===void 0&&(fe[J]=Ye[J]);return{$$typeof:s,type:O,key:be,ref:Le,props:fe,_owner:z.current}}function Se(O,ue){return{$$typeof:s,type:O.type,key:ue,ref:O.ref,props:O.props,_owner:O._owner}}function w(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function C(O){var ue={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Ee){return ue[Ee]})}var ie=/\/+/g;function G(O,ue){return typeof O=="object"&&O!==null&&O.key!=null?C(""+O.key):ue.toString(36)}function ce(O,ue,Ee,J,fe){var be=typeof O;(be==="undefined"||be==="boolean")&&(O=null);var Le=!1;if(O===null)Le=!0;else switch(be){case"string":case"number":Le=!0;break;case"object":switch(O.$$typeof){case s:case e:Le=!0}}if(Le)return Le=O,fe=fe(Le),O=J===""?"."+G(Le,0):J,L(fe)?(Ee="",O!=null&&(Ee=O.replace(ie,"$&/")+"/"),ce(fe,ue,Ee,"",function(ut){return ut})):fe!=null&&(w(fe)&&(fe=Se(fe,Ee+(!fe.key||Le&&Le.key===fe.key?"":(""+fe.key).replace(ie,"$&/")+"/")+O)),ue.push(fe)),1;if(Le=0,J=J===""?".":J+":",L(O))for(var Ye=0;Ye<O.length;Ye++){be=O[Ye];var Be=J+G(be,Ye);Le+=ce(be,ue,Ee,Be,fe)}else if(Be=m(O),typeof Be=="function")for(O=Be.call(O),Ye=0;!(be=O.next()).done;)be=be.value,Be=J+G(be,Ye++),Le+=ce(be,ue,Ee,Be,fe);else if(be==="object")throw ue=String(O),Error("Objects are not valid as a React child (found: "+(ue==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ue)+"). If you meant to render a collection of children, use an array instead.");return Le}function Te(O,ue,Ee){if(O==null)return O;var J=[],fe=0;return ce(O,J,"","",function(be){return ue.call(Ee,be,fe++)}),J}function re(O){if(O._status===-1){var ue=O._result;ue=ue(),ue.then(function(Ee){(O._status===0||O._status===-1)&&(O._status=1,O._result=Ee)},function(Ee){(O._status===0||O._status===-1)&&(O._status=2,O._result=Ee)}),O._status===-1&&(O._status=0,O._result=ue)}if(O._status===1)return O._result.default;throw O._result}var Me={current:null},B={transition:null},_e={ReactCurrentDispatcher:Me,ReactCurrentBatchConfig:B,ReactCurrentOwner:z};function j(){throw Error("act(...) is not supported in production builds of React.")}return Bt.Children={map:Te,forEach:function(O,ue,Ee){Te(O,function(){ue.apply(this,arguments)},Ee)},count:function(O){var ue=0;return Te(O,function(){ue++}),ue},toArray:function(O){return Te(O,function(ue){return ue})||[]},only:function(O){if(!w(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},Bt.Component=x,Bt.Fragment=t,Bt.Profiler=o,Bt.PureComponent=D,Bt.StrictMode=r,Bt.Suspense=h,Bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_e,Bt.act=j,Bt.cloneElement=function(O,ue,Ee){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var J=M({},O.props),fe=O.key,be=O.ref,Le=O._owner;if(ue!=null){if(ue.ref!==void 0&&(be=ue.ref,Le=z.current),ue.key!==void 0&&(fe=""+ue.key),O.type&&O.type.defaultProps)var Ye=O.type.defaultProps;for(Be in ue)H.call(ue,Be)&&!U.hasOwnProperty(Be)&&(J[Be]=ue[Be]===void 0&&Ye!==void 0?Ye[Be]:ue[Be])}var Be=arguments.length-2;if(Be===1)J.children=Ee;else if(1<Be){Ye=Array(Be);for(var ut=0;ut<Be;ut++)Ye[ut]=arguments[ut+2];J.children=Ye}return{$$typeof:s,type:O.type,key:fe,ref:be,props:J,_owner:Le}},Bt.createContext=function(O){return O={$$typeof:u,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:l,_context:O},O.Consumer=O},Bt.createElement=Z,Bt.createFactory=function(O){var ue=Z.bind(null,O);return ue.type=O,ue},Bt.createRef=function(){return{current:null}},Bt.forwardRef=function(O){return{$$typeof:f,render:O}},Bt.isValidElement=w,Bt.lazy=function(O){return{$$typeof:g,_payload:{_status:-1,_result:O},_init:re}},Bt.memo=function(O,ue){return{$$typeof:d,type:O,compare:ue===void 0?null:ue}},Bt.startTransition=function(O){var ue=B.transition;B.transition={};try{O()}finally{B.transition=ue}},Bt.unstable_act=j,Bt.useCallback=function(O,ue){return Me.current.useCallback(O,ue)},Bt.useContext=function(O){return Me.current.useContext(O)},Bt.useDebugValue=function(){},Bt.useDeferredValue=function(O){return Me.current.useDeferredValue(O)},Bt.useEffect=function(O,ue){return Me.current.useEffect(O,ue)},Bt.useId=function(){return Me.current.useId()},Bt.useImperativeHandle=function(O,ue,Ee){return Me.current.useImperativeHandle(O,ue,Ee)},Bt.useInsertionEffect=function(O,ue){return Me.current.useInsertionEffect(O,ue)},Bt.useLayoutEffect=function(O,ue){return Me.current.useLayoutEffect(O,ue)},Bt.useMemo=function(O,ue){return Me.current.useMemo(O,ue)},Bt.useReducer=function(O,ue,Ee){return Me.current.useReducer(O,ue,Ee)},Bt.useRef=function(O){return Me.current.useRef(O)},Bt.useState=function(O){return Me.current.useState(O)},Bt.useSyncExternalStore=function(O,ue,Ee){return Me.current.useSyncExternalStore(O,ue,Ee)},Bt.useTransition=function(){return Me.current.useTransition()},Bt.version="18.3.1",Bt}var Nm;function nd(){return Nm||(Nm=1,wf.exports=w_()),wf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Im;function T_(){if(Im)return Ta;Im=1;var s=nd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,d){var g,_={},m=null,y=null;d!==void 0&&(m=""+d),h.key!==void 0&&(m=""+h.key),h.ref!==void 0&&(y=h.ref);for(g in h)r.call(h,g)&&!l.hasOwnProperty(g)&&(_[g]=h[g]);if(f&&f.defaultProps)for(g in h=f.defaultProps,h)_[g]===void 0&&(_[g]=h[g]);return{$$typeof:e,type:f,key:m,ref:y,props:_,_owner:o.current}}return Ta.Fragment=t,Ta.jsx=u,Ta.jsxs=u,Ta}var km;function A_(){return km||(km=1,Ef.exports=T_()),Ef.exports}var le=A_(),st=nd(),Wl={},Tf={exports:{}},gi={},Af={exports:{}},bf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function b_(){return Um||(Um=1,(function(s){function e(B,_e){var j=B.length;B.push(_e);e:for(;0<j;){var O=j-1>>>1,ue=B[O];if(0<o(ue,_e))B[O]=_e,B[j]=ue,j=O;else break e}}function t(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var _e=B[0],j=B.pop();if(j!==_e){B[0]=j;e:for(var O=0,ue=B.length,Ee=ue>>>1;O<Ee;){var J=2*(O+1)-1,fe=B[J],be=J+1,Le=B[be];if(0>o(fe,j))be<ue&&0>o(Le,fe)?(B[O]=Le,B[be]=j,O=be):(B[O]=fe,B[J]=j,O=J);else if(be<ue&&0>o(Le,j))B[O]=Le,B[be]=j,O=be;else break e}}return _e}function o(B,_e){var j=B.sortIndex-_e.sortIndex;return j!==0?j:B.id-_e.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var h=[],d=[],g=1,_=null,m=3,y=!1,M=!1,E=!1,x=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(B){for(var _e=t(d);_e!==null;){if(_e.callback===null)r(d);else if(_e.startTime<=B)r(d),_e.sortIndex=_e.expirationTime,e(h,_e);else break;_e=t(d)}}function L(B){if(E=!1,P(B),!M)if(t(h)!==null)M=!0,re(H);else{var _e=t(d);_e!==null&&Me(L,_e.startTime-B)}}function H(B,_e){M=!1,E&&(E=!1,S(Z),Z=-1),y=!0;var j=m;try{for(P(_e),_=t(h);_!==null&&(!(_.expirationTime>_e)||B&&!C());){var O=_.callback;if(typeof O=="function"){_.callback=null,m=_.priorityLevel;var ue=O(_.expirationTime<=_e);_e=s.unstable_now(),typeof ue=="function"?_.callback=ue:_===t(h)&&r(h),P(_e)}else r(h);_=t(h)}if(_!==null)var Ee=!0;else{var J=t(d);J!==null&&Me(L,J.startTime-_e),Ee=!1}return Ee}finally{_=null,m=j,y=!1}}var z=!1,U=null,Z=-1,Se=5,w=-1;function C(){return!(s.unstable_now()-w<Se)}function ie(){if(U!==null){var B=s.unstable_now();w=B;var _e=!0;try{_e=U(!0,B)}finally{_e?G():(z=!1,U=null)}}else z=!1}var G;if(typeof D=="function")G=function(){D(ie)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,Te=ce.port2;ce.port1.onmessage=ie,G=function(){Te.postMessage(null)}}else G=function(){x(ie,0)};function re(B){U=B,z||(z=!0,G())}function Me(B,_e){Z=x(function(){B(s.unstable_now())},_e)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(B){B.callback=null},s.unstable_continueExecution=function(){M||y||(M=!0,re(H))},s.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Se=0<B?Math.floor(1e3/B):5},s.unstable_getCurrentPriorityLevel=function(){return m},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(B){switch(m){case 1:case 2:case 3:var _e=3;break;default:_e=m}var j=m;m=_e;try{return B()}finally{m=j}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(B,_e){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var j=m;m=B;try{return _e()}finally{m=j}},s.unstable_scheduleCallback=function(B,_e,j){var O=s.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?O+j:O):j=O,B){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=j+ue,B={id:g++,callback:_e,priorityLevel:B,startTime:j,expirationTime:ue,sortIndex:-1},j>O?(B.sortIndex=j,e(d,B),t(h)===null&&B===t(d)&&(E?(S(Z),Z=-1):E=!0,Me(L,j-O))):(B.sortIndex=ue,e(h,B),M||y||(M=!0,re(H))),B},s.unstable_shouldYield=C,s.unstable_wrapCallback=function(B){var _e=m;return function(){var j=m;m=_e;try{return B.apply(this,arguments)}finally{m=j}}}})(bf)),bf}var Fm;function R_(){return Fm||(Fm=1,Af.exports=b_()),Af.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Om;function C_(){if(Om)return gi;Om=1;var s=nd(),e=R_();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,d=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},_={};function m(n){return h.call(_,n)?!0:h.call(g,n)?!1:d.test(n)?_[n]=!0:(g[n]=!0,!1)}function y(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||y(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,a,c,p,v,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function D(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,D);x[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,D);x[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,D);x[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,a,c){var p=x.hasOwnProperty(i)?x[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,p,c)&&(a=null),c||p===null?m(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,c=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var L=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,H=Symbol.for("react.element"),z=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),Se=Symbol.for("react.profiler"),w=Symbol.for("react.provider"),C=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),Te=Symbol.for("react.memo"),re=Symbol.for("react.lazy"),Me=Symbol.for("react.offscreen"),B=Symbol.iterator;function _e(n){return n===null||typeof n!="object"?null:(n=B&&n[B]||n["@@iterator"],typeof n=="function"?n:null)}var j=Object.assign,O;function ue(n){if(O===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);O=i&&i[1]||""}return`
`+O+n}var Ee=!1;function J(n,i){if(!n||Ee)return"";Ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(he){var c=he}Reflect.construct(n,[],i)}else{try{i.call()}catch(he){c=he}n.call(i.prototype)}else{try{throw Error()}catch(he){c=he}n()}}catch(he){if(he&&c&&typeof he.stack=="string"){for(var p=he.stack.split(`
`),v=c.stack.split(`
`),T=p.length-1,k=v.length-1;1<=T&&0<=k&&p[T]!==v[k];)k--;for(;1<=T&&0<=k;T--,k--)if(p[T]!==v[k]){if(T!==1||k!==1)do if(T--,k--,0>k||p[T]!==v[k]){var W=`
`+p[T].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=T&&0<=k);break}}}finally{Ee=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ue(n):""}function fe(n){switch(n.tag){case 5:return ue(n.type);case 16:return ue("Lazy");case 13:return ue("Suspense");case 19:return ue("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function be(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case z:return"Portal";case Se:return"Profiler";case Z:return"StrictMode";case G:return"Suspense";case ce:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case C:return(n.displayName||"Context")+".Consumer";case w:return(n._context.displayName||"Context")+".Provider";case ie:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Te:return i=n.displayName||null,i!==null?i:be(n.type)||"Memo";case re:i=n._payload,n=n._init;try{return be(n(i))}catch{}}return null}function Le(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return be(i);case 8:return i===Z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ye(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Be(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ut(n){var i=Be(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,v=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(T){c=""+T,v.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Rt(n){n._valueTracker||(n._valueTracker=ut(n))}function Ct(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Be(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function X(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function pn(n,i){var a=i.checked;return j({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function At(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Ye(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function xt(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function ft(n,i){xt(n,i);var a=Ye(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?tt(n,i.type,a):i.hasOwnProperty("defaultValue")&&tt(n,i.type,Ye(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Dt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function tt(n,i,a){(i!=="number"||X(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var N=Array.isArray;function A(n,i,a,c){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Ye(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function Q(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return j({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ye(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(N(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Ye(a)}}function me(n,i){var a=Ye(i.value),c=Ye(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function xe(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Je(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Oe(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Je(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ve,Et=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ve=Ve||document.createElement("div"),Ve.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ve.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Re(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ge={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},dt=["Webkit","ms","Moz","O"];Object.keys(Ge).forEach(function(n){dt.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ge[i]=Ge[n]})});function at(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ge.hasOwnProperty(n)&&Ge[n]?(""+i).trim():i+"px"}function $e(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=at(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,p):n[a]=p}}var ht=j({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ct(n,i){if(i){if(ht[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ot(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var q=null;function We(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ge=null,we=null,He=null;function Xe(n){if(n=ua(n)){if(typeof ge!="function")throw Error(t(280));var i=n.stateNode;i&&(i=sl(i),ge(n.stateNode,n.type,i))}}function wt(n){we?He?He.push(n):He=[n]:we=n}function Xt(){if(we){var n=we,i=He;if(He=we=null,Xe(n),i)for(n=0;n<i.length;n++)Xe(i[n])}}function un(n,i){return n(i)}function Tt(){}var $t=!1;function bt(n,i,a){if($t)return n(i,a);$t=!0;try{return un(n,i,a)}finally{$t=!1,(we!==null||He!==null)&&(Tt(),Xt())}}function Gn(n,i){var a=n.stateNode;if(a===null)return null;var c=sl(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var wn=!1;if(f)try{var Rn={};Object.defineProperty(Rn,"passive",{get:function(){wn=!0}}),window.addEventListener("test",Rn,Rn),window.removeEventListener("test",Rn,Rn)}catch{wn=!1}function yi(n,i,a,c,p,v,T,k,W){var he=Array.prototype.slice.call(arguments,3);try{i.apply(a,he)}catch(Pe){this.onError(Pe)}}var li=!1,ci=null,Qn=!1,vn=null,Ri={onError:function(n){li=!0,ci=n}};function Jn(n,i,a,c,p,v,T,k,W){li=!1,ci=null,yi.apply(Ri,arguments)}function nr(n,i,a,c,p,v,T,k,W){if(Jn.apply(this,arguments),li){if(li){var he=ci;li=!1,ci=null}else throw Error(t(198));Qn||(Qn=!0,vn=he)}}function Cn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ci(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function dr(n){if(Cn(n)!==n)throw Error(t(188))}function R(n){var i=n.alternate;if(!i){if(i=Cn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var p=a.return;if(p===null)break;var v=p.alternate;if(v===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===a)return dr(p),n;if(v===c)return dr(p),i;v=v.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=v;else{for(var T=!1,k=p.child;k;){if(k===a){T=!0,a=p,c=v;break}if(k===c){T=!0,c=p,a=v;break}k=k.sibling}if(!T){for(k=v.child;k;){if(k===a){T=!0,a=v,c=p;break}if(k===c){T=!0,c=v,a=p;break}k=k.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function $(n){return n=R(n),n!==null?se(n):null}function se(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=se(n);if(i!==null)return i;n=n.sibling}return null}var ae=e.unstable_scheduleCallback,K=e.unstable_cancelCallback,Ue=e.unstable_shouldYield,je=e.unstable_requestPaint,b=e.unstable_now,I=e.unstable_getCurrentPriorityLevel,V=e.unstable_ImmediatePriority,F=e.unstable_UserBlockingPriority,ee=e.unstable_NormalPriority,ve=e.unstable_LowPriority,De=e.unstable_IdlePriority,Ae=null,ze=null;function Qe(n){if(ze&&typeof ze.onCommitFiberRoot=="function")try{ze.onCommitFiberRoot(Ae,n,void 0,(n.current.flags&128)===128)}catch{}}var Ne=Math.clz32?Math.clz32:Kt,Nt=Math.log,vt=Math.LN2;function Kt(n){return n>>>=0,n===0?32:31-(Nt(n)/vt|0)|0}var Jt=64,Gt=4194304;function fn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function zt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,p=n.suspendedLanes,v=n.pingedLanes,T=a&268435455;if(T!==0){var k=T&~p;k!==0?c=fn(k):(v&=T,v!==0&&(c=fn(v)))}else T=a&~p,T!==0?c=fn(T):v!==0&&(c=fn(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,v=i&-i,p>=v||p===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-Ne(i),p=1<<a,c|=n[a],i&=~p;return c}function Sn(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ir(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,v=n.pendingLanes;0<v;){var T=31-Ne(v),k=1<<T,W=p[T];W===-1?((k&a)===0||(k&c)!==0)&&(p[T]=Sn(k,i)):W<=i&&(n.expiredLanes|=k),v&=~k}}function Mn(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ht(){var n=Jt;return Jt<<=1,(Jt&4194240)===0&&(Jt=64),n}function en(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Qt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Ne(i),n[i]=a}function Vi(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-Ne(a),v=1<<p;i[p]=0,c[p]=-1,n[p]=-1,a&=~v}}function pr(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-Ne(a),p=1<<c;p&i|n[c]&i&&(n[c]|=i),a&=~p}}var Vt=0;function jo(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var qo,Ws,Yo,$o,Ie,Yt=!1,nn=[],hn=null,ei=null,ui=null,xi=new Map,kr=new Map,Gi=[],Bn="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ur(n,i){switch(n){case"focusin":case"focusout":hn=null;break;case"dragenter":case"dragleave":ei=null;break;case"mouseover":case"mouseout":ui=null;break;case"pointerover":case"pointerout":xi.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":kr.delete(i.pointerId)}}function rr(n,i,a,c,p,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:v,targetContainers:[p]},i!==null&&(i=ua(i),i!==null&&Ws(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function Ko(n,i,a,c,p){switch(i){case"focusin":return hn=rr(hn,n,i,a,c,p),!0;case"dragenter":return ei=rr(ei,n,i,a,c,p),!0;case"mouseover":return ui=rr(ui,n,i,a,c,p),!0;case"pointerover":var v=p.pointerId;return xi.set(v,rr(xi.get(v)||null,n,i,a,c,p)),!0;case"gotpointercapture":return v=p.pointerId,kr.set(v,rr(kr.get(v)||null,n,i,a,c,p)),!0}return!1}function Xs(n){var i=ms(n.target);if(i!==null){var a=Cn(i);if(a!==null){if(i=a.tag,i===13){if(i=Ci(a),i!==null){n.blockedOn=i,Ie(n.priority,function(){Yo(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Fr(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=$c(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);q=c,a.target.dispatchEvent(c),q=null}else return i=ua(a),i!==null&&Ws(i),n.blockedOn=a,!1;i.shift()}return!0}function vd(n,i,a){Fr(n)&&a.delete(i)}function Yg(){Yt=!1,hn!==null&&Fr(hn)&&(hn=null),ei!==null&&Fr(ei)&&(ei=null),ui!==null&&Fr(ui)&&(ui=null),xi.forEach(vd),kr.forEach(vd)}function Zo(n,i){n.blockedOn===i&&(n.blockedOn=null,Yt||(Yt=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Yg)))}function Qo(n){function i(p){return Zo(p,n)}if(0<nn.length){Zo(nn[0],n);for(var a=1;a<nn.length;a++){var c=nn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(hn!==null&&Zo(hn,n),ei!==null&&Zo(ei,n),ui!==null&&Zo(ui,n),xi.forEach(i),kr.forEach(i),a=0;a<Gi.length;a++)c=Gi[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<Gi.length&&(a=Gi[0],a.blockedOn===null);)Xs(a),a.blockedOn===null&&Gi.shift()}var js=L.ReactCurrentBatchConfig,ja=!0;function $g(n,i,a,c){var p=Vt,v=js.transition;js.transition=null;try{Vt=1,Yc(n,i,a,c)}finally{Vt=p,js.transition=v}}function Kg(n,i,a,c){var p=Vt,v=js.transition;js.transition=null;try{Vt=4,Yc(n,i,a,c)}finally{Vt=p,js.transition=v}}function Yc(n,i,a,c){if(ja){var p=$c(n,i,a,c);if(p===null)hu(n,i,c,qa,a),Ur(n,c);else if(Ko(p,n,i,a,c))c.stopPropagation();else if(Ur(n,c),i&4&&-1<Bn.indexOf(n)){for(;p!==null;){var v=ua(p);if(v!==null&&qo(v),v=$c(n,i,a,c),v===null&&hu(n,i,c,qa,a),v===p)break;p=v}p!==null&&c.stopPropagation()}else hu(n,i,c,null,a)}}var qa=null;function $c(n,i,a,c){if(qa=null,n=We(c),n=ms(n),n!==null)if(i=Cn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ci(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return qa=n,null}function _d(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(I()){case V:return 1;case F:return 4;case ee:case ve:return 16;case De:return 536870912;default:return 16}default:return 16}}var Or=null,Kc=null,Ya=null;function yd(){if(Ya)return Ya;var n,i=Kc,a=i.length,c,p="value"in Or?Or.value:Or.textContent,v=p.length;for(n=0;n<a&&i[n]===p[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===p[v-c];c++);return Ya=p.slice(n,1<c?1-c:void 0)}function $a(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ka(){return!0}function xd(){return!1}function Si(n){function i(a,c,p,v,T){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(v):v[k]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Ka:xd,this.isPropagationStopped=xd,this}return j(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ka)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ka)},persist:function(){},isPersistent:Ka}),i}var qs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zc=Si(qs),Jo=j({},qs,{view:0,detail:0}),Zg=Si(Jo),Qc,Jc,ea,Za=j({},Jo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ea&&(ea&&n.type==="mousemove"?(Qc=n.screenX-ea.screenX,Jc=n.screenY-ea.screenY):Jc=Qc=0,ea=n),Qc)},movementY:function(n){return"movementY"in n?n.movementY:Jc}}),Sd=Si(Za),Qg=j({},Za,{dataTransfer:0}),Jg=Si(Qg),ev=j({},Jo,{relatedTarget:0}),eu=Si(ev),tv=j({},qs,{animationName:0,elapsedTime:0,pseudoElement:0}),nv=Si(tv),iv=j({},qs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),rv=Si(iv),sv=j({},qs,{data:0}),Md=Si(sv),ov={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},av={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},lv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function cv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=lv[n])?!!i[n]:!1}function tu(){return cv}var uv=j({},Jo,{key:function(n){if(n.key){var i=ov[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=$a(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?av[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tu,charCode:function(n){return n.type==="keypress"?$a(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?$a(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),fv=Si(uv),hv=j({},Za,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ed=Si(hv),dv=j({},Jo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tu}),pv=Si(dv),mv=j({},qs,{propertyName:0,elapsedTime:0,pseudoElement:0}),gv=Si(mv),vv=j({},Za,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),_v=Si(vv),yv=[9,13,27,32],nu=f&&"CompositionEvent"in window,ta=null;f&&"documentMode"in document&&(ta=document.documentMode);var xv=f&&"TextEvent"in window&&!ta,wd=f&&(!nu||ta&&8<ta&&11>=ta),Td=" ",Ad=!1;function bd(n,i){switch(n){case"keyup":return yv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rd(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ys=!1;function Sv(n,i){switch(n){case"compositionend":return Rd(i);case"keypress":return i.which!==32?null:(Ad=!0,Td);case"textInput":return n=i.data,n===Td&&Ad?null:n;default:return null}}function Mv(n,i){if(Ys)return n==="compositionend"||!nu&&bd(n,i)?(n=yd(),Ya=Kc=Or=null,Ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return wd&&i.locale!=="ko"?null:i.data;default:return null}}var Ev={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Ev[n.type]:i==="textarea"}function Pd(n,i,a,c){wt(c),i=nl(i,"onChange"),0<i.length&&(a=new Zc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var na=null,ia=null;function wv(n){Yd(n,0)}function Qa(n){var i=Js(n);if(Ct(i))return n}function Tv(n,i){if(n==="change")return i}var Ld=!1;if(f){var iu;if(f){var ru="oninput"in document;if(!ru){var Dd=document.createElement("div");Dd.setAttribute("oninput","return;"),ru=typeof Dd.oninput=="function"}iu=ru}else iu=!1;Ld=iu&&(!document.documentMode||9<document.documentMode)}function Nd(){na&&(na.detachEvent("onpropertychange",Id),ia=na=null)}function Id(n){if(n.propertyName==="value"&&Qa(ia)){var i=[];Pd(i,ia,n,We(n)),bt(wv,i)}}function Av(n,i,a){n==="focusin"?(Nd(),na=i,ia=a,na.attachEvent("onpropertychange",Id)):n==="focusout"&&Nd()}function bv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Qa(ia)}function Rv(n,i){if(n==="click")return Qa(i)}function Cv(n,i){if(n==="input"||n==="change")return Qa(i)}function Pv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Wi=typeof Object.is=="function"?Object.is:Pv;function ra(n,i){if(Wi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!h.call(i,p)||!Wi(n[p],i[p]))return!1}return!0}function kd(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ud(n,i){var a=kd(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=kd(a)}}function Fd(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Fd(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Od(){for(var n=window,i=X();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=X(n.document)}return i}function su(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Lv(n){var i=Od(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Fd(a.ownerDocument.documentElement,a)){if(c!==null&&su(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,v=Math.min(c.start,p);c=c.end===void 0?v:Math.min(c.end,p),!n.extend&&v>c&&(p=c,c=v,v=p),p=Ud(a,v);var T=Ud(a,c);p&&T&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Dv=f&&"documentMode"in document&&11>=document.documentMode,$s=null,ou=null,sa=null,au=!1;function zd(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;au||$s==null||$s!==X(c)||(c=$s,"selectionStart"in c&&su(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),sa&&ra(sa,c)||(sa=c,c=nl(ou,"onSelect"),0<c.length&&(i=new Zc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=$s)))}function Ja(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Ks={animationend:Ja("Animation","AnimationEnd"),animationiteration:Ja("Animation","AnimationIteration"),animationstart:Ja("Animation","AnimationStart"),transitionend:Ja("Transition","TransitionEnd")},lu={},Bd={};f&&(Bd=document.createElement("div").style,"AnimationEvent"in window||(delete Ks.animationend.animation,delete Ks.animationiteration.animation,delete Ks.animationstart.animation),"TransitionEvent"in window||delete Ks.transitionend.transition);function el(n){if(lu[n])return lu[n];if(!Ks[n])return n;var i=Ks[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Bd)return lu[n]=i[a];return n}var Hd=el("animationend"),Vd=el("animationiteration"),Gd=el("animationstart"),Wd=el("transitionend"),Xd=new Map,jd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zr(n,i){Xd.set(n,i),l(i,[n])}for(var cu=0;cu<jd.length;cu++){var uu=jd[cu],Nv=uu.toLowerCase(),Iv=uu[0].toUpperCase()+uu.slice(1);zr(Nv,"on"+Iv)}zr(Hd,"onAnimationEnd"),zr(Vd,"onAnimationIteration"),zr(Gd,"onAnimationStart"),zr("dblclick","onDoubleClick"),zr("focusin","onFocus"),zr("focusout","onBlur"),zr(Wd,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kv=new Set("cancel close invalid load scroll toggle".split(" ").concat(oa));function qd(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,nr(c,i,void 0,n),n.currentTarget=null}function Yd(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],p=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var T=c.length-1;0<=T;T--){var k=c[T],W=k.instance,he=k.currentTarget;if(k=k.listener,W!==v&&p.isPropagationStopped())break e;qd(p,k,he),v=W}else for(T=0;T<c.length;T++){if(k=c[T],W=k.instance,he=k.currentTarget,k=k.listener,W!==v&&p.isPropagationStopped())break e;qd(p,k,he),v=W}}}if(Qn)throw n=vn,Qn=!1,vn=null,n}function sn(n,i){var a=i[_u];a===void 0&&(a=i[_u]=new Set);var c=n+"__bubble";a.has(c)||($d(i,n,2,!1),a.add(c))}function fu(n,i,a){var c=0;i&&(c|=4),$d(a,n,c,i)}var tl="_reactListening"+Math.random().toString(36).slice(2);function aa(n){if(!n[tl]){n[tl]=!0,r.forEach(function(a){a!=="selectionchange"&&(kv.has(a)||fu(a,!1,n),fu(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[tl]||(i[tl]=!0,fu("selectionchange",!1,i))}}function $d(n,i,a,c){switch(_d(i)){case 1:var p=$g;break;case 4:p=Kg;break;default:p=Yc}a=p.bind(null,i,a,n),p=void 0,!wn||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function hu(n,i,a,c,p){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var k=c.stateNode.containerInfo;if(k===p||k.nodeType===8&&k.parentNode===p)break;if(T===4)for(T=c.return;T!==null;){var W=T.tag;if((W===3||W===4)&&(W=T.stateNode.containerInfo,W===p||W.nodeType===8&&W.parentNode===p))return;T=T.return}for(;k!==null;){if(T=ms(k),T===null)return;if(W=T.tag,W===5||W===6){c=v=T;continue e}k=k.parentNode}}c=c.return}bt(function(){var he=v,Pe=We(a),ke=[];e:{var Ce=Xd.get(n);if(Ce!==void 0){var Ze=Zc,nt=n;switch(n){case"keypress":if($a(a)===0)break e;case"keydown":case"keyup":Ze=fv;break;case"focusin":nt="focus",Ze=eu;break;case"focusout":nt="blur",Ze=eu;break;case"beforeblur":case"afterblur":Ze=eu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ze=Sd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ze=Jg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ze=pv;break;case Hd:case Vd:case Gd:Ze=nv;break;case Wd:Ze=gv;break;case"scroll":Ze=Zg;break;case"wheel":Ze=_v;break;case"copy":case"cut":case"paste":Ze=rv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ze=Ed}var rt=(i&4)!==0,En=!rt&&n==="scroll",te=rt?Ce!==null?Ce+"Capture":null:Ce;rt=[];for(var Y=he,oe;Y!==null;){oe=Y;var Fe=oe.stateNode;if(oe.tag===5&&Fe!==null&&(oe=Fe,te!==null&&(Fe=Gn(Y,te),Fe!=null&&rt.push(la(Y,Fe,oe)))),En)break;Y=Y.return}0<rt.length&&(Ce=new Ze(Ce,nt,null,a,Pe),ke.push({event:Ce,listeners:rt}))}}if((i&7)===0){e:{if(Ce=n==="mouseover"||n==="pointerover",Ze=n==="mouseout"||n==="pointerout",Ce&&a!==q&&(nt=a.relatedTarget||a.fromElement)&&(ms(nt)||nt[mr]))break e;if((Ze||Ce)&&(Ce=Pe.window===Pe?Pe:(Ce=Pe.ownerDocument)?Ce.defaultView||Ce.parentWindow:window,Ze?(nt=a.relatedTarget||a.toElement,Ze=he,nt=nt?ms(nt):null,nt!==null&&(En=Cn(nt),nt!==En||nt.tag!==5&&nt.tag!==6)&&(nt=null)):(Ze=null,nt=he),Ze!==nt)){if(rt=Sd,Fe="onMouseLeave",te="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(rt=Ed,Fe="onPointerLeave",te="onPointerEnter",Y="pointer"),En=Ze==null?Ce:Js(Ze),oe=nt==null?Ce:Js(nt),Ce=new rt(Fe,Y+"leave",Ze,a,Pe),Ce.target=En,Ce.relatedTarget=oe,Fe=null,ms(Pe)===he&&(rt=new rt(te,Y+"enter",nt,a,Pe),rt.target=oe,rt.relatedTarget=En,Fe=rt),En=Fe,Ze&&nt)t:{for(rt=Ze,te=nt,Y=0,oe=rt;oe;oe=Zs(oe))Y++;for(oe=0,Fe=te;Fe;Fe=Zs(Fe))oe++;for(;0<Y-oe;)rt=Zs(rt),Y--;for(;0<oe-Y;)te=Zs(te),oe--;for(;Y--;){if(rt===te||te!==null&&rt===te.alternate)break t;rt=Zs(rt),te=Zs(te)}rt=null}else rt=null;Ze!==null&&Kd(ke,Ce,Ze,rt,!1),nt!==null&&En!==null&&Kd(ke,En,nt,rt,!0)}}e:{if(Ce=he?Js(he):window,Ze=Ce.nodeName&&Ce.nodeName.toLowerCase(),Ze==="select"||Ze==="input"&&Ce.type==="file")var lt=Tv;else if(Cd(Ce))if(Ld)lt=Cv;else{lt=bv;var mt=Av}else(Ze=Ce.nodeName)&&Ze.toLowerCase()==="input"&&(Ce.type==="checkbox"||Ce.type==="radio")&&(lt=Rv);if(lt&&(lt=lt(n,he))){Pd(ke,lt,a,Pe);break e}mt&&mt(n,Ce,he),n==="focusout"&&(mt=Ce._wrapperState)&&mt.controlled&&Ce.type==="number"&&tt(Ce,"number",Ce.value)}switch(mt=he?Js(he):window,n){case"focusin":(Cd(mt)||mt.contentEditable==="true")&&($s=mt,ou=he,sa=null);break;case"focusout":sa=ou=$s=null;break;case"mousedown":au=!0;break;case"contextmenu":case"mouseup":case"dragend":au=!1,zd(ke,a,Pe);break;case"selectionchange":if(Dv)break;case"keydown":case"keyup":zd(ke,a,Pe)}var gt;if(nu)e:{switch(n){case"compositionstart":var St="onCompositionStart";break e;case"compositionend":St="onCompositionEnd";break e;case"compositionupdate":St="onCompositionUpdate";break e}St=void 0}else Ys?bd(n,a)&&(St="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(St="onCompositionStart");St&&(wd&&a.locale!=="ko"&&(Ys||St!=="onCompositionStart"?St==="onCompositionEnd"&&Ys&&(gt=yd()):(Or=Pe,Kc="value"in Or?Or.value:Or.textContent,Ys=!0)),mt=nl(he,St),0<mt.length&&(St=new Md(St,n,null,a,Pe),ke.push({event:St,listeners:mt}),gt?St.data=gt:(gt=Rd(a),gt!==null&&(St.data=gt)))),(gt=xv?Sv(n,a):Mv(n,a))&&(he=nl(he,"onBeforeInput"),0<he.length&&(Pe=new Md("onBeforeInput","beforeinput",null,a,Pe),ke.push({event:Pe,listeners:he}),Pe.data=gt))}Yd(ke,i)})}function la(n,i,a){return{instance:n,listener:i,currentTarget:a}}function nl(n,i){for(var a=i+"Capture",c=[];n!==null;){var p=n,v=p.stateNode;p.tag===5&&v!==null&&(p=v,v=Gn(n,a),v!=null&&c.unshift(la(n,v,p)),v=Gn(n,i),v!=null&&c.push(la(n,v,p))),n=n.return}return c}function Zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Kd(n,i,a,c,p){for(var v=i._reactName,T=[];a!==null&&a!==c;){var k=a,W=k.alternate,he=k.stateNode;if(W!==null&&W===c)break;k.tag===5&&he!==null&&(k=he,p?(W=Gn(a,v),W!=null&&T.unshift(la(a,W,k))):p||(W=Gn(a,v),W!=null&&T.push(la(a,W,k)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var Uv=/\r\n?/g,Fv=/\u0000|\uFFFD/g;function Zd(n){return(typeof n=="string"?n:""+n).replace(Uv,`
`).replace(Fv,"")}function il(n,i,a){if(i=Zd(i),Zd(n)!==i&&a)throw Error(t(425))}function rl(){}var du=null,pu=null;function mu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var gu=typeof setTimeout=="function"?setTimeout:void 0,Ov=typeof clearTimeout=="function"?clearTimeout:void 0,Qd=typeof Promise=="function"?Promise:void 0,zv=typeof queueMicrotask=="function"?queueMicrotask:typeof Qd<"u"?function(n){return Qd.resolve(null).then(n).catch(Bv)}:gu;function Bv(n){setTimeout(function(){throw n})}function vu(n,i){var a=i,c=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){n.removeChild(p),Qo(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);Qo(i)}function Br(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Jd(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Qs=Math.random().toString(36).slice(2),sr="__reactFiber$"+Qs,ca="__reactProps$"+Qs,mr="__reactContainer$"+Qs,_u="__reactEvents$"+Qs,Hv="__reactListeners$"+Qs,Vv="__reactHandles$"+Qs;function ms(n){var i=n[sr];if(i)return i;for(var a=n.parentNode;a;){if(i=a[mr]||a[sr]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Jd(n);n!==null;){if(a=n[sr])return a;n=Jd(n)}return i}n=a,a=n.parentNode}return null}function ua(n){return n=n[sr]||n[mr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Js(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function sl(n){return n[ca]||null}var yu=[],eo=-1;function Hr(n){return{current:n}}function on(n){0>eo||(n.current=yu[eo],yu[eo]=null,eo--)}function rn(n,i){eo++,yu[eo]=n.current,n.current=i}var Vr={},Wn=Hr(Vr),fi=Hr(!1),gs=Vr;function to(n,i){var a=n.type.contextTypes;if(!a)return Vr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},v;for(v in a)p[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function hi(n){return n=n.childContextTypes,n!=null}function ol(){on(fi),on(Wn)}function ep(n,i,a){if(Wn.current!==Vr)throw Error(t(168));rn(Wn,i),rn(fi,a)}function tp(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,Le(n)||"Unknown",p));return j({},a,c)}function al(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Vr,gs=Wn.current,rn(Wn,n),rn(fi,fi.current),!0}function np(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=tp(n,i,gs),c.__reactInternalMemoizedMergedChildContext=n,on(fi),on(Wn),rn(Wn,n)):on(fi),rn(fi,a)}var gr=null,ll=!1,xu=!1;function ip(n){gr===null?gr=[n]:gr.push(n)}function Gv(n){ll=!0,ip(n)}function Gr(){if(!xu&&gr!==null){xu=!0;var n=0,i=Vt;try{var a=gr;for(Vt=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}gr=null,ll=!1}catch(p){throw gr!==null&&(gr=gr.slice(n+1)),ae(V,Gr),p}finally{Vt=i,xu=!1}}return null}var no=[],io=0,cl=null,ul=0,Pi=[],Li=0,vs=null,vr=1,_r="";function _s(n,i){no[io++]=ul,no[io++]=cl,cl=n,ul=i}function rp(n,i,a){Pi[Li++]=vr,Pi[Li++]=_r,Pi[Li++]=vs,vs=n;var c=vr;n=_r;var p=32-Ne(c)-1;c&=~(1<<p),a+=1;var v=32-Ne(i)+p;if(30<v){var T=p-p%5;v=(c&(1<<T)-1).toString(32),c>>=T,p-=T,vr=1<<32-Ne(i)+p|a<<p|c,_r=v+n}else vr=1<<v|a<<p|c,_r=n}function Su(n){n.return!==null&&(_s(n,1),rp(n,1,0))}function Mu(n){for(;n===cl;)cl=no[--io],no[io]=null,ul=no[--io],no[io]=null;for(;n===vs;)vs=Pi[--Li],Pi[Li]=null,_r=Pi[--Li],Pi[Li]=null,vr=Pi[--Li],Pi[Li]=null}var Mi=null,Ei=null,dn=!1,Xi=null;function sp(n,i){var a=ki(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function op(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Mi=n,Ei=Br(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Mi=n,Ei=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=vs!==null?{id:vr,overflow:_r}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ki(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Mi=n,Ei=null,!0):!1;default:return!1}}function Eu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function wu(n){if(dn){var i=Ei;if(i){var a=i;if(!op(n,i)){if(Eu(n))throw Error(t(418));i=Br(a.nextSibling);var c=Mi;i&&op(n,i)?sp(c,a):(n.flags=n.flags&-4097|2,dn=!1,Mi=n)}}else{if(Eu(n))throw Error(t(418));n.flags=n.flags&-4097|2,dn=!1,Mi=n}}}function ap(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Mi=n}function fl(n){if(n!==Mi)return!1;if(!dn)return ap(n),dn=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!mu(n.type,n.memoizedProps)),i&&(i=Ei)){if(Eu(n))throw lp(),Error(t(418));for(;i;)sp(n,i),i=Br(i.nextSibling)}if(ap(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Ei=Br(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Ei=null}}else Ei=Mi?Br(n.stateNode.nextSibling):null;return!0}function lp(){for(var n=Ei;n;)n=Br(n.nextSibling)}function ro(){Ei=Mi=null,dn=!1}function Tu(n){Xi===null?Xi=[n]:Xi.push(n)}var Wv=L.ReactCurrentBatchConfig;function fa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var p=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(T){var k=p.refs;T===null?delete k[v]:k[v]=T},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function hl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function cp(n){var i=n._init;return i(n._payload)}function up(n){function i(te,Y){if(n){var oe=te.deletions;oe===null?(te.deletions=[Y],te.flags|=16):oe.push(Y)}}function a(te,Y){if(!n)return null;for(;Y!==null;)i(te,Y),Y=Y.sibling;return null}function c(te,Y){for(te=new Map;Y!==null;)Y.key!==null?te.set(Y.key,Y):te.set(Y.index,Y),Y=Y.sibling;return te}function p(te,Y){return te=Zr(te,Y),te.index=0,te.sibling=null,te}function v(te,Y,oe){return te.index=oe,n?(oe=te.alternate,oe!==null?(oe=oe.index,oe<Y?(te.flags|=2,Y):oe):(te.flags|=2,Y)):(te.flags|=1048576,Y)}function T(te){return n&&te.alternate===null&&(te.flags|=2),te}function k(te,Y,oe,Fe){return Y===null||Y.tag!==6?(Y=vf(oe,te.mode,Fe),Y.return=te,Y):(Y=p(Y,oe),Y.return=te,Y)}function W(te,Y,oe,Fe){var lt=oe.type;return lt===U?Pe(te,Y,oe.props.children,Fe,oe.key):Y!==null&&(Y.elementType===lt||typeof lt=="object"&&lt!==null&&lt.$$typeof===re&&cp(lt)===Y.type)?(Fe=p(Y,oe.props),Fe.ref=fa(te,Y,oe),Fe.return=te,Fe):(Fe=Ul(oe.type,oe.key,oe.props,null,te.mode,Fe),Fe.ref=fa(te,Y,oe),Fe.return=te,Fe)}function he(te,Y,oe,Fe){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==oe.containerInfo||Y.stateNode.implementation!==oe.implementation?(Y=_f(oe,te.mode,Fe),Y.return=te,Y):(Y=p(Y,oe.children||[]),Y.return=te,Y)}function Pe(te,Y,oe,Fe,lt){return Y===null||Y.tag!==7?(Y=As(oe,te.mode,Fe,lt),Y.return=te,Y):(Y=p(Y,oe),Y.return=te,Y)}function ke(te,Y,oe){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=vf(""+Y,te.mode,oe),Y.return=te,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case H:return oe=Ul(Y.type,Y.key,Y.props,null,te.mode,oe),oe.ref=fa(te,null,Y),oe.return=te,oe;case z:return Y=_f(Y,te.mode,oe),Y.return=te,Y;case re:var Fe=Y._init;return ke(te,Fe(Y._payload),oe)}if(N(Y)||_e(Y))return Y=As(Y,te.mode,oe,null),Y.return=te,Y;hl(te,Y)}return null}function Ce(te,Y,oe,Fe){var lt=Y!==null?Y.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return lt!==null?null:k(te,Y,""+oe,Fe);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case H:return oe.key===lt?W(te,Y,oe,Fe):null;case z:return oe.key===lt?he(te,Y,oe,Fe):null;case re:return lt=oe._init,Ce(te,Y,lt(oe._payload),Fe)}if(N(oe)||_e(oe))return lt!==null?null:Pe(te,Y,oe,Fe,null);hl(te,oe)}return null}function Ze(te,Y,oe,Fe,lt){if(typeof Fe=="string"&&Fe!==""||typeof Fe=="number")return te=te.get(oe)||null,k(Y,te,""+Fe,lt);if(typeof Fe=="object"&&Fe!==null){switch(Fe.$$typeof){case H:return te=te.get(Fe.key===null?oe:Fe.key)||null,W(Y,te,Fe,lt);case z:return te=te.get(Fe.key===null?oe:Fe.key)||null,he(Y,te,Fe,lt);case re:var mt=Fe._init;return Ze(te,Y,oe,mt(Fe._payload),lt)}if(N(Fe)||_e(Fe))return te=te.get(oe)||null,Pe(Y,te,Fe,lt,null);hl(Y,Fe)}return null}function nt(te,Y,oe,Fe){for(var lt=null,mt=null,gt=Y,St=Y=0,On=null;gt!==null&&St<oe.length;St++){gt.index>St?(On=gt,gt=null):On=gt.sibling;var jt=Ce(te,gt,oe[St],Fe);if(jt===null){gt===null&&(gt=On);break}n&&gt&&jt.alternate===null&&i(te,gt),Y=v(jt,Y,St),mt===null?lt=jt:mt.sibling=jt,mt=jt,gt=On}if(St===oe.length)return a(te,gt),dn&&_s(te,St),lt;if(gt===null){for(;St<oe.length;St++)gt=ke(te,oe[St],Fe),gt!==null&&(Y=v(gt,Y,St),mt===null?lt=gt:mt.sibling=gt,mt=gt);return dn&&_s(te,St),lt}for(gt=c(te,gt);St<oe.length;St++)On=Ze(gt,te,St,oe[St],Fe),On!==null&&(n&&On.alternate!==null&&gt.delete(On.key===null?St:On.key),Y=v(On,Y,St),mt===null?lt=On:mt.sibling=On,mt=On);return n&&gt.forEach(function(Qr){return i(te,Qr)}),dn&&_s(te,St),lt}function rt(te,Y,oe,Fe){var lt=_e(oe);if(typeof lt!="function")throw Error(t(150));if(oe=lt.call(oe),oe==null)throw Error(t(151));for(var mt=lt=null,gt=Y,St=Y=0,On=null,jt=oe.next();gt!==null&&!jt.done;St++,jt=oe.next()){gt.index>St?(On=gt,gt=null):On=gt.sibling;var Qr=Ce(te,gt,jt.value,Fe);if(Qr===null){gt===null&&(gt=On);break}n&&gt&&Qr.alternate===null&&i(te,gt),Y=v(Qr,Y,St),mt===null?lt=Qr:mt.sibling=Qr,mt=Qr,gt=On}if(jt.done)return a(te,gt),dn&&_s(te,St),lt;if(gt===null){for(;!jt.done;St++,jt=oe.next())jt=ke(te,jt.value,Fe),jt!==null&&(Y=v(jt,Y,St),mt===null?lt=jt:mt.sibling=jt,mt=jt);return dn&&_s(te,St),lt}for(gt=c(te,gt);!jt.done;St++,jt=oe.next())jt=Ze(gt,te,St,jt.value,Fe),jt!==null&&(n&&jt.alternate!==null&&gt.delete(jt.key===null?St:jt.key),Y=v(jt,Y,St),mt===null?lt=jt:mt.sibling=jt,mt=jt);return n&&gt.forEach(function(E_){return i(te,E_)}),dn&&_s(te,St),lt}function En(te,Y,oe,Fe){if(typeof oe=="object"&&oe!==null&&oe.type===U&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case H:e:{for(var lt=oe.key,mt=Y;mt!==null;){if(mt.key===lt){if(lt=oe.type,lt===U){if(mt.tag===7){a(te,mt.sibling),Y=p(mt,oe.props.children),Y.return=te,te=Y;break e}}else if(mt.elementType===lt||typeof lt=="object"&&lt!==null&&lt.$$typeof===re&&cp(lt)===mt.type){a(te,mt.sibling),Y=p(mt,oe.props),Y.ref=fa(te,mt,oe),Y.return=te,te=Y;break e}a(te,mt);break}else i(te,mt);mt=mt.sibling}oe.type===U?(Y=As(oe.props.children,te.mode,Fe,oe.key),Y.return=te,te=Y):(Fe=Ul(oe.type,oe.key,oe.props,null,te.mode,Fe),Fe.ref=fa(te,Y,oe),Fe.return=te,te=Fe)}return T(te);case z:e:{for(mt=oe.key;Y!==null;){if(Y.key===mt)if(Y.tag===4&&Y.stateNode.containerInfo===oe.containerInfo&&Y.stateNode.implementation===oe.implementation){a(te,Y.sibling),Y=p(Y,oe.children||[]),Y.return=te,te=Y;break e}else{a(te,Y);break}else i(te,Y);Y=Y.sibling}Y=_f(oe,te.mode,Fe),Y.return=te,te=Y}return T(te);case re:return mt=oe._init,En(te,Y,mt(oe._payload),Fe)}if(N(oe))return nt(te,Y,oe,Fe);if(_e(oe))return rt(te,Y,oe,Fe);hl(te,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,Y!==null&&Y.tag===6?(a(te,Y.sibling),Y=p(Y,oe),Y.return=te,te=Y):(a(te,Y),Y=vf(oe,te.mode,Fe),Y.return=te,te=Y),T(te)):a(te,Y)}return En}var so=up(!0),fp=up(!1),dl=Hr(null),pl=null,oo=null,Au=null;function bu(){Au=oo=pl=null}function Ru(n){var i=dl.current;on(dl),n._currentValue=i}function Cu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function ao(n,i){pl=n,Au=oo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(di=!0),n.firstContext=null)}function Di(n){var i=n._currentValue;if(Au!==n)if(n={context:n,memoizedValue:i,next:null},oo===null){if(pl===null)throw Error(t(308));oo=n,pl.dependencies={lanes:0,firstContext:n}}else oo=oo.next=n;return i}var ys=null;function Pu(n){ys===null?ys=[n]:ys.push(n)}function hp(n,i,a,c){var p=i.interleaved;return p===null?(a.next=a,Pu(i)):(a.next=p.next,p.next=a),i.interleaved=a,yr(n,c)}function yr(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Wr=!1;function Lu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function dp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function xr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Xr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Wt&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,yr(n,a)}return p=c.interleaved,p===null?(i.next=i,Pu(c)):(i.next=p.next,p.next=i),c.interleaved=i,yr(n,a)}function ml(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,pr(n,a)}}function pp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,v=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};v===null?p=v=T:v=v.next=T,a=a.next}while(a!==null);v===null?p=v=i:v=v.next=i}else p=v=i;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function gl(n,i,a,c){var p=n.updateQueue;Wr=!1;var v=p.firstBaseUpdate,T=p.lastBaseUpdate,k=p.shared.pending;if(k!==null){p.shared.pending=null;var W=k,he=W.next;W.next=null,T===null?v=he:T.next=he,T=W;var Pe=n.alternate;Pe!==null&&(Pe=Pe.updateQueue,k=Pe.lastBaseUpdate,k!==T&&(k===null?Pe.firstBaseUpdate=he:k.next=he,Pe.lastBaseUpdate=W))}if(v!==null){var ke=p.baseState;T=0,Pe=he=W=null,k=v;do{var Ce=k.lane,Ze=k.eventTime;if((c&Ce)===Ce){Pe!==null&&(Pe=Pe.next={eventTime:Ze,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var nt=n,rt=k;switch(Ce=i,Ze=a,rt.tag){case 1:if(nt=rt.payload,typeof nt=="function"){ke=nt.call(Ze,ke,Ce);break e}ke=nt;break e;case 3:nt.flags=nt.flags&-65537|128;case 0:if(nt=rt.payload,Ce=typeof nt=="function"?nt.call(Ze,ke,Ce):nt,Ce==null)break e;ke=j({},ke,Ce);break e;case 2:Wr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Ce=p.effects,Ce===null?p.effects=[k]:Ce.push(k))}else Ze={eventTime:Ze,lane:Ce,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Pe===null?(he=Pe=Ze,W=ke):Pe=Pe.next=Ze,T|=Ce;if(k=k.next,k===null){if(k=p.shared.pending,k===null)break;Ce=k,k=Ce.next,Ce.next=null,p.lastBaseUpdate=Ce,p.shared.pending=null}}while(!0);if(Pe===null&&(W=ke),p.baseState=W,p.firstBaseUpdate=he,p.lastBaseUpdate=Pe,i=p.shared.interleaved,i!==null){p=i;do T|=p.lane,p=p.next;while(p!==i)}else v===null&&(p.shared.lanes=0);Ms|=T,n.lanes=T,n.memoizedState=ke}}function mp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var ha={},or=Hr(ha),da=Hr(ha),pa=Hr(ha);function xs(n){if(n===ha)throw Error(t(174));return n}function Du(n,i){switch(rn(pa,i),rn(da,n),rn(or,ha),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Oe(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Oe(i,n)}on(or),rn(or,i)}function lo(){on(or),on(da),on(pa)}function gp(n){xs(pa.current);var i=xs(or.current),a=Oe(i,n.type);i!==a&&(rn(da,n),rn(or,a))}function Nu(n){da.current===n&&(on(or),on(da))}var mn=Hr(0);function vl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Iu=[];function ku(){for(var n=0;n<Iu.length;n++)Iu[n]._workInProgressVersionPrimary=null;Iu.length=0}var _l=L.ReactCurrentDispatcher,Uu=L.ReactCurrentBatchConfig,Ss=0,gn=null,Pn=null,Un=null,yl=!1,ma=!1,ga=0,Xv=0;function Xn(){throw Error(t(321))}function Fu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!Wi(n[a],i[a]))return!1;return!0}function Ou(n,i,a,c,p,v){if(Ss=v,gn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,_l.current=n===null||n.memoizedState===null?$v:Kv,n=a(c,p),ma){v=0;do{if(ma=!1,ga=0,25<=v)throw Error(t(301));v+=1,Un=Pn=null,i.updateQueue=null,_l.current=Zv,n=a(c,p)}while(ma)}if(_l.current=Ml,i=Pn!==null&&Pn.next!==null,Ss=0,Un=Pn=gn=null,yl=!1,i)throw Error(t(300));return n}function zu(){var n=ga!==0;return ga=0,n}function ar(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Un===null?gn.memoizedState=Un=n:Un=Un.next=n,Un}function Ni(){if(Pn===null){var n=gn.alternate;n=n!==null?n.memoizedState:null}else n=Pn.next;var i=Un===null?gn.memoizedState:Un.next;if(i!==null)Un=i,Pn=n;else{if(n===null)throw Error(t(310));Pn=n,n={memoizedState:Pn.memoizedState,baseState:Pn.baseState,baseQueue:Pn.baseQueue,queue:Pn.queue,next:null},Un===null?gn.memoizedState=Un=n:Un=Un.next=n}return Un}function va(n,i){return typeof i=="function"?i(n):i}function Bu(n){var i=Ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=Pn,p=c.baseQueue,v=a.pending;if(v!==null){if(p!==null){var T=p.next;p.next=v.next,v.next=T}c.baseQueue=p=v,a.pending=null}if(p!==null){v=p.next,c=c.baseState;var k=T=null,W=null,he=v;do{var Pe=he.lane;if((Ss&Pe)===Pe)W!==null&&(W=W.next={lane:0,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null}),c=he.hasEagerState?he.eagerState:n(c,he.action);else{var ke={lane:Pe,action:he.action,hasEagerState:he.hasEagerState,eagerState:he.eagerState,next:null};W===null?(k=W=ke,T=c):W=W.next=ke,gn.lanes|=Pe,Ms|=Pe}he=he.next}while(he!==null&&he!==v);W===null?T=c:W.next=k,Wi(c,i.memoizedState)||(di=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=W,a.lastRenderedState=c}if(n=a.interleaved,n!==null){p=n;do v=p.lane,gn.lanes|=v,Ms|=v,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Hu(n){var i=Ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,p=a.pending,v=i.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do v=n(v,T.action),T=T.next;while(T!==p);Wi(v,i.memoizedState)||(di=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),a.lastRenderedState=v}return[v,c]}function vp(){}function _p(n,i){var a=gn,c=Ni(),p=i(),v=!Wi(c.memoizedState,p);if(v&&(c.memoizedState=p,di=!0),c=c.queue,Vu(Sp.bind(null,a,c,n),[n]),c.getSnapshot!==i||v||Un!==null&&Un.memoizedState.tag&1){if(a.flags|=2048,_a(9,xp.bind(null,a,c,p,i),void 0,null),Fn===null)throw Error(t(349));(Ss&30)!==0||yp(a,i,p)}return p}function yp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=gn.updateQueue,i===null?(i={lastEffect:null,stores:null},gn.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function xp(n,i,a,c){i.value=a,i.getSnapshot=c,Mp(i)&&Ep(n)}function Sp(n,i,a){return a(function(){Mp(i)&&Ep(n)})}function Mp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!Wi(n,a)}catch{return!0}}function Ep(n){var i=yr(n,1);i!==null&&$i(i,n,1,-1)}function wp(n){var i=ar();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:va,lastRenderedState:n},i.queue=n,n=n.dispatch=Yv.bind(null,gn,n),[i.memoizedState,n]}function _a(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=gn.updateQueue,i===null?(i={lastEffect:null,stores:null},gn.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Tp(){return Ni().memoizedState}function xl(n,i,a,c){var p=ar();gn.flags|=n,p.memoizedState=_a(1|i,a,void 0,c===void 0?null:c)}function Sl(n,i,a,c){var p=Ni();c=c===void 0?null:c;var v=void 0;if(Pn!==null){var T=Pn.memoizedState;if(v=T.destroy,c!==null&&Fu(c,T.deps)){p.memoizedState=_a(i,a,v,c);return}}gn.flags|=n,p.memoizedState=_a(1|i,a,v,c)}function Ap(n,i){return xl(8390656,8,n,i)}function Vu(n,i){return Sl(2048,8,n,i)}function bp(n,i){return Sl(4,2,n,i)}function Rp(n,i){return Sl(4,4,n,i)}function Cp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Pp(n,i,a){return a=a!=null?a.concat([n]):null,Sl(4,4,Cp.bind(null,i,n),a)}function Gu(){}function Lp(n,i){var a=Ni();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Fu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Dp(n,i){var a=Ni();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Fu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Np(n,i,a){return(Ss&21)===0?(n.baseState&&(n.baseState=!1,di=!0),n.memoizedState=a):(Wi(a,i)||(a=Ht(),gn.lanes|=a,Ms|=a,n.baseState=!0),i)}function jv(n,i){var a=Vt;Vt=a!==0&&4>a?a:4,n(!0);var c=Uu.transition;Uu.transition={};try{n(!1),i()}finally{Vt=a,Uu.transition=c}}function Ip(){return Ni().memoizedState}function qv(n,i,a){var c=$r(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},kp(n))Up(i,a);else if(a=hp(n,i,a,c),a!==null){var p=ni();$i(a,n,c,p),Fp(a,i,c)}}function Yv(n,i,a){var c=$r(n),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(kp(n))Up(i,p);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var T=i.lastRenderedState,k=v(T,a);if(p.hasEagerState=!0,p.eagerState=k,Wi(k,T)){var W=i.interleaved;W===null?(p.next=p,Pu(i)):(p.next=W.next,W.next=p),i.interleaved=p;return}}catch{}finally{}a=hp(n,i,p,c),a!==null&&(p=ni(),$i(a,n,c,p),Fp(a,i,c))}}function kp(n){var i=n.alternate;return n===gn||i!==null&&i===gn}function Up(n,i){ma=yl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Fp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,pr(n,a)}}var Ml={readContext:Di,useCallback:Xn,useContext:Xn,useEffect:Xn,useImperativeHandle:Xn,useInsertionEffect:Xn,useLayoutEffect:Xn,useMemo:Xn,useReducer:Xn,useRef:Xn,useState:Xn,useDebugValue:Xn,useDeferredValue:Xn,useTransition:Xn,useMutableSource:Xn,useSyncExternalStore:Xn,useId:Xn,unstable_isNewReconciler:!1},$v={readContext:Di,useCallback:function(n,i){return ar().memoizedState=[n,i===void 0?null:i],n},useContext:Di,useEffect:Ap,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,xl(4194308,4,Cp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return xl(4194308,4,n,i)},useInsertionEffect:function(n,i){return xl(4,2,n,i)},useMemo:function(n,i){var a=ar();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=ar();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=qv.bind(null,gn,n),[c.memoizedState,n]},useRef:function(n){var i=ar();return n={current:n},i.memoizedState=n},useState:wp,useDebugValue:Gu,useDeferredValue:function(n){return ar().memoizedState=n},useTransition:function(){var n=wp(!1),i=n[0];return n=jv.bind(null,n[1]),ar().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=gn,p=ar();if(dn){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),Fn===null)throw Error(t(349));(Ss&30)!==0||yp(c,i,a)}p.memoizedState=a;var v={value:a,getSnapshot:i};return p.queue=v,Ap(Sp.bind(null,c,v,n),[n]),c.flags|=2048,_a(9,xp.bind(null,c,v,a,i),void 0,null),a},useId:function(){var n=ar(),i=Fn.identifierPrefix;if(dn){var a=_r,c=vr;a=(c&~(1<<32-Ne(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=ga++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Xv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Kv={readContext:Di,useCallback:Lp,useContext:Di,useEffect:Vu,useImperativeHandle:Pp,useInsertionEffect:bp,useLayoutEffect:Rp,useMemo:Dp,useReducer:Bu,useRef:Tp,useState:function(){return Bu(va)},useDebugValue:Gu,useDeferredValue:function(n){var i=Ni();return Np(i,Pn.memoizedState,n)},useTransition:function(){var n=Bu(va)[0],i=Ni().memoizedState;return[n,i]},useMutableSource:vp,useSyncExternalStore:_p,useId:Ip,unstable_isNewReconciler:!1},Zv={readContext:Di,useCallback:Lp,useContext:Di,useEffect:Vu,useImperativeHandle:Pp,useInsertionEffect:bp,useLayoutEffect:Rp,useMemo:Dp,useReducer:Hu,useRef:Tp,useState:function(){return Hu(va)},useDebugValue:Gu,useDeferredValue:function(n){var i=Ni();return Pn===null?i.memoizedState=n:Np(i,Pn.memoizedState,n)},useTransition:function(){var n=Hu(va)[0],i=Ni().memoizedState;return[n,i]},useMutableSource:vp,useSyncExternalStore:_p,useId:Ip,unstable_isNewReconciler:!1};function ji(n,i){if(n&&n.defaultProps){i=j({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Wu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:j({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var El={isMounted:function(n){return(n=n._reactInternals)?Cn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=ni(),p=$r(n),v=xr(c,p);v.payload=i,a!=null&&(v.callback=a),i=Xr(n,v,p),i!==null&&($i(i,n,p,c),ml(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=ni(),p=$r(n),v=xr(c,p);v.tag=1,v.payload=i,a!=null&&(v.callback=a),i=Xr(n,v,p),i!==null&&($i(i,n,p,c),ml(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=ni(),c=$r(n),p=xr(a,c);p.tag=2,i!=null&&(p.callback=i),i=Xr(n,p,c),i!==null&&($i(i,n,c,a),ml(i,n,c))}};function Op(n,i,a,c,p,v,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,T):i.prototype&&i.prototype.isPureReactComponent?!ra(a,c)||!ra(p,v):!0}function zp(n,i,a){var c=!1,p=Vr,v=i.contextType;return typeof v=="object"&&v!==null?v=Di(v):(p=hi(i)?gs:Wn.current,c=i.contextTypes,v=(c=c!=null)?to(n,p):Vr),i=new i(a,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=El,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=v),i}function Bp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&El.enqueueReplaceState(i,i.state,null)}function Xu(n,i,a,c){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},Lu(n);var v=i.contextType;typeof v=="object"&&v!==null?p.context=Di(v):(v=hi(i)?gs:Wn.current,p.context=to(n,v)),p.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(Wu(n,i,v,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&El.enqueueReplaceState(p,p.state,null),gl(n,a,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function co(n,i){try{var a="",c=i;do a+=fe(c),c=c.return;while(c);var p=a}catch(v){p=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:p,digest:null}}function ju(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function qu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Qv=typeof WeakMap=="function"?WeakMap:Map;function Hp(n,i,a){a=xr(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Pl||(Pl=!0,cf=c),qu(n,i)},a}function Vp(n,i,a){a=xr(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;a.payload=function(){return c(p)},a.callback=function(){qu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(a.callback=function(){qu(n,i),typeof c!="function"&&(qr===null?qr=new Set([this]):qr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Gp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Qv;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(a)||(p.add(a),n=h_.bind(null,n,i,a),i.then(n,n))}function Wp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Xp(n,i,a,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=xr(-1,1),i.tag=2,Xr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Jv=L.ReactCurrentOwner,di=!1;function ti(n,i,a,c){i.child=n===null?fp(i,null,a,c):so(i,n.child,a,c)}function jp(n,i,a,c,p){a=a.render;var v=i.ref;return ao(i,p),c=Ou(n,i,a,c,v,p),a=zu(),n!==null&&!di?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Sr(n,i,p)):(dn&&a&&Su(i),i.flags|=1,ti(n,i,c,p),i.child)}function qp(n,i,a,c,p){if(n===null){var v=a.type;return typeof v=="function"&&!gf(v)&&v.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=v,Yp(n,i,v,c,p)):(n=Ul(a.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&p)===0){var T=v.memoizedProps;if(a=a.compare,a=a!==null?a:ra,a(T,c)&&n.ref===i.ref)return Sr(n,i,p)}return i.flags|=1,n=Zr(v,c),n.ref=i.ref,n.return=i,i.child=n}function Yp(n,i,a,c,p){if(n!==null){var v=n.memoizedProps;if(ra(v,c)&&n.ref===i.ref)if(di=!1,i.pendingProps=c=v,(n.lanes&p)!==0)(n.flags&131072)!==0&&(di=!0);else return i.lanes=n.lanes,Sr(n,i,p)}return Yu(n,i,a,c,p)}function $p(n,i,a){var c=i.pendingProps,p=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},rn(fo,wi),wi|=a;else{if((a&1073741824)===0)return n=v!==null?v.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,rn(fo,wi),wi|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:a,rn(fo,wi),wi|=c}else v!==null?(c=v.baseLanes|a,i.memoizedState=null):c=a,rn(fo,wi),wi|=c;return ti(n,i,p,a),i.child}function Kp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Yu(n,i,a,c,p){var v=hi(a)?gs:Wn.current;return v=to(i,v),ao(i,p),a=Ou(n,i,a,c,v,p),c=zu(),n!==null&&!di?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Sr(n,i,p)):(dn&&c&&Su(i),i.flags|=1,ti(n,i,a,p),i.child)}function Zp(n,i,a,c,p){if(hi(a)){var v=!0;al(i)}else v=!1;if(ao(i,p),i.stateNode===null)Tl(n,i),zp(i,a,c),Xu(i,a,c,p),c=!0;else if(n===null){var T=i.stateNode,k=i.memoizedProps;T.props=k;var W=T.context,he=a.contextType;typeof he=="object"&&he!==null?he=Di(he):(he=hi(a)?gs:Wn.current,he=to(i,he));var Pe=a.getDerivedStateFromProps,ke=typeof Pe=="function"||typeof T.getSnapshotBeforeUpdate=="function";ke||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==c||W!==he)&&Bp(i,T,c,he),Wr=!1;var Ce=i.memoizedState;T.state=Ce,gl(i,c,T,p),W=i.memoizedState,k!==c||Ce!==W||fi.current||Wr?(typeof Pe=="function"&&(Wu(i,a,Pe,c),W=i.memoizedState),(k=Wr||Op(i,a,k,c,Ce,W,he))?(ke||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=W),T.props=c,T.state=W,T.context=he,c=k):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,dp(n,i),k=i.memoizedProps,he=i.type===i.elementType?k:ji(i.type,k),T.props=he,ke=i.pendingProps,Ce=T.context,W=a.contextType,typeof W=="object"&&W!==null?W=Di(W):(W=hi(a)?gs:Wn.current,W=to(i,W));var Ze=a.getDerivedStateFromProps;(Pe=typeof Ze=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(k!==ke||Ce!==W)&&Bp(i,T,c,W),Wr=!1,Ce=i.memoizedState,T.state=Ce,gl(i,c,T,p);var nt=i.memoizedState;k!==ke||Ce!==nt||fi.current||Wr?(typeof Ze=="function"&&(Wu(i,a,Ze,c),nt=i.memoizedState),(he=Wr||Op(i,a,he,c,Ce,nt,W)||!1)?(Pe||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,nt,W),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,nt,W)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Ce===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Ce===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=nt),T.props=c,T.state=nt,T.context=W,c=he):(typeof T.componentDidUpdate!="function"||k===n.memoizedProps&&Ce===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Ce===n.memoizedState||(i.flags|=1024),c=!1)}return $u(n,i,a,c,v,p)}function $u(n,i,a,c,p,v){Kp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return p&&np(i,a,!1),Sr(n,i,v);c=i.stateNode,Jv.current=i;var k=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=so(i,n.child,null,v),i.child=so(i,null,k,v)):ti(n,i,k,v),i.memoizedState=c.state,p&&np(i,a,!0),i.child}function Qp(n){var i=n.stateNode;i.pendingContext?ep(n,i.pendingContext,i.pendingContext!==i.context):i.context&&ep(n,i.context,!1),Du(n,i.containerInfo)}function Jp(n,i,a,c,p){return ro(),Tu(p),i.flags|=256,ti(n,i,a,c),i.child}var Ku={dehydrated:null,treeContext:null,retryLane:0};function Zu(n){return{baseLanes:n,cachePool:null,transitions:null}}function em(n,i,a){var c=i.pendingProps,p=mn.current,v=!1,T=(i.flags&128)!==0,k;if((k=T)||(k=n!==null&&n.memoizedState===null?!1:(p&2)!==0),k?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),rn(mn,p&1),n===null)return wu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,v?(c=i.mode,v=i.child,T={mode:"hidden",children:T},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=T):v=Fl(T,c,0,null),n=As(n,c,a,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=Zu(a),i.memoizedState=Ku,n):Qu(i,T));if(p=n.memoizedState,p!==null&&(k=p.dehydrated,k!==null))return e_(n,i,T,c,k,p,a);if(v){v=c.fallback,T=i.mode,p=n.child,k=p.sibling;var W={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=W,i.deletions=null):(c=Zr(p,W),c.subtreeFlags=p.subtreeFlags&14680064),k!==null?v=Zr(k,v):(v=As(v,T,a,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,T=n.child.memoizedState,T=T===null?Zu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},v.memoizedState=T,v.childLanes=n.childLanes&~a,i.memoizedState=Ku,c}return v=n.child,n=v.sibling,c=Zr(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Qu(n,i){return i=Fl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function wl(n,i,a,c){return c!==null&&Tu(c),so(i,n.child,null,a),n=Qu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function e_(n,i,a,c,p,v,T){if(a)return i.flags&256?(i.flags&=-257,c=ju(Error(t(422))),wl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,p=i.mode,c=Fl({mode:"visible",children:c.children},p,0,null),v=As(v,p,T,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&so(i,n.child,null,T),i.child.memoizedState=Zu(T),i.memoizedState=Ku,v);if((i.mode&1)===0)return wl(n,i,T,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var k=c.dgst;return c=k,v=Error(t(419)),c=ju(v,c,void 0),wl(n,i,T,c)}if(k=(T&n.childLanes)!==0,di||k){if(c=Fn,c!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|T))!==0?0:p,p!==0&&p!==v.retryLane&&(v.retryLane=p,yr(n,p),$i(c,n,p,-1))}return mf(),c=ju(Error(t(421))),wl(n,i,T,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=d_.bind(null,n),p._reactRetry=i,null):(n=v.treeContext,Ei=Br(p.nextSibling),Mi=i,dn=!0,Xi=null,n!==null&&(Pi[Li++]=vr,Pi[Li++]=_r,Pi[Li++]=vs,vr=n.id,_r=n.overflow,vs=i),i=Qu(i,c.children),i.flags|=4096,i)}function tm(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Cu(n.return,i,a)}function Ju(n,i,a,c,p){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=a,v.tailMode=p)}function nm(n,i,a){var c=i.pendingProps,p=c.revealOrder,v=c.tail;if(ti(n,i,c.children,a),c=mn.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&tm(n,a,i);else if(n.tag===19)tm(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(rn(mn,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&vl(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),Ju(i,!1,p,a,v);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&vl(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}Ju(i,!0,a,null,v);break;case"together":Ju(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Tl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Sr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Ms|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Zr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Zr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function t_(n,i,a){switch(i.tag){case 3:Qp(i),ro();break;case 5:gp(i);break;case 1:hi(i.type)&&al(i);break;case 4:Du(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;rn(dl,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(rn(mn,mn.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?em(n,i,a):(rn(mn,mn.current&1),n=Sr(n,i,a),n!==null?n.sibling:null);rn(mn,mn.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return nm(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),rn(mn,mn.current),c)break;return null;case 22:case 23:return i.lanes=0,$p(n,i,a)}return Sr(n,i,a)}var im,ef,rm,sm;im=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ef=function(){},rm=function(n,i,a,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,xs(or.current);var v=null;switch(a){case"input":p=pn(n,p),c=pn(n,c),v=[];break;case"select":p=j({},p,{value:void 0}),c=j({},c,{value:void 0}),v=[];break;case"textarea":p=Q(n,p),c=Q(n,c),v=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=rl)}ct(a,c);var T;a=null;for(he in p)if(!c.hasOwnProperty(he)&&p.hasOwnProperty(he)&&p[he]!=null)if(he==="style"){var k=p[he];for(T in k)k.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else he!=="dangerouslySetInnerHTML"&&he!=="children"&&he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&he!=="autoFocus"&&(o.hasOwnProperty(he)?v||(v=[]):(v=v||[]).push(he,null));for(he in c){var W=c[he];if(k=p!=null?p[he]:void 0,c.hasOwnProperty(he)&&W!==k&&(W!=null||k!=null))if(he==="style")if(k){for(T in k)!k.hasOwnProperty(T)||W&&W.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in W)W.hasOwnProperty(T)&&k[T]!==W[T]&&(a||(a={}),a[T]=W[T])}else a||(v||(v=[]),v.push(he,a)),a=W;else he==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,k=k?k.__html:void 0,W!=null&&k!==W&&(v=v||[]).push(he,W)):he==="children"?typeof W!="string"&&typeof W!="number"||(v=v||[]).push(he,""+W):he!=="suppressContentEditableWarning"&&he!=="suppressHydrationWarning"&&(o.hasOwnProperty(he)?(W!=null&&he==="onScroll"&&sn("scroll",n),v||k===W||(v=[])):(v=v||[]).push(he,W))}a&&(v=v||[]).push("style",a);var he=v;(i.updateQueue=he)&&(i.flags|=4)}},sm=function(n,i,a,c){a!==c&&(i.flags|=4)};function ya(n,i){if(!dn)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function jn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function n_(n,i,a){var c=i.pendingProps;switch(Mu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return jn(i),null;case 1:return hi(i.type)&&ol(),jn(i),null;case 3:return c=i.stateNode,lo(),on(fi),on(Wn),ku(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(fl(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Xi!==null&&(hf(Xi),Xi=null))),ef(n,i),jn(i),null;case 5:Nu(i);var p=xs(pa.current);if(a=i.type,n!==null&&i.stateNode!=null)rm(n,i,a,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return jn(i),null}if(n=xs(or.current),fl(i)){c=i.stateNode,a=i.type;var v=i.memoizedProps;switch(c[sr]=i,c[ca]=v,n=(i.mode&1)!==0,a){case"dialog":sn("cancel",c),sn("close",c);break;case"iframe":case"object":case"embed":sn("load",c);break;case"video":case"audio":for(p=0;p<oa.length;p++)sn(oa[p],c);break;case"source":sn("error",c);break;case"img":case"image":case"link":sn("error",c),sn("load",c);break;case"details":sn("toggle",c);break;case"input":At(c,v),sn("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},sn("invalid",c);break;case"textarea":ye(c,v),sn("invalid",c)}ct(a,v),p=null;for(var T in v)if(v.hasOwnProperty(T)){var k=v[T];T==="children"?typeof k=="string"?c.textContent!==k&&(v.suppressHydrationWarning!==!0&&il(c.textContent,k,n),p=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(v.suppressHydrationWarning!==!0&&il(c.textContent,k,n),p=["children",""+k]):o.hasOwnProperty(T)&&k!=null&&T==="onScroll"&&sn("scroll",c)}switch(a){case"input":Rt(c),Dt(c,v,!0);break;case"textarea":Rt(c),xe(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=rl)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Je(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[sr]=i,n[ca]=c,im(n,i,!1,!1),i.stateNode=n;e:{switch(T=Ot(a,c),a){case"dialog":sn("cancel",n),sn("close",n),p=c;break;case"iframe":case"object":case"embed":sn("load",n),p=c;break;case"video":case"audio":for(p=0;p<oa.length;p++)sn(oa[p],n);p=c;break;case"source":sn("error",n),p=c;break;case"img":case"image":case"link":sn("error",n),sn("load",n),p=c;break;case"details":sn("toggle",n),p=c;break;case"input":At(n,c),p=pn(n,c),sn("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=j({},c,{value:void 0}),sn("invalid",n);break;case"textarea":ye(n,c),p=Q(n,c),sn("invalid",n);break;default:p=c}ct(a,p),k=p;for(v in k)if(k.hasOwnProperty(v)){var W=k[v];v==="style"?$e(n,W):v==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Et(n,W)):v==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&Re(n,W):typeof W=="number"&&Re(n,""+W):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(o.hasOwnProperty(v)?W!=null&&v==="onScroll"&&sn("scroll",n):W!=null&&P(n,v,W,T))}switch(a){case"input":Rt(n),Dt(n,c,!1);break;case"textarea":Rt(n),xe(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ye(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?A(n,!!c.multiple,v,!1):c.defaultValue!=null&&A(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=rl)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return jn(i),null;case 6:if(n&&i.stateNode!=null)sm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=xs(pa.current),xs(or.current),fl(i)){if(c=i.stateNode,a=i.memoizedProps,c[sr]=i,(v=c.nodeValue!==a)&&(n=Mi,n!==null))switch(n.tag){case 3:il(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&il(c.nodeValue,a,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[sr]=i,i.stateNode=c}return jn(i),null;case 13:if(on(mn),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(dn&&Ei!==null&&(i.mode&1)!==0&&(i.flags&128)===0)lp(),ro(),i.flags|=98560,v=!1;else if(v=fl(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[sr]=i}else ro(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;jn(i),v=!1}else Xi!==null&&(hf(Xi),Xi=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(mn.current&1)!==0?Ln===0&&(Ln=3):mf())),i.updateQueue!==null&&(i.flags|=4),jn(i),null);case 4:return lo(),ef(n,i),n===null&&aa(i.stateNode.containerInfo),jn(i),null;case 10:return Ru(i.type._context),jn(i),null;case 17:return hi(i.type)&&ol(),jn(i),null;case 19:if(on(mn),v=i.memoizedState,v===null)return jn(i),null;if(c=(i.flags&128)!==0,T=v.rendering,T===null)if(c)ya(v,!1);else{if(Ln!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=vl(n),T!==null){for(i.flags|=128,ya(v,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)v=a,n=c,v.flags&=14680066,T=v.alternate,T===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=T.childLanes,v.lanes=T.lanes,v.child=T.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=T.memoizedProps,v.memoizedState=T.memoizedState,v.updateQueue=T.updateQueue,v.type=T.type,n=T.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return rn(mn,mn.current&1|2),i.child}n=n.sibling}v.tail!==null&&b()>ho&&(i.flags|=128,c=!0,ya(v,!1),i.lanes=4194304)}else{if(!c)if(n=vl(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),ya(v,!0),v.tail===null&&v.tailMode==="hidden"&&!T.alternate&&!dn)return jn(i),null}else 2*b()-v.renderingStartTime>ho&&a!==1073741824&&(i.flags|=128,c=!0,ya(v,!1),i.lanes=4194304);v.isBackwards?(T.sibling=i.child,i.child=T):(a=v.last,a!==null?a.sibling=T:i.child=T,v.last=T)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=b(),i.sibling=null,a=mn.current,rn(mn,c?a&1|2:a&1),i):(jn(i),null);case 22:case 23:return pf(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(wi&1073741824)!==0&&(jn(i),i.subtreeFlags&6&&(i.flags|=8192)):jn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function i_(n,i){switch(Mu(i),i.tag){case 1:return hi(i.type)&&ol(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return lo(),on(fi),on(Wn),ku(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Nu(i),null;case 13:if(on(mn),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ro()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return on(mn),null;case 4:return lo(),null;case 10:return Ru(i.type._context),null;case 22:case 23:return pf(),null;case 24:return null;default:return null}}var Al=!1,qn=!1,r_=typeof WeakSet=="function"?WeakSet:Set,et=null;function uo(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){_n(n,i,c)}else a.current=null}function tf(n,i,a){try{a()}catch(c){_n(n,i,c)}}var om=!1;function s_(n,i){if(du=ja,n=Od(),su(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{a.nodeType,v.nodeType}catch{a=null;break e}var T=0,k=-1,W=-1,he=0,Pe=0,ke=n,Ce=null;t:for(;;){for(var Ze;ke!==a||p!==0&&ke.nodeType!==3||(k=T+p),ke!==v||c!==0&&ke.nodeType!==3||(W=T+c),ke.nodeType===3&&(T+=ke.nodeValue.length),(Ze=ke.firstChild)!==null;)Ce=ke,ke=Ze;for(;;){if(ke===n)break t;if(Ce===a&&++he===p&&(k=T),Ce===v&&++Pe===c&&(W=T),(Ze=ke.nextSibling)!==null)break;ke=Ce,Ce=ke.parentNode}ke=Ze}a=k===-1||W===-1?null:{start:k,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(pu={focusedElem:n,selectionRange:a},ja=!1,et=i;et!==null;)if(i=et,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,et=n;else for(;et!==null;){i=et;try{var nt=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(nt!==null){var rt=nt.memoizedProps,En=nt.memoizedState,te=i.stateNode,Y=te.getSnapshotBeforeUpdate(i.elementType===i.type?rt:ji(i.type,rt),En);te.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Fe){_n(i,i.return,Fe)}if(n=i.sibling,n!==null){n.return=i.return,et=n;break}et=i.return}return nt=om,om=!1,nt}function xa(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var v=p.destroy;p.destroy=void 0,v!==void 0&&tf(i,a,v)}p=p.next}while(p!==c)}}function bl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function nf(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function am(n){var i=n.alternate;i!==null&&(n.alternate=null,am(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[sr],delete i[ca],delete i[_u],delete i[Hv],delete i[Vv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function lm(n){return n.tag===5||n.tag===3||n.tag===4}function cm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||lm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function rf(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=rl));else if(c!==4&&(n=n.child,n!==null))for(rf(n,i,a),n=n.sibling;n!==null;)rf(n,i,a),n=n.sibling}function sf(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(sf(n,i,a),n=n.sibling;n!==null;)sf(n,i,a),n=n.sibling}var Hn=null,qi=!1;function jr(n,i,a){for(a=a.child;a!==null;)um(n,i,a),a=a.sibling}function um(n,i,a){if(ze&&typeof ze.onCommitFiberUnmount=="function")try{ze.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 5:qn||uo(a,i);case 6:var c=Hn,p=qi;Hn=null,jr(n,i,a),Hn=c,qi=p,Hn!==null&&(qi?(n=Hn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Hn.removeChild(a.stateNode));break;case 18:Hn!==null&&(qi?(n=Hn,a=a.stateNode,n.nodeType===8?vu(n.parentNode,a):n.nodeType===1&&vu(n,a),Qo(n)):vu(Hn,a.stateNode));break;case 4:c=Hn,p=qi,Hn=a.stateNode.containerInfo,qi=!0,jr(n,i,a),Hn=c,qi=p;break;case 0:case 11:case 14:case 15:if(!qn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var v=p,T=v.destroy;v=v.tag,T!==void 0&&((v&2)!==0||(v&4)!==0)&&tf(a,i,T),p=p.next}while(p!==c)}jr(n,i,a);break;case 1:if(!qn&&(uo(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){_n(a,i,k)}jr(n,i,a);break;case 21:jr(n,i,a);break;case 22:a.mode&1?(qn=(c=qn)||a.memoizedState!==null,jr(n,i,a),qn=c):jr(n,i,a);break;default:jr(n,i,a)}}function fm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new r_),i.forEach(function(c){var p=p_.bind(null,n,c);a.has(c)||(a.add(c),c.then(p,p))})}}function Yi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var v=n,T=i,k=T;e:for(;k!==null;){switch(k.tag){case 5:Hn=k.stateNode,qi=!1;break e;case 3:Hn=k.stateNode.containerInfo,qi=!0;break e;case 4:Hn=k.stateNode.containerInfo,qi=!0;break e}k=k.return}if(Hn===null)throw Error(t(160));um(v,T,p),Hn=null,qi=!1;var W=p.alternate;W!==null&&(W.return=null),p.return=null}catch(he){_n(p,i,he)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)hm(i,n),i=i.sibling}function hm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Yi(i,n),lr(n),c&4){try{xa(3,n,n.return),bl(3,n)}catch(rt){_n(n,n.return,rt)}try{xa(5,n,n.return)}catch(rt){_n(n,n.return,rt)}}break;case 1:Yi(i,n),lr(n),c&512&&a!==null&&uo(a,a.return);break;case 5:if(Yi(i,n),lr(n),c&512&&a!==null&&uo(a,a.return),n.flags&32){var p=n.stateNode;try{Re(p,"")}catch(rt){_n(n,n.return,rt)}}if(c&4&&(p=n.stateNode,p!=null)){var v=n.memoizedProps,T=a!==null?a.memoizedProps:v,k=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{k==="input"&&v.type==="radio"&&v.name!=null&&xt(p,v),Ot(k,T);var he=Ot(k,v);for(T=0;T<W.length;T+=2){var Pe=W[T],ke=W[T+1];Pe==="style"?$e(p,ke):Pe==="dangerouslySetInnerHTML"?Et(p,ke):Pe==="children"?Re(p,ke):P(p,Pe,ke,he)}switch(k){case"input":ft(p,v);break;case"textarea":me(p,v);break;case"select":var Ce=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!v.multiple;var Ze=v.value;Ze!=null?A(p,!!v.multiple,Ze,!1):Ce!==!!v.multiple&&(v.defaultValue!=null?A(p,!!v.multiple,v.defaultValue,!0):A(p,!!v.multiple,v.multiple?[]:"",!1))}p[ca]=v}catch(rt){_n(n,n.return,rt)}}break;case 6:if(Yi(i,n),lr(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,v=n.memoizedProps;try{p.nodeValue=v}catch(rt){_n(n,n.return,rt)}}break;case 3:if(Yi(i,n),lr(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Qo(i.containerInfo)}catch(rt){_n(n,n.return,rt)}break;case 4:Yi(i,n),lr(n);break;case 13:Yi(i,n),lr(n),p=n.child,p.flags&8192&&(v=p.memoizedState!==null,p.stateNode.isHidden=v,!v||p.alternate!==null&&p.alternate.memoizedState!==null||(lf=b())),c&4&&fm(n);break;case 22:if(Pe=a!==null&&a.memoizedState!==null,n.mode&1?(qn=(he=qn)||Pe,Yi(i,n),qn=he):Yi(i,n),lr(n),c&8192){if(he=n.memoizedState!==null,(n.stateNode.isHidden=he)&&!Pe&&(n.mode&1)!==0)for(et=n,Pe=n.child;Pe!==null;){for(ke=et=Pe;et!==null;){switch(Ce=et,Ze=Ce.child,Ce.tag){case 0:case 11:case 14:case 15:xa(4,Ce,Ce.return);break;case 1:uo(Ce,Ce.return);var nt=Ce.stateNode;if(typeof nt.componentWillUnmount=="function"){c=Ce,a=Ce.return;try{i=c,nt.props=i.memoizedProps,nt.state=i.memoizedState,nt.componentWillUnmount()}catch(rt){_n(c,a,rt)}}break;case 5:uo(Ce,Ce.return);break;case 22:if(Ce.memoizedState!==null){mm(ke);continue}}Ze!==null?(Ze.return=Ce,et=Ze):mm(ke)}Pe=Pe.sibling}e:for(Pe=null,ke=n;;){if(ke.tag===5){if(Pe===null){Pe=ke;try{p=ke.stateNode,he?(v=p.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(k=ke.stateNode,W=ke.memoizedProps.style,T=W!=null&&W.hasOwnProperty("display")?W.display:null,k.style.display=at("display",T))}catch(rt){_n(n,n.return,rt)}}}else if(ke.tag===6){if(Pe===null)try{ke.stateNode.nodeValue=he?"":ke.memoizedProps}catch(rt){_n(n,n.return,rt)}}else if((ke.tag!==22&&ke.tag!==23||ke.memoizedState===null||ke===n)&&ke.child!==null){ke.child.return=ke,ke=ke.child;continue}if(ke===n)break e;for(;ke.sibling===null;){if(ke.return===null||ke.return===n)break e;Pe===ke&&(Pe=null),ke=ke.return}Pe===ke&&(Pe=null),ke.sibling.return=ke.return,ke=ke.sibling}}break;case 19:Yi(i,n),lr(n),c&4&&fm(n);break;case 21:break;default:Yi(i,n),lr(n)}}function lr(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(lm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(Re(p,""),c.flags&=-33);var v=cm(n);sf(n,v,p);break;case 3:case 4:var T=c.stateNode.containerInfo,k=cm(n);rf(n,k,T);break;default:throw Error(t(161))}}catch(W){_n(n,n.return,W)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function o_(n,i,a){et=n,dm(n)}function dm(n,i,a){for(var c=(n.mode&1)!==0;et!==null;){var p=et,v=p.child;if(p.tag===22&&c){var T=p.memoizedState!==null||Al;if(!T){var k=p.alternate,W=k!==null&&k.memoizedState!==null||qn;k=Al;var he=qn;if(Al=T,(qn=W)&&!he)for(et=p;et!==null;)T=et,W=T.child,T.tag===22&&T.memoizedState!==null?gm(p):W!==null?(W.return=T,et=W):gm(p);for(;v!==null;)et=v,dm(v),v=v.sibling;et=p,Al=k,qn=he}pm(n)}else(p.subtreeFlags&8772)!==0&&v!==null?(v.return=p,et=v):pm(n)}}function pm(n){for(;et!==null;){var i=et;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:qn||bl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!qn)if(a===null)c.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:ji(i.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&mp(i,v,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}mp(i,T,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var he=i.alternate;if(he!==null){var Pe=he.memoizedState;if(Pe!==null){var ke=Pe.dehydrated;ke!==null&&Qo(ke)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}qn||i.flags&512&&nf(i)}catch(Ce){_n(i,i.return,Ce)}}if(i===n){et=null;break}if(a=i.sibling,a!==null){a.return=i.return,et=a;break}et=i.return}}function mm(n){for(;et!==null;){var i=et;if(i===n){et=null;break}var a=i.sibling;if(a!==null){a.return=i.return,et=a;break}et=i.return}}function gm(n){for(;et!==null;){var i=et;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{bl(4,i)}catch(W){_n(i,a,W)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(W){_n(i,p,W)}}var v=i.return;try{nf(i)}catch(W){_n(i,v,W)}break;case 5:var T=i.return;try{nf(i)}catch(W){_n(i,T,W)}}}catch(W){_n(i,i.return,W)}if(i===n){et=null;break}var k=i.sibling;if(k!==null){k.return=i.return,et=k;break}et=i.return}}var a_=Math.ceil,Rl=L.ReactCurrentDispatcher,of=L.ReactCurrentOwner,Ii=L.ReactCurrentBatchConfig,Wt=0,Fn=null,Tn=null,Vn=0,wi=0,fo=Hr(0),Ln=0,Sa=null,Ms=0,Cl=0,af=0,Ma=null,pi=null,lf=0,ho=1/0,Mr=null,Pl=!1,cf=null,qr=null,Ll=!1,Yr=null,Dl=0,Ea=0,uf=null,Nl=-1,Il=0;function ni(){return(Wt&6)!==0?b():Nl!==-1?Nl:Nl=b()}function $r(n){return(n.mode&1)===0?1:(Wt&2)!==0&&Vn!==0?Vn&-Vn:Wv.transition!==null?(Il===0&&(Il=Ht()),Il):(n=Vt,n!==0||(n=window.event,n=n===void 0?16:_d(n.type)),n)}function $i(n,i,a,c){if(50<Ea)throw Ea=0,uf=null,Error(t(185));Qt(n,a,c),((Wt&2)===0||n!==Fn)&&(n===Fn&&((Wt&2)===0&&(Cl|=a),Ln===4&&Kr(n,Vn)),mi(n,c),a===1&&Wt===0&&(i.mode&1)===0&&(ho=b()+500,ll&&Gr()))}function mi(n,i){var a=n.callbackNode;ir(n,i);var c=zt(n,n===Fn?Vn:0);if(c===0)a!==null&&K(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&K(a),i===1)n.tag===0?Gv(_m.bind(null,n)):ip(_m.bind(null,n)),zv(function(){(Wt&6)===0&&Gr()}),a=null;else{switch(jo(c)){case 1:a=V;break;case 4:a=F;break;case 16:a=ee;break;case 536870912:a=De;break;default:a=ee}a=Am(a,vm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function vm(n,i){if(Nl=-1,Il=0,(Wt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(po()&&n.callbackNode!==a)return null;var c=zt(n,n===Fn?Vn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=kl(n,c);else{i=c;var p=Wt;Wt|=2;var v=xm();(Fn!==n||Vn!==i)&&(Mr=null,ho=b()+500,ws(n,i));do try{u_();break}catch(k){ym(n,k)}while(!0);bu(),Rl.current=v,Wt=p,Tn!==null?i=0:(Fn=null,Vn=0,i=Ln)}if(i!==0){if(i===2&&(p=Mn(n),p!==0&&(c=p,i=ff(n,p))),i===1)throw a=Sa,ws(n,0),Kr(n,c),mi(n,b()),a;if(i===6)Kr(n,c);else{if(p=n.current.alternate,(c&30)===0&&!l_(p)&&(i=kl(n,c),i===2&&(v=Mn(n),v!==0&&(c=v,i=ff(n,v))),i===1))throw a=Sa,ws(n,0),Kr(n,c),mi(n,b()),a;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Ts(n,pi,Mr);break;case 3:if(Kr(n,c),(c&130023424)===c&&(i=lf+500-b(),10<i)){if(zt(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){ni(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=gu(Ts.bind(null,n,pi,Mr),i);break}Ts(n,pi,Mr);break;case 4:if(Kr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var T=31-Ne(c);v=1<<T,T=i[T],T>p&&(p=T),c&=~v}if(c=p,c=b()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*a_(c/1960))-c,10<c){n.timeoutHandle=gu(Ts.bind(null,n,pi,Mr),c);break}Ts(n,pi,Mr);break;case 5:Ts(n,pi,Mr);break;default:throw Error(t(329))}}}return mi(n,b()),n.callbackNode===a?vm.bind(null,n):null}function ff(n,i){var a=Ma;return n.current.memoizedState.isDehydrated&&(ws(n,i).flags|=256),n=kl(n,i),n!==2&&(i=pi,pi=a,i!==null&&hf(i)),n}function hf(n){pi===null?pi=n:pi.push.apply(pi,n)}function l_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],v=p.getSnapshot;p=p.value;try{if(!Wi(v(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Kr(n,i){for(i&=~af,i&=~Cl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Ne(i),c=1<<a;n[a]=-1,i&=~c}}function _m(n){if((Wt&6)!==0)throw Error(t(327));po();var i=zt(n,0);if((i&1)===0)return mi(n,b()),null;var a=kl(n,i);if(n.tag!==0&&a===2){var c=Mn(n);c!==0&&(i=c,a=ff(n,c))}if(a===1)throw a=Sa,ws(n,0),Kr(n,i),mi(n,b()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Ts(n,pi,Mr),mi(n,b()),null}function df(n,i){var a=Wt;Wt|=1;try{return n(i)}finally{Wt=a,Wt===0&&(ho=b()+500,ll&&Gr())}}function Es(n){Yr!==null&&Yr.tag===0&&(Wt&6)===0&&po();var i=Wt;Wt|=1;var a=Ii.transition,c=Vt;try{if(Ii.transition=null,Vt=1,n)return n()}finally{Vt=c,Ii.transition=a,Wt=i,(Wt&6)===0&&Gr()}}function pf(){wi=fo.current,on(fo)}function ws(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Ov(a)),Tn!==null)for(a=Tn.return;a!==null;){var c=a;switch(Mu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&ol();break;case 3:lo(),on(fi),on(Wn),ku();break;case 5:Nu(c);break;case 4:lo();break;case 13:on(mn);break;case 19:on(mn);break;case 10:Ru(c.type._context);break;case 22:case 23:pf()}a=a.return}if(Fn=n,Tn=n=Zr(n.current,null),Vn=wi=i,Ln=0,Sa=null,af=Cl=Ms=0,pi=Ma=null,ys!==null){for(i=0;i<ys.length;i++)if(a=ys[i],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,v=a.pending;if(v!==null){var T=v.next;v.next=p,c.next=T}a.pending=c}ys=null}return n}function ym(n,i){do{var a=Tn;try{if(bu(),_l.current=Ml,yl){for(var c=gn.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}yl=!1}if(Ss=0,Un=Pn=gn=null,ma=!1,ga=0,of.current=null,a===null||a.return===null){Ln=1,Sa=i,Tn=null;break}e:{var v=n,T=a.return,k=a,W=i;if(i=Vn,k.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var he=W,Pe=k,ke=Pe.tag;if((Pe.mode&1)===0&&(ke===0||ke===11||ke===15)){var Ce=Pe.alternate;Ce?(Pe.updateQueue=Ce.updateQueue,Pe.memoizedState=Ce.memoizedState,Pe.lanes=Ce.lanes):(Pe.updateQueue=null,Pe.memoizedState=null)}var Ze=Wp(T);if(Ze!==null){Ze.flags&=-257,Xp(Ze,T,k,v,i),Ze.mode&1&&Gp(v,he,i),i=Ze,W=he;var nt=i.updateQueue;if(nt===null){var rt=new Set;rt.add(W),i.updateQueue=rt}else nt.add(W);break e}else{if((i&1)===0){Gp(v,he,i),mf();break e}W=Error(t(426))}}else if(dn&&k.mode&1){var En=Wp(T);if(En!==null){(En.flags&65536)===0&&(En.flags|=256),Xp(En,T,k,v,i),Tu(co(W,k));break e}}v=W=co(W,k),Ln!==4&&(Ln=2),Ma===null?Ma=[v]:Ma.push(v),v=T;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var te=Hp(v,W,i);pp(v,te);break e;case 1:k=W;var Y=v.type,oe=v.stateNode;if((v.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(qr===null||!qr.has(oe)))){v.flags|=65536,i&=-i,v.lanes|=i;var Fe=Vp(v,k,i);pp(v,Fe);break e}}v=v.return}while(v!==null)}Mm(a)}catch(lt){i=lt,Tn===a&&a!==null&&(Tn=a=a.return);continue}break}while(!0)}function xm(){var n=Rl.current;return Rl.current=Ml,n===null?Ml:n}function mf(){(Ln===0||Ln===3||Ln===2)&&(Ln=4),Fn===null||(Ms&268435455)===0&&(Cl&268435455)===0||Kr(Fn,Vn)}function kl(n,i){var a=Wt;Wt|=2;var c=xm();(Fn!==n||Vn!==i)&&(Mr=null,ws(n,i));do try{c_();break}catch(p){ym(n,p)}while(!0);if(bu(),Wt=a,Rl.current=c,Tn!==null)throw Error(t(261));return Fn=null,Vn=0,Ln}function c_(){for(;Tn!==null;)Sm(Tn)}function u_(){for(;Tn!==null&&!Ue();)Sm(Tn)}function Sm(n){var i=Tm(n.alternate,n,wi);n.memoizedProps=n.pendingProps,i===null?Mm(n):Tn=i,of.current=null}function Mm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=n_(a,i,wi),a!==null){Tn=a;return}}else{if(a=i_(a,i),a!==null){a.flags&=32767,Tn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Ln=6,Tn=null;return}}if(i=i.sibling,i!==null){Tn=i;return}Tn=i=n}while(i!==null);Ln===0&&(Ln=5)}function Ts(n,i,a){var c=Vt,p=Ii.transition;try{Ii.transition=null,Vt=1,f_(n,i,a,c)}finally{Ii.transition=p,Vt=c}return null}function f_(n,i,a,c){do po();while(Yr!==null);if((Wt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=a.lanes|a.childLanes;if(Vi(n,v),n===Fn&&(Tn=Fn=null,Vn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ll||(Ll=!0,Am(ee,function(){return po(),null})),v=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||v){v=Ii.transition,Ii.transition=null;var T=Vt;Vt=1;var k=Wt;Wt|=4,of.current=null,s_(n,a),hm(a,n),Lv(pu),ja=!!du,pu=du=null,n.current=a,o_(a),je(),Wt=k,Vt=T,Ii.transition=v}else n.current=a;if(Ll&&(Ll=!1,Yr=n,Dl=p),v=n.pendingLanes,v===0&&(qr=null),Qe(a.stateNode),mi(n,b()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(Pl)throw Pl=!1,n=cf,cf=null,n;return(Dl&1)!==0&&n.tag!==0&&po(),v=n.pendingLanes,(v&1)!==0?n===uf?Ea++:(Ea=0,uf=n):Ea=0,Gr(),null}function po(){if(Yr!==null){var n=jo(Dl),i=Ii.transition,a=Vt;try{if(Ii.transition=null,Vt=16>n?16:n,Yr===null)var c=!1;else{if(n=Yr,Yr=null,Dl=0,(Wt&6)!==0)throw Error(t(331));var p=Wt;for(Wt|=4,et=n.current;et!==null;){var v=et,T=v.child;if((et.flags&16)!==0){var k=v.deletions;if(k!==null){for(var W=0;W<k.length;W++){var he=k[W];for(et=he;et!==null;){var Pe=et;switch(Pe.tag){case 0:case 11:case 15:xa(8,Pe,v)}var ke=Pe.child;if(ke!==null)ke.return=Pe,et=ke;else for(;et!==null;){Pe=et;var Ce=Pe.sibling,Ze=Pe.return;if(am(Pe),Pe===he){et=null;break}if(Ce!==null){Ce.return=Ze,et=Ce;break}et=Ze}}}var nt=v.alternate;if(nt!==null){var rt=nt.child;if(rt!==null){nt.child=null;do{var En=rt.sibling;rt.sibling=null,rt=En}while(rt!==null)}}et=v}}if((v.subtreeFlags&2064)!==0&&T!==null)T.return=v,et=T;else e:for(;et!==null;){if(v=et,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:xa(9,v,v.return)}var te=v.sibling;if(te!==null){te.return=v.return,et=te;break e}et=v.return}}var Y=n.current;for(et=Y;et!==null;){T=et;var oe=T.child;if((T.subtreeFlags&2064)!==0&&oe!==null)oe.return=T,et=oe;else e:for(T=Y;et!==null;){if(k=et,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:bl(9,k)}}catch(lt){_n(k,k.return,lt)}if(k===T){et=null;break e}var Fe=k.sibling;if(Fe!==null){Fe.return=k.return,et=Fe;break e}et=k.return}}if(Wt=p,Gr(),ze&&typeof ze.onPostCommitFiberRoot=="function")try{ze.onPostCommitFiberRoot(Ae,n)}catch{}c=!0}return c}finally{Vt=a,Ii.transition=i}}return!1}function Em(n,i,a){i=co(a,i),i=Hp(n,i,1),n=Xr(n,i,1),i=ni(),n!==null&&(Qt(n,1,i),mi(n,i))}function _n(n,i,a){if(n.tag===3)Em(n,n,a);else for(;i!==null;){if(i.tag===3){Em(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(qr===null||!qr.has(c))){n=co(a,n),n=Vp(i,n,1),i=Xr(i,n,1),n=ni(),i!==null&&(Qt(i,1,n),mi(i,n));break}}i=i.return}}function h_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=ni(),n.pingedLanes|=n.suspendedLanes&a,Fn===n&&(Vn&a)===a&&(Ln===4||Ln===3&&(Vn&130023424)===Vn&&500>b()-lf?ws(n,0):af|=a),mi(n,i)}function wm(n,i){i===0&&((n.mode&1)===0?i=1:(i=Gt,Gt<<=1,(Gt&130023424)===0&&(Gt=4194304)));var a=ni();n=yr(n,i),n!==null&&(Qt(n,i,a),mi(n,a))}function d_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),wm(n,a)}function p_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),wm(n,a)}var Tm;Tm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||fi.current)di=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return di=!1,t_(n,i,a);di=(n.flags&131072)!==0}else di=!1,dn&&(i.flags&1048576)!==0&&rp(i,ul,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Tl(n,i),n=i.pendingProps;var p=to(i,Wn.current);ao(i,a),p=Ou(null,i,c,n,p,a);var v=zu();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,hi(c)?(v=!0,al(i)):v=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Lu(i),p.updater=El,i.stateNode=p,p._reactInternals=i,Xu(i,c,n,a),i=$u(null,i,c,!0,v,a)):(i.tag=0,dn&&v&&Su(i),ti(null,i,p,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Tl(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=g_(c),n=ji(c,n),p){case 0:i=Yu(null,i,c,n,a);break e;case 1:i=Zp(null,i,c,n,a);break e;case 11:i=jp(null,i,c,n,a);break e;case 14:i=qp(null,i,c,ji(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:ji(c,p),Yu(n,i,c,p,a);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:ji(c,p),Zp(n,i,c,p,a);case 3:e:{if(Qp(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,p=v.element,dp(n,i),gl(i,c,null,a);var T=i.memoizedState;if(c=T.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){p=co(Error(t(423)),i),i=Jp(n,i,c,a,p);break e}else if(c!==p){p=co(Error(t(424)),i),i=Jp(n,i,c,a,p);break e}else for(Ei=Br(i.stateNode.containerInfo.firstChild),Mi=i,dn=!0,Xi=null,a=fp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ro(),c===p){i=Sr(n,i,a);break e}ti(n,i,c,a)}i=i.child}return i;case 5:return gp(i),n===null&&wu(i),c=i.type,p=i.pendingProps,v=n!==null?n.memoizedProps:null,T=p.children,mu(c,p)?T=null:v!==null&&mu(c,v)&&(i.flags|=32),Kp(n,i),ti(n,i,T,a),i.child;case 6:return n===null&&wu(i),null;case 13:return em(n,i,a);case 4:return Du(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=so(i,null,c,a):ti(n,i,c,a),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:ji(c,p),jp(n,i,c,p,a);case 7:return ti(n,i,i.pendingProps,a),i.child;case 8:return ti(n,i,i.pendingProps.children,a),i.child;case 12:return ti(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,v=i.memoizedProps,T=p.value,rn(dl,c._currentValue),c._currentValue=T,v!==null)if(Wi(v.value,T)){if(v.children===p.children&&!fi.current){i=Sr(n,i,a);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var k=v.dependencies;if(k!==null){T=v.child;for(var W=k.firstContext;W!==null;){if(W.context===c){if(v.tag===1){W=xr(-1,a&-a),W.tag=2;var he=v.updateQueue;if(he!==null){he=he.shared;var Pe=he.pending;Pe===null?W.next=W:(W.next=Pe.next,Pe.next=W),he.pending=W}}v.lanes|=a,W=v.alternate,W!==null&&(W.lanes|=a),Cu(v.return,a,i),k.lanes|=a;break}W=W.next}}else if(v.tag===10)T=v.type===i.type?null:v.child;else if(v.tag===18){if(T=v.return,T===null)throw Error(t(341));T.lanes|=a,k=T.alternate,k!==null&&(k.lanes|=a),Cu(T,a,i),T=v.sibling}else T=v.child;if(T!==null)T.return=v;else for(T=v;T!==null;){if(T===i){T=null;break}if(v=T.sibling,v!==null){v.return=T.return,T=v;break}T=T.return}v=T}ti(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,ao(i,a),p=Di(p),c=c(p),i.flags|=1,ti(n,i,c,a),i.child;case 14:return c=i.type,p=ji(c,i.pendingProps),p=ji(c.type,p),qp(n,i,c,p,a);case 15:return Yp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:ji(c,p),Tl(n,i),i.tag=1,hi(c)?(n=!0,al(i)):n=!1,ao(i,a),zp(i,c,p),Xu(i,c,p,a),$u(null,i,c,!0,n,a);case 19:return nm(n,i,a);case 22:return $p(n,i,a)}throw Error(t(156,i.tag))};function Am(n,i){return ae(n,i)}function m_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ki(n,i,a,c){return new m_(n,i,a,c)}function gf(n){return n=n.prototype,!(!n||!n.isReactComponent)}function g_(n){if(typeof n=="function")return gf(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ie)return 11;if(n===Te)return 14}return 2}function Zr(n,i){var a=n.alternate;return a===null?(a=ki(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Ul(n,i,a,c,p,v){var T=2;if(c=n,typeof n=="function")gf(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case U:return As(a.children,p,v,i);case Z:T=8,p|=8;break;case Se:return n=ki(12,a,i,p|2),n.elementType=Se,n.lanes=v,n;case G:return n=ki(13,a,i,p),n.elementType=G,n.lanes=v,n;case ce:return n=ki(19,a,i,p),n.elementType=ce,n.lanes=v,n;case Me:return Fl(a,p,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case w:T=10;break e;case C:T=9;break e;case ie:T=11;break e;case Te:T=14;break e;case re:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ki(T,a,i,p),i.elementType=n,i.type=c,i.lanes=v,i}function As(n,i,a,c){return n=ki(7,n,c,i),n.lanes=a,n}function Fl(n,i,a,c){return n=ki(22,n,c,i),n.elementType=Me,n.lanes=a,n.stateNode={isHidden:!1},n}function vf(n,i,a){return n=ki(6,n,null,i),n.lanes=a,n}function _f(n,i,a){return i=ki(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function v_(n,i,a,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=en(0),this.expirationTimes=en(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=en(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function yf(n,i,a,c,p,v,T,k,W){return n=new v_(n,i,a,k,W),i===1?(i=1,v===!0&&(i|=8)):i=0,v=ki(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lu(v),n}function __(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function bm(n){if(!n)return Vr;n=n._reactInternals;e:{if(Cn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(hi(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(hi(a))return tp(n,a,i)}return i}function Rm(n,i,a,c,p,v,T,k,W){return n=yf(a,c,!0,n,p,v,T,k,W),n.context=bm(null),a=n.current,c=ni(),p=$r(a),v=xr(c,p),v.callback=i??null,Xr(a,v,p),n.current.lanes=p,Qt(n,p,c),mi(n,c),n}function Ol(n,i,a,c){var p=i.current,v=ni(),T=$r(p);return a=bm(a),i.context===null?i.context=a:i.pendingContext=a,i=xr(v,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Xr(p,i,T),n!==null&&($i(n,p,T,v),ml(n,p,T)),T}function zl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Cm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function xf(n,i){Cm(n,i),(n=n.alternate)&&Cm(n,i)}function y_(){return null}var Pm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Sf(n){this._internalRoot=n}Bl.prototype.render=Sf.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Ol(n,i,null,null)},Bl.prototype.unmount=Sf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Es(function(){Ol(null,n,null,null)}),i[mr]=null}};function Bl(n){this._internalRoot=n}Bl.prototype.unstable_scheduleHydration=function(n){if(n){var i=$o();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Gi.length&&i!==0&&i<Gi[a].priority;a++);Gi.splice(a,0,n),a===0&&Xs(n)}};function Mf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Hl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Lm(){}function x_(n,i,a,c,p){if(p){if(typeof c=="function"){var v=c;c=function(){var he=zl(T);v.call(he)}}var T=Rm(i,c,n,0,null,!1,!1,"",Lm);return n._reactRootContainer=T,n[mr]=T.current,aa(n.nodeType===8?n.parentNode:n),Es(),T}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var k=c;c=function(){var he=zl(W);k.call(he)}}var W=yf(n,0,!1,null,null,!1,!1,"",Lm);return n._reactRootContainer=W,n[mr]=W.current,aa(n.nodeType===8?n.parentNode:n),Es(function(){Ol(i,W,a,c)}),W}function Vl(n,i,a,c,p){var v=a._reactRootContainer;if(v){var T=v;if(typeof p=="function"){var k=p;p=function(){var W=zl(T);k.call(W)}}Ol(i,T,n,p)}else T=x_(a,i,n,p,c);return zl(T)}qo=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=fn(i.pendingLanes);a!==0&&(pr(i,a|1),mi(i,b()),(Wt&6)===0&&(ho=b()+500,Gr()))}break;case 13:Es(function(){var c=yr(n,1);if(c!==null){var p=ni();$i(c,n,1,p)}}),xf(n,1)}},Ws=function(n){if(n.tag===13){var i=yr(n,134217728);if(i!==null){var a=ni();$i(i,n,134217728,a)}xf(n,134217728)}},Yo=function(n){if(n.tag===13){var i=$r(n),a=yr(n,i);if(a!==null){var c=ni();$i(a,n,i,c)}xf(n,i)}},$o=function(){return Vt},Ie=function(n,i){var a=Vt;try{return Vt=n,i()}finally{Vt=a}},ge=function(n,i,a){switch(i){case"input":if(ft(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var p=sl(c);if(!p)throw Error(t(90));Ct(c),ft(c,p)}}}break;case"textarea":me(n,a);break;case"select":i=a.value,i!=null&&A(n,!!a.multiple,i,!1)}},un=df,Tt=Es;var S_={usingClientEntryPoint:!1,Events:[ua,Js,sl,wt,Xt,df]},wa={findFiberByHostInstance:ms,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},M_={bundleType:wa.bundleType,version:wa.version,rendererPackageName:wa.rendererPackageName,rendererConfig:wa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=$(n),n===null?null:n.stateNode},findFiberByHostInstance:wa.findFiberByHostInstance||y_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gl.isDisabled&&Gl.supportsFiber)try{Ae=Gl.inject(M_),ze=Gl}catch{}}return gi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=S_,gi.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Mf(i))throw Error(t(200));return __(n,i,null,a)},gi.createRoot=function(n,i){if(!Mf(n))throw Error(t(299));var a=!1,c="",p=Pm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=yf(n,1,!1,null,null,a,!1,c,p),n[mr]=i.current,aa(n.nodeType===8?n.parentNode:n),new Sf(i)},gi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=$(i),n=n===null?null:n.stateNode,n},gi.flushSync=function(n){return Es(n)},gi.hydrate=function(n,i,a){if(!Hl(i))throw Error(t(200));return Vl(null,n,i,!0,a)},gi.hydrateRoot=function(n,i,a){if(!Mf(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,v="",T=Pm;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(v=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Rm(i,null,n,1,a??null,p,!1,v,T),n[mr]=i.current,aa(n),c)for(n=0;n<c.length;n++)a=c[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new Bl(i)},gi.render=function(n,i,a){if(!Hl(i))throw Error(t(200));return Vl(null,n,i,!1,a)},gi.unmountComponentAtNode=function(n){if(!Hl(n))throw Error(t(40));return n._reactRootContainer?(Es(function(){Vl(null,null,n,!1,function(){n._reactRootContainer=null,n[mr]=null})}),!0):!1},gi.unstable_batchedUpdates=df,gi.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Hl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Vl(n,i,a,!1,c)},gi.version="18.3.1-next-f1338f8080-20240426",gi}var zm;function P_(){if(zm)return Tf.exports;zm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Tf.exports=C_(),Tf.exports}var Bm;function L_(){if(Bm)return Wl;Bm=1;var s=P_();return Wl.createRoot=s.createRoot,Wl.hydrateRoot=s.hydrateRoot,Wl}var D_=L_();const N_="modulepreload",I_=function(s,e){return new URL(s,e).href},Hm={},Fi=function(e,t,r){let o=Promise.resolve();if(t&&t.length>0){let u=function(g){return Promise.all(g.map(_=>Promise.resolve(_).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const f=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),d=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));o=u(t.map(g=>{if(g=I_(g,r),g in Hm)return;Hm[g]=!0;const _=g.endsWith(".css"),m=_?'[rel="stylesheet"]':"";if(!!r)for(let E=f.length-1;E>=0;E--){const x=f[E];if(x.href===g&&(!_||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${g}"]${m}`))return;const M=document.createElement("link");if(M.rel=_?"stylesheet":N_,_||(M.as="script"),M.crossOrigin="",M.href=g,d&&M.setAttribute("nonce",d),document.head.appendChild(M),_)return new Promise((E,x)=>{M.addEventListener("load",E),M.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${g}`)))})}))}function l(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return o.then(u=>{for(const f of u||[])f.status==="rejected"&&l(f.reason);return e().catch(l)})},Rf=[["home","safe",.35,.5],["home","safe",.45,.3],["home","attack",.6,.25],["home","danger",.78,.3],["home","corner",.99,.02],["home","danger",.9,.45],["home","shot_on",.93,.5],["away","goalkick",.95,.5],["away","safe",.7,.6],["away","attack",.45,.7],["away","danger",.25,.65],["away","shot_off",.1,.55],["home","goalkick",.05,.5],["home","safe",.3,.4],["home","freekick",.55,.6],["home","attack",.66,.62],["home","danger",.82,.55],["home","shot_on",.92,.48],["home","goal",.99,.5],["home","goal",.99,.5],["away","safe",.5,.5],["away","safe",.55,.4],["away","attack",.38,.3],["away","throwin",.33,.01],["away","danger",.2,.35],["away","corner",.01,.02],["away","danger",.1,.42],["away","shot_on",.07,.5],["home","goalkick",.05,.5],["home","safe",.35,.6],["home","attack",.58,.7],["home","danger",.8,.68]];let Cf=0;const k_=Date.now(),Xl={h:{attacks:41,dangerous:27,onTarget:4,offTarget:3,corners:4},a:{attacks:36,dangerous:19,onTarget:2,offTarget:4,corners:3}};let Aa=0;async function U_(){const s=Cf%Rf.length,[e,t,r,o]=Rf[s],l=e==="home"?Xl.h:Xl.a;Cf++,t==="danger"&&l.dangerous++,t==="attack"&&l.attacks++,t==="corner"&&l.corners++,t==="shot_on"&&l.onTarget++,t==="shot_off"&&l.offTarget++,t==="goal"&&Rf[s-1][1]!=="goal"&&Aa++;const u=1380+Math.floor((Date.now()-k_)/1e3),f=Date.now();(Aa>3||u>2640)&&setTimeout(()=>location.reload(),9e3);const h=Array.from({length:Aa},(d,g)=>({id:"g"+g,minute:24+g,kind:"goal",side:"home"}));return{status:"live",phase:"normal",pens:null,minute:Math.floor(u/60),added:null,seen:!0,serverNow:f,weather:null,frame:{at:f,ball:{x:r,y:o},action:{side:e,kind:t},seq:"s"+Cf,minute:Math.floor(u/60),second:u%60,ticking:!0,ss:Aa+"-0",home:{color:"#1D4ED8",goals:Aa,possession:56,yellow:1,red:0,...Xl.h},away:{color:"#F4F4F5",goals:0,possession:44,yellow:2,red:0,...Xl.a},events:h,marks:[]}}}const ot=52.5,Mt=34,Nn=7.32*1.35,si=2.44*1.55,bs={corner:7,freekick:8,restart:4.5,throwin:3.5,goalkick:4,penalty:9,var:8},jl=ot-11,yt=(s,e,t)=>Math.max(e,Math.min(t,s)),an=s=>s==="home"?"away":"home",Pt=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z);function F_(s){const e=String(s??"").split(/[-\s]+/).map(l=>Number(l)).filter(l=>Number.isInteger(l)&&l>0&&l<=6),t=e.length>=2&&e.reduce((l,u)=>l+u,0)===10?e:[4,4,2],r=[[.04,.5]],o=t.length;return t.forEach((l,u)=>{const f=.2+u/Math.max(1,o-1)*.5;for(let h=0;h<l;h++){const d=l===1?.5:.12+h/(l-1)*.76;r.push([f+(l>=4&&(h===0||h===l-1)?.03:0),d])}}),r.slice(0,11)}class O_{constructor(e,t){this.players=[],this.ball={x:0,z:0,y:.62,holder:null},this.fly=null,this.possession="home",this.homeRight=!0,this.mode="live",this.stopped=!1,this.danger=0,this.special=null,this.ref={x:0,z:-6,vx:0,vz:0,run:null,sprint:!1,ph:0,signal:null},this.clock=0,this.setAt=0,this.setMin=0,this.pen=null,this.lastPenAt=-1e9,this.penShotAt=0,this.scuffle=new Set,this.passRun=0,this.setTeam="home",this.call=null,this.fx=[],this.score=[0,0],this.callN=0,this.queue=[],this.task=null,this.lastSeq="",this.seenEvents=new Set,this.dirScore=0,this.lastHalfMinute=0,this.primed=!1,this.placed=!1,this.wallKeys=new Set,this.goalsShown=0,this.goalEvents=0,this.block={home:.4,away:.4},this.clearRuns=[],this.anchor=null,this.idle=!1,this.shootout=null,this.kicksShown=-1,this.kicks=[],this.kicksSeen={n:0,h:0,a:0,bySeq:!0},this.kickCount={home:0,away:0},this.kickSide="home",this.recent=[],this.room=[],this.marks=new Map,this.marksAt=-1,this.carrier=null,this.ready=null,this.preparing=!1,this.live=null,this.realTalk=!1,this.lastDangerSay=-1e9,this.lastDangerSide=null,this.lastReal=null,this.ghost=!!(t!=null&&t.ghost),this.anonymous=this.ghost||!!(t!=null&&t.anonymous);for(const r of["home","away"]){const o=F_(r==="home"?e==null?void 0:e.homeFormation:e==null?void 0:e.awayFormation),l=(r==="home"?e==null?void 0:e.home:e==null?void 0:e.away)??[];o.forEach((u,f)=>{const h=l[f],[d,g]=this.toW(r,u[0]*.5,u[1]);this.players.push({key:`${r}${f}`,side:r,i:f,gk:f===0,num:(h==null?void 0:h.num)||String(f===0?1:f+1),name:(h==null?void 0:h.name)||"",base:u,x:d,z:g,vx:0,vz:0,run:null,sprint:!1,ph:(f*1.7+(r==="home"?0:.9))%6.28,tilt:0,show:0,off:!1})})}}attacksRight(e){return e==="home"?this.homeRight:!this.homeRight}sideX(e){return this.mode==="pens"||this.attacksRight(e)?1:-1}toW(e,t,r){const o=e==="home"?this.homeRight:!this.homeRight;return[((o?t:1-t)-.5)*2*ot,((o?r:1-r)-.5)*2*Mt]}toT(e,t,r){const o=t/(2*ot)+.5,l=r/(2*Mt)+.5;return(e==="home"?this.homeRight:!this.homeRight)?[o,l]:[1-o,1-l]}squad(e){return this.players.filter(t=>t.side===e&&!t.off)}gkOf(e){return this.players.find(t=>t.side===e&&t.gk)}say(e,t,r,o=2600){this.ghost&&!this.realTalk&&this.mode!=="pens"||(this.call={kind:e,side:t,name:this.anonymous?void 0:r,ttl:o,n:++this.callN})}sayReal(e,t,r=2600){if(e==="danger"&&this.lastDangerSide===t&&this.clock-this.lastDangerSay<8)return;e==="danger"&&(this.lastDangerSay=this.clock,this.lastDangerSide=t);const o=e==="corner"||e==="penalty"||e==="offside"||e==="yellow"||e==="red"||e==="sub";o&&this.lastReal&&this.lastReal.kind===e&&this.lastReal.side===t&&this.clock-this.lastReal.at<5||(o&&(this.lastReal={kind:e,side:t,at:this.clock}),this.realTalk=!0,this.say(e,t,void 0,r),this.realTalk=!1)}learnDirection(e,t,r){if(!e)return;let o=0;const l=f=>(e==="home"?f:!f)?1:-1;if((t==="danger"||t==="shot_on"||t==="shot_off"||t==="shot"||t==="goal")&&(r>.68||r<.32)?(o=l(r>.5),t!=="danger"&&(r>.8||r<.2)&&(o*=2)):t==="goalkick"&&(r>.85||r<.15)&&(o=l(r<.5)),!o)return;const u=Math.abs(o)===2&&Math.abs(this.dirScore)<=2;this.dirScore=yt(u?o>0?Math.max(this.dirScore+o,2):Math.min(this.dirScore+o,-2):this.dirScore+o,-4,4),this.dirScore>=2&&!this.homeRight&&this.flip(!0),this.dirScore<=-2&&this.homeRight&&this.flip(!1)}flip(e){if(this.homeRight!==e){this.homeRight=e;for(const t of this.players)t.x=-t.x,t.z=-t.z}}ingest(e,t,r){var u,f,h;const o=this.mode;if(this.mode=t,t==="pens"&&o!=="pens"&&this.enterShootout(this.primed&&o!=="pre"),o==="pens"&&t!=="pens"){try{(u=this.task)==null||u.return()}catch{}this.task=null,this.carrier=null,this.ready=null,this.preparing=!1;for(const d of this.players)d.run=null,d.sprint=!1,d.tilt=0;this.ref.run=null,this.ref.signal=null}if(this.takeShootout(r??null),t==="live"&&o==="ht"?(this.flip(!this.homeRight),this.dirScore=this.homeRight?1:-1,this.task=this.kickoffTask(this.possession),this.idle=!1):t==="live"&&o==="pre"&&((e==null?void 0:e.minute)??0)<=1&&(this.task=this.kickoffTask("home"),this.idle=!1),!e)return;if(this.goalEvents=e.events.filter(d=>d.kind==="goal").length,e.ss){const d=/^(\d+)-(\d+)$/.exec(e.ss);d&&(this.score=[Number(d[1]),Number(d[2])])}this.primed?this.goalsShown=Math.min(this.goalsShown,Math.max(this.goalEvents,this.score[0]+this.score[1])):this.goalsShown=Math.max(this.goalEvents,this.score[0]+this.score[1]);for(const d of e.events)if(!(d.kind==="var"||this.seenEvents.has(d.id))&&(this.seenEvents.add(d.id),!(!this.primed||!d.side)&&(d.kind==="corner"?this.queue.push({x:NaN,z:NaN,kind:"corner_evt",side:d.side}):d.kind==="offside"?this.queue.push({x:NaN,z:NaN,kind:"offside_evt",side:d.side}):d.kind==="yellow"||d.kind==="red"?this.queue.push({x:NaN,z:NaN,kind:d.kind,side:d.side}):d.kind==="sub"?this.say("sub",d.side):d.kind==="goal"?this.queue.push({x:NaN,z:NaN,kind:"goal_evt",side:d.side}):d.kind==="penalty"&&this.queue.push({x:NaN,z:NaN,kind:"penalty_evt",side:d.side}),this.ghost))){const _={corner:"corner",offside:"offside",yellow:"yellow",red:"red",sub:"sub",penalty:"penalty"}[d.kind];_&&this.sayReal(_,d.side,_==="red"||_==="penalty"?4200:3e3)}for(const d of e.events)d.kind!=="var"||this.seenEvents.has(`var:${d.id}`)||(this.seenEvents.add(`var:${d.id}`),this.primed&&this.queue.push({x:NaN,z:NaN,kind:"var_evt",side:d.side}),this.primed&&this.ghost&&this.sayReal("var",null,4e3));if(t==="pens"){this.primed=!0,this.queue=this.queue.filter(d=>d.kind==="yellow"||d.kind==="red").slice(-2);return}const l=e.minute??0;if(l>0&&(this.lastHalfMinute=l),this.stopped=t==="live"&&!e.ticking&&this.primed,e.ball&&e.seq!==this.lastSeq){this.lastSeq=e.seq;const d=yt((e.ball.x-.5)*2*ot,-ot-1,ot+1),g=yt((e.ball.y-.5)*2*Mt,-Mt-1,Mt+1),_=((f=e.action)==null?void 0:f.kind)??"safe",m=((h=e.action)==null?void 0:h.side)??null;if(this.learnDirection(m,_,e.ball.x),this.live={side:m,kind:_,x:d,z:g,seq:e.seq},this.ghost&&this.placed){const M={danger:"danger",shot_on:"shot",shot:"shot",shot_off:"wide",goal:"goal",corner:"corner",freekick:"freekick",freekick_danger:"freekick",goalkick:"goalkick",throwin:"throwin",penalty:"penalty"}[_];M&&this.sayReal(M,m,M==="goal"?4500:M==="penalty"?4200:2600)}if(!this.placed){this.placed=!0,this.ball.x=d,this.ball.z=g,m&&(this.possession=m),this.primed=!0;for(const y of["home","away"]){const[M]=this.toT(y,d,g);this.block[y]=this.possession===y?.3+.48*M:.14+.46*M}for(const y of this.players){const[M,E]=this.target(y);y.x=M,y.z=E}return}this.queue.push({x:d,z:g,kind:_,side:m}),this.queue.length>6&&this.queue.splice(0,this.queue.length-6)}this.primed=!0}offsideLine(e){const t=this.squad(an(e)).map(r=>1-this.toT(an(e),r.x,r.z)[0]).sort((r,o)=>o-r);return Math.max(.5,t[1]??.5)}target(e){if(e.run)return e.run;const t=e.side,r=this.possession===t,[o,l]=this.toT(t,this.ball.x,this.ball.z),[u,f]=e.base;if(this.mode==="pens"){if(e.gk)return t!==this.kickSide?[ot-.6,0]:[ot-19,t==="home"?-15:15];const g=this.squad(t).filter(_=>!_.gk).indexOf(e);return[0,(t==="home"?-1:1)*(.9+Math.max(0,g)*1.25)]}if(this.mode==="pre"||this.mode==="ht"||this.mode==="ended"){if(this.mode==="pre")return this.toW(t,.03+u*.44,f);const g=e.i;return[(t==="home"?-1:1)*(5+g*2.4),Mt+3.5]}if(this.special==="penalty"&&this.pen){if(e.gk)return t===this.pen.side?this.toW(t,.06,.5):this.toW(t,.008,.5);const g=t===this.pen.side,_=(e.i*37+(g?0:19))%100,[m,y]=[.8+_%3*.012,.22+_/100*.56];return g?this.toW(t,m,y):this.toW(t,1-m,1-y)}if(e.gk){const g=.015+yt((o-.1)*.08,0,.06),_=.5+yt((l-.5)*.25,-.06,.06);return this.toW(t,g,_)}let h,d;if(this.special==="kickoff")h=Math.min(.47,u*.62),d=f;else if(this.special==="corner"||this.special==="freekick"){const g=u>.15;this.setTeam===t?(h=g?.85+e.i*37%9/100:u>.5?.66:.5,d=g?.32+e.i*53%36/100:f):(h=g?.05+e.i*29%10/100:.28,d=g?.32+e.i*41%36/100:f)}else{const g=this.block[t],_=r?.62:.34;if(h=g+(u-.45)*_,d=.5+(f-.5)*(r?1:.58)+(l-.5)*(r?.2:.46),r){const m=Math.max(this.offsideLine(t),o);h=Math.min(h,m-.012,.9)}else{h=Math.min(Math.max(h,.06),Math.max(.12,o+.02));const m=this.marks.get(e);if(m){const[y,M]=this.toT(t,m.x,m.z),E=y-.028,x=M+(.5-M)*.06;h=h+(E-h)*.6,d=d+(x-d)*.6}}}return this.toW(t,yt(h,.02,.98),yt(d,.04,.96))}nearest(e,t,r,o={}){let l=null,u=1e9;for(const f of this.squad(e)){if(!o.gk&&f.gk||f===o.not)continue;const h=Math.hypot(f.x-t,f.z-r);h<u&&(u=h,l=f)}return l??this.squad(e)[1]}pickReceiver(e,t,r,o={}){let l=null,u=1e9;for(const f of this.squad(e)){if(f.off||!o.gk&&f.gk||f===o.not)continue;let h=0;for(const g of this.squad(an(e)))!g.off&&Math.hypot(g.x-f.x,g.z-f.z)<3&&(h+=3);const d=Math.hypot(f.x-t,f.z-r)+(this.recent.slice(0,2).includes(f)?7:0)+h;d<u&&(u=d,l=f)}return l??this.nearest(e,t,r,o)}makeRoom(e,t,r){let o=null,l=9;for(const u of this.players){if(u===e||u.gk||u.off||u.run||u===this.ball.holder)continue;const f=Math.hypot(u.x-t,u.z-r);if(u.side===e.side&&f<5){const h=Math.atan2(u.z-r,u.x-t)||(u.i%2?1.2:-1.2);u.run=[yt(t+Math.cos(h)*8,-ot+2,ot-2),yt(r+Math.sin(h)*8,-Mt+1.5,Mt-1.5)],this.room.push(u)}else u.side!==e.side&&f<l&&(l=f,o=u)}if(o){const u=this.sideX(e.side);o.run=[yt(t+u*2.2,-ot+1,ot-1),yt(r+(o.z>r?1.4:-1.4),-Mt+1,Mt-1)],this.room.push(o)}}*leadRun(e,t,r,o,l){e.run=[t,r],e.sprint=!0;const u=Math.hypot(e.x-t,e.z-r)/8.5-o,f=yt(u,.25,Math.max(.25,l));yield*this.wait(f)}*carryTo(e,t,r,o=12){this.fly=null,this.ball.holder=null;try{e.sprint=!0;let l=0;for(;Pt(e,this.ball)>1.3&&l<o;)e.run=[this.ball.x,this.ball.z],l+=yield;this.hold(e),this.carrier=e,e.sprint=Math.hypot(t-e.x,r-e.z)>15;const u=Math.atan2(r-e.z,t-e.x);e.run=[t-Math.cos(u)*.7,r-Math.sin(u)*.7];let f=0;for(;Math.hypot(this.ball.x-t,this.ball.z-r)>.9&&f<o;)f+=yield}finally{this.carrier=null,e.run=null,e.sprint=!1}this.ball.x=t,this.ball.z=r,this.ball.y=.62}arrival(e,t,r,o){return yt(Math.max(o,Math.hypot(e.x-t,e.z-r)/8-.05),o,2.6)}flyTo(e,t,r,o,l,u){const h=Math.hypot(e-this.ball.x,t-this.ball.z)/(u==="shot"||u==="net"?38:32);this.fly={fx:this.ball.x,fz:this.ball.z,fy:this.ball.y,x:e,z:t,y:r,t:0,dur:Math.max(.15,o,h),arc:l,kind:u},this.ball.holder=null}hold(e){e&&(this.passRun=e.side===this.possession&&this.ball.holder!==e?this.passRun+1:0),e&&this.recent[0]!==e&&(this.recent=[e,...this.recent.filter(t=>t!==e)].slice(0,3));for(const t of this.room.splice(0))t!==e&&(t.run=null);this.ball.holder=e,this.fly=null,e&&(this.possession=e.side)}beginSet(e){this.setAt=this.clock,this.setMin=e}refTo(e,t,r=!0){const o=Math.atan2(t-this.ref.z,e-this.ref.x);this.ref.run=[yt(e-Math.cos(o)*2.2,-ot-2,ot+2),yt(t-Math.sin(o)*2.2,-Mt-2,Mt+2)],this.ref.sprint=r}*refReach(e){let t=0;for(;this.ref.run&&Math.hypot(this.ref.x-this.ref.run[0],this.ref.z-this.ref.run[1])>1&&t<e;)t+=yield}crowd(e,t,r,o=[]){const l=this.players.filter(u=>!u.gk&&!u.off&&u!==this.ball.holder&&!o.includes(u)).sort((u,f)=>Math.hypot(u.x-e,u.z-t)-Math.hypot(f.x-e,f.z-t)).slice(0,r);return l.forEach((u,f)=>{const h=f/l.length*Math.PI*2,d=2.6+f%2*1.6;u.run=[yt(e+Math.cos(h)*d,-ot+1,ot-1),yt(t+Math.sin(h)*d,-Mt+1,Mt-1)],this.scuffle.add(u)}),l}calm(){for(const e of this.scuffle)e.run=null;this.scuffle.clear()}*wait(e){let t=0;for(;t<e;)t+=yield}*landed(){let e=0;for(;this.fly&&e<4;)e+=yield}*reach(e){let t=0;for(;Pt(e,this.ball)>1.5&&t<1.4;)t+=yield}*walk(e,t,r,o){e.run=[t,r];let l=0;for(;Math.hypot(e.x-t,e.z-r)>.9&&l<o;)l+=yield}*openPlay(e,t){const r=e.side??this.possession,o=this.ball.holder,l=Math.hypot(e.x-this.ball.x,e.z-this.ball.z);if(r!==this.possession||!o||o.side!==r){if(l>22){const h=o&&o.side!==r?o:this.nearest(an(r),this.ball.x,this.ball.z);this.hold(h);let d=0;for(;Pt(h,this.ball)>1.5&&d<1.2;)d+=yield;t-=d;const g=this.pickReceiver(r,e.x,e.z),_=yt(l/21,.8,3.2);this.makeRoom(g,e.x,e.z),yield*this.leadRun(g,e.x,e.z,_,Math.min(.8,t*.25));const m=this.arrival(g,e.x,e.z,_);this.flyTo(e.x,e.z,.62,m,Math.min(12,l*.25),"pass"),yield*this.wait(m),yield*this.landed(),g.run=null,g.sprint=!1,this.hold(g);return}const u=this.nearest(r,this.ball.x,this.ball.z);let f=0;if(o&&o.side!==r&&!o.gk){u.sprint=!0,o.run=[o.x,o.z];try{for(;Pt(u,this.ball)>2.2&&f<Math.min(3.2,Math.max(1.6,t));)u.run=[this.ball.x,this.ball.z],f+=yield}finally{o.run=null,u.run=null,u.sprint=!1}t-=f}if(o&&o.side!==r&&!o.gk&&Pt(u,this.ball)<=2.5){const h=this.ball.x-u.x,d=this.ball.z-u.z,g=Math.hypot(h,d)||1;u.tilt=(d>=0?1:-1)*.85,o.tilt=(d>=0?-1:1)*.45,this.fx.push({type:"tackle",side:r,x:this.ball.x,z:this.ball.z}),this.flyTo(yt(this.ball.x+h/g*2.2,-ot+.5,ot-.5),yt(this.ball.z+d/g*2.2,-Mt+.5,Mt-.5),.62,.3,.25,"loose"),this.possession=r;try{yield*this.wait(.32),yield*this.landed()}finally{u.tilt=0,o.tilt=0}this.hold(u),t-=.32}else{this.hold(u);let h=0;for(;Pt(u,this.ball)>1.5&&h<Math.min(1.6,t*.45);)h+=yield;t-=h}}yield*this.route(this.ball.holder,e,t)}passRisk(e,t,r){let o=0;const l=this.ball.x,u=this.ball.z,f=Math.hypot(t-l,r-u)||1;for(const h of this.squad(an(e))){if(h.off)continue;const d=Math.hypot(h.x-t,h.z-r);d<2?o+=7:d<4&&(o+=3);const g=((h.x-l)*(t-l)+(h.z-u)*(r-u))/(f*f);if(g>.12&&g<.88){const _=l+(t-l)*g,m=u+(r-u)*g;Math.hypot(h.x-_,h.z-m)<2.2&&(o+=10)}}return o}bestOutlet(e,t,r={}){const o=e.side,l=this.toT(o,this.ball.x,this.ball.z)[0]<.25,u=Math.hypot(t.x-this.ball.x,t.z-this.ball.z);let f=null,h=1e9;for(const d of this.squad(o)){if(d===e||d.off||d.gk&&!l)continue;const g=Pt(d,this.ball);if(g<(r.minD??7)||g>(r.maxD??30))continue;const _=Math.atan2(t.z-d.z,t.x-d.x),m=yt(d.x+Math.cos(_)*1.5,-ot+2,ot-2),y=yt(d.z+Math.sin(_)*1.5,-Mt+1.5,Mt-1.5),E=-(u-Math.hypot(t.x-m,t.z-y))*1.2+this.passRisk(o,m,y)+(this.recent[1]===d?9:0)+g*.15;E<h&&(h=E,f={p:d,x:m,z:y})}return f&&h<14?f:null}*passTo(e,t,r,o){const l=this.sideX(e.side);yield*this.reach(e),yield*this.walk(e,e.x+l*1.2,e.z+(o-e.z)*.05,.25),e.run=null;const u=Math.hypot(r-this.ball.x,o-this.ball.z),f=u>34,h=yt(u/(f?20:25),.35,1.7);this.makeRoom(t,r,o),u>16?yield*this.leadRun(t,r,o,h,.8):(t.run=[r,o],t.sprint=u>12);const d=this.arrival(t,r,o,h);this.flyTo(r,o,.62,d,f?Math.min(7,u*.16):.05,"pass"),yield*this.wait(d),yield*this.landed(),t.run=null,t.sprint=!1,this.hold(t)}*dribble(e,t,r,o){yield*this.reach(e),e.sprint=!1,yield*this.walk(e,t,r,o),e.run=null}*route(e,t,r){let o=e;const l={x:t.x,z:t.z};let u=r;for(let f=0;f<4&&u>.4;f++){const h=Math.hypot(l.x-this.ball.x,l.z-this.ball.z);if(h<3)return;const d=this.clock;if(h<12&&this.passRisk(o.side,l.x,l.z)<12){yield*this.dribble(o,l.x,l.z,Math.max(.8,Math.min(u,h/5)));return}if(h<30||f===3||u<1.4){const _=this.pickReceiver(o.side,l.x,l.z,{not:o,gk:this.toT(o.side,l.x,l.z)[0]<.18});yield*this.passTo(o,_,l.x,l.z);return}const g=this.bestOutlet(o,l);if(g)yield*this.passTo(o,g.p,g.x,g.z),o=g.p;else{const _=Math.atan2(l.z-o.z,l.x-o.x);yield*this.dribble(o,yt(o.x+Math.cos(_)*8,-ot+2,ot-2),yt(o.z+Math.sin(_)*8,-Mt+1.5,Mt-1.5),1.6)}u-=this.clock-d}if(Math.hypot(l.x-this.ball.x,l.z-this.ball.z)>3){const f=this.pickReceiver(o.side,l.x,l.z,{not:o});yield*this.passTo(o,f,l.x,l.z)}}*keepBall(){const e=this.ball.holder;if(yield*this.wait(.35+Math.random()*.4),!e||e!==this.ball.holder||e.side!==this.possession)return;yield*this.reach(e);const t=e.side,r=this.sideX(t),o=this.anchor&&Math.hypot(this.anchor.x-this.ball.x,this.anchor.z-this.ball.z)<20?this.anchor:{x:this.ball.x,z:this.ball.z},l=this.toT(t,this.ball.x,this.ball.z)[0]<.3,u=this.squad(t).filter(g=>g!==e&&(!g.gk||l)).map(g=>({p:g,d:Pt(g,this.ball)})).filter(g=>g.d>5&&g.d<18&&Math.hypot(g.p.x-o.x,g.p.z-o.z)<16).sort((g,_)=>g.d-_.d);if(!u.length)return;const f=u.filter(g=>!this.recent.slice(0,2).includes(g.p)),h=(f.length?f:u).filter(g=>this.passRisk(t,g.p.x,g.p.z)<12);if(!h.length){const g=this.nearest(an(t),e.x,e.z),_=Math.atan2(e.z-g.z,e.x-g.x);yield*this.dribble(e,yt(e.x+Math.cos(_)*1.5,-ot+3,ot-3),yt(e.z+Math.sin(_)*1.5,-Mt+2,Mt-2),.8);return}const d=h[Math.floor(Math.random()*Math.min(2,h.length))].p;try{yield*this.walk(e,e.x+r*1.2,e.z,.22),e.run=null;const g=yt(d.x+r*.8,-ot+2,ot-2),_=yt(d.z,-Mt+1.5,Mt-1.5),m=Math.hypot(g-this.ball.x,_-this.ball.z),y=yt(m/26,.3,.9);d.run=[g,_],this.flyTo(g,_,.62,y,.05,"pass"),yield*this.wait(y),yield*this.landed()}finally{e.run=null,d.run=null,this.ball.holder||this.hold(d)}}*shotTask(e,t,r){const o=this.sideX(e),l=o*ot;let u=this.ball.holder&&this.ball.holder.side===e?this.ball.holder:this.nearest(e,this.ball.x,this.ball.z);if(r&&(u=this.nearest(e,r.x,r.z),Math.hypot(r.x-this.ball.x,r.z-this.ball.z)>.5&&(yield*this.carryTo(u,r.x,r.z,6)),yield*this.walk(u,r.x-o*1.4,r.z,2.5)),!r){if(Pt(u,this.ball)>1.5){u=this.nearest(e,this.ball.x,this.ball.z),u.sprint=!0;let E=0;for(;Pt(u,this.ball)>1.5&&E<4;)u.run=[this.ball.x,this.ball.z],E+=yield;u.run=null,u.sprint=!1}for(const M of this.squad(an(e))){if(M.gk||Pt(M,this.ball)>2.2)continue;const E=Math.atan2(M.z-this.ball.z,M.x-this.ball.x);M.run=[this.ball.x+Math.cos(E)*3,this.ball.z+Math.sin(E)*3],this.clearRuns.push(M)}}if(this.hold(u),yield*this.reach(u),!r&&Pt(u,this.ball)>1.5){let M=0;for(;Pt(u,this.ball)>1.5&&M<2;)u.run=[this.ball.x,this.ball.z],M+=yield;u.run=null}for(const M of this.clearRuns.splice(0))M.run=null;const f=t!=="shot_off",h=t==="goal",d=f?(Math.random()<.5?-1:1)*(Nn*.15+Math.random()*Nn*.22):(Math.random()<.5?-1:1)*(Nn/2+1.8),g=f?.6+Math.random()*(si*.6):1.4,_=Math.abs(l-this.ball.x),m=yt(_/30,.45,1),y=this.gkOf(an(e));if(this.fx.push({type:"shot",side:e,onTarget:f,x:this.ball.x,z:this.ball.z,name:u.name}),u.show=2,h||this.say(f?"shot":"wide",e,u.name,2200),f&&!h?(y.run=[l-o*.9,d],y.tilt=Math.sign(d-y.z)||1):h&&(y.run=[l-o*1.2,d*.3],y.tilt=-Math.sign(d)*.6||.6),this.flyTo(l,d,g,m,_>20?2.2:.9,"shot"),yield*this.wait(m),yield*this.landed(),h){this.goalsShown++,this.flyTo(l+o*2,d*.9,g*.6,.22,0,"net"),this.fx.push({type:"goal",side:e,name:u.name}),this.say("goal",e,u.name,4500),yield*this.wait(.25),y.run=null,y.tilt=0,this.special="celebrate",u.run=[o*(ot-4),(u.z>0?1:-1)*(Mt-4)];for(const M of this.squad(e))M!==u&&!M.gk&&(M.run=[o*(ot-6)+(Math.random()-.5)*5,(u.z>0?1:-1)*(Mt-7)+(Math.random()-.5)*6]);u.show=6,yield*this.wait(4.2);for(const M of this.players)M.run=null;this.special=null,yield*this.kickoffTask(an(e));return}if(f){this.fx.push({type:"save",side:an(e),name:y.name}),this.say("save",an(e),y.name,2200),this.flyTo(y.x,y.z,1.1,.18,0,"loose"),yield*this.wait(.2),yield*this.landed(),this.hold(y),y.run=null,y.tilt=0;return}this.flyTo(l+o*5,d*1.2,g*.7,.35,.4,"loose"),yield*this.wait(.4),yield*this.landed(),y.run=null,y.tilt=0}enterShootout(e){var o;try{(o=this.task)==null||o.return()}catch{}this.task=null,this.carrier=null,this.idle=!1,this.queue.length=0,this.special=null,this.pen=null,this.stopped=!1,this.calm(),this.wallKeys.clear(),this.clearRuns.length=0;for(const l of this.players)l.run=null,l.sprint=!1,l.tilt=0;this.ref.run=null,this.ref.signal=null,this.hold(null),this.ball.x=jl,this.ball.z=0,this.ball.y=.62,this.kicks=[],this.ready=null,this.preparing=!1,this.kicksShown=e?0:-1;const t=this.shootout,r=(t==null?void 0:t.seq)??[];this.kicksSeen=t?{n:r.length||t.h+t.a,h:t.h,a:t.a,bySeq:r.length>0}:{n:0,h:0,a:0,bySeq:!0},this.kickCount={home:r.filter(l=>l.side==="h").length||((t==null?void 0:t.h)??0),away:r.filter(l=>l.side==="a").length||((t==null?void 0:t.a)??0)},e&&this.say("shootout",null,void 0,5e3)}takeShootout(e){if(this.shootout=e,this.mode!=="pens")return;const t=(e==null?void 0:e.seq)??[],r=t.length>0,o=r?t.length:((e==null?void 0:e.h)??0)+((e==null?void 0:e.a)??0);if(e){if(this.kicksShown>=0&&this.kicksSeen.n>0&&r!==this.kicksSeen.bySeq&&o>0){this.kicksSeen={n:o,h:e.h,a:e.a,bySeq:r};return}if(this.kicksShown<0){this.kicksShown=o,this.kicksSeen={n:o,h:e.h,a:e.a,bySeq:r},this.kickCount={home:t.filter(u=>u.side==="h").length||e.h,away:t.filter(u=>u.side==="a").length||e.a};const l=t[t.length-1];l&&(this.kickSide=l.side==="h"?"away":"home");return}if(t.length)for(let l=this.kicksSeen.n;l<t.length;l++)this.kicks.push({side:t[l].side==="h"?"home":"away",ok:t[l].ok});else{for(let l=this.kicksSeen.h;l<e.h;l++)this.kicks.push({side:"home",ok:!0});for(let l=this.kicksSeen.a;l<e.a;l++)this.kicks.push({side:"away",ok:!0})}this.kicksSeen={n:Math.max(this.kicksSeen.n,o),h:e.h,a:e.a,bySeq:r},this.kicks.length>2&&this.kicks.splice(0,this.kicks.length-2),this.kicks[0]&&!this.task&&(this.kickSide=this.kicks[0].side)}}takerOf(e){const t=this.squad(e).filter(r=>!r.gk).sort((r,o)=>o.base[0]-r.base[0]);return t[this.kickCount[e]%Math.max(1,t.length)]??this.nearest(e,jl,0)}*prepareKick(e){const t=jl;yield*this.landed();const r=this.takerOf(e);let o=!1;try{Math.hypot(this.ball.x-t,this.ball.z)>.5&&(yield*this.carryTo(r,t,0,10)),yield*this.walk(r,t-2.6,.4,6),o=!0}finally{o||(r.run=null)}r.run=[t-2.6,.4],this.ready=r}*shootoutKick(e){var M;const t=jl;this.kickSide=e.side,yield*this.landed();const r=this.ready&&this.ready.side===e.side?this.ready:null;this.ready&&!r&&(this.ready.run=null),this.ready=null;const o=r??this.takerOf(e.side);this.kickCount[e.side]++,r||(Math.hypot(this.ball.x-t,this.ball.z)>.5&&(yield*this.carryTo(o,t,0,8)),yield*this.walk(o,t-2.6,.4,6)),this.say("penTaker",e.side,o.name,3e3),o.show=7,yield*this.wait(.5);const l=this.gkOf(an(e.side));yield*this.walk(o,t-.7,0,1.2);let u=0;for(;Pt(o,this.ball)>1.1&&u<3;)o.run=[t-.6,0],u+=yield;const f=Math.random()<.5?-1:1,h=f*(Nn*.18+Math.random()*Nn*.2),d=!e.ok&&Math.random()<.6,g=!e.ok&&!d,_=g?f*(Nn/2+1.4):h,m=g&&Math.random()<.5?si+1:.6+Math.random()*si*.5,y=d?h:-f*Nn*.3;l.run=[ot-.9,y],l.tilt=Math.sign(y)||1,l.sprint=!0,this.fx.push({type:"shot",side:e.side,onTarget:!g,x:t,z:0,name:o.name}),this.flyTo(ot,_,m,.65,.5,"shot"),yield*this.wait(.65),yield*this.landed(),e.ok?(this.flyTo(ot+2,_*.9,m*.6,.22,0,"net"),this.fx.push({type:"goal",side:e.side,name:o.name}),this.say("penScored",e.side,o.name,3200),o.run=[t-7,e.side==="home"?-4:4]):d?(this.fx.push({type:"save",side:an(e.side),name:l.name}),this.say("penSaved",an(e.side),l.name,3200),this.flyTo(ot-5,y*1.5,.62,.4,.9,"loose")):(this.say("penMissed",e.side,o.name,3200),this.flyTo(ot+5,_*1.2,m*.7,.35,.4,"loose")),yield*this.wait(2.4),l.run=null,l.tilt=0,l.sprint=!1,o.run=null,this.kicksShown++,this.kickSide=((M=this.kicks[0])==null?void 0:M.side)??an(e.side)}*kickoffTask(e){if(this.special="kickoff",this.anchor={x:0,z:0},this.possession=e,Math.hypot(this.ball.x,this.ball.z)>1){const o=this.gkOf(e);this.fly=null,this.ball.holder=null;let l=0;for(;Pt(o,this.ball)>1.4&&l<4;)o.run=[this.ball.x,this.ball.z],l+=yield;o.run=null,this.flyTo(0,0,.62,yt(Math.hypot(this.ball.x,this.ball.z)/30,.8,1.8),1.5,"pass")}else this.ball.holder=null;const t=this.squad(e).filter(o=>!o.gk).sort((o,l)=>l.base[0]-o.base[0])[0]??this.gkOf(e);t.run=[-this.sideX(e)*.6,-.6],this.say("kickoff",e,void 0,1800),yield*this.landed();let r=0;for(;r<10&&(r<2.5||!this.linedUp(t));)r+=yield;t.run=null,this.special=null,this.hold(t)}linedUp(e){return this.players.every(t=>t===e||t.off||Math.hypot(t.x-this.target(t)[0],t.z-this.target(t)[1])<3)}*ballOut(e,t,r){if(Math.hypot(this.ball.x-t,this.ball.z-r)<3)return;this.ball.holder=null,yield*this.landed();const o=this.nearest(e,this.ball.x,this.ball.z),l=this.nearest(an(e),this.ball.x,this.ball.z),u=Pt(o,this.ball)<=10||Pt(o,this.ball)<=Pt(l,this.ball)?o:l;u.sprint=!0;let f=0;for(;Pt(u,this.ball)>1.5&&f<4;)u.run=[this.ball.x,this.ball.z],f+=yield;u.run=null,u.sprint=!1;const h=Math.hypot(t-this.ball.x,r-this.ball.z);this.flyTo(t,r,.62,yt(h/26,.4,1.5),Math.min(4,h*.12),"loose"),yield*this.landed()}*cornerTask(e){this.releasePrevious();const t=this.sideX(e),r=(this.ball.z>=0?1:-1)*(Mt-.4);this.special="corner",this.setTeam=e,this.possession=e,this.beginSet(bs.corner),this.say("corner",e,void 0,4200);const[o,l]=this.toW(e,.8,r>0?.3:.7);this.refTo(o,l,!1);const u={x:t*(ot+1.2),z:yt(this.ball.z*.6+Math.sign(r)*8,-Mt+2,Mt-2)},f=this.squad(e).filter(h=>!h.gk&&h.base[0]>.5).sort((h,d)=>Pt(h,u)-Pt(d,u))[0]??this.nearest(e,u.x,u.z);f.show=5,f.run=[u.x-t*1.5,u.z],f.sprint=!0,yield*this.ballOut(an(e),u.x,u.z),yield*this.carryTo(f,t*(ot-.4),r),yield*this.walk(f,this.ball.x-t*1.3,r-Math.sign(r)*1.1,6),this.hold(f)}*setPieceTask(e,t,r,o,l=!1){this.releasePrevious();const u=this.sideX(e);if(this.special=t==="freekick"?"restart":t,this.fly=null,this.ball.holder=null,this.possession=e,t==="goalkick"){this.beginSet(bs.goalkick);const[y,M]=this.toW(e,.05,.5+(o>=0?.07:-.07)),E=this.gkOf(e);this.say("goalkick",e,void 0,2600),yield*this.ballOut(an(e),-u*(ot+1.2),yt(this.ball.z*.7,-Mt+4,Mt-4)),yield*this.carryTo(E,y,M),yield*this.walk(E,y-u*1.2,M,3),this.hold(E);return}if(t==="throwin"){this.beginSet(bs.throwin);const y=(o>=0?1:-1)*(Mt+.3),M=this.nearest(e,r,y);this.say("throwin",e,void 0,2400),yield*this.ballOut(an(e),yt(this.ball.x,-ot+2,ot-2),(o>=0?1:-1)*(Mt+1.2)),yield*this.carryTo(M,r,y),yield*this.walk(M,r,y+(o>=0?.6:-.6),3),this.hold(M);return}Math.hypot(r-this.ball.x,o-this.ball.z)>1?yield*this.carryTo(this.nearest(e,this.ball.x,this.ball.z),r,o,6):this.hold(null),this.fx.push({type:"whistle",x:r,z:o}),this.ref.signal="whistle",this.refTo(r,o);const f=this.nearest(e,r,o);f.tilt=1.2;const[h]=this.toT(e,r,o),d=u*ot,g=Math.hypot(d-r,o),_=l&&h>.5&&g<45||h>.6&&g<38;this.beginSet(_?bs.freekick:bs.restart),this.say("freekick",e,void 0,4200),yield*this.wait(.6),yield*this.landed(),this.crowd(r,o,_?5:3,[f]),yield*this.wait(_?2.4:1.4),this.calm(),f.tilt=0,this.ref.signal=null;const m=this.squad(e).filter(y=>!y.gk).sort((y,M)=>M.base[0]-y.base[0]-(Pt(M,this.ball)-Pt(y,this.ball))/40)[0]??this.gkOf(e);if(m.show=5,_){this.special="freekick",this.setTeam=e;const y=(d-r)/g,M=-o/g,E=r+y*9.15,x=o+M*9.15;this.refTo(E+M*3,x-y*3,!1);const S=g<24?5:g<32?4:3;this.squad(an(e)).filter(L=>!L.gk).sort((L,H)=>Math.hypot(L.x-E,L.z-x)-Math.hypot(H.x-E,H.z-x)).slice(0,S).forEach((L,H)=>{const z=H-(S-1)/2;L.run=[E-M*z*1.1,x+y*z*1.1],this.wallKeys.add(L.key)}),yield*this.walk(m,r-y*1.8,o-M*1.8,5);const P=this.squad(e).filter(L=>!L.gk&&L!==m).sort((L,H)=>Pt(L,this.ball)-Pt(H,this.ball))[0];P&&(P.run=[r-y*1.6+M*1.4,o-M*1.6-y*1.4],this.wallKeys.add(P.key))}else yield*this.walk(m,r-u*1.4,o,4);this.hold(m)}*penaltyTask(e){this.releasePrevious(),this.calm();const[t,r]=this.toW(e,1-11/105,.5);this.pen={side:e,x:t,z:r},this.lastPenAt=this.clock,this.penShotAt=0,this.special="penalty",this.setTeam=e,this.possession=e,this.beginSet(bs.penalty),this.say("penalty",e,void 0,5e3),this.fx.push({type:"whistle",x:t,z:r}),this.refTo(t-this.sideX(e)*3,r+4),this.ref.signal="penalty",this.fx.push({type:"penaltySpot",x:t,z:r}),yield*this.landed();const o=this.squad(e).filter(l=>!l.gk).sort((l,u)=>u.base[0]-l.base[0])[0]??this.nearest(e,t,r);o.show=6,yield*this.carryTo(o,t,r,8),yield*this.walk(o,t-this.sideX(e)*2.2,r,5),this.hold(o),this.ref.signal=null}*penaltyKick(e){const t=this.pen;if(!t)return;const r=this.sideX(t.side),o=this.ball.holder&&this.ball.holder.side===t.side?this.ball.holder:this.nearest(t.side,t.x,t.z);yield*this.walk(o,t.x-r*.9,t.z,1.2),o.run=null,this.pen=null,this.special=null,this.ref.run=null,e==="miss"&&this.say("penaltyMiss",t.side,o.name,2600),yield*this.shotTask(t.side,e==="goal"?"goal":e==="save"?"shot_on":"shot_off",{x:t.x,z:t.z})}*varTask(){this.releasePrevious(),this.special="var",this.beginSet(bs.var),this.say("var",null,void 0,9e3),this.fx.push({type:"var"}),this.ref.signal="var",this.crowd(this.ball.x,this.ball.z,8),this.refTo(0,Mt+1.6,!1),yield*this.refReach(8)}releasePrevious(){this.ball.holder&&(this.ball.holder.run=null);for(const e of this.players)this.wallKeys.has(e.key)&&(e.run=null);this.wallKeys.clear()}clearSetPiece(){this.ball.holder&&(this.ball.holder.run=null);for(const e of this.players)this.wallKeys.has(e.key)&&(e.run=null);this.wallKeys.clear(),this.calm(),this.special=null,this.pen=null,this.stopped=!1,this.ref.signal=null,this.ref.run=null}*cardTask(e,t){const r=this.nearest(e,this.ball.x,this.ball.z),o=r.run,l={run:this.ref.run,signal:this.ref.signal,sprint:this.ref.sprint};r.show=4,r.run=[r.x,r.z],this.refTo(r.x,r.z),yield*this.refReach(3.5),this.ref.signal=t?"red":"yellow",this.fx.push({type:"card",side:e,red:t,key:r.key,name:r.name,rx:this.ref.x,rz:this.ref.z}),this.say(t?"red":"yellow",e,r.name,3400),yield*this.wait(t?2.8:2),this.ref.signal=l.signal,this.ref.run=l.run,this.ref.sprint=l.sprint,r.run=t?null:o,t&&(r.off=!0,this.ball.holder===r&&this.hold(this.nearest(e,this.ball.x,this.ball.z,{not:r})))}staleSetPiece(){const e=this.special,t=this.clock-this.setAt;if(e==="var"){if(!this.stopped&&t>this.setMin+4){const r=this.pen;this.clearSetPiece(),r&&(this.pen=r,this.special="penalty",this.setTeam=r.side,this.beginSet(2))}return null}return e==="penalty"&&this.pen?t<60?null:this.penaltyKick(this.goalsShown<Math.max(this.goalEvents,this.score[0]+this.score[1])?"goal":"save"):(e==="corner"||e==="freekick"||e==="restart"||e==="throwin"||e==="goalkick")&&t>Math.max(25,this.setMin+15)&&!this.stopped&&this.ball.holder?this.takeSetPiece(this.ball.holder.side,e,null):null}setPieceGate(e){const t=this.special;if(t!=="corner"&&t!=="freekick"&&t!=="restart"&&t!=="throwin"&&t!=="goalkick"&&t!=="penalty"&&t!=="var"||e.kind==="yellow"||e.kind==="red"||e.kind==="var_evt"||(e.kind==="penalty"||e.kind==="penalty_evt")&&t!=="penalty")return"go";const r=e.kind==="goal"||e.kind==="goal_evt"||e.kind==="shot"||e.kind==="shot_on"||e.kind==="shot_off";return this.clock-this.setAt<this.setMin||t==="var"&&this.stopped?"wait":t==="penalty"&&this.pen?e.kind==="goal"||e.kind==="goal_evt"||e.kind==="shot_off"||e.kind==="corner"||e.kind==="corner_evt"||e.kind==="goalkick"?"go":e.kind==="shot_on"||e.kind==="shot"?this.queue.some(o=>o.kind==="goal"||o.kind==="goal_evt")?"go":(this.penShotAt||(this.penShotAt=this.clock),this.clock-this.penShotAt<4?"wait":"go"):this.clock-this.setAt>60||Number.isFinite(e.x)&&Math.hypot(e.x-this.pen.x,e.z-this.pen.z)>16?"go":"drop":r?"go":Number.isFinite(e.x)&&Math.hypot(e.x-this.ball.x,e.z-this.ball.z)<7||e.kind==="corner_evt"&&t==="corner"?"drop":"go"}next(){const e=this.queue[0];if(!e)return null;const t=this.setPieceGate(e);if(t==="wait"||(this.queue.shift(),t==="drop"))return null;const r=e;Number.isFinite(r.x)&&(this.anchor={x:r.x,z:r.z});const o=Math.max(1.2,Math.min(3,2.6-this.queue.length*.5)),l=this.special,u=l==="corner"||l==="freekick"||l==="goalkick"||l==="throwin"||l==="restart",f=this;if(r.kind==="var_evt")return this.varTask();if((r.kind==="yellow"||r.kind==="red")&&r.side)return this.cardTask(r.side,r.kind==="red");if(l==="var"){const g=this.pen;if(this.clearSetPiece(),g)return this.pen=g,this.special="penalty",this.setTeam=g.side,this.beginSet(2),this.queue.unshift(r),null}if(l==="penalty"&&this.pen){const g=this.pen.side,_=this.queue.findIndex(y=>y.kind==="goal"||y.kind==="goal_evt"),m=r.kind==="goal"||r.kind==="goal_evt"&&this.goalsShown<this.goalEvents||_>=0;return _>=0&&this.queue.splice(_,1),m?this.penaltyKick("goal"):r.kind==="shot_off"||r.kind==="goalkick"&&r.side!==g?this.penaltyKick("miss"):r.kind==="corner"||r.kind==="corner_evt"?(function*(){yield*f.penaltyKick("save"),yield*f.cornerTask(g)})():r.kind==="shot_on"||r.kind==="shot"?this.penaltyKick("save"):(function*(){yield*f.penaltyKick("save"),Number.isFinite(r.x)&&(yield*f.openPlay(r,o))})()}function*h(g){var m;u&&(yield*f.takeSetPiece(((m=f.ball.holder)==null?void 0:m.side)??g,l,null));const _=f.sideX(g)*ot;Math.hypot(_-f.ball.x,f.ball.z)>30&&(yield*f.openPlay({x:_-f.sideX(g)*14,z:(Math.random()-.5)*16,kind:"attack",side:g},1.6)),yield*f.shotTask(g,"goal")}if(r.kind==="corner_evt"&&r.side)return this.special==="corner"?null:this.cornerTask(r.side);if(r.kind==="offside_evt"&&r.side)return(function*(){f.fx.push({type:"offside",side:r.side,x:f.ball.x,z:f.ball.z}),f.say("offside",r.side,void 0,2600),yield*f.wait(1.4),yield*f.setPieceTask(an(r.side),"freekick",f.ball.x,f.ball.z)})();if(r.kind==="penalty_evt"&&r.side)return this.special==="penalty"||this.clock-this.lastPenAt<90?null:this.penaltyTask(r.side);if(r.kind==="goal_evt"&&r.side)return this.special==="celebrate"||this.special==="kickoff"||this.goalsShown>=this.goalEvents?null:h(r.side);const d=r.side??this.possession;switch(r.kind){case"goal":return this.goalsShown>=Math.max(this.goalEvents,this.score[0]+this.score[1])?null:h(d);case"shot_on":case"shot":case"shot_off":return(function*(){var M;if(u&&l==="freekick"&&((M=f.ball.holder)==null?void 0:M.side)===d){const E=f.ball.holder,x=f.shotTask(d,r.kind==="shot_off"?"shot_off":"shot_on");let S=x.next(0),D=0;for(;!S.done;){const P=yield;if(D+=P,D>.6&&f.wallKeys.size){for(const L of f.players)f.wallKeys.has(L.key)&&(L.run=null);f.wallKeys.clear(),E&&(E.run=null)}S=x.next(P)}f.special==="freekick"&&f.clearSetPiece(),f.ref.run=null,f.ref.signal=null;return}u&&(yield*f.takeSetPiece(d,l,r));const g=f.sideX(d)*ot,_=Math.hypot(g-r.x,r.z),m=_>32?32/_:1,y={...r,kind:"attack",x:g+(r.x-g)*m,z:r.z*m};Math.hypot(f.ball.x-y.x,f.ball.z-y.z)>6&&(yield*f.openPlay(y,o*.6));for(let E=0;E<2&&Math.hypot(f.ball.x-y.x,f.ball.z-y.z)>6;E++)yield*f.openPlay(y,1.4);yield*f.shotTask(d,r.kind==="shot_off"?"shot_off":"shot_on")})();case"corner":return this.special==="corner"?null:this.cornerTask(d);case"freekick":case"freekick_danger":return this.setPieceTask(d,"freekick",r.x,r.z,r.kind==="freekick_danger");case"goalkick":return this.setPieceTask(d,"goalkick",r.x,r.z);case"throwin":return this.setPieceTask(d,"throwin",r.x,r.z);case"penalty":return this.special==="penalty"||this.clock-this.lastPenAt<90?null:this.penaltyTask(d);default:return(function*(){if(u&&f.ball.holder){yield*f.takeSetPiece(r.side??f.ball.holder.side,l,r);return}r.kind==="danger"&&f.say("danger",d,void 0,1800),yield*f.openPlay(r,o)})()}}*takeSetPiece(e,t,r){var x;const o=this.ball.holder;if(this.clearSetPiece(),!o)return;const l=this.sideX(e);let u,f;if(r&&Number.isFinite(r.x))[u,f]=[r.x,r.z];else if(t==="corner"||t==="freekick")[u,f]=this.toW(e,.9,.5);else{const S=(x=this.squad(e).filter(D=>D!==o&&!D.gk).map(D=>({p:D,d:Pt(D,this.ball)})).filter(D=>D.d>8&&D.d<22).sort((D,P)=>D.d-P.d)[0])==null?void 0:x.p;[u,f]=S?[S.x,S.z]:[yt(this.ball.x+l*12,-ot+3,ot-3),yt(this.ball.z*.7,-Mt+3,Mt-3)]}if((t==="corner"||t==="freekick")&&!((S,D)=>this.toT(e,S,D)[0]>.83&&Math.abs(D)<20)(u,f)){const[S,D]=this.toW(e,.9,.5+yt(f/(2*Mt),-.12,.12)),P=this.nearest(e,S,D,{not:o}),L=this.nearest(an(e),S,D);P.run=[S,D],L.run=[S+l*.8,D+.6];const H=Math.hypot(S-this.ball.x,D-this.ball.z),z=yt(H/17,.8,1.8);if(this.flyTo(S,D,2.4,z,Math.min(9,H*.22),"cross"),yield*this.wait(z),yield*this.landed(),P.run=null,L.run=null,!r||!Number.isFinite(r.x)){this.hold(P);return}const U=r.side??e;if(U===e&&Math.hypot(r.x-this.ball.x,r.z-this.ball.z)>26){const[C,ie]=this.toW(e,.7,yt(.5+this.ball.z/(2*Mt),.25,.75)),G=this.pickReceiver(e,C,ie,{not:P});this.makeRoom(G,C,ie),G.run=[C,ie],G.sprint=!0;const ce=Math.hypot(C-this.ball.x,ie-this.ball.z);this.flyTo(C,ie,.62,yt(ce/20,.6,1.4),Math.min(5,ce*.2),"loose"),yield*this.wait(.6),yield*this.landed(),G.run=null,G.sprint=!1,this.hold(G),yield*this.route(G,r,2.4);return}const Z=this.pickReceiver(U,r.x,r.z);Z.run=[r.x,r.z];const Se=Math.hypot(r.x-this.ball.x,r.z-this.ball.z),w=yt(Se/20,.5,1.6);this.flyTo(r.x,r.z,.62,w,Math.min(6,Se*.18),"loose"),yield*this.wait(w),yield*this.landed(),Z.run=null,this.hold(Z);return}const d=(r==null?void 0:r.side)??o.side,g=this.pickReceiver(d,u,f,{not:o}),_=Math.hypot(u-this.ball.x,f-this.ball.z),m=t==="throwin",y=yt(_/(m?14:17),.6,1.8);this.makeRoom(g,u,f),yield*this.leadRun(g,u,f,y,.7),g.sprint=_>12;const M=m?Math.min(4,1.2+_*.12):_>18?Math.min(9,_*.22):.3,E=this.arrival(g,u,f,y);this.flyTo(u,f,.62,E,M,_>18&&!m?"cross":"pass"),yield*this.wait(E),yield*this.landed(),g.run=null,this.hold(g)}assignMarks(){if(this.marks.clear(),this.mode!=="live"||this.special)return;const e=this.possession,t=an(e),r=this.ball.holder,o=this.squad(e).filter(f=>!f.gk&&!f.off&&f!==r).filter(f=>this.toT(e,f.x,f.z)[0]>.55).filter(f=>!r||Pt(f,r)>6).sort((f,h)=>Pt(f,this.ball)-Pt(h,this.ball)).slice(0,4),l=this.squad(t).filter(f=>!f.gk&&!f.off).sort((f,h)=>Pt(f,this.ball)-Pt(h,this.ball)).slice(0,2),u=new Set(this.squad(t).filter(f=>!f.gk&&!f.off&&!l.includes(f)));for(const f of o){let h=null,d=16;for(const g of u){const _=Pt(g,f);_<d&&(d=_,h=g)}h&&(this.marks.set(h,f),u.delete(h))}}step(e){var _;if(this.clock+=e,this.call&&(this.call.ttl-=e*1e3,this.call.ttl<=0&&(this.call=null)),this.mode==="live"&&this.stopped&&!this.special&&!this.task&&(!this.call||this.call.kind!=="stop")&&this.sayReal("stop",null,4e3),this.mode==="live"){this.idle&&this.task&&(this.queue.length||this.stopped)&&!this.fly&&(this.task.return(),this.task=null,this.idle=!1);const m=(_=this.queue[0])==null?void 0:_.kind,y=m==="var_evt"||m==="yellow"||m==="red"||m==="penalty_evt"||m==="penalty";!this.task&&(!this.stopped||y||this.special==="var"||this.special==="penalty")&&(this.task=this.next(),this.idle=!1,!this.task&&!this.special&&this.ball.holder&&!this.fly&&(this.task=this.keepBall(),this.idle=!0),!this.task&&!this.queue.length&&(this.task=this.staleSetPiece())),this.task&&this.task.next(e).done&&(this.task=null,this.idle=!1)}else if(this.mode==="pens"){const m=this.queue[0];!this.task&&m&&m.side&&(m.kind==="yellow"||m.kind==="red")?(this.queue.shift(),this.task=this.cardTask(m.side,m.kind==="red")):(this.task&&this.preparing&&this.kicks.length&&(this.task.return(),this.task=null,this.preparing=!1),!this.task&&this.kicks.length?this.task=this.shootoutKick(this.kicks.shift()):!this.task&&!this.ready&&(this.task=this.prepareKick(this.kickSide),this.preparing=!0)),this.task&&this.task.next(e).done&&(this.task=null,this.preparing=!1)}else{this.task=null,this.idle=!1,this.clearRuns.length=0,this.carrier=null,this.queue.length=0,this.special=null;for(const m of this.players)m.run=null,m.sprint=!1,m.tilt=0;this.wallKeys.clear(),this.scuffle.clear(),this.pen=null,this.ref.run=null,this.ref.signal=null,this.hold(null),this.ball.x=0,this.ball.z=0}const t=this.special==="corner"||this.special==="freekick"||this.special==="penalty"||this.special==="throwin"||this.special==="goalkick"||this.special==="restart";if(this.fly){const m=this.fly;m.t+=e;const y=Math.min(1,m.t/m.dur),M=m.kind==="shot"||m.kind==="net"?y:y<.5?2*y*y:1-Math.pow(-2*y+2,2)/2;this.ball.x=m.fx+(m.x-m.fx)*M,this.ball.z=m.fz+(m.z-m.fz)*M,this.ball.y=m.fy+(m.y-m.fy)*M+m.arc*Math.sin(Math.PI*y),y>=1&&(this.ball.x=m.x,this.ball.z=m.z,this.ball.y=m.kind==="pass"||m.kind==="loose"||m.kind==="cross"?.62:m.y,this.fly=null)}else if(this.carrier){const m=this.carrier,y=Math.hypot(m.vx,m.vz),M=y>.3?m.vx/y:0,E=y>.3?m.vz/y:0,x=Math.min(1,e*10);this.ball.x+=(m.x+M*.7-this.ball.x)*x,this.ball.z+=(m.z+E*.7-this.ball.z)*x,this.ball.y+=(.62-this.ball.y)*Math.min(1,e*8)}else if(this.ball.holder&&(t||Pt(this.ball.holder,this.ball)>1.6))this.ball.y>.62&&(this.ball.y=Math.max(.62,this.ball.y-e*6));else if(this.ball.holder){const m=this.ball.holder,y=Math.hypot(m.vx,m.vz),M=this.sideX(m.side),E=y>.4?m.vx/y:M,x=y>.4?m.vz/y:0,S=Math.min(1,e*10);this.ball.x+=(m.x+E*.9-this.ball.x)*S,this.ball.z+=(m.z+x*.9-this.ball.z)*S,this.ball.y+=(.62-this.ball.y)*Math.min(1,e*8)}else this.ball.y>.62&&(this.ball.y=Math.max(.62,this.ball.y-e*6));const[r]=this.toT(this.possession,this.ball.x,this.ball.z),o=this.mode==="live"&&!this.special&&r>.7;this.danger+=((o?1:0)-this.danger)*Math.min(1,e*2.5);for(const m of["home","away"]){const[y]=this.toT(m,this.ball.x,this.ball.z),M=this.possession===m?.3+.48*y:.14+.46*y;this.block[m]+=(M-this.block[m])*Math.min(1,e*.9)}const l=this.ball.holder;let u=null,f=null,h=null;const d=new Map;if(l&&this.mode==="live"&&!this.special&&!this.stopped){const m=this.sideX(l.side),y=this.squad(l.side).filter(x=>x!==l&&!x.gk&&!x.off&&!x.run).sort((x,S)=>Pt(x,l)-Pt(S,l)).slice(0,2),M=l.z>0?-1:1,E=[[l.x-m*7,l.z+M*11],[l.x+m*13,l.z-M*9+(Math.abs(l.z)<8?M*16:0)]];y.length===2&&Pt(y[0],{x:E[0][0],z:E[0][1]})+Pt(y[1],{x:E[1][0],z:E[1][1]})>Pt(y[0],{x:E[1][0],z:E[1][1]})+Pt(y[1],{x:E[0][0],z:E[0][1]})&&E.reverse(),y.forEach((x,S)=>{const D=this.toW(l.side,Math.min(this.offsideLine(l.side)-.012,.9),.5)[0],[P,L]=E[S],H=m>0?Math.min(P,D):Math.max(P,D);d.set(x,[yt(H,-ot+3,ot-3),yt(L,-Mt+2,Mt-2)])})}if(l&&this.mode==="live"&&!this.special&&!this.stopped&&(u=this.nearest(an(l.side),l.x,l.z),this.passRun>=3)){const m=this.nearest(l.side,l.x,l.z,{not:l});h=[(l.x+m.x)/2,(l.z+m.z)/2],f=this.nearest(an(l.side),h[0],h[1],{not:u})}const g=this.mode==="live"&&this.stopped&&!this.special;this.clock-this.marksAt>.5&&(this.marksAt=this.clock,this.assignMarks());for(const m of this.players){m.off&&(m.run=[m.x,Mt+6]);let[y,M]=this.target(m);if(m===l&&!this.fly&&!t&&Pt(m,this.ball)>1.6)y=this.ball.x,M=this.ball.z;else if(m===u&&!m.run){const Z=this.sideX(l.side);y=l.x+Z*(this.passRun>=3?1.6:2.4),M=l.z+.8}else m===f&&h&&!m.run?(y=h[0],M=h[1]):d.has(m)&&!m.run&&([y,M]=d.get(m));this.scuffle.has(m)&&m.run&&(y+=Math.sin(m.ph*4.1)*1.1,M+=Math.cos(m.ph*3.3)*1.1),g&&!m.run&&(y=m.x,M=m.z),m.ph+=e*(1+m.i%4*.2),this.mode==="live"&&!m.run&&!g&&(y+=Math.sin(m.ph)*.7,M+=Math.cos(m.ph*1.27)*.9);const E=y-m.x,x=M-m.z,S=Math.hypot(E,x),D=m===l&&!this.fly&&!t&&Pt(m,this.ball)>1.6,P=m.sprint||D?9.4:m.run?7.2:m===u||m===f?6.8:this.mode==="live"?5:this.mode==="pens"?4:2.6,L=S>.05?Math.min(P,S*1.6):0,H=S>.05?E/S*L:0,z=S>.05?x/S*L:0,U=Math.min(1,e*3.6);m.vx+=(H-m.vx)*U,m.vz+=(z-m.vz)*U,m.x+=m.vx*e,m.z+=m.vz*e,m.show>0&&(m.show=Math.max(0,m.show-e))}this.stepRef(e)}stepRef(e){const t=this.ref;t.ph+=e;let r,o;if(this.mode==="pre")[r,o]=[0,-4];else if(this.mode==="pens")[r,o]=t.run??[ot-11,-9];else if(this.mode!=="live")[r,o]=[0,Mt+3.5];else if(t.run)[r,o]=t.run;else{const _=this.sideX(this.possession);r=yt(this.ball.x-_*10,-ot+8,ot-8),o=yt(this.ball.z+(this.ball.z>=0?-11:11),-Mt+4,Mt-4)}const l=r-t.x,u=o-t.z,f=Math.hypot(l,u),h=t.sprint?8.4:t.run?6:4.6,d=f>.4?Math.min(h,f*1.3):0,g=Math.min(1,e*3);t.vx+=((f>.4?l/f*d:0)-t.vx)*g,t.vz+=((f>.4?u/f*d:0)-t.vz)*g,t.x+=t.vx*e,t.z+=t.vz*e,t.run&&f<.6&&(t.sprint=!1)}drainFx(){const e=this.fx;return this.fx=[],this.anonymous?e.filter(t=>!this.ghost||t.type!=="tackle").map(t=>"name"in t?{...t,name:""}:t):e}}const z_=new Set(["FC","AC","CD","SC","UE","CE","AS","SS","US","SD","CF","RC","RCD","CA","SE","EC","AFC","FK","SK","NK","KV","AEK","PFC","SV","VFB","VFL","TSG","1."]),Vm=s=>{const e=s.replace(/[^A-Za-zÀ-ÿ0-9. ]/g," ").trim().split(/\s+/).filter(Boolean);return(e.find(r=>!z_.has(r.toUpperCase())&&r.length>2)??e[0]??"").slice(0,3).toUpperCase()||"—"};function B_(s){const e=(s==null?void 0:s.seq)??[];if(!s||!e.length)return!1;const t=e.filter(u=>u.side==="h").length,r=e.filter(u=>u.side==="a").length,o=e.filter(u=>u.side==="h"&&u.ok).length,l=e.filter(u=>u.side==="a"&&u.ok).length;if(t<=5&&r<=5){const u=5-t,f=5-r;if(o>l+f||l>o+u)return!0;if(t<5||r<5)return!1}return t===r&&o!==l}function H_(s,e){if(!e)return s;if(!s)return e;const t=r=>{var o;return Math.max(((o=r.seq)==null?void 0:o.length)??0,r.h+r.a)};return t(e)>t(s)?e:t(e)<t(s)?s:e.h>=s.h&&e.a>=s.a?e:s}const qe="#FFFFFF",pt="#111111",It="#D7141A",de=s=>({pattern:"solid",colors:[s]}),_t=(...s)=>({pattern:"stripes",colors:s}),Jr=(...s)=>({pattern:"hoops",colors:s}),ql=(s,e)=>({pattern:"sash",colors:[s,e]}),ba=(s,e)=>({pattern:"halves",colors:[s,e]}),Rs=(s,...e)=>({pattern:"band",colors:[s,...e]}),V_=(s,e)=>({pattern:"vband",colors:[s,e]}),pe=(s,e=de(qe))=>({main:s,alt:e}),G_=[[["internacional","sc internacional","inter de porto alegre"],pe(de(It))],[["gremio","gremio fbpa","gremio porto alegrense"],pe(_t("#0D80BF",pt,qe))],[["fluminense"],pe(_t("#8A1538","#00613C",qe))],[["palmeiras","se palmeiras"],pe(de("#006437"))],[["santos","santos fc"],pe(de(qe),_t(pt,qe))],[["corinthians","sc corinthians paulista"],pe(de(qe),de(pt))],[["flamengo","cr flamengo"],pe(Jr(It,pt))],[["sao paulo","sao paulo fc"],pe(Rs(qe,It,pt),_t(It,qe,pt))],[["vasco","vasco da gama","cr vasco da gama"],pe(ql(qe,pt),ql(pt,qe))],[["botafogo","botafogo fr","botafogo rj"],pe(_t(pt,qe),de(qe))],[["atletico mineiro","atletico mg","clube atletico mineiro","atletico-mg"],pe(_t(pt,qe),de(qe))],[["cruzeiro","cruzeiro ec"],pe(de("#003CA6"))],[["bahia","ec bahia"],pe(Rs(qe,"#0055A4",It),de("#0055A4"))],[["fortaleza","fortaleza ec"],pe(Jr("#E30613","#0033A0",qe))],[["ceara","ceara sc"],pe(_t(pt,qe))],[["sport","sport recife","sport club do recife"],pe(Jr(It,pt))],[["vitoria","ec vitoria"],pe(_t(It,pt))],[["athletico paranaense","athletico pr","athletico","atletico paranaense","atletico pr"],pe(Jr(It,pt))],[["coritiba","coritiba fc"],pe(Jr("#00544D",qe))],[["juventude"],pe(_t("#00843D",qe))],[["red bull bragantino","bragantino","rb bragantino"],pe(Rs(qe,It),de(It))],[["mirassol","mirassol fc"],pe(de("#FFD100"),de("#00843D"))],[["remo","clube do remo"],pe(de("#0B1F4B"))],[["paysandu"],pe(_t("#0F6CB6",qe),de("#0F6CB6"))],[["goias","goias ec"],pe(de("#00843D"))],[["atletico goianiense","atletico go"],pe(_t(It,pt))],[["cuiaba"],pe(de("#FFD100"),de("#006437"))],[["america mineiro","america mg"],pe(de("#00843D"))],[["chapecoense"],pe(de("#00A651"))],[["criciuma"],pe(_t("#FFD100",pt))],[["avai","avai fc"],pe(_t("#0055A4",qe),de("#0055A4"))],[["figueirense"],pe(_t(pt,qe))],[["ponte preta"],pe(ql(qe,pt),de(pt))],[["guarani","guarani fc","guarani futebol clube"],pe(de("#00843D"))],[["nautico"],pe(_t(It,qe))],[["santa cruz"],pe(Jr(pt,qe,It))],[["crb"],pe(_t(It,qe))],[["csa"],pe(de("#0055A4"))],[["vila nova"],pe(de(It))],[["operario","operario ferroviario","operario pr"],pe(_t(pt,qe))],[["novorizontino","gremio novorizontino"],pe(de("#FFD100"),de(pt))],[["boca juniors"],pe(Rs("#003A8C","#FCD116"))],[["river plate"],pe(ql(qe,It),de(It))],[["racing club","racing"],pe(_t("#6CACE4",qe))],[["independiente"],pe(de(It))],[["san lorenzo"],pe(_t("#1E3C8C","#B5121B"))],[["estudiantes","estudiantes de la plata"],pe(_t(It,qe))],[["newells old boys","newells"],pe(ba(It,pt))],[["rosario central"],pe(_t("#003DA5","#FCD116"))],[["talleres","talleres cordoba"],pe(_t("#0B1F4B",qe))],[["lanus"],pe(de("#7A1E2C"))],[["penarol"],pe(_t("#FFD100",pt))],[["nacional","club nacional"],pe(de(qe),de("#0B1F4B"))],[["colo colo"],pe(de(qe),de(pt))],[["universidad de chile"],pe(de("#0033A0"))],[["atletico nacional"],pe(_t("#00843D",qe))],[["millonarios"],pe(de("#0055A4"))],[["america de cali"],pe(de(It))],[["ldu quito","liga de quito"],pe(de(qe),de("#0B1F4B"))],[["barcelona sc"],pe(de("#FFD100"),de(pt))],[["olimpia"],pe(Rs(qe,pt),de(pt))],[["cerro porteno"],pe(_t("#C8102E","#003DA5"))],[["alianza lima"],pe(_t("#0B1F4B",qe))],[["universitario"],pe(de("#F2E6C9"),de(It))],[["sporting cristal"],pe(de("#6CACE4"))],[["bolivar"],pe(de("#6CACE4"))],[["club america","america"],pe(de("#FFE000"),de("#0B1F4B"))],[["guadalajara","chivas","cd guadalajara"],pe(_t(It,qe))],[["cruz azul"],pe(de("#0047AB"))],[["tigres","tigres uanl"],pe(de("#FDB913"),de("#0B1F4B"))],[["monterrey","cf monterrey"],pe(_t("#002F6C",qe))],[["pumas","pumas unam"],pe(de("#0B1F4B"),de("#C5A253"))],[["liverpool"],pe(de("#C8102E"))],[["manchester united","man united","manchester utd"],pe(de("#DA291C"))],[["manchester city","man city"],pe(de("#6CABDD"),de("#0B1F4B"))],[["chelsea"],pe(de("#034694"))],[["arsenal"],pe(de("#EF0107"))],[["tottenham","tottenham hotspur"],pe(de(qe),de("#132257"))],[["newcastle","newcastle united"],pe(_t(pt,qe),de("#2E7D32"))],[["aston villa"],pe(de("#670E36"),de("#95BFE5"))],[["west ham","west ham united"],pe(de("#7A263A"),de("#1BB1E7"))],[["everton"],pe(de("#003399"))],[["brighton","brighton hove albion","brighton and hove albion"],pe(_t("#0057B8",qe),de("#FFD100"))],[["crystal palace"],pe(_t("#1B458F","#C4122E"))],[["wolverhampton","wolves","wolverhampton wanderers"],pe(de("#FDB913"),de(pt))],[["nottingham forest"],pe(de("#DD0000"))],[["brentford"],pe(_t(It,qe),de(pt))],[["fulham"],pe(de(qe),de(pt))],[["bournemouth","afc bournemouth"],pe(_t(It,pt))],[["leeds","leeds united"],pe(de(qe),de("#1D428A"))],[["sunderland"],pe(_t(It,qe),de(pt))],[["burnley"],pe(de("#6C1D45"),de("#99D6EA"))],[["real madrid"],pe(de(qe),de("#2E1A47"))],[["barcelona","fc barcelona"],pe(_t("#004D98","#A50044"),de("#FFD100"))],[["atletico madrid","atletico de madrid","atl madrid"],pe(_t("#CB3524",qe),de("#1B2B5A"))],[["sevilla"],pe(de(qe),de(It))],[["real betis","betis"],pe(_t("#00954C",qe))],[["valencia"],pe(de(qe),de(pt))],[["villarreal"],pe(de("#FFE667"),de("#0B1F4B"))],[["athletic club","athletic bilbao"],pe(_t(It,qe),de(pt))],[["real sociedad"],pe(_t("#0067B1",qe))],[["celta vigo","celta"],pe(de("#8AC3EE"),de(It))],[["juventus","juventus fc","juventus turin"],pe(_t(pt,qe),de("#FFD100"))],[["ac milan","milan"],pe(_t("#FB090B",pt))],[["inter","internazionale","inter milan","fc internazionale","internazionale milano","fc internazionale milano"],pe(_t("#010E80",pt))],[["napoli","ssc napoli"],pe(de("#12A0D7"))],[["roma","as roma"],pe(de("#8E1F2F"),de(qe))],[["lazio","ss lazio"],pe(de("#87D8F7"),de(pt))],[["atalanta"],pe(_t("#1E71B8",pt))],[["fiorentina"],pe(de("#482E92"))],[["torino"],pe(de("#8A1E03"))],[["genoa"],pe(ba("#A6192E","#002D62"))],[["bologna"],pe(_t("#1A2F48","#A21C26"))],[["bayern munich","bayern munchen","fc bayern munchen","bayern"],pe(de("#DC052D"))],[["borussia dortmund","dortmund"],pe(de("#FDE100"),de(pt))],[["bayer leverkusen","leverkusen","bayer 04 leverkusen"],pe(de("#E32221"),de(pt))],[["rb leipzig"],pe(de(qe),de("#0C2043"))],[["schalke 04","schalke"],pe(de("#004D9D"))],[["vfb stuttgart","stuttgart"],pe(Rs(qe,It),de(It))],[["werder bremen"],pe(de("#1D9053"))],[["vfl wolfsburg","wolfsburg"],pe(de("#65B32E"))],[["paris saint germain","psg","paris sg"],pe(Rs("#004170",It),de(qe))],[["marseille","olympique marseille","olympique de marseille"],pe(de(qe),de("#2FAEE0"))],[["lyon","olympique lyonnais"],pe(de(qe),de("#14387F"))],[["monaco","as monaco"],pe(ba(It,qe))],[["lille","losc lille"],pe(de(It))],[["lens","rc lens"],pe(_t("#FFD100",It))],[["nice","ogc nice"],pe(_t(It,pt))],[["benfica","sl benfica"],pe(de("#E30613"))],[["porto","fc porto"],pe(_t("#0047AB",qe))],[["sporting","sporting cp","sporting lisbon"],pe(Jr("#008057",qe))],[["braga","sc braga"],pe(de(It))],[["ajax"],pe(V_(qe,It),de("#0B1F4B"))],[["feyenoord"],pe(ba(It,qe),de(pt))],[["psv","psv eindhoven"],pe(_t(It,qe),de(pt))],[["celtic"],pe(Jr("#018749",qe))],[["rangers"],pe(de("#1B458F"))],[["galatasaray"],pe(ba("#A90432","#FDB912"))],[["fenerbahce"],pe(_t("#002D72","#FFED00"))],[["besiktas"],pe(_t(pt,qe),de(qe))]],fh=new Map;for(const[s,e]of G_)for(const t of s)fh.set(t,e);const W_=new Set(["juventus","vitoria","guarani","nacional","america","liverpool","everton","rangers","inter","sport","racing","barcelona","santos","porto","braga","celtic","lens","nice","lille","roma","milan","bayern","independiente","universitario","olimpia","sporting","monaco","lyon","valencia","sevilla","remo","avai","bahia","ceara","goias","cruzeiro","fortaleza","coritiba","mirassol","chapecoense","nautico","operario"]);function X_(s){const e=s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\((w|f|fem|women|feminino|u\d+|sub-?\d+)\)|\b(women|feminino|fem)\b/g," ").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim(),t=e.split(" ").filter(r=>!["fc","ec","sc","ac","cf","cd","ca","club","clube","de","do","da","futebol","futbol","sad","afc"].includes(r)).join(" ");return[e,t||e]}function Gm(s){if(!s)return null;const[e,t]=X_(s);return fh.get(e)??(W_.has(t)?null:fh.get(t))??null}const hh=s=>{const e=s.replace("#",""),t=e.length===3?e.split("").map(r=>r+r).join(""):e.padEnd(6,"0").slice(0,6);return[parseInt(t.slice(0,2),16)||0,parseInt(t.slice(2,4),16)||0,parseInt(t.slice(4,6),16)||0]},j_=(s,e,t)=>`#${[s,e,t].map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join("")}`.toUpperCase();function us(s,e){const[t,r,o]=hh(s),[l,u,f]=hh(e),h=(t+l)/2,d=t-l,g=r-u,_=o-f;return Math.sqrt((2+h/256)*d*d+4*g*g+(2+(255-h)/256)*_*_)/3}const Pr=s=>{const[e,t,r]=hh(s);return .299*e+.587*t+.114*r>165};function Hs(s){const e=s.colors;switch(s.pattern){case"solid":return[[e[0],1]];case"sash":case"vband":return[[e[0],.72],[e[1],.28]];case"band":return e.length>2?[[e[0],.6],[e[1],.2],[e[2],.2]]:[[e[0],.7],[e[1],.3]];default:return e.map(t=>[t,1/e.length])}}function za(s,e){const t=Hs(s),r=Hs(e),[o,l]=[...t].sort((d,g)=>g[1]-d[1])[0],[u,f]=[...r].sort((d,g)=>g[1]-d[1])[0];if(l>=.6&&f>=.6&&us(o,u)<70)return!0;let h=0;for(const[d,g]of t)for(const[_,m]of r)us(d,_)<55&&(h+=Math.min(g,m));return Math.min(1,h)>.55}const q_=[de(qe),de(pt),de("#F5C518"),de("#1D4ED8"),de("#E11D48"),de("#16A34A"),de("#F97316"),de("#7C3AED")];function Y_(s,e){const t=s.main;for(const r of[e.main,e.alt,...q_])if(!za(t,r))return{home:t,away:r};return{home:t,away:de(Pr(t.colors[0])?pt:qe)}}function Wm(s){const e=[...Hs(s)].sort((r,o)=>o[1]-r[1]);return(e.find(([r])=>us(r,qe)>60&&us(r,pt)>60)??e[0])[0]}function $_(s,e){const t=Wm(s),r=f=>us(f,t)>=90,o=Wm(e);if(r(o))return{home:t,away:o};const u=[...Hs(e)].sort((f,h)=>h[1]-f[1]).map(([f])=>f).find(r)??["#F5C518","#FFFFFF","#111111","#1D4ED8","#E11D48","#16A34A"].find(r)??(Pr(t)?"#111111":"#FFFFFF");return{home:t,away:u}}function K_(s){const t=[...Hs(s)].sort((r,o)=>o[1]-r[1]).reduce((r,[o,l])=>r+(Pr(o)?l:0),0);return s.pattern!=="solid"&&t>.2&&t<.8?{ink:qe,ring:"#0F172A",outline:"rgba(0,0,0,.85)"}:t>=.5?{ink:"#111111",ring:"#1E293B",outline:"rgba(255,255,255,.0)"}:{ink:qe,ring:qe,outline:"rgba(0,0,0,.35)"}}const Xm=(s,e)=>pe(de(s||e));function Z_(s,e){const t=["#FFD23F","#FF7A1A","#22D3EE","#A3E635","#F472B6","#E5E7EB"],r=l=>!za(de(l),s)&&!za(de(l),e),o=t.filter(r);return{home:o[0]??t[0],away:o[1]??o[0]??t[1]}}function Q_(s){try{const t=document.createElement("canvas");t.width=40,t.height=40;const r=t.getContext("2d",{willReadFrequently:!0});if(!r||!s.naturalWidth)return null;r.drawImage(s,0,0,40,40);const o=r.getImageData(0,0,40,40).data,l=new Map;let u=0,f=0,h=0;for(let m=0;m<o.length;m+=4){if(o[m+3]<160)continue;u++;const y=o[m],M=o[m+1],E=o[m+2],x=Math.max(y,M,E),S=Math.min(y,M,E);if(x>225&&S>210){f++;continue}if(x<45){h++;continue}if(x-S<28)continue;const D=`${y>>5}|${M>>5}|${E>>5}`,P=l.get(D)??{n:0,r:0,g:0,b:0};P.n++,P.r+=y,P.g+=M,P.b+=E,l.set(D,P)}if(u<50)return null;const d=[...l.values()].filter(m=>m.n/u>.06).sort((m,y)=>y.n-m.n).map(m=>j_(m.r/m.n,m.g/m.n,m.b/m.n)),g=[];for(const m of d)g.every(y=>us(y,m)>60)&&g.push(m);const _=h>f?pt:qe;return g.length?pe(de(g[0]),de(g[1]??_)):h/u<.08&&f/u<.08?null:pe(de(_),de(_===pt?qe:pt))}catch{return null}}function J_(s,e,t=[]){const r=[pt,"#E8FF2E","#FF3EA5","#00E5FF","#7CFF4F"],o=t.filter(h=>!!h),l=h=>{if(za(de(h),s)||za(de(h),e))return-1;const d=[...Hs(s),...Hs(e)].map(([g])=>us(h,g)).concat(o.map(g=>us(h,g)));return Math.min(...d)};let u=r[0],f=-2;for(const h of r){const d=l(h);d>f&&(u=h,f=d)}return u}const ey=[["pt","Português"],["en","English"],["es","Español"],["fr","Français"],["de","Deutsch"],["it","Italiano"],["ja","日本語"],["ko","한국어"],["zh","中文"],["ru","Русский"],["tr","Türkçe"],["hi","हिन्दी"]],ty=new Set(ey.map(([s])=>s));function ny(){try{const s=JSON.parse(localStorage.getItem("rq.prefs")||"{}"),e=s.langV===2?String(s.lang||"en").toLowerCase().split("-")[0]:"en";return ty.has(e)?e:"en"}catch{return"en"}}let id=typeof localStorage>"u"?"en":ny(),wc=0;function sg(s){let e=s(),t=wc;const r=()=>(t!==wc&&(e=s(),t=wc),e);return new Proxy(e,{get:(o,l)=>{const u=r(),f=u[l];return typeof f=="function"?f.bind(u):f},has:(o,l)=>l in r(),ownKeys:()=>Reflect.ownKeys(r()),getOwnPropertyDescriptor:(o,l)=>{const u=Object.getOwnPropertyDescriptor(r(),l);return u&&(u.configurable=l!=="length"),u}})}const iy={en:()=>Fi(()=>Promise.resolve().then(()=>Ty),void 0,import.meta.url),es:()=>Fi(()=>Promise.resolve().then(()=>by),void 0,import.meta.url),fr:()=>Fi(()=>Promise.resolve().then(()=>Cy),void 0,import.meta.url),de:()=>Fi(()=>Promise.resolve().then(()=>Ly),void 0,import.meta.url),it:()=>Fi(()=>Promise.resolve().then(()=>Ny),void 0,import.meta.url),ja:()=>Fi(()=>Promise.resolve().then(()=>ky),void 0,import.meta.url),ko:()=>Fi(()=>Promise.resolve().then(()=>Fy),void 0,import.meta.url),zh:()=>Fi(()=>Promise.resolve().then(()=>zy),void 0,import.meta.url),ru:()=>Fi(()=>Promise.resolve().then(()=>Hy),void 0,import.meta.url),tr:()=>Fi(()=>Promise.resolve().then(()=>Gy),void 0,import.meta.url),hi:()=>Fi(()=>Promise.resolve().then(()=>Xy),void 0,import.meta.url)};let og={};const Yl=new Map;async function ry(s){return s==="pt"?{}:(Yl.has(s)||Yl.set(s,iy[s]().then(e=>e.default,e=>{throw Yl.delete(s),e})),Yl.get(s))}async function sy(){og=await ry(id).catch(()=>({})),wc++}const ag=["a","p","o","s","t"].join(""),oy=new RegExp(ag+"(ou|ar|ado|as|a)\\b","g"),ay={ou:"entrou",ar:"entrar",ado:"enviado",as:"entradas",a:"entrada"},jm={"entrada irregular":"operação irregular","erro no sistema da casa":"erro no sistema do mercado","banca do agente toda em jogo":"saldo do agente todo em jogo","o valor por entrada passa da banca do agente":"o valor por entrada passa do saldo do agente","o mesmo palpite já foi enviado há pouco":"o mesmo sinal já foi enviado há pouco","seleção sem tradução para o cupom":"seleção sem tradução para a ordem"};function it(s,e){typeof s=="string"&&s.includes(ag)&&(s=s.replace(oy,(r,o)=>ay[o])),Object.hasOwn(jm,s)&&(s=jm[s]);const t=id==="pt"?s:og[s]||s;return e?t.replace(/\{(\w+)\}/g,(r,o)=>o in e?String(e[o]):r):t}const ly={pt:"pt-BR",en:"en-US",es:"es-ES",fr:"fr-FR",de:"de-DE",it:"it-IT",ja:"ja-JP",ko:"ko-KR",zh:"zh-CN",ru:"ru-RU",tr:"tr-TR",hi:"hi-IN"};let cy=ly[id];typeof document<"u"&&(document.documentElement.lang=cy);function uy(s){const e=String((s==null?void 0:s.description)??"").toLowerCase(),t=String((s==null?void 0:s.icon)??"");if(!e&&!t)return null;const r=/(\d{2})([dn])(?:\.\w+)?(?:[?#].*)?$/.exec(t),o=(r==null?void 0:r[1])??"";let l=null;if(/thunder|storm/.test(e)||o==="11"?l="storm":/snow|sleet/.test(e)||o==="13"?l="snow":/light|drizzle/.test(e)&&/rain|drizzle/.test(e)&&!/heavy|extreme/.test(e)?l="rain_light":/heavy|extreme|very heavy|shower rain/.test(e)&&/rain|drizzle/.test(e)?l="rain_heavy":/rain/.test(e)||o==="09"||o==="10"?l="rain":/mist|fog|haze|smoke|dust|sand/.test(e)||o==="50"?l="fog":/cloud|overcast/.test(e)||o==="02"||o==="03"||o==="04"?l="clouds":(/clear|sun/.test(e)||o==="01")&&(l="clear"),!l)return null;const u=typeof(s==null?void 0:s.temperature)=="number"&&Number.isFinite(s.temperature)?Math.round(s.temperature):null;return{kind:l,night:(r==null?void 0:r[2])==="n",temp:u}}function fy(s){return s?s.kind==="clear"?s.night?it("Noite de céu limpo"):it("Céu limpo"):{clouds:it("Nublado"),rain_light:it("Chuva fraca"),rain:it("Chuva"),rain_heavy:it("Chuva forte"),storm:it("Temporal"),snow:it("Neve"),fog:it("Neblina")}[s.kind]??"":""}function qm({x:s,y:e,s:t,tone:r}){return le.jsxs("g",{transform:`translate(${s} ${e}) scale(${t})`,children:[le.jsxs("g",{className:r==="dark"?"frw-cl frw-cld":"frw-cl",fill:`url(#frw-${r})`,children:[le.jsx("circle",{cx:"38",cy:"44",r:"26"}),le.jsx("circle",{cx:"72",cy:"30",r:"34"}),le.jsx("circle",{cx:"108",cy:"42",r:"26"}),le.jsx("rect",{x:"14",y:"44",width:"120",height:"30",rx:"15"})]}),le.jsx("path",{className:r==="dark"?"frw-clb frw-cldb":"frw-clb",d:"M22 66 Q74 82 128 66"})]})}function hy({w:s}){const e=s.kind==="storm"||s.kind==="rain_heavy",t=!s.night&&(s.kind==="clear"||s.kind==="clouds"),r=s.night&&(s.kind==="clear"||s.kind==="clouds");return le.jsxs("svg",{viewBox:"0 0 320 200",className:"frw-art","aria-hidden":!0,children:[le.jsxs("defs",{children:[le.jsxs("radialGradient",{id:"frw-sun",cx:"40%",cy:"38%",r:"65%",children:[le.jsx("stop",{offset:"0",className:"frw-s-sun1"}),le.jsx("stop",{offset:"0.45",className:"frw-s-sun2"}),le.jsx("stop",{offset:"1",className:"frw-s-sun3"})]}),le.jsxs("radialGradient",{id:"frw-glow",r:"50%",children:[le.jsx("stop",{offset:"0",className:"frw-s-glow"}),le.jsx("stop",{offset:"1",className:"frw-s-glow0"})]}),le.jsxs("radialGradient",{id:"frw-moon",cx:"38%",cy:"35%",r:"72%",children:[le.jsx("stop",{offset:"0",className:"frw-s-moon1"}),le.jsx("stop",{offset:"0.55",className:"frw-s-moon2"}),le.jsx("stop",{offset:"1",className:"frw-s-moon3"})]}),le.jsxs("radialGradient",{id:"frw-mglow",r:"50%",children:[le.jsx("stop",{offset:"0",className:"frw-s-mglow"}),le.jsx("stop",{offset:"0.55",className:"frw-s-mglow2"}),le.jsx("stop",{offset:"1",className:"frw-s-mglow0"})]}),le.jsxs("linearGradient",{id:"frw-light",x1:"0",y1:"0",x2:"0",y2:"1",children:[le.jsx("stop",{offset:"0",className:"frw-s-cl1"}),le.jsx("stop",{offset:"1",className:"frw-s-cl2"})]}),le.jsxs("linearGradient",{id:"frw-dim",x1:"0",y1:"0",x2:"0",y2:"1",children:[le.jsx("stop",{offset:"0",className:"frw-s-dm1"}),le.jsx("stop",{offset:"1",className:"frw-s-dm2"})]}),le.jsxs("linearGradient",{id:"frw-dark",x1:"0",y1:"0",x2:"0",y2:"1",children:[le.jsx("stop",{offset:"0",className:"frw-s-dk1"}),le.jsx("stop",{offset:"1",className:"frw-s-dk2"})]}),le.jsxs("linearGradient",{id:"frw-bolt",x1:"0",y1:"0",x2:"0",y2:"1",children:[le.jsx("stop",{offset:"0",className:"frw-s-bt1"}),le.jsx("stop",{offset:"1",className:"frw-s-bt2"})]})]}),t&&le.jsxs("g",{children:[le.jsx("circle",{cx:"196",cy:"70",r:"92",fill:"url(#frw-glow)",className:"frw-pulse"}),le.jsx("g",{className:"frw-spin",children:Array.from({length:12},(o,l)=>le.jsx("path",{className:"frw-ray",d:"M196 -6 L203 22 L189 22 Z",transform:`rotate(${l*30} 196 70)`},l))}),le.jsx("circle",{cx:"196",cy:"70",r:"46",fill:"url(#frw-sun)"})]}),r&&le.jsxs("g",{children:[le.jsx("circle",{cx:"190",cy:"80",r:"92",fill:"url(#frw-mglow)",className:"frw-pulse"}),le.jsx("circle",{cx:"190",cy:"80",r:"46",fill:"url(#frw-moon)",className:"frw-moon"}),le.jsx("circle",{cx:"174",cy:"66",r:"8",className:"frw-crater"}),le.jsx("circle",{cx:"204",cy:"90",r:"6",className:"frw-crater"}),le.jsx("circle",{cx:"200",cy:"62",r:"4",className:"frw-crater"}),le.jsx("circle",{cx:"182",cy:"96",r:"3",className:"frw-crater"}),[[70,30,0],[120,14,.6],[276,28,1.1],[296,96,.3],[40,92,1.5]].map(([o,l,u],f)=>le.jsx("path",{className:"frw-star",d:`M${o} ${l-6} L${o+2} ${l-2} L${o+6} ${l} L${o+2} ${l+2} L${o} ${l+6} L${o-2} ${l+2} L${o-6} ${l} L${o-2} ${l-2} Z`,style:{animationDelay:`${u}s`}},f))]}),s.kind!=="clear"&&le.jsx("g",{className:"frw-drift2",children:le.jsx(qm,{x:40,y:34,s:1.25,tone:e?"dark":"dim"})}),le.jsx("g",{className:"frw-drift",children:le.jsx(qm,{x:s.kind==="clear"?92:104,y:s.kind==="clear"?84:70,s:s.kind==="clear"?1.02:1.15,tone:e?"dark":"light"})}),s.kind==="storm"&&le.jsxs("g",{className:"frw-boltg",children:[le.jsx("path",{className:"frw-bolt",d:"M176 128 L150 172 L170 172 L156 214 L204 156 L182 156 L198 128 Z",fill:"url(#frw-bolt)"}),le.jsx("path",{className:"frw-bolt2",d:"M120 140 L108 162 L118 162 L110 182 L134 154 L122 154 L130 140 Z",fill:"url(#frw-bolt)"})]})]})}function dy({w:s,lowPower:e}){const t=e?.5:1,r=Math.round((s.kind==="rain_light"?26:s.kind==="rain"?50:s.kind==="rain_heavy"||s.kind==="storm"?90:0)*t);return r?le.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none",className:"frw-fill","aria-hidden":!0,children:Array.from({length:r},(o,l)=>{const u=l*37.3%104,f=.55+l*13%7*.06,h=s.kind==="rain_light"?4:6;return le.jsx("line",{className:s.kind==="rain_light"?"frw-drop frw-dropl":"frw-drop",x1:u,y1:0,x2:u-1.4,y2:h,style:{animation:`frw-rain ${f}s linear ${(l*.071%f).toFixed(2)}s infinite`}},l)})}):s.kind==="snow"?le.jsx("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none",className:"frw-fill","aria-hidden":!0,children:Array.from({length:Math.round(46*t)},(o,l)=>le.jsx("circle",{className:"frw-flake",cx:l*23.7%100,cy:0,r:.5+l%3*.25,style:{animation:`frw-snow ${3+l%5*.5}s linear ${(l*.19%3).toFixed(2)}s infinite`}},l))}):s.kind==="fog"?le.jsx("div",{className:"frw-fill","aria-hidden":!0,children:[22,42,62,80].map((o,l)=>le.jsx("div",{className:"frw-fog",style:{top:`${o}%`,animation:`frw-fogm ${7+l}s ease-in-out ${l*.8}s infinite`}},o))}):null}function py({weather:s,lowPower:e=!1}){return le.jsxs("div",{className:"frw","data-kind":s.kind,"data-night":s.night?"1":"0",children:[le.jsx("div",{className:"frw-dimbg"}),le.jsx("div",{className:"frw-dimfx"}),le.jsxs("div",{className:"frw-fill",children:[le.jsx(dy,{w:s,lowPower:e}),s.kind==="storm"&&le.jsx("div",{className:"frw-flash"})]}),le.jsx("div",{className:"frw-box",children:le.jsx(hy,{w:s})}),le.jsxs("span",{className:"frw-lb",children:[le.jsx("span",{children:fy(s)}),s.temp!=null&&le.jsxs("b",{children:["· ",s.temp,"°C"]})]})]})}function Ym({size:s=28,animate:e=!0}){const t=st.useId().replace(/:/g,"");return le.jsxs("svg",{width:s,height:s,viewBox:"0 0 64 64",className:e?"frh frh-on":"frh","aria-hidden":!0,children:[le.jsxs("defs",{children:[le.jsxs("linearGradient",{id:`frh-m-${t}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[le.jsx("stop",{offset:"0",className:"frh-s1"}),le.jsx("stop",{offset:"0.45",className:"frh-s2"}),le.jsx("stop",{offset:"0.7",className:"frh-s3"}),le.jsx("stop",{offset:"1",className:"frh-s4"})]}),le.jsxs("linearGradient",{id:`frh-b-${t}`,x1:"0",y1:"0",x2:"0",y2:"1",children:[le.jsx("stop",{offset:"0",className:"frh-s5"}),le.jsx("stop",{offset:"1",className:"frh-s4"})]})]}),le.jsxs("g",{className:"frh-w",children:[le.jsx("path",{d:"M50 14 Q55 18 50 22"}),le.jsx("path",{d:"M55 9 Q63 18 55 27",className:"frh-w2"})]}),le.jsxs("g",{className:"frh-bd",children:[le.jsx("path",{className:"frh-cord",d:"M14 30 C6 26 4 16 10 10"}),le.jsx("circle",{className:"frh-ring",cx:"16",cy:"31",r:"4.2"}),le.jsx("path",{className:"frh-ln",d:"M22 26 H46 a3 3 0 0 1 3 3 V34 a3 3 0 0 1 -3 3 H38",fill:`url(#frh-b-${t})`}),le.jsx("circle",{className:"frh-ln",cx:"29",cy:"38",r:"12",fill:`url(#frh-m-${t})`}),le.jsx("rect",{className:"frh-hole",x:"31",y:"23.5",width:"8",height:"4",rx:"1.2"}),le.jsx("circle",{className:"frh-pea",cx:"27",cy:"40",r:"3.4"}),le.jsx("path",{className:"frh-shine",d:"M21 33 Q24 28 30 27"})]})]})}const $m=2500,my=25e3,Km=9e3,gy=4e3,Zm=6e3,$l=()=>window.__MARCA;function vy(){var s;try{const e=document.createElement("canvas"),t=e.getContext("webgl2")||e.getContext("webgl");return(s=t==null?void 0:t.getExtension("WEBGL_lose_context"))==null||s.loseContext(),!!t}catch{return!1}}function Pf(s,e){if(!s)return null;const t=new Image;return e&&(t.crossOrigin="anonymous"),t.decoding="async",t.src=s,t}const _y=sg(()=>({goal:it("GOL! {name}"),save:it("Defesa · {name}"),shot:it("Chute · {name}"),wide:it("Pra fora · {name}"),card:it("Cartão"),red:it("Expulso"),offside:it("Impedimento"),whistle:it("Falta!"),referee:it("Árbitro"),var:"VAR",penalty:it("Pênalti!")})),yy=sg(()=>({danger:it("Ataque perigoso · {team}"),shot:it("Finalização · {team}"),wide:it("Pra fora · {team}"),save:it("Defesa · {team}"),goal:it("GOL! {team}"),corner:it("Escanteio · {team}"),freekick:it("Falta · bola pro {team}"),goalkick:it("Tiro de meta · {team}"),throwin:it("Lateral · {team}"),offside:it("Impedimento · {team}"),yellow:it("Cartão amarelo · {team}"),red:it("Cartão vermelho · {team}"),sub:it("Substituição · {team}"),stop:it("Jogo parado"),kickoff:it("Saída de bola · {team}"),penalty:it("Pênalti · {team}"),var:it("VAR · revisão em andamento"),penaltyMiss:it("Pênalti perdido · {team}"),shootout:it("Disputa de pênaltis!"),penTaker:it("Na marca · {team}"),penScored:it("Converteu! {team}"),penSaved:it("Defendeu! {team}"),penMissed:it("Errou! {team}")})),xy=new Set(["freekick","offside","stop"]),Sy={goal:"em",penScored:"em",shot:"amb",offside:"amb",yellow:"yel",save:"blu",penSaved:"blu",danger:"ros",red:"ros",penMissed:"ros",corner:"cy",freekick:"vi",penalty:"vi",shootout:"vi"},Qm=(s,e)=>String(s||"").replace(/\{(\w+)\}/g,(t,r)=>(e==null?void 0:e[r])??"");function My({id:s,homeName:e,awayName:t,homeLogo:r,awayLogo:o,fallback:l=null,onAvail:u=null}){var ae,K,Ue,je,b;const f=st.useRef(null),h=st.useRef(null),[d]=st.useState(vy),[g,_]=st.useState(!1),[m,y]=st.useState(null),[M,E]=st.useState(null),[x,S]=st.useState(0),[D,P]=st.useState(null),L=String(s),H=D&&String(D.id)===String(s)?D.r:null,z=st.useRef({key:"",firstLiveAt:null,lastBallAt:null,gaveUp:!1,glGaveUp:!1});z.current.key!==L&&(z.current={key:L,firstLiveAt:null,lastBallAt:null,gaveUp:!1,glGaveUp:!1});const U=st.useRef([]);st.useEffect(()=>{let I=!0,V=null;P(null);let F=!1,ee=0;const ve=()=>{if(document.visibilityState==="hidden"){V=setTimeout(ve,$m);return}U_().then(De=>{if(!I)return;De&&(F=!0,P({id:s,r:De}));const Ae=De==null?void 0:De.status;ee=De?0:ee+1,V=setTimeout(ve,z.current.gaveUp?6e4:!De&&!F?ee<=3?1e4:6e4:!De||Ae==="live"||Ae==="ht"?$m:3e4)})};return ve(),()=>{I=!1,clearTimeout(V)}},[s]);const Z=!!(H!=null&&H.swap),Se=Z?t:e,w=Z?e:t,C=Z?o:r,ie=Z?r:o,G=(H==null?void 0:H.frame)??null,ce=G&&(H==null?void 0:H.serverNow)!=null&&H.serverNow-G.at<15e3,Te=(H==null?void 0:H.status)==="live"&&ce&&!G.ticking&&G.minute===45&&(G.second??0)===0?"ht":(H==null?void 0:H.status)??"none",re=(H==null?void 0:H.phase)??"normal",Me=st.useRef({key:"",best:null});Me.current.key!==L&&(Me.current={key:L,best:null});const B=H_(Me.current.best,(H==null?void 0:H.pens)??null);Me.current.best=B;const _e=st.useRef({key:"",at:null});_e.current.key!==L&&(_e.current={key:L,at:null});const j=Te==="live"&&re==="penalties"&&B_(B);j&&_e.current.at==null&&(_e.current.at=Date.now()),j||(_e.current.at=null);const O=_e.current.at,[,ue]=st.useState(0);st.useEffect(()=>{if(O==null)return;const I=O+Km-Date.now();if(I<=0)return;const V=setTimeout(()=>ue(F=>F+1),I+50);return()=>clearTimeout(V)},[O]);const Ee=O!=null&&Date.now()-O>=Km?"ended":Te,J=Ee==="live"&&re==="penalties",fe=z.current;Ee==="live"&&fe.firstLiveAt==null&&(fe.firstLiveAt=Date.now()),G!=null&&G.ball&&(fe.lastBallAt=Date.now(),fe.gaveUp=!1),Ee==="live"&&!J&&fe.lastBallAt==null&&fe.firstLiveAt!=null&&Date.now()-fe.firstLiveAt>my&&(!G||G.ticking)&&(fe.gaveUp=!0);const be=d&&!fe.gaveUp&&!fe.glGaveUp&&(Ee==="live"&&!J&&!!G&&fe.lastBallAt!=null||(Ee==="ht"||Ee==="ended")&&!!G||J&&(!!G||!!B)),Le=st.useRef({key:"",at:0});H&&Le.current.key!==L&&(Le.current={key:L,at:Date.now()}),be&&(Le.current.at=Date.now());const[,Ye]=st.useState(0);st.useEffect(()=>{if(!H||!u)return;if(be){u(!0);return}if(!d||Ee==="none"||fe.gaveUp||fe.glGaveUp||(Ee==="ht"||Ee==="ended")&&!G||Date.now()-Le.current.at>5e3){u(!1);return}const V=setTimeout(()=>Ye(F=>F+1),2500);return()=>clearTimeout(V)});const Be=st.useMemo(()=>({home:Gm(Se),away:Gm(w)}),[Se,w]),[ut,Rt]=st.useState({home:null,away:null});st.useEffect(()=>{Rt(F=>F.home||F.away?{home:null,away:null}:F);let I=!0;const V=(F,ee)=>{if(Be[F]||!ee)return;const ve=new Image;ve.crossOrigin="anonymous",ve.onload=()=>{const De=Q_(ve);I&&De&&Rt(Ae=>({...Ae,[F]:De}))},ve.src=ee};return V("home",C),V("away",ie),()=>{I=!1}},[Be,C,ie]);const Ct=Be.home||ut.home?null:((ae=G==null?void 0:G.home)==null?void 0:ae.color)??null,X=Be.away||ut.away?null:((K=G==null?void 0:G.away)==null?void 0:K.color)??null,pn=Y_(Be.home??ut.home??Xm(Ct,"#1D4ED8"),Be.away??ut.away??Xm(X,"#DC2626")),At=JSON.stringify(pn),xt=st.useMemo(()=>pn,[At]),ft=st.useMemo(()=>Z_(xt.home,xt.away),[xt]),Dt=st.useMemo(()=>$_(xt.home,xt.away),[xt]),tt=st.useMemo(()=>new O_({homeFormation:null,awayFormation:null},{ghost:!0,anonymous:!0}),[s]),N=J?"pens":Ee==="live"?"live":Ee==="ht"?"ht":Ee==="ended"?"ended":"pre";st.useEffect(()=>{Ee!=="none"&&tt.ingest(G,N,B)},[tt,G,N,Ee,B]);const A=st.useRef({key:"",ss:null});A.current.key!==L&&(A.current={key:L,ss:null});const[Q,ye]=st.useState(null),[me,xe]=st.useState(!1),Je=(G==null?void 0:G.ss)??null;st.useEffect(()=>{const I=A.current.ss;if(A.current.ss=Je??I,!Je||!I||Ee!=="live")return;const V=/^(\d+)-(\d+)$/.exec(I),F=/^(\d+)-(\d+)$/.exec(Je);if(!V||!F)return;const ee=[Number(V[1]),Number(V[2])],ve=[Number(F[1]),Number(F[2])];ve[0]+ve[1]<=ee[0]+ee[1]||(xe(!1),ye({from:ee,to:ve,side:ve[0]>ee[0]?"home":"away"}))},[Je,Ee]),st.useEffect(()=>ye(null),[L]),st.useEffect(()=>{if(!Q)return;const I=setTimeout(()=>xe(!0),1200),V=setTimeout(()=>ye(null),6500);return()=>{clearTimeout(I),clearTimeout(V)}},[Q]);const Oe=st.useRef({key:"",s:"",htDone:!1}),[Ve,Et]=st.useState(null);st.useEffect(()=>{const I=Oe.current;if(I.key!==L){Oe.current={key:L,s:Ee,htDone:!1},Et(null);return}let V=I.htDone;I.s==="live"&&Ee==="ended"?Et("ft"):I.s==="live"&&Ee==="ht"&&(!V||re==="extra")&&(Et("ht"),V=!0),Oe.current={key:L,s:Ee,htDone:V}},[Ee,L,re]),st.useEffect(()=>{if(!Ve)return;const I=setTimeout(()=>Et(null),gy);return()=>clearTimeout(I)},[Ve]);const[Re,Ge]=st.useState(-1);st.useEffect(()=>{if(Ee!=="live"||J)return;const I=setInterval(()=>Ge(V=>V+1),18e3);return()=>clearInterval(I)},[Ee,J]);const[dt,at]=st.useState(null),$e=st.useMemo(()=>uy((H==null?void 0:H.weather)??null),[(Ue=H==null?void 0:H.weather)==null?void 0:Ue.description,(je=H==null?void 0:H.weather)==null?void 0:je.icon,(b=H==null?void 0:H.weather)==null?void 0:b.temperature]),[ht,ct]=st.useState(null),Ot=st.useRef({key:"",opened:!1,prev:"",second:!1});Ot.current.key!==L&&(Ot.current={key:L,opened:!1,prev:"",second:!1}),st.useEffect(()=>ct(null),[L]),st.useEffect(()=>{const I=Ot.current,V=I.prev==="ht"&&I.opened&&!I.second;$e&&Ee==="live"&&(!I.opened||V)&&(V&&(I.second=!0),I.opened=!0,ct(Date.now()+2500)),I.prev=Ee},[$e,Ee,L]);const q=!!(m||Q),We=st.useRef(q);We.current=q;const[,ge]=st.useState(0);st.useEffect(()=>{if(ht==null)return;const I=Date.now(),V=setTimeout(()=>{We.current?ct(Date.now()+2800):ge(ee=>ee+1)},Math.max(0,ht-I)),F=setTimeout(()=>ct(null),Math.max(0,ht-I)+Zm);return()=>{clearTimeout(V),clearTimeout(F)}},[ht]),st.useEffect(()=>{if(ht==null||!q)return;const I=Date.now();I<ht+250&&ht-I<2e3&&ct(I+2800)},[q,ht]),st.useEffect(()=>{const I=m&&["shot","wide","goal","penalty","danger","var","red","offside"].includes(m.kind);ht!=null&&Date.now()>=ht&&(Q||I)&&ct(null)},[Q,m]);const we=st.useMemo(()=>{var I;return Math.min(window.innerWidth,((I=window.screen)==null?void 0:I.width)||9999)<760||(navigator.hardwareConcurrency??8)<=4},[]);st.useEffect(()=>{if(Re<0)return;if($e&&Re%3===2){ct(Date.now());return}at(Re);const I=setTimeout(()=>at(null),5500);return()=>clearTimeout(I)},[Re]);const He=st.useRef("0-0");He.current=(G==null?void 0:G.ss)??"0-0";const Xe=st.useRef(null);Xe.current=(G==null?void 0:G.minute)??null;const wt=Ee==="live"&&(H==null?void 0:H.added)>=1?Math.round(H.added):null,Xt=st.useRef(null);Xt.current=wt;const un=st.useRef(N);un.current=N;const Tt=st.useRef(re);Tt.current=re;const $t=st.useRef(B);$t.current=B;const bt=st.useMemo(()=>({home:Vm(Se),away:Vm(w)}),[Se,w]);if(st.useEffect(()=>{var Mn;const I=f.current,V=h.current;if(!I||!V||!d||!be)return;let F=null,ee=0,ve=!0,De=!0;const Ae={home:Pf(C,!0),away:Pf(ie,!0),logo:Pf($l().logo,!1)},ze=()=>{const[Ht,en]=He.current.split("-");return`${bt.home} ${Ht??0} · ${en??0} ${bt.away}`},Qe={director:tt,home:{name:Se,short:bt.home,color:Dt.home,kit:xt.home,keeper:ft.home},away:{name:w,short:bt.away,color:Dt.away,kit:xt.away,keeper:ft.away},homeLogo:Ae.home,awayLogo:Ae.away,brandLogo:Ae.logo,compact:!0,ghost:!0,anonymous:!0,lowPower:Math.min(window.innerWidth,((Mn=window.screen)==null?void 0:Mn.width)||9999)<760||(navigator.hardwareConcurrency??8)<=4,names:()=>!1,led:()=>{const Ht=tt.call,en=tt.possession==="away"?"#9ef0c0":"#fdbb30";if((Ht==null?void 0:Ht.kind)==="goal")return{messages:[it("GOOOOL! {name}",{name:(Ht.side==="away"?w:Se).toUpperCase()}),ze()],color:"#ffffff"};const Qt=[un.current==="ended"?it("Fim de jogo").toUpperCase()+" · "+ze():ze()],Vi=$t.current;return Tt.current==="penalties"?Qt.unshift(Vi?it("Disputa de pênaltis").toUpperCase()+" · "+bt.home+" "+Vi.h+" × "+Vi.a+" "+bt.away:it("Disputa de pênaltis").toUpperCase()):Tt.current==="extra"&&un.current!=="ended"&&Qt.unshift(it("Prorrogação").toUpperCase()),Qt.push($l().nome.toUpperCase(),it("Ao vivo").toUpperCase(),$l().nome.toUpperCase(),`${Se} × ${w}`.toUpperCase()),{messages:Qt,color:$l().cor||en}},board:()=>{const Ht=Xe.current,en=$t.current;if(en&&Tt.current==="penalties")return`${ze()}   (${en.h}-${en.a})`;const Qt=Xt.current;return un.current==="live"&&Ht!=null?`${ze()}   ${Ht}'${Qt?` +${Qt}`:""}`:ze()},label:(Ht,en)=>Qm(_y[Ht]||Ht,en),onLost:()=>{if(!ve)return;const Ht=Date.now();U.current=[...U.current.filter(en=>Ht-en<6e4),Ht],U.current.length>=3&&(z.current.glGaveUp=!0),S(en=>en+1)}};let Ne=Math.min(window.devicePixelRatio||1,1.25);const Nt=()=>{const Ht=V.getBoundingClientRect();F==null||F.resize(Math.max(1,Math.round(Ht.width)),Math.max(1,Math.round(Ht.height)),Ne)};Fi(()=>Promise.resolve().then(()=>oT),void 0,import.meta.url).then(Ht=>{if(ve)try{F=Ht.createFootScene(I,Qe),Nt(),_(!0)}catch{}}).catch(()=>{});const vt=new ResizeObserver(Nt);vt.observe(V);const Kt=new IntersectionObserver(Ht=>{De=Ht.some(en=>en.isIntersecting)},{rootMargin:"120px"});Kt.observe(V);let Jt=performance.now(),Gt=0,fn=0,zt=0,Sn=0;const ir=Ht=>{var pr;if(!ve)return;const en=Math.min(.1,(Ht-Jt)/1e3);Jt=Ht;try{tt.step(en)}catch{}const Qt=tt.call;((Qt==null?void 0:Qt.n)??0)!==Sn?(Sn=(Qt==null?void 0:Qt.n)??0,y(Qt?{...Qt}:null)):!Qt&&Sn&&y(null);const Vi=((pr=tt.live)==null?void 0:pr.side)??tt.possession;if(E(Vt=>Vt===Vi?Vt:Vi),F&&De&&document.visibilityState!=="hidden"){try{F.render(Math.max(en,1/120))}catch{}Gt+=en,fn++,Gt>=2&&(zt=Gt/fn>1/26?zt+Gt:0,zt>=4&&Ne>.75&&(Ne=Ne>1?1:.75,F.setDpr(Ne),zt=0),Gt=0,fn=0)}ee=requestAnimationFrame(ir)};return ee=requestAnimationFrame(ir),()=>{ve=!1,cancelAnimationFrame(ee),vt.disconnect(),Kt.disconnect(),F==null||F.dispose(),_(!1)}},[tt,d,be,x,C,ie,Se,w,Dt.home,Dt.away,xt,ft,bt]),!be)return l;const Gn=I=>I==="away"?w:I==="home"?Se:"",wn=I=>I==="away"?Dt.away:Dt.home,Rn=M&&Pr(wn(M))?"#0b1020":"#ffffff",yi=(Ee==="ht"||Ee==="ended")&&!Ve,[li,ci]=G!=null&&G.ss?G.ss.split("-"):["—","—"],Qn=G?[["Posse",G.home.possession,G.away.possession],["Ataques perigosos",G.home.dangerous,G.away.dangerous],["Chutes no gol",G.home.onTarget,G.away.onTarget],["Chutes pra fora",G.home.offTarget,G.away.offTarget],["Escanteios",G.home.corners,G.away.corners],["Amarelos",G.home.yellow,G.away.yellow],["Vermelhos",G.home.red,G.away.red]].filter(([,I,V])=>I!=null||V!=null):[],vn=(I,V)=>I==="Posse"?`${V}%`:String(V),Ri=Qn.filter(([,I,V])=>I!=null&&V!=null),Jn=dt!=null&&Ri.length?Ri[dt%Ri.length]:null,nr=(H==null?void 0:H.minute)??(G==null?void 0:G.minute)??0,Cn=Ee==="ht"?re==="extra"?nr>=120?it("Fim da prorrogação"):nr>=105?it("Intervalo da prorrogação"):it("Antes da prorrogação"):it("Intervalo"):it("Fim de jogo"),Ci=I=>{var V;return(V=B==null?void 0:B.seq)!=null&&V.length?B.seq.filter(F=>F.side===I).map(F=>F.ok):Array.from({length:I==="h"?(B==null?void 0:B.h)??0:(B==null?void 0:B.a)??0},()=>!0)},dr=B?[{side:"home",name:bt.home,goals:B.h,kicks:Ci("h")},{side:"away",name:bt.away,goals:B.a,kicks:Ci("a")}]:[],R=Math.max(5,...dr.map(I=>I.kicks.length)),$=!J&&!!$e&&ht!=null&&Date.now()>=ht&&Date.now()<ht+Zm,se=Ee==="live"&&!($&&!Q)&&(Q||m||Jn);return le.jsx("div",{className:"frd-box",children:le.jsxs("div",{ref:h,className:"frd-b",children:[le.jsx("canvas",{ref:f,role:"img","aria-label":it("Radar ao vivo")},`${x}|${At}`),!g&&le.jsx("div",{className:"frd-m",children:it("Montando o campo…")}),M&&Ee==="live"&&!J&&le.jsxs("span",{className:Pr(wn(M))?"frd-p frd-pl":"frd-p",style:{background:wn(M),color:Rn},children:[le.jsx("i",{style:{background:Rn}}),le.jsx("span",{children:it("Posse · {team}",{team:Gn(M)})})]}),Ee==="live"&&!J&&(re==="extra"||wt)&&le.jsxs("div",{className:"frd-bt",children:[re==="extra"&&le.jsx("span",{className:"frd-x",children:it("Prorrogação")}),wt&&le.jsxs("span",{className:"frd-ad",children:[le.jsx("i",{}),it("+{n}' de acréscimo",{n:wt})]})]}),Ee==="live"&&!J&&$&&!Q&&le.jsx(py,{weather:$e,lowPower:we},ht??0),J&&le.jsxs("div",{className:"frd-pens",children:[le.jsx("b",{children:it("Disputa de pênaltis")}),dr.map(I=>le.jsxs("div",{className:"frd-pr",children:[le.jsx("i",{style:{background:wn(I.side)}}),le.jsx("span",{children:I.name}),le.jsx("span",{className:"frd-dots",children:Array.from({length:R},(V,F)=>le.jsx("em",{className:I.kicks[F]==null?"":I.kicks[F]?"ok":"no"},F))}),le.jsx("strong",{children:I.goals})]},I.side))]}),se&&le.jsxs("div",{className:J?"frd-top frd-tpb":"frd-top",children:[Q&&le.jsxs("div",{className:"frd-gol",children:[le.jsx("span",{className:Q.side==="home"&&me?"on":"",children:bt.home}),le.jsxs("span",{className:me?"frd-gn frd-gu":"frd-gn",children:[le.jsx("span",{className:Q.side==="home"&&me?"on":"",children:me?Q.to[0]:Q.from[0]}),le.jsx("em",{children:"×"}),le.jsx("span",{className:Q.side==="away"&&me?"on":"",children:me?Q.to[1]:Q.from[1]})]}),le.jsx("span",{className:Q.side==="away"&&me?"on":"",children:bt.away})]}),!Q&&!m&&!J&&Jn&&le.jsxs("span",{className:"frd-st",children:[le.jsx("em",{children:it(Jn[0])}),le.jsxs("b",{children:[bt.home," ",vn(Jn[0],Jn[1])," × ",vn(Jn[0],Jn[2])," ",bt.away]})]}),m&&le.jsxs("span",{className:"frd-c","data-tone":Sy[m.kind],children:[m.side&&le.jsx("i",{style:{background:wn(m.side)}}),xy.has(m.kind)&&le.jsx(Ym,{size:14}),le.jsx("span",{className:"frd-ct",children:Qm(yy[m.kind]||m.kind,{team:Gn(m.side)})})]})]}),Ve&&(Ee==="ht"||Ee==="ended")&&le.jsx("div",{className:"frd-w",children:le.jsxs("div",{children:[le.jsx(Ym,{size:40}),le.jsx("b",{children:Ve==="ht"&&re==="extra"?Cn:it(Ve==="ht"?"O juiz apitou · intervalo":"O juiz apitou · fim de jogo")}),le.jsxs("strong",{children:[bt.home," ",li??"—",le.jsx("em",{children:"–"}),ci??"—"," ",bt.away]})]})}),yi&&le.jsx("div",{className:"frd-o",children:le.jsxs("div",{className:"frd-oc",children:[le.jsx("b",{children:Cn}),le.jsxs("div",{className:"frd-os",children:[le.jsx("span",{children:Se}),le.jsxs("strong",{children:[li??"—",le.jsx("em",{children:"–"}),ci??"—"]}),le.jsx("span",{children:w})]}),Ee==="ended"&&B&&le.jsx("p",{className:"frd-op",children:it("Pênaltis {h} × {a}",{h:B.h,a:B.a})}),Qn.length>0&&le.jsx("div",{className:"frd-rows",children:Qn.map(([I,V,F])=>le.jsxs("div",{children:[le.jsx("strong",{children:V==null?"—":vn(I,V)}),le.jsx("span",{children:it(I)}),le.jsx("strong",{children:F==null?"—":vn(I,F)})]},I))})]})})]})})}function Ey(){const[s,e]=st.useState(0);return window.__REMONTA=()=>e(t=>t+1),le.jsx("div",{className:"r3",children:le.jsx(My,{id:"1",homeName:window.__MARCA.casa,awayName:window.__MARCA.fora},s)})}sy().then(()=>D_.createRoot(document.getElementById("radar")).render(le.jsx(Ey,{})));const wy={Intervalo:"Half-time",Prorrogação:"Extra time","Fim de jogo":"Final",Posse:"Possession",Escanteios:"Corners","Ataques perigosos":"Dangerous attacks",Amarelos:"Yellow cards",Vermelhos:"Red cards","Chutes no gol":"Shots on target","Chutes pra fora":"Shots off target","GOL! {name}":"GOAL! {name}","Defesa · {name}":"Save · {name}","Chute · {name}":"Shot · {name}","Pra fora · {name}":"Off target · {name}",Cartão:"Card",Expulso:"Sent off",Impedimento:"Offside","Falta!":"Foul!",Árbitro:"Referee","Pênalti!":"Penalty!","Ataque perigoso · {team}":"Dangerous attack · {team}","Finalização · {team}":"Shot · {team}","Pra fora · {team}":"Off target · {team}","Defesa · {team}":"Save · {team}","GOL! {team}":"GOAL! {team}","Escanteio · {team}":"Corner · {team}","Falta · bola pro {team}":"Free kick · ball to {team}","Tiro de meta · {team}":"Goal kick · {team}","Lateral · {team}":"Throw-in · {team}","Impedimento · {team}":"Offside · {team}","Cartão amarelo · {team}":"Yellow card · {team}","Cartão vermelho · {team}":"Red card · {team}","Substituição · {team}":"Substitution · {team}","Jogo parado":"Play stopped","Saída de bola · {team}":"Kick-off · {team}","Pênalti · {team}":"Penalty · {team}","VAR · revisão em andamento":"VAR · review in progress","Pênalti perdido · {team}":"Penalty missed · {team}","Disputa de pênaltis!":"Penalty shootout!","Na marca · {team}":"On the spot · {team}","Converteu! {team}":"Scored! {team}","Defendeu! {team}":"Saved! {team}","Errou! {team}":"Missed! {team}","Radar ao vivo":"Live radar","Montando o campo…":"Loading pitch…","Posse · {team}":"Possession · {team}","+{n}' de acréscimo":"+{n}' added","Disputa de pênaltis":"Penalty shootout","Pênaltis {h} × {a}":"Penalties {h} × {a}","O juiz apitou · intervalo":"Referee whistled · half-time","O juiz apitou · fim de jogo":"Referee whistled · full time","Fim da prorrogação":"End of extra time","Intervalo da prorrogação":"Extra time half-time","Antes da prorrogação":"Before extra time","GOOOOL! {name}":"GOAL! {name}","Noite de céu limpo":"Clear night","Céu limpo":"Clear sky",Nublado:"Cloudy","Chuva fraca":"Light rain",Chuva:"Rain","Chuva forte":"Heavy rain",Temporal:"Thunderstorm",Neve:"Snow",Neblina:"Mist",h:"h","Ao vivo":"Live"},Ty=Object.freeze(Object.defineProperty({__proto__:null,default:wy},Symbol.toStringTag,{value:"Module"})),Ay={Intervalo:"Descanso",Prorrogação:"Prórroga","Fim de jogo":"Final del partido",Posse:"Posesión",Escanteios:"Saques de esquina","Ataques perigosos":"Ataques peligrosos",Amarelos:"Amarillas",Vermelhos:"Rojas","Chutes no gol":"Tiros a puerta","Chutes pra fora":"Tiros fuera","GOL! {name}":"¡GOL! {name}","Defesa · {name}":"Parada · {name}","Chute · {name}":"Remate · {name}","Pra fora · {name}":"Fuera · {name}",Cartão:"Tarjeta",Expulso:"Expulsado",Impedimento:"Fuera de juego","Falta!":"¡Falta!",Árbitro:"Árbitro","Pênalti!":"¡Penalti!","Ataque perigoso · {team}":"Ataque peligroso · {team}","Finalização · {team}":"Remate · {team}","Pra fora · {team}":"Fuera · {team}","Defesa · {team}":"Parada · {team}","GOL! {team}":"¡GOL! {team}","Escanteio · {team}":"Córner · {team}","Falta · bola pro {team}":"Falta · balón para {team}","Tiro de meta · {team}":"Saque de puerta · {team}","Lateral · {team}":"Saque de banda · {team}","Impedimento · {team}":"Fuera de juego · {team}","Cartão amarelo · {team}":"Tarjeta amarilla · {team}","Cartão vermelho · {team}":"Tarjeta roja · {team}","Substituição · {team}":"Sustitución · {team}","Jogo parado":"Juego detenido","Saída de bola · {team}":"Saque inicial · {team}","Pênalti · {team}":"Penalti · {team}","VAR · revisão em andamento":"VAR · revisión en curso","Pênalti perdido · {team}":"Penalti fallado · {team}","Disputa de pênaltis!":"¡Tanda de penaltis!","Na marca · {team}":"En el punto · {team}","Converteu! {team}":"¡Marcó! {team}","Defendeu! {team}":"¡Detenido! {team}","Errou! {team}":"¡Fallido! {team}","Radar ao vivo":"Radar en vivo","Montando o campo…":"Cargando campo…","Posse · {team}":"Posesión · {team}","+{n}' de acréscimo":"+{n}' extra","Disputa de pênaltis":"Tanda de penaltis","Pênaltis {h} × {a}":"Penaltis {h} × {a}","O juiz apitou · intervalo":"El árbitro pitó · descanso","O juiz apitou · fim de jogo":"El árbitro pitó · fin del partido","Fim da prorrogação":"Fin de la prórroga","Intervalo da prorrogação":"Descanso de la prórroga","Antes da prorrogação":"Antes de la prórroga","GOOOOL! {name}":"¡GOOOL! {name}","Noite de céu limpo":"Noche despejada","Céu limpo":"Cielo despejado",Nublado:"Nublado","Chuva fraca":"Lluvia ligera",Chuva:"Lluvia","Chuva forte":"Lluvia fuerte",Temporal:"Tormenta",Neve:"Nieve",Neblina:"Niebla",h:"h","Ao vivo":"En vivo"},by=Object.freeze(Object.defineProperty({__proto__:null,default:Ay},Symbol.toStringTag,{value:"Module"})),Ry={},Cy=Object.freeze(Object.defineProperty({__proto__:null,default:Ry},Symbol.toStringTag,{value:"Module"})),Py={},Ly=Object.freeze(Object.defineProperty({__proto__:null,default:Py},Symbol.toStringTag,{value:"Module"})),Dy={},Ny=Object.freeze(Object.defineProperty({__proto__:null,default:Dy},Symbol.toStringTag,{value:"Module"})),Iy={},ky=Object.freeze(Object.defineProperty({__proto__:null,default:Iy},Symbol.toStringTag,{value:"Module"})),Uy={},Fy=Object.freeze(Object.defineProperty({__proto__:null,default:Uy},Symbol.toStringTag,{value:"Module"})),Oy={"Intervalo":"中场休息","Prorrogação":"加时赛","Fim de jogo":"全场结束","Posse":"控球率","Escanteios":"角球","Ataques perigosos":"危险进攻","Amarelos":"黄牌","Vermelhos":"红牌","Chutes no gol":"射正","Chutes pra fora":"射偏","GOL! {name}":"进球！{name}","Defesa · {name}":"扑救 · {name}","Chute · {name}":"射门 · {name}","Pra fora · {name}":"射偏 · {name}","Cartão":"黄红牌","Expulso":"罚下","Impedimento":"越位","Falta!":"犯规！","Árbitro":"裁判","Pênalti!":"点球！","Ataque perigoso · {team}":"危险进攻 · {team}","Finalização · {team}":"射门 · {team}","Pra fora · {team}":"射偏 · {team}","Defesa · {team}":"扑救 · {team}","GOL! {team}":"进球！{team}","Escanteio · {team}":"角球 · {team}","Falta · bola pro {team}":"任意球 · {team} 球权","Tiro de meta · {team}":"球门球 · {team}","Lateral · {team}":"界外球 · {team}","Impedimento · {team}":"越位 · {team}","Cartão amarelo · {team}":"黄牌 · {team}","Cartão vermelho · {team}":"红牌 · {team}","Substituição · {team}":"换人 · {team}","Jogo parado":"比赛暂停","Saída de bola · {team}":"开球 · {team}","Pênalti · {team}":"点球 · {team}","VAR · revisão em andamento":"VAR · 正在回看","Pênalti perdido · {team}":"点球未进 · {team}","Disputa de pênaltis!":"点球大战！","Na marca · {team}":"主罚点球 · {team}","Converteu! {team}":"罚进！{team}","Defendeu! {team}":"扑出！{team}","Errou! {team}":"罚失！{team}","Radar ao vivo":"实时雷达","Montando o campo…":"正在加载球场…","Posse · {team}":"控球 · {team}","+{n}' de acréscimo":"补时 +{n}'","Disputa de pênaltis":"点球大战","Pênaltis {h} × {a}":"点球 {h} × {a}","O juiz apitou · intervalo":"裁判鸣哨 · 中场休息","O juiz apitou · fim de jogo":"裁判鸣哨 · 全场结束","Fim da prorrogação":"加时赛结束","Intervalo da prorrogação":"加时赛中场休息","Antes da prorrogação":"加时赛开始前","GOOOOL! {name}":"进球！{name}","Noite de céu limpo":"晴朗的夜晚","Céu limpo":"晴","Nublado":"多云","Chuva fraca":"小雨","Chuva":"雨","Chuva forte":"大雨","Temporal":"雷暴","Neve":"雪","Neblina":"雾","h":"时","Ao vivo":"直播"},zy=Object.freeze(Object.defineProperty({__proto__:null,default:Oy},Symbol.toStringTag,{value:"Module"})),By={},Hy=Object.freeze(Object.defineProperty({__proto__:null,default:By},Symbol.toStringTag,{value:"Module"})),Vy={},Gy=Object.freeze(Object.defineProperty({__proto__:null,default:Vy},Symbol.toStringTag,{value:"Module"})),Wy={},Xy=Object.freeze(Object.defineProperty({__proto__:null,default:Wy},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rd="169",jy=0,Jm=1,qy=2,lg=1,Yy=2,Rr=3,fs=0,_i=1,zi=2,as=0,ko=1,Dc=2,e0=3,t0=4,$y=5,Fs=100,Ky=101,Zy=102,Qy=103,Jy=104,ex=200,tx=201,nx=202,ix=203,dh=204,ph=205,rx=206,sx=207,ox=208,ax=209,lx=210,cx=211,ux=212,fx=213,hx=214,mh=0,gh=1,vh=2,Oo=3,_h=4,yh=5,xh=6,Sh=7,cg=0,dx=1,px=2,ls=0,mx=1,gx=2,vx=3,_x=4,yx=5,xx=6,Sx=7,ug=300,zo=301,Bo=302,Mh=303,Eh=304,Xc=306,Ba=1e3,zs=1001,wh=1002,Hi=1003,Mx=1004,Kl=1005,er=1006,Lf=1007,Bs=1008,Ir=1009,fg=1010,hg=1011,Ha=1012,sd=1013,Vs=1014,Lr=1015,Va=1016,od=1017,ad=1018,Ho=1020,dg=35902,pg=1021,mg=1022,tr=1023,gg=1024,vg=1025,Uo=1026,Vo=1027,_g=1028,ld=1029,yg=1030,cd=1031,ud=1033,Tc=33776,Ac=33777,bc=33778,Rc=33779,Th=35840,Ah=35841,bh=35842,Rh=35843,Ch=36196,Ph=37492,Lh=37496,Dh=37808,Nh=37809,Ih=37810,kh=37811,Uh=37812,Fh=37813,Oh=37814,zh=37815,Bh=37816,Hh=37817,Vh=37818,Gh=37819,Wh=37820,Xh=37821,Cc=36492,jh=36494,qh=36495,xg=36283,Yh=36284,$h=36285,Kh=36286,Ex=3200,wx=3201,Sg=0,Tx=1,os="",Kn="srgb",ds="srgb-linear",fd="display-p3",jc="display-p3-linear",Nc="linear",ln="srgb",Ic="rec709",kc="p3",mo=7680,n0=519,Ax=512,bx=513,Rx=514,Mg=515,Cx=516,Px=517,Lx=518,Dx=519,Zh=35044,i0="300 es",Dr=2e3,Uc=2001;class Wo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=Math.PI/180,Qh=180/Math.PI;function cs(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Yn[s&255]+Yn[s>>8&255]+Yn[s>>16&255]+Yn[s>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[r&255]+Yn[r>>8&255]+Yn[r>>16&255]+Yn[r>>24&255]).toLowerCase()}function vi(s,e,t){return Math.max(e,Math.min(t,s))}function Nx(s,e){return(s%e+e)%e}function Nf(s,e,t){return(1-t)*s+t*e}function fr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ft{constructor(e=0,t=0){Ft.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vi(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(e,t,r,o,l,u,f,h,d){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,h,d)}set(e,t,r,o,l,u,f,h,d){const g=this.elements;return g[0]=e,g[1]=o,g[2]=f,g[3]=t,g[4]=l,g[5]=h,g[6]=r,g[7]=u,g[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[3],h=r[6],d=r[1],g=r[4],_=r[7],m=r[2],y=r[5],M=r[8],E=o[0],x=o[3],S=o[6],D=o[1],P=o[4],L=o[7],H=o[2],z=o[5],U=o[8];return l[0]=u*E+f*D+h*H,l[3]=u*x+f*P+h*z,l[6]=u*S+f*L+h*U,l[1]=d*E+g*D+_*H,l[4]=d*x+g*P+_*z,l[7]=d*S+g*L+_*U,l[2]=m*E+y*D+M*H,l[5]=m*x+y*P+M*z,l[8]=m*S+y*L+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],g=e[8];return t*u*g-t*f*d-r*l*g+r*f*h+o*l*d-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],g=e[8],_=g*u-f*d,m=f*h-g*l,y=d*l-u*h,M=t*_+r*m+o*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=_*E,e[1]=(o*d-g*r)*E,e[2]=(f*r-o*u)*E,e[3]=m*E,e[4]=(g*t-o*h)*E,e[5]=(o*l-f*t)*E,e[6]=y*E,e[7]=(r*h-d*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,f){const h=Math.cos(l),d=Math.sin(l);return this.set(r*h,r*d,-r*(h*u+d*f)+u+e,-o*d,o*h,-o*(-d*u+h*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(If.makeScale(e,t)),this}rotate(e){return this.premultiply(If.makeRotation(-e)),this}translate(e,t){return this.premultiply(If.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const If=new Ut;function Eg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Fc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ix(){const s=Fc("canvas");return s.style.display="block",s}const r0={};function Pc(s){s in r0||(r0[s]=!0,console.warn(s))}function kx(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Ux(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const s0=new Ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),o0=new Ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ra={[ds]:{transfer:Nc,primaries:Ic,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Kn]:{transfer:ln,primaries:Ic,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[jc]:{transfer:Nc,primaries:kc,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(o0),fromReference:s=>s.applyMatrix3(s0)},[fd]:{transfer:ln,primaries:kc,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(o0),fromReference:s=>s.applyMatrix3(s0).convertLinearToSRGB()}},Ox=new Set([ds,jc]),Zt={enabled:!0,_workingColorSpace:ds,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ox.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const r=Ra[e].toReference,o=Ra[t].fromReference;return o(r(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Ra[s].primaries},getTransfer:function(s){return s===os?Nc:Ra[s].transfer},getLuminanceCoefficients:function(s,e=this._workingColorSpace){return s.fromArray(Ra[e].luminanceCoefficients)}};function Fo(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function kf(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let go;class zx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{go===void 0&&(go=Fc("canvas")),go.width=e.width,go.height=e.height;const r=go.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=go}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=Fo(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Fo(t[r]/255)*255):t[r]=Fo(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bx=0;class wg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(Uf(o[u].image)):l.push(Uf(o[u]))}else l=Uf(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Uf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hx=0;class ai extends Wo{constructor(e=ai.DEFAULT_IMAGE,t=ai.DEFAULT_MAPPING,r=zs,o=zs,l=er,u=Bs,f=tr,h=Ir,d=ai.DEFAULT_ANISOTROPY,g=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=cs(),this.name="",this.source=new wg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=d,this.format=f,this.internalFormat=null,this.type=h,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ug)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ba:e.x=e.x-Math.floor(e.x);break;case zs:e.x=e.x<0?0:1;break;case wh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ba:e.y=e.y-Math.floor(e.y);break;case zs:e.y=e.y<0?0:1;break;case wh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=ug;ai.DEFAULT_ANISOTROPY=1;class yn{constructor(e=0,t=0,r=0,o=1){yn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,d=h[0],g=h[4],_=h[8],m=h[1],y=h[5],M=h[9],E=h[2],x=h[6],S=h[10];if(Math.abs(g-m)<.01&&Math.abs(_-E)<.01&&Math.abs(M-x)<.01){if(Math.abs(g+m)<.1&&Math.abs(_+E)<.1&&Math.abs(M+x)<.1&&Math.abs(d+y+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(d+1)/2,L=(y+1)/2,H=(S+1)/2,z=(g+m)/4,U=(_+E)/4,Z=(M+x)/4;return P>L&&P>H?P<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(P),o=z/r,l=U/r):L>H?L<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(L),r=z/o,l=Z/o):H<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(H),r=U/l,o=Z/l),this.set(r,o,l,t),this}let D=Math.sqrt((x-M)*(x-M)+(_-E)*(_-E)+(m-g)*(m-g));return Math.abs(D)<.001&&(D=1),this.x=(x-M)/D,this.y=(_-E)/D,this.z=(m-g)/D,this.w=Math.acos((d+y+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vx extends Wo{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:er,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new ai(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let f=0;f<u;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new wg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gs extends Vx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Tg extends ai{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Hi,this.minFilter=Hi,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gx extends ai{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Hi,this.minFilter=Hi,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ga{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,f){let h=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];const m=l[u+0],y=l[u+1],M=l[u+2],E=l[u+3];if(f===0){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(f===1){e[t+0]=m,e[t+1]=y,e[t+2]=M,e[t+3]=E;return}if(_!==E||h!==m||d!==y||g!==M){let x=1-f;const S=h*m+d*y+g*M+_*E,D=S>=0?1:-1,P=1-S*S;if(P>Number.EPSILON){const H=Math.sqrt(P),z=Math.atan2(H,S*D);x=Math.sin(x*z)/H,f=Math.sin(f*z)/H}const L=f*D;if(h=h*x+m*L,d=d*x+y*L,g=g*x+M*L,_=_*x+E*L,x===1-f){const H=1/Math.sqrt(h*h+d*d+g*g+_*_);h*=H,d*=H,g*=H,_*=H}}e[t]=h,e[t+1]=d,e[t+2]=g,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,l,u){const f=r[o],h=r[o+1],d=r[o+2],g=r[o+3],_=l[u],m=l[u+1],y=l[u+2],M=l[u+3];return e[t]=f*M+g*_+h*y-d*m,e[t+1]=h*M+g*m+d*_-f*y,e[t+2]=d*M+g*y+f*m-h*_,e[t+3]=g*M-f*_-h*m-d*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,h=Math.sin,d=f(r/2),g=f(o/2),_=f(l/2),m=h(r/2),y=h(o/2),M=h(l/2);switch(u){case"XYZ":this._x=m*g*_+d*y*M,this._y=d*y*_-m*g*M,this._z=d*g*M+m*y*_,this._w=d*g*_-m*y*M;break;case"YXZ":this._x=m*g*_+d*y*M,this._y=d*y*_-m*g*M,this._z=d*g*M-m*y*_,this._w=d*g*_+m*y*M;break;case"ZXY":this._x=m*g*_-d*y*M,this._y=d*y*_+m*g*M,this._z=d*g*M+m*y*_,this._w=d*g*_-m*y*M;break;case"ZYX":this._x=m*g*_-d*y*M,this._y=d*y*_+m*g*M,this._z=d*g*M-m*y*_,this._w=d*g*_+m*y*M;break;case"YZX":this._x=m*g*_+d*y*M,this._y=d*y*_+m*g*M,this._z=d*g*M-m*y*_,this._w=d*g*_-m*y*M;break;case"XZY":this._x=m*g*_-d*y*M,this._y=d*y*_-m*g*M,this._z=d*g*M+m*y*_,this._w=d*g*_+m*y*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],f=t[5],h=t[9],d=t[2],g=t[6],_=t[10],m=r+f+_;if(m>0){const y=.5/Math.sqrt(m+1);this._w=.25/y,this._x=(g-h)*y,this._y=(l-d)*y,this._z=(u-o)*y}else if(r>f&&r>_){const y=2*Math.sqrt(1+r-f-_);this._w=(g-h)/y,this._x=.25*y,this._y=(o+u)/y,this._z=(l+d)/y}else if(f>_){const y=2*Math.sqrt(1+f-r-_);this._w=(l-d)/y,this._x=(o+u)/y,this._y=.25*y,this._z=(h+g)/y}else{const y=2*Math.sqrt(1+_-r-f);this._w=(u-o)/y,this._x=(l+d)/y,this._y=(h+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vi(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,f=t._x,h=t._y,d=t._z,g=t._w;return this._x=r*g+u*f+o*d-l*h,this._y=o*g+u*h+l*f-r*d,this._z=l*g+u*d+r*h-o*f,this._w=u*g-r*f-o*h-l*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let f=u*e._w+r*e._x+o*e._y+l*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const h=1-f*f;if(h<=Number.EPSILON){const y=1-t;return this._w=y*u+t*this._w,this._x=y*r+t*this._x,this._y=y*o+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const d=Math.sqrt(h),g=Math.atan2(d,f),_=Math.sin((1-t)*g)/d,m=Math.sin(t*g)/d;return this._w=u*_+this._w*m,this._x=r*_+this._x*m,this._y=o*_+this._y*m,this._z=l*_+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,t=0,r=0){ne.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(a0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(a0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,f=e.z,h=e.w,d=2*(u*o-f*r),g=2*(f*t-l*o),_=2*(l*r-u*t);return this.x=t+h*d+u*_-f*g,this.y=r+h*g+f*d-l*_,this.z=o+h*_+l*g-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,f=t.y,h=t.z;return this.x=o*h-l*f,this.y=l*u-r*h,this.z=r*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ff.copy(this).projectOnVector(e),this.sub(Ff)}reflect(e){return this.sub(Ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vi(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ff=new ne,a0=new Ga;class Wa{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Ki):Ki.fromBufferAttribute(l,u),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zl.copy(r.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),Ql.subVectors(this.max,Ca),vo.subVectors(e.a,Ca),_o.subVectors(e.b,Ca),yo.subVectors(e.c,Ca),es.subVectors(_o,vo),ts.subVectors(yo,_o),Cs.subVectors(vo,yo);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Cs.z,Cs.y,es.z,0,-es.x,ts.z,0,-ts.x,Cs.z,0,-Cs.x,-es.y,es.x,0,-ts.y,ts.x,0,-Cs.y,Cs.x,0];return!Of(t,vo,_o,yo,Ql)||(t=[1,0,0,0,1,0,0,0,1],!Of(t,vo,_o,yo,Ql))?!1:(Jl.crossVectors(es,ts),t=[Jl.x,Jl.y,Jl.z],Of(t,vo,_o,yo,Ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Er=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Ki=new ne,Zl=new Wa,vo=new ne,_o=new ne,yo=new ne,es=new ne,ts=new ne,Cs=new ne,Ca=new ne,Ql=new ne,Jl=new ne,Ps=new ne;function Of(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Ps.fromArray(s,l);const f=o.x*Math.abs(Ps.x)+o.y*Math.abs(Ps.y)+o.z*Math.abs(Ps.z),h=e.dot(Ps),d=t.dot(Ps),g=r.dot(Ps);if(Math.max(-Math.max(h,d,g),Math.min(h,d,g))>f)return!1}return!0}const Wx=new Wa,Pa=new ne,zf=new ne;class Xa{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Wx.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);const t=Pa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Pa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(zf)),this.expandByPoint(Pa.copy(e.center).sub(zf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wr=new ne,Bf=new ne,ec=new ne,ns=new ne,Hf=new ne,tc=new ne,Vf=new ne;class hd{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wr.copy(this.origin).addScaledVector(this.direction,t),wr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Bf.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Bf);const l=e.distanceTo(t)*.5,u=-this.direction.dot(ec),f=ns.dot(this.direction),h=-ns.dot(ec),d=ns.lengthSq(),g=Math.abs(1-u*u);let _,m,y,M;if(g>0)if(_=u*h-f,m=u*f-h,M=l*g,_>=0)if(m>=-M)if(m<=M){const E=1/g;_*=E,m*=E,y=_*(_+u*m+2*f)+m*(u*_+m+2*h)+d}else m=l,_=Math.max(0,-(u*m+f)),y=-_*_+m*(m+2*h)+d;else m=-l,_=Math.max(0,-(u*m+f)),y=-_*_+m*(m+2*h)+d;else m<=-M?(_=Math.max(0,-(-u*l+f)),m=_>0?-l:Math.min(Math.max(-l,-h),l),y=-_*_+m*(m+2*h)+d):m<=M?(_=0,m=Math.min(Math.max(-l,-h),l),y=m*(m+2*h)+d):(_=Math.max(0,-(u*l+f)),m=_>0?l:Math.min(Math.max(-l,-h),l),y=-_*_+m*(m+2*h)+d);else m=u>0?-l:l,_=Math.max(0,-(u*m+f)),y=-_*_+m*(m+2*h)+d;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Bf).addScaledVector(ec,m),y}intersectSphere(e,t){wr.subVectors(e.center,this.origin);const r=wr.dot(this.direction),o=wr.dot(wr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=r-u,h=r+u;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,f,h;const d=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,m=this.origin;return d>=0?(r=(e.min.x-m.x)*d,o=(e.max.x-m.x)*d):(r=(e.max.x-m.x)*d,o=(e.min.x-m.x)*d),g>=0?(l=(e.min.y-m.y)*g,u=(e.max.y-m.y)*g):(l=(e.max.y-m.y)*g,u=(e.min.y-m.y)*g),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),_>=0?(f=(e.min.z-m.z)*_,h=(e.max.z-m.z)*_):(f=(e.max.z-m.z)*_,h=(e.min.z-m.z)*_),r>h||f>o)||((f>r||r!==r)&&(r=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,wr)!==null}intersectTriangle(e,t,r,o,l){Hf.subVectors(t,e),tc.subVectors(r,e),Vf.crossVectors(Hf,tc);let u=this.direction.dot(Vf),f;if(u>0){if(o)return null;f=1}else if(u<0)f=-1,u=-u;else return null;ns.subVectors(this.origin,e);const h=f*this.direction.dot(tc.crossVectors(ns,tc));if(h<0)return null;const d=f*this.direction.dot(Hf.cross(ns));if(d<0||h+d>u)return null;const g=-f*ns.dot(Vf);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cn{constructor(e,t,r,o,l,u,f,h,d,g,_,m,y,M,E,x){cn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,h,d,g,_,m,y,M,E,x)}set(e,t,r,o,l,u,f,h,d,g,_,m,y,M,E,x){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=l,S[5]=u,S[9]=f,S[13]=h,S[2]=d,S[6]=g,S[10]=_,S[14]=m,S[3]=y,S[7]=M,S[11]=E,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cn().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/xo.setFromMatrixColumn(e,0).length(),l=1/xo.setFromMatrixColumn(e,1).length(),u=1/xo.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),h=Math.cos(o),d=Math.sin(o),g=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const m=u*g,y=u*_,M=f*g,E=f*_;t[0]=h*g,t[4]=-h*_,t[8]=d,t[1]=y+M*d,t[5]=m-E*d,t[9]=-f*h,t[2]=E-m*d,t[6]=M+y*d,t[10]=u*h}else if(e.order==="YXZ"){const m=h*g,y=h*_,M=d*g,E=d*_;t[0]=m+E*f,t[4]=M*f-y,t[8]=u*d,t[1]=u*_,t[5]=u*g,t[9]=-f,t[2]=y*f-M,t[6]=E+m*f,t[10]=u*h}else if(e.order==="ZXY"){const m=h*g,y=h*_,M=d*g,E=d*_;t[0]=m-E*f,t[4]=-u*_,t[8]=M+y*f,t[1]=y+M*f,t[5]=u*g,t[9]=E-m*f,t[2]=-u*d,t[6]=f,t[10]=u*h}else if(e.order==="ZYX"){const m=u*g,y=u*_,M=f*g,E=f*_;t[0]=h*g,t[4]=M*d-y,t[8]=m*d+E,t[1]=h*_,t[5]=E*d+m,t[9]=y*d-M,t[2]=-d,t[6]=f*h,t[10]=u*h}else if(e.order==="YZX"){const m=u*h,y=u*d,M=f*h,E=f*d;t[0]=h*g,t[4]=E-m*_,t[8]=M*_+y,t[1]=_,t[5]=u*g,t[9]=-f*g,t[2]=-d*g,t[6]=y*_+M,t[10]=m-E*_}else if(e.order==="XZY"){const m=u*h,y=u*d,M=f*h,E=f*d;t[0]=h*g,t[4]=-_,t[8]=d*g,t[1]=m*_+E,t[5]=u*g,t[9]=y*_-M,t[2]=M*_-y,t[6]=f*g,t[10]=E*_+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xx,e,jx)}lookAt(e,t,r){const o=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),is.crossVectors(r,Ti),is.lengthSq()===0&&(Math.abs(r.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),is.crossVectors(r,Ti)),is.normalize(),nc.crossVectors(Ti,is),o[0]=is.x,o[4]=nc.x,o[8]=Ti.x,o[1]=is.y,o[5]=nc.y,o[9]=Ti.y,o[2]=is.z,o[6]=nc.z,o[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[4],h=r[8],d=r[12],g=r[1],_=r[5],m=r[9],y=r[13],M=r[2],E=r[6],x=r[10],S=r[14],D=r[3],P=r[7],L=r[11],H=r[15],z=o[0],U=o[4],Z=o[8],Se=o[12],w=o[1],C=o[5],ie=o[9],G=o[13],ce=o[2],Te=o[6],re=o[10],Me=o[14],B=o[3],_e=o[7],j=o[11],O=o[15];return l[0]=u*z+f*w+h*ce+d*B,l[4]=u*U+f*C+h*Te+d*_e,l[8]=u*Z+f*ie+h*re+d*j,l[12]=u*Se+f*G+h*Me+d*O,l[1]=g*z+_*w+m*ce+y*B,l[5]=g*U+_*C+m*Te+y*_e,l[9]=g*Z+_*ie+m*re+y*j,l[13]=g*Se+_*G+m*Me+y*O,l[2]=M*z+E*w+x*ce+S*B,l[6]=M*U+E*C+x*Te+S*_e,l[10]=M*Z+E*ie+x*re+S*j,l[14]=M*Se+E*G+x*Me+S*O,l[3]=D*z+P*w+L*ce+H*B,l[7]=D*U+P*C+L*Te+H*_e,l[11]=D*Z+P*ie+L*re+H*j,l[15]=D*Se+P*G+L*Me+H*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],f=e[5],h=e[9],d=e[13],g=e[2],_=e[6],m=e[10],y=e[14],M=e[3],E=e[7],x=e[11],S=e[15];return M*(+l*h*_-o*d*_-l*f*m+r*d*m+o*f*y-r*h*y)+E*(+t*h*y-t*d*m+l*u*m-o*u*y+o*d*g-l*h*g)+x*(+t*d*_-t*f*y-l*u*_+r*u*y+l*f*g-r*d*g)+S*(-o*f*g-t*h*_+t*f*m+o*u*_-r*u*m+r*h*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],d=e[7],g=e[8],_=e[9],m=e[10],y=e[11],M=e[12],E=e[13],x=e[14],S=e[15],D=_*x*d-E*m*d+E*h*y-f*x*y-_*h*S+f*m*S,P=M*m*d-g*x*d-M*h*y+u*x*y+g*h*S-u*m*S,L=g*E*d-M*_*d+M*f*y-u*E*y-g*f*S+u*_*S,H=M*_*h-g*E*h-M*f*m+u*E*m+g*f*x-u*_*x,z=t*D+r*P+o*L+l*H;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/z;return e[0]=D*U,e[1]=(E*m*l-_*x*l-E*o*y+r*x*y+_*o*S-r*m*S)*U,e[2]=(f*x*l-E*h*l+E*o*d-r*x*d-f*o*S+r*h*S)*U,e[3]=(_*h*l-f*m*l-_*o*d+r*m*d+f*o*y-r*h*y)*U,e[4]=P*U,e[5]=(g*x*l-M*m*l+M*o*y-t*x*y-g*o*S+t*m*S)*U,e[6]=(M*h*l-u*x*l-M*o*d+t*x*d+u*o*S-t*h*S)*U,e[7]=(u*m*l-g*h*l+g*o*d-t*m*d-u*o*y+t*h*y)*U,e[8]=L*U,e[9]=(M*_*l-g*E*l-M*r*y+t*E*y+g*r*S-t*_*S)*U,e[10]=(u*E*l-M*f*l+M*r*d-t*E*d-u*r*S+t*f*S)*U,e[11]=(g*f*l-u*_*l-g*r*d+t*_*d+u*r*y-t*f*y)*U,e[12]=H*U,e[13]=(g*E*o-M*_*o+M*r*m-t*E*m-g*r*x+t*_*x)*U,e[14]=(M*f*o-u*E*o-M*r*h+t*E*h+u*r*x-t*f*x)*U,e[15]=(u*_*o-g*f*o+g*r*h-t*_*h-u*r*m+t*f*m)*U,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,f=e.y,h=e.z,d=l*u,g=l*f;return this.set(d*u+r,d*f-o*h,d*h+o*f,0,d*f+o*h,g*f+r,g*h-o*u,0,d*h-o*f,g*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,f=t._z,h=t._w,d=l+l,g=u+u,_=f+f,m=l*d,y=l*g,M=l*_,E=u*g,x=u*_,S=f*_,D=h*d,P=h*g,L=h*_,H=r.x,z=r.y,U=r.z;return o[0]=(1-(E+S))*H,o[1]=(y+L)*H,o[2]=(M-P)*H,o[3]=0,o[4]=(y-L)*z,o[5]=(1-(m+S))*z,o[6]=(x+D)*z,o[7]=0,o[8]=(M+P)*U,o[9]=(x-D)*U,o[10]=(1-(m+E))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=xo.set(o[0],o[1],o[2]).length();const u=xo.set(o[4],o[5],o[6]).length(),f=xo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Zi.copy(this);const d=1/l,g=1/u,_=1/f;return Zi.elements[0]*=d,Zi.elements[1]*=d,Zi.elements[2]*=d,Zi.elements[4]*=g,Zi.elements[5]*=g,Zi.elements[6]*=g,Zi.elements[8]*=_,Zi.elements[9]*=_,Zi.elements[10]*=_,t.setFromRotationMatrix(Zi),r.x=l,r.y=u,r.z=f,this}makePerspective(e,t,r,o,l,u,f=Dr){const h=this.elements,d=2*l/(t-e),g=2*l/(r-o),_=(t+e)/(t-e),m=(r+o)/(r-o);let y,M;if(f===Dr)y=-(u+l)/(u-l),M=-2*u*l/(u-l);else if(f===Uc)y=-u/(u-l),M=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=d,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=g,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,f=Dr){const h=this.elements,d=1/(t-e),g=1/(r-o),_=1/(u-l),m=(t+e)*d,y=(r+o)*g;let M,E;if(f===Dr)M=(u+l)*_,E=-2*_;else if(f===Uc)M=l*_,E=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=2*d,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*g,h[9]=0,h[13]=-y,h[2]=0,h[6]=0,h[10]=E,h[14]=-M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const xo=new ne,Zi=new cn,Xx=new ne(0,0,0),jx=new ne(1,1,1),is=new ne,nc=new ne,Ti=new ne,l0=new cn,c0=new Ga;class hr{constructor(e=0,t=0,r=0,o=hr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],h=o[1],d=o[5],g=o[9],_=o[2],m=o[6],y=o[10];switch(t){case"XYZ":this._y=Math.asin(vi(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-vi(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,y),this._z=Math.atan2(h,d)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(vi(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-vi(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,y),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(vi(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,d),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(f,y));break;case"XZY":this._z=Math.asin(-vi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-g,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return l0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(l0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return c0.setFromEuler(this),this.setFromQuaternion(c0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hr.DEFAULT_ORDER="XYZ";class Ag{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qx=0;const u0=new ne,So=new Ga,Tr=new cn,ic=new ne,La=new ne,Yx=new ne,$x=new Ga,f0=new ne(1,0,0),h0=new ne(0,1,0),d0=new ne(0,0,1),p0={type:"added"},Kx={type:"removed"},Mo={type:"childadded",child:null},Gf={type:"childremoved",child:null};class bn extends Wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new ne,t=new hr,r=new Ga,o=new ne(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new cn},normalMatrix:{value:new Ut}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ag,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(f0,e)}rotateY(e){return this.rotateOnAxis(h0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,t){return u0.copy(e).applyQuaternion(this.quaternion),this.position.add(u0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(f0,e)}translateY(e){return this.translateOnAxis(h0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ic.copy(e):ic.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(La,ic,this.up):Tr.lookAt(ic,La,this.up),this.quaternion.setFromRotationMatrix(Tr),o&&(Tr.extractRotation(o.matrixWorld),So.setFromRotationMatrix(Tr),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(p0),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kx),Gf.child=e,this.dispatchEvent(Gf),Gf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(p0),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,Yx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,$x,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let d=0,g=h.length;d<g;d++){const _=h[d];l(e.shapes,_)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,d=this.material.length;h<d;h++)f.push(l(e.materials,this.material[h]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(l(e.animations,h))}}if(t){const f=u(e.geometries),h=u(e.materials),d=u(e.textures),g=u(e.images),_=u(e.shapes),m=u(e.skeletons),y=u(e.animations),M=u(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),d.length>0&&(r.textures=d),g.length>0&&(r.images=g),_.length>0&&(r.shapes=_),m.length>0&&(r.skeletons=m),y.length>0&&(r.animations=y),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(f){const h=[];for(const d in f){const g=f[d];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}bn.DEFAULT_UP=new ne(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qi=new ne,Ar=new ne,Wf=new ne,br=new ne,Eo=new ne,wo=new ne,m0=new ne,Xf=new ne,jf=new ne,qf=new ne,Yf=new yn,$f=new yn,Kf=new yn;class Bi{constructor(e=new ne,t=new ne,r=new ne){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Qi.subVectors(e,t),o.cross(Qi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Qi.subVectors(o,t),Ar.subVectors(r,t),Wf.subVectors(e,t);const u=Qi.dot(Qi),f=Qi.dot(Ar),h=Qi.dot(Wf),d=Ar.dot(Ar),g=Ar.dot(Wf),_=u*d-f*f;if(_===0)return l.set(0,0,0),null;const m=1/_,y=(d*h-f*g)*m,M=(u*g-f*h)*m;return l.set(1-y-M,M,y)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,br)===null?!1:br.x>=0&&br.y>=0&&br.x+br.y<=1}static getInterpolation(e,t,r,o,l,u,f,h){return this.getBarycoord(e,t,r,o,br)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,br.x),h.addScaledVector(u,br.y),h.addScaledVector(f,br.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Yf.setScalar(0),$f.setScalar(0),Kf.setScalar(0),Yf.fromBufferAttribute(e,t),$f.fromBufferAttribute(e,r),Kf.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Yf,l.x),u.addScaledVector($f,l.y),u.addScaledVector(Kf,l.z),u}static isFrontFacing(e,t,r,o){return Qi.subVectors(r,t),Ar.subVectors(e,t),Qi.cross(Ar).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),Qi.cross(Ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Bi.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,f;Eo.subVectors(o,r),wo.subVectors(l,r),Xf.subVectors(e,r);const h=Eo.dot(Xf),d=wo.dot(Xf);if(h<=0&&d<=0)return t.copy(r);jf.subVectors(e,o);const g=Eo.dot(jf),_=wo.dot(jf);if(g>=0&&_<=g)return t.copy(o);const m=h*_-g*d;if(m<=0&&h>=0&&g<=0)return u=h/(h-g),t.copy(r).addScaledVector(Eo,u);qf.subVectors(e,l);const y=Eo.dot(qf),M=wo.dot(qf);if(M>=0&&y<=M)return t.copy(l);const E=y*d-h*M;if(E<=0&&d>=0&&M<=0)return f=d/(d-M),t.copy(r).addScaledVector(wo,f);const x=g*M-y*_;if(x<=0&&_-g>=0&&y-M>=0)return m0.subVectors(l,o),f=(_-g)/(_-g+(y-M)),t.copy(o).addScaledVector(m0,f);const S=1/(x+E+m);return u=E*S,f=m*S,t.copy(r).addScaledVector(Eo,u).addScaledVector(wo,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Zf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Lt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Zt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=Zt.workingColorSpace){if(e=Nx(e,1),t=vi(t,0,1),r=vi(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Zf(u,l,e+1/3),this.g=Zf(u,l,e),this.b=Zf(u,l,e-1/3)}return Zt.toWorkingColorSpace(this,o),this}setStyle(e,t=Kn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const r=bg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}copyLinearToSRGB(e){return this.r=kf(e.r),this.g=kf(e.g),this.b=kf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return Zt.fromWorkingColorSpace($n.copy(this),e),Math.round(vi($n.r*255,0,255))*65536+Math.round(vi($n.g*255,0,255))*256+Math.round(vi($n.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.fromWorkingColorSpace($n.copy(this),t);const r=$n.r,o=$n.g,l=$n.b,u=Math.max(r,o,l),f=Math.min(r,o,l);let h,d;const g=(f+u)/2;if(f===u)h=0,d=0;else{const _=u-f;switch(d=g<=.5?_/(u+f):_/(2-u-f),u){case r:h=(o-l)/_+(o<l?6:0);break;case o:h=(l-r)/_+2;break;case l:h=(r-o)/_+4;break}h/=6}return e.h=h,e.s=d,e.l=g,e}getRGB(e,t=Zt.workingColorSpace){return Zt.fromWorkingColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Kn){Zt.fromWorkingColorSpace($n.copy(this),e);const t=$n.r,r=$n.g,o=$n.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(rc);const r=Nf(rs.h,rc.h,t),o=Nf(rs.s,rc.s,t),l=Nf(rs.l,rc.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new Lt;Lt.NAMES=bg;let Zx=0;class ps extends Wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=ko,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=ph,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ko&&(r.blending=this.blending),this.side!==fs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==dh&&(r.blendSrc=this.blendSrc),this.blendDst!==ph&&(r.blendDst=this.blendDst),this.blendEquation!==Fs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Oo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==n0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==mo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==mo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const f in l){const h=l[f];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dn extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=cg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const An=new ne,sc=new Ft;class bi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Zh,this.updateRanges=[],this.gpuType=Lr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=fr(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=tn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fr(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fr(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fr(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),r=tn(r,this.array),o=tn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),r=tn(r,this.array),o=tn(o,this.array),l=tn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zh&&(e.usage=this.usage),e}}class Rg extends bi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Cg extends bi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class xn extends bi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Qx=0;const Ui=new cn,Qf=new bn,To=new ne,Ai=new Wa,Da=new Wa,zn=new ne;class Zn extends Wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eg(e)?Cg:Rg)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Ut().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,r){return Ui.makeTranslation(e,t,r),this.applyMatrix4(Ui),this}scale(e,t,r){return Ui.makeScale(e,t,r),this.applyMatrix4(Ui),this}lookAt(e){return Qf.lookAt(e),Qf.updateMatrix(),this.applyMatrix4(Qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){const t=[];for(let r=0,o=e.length;r<o;r++){const l=e[r];t.push(l.x,l.y,l.z||0)}return this.setAttribute("position",new xn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Ai.setFromBufferAttribute(l),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const r=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];Da.setFromBufferAttribute(f),this.morphTargetsRelative?(zn.addVectors(Ai.min,Da.min),Ai.expandByPoint(zn),zn.addVectors(Ai.max,Da.max),Ai.expandByPoint(zn)):(Ai.expandByPoint(Da.min),Ai.expandByPoint(Da.max))}Ai.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)zn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(zn));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],h=this.morphTargetsRelative;for(let d=0,g=f.count;d<g;d++)zn.fromBufferAttribute(f,d),h&&(To.fromBufferAttribute(e,d),zn.add(To)),o=Math.max(o,r.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),f=[],h=[];for(let Z=0;Z<r.count;Z++)f[Z]=new ne,h[Z]=new ne;const d=new ne,g=new ne,_=new ne,m=new Ft,y=new Ft,M=new Ft,E=new ne,x=new ne;function S(Z,Se,w){d.fromBufferAttribute(r,Z),g.fromBufferAttribute(r,Se),_.fromBufferAttribute(r,w),m.fromBufferAttribute(l,Z),y.fromBufferAttribute(l,Se),M.fromBufferAttribute(l,w),g.sub(d),_.sub(d),y.sub(m),M.sub(m);const C=1/(y.x*M.y-M.x*y.y);isFinite(C)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(_,-y.y).multiplyScalar(C),x.copy(_).multiplyScalar(y.x).addScaledVector(g,-M.x).multiplyScalar(C),f[Z].add(E),f[Se].add(E),f[w].add(E),h[Z].add(x),h[Se].add(x),h[w].add(x))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let Z=0,Se=D.length;Z<Se;++Z){const w=D[Z],C=w.start,ie=w.count;for(let G=C,ce=C+ie;G<ce;G+=3)S(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const P=new ne,L=new ne,H=new ne,z=new ne;function U(Z){H.fromBufferAttribute(o,Z),z.copy(H);const Se=f[Z];P.copy(Se),P.sub(H.multiplyScalar(H.dot(Se))).normalize(),L.crossVectors(z,Se);const C=L.dot(h[Z])<0?-1:1;u.setXYZW(Z,P.x,P.y,P.z,C)}for(let Z=0,Se=D.length;Z<Se;++Z){const w=D[Z],C=w.start,ie=w.count;for(let G=C,ce=C+ie;G<ce;G+=3)U(e.getX(G+0)),U(e.getX(G+1)),U(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new bi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let m=0,y=r.count;m<y;m++)r.setXYZ(m,0,0,0);const o=new ne,l=new ne,u=new ne,f=new ne,h=new ne,d=new ne,g=new ne,_=new ne;if(e)for(let m=0,y=e.count;m<y;m+=3){const M=e.getX(m+0),E=e.getX(m+1),x=e.getX(m+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,x),g.subVectors(u,l),_.subVectors(o,l),g.cross(_),f.fromBufferAttribute(r,M),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,x),f.add(g),h.add(g),d.add(g),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(x,d.x,d.y,d.z)}else for(let m=0,y=t.count;m<y;m+=3)o.fromBufferAttribute(t,m+0),l.fromBufferAttribute(t,m+1),u.fromBufferAttribute(t,m+2),g.subVectors(u,l),_.subVectors(o,l),g.cross(_),r.setXYZ(m+0,g.x,g.y,g.z),r.setXYZ(m+1,g.x,g.y,g.z),r.setXYZ(m+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(f,h){const d=f.array,g=f.itemSize,_=f.normalized,m=new d.constructor(h.length*g);let y=0,M=0;for(let E=0,x=h.length;E<x;E++){f.isInterleavedBufferAttribute?y=h[E]*f.data.stride+f.offset:y=h[E]*g;for(let S=0;S<g;S++)m[M++]=d[y++]}return new bi(m,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zn,r=this.index.array,o=this.attributes;for(const f in o){const h=o[f],d=e(h,r);t.setAttribute(f,d)}const l=this.morphAttributes;for(const f in l){const h=[],d=l[f];for(let g=0,_=d.length;g<_;g++){const m=d[g],y=e(m,r);h.push(y)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const d=u[f];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const d in h)h[d]!==void 0&&(e[d]=h[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const d=r[h];e.data.attributes[h]=d.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const d=this.morphAttributes[h],g=[];for(let _=0,m=d.length;_<m;_++){const y=d[_];g.push(y.toJSON(e.data))}g.length>0&&(o[h]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const d in o){const g=o[d];this.setAttribute(d,g.clone(t))}const l=e.morphAttributes;for(const d in l){const g=[],_=l[d];for(let m=0,y=_.length;m<y;m++)g.push(_[m].clone(t));this.morphAttributes[d]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let d=0,g=u.length;d<g;d++){const _=u[d];this.addGroup(_.start,_.count,_.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const g0=new cn,Ls=new hd,oc=new Xa,v0=new ne,ac=new ne,lc=new ne,cc=new ne,Jf=new ne,uc=new ne,_0=new ne,fc=new ne;class qt extends bn{constructor(e=new Zn,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){uc.set(0,0,0);for(let h=0,d=l.length;h<d;h++){const g=f[h],_=l[h];g!==0&&(Jf.fromBufferAttribute(_,e),u?uc.addScaledVector(Jf,g):uc.addScaledVector(Jf.sub(t),g))}t.add(uc)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),oc.copy(r.boundingSphere),oc.applyMatrix4(l),Ls.copy(e.ray).recast(e.near),!(oc.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(oc,v0)===null||Ls.origin.distanceToSquared(v0)>(e.far-e.near)**2))&&(g0.copy(l).invert(),Ls.copy(e.ray).applyMatrix4(g0),!(r.boundingBox!==null&&Ls.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,f=l.index,h=l.attributes.position,d=l.attributes.uv,g=l.attributes.uv1,_=l.attributes.normal,m=l.groups,y=l.drawRange;if(f!==null)if(Array.isArray(u))for(let M=0,E=m.length;M<E;M++){const x=m[M],S=u[x.materialIndex],D=Math.max(x.start,y.start),P=Math.min(f.count,Math.min(x.start+x.count,y.start+y.count));for(let L=D,H=P;L<H;L+=3){const z=f.getX(L),U=f.getX(L+1),Z=f.getX(L+2);o=hc(this,S,e,r,d,g,_,z,U,Z),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),E=Math.min(f.count,y.start+y.count);for(let x=M,S=E;x<S;x+=3){const D=f.getX(x),P=f.getX(x+1),L=f.getX(x+2);o=hc(this,u,e,r,d,g,_,D,P,L),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,E=m.length;M<E;M++){const x=m[M],S=u[x.materialIndex],D=Math.max(x.start,y.start),P=Math.min(h.count,Math.min(x.start+x.count,y.start+y.count));for(let L=D,H=P;L<H;L+=3){const z=L,U=L+1,Z=L+2;o=hc(this,S,e,r,d,g,_,z,U,Z),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,y.start),E=Math.min(h.count,y.start+y.count);for(let x=M,S=E;x<S;x+=3){const D=x,P=x+1,L=x+2;o=hc(this,u,e,r,d,g,_,D,P,L),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function Jx(s,e,t,r,o,l,u,f){let h;if(e.side===_i?h=r.intersectTriangle(u,l,o,!0,f):h=r.intersectTriangle(o,l,u,e.side===fs,f),h===null)return null;fc.copy(f),fc.applyMatrix4(s.matrixWorld);const d=t.ray.origin.distanceTo(fc);return d<t.near||d>t.far?null:{distance:d,point:fc.clone(),object:s}}function hc(s,e,t,r,o,l,u,f,h,d){s.getVertexPosition(f,ac),s.getVertexPosition(h,lc),s.getVertexPosition(d,cc);const g=Jx(s,e,t,r,ac,lc,cc,_0);if(g){const _=new ne;Bi.getBarycoord(_0,ac,lc,cc,_),o&&(g.uv=Bi.getInterpolatedAttribute(o,f,h,d,_,new Ft)),l&&(g.uv1=Bi.getInterpolatedAttribute(l,f,h,d,_,new Ft)),u&&(g.normal=Bi.getInterpolatedAttribute(u,f,h,d,_,new ne),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const m={a:f,b:h,c:d,normal:new ne,materialIndex:0};Bi.getNormal(ac,lc,cc,m.normal),g.face=m,g.barycoord=_}return g}class Nr extends Zn{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],d=[],g=[],_=[];let m=0,y=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new xn(d,3)),this.setAttribute("normal",new xn(g,3)),this.setAttribute("uv",new xn(_,2));function M(E,x,S,D,P,L,H,z,U,Z,Se){const w=L/U,C=H/Z,ie=L/2,G=H/2,ce=z/2,Te=U+1,re=Z+1;let Me=0,B=0;const _e=new ne;for(let j=0;j<re;j++){const O=j*C-G;for(let ue=0;ue<Te;ue++){const Ee=ue*w-ie;_e[E]=Ee*D,_e[x]=O*P,_e[S]=ce,d.push(_e.x,_e.y,_e.z),_e[E]=0,_e[x]=0,_e[S]=z>0?1:-1,g.push(_e.x,_e.y,_e.z),_.push(ue/U),_.push(1-j/Z),Me+=1}}for(let j=0;j<Z;j++)for(let O=0;O<U;O++){const ue=m+O+Te*j,Ee=m+O+Te*(j+1),J=m+(O+1)+Te*(j+1),fe=m+(O+1)+Te*j;h.push(ue,Ee,fe),h.push(Ee,J,fe),B+=6}f.addGroup(y,B,Se),y+=B,m+=Me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Go(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function ri(s){const e={};for(let t=0;t<s.length;t++){const r=Go(s[t]);for(const o in r)e[o]=r[o]}return e}function eS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Pg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}const tS={clone:Go,merge:ri};var nS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nS,this.fragmentShader=iS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Go(e.uniforms),this.uniformsGroups=eS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Lg extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=Dr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new ne,y0=new Ft,x0=new Ft;class Oi extends Lg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Qh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Df*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qh*2*Math.atan(Math.tan(Df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,y0,x0),t.subVectors(x0,y0)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Df*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,d=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/d,o*=u.width/h,r*=u.height/d}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ao=-90,bo=1;class rS extends bn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Oi(Ao,bo,e,t);o.layers=this.layers,this.add(o);const l=new Oi(Ao,bo,e,t);l.layers=this.layers,this.add(l);const u=new Oi(Ao,bo,e,t);u.layers=this.layers,this.add(u);const f=new Oi(Ao,bo,e,t);f.layers=this.layers,this.add(f);const h=new Oi(Ao,bo,e,t);h.layers=this.layers,this.add(h);const d=new Oi(Ao,bo,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,f,h]=t;for(const d of t)this.remove(d);if(e===Dr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Uc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,h,d,g]=this.children,_=e.getRenderTarget(),m=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,f),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,d),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,g),e.setRenderTarget(_,m,y),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Dg extends ai{constructor(e,t,r,o,l,u,f,h,d,g){e=e!==void 0?e:[],t=t!==void 0?t:zo,super(e,t,r,o,l,u,f,h,d,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sS extends Gs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Dg(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:er}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Nr(5,5,5),l=new hs({name:"CubemapFromEquirect",uniforms:Go(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:_i,blending:as});l.uniforms.tEquirect.value=t;const u=new qt(o,l),f=t.minFilter;return t.minFilter===Bs&&(t.minFilter=er),new rS(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const eh=new ne,oS=new ne,aS=new Ut;class ks{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=eh.subVectors(r,t).cross(oS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(eh),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||aS.getNormalMatrix(e),o=this.coplanarPoint(eh).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ds=new Xa,dc=new ne;class dd{constructor(e=new ks,t=new ks,r=new ks,o=new ks,l=new ks,u=new ks){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Dr){const r=this.planes,o=e.elements,l=o[0],u=o[1],f=o[2],h=o[3],d=o[4],g=o[5],_=o[6],m=o[7],y=o[8],M=o[9],E=o[10],x=o[11],S=o[12],D=o[13],P=o[14],L=o[15];if(r[0].setComponents(h-l,m-d,x-y,L-S).normalize(),r[1].setComponents(h+l,m+d,x+y,L+S).normalize(),r[2].setComponents(h+u,m+g,x+M,L+D).normalize(),r[3].setComponents(h-u,m-g,x-M,L-D).normalize(),r[4].setComponents(h-f,m-_,x-E,L-P).normalize(),t===Dr)r[5].setComponents(h+f,m+_,x+E,L+P).normalize();else if(t===Uc)r[5].setComponents(f,_,E,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){return Ds.center.set(0,0,0),Ds.radius=.7071067811865476,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(dc.x=o.normal.x>0?e.max.x:e.min.x,dc.y=o.normal.y>0?e.max.y:e.min.y,dc.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ng(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function lS(s){const e=new WeakMap;function t(f,h){const d=f.array,g=f.usage,_=d.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,d,g),f.onUploadCallback();let y;if(d instanceof Float32Array)y=s.FLOAT;else if(d instanceof Uint16Array)f.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=s.SHORT;else if(d instanceof Uint32Array)y=s.UNSIGNED_INT;else if(d instanceof Int32Array)y=s.INT;else if(d instanceof Int8Array)y=s.BYTE;else if(d instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:f.version,size:_}}function r(f,h,d){const g=h.array,_=h.updateRanges;if(s.bindBuffer(d,f),_.length===0)s.bufferSubData(d,0,g);else{_.sort((y,M)=>y.start-M.start);let m=0;for(let y=1;y<_.length;y++){const M=_[m],E=_[y];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++m,_[m]=E)}_.length=m+1;for(let y=0,M=_.length;y<M;y++){const E=_[y];s.bufferSubData(d,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(s.deleteBuffer(h.buffer),e.delete(f))}function u(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const g=e.get(f);(!g||g.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const d=e.get(f);if(d===void 0)e.set(f,t(f,h));else if(d.version<f.version){if(d.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,f,h),d.version=f.version}}return{get:o,remove:l,update:u}}class oi extends Zn{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(r),h=Math.floor(o),d=f+1,g=h+1,_=e/f,m=t/h,y=[],M=[],E=[],x=[];for(let S=0;S<g;S++){const D=S*m-u;for(let P=0;P<d;P++){const L=P*_-l;M.push(L,-D,0),E.push(0,0,1),x.push(P/f),x.push(1-S/h)}}for(let S=0;S<h;S++)for(let D=0;D<f;D++){const P=D+d*S,L=D+d*(S+1),H=D+1+d*(S+1),z=D+1+d*S;y.push(P,L,z),y.push(L,H,z)}this.setIndex(y),this.setAttribute("position",new xn(M,3)),this.setAttribute("normal",new xn(E,3)),this.setAttribute("uv",new xn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.widthSegments,e.heightSegments)}}var cS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uS=`#ifdef USE_ALPHAHASH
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
#endif`,fS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mS=`#ifdef USE_AOMAP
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
#endif`,gS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vS=`#ifdef USE_BATCHING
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
#endif`,_S=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MS=`#ifdef USE_IRIDESCENCE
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
#endif`,ES=`#ifdef USE_BUMPMAP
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
#endif`,wS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,TS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,CS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,PS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,LS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,DS=`#define PI 3.141592653589793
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
} // validated`,NS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,IS=`vec3 transformedNormal = objectNormal;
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
#endif`,kS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,US=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zS="gl_FragColor = linearToOutputTexel( gl_FragColor );",BS=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,HS=`#ifdef USE_ENVMAP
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
#endif`,VS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,GS=`#ifdef USE_ENVMAP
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
#endif`,WS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,XS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$S=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KS=`#ifdef USE_GRADIENTMAP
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
}`,ZS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,JS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eM=`uniform bool receiveShadow;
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
#endif`,tM=`#ifdef USE_ENVMAP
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
#endif`,nM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oM=`PhysicalMaterial material;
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
#endif`,aM=`struct PhysicalMaterial {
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
}`,lM=`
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
#endif`,cM=`#if defined( RE_IndirectDiffuse )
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
#endif`,uM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_M=`#if defined( USE_POINTS_UV )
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
#endif`,yM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wM=`#ifdef USE_MORPHTARGETS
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
#endif`,TM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,LM=`#ifdef USE_NORMALMAP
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
#endif`,DM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,UM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,FM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,OM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,GM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qM=`float getShadowMask() {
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
}`,YM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$M=`#ifdef USE_SKINNING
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
#endif`,KM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZM=`#ifdef USE_SKINNING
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
#endif`,QM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,S1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,E1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,A1=`#define MATCAP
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
}`,b1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,k1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,z1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:cS,alphahash_pars_fragment:uS,alphamap_fragment:fS,alphamap_pars_fragment:hS,alphatest_fragment:dS,alphatest_pars_fragment:pS,aomap_fragment:mS,aomap_pars_fragment:gS,batching_pars_vertex:vS,batching_vertex:_S,begin_vertex:yS,beginnormal_vertex:xS,bsdfs:SS,iridescence_fragment:MS,bumpmap_pars_fragment:ES,clipping_planes_fragment:wS,clipping_planes_pars_fragment:TS,clipping_planes_pars_vertex:AS,clipping_planes_vertex:bS,color_fragment:RS,color_pars_fragment:CS,color_pars_vertex:PS,color_vertex:LS,common:DS,cube_uv_reflection_fragment:NS,defaultnormal_vertex:IS,displacementmap_pars_vertex:kS,displacementmap_vertex:US,emissivemap_fragment:FS,emissivemap_pars_fragment:OS,colorspace_fragment:zS,colorspace_pars_fragment:BS,envmap_fragment:HS,envmap_common_pars_fragment:VS,envmap_pars_fragment:GS,envmap_pars_vertex:WS,envmap_physical_pars_fragment:tM,envmap_vertex:XS,fog_vertex:jS,fog_pars_vertex:qS,fog_fragment:YS,fog_pars_fragment:$S,gradientmap_pars_fragment:KS,lightmap_pars_fragment:ZS,lights_lambert_fragment:QS,lights_lambert_pars_fragment:JS,lights_pars_begin:eM,lights_toon_fragment:nM,lights_toon_pars_fragment:iM,lights_phong_fragment:rM,lights_phong_pars_fragment:sM,lights_physical_fragment:oM,lights_physical_pars_fragment:aM,lights_fragment_begin:lM,lights_fragment_maps:cM,lights_fragment_end:uM,logdepthbuf_fragment:fM,logdepthbuf_pars_fragment:hM,logdepthbuf_pars_vertex:dM,logdepthbuf_vertex:pM,map_fragment:mM,map_pars_fragment:gM,map_particle_fragment:vM,map_particle_pars_fragment:_M,metalnessmap_fragment:yM,metalnessmap_pars_fragment:xM,morphinstance_vertex:SM,morphcolor_vertex:MM,morphnormal_vertex:EM,morphtarget_pars_vertex:wM,morphtarget_vertex:TM,normal_fragment_begin:AM,normal_fragment_maps:bM,normal_pars_fragment:RM,normal_pars_vertex:CM,normal_vertex:PM,normalmap_pars_fragment:LM,clearcoat_normal_fragment_begin:DM,clearcoat_normal_fragment_maps:NM,clearcoat_pars_fragment:IM,iridescence_pars_fragment:kM,opaque_fragment:UM,packing:FM,premultiplied_alpha_fragment:OM,project_vertex:zM,dithering_fragment:BM,dithering_pars_fragment:HM,roughnessmap_fragment:VM,roughnessmap_pars_fragment:GM,shadowmap_pars_fragment:WM,shadowmap_pars_vertex:XM,shadowmap_vertex:jM,shadowmask_pars_fragment:qM,skinbase_vertex:YM,skinning_pars_vertex:$M,skinning_vertex:KM,skinnormal_vertex:ZM,specularmap_fragment:QM,specularmap_pars_fragment:JM,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:r1,uv_pars_vertex:s1,uv_vertex:o1,worldpos_vertex:a1,background_vert:l1,background_frag:c1,backgroundCube_vert:u1,backgroundCube_frag:f1,cube_vert:h1,cube_frag:d1,depth_vert:p1,depth_frag:m1,distanceRGBA_vert:g1,distanceRGBA_frag:v1,equirect_vert:_1,equirect_frag:y1,linedashed_vert:x1,linedashed_frag:S1,meshbasic_vert:M1,meshbasic_frag:E1,meshlambert_vert:w1,meshlambert_frag:T1,meshmatcap_vert:A1,meshmatcap_frag:b1,meshnormal_vert:R1,meshnormal_frag:C1,meshphong_vert:P1,meshphong_frag:L1,meshphysical_vert:D1,meshphysical_frag:N1,meshtoon_vert:I1,meshtoon_frag:k1,points_vert:U1,points_frag:F1,shadow_vert:O1,shadow_frag:z1,sprite_vert:B1,sprite_frag:H1},Ke={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},ur={basic:{uniforms:ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Lt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:ri([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:ri([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:ri([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Lt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:ri([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:ri([Ke.points,Ke.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:ri([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:ri([Ke.common,Ke.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:ri([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:ri([Ke.sprite,Ke.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:ri([Ke.common,Ke.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:ri([Ke.lights,Ke.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};ur.physical={uniforms:ri([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const pc={r:0,b:0,g:0},Ns=new hr,V1=new cn;function G1(s,e,t,r,o,l,u){const f=new Lt(0);let h=l===!0?0:1,d,g,_=null,m=0,y=null;function M(D){let P=D.isScene===!0?D.background:null;return P&&P.isTexture&&(P=(D.backgroundBlurriness>0?t:e).get(P)),P}function E(D){let P=!1;const L=M(D);L===null?S(f,h):L&&L.isColor&&(S(L,1),P=!0);const H=s.xr.getEnvironmentBlendMode();H==="additive"?r.buffers.color.setClear(0,0,0,1,u):H==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||P)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(D,P){const L=M(P);L&&(L.isCubeTexture||L.mapping===Xc)?(g===void 0&&(g=new qt(new Nr(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:Go(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(H,z,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Ns.copy(P.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.material.uniforms.envMap.value=L,g.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(Ns)),g.material.toneMapped=Zt.getTransfer(L.colorSpace)!==ln,(_!==L||m!==L.version||y!==s.toneMapping)&&(g.material.needsUpdate=!0,_=L,m=L.version,y=s.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null)):L&&L.isTexture&&(d===void 0&&(d=new qt(new oi(2,2),new hs({name:"BackgroundMaterial",uniforms:Go(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=L,d.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,d.material.toneMapped=Zt.getTransfer(L.colorSpace)!==ln,L.matrixAutoUpdate===!0&&L.updateMatrix(),d.material.uniforms.uvTransform.value.copy(L.matrix),(_!==L||m!==L.version||y!==s.toneMapping)&&(d.material.needsUpdate=!0,_=L,m=L.version,y=s.toneMapping),d.layers.enableAll(),D.unshift(d,d.geometry,d.material,0,0,null))}function S(D,P){D.getRGB(pc,Pg(s)),r.buffers.color.setClear(pc.r,pc.g,pc.b,P,u)}return{getClearColor:function(){return f},setClearColor:function(D,P=1){f.set(D),h=P,S(f,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,S(f,h)},render:E,addToRenderList:x}}function W1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=m(null);let l=o,u=!1;function f(w,C,ie,G,ce){let Te=!1;const re=_(G,ie,C);l!==re&&(l=re,d(l.object)),Te=y(w,G,ie,ce),Te&&M(w,G,ie,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(Te||u)&&(u=!1,L(w,C,ie,G),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function h(){return s.createVertexArray()}function d(w){return s.bindVertexArray(w)}function g(w){return s.deleteVertexArray(w)}function _(w,C,ie){const G=ie.wireframe===!0;let ce=r[w.id];ce===void 0&&(ce={},r[w.id]=ce);let Te=ce[C.id];Te===void 0&&(Te={},ce[C.id]=Te);let re=Te[G];return re===void 0&&(re=m(h()),Te[G]=re),re}function m(w){const C=[],ie=[],G=[];for(let ce=0;ce<t;ce++)C[ce]=0,ie[ce]=0,G[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:ie,attributeDivisors:G,object:w,attributes:{},index:null}}function y(w,C,ie,G){const ce=l.attributes,Te=C.attributes;let re=0;const Me=ie.getAttributes();for(const B in Me)if(Me[B].location>=0){const j=ce[B];let O=Te[B];if(O===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),j===void 0||j.attribute!==O||O&&j.data!==O.data)return!0;re++}return l.attributesNum!==re||l.index!==G}function M(w,C,ie,G){const ce={},Te=C.attributes;let re=0;const Me=ie.getAttributes();for(const B in Me)if(Me[B].location>=0){let j=Te[B];j===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));const O={};O.attribute=j,j&&j.data&&(O.data=j.data),ce[B]=O,re++}l.attributes=ce,l.attributesNum=re,l.index=G}function E(){const w=l.newAttributes;for(let C=0,ie=w.length;C<ie;C++)w[C]=0}function x(w){S(w,0)}function S(w,C){const ie=l.newAttributes,G=l.enabledAttributes,ce=l.attributeDivisors;ie[w]=1,G[w]===0&&(s.enableVertexAttribArray(w),G[w]=1),ce[w]!==C&&(s.vertexAttribDivisor(w,C),ce[w]=C)}function D(){const w=l.newAttributes,C=l.enabledAttributes;for(let ie=0,G=C.length;ie<G;ie++)C[ie]!==w[ie]&&(s.disableVertexAttribArray(ie),C[ie]=0)}function P(w,C,ie,G,ce,Te,re){re===!0?s.vertexAttribIPointer(w,C,ie,ce,Te):s.vertexAttribPointer(w,C,ie,G,ce,Te)}function L(w,C,ie,G){E();const ce=G.attributes,Te=ie.getAttributes(),re=C.defaultAttributeValues;for(const Me in Te){const B=Te[Me];if(B.location>=0){let _e=ce[Me];if(_e===void 0&&(Me==="instanceMatrix"&&w.instanceMatrix&&(_e=w.instanceMatrix),Me==="instanceColor"&&w.instanceColor&&(_e=w.instanceColor)),_e!==void 0){const j=_e.normalized,O=_e.itemSize,ue=e.get(_e);if(ue===void 0)continue;const Ee=ue.buffer,J=ue.type,fe=ue.bytesPerElement,be=J===s.INT||J===s.UNSIGNED_INT||_e.gpuType===sd;if(_e.isInterleavedBufferAttribute){const Le=_e.data,Ye=Le.stride,Be=_e.offset;if(Le.isInstancedInterleavedBuffer){for(let ut=0;ut<B.locationSize;ut++)S(B.location+ut,Le.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let ut=0;ut<B.locationSize;ut++)x(B.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let ut=0;ut<B.locationSize;ut++)P(B.location+ut,O/B.locationSize,J,j,Ye*fe,(Be+O/B.locationSize*ut)*fe,be)}else{if(_e.isInstancedBufferAttribute){for(let Le=0;Le<B.locationSize;Le++)S(B.location+Le,_e.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Le=0;Le<B.locationSize;Le++)x(B.location+Le);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let Le=0;Le<B.locationSize;Le++)P(B.location+Le,O/B.locationSize,J,j,O*fe,O/B.locationSize*Le*fe,be)}}else if(re!==void 0){const j=re[Me];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(B.location,j);break;case 3:s.vertexAttrib3fv(B.location,j);break;case 4:s.vertexAttrib4fv(B.location,j);break;default:s.vertexAttrib1fv(B.location,j)}}}}D()}function H(){Z();for(const w in r){const C=r[w];for(const ie in C){const G=C[ie];for(const ce in G)g(G[ce].object),delete G[ce];delete C[ie]}delete r[w]}}function z(w){if(r[w.id]===void 0)return;const C=r[w.id];for(const ie in C){const G=C[ie];for(const ce in G)g(G[ce].object),delete G[ce];delete C[ie]}delete r[w.id]}function U(w){for(const C in r){const ie=r[C];if(ie[w.id]===void 0)continue;const G=ie[w.id];for(const ce in G)g(G[ce].object),delete G[ce];delete ie[w.id]}}function Z(){Se(),u=!0,l!==o&&(l=o,d(l.object))}function Se(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:Z,resetDefaultState:Se,dispose:H,releaseStatesOfGeometry:z,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:x,disableUnusedAttributes:D}}function X1(s,e,t){let r;function o(d){r=d}function l(d,g){s.drawArrays(r,d,g),t.update(g,r,1)}function u(d,g,_){_!==0&&(s.drawArraysInstanced(r,d,g,_),t.update(g,r,_))}function f(d,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,d,0,g,0,_);let y=0;for(let M=0;M<_;M++)y+=g[M];t.update(y,r,1)}function h(d,g,_,m){if(_===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<d.length;M++)u(d[M],g[M],m[M]);else{y.multiDrawArraysInstancedWEBGL(r,d,0,g,0,m,0,_);let M=0;for(let E=0;E<_;E++)M+=g[E];for(let E=0;E<m.length;E++)t.update(M,r,m[E])}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function j1(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(U){return!(U!==tr&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(U){const Z=U===Va&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==Ir&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Lr&&!Z)}function h(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const g=h(d);g!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",g,"instead."),d=g);const _=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(m===!0){const U=e.get("EXT_clip_control");U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT)}const y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),P=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),H=M>0,z=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:d,logarithmicDepthBuffer:_,reverseDepthBuffer:m,maxTextures:y,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:D,maxVaryings:P,maxFragmentUniforms:L,vertexTextures:H,maxSamples:z}}function q1(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new ks,f=new Ut,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,m){const y=_.length!==0||m||r!==0||o;return o=m,r=_.length,y},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,m){t=g(_,m,0)},this.setState=function(_,m,y){const M=_.clippingPlanes,E=_.clipIntersection,x=_.clipShadows,S=s.get(_);if(!o||M===null||M.length===0||l&&!x)l?g(null):d();else{const D=l?0:r,P=D*4;let L=S.clippingState||null;h.value=L,L=g(M,m,P,y);for(let H=0;H!==P;++H)L[H]=t[H];S.clippingState=L,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=D}};function d(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(_,m,y,M){const E=_!==null?_.length:0;let x=null;if(E!==0){if(x=h.value,M!==!0||x===null){const S=y+E*4,D=m.matrixWorldInverse;f.getNormalMatrix(D),(x===null||x.length<S)&&(x=new Float32Array(S));for(let P=0,L=y;P!==E;++P,L+=4)u.copy(_[P]).applyMatrix4(D,f),u.normal.toArray(x,L),x[L+3]=u.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,x}}function Y1(s){let e=new WeakMap;function t(u,f){return f===Mh?u.mapping=zo:f===Eh&&(u.mapping=Bo),u}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Mh||f===Eh)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const d=new sS(h.height);return d.fromEquirectangularTexture(s,u),e.set(u,d),u.addEventListener("dispose",o),t(d.texture,u.mapping)}else return null}}return u}function o(u){const f=u.target;f.removeEventListener("dispose",o);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class Ig extends Lg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=d*this.view.offsetX,u=l+d*this.view.width,f-=g*this.view.offsetY,h=f-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Io=4,S0=[.125,.215,.35,.446,.526,.582],Os=20,th=new Ig,M0=new Lt;let nh=null,ih=0,rh=0,sh=!1;const Us=(1+Math.sqrt(5))/2,Ro=1/Us,E0=[new ne(-Us,Ro,0),new ne(Us,Ro,0),new ne(-Ro,0,Us),new ne(Ro,0,Us),new ne(0,Us,-Ro),new ne(0,Us,Ro),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class w0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nh,ih,rh),this._renderer.xr.enabled=sh,e.scissorTest=!1,mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zo||e.mapping===Bo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),rh=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:er,minFilter:er,generateMipmaps:!1,type:Va,format:tr,colorSpace:ds,depthBuffer:!1},o=T0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T0(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$1(l)),this._blurMaterial=K1(l,e,t)}return o}_compileMaterial(e){const t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,th)}_sceneToCubeUV(e,t,r,o){const f=new Oi(90,1,t,r),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,m=g.toneMapping;g.getClearColor(M0),g.toneMapping=ls,g.autoClear=!1;const y=new Dn({name:"PMREM.Background",side:_i,depthWrite:!1,depthTest:!1}),M=new qt(new Nr,y);let E=!1;const x=e.background;x?x.isColor&&(y.color.copy(x),e.background=null,E=!0):(y.color.copy(M0),E=!0);for(let S=0;S<6;S++){const D=S%3;D===0?(f.up.set(0,h[S],0),f.lookAt(d[S],0,0)):D===1?(f.up.set(0,0,h[S]),f.lookAt(0,d[S],0)):(f.up.set(0,h[S],0),f.lookAt(0,0,d[S]));const P=this._cubeSize;mc(o,D*P,S>2?P:0,P,P),g.setRenderTarget(o),E&&g.render(M,f),g.render(e,f)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=m,g.autoClear=_,e.background=x}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===zo||e.mapping===Bo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A0());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new qt(this._lodPlanes[0],l),f=l.uniforms;f.envMap.value=e;const h=this._cubeSize;mc(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,th)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),f=E0[(o-l-1)%E0.length];this._blur(e,l-1,l,u,f)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,f){const h=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new qt(this._lodPlanes[o],d),m=d.uniforms,y=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*Os-1),E=l/M,x=isFinite(l)?1+Math.floor(g*E):Os;x>Os&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Os}`);const S=[];let D=0;for(let U=0;U<Os;++U){const Z=U/E,Se=Math.exp(-Z*Z/2);S.push(Se),U===0?D+=Se:U<x&&(D+=2*Se)}for(let U=0;U<S.length;U++)S[U]=S[U]/D;m.envMap.value=e.texture,m.samples.value=x,m.weights.value=S,m.latitudinal.value=u==="latitudinal",f&&(m.poleAxis.value=f);const{_lodMax:P}=this;m.dTheta.value=M,m.mipInt.value=P-r;const L=this._sizeLods[o],H=3*L*(o>P-Io?o-P+Io:0),z=4*(this._cubeSize-L);mc(t,H,z,3*L,2*L),h.setRenderTarget(t),h.render(_,th)}}function $1(s){const e=[],t=[],r=[];let o=s;const l=s-Io+1+S0.length;for(let u=0;u<l;u++){const f=Math.pow(2,o);t.push(f);let h=1/f;u>s-Io?h=S0[u-s+Io-1]:u===0&&(h=0),r.push(h);const d=1/(f-2),g=-d,_=1+d,m=[g,g,_,g,_,_,g,g,_,_,g,_],y=6,M=6,E=3,x=2,S=1,D=new Float32Array(E*M*y),P=new Float32Array(x*M*y),L=new Float32Array(S*M*y);for(let z=0;z<y;z++){const U=z%3*2/3-1,Z=z>2?0:-1,Se=[U,Z,0,U+2/3,Z,0,U+2/3,Z+1,0,U,Z,0,U+2/3,Z+1,0,U,Z+1,0];D.set(Se,E*M*z),P.set(m,x*M*z);const w=[z,z,z,z,z,z];L.set(w,S*M*z)}const H=new Zn;H.setAttribute("position",new bi(D,E)),H.setAttribute("uv",new bi(P,x)),H.setAttribute("faceIndex",new bi(L,S)),e.push(H),o>Io&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function T0(s,e,t){const r=new Gs(s,e,t);return r.texture.mapping=Xc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function mc(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function K1(s,e,t){const r=new Float32Array(Os),o=new ne(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:pd(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function A0(){return new hs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pd(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function b0(){return new hs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function pd(){return`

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
	`}function Z1(s){let e=new WeakMap,t=null;function r(f){if(f&&f.isTexture){const h=f.mapping,d=h===Mh||h===Eh,g=h===zo||h===Bo;if(d||g){let _=e.get(f);const m=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return t===null&&(t=new w0(s)),_=d?t.fromEquirectangular(f,_):t.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{const y=f.image;return d&&y&&y.height>0||g&&y&&o(y)?(t===null&&(t=new w0(s)),_=d?t.fromEquirectangular(f):t.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",l),_.texture):null}}}return f}function o(f){let h=0;const d=6;for(let g=0;g<d;g++)f[g]!==void 0&&h++;return h===d}function l(f){const h=f.target;h.removeEventListener("dispose",l);const d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function Q1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Pc("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function J1(s,e,t,r){const o={},l=new WeakMap;function u(_){const m=_.target;m.index!==null&&e.remove(m.index);for(const M in m.attributes)e.remove(m.attributes[M]);for(const M in m.morphAttributes){const E=m.morphAttributes[M];for(let x=0,S=E.length;x<S;x++)e.remove(E[x])}m.removeEventListener("dispose",u),delete o[m.id];const y=l.get(m);y&&(e.remove(y),l.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function f(_,m){return o[m.id]===!0||(m.addEventListener("dispose",u),o[m.id]=!0,t.memory.geometries++),m}function h(_){const m=_.attributes;for(const M in m)e.update(m[M],s.ARRAY_BUFFER);const y=_.morphAttributes;for(const M in y){const E=y[M];for(let x=0,S=E.length;x<S;x++)e.update(E[x],s.ARRAY_BUFFER)}}function d(_){const m=[],y=_.index,M=_.attributes.position;let E=0;if(y!==null){const D=y.array;E=y.version;for(let P=0,L=D.length;P<L;P+=3){const H=D[P+0],z=D[P+1],U=D[P+2];m.push(H,z,z,U,U,H)}}else if(M!==void 0){const D=M.array;E=M.version;for(let P=0,L=D.length/3-1;P<L;P+=3){const H=P+0,z=P+1,U=P+2;m.push(H,z,z,U,U,H)}}else return;const x=new(Eg(m)?Cg:Rg)(m,1);x.version=E;const S=l.get(_);S&&e.remove(S),l.set(_,x)}function g(_){const m=l.get(_);if(m){const y=_.index;y!==null&&m.version<y.version&&d(_)}else d(_);return l.get(_)}return{get:f,update:h,getWireframeAttribute:g}}function eE(s,e,t){let r;function o(m){r=m}let l,u;function f(m){l=m.type,u=m.bytesPerElement}function h(m,y){s.drawElements(r,y,l,m*u),t.update(y,r,1)}function d(m,y,M){M!==0&&(s.drawElementsInstanced(r,y,l,m*u,M),t.update(y,r,M))}function g(m,y,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,m,0,M);let x=0;for(let S=0;S<M;S++)x+=y[S];t.update(x,r,1)}function _(m,y,M,E){if(M===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let S=0;S<m.length;S++)d(m[S]/u,y[S],E[S]);else{x.multiDrawElementsInstancedWEBGL(r,y,0,l,m,0,E,0,M);let S=0;for(let D=0;D<M;D++)S+=y[D];for(let D=0;D<E.length;D++)t.update(S,r,E[D])}}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=d,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function tE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function nE(s,e,t){const r=new WeakMap,o=new yn;function l(u,f,h){const d=u.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=g!==void 0?g.length:0;let m=r.get(f);if(m===void 0||m.count!==_){let Se=function(){U.dispose(),r.delete(f),f.removeEventListener("dispose",Se)};m!==void 0&&m.texture.dispose();const y=f.morphAttributes.position!==void 0,M=f.morphAttributes.normal!==void 0,E=f.morphAttributes.color!==void 0,x=f.morphAttributes.position||[],S=f.morphAttributes.normal||[],D=f.morphAttributes.color||[];let P=0;y===!0&&(P=1),M===!0&&(P=2),E===!0&&(P=3);let L=f.attributes.position.count*P,H=1;L>e.maxTextureSize&&(H=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const z=new Float32Array(L*H*4*_),U=new Tg(z,L,H,_);U.type=Lr,U.needsUpdate=!0;const Z=P*4;for(let w=0;w<_;w++){const C=x[w],ie=S[w],G=D[w],ce=L*H*4*w;for(let Te=0;Te<C.count;Te++){const re=Te*Z;y===!0&&(o.fromBufferAttribute(C,Te),z[ce+re+0]=o.x,z[ce+re+1]=o.y,z[ce+re+2]=o.z,z[ce+re+3]=0),M===!0&&(o.fromBufferAttribute(ie,Te),z[ce+re+4]=o.x,z[ce+re+5]=o.y,z[ce+re+6]=o.z,z[ce+re+7]=0),E===!0&&(o.fromBufferAttribute(G,Te),z[ce+re+8]=o.x,z[ce+re+9]=o.y,z[ce+re+10]=o.z,z[ce+re+11]=G.itemSize===4?o.w:1)}}m={count:_,texture:U,size:new Ft(L,H)},r.set(f,m),f.addEventListener("dispose",Se)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let y=0;for(let E=0;E<d.length;E++)y+=d[E];const M=f.morphTargetsRelative?1:1-y;h.getUniforms().setValue(s,"morphTargetBaseInfluence",M),h.getUniforms().setValue(s,"morphTargetInfluences",d)}h.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:l}}function iE(s,e,t,r){let o=new WeakMap;function l(h){const d=r.render.frame,g=h.geometry,_=e.get(h,g);if(o.get(_)!==d&&(e.update(_),o.set(_,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),o.get(h)!==d&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,d))),h.isSkinnedMesh){const m=h.skeleton;o.get(m)!==d&&(m.update(),o.set(m,d))}return _}function u(){o=new WeakMap}function f(h){const d=h.target;d.removeEventListener("dispose",f),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:l,dispose:u}}class kg extends ai{constructor(e,t,r,o,l,u,f,h,d,g=Uo){if(g!==Uo&&g!==Vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===Uo&&(r=Vs),r===void 0&&g===Vo&&(r=Ho),super(null,o,l,u,f,h,g,r,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=f!==void 0?f:Hi,this.minFilter=h!==void 0?h:Hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ug=new ai,R0=new kg(1,1),Fg=new Tg,Og=new Gx,zg=new Dg,C0=[],P0=[],L0=new Float32Array(16),D0=new Float32Array(9),N0=new Float32Array(4);function Xo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=C0[o];if(l===void 0&&(l=new Float32Array(o),C0[o]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(l,f)}return l}function In(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function kn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function qc(s,e){let t=P0[e];t===void 0&&(t=new Int32Array(e),P0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function rE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function sE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2fv(this.addr,e),kn(t,e)}}function oE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;s.uniform3fv(this.addr,e),kn(t,e)}}function aE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4fv(this.addr,e),kn(t,e)}}function lE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(In(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(In(t,r))return;N0.set(r),s.uniformMatrix2fv(this.addr,!1,N0),kn(t,r)}}function cE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(In(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(In(t,r))return;D0.set(r),s.uniformMatrix3fv(this.addr,!1,D0),kn(t,r)}}function uE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(In(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(In(t,r))return;L0.set(r),s.uniformMatrix4fv(this.addr,!1,L0),kn(t,r)}}function fE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function hE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2iv(this.addr,e),kn(t,e)}}function dE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;s.uniform3iv(this.addr,e),kn(t,e)}}function pE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4iv(this.addr,e),kn(t,e)}}function mE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function gE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;s.uniform2uiv(this.addr,e),kn(t,e)}}function vE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;s.uniform3uiv(this.addr,e),kn(t,e)}}function _E(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;s.uniform4uiv(this.addr,e),kn(t,e)}}function yE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(R0.compareFunction=Mg,l=R0):l=Ug,t.setTexture2D(e||l,o)}function xE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Og,o)}function SE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||zg,o)}function ME(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Fg,o)}function EE(s){switch(s){case 5126:return rE;case 35664:return sE;case 35665:return oE;case 35666:return aE;case 35674:return lE;case 35675:return cE;case 35676:return uE;case 5124:case 35670:return fE;case 35667:case 35671:return hE;case 35668:case 35672:return dE;case 35669:case 35673:return pE;case 5125:return mE;case 36294:return gE;case 36295:return vE;case 36296:return _E;case 35678:case 36198:case 36298:case 36306:case 35682:return yE;case 35679:case 36299:case 36307:return xE;case 35680:case 36300:case 36308:case 36293:return SE;case 36289:case 36303:case 36311:case 36292:return ME}}function wE(s,e){s.uniform1fv(this.addr,e)}function TE(s,e){const t=Xo(e,this.size,2);s.uniform2fv(this.addr,t)}function AE(s,e){const t=Xo(e,this.size,3);s.uniform3fv(this.addr,t)}function bE(s,e){const t=Xo(e,this.size,4);s.uniform4fv(this.addr,t)}function RE(s,e){const t=Xo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function CE(s,e){const t=Xo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function PE(s,e){const t=Xo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function LE(s,e){s.uniform1iv(this.addr,e)}function DE(s,e){s.uniform2iv(this.addr,e)}function NE(s,e){s.uniform3iv(this.addr,e)}function IE(s,e){s.uniform4iv(this.addr,e)}function kE(s,e){s.uniform1uiv(this.addr,e)}function UE(s,e){s.uniform2uiv(this.addr,e)}function FE(s,e){s.uniform3uiv(this.addr,e)}function OE(s,e){s.uniform4uiv(this.addr,e)}function zE(s,e,t){const r=this.cache,o=e.length,l=qc(t,o);In(r,l)||(s.uniform1iv(this.addr,l),kn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||Ug,l[u])}function BE(s,e,t){const r=this.cache,o=e.length,l=qc(t,o);In(r,l)||(s.uniform1iv(this.addr,l),kn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Og,l[u])}function HE(s,e,t){const r=this.cache,o=e.length,l=qc(t,o);In(r,l)||(s.uniform1iv(this.addr,l),kn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||zg,l[u])}function VE(s,e,t){const r=this.cache,o=e.length,l=qc(t,o);In(r,l)||(s.uniform1iv(this.addr,l),kn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Fg,l[u])}function GE(s){switch(s){case 5126:return wE;case 35664:return TE;case 35665:return AE;case 35666:return bE;case 35674:return RE;case 35675:return CE;case 35676:return PE;case 5124:case 35670:return LE;case 35667:case 35671:return DE;case 35668:case 35672:return NE;case 35669:case 35673:return IE;case 5125:return kE;case 36294:return UE;case 36295:return FE;case 36296:return OE;case 35678:case 36198:case 36298:case 36306:case 35682:return zE;case 35679:case 36299:case 36307:return BE;case 35680:case 36300:case 36308:case 36293:return HE;case 36289:case 36303:case 36311:case 36292:return VE}}class WE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=EE(t.type)}}class XE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GE(t.type)}}class jE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const oh=/(\w+)(\])?(\[|\.)?/g;function I0(s,e){s.seq.push(e),s.map[e.id]=e}function qE(s,e,t){const r=s.name,o=r.length;for(oh.lastIndex=0;;){const l=oh.exec(r),u=oh.lastIndex;let f=l[1];const h=l[2]==="]",d=l[3];if(h&&(f=f|0),d===void 0||d==="["&&u+2===o){I0(t,d===void 0?new WE(f,s,e):new XE(f,s,e));break}else{let _=t.map[f];_===void 0&&(_=new jE(f),I0(t,_)),t=_}}}class Lc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);qE(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function k0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const YE=37297;let $E=0;function KE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}function ZE(s){const e=Zt.getPrimaries(Zt.workingColorSpace),t=Zt.getPrimaries(s);let r;switch(e===t?r="":e===kc&&t===Ic?r="LinearDisplayP3ToLinearSRGB":e===Ic&&t===kc&&(r="LinearSRGBToLinearDisplayP3"),s){case ds:case jc:return[r,"LinearTransferOETF"];case Kn:case fd:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[r,"LinearTransferOETF"]}}function U0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+KE(s.getShaderSource(e),u)}else return o}function QE(s,e){const t=ZE(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function JE(s,e){let t;switch(e){case mx:t="Linear";break;case gx:t="Reinhard";break;case vx:t="Cineon";break;case _x:t="ACESFilmic";break;case xx:t="AgX";break;case Sx:t="Neutral";break;case yx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gc=new ne;function ew(){Zt.getLuminanceCoefficients(gc);const s=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function nw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function iw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function Oa(s){return s!==""}function F0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function O0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(s){return s.replace(rw,ow)}const sw=new Map;function ow(s,e){let t=kt[e];if(t===void 0){const r=sw.get(e);if(r!==void 0)t=kt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Jh(t)}const aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(s){return s.replace(aw,lw)}function lw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function B0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function cw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===lg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yy?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Rr&&(e="SHADOWMAP_TYPE_VSM"),e}function uw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case zo:case Bo:e="ENVMAP_TYPE_CUBE";break;case Xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Bo:e="ENVMAP_MODE_REFRACTION";break}return e}function hw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case cg:e="ENVMAP_BLENDING_MULTIPLY";break;case dx:e="ENVMAP_BLENDING_MIX";break;case px:e="ENVMAP_BLENDING_ADD";break}return e}function dw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function pw(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const h=cw(t),d=uw(t),g=fw(t),_=hw(t),m=dw(t),y=tw(t),M=nw(l),E=o.createProgram();let x,S,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Oa).join(`
`),x.length>0&&(x+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Oa).join(`
`),S.length>0&&(S+=`
`)):(x=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),S=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+g:"",t.envMap?"#define "+_:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ls?"#define TONE_MAPPING":"",t.toneMapping!==ls?kt.tonemapping_pars_fragment:"",t.toneMapping!==ls?JE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,QE("linearToOutputTexel",t.outputColorSpace),ew(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),u=Jh(u),u=F0(u,t),u=O0(u,t),f=Jh(f),f=F0(f,t),f=O0(f,t),u=z0(u),f=z0(f),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,x=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,S=["#define varying in",t.glslVersion===i0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const P=D+x+u,L=D+S+f,H=k0(o,o.VERTEX_SHADER,P),z=k0(o,o.FRAGMENT_SHADER,L);o.attachShader(E,H),o.attachShader(E,z),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function U(C){if(s.debug.checkShaderErrors){const ie=o.getProgramInfoLog(E).trim(),G=o.getShaderInfoLog(H).trim(),ce=o.getShaderInfoLog(z).trim();let Te=!0,re=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(Te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,H,z);else{const Me=U0(o,H,"vertex"),B=U0(o,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+ie+`
`+Me+`
`+B)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(G===""||ce==="")&&(re=!1);re&&(C.diagnostics={runnable:Te,programLog:ie,vertexShader:{log:G,prefix:x},fragmentShader:{log:ce,prefix:S}})}o.deleteShader(H),o.deleteShader(z),Z=new Lc(o,E),Se=iw(o,E)}let Z;this.getUniforms=function(){return Z===void 0&&U(this),Z};let Se;this.getAttributes=function(){return Se===void 0&&U(this),Se};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(E,YE)),w},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$E++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=H,this.fragmentShader=z,this}let mw=0;class gw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new vw(e),t.set(e,r)),r}}class vw{constructor(e){this.id=mw++,this.code=e,this.usedTimes=0}}function _w(s,e,t,r,o,l,u){const f=new Ag,h=new gw,d=new Set,g=[],_=o.logarithmicDepthBuffer,m=o.reverseDepthBuffer,y=o.vertexTextures;let M=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return d.add(w),w===0?"uv":`uv${w}`}function S(w,C,ie,G,ce){const Te=G.fog,re=ce.geometry,Me=w.isMeshStandardMaterial?G.environment:null,B=(w.isMeshStandardMaterial?t:e).get(w.envMap||Me),_e=B&&B.mapping===Xc?B.image.height:null,j=E[w.type];w.precision!==null&&(M=o.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const O=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ue=O!==void 0?O.length:0;let Ee=0;re.morphAttributes.position!==void 0&&(Ee=1),re.morphAttributes.normal!==void 0&&(Ee=2),re.morphAttributes.color!==void 0&&(Ee=3);let J,fe,be,Le;if(j){const $t=ur[j];J=$t.vertexShader,fe=$t.fragmentShader}else J=w.vertexShader,fe=w.fragmentShader,h.update(w),be=h.getVertexShaderID(w),Le=h.getFragmentShaderID(w);const Ye=s.getRenderTarget(),Be=ce.isInstancedMesh===!0,ut=ce.isBatchedMesh===!0,Rt=!!w.map,Ct=!!w.matcap,X=!!B,pn=!!w.aoMap,At=!!w.lightMap,xt=!!w.bumpMap,ft=!!w.normalMap,Dt=!!w.displacementMap,tt=!!w.emissiveMap,N=!!w.metalnessMap,A=!!w.roughnessMap,Q=w.anisotropy>0,ye=w.clearcoat>0,me=w.dispersion>0,xe=w.iridescence>0,Je=w.sheen>0,Oe=w.transmission>0,Ve=Q&&!!w.anisotropyMap,Et=ye&&!!w.clearcoatMap,Re=ye&&!!w.clearcoatNormalMap,Ge=ye&&!!w.clearcoatRoughnessMap,dt=xe&&!!w.iridescenceMap,at=xe&&!!w.iridescenceThicknessMap,$e=Je&&!!w.sheenColorMap,ht=Je&&!!w.sheenRoughnessMap,ct=!!w.specularMap,Ot=!!w.specularColorMap,q=!!w.specularIntensityMap,We=Oe&&!!w.transmissionMap,ge=Oe&&!!w.thicknessMap,we=!!w.gradientMap,He=!!w.alphaMap,Xe=w.alphaTest>0,wt=!!w.alphaHash,Xt=!!w.extensions;let un=ls;w.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(un=s.toneMapping);const Tt={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:J,fragmentShader:fe,defines:w.defines,customVertexShaderID:be,customFragmentShaderID:Le,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:ut,batchingColor:ut&&ce._colorsTexture!==null,instancing:Be,instancingColor:Be&&ce.instanceColor!==null,instancingMorph:Be&&ce.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:Ye===null?s.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:ds,alphaToCoverage:!!w.alphaToCoverage,map:Rt,matcap:Ct,envMap:X,envMapMode:X&&B.mapping,envMapCubeUVHeight:_e,aoMap:pn,lightMap:At,bumpMap:xt,normalMap:ft,displacementMap:y&&Dt,emissiveMap:tt,normalMapObjectSpace:ft&&w.normalMapType===Tx,normalMapTangentSpace:ft&&w.normalMapType===Sg,metalnessMap:N,roughnessMap:A,anisotropy:Q,anisotropyMap:Ve,clearcoat:ye,clearcoatMap:Et,clearcoatNormalMap:Re,clearcoatRoughnessMap:Ge,dispersion:me,iridescence:xe,iridescenceMap:dt,iridescenceThicknessMap:at,sheen:Je,sheenColorMap:$e,sheenRoughnessMap:ht,specularMap:ct,specularColorMap:Ot,specularIntensityMap:q,transmission:Oe,transmissionMap:We,thicknessMap:ge,gradientMap:we,opaque:w.transparent===!1&&w.blending===ko&&w.alphaToCoverage===!1,alphaMap:He,alphaTest:Xe,alphaHash:wt,combine:w.combine,mapUv:Rt&&x(w.map.channel),aoMapUv:pn&&x(w.aoMap.channel),lightMapUv:At&&x(w.lightMap.channel),bumpMapUv:xt&&x(w.bumpMap.channel),normalMapUv:ft&&x(w.normalMap.channel),displacementMapUv:Dt&&x(w.displacementMap.channel),emissiveMapUv:tt&&x(w.emissiveMap.channel),metalnessMapUv:N&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:Ve&&x(w.anisotropyMap.channel),clearcoatMapUv:Et&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Re&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ht&&x(w.sheenRoughnessMap.channel),specularMapUv:ct&&x(w.specularMap.channel),specularColorMapUv:Ot&&x(w.specularColorMap.channel),specularIntensityMapUv:q&&x(w.specularIntensityMap.channel),transmissionMapUv:We&&x(w.transmissionMap.channel),thicknessMapUv:ge&&x(w.thicknessMap.channel),alphaMapUv:He&&x(w.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(ft||Q),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:ce.isPoints===!0&&!!re.attributes.uv&&(Rt||He),fog:!!Te,useFog:w.fog===!0,fogExp2:!!Te&&Te.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:m,skinning:ce.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ee,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&ie.length>0,shadowMapType:s.shadowMap.type,toneMapping:un,decodeVideoTexture:Rt&&w.map.isVideoTexture===!0&&Zt.getTransfer(w.map.colorSpace)===ln,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===zi,flipSided:w.side===_i,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||ut)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Tt.vertexUv1s=d.has(1),Tt.vertexUv2s=d.has(2),Tt.vertexUv3s=d.has(3),d.clear(),Tt}function D(w){const C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(const ie in w.defines)C.push(ie),C.push(w.defines[ie]);return w.isRawShaderMaterial===!1&&(P(C,w),L(C,w),C.push(s.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function P(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function L(w,C){f.disableAll(),C.supportsVertexTextures&&f.enable(0),C.instancing&&f.enable(1),C.instancingColor&&f.enable(2),C.instancingMorph&&f.enable(3),C.matcap&&f.enable(4),C.envMap&&f.enable(5),C.normalMapObjectSpace&&f.enable(6),C.normalMapTangentSpace&&f.enable(7),C.clearcoat&&f.enable(8),C.iridescence&&f.enable(9),C.alphaTest&&f.enable(10),C.vertexColors&&f.enable(11),C.vertexAlphas&&f.enable(12),C.vertexUv1s&&f.enable(13),C.vertexUv2s&&f.enable(14),C.vertexUv3s&&f.enable(15),C.vertexTangents&&f.enable(16),C.anisotropy&&f.enable(17),C.alphaHash&&f.enable(18),C.batching&&f.enable(19),C.dispersion&&f.enable(20),C.batchingColor&&f.enable(21),w.push(f.mask),f.disableAll(),C.fog&&f.enable(0),C.useFog&&f.enable(1),C.flatShading&&f.enable(2),C.logarithmicDepthBuffer&&f.enable(3),C.reverseDepthBuffer&&f.enable(4),C.skinning&&f.enable(5),C.morphTargets&&f.enable(6),C.morphNormals&&f.enable(7),C.morphColors&&f.enable(8),C.premultipliedAlpha&&f.enable(9),C.shadowMapEnabled&&f.enable(10),C.doubleSided&&f.enable(11),C.flipSided&&f.enable(12),C.useDepthPacking&&f.enable(13),C.dithering&&f.enable(14),C.transmission&&f.enable(15),C.sheen&&f.enable(16),C.opaque&&f.enable(17),C.pointsUvs&&f.enable(18),C.decodeVideoTexture&&f.enable(19),C.alphaToCoverage&&f.enable(20),w.push(f.mask)}function H(w){const C=E[w.type];let ie;if(C){const G=ur[C];ie=tS.clone(G.uniforms)}else ie=w.uniforms;return ie}function z(w,C){let ie;for(let G=0,ce=g.length;G<ce;G++){const Te=g[G];if(Te.cacheKey===C){ie=Te,++ie.usedTimes;break}}return ie===void 0&&(ie=new pw(s,C,w,l),g.push(ie)),ie}function U(w){if(--w.usedTimes===0){const C=g.indexOf(w);g[C]=g[g.length-1],g.pop(),w.destroy()}}function Z(w){h.remove(w)}function Se(){h.dispose()}return{getParameters:S,getProgramCacheKey:D,getUniforms:H,acquireProgram:z,releaseProgram:U,releaseShaderCache:Z,programs:g,dispose:Se}}function yw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function o(u,f,h){s.get(u)[f]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function xw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function H0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function V0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(_,m,y,M,E,x){let S=s[e];return S===void 0?(S={id:_.id,object:_,geometry:m,material:y,groupOrder:M,renderOrder:_.renderOrder,z:E,group:x},s[e]=S):(S.id=_.id,S.object=_,S.geometry=m,S.material=y,S.groupOrder=M,S.renderOrder=_.renderOrder,S.z=E,S.group=x),e++,S}function f(_,m,y,M,E,x){const S=u(_,m,y,M,E,x);y.transmission>0?r.push(S):y.transparent===!0?o.push(S):t.push(S)}function h(_,m,y,M,E,x){const S=u(_,m,y,M,E,x);y.transmission>0?r.unshift(S):y.transparent===!0?o.unshift(S):t.unshift(S)}function d(_,m){t.length>1&&t.sort(_||xw),r.length>1&&r.sort(m||H0),o.length>1&&o.sort(m||H0)}function g(){for(let _=e,m=s.length;_<m;_++){const y=s[_];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:f,unshift:h,finish:g,sort:d}}function Sw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new V0,s.set(r,[u])):o>=l.length?(u=new V0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function Mw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new Lt};break;case"SpotLight":t={position:new ne,direction:new ne,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":t={color:new Lt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=t,t}}}function Ew(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let ww=0;function Tw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Aw(s){const e=new Mw,t=Ew(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new ne);const o=new ne,l=new cn,u=new cn;function f(d){let g=0,_=0,m=0;for(let Se=0;Se<9;Se++)r.probe[Se].set(0,0,0);let y=0,M=0,E=0,x=0,S=0,D=0,P=0,L=0,H=0,z=0,U=0;d.sort(Tw);for(let Se=0,w=d.length;Se<w;Se++){const C=d[Se],ie=C.color,G=C.intensity,ce=C.distance,Te=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)g+=ie.r*G,_+=ie.g*G,m+=ie.b*G;else if(C.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(C.sh.coefficients[re],G);U++}else if(C.isDirectionalLight){const re=e.get(C);if(re.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Me=C.shadow,B=t.get(C);B.shadowIntensity=Me.intensity,B.shadowBias=Me.bias,B.shadowNormalBias=Me.normalBias,B.shadowRadius=Me.radius,B.shadowMapSize=Me.mapSize,r.directionalShadow[y]=B,r.directionalShadowMap[y]=Te,r.directionalShadowMatrix[y]=C.shadow.matrix,D++}r.directional[y]=re,y++}else if(C.isSpotLight){const re=e.get(C);re.position.setFromMatrixPosition(C.matrixWorld),re.color.copy(ie).multiplyScalar(G),re.distance=ce,re.coneCos=Math.cos(C.angle),re.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),re.decay=C.decay,r.spot[E]=re;const Me=C.shadow;if(C.map&&(r.spotLightMap[H]=C.map,H++,Me.updateMatrices(C),C.castShadow&&z++),r.spotLightMatrix[E]=Me.matrix,C.castShadow){const B=t.get(C);B.shadowIntensity=Me.intensity,B.shadowBias=Me.bias,B.shadowNormalBias=Me.normalBias,B.shadowRadius=Me.radius,B.shadowMapSize=Me.mapSize,r.spotShadow[E]=B,r.spotShadowMap[E]=Te,L++}E++}else if(C.isRectAreaLight){const re=e.get(C);re.color.copy(ie).multiplyScalar(G),re.halfWidth.set(C.width*.5,0,0),re.halfHeight.set(0,C.height*.5,0),r.rectArea[x]=re,x++}else if(C.isPointLight){const re=e.get(C);if(re.color.copy(C.color).multiplyScalar(C.intensity),re.distance=C.distance,re.decay=C.decay,C.castShadow){const Me=C.shadow,B=t.get(C);B.shadowIntensity=Me.intensity,B.shadowBias=Me.bias,B.shadowNormalBias=Me.normalBias,B.shadowRadius=Me.radius,B.shadowMapSize=Me.mapSize,B.shadowCameraNear=Me.camera.near,B.shadowCameraFar=Me.camera.far,r.pointShadow[M]=B,r.pointShadowMap[M]=Te,r.pointShadowMatrix[M]=C.shadow.matrix,P++}r.point[M]=re,M++}else if(C.isHemisphereLight){const re=e.get(C);re.skyColor.copy(C.color).multiplyScalar(G),re.groundColor.copy(C.groundColor).multiplyScalar(G),r.hemi[S]=re,S++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ke.LTC_FLOAT_1,r.rectAreaLTC2=Ke.LTC_FLOAT_2):(r.rectAreaLTC1=Ke.LTC_HALF_1,r.rectAreaLTC2=Ke.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=_,r.ambient[2]=m;const Z=r.hash;(Z.directionalLength!==y||Z.pointLength!==M||Z.spotLength!==E||Z.rectAreaLength!==x||Z.hemiLength!==S||Z.numDirectionalShadows!==D||Z.numPointShadows!==P||Z.numSpotShadows!==L||Z.numSpotMaps!==H||Z.numLightProbes!==U)&&(r.directional.length=y,r.spot.length=E,r.rectArea.length=x,r.point.length=M,r.hemi.length=S,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=L+H-z,r.spotLightMap.length=H,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=U,Z.directionalLength=y,Z.pointLength=M,Z.spotLength=E,Z.rectAreaLength=x,Z.hemiLength=S,Z.numDirectionalShadows=D,Z.numPointShadows=P,Z.numSpotShadows=L,Z.numSpotMaps=H,Z.numLightProbes=U,r.version=ww++)}function h(d,g){let _=0,m=0,y=0,M=0,E=0;const x=g.matrixWorldInverse;for(let S=0,D=d.length;S<D;S++){const P=d[S];if(P.isDirectionalLight){const L=r.directional[_];L.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(x),_++}else if(P.isSpotLight){const L=r.spot[y];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(x),L.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),L.direction.sub(o),L.direction.transformDirection(x),y++}else if(P.isRectAreaLight){const L=r.rectArea[M];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(x),u.identity(),l.copy(P.matrixWorld),l.premultiply(x),u.extractRotation(l),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),L.halfWidth.applyMatrix4(u),L.halfHeight.applyMatrix4(u),M++}else if(P.isPointLight){const L=r.point[m];L.position.setFromMatrixPosition(P.matrixWorld),L.position.applyMatrix4(x),m++}else if(P.isHemisphereLight){const L=r.hemi[E];L.direction.setFromMatrixPosition(P.matrixWorld),L.direction.transformDirection(x),E++}}}return{setup:f,setupView:h,state:r}}function G0(s){const e=new Aw(s),t=[],r=[];function o(g){d.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function f(){e.setup(t)}function h(g){e.setupView(t,g)}const d={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:f,setupLightsView:h,pushLight:l,pushShadow:u}}function bw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new G0(s),e.set(o,[f])):l>=u.length?(f=new G0(s),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}class Rw extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ex,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cw extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lw=`uniform sampler2D shadow_pass;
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
}`;function Dw(s,e,t){let r=new dd;const o=new Ft,l=new Ft,u=new yn,f=new Rw({depthPacking:wx}),h=new Cw,d={},g=t.maxTextureSize,_={[fs]:_i,[_i]:fs,[zi]:zi},m=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Pw,fragmentShader:Lw}),y=m.clone();y.defines.HORIZONTAL_PASS=1;const M=new Zn;M.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new qt(M,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lg;let S=this.type;this.render=function(z,U,Z){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||z.length===0)return;const Se=s.getRenderTarget(),w=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),ie=s.state;ie.setBlending(as),ie.buffers.color.setClear(1,1,1,1),ie.buffers.depth.setTest(!0),ie.setScissorTest(!1);const G=S!==Rr&&this.type===Rr,ce=S===Rr&&this.type!==Rr;for(let Te=0,re=z.length;Te<re;Te++){const Me=z[Te],B=Me.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;o.copy(B.mapSize);const _e=B.getFrameExtents();if(o.multiply(_e),l.copy(B.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/_e.x),o.x=l.x*_e.x,B.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/_e.y),o.y=l.y*_e.y,B.mapSize.y=l.y)),B.map===null||G===!0||ce===!0){const O=this.type!==Rr?{minFilter:Hi,magFilter:Hi}:{};B.map!==null&&B.map.dispose(),B.map=new Gs(o.x,o.y,O),B.map.texture.name=Me.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const j=B.getViewportCount();for(let O=0;O<j;O++){const ue=B.getViewport(O);u.set(l.x*ue.x,l.y*ue.y,l.x*ue.z,l.y*ue.w),ie.viewport(u),B.updateMatrices(Me,O),r=B.getFrustum(),L(U,Z,B.camera,Me,this.type)}B.isPointLightShadow!==!0&&this.type===Rr&&D(B,Z),B.needsUpdate=!1}S=this.type,x.needsUpdate=!1,s.setRenderTarget(Se,w,C)};function D(z,U){const Z=e.update(E);m.defines.VSM_SAMPLES!==z.blurSamples&&(m.defines.VSM_SAMPLES=z.blurSamples,y.defines.VSM_SAMPLES=z.blurSamples,m.needsUpdate=!0,y.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Gs(o.x,o.y)),m.uniforms.shadow_pass.value=z.map.texture,m.uniforms.resolution.value=z.mapSize,m.uniforms.radius.value=z.radius,s.setRenderTarget(z.mapPass),s.clear(),s.renderBufferDirect(U,null,Z,m,E,null),y.uniforms.shadow_pass.value=z.mapPass.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,s.setRenderTarget(z.map),s.clear(),s.renderBufferDirect(U,null,Z,y,E,null)}function P(z,U,Z,Se){let w=null;const C=Z.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(C!==void 0)w=C;else if(w=Z.isPointLight===!0?h:f,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const ie=w.uuid,G=U.uuid;let ce=d[ie];ce===void 0&&(ce={},d[ie]=ce);let Te=ce[G];Te===void 0&&(Te=w.clone(),ce[G]=Te,U.addEventListener("dispose",H)),w=Te}if(w.visible=U.visible,w.wireframe=U.wireframe,Se===Rr?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:_[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,Z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ie=s.properties.get(w);ie.light=Z}return w}function L(z,U,Z,Se,w){if(z.visible===!1)return;if(z.layers.test(U.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&w===Rr)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,z.matrixWorld);const G=e.update(z),ce=z.material;if(Array.isArray(ce)){const Te=G.groups;for(let re=0,Me=Te.length;re<Me;re++){const B=Te[re],_e=ce[B.materialIndex];if(_e&&_e.visible){const j=P(z,_e,Se,w);z.onBeforeShadow(s,z,U,Z,G,j,B),s.renderBufferDirect(Z,null,G,j,z,B),z.onAfterShadow(s,z,U,Z,G,j,B)}}}else if(ce.visible){const Te=P(z,ce,Se,w);z.onBeforeShadow(s,z,U,Z,G,Te,null),s.renderBufferDirect(Z,null,G,Te,z,null),z.onAfterShadow(s,z,U,Z,G,Te,null)}}const ie=z.children;for(let G=0,ce=ie.length;G<ce;G++)L(ie[G],U,Z,Se,w)}function H(z){z.target.removeEventListener("dispose",H);for(const Z in d){const Se=d[Z],w=z.target.uuid;w in Se&&(Se[w].dispose(),delete Se[w])}}}const Nw={[mh]:gh,[vh]:xh,[_h]:Sh,[Oo]:yh,[gh]:mh,[xh]:vh,[Sh]:_h,[yh]:Oo};function Iw(s){function e(){let q=!1;const We=new yn;let ge=null;const we=new yn(0,0,0,0);return{setMask:function(He){ge!==He&&!q&&(s.colorMask(He,He,He,He),ge=He)},setLocked:function(He){q=He},setClear:function(He,Xe,wt,Xt,un){un===!0&&(He*=Xt,Xe*=Xt,wt*=Xt),We.set(He,Xe,wt,Xt),we.equals(We)===!1&&(s.clearColor(He,Xe,wt,Xt),we.copy(We))},reset:function(){q=!1,ge=null,we.set(-1,0,0,0)}}}function t(){let q=!1,We=!1,ge=null,we=null,He=null;return{setReversed:function(Xe){We=Xe},setTest:function(Xe){Xe?be(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(Xe){ge!==Xe&&!q&&(s.depthMask(Xe),ge=Xe)},setFunc:function(Xe){if(We&&(Xe=Nw[Xe]),we!==Xe){switch(Xe){case mh:s.depthFunc(s.NEVER);break;case gh:s.depthFunc(s.ALWAYS);break;case vh:s.depthFunc(s.LESS);break;case Oo:s.depthFunc(s.LEQUAL);break;case _h:s.depthFunc(s.EQUAL);break;case yh:s.depthFunc(s.GEQUAL);break;case xh:s.depthFunc(s.GREATER);break;case Sh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=Xe}},setLocked:function(Xe){q=Xe},setClear:function(Xe){He!==Xe&&(s.clearDepth(Xe),He=Xe)},reset:function(){q=!1,ge=null,we=null,He=null}}}function r(){let q=!1,We=null,ge=null,we=null,He=null,Xe=null,wt=null,Xt=null,un=null;return{setTest:function(Tt){q||(Tt?be(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(Tt){We!==Tt&&!q&&(s.stencilMask(Tt),We=Tt)},setFunc:function(Tt,$t,bt){(ge!==Tt||we!==$t||He!==bt)&&(s.stencilFunc(Tt,$t,bt),ge=Tt,we=$t,He=bt)},setOp:function(Tt,$t,bt){(Xe!==Tt||wt!==$t||Xt!==bt)&&(s.stencilOp(Tt,$t,bt),Xe=Tt,wt=$t,Xt=bt)},setLocked:function(Tt){q=Tt},setClear:function(Tt){un!==Tt&&(s.clearStencil(Tt),un=Tt)},reset:function(){q=!1,We=null,ge=null,we=null,He=null,Xe=null,wt=null,Xt=null,un=null}}}const o=new e,l=new t,u=new r,f=new WeakMap,h=new WeakMap;let d={},g={},_=new WeakMap,m=[],y=null,M=!1,E=null,x=null,S=null,D=null,P=null,L=null,H=null,z=new Lt(0,0,0),U=0,Z=!1,Se=null,w=null,C=null,ie=null,G=null;const ce=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Te=!1,re=0;const Me=s.getParameter(s.VERSION);Me.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Me)[1]),Te=re>=1):Me.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Me)[1]),Te=re>=2);let B=null,_e={};const j=s.getParameter(s.SCISSOR_BOX),O=s.getParameter(s.VIEWPORT),ue=new yn().fromArray(j),Ee=new yn().fromArray(O);function J(q,We,ge,we){const He=new Uint8Array(4),Xe=s.createTexture();s.bindTexture(q,Xe),s.texParameteri(q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let wt=0;wt<ge;wt++)q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?s.texImage3D(We,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,He):s.texImage2D(We+wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,He);return Xe}const fe={};fe[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),fe[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),fe[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),be(s.DEPTH_TEST),l.setFunc(Oo),At(!1),xt(Jm),be(s.CULL_FACE),X(as);function be(q){d[q]!==!0&&(s.enable(q),d[q]=!0)}function Le(q){d[q]!==!1&&(s.disable(q),d[q]=!1)}function Ye(q,We){return g[q]!==We?(s.bindFramebuffer(q,We),g[q]=We,q===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=We),q===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=We),!0):!1}function Be(q,We){let ge=m,we=!1;if(q){ge=_.get(We),ge===void 0&&(ge=[],_.set(We,ge));const He=q.textures;if(ge.length!==He.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Xe=0,wt=He.length;Xe<wt;Xe++)ge[Xe]=s.COLOR_ATTACHMENT0+Xe;ge.length=He.length,we=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,we=!0);we&&s.drawBuffers(ge)}function ut(q){return y!==q?(s.useProgram(q),y=q,!0):!1}const Rt={[Fs]:s.FUNC_ADD,[Ky]:s.FUNC_SUBTRACT,[Zy]:s.FUNC_REVERSE_SUBTRACT};Rt[Qy]=s.MIN,Rt[Jy]=s.MAX;const Ct={[ex]:s.ZERO,[tx]:s.ONE,[nx]:s.SRC_COLOR,[dh]:s.SRC_ALPHA,[lx]:s.SRC_ALPHA_SATURATE,[ox]:s.DST_COLOR,[rx]:s.DST_ALPHA,[ix]:s.ONE_MINUS_SRC_COLOR,[ph]:s.ONE_MINUS_SRC_ALPHA,[ax]:s.ONE_MINUS_DST_COLOR,[sx]:s.ONE_MINUS_DST_ALPHA,[cx]:s.CONSTANT_COLOR,[ux]:s.ONE_MINUS_CONSTANT_COLOR,[fx]:s.CONSTANT_ALPHA,[hx]:s.ONE_MINUS_CONSTANT_ALPHA};function X(q,We,ge,we,He,Xe,wt,Xt,un,Tt){if(q===as){M===!0&&(Le(s.BLEND),M=!1);return}if(M===!1&&(be(s.BLEND),M=!0),q!==$y){if(q!==E||Tt!==Z){if((x!==Fs||P!==Fs)&&(s.blendEquation(s.FUNC_ADD),x=Fs,P=Fs),Tt)switch(q){case ko:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dc:s.blendFunc(s.ONE,s.ONE);break;case e0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case t0:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case ko:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Dc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case e0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case t0:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}S=null,D=null,L=null,H=null,z.set(0,0,0),U=0,E=q,Z=Tt}return}He=He||We,Xe=Xe||ge,wt=wt||we,(We!==x||He!==P)&&(s.blendEquationSeparate(Rt[We],Rt[He]),x=We,P=He),(ge!==S||we!==D||Xe!==L||wt!==H)&&(s.blendFuncSeparate(Ct[ge],Ct[we],Ct[Xe],Ct[wt]),S=ge,D=we,L=Xe,H=wt),(Xt.equals(z)===!1||un!==U)&&(s.blendColor(Xt.r,Xt.g,Xt.b,un),z.copy(Xt),U=un),E=q,Z=!1}function pn(q,We){q.side===zi?Le(s.CULL_FACE):be(s.CULL_FACE);let ge=q.side===_i;We&&(ge=!ge),At(ge),q.blending===ko&&q.transparent===!1?X(as):X(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),o.setMask(q.colorWrite);const we=q.stencilWrite;u.setTest(we),we&&(u.setMask(q.stencilWriteMask),u.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),u.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Dt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?be(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function At(q){Se!==q&&(q?s.frontFace(s.CW):s.frontFace(s.CCW),Se=q)}function xt(q){q!==jy?(be(s.CULL_FACE),q!==w&&(q===Jm?s.cullFace(s.BACK):q===qy?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),w=q}function ft(q){q!==C&&(Te&&s.lineWidth(q),C=q)}function Dt(q,We,ge){q?(be(s.POLYGON_OFFSET_FILL),(ie!==We||G!==ge)&&(s.polygonOffset(We,ge),ie=We,G=ge)):Le(s.POLYGON_OFFSET_FILL)}function tt(q){q?be(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function N(q){q===void 0&&(q=s.TEXTURE0+ce-1),B!==q&&(s.activeTexture(q),B=q)}function A(q,We,ge){ge===void 0&&(B===null?ge=s.TEXTURE0+ce-1:ge=B);let we=_e[ge];we===void 0&&(we={type:void 0,texture:void 0},_e[ge]=we),(we.type!==q||we.texture!==We)&&(B!==ge&&(s.activeTexture(ge),B=ge),s.bindTexture(q,We||fe[q]),we.type=q,we.texture=We)}function Q(){const q=_e[B];q!==void 0&&q.type!==void 0&&(s.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ye(){try{s.compressedTexImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function me(){try{s.compressedTexImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{s.texSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Je(){try{s.texSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ve(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Et(){try{s.texStorage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Re(){try{s.texStorage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ge(){try{s.texImage2D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{s.texImage3D.apply(s,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(q){ue.equals(q)===!1&&(s.scissor(q.x,q.y,q.z,q.w),ue.copy(q))}function $e(q){Ee.equals(q)===!1&&(s.viewport(q.x,q.y,q.z,q.w),Ee.copy(q))}function ht(q,We){let ge=h.get(We);ge===void 0&&(ge=new WeakMap,h.set(We,ge));let we=ge.get(q);we===void 0&&(we=s.getUniformBlockIndex(We,q.name),ge.set(q,we))}function ct(q,We){const we=h.get(We).get(q);f.get(We)!==we&&(s.uniformBlockBinding(We,we,q.__bindingPointIndex),f.set(We,we))}function Ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},B=null,_e={},g={},_=new WeakMap,m=[],y=null,M=!1,E=null,x=null,S=null,D=null,P=null,L=null,H=null,z=new Lt(0,0,0),U=0,Z=!1,Se=null,w=null,C=null,ie=null,G=null,ue.set(0,0,s.canvas.width,s.canvas.height),Ee.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:be,disable:Le,bindFramebuffer:Ye,drawBuffers:Be,useProgram:ut,setBlending:X,setMaterial:pn,setFlipSided:At,setCullFace:xt,setLineWidth:ft,setPolygonOffset:Dt,setScissorTest:tt,activeTexture:N,bindTexture:A,unbindTexture:Q,compressedTexImage2D:ye,compressedTexImage3D:me,texImage2D:Ge,texImage3D:dt,updateUBOMapping:ht,uniformBlockBinding:ct,texStorage2D:Et,texStorage3D:Re,texSubImage2D:xe,texSubImage3D:Je,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ve,scissor:at,viewport:$e,reset:Ot}}function W0(s,e,t,r){const o=kw(r);switch(t){case pg:return s*e;case gg:return s*e;case vg:return s*e*2;case _g:return s*e/o.components*o.byteLength;case ld:return s*e/o.components*o.byteLength;case yg:return s*e*2/o.components*o.byteLength;case cd:return s*e*2/o.components*o.byteLength;case mg:return s*e*3/o.components*o.byteLength;case tr:return s*e*4/o.components*o.byteLength;case ud:return s*e*4/o.components*o.byteLength;case Tc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bc:case Rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ah:case Rh:return Math.max(s,16)*Math.max(e,8)/4;case Th:case bh:return Math.max(s,8)*Math.max(e,8)/2;case Ch:case Ph:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Lh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case kh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cc:case jh:case qh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case xg:case Yh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $h:case Kh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kw(s){switch(s){case Ir:case fg:return{byteLength:1,components:1};case Ha:case hg:case Va:return{byteLength:2,components:1};case od:case ad:return{byteLength:2,components:4};case Vs:case sd:case Lr:return{byteLength:4,components:1};case dg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Uw(s,e,t,r,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ft,g=new WeakMap;let _;const m=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(N,A){return y?new OffscreenCanvas(N,A):Fc("canvas")}function E(N,A,Q){let ye=1;const me=tt(N);if((me.width>Q||me.height>Q)&&(ye=Q/Math.max(me.width,me.height)),ye<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const xe=Math.floor(ye*me.width),Je=Math.floor(ye*me.height);_===void 0&&(_=M(xe,Je));const Oe=A?M(xe,Je):_;return Oe.width=xe,Oe.height=Je,Oe.getContext("2d").drawImage(N,0,0,xe,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+xe+"x"+Je+")."),Oe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),N;return N}function x(N){return N.generateMipmaps&&N.minFilter!==Hi&&N.minFilter!==er}function S(N){s.generateMipmap(N)}function D(N,A,Q,ye,me=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xe=A;if(A===s.RED&&(Q===s.FLOAT&&(xe=s.R32F),Q===s.HALF_FLOAT&&(xe=s.R16F),Q===s.UNSIGNED_BYTE&&(xe=s.R8)),A===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(xe=s.R8UI),Q===s.UNSIGNED_SHORT&&(xe=s.R16UI),Q===s.UNSIGNED_INT&&(xe=s.R32UI),Q===s.BYTE&&(xe=s.R8I),Q===s.SHORT&&(xe=s.R16I),Q===s.INT&&(xe=s.R32I)),A===s.RG&&(Q===s.FLOAT&&(xe=s.RG32F),Q===s.HALF_FLOAT&&(xe=s.RG16F),Q===s.UNSIGNED_BYTE&&(xe=s.RG8)),A===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(xe=s.RG8UI),Q===s.UNSIGNED_SHORT&&(xe=s.RG16UI),Q===s.UNSIGNED_INT&&(xe=s.RG32UI),Q===s.BYTE&&(xe=s.RG8I),Q===s.SHORT&&(xe=s.RG16I),Q===s.INT&&(xe=s.RG32I)),A===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(xe=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(xe=s.RGB16UI),Q===s.UNSIGNED_INT&&(xe=s.RGB32UI),Q===s.BYTE&&(xe=s.RGB8I),Q===s.SHORT&&(xe=s.RGB16I),Q===s.INT&&(xe=s.RGB32I)),A===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(xe=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(xe=s.RGBA16UI),Q===s.UNSIGNED_INT&&(xe=s.RGBA32UI),Q===s.BYTE&&(xe=s.RGBA8I),Q===s.SHORT&&(xe=s.RGBA16I),Q===s.INT&&(xe=s.RGBA32I)),A===s.RGB&&Q===s.UNSIGNED_INT_5_9_9_9_REV&&(xe=s.RGB9_E5),A===s.RGBA){const Je=me?Nc:Zt.getTransfer(ye);Q===s.FLOAT&&(xe=s.RGBA32F),Q===s.HALF_FLOAT&&(xe=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(xe=Je===ln?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT_4_4_4_4&&(xe=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(xe=s.RGB5_A1)}return(xe===s.R16F||xe===s.R32F||xe===s.RG16F||xe===s.RG32F||xe===s.RGBA16F||xe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function P(N,A){let Q;return N?A===null||A===Vs||A===Ho?Q=s.DEPTH24_STENCIL8:A===Lr?Q=s.DEPTH32F_STENCIL8:A===Ha&&(Q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vs||A===Ho?Q=s.DEPTH_COMPONENT24:A===Lr?Q=s.DEPTH_COMPONENT32F:A===Ha&&(Q=s.DEPTH_COMPONENT16),Q}function L(N,A){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==Hi&&N.minFilter!==er?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function H(N){const A=N.target;A.removeEventListener("dispose",H),U(A),A.isVideoTexture&&g.delete(A)}function z(N){const A=N.target;A.removeEventListener("dispose",z),Se(A)}function U(N){const A=r.get(N);if(A.__webglInit===void 0)return;const Q=N.source,ye=m.get(Q);if(ye){const me=ye[A.__cacheKey];me.usedTimes--,me.usedTimes===0&&Z(N),Object.keys(ye).length===0&&m.delete(Q)}r.remove(N)}function Z(N){const A=r.get(N);s.deleteTexture(A.__webglTexture);const Q=N.source,ye=m.get(Q);delete ye[A.__cacheKey],u.memory.textures--}function Se(N){const A=r.get(N);if(N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(A.__webglFramebuffer[ye]))for(let me=0;me<A.__webglFramebuffer[ye].length;me++)s.deleteFramebuffer(A.__webglFramebuffer[ye][me]);else s.deleteFramebuffer(A.__webglFramebuffer[ye]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ye])}else{if(Array.isArray(A.__webglFramebuffer))for(let ye=0;ye<A.__webglFramebuffer.length;ye++)s.deleteFramebuffer(A.__webglFramebuffer[ye]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ye=0;ye<A.__webglColorRenderbuffer.length;ye++)A.__webglColorRenderbuffer[ye]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ye]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Q=N.textures;for(let ye=0,me=Q.length;ye<me;ye++){const xe=r.get(Q[ye]);xe.__webglTexture&&(s.deleteTexture(xe.__webglTexture),u.memory.textures--),r.remove(Q[ye])}r.remove(N)}let w=0;function C(){w=0}function ie(){const N=w;return N>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+o.maxTextures),w+=1,N}function G(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function ce(N,A){const Q=r.get(N);if(N.isVideoTexture&&ft(N),N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){const ye=N.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(Q,N,A);return}}t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+A)}function Te(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){Ee(Q,N,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+A)}function re(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){Ee(Q,N,A);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+A)}function Me(N,A){const Q=r.get(N);if(N.version>0&&Q.__version!==N.version){J(Q,N,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+A)}const B={[Ba]:s.REPEAT,[zs]:s.CLAMP_TO_EDGE,[wh]:s.MIRRORED_REPEAT},_e={[Hi]:s.NEAREST,[Mx]:s.NEAREST_MIPMAP_NEAREST,[Kl]:s.NEAREST_MIPMAP_LINEAR,[er]:s.LINEAR,[Lf]:s.LINEAR_MIPMAP_NEAREST,[Bs]:s.LINEAR_MIPMAP_LINEAR},j={[Ax]:s.NEVER,[Dx]:s.ALWAYS,[bx]:s.LESS,[Mg]:s.LEQUAL,[Rx]:s.EQUAL,[Lx]:s.GEQUAL,[Cx]:s.GREATER,[Px]:s.NOTEQUAL};function O(N,A){if(A.type===Lr&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===er||A.magFilter===Lf||A.magFilter===Kl||A.magFilter===Bs||A.minFilter===er||A.minFilter===Lf||A.minFilter===Kl||A.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,B[A.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,B[A.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,B[A.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,_e[A.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,_e[A.minFilter]),A.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Hi||A.minFilter!==Kl&&A.minFilter!==Bs||A.type===Lr&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function ue(N,A){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",H));const ye=A.source;let me=m.get(ye);me===void 0&&(me={},m.set(ye,me));const xe=G(A);if(xe!==N.__cacheKey){me[xe]===void 0&&(me[xe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,Q=!0),me[xe].usedTimes++;const Je=me[N.__cacheKey];Je!==void 0&&(me[N.__cacheKey].usedTimes--,Je.usedTimes===0&&Z(A)),N.__cacheKey=xe,N.__webglTexture=me[xe].texture}return Q}function Ee(N,A,Q){let ye=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=s.TEXTURE_3D);const me=ue(N,A),xe=A.source;t.bindTexture(ye,N.__webglTexture,s.TEXTURE0+Q);const Je=r.get(xe);if(xe.version!==Je.__version||me===!0){t.activeTexture(s.TEXTURE0+Q);const Oe=Zt.getPrimaries(Zt.workingColorSpace),Ve=A.colorSpace===os?null:Zt.getPrimaries(A.colorSpace),Et=A.colorSpace===os||Oe===Ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Re=E(A.image,!1,o.maxTextureSize);Re=Dt(A,Re);const Ge=l.convert(A.format,A.colorSpace),dt=l.convert(A.type);let at=D(A.internalFormat,Ge,dt,A.colorSpace,A.isVideoTexture);O(ye,A);let $e;const ht=A.mipmaps,ct=A.isVideoTexture!==!0,Ot=Je.__version===void 0||me===!0,q=xe.dataReady,We=L(A,Re);if(A.isDepthTexture)at=P(A.format===Vo,A.type),Ot&&(ct?t.texStorage2D(s.TEXTURE_2D,1,at,Re.width,Re.height):t.texImage2D(s.TEXTURE_2D,0,at,Re.width,Re.height,0,Ge,dt,null));else if(A.isDataTexture)if(ht.length>0){ct&&Ot&&t.texStorage2D(s.TEXTURE_2D,We,at,ht[0].width,ht[0].height);for(let ge=0,we=ht.length;ge<we;ge++)$e=ht[ge],ct?q&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,$e.width,$e.height,Ge,dt,$e.data):t.texImage2D(s.TEXTURE_2D,ge,at,$e.width,$e.height,0,Ge,dt,$e.data);A.generateMipmaps=!1}else ct?(Ot&&t.texStorage2D(s.TEXTURE_2D,We,at,Re.width,Re.height),q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re.width,Re.height,Ge,dt,Re.data)):t.texImage2D(s.TEXTURE_2D,0,at,Re.width,Re.height,0,Ge,dt,Re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ct&&Ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,We,at,ht[0].width,ht[0].height,Re.depth);for(let ge=0,we=ht.length;ge<we;ge++)if($e=ht[ge],A.format!==tr)if(Ge!==null)if(ct){if(q)if(A.layerUpdates.size>0){const He=W0($e.width,$e.height,A.format,A.type);for(const Xe of A.layerUpdates){const wt=$e.data.subarray(Xe*He/$e.data.BYTES_PER_ELEMENT,(Xe+1)*He/$e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,Xe,$e.width,$e.height,1,Ge,wt,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,$e.width,$e.height,Re.depth,Ge,$e.data,0,0)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,at,$e.width,$e.height,Re.depth,0,$e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?q&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,$e.width,$e.height,Re.depth,Ge,dt,$e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,at,$e.width,$e.height,Re.depth,0,Ge,dt,$e.data)}else{ct&&Ot&&t.texStorage2D(s.TEXTURE_2D,We,at,ht[0].width,ht[0].height);for(let ge=0,we=ht.length;ge<we;ge++)$e=ht[ge],A.format!==tr?Ge!==null?ct?q&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,$e.width,$e.height,Ge,$e.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,at,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?q&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,$e.width,$e.height,Ge,dt,$e.data):t.texImage2D(s.TEXTURE_2D,ge,at,$e.width,$e.height,0,Ge,dt,$e.data)}else if(A.isDataArrayTexture)if(ct){if(Ot&&t.texStorage3D(s.TEXTURE_2D_ARRAY,We,at,Re.width,Re.height,Re.depth),q)if(A.layerUpdates.size>0){const ge=W0(Re.width,Re.height,A.format,A.type);for(const we of A.layerUpdates){const He=Re.data.subarray(we*ge/Re.data.BYTES_PER_ELEMENT,(we+1)*ge/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,we,Re.width,Re.height,1,Ge,dt,He)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,Ge,dt,Re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,at,Re.width,Re.height,Re.depth,0,Ge,dt,Re.data);else if(A.isData3DTexture)ct?(Ot&&t.texStorage3D(s.TEXTURE_3D,We,at,Re.width,Re.height,Re.depth),q&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,Ge,dt,Re.data)):t.texImage3D(s.TEXTURE_3D,0,at,Re.width,Re.height,Re.depth,0,Ge,dt,Re.data);else if(A.isFramebufferTexture){if(Ot)if(ct)t.texStorage2D(s.TEXTURE_2D,We,at,Re.width,Re.height);else{let ge=Re.width,we=Re.height;for(let He=0;He<We;He++)t.texImage2D(s.TEXTURE_2D,He,at,ge,we,0,Ge,dt,null),ge>>=1,we>>=1}}else if(ht.length>0){if(ct&&Ot){const ge=tt(ht[0]);t.texStorage2D(s.TEXTURE_2D,We,at,ge.width,ge.height)}for(let ge=0,we=ht.length;ge<we;ge++)$e=ht[ge],ct?q&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Ge,dt,$e):t.texImage2D(s.TEXTURE_2D,ge,at,Ge,dt,$e);A.generateMipmaps=!1}else if(ct){if(Ot){const ge=tt(Re);t.texStorage2D(s.TEXTURE_2D,We,at,ge.width,ge.height)}q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ge,dt,Re)}else t.texImage2D(s.TEXTURE_2D,0,at,Ge,dt,Re);x(A)&&S(ye),Je.__version=xe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function J(N,A,Q){if(A.image.length!==6)return;const ye=ue(N,A),me=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+Q);const xe=r.get(me);if(me.version!==xe.__version||ye===!0){t.activeTexture(s.TEXTURE0+Q);const Je=Zt.getPrimaries(Zt.workingColorSpace),Oe=A.colorSpace===os?null:Zt.getPrimaries(A.colorSpace),Ve=A.colorSpace===os||Je===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);const Et=A.isCompressedTexture||A.image[0].isCompressedTexture,Re=A.image[0]&&A.image[0].isDataTexture,Ge=[];for(let we=0;we<6;we++)!Et&&!Re?Ge[we]=E(A.image[we],!0,o.maxCubemapSize):Ge[we]=Re?A.image[we].image:A.image[we],Ge[we]=Dt(A,Ge[we]);const dt=Ge[0],at=l.convert(A.format,A.colorSpace),$e=l.convert(A.type),ht=D(A.internalFormat,at,$e,A.colorSpace),ct=A.isVideoTexture!==!0,Ot=xe.__version===void 0||ye===!0,q=me.dataReady;let We=L(A,dt);O(s.TEXTURE_CUBE_MAP,A);let ge;if(Et){ct&&Ot&&t.texStorage2D(s.TEXTURE_CUBE_MAP,We,ht,dt.width,dt.height);for(let we=0;we<6;we++){ge=Ge[we].mipmaps;for(let He=0;He<ge.length;He++){const Xe=ge[He];A.format!==tr?at!==null?ct?q&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,0,0,Xe.width,Xe.height,at,Xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,ht,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,0,0,Xe.width,Xe.height,at,$e,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,ht,Xe.width,Xe.height,0,at,$e,Xe.data)}}}else{if(ge=A.mipmaps,ct&&Ot){ge.length>0&&We++;const we=tt(Ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,We,ht,we.width,we.height)}for(let we=0;we<6;we++)if(Re){ct?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ge[we].width,Ge[we].height,at,$e,Ge[we].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ht,Ge[we].width,Ge[we].height,0,at,$e,Ge[we].data);for(let He=0;He<ge.length;He++){const wt=ge[He].image[we].image;ct?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,0,0,wt.width,wt.height,at,$e,wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,ht,wt.width,wt.height,0,at,$e,wt.data)}}else{ct?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,at,$e,Ge[we]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ht,at,$e,Ge[we]);for(let He=0;He<ge.length;He++){const Xe=ge[He];ct?q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,0,0,at,$e,Xe.image[we]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,ht,at,$e,Xe.image[we])}}}x(A)&&S(s.TEXTURE_CUBE_MAP),xe.__version=me.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function fe(N,A,Q,ye,me,xe){const Je=l.convert(Q.format,Q.colorSpace),Oe=l.convert(Q.type),Ve=D(Q.internalFormat,Je,Oe,Q.colorSpace);if(!r.get(A).__hasExternalTextures){const Re=Math.max(1,A.width>>xe),Ge=Math.max(1,A.height>>xe);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,xe,Ve,Re,Ge,A.depth,0,Je,Oe,null):t.texImage2D(me,xe,Ve,Re,Ge,0,Je,Oe,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),xt(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,me,r.get(Q).__webglTexture,0,At(A)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,me,r.get(Q).__webglTexture,xe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function be(N,A,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,N),A.depthBuffer){const ye=A.depthTexture,me=ye&&ye.isDepthTexture?ye.type:null,xe=P(A.stencilBuffer,me),Je=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=At(A);xt(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe,xe,A.width,A.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,xe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,xe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Je,s.RENDERBUFFER,N)}else{const ye=A.textures;for(let me=0;me<ye.length;me++){const xe=ye[me],Je=l.convert(xe.format,xe.colorSpace),Oe=l.convert(xe.type),Ve=D(xe.internalFormat,Je,Oe,xe.colorSpace),Et=At(A);Q&&xt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,Ve,A.width,A.height):xt(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,Ve,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ve,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ce(A.depthTexture,0);const ye=r.get(A.depthTexture).__webglTexture,me=At(A);if(A.depthTexture.format===Uo)xt(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ye,0);else if(A.depthTexture.format===Vo)xt(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function Ye(N){const A=r.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const ye=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){const me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",me)};ye.addEventListener("dispose",me),A.__depthDisposeCallback=me}A.__boundDepthTexture=ye}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Le(A.__webglFramebuffer,N)}else if(Q){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=s.createRenderbuffer(),be(A.__webglDepthbuffer[ye],N,!1);else{const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer[ye];s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,xe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),be(A.__webglDepthbuffer,N,!1);else{const ye=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(N,A,Q){const ye=r.get(N);A!==void 0&&fe(ye.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&Ye(N)}function ut(N){const A=N.texture,Q=r.get(N),ye=r.get(A);N.addEventListener("dispose",z);const me=N.textures,xe=N.isWebGLCubeRenderTarget===!0,Je=me.length>1;if(Je||(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=A.version,u.memory.textures++),xe){Q.__webglFramebuffer=[];for(let Oe=0;Oe<6;Oe++)if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[Oe]=[];for(let Ve=0;Ve<A.mipmaps.length;Ve++)Q.__webglFramebuffer[Oe][Ve]=s.createFramebuffer()}else Q.__webglFramebuffer[Oe]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Oe=0;Oe<A.mipmaps.length;Oe++)Q.__webglFramebuffer[Oe]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(Je)for(let Oe=0,Ve=me.length;Oe<Ve;Oe++){const Et=r.get(me[Oe]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),u.memory.textures++)}if(N.samples>0&&xt(N)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Oe=0;Oe<me.length;Oe++){const Ve=me[Oe];Q.__webglColorRenderbuffer[Oe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[Oe]);const Et=l.convert(Ve.format,Ve.colorSpace),Re=l.convert(Ve.type),Ge=D(Ve.internalFormat,Et,Re,Ve.colorSpace,N.isXRRenderTarget===!0),dt=At(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Ge,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Q.__webglColorRenderbuffer[Oe])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),be(Q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xe){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),O(s.TEXTURE_CUBE_MAP,A);for(let Oe=0;Oe<6;Oe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ve=0;Ve<A.mipmaps.length;Ve++)fe(Q.__webglFramebuffer[Oe][Ve],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ve);else fe(Q.__webglFramebuffer[Oe],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0);x(A)&&S(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Oe=0,Ve=me.length;Oe<Ve;Oe++){const Et=me[Oe],Re=r.get(Et);t.bindTexture(s.TEXTURE_2D,Re.__webglTexture),O(s.TEXTURE_2D,Et),fe(Q.__webglFramebuffer,N,Et,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,0),x(Et)&&S(s.TEXTURE_2D)}t.unbindTexture()}else{let Oe=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Oe=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Oe,ye.__webglTexture),O(Oe,A),A.mipmaps&&A.mipmaps.length>0)for(let Ve=0;Ve<A.mipmaps.length;Ve++)fe(Q.__webglFramebuffer[Ve],N,A,s.COLOR_ATTACHMENT0,Oe,Ve);else fe(Q.__webglFramebuffer,N,A,s.COLOR_ATTACHMENT0,Oe,0);x(A)&&S(Oe),t.unbindTexture()}N.depthBuffer&&Ye(N)}function Rt(N){const A=N.textures;for(let Q=0,ye=A.length;Q<ye;Q++){const me=A[Q];if(x(me)){const xe=N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Je=r.get(me).__webglTexture;t.bindTexture(xe,Je),S(xe),t.unbindTexture()}}}const Ct=[],X=[];function pn(N){if(N.samples>0){if(xt(N)===!1){const A=N.textures,Q=N.width,ye=N.height;let me=s.COLOR_BUFFER_BIT;const xe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Je=r.get(N),Oe=A.length>1;if(Oe)for(let Ve=0;Ve<A.length;Ve++)t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Ve=0;Ve<A.length;Ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),Oe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Je.__webglColorRenderbuffer[Ve]);const Et=r.get(A[Ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,Q,ye,0,0,Q,ye,me,s.NEAREST),h===!0&&(Ct.length=0,X.length=0,Ct.push(s.COLOR_ATTACHMENT0+Ve),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ct.push(xe),X.push(xe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Oe)for(let Ve=0;Ve<A.length;Ve++){t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,Je.__webglColorRenderbuffer[Ve]);const Et=r.get(A[Ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.TEXTURE_2D,Et,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const A=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function At(N){return Math.min(o.maxSamples,N.samples)}function xt(N){const A=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ft(N){const A=u.render.frame;g.get(N)!==A&&(g.set(N,A),N.update())}function Dt(N,A){const Q=N.colorSpace,ye=N.format,me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==ds&&Q!==os&&(Zt.getTransfer(Q)===ln?(ye!==tr||me!==Ir)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function tt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=ie,this.resetTextureUnits=C,this.setTexture2D=ce,this.setTexture2DArray=Te,this.setTexture3D=re,this.setTextureCube=Me,this.rebindTextures=Be,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=xt}function Fw(s,e){function t(r,o=os){let l;const u=Zt.getTransfer(o);if(r===Ir)return s.UNSIGNED_BYTE;if(r===od)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ad)return s.UNSIGNED_SHORT_5_5_5_1;if(r===dg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===fg)return s.BYTE;if(r===hg)return s.SHORT;if(r===Ha)return s.UNSIGNED_SHORT;if(r===sd)return s.INT;if(r===Vs)return s.UNSIGNED_INT;if(r===Lr)return s.FLOAT;if(r===Va)return s.HALF_FLOAT;if(r===pg)return s.ALPHA;if(r===mg)return s.RGB;if(r===tr)return s.RGBA;if(r===gg)return s.LUMINANCE;if(r===vg)return s.LUMINANCE_ALPHA;if(r===Uo)return s.DEPTH_COMPONENT;if(r===Vo)return s.DEPTH_STENCIL;if(r===_g)return s.RED;if(r===ld)return s.RED_INTEGER;if(r===yg)return s.RG;if(r===cd)return s.RG_INTEGER;if(r===ud)return s.RGBA_INTEGER;if(r===Tc||r===Ac||r===bc||r===Rc)if(u===ln)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Tc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Tc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ac)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Th||r===Ah||r===bh||r===Rh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Th)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ah)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===bh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Rh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ch||r===Ph||r===Lh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Ch||r===Ph)return u===ln?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Lh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Dh||r===Nh||r===Ih||r===kh||r===Uh||r===Fh||r===Oh||r===zh||r===Bh||r===Hh||r===Vh||r===Gh||r===Wh||r===Xh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Dh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ih)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Oh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Xh)return u===ln?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cc||r===jh||r===qh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Cc)return u===ln?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===jh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xg||r===Yh||r===$h||r===Kh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Cc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Yh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$h)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Kh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ho?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class Ow extends Oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cr extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zw={type:"move"};class ah{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const f=this._targetRay,h=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(const E of e.hand.values()){const x=t.getJointPose(E,r),S=this._getHandJoint(d,E);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}const g=d.joints["index-finger-tip"],_=d.joints["thumb-tip"],m=g.position.distanceTo(_.position),y=.02,M=.005;d.inputState.pinching&&m>y+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&m<=y-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(zw)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Cr;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Bw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hw=`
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

}`;class Vw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new ai,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new hs({vertexShader:Bw,fragmentShader:Hw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new oi(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gw extends Wo{constructor(e,t){super();const r=this;let o=null,l=1,u=null,f="local-floor",h=1,d=null,g=null,_=null,m=null,y=null,M=null;const E=new Vw,x=t.getContextAttributes();let S=null,D=null;const P=[],L=[],H=new Ft;let z=null;const U=new Oi;U.layers.enable(1),U.viewport=new yn;const Z=new Oi;Z.layers.enable(2),Z.viewport=new yn;const Se=[U,Z],w=new Ow;w.layers.enable(1),w.layers.enable(2);let C=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=P[J];return fe===void 0&&(fe=new ah,P[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=P[J];return fe===void 0&&(fe=new ah,P[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=P[J];return fe===void 0&&(fe=new ah,P[J]=fe),fe.getHandSpace()};function G(J){const fe=L.indexOf(J.inputSource);if(fe===-1)return;const be=P[fe];be!==void 0&&(be.update(J.inputSource,J.frame,d||u),be.dispatchEvent({type:J.type,data:J.inputSource}))}function ce(){o.removeEventListener("select",G),o.removeEventListener("selectstart",G),o.removeEventListener("selectend",G),o.removeEventListener("squeeze",G),o.removeEventListener("squeezestart",G),o.removeEventListener("squeezeend",G),o.removeEventListener("end",ce),o.removeEventListener("inputsourceschange",Te);for(let J=0;J<P.length;J++){const fe=L[J];fe!==null&&(L[J]=null,P[J].disconnect(fe))}C=null,ie=null,E.reset(),e.setRenderTarget(S),y=null,m=null,_=null,o=null,D=null,Ee.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(H.width,H.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){f=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(J){d=J},this.getBaseLayer=function(){return m!==null?m:y},this.getBinding=function(){return _},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(S=e.getRenderTarget(),o.addEventListener("select",G),o.addEventListener("selectstart",G),o.addEventListener("selectend",G),o.addEventListener("squeeze",G),o.addEventListener("squeezestart",G),o.addEventListener("squeezeend",G),o.addEventListener("end",ce),o.addEventListener("inputsourceschange",Te),x.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(H),o.renderState.layers===void 0){const fe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(o,t,fe),o.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new Gs(y.framebufferWidth,y.framebufferHeight,{format:tr,type:Ir,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let fe=null,be=null,Le=null;x.depth&&(Le=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=x.stencil?Vo:Uo,be=x.stencil?Ho:Vs);const Ye={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:l};_=new XRWebGLBinding(o,t),m=_.createProjectionLayer(Ye),o.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),D=new Gs(m.textureWidth,m.textureHeight,{format:tr,type:Ir,depthTexture:new kg(m.textureWidth,m.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(h),d=null,u=await o.requestReferenceSpace(f),Ee.setContext(o),Ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function Te(J){for(let fe=0;fe<J.removed.length;fe++){const be=J.removed[fe],Le=L.indexOf(be);Le>=0&&(L[Le]=null,P[Le].disconnect(be))}for(let fe=0;fe<J.added.length;fe++){const be=J.added[fe];let Le=L.indexOf(be);if(Le===-1){for(let Be=0;Be<P.length;Be++)if(Be>=L.length){L.push(be),Le=Be;break}else if(L[Be]===null){L[Be]=be,Le=Be;break}if(Le===-1)break}const Ye=P[Le];Ye&&Ye.connect(be)}}const re=new ne,Me=new ne;function B(J,fe,be){re.setFromMatrixPosition(fe.matrixWorld),Me.setFromMatrixPosition(be.matrixWorld);const Le=re.distanceTo(Me),Ye=fe.projectionMatrix.elements,Be=be.projectionMatrix.elements,ut=Ye[14]/(Ye[10]-1),Rt=Ye[14]/(Ye[10]+1),Ct=(Ye[9]+1)/Ye[5],X=(Ye[9]-1)/Ye[5],pn=(Ye[8]-1)/Ye[0],At=(Be[8]+1)/Be[0],xt=ut*pn,ft=ut*At,Dt=Le/(-pn+At),tt=Dt*-pn;if(fe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(tt),J.translateZ(Dt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ye[10]===-1)J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const N=ut+Dt,A=Rt+Dt,Q=xt-tt,ye=ft+(Le-tt),me=Ct*Rt/A*N,xe=X*Rt/A*N;J.projectionMatrix.makePerspective(Q,ye,me,xe,N,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function _e(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let fe=J.near,be=J.far;E.texture!==null&&(E.depthNear>0&&(fe=E.depthNear),E.depthFar>0&&(be=E.depthFar)),w.near=Z.near=U.near=fe,w.far=Z.far=U.far=be,(C!==w.near||ie!==w.far)&&(o.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,ie=w.far);const Le=J.parent,Ye=w.cameras;_e(w,Le);for(let Be=0;Be<Ye.length;Be++)_e(Ye[Be],Le);Ye.length===2?B(w,U,Z):w.projectionMatrix.copy(U.projectionMatrix),j(J,w,Le)};function j(J,fe,be){be===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&y===null))return h},this.setFoveation=function(J){h=J,m!==null&&(m.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(w)};let O=null;function ue(J,fe){if(g=fe.getViewerPose(d||u),M=fe,g!==null){const be=g.views;y!==null&&(e.setRenderTargetFramebuffer(D,y.framebuffer),e.setRenderTarget(D));let Le=!1;be.length!==w.cameras.length&&(w.cameras.length=0,Le=!0);for(let Be=0;Be<be.length;Be++){const ut=be[Be];let Rt=null;if(y!==null)Rt=y.getViewport(ut);else{const X=_.getViewSubImage(m,ut);Rt=X.viewport,Be===0&&(e.setRenderTargetTextures(D,X.colorTexture,m.ignoreDepthValues?void 0:X.depthStencilTexture),e.setRenderTarget(D))}let Ct=Se[Be];Ct===void 0&&(Ct=new Oi,Ct.layers.enable(Be),Ct.viewport=new yn,Se[Be]=Ct),Ct.matrix.fromArray(ut.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(ut.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Be===0&&(w.matrix.copy(Ct.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Le===!0&&w.cameras.push(Ct)}const Ye=o.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")){const Be=_.getDepthInformation(be[0]);Be&&Be.isValid&&Be.texture&&E.init(e,Be,o.renderState)}}for(let be=0;be<P.length;be++){const Le=L[be],Ye=P[be];Le!==null&&Ye!==void 0&&Ye.update(Le,fe,d||u)}O&&O(J,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),M=null}const Ee=new Ng;Ee.setAnimationLoop(ue),this.setAnimationLoop=function(J){O=J},this.dispose=function(){}}}const Is=new hr,Ww=new cn;function Xw(s,e){function t(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function r(x,S){S.color.getRGB(x.fogColor.value,Pg(s)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function o(x,S,D,P,L){S.isMeshBasicMaterial||S.isMeshLambertMaterial?l(x,S):S.isMeshToonMaterial?(l(x,S),_(x,S)):S.isMeshPhongMaterial?(l(x,S),g(x,S)):S.isMeshStandardMaterial?(l(x,S),m(x,S),S.isMeshPhysicalMaterial&&y(x,S,L)):S.isMeshMatcapMaterial?(l(x,S),M(x,S)):S.isMeshDepthMaterial?l(x,S):S.isMeshDistanceMaterial?(l(x,S),E(x,S)):S.isMeshNormalMaterial?l(x,S):S.isLineBasicMaterial?(u(x,S),S.isLineDashedMaterial&&f(x,S)):S.isPointsMaterial?h(x,S,D,P):S.isSpriteMaterial?d(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,t(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===_i&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,t(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===_i&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,t(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,t(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);const D=e.get(S),P=D.envMap,L=D.envMapRotation;P&&(x.envMap.value=P,Is.copy(L),Is.x*=-1,Is.y*=-1,Is.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),x.envMapRotation.value.setFromMatrix4(Ww.makeRotationFromEuler(Is)),x.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,x.aoMapTransform))}function u(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform))}function f(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function h(x,S,D,P){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*D,x.scale.value=P*.5,S.map&&(x.map.value=S.map,t(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function d(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function g(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function _(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function m(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function y(x,S,D){x.ior.value=S.ior,S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===_i&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=D.texture,x.transmissionSamplerSize.value.set(D.width,D.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,S){S.matcap&&(x.matcap.value=S.matcap)}function E(x,S){const D=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(D.matrixWorld),x.nearDistance.value=D.shadow.camera.near,x.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function jw(s,e,t,r){let o={},l={},u=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(D,P){const L=P.program;r.uniformBlockBinding(D,L)}function d(D,P){let L=o[D.id];L===void 0&&(M(D),L=g(D),o[D.id]=L,D.addEventListener("dispose",x));const H=P.program;r.updateUBOMapping(D,H);const z=e.render.frame;l[D.id]!==z&&(m(D),l[D.id]=z)}function g(D){const P=_();D.__bindingPointIndex=P;const L=s.createBuffer(),H=D.__size,z=D.usage;return s.bindBuffer(s.UNIFORM_BUFFER,L),s.bufferData(s.UNIFORM_BUFFER,H,z),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,P,L),L}function _(){for(let D=0;D<f;D++)if(u.indexOf(D)===-1)return u.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(D){const P=o[D.id],L=D.uniforms,H=D.__cache;s.bindBuffer(s.UNIFORM_BUFFER,P);for(let z=0,U=L.length;z<U;z++){const Z=Array.isArray(L[z])?L[z]:[L[z]];for(let Se=0,w=Z.length;Se<w;Se++){const C=Z[Se];if(y(C,z,Se,H)===!0){const ie=C.__offset,G=Array.isArray(C.value)?C.value:[C.value];let ce=0;for(let Te=0;Te<G.length;Te++){const re=G[Te],Me=E(re);typeof re=="number"||typeof re=="boolean"?(C.__data[0]=re,s.bufferSubData(s.UNIFORM_BUFFER,ie+ce,C.__data)):re.isMatrix3?(C.__data[0]=re.elements[0],C.__data[1]=re.elements[1],C.__data[2]=re.elements[2],C.__data[3]=0,C.__data[4]=re.elements[3],C.__data[5]=re.elements[4],C.__data[6]=re.elements[5],C.__data[7]=0,C.__data[8]=re.elements[6],C.__data[9]=re.elements[7],C.__data[10]=re.elements[8],C.__data[11]=0):(re.toArray(C.__data,ce),ce+=Me.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ie,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(D,P,L,H){const z=D.value,U=P+"_"+L;if(H[U]===void 0)return typeof z=="number"||typeof z=="boolean"?H[U]=z:H[U]=z.clone(),!0;{const Z=H[U];if(typeof z=="number"||typeof z=="boolean"){if(Z!==z)return H[U]=z,!0}else if(Z.equals(z)===!1)return Z.copy(z),!0}return!1}function M(D){const P=D.uniforms;let L=0;const H=16;for(let U=0,Z=P.length;U<Z;U++){const Se=Array.isArray(P[U])?P[U]:[P[U]];for(let w=0,C=Se.length;w<C;w++){const ie=Se[w],G=Array.isArray(ie.value)?ie.value:[ie.value];for(let ce=0,Te=G.length;ce<Te;ce++){const re=G[ce],Me=E(re),B=L%H,_e=B%Me.boundary,j=B+_e;L+=_e,j!==0&&H-j<Me.storage&&(L+=H-j),ie.__data=new Float32Array(Me.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=L,L+=Me.storage}}}const z=L%H;return z>0&&(L+=H-z),D.__size=L,D.__cache={},this}function E(D){const P={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(P.boundary=4,P.storage=4):D.isVector2?(P.boundary=8,P.storage=8):D.isVector3||D.isColor?(P.boundary=16,P.storage=12):D.isVector4?(P.boundary=16,P.storage=16):D.isMatrix3?(P.boundary=48,P.storage=48):D.isMatrix4?(P.boundary=64,P.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),P}function x(D){const P=D.target;P.removeEventListener("dispose",x);const L=u.indexOf(P.__bindingPointIndex);u.splice(L,1),s.deleteBuffer(o[P.id]),delete o[P.id],delete l[P.id]}function S(){for(const D in o)s.deleteBuffer(o[D]);u=[],o={},l={}}return{bind:h,update:d,dispose:S}}class qw{constructor(e={}){const{canvas:t=Ix(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:d=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1}=e;this.isWebGLRenderer=!0;let m;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=r.getContextAttributes().alpha}else m=u;const y=new Uint32Array(4),M=new Int32Array(4);let E=null,x=null;const S=[],D=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kn,this.toneMapping=ls,this.toneMappingExposure=1;const P=this;let L=!1,H=0,z=0,U=null,Z=-1,Se=null;const w=new yn,C=new yn;let ie=null;const G=new Lt(0);let ce=0,Te=t.width,re=t.height,Me=1,B=null,_e=null;const j=new yn(0,0,Te,re),O=new yn(0,0,Te,re);let ue=!1;const Ee=new dd;let J=!1,fe=!1;const be=new cn,Le=new cn,Ye=new ne,Be=new yn,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Ct(){return U===null?Me:1}let X=r;function pn(R,$){return t.getContext(R,$)}try{const R={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:d,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${rd}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),X===null){const $="webgl2";if(X=pn($,R),X===null)throw pn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let At,xt,ft,Dt,tt,N,A,Q,ye,me,xe,Je,Oe,Ve,Et,Re,Ge,dt,at,$e,ht,ct,Ot,q;function We(){At=new Q1(X),At.init(),ct=new Fw(X,At),xt=new j1(X,At,e,ct),ft=new Iw(X),xt.reverseDepthBuffer&&ft.buffers.depth.setReversed(!0),Dt=new tE(X),tt=new yw,N=new Uw(X,At,ft,tt,xt,ct,Dt),A=new Y1(P),Q=new Z1(P),ye=new lS(X),Ot=new W1(X,ye),me=new J1(X,ye,Dt,Ot),xe=new iE(X,me,ye,Dt),at=new nE(X,xt,N),Re=new q1(tt),Je=new _w(P,A,Q,At,xt,Ot,Re),Oe=new Xw(P,tt),Ve=new Sw,Et=new bw(At),dt=new G1(P,A,Q,ft,xe,m,h),Ge=new Dw(P,xe,xt),q=new jw(X,Dt,xt,ft),$e=new X1(X,At,Dt),ht=new eE(X,At,Dt),Dt.programs=Je.programs,P.capabilities=xt,P.extensions=At,P.properties=tt,P.renderLists=Ve,P.shadowMap=Ge,P.state=ft,P.info=Dt}We();const ge=new Gw(P,X);this.xr=ge,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=At.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=At.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(R){R!==void 0&&(Me=R,this.setSize(Te,re,!1))},this.getSize=function(R){return R.set(Te,re)},this.setSize=function(R,$,se=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Te=R,re=$,t.width=Math.floor(R*Me),t.height=Math.floor($*Me),se===!0&&(t.style.width=R+"px",t.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(Te*Me,re*Me).floor()},this.setDrawingBufferSize=function(R,$,se){Te=R,re=$,Me=se,t.width=Math.floor(R*se),t.height=Math.floor($*se),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(j)},this.setViewport=function(R,$,se,ae){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,$,se,ae),ft.viewport(w.copy(j).multiplyScalar(Me).round())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,$,se,ae){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,$,se,ae),ft.scissor(C.copy(O).multiplyScalar(Me).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(R){ft.setScissorTest(ue=R)},this.setOpaqueSort=function(R){B=R},this.setTransparentSort=function(R){_e=R},this.getClearColor=function(R){return R.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(R=!0,$=!0,se=!0){let ae=0;if(R){let K=!1;if(U!==null){const Ue=U.texture.format;K=Ue===ud||Ue===cd||Ue===ld}if(K){const Ue=U.texture.type,je=Ue===Ir||Ue===Vs||Ue===Ha||Ue===Ho||Ue===od||Ue===ad,b=dt.getClearColor(),I=dt.getClearAlpha(),V=b.r,F=b.g,ee=b.b;je?(y[0]=V,y[1]=F,y[2]=ee,y[3]=I,X.clearBufferuiv(X.COLOR,0,y)):(M[0]=V,M[1]=F,M[2]=ee,M[3]=I,X.clearBufferiv(X.COLOR,0,M))}else ae|=X.COLOR_BUFFER_BIT}$&&(ae|=X.DEPTH_BUFFER_BIT,X.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),se&&(ae|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),Ve.dispose(),Et.dispose(),tt.dispose(),A.dispose(),Q.dispose(),xe.dispose(),Ot.dispose(),q.dispose(),Je.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Gn),ge.removeEventListener("sessionend",wn),Rn.stop()};function we(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const R=Dt.autoReset,$=Ge.enabled,se=Ge.autoUpdate,ae=Ge.needsUpdate,K=Ge.type;We(),Dt.autoReset=R,Ge.enabled=$,Ge.autoUpdate=se,Ge.needsUpdate=ae,Ge.type=K}function Xe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function wt(R){const $=R.target;$.removeEventListener("dispose",wt),Xt($)}function Xt(R){un(R),tt.remove(R)}function un(R){const $=tt.get(R).programs;$!==void 0&&($.forEach(function(se){Je.releaseProgram(se)}),R.isShaderMaterial&&Je.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,se,ae,K,Ue){$===null&&($=ut);const je=K.isMesh&&K.matrixWorld.determinant()<0,b=Cn(R,$,se,ae,K);ft.setMaterial(ae,je);let I=se.index,V=1;if(ae.wireframe===!0){if(I=me.getWireframeAttribute(se),I===void 0)return;V=2}const F=se.drawRange,ee=se.attributes.position;let ve=F.start*V,De=(F.start+F.count)*V;Ue!==null&&(ve=Math.max(ve,Ue.start*V),De=Math.min(De,(Ue.start+Ue.count)*V)),I!==null?(ve=Math.max(ve,0),De=Math.min(De,I.count)):ee!=null&&(ve=Math.max(ve,0),De=Math.min(De,ee.count));const Ae=De-ve;if(Ae<0||Ae===1/0)return;Ot.setup(K,ae,b,se,I);let ze,Qe=$e;if(I!==null&&(ze=ye.get(I),Qe=ht,Qe.setIndex(ze)),K.isMesh)ae.wireframe===!0?(ft.setLineWidth(ae.wireframeLinewidth*Ct()),Qe.setMode(X.LINES)):Qe.setMode(X.TRIANGLES);else if(K.isLine){let Ne=ae.linewidth;Ne===void 0&&(Ne=1),ft.setLineWidth(Ne*Ct()),K.isLineSegments?Qe.setMode(X.LINES):K.isLineLoop?Qe.setMode(X.LINE_LOOP):Qe.setMode(X.LINE_STRIP)}else K.isPoints?Qe.setMode(X.POINTS):K.isSprite&&Qe.setMode(X.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Qe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Qe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Ne=K._multiDrawStarts,Nt=K._multiDrawCounts,vt=K._multiDrawCount,Kt=I?ye.get(I).bytesPerElement:1,Jt=tt.get(ae).currentProgram.getUniforms();for(let Gt=0;Gt<vt;Gt++)Jt.setValue(X,"_gl_DrawID",Gt),Qe.render(Ne[Gt]/Kt,Nt[Gt])}else if(K.isInstancedMesh)Qe.renderInstances(ve,Ae,K.count);else if(se.isInstancedBufferGeometry){const Ne=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Nt=Math.min(se.instanceCount,Ne);Qe.renderInstances(ve,Ae,Nt)}else Qe.render(ve,Ae)};function Tt(R,$,se){R.transparent===!0&&R.side===zi&&R.forceSinglePass===!1?(R.side=_i,R.needsUpdate=!0,Ri(R,$,se),R.side=fs,R.needsUpdate=!0,Ri(R,$,se),R.side=zi):Ri(R,$,se)}this.compile=function(R,$,se=null){se===null&&(se=R),x=Et.get(se),x.init($),D.push(x),se.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),R!==se&&R.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const ae=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ue=K.material;if(Ue)if(Array.isArray(Ue))for(let je=0;je<Ue.length;je++){const b=Ue[je];Tt(b,se,K),ae.add(b)}else Tt(Ue,se,K),ae.add(Ue)}),D.pop(),x=null,ae},this.compileAsync=function(R,$,se=null){const ae=this.compile(R,$,se);return new Promise(K=>{function Ue(){if(ae.forEach(function(je){tt.get(je).currentProgram.isReady()&&ae.delete(je)}),ae.size===0){K(R);return}setTimeout(Ue,10)}At.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let $t=null;function bt(R){$t&&$t(R)}function Gn(){Rn.stop()}function wn(){Rn.start()}const Rn=new Ng;Rn.setAnimationLoop(bt),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(R){$t=R,ge.setAnimationLoop(R),R===null?Rn.stop():Rn.start()},ge.addEventListener("sessionstart",Gn),ge.addEventListener("sessionend",wn),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera($),$=ge.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,$,U),x=Et.get(R,D.length),x.init($),D.push(x),Le.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Ee.setFromProjectionMatrix(Le),fe=this.localClippingEnabled,J=Re.init(this.clippingPlanes,fe),E=Ve.get(R,S.length),E.init(),S.push(E),ge.enabled===!0&&ge.isPresenting===!0){const Ue=P.xr.getDepthSensingMesh();Ue!==null&&yi(Ue,$,-1/0,P.sortObjects)}yi(R,$,0,P.sortObjects),E.finish(),P.sortObjects===!0&&E.sort(B,_e),Rt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Rt&&dt.addToRenderList(E,R),this.info.render.frame++,J===!0&&Re.beginShadows();const se=x.state.shadowsArray;Ge.render(se,R,$),J===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=E.opaque,K=E.transmissive;if(x.setupLights(),$.isArrayCamera){const Ue=$.cameras;if(K.length>0)for(let je=0,b=Ue.length;je<b;je++){const I=Ue[je];ci(ae,K,R,I)}Rt&&dt.render(R);for(let je=0,b=Ue.length;je<b;je++){const I=Ue[je];li(E,R,I,I.viewport)}}else K.length>0&&ci(ae,K,R,$),Rt&&dt.render(R),li(E,R,$);U!==null&&(N.updateMultisampleRenderTarget(U),N.updateRenderTargetMipmap(U)),R.isScene===!0&&R.onAfterRender(P,R,$),Ot.resetDefaultState(),Z=-1,Se=null,D.pop(),D.length>0?(x=D[D.length-1],J===!0&&Re.setGlobalState(P.clippingPlanes,x.state.camera)):x=null,S.pop(),S.length>0?E=S[S.length-1]:E=null};function yi(R,$,se,ae){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)x.pushLight(R),R.castShadow&&x.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ee.intersectsSprite(R)){ae&&Be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Le);const je=xe.update(R),b=R.material;b.visible&&E.push(R,je,b,se,Be.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ee.intersectsObject(R))){const je=xe.update(R),b=R.material;if(ae&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Be.copy(R.boundingSphere.center)):(je.boundingSphere===null&&je.computeBoundingSphere(),Be.copy(je.boundingSphere.center)),Be.applyMatrix4(R.matrixWorld).applyMatrix4(Le)),Array.isArray(b)){const I=je.groups;for(let V=0,F=I.length;V<F;V++){const ee=I[V],ve=b[ee.materialIndex];ve&&ve.visible&&E.push(R,je,ve,se,Be.z,ee)}}else b.visible&&E.push(R,je,b,se,Be.z,null)}}const Ue=R.children;for(let je=0,b=Ue.length;je<b;je++)yi(Ue[je],$,se,ae)}function li(R,$,se,ae){const K=R.opaque,Ue=R.transmissive,je=R.transparent;x.setupLightsView(se),J===!0&&Re.setGlobalState(P.clippingPlanes,se),ae&&ft.viewport(w.copy(ae)),K.length>0&&Qn(K,$,se),Ue.length>0&&Qn(Ue,$,se),je.length>0&&Qn(je,$,se),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ci(R,$,se,ae){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ae.id]===void 0&&(x.state.transmissionRenderTarget[ae.id]=new Gs(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Va:Ir,minFilter:Bs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const Ue=x.state.transmissionRenderTarget[ae.id],je=ae.viewport||w;Ue.setSize(je.z,je.w);const b=P.getRenderTarget();P.setRenderTarget(Ue),P.getClearColor(G),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),Rt&&dt.render(se);const I=P.toneMapping;P.toneMapping=ls;const V=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),x.setupLightsView(ae),J===!0&&Re.setGlobalState(P.clippingPlanes,ae),Qn(R,se,ae),N.updateMultisampleRenderTarget(Ue),N.updateRenderTargetMipmap(Ue),At.has("WEBGL_multisampled_render_to_texture")===!1){let F=!1;for(let ee=0,ve=$.length;ee<ve;ee++){const De=$[ee],Ae=De.object,ze=De.geometry,Qe=De.material,Ne=De.group;if(Qe.side===zi&&Ae.layers.test(ae.layers)){const Nt=Qe.side;Qe.side=_i,Qe.needsUpdate=!0,vn(Ae,se,ae,ze,Qe,Ne),Qe.side=Nt,Qe.needsUpdate=!0,F=!0}}F===!0&&(N.updateMultisampleRenderTarget(Ue),N.updateRenderTargetMipmap(Ue))}P.setRenderTarget(b),P.setClearColor(G,ce),V!==void 0&&(ae.viewport=V),P.toneMapping=I}function Qn(R,$,se){const ae=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Ue=R.length;K<Ue;K++){const je=R[K],b=je.object,I=je.geometry,V=ae===null?je.material:ae,F=je.group;b.layers.test(se.layers)&&vn(b,$,se,I,V,F)}}function vn(R,$,se,ae,K,Ue){R.onBeforeRender(P,$,se,ae,K,Ue),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(P,$,se,ae,R,Ue),K.transparent===!0&&K.side===zi&&K.forceSinglePass===!1?(K.side=_i,K.needsUpdate=!0,P.renderBufferDirect(se,$,ae,K,R,Ue),K.side=fs,K.needsUpdate=!0,P.renderBufferDirect(se,$,ae,K,R,Ue),K.side=zi):P.renderBufferDirect(se,$,ae,K,R,Ue),R.onAfterRender(P,$,se,ae,K,Ue)}function Ri(R,$,se){$.isScene!==!0&&($=ut);const ae=tt.get(R),K=x.state.lights,Ue=x.state.shadowsArray,je=K.state.version,b=Je.getParameters(R,K.state,Ue,$,se),I=Je.getProgramCacheKey(b);let V=ae.programs;ae.environment=R.isMeshStandardMaterial?$.environment:null,ae.fog=$.fog,ae.envMap=(R.isMeshStandardMaterial?Q:A).get(R.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,V===void 0&&(R.addEventListener("dispose",wt),V=new Map,ae.programs=V);let F=V.get(I);if(F!==void 0){if(ae.currentProgram===F&&ae.lightsStateVersion===je)return nr(R,b),F}else b.uniforms=Je.getUniforms(R),R.onBeforeCompile(b,P),F=Je.acquireProgram(b,I),V.set(I,F),ae.uniforms=b.uniforms;const ee=ae.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ee.clippingPlanes=Re.uniform),nr(R,b),ae.needsLights=dr(R),ae.lightsStateVersion=je,ae.needsLights&&(ee.ambientLightColor.value=K.state.ambient,ee.lightProbe.value=K.state.probe,ee.directionalLights.value=K.state.directional,ee.directionalLightShadows.value=K.state.directionalShadow,ee.spotLights.value=K.state.spot,ee.spotLightShadows.value=K.state.spotShadow,ee.rectAreaLights.value=K.state.rectArea,ee.ltc_1.value=K.state.rectAreaLTC1,ee.ltc_2.value=K.state.rectAreaLTC2,ee.pointLights.value=K.state.point,ee.pointLightShadows.value=K.state.pointShadow,ee.hemisphereLights.value=K.state.hemi,ee.directionalShadowMap.value=K.state.directionalShadowMap,ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ee.spotShadowMap.value=K.state.spotShadowMap,ee.spotLightMatrix.value=K.state.spotLightMatrix,ee.spotLightMap.value=K.state.spotLightMap,ee.pointShadowMap.value=K.state.pointShadowMap,ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ae.currentProgram=F,ae.uniformsList=null,F}function Jn(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=Lc.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function nr(R,$){const se=tt.get(R);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function Cn(R,$,se,ae,K){$.isScene!==!0&&($=ut),N.resetTextureUnits();const Ue=$.fog,je=ae.isMeshStandardMaterial?$.environment:null,b=U===null?P.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ds,I=(ae.isMeshStandardMaterial?Q:A).get(ae.envMap||je),V=ae.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,F=!!se.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ee=!!se.morphAttributes.position,ve=!!se.morphAttributes.normal,De=!!se.morphAttributes.color;let Ae=ls;ae.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ae=P.toneMapping);const ze=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Qe=ze!==void 0?ze.length:0,Ne=tt.get(ae),Nt=x.state.lights;if(J===!0&&(fe===!0||R!==Se)){const Mn=R===Se&&ae.id===Z;Re.setState(ae,R,Mn)}let vt=!1;ae.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Nt.state.version||Ne.outputColorSpace!==b||K.isBatchedMesh&&Ne.batching===!1||!K.isBatchedMesh&&Ne.batching===!0||K.isBatchedMesh&&Ne.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ne.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ne.instancing===!1||!K.isInstancedMesh&&Ne.instancing===!0||K.isSkinnedMesh&&Ne.skinning===!1||!K.isSkinnedMesh&&Ne.skinning===!0||K.isInstancedMesh&&Ne.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ne.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ne.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ne.instancingMorph===!1&&K.morphTexture!==null||Ne.envMap!==I||ae.fog===!0&&Ne.fog!==Ue||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Re.numPlanes||Ne.numIntersection!==Re.numIntersection)||Ne.vertexAlphas!==V||Ne.vertexTangents!==F||Ne.morphTargets!==ee||Ne.morphNormals!==ve||Ne.morphColors!==De||Ne.toneMapping!==Ae||Ne.morphTargetsCount!==Qe)&&(vt=!0):(vt=!0,Ne.__version=ae.version);let Kt=Ne.currentProgram;vt===!0&&(Kt=Ri(ae,$,K));let Jt=!1,Gt=!1,fn=!1;const zt=Kt.getUniforms(),Sn=Ne.uniforms;if(ft.useProgram(Kt.program)&&(Jt=!0,Gt=!0,fn=!0),ae.id!==Z&&(Z=ae.id,Gt=!0),Jt||Se!==R){xt.reverseDepthBuffer?(be.copy(R.projectionMatrix),Ux(be),Fx(be),zt.setValue(X,"projectionMatrix",be)):zt.setValue(X,"projectionMatrix",R.projectionMatrix),zt.setValue(X,"viewMatrix",R.matrixWorldInverse);const Mn=zt.map.cameraPosition;Mn!==void 0&&Mn.setValue(X,Ye.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&zt.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&zt.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),Se!==R&&(Se=R,Gt=!0,fn=!0)}if(K.isSkinnedMesh){zt.setOptional(X,K,"bindMatrix"),zt.setOptional(X,K,"bindMatrixInverse");const Mn=K.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),zt.setValue(X,"boneTexture",Mn.boneTexture,N))}K.isBatchedMesh&&(zt.setOptional(X,K,"batchingTexture"),zt.setValue(X,"batchingTexture",K._matricesTexture,N),zt.setOptional(X,K,"batchingIdTexture"),zt.setValue(X,"batchingIdTexture",K._indirectTexture,N),zt.setOptional(X,K,"batchingColorTexture"),K._colorsTexture!==null&&zt.setValue(X,"batchingColorTexture",K._colorsTexture,N));const ir=se.morphAttributes;if((ir.position!==void 0||ir.normal!==void 0||ir.color!==void 0)&&at.update(K,se,Kt),(Gt||Ne.receiveShadow!==K.receiveShadow)&&(Ne.receiveShadow=K.receiveShadow,zt.setValue(X,"receiveShadow",K.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Sn.envMap.value=I,Sn.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&$.environment!==null&&(Sn.envMapIntensity.value=$.environmentIntensity),Gt&&(zt.setValue(X,"toneMappingExposure",P.toneMappingExposure),Ne.needsLights&&Ci(Sn,fn),Ue&&ae.fog===!0&&Oe.refreshFogUniforms(Sn,Ue),Oe.refreshMaterialUniforms(Sn,ae,Me,re,x.state.transmissionRenderTarget[R.id]),Lc.upload(X,Jn(Ne),Sn,N)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Lc.upload(X,Jn(Ne),Sn,N),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&zt.setValue(X,"center",K.center),zt.setValue(X,"modelViewMatrix",K.modelViewMatrix),zt.setValue(X,"normalMatrix",K.normalMatrix),zt.setValue(X,"modelMatrix",K.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const Mn=ae.uniformsGroups;for(let Ht=0,en=Mn.length;Ht<en;Ht++){const Qt=Mn[Ht];q.update(Qt,Kt),q.bind(Qt,Kt)}}return Kt}function Ci(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function dr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,$,se){tt.get(R.texture).__webglTexture=$,tt.get(R.depthTexture).__webglTexture=se;const ae=tt.get(R);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=se===void 0,ae.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,$){const se=tt.get(R);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,se=0){U=R,H=$,z=se;let ae=!0,K=null,Ue=!1,je=!1;if(R){const I=tt.get(R);if(I.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(X.FRAMEBUFFER,null),ae=!1;else if(I.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(I.__hasExternalTextures)N.rebindTextures(R,tt.get(R.texture).__webglTexture,tt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ee=R.depthTexture;if(I.__boundDepthTexture!==ee){if(ee!==null&&tt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const V=R.texture;(V.isData3DTexture||V.isDataArrayTexture||V.isCompressedArrayTexture)&&(je=!0);const F=tt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(F[$])?K=F[$][se]:K=F[$],Ue=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?K=tt.get(R).__webglMultisampledFramebuffer:Array.isArray(F)?K=F[se]:K=F,w.copy(R.viewport),C.copy(R.scissor),ie=R.scissorTest}else w.copy(j).multiplyScalar(Me).floor(),C.copy(O).multiplyScalar(Me).floor(),ie=ue;if(ft.bindFramebuffer(X.FRAMEBUFFER,K)&&ae&&ft.drawBuffers(R,K),ft.viewport(w),ft.scissor(C),ft.setScissorTest(ie),Ue){const I=tt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,I.__webglTexture,se)}else if(je){const I=tt.get(R.texture),V=$||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,I.__webglTexture,se||0,V)}Z=-1},this.readRenderTargetPixels=function(R,$,se,ae,K,Ue,je){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let b=tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&je!==void 0&&(b=b[je]),b){ft.bindFramebuffer(X.FRAMEBUFFER,b);try{const I=R.texture,V=I.format,F=I.type;if(!xt.textureFormatReadable(V)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(F)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ae&&se>=0&&se<=R.height-K&&X.readPixels($,se,ae,K,ct.convert(V),ct.convert(F),Ue)}finally{const I=U!==null?tt.get(U).__webglFramebuffer:null;ft.bindFramebuffer(X.FRAMEBUFFER,I)}}},this.readRenderTargetPixelsAsync=async function(R,$,se,ae,K,Ue,je){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let b=tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&je!==void 0&&(b=b[je]),b){const I=R.texture,V=I.format,F=I.type;if(!xt.textureFormatReadable(V))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(F))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=R.width-ae&&se>=0&&se<=R.height-K){ft.bindFramebuffer(X.FRAMEBUFFER,b);const ee=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ee),X.bufferData(X.PIXEL_PACK_BUFFER,Ue.byteLength,X.STREAM_READ),X.readPixels($,se,ae,K,ct.convert(V),ct.convert(F),0);const ve=U!==null?tt.get(U).__webglFramebuffer:null;ft.bindFramebuffer(X.FRAMEBUFFER,ve);const De=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await kx(X,De,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ee),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ue),X.deleteBuffer(ee),X.deleteSync(De),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,$=null,se=0){R.isTexture!==!0&&(Pc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1]);const ae=Math.pow(2,-se),K=Math.floor(R.image.width*ae),Ue=Math.floor(R.image.height*ae),je=$!==null?$.x:0,b=$!==null?$.y:0;N.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,se,0,0,je,b,K,Ue),ft.unbindTexture()},this.copyTextureToTexture=function(R,$,se=null,ae=null,K=0){R.isTexture!==!0&&(Pc("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,R=arguments[1],$=arguments[2],K=arguments[3]||0,se=null);let Ue,je,b,I,V,F;se!==null?(Ue=se.max.x-se.min.x,je=se.max.y-se.min.y,b=se.min.x,I=se.min.y):(Ue=R.image.width,je=R.image.height,b=0,I=0),ae!==null?(V=ae.x,F=ae.y):(V=0,F=0);const ee=ct.convert($.format),ve=ct.convert($.type);N.setTexture2D($,0),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);const De=X.getParameter(X.UNPACK_ROW_LENGTH),Ae=X.getParameter(X.UNPACK_IMAGE_HEIGHT),ze=X.getParameter(X.UNPACK_SKIP_PIXELS),Qe=X.getParameter(X.UNPACK_SKIP_ROWS),Ne=X.getParameter(X.UNPACK_SKIP_IMAGES),Nt=R.isCompressedTexture?R.mipmaps[K]:R.image;X.pixelStorei(X.UNPACK_ROW_LENGTH,Nt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Nt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,b),X.pixelStorei(X.UNPACK_SKIP_ROWS,I),R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,K,V,F,Ue,je,ee,ve,Nt.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,K,V,F,Nt.width,Nt.height,ee,Nt.data):X.texSubImage2D(X.TEXTURE_2D,K,V,F,Ue,je,ee,ve,Nt),X.pixelStorei(X.UNPACK_ROW_LENGTH,De),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ae),X.pixelStorei(X.UNPACK_SKIP_PIXELS,ze),X.pixelStorei(X.UNPACK_SKIP_ROWS,Qe),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ne),K===0&&$.generateMipmaps&&X.generateMipmap(X.TEXTURE_2D),ft.unbindTexture()},this.copyTextureToTexture3D=function(R,$,se=null,ae=null,K=0){R.isTexture!==!0&&(Pc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ae=arguments[1]||null,R=arguments[2],$=arguments[3],K=arguments[4]||0);let Ue,je,b,I,V,F,ee,ve,De;const Ae=R.isCompressedTexture?R.mipmaps[K]:R.image;se!==null?(Ue=se.max.x-se.min.x,je=se.max.y-se.min.y,b=se.max.z-se.min.z,I=se.min.x,V=se.min.y,F=se.min.z):(Ue=Ae.width,je=Ae.height,b=Ae.depth,I=0,V=0,F=0),ae!==null?(ee=ae.x,ve=ae.y,De=ae.z):(ee=0,ve=0,De=0);const ze=ct.convert($.format),Qe=ct.convert($.type);let Ne;if($.isData3DTexture)N.setTexture3D($,0),Ne=X.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)N.setTexture2DArray($,0),Ne=X.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);const Nt=X.getParameter(X.UNPACK_ROW_LENGTH),vt=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Kt=X.getParameter(X.UNPACK_SKIP_PIXELS),Jt=X.getParameter(X.UNPACK_SKIP_ROWS),Gt=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ae.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ae.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,I),X.pixelStorei(X.UNPACK_SKIP_ROWS,V),X.pixelStorei(X.UNPACK_SKIP_IMAGES,F),R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ne,K,ee,ve,De,Ue,je,b,ze,Qe,Ae.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(Ne,K,ee,ve,De,Ue,je,b,ze,Ae.data):X.texSubImage3D(Ne,K,ee,ve,De,Ue,je,b,ze,Qe,Ae),X.pixelStorei(X.UNPACK_ROW_LENGTH,Nt),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,vt),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Kt),X.pixelStorei(X.UNPACK_SKIP_ROWS,Jt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Gt),K===0&&$.generateMipmaps&&X.generateMipmap(Ne),ft.unbindTexture()},this.initRenderTarget=function(R){tt.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){H=0,z=0,U=null,ft.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===fd?"display-p3":"srgb",t.unpackColorSpace=Zt.workingColorSpace===jc?"display-p3":"srgb"}}class Yw extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $w{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ii=new ne;class Oc{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=fr(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=tn(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fr(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),r=tn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),r=tn(r,this.array),o=tn(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),r=tn(r,this.array),o=tn(o,this.array),l=tn(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new bi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Oc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cr extends ps{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Co;const Na=new ne,Po=new ne,Lo=new ne,Do=new Ft,Ia=new Ft,Bg=new cn,vc=new ne,ka=new ne,_c=new ne,X0=new Ft,lh=new Ft,j0=new Ft;class Ji extends bn{constructor(e=new cr){if(super(),this.isSprite=!0,this.type="Sprite",Co===void 0){Co=new Zn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new $w(t,5);Co.setIndex([0,1,2,0,2,3]),Co.setAttribute("position",new Oc(r,3,0,!1)),Co.setAttribute("uv",new Oc(r,2,3,!1))}this.geometry=Co,this.material=e,this.center=new Ft(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Po.setFromMatrixScale(this.matrixWorld),Bg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Po.multiplyScalar(-Lo.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const u=this.center;yc(vc.set(-.5,-.5,0),Lo,u,Po,o,l),yc(ka.set(.5,-.5,0),Lo,u,Po,o,l),yc(_c.set(.5,.5,0),Lo,u,Po,o,l),X0.set(0,0),lh.set(1,0),j0.set(1,1);let f=e.ray.intersectTriangle(vc,ka,_c,!1,Na);if(f===null&&(yc(ka.set(-.5,.5,0),Lo,u,Po,o,l),lh.set(0,1),f=e.ray.intersectTriangle(vc,_c,ka,!1,Na),f===null))return;const h=e.ray.origin.distanceTo(Na);h<e.near||h>e.far||t.push({distance:h,point:Na.clone(),uv:Bi.getInterpolation(Na,vc,ka,_c,X0,lh,j0,new Ft),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function yc(s,e,t,r,o,l){Do.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(Ia.x=l*Do.x-o*Do.y,Ia.y=o*Do.x+l*Do.y):Ia.copy(Do),s.copy(e),s.x+=Ia.x,s.y+=Ia.y,s.applyMatrix4(Bg)}class Hg extends ps{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zc=new ne,Bc=new ne,q0=new cn,Ua=new hd,xc=new Xa,ch=new ne,Y0=new ne;class Kw extends bn{constructor(e=new Zn,t=new Hg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)zc.fromBufferAttribute(t,o-1),Bc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=zc.distanceTo(Bc);e.setAttribute("lineDistance",new xn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),xc.copy(r.boundingSphere),xc.applyMatrix4(o),xc.radius+=l,e.ray.intersectsSphere(xc)===!1)return;q0.copy(o).invert(),Ua.copy(e.ray).applyMatrix4(q0);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,d=this.isLineSegments?2:1,g=r.index,m=r.attributes.position;if(g!==null){const y=Math.max(0,u.start),M=Math.min(g.count,u.start+u.count);for(let E=y,x=M-1;E<x;E+=d){const S=g.getX(E),D=g.getX(E+1),P=Sc(this,e,Ua,h,S,D);P&&t.push(P)}if(this.isLineLoop){const E=g.getX(M-1),x=g.getX(y),S=Sc(this,e,Ua,h,E,x);S&&t.push(S)}}else{const y=Math.max(0,u.start),M=Math.min(m.count,u.start+u.count);for(let E=y,x=M-1;E<x;E+=d){const S=Sc(this,e,Ua,h,E,E+1);S&&t.push(S)}if(this.isLineLoop){const E=Sc(this,e,Ua,h,M-1,y);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Sc(s,e,t,r,o,l){const u=s.geometry.attributes.position;if(zc.fromBufferAttribute(u,o),Bc.fromBufferAttribute(u,l),t.distanceSqToSegment(zc,Bc,ch,Y0)>r)return;ch.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(ch);if(!(h<e.near||h>e.far))return{distance:h,point:Y0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const $0=new ne,K0=new ne;class Zw extends Kw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)$0.fromBufferAttribute(t,o),K0.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+$0.distanceTo(K0);e.setAttribute("lineDistance",new xn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vg extends ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Z0=new cn,ed=new hd,Mc=new Xa,Ec=new ne;class Qw extends bn{constructor(e=new Zn,t=new Vg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Mc.copy(r.boundingSphere),Mc.applyMatrix4(o),Mc.radius+=l,e.ray.intersectsSphere(Mc)===!1)return;Z0.copy(o).invert(),ed.copy(e.ray).applyMatrix4(Z0);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,d=r.index,_=r.attributes.position;if(d!==null){const m=Math.max(0,u.start),y=Math.min(d.count,u.start+u.count);for(let M=m,E=y;M<E;M++){const x=d.getX(M);Ec.fromBufferAttribute(_,x),Q0(Ec,x,h,o,e,t,this)}}else{const m=Math.max(0,u.start),y=Math.min(_.count,u.start+u.count);for(let M=m,E=y;M<E;M++)Ec.fromBufferAttribute(_,M),Q0(Ec,M,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Q0(s,e,t,r,o,l,u){const f=ed.distanceSqToPoint(s);if(f<t){const h=new ne;ed.closestPointToPoint(s,h),h.applyMatrix4(r);const d=o.ray.origin.distanceTo(h);if(d<o.near||d>o.far)return;l.push({distance:d,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Fa extends ai{constructor(e,t,r,o,l,u,f,h,d){super(e,t,r,o,l,u,f,h,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class md extends Zn{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],u=[],f=[],h=[],d=new ne,g=new Ft;u.push(0,0,0),f.push(0,0,1),h.push(.5,.5);for(let _=0,m=3;_<=t;_++,m+=3){const y=r+_/t*o;d.x=e*Math.cos(y),d.y=e*Math.sin(y),u.push(d.x,d.y,d.z),f.push(0,0,1),g.x=(u[m]/e+1)/2,g.y=(u[m+1]/e+1)/2,h.push(g.x,g.y)}for(let _=1;_<=t;_++)l.push(_,_+1,0);this.setIndex(l),this.setAttribute("position",new xn(u,3)),this.setAttribute("normal",new xn(f,3)),this.setAttribute("uv",new xn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new md(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hc extends Zn{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,f=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:f,thetaLength:h};const d=this;o=Math.floor(o),l=Math.floor(l);const g=[],_=[],m=[],y=[];let M=0;const E=[],x=r/2;let S=0;D(),u===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(g),this.setAttribute("position",new xn(_,3)),this.setAttribute("normal",new xn(m,3)),this.setAttribute("uv",new xn(y,2));function D(){const L=new ne,H=new ne;let z=0;const U=(t-e)/r;for(let Z=0;Z<=l;Z++){const Se=[],w=Z/l,C=w*(t-e)+e;for(let ie=0;ie<=o;ie++){const G=ie/o,ce=G*h+f,Te=Math.sin(ce),re=Math.cos(ce);H.x=C*Te,H.y=-w*r+x,H.z=C*re,_.push(H.x,H.y,H.z),L.set(Te,U,re).normalize(),m.push(L.x,L.y,L.z),y.push(G,1-w),Se.push(M++)}E.push(Se)}for(let Z=0;Z<o;Z++)for(let Se=0;Se<l;Se++){const w=E[Se][Z],C=E[Se+1][Z],ie=E[Se+1][Z+1],G=E[Se][Z+1];e>0&&(g.push(w,C,G),z+=3),t>0&&(g.push(C,ie,G),z+=3)}d.addGroup(S,z,0),S+=z}function P(L){const H=M,z=new Ft,U=new ne;let Z=0;const Se=L===!0?e:t,w=L===!0?1:-1;for(let ie=1;ie<=o;ie++)_.push(0,x*w,0),m.push(0,w,0),y.push(.5,.5),M++;const C=M;for(let ie=0;ie<=o;ie++){const ce=ie/o*h+f,Te=Math.cos(ce),re=Math.sin(ce);U.x=Se*re,U.y=x*w,U.z=Se*Te,_.push(U.x,U.y,U.z),m.push(0,w,0),z.x=Te*.5+.5,z.y=re*.5*w+.5,y.push(z.x,z.y),M++}for(let ie=0;ie<o;ie++){const G=H+ie,ce=C+ie;L===!0?g.push(ce,ce+1,G):g.push(ce+1,ce,G),Z+=3}d.addGroup(S,Z,L===!0?1:2),S+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vc extends Zn{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const f=[],h=[],d=[],g=[];let _=e;const m=(t-e)/o,y=new ne,M=new Ft;for(let E=0;E<=o;E++){for(let x=0;x<=r;x++){const S=l+x/r*u;y.x=_*Math.cos(S),y.y=_*Math.sin(S),h.push(y.x,y.y,y.z),d.push(0,0,1),M.x=(y.x/t+1)/2,M.y=(y.y/t+1)/2,g.push(M.x,M.y)}_+=m}for(let E=0;E<o;E++){const x=E*(r+1);for(let S=0;S<r;S++){const D=S+x,P=D,L=D+r+1,H=D+r+2,z=D+1;f.push(P,L,z),f.push(L,H,z)}}this.setIndex(f),this.setAttribute("position",new xn(h,3)),this.setAttribute("normal",new xn(d,3)),this.setAttribute("uv",new xn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gd extends Zn{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+f,Math.PI);let d=0;const g=[],_=new ne,m=new ne,y=[],M=[],E=[],x=[];for(let S=0;S<=r;S++){const D=[],P=S/r;let L=0;S===0&&u===0?L=.5/t:S===r&&h===Math.PI&&(L=-.5/t);for(let H=0;H<=t;H++){const z=H/t;_.x=-e*Math.cos(o+z*l)*Math.sin(u+P*f),_.y=e*Math.cos(u+P*f),_.z=e*Math.sin(o+z*l)*Math.sin(u+P*f),M.push(_.x,_.y,_.z),m.copy(_).normalize(),E.push(m.x,m.y,m.z),x.push(z+L,1-P),D.push(d++)}g.push(D)}for(let S=0;S<r;S++)for(let D=0;D<t;D++){const P=g[S][D+1],L=g[S][D],H=g[S+1][D],z=g[S+1][D+1];(S!==0||u>0)&&y.push(P,L,z),(S!==r-1||h<Math.PI)&&y.push(L,H,z)}this.setIndex(y),this.setAttribute("position",new xn(M,3)),this.setAttribute("normal",new xn(E,3)),this.setAttribute("uv",new xn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gd(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class J0 extends ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sg,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gg extends bn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Jw extends Gg{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const uh=new cn,eg=new ne,tg=new ne;class eT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dd,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;eg.setFromMatrixPosition(e.matrixWorld),t.position.copy(eg),tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tg),t.updateMatrixWorld(),uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class tT extends eT{constructor(){super(new Ig(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nT extends Gg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new tT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rd);const iT=new Set(["danger","shot_on","shot_off","shot","goal","corner","penalty","freekick_danger"]);function rT(s){return s&&iT.has(s)?3:s==="attack"?2:1}const Gc=7,Wc=105+2*Gc,td=68+2*Gc,Wg=s=>!!s&&s.complete&&s.naturalWidth>0,ng=new WeakMap;function Xg(s){if(!Wg(s))return null;const e=ng.get(s);if(e)return e;const t=document.createElement("canvas");t.width=s.naturalWidth,t.height=s.naturalHeight;const r=t.getContext("2d");return r?(r.drawImage(s,0,0),r.globalCompositeOperation="source-in",r.fillStyle="#ffffff",r.fillRect(0,0,t.width,t.height),ng.set(s,t),t):null}function No(s,e,t,r,o,l){const u=Math.max(0,Math.min(l,r/2,o/2));s.beginPath(),s.moveTo(e+u,t),s.arcTo(e+r,t,e+r,t+o,u),s.arcTo(e+r,t+o,e,t+o,u),s.arcTo(e,t+o,e,t,u),s.arcTo(e,t,e+r,t,u),s.closePath()}function jg(s,e,t){const r=e?de(s.keeper??(t==="home"?"#FFD23F":"#FF7A1A")):s.kit??de(s.color);return{kit:r,...K_(r)}}function qg(s,e,t,r,o){const l=e.colors.length?e.colors:["#ffffff"];switch(s.fillStyle=l[0],s.fillRect(t,r,o,o),e.pattern){case"stripes":{const u=l.length>=3?6:5,f=o/u;for(let h=0;h<u;h++)s.fillStyle=l[h%l.length],s.fillRect(t+h*f,r,f+.5,o);break}case"hoops":{const u=l.length>=3?6:4,f=o/u;for(let h=0;h<u;h++)s.fillStyle=l[h%l.length],s.fillRect(t,r+h*f,o,f+.5);break}case"halves":s.fillStyle=l[1]??l[0],s.fillRect(t+o/2,r,o/2,o);break;case"band":{const u=l.slice(1),f=o*.3;u.forEach((h,d)=>{s.fillStyle=h,s.fillRect(t,r+o*.36+d*f/u.length,o,f/u.length+.5)});break}case"vband":s.fillStyle=l[1]??l[0],s.fillRect(t+o*.36,r,o*.28,o);break;case"sash":s.save(),s.translate(t+o/2,r+o/2),s.rotate(-Math.PI/4),s.fillStyle=l[1]??l[0],s.fillRect(-o,-o*.15,o*2,o*.3),s.restore();break}}function ig(s,e){const r=Math.round(2380*td/Wc);s.width=2380,s.height=r;const o=s.getContext("2d");if(!o)return;const l=2380/Wc,u=m=>(Gc+m)*l,f=m=>(Gc+m)*l;o.fillStyle="#1f4fae",o.fillRect(0,0,2380,r);const h=o.createLinearGradient(0,0,0,r);h.addColorStop(0,"#2c9644"),h.addColorStop(1,"#23803a"),o.fillStyle=h,o.fillRect(u(-2.6),f(-2.6),110.2*l,73.2*l);for(let m=0;m<14;m+=2)o.fillStyle="rgba(255,255,255,.06)",o.fillRect(u(m*7.5),f(-2.6),7.5*l,73.2*l);const d=o.createRadialGradient(2380/2,r/2,r*.25,2380/2,r/2,2380*.6);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,25,0,.28)"),o.fillStyle=d,o.fillRect(u(-2.6),f(-2.6),110.2*l,73.2*l),o.strokeStyle="rgba(255,255,255,.95)",o.lineWidth=.24*l,o.fillStyle="#fff",o.strokeRect(u(0),f(0),105*l,68*l),o.beginPath(),o.moveTo(u(52.5),f(0)),o.lineTo(u(52.5),f(68)),o.stroke(),o.beginPath(),o.arc(u(52.5),f(34),9.15*l,0,Math.PI*2),o.stroke(),o.beginPath(),o.arc(u(52.5),f(34),.35*l,0,Math.PI*2),o.fill();for(const m of[0,1]){const y=m?105:0,M=m?-1:1;o.strokeRect(u(m?105-16.5:0),f(34-20.16),16.5*l,40.32*l),o.strokeRect(u(m?105-5.5:0),f(34-9.16),5.5*l,18.32*l),o.beginPath(),o.arc(u(y+M*11),f(34),.32*l,0,Math.PI*2),o.fill();const E=Math.acos(5.5/9.15);o.beginPath(),m?o.arc(u(94),f(34),9.15*l,Math.PI-E,Math.PI+E):o.arc(u(11),f(34),9.15*l,-E,E),o.stroke();for(const x of[0,68]){const S=m?x?Math.PI:Math.PI/2:x?-Math.PI/2:0;o.beginPath(),o.arc(u(y),f(x),1*l,S,S+Math.PI/2),o.stroke()}}const g=7.4*l;for(const[m,y]of[[e.homeLogo,-g*.66],[e.awayLogo,g*.66]])Wg(m)&&(o.globalAlpha=.95,o.drawImage(m,u(52.5)+y-g/2,f(34)-g/2,g,g),o.globalAlpha=1);const _=Xg(e.brandLogo);if(_){const m=20*l,y=m*_.height/_.width;o.globalAlpha=.92,o.drawImage(_,u(2.2),f(4.2)-y/2,m,y),o.drawImage(_,u(105-2.2)-m,f(68-4.2)-y/2,m,y),o.globalAlpha=1}}function rg(s,e,t,r,o,l,u){s.fillStyle="#0d0b18",s.fillRect(0,0,e,t),s.fillStyle="rgba(255,255,255,.035)";for(let x=0;x<e;x+=4)s.fillRect(x,0,1,t);s.font=`800 ${Math.round(t*.68)}px 'Barlow Condensed', 'Arial Narrow', sans-serif`,s.textBaseline="middle",s.textAlign="left",s.fillStyle=o;const f="   ◆   ",h=Xg(u),d=t*.62,g=h?d*h.width/h.height:0,_=r.length?r:["LIVE"],m=g?g+t*.5:0,y=_.map((x,S)=>s.measureText(x+f).width+(S===0?m:0)),M=y.reduce((x,S)=>x+S,0);if(M<=0)return;let E=-((l%M+M)%M);for(;E<e;)for(let x=0;x<_.length;x++)x===0&&h&&(s.drawImage(h,E,(t-d)/2,g,d),E+=m),s.fillText(_[x]+f,E,t/2+1),E+=y[x]-(x===0?m:0)}function sT(s,e){const t=e.director,r=new qw({canvas:s,antialias:!e.compact&&!e.lowPower,powerPreference:"high-performance",alpha:!1});r.outputColorSpace=Kn;const o=new Yw;o.background=new Lt("#0c1733");const l=new Oi(34,16/9,1,600);l.position.set(0,64,82);const u=new ne(0,0,2);o.add(new Jw(16777215,2765648,2.6));const f=new nT(16777215,1.4);f.position.set(-30,90,40),o.add(f);const h=[],d=b=>(h.push(b),b),g=b=>{const I=new Fa(b);return I.colorSpace=Kn,d(I)},_=(b,I,V)=>{const F=document.createElement("canvas");F.width=b,F.height=I;const ee=F.getContext("2d");return ee&&V(ee),g(F)},m=(b,I)=>_(128,128,V=>{const F=V.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,b),F.addColorStop(1,I),V.fillStyle=F,V.fillRect(0,0,128,128)}),y=(b,I)=>{const V=document.createElement("canvas");V.width=512,V.height=96;const F=V.getContext("2d");if(F){F.font="700 48px 'Inter Tight', 'Inter', sans-serif";const ve=Math.min(500,F.measureText(b).width+40);F.fillStyle=I,No(F,(512-ve)/2,10,ve,76,20),F.fill(),F.fillStyle=I.startsWith("#")&&Pr(I)?"#111111":"#fff",F.textAlign="center",F.textBaseline="middle",F.fillText(b,256,50)}const ee=new Fa(V);return ee.colorSpace=Kn,ee},M=(b,I)=>{const V=document.createElement("canvas");V.width=512,V.height=128;const F=V.getContext("2d");if(F){let ve=76;for(F.font=`800 ${ve}px 'Inter Tight', 'Inter', sans-serif`;ve>44&&F.measureText(b).width>452;)ve-=4,F.font=`800 ${ve}px 'Inter Tight', 'Inter', sans-serif`;const De=Math.min(508,F.measureText(b).width+44);F.fillStyle=I,No(F,(512-De)/2,8,De,112,26),F.fill(),F.fillStyle="#fff",F.textAlign="center",F.textBaseline="middle",F.fillText(b,256,66)}const ee=new Fa(V);return ee.colorSpace=Kn,ee},E=(b,I)=>{const V=document.createElement("canvas");V.width=192,V.height=192;const F=V.getContext("2d");if(F){F.save(),F.beginPath(),F.arc(96,96,82,0,Math.PI*2),F.clip(),qg(F,I.kit,14,14,164);const ve=F.createRadialGradient(70,62,6,96,96,92);ve.addColorStop(0,"rgba(255,255,255,.28)"),ve.addColorStop(.55,"rgba(255,255,255,0)"),ve.addColorStop(1,"rgba(0,0,0,.22)"),F.fillStyle=ve,F.fillRect(0,0,192,192),F.restore(),F.beginPath(),F.arc(96,96,82,0,Math.PI*2),F.lineWidth=12,F.strokeStyle=I.ring,F.stroke(),F.font=`800 ${b.length>2?64:86}px 'Inter Tight', 'Inter', sans-serif`,F.textAlign="center",F.textBaseline="middle",F.lineJoin="round",F.lineWidth=14,F.strokeStyle=I.outline,F.strokeText(b||"·",96,100),F.fillStyle=I.ink,F.fillText(b||"·",96,100)}const ee=new Fa(V);return ee.colorSpace=Kn,ee},x=document.createElement("canvas");ig(x,{homeLogo:e.homeLogo,awayLogo:e.awayLogo,brandLogo:e.brandLogo});const S=g(x);S.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy());const D=new qt(d(new oi(Wc,td)),d(new Dn({map:S})));D.rotation.x=-Math.PI/2,o.add(D);const P=new qt(d(new oi(420,300)),d(new Dn({color:"#132656"})));P.rotation.x=-Math.PI/2,P.position.y=-.05,o.add(P);const L=b=>!b||b.complete;let H=L(e.homeLogo)&&L(e.awayLogo)&&L(e.brandLogo);const z=_(1024,512,b=>{for(let I=0;I<3;I++){const V=80+I*330,F=b.createLinearGradient(V,0,V+240,0);F.addColorStop(0,"rgba(255,255,255,0)"),F.addColorStop(1,"rgba(255,255,255,1)"),b.fillStyle=F,b.beginPath(),b.moveTo(V,60),b.lineTo(V+120,60),b.lineTo(V+250,256),b.lineTo(V+120,452),b.lineTo(V,452),b.lineTo(V+130,256),b.closePath(),b.fill()}});z.wrapS=Ba;const U=d(new Dn({map:z,color:e.home.color,transparent:!0,opacity:0,depthWrite:!1})),Z=new qt(d(new oi(64,34)),U);Z.rotation.x=-Math.PI/2,Z.position.y=.04,o.add(Z);const Se=_(256,32,b=>{const I=b.createLinearGradient(0,0,256,0);I.addColorStop(0,"rgba(255,255,255,0)"),I.addColorStop(1,"rgba(255,255,255,1)"),b.fillStyle=I,b.fillRect(0,0,256,32)}),w=d(new Dn({map:Se,color:"#ff3b3b",transparent:!0,opacity:0,depthWrite:!1,blending:Dc})),C=new qt(d(new oi(22,68)),w);C.rotation.x=-Math.PI/2,C.position.y=.05,o.add(C);const ie="#FFD23F",G=_(256,256,b=>{const V=b.createRadialGradient(128,128,0,128,128,128);V.addColorStop(0,"rgba(255,255,255,0.95)"),V.addColorStop(.12,"rgba(255,255,255,0.95)"),V.addColorStop(.16,"rgba(255,255,255,0.25)"),V.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=V,b.fillRect(0,0,256,256),b.strokeStyle="rgba(255,255,255,0.9)",b.lineWidth=7;for(const F of[44,78])b.beginPath(),b.arc(128,128,F,0,Math.PI*2),b.stroke();b.lineWidth=5;for(const[F,ee,ve,De]of[[128,6,128,34],[128,222,128,250],[6,128,34,128],[222,128,250,128]])b.beginPath(),b.moveTo(F,ee),b.lineTo(ve,De),b.stroke()}),ce=d(new Dn({map:G,color:ie,transparent:!0,opacity:0,depthWrite:!1})),Te=new qt(d(new oi(1,1)),ce);Te.rotation.x=-Math.PI/2,Te.position.y=.09,Te.visible=!!e.ghost,o.add(Te);const re=d(new oi(1,1)),Me=[],B=(b,I,V,F)=>{const ee=Math.hypot(V-b,F-I);if(ee<1.5)return;const ve=new Dn({color:ie,transparent:!0,opacity:.85,depthWrite:!1}),De=new qt(re,ve);for(De.rotation.x=-Math.PI/2,De.rotation.z=Math.atan2(-(F-I),V-b),De.position.set((b+V)/2,.07,(I+F)/2),De.scale.set(ee,.45,1),o.add(De),Me.push({m:De,mat:ve,age:0});Me.length>4;){const Ae=Me.shift();o.remove(Ae.m),Ae.mat.dispose()}},_e=(b,I,V,F)=>{const ee=Math.hypot(V-b,F-I),ve=new Cr,De=new Dn({color:ie,transparent:!0,opacity:.95,depthWrite:!1}),Ae=new qt(new oi(Math.max(1,ee-2.4),.8),De);Ae.rotation.x=-Math.PI/2,Ae.position.x=(ee-2.4)/2,ve.add(Ae);const ze=new qt(new md(1.6,3),De);ze.rotation.x=-Math.PI/2,ze.position.x=ee-1.2,ve.add(ze),ve.position.set(b,.1,I),ve.rotation.y=Math.atan2(-(F-I),V-b),o.add(ve),bt.push({t:0,life:2.6,objs:[Ae,ze],tick:Qe=>{De.opacity=Math.max(0,.95-Math.max(0,Qe-.6)*2.4),Qe>=1&&o.remove(ve)}})},j={mx:0,mz:0,lx:0,lz:0,seq:"",ping:0,path:[],pause:0,shotAt:-1e9,shotSide:1,started:!1,mode:""},O=(b,I,V,F)=>{const ee=Math.hypot(V-b,F-I);if(ee<16)return[{x:V,z:F,v:20}];const ve=ee<40?1:2,De=[],Ae=-(F-I)/ee,ze=(V-b)/ee;for(let Qe=1;Qe<=ve;Qe++){const Ne=Qe/(ve+1),Nt=b+(V-b)*Ne,vt=I+(F-I)*Ne,Kt=vt>=0?-1:1,Jt=(Qe%2?1:-.6)*Kt*(6+Math.min(8,ee*.12));De.push({x:Math.max(-ot+3,Math.min(ot-3,Nt+Ae*Jt)),z:Math.max(-Mt+3,Math.min(Mt-3,vt+ze*Jt)),v:18})}return De.push({x:V,z:F,v:20}),De},ue=3.8,Ee=Wc/2+1.6,J=td/2+1.6,fe=d(new Dn({color:"#0d0b18"})),be=document.createElement("canvas");be.width=2048,be.height=64;const Le=g(be),Ye=d(new Dn({map:Le})),Be=new qt(d(new Nr(Ee*2+.6,ue,.6)),[fe,fe,fe,fe,Ye,fe]);Be.position.set(0,ue/2,-J),o.add(Be);const ut=new qt(d(new Nr(Ee*2+.6,ue,.6)),[fe,fe,fe,fe,Ye,fe]);ut.position.set(0,ue/2,J),o.add(ut);const Rt=document.createElement("canvas");Rt.width=1536,Rt.height=64;const Ct=g(Rt),X=d(new Dn({map:Ct}));for(const b of[-1,1]){const I=new qt(d(new Nr(.6,ue,J*2+.6)),fe);I.position.set(b*Ee,ue/2,0),o.add(I);const V=new qt(d(new oi(J*2,ue)),X);V.position.set(b*Ee-b*.32,ue/2,0),V.rotation.y=-b*Math.PI/2,o.add(V)}const pn={home:[],away:[]},At=(b,I)=>_(1024,256,V=>{V.fillStyle="#101a3a",V.fillRect(0,0,1024,256);const F=[b,b,I,"#ffffff"];for(let ee=0;ee<9;ee++){V.fillStyle="rgba(0,0,0,.4)",V.fillRect(0,ee*28+24,1024,4);for(let ve=0;ve<64;ve++)(ve*7+ee*13)%11!==0&&(V.fillStyle=F[(ve*3+ee*5)%F.length],V.globalAlpha=.35+(ve*17+ee*7)%10/10*.3,V.beginPath(),V.arc(ve*16+8+ee%2*8,ee*28+13,6.2,0,Math.PI*2),V.fill());V.globalAlpha=1}}),xt={home:At(e.home.color,"#111111"),away:At(e.away.color,"#ffffff")},ft=d(new Dn({color:"#0a1230"})),Dt=(b,I,V,F,ee)=>{const ve=new Cr;ve.position.set(I,0,V),ve.rotation.y=F,o.add(ve);const De=xt[b].clone();De.wrapS=Ba,De.repeat.set(ee/30,1),De.needsUpdate=!0,d(De);const Ae=13,ze=.62,Qe=new qt(d(new oi(ee,Ae)),d(new Dn({map:De,color:"#7c86a6"})));Qe.rotation.x=-(Math.PI/2-ze),Qe.position.set(0,ue*.55+Math.sin(ze)*Ae/2,-1.4-Math.cos(ze)*Ae/2),ve.add(Qe);const Ne=new qt(d(new Nr(ee,Math.sin(ze)*Ae+ue*.55,.8)),ft);Ne.position.set(0,(Math.sin(ze)*Ae+ue*.55)/2,-1.4-Math.cos(ze)*Ae-.4),ve.add(Ne),pn[b].push(ve)};Dt("home",-Ee/2,-J-.4,0,Ee-.4),Dt("away",Ee/2,-J-.4,0,Ee-.4),Dt("home",-Ee-.4,0,Math.PI/2,J*2),Dt("away",Ee+.4,0,-Math.PI/2,J*2);const tt={home:0,away:0},N=d(new J0({color:16777215,roughness:.35,metalness:.1,emissive:new Lt("#ffffff"),emissiveIntensity:0})),A=2.6,Q={},ye=b=>{const I=[],ee=(De,Ae)=>{const ze=Ae/si,Qe=A*(1-.45*ze);let Ne=0;if(b.bulge>0){const Nt=De-b.bz,vt=Ae-b.by;Ne=b.bulge*1.6*Math.exp(-(Nt*Nt+vt*vt)/3.2)}return[Qe+Ne,Ae,De]};for(let De=0;De<=16;De++){const Ae=-Nn/2+Nn*De/16;for(let ze=0;ze<7;ze++)I.push(...ee(Ae,si*ze/7),...ee(Ae,si*(ze+1)/7));I.push(0,si,Ae,...ee(Ae,si))}for(let De=0;De<=7;De++){const Ae=si*De/7;for(let ze=0;ze<16;ze++)I.push(...ee(-Nn/2+Nn*ze/16,Ae),...ee(-Nn/2+Nn*(ze+1)/16,Ae))}for(const De of[-1,1]){const Ae=De*Nn/2;for(let ze=0;ze<=4;ze++){const Qe=A*ze/4;I.push(Qe,0,Ae,Qe*.55,si,Ae)}for(let ze=0;ze<=7;ze++){const Qe=si*ze/7;I.push(0,Qe,Ae,...ee(Ae,Qe))}}const ve=b.geo.getAttribute("position");ve&&ve.array.length===I.length?(ve.array.set(I),ve.needsUpdate=!0):b.geo.setAttribute("position",new xn(I,3))};for(const b of[-1,1]){const I=new Cr;I.position.set(b*ot,0,0),b<0&&(I.rotation.y=Math.PI),o.add(I);const V=.17;for(const De of[-Nn/2,Nn/2]){const Ae=new qt(d(new Hc(V,V,si,14)),N);Ae.position.set(0,si/2,De),I.add(Ae)}const F=new qt(d(new Hc(V,V,Nn+V*2,14)),N);F.rotation.x=Math.PI/2,F.position.set(0,si,0),I.add(F);const ee=d(new Zn);I.add(new Zw(ee,d(new Hg({color:16777215,transparent:!0,opacity:.75}))));const ve={g:I,geo:ee,bulge:0,bz:0,by:1,flash:0,col:new Lt(1,1,1)};ye(ve),Q[String(b)]=ve}const me=e.compact?3.3:2.7,xe=m("rgba(5,20,5,.55)","rgba(5,20,5,0)"),Je=d(new Dn({map:xe,transparent:!0,depthWrite:!1})),Oe=d(new oi(me*1.4,me*1.4)),Ve=d(new Vc(me*.64,me*.79,40)),Et=[],Re=b=>b==="home"?e.home:e.away;for(const b of e.ghost?[]:t.players){const I=new Cr;o.add(I);const V=new qt(Oe,Je);V.rotation.x=-Math.PI/2,V.position.y=.04,I.add(V);const F=new Dn({color:Re(b.side).color,transparent:!0,opacity:0,side:zi,depthWrite:!1}),ee=new qt(Ve,F);ee.rotation.x=-Math.PI/2,ee.position.y=.06,I.add(ee);const ve=new cr({map:E(e.anonymous?"":b.num,jg(Re(b.side),b.gk,b.side)),alphaTest:.4}),De=new Ji(ve);De.scale.set(me,me,1),De.position.y=me*.55,I.add(De);const Ae=b.name||`#${b.num}`,ze=new cr({map:M(Ae,"rgba(17,17,24,.9)"),transparent:!0,opacity:0,depthWrite:!1}),Qe=new Ji(ze);Qe.scale.set(me*3.6,me*.9,1),Qe.position.y=me*1.75,I.add(Qe),Et.push({p:b,grp:I,tok:De,tokMat:ve,lab:Qe,labMat:ze,ring:ee,ringMat:F,labName:Ae})}const Ge=J_(e.home.kit??de(e.home.color),e.away.kit??de(e.away.color),[e.home.keeper??"#FFD23F",e.away.keeper??"#FF7A1A"]),dt=Pr(Ge)?"#111111":"#FFFFFF",at=new Cr;at.visible=!e.ghost,o.add(at);{const b=new qt(Oe,Je);b.rotation.x=-Math.PI/2,b.position.y=.04,at.add(b)}const $e=d(new Dn({color:Ge,transparent:!0,opacity:.45,side:zi,depthWrite:!1})),ht=new qt(Ve,$e);ht.rotation.x=-Math.PI/2,ht.position.y=.06,at.add(ht);const ct=new cr({map:_(192,192,b=>{b.save(),b.beginPath(),b.arc(96,96,82,0,Math.PI*2),b.clip(),b.fillStyle=Ge,b.fillRect(0,0,192,192),b.fillStyle=Pr(Ge)?"#111111":"#E5E7EB",b.fillRect(0,0,40,192),b.fillRect(152,0,40,192),b.beginPath(),b.moveTo(70,14),b.lineTo(96,46),b.lineTo(122,14),b.closePath(),b.fill(),b.restore(),b.beginPath(),b.arc(96,96,82,0,Math.PI*2),b.lineWidth=12,b.strokeStyle=dt,b.stroke(),b.fillStyle=dt,b.beginPath(),b.arc(86,112,26,0,Math.PI*2),b.fill(),No(b,92,84,52,22,6),b.fill(),b.fillStyle=Ge,b.beginPath(),b.arc(86,112,9,0,Math.PI*2),b.fill(),b.strokeStyle=dt,b.lineWidth=5,b.beginPath(),b.moveTo(70,92),b.quadraticCurveTo(58,60,84,50),b.stroke()}),alphaTest:.4}),Ot=new Ji(ct);Ot.scale.set(me*1.02,me*1.02,1),Ot.position.y=me*.5,at.add(Ot);const q=new cr({map:M(e.label("referee"),Pr(Ge)?"rgba(17,17,24,.92)":Ge),transparent:!0,opacity:.8,depthWrite:!1}),We=new Ji(q);We.scale.set(me*2.4,me*.6,1),We.position.y=me*1.6,at.add(We);const ge=new cr({map:_(256,160,b=>{b.fillStyle="#0f172a",No(b,8,8,240,128,16),b.fill(),b.lineWidth=8,b.strokeStyle="#e2e8f0",No(b,8,8,240,128,16),b.stroke(),b.fillStyle="#e2e8f0",b.fillRect(118,136,20,20),b.font="900 72px 'Inter Tight', 'Inter', sans-serif",b.textAlign="center",b.textBaseline="middle",b.fillStyle="#facc15",b.fillText("VAR",128,74)}),transparent:!0,opacity:0,depthWrite:!1}),we=new Ji(ge);we.scale.set(me*2.6,me*1.6,1),we.position.y=me*2.9,at.add(we);const He=_(256,128,b=>{b.fillStyle="#f4f6fb",b.fillRect(0,0,256,128),b.fillStyle="#1b1e29";for(const[I,V]of[[40,30],[120,70],[200,28],[80,104],[170,108],[250,70],[0,70]]){b.beginPath();for(let F=0;F<5;F++){const ee=F/5*Math.PI*2-Math.PI/2;b.lineTo(I+Math.cos(ee)*15,V+Math.sin(ee)*15)}b.fill()}}),Xe=new qt(d(new gd(.62,24,16)),d(new J0({map:He,roughness:.5,emissive:new Lt("#ffffff"),emissiveIntensity:.12})));o.add(Xe);const wt=d(new Dn({map:xe,transparent:!0,depthWrite:!1})),Xt=new qt(d(new oi(2.2,2.2)),wt);Xt.rotation.x=-Math.PI/2,o.add(Xt);const un=m("rgba(255,230,140,1)","rgba(255,160,60,0)"),Tt=Array.from({length:22},()=>{const b=new Ji(new cr({map:un,transparent:!0,opacity:0,depthWrite:!1,blending:Dc}));return o.add(b),b}),$t=[],bt=[];let Gn=0;const wn=(b,I,V,F,ee,ve=1,De=1.9)=>{if(e.anonymous||e.ghost)return;const Ae=new Ji(new cr({map:y(b,I),transparent:!0,depthWrite:!1}));Ae.scale.set(13*ve,2.45*ve,1),Ae.position.set(V,F,ee),o.add(Ae),bt.push({t:0,life:De,objs:[Ae],tick:ze=>{Ae.position.y=F+ze*4,Ae.material.opacity=Math.max(0,1-Math.max(0,ze-.65)/.35)}})},Rn=(b,I,V,F,ee,ve)=>{const De=e.compact||e.lowPower?Math.round(ee*.5):ee,Ae=new Float32Array(De*3),ze=new Float32Array(De*3),Qe=[],Ne=F.map(Kt=>new Lt(Kt));for(let Kt=0;Kt<De;Kt++){Ae.set([b,I,V],Kt*3);const Jt=Math.random()*Math.PI*2,Gt=(4+Math.random()*10)*ve;Qe.push([Math.cos(Jt)*Gt*.7,7+Math.random()*12*ve,Math.sin(Jt)*Gt*.7]);const fn=Ne[Kt%Ne.length];ze.set([fn.r,fn.g,fn.b],Kt*3)}const Nt=new Zn;Nt.setAttribute("position",new bi(Ae,3)),Nt.setAttribute("color",new bi(ze,3));const vt=new Qw(Nt,new Vg({size:.7,vertexColors:!0,transparent:!0,depthWrite:!1}));o.add(vt),bt.push({t:0,life:2,objs:[vt],tick:(Kt,Jt)=>{const Gt=Nt.attributes.position.array;Qe.forEach((fn,zt)=>{fn[1]-=22*Jt,Gt[zt*3]+=fn[0]*Jt,Gt[zt*3+1]=Math.max(.1,Gt[zt*3+1]+fn[1]*Jt),Gt[zt*3+2]+=fn[2]*Jt}),Nt.attributes.position.needsUpdate=!0,vt.material.opacity=Math.max(0,1-Kt)}})},yi=(b,I,V,F)=>{const ee=new qt(new Vc(1,1.4,48),new Dn({color:V,transparent:!0,side:zi,depthWrite:!1}));ee.rotation.x=-Math.PI/2,ee.position.set(b,.08,I),o.add(ee),bt.push({t:0,life:1.6,objs:[ee],tick:ve=>{ee.scale.setScalar(1+ve*16*F),ee.material.opacity=Math.max(0,.9-ve*1.4)}})},li=(b,I,V)=>{const F=document.createElement("canvas");F.width=b,F.height=I;const ee=F.getContext("2d");ee&&V(ee);const ve=new Fa(F);return ve.colorSpace=Kn,ve},ci=(b,I,V)=>{const F=new Ji(new cr({map:li(96,128,ee=>{ee.fillStyle=V?"#e11d48":"#facc15",No(ee,14,8,68,112,10),ee.fill()}),transparent:!0,depthWrite:!1}));F.scale.set(2.2,2.9,1),F.position.set(b,me*2.4,I),o.add(F),bt.push({t:0,life:2.4,objs:[F],tick:ee=>{F.position.y=me*2.4+Math.min(1,ee*3)*2.2,F.material.rotation=Math.sin(ee*12)*.12*(1-ee),F.material.opacity=Math.max(0,1-Math.max(0,ee-.75)/.25)}})},Qn=(b,I)=>{const V=new Ji(new cr({map:li(128,128,F=>{F.fillStyle="#e5e7eb",F.fillRect(28,10,8,110),F.fillStyle="#f59e0b",F.fillRect(36,12,60,22),F.fillStyle="#ef4444",F.fillRect(36,34,60,22)}),transparent:!0,depthWrite:!1}));V.scale.set(3,3,1),V.position.set(b,2.5,I),o.add(V),bt.push({t:0,life:2,objs:[V],tick:F=>{V.material.rotation=Math.sin(F*30)*.25,V.material.opacity=Math.max(0,1-Math.max(0,F-.7)/.3)}})},vn=b=>Re(b).color,Ri=b=>{const I=(V,F)=>{var ee;return(ee=Et.find(ve=>ve.p.side===F&&ve.p.name===V&&V))==null?void 0:ee.p};switch(b.type){case"shot":wn(b.name?e.label(b.onTarget?"shot":"wide",{name:b.name}):e.label(b.onTarget?"shot":"wide",{name:Re(b.side).short}),vn(b.side),b.x,me*2.6,b.z,.9,1.4);break;case"save":{const V=t.gkOf(b.side);wn(e.label("save",{name:b.name||Re(b.side).short}),vn(b.side),V.x,me*2.4,V.z,.85,1.5);break}case"goal":{const V=t.sideX(b.side),F=Q[String(V)];F.bulge=1,F.bz=V>0?t.ball.z:-t.ball.z,F.by=Math.min(si*.9,Math.max(.4,t.ball.y)),F.flash=2,F.col=new Lt(vn(b.side)),wn(e.label("goal",{name:b.name||Re(b.side).name}),vn(b.side),V*ot*.86,6.5,0,1.35,2.6),Rn(V*ot,3,0,[vn(b.side),"#ffffff","#fdbb30"],160,1.25),yi(V*ot*.95,0,vn(b.side),1.4),Gn=.9,tt[b.side]=4;break}case"card":{if(e.ghost)ci(j.mx,j.mz,b.red);else if(b.rx!=null&&b.rz!=null)ci(b.rx,b.rz,b.red);else{const V=t.players.find(F=>F.key===b.key)??I(b.name,b.side);V&&ci(V.x,V.z,b.red)}break}case"var":wn(e.label("var"),"#0f172a",0,7,0,1.1,2.4);break;case"penaltySpot":wn(e.label("penalty"),"#6d28d9",b.x,me*2.6,b.z,.95,2),yi(b.x,b.z,"#ffffff",.35);break;case"offside":Qn(b.x,b.z),wn(e.label("offside"),"#d97706",b.x,me*2.6,b.z,.8,1.6);break;case"whistle":wn(e.label("whistle"),"#e11d48",b.x,me*2.6,b.z,.75,1.3);break;case"tackle":Rn(b.x,.4,b.z,[vn(b.side),"#ffffff"],16,.3),yi(b.x,b.z,vn(b.side),.2);break}};let Jn=!1;const nr=b=>{var I;b.preventDefault(),Jn=!0,(I=e.onLost)==null||I.call(e)};s.addEventListener("webglcontextlost",nr,!1);let Cn=1,Ci=1;const dr=()=>{l.aspect=Cn/Ci;const b=(e.compact?50:Cn<460?47:Cn<640?54:60)*(Math.PI/180),I=e.compact&&l.aspect>4/3?4/3:l.aspect;l.fov=2*Math.atan(Math.tan(b/2)/I)*180/Math.PI,l.updateProjectionMatrix()};let R=0,$=0,se=0,ae=1,K=0,Ue=0,je=0;return{resize(b,I,V){Cn=Math.max(1,b),Ci=Math.max(1,I),r.setPixelRatio(V),r.setSize(Cn,Ci,!1),dr()},setDpr(b){r.setPixelRatio(b),r.setSize(Cn,Ci,!1)},render(b){var Vi,pr,Vt,jo,qo,Ws,Yo,$o;if(Jn)return;je++;const I=performance.now();!H&&L(e.homeLogo)&&L(e.awayLogo)&&L(e.brandLogo)&&(H=!0,ig(x,{homeLogo:e.homeLogo,awayLogo:e.awayLogo,brandLogo:e.brandLogo}),S.needsUpdate=!0);for(const Ie of t.drainFx())Ri(Ie);const V=e.names();for(const Ie of Et){const Yt=Ie.p;Ie.grp.visible=!(Yt.off&&Math.abs(Yt.z)>Mt+4),Ie.grp.position.set(Yt.x,0,Yt.z);const nn=Math.hypot(Yt.vx,Yt.vz);Ie.tok.position.y=me*.55+(nn>1?Math.abs(Math.sin(Yt.ph*3.2))*.32:0),Ie.tokMat.rotation+=(Yt.tilt*1.15-Ie.tokMat.rotation)*Math.min(1,b*10);const hn=t.ball.holder===Yt;Ie.ringMat.opacity=hn?.55+.35*Math.sin(I/120):0;const ei=!e.anonymous&&(hn||V||Yt.show>0)?1:0;Ie.labMat.opacity+=(ei-Ie.labMat.opacity)*Math.min(1,b*8);const ui=hn||Yt.show>0||!V;Ie.lab.scale.set(me*(ui?3.6:2.7),me*(ui?.9:.675),1)}{const Ie=t.ref;at.position.set(Ie.x,0,Ie.z);const Yt=Math.hypot(Ie.vx,Ie.vz);Ot.position.y=me*.5+(Yt>1?Math.abs(Math.sin(Ie.ph*9))*.28:0);const nn=Ie.signal!=null||!!Ie.run;q.opacity+=((nn?1:.8)-q.opacity)*Math.min(1,b*6);const hn=nn?1:.8;We.scale.set(me*3*hn,me*.75*hn,1),$e.opacity=Ie.signal?.55+.35*Math.sin(I/110):.4,ge.opacity+=((Ie.signal==="var"?1:0)-ge.opacity)*Math.min(1,b*5),we.position.y=me*2.9+Math.sin(I/260)*.15}const F=t.ball,ee=!e.ghost||t.mode==="pens";Xe.visible=ee,Xt.visible=ee,Xe.position.set(F.x,Math.max(.62,F.y),F.z),Xe.rotation.x+=b*10,Xe.rotation.z+=b*5;const ve=Math.max(.35,1-F.y/16);Xt.position.set(F.x,.05,F.z),Xt.scale.setScalar(ve),wt.opacity=ve,(!e.ghost||t.mode==="pens")&&(((Vi=t.fly)==null?void 0:Vi.kind)==="shot"||((pr=t.fly)==null?void 0:pr.kind)==="cross"||((Vt=t.fly)==null?void 0:Vt.kind)==="pass"&&t.fly.arc>1)?($t.push([F.x,Math.max(.62,F.y),F.z]),$t.length>Tt.length&&$t.shift()):$t.length&&$t.shift(),Tt.forEach((Ie,Yt)=>{const nn=$t[$t.length-1-Yt],hn=Ie.material;if(!nn){hn.opacity=0;return}const ei=1-Yt/Tt.length;Ie.position.set(nn[0],nn[1],nn[2]),hn.opacity=.85*ei,Ie.scale.setScalar(1.6*ei+.3)});const Ae=t.mode==="live",ze=t.sideX(t.possession);if(U.color.set(vn(t.possession)),Z.position.set(ze*24,.04,0),Z.rotation.z=ze>0?0:Math.PI,z.offset.x-=b*(.16+t.danger*.22),!e.ghost){const Ie=Ae&&!t.special&&!t.stopped?.32+t.danger*.3:0;U.opacity+=(Ie-U.opacity)*Math.min(1,b*3)}if(C.position.set(ze*(ot-11),.05,0),C.rotation.z=ze>0?0:Math.PI,w.color.set(vn(t.possession)),w.opacity=t.danger*.5*(.75+.25*Math.sin(I/160)),e.ghost){const Ie=t.live,Yt=(Ie==null?void 0:Ie.side)??t.possession,nn=t.sideX(Yt);if(t.mode!==j.mode&&(t.mode==="live"&&j.mode!=="live"&&(j.started=!1),j.mode=t.mode,j.path=[]),Ie&&!j.started&&(j.started=!0,j.mx=j.lx=Ie.x,j.mz=j.lz=Ie.z,j.seq=Ie.seq),Ie&&Ie.seq!==j.seq){j.seq=Ie.seq;const Bn=j.path.find(Ur=>Ur.v>=40);if(j.path=O(j.mx,j.mz,Ie.x,Ie.z),Bn&&!(Ie.kind==="shot_on"||Ie.kind==="shot_off"||Ie.kind==="shot"||Ie.kind==="goal")&&j.path.unshift(Bn),Ie.kind==="shot_on"||Ie.kind==="shot_off"||Ie.kind==="shot"||Ie.kind==="goal"){const rr=Ie.kind!=="shot_off"?(Math.random()-.5)*Nn*.7:(Math.random()<.5?-1:1)*(Nn/2+2.5);j.path.push({x:nn*(ot+.5),z:rr,v:40})}}if(j.pause>0)j.pause-=b;else if(j.path.length){const Bn=j.path[0],Ur=Bn.x-j.mx,rr=Bn.z-j.mz,Ko=Math.hypot(Ur,rr),Xs=Bn.v*b,Fr=Bn.v>=40;Fr&&j.shotAt<I-3e3&&(j.shotAt=I,j.shotSide=nn,_e(j.mx,j.mz,Bn.x,Bn.z)),Ko<=Xs?(j.mx=Bn.x,j.mz=Bn.z,Fr||B(j.lx,j.lz,j.mx,j.mz),j.lx=j.mx,j.lz=j.mz,j.path.shift(),j.pause=j.path.length?.22:0,Fr||yi(j.mx,j.mz,ie,j.path.length?.14:.3)):(j.mx+=Ur/Ko*Xs,j.mz+=rr/Ko*Xs)}for(const Bn of Me)Bn.age+=b,Bn.mat.opacity=Math.max(.12,.85-Bn.age*.08);const[hn]=t.toT(Yt,j.mx,j.mz),ei=hn>.83&&Math.abs(j.mz)<20.2,ui=rT(Ie==null?void 0:Ie.kind),xi=ui===3||ei?3:ui===2||hn>.5?2:1,kr=Ae&&!!Ie&&!t.stopped&&!t.special;U.color.set(xi===3?"#EF4444":xi===2?"#F59E0B":"#7DD3FC"),Z.position.set(nn*24,.04,0),Z.rotation.z=nn>0?0:Math.PI,z.offset.x-=b*(xi===3?.6:xi===2?.32:.16),U.opacity+=((kr?xi===3?.7:xi===2?.56:.5:0)-U.opacity)*Math.min(1,b*3),C.position.set(nn*(ot-11),.05,0),C.rotation.z=nn>0?0:Math.PI,w.color.set(ie),w.opacity=(kr&&xi===3?.5:0)*(.75+.25*Math.sin(I/160));const Gi=1+.12*Math.sin(I/180);Te.position.set(j.mx,.09,j.mz),Te.scale.set(7*Gi,7*Gi,1),ce.opacity=Ae&&Ie?.95:0,Ae&&Ie&&!j.path.length&&Math.floor(I/1400)!==j.ping&&(j.ping=Math.floor(I/1400),yi(j.mx,j.mz,ie,.18))}let Qe=!1;for(const Ie of Object.values(Q))Ie.bulge>0&&(Ie.bulge=Math.max(0,Ie.bulge-b*.9),ye(Ie)),Ie.flash>0&&(Ie.flash-=b,Qe=!0,N.emissive.copy(Ie.col),N.emissiveIntensity=Math.floor(Ie.flash*8)%2?.9:.2);Qe||(N.emissiveIntensity=0);for(const Ie of bt)Ie.t+=b,Ie.tick(Math.min(1,Ie.t/Ie.life),b);for(let Ie=bt.length-1;Ie>=0;Ie--)if(bt[Ie].t>bt[Ie].life){for(const Yt of bt[Ie].objs){o.remove(Yt);const nn=Yt;Yt instanceof Ji||(jo=nn.geometry)==null||jo.dispose();const hn=nn.material;(qo=hn.map)==null||qo.dispose(),hn.dispose()}bt.splice(Ie,1)}for(const Ie of["home","away"]){tt[Ie]>0&&(tt[Ie]-=b);const Yt=tt[Ie]>0?Math.abs(Math.sin(I/110))*.7:0;for(const nn of pn[Ie])nn.position.y=Yt}Ue+=b*150;const Ne=e.led();if(je%4===0){const Ie=be.getContext("2d");Ie&&(rg(Ie,2048,64,Ne.messages,Ne.color,Ue,e.brandLogo),Le.needsUpdate=!0)}else if(je%4===2){const Ie=Rt.getContext("2d");Ie&&(rg(Ie,1536,64,[e.board(),...Ne.messages.slice(1)],Ne.color,Ue*.9,e.brandLogo),Ct.needsUpdate=!0)}const Nt=e.ghost?I-j.shotAt<2600:((Ws=t.fly)==null?void 0:Ws.kind)==="shot"||((Yo=t.fly)==null?void 0:Yo.kind)==="net";Nt&&(ae=e.ghost?j.shotSide:t.fly.x>0?1:-1),t.special==="celebrate"&&!e.ghost&&(K=1.2),K=Nt?1.1:Math.max(0,K-b);const vt=t.mode==="pens";vt&&(ae=1);const Kt=e.ghost&&Math.abs(j.mx)<ot*.55,Jt=!e.ghost&&(t.special==="corner"||t.special==="freekick")&&!Kt,Gt=vt||Nt||K>0||Jt;Jt&&!Nt&&(ae=t.sideX(t.setTeam)),$+=((Gt?1:0)-$)*Math.min(1,b*(Nt?4:2));const fn=!Ae&&!vt||t.special==="kickoff"||t.stopped;se+=((fn?1:0)-se)*Math.min(1,b*1.6);const zt=$*$*(3-2*$),Sn=(Ie,Yt)=>Ie+(Yt-Ie)*zt,ir=e.ghost&&t.live?j.mx:F.x,Mn=Math.max(-20,Math.min(20,ir*.45+(e.ghost?t.sideX((($o=t.live)==null?void 0:$o.side)??t.possession):ze)*8));R+=(Mn-R)*Math.min(1,b*1.4);const Ht=new ne(Sn(R*.6,ae*30)*(1-se),Sn(64,24)+se*14,Sn(82,36)+se*14),en=new ne(Sn(R,ae*47)*(1-se),Sn(0,2),Sn(2,0));if(vt&&(Ht.set(ot-24,e.compact?17:15,e.compact?30:26),en.set(ot-4,1.6,0)),Gn>0){Gn-=b;const Ie=Gn*.6;Ht.x+=(Math.random()-.5)*Ie,Ht.y+=(Math.random()-.5)*Ie}const Qt=Math.min(1,b*(Nt?5:2.6));l.position.lerp(Ht,Qt),u.lerp(en,Qt),l.lookAt(u),r.render(o,l)},dispose(){var b,I,V,F,ee,ve,De;s.removeEventListener("webglcontextlost",nr),(b=ct.map)==null||b.dispose(),ct.dispose(),(I=q.map)==null||I.dispose(),q.dispose(),(V=ge.map)==null||V.dispose(),ge.dispose();for(const Ae of Et)(F=Ae.tokMat.map)==null||F.dispose(),Ae.tokMat.dispose(),(ee=Ae.labMat.map)==null||ee.dispose(),Ae.labMat.dispose(),Ae.ringMat.dispose();for(const Ae of bt)for(const ze of Ae.objs){const Qe=ze;ze instanceof Ji||(ve=Qe.geometry)==null||ve.dispose();const Ne=Qe.material;(De=Ne==null?void 0:Ne.map)==null||De.dispose(),Ne==null||Ne.dispose()}Tt.forEach(Ae=>Ae.material.dispose());for(const Ae of Me)Ae.mat.dispose();for(const Ae of h)try{Ae.dispose()}catch{}r.dispose(),r.forceContextLoss()}}}const oT=Object.freeze(Object.defineProperty({__proto__:null,createFootScene:sT,paintKit:qg,tokenLook:jg},Symbol.toStringTag,{value:"Module"}));
