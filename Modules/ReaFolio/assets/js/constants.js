import {createHistoryReader, forEachFile, NotebookIndex, readTextFiles} from "./NotebookIO.js";
import {ProjectNotes, isAllowedNotesRoot, validateProjectFolder} from "./ProjectNotes.js";
import {readHomeStartup} from "./HomeCache.js";
import {NoteTransfers, transferMessages} from "./NoteTransfer.js";
function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var t={},n=[],r=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,ee=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),te=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},ne=/-\w/g,T=te(e=>e.replace(ne,e=>e.slice(1).toUpperCase())),re=/\B([A-Z])/g,E=te(e=>e.replace(re,`-$1`).toLowerCase()),ie=te(e=>e.charAt(0).toUpperCase()+e.slice(1)),ae=te(e=>e?`on${ie(e)}`:``),D=(e,t)=>!Object.is(e,t),oe=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},O=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},se=e=>{let t=parseFloat(e);return isNaN(t)?e:t},ce=e=>{let t=g(e)?Number(e):NaN;return isNaN(t)?e:t},le,ue=()=>le||(le=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{});function de(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?he(r):de(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var fe=/;(?![^(]*\))/g,pe=/:([^]+)/,me=/\/\*[^]*?\*\//g;function he(e){let t={};return e.replace(me,``).split(fe).forEach(e=>{if(e){let n=e.split(pe);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function ge(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=ge(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}function _e(e){if(!e)return null;let{class:t,style:n}=e;return t&&!g(t)&&(e.class=ge(t)),n&&(e.style=de(n)),e}var ve=`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly`,ye=e(ve);ve+``;function be(e){return!!e||e===``}function xe(e,t){if(e.length!==t.length)return!1;let n=!0;for(let r=0;n&&r<e.length;r++)n=Se(e[r],t[r]);return n}function Se(e,t){if(e===t)return!0;let n=m(e),r=m(t);if(n||r)return n&&r?e.getTime()===t.getTime():!1;if(n=_(e),r=_(t),n||r)return e===t;if(n=d(e),r=d(t),n||r)return n&&r?xe(e,t):!1;if(n=v(e),r=v(t),n||r){if(!n||!r||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e){let r=e.hasOwnProperty(n),i=t.hasOwnProperty(n);if(r&&!i||!r&&i||!Se(e[n],t[n]))return!1}}return String(e)===String(t)}var Ce=e=>!!(e&&e.__v_isRef===!0),we=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?Ce(e)?we(e.value):JSON.stringify(e,Te,2):String(e),Te=(e,t)=>Ce(t)?Te(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[Ee(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Ee(e))}:_(t)?Ee(t):v(t)&&!d(t)&&!C(t)?String(t):t,Ee=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,k,De=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&k&&(k.active?(this.parent=k,this.index=(k.scopes||(k.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=k;try{return k=this,e()}finally{k=t}}}on(){++this._on===1&&(this.prevScope=k,k=this)}off(){if(this._on>0&&--this._on===0){if(k===this)k=this.prevScope;else{let e=k;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Oe(e){return new De(e)}function ke(){return k}function Ae(e,t=!1){k&&k.cleanups.push(e)}var A,je=new WeakSet,Me=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,k&&(k.active?k.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,je.has(this)&&(je.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ie(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ye(this),ze(this);let e=A,t=Ge;A=this,Ge=!0;try{return this.fn()}finally{Be(this),A=e,Ge=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ue(e);this.deps=this.depsTail=void 0,Ye(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?je.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ve(this)&&this.run()}get dirty(){return Ve(this)}},Ne=0,Pe,Fe;function Ie(e,t=!1){if(e.flags|=8,t){e.next=Fe,Fe=e;return}e.next=Pe,Pe=e}function Le(){Ne++}function Re(){if(--Ne>0)return;if(Fe){let e=Fe;for(Fe=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Pe;){let t=Pe;for(Pe=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||(e=t)}t=n}}if(e)throw e}function ze(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Be(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Ue(r),We(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Ve(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(He(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function He(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===Xe)||(e.globalVersion=Xe,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ve(e))))return;e.flags|=2;let t=e.dep,n=A,r=Ge;A=e,Ge=!0;try{ze(e);let n=e.fn(e._value);(t.version===0||D(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{A=n,Ge=r,Be(e),e.flags&=-3}}function Ue(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Ue(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function We(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var Ge=!0,Ke=[];function qe(){Ke.push(Ge),Ge=!1}function Je(){let e=Ke.pop();Ge=e===void 0||e}function Ye(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=A;A=void 0;try{t()}finally{A=e}}}var Xe=0,Ze=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Qe=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!A||!Ge||A===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==A)t=this.activeLink=new Ze(A,this),A.deps?(t.prevDep=A.depsTail,A.depsTail.nextDep=t,A.depsTail=t):A.deps=A.depsTail=t,$e(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=A.depsTail,t.nextDep=void 0,A.depsTail.nextDep=t,A.depsTail=t,A.deps===t&&(A.deps=e)}return t}trigger(e){this.version++,Xe++,this.notify(e)}notify(e){Le();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Re()}}};function $e(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)$e(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var et=new WeakMap,tt=Symbol(``),nt=Symbol(``),rt=Symbol(``);function j(e,t,n){if(Ge&&A){let t=et.get(e);t||et.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Qe),r.map=t,r.key=n),r.track()}}function it(e,t,n,r,i,a){let o=et.get(e);if(!o){Xe++;return}let s=e=>{e&&e.trigger()};if(Le(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===rt||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(rt)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(tt)),f(e)&&s(o.get(nt)));break;case`delete`:i||(s(o.get(tt)),f(e)&&s(o.get(nt)));break;case`set`:f(e)&&s(o.get(tt))}}Re()}function at(e,t){let n=et.get(e);return n&&n.get(t)}function ot(e){let t=N(e);return t===e?t:(j(t,`iterate`,rt),M(e)?t:t.map(qt))}function st(e){return j(e=N(e),`iterate`,rt),e}function ct(e,t){return Wt(e)?Jt(Ut(e)?qt(t):t):qt(t)}var lt={__proto__:null,[Symbol.iterator](){return ut(this,Symbol.iterator,e=>ct(this,e))},concat(...e){return ot(this).concat(...e.map(e=>d(e)?ot(e):e))},entries(){return ut(this,`entries`,e=>(e[1]=ct(this,e[1]),e))},every(e,t){return ft(this,`every`,e,t,void 0,arguments)},filter(e,t){return ft(this,`filter`,e,t,e=>e.map(e=>ct(this,e)),arguments)},find(e,t){return ft(this,`find`,e,t,e=>ct(this,e),arguments)},findIndex(e,t){return ft(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return ft(this,`findLast`,e,t,e=>ct(this,e),arguments)},findLastIndex(e,t){return ft(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return ft(this,`forEach`,e,t,void 0,arguments)},includes(...e){return mt(this,`includes`,e)},indexOf(...e){return mt(this,`indexOf`,e)},join(e){return ot(this).join(e)},lastIndexOf(...e){return mt(this,`lastIndexOf`,e)},map(e,t){return ft(this,`map`,e,t,void 0,arguments)},pop(){return ht(this,`pop`)},push(...e){return ht(this,`push`,e)},reduce(e,...t){return pt(this,`reduce`,e,t)},reduceRight(e,...t){return pt(this,`reduceRight`,e,t)},shift(){return ht(this,`shift`)},some(e,t){return ft(this,`some`,e,t,void 0,arguments)},splice(...e){return ht(this,`splice`,e)},toReversed(){return ot(this).toReversed()},toSorted(e){return ot(this).toSorted(e)},toSpliced(...e){return ot(this).toSpliced(...e)},unshift(...e){return ht(this,`unshift`,e)},values(){return ut(this,`values`,e=>ct(this,e))}};function ut(e,t,n){let r=st(e),i=r[t]();return r!==e&&!M(e)&&(i._next=i.next,i.next=()=>{let e=i._next();return e.done||(e.value=n(e.value)),e}),i}var dt=Array.prototype;function ft(e,t,n,r,i,a){let o=st(e),s=o!==e&&!M(e),c=o[t];if(c!==dt[t]){let t=c.apply(e,a);return s?qt(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,ct(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function pt(e,t,n,r){let i=st(e),a=i!==e&&!M(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=ct(e,t)),n.call(this,t,ct(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?ct(e,c):c}function mt(e,t,n){let r=N(e);j(r,`iterate`,rt);let i=r[t](...n);return(i===-1||i===!1)&&Gt(n[0])?(n[0]=N(n[0]),r[t](...n)):i}function ht(e,t,n=[]){qe(),Le();let r=N(e)[t].apply(e,n);return Re(),Je(),r}var gt=e(`__proto__,__v_isRef,__isVue`),_t=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function vt(e){_(e)||(e=String(e));let t=N(this);return j(t,`has`,e),t.hasOwnProperty(e)}var yt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Lt:It:i?Ft:Pt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=lt[t]))return e;if(t===`hasOwnProperty`)return vt}let o=Reflect.get(e,t,P(e)?e:n);if((_(t)?_t.has(t):gt(t))||(r||j(e,`get`,t),i))return o;if(P(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?Vt(e):e}return v(o)?r?Vt(o):zt(o):o}},bt=class extends yt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=Wt(i);if(!M(n)&&!Wt(n)&&(i=N(i),n=N(n)),!a&&P(i)&&!P(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,P(e)?e:r);return e===N(r)&&s&&(o?D(n,i)&&it(e,`set`,t,n,i):it(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&it(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return(!_(t)||!_t.has(t))&&j(e,`has`,t),n}ownKeys(e){return j(e,`iterate`,d(e)?`length`:tt),Reflect.ownKeys(e)}},xt=class extends yt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},St=new bt,Ct=new xt,wt=new bt(!0),Tt=e=>e,Et=e=>Reflect.getPrototypeOf(e);function Dt(e,t,n){return function(...r){let i=this.__v_raw,a=N(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?Tt:t?Jt:qt;return!t&&j(a,`iterate`,l?nt:tt),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function Ot(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function kt(e,t){let n={get(n){let r=this.__v_raw,i=N(r),a=N(n);e||(D(n,a)&&j(i,`get`,n),j(i,`get`,a));let{has:o}=Et(i),s=t?Tt:e?Jt:qt;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&j(N(t),`iterate`,tt),t.size},has(t){let n=this.__v_raw,r=N(n),i=N(t);return e||(D(t,i)&&j(r,`has`,t),j(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=N(a),s=t?Tt:e?Jt:qt;return!e&&j(o,`iterate`,tt),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:Ot(`add`),set:Ot(`set`),delete:Ot(`delete`),clear:Ot(`clear`)}:{add(e){let n=N(this),r=Et(n),i=N(e),a=!t&&!M(e)&&!Wt(e)?i:e;return r.has.call(n,a)||D(e,a)&&r.has.call(n,e)||D(i,a)&&r.has.call(n,i)||(n.add(a),it(n,`add`,a,a)),this},set(e,n){!t&&!M(n)&&!Wt(n)&&(n=N(n));let r=N(this),{has:i,get:a}=Et(r),o=i.call(r,e);o||(e=N(e),o=i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?D(n,s)&&it(r,`set`,e,n,s):it(r,`add`,e,n),this},delete(e){let t=N(this),{has:n,get:r}=Et(t),i=n.call(t,e);i||(e=N(e),i=n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&it(t,`delete`,e,void 0,a),o},clear(){let e=N(this),t=e.size!==0,n=e.clear();return t&&it(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=Dt(r,e,t)}),n}function At(e,t){let n=kt(e,t);return(t,r,i)=>r===`__v_isReactive`?!e:r===`__v_isReadonly`?e:r===`__v_raw`?t:Reflect.get(u(n,r)&&r in t?n:t,r,i)}var jt={get:At(!1,!1)},Mt={get:At(!1,!0)},Nt={get:At(!0,!1)},Pt=new WeakMap,Ft=new WeakMap,It=new WeakMap,Lt=new WeakMap;function Rt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function zt(e){return Wt(e)?e:Ht(e,!1,St,jt,Pt)}function Bt(e){return Ht(e,!1,wt,Mt,Ft)}function Vt(e){return Ht(e,!0,Ct,Nt,It)}function Ht(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Rt(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function Ut(e){return Wt(e)?Ut(e.__v_raw):!!(e&&e.__v_isReactive)}function Wt(e){return!!(e&&e.__v_isReadonly)}function M(e){return!!(e&&e.__v_isShallow)}function Gt(e){return e?!!e.__v_raw:!1}function N(e){let t=e&&e.__v_raw;return t?N(t):e}function Kt(e){return!u(e,`__v_skip`)&&Object.isExtensible(e)&&O(e,`__v_skip`,!0),e}var qt=e=>v(e)?zt(e):e,Jt=e=>v(e)?Vt(e):e;function P(e){return e?e.__v_isRef===!0:!1}function Yt(e){return Zt(e,!1)}function Xt(e){return Zt(e,!0)}function Zt(e,t){return P(e)?e:new Qt(e,t)}var Qt=class{constructor(e,t){this.dep=new Qe,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:N(e),this._value=t?e:qt(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||M(e)||Wt(e);e=n?e:N(e),D(e,t)&&(this._rawValue=e,this._value=n?e:qt(e),this.dep.trigger())}};function $t(e){return P(e)?e.value:e}var en={get:(e,t,n)=>t===`__v_raw`?e:$t(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return P(i)&&!P(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function tn(e){return Ut(e)?e:new Proxy(e,en)}var nn=class{constructor(e){this.__v_isRef=!0,this._value=void 0;let t=this.dep=new Qe,{get:n,set:r}=e(t.track.bind(t),t.trigger.bind(t));this._get=n,this._set=r}get value(){return this._value=this._get()}set value(e){this._set(e)}};function rn(e){return new nn(e)}function an(e){let t=d(e)?Array(e.length):{};for(let n in e)t[n]=sn(e,n);return t}var on=class{constructor(e,t,n){this._object=e,this._defaultValue=n,this.__v_isRef=!0,this._value=void 0,this._key=_(t)?t:String(t),this._raw=N(e);let r=!0,i=e;if(!d(e)||_(this._key)||!w(this._key))do r=!Gt(i)||M(i);while(r&&(i=i.__v_raw));this._shallow=r}get value(){let e=this._object[this._key];return this._shallow&&(e=$t(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&P(this._raw[this._key])){let t=this._object[this._key];if(P(t)){t.value=e;return}}this._object[this._key]=e}get dep(){return at(this._raw,this._key)}};function sn(e,t,n){return new on(e,t,n)}var cn=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Qe(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Xe-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&A!==this)return Ie(this,!0),!0}get value(){let e=this.dep.track();return He(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function ln(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new cn(r,i,n)}var un={},dn=new WeakMap,fn=void 0;function pn(e,t=!1,n=fn){if(n){let t=dn.get(n);t||dn.set(n,t=[]),t.push(e)}}function mn(e,n,i=t){let{immediate:a,deep:o,once:s,scheduler:l,augmentJob:u,call:f}=i,p=e=>o?e:M(e)||o===!1||o===0?hn(e,1):hn(e),m,g,_,v,y=!1,b=!1;if(P(e)?(g=()=>e.value,y=M(e)):Ut(e)?(g=()=>p(e),y=!0):d(e)?(b=!0,y=e.some(e=>Ut(e)||M(e)),g=()=>e.map(e=>{if(P(e))return e.value;if(Ut(e))return p(e);if(h(e))return f?f(e,2):e()})):g=h(e)?n?f?()=>f(e,2):e:()=>{if(_){qe();try{_()}finally{Je()}}let t=fn;fn=m;try{return f?f(e,3,[v]):e(v)}finally{fn=t}}:r,n&&o){let e=g,t=o===!0?1/0:o;g=()=>hn(e(),t)}let x=ke(),S=()=>{m.stop(),x&&x.active&&c(x.effects,m)};if(s&&n){let e=n;n=(...t)=>{let n=e(...t);return S(),n}}let C=b?Array(e.length).fill(un):un,w=e=>{if(!(!(m.flags&1)||!m.dirty&&!e))if(n){let t=m.run();if(e||o||y||(b?t.some((e,t)=>D(e,C[t])):D(t,C))){_&&_();let e=fn;fn=m;try{let e=[t,C===un?void 0:b&&C[0]===un?[]:C,v];C=t,f?f(n,3,e):n(...e)}finally{fn=e}}}else m.run()};return u&&u(w),m=new Me(g),m.scheduler=l?()=>l(w,!1):w,v=e=>pn(e,!1,m),_=m.onStop=()=>{let e=dn.get(m);if(e){if(f)f(e,4);else for(let t of e)t();dn.delete(m)}},n?a?w(!0):C=m.run():l?l(w.bind(null,!0),!0):m.run(),S.pause=m.pause.bind(m),S.resume=m.resume.bind(m),S.stop=S,S}function hn(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||(n=n||new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,P(e))hn(e.value,t,n);else if(d(e))for(let r=0;r<e.length;r++)hn(e[r],t,n);else if(p(e)||f(e))e.forEach(e=>{hn(e,t,n)});else if(C(e)){for(let r in e)hn(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&hn(e[r],t,n)}return e}function gn(e,t,n,r){try{return r?e(...r):e()}catch(e){_n(e,t,n)}}function F(e,t,n,r){if(h(e)){let i=gn(e,t,n,r);return i&&y(i)&&i.catch(e=>{_n(e,t,n)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(F(e[a],t,n,r));return i}}function _n(e,n,r,i=!0){let a=n?n.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=n&&n.appContext.config||t;if(n){let t=n.parent,i=n.proxy,a=`https://vuejs.org/error-reference/#runtime-${r}`;for(;t;){let n=t.ec;if(n){for(let t=0;t<n.length;t++)if(n[t](e,i,a)===!1)return}t=t.parent}if(o){qe(),gn(o,null,10,[e,i,a]),Je();return}}vn(e,r,a,i,s)}function vn(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var I=[],yn=-1,bn=[],xn=null,Sn=0,Cn=Promise.resolve(),wn=null;function Tn(e){let t=wn||Cn;return e?t.then(this?e.bind(this):e):t}function En(e){let t=yn+1,n=I.length;for(;t<n;){let r=t+n>>>1,i=I[r],a=Mn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function Dn(e){if(!(e.flags&1)){let t=Mn(e),n=I[I.length-1];!n||!(e.flags&2)&&t>=Mn(n)?I.push(e):I.splice(En(t),0,e),e.flags|=1,On()}}function On(){wn||(wn=Cn.then(Nn))}function kn(e){d(e)?bn.push(...e):xn&&e.id===-1?xn.splice(Sn+1,0,e):e.flags&1||(bn.push(e),e.flags|=1),On()}function An(e,t,n=yn+1){for(;n<I.length;n++){let t=I[n];if(t&&t.flags&2){if(e&&t.id!==e.uid)continue;I.splice(n,1),n--,t.flags&4&&(t.flags&=-2),t(),t.flags&4||(t.flags&=-2)}}}function jn(e){if(bn.length){let e=[...new Set(bn)].sort((e,t)=>Mn(e)-Mn(t));if(bn.length=0,xn){xn.push(...e);return}for(xn=e,Sn=0;Sn<xn.length;Sn++){let e=xn[Sn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}xn=null,Sn=0}}var Mn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Nn(e){try{for(yn=0;yn<I.length;yn++){let e=I[yn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),gn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;yn<I.length;yn++){let e=I[yn];e&&(e.flags&=-2)}yn=-1,I.length=0,jn(e),wn=null,(I.length||bn.length)&&Nn(e)}}var L=null,Pn=null;function Fn(e){let t=L;return L=e,Pn=e&&e.type.__scopeId||null,t}function In(e,t=L,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Ca(-1);let i=Fn(t),a=ya.length,o;try{o=e(...n)}finally{for(let e=ya.length;e>a;e--)xa();Fn(i),r._d&&Ca(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Ln(e,n){if(L===null)return e;let r=oo(L),i=e.dirs||(e.dirs=[]);for(let e=0;e<n.length;e++){let[a,o,s,c=t]=n[e];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&hn(o),i.push({dir:a,instance:r,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function Rn(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(qe(),F(c,n,8,[e.el,s,e,t]),Je())}}function zn(e,t){if(K){let n=K.provides,r=K.parent&&K.parent.provides;r===n&&(n=K.provides=Object.create(r)),n[e]=t}}function Bn(e,t,n=!1){let r=Ga();if(r||Di){let i=Di?Di._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}function Vn(){return!!(Ga()||Di)}var Hn=Symbol.for(`v-scx`),Un=()=>Bn(Hn);function Wn(e,t){return qn(e,null,t)}function Gn(e,t){return qn(e,null,{flush:`sync`})}function Kn(e,t,n){return qn(e,t,n)}function qn(e,n,i=t){let{immediate:a,deep:o,flush:c,once:l}=i,u=s({},i),d=n&&a||!n&&c!==`post`,f;if(Za){if(c===`sync`){let e=Un();f=e.__watcherHandles||(e.__watcherHandles=[])}else if(!d){let e=()=>{};return e.stop=r,e.resume=r,e.pause=r,e}}let p=K;u.call=(e,t,n)=>F(e,p,t,n);let m=!1;c===`post`?u.scheduler=e=>{V(e,p&&p.suspense)}:c!==`sync`&&(m=!0,u.scheduler=(e,t)=>{t?e():Dn(e)}),u.augmentJob=e=>{n&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=mn(e,n,u);return Za&&(f?f.push(h):d&&h()),h}function Jn(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?Yn(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=Ja(this),s=qn(i,a.bind(r),n);return o(),s}function Yn(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Xn=new WeakMap,Zn=Symbol(`_vte`),Qn=e=>e.__isTeleport,$n=e=>e&&(e.disabled||e.disabled===``),er=e=>e&&(e.defer||e.defer===``),tr=e=>typeof SVGElement<`u`&&e instanceof SVGElement,nr=e=>typeof MathMLElement==`function`&&e instanceof MathMLElement,rr=(e,t)=>{let n=e&&e.to;return g(n)?t?t(n):null:n},ir={name:`Teleport`,__isTeleport:!0,process(e,t,n,r,i,a,o,s,c,l){let{mc:u,pc:d,pbc:f,o:{insert:p,querySelector:m,createText:h,createComment:g,parentNode:_}}=l,v=$n(t.props),{dynamicChildren:y}=t,b=(e,t,n)=>{e.shapeFlag&16&&u(e.children,t,n,i,a,o,s,c)},x=(e=t)=>{let n=$n(e.props),r=e.target=rr(e.props,m),a=lr(r,e,h,p);r&&(o!==`svg`&&tr(r)?o=`svg`:o!==`mathml`&&nr(r)&&(o=`mathml`),i&&i.isCE&&(i.ce._teleportTargets||(i.ce._teleportTargets=new Set)).add(r),n||(b(e,r,a),cr(e,!1)))},S=e=>{let t=()=>{if(Xn.get(e)===t){if(Xn.delete(e),$n(e.props)){let t=_(e.el)||n;b(e,t,e.anchor),cr(e,!0)}x(e)}};Xn.set(e,t),V(t,a)};if(e==null){let e=t.el=h(``),i=t.anchor=h(``);if(p(e,n,r),p(i,n,r),er(t.props)||a&&a.pendingBranch){S(t);return}v&&(b(t,n,i),cr(t,!0)),x()}else{t.el=e.el;let r=t.anchor=e.anchor,u=Xn.get(e);if(u){u.flags|=8,Xn.delete(e),S(t);return}t.targetStart=e.targetStart;let p=t.target=e.target,h=t.targetAnchor=e.targetAnchor,g=$n(e.props),_=g?n:p,b=g?r:h;if(o===`svg`||tr(p)?o=`svg`:(o===`mathml`||nr(p))&&(o=`mathml`),y?(f(e.dynamicChildren,y,_,i,a,o,s),ua(e,t,!0)):c||d(e,t,_,b,i,a,o,s,!1),v)g?t.props&&e.props&&t.props.to!==e.props.to&&(t.props.to=e.props.to):ar(t,n,r,l,1);else if((t.props&&t.props.to)!==(e.props&&e.props.to)){let e=rr(t.props,m);e&&(t.target=e,ar(t,e,null,l,0))}else g&&ar(t,p,h,l,1);cr(t,v)}},remove(e,t,n,{um:r,o:{remove:i}},a){let{shapeFlag:o,children:s,anchor:c,targetStart:l,targetAnchor:u,target:d,props:f}=e,p=$n(f),m=a||!p,h=Xn.get(e);if(h&&(h.flags|=8,Xn.delete(e)),d&&(i(l),i(u)),a&&i(c),!h&&(p||d)&&o&16)for(let e=0;e<s.length;e++){let i=s[e];r(i,t,n,m,!!i.dynamicChildren)}},move:ar,hydrate:or};function ar(e,t,n,{o:{insert:r},m:i},a=2){a===0&&r(e.targetAnchor,t,n);let{el:o,anchor:s,shapeFlag:c,children:l,props:u}=e,d=a===2;if(d&&r(o,t,n),!Xn.has(e)&&(!d||$n(u))&&c&16)for(let e=0;e<l.length;e++)i(l[e],t,n,2);d&&r(s,t,n)}function or(e,t,n,r,i,a,{o:{nextSibling:o,parentNode:s,querySelector:c,insert:l,createText:u}},d){function f(e,n){let r=n;for(;r;){if(r&&r.nodeType===8){if(r.data===`teleport start anchor`)t.targetStart=r;else if(r.data===`teleport anchor`){t.targetAnchor=r,e._lpa=t.targetAnchor&&o(t.targetAnchor);break}}r=o(r)}}function p(e,t){t.anchor=d(o(e),t,s(e),n,r,i,a)}let m=t.target=rr(t.props,c),h=$n(t.props);if(m){let c=m._lpa||m.firstChild;t.shapeFlag&16&&(h?(p(e,t),f(m,c),t.targetAnchor||lr(m,t,u,l,s(e)===m?e:null)):(t.anchor=o(e),f(m,c),t.targetAnchor||lr(m,t,u,l),d(c&&o(c),t,m,n,r,i,a))),cr(t,h)}else h&&t.shapeFlag&16&&(p(e,t),t.targetStart=e,t.targetAnchor=o(e));return t.anchor&&o(t.anchor)}var sr=ir;function cr(e,t){let n=e.ctx;if(n&&n.ut){let r,i;for(t?(r=e.el,i=e.anchor):(r=e.targetStart,i=e.targetAnchor);r&&r!==i;)r.nodeType===1&&r.setAttribute(`data-v-owner`,n.uid),r=r.nextSibling;n.ut()}}function lr(e,t,n,r,i=null){let a=t.targetStart=n(``),o=t.targetAnchor=n(``);return a[Zn]=o,e&&(r(a,e,i),r(o,e,i)),o}var R=Symbol(`_leaveCb`),ur=Symbol(`_enterCb`);function dr(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Rr(()=>{e.isMounted=!0}),Vr(()=>{e.isUnmounting=!0}),e}var z=[Function,Array],fr={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:z,onEnter:z,onAfterEnter:z,onEnterCancelled:z,onBeforeLeave:z,onLeave:z,onAfterLeave:z,onLeaveCancelled:z,onBeforeAppear:z,onAppear:z,onAfterAppear:z,onAppearCancelled:z},pr=e=>{let t=e.subTree;return t.component?pr(t.component):t},mr={name:`BaseTransition`,props:fr,setup(e,{slots:t}){let n=Ga(),r=dr();return()=>{let i=t.default&&Sr(t.default(),!0),a=i&&i.length?hr(i):n.subTree?Ia():void 0;if(!a)return;let o=N(e),{mode:s}=o;if(r.isLeaving)return yr(a);let c=br(a);if(!c)return yr(a);let l=vr(c,o,r,n,e=>l=e);c.type!==U&&xr(c,l);let u=n.subTree&&br(n.subTree);if(u&&u.type!==U&&!Oa(u,c)&&pr(n).type!==U){let e=vr(u,o,r,n);if(xr(u,e),s===`out-in`&&c.type!==U)return r.isLeaving=!0,e.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete e.afterLeave,u=void 0},yr(a);s===`in-out`&&c.type!==U?e.delayLeave=(e,t,n)=>{let i=_r(r,u);i[String(u.key)]=u,e[R]=()=>{t(),e[R]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return a}}};function hr(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==U){t=n;break}}return t}var gr=mr;function _r(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function vr(e,t,n,r,i){let{appear:a,mode:o,persisted:s=!1,onBeforeEnter:c,onEnter:l,onAfterEnter:u,onEnterCancelled:f,onBeforeLeave:p,onLeave:m,onAfterLeave:h,onLeaveCancelled:g,onBeforeAppear:_,onAppear:v,onAfterAppear:y,onAppearCancelled:b}=t,x=String(e.key),S=_r(n,e),C=(e,t)=>{e&&F(e,r,9,t)},w=(e,t)=>{let n=t[1];C(e,t),d(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},ee={mode:o,persisted:s,beforeEnter(t){let r=c;if(!n.isMounted)if(a)r=_||c;else return;t[R]&&t[R](!0);let i=S[x];i&&Oa(e,i)&&i.el[R]&&i.el[R](),C(r,[t])},enter(t){if(S[x]===e)return;let r=l,i=u,o=f;if(!n.isMounted)if(a)r=v||l,i=y||u,o=b||f;else return;let s=!1;t[ur]=e=>{s||(s=!0,C(e?o:i,[t]),ee.delayedLeave&&ee.delayedLeave(),t[ur]=void 0)};let c=t[ur].bind(null,!1);r?w(r,[t,c]):c()},leave(t,r){let i=String(e.key);if(t[ur]&&t[ur](!0),n.isUnmounting)return r();C(p,[t]);let a=!1;t[R]=n=>{a||(a=!0,r(),C(n?g:h,[t]),t[R]=void 0,S[i]===e&&delete S[i])};let o=t[R].bind(null,!1);S[i]=e,m?w(m,[t,o]):o()},clone(e){let a=vr(e,t,n,r,i);return i&&i(a),a}};return ee}function yr(e){if(Ar(e))return e=Pa(e),e.children=null,e}function br(e){if(!Ar(e))return Qn(e.type)&&e.children?hr(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function xr(e,t){e.shapeFlag&6&&e.component?(e.transition=t,xr(e.component.subTree,t)):e.shapeFlag&128?(e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)):e.transition=t}function Sr(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===H?(o.patchFlag&128&&i++,r=r.concat(Sr(o.children,t,s))):(t||o.type!==U)&&r.push(s==null?o:Pa(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function Cr(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function wr(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function Tr(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var Er=new WeakMap;function Dr(e,n,r,a,o=!1){if(d(e)){e.forEach((e,t)=>Dr(e,n&&(d(n)?n[t]:n),r,a,o));return}if(kr(a)&&!o){a.shapeFlag&512&&a.type.__asyncResolved&&a.component.subTree.component&&Dr(e,n,r,a.component.subTree);return}let s=a.shapeFlag&4?oo(a.component):a.el,l=o?null:s,{i:f,r:p}=e,m=n&&n.r,_=f.refs===t?f.refs={}:f.refs,v=f.setupState,y=N(v),b=v===t?i:e=>!Tr(_,e)&&u(y,e),x=(e,t)=>!(t&&Tr(_,t));if(m!=null&&m!==p){if(Or(n),g(m))_[m]=null,b(m)&&(v[m]=null);else if(P(m)){let e=n;x(m,e.k)&&(m.value=null),e.k&&(_[e.k]=null)}}if(h(p))gn(p,f,12,[l,_]);else{let t=g(p),n=P(p);if(t||n){let i=()=>{if(e.f){let n=t?b(p)?v[p]:_[p]:x(p)||!e.k?p.value:_[e.k];if(o)d(n)&&c(n,s);else if(d(n))n.includes(s)||n.push(s);else if(t)_[p]=[s],b(p)&&(v[p]=_[p]);else{let t=[s];x(p,e.k)&&(p.value=t),e.k&&(_[e.k]=t)}}else t?(_[p]=l,b(p)&&(v[p]=l)):n&&(x(p,e.k)&&(p.value=l),e.k&&(_[e.k]=l))};if(l){let t=()=>{i(),Er.delete(e)};t.id=-1,Er.set(e,t),V(t,r)}else Or(e),i()}}}function Or(e){let t=Er.get(e);t&&(t.flags|=8,Er.delete(e))}ue().requestIdleCallback,ue().cancelIdleCallback;var kr=e=>!!e.type.__asyncLoader,Ar=e=>e.type.__isKeepAlive;function jr(e,t){Nr(e,`a`,t)}function Mr(e,t){Nr(e,`da`,t)}function Nr(e,t,n=K){let r=e.__wdc||(e.__wdc=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()});if(Fr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)Ar(e.parent.vnode)&&Pr(r,t,n,e),e=e.parent}}function Pr(e,t,n,r){let i=Fr(t,e,r,!0);Hr(()=>{c(r[t],i)},n)}function Fr(e,t,n=K,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||(t.__weh=(...r)=>{qe();let i=Ja(n),a=F(t,n,e,r);return i(),Je(),a});return r?i.unshift(a):i.push(a),a}}var Ir=e=>(t,n=K)=>{(!Za||e===`sp`)&&Fr(e,(...e)=>t(...e),n)},Lr=Ir(`bm`),Rr=Ir(`m`),zr=Ir(`bu`),Br=Ir(`u`),Vr=Ir(`bum`),Hr=Ir(`um`),Ur=Ir(`sp`),Wr=Ir(`rtg`),Gr=Ir(`rtc`);function Kr(e,t=K){Fr(`ec`,e,t)}var qr=`components`,Jr=`directives`;function Yr(e,t){return $r(qr,e,!0,t)||e}var Xr=Symbol.for(`v-ndc`);function Zr(e){return g(e)?$r(qr,e,!1)||e:e||Xr}function Qr(e){return $r(Jr,e)}function $r(e,t,n=!0,r=!1){let i=L||K;if(i){let n=i.type;if(e===qr){let e=so(n,!1);if(e&&(e===t||e===T(t)||e===ie(T(t))))return n}let a=ei(i[e]||n[e],t)||ei(i.appContext[e],t);return!a&&r?n:a}}function ei(e,t){return e&&(e[t]||e[T(t)]||e[ie(T(t))])}function ti(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&Ut(e),r=!1,s=!1;n&&(r=!M(e),s=Wt(e),e=st(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Jt(qt(e[n])):qt(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}else if(v(e))if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}else i=[];return n&&(n[r]=i),i}function ni(e,t,n={},r,i,a){if(L.ce||L.parent&&kr(L.parent)&&L.parent.ce){let e=a!=null&&n.key==null?s({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),ba(),Ea(H,null,[G(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let c=ya.length;ba();let l;try{let i=o&&ri(o(n)),s=n.key||a||i&&i.key;l=Ea(H,{key:(s&&!_(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=ya.length;e>c;e--)xa();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&l.scopeId&&(l.slotScopeIds=[l.scopeId+`-s`]),l}function ri(e){return e.some(e=>!Da(e)||!(e.type===U||e.type===H&&!ri(e.children)))?e:null}var ii=e=>e?Xa(e)?oo(e):ii(e.parent):null,ai=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>ii(e.parent),$root:e=>ii(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>hi(e),$forceUpdate:e=>e.f||(e.f=()=>{Dn(e.update)}),$nextTick:e=>e.n||(e.n=Tn.bind(e.proxy)),$watch:e=>Jn.bind(e)}),oi=(e,n)=>e!==t&&!e.__isScriptSetup&&u(e,n),si={get({_:e},n){if(n===`__v_skip`)return!0;let{ctx:r,setupState:i,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(n[0]!==`$`){let e=s[n];if(e!==void 0)switch(e){case 1:return i[n];case 2:return a[n];case 4:return r[n];case 3:return o[n]}else if(oi(i,n))return s[n]=1,i[n];else if(a!==t&&u(a,n))return s[n]=2,a[n];else if(u(o,n))return s[n]=3,o[n];else if(r!==t&&u(r,n))return s[n]=4,r[n];else ui&&(s[n]=0)}let d=ai[n],f,p;if(d)return n===`$attrs`&&j(e.attrs,`get`,``),d(e);if((f=c.__cssModules)&&(f=f[n]))return f;if(r!==t&&u(r,n))return s[n]=4,r[n];if(p=l.config.globalProperties,u(p,n))return p[n]},set({_:e},n,r){let{data:i,setupState:a,ctx:o}=e;return oi(a,n)?(a[n]=r,!0):i!==t&&u(i,n)?(i[n]=r,!0):u(e.props,n)||n[0]===`$`&&n.slice(1)in e?!1:(o[n]=r,!0)},has({_:{data:e,setupState:n,accessCache:r,ctx:i,appContext:a,props:o,type:s}},c){let l;return!!(r[c]||e!==t&&c[0]!==`$`&&u(e,c)||oi(n,c)||u(o,c)||u(i,c)||u(ai,c)||u(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function ci(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}function li(e,t){return!e||!t?e||t:d(e)&&d(t)?e.concat(t):s({},ci(e),ci(t))}var ui=!0;function di(e){let t=hi(e),n=e.proxy,i=e.ctx;ui=!1,t.beforeCreate&&pi(t.beforeCreate,e,`bc`);let{data:a,computed:o,methods:s,watch:c,provide:l,inject:u,created:f,beforeMount:p,mounted:m,beforeUpdate:g,updated:_,activated:y,deactivated:b,beforeDestroy:x,beforeUnmount:S,destroyed:C,unmounted:w,render:ee,renderTracked:te,renderTriggered:ne,errorCaptured:T,serverPrefetch:re,expose:E,inheritAttrs:ie,components:ae,directives:D,filters:oe}=t;if(u&&fi(u,i,null),s)for(let e in s){let t=s[e];h(t)&&(i[e]=t.bind(n))}if(a){let t=a.call(n,n);v(t)&&(e.data=zt(t))}if(ui=!0,o)for(let e in o){let t=o[e],a=lo({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):r,set:!h(t)&&h(t.set)?t.set.bind(n):r});Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:()=>a.value,set:e=>a.value=e})}if(c)for(let e in c)mi(c[e],i,n,e);if(l){let e=h(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{zn(t,e[t])})}f&&pi(f,e,`c`);function O(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(O(Lr,p),O(Rr,m),O(zr,g),O(Br,_),O(jr,y),O(Mr,b),O(Kr,T),O(Gr,te),O(Wr,ne),O(Vr,S),O(Hr,w),O(Ur,re),d(E))if(E.length){let t=e.exposed||(e.exposed={});E.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||(e.exposed={});ee&&e.render===r&&(e.render=ee),ie!=null&&(e.inheritAttrs=ie),ae&&(e.components=ae),D&&(e.directives=D),re&&wr(e)}function fi(e,t,n=r){d(e)&&(e=bi(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?Bn(r.from||n,r.default,!0):Bn(r.from||n):Bn(r),P(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function pi(e,t,n){F(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function mi(e,t,n,r){let i=r.includes(`.`)?Yn(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&Kn(i,n)}else if(h(e))Kn(i,e.bind(n));else if(v(e))if(d(e))e.forEach(e=>mi(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&Kn(i,r,e)}}function hi(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>gi(c,e,o,!0)),gi(c,t,o)),v(t)&&a.set(t,c),c}function gi(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&gi(e,a,n,!0),i&&i.forEach(t=>gi(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=_i[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var _i={data:vi,props:Si,emits:Si,methods:xi,computed:xi,beforeCreate:B,created:B,beforeMount:B,mounted:B,beforeUpdate:B,updated:B,beforeDestroy:B,beforeUnmount:B,destroyed:B,unmounted:B,activated:B,deactivated:B,errorCaptured:B,serverPrefetch:B,components:xi,directives:xi,watch:Ci,provide:vi,inject:yi};function vi(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function yi(e,t){return xi(bi(e),bi(t))}function bi(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function B(e,t){return e?[...new Set([].concat(e,t))]:t}function xi(e,t){return e?s(Object.create(null),e,t):t}function Si(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),ci(e),ci(t??{})):t}function Ci(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=B(e[r],t[r]);return n}function wi(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var Ti=0;function Ei(e,t){return function(n,r=null){h(n)||(n=s({},n)),r!=null&&!v(r)&&(r=null);let i=wi(),a=new WeakSet,o=[],c=!1,l=i.app={_uid:Ti++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:fo,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&h(e.install)?(a.add(e),e.install(l,...t)):h(e)&&(a.add(e),e(l,...t))),l},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),l},component(e,t){return t?(i.components[e]=t,l):i.components[e]},directive(e,t){return t?(i.directives[e]=t,l):i.directives[e]},mount(a,o,s){if(!c){let u=l._ceVNode||G(n,r);return u.appContext=i,s===!0?s=`svg`:s===!1&&(s=void 0),o&&t?t(u,a):e(u,a,s),c=!0,l._container=a,a.__vue_app__=l,oo(u.component)}},onUnmount(e){o.push(e)},unmount(){c&&(F(o,l._instance,16),e(null,l._container),delete l._container.__vue_app__)},provide(e,t){return i.provides[e]=t,l},runWithContext(e){let t=Di;Di=l;try{return e()}finally{Di=t}}};return l}}var Di=null;function Oi(e,n,r=t){let i=Ga(),a=T(n),o=E(n),s=ki(e,a),c=rn((s,c)=>{let l,u=t,d;return Gn(()=>{let t=e[a];D(l,t)&&(l=t,c())}),{get(){return s(),r.get?r.get(l):l},set(e){let s=r.set?r.set(e):e;if(!D(s,l)&&!(u!==t&&D(e,u)))return;let f=i.vnode.props,p=!!(f&&(n in f||a in f||o in f)&&(`onUpdate:${n}`in f||`onUpdate:${a}`in f||`onUpdate:${o}`in f));p||(l=e,c()),i.emit(`update:${n}`,s),D(e,u)&&(D(e,s)&&!D(s,d)||p&&u!==t&&!D(s,l))&&c(),u=e,d=s}}});return c[Symbol.iterator]=()=>{let e=0;return{next(){return e<2?{value:e++?s||t:c,done:!1}:{done:!0}}}},c}var ki=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${T(t)}Modifiers`]||e[`${E(t)}Modifiers`];function Ai(e,n,...r){if(e.isUnmounted)return;let i=e.vnode.props||t,a=r,o=n.startsWith(`update:`),s=o&&ki(i,n.slice(7));s&&(s.trim&&(a=r.map(e=>g(e)?e.trim():e)),s.number&&(a=r.map(se)));let c,l=i[c=ae(n)]||i[c=ae(T(n))];!l&&o&&(l=i[c=ae(E(n))]),l&&F(l,e,6,a);let u=i[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,F(u,e,6,a)}}var ji=new WeakMap;function Mi(e,t,n=!1){let r=n?ji:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=Mi(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function Ni(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,E(t))||u(e,t))}function Pi(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=Fn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=La(u.call(t,e,d,f,m,p,h)),y=c}else{let e=t;v=La(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:Fi(c)}}catch(t){ya.length=0,_n(t,e,1),v=G(U)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=Ii(y,a)),b=Pa(b,y,!1,!0))}return n.dirs&&(b=Pa(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&xr(b,n.transition),v=b,Fn(_),v}var Fi=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||(t={}))[n]=e[n]);return t},Ii=(e,t)=>{let n={};for(let r in e)(!o(r)||!(r.slice(9)in t))&&(n[r]=e[r]);return n};function Li(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?Ri(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(zi(o,r,n)&&!Ni(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||Ri(r,o,l):!!o;return!1}function Ri(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(zi(t,e,a)&&!Ni(n,a))return!0}return!1}function zi(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!Se(r,i):r!==i}function Bi({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var Vi={},Hi=()=>Object.create(Vi),Ui=e=>Object.getPrototypeOf(e)===Vi;function Wi(e,t,n,r=!1){let i={},a=Hi();e.propsDefaults=Object.create(null),Ki(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:Bt(i):e.type.props?i:a,e.attrs=a}function Gi(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=N(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(Ni(e.emitsOptions,o))continue;let d=t[o];if(c)if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=T(o);i[t]=qi(c,s,t,d,e,!1)}else d!==a[o]&&(a[o]=d,l=!0)}}}else{Ki(e,t,i,a)&&(l=!0);let r;for(let a in s)(!t||!u(t,a)&&((r=E(a))===a||!u(t,r)))&&(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=qi(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)(!t||!u(t,e))&&(delete a[e],l=!0)}l&&it(e.attrs,`set`,``)}function Ki(e,n,r,i){let[a,o]=e.propsOptions,s=!1,c;if(n)for(let t in n){if(ee(t))continue;let l=n[t],d;a&&u(a,d=T(t))?!o||!o.includes(d)?r[d]=l:(c||(c={}))[d]=l:Ni(e.emitsOptions,t)||(!(t in i)||l!==i[t])&&(i[t]=l,s=!0)}if(o){let n=N(r),i=c||t;for(let t=0;t<o.length;t++){let s=o[t];r[s]=qi(a,n,s,i[s],e,!u(i,s))}}return s}function qi(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=Ja(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===E(n))&&(r=!0))}return r}var Ji=new WeakMap;function Yi(e,r,i=!1){let a=i?Ji:r.propsCache,o=a.get(e);if(o)return o;let c=e.props,l={},f=[],p=!1;if(!h(e)){let t=e=>{p=!0;let[t,n]=Yi(e,r,!0);s(l,t),n&&f.push(...n)};!i&&r.mixins.length&&r.mixins.forEach(t),e.extends&&t(e.extends),e.mixins&&e.mixins.forEach(t)}if(!c&&!p)return v(e)&&a.set(e,n),n;if(d(c))for(let e=0;e<c.length;e++){let n=T(c[e]);Xi(n)&&(l[n]=t)}else if(c)for(let e in c){let t=T(e);if(Xi(t)){let n=c[e],r=l[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,a=!1,o=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=h(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||u(r,`default`))&&f.push(t)}}let m=[l,f];return v(e)&&a.set(e,m),m}function Xi(e){return e[0]!==`$`&&!ee(e)}var Zi=e=>e===`_`||e===`_ctx`||e===`$stable`,Qi=e=>d(e)?e.map(La):[La(e)],$i=(e,t,n)=>{if(t._n)return t;let r=In((...e)=>Qi(t(...e)),n);return r._c=!1,r},ea=(e,t,n)=>{let r=e._ctx;for(let n in e){if(Zi(n))continue;let i=e[n];if(h(i))t[n]=$i(n,i,r);else if(i!=null){let e=Qi(i);t[n]=()=>e}}},ta=(e,t)=>{let n=Qi(t);e.slots.default=()=>n},na=(e,t,n)=>{for(let r in t)(n||!Zi(r))&&(e[r]=t[r])},ra=(e,t,n)=>{let r=e.slots=Hi();if(e.vnode.shapeFlag&32){let e=t._;e?(na(r,t,n),n&&O(r,`_`,e,!0)):ea(t,r)}else t&&ta(e,t)},ia=(e,n,r)=>{let{vnode:i,slots:a}=e,o=!0,s=t;if(i.shapeFlag&32){let e=n._;e?r&&e===1?o=!1:na(a,n,r):(o=!n.$stable,ea(n,a)),s=n}else n&&(ta(e,n),s={default:1});if(o)for(let e in a)!Zi(e)&&s[e]==null&&delete a[e]},V=ga;function aa(e){return oa(e)}function oa(e,i){let a=ue();a.__VUE__=!0;let{insert:o,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=r,insertStaticContent:_}=e,v=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!Oa(e,t)&&(r=be(e),he(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case _a:y(e,t,n,r);break;case U:b(e,t,n,r);break;case va:e??x(t,n,r,o);break;case H:ae(e,t,n,r,i,a,o,s,c);break;default:d&1?w(e,t,n,r,i,a,o,s,c):d&6?D(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,Ce)}u!=null&&i?Dr(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&Dr(e.ref,null,a,e,!0)},y=(e,t,n,r)=>{if(e==null)o(t.el=u(t.children),n,r);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,r)=>{e==null?o(t.el=d(t.children||``),n,r):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,r)=>{let i;for(;e&&e!==t;)i=h(e),o(e,n,r),e=i;o(t,n,r)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)te(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),re(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},te=(e,t,n,r,i,a,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,a,m&&m.is,m),h&8?p(d,e.children):h&16&&T(e.children,d,null,r,i,sa(e,a),s,u),_&&Rn(e,null,r,`created`),ne(d,e,e.scopeId,s,r),m){for(let e in m)e!==`value`&&!ee(e)&&c(d,e,null,m[e],a,r);`value`in m&&c(d,`value`,null,m.value,a),(f=m.onVnodeBeforeMount)&&Va(f,r,e)}_&&Rn(e,null,r,`beforeMount`);let v=la(i,g);v&&g.beforeEnter(d),o(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&V(()=>{try{f&&Va(f,r,e),v&&g.enter(d),_&&Rn(e,null,r,`mounted`)}finally{}},i)},ne=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||ha(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;ne(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},T=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?Ra(e[l]):La(e[l]);v(null,c,t,n,r,i,a,o,s)}},re=(e,n,r,i,a,o,s)=>{let l=n.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=n;u|=e.patchFlag&16;let m=e.props||t,h=n.props||t,g;if(r&&ca(r,!1),(g=h.onVnodeBeforeUpdate)&&Va(g,r,n,e),f&&Rn(n,e,r,`beforeUpdate`),r&&ca(r,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?E(e.dynamicChildren,d,l,r,i,sa(n,a),o):s||de(e,n,l,null,r,i,sa(n,a),o,!1),u>0){if(u&16)ie(l,m,h,r,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=n.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t],i=m[n],o=h[n];(o!==i||n===`value`)&&c(l,n,i,o,a,r)}}u&1&&e.children!==n.children&&p(l,n.children)}else!s&&d==null&&ie(l,m,h,r,a);((g=h.onVnodeUpdated)||f)&&V(()=>{g&&Va(g,r,n,e),f&&Rn(n,e,r,`updated`)},i)},E=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el&&(c.type===H||!Oa(c,l)||c.shapeFlag&198)?m(c.el):n;v(c,l,u,null,r,i,a,o,!0)}},ie=(e,n,r,i,a)=>{if(n!==r){if(n!==t)for(let t in n)!ee(t)&&!(t in r)&&c(e,t,n[t],null,a,i);for(let t in r){if(ee(t))continue;let o=r[t],s=n[t];o!==s&&t!==`value`&&c(e,t,s,o,a,i)}`value`in r&&c(e,`value`,n.value,r.value,a)}},ae=(e,t,n,r,i,a,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(o(d,n,r),o(f,n,r),T(t.children||[],n,f,i,a,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(E(e.dynamicChildren,m,n,i,a,s,c),(t.key!=null||i&&t===i.subTree)&&ua(e,t,!0)):de(e,t,n,f,i,a,s,c,l)},D=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):O(t,n,r,i,a,o,c):se(e,t,c)},O=(e,t,n,r,i,a,o)=>{let s=e.component=Wa(e,r,i);if(Ar(e)&&(s.ctx.renderer=Ce),Qa(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,ce,o),!e.el){let r=s.subTree=G(U);b(null,r,t,n),e.placeholder=r.el}}else ce(s,e,t,n,i,a,o)},se=(e,t,n)=>{let r=t.component=e.component;if(Li(e,t,n))if(r.asyncDep&&!r.asyncResolved){le(r,t,n);return}else r.next=t,r.update();else t.el=e.el,r.vnode=t},ce=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=fa(e);if(n){t&&(t.el=c.el,le(e,t,o)),n.asyncDep.then(()=>{V(()=>{e.isUnmounted||l()},i)});return}}let u=t,d;ca(e,!1),t?(t.el=c.el,le(e,t,o)):t=c,n&&oe(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&Va(d,s,t,c),ca(e,!0);let f=Pi(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el),be(p),e,i,a),t.el=f.el,u===null&&Bi(e,f.el),r&&V(r,i),(d=t.props&&t.props.onVnodeUpdated)&&V(()=>Va(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=kr(t);if(ca(e,!1),l&&oe(l),!m&&(o=c&&c.onVnodeBeforeMount)&&Va(o,d,t),ca(e,!0),s&&Te){let t=()=>{e.subTree=Pi(e),Te(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=Pi(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&V(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;V(()=>Va(o,d,e),i)}(t.shapeFlag&256||d&&kr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&V(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Me(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>Dn(u),ca(e,!0),l()},le=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,Gi(e,t.props,r,n),ia(e,t.children,n),qe(),An(e),Je()},de=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){pe(l,d,n,r,i,a,o,s,c);return}if(f&256){fe(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&ye(l,i,a),d!==l&&p(n,d)):u&16?m&16?pe(l,d,n,r,i,a,o,s,c):ye(l,i,a,!0):(u&8&&p(n,``),m&16&&T(d,n,r,i,a,o,s,c))},fe=(e,t,r,i,a,o,s,c,l)=>{e=e||n,t=t||n;let u=e.length,d=t.length,f=Math.min(u,d),p;for(p=0;p<f;p++){let n=t[p]=l?Ra(t[p]):La(t[p]);v(e[p],n,r,null,a,o,s,c,l)}u>d?ye(e,a,o,!0,!1,f):T(t,r,i,a,o,s,c,l,f)},pe=(e,t,r,i,a,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let n=e[u],i=t[u]=l?Ra(t[u]):La(t[u]);if(Oa(n,i))v(n,i,r,null,a,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let n=e[f],i=t[p]=l?Ra(t[p]):La(t[p]);if(Oa(n,i))v(n,i,r,null,a,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,n=e<d?t[e].el:i;for(;u<=p;)v(null,t[u]=l?Ra(t[u]):La(t[u]),r,n,a,o,s,c,l),u++}}else if(u>p)for(;u<=f;)he(e[u],a,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?Ra(t[u]):La(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let n=e[u];if(y>=b){he(n,a,o,!0);continue}let i;if(n.key!=null)i=g.get(n.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&Oa(n,t[_])){i=_;break}i===void 0?he(n,a,o,!0):(C[i-h]=u+1,i>=S?S=i:x=!0,v(n,t[i],r,null,a,o,s,c,l),y++)}let w=x?da(C):n;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,n=t[e],f=t[e+1],p=e+1<d?f.el||ma(f):i;C[u]===0?v(null,n,r,p,a,o,s,c,l):x&&(_<0||u!==w[_]?me(n,r,p,2):_--)}}},me=(e,t,n,r,i=null)=>{let{el:a,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6){me(e.component.subTree,t,n,r);return}if(d&128){e.suspense.move(t,n,r);return}if(d&64){c.move(e,t,n,Ce);return}if(c===H){o(a,t,n);for(let e=0;e<u.length;e++)me(u[e],t,n,r);o(e.anchor,t,n);return}if(c===va){S(e,t,n);return}if(r!==2&&d&1&&l)if(r===0)l.persisted&&!a[R]?o(a,t,n):(l.beforeEnter(a),o(a,t,n),V(()=>l.enter(a),i));else{let{leave:r,delayLeave:i,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(a):o(a,t,n)},d=()=>{let e=a._isLeaving||!!a[R];a._isLeaving&&a[R](!0),l.persisted&&!e?u():r(a,()=>{u(),c&&c()})};i?i(a,u,d):d()}else o(a,t,n)},he=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if(d===-2&&(i=!1),s!=null&&(qe(),Dr(s,null,n,e,!0),Je()),p!=null&&(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let h=u&1&&f,g=!kr(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&Va(_,t,e),u&6)ve(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Rn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,Ce,r):l&&!l.hasOnce&&(a!==H||d>0&&d&64)?ye(l,t,n,!1,!0):(a===H&&d&384||!i&&u&16)&&ye(c,t,n),r&&ge(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&V(()=>{_&&Va(_,t,e),h&&Rn(e,null,t,`unmounted`),v&&(e.el=null)},n)},ge=e=>{let{type:t,el:n,anchor:r,transition:i}=e;if(t===H){_e(n,r);return}if(t===va){C(e);return}let a=()=>{s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(e.shapeFlag&1&&i&&!i.persisted){let{leave:t,delayLeave:r}=i,o=()=>t(n,a);r?r(e.el,a,o):o()}else a()},_e=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},ve=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;pa(c),pa(l),r&&oe(r),i.stop(),a&&(a.flags|=8,he(o,e,t,n)),s&&V(s,t),V(()=>{e.isUnmounted=!0},t)},ye=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)he(e[o],t,n,r,i)},be=e=>{if(e.shapeFlag&6)return be(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[Zn];return n?h(n):t},xe=!1,Se=(e,t,n)=>{let r;e==null?t._vnode&&(he(t._vnode,null,null,!0),r=t._vnode.component):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e,xe||(xe=!0,An(r),jn(),xe=!1)},Ce={p:v,um:he,m:me,r:ge,mt:O,mc:T,pc:de,pbc:E,n:be,o:e},we,Te;return i&&([we,Te]=i(Ce)),{render:Se,hydrate:we,createApp:Ei(Se,we)}}function sa({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function ca({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function la(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function ua(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=Ra(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&ua(t,a)),a.type===_a&&(a.patchFlag===-1&&(a=i[e]=Ra(a)),a.el=t.el),a.type===U&&!a.el&&(a.el=t.el)}}function da(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function fa(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:fa(t)}function pa(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function ma(e){if(e.placeholder)return e.placeholder;let t=e.component;return t?ma(t.subTree):null}var ha=e=>e.__isSuspense;function ga(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):kn(e)}var H=Symbol.for(`v-fgt`),_a=Symbol.for(`v-txt`),U=Symbol.for(`v-cmt`),va=Symbol.for(`v-stc`),ya=[],W=null;function ba(e=!1){ya.push(W=e?null:[])}function xa(){ya.pop(),W=ya[ya.length-1]||null}var Sa=1;function Ca(e,t=!1){Sa+=e,e<0&&W&&t&&(W.hasOnce=!0)}function wa(e){return e.dynamicChildren=Sa>0?W||n:null,xa(),Sa>0&&W&&W.push(e),e}function Ta(e,t,n,r,i,a){return wa(ja(e,t,n,r,i,a,!0))}function Ea(e,t,n,r,i){return wa(G(e,t,n,r,i,!0))}function Da(e){return e?e.__v_isVNode===!0:!1}function Oa(e,t){return e.type===t.type&&e.key===t.key}var ka=({key:e})=>e??null,Aa=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||P(e)||h(e)?{i:L,r:e,k:t,f:!!n}:e);function ja(e,t=null,n=null,r=0,i=null,a=e===H?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&ka(t),ref:t&&Aa(t),scopeId:Pn,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:L};return s?(za(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),Sa>0&&!o&&W&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&W.push(c),c}var G=Ma;function Ma(e,t=null,n=null,r=0,i=null,a=!1){if((!e||e===Xr)&&(e=U),Da(e)){let r=Pa(e,t,!0);return n&&za(r,n),Sa>0&&!a&&W&&(r.shapeFlag&6?W[W.indexOf(e)]=r:W.push(r)),r.patchFlag=-2,r}if(co(e)&&(e=e.__vccOpts),t){t=Na(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=ge(e)),v(n)&&(Gt(n)&&!d(n)&&(n=s({},n)),t.style=de(n))}let o=g(e)?1:ha(e)?128:Qn(e)?64:v(e)?4:h(e)?2:0;return ja(e,t,n,r,i,o,a,!0)}function Na(e){return e?Gt(e)||Ui(e)?s({},e):e:null}function Pa(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?Ba(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&ka(l),ref:t&&t.ref?n&&a?d(a)?a.concat(Aa(t)):[a,Aa(t)]:Aa(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==H?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&Pa(e.ssContent),ssFallback:e.ssFallback&&Pa(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce};return c&&r&&xr(u,c.clone(u)),u}function Fa(e=` `,t=0){return G(_a,null,e,t)}function Ia(e=``,t=!1){return t?(ba(),Ea(U,null,e)):G(U,null,e)}function La(e){return e==null||typeof e==`boolean`?G(U):d(e)?G(H,null,e.slice()):Da(e)?Ra(e):G(_a,null,String(e))}function Ra(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:Pa(e)}function za(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`)if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),za(e,n()),n._c&&(n._d=!0));return}else{n=32;let r=t._;!r&&!Ui(t)?t._ctx=L:r===3&&L&&(L.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(h(t)){if(r&65){za(e,{default:t});return}t={default:t,_ctx:L},n=32}else t=String(t),r&64?(n=16,t=[Fa(t)]):n=8;e.children=t,e.shapeFlag|=n}function Ba(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=ge([t.class,r.class]));else if(e===`style`)t.style=de([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function Va(e,t,n,r=null){F(e,t,7,[n,r])}var Ha=wi(),Ua=0;function Wa(e,n,r){let i=e.type,a=(n?n.appContext:e.appContext)||Ha,o={uid:Ua++,vnode:e,type:i,parent:n,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new De(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:n?n.provides:Object.create(a.provides),ids:n?n.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Yi(i,a),emitsOptions:Mi(i,a),emit:null,emitted:null,propsDefaults:t,inheritAttrs:i.inheritAttrs,ctx:t,data:t,props:t,attrs:t,slots:t,refs:t,setupState:t,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=n?n.root:o,o.emit=Ai.bind(null,o),e.ce&&e.ce(o),o}var K=null,Ga=()=>K||L,Ka,qa;{let e=ue(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};Ka=t(`__VUE_INSTANCE_SETTERS__`,e=>K=e),qa=t(`__VUE_SSR_SETTERS__`,e=>Za=e)}var Ja=e=>{let t=K;return Ka(e),e.scope.on(),()=>{e.scope.off(),Ka(t)}},Ya=()=>{K&&K.scope.off(),Ka(null)};function Xa(e){return e.vnode.shapeFlag&4}var Za=!1;function Qa(e,t=!1,n=!1){t&&qa(t);let{props:r,children:i}=e.vnode,a=Xa(e);Wi(e,r,a,t),ra(e,i,n||t);let o=a?$a(e,t):void 0;return t&&qa(!1),o}function $a(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,si);let{setup:r}=n;if(r){qe();let n=e.setupContext=r.length>1?ao(e):null,i=Ja(e),a=gn(r,e,0,[e.props,n]),o=y(a);if(Je(),i(),(o||e.sp)&&!kr(e)&&wr(e),o){if(a.then(Ya,Ya),t)return a.then(n=>{eo(e,n,t)}).catch(t=>{_n(t,e,0)});e.asyncDep=a}else eo(e,a,t)}else ro(e,t)}function eo(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=tn(t)),ro(e,n)}var to,no;function ro(e,t,n){let i=e.type;if(!e.render){if(!t&&to&&!i.render){let t=i.template||hi(e).template;if(t){let{isCustomElement:n,compilerOptions:r}=e.appContext.config,{delimiters:a,compilerOptions:o}=i;i.render=to(t,s(s({isCustomElement:n,delimiters:a},r),o))}}e.render=i.render||r,no&&no(e)}{let t=Ja(e);qe();try{di(e)}finally{Je(),t()}}}var io={get(e,t){return j(e,`get`,``),e[t]}};function ao(e){return{attrs:new Proxy(e.attrs,io),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function oo(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(tn(Kt(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in ai)return ai[n](e)},has(e,t){return t in e||t in ai}})):e.proxy}function so(e,t=!0){return h(e)?e.displayName||e.name:e.name||t&&e.__name}function co(e){return h(e)&&`__vccOpts`in e}var lo=(e,t)=>ln(e,t,Za);function uo(e,t,n){try{Ca(-1);let r=arguments.length;return r===2?v(t)&&!d(t)?Da(t)?G(e,null,[t]):G(e,t):G(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&Da(n)&&(n=[n]),G(e,t,n))}finally{Ca(1)}}var fo=`3.5.40`,po=void 0,mo=typeof window<`u`&&window.trustedTypes;if(mo)try{po=mo.createPolicy(`vue`,{createHTML:e=>e})}catch{}var ho=po?e=>po.createHTML(e):e=>e,go=`http://www.w3.org/2000/svg`,_o=`http://www.w3.org/1998/Math/MathML`,vo=typeof document<`u`?document:null,yo=vo&&vo.createElement(`template`),bo={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?vo.createElementNS(go,e):t===`mathml`?vo.createElementNS(_o,e):n?vo.createElement(e,{is:n}):vo.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>vo.createTextNode(e),createComment:e=>vo.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>vo.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),!(i===a||!(i=i.nextSibling)););else{yo.innerHTML=ho(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=yo.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},xo=`transition`,So=`animation`,Co=Symbol(`_vtc`),wo={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},To=s({},fr,wo),Eo=(e=>(e.displayName=`Transition`,e.props=To,e))((e,{slots:t})=>uo(gr,ko(e),t)),Do=(e,t=[])=>{d(e)?e.forEach(e=>e(...t)):e&&e(...t)},Oo=e=>e?d(e)?e.some(e=>e.length>1):e.length>1:!1;function ko(e){let t={};for(let n in e)n in wo||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:c=`${n}-enter-to`,appearFromClass:l=a,appearActiveClass:u=o,appearToClass:d=c,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=e,h=Ao(i),g=h&&h[0],_=h&&h[1],{onBeforeEnter:v,onEnter:y,onEnterCancelled:b,onLeave:x,onLeaveCancelled:S,onBeforeAppear:C=v,onAppear:w=y,onAppearCancelled:ee=b}=t,te=(e,t,n,r)=>{e._enterCancelled=r,No(e,t?d:c),No(e,t?u:o),n&&n()},ne=(e,t)=>{e._isLeaving=!1,No(e,f),No(e,m),No(e,p),t&&t()},T=e=>(t,n)=>{let i=e?w:y,o=()=>te(t,e,n);Do(i,[t,o]),Po(()=>{No(t,e?l:a),Mo(t,e?d:c),Oo(i)||Io(t,r,g,o)})};return s(t,{onBeforeEnter(e){Do(v,[e]),Mo(e,a),Mo(e,o)},onBeforeAppear(e){Do(C,[e]),Mo(e,l),Mo(e,u)},onEnter:T(!1),onAppear:T(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>ne(e,t);Mo(e,f),e._enterCancelled?(Mo(e,p),Bo(e)):(Bo(e),Mo(e,p)),Po(()=>{e._isLeaving&&(No(e,f),Mo(e,m),Oo(x)||Io(e,r,_,n))}),Do(x,[e,n])},onEnterCancelled(e){te(e,!1,void 0,!0),Do(b,[e])},onAppearCancelled(e){te(e,!0,void 0,!0),Do(ee,[e])},onLeaveCancelled(e){ne(e),Do(S,[e])}})}function Ao(e){if(e==null)return null;if(v(e))return[jo(e.enter),jo(e.leave)];{let t=jo(e);return[t,t]}}function jo(e){return ce(e)}function Mo(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[Co]||(e[Co]=new Set)).add(t)}function No(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[Co];n&&(n.delete(t),n.size||(e[Co]=void 0))}function Po(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var Fo=0;function Io(e,t,n,r){let i=e._endId=++Fo,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=Lo(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function Lo(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${xo}Delay`),a=r(`${xo}Duration`),o=Ro(i,a),s=r(`${So}Delay`),c=r(`${So}Duration`),l=Ro(s,c),u=null,d=0,f=0;t===xo?o>0&&(u=xo,d=o,f=a.length):t===So?l>0&&(u=So,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?xo:So:null,f=u?u===xo?a.length:c.length:0);let p=u===xo&&/\b(?:transform|all)(?:,|$)/.test(r(`${xo}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function Ro(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>zo(t)+zo(e[n])))}function zo(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function Bo(e){return(e?e.ownerDocument:document).body.offsetHeight}function Vo(e,t,n){let r=e[Co];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var Ho=Symbol(`_vod`),Uo=Symbol(`_vsh`),Wo=Symbol(``),Go=/(?:^|;)\s*display\s*:/;function Ko(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t)if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??Jo(r,t,``)}else for(let e in t)n[e]??Jo(r,e,``);for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?Jo(r,i,``):Qo(e,i,!g(t)&&t?t[i]:void 0,o)||Jo(r,i,o)}}else if(i){if(t!==n){let e=r[Wo];e&&(n+=`;`+e),r.cssText=n,a=Go.test(n)}}else t&&e.removeAttribute(`style`);Ho in e&&(e[Ho]=a?r.display:``,e[Uo]&&(r.display=`none`))}var qo=/\s*!important$/;function Jo(e,t,n){if(d(n))n.forEach(n=>Jo(e,t,n));else if(n??(n=``),t.startsWith(`--`))e.setProperty(t,n);else{let r=Zo(e,t);qo.test(n)?e.setProperty(E(r),n.replace(qo,``),`important`):e[r]=n}}var Yo=[`Webkit`,`Moz`,`ms`],Xo={};function Zo(e,t){let n=Xo[t];if(n)return n;let r=T(t);if(r!==`filter`&&r in e)return Xo[t]=r;r=ie(r);for(let n=0;n<Yo.length;n++){let i=Yo[n]+r;if(i in e)return Xo[t]=i}return t}function Qo(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var $o=`http://www.w3.org/1999/xlink`;function es(e,t,n,r,i,a=ye(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS($o,t.slice(6,t.length)):e.setAttributeNS($o,t,n):n==null||a&&!be(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function ts(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?ho(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);(r!==i||!(`_value`in e))&&(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=be(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function ns(e,t,n,r){e.addEventListener(t,n,r)}function rs(e,t,n,r){e.removeEventListener(t,n,r)}var is=Symbol(`_vei`);function as(e,t,n,r,i=null){let a=e[is]||(e[is]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=cs(t);r?ns(e,n,a[t]=fs(r,i),s):o&&(rs(e,n,o,s),a[t]=void 0)}}var os=/(Once|Passive|Capture)$/,ss=/^on:?(?:Once|Passive|Capture)$/;function cs(e){let t,n;for(;(n=e.match(os))&&!ss.test(e);)t||(t={}),e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):E(e.slice(2)),t]}var ls=0,us=Promise.resolve(),ds=()=>ls||(us.then(()=>ls=0),ls=Date.now());function fs(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&F(e,t,5,a)}}else F(r,t,5,[e])};return n.value=e,n.attached=ds(),n}var ps=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,ms=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?Vo(e,r,c):t===`style`?Ko(e,n,r):a(t)?o(t)||as(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),!0):t[0]===`^`?(t=t.slice(1),!1):hs(e,t,r,c))?(ts(e,t,r),!e.tagName.includes(`-`)&&(t===`value`||t===`checked`||t===`selected`)&&es(e,t,r,c,s,t!==`value`)):e._isVueCE&&(gs(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?ts(e,T(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),es(e,t,r,c))};function hs(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&ps(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return ps(t)&&g(n)?!1:t in e}function gs(e,t){let n=e._def.props;if(!n)return!1;let r=T(t);return Array.isArray(n)?n.some(e=>T(e)===r):Object.keys(n).some(e=>T(e)===r)}var _s=new WeakMap,vs=new WeakMap,ys=Symbol(`_moveCb`),bs=Symbol(`_enterCb`),xs=(e=>(delete e.props.mode,e))({name:`TransitionGroup`,props:s({},To,{tag:String,moveClass:String}),setup(e,{slots:t}){let n=Ga(),r=dr(),i,a;return Br(()=>{if(!i.length)return;let t=e.moveClass||`${e.name||`v`}-move`;if(!Es(i[0].el,n.vnode.el,t)){i=[];return}i.forEach(Ss),i.forEach(Cs);let r=i.filter(ws);Bo(n.vnode.el),r.forEach(e=>{let n=e.el,r=n.style;Mo(n,t),r.transform=r.webkitTransform=r.transitionDuration=``;let i=n[ys]=e=>{e&&e.target!==n||(!e||e.propertyName.endsWith(`transform`))&&(n.removeEventListener(`transitionend`,i),n[ys]=null,No(n,t))};n.addEventListener(`transitionend`,i)}),i=[]}),()=>{let o=N(e),s=ko(o),c=o.tag||H;if(i=[],a)for(let e=0;e<a.length;e++){let t=a[e];t.el&&t.el instanceof Element&&!t.el[Uo]&&(i.push(t),xr(t,vr(t,s,r,n)),_s.set(t,Ts(t.el)))}a=t.default?Sr(t.default()):[];for(let e=0;e<a.length;e++){let t=a[e];t.key!=null&&xr(t,vr(t,s,r,n))}return G(c,null,a)}}});function Ss(e){let t=e.el;t[ys]&&t[ys](),t[bs]&&t[bs]()}function Cs(e){vs.set(e,Ts(e.el))}function ws(e){let t=_s.get(e),n=vs.get(e),r=t.left-n.left,i=t.top-n.top;if(r||i){let t=e.el,n=t.style,a=t.getBoundingClientRect(),o=1,s=1;return t.offsetWidth&&(o=a.width/t.offsetWidth),t.offsetHeight&&(s=a.height/t.offsetHeight),(!Number.isFinite(o)||o===0)&&(o=1),(!Number.isFinite(s)||s===0)&&(s=1),Math.abs(o-1)<.01&&(o=1),Math.abs(s-1)<.01&&(s=1),n.transform=n.webkitTransform=`translate(${r/o}px,${i/s}px)`,n.transitionDuration=`0s`,e}}function Ts(e){let t=e.getBoundingClientRect();return{left:t.left,top:t.top}}function Es(e,t,n){let r=e.cloneNode(),i=e[Co];i&&i.forEach(e=>{e.split(/\s+/).forEach(e=>e&&r.classList.remove(e))}),n.split(/\s+/).forEach(e=>e&&r.classList.add(e)),r.style.display=`none`;let a=t.nodeType===1?t:t.parentNode;a.appendChild(r);let{hasTransform:o}=Lo(r);return a.removeChild(r),o}var Ds=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>oe(t,e):t};function Os(e){e.target.composing=!0}function ks(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var As=Symbol(`_assign`);function js(e,t,n){return t&&(e=e.trim()),n&&(e=se(e)),e}var Ms={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e[As]=Ds(i);let a=r||i.props&&i.props.type===`number`;ns(e,t?`change`:`input`,t=>{t.target.composing||e[As](js(e.value,n,a))}),(n||a)&&ns(e,`change`,()=>{e.value=js(e.value,n,a)}),t||(ns(e,`compositionstart`,Os),ns(e,`compositionend`,ks),ns(e,`change`,ks))},mounted(e,{value:t}){e.value=t??``},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[As]=Ds(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?se(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},Ns=[`ctrl`,`shift`,`alt`,`meta`],Ps={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>Ns.some(n=>e[`${n}Key`]&&!t.includes(n))},Fs=(e,t)=>{if(!e)return e;let n=e._withMods||(e._withMods={}),r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=Ps[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},Is={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},Ls=(e,t)=>{let n=e._withKeys||(e._withKeys={}),r=t.join(`.`);return n[r]||(n[r]=(n=>{if(!(`key`in n))return;let r=E(n.key);if(t.some(e=>e===r||Is[e]===r))return e(n)}))},Rs=s({patchProp:ms},bo),zs;function Bs(){return zs||(zs=aa(Rs))}var Vs=((...e)=>{Bs().render(...e)}),Hs=((...e)=>{let t=Bs().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=Ws(e);if(!r)return;let i=t._component;!h(i)&&!i.render&&!i.template&&(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,Us(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function Us(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function Ws(e){return g(e)?document.querySelector(e):e}function Gs(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function Ks(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&Gs(e.default)}var qs=Object.assign;function Js(e,t){let n={};for(let r in t){let i=t[r];n[r]=Xs(i)?i.map(e):e(i)}return n}var Ys=()=>{},Xs=Array.isArray;function Zs(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var Qs=Symbol(``);function $s(e,t){return qs(Error(),{type:e,[Qs]:!0},t)}function ec(e,t){return e instanceof Error&&Qs in e&&(t==null||!!(e.type&t))}var tc=Symbol(``),nc=Symbol(``),rc=Symbol(``),ic=Symbol(``),ac=Symbol(``);function oc(){return Bn(rc)}function sc(e){return Bn(ic)}var cc=`M5.84,9.59L11.5,15.25L17.16,9.59L16.45,8.89L11.5,13.84L6.55,8.89L5.84,9.59Z`,lc=`M8.59,18.16L14.25,12.5L8.59,6.84L7.89,7.55L12.84,12.5L7.89,17.45L8.59,18.16Z`,uc=`M6,4H16.59L20,7.41V18C20,19.66 18.66,21 17,21H6C4.34,21 3,19.66 3,18V7C3,5.34 4.34,4 6,4M6,5C4.9,5 4,5.9 4,7V18C4,19.1 4.9,20 6,20H17C18.1,20 19,19.1 19,18V7.91L16.09,5H15V9L15,10H6V9L6,5M7,5V9H14V5H7M12,12C13.66,12 15,13.34 15,15C15,16.66 13.66,18 12,18C10.34,18 9,16.66 9,15C9,13.34 10.34,12 12,12M12,13C10.9,13 10,13.9 10,15C10,16.1 10.9,17 12,17C13.1,17 14,16.1 14,15C14,13.9 13.1,13 12,13Z`,dc=`M18,19C18,20.66 16.66,22 15,22H8C6.34,22 5,20.66 5,19V7H4V4H8.5L9.5,3H13.5L14.5,4H19V7H18V19M6,7V19C6,20.1 6.9,21 8,21H15C16.1,21 17,20.1 17,19V7H6M18,6V5H14L13,4H10L9,5H5V6H18M8,9H9V19H8V9M14,9H15V19H14V9Z`,fc=`M15,11C13.34,11 12,9.66 12,8V4H8C6.9,4 6,4.9 6,6V19C6,20.1 6.9,21 8,21H17C18.1,21 19,20.1 19,19V11H15M13,8C13,9.1 13.9,10 15,10H18.59L13,4.41V8M8,3H13L20,10V19C20,20.66 18.66,22 17,22H8C6.34,22 5,20.66 5,19V6C5,4.34 6.34,3 8,3M8,24C5.24,24 3,21.76 3,19V7H4V19C4,21.21 5.79,23 8,23H16V24H8Z`,pc=`M9.5,4C13.09,4 16,6.91 16,10.5C16,12.12 15.41,13.6 14.43,14.73L20.08,20.38L19.37,21.09L13.72,15.44C12.59,16.41 11.11,17 9.5,17C5.91,17 3,14.09 3,10.5C3,6.91 5.91,4 9.5,4M9.5,5C6.46,5 4,7.46 4,10.5C4,13.54 6.46,16 9.5,16C12.54,16 15,13.54 15,10.5C15,7.46 12.54,5 9.5,5Z`,mc=`M3,8V7H20V8H3M20,12V13H3V12H20M3,17H20V18H3V17Z`,hc=`M5,4H18C19.66,4 21,5.34 21,7V14C21,15.66 19.66,17 18,17H13.5L14,20H15V21H8V20H9L9.5,17H5C3.34,17 2,15.66 2,14V7C2,5.34 3.34,4 5,4M10.5,17L10,20H13L12.5,17H10.5M5,5C3.9,5 3,5.9 3,7V14C3,15.1 3.9,16 5,16H18C19.1,16 20,15.1 20,14V7C20,5.9 19.1,5 18,5H5Z`,gc=`M17,12C15.34,12 14,10.66 14,9V5H6C4.9,5 4,5.9 4,7V18C4,19.1 4.9,20 6,20H19C20.1,20 21,19.1 21,18V12H17M15,9C15,10.1 15.9,11 17,11H20.59L15,5.41V9M6,4H15L22,11V18C22,19.66 20.66,21 19,21H6C4.34,21 3,19.66 3,18V7C3,5.34 4.34,4 6,4M6,23C3.24,23 1,20.76 1,18V8H2V18C2,20.21 3.79,22 6,22H18V23H6Z`,_c=`M19.71,8.04L17.37,10.37L13.62,6.62L15.96,4.29C16.35,3.9 17,3.9 17.37,4.29L19.71,6.63C20.1,7 20.1,7.65 19.71,8.04M3,17.25L13.06,7.18L16.81,10.93L6.75,21H3V17.25M16.62,5.04L15.08,6.58L17.42,8.92L18.96,7.38L16.62,5.04M15.36,11L13,8.64L4,17.66V20H6.34L15.36,11Z`,vc=`M7,12H11V8H12V12H16V13H12V17H11V13H7V12M11.5,3C16.75,3 21,7.25 21,12.5C21,17.75 16.75,22 11.5,22C6.25,22 2,17.75 2,12.5C2,7.25 6.25,3 11.5,3M11.5,4C6.81,4 3,7.81 3,12.5C3,17.19 6.81,21 11.5,21C16.19,21 20,17.19 20,12.5C20,7.81 16.19,4 11.5,4Z`,yc=`M5,5H10V10H9V6.5C6.65,7.47 5,9.79 5,12.5C5,16.08 7.91,19 11.5,19C15.09,19 18,16.09 18,12.5C18,9.42 15.86,6.84 13,6.17V5.14C16.42,5.84 19,8.86 19,12.5C19,16.63 15.64,20 11.5,20C7.36,20 4,16.64 4,12.5C4,9.72 5.5,7.3 7.74,6H5V5Z`,bc=`M19.59,15.5L17.77,14.2C18.07,13.12 18.09,11.95 17.77,10.78L19.59,9.5L18.14,7L16.11,7.92C15.32,7.12 14.32,6.5 13.15,6.21L12.95,4H10.05L9.85,6.21C8.68,6.5 7.68,7.12 6.89,7.92L4.86,7L3.41,9.5L5.23,10.78C4.91,11.95 4.93,13.12 5.23,14.2L3.41,15.5L4.86,18L6.89,17.07C7.68,17.86 8.68,18.46 9.85,18.77L10.05,21H12.95L13.15,18.77C14.32,18.46 15.32,17.86 16.11,17.07L18.14,18L19.59,15.5M13.5,3C13.77,3 14,3.2 14,3.46L14.18,5.5C14.94,5.78 15.62,6.19 16.23,6.68L18.08,5.81C18.31,5.69 18.6,5.77 18.74,6L20.74,9.5C20.88,9.71 20.8,10 20.58,10.15L18.91,11.32C19.04,12.12 19.03,12.91 18.91,13.68L20.58,14.85C20.8,15 20.88,15.29 20.74,15.5L18.74,19C18.6,19.21 18.31,19.29 18.08,19.17L16.23,18.31C15.62,18.8 14.94,19.2 14.18,19.5L14,21.5C14,21.79 13.77,22 13.5,22H9.5C9.22,22 9,21.78 9,21.5L8.82,19.5C8.06,19.2 7.38,18.8 6.77,18.31L4.92,19.17C4.69,19.29 4.4,19.21 4.26,19L2.26,15.5C2.12,15.29 2.2,15 2.42,14.85L4.09,13.68C3.97,12.91 3.96,12.12 4.09,11.32L2.42,10.15C2.2,10 2.12,9.71 2.26,9.5L4.26,6C4.4,5.77 4.69,5.69 4.92,5.81L6.77,6.68C7.38,6.19 8.06,5.78 8.82,5.5L9,3.46C9,3.2 9.23,3 9.5,3H13.5M11.5,9C13.43,9 15,10.57 15,12.5C15,14.43 13.43,16 11.5,16C9.57,16 8,14.43 8,12.5C8,10.57 9.57,9 11.5,9M11.5,10C10.12,10 9,11.12 9,12.5C9,13.88 10.12,15 11.5,15C12.88,15 14,13.88 14,12.5C14,11.12 12.88,10 11.5,10Z`,xc=`M15.62,21.12C14.45,22.29 12.55,22.29 11.38,21.12L3.05,13C2.45,12.45 2,11.63 2,10.75V6C2,4.34 3.34,3 5,3H9.75C10.63,3 11.45,3.45 12,4.05L20.07,12.43C21.24,13.6 21.24,15.5 20.07,16.67L15.62,21.12M14.91,20.41L19.36,15.96C20.14,15.18 20.14,13.91 19.36,13.13L11.11,4.58C10.78,4.2 10.3,4 9.75,4L4.97,3.97C3.87,3.97 3,4.9 3,6V10.75C3,11.3 3.2,11.78 3.58,12.11L12.08,20.41C12.86,21.19 14.13,21.19 14.91,20.41M6.5,5C7.88,5 9,6.12 9,7.5C9,8.88 7.88,10 6.5,10C5.12,10 4,8.88 4,7.5C4,6.12 5.12,5 6.5,5M6.5,6C5.67,6 5,6.67 5,7.5C5,8.33 5.67,9 6.5,9C7.33,9 8,8.33 8,7.5C8,6.67 7.33,6 6.5,6Z`,q=zt({hideTitleBar:!0,activeHideTitleBar:!0,busy:!1,docked:!1,resizable:!0,cornerRadius:0,cornerRadiusActive:!1,canSetFrameless:!1,canSetCornerRadius:!1,appearanceError:``}),Sc=`reafolio.windowAppearance`,Cc,wc,Tc=10;function Ec(e){e.code===`WINDOW_HOSTED`&&(q.canSetFrameless=!1,q.canSetCornerRadius=!1,q.appearanceError=`WINDOW_HOSTED`)}function Dc(e){Tc=e;try{Cc?.setItem(Sc,JSON.stringify({id:wc,framelessRadius:e}))}catch{}}function Oc(e){if(q.hideTitleBar=!!e.frameless,q.docked=!!e.docked,q.resizable=e.resizable!==!1,q.activeHideTitleBar=!e.docked&&(e.framelessActive??!!e.frameless),q.cornerRadius=Number.isFinite(e.cornerRadius)?e.cornerRadius:0,q.cornerRadiusActive=e.cornerRadiusActive??(q.activeHideTitleBar&&q.cornerRadius>0),typeof document<`u`){let e=document.documentElement;e.classList.toggle(`is-docked`,q.docked),e.classList.toggle(`is-framed`,!q.activeHideTitleBar),e.classList.toggle(`is-native-square`,!q.cornerRadiusActive),e.style.setProperty(`--reafolio-corner-radius`,q.cornerRadius+`px`)}}async function kc(capabilities, e){
  const i = await reaper.window.getState(), r = capabilities.runtime.window;
  q.canSetFrameless=typeof reaper.window.setFrameless==`function`&&r?.setFrameless!==!1,q.canSetCornerRadius=typeof reaper.window.setCornerRadius==`function`&&r?.cornerRadius?.supported!==!1,q.appearanceError=q.canSetFrameless?``:`TITLEBAR_UNAVAILABLE`;if(Oc(i),e===void 0)try{e=globalThis.sessionStorage}catch{}Cc=e,wc=i.id;let a=!1,o;try{let t=e?.getItem(Sc);if(a=t===String(i.id),t){let e=JSON.parse(t);e?.id===i.id&&Number.isFinite(e.framelessRadius)&&e.framelessRadius>=0&&e.framelessRadius<=64&&(a=!0,o=e.framelessRadius)}}catch{}let s=r?.cornerRadius?.max??64,c;c=i.frameless?q.cornerRadius>0||a?q.cornerRadius:Math.min(10,s):q.cornerRadius>0?q.cornerRadius:o??(a?0:Math.min(10,s));try{let e=i.frameless?c:0;q.canSetCornerRadius&&q.cornerRadius!==e&&Oc(await reaper.window.setCornerRadius(e)),Dc(c)}catch(e){Ec(e),e.code!==`WINDOW_HOSTED`&&console.info(`Native rounded corners:`,e.code)}}async function Ac(e,t){!e&&q.canSetCornerRadius&&q.cornerRadius!==0&&Oc(await reaper.window.setCornerRadius(0)),Oc(await reaper.window.setFrameless(e)),e&&q.canSetCornerRadius&&q.cornerRadius!==t&&Oc(await reaper.window.setCornerRadius(t))}async function jc(e){if(!q.busy){q.busy=!0;try{if(!q.canSetFrameless){let e=q.appearanceError||`TITLEBAR_UPDATE_REQUIRED`;throw Object.assign(Error(`Native title-bar switching is unavailable in this host.`),{code:e})}let t=q.hideTitleBar,n=q.cornerRadius,r=t?n:Tc;try{await Ac(e,r),await workspaceBackend.request("set-title-bar-preference",{hidden:q.hideTitleBar}),Dc(r)}catch(e){if(q.hideTitleBar!==t||q.cornerRadius!==(t?n:0))try{await Ac(t,n)}catch(e){Ec(e)}throw e}}catch(e){throw Ec(e),e}finally{q.busy=!1}}}async function Mc(initialized){if(initialized)return!1;try{if(q.docked&&(await reaper.window.setDocked(!1),Oc(await reaper.window.getState()),q.docked))throw Object.assign(Error(`Cannot undock the window`),{code:`DOCK_UNAVAILABLE`});return q.hideTitleBar||await jc(!0),await reaper.window.setSize(470,800),await workspaceBackend.request("finish-window-setup"),!0}catch(e){if(e.code===`WINDOW_HOSTED`)return Ec(e),!1;throw e}}var Nc=Symbol();function Pc(){var e=Bn(Nc);if(!e)throw Error(`No PrimeVue Toast provided!`);return e}var Fc=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},Ic={mdi:{size:24,viewbox:`0 0 24 24`},"simple-icons":{size:24,viewbox:`0 0 24 24`},default:{size:0,viewbox:`0 0 0 0`}},Lc={name:`icon`,props:{type:String,path:{type:String,required:!0},size:{type:[String,Number],default:24},viewbox:String,flip:{type:String,validator:e=>[`horizontal`,`vertical`,`both`,`none`].includes(e)},rotate:{type:Number,default:0}},computed:{styles(){return{"--sx":[`both`,`horizontal`].includes(this.flip)?`-1`:`1`,"--sy":[`both`,`vertical`].includes(this.flip)?`-1`:`1`,"--r":isNaN(this.rotate)?this.rotate:this.rotate+`deg`}},defaults(){return Ic[this.type]||Ic.default},sizeValue(){return this.size||this.defaults.size},viewboxValue(){return this.viewbox||this.defaults.viewbox}}},Rc=[`width`,`height`,`viewBox`],zc=[`d`];function Bc(e,t,n,r,i,a){return ba(),Ta(`svg`,{width:a.sizeValue,height:a.sizeValue,viewBox:a.viewboxValue,style:de(a.styles)},[ja(`path`,{d:n.path},null,8,zc)],12,Rc)}var Vc=Fc(Lc,[[`render`,Bc],[`__scopeId`,`data-v-e89afe9b`]]),Hc={class:`flex items-center`},Uc={key:1},Wc={__name:`IconLabel`,props:{iconPath:String,iconStroke:Boolean,iconSize:{type:String,default:`1.25em`},label:String},setup(e){return(t,n)=>(ba(),Ta(`div`,Hc,[e.iconPath?(ba(),Ea($t(Vc),{key:0,type:`mdi`,path:e.iconPath,size:e.iconSize,style:de(e.iconStroke?{fill:`none`,stroke:`currentColor`,strokeWidth:1.4,strokeLinecap:`round`,strokeLinejoin:`round`}:void 0),class:ge({"mr-1":e.label})},null,8,[`path`,`size`,`style`,`class`])):Ia(``,!0),e.label?(ba(),Ta(`span`,Uc,we(e.label),1)):Ia(``,!0)]))}};function Gc(source) {
  // Unicode letters, numbers and combining marks work in every UI language.
  // Accept the full-width hash and common prose punctuation as tag boundaries.
  // Slashes and hash signs are not boundaries, so URL fragments and ##headings
  // do not become tags. Keep UTF-16 offsets for TOAST UI's link ranges.
  const pattern = /(?:^|[\s,;!?，。、．；：！？（［｛【「『〈《“‘])([#＃][\p{L}\p{N}\p{M}_-]+(?:\/[\p{L}\p{N}\p{M}_-]+){0,11})(?=$|[\s,.;:!?，。、．；：！？（）［］｛｝【】「」『』〈〉《》“”‘’])/gu;
  return Array.from(source.matchAll(pattern), match => {
    const text = match[1];
    const start = match.index + match[0].indexOf(text);
    return {text, start, end: start + text.length - 1};
  });
}var Kc=`attachments`,qc=8388608,Jc=4e7,Yc=/\.(png|jpe?g|gif|webp|bmp)$/i,J=e=>{throw new Y(e)},Xc=async e=>[...new Uint8Array(await crypto.subtle.digest(`SHA-256`,e))].map(e=>e.toString(16).padStart(2,`0`)).join(``),Zc=(e,t,n)=>String.fromCharCode(...e.slice(t,t+n));function Qc(e){e.length||J(`IMAGE_INVALID`),e.length>qc&&J(`IMAGE_TOO_LARGE`);let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n,r,i,a;if(e.length>=24&&e[0]===137&&Zc(e,1,7)===`PNG\r

`&&Zc(e,12,4)===`IHDR`)n=`png`,r=`image/png`,i=t.getUint32(16),a=t.getUint32(20);else if(e.length>=10&&/^GIF8[79]a$/.test(Zc(e,0,6)))n=`gif`,r=`image/gif`,i=t.getUint16(6,!0),a=t.getUint16(8,!0);else if(e.length>=54&&Zc(e,0,2)===`BM`&&t.getUint32(14,!0)>=40)n=`bmp`,r=`image/bmp`,i=t.getInt32(18,!0),a=Math.abs(t.getInt32(22,!0));else if(e.length>=30&&Zc(e,0,4)===`RIFF`&&Zc(e,8,4)===`WEBP`){n=`webp`,r=`image/webp`;let o=Zc(e,12,4);if(o===`VP8X`)i=1+e[24]+(e[25]<<8)+(e[26]<<16),a=1+e[27]+(e[28]<<8)+(e[29]<<16);else if(o===`VP8 `&&e[23]===157&&e[24]===1&&e[25]===42)i=t.getUint16(26,!0)&16383,a=t.getUint16(28,!0)&16383;else if(o===`VP8L`&&e[20]===47){let e=t.getUint32(21,!0);i=(e&16383)+1,a=(e>>>14&16383)+1}}else if(e.length>4&&e[0]===255&&e[1]===216){n=`jpg`,r=`image/jpeg`;let o=2;for(;o+3<e.length;){for(e[o++]!==255&&J(`IMAGE_INVALID`);e[o]===255;)o++;let n=e[o++];if(n===217||n===218)break;if(n===1||n>=208&&n<=215)continue;if(o+2>e.length)break;let r=t.getUint16(o);if(r<2||o+r>e.length)break;if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(n)&&r>=8){a=t.getUint16(o+3),i=t.getUint16(o+5);break}o+=r}}else J(`IMAGE_UNSUPPORTED`);return(!i||!a||i<0||a<0)&&J(`IMAGE_INVALID`),(i>16384||a>16384||i*a>Jc)&&J(`IMAGE_DIMENSIONS`),{extension:n,type:r,width:i,height:a}}async function $c(e,t){let n=new Blob([e],{type:t.type});try{if(globalThis.createImageBitmap)(await createImageBitmap(n)).close();else{let e=URL.createObjectURL(n);try{let t=new Image;t.src=e,await t.decode()}finally{URL.revokeObjectURL(e)}}}catch{J(`IMAGE_INVALID`)}}var el=e=>e.split(`/`).map(encodeURIComponent).join(`/`),tl=e=>`.reafolio-trash/`+e,nl=e=>e.toISOString().replace(/\.\d{3}Z$/,`Z`).replaceAll(`:`,`-`);function rl(e,t){let n=String(e||`image`).normalize(`NFC`).replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g,`_`).trim().replace(/[. ]+$/g,``),r=n.match(/\.([^.]+)$/)?.[1],i=r&&(r.toLowerCase()===t||t===`jpg`&&r.toLowerCase()===`jpeg`)?r:t,a=n.replace(/\.[^.]*$/,``)||`image`;return/^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(a)&&(a=`_`+a),{stem:a,extension:i}}function il(e,t,n){let r=Array.from(e),i=new TextEncoder;for(;r.length&&i.encode(r.join(``)+t+`.`+n).length>230;)r.pop();return(r.join(``)||`image`)+t+`.`+n}function al(e,t){let n=String(e||``),r=n.replace(/(?:%[\da-f]{2})+/gi,e=>{try{return decodeURIComponent(e)}catch{return e}}).replace(/\\([!"#$%&'()*+,\-./:;<=>?@[\]^_`{|}~\\])/g,`$1`);return[t(n),t(r)]}function ol(e,t,n=e=>e.normalize(`NFC`).toLowerCase()){let r=al(e,n),i=[n(t),n(el(t))];return r.some(e=>i.some(t=>e.includes(t)))}
// Match all attachment names in one pass over each decoded and original text.
// Keep prefix matches and escaped paths consistent with the draft check (ol).
function imageReferences(paths, identity) {
  const used = new Set(), trie = new Map(), prefix = identity(Kc) + '/';
  for (const path of paths) {
    const relative = path.replace(/^\.reafolio-trash\//, '');
    for (const name of [identity(relative), identity(el(relative))]) {
      let node = trie;
      for (let i = prefix.length; i < name.length; i++) {
        if (!node.has(name[i])) node.set(name[i], new Map());
        node = node.get(name[i]);
      }
      if (!node.has(null)) node.set(null, new Set());
      node.get(null).add(identity(relative));
    }
  }
  function visit(raw) {
    for (const text of new Set(al(raw, identity))) {
      for (let at = text.indexOf(prefix); at >= 0; at = text.indexOf(prefix, at + 1)) {
        let node = trie;
        for (let i = at + prefix.length; i < text.length; i++) {
          node = node.get(text[i]);
          if (!node) break;
          if (node.has(null)) for (const key of node.get(null)) used.add(key);
        }
      }
    }
  }
  return {visit, used};
}
var sl=class{constructor(e,{decode:t=$c,storage:n=()=>globalThis.localStorage,now:r=()=>new Date}={}){this.repo=e,this.decode=t,this.storage=n,this.now=r,this.pending=0,this.queue=Promise.resolve(),this.syncTask=null}assertRoot(e){(this.repo.closed||this.repo.root!==e)&&J(`WORKSPACE_UNAVAILABLE`)}async path(e,t,n=!1){this.assertRoot(t);let r=await this.repo.checkedPath(e,n,t);return this.repo.pathKey(r.path)!==this.repo.pathKey(t+`/`+e)&&J(`UNSAFE_PATH`),r}async directory(e,t,n=!1){let r=``;for(let i of e.split(`/`)){r+=(r?`/`:``)+i;let e=await this.path(r,t);if(!e.stat.exists){if(!n)return!1;try{await this.repo.host.fs.makeDirectory(e.path)}catch(e){if(e.code!==`FILE_EXISTS`)throw e}e=await this.path(r,t)}(!e.stat.exists||e.stat.type!==`directory`)&&J(`UNSAFE_PATH`)}return!0}importImage(e){let t=this.repo.root;this.pending++;let n=this.queue.catch(()=>{}).then(async()=>(this.syncTask&&await this.syncTask.catch(()=>{}),this.repo.busy&&J(`BUSY`),this.importOne(e,t)));return this.queue=n,n.finally(()=>{this.pending--,this.repo.scheduleImageSync()})}async importOne(e,t){this.assertRoot(t),(!e||typeof e.arrayBuffer!=`function`)&&J(`IMAGE_INVALID`),e.size>qc&&J(`IMAGE_TOO_LARGE`);let n=new Uint8Array(await e.arrayBuffer()),r=Qc(n);await this.decode(n,r);let i=await Xc(n),a=this.repo.host.fs;await this.directory(Kc,t,!0);let{stem:o,extension:s}=rl(e.name,r.extension),c=nl(this.now()),l=new Set;for(let e of[Kc,tl(Kc)])if(await this.directory(e,t))for(let n of await a.readDirectory(t+`/`+e))l.add(n.name.normalize(`NFC`).toLowerCase());for(let e=0;e<1e3;e++){let u=il(o,e?`_`+c+(e>1?`_`+e:``):``,s),d=`attachments/`+u;if(l.has(u.normalize(`NFC`).toLowerCase()))continue;let f=await this.path(d,t);try{await a.writeBinary(f.path,n,{overwrite:!1})}catch(e){if(e.code===`FILE_EXISTS`){l.add(u.normalize(`NFC`).toLowerCase());continue}throw e}let p=await this.path(d,t,!0);return(p.stat.size!==n.length||await Xc(await a.readBinary(p.path))!==i)&&J(`IMAGE_VERIFY_FAILED`),this.assertRoot(t),{path:el(d),relative:d,filename:u,alt:Array.from(u.replace(/[\[\]\\]/g,``)).slice(0,160).join(``),...r,bytes:n.length}}J(`FILE_EXISTS`)}async files(folder, root, signal) {
  signal.throwIfAborted();
  const files = new Map();
  if (!await this.directory(folder, root)) return files;
  const collect = async dir => {
    signal.throwIfAborted();
    const fs = this.repo.host.fs, folderPath = root + '/' + dir;
    const entries = await fs.readDirectory(folderPath, {versions:true});
    const images = entries.filter(entry => entry.type === 'file' && Yc.test(entry.name));
    await forEachFile(images, async entry => {
      const path = dir + '/' + entry.name;
      // A version identifies a direct regular file. Recheck paths on move.
      if (!entry.version || this.repo.pathKey(entry.path) !== this.repo.pathKey(root + '/' + path))
        await this.path(path, root, true);
      files.set(this.repo.pathKey(path.replace(/^\.reafolio-trash\//, '')), path);
    }, () => signal.aborted);
    for (const entry of entries) {
      signal.throwIfAborted();
      if (entry.type !== 'directory') continue;
      const path = dir + '/' + entry.name;
      await this.directory(path, root);
      await collect(path);
    }
  };
  await collect(folder);
  return files;
}
async draftTexts(e){let t=[],n=n=>{(!n||typeof n!=`object`||Array.isArray(n))&&J(`IMAGE_USAGE_INCOMPLETE`);for(let r of Object.values(n))(!r||typeof r.root!=`string`||typeof r.content!=`string`)&&J(`IMAGE_USAGE_INCOMPLETE`),this.repo.pathKey(r.root)===this.repo.pathKey(e)&&t.push(r.content)};try{await this.repo.draftQueue,n(JSON.parse(await this.repo.host.fs.readText(this.repo.dataPath+`/drafts.json`)))}catch(e){e.code!==`FILE_NOT_FOUND`&&J(`IMAGE_USAGE_INCOMPLETE`)}n(this.repo.drafts);try{let n=this.storage();for(let r=0;n&&r<n.length;r++){let i=n.key(r);if(!i?.startsWith(`reafolio.draft:`))continue;let a=JSON.parse(i.slice(15));if((!Array.isArray(a)||typeof a[0]!=`string`)&&J(`IMAGE_USAGE_INCOMPLETE`),this.repo.pathKey(a[0])!==this.repo.pathKey(e))continue;let o=JSON.parse(n.getItem(i));typeof o?.content!=`string`&&J(`IMAGE_USAGE_INCOMPLETE`),t.push(o.content)}}catch{J(`IMAGE_USAGE_INCOMPLETE`)}return t}async collectImageUsage(root, signal, visit) {
  try {
    signal.throwIfAborted();
    const repo = this.repo, fs = repo.host.fs;
    const entries = await repo.listNoteFiles(root);
    // An unreadable note must prevent any attachment move.
    await readTextFiles(fs, root, entries, async entry => {
      const {path} = await repo.checkedPath(entry.name, true, root);
      signal.throwIfAborted();
      return fs.readText(path);
    }, (_, raw) => {
      if (typeof raw !== 'string') J('IMAGE_USAGE_INCOMPLETE');
      visit(raw);
    }, () => J('IMAGE_USAGE_INCOMPLETE'), () => signal.aborted,
      entry => !!entry.version && repo.pathKey(entry.path) === repo.pathKey(root + '/' + entry.name));
    signal.throwIfAborted();
    if (repo.transfers) for (const text of await repo.transfers.protectedTexts(root, signal)) visit(text);
  } catch { signal.throwIfAborted(); J('IMAGE_USAGE_INCOMPLETE'); }
}
cancelSync() {
  this.syncController?.abort();
  return this.syncTask?.catch(() => {});
}
sync() {
  if (this.syncTask) return this.syncTask;
  if (this.pending || this.repo.busy || !this.repo.root || this.repo.closed || this.repo.disposing)
    return Promise.resolve(false);
  const root = this.repo.root;
  const controller = this.syncController = new AbortController();
  const {signal} = controller;
  this.repo.busy = true;
  const task = (async () => {
    try {
      const [active, archived] = await Promise.all([
        this.files(Kc, root, signal), this.files(tl(Kc), root, signal),
      ]);
      signal.throwIfAborted();
      if (!active.size && !archived.size) return true;
      const identity = path => this.repo.pathKey(path).normalize('NFC');
      const paths = new Map([...active, ...archived]);
      const references = imageReferences(paths.values(), identity);
      // The search index can rule out work, but cannot authorize a move.
      if (!archived.size && this.repo.indexReady && !this.repo.scanPromise && !this.repo.warnings?.length) {
        for (const note of this.repo.notes.values()) {
          references.visit(note.raw);
          if (references.used.size === active.size) return true;
        }
        references.used.clear();
      }
      await this.collectImageUsage(root, signal, references.visit);
      for (const draft of await this.draftTexts(root)) references.visit(draft);
      for (const [key, path] of paths) {
        signal.throwIfAborted();
        const relative = path.replace(/^\.reafolio-trash\//, '');
        const used = references.used.has(identity(relative)) ||
          (active.has(key) && (await this.draftTexts(root)).some(text => ol(text, relative, identity)));
        signal.throwIfAborted();
        const source = used ? archived.get(key) : active.get(key);
        if (!source) continue;
        if (active.has(key) && archived.has(key)) {
          if (used) continue;
          J('FILE_MOVE_PARTIAL');
        }
        await this.move(source, used ? relative : tl(relative), root);
      }
      return !signal.aborted;
    } catch (error) {
      if (error === signal.reason && signal.aborted) return false;
      throw error;
    } finally {
      this.repo.busy = false;
    }
  })();
  this.syncTask = task;
  const clear = () => {
    this.syncTask = null;
    this.syncController = null;
  };
  task.then(clear, clear);
  return task;
}
async move(e,t,n){let r=this.repo.host.fs,i=await this.path(e,n,!0);i.stat.size>qc&&J(`IMAGE_TOO_LARGE`);let a=await Xc(await r.readBinary(i.path));await this.directory(t.slice(0,t.lastIndexOf(`/`)),n,!0);let o=await this.path(t,n);o.stat.exists&&J(`FILE_MOVE_PARTIAL`),await r.moveFile(i.path,o.path,{overwrite:!1});let s=await this.path(t,n,!0);await Xc(await r.readBinary(s.path))!==a&&J(`IMAGE_VERIFY_FAILED`)}async archivedPath(e){if(!this.repo.pathKey(e).startsWith(`attachments/`)||!Yc.test(e))return null;let t=this.repo.root;if(!await this.directory(tl(`attachments`),t))return null;let n=await this.path(tl(e),t);return n.stat.exists&&n.stat.type===`file`?n:null}},Y=class extends Error{constructor(e,t=``){super(t||e),this.code=e}},X=(e,t)=>{throw new Y(e,t)},Z=e=>e.normalize(`NFC`).toLowerCase();function cl(e){return(typeof e!=`string`||!e||e!==e.trim()||/[<>:"/\\|?*\x00-\x1f\x7f]/u.test(e)||/[. ]$/.test(e)||e===`.`||e===`..`||e.normalize(`NFKC`).includes(`/`)||e.normalize(`NFKC`).includes(`\\`)||/^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(e)||new TextEncoder().encode(e+`.md`).length>240)&&X(`INVALID_TITLE`),e}var ll=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function ul(e){let t=2166136261,n=5381;for(let r=0;r<e.length;++r)t=Math.imul(t^e.charCodeAt(r),16777619),n=Math.imul(n,33)^e.charCodeAt(r);return`${e.length}:${t>>>0}:${n>>>0}`}function dl(e){let t=new TextEncoder().encode(e),n=2166136261,r=5381;for(let e of t)n=Math.imul(n^e,16777619),r=Math.imul(r,33)^e;return`${t.length}:${n>>>0}:${r>>>0}`}var fl=e=>{let t=e.replaceAll(`\\`,`/`);return t===`/`||/^[a-z]:\/$/i.test(t)?t:t.replace(/\/+$/,``)},pl=class{constructor(e){this.host=e,this.backend=null,this.root=``,this.notes=new Map,this.baselines=new Map,this.listeners=new Set,this.metadata={},this.scanPromise=null,this.indexReady=!1,this.generation=0,this.busy=!1,this.closed=!1,this.draftQueue=Promise.resolve(),this.drafts={},this.images=new sl(this)}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}emit(){for(let e of this.listeners)e()}async init(){
  const {app, system} = this.host;
  const [platform, {rootPath, dataPath}] = await Promise.all([system.getPlatform(), app.getInfo()]);
  this.platform = platform;
  this.dataPath = dataPath;
  this.defaultRoot = rootPath.replaceAll('\\', '/').replace(/\/+$/, '') + '/notes';
  let e=async e=>{try{return JSON.parse(await this.host.fs.readText(this.dataPath+`/`+e))}catch(e){if([`FILE_NOT_FOUND`].includes(e.code))return{};throw e}};[this.config,this.drafts,this.metadata]=await Promise.all([e('settings.json'),e('drafts.json'),e('observed-changes.json')]);
}pathKey(e){let t=fl(e);return this.platform===`windows`?t.toLowerCase():t}inside(e){return this.pathKey(e).startsWith(this.pathKey(this.root).replace(/\/?$/,`/`))}async checkedPath(e,t=!1,n=this.root){n||X(`NO_WORKSPACE`);let r=n+`/`+e,i=await this.host.fs.stat(r),a=this.pathKey(i.path),o=this.pathKey(n);return a.startsWith(o.replace(/\/?$/,`/`))||X(`UNSAFE_PATH`),t&&(!i.exists||i.type!==`file`)&&X(`FILE_NOT_FOUND`),{path:i.path,stat:i}}async clearRoot(){
  await this.dispose();
  this.root=''; this.indexReady=false; this.notes.clear(); this.baselines.clear();
  this.error=null; this.imageIssue=null; this.recoveryIssues=[]; this.warnings=[];
  this.closed=false; this.disposing=false; this.emit();
}
inspectRoot(path, projectFile, inspect=true) {
  const fs = this.host.fs;
  (this.notebookIndex ??= new NotebookIndex()).prepare(path, this.metadata, ul);
  return Promise.allSettled([
    fs.stat(path), projectFile ? fs.stat(projectFile) : undefined,
    inspect && this.backend?.recover ? fs.stat(path + '/.reafolio-trash') : undefined,
    inspect && this.transfers ? this.transfers.checked(this.dataPath, 'transfers') : undefined,
  ]);
}
async setRoot(path, persist=true, {backgroundScan=false, create=false, strict=true, projectFile='', inspection}={}) {
  if (this.images.syncTask) await this.images.syncTask.catch(()=>{});
  if (this.busy || this.images.pending) X('BUSY');
  const fs = this.host.fs;
  const inspect = backgroundScan && !this.root && !persist;
  const [info, project, trash, transfers] = await (inspection || this.inspectRoot(path, projectFile, inspect));
  if (project.status === 'rejected') throw project.reason;
  if (projectFile && (!project.value.exists || project.value.type !== 'file')) return;
  if (info.status === 'rejected') throw info.reason;
  let folder = info.value;
  if (!folder.exists && create) {
    try { await fs.makeDirectory(path); }
    catch (error) { if (error.code !== 'FILE_EXISTS') throw error; }
    folder = await fs.stat(path);
  }
  if (!folder.exists || folder.type !== 'directory') X('WORKSPACE_UNAVAILABLE');
  const root = fl(folder.path);
  if (inspect && strict && this.pathKey(root) !== this.pathKey(path)) X('UNSAFE_PATH');
  if (!inspect) await fs.readDirectory(root);
  await this.flushImageSync();
  await this.stopWatching();
  if (persist) {
    this.config = {...this.config, root};
    await fs.writeText(this.dataPath+'/settings.json', JSON.stringify(this.config), {overwrite:true});
  }
  // Overlap the validated folder listing with read-only history checks.
  // A repair or a transfer can change filenames, so never publish a listing
  // taken before those operations. Recovery still precedes all note reads.
  let repaired = false;
  const canList = inspect && (!this.transfers || transfers.value?.info?.exists === false);
  const [history, listing] = await Promise.allSettled([
    this.backend?.recover?.(root, trash.value, () => { repaired = true; }),
    canList ? this.listNoteFiles(root) : undefined,
  ]);
  if (history.status === 'rejected') throw history.reason;
  const issues = history.value || [];
  if (this.transfers) issues.push(...await this.transfers.recover(root, transfers.value));
  let entries;
  if (inspect) {
    if (!canList || repaired || issues.length) entries = await this.listNoteFiles(root);
    else if (listing.status === 'rejected') throw listing.reason;
    else entries = listing.value;
  }
  this.root = root;
  const generation = ++this.generation;
  this.closed = this.disposing = this.indexReady = false;
  this.recoveryIssues = issues;
  this.imageIssue = null;
  this.notes.clear();
  this.baselines.clear();
  if (backgroundScan) {
    this.emit();
    this.startScan(entries).catch(error=>{
      if (root===this.root && generation===this.generation && !this.closed) this.report(error);
    });
  } else await this.scan();
  this.startWatching();
  this.emit();
}
startWatching() {
  const root = this.root, generation = this.generation;
  const current = () => !this.closed && !this.disposing && this.root === root && this.generation === generation;
  const refresh = () => {
    if (current()) this.scan().catch(error => { if (current()) this.report(error); });
  };
  let healthy = false, quiet = false, burst = 0;
  const poll = () => {
    clearTimeout(this.pollTimer);
    const delay = !healthy || this.error ? 15000 : quiet ? 120000 : 45000;
    this.pollTimer = setTimeout(() => {
      if (!current()) return;
      if (!this.scanPromise && !this.busy) { refresh(); quiet = true; }
      poll();
    }, delay);
  };
  poll();
  // ReaWeb waits for the native watcher's first snapshot. Let the notebook
  // open immediately and release a late subscription if the user switched.
  const subscribe = async () => {
    const stop = await this.host.fs.watch(root, event => {
      if (!current() || event?.type === 'ready') return;
      healthy = event?.type !== 'error' && event?.type !== 'overflow';
      quiet = false;
      poll();
      const now = performance.now();
      if (!burst) burst = now;
      clearTimeout(this.watchTimer);
      this.watchTimer = setTimeout(() => { burst = 0; refresh(); }, Math.min(100, Math.max(0, 500 - (now - burst))));
    }, {recursive:false});
    if (current()) {
      this.unwatch = stop;
      healthy = true;
      poll();
    } else await stop();
  };
  subscribe().catch(error => {
    if (current()) this.report(new Y('WATCH_UNAVAILABLE', error.message));
  });
}
report(e){this.error=e,this.emit()}
async stopWatching(){
  clearTimeout(this.watchTimer);
  clearTimeout(this.pollTimer);
  if (this.unwatch) {
    const stop = this.unwatch;
    this.unwatch = null;
    await stop();
  }
}
scheduleImageSync(){!this.root||this.closed||this.disposing||(clearTimeout(this.imageTimer),this.imageTimer=setTimeout(()=>this.flushImageSync().catch(()=>{}),200))}async flushImageSync(){if(clearTimeout(this.imageTimer),!this.root||this.closed||this.busy&&!this.images.syncTask||this.images.pending)return;let e=this.imageIssue?.code;try{if(await this.images.sync())this.imageIssue=null}catch(e){this.imageIssue=e}e!==this.imageIssue?.code&&this.emit()}
async pauseImageSync() {
  clearTimeout(this.imageTimer);
  await this.images.cancelSync();
}
async dispose() {
  this.disposing = true;
  this.clearPreview();
  ++this.generation;
  this.scanPromise = null;
  const imageSync = this.pauseImageSync();
  await this.stopWatching();
  await this.images.queue.catch(() => {});
  await this.draftQueue;
  await imageSync;
  this.closed = true;
}
pauseIndex() {
  this.clearPreview();
  const generation = this.generation;
  this.pausedIndexGeneration = generation;
  this.writeRevision = (this.writeRevision || 0) + 1;
  this.scanPromise = null;
  this.noteDirectoryRead = null;
  return () => {
    this.pausedIndexGeneration = null;
    if (this.generation === generation && !this.closed && !this.disposing)
      this.scan().catch(error => { if (this.generation === generation) this.report(error); });
  };
}
async scan() {
  if (this.closed || this.disposing || this.pausedIndexGeneration === this.generation) return;
  if (!this.scanPromise) return this.startScan();
  const root = this.root, generation = this.generation;
  await this.scanPromise;
  if (!this.closed && !this.disposing && root === this.root && generation === this.generation &&
      this.pausedIndexGeneration !== generation)
    return this.scanPromise || this.startScan();
}
startScan(entries){
  const root=this.root,generation=this.generation,writeRevision=this.writeRevision||0;
  const task=this.scanOnce(entries);this.scanPromise=task;
  const finish=()=>{
    if(this.scanPromise!==task)return;
    this.clearPreview();
    this.scanPromise=null;if(!this.disposing)this.scheduleImageSync();
    if(!this.indexReady&&!this.closed&&!this.disposing&&root===this.root&&generation===this.generation&&writeRevision!==(this.writeRevision||0)){
      clearTimeout(this.watchTimer);
      this.watchTimer=setTimeout(()=>this.scan().catch(error=>this.report(error)),0);
    }
  };
  task.then(finish,finish);return task;
}
listNoteFiles(root) {
  const fs = this.host.fs;
  const listing = fs.readDirectory(root, {versions:true});
  return listing.then(entries =>
    entries.filter(entry => entry.type === 'file' && /\.md$/i.test(entry.name)));
}
noteEntries(root) {
  const pending = this.noteDirectoryRead;
  if (pending?.root === root && pending.generation === this.generation) return pending.task;
  const task = this.listNoteFiles(root);
  this.noteDirectoryRead = {root, generation: this.generation, task};
  const clear = () => { if (this.noteDirectoryRead?.task === task) this.noteDirectoryRead = null; };
  task.then(clear, clear);
  return task;
}
clearPreview() {
  if (!this.preview) return;
  this.preview = null;
  this.onProgress?.(null);
}
async scanOnce(initialEntries) {
  if (!this.root || this.closed) return;
  const root = this.root, generation = this.generation, revision = this.writeRevision || 0;
  const stale = () => this.closed || generation !== this.generation || root !== this.root ||
    revision !== (this.writeRevision || 0);
  this.scanRoot = root;
  const index = this.notebookIndex ??= new NotebookIndex();
  index.prepare(root, this.metadata, ul);
  const entries = initialEntries ?? await this.noteEntries(root);
  if (stale()) return;
  const names = new Map(), ambiguous = new Set(), notes = new Map(), warnings = [];
  for (const entry of entries) {
    const key = Z(entry.name.slice(0, -3));
    if (names.has(key)) ambiguous.add(key);
    names.set(key, entry);
  }
  // All discoveries in one scan share a timestamp. Batch completion order
  // is unrelated to edit time and must not reorder the home list.
  const discovered = Date.now() / 1000;
  const rows = !this.indexReady && entries.length ? new Map() : null;
  const warn = (entry, error) => {
    const key = Z(entry.name.slice(0, -3));
    names.delete(key);
    rows?.delete(key);
    warnings.push(entry.name + ': ' + (error.code || error.message));
  };
  for (const [key, entry] of names) {
    const title = entry.name.slice(0, -3);
    try {
      cl(title);
      if (ambiguous.has(key)) X('AMBIGUOUS_TITLE', title);
      if (entry.version && this.pathKey(entry.path) !== this.pathKey(root + '/' + entry.name))
        X('UNSAFE_PATH');
      if (rows) {
        const lastModified = this.metadata[root + '/' + entry.name]?.time ?? discovered;
        rows.set(key, {title, filename:entry.name, lastModified});
      }
    } catch (error) { warn(entry, error); }
  }
  // Only Home sees the temporary rows. The editor, transfers, cache and
  // image cleanup continue to use actual notes and fresh disk reads.
  let lastUpdate = 0;
  const total = names.size;
  const progress = () => {
    if (!rows || stale()) return;
    lastUpdate = performance.now();
    this.onProgress?.({completed:notes.size, total});
  };
  if (rows && total) {
    this.preview = {names, rows, notes, discovered, stale, opened:new Set()};
    progress();
  }
  const previousIndex = await index.previous(root);
  if (stale()) return;
  let metadataChanged = false;
  const snapshot = new Map(), pending = [];
  const remember = (entry, key, note) => {
    notes.set(key, note);
    rows?.set(key, note);
    if (entry.version) snapshot.set(entry.name, {version:entry.version, note});
    if (rows && (notes.size === 1 || performance.now() - lastUpdate >= 100)) {
      // Publish the whole synchronous batch, without waking editor watchers.
      lastUpdate = performance.now();
      queueMicrotask(() => { if (this.preview?.rows === rows) progress(); });
    }
  };
  for (const [key, entry] of names) {
    const item = previousIndex?.files?.get(entry.name);
    const cached = entry.version && item?.version === entry.version && item.note;
    if (cached && (!this.notes.has(key) || this.notes.get(key) === cached)) remember(entry, key, cached);
    else pending.push(entry);
  }
  if (rows) pending.sort((a,b) => {
    const left = rows.get(Z(a.name.slice(0,-3))), right = rows.get(Z(b.name.slice(0,-3)));
    return right.lastModified - left.lastModified || left.title.localeCompare(right.title);
  });
  await readTextFiles(this.host.fs, root, pending, async entry => {
    const {path} = await this.checkedPath(entry.name, true, root);
    if (!stale()) return this.host.fs.readText(path);
  }, (entry, raw) => {
    const title = entry.name.slice(0, -3), key = Z(title);
    const previous = this.notes.get(key);
    const observed = this.metadata[root + '/' + entry.name];
    if (previous?.filename === entry.name && previous.raw === raw) {
      if (observed?.digest !== previous.digest) metadataChanged = true;
      remember(entry, key, previous);
      return;
    }
    const digest = ul(raw);
    const lastModified = observed?.digest === digest ? observed.time : discovered;
    if (observed?.digest !== digest) metadataChanged = true;
    remember(entry, key, {title, filename:entry.name, content:raw.replace(/^\uFEFF/, ''), raw, digest,
      lastModified, tags:ml(raw)});
  }, warn, stale, entry => !!entry.version, rows ? 2 : 4);
  if (stale()) return;
  // A foreground read may have overtaken a background batch in either
  // direction. Retry with fresh versions before replacing the editor state.
  if (this.preview) {
    for (const key of this.preview.opened) {
      if (notes.has(key) && notes.get(key).raw !== this.notes.get(key)?.raw) {
        this.writeRevision = revision + 1;
        return;
      }
    }
  }
  index.replace(root, snapshot, previousIndex, ul);
  const changed = !this.indexReady || notes.size !== this.notes.size || this.error ||
    warnings.length || this.warnings?.length || [...notes].some(([key,note]) => this.notes.get(key) !== note);
  this.notes = notes;
  this.indexReady = true;
  this.clearPreview();
  this.warnings = warnings;
  this.error = null;
  if (changed) this.emit();
  if (metadataChanged) {
    for (const note of notes.values()) {
      this.metadata[root + '/' + note.filename] = {digest:note.digest, time:note.lastModified};
    }
    try {
      await this.host.fs.writeText(this.dataPath + '/observed-changes.json', JSON.stringify(this.metadata), {overwrite:true});
    } catch (error) { if (!stale()) this.report(error); }
  }
}
async list(e=`*`,t=`score`,n=`desc`,r){return await this.scan(),this.search(e,t,n,r)}
search(...args) {
  return this.searchRows(this.notes, ...args);
}
searchPreview(tree, query, sortBy, order, limit) {
  if (!this.preview || this.preview.stale()) return [];
  // Until tags have been parsed, a note must not appear as untagged.
  const rows = tree ? this.preview.notes : this.preview.rows;
  return this.searchRows(rows, query, sortBy, order, limit, false);
}
searchRows(rows, query='*', sortBy='score', order='desc', limit, highlights=true) {
  const tokens = searchTokens(query);
  const terms = tokens.map(value => {
    const negative = value.startsWith('-');
    if (negative) value = value.slice(1);
    const prefix = value.match(/^(title|content|tag|tags):/i);
    const field = prefix?.[1].toLowerCase();
    if (prefix) value = value.slice(prefix[0].length);
    const text = Z(value.replace(/^"|"$/g, '')).replace(/^＃/, '#');
    const tag = text.startsWith('#') || field === 'tag' || field === 'tags';
    return {negative, field, text, tag, name:text.replace(/^#/, '')};
  });
  const matches = [];
  for (const note of rows.values()) {
    const score = matchNote(note, terms);
    if (score >= 0) matches.push({note, score});
  }
  const direction = order === 'asc' ? 1 : -1;
  matches.sort((a,b) => direction * (sortBy === 'title' ? a.note.title.localeCompare(b.note.title)
    : sortBy === 'lastModified' ? a.note.lastModified - b.note.lastModified : a.score - b.score)
    || a.note.title.localeCompare(b.note.title));
  return (limit ? matches.slice(0, limit) : matches).map(({note, score}) => ({
    ...note, score, tagMatches:note.tags,
    ...(highlights ? reafolioSearchHighlights(note.title, note.content, tokens) : {}),
  }));
}
async readNote(filename, root, entry) {
  // The native reader checks regular, direct filenames itself. One fresh
  // read avoids a separate stat queued behind another indexing batch.
  if (entry?.version && entry.size <= 4 * 1024 * 1024) {
    let result;
    try { [result] = await this.host.fs.readTextBatch(root, [filename]); }
    catch { /* Fall back to the checked single read, as in readTextFiles. */ }
    if (result?.error && result.error !== 'BUFFER_LIMIT') X(result.error);
    if (typeof result?.text === 'string') return result.text;
  }
  const {path} = await this.checkedPath(filename, true, root);
  return this.host.fs.readText(path);
}
// Start a fresh read on a home click, in parallel with loading the editor.
// Only that navigation can consume it. No preview text becomes a baseline.
prepareOpen(title) {
  const preview = this.preview;
  if (!preview || preview.stale()) return;
  const entry = preview.names.get(Z(title));
  if (!entry) return;
  const filename = entry.name;
  const task = this.readNote(filename, this.root, entry);
  task.catch(() => {}); // Navigation may be cancelled before the editor mounts.
  const opening = this.opening = {filename, preview, task};
  return () => { if (this.opening === opening) this.opening = null; };
}
async get(title){
  const root=this.root,generation=this.generation;
  cl(title);if(!root||this.closed)X('NO_WORKSPACE');
  const key=Z(title);
  let note=this.notes.get(key);
  const entry=this.preview && !this.preview.stale() && this.preview.names.get(key);
  if(!note && entry) note={title:entry.name.slice(0,-3),filename:entry.name};
  if(!note){
    // Opening one cached title must not wait for the complete search index.
    const matches=(await this.noteEntries(root)).filter(entry=>Z(entry.name.slice(0,-3))===Z(title));
    if(matches.length>1)X('AMBIGUOUS_TITLE',title);
    if(!matches.length)X('FILE_NOT_FOUND');
    note={title:matches[0].name.slice(0,-3),filename:matches[0].name};
  }
  const opening = this.opening;
  const raw = await (opening && opening.filename === note.filename && opening.preview === this.preview &&
    !opening.preview.stale() ? opening.task : this.readNote(note.filename, root, entry));
  const digest=ul(raw),observed=this.metadata[root+'/'+note.filename];
  const current={...note,raw,content:raw.replace(/^\uFEFF/,''),digest,tags:ml(raw),
    lastModified:note.lastModified??(observed?.digest===digest?observed.time:this.preview?.discovered??Date.now()/1000)};
  if(root!==this.root||generation!==this.generation||this.closed)X('WORKSPACE_UNAVAILABLE');
  this.preview?.opened.add(key);
  this.notes.set(key,current);this.baselines.set(key,{...current});
  return {...current};
}
// A same-name replacement uses the rename journal too. All referrers get the
// same conflict checks and recovery copies as a user-initiated rename.
async replaceNote(note, destination, raw) {
  if (new TextEncoder().encode(raw).length > 16777213) X('BUFFER_LIMIT');
  const token = await this.recoverySlot({operation:'rename', title:note.title,
    filename:note.filename, newFilename:destination});
  const staged = await this.checkedPath('.reafolio-trash/' + token + '.pending.md');
  await this.host.fs.writeText(staged.path, raw, {overwrite:false});
  await this.backend.request('rename-note', {root:this.root, filename:note.filename, destination,
    token, expectedText:note.raw, expectedStaged:dl(raw)});
}
recordSaved(title, filename, raw) {
  const note = {title, filename, raw, content:raw.replace(/^\uFEFF/, ''), digest:ul(raw),
    lastModified:Date.now()/1000, tags:ml(raw)};
  this.notes.set(Z(title), note);
  this.baselines.set(Z(title), {...note});
  this.metadata[this.root + '/' + filename] = {digest:note.digest, time:note.lastModified};
  return note;
}
async save(title, content, previous = null, references) {
  cl(title);
  await this.images.syncTask?.catch(() => {});
  if (this.busy || this.images.pending) X('BUSY');
  if (new TextEncoder().encode(content).length > 16777213) X('BUFFER_LIMIT');
  this.busy = true;
  let resume;
  try {
    const renamed = previous !== null && previous !== title;
    if (renamed) {
      if (!this.backend) X('BACKEND_CLOSED');
      await this.scan();
      resume = this.pauseIndex();
    }
    let filename = title + '.md', raw = content, original, updatedLinks = 0;
    if (previous !== null) {
      original = this.baselines.get(Z(previous));
      if (!original) X('CONFLICT');
      if (!renamed) filename = original.filename;
      const source = await this.checkedPath(original.filename);
      if (!source.stat.exists || source.stat.type !== 'file') X('CONFLICT');
      const disk = await this.host.fs.readText(source.path);
      if (ul(disk) !== original.digest || disk !== original.raw) X('CONFLICT');
      const newline = original.raw.includes('\r\n') ? '\r\n' : '\n';
      raw = (original.raw.startsWith('\uFEFF') ? '\uFEFF' : '') + content.replace(/\r\n|\r|\n/g, newline);
    }
    if (renamed || !original) {
      const entries = await this.host.fs.readDirectory(this.root);
      if (entries.some(entry => entry.name !== original?.filename && Z(entry.name) === Z(filename))) X('FILE_EXISTS');
    }
    const {path} = await this.checkedPath(filename);
    this.writeRevision = (this.writeRevision || 0) + 1;
    try {
      if (renamed) {
        if (references) {
          const result = await references.rename(this, original, title, raw);
          raw = result.raw;
          updatedLinks = result.count;
        } else await this.replaceNote(original, filename, raw);
      } else await this.host.fs.writeText(path, raw, {overwrite:!!original});
    } finally { this.writeRevision++; }
    if (renamed) {
      this.notes.delete(Z(previous));
      this.baselines.delete(Z(previous));
      delete this.metadata[this.root + '/' + original.filename];
    }
    const saved = this.recordSaved(title, filename, raw);
    this.emit();
    try {
      await this.host.fs.writeText(this.dataPath + '/observed-changes.json', JSON.stringify(this.metadata), {overwrite:true});
    } catch (error) { this.report(error); }
    return {...saved, updatedLinks};
  } finally {
    this.busy = false;
    resume?.();
    this.scheduleImageSync();
  }
}
async remove(e){cl(e),this.images.syncTask&&await this.images.syncTask.catch(()=>{}),(this.busy||this.images.pending)&&X(`BUSY`),this.backend||X(`BACKEND_CLOSED`);let t=this.baselines.get(Z(e));t||X(`CONFLICT`),this.busy=!0;try{let{path:n}=await this.checkedPath(t.filename,!0),r=await this.host.fs.readText(n);r!==t.raw&&X(`CONFLICT`);let i=await this.recoverySlot({operation:`delete`,title:t.title,filename:t.filename});this.writeRevision=(this.writeRevision||0)+1;try{await this.backend.request(`delete-note`,{root:this.root,filename:t.filename,token:i,expectedText:r})}finally{this.writeRevision++}return this.notes.delete(Z(e)),this.baselines.delete(Z(e)),delete this.metadata[this.root+`/`+t.filename],this.emit(),!0}finally{this.busy=!1,this.scheduleImageSync()}}async recoverySlot(e){let t=this.root+`/.reafolio-trash`;(await this.host.fs.stat(t)).exists||await this.host.fs.makeDirectory(t);let n=await this.checkedPath(`.reafolio-trash`);(!n.stat.exists||n.stat.type!==`directory`)&&X(`UNSAFE_PATH`);let r=crypto.randomUUID(),i=await this.checkedPath(`.reafolio-trash/${r}.json`);return await this.checkedPath(`.reafolio-trash/${r}.md`),await this.host.fs.writeText(i.path,JSON.stringify({...e,time:new Date().toISOString()})),r}draftKey(e){return JSON.stringify([this.pathKey(this.root),Z(e||``)])}getDraft(e){return this.drafts[this.draftKey(e)]||null}saveDraft(e,t){let n=this.draftKey(e);return this.drafts[n]={...t,root:this.root,originalTitle:e||``,time:Date.now()},this.flushDrafts()}clearDraft(e){return delete this.drafts[this.draftKey(e)],this.flushDrafts()}flushDrafts(){let e=JSON.stringify(this.drafts),t=()=>this.host.fs.writeText(this.dataPath+`/drafts.json`,e,{overwrite:!0});return this.draftQueue=this.draftQueue.catch(()=>{}).then(t),this.draftQueue.then(e=>(this.scheduleImageSync(),e))}async imageURL(e){let t;try{t=decodeURIComponent(e.split(/[?#]/)[0])}catch{X(`UNSAFE_PATH`)}(!t||/^(?:[a-z]+:|\/|\\)/i.test(t)||t.includes(`\\`)||t.split(`/`).some(e=>e===`..`||!e||/[<>:"|?*\x00-\x1f]/.test(e)))&&X(`UNSAFE_PATH`);let n={png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,gif:`image/gif`,webp:`image/webp`,bmp:`image/bmp`}[t.split(`.`).pop().toLowerCase()];n||X(`IMAGE_UNSUPPORTED`);let r;try{r=await this.checkedPath(t,!0)}catch(e){if(e.code!==`FILE_NOT_FOUND`||(r=await this.images.archivedPath(t),!r))throw e}r.stat.size>8388608&&X(`IMAGE_TOO_LARGE`);let i;try{i=await this.host.fs.readBinary(r.path)}catch(e){if(e.code!==`FILE_NOT_FOUND`)throw e;let n=await this.images.archivedPath(t);if(!n)throw e;i=await this.host.fs.readBinary(n.path)}return i.byteLength>8388608&&X(`IMAGE_TOO_LARGE`),URL.createObjectURL(new Blob([i],{type:n}))}};function ml(e){let t=e.replace(/```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`]*`/g,``);return[...new Set(Gc(t).map(e=>Z(e.text.slice(1))))]}var hl=[{code:`en`,name:`English`},{code:`zh-CN`,name:`简体中文`},{code:`zh-TW`,name:`正體中文`},{code:`ja`,name:`日本語`},{code:`ko`,name:`한국어`}],gl;try{gl=localStorage.getItem(`reafolio.language`)}catch{}var _l=Yt(hl.some(e=>e.code===gl)?gl:`en`),vl=Object.fromEntries(`newNote|New Note|新建笔记|新增筆記|新規ノート|새 노트
notesImported|Imported {count} Markdown note(s).|已导入 {count} 篇 Markdown 笔记。|已匯入 {count} 篇 Markdown 筆記。|Markdown ノートを {count} 件取り込みました。|Markdown 노트 {count}개를 가져왔습니다。
dropMarkdownOnly|Only .md files are imported as notes.|仅支持将 .md 文件导入为笔记。|僅支援將 .md 檔案匯入為筆記。|ノートとして取り込めるのは .md ファイルのみです。|.md 파일만 노트로 가져올 수 있습니다.
menu|Menu|菜单|選單|メニュー|메뉴
shortcuts|Keyboard shortcuts|快捷键|快捷鍵|ショートカット|단축키
shortcutsGeneral|General|常用|常用|基本操作|일반
shortcutsMarkdown|Markdown editing|Markdown 编辑|Markdown 編輯|Markdown 編集|Markdown 편집
pasteText|Paste as plain text|粘贴为纯文本|貼上純文字|プレーンテキストで貼り付け|일반 텍스트로 붙여넣기
plainPaste|Paste as plain text by default|默认以纯文本粘贴|預設貼上純文字|常にプレーンテキストで貼り付け|기본적으로 일반 텍스트로 붙여넣기
focusSearchOnStartup|Focus search on startup|启动时自动聚焦搜索框|啟動時自動聚焦搜尋框|起動時に検索欄にフォーカスする|시작할 때 검색창에 포커스
linkNote|Link to a note|链接到笔记|連結到筆記|ノートにリンク|노트 연결
linkBack|Back to previous note|返回上一篇笔记|返回上一篇筆記|前のノートに戻る|이전 노트로 돌아가기
showBacklinks|Show backlinks below notes|在笔记底部显示反向链接|在筆記底部顯示反向連結|ノートの下部にバックリンクを表示|노트 하단에 백링크 표시
backlinks|Backlinks|反向链接|反向連結|バックリンク|백링크
moreBacklinks|Show all|显示全部|顯示全部|すべて表示|모두 표시
createLinked|Create note|创建笔记|建立筆記|ノートを作成|노트 만들기
createLinkedPrompt|Create “{title}” in this notebook and start editing?|在当前笔记库中创建「{title}」并开始编辑吗？|要在目前的筆記庫中建立「{title}」並開始編輯嗎？|このノートブックに「{title}」を作成して編集しますか？|현재 노트북에 ‘{title}’ 노트를 만들고 편집할까요?
linksUpdated|Updated links in {count} notes|已更新 {count} 篇笔记中的链接|已更新 {count} 篇筆記中的連結|{count} 件のノートのリンクを更新しました|노트 {count}개의 링크를 업데이트했습니다
moveLinks|Check links before moving|移动前检查链接|移動前檢查連結|移動前にリンクを確認|이동 전 링크 확인
moveIncoming|These notes will lose their link to this note|以下笔记指向本文的链接将失效|這些筆記指向本文的連結將失效|このノートへのリンクが切れるノート|이 노트로 연결된 링크가 끊어질 노트
moveMissing|Links with no destination in the new notebook|目标笔记库中找不到以下笔记|目標筆記庫中找不到以下筆記|移動先にないノート|대상 노트북에 없는 노트
moveRedirected|These links will open namesakes in the destination|以下链接将指向目标库中的同名笔记|這些連結將指向目標庫中的同名筆記|移動先の同名ノートを開くリンク|대상 노트북의 같은 이름의 노트로 연결되는 링크
moveAdvice|Copy instead to keep the original note and its incoming links.|如需保留原笔记和指向它的链接，请改用复制。|如需保留原筆記與指向它的連結，請改用複製。|元のノートとその参照を残すにはコピーしてください。|원본과 원본으로 연결되는 링크를 유지하려면 복사하세요.
moveAnyway|Move anyway|仍然移动|仍要移動|移動する|계속 이동
error_LINK_DRAFT|Resolve the draft in this note first|请先处理这篇笔记的草稿|請先處理這篇筆記的草稿|先に下書きを確認してください|먼저 이 노트의 초안을 확인하세요
error_LINK_SCAN|Some notes could not be checked. Refresh the notebook and try again.|部分笔记无法检查，请刷新笔记库后重试。|部分筆記無法檢查，請重新整理後再試。|一部のノートを確認できません。更新後に再試行してください。|일부 노트를 확인할 수 없습니다. 새로 고침 후 다시 시도하세요.
error_LINK_RECOVERY|Could not restore all references. Check the notes and .reafolio-trash backups.|部分引用未能恢复，请检查笔记及 .reafolio-trash 中的备份。|部分引用未能還原，請檢查筆記和 .reafolio-trash 備份。|復元できない参照があります。.reafolio-trash のバックアップを確認してください。|일부 참조를 복원하지 못했습니다. .reafolio-trash 백업을 확인하세요.
error_LINK_TITLE|Use a title without square brackets to preserve links.|为保留链接，请使用不含方括号的标题。|為保留連結，請使用不含方括號的標題。|リンクを維持するには角括弧を含まないタイトルにしてください。|링크를 유지하려면 대괄호가 없는 제목을 사용하세요.
linkMissing|Note not found in this notebook|在当前笔记库中找不到笔记|在目前的筆記庫中找不到筆記|このノートブックにノートがありません|현재 노트북에서 노트를 찾을 수 없습니다
linkNoMatch|No matching notes|没有匹配的笔记|沒有符合的筆記|一致するノートはありません|일치하는 노트가 없습니다
linkOpenInEditor|Open link in editor|编辑时打开链接|編輯時開啟連結|編集中にリンクを開く|편집 중 링크 열기
linkClick|Click|单击|按一下|クリック|클릭
showTagTree|Enable the tag tree on the home page|在首页启用标签树|在首頁啟用標籤樹|ホームでタグツリーを有効にする|홈에서 태그 트리 사용
homeList|List|列表|清單|リスト|목록
indexingNotes|Indexing|正在建立索引|正在建立索引|インデックスを作成中|색인 생성 중
homeTree|Tag tree|标签树|標籤樹|タグツリー|태그 트리
treeHint|Use #group/subgroup in a note to nest tags.|在笔记中用 #分类/子分类 创建多级标签|在筆記中用 #分類/子分類 建立多層標籤|#分類/子分類 でタグを階層化します|#분류/하위분류 형식으로 태그를 중첩하세요
untaggedNotes|Untagged|未加标签|未加標籤|タグなし|태그 없음
expandTree|Expand all|全部展开|全部展開|すべて展開|모두 펼치기
collapseTree|Collapse all|全部折叠|全部收合|すべて折りたたむ|모두 접기
shortcutSearch|Search (outside text fields)|搜索（非输入状态）|搜尋（非輸入狀態）|検索（入力欄の外）|검색 (입력란 밖)
shortcutEdit|Edit note (reading)|编辑笔记（阅读时）|編輯筆記（閱讀時）|ノートを編集（閲覧時）|노트 편집 (읽기 모드)
shortcutHome|Home|返回首页|返回首頁|ホームに戻る|홈으로
shortcutBold|Bold|加粗|粗體|太字|굵게
shortcutItalic|Italic|斜体|斜體|斜体|기울임
shortcutStrike|Strikethrough|删除线|刪除線|取り消し線|취소선
shortcutInlineCode|Inline code|行内代码|行內程式碼|インラインコード|인라인 코드
shortcutCodeBlock|Code block|代码块|程式碼區塊|コードブロック|코드 블록
shortcutBulletList|Bullet list|无序列表|無序清單|箇条書き|글머리 기호 목록
shortcutOrderedList|Ordered list|有序列表|有序清單|番号付きリスト|번호 목록
shortcutTaskList|Task list|任务列表|工作清單|タスクリスト|작업 목록
shortcutToggleTask|Toggle task status|切换任务完成状态|切換工作完成狀態|タスクの完了を切り替え|작업 완료 전환
shortcutQuote|Quote|引用|引用|引用|인용
shortcutRule|Horizontal rule|分隔线|分隔線|水平線|구분선
shortcutIndent|Indent / outdent|缩进／减少缩进|縮排／減少縮排|インデント／解除|들여쓰기 / 내어쓰기
shortcutDeleteLine|Delete line|删除行|刪除行|行を削除|줄 삭제
shortcutMoveLine|Move line up / down|上下移动行|上下移動行|行を上下に移動|줄 위 / 아래로 이동
shortcutUndoRedo|Undo / redo|撤销／重做|復原／重做|元に戻す／やり直す|실행 취소 / 다시 실행
options|Settings|设置|設定|設定|설정
error_SDK_UPDATE_REQUIRED|This app requires ReaWebAPI 0.3.10.22 or later. Update the extension and restart REAPER.|此版本需要 ReaWebAPI 0.3.10.22 或更新版本。请更新扩展并重启 REAPER。|此版本需要 ReaWebAPI 0.3.10.22 或更新版本。請更新擴充功能並重新啟動 REAPER。|ReaWebAPI 0.3.10.22 以降が必要です。拡張機能を更新して REAPER を再起動してください。|ReaWebAPI 0.3.10.22 이상이 필요합니다. 확장을 업데이트한 후 REAPER를 다시 시작하세요.
error_WINDOW_HOSTED|REAPER controls this embedded editor's window appearance.|此嵌入编辑器的窗口外观由 REAPER 控制。|此嵌入編輯器的視窗外觀由 REAPER 控制。|この埋め込みエディターの外観は REAPER が管理しています。|이 내장 편집기의 창 모양은 REAPER가 제어합니다.
error_TITLEBAR_UNAVAILABLE|This host does not support changing the title bar.|当前宿主不支持切换标题栏。|目前宿主不支援切換標題列。|このホストではタイトルバーを切り替えられません。|이 호스트에서는 제목 표시줄을 전환할 수 없습니다.
error_FILE_MOVE_PARTIAL|The file move did not finish; both copies may remain. Recovery data is retained. Check the folder before retrying.|文件移动未完成，可能保留了两份文件。恢复资料已保留，请检查文件夹后再试。|檔案移動未完成，可能保留了兩份檔案。復原資料已保留，請檢查資料夾後再試。|ファイルの移動が完了していません。両方のコピーと復元データを確認してから再試行してください。|파일 이동이 완료되지 않았으며 복사본 두 개가 남아 있을 수 있습니다. 복구 데이터가 보관되어 있으니 폴더를 확인한 후 다시 시도하세요.
error_FILE_RECOVERY_REQUIRED|An interrupted file operation needs attention. The original is kept in .reafolio-trash. Check the folder before retrying.|中断的文件操作需要处理。原文件保留在 .reafolio-trash，请检查文件夹后再试。|中斷的檔案操作需要處理。原檔案保留在 .reafolio-trash，請檢查資料夾後再試。|中断されたファイル操作を確認してください。元ファイルは .reafolio-trash に保持されています。|중단된 파일 작업을 확인하세요. 원본은 .reafolio-trash에 보관되어 있습니다. 폴더를 확인한 후 다시 시도하세요.
defaultWorkspace|Use Default Folder|使用默认文件夹|使用預設資料夾|既定のフォルダーを使用|기본 폴더 사용
usingDefaultWorkspace|Already using the default folder|当前已使用默认文件夹|目前已使用預設資料夾|既定のフォルダーを使用中です|현재 기본 폴더를 사용 중입니다
error_TITLEBAR_UPDATE_REQUIRED|Install the updated ReaWebAPI extension to change the title bar instantly.|请安装更新后的 ReaWebAPI 扩展，以即时切换标题栏。|請安裝更新後的 ReaWebAPI 擴充功能，以即時切換標題列。|タイトルバーを即時切り替えするには、更新版 ReaWebAPI を導入してください。|제목 표시줄을 즉시 전환하려면 업데이트된 ReaWebAPI 확장을 설치하세요.
hideTitleBar|Hide Title Bar|隐藏标题栏|隱藏標題列|タイトルバーを隠す|제목 표시줄 숨기기
showNoteTags|Show tags in note lists|笔记列表显示标签|筆記清單顯示標籤|ノート一覧にタグを表示|노트 목록에 태그 표시
showNotePreview|Show note previews in lists|笔记列表显示内容摘要|筆記清單顯示內容摘要|ノート一覧に本文のプレビューを表示|노트 목록에 내용 미리보기 표시
error_SETTINGS_SAVE_FAILED|Could not save this setting. Please try again.|无法保存此设置，请重试。|無法儲存此設定，請再試一次。|設定を保存できませんでした。もう一度お試しください。|설정을 저장하지 못했습니다. 다시 시도하세요.
delete|Delete|删除|刪除|削除|삭제
deleteNote|Delete Note|删除笔记|刪除筆記|ノートを削除|노트 삭제
deleteNoteMessage|Delete this note? Saved files can be recovered from .reafolio-trash in your notes folder.|删除这篇笔记？已保存的文件可从笔记文件夹中的 .reafolio-trash 找回。|刪除這篇筆記？已儲存的檔案可從筆記資料夾中的 .reafolio-trash 找回。|このノートを削除しますか？保存済みファイルはノートフォルダーの .reafolio-trash から復元できます。|이 노트를 삭제할까요? 저장된 파일은 노트 폴더의 .reafolio-trash에서 복구할 수 있습니다.
deleted|Note deleted|笔记已删除|筆記已刪除|ノートを削除しました|노트가 삭제되었습니다
deleting|Deleting...|正在删除…|正在刪除…|削除中…|삭제 중…
saveChanges|Save Changes|保存更改|儲存變更|変更を保存|변경 사항 저장
saveChangesMessage|Do you want to save your changes?|是否保存更改？|是否儲存變更？|変更を保存しますか？|변경 사항을 저장할까요?
unsavedChanges|Unsaved changes|未保存更改|未儲存變更|未保存の変更|저장하지 않은 변경 사항
search|Search|搜索|搜尋|検索|검색
searchPlaceholder|Search...|搜索…|搜尋…|検索…|검색…
searchHelp|Search by title, content or #tags...|搜索标题、正文或 #标签…|搜尋標題、內容或 #標籤…|タイトル、本文、#タグを検索…|제목, 내용, #태그 검색…
allNotes|Notes|笔记|筆記|ノート|노트
allTags|Tags|标签|標籤|タグ|태그
filterTags|Filter tags...|筛选标签…|篩選標籤…|タグを絞り込み…|태그 필터…
noTags|No matching tags|没有匹配的标签|沒有符合的標籤|一致するタグがありません|일치하는 태그 없음
tagNotes|Notes|笔记数量|筆記數量|ノート数|노트 수
theme|Toggle Theme|切换主题|切換主題|テーマ切り替え|테마 전환
chooseWorkspace|Choose Notes Folder|选择笔记文件夹|選擇筆記資料夾|ノートフォルダーを選択|노트 폴더 선택
changeWorkspace|Change Notes Folder|更换笔记文件夹|更換筆記資料夾|ノートフォルダーを変更|노트 폴더 변경
notesScope|Notes scope|笔记范围|筆記範圍|ノートの範囲|노트 범위
globalScope|Global|全局|全域|グローバル|전역
projectScope|Project|工程|專案|プロジェクト|프로젝트
globalNotesDirectory|Global Notes Folder|全局笔记文件夹|全域筆記資料夾|グローバルノートのフォルダー|전역 노트 폴더
projectNotesFolder|Project Notes Folder|工程笔记文件夹|專案筆記資料夾|プロジェクトノートのフォルダー|프로젝트 노트 폴더
projectNotesFolderHelp|Folder name inside the REAPER project directory. Default: .reafolio. Changing it does not move existing notes.|REAPER 工程目录内的文件夹名称，默认为 .reafolio。更改后不会移动已有笔记。|REAPER 專案目錄內的資料夾名稱，預設為 .reafolio。變更後不會移動既有筆記。|REAPER プロジェクトの保存先に作成するフォルダー名。既定値は .reafolio です。変更しても既存のノートは移動しません。|REAPER 프로젝트 디렉터리 안의 폴더 이름입니다. 기본값: .reafolio. 변경해도 기존 노트는 이동하지 않습니다.
projectSaveFirst|Save this REAPER project before using Project Notes.|请先保存当前 REAPER 工程，再使用工程笔记。|請先儲存目前的 REAPER 專案，再使用專案筆記。|プロジェクトノートを使う前に、現在の REAPER プロジェクトを保存してください。|프로젝트 노트를 사용하려면 현재 REAPER 프로젝트를 먼저 저장하세요.
projectUnavailable|The project notes folder is unavailable. Check the folder or switch to Global.|无法访问工程笔记目录。请检查目录，或切换到全局笔记。|無法存取專案筆記目錄。請檢查目錄，或切換至全域筆記。|プロジェクトノートのフォルダーにアクセスできません。保存先を確認するか、グローバルに切り替えてください。|프로젝트 노트 폴더에 접근할 수 없습니다. 폴더를 확인하거나 전역으로 전환하세요.
error_INVALID_PROJECT_FOLDER|Enter a single valid folder name, without a path or trailing dot.|请输入有效的单个文件夹名称，不可包含路径或以句点结尾。|請輸入有效的單一資料夾名稱，不可包含路徑或以句點結尾。|パスや末尾のピリオドを含まない、有効なフォルダー名を入力してください。|경로나 끝의 마침표가 없는 올바른 단일 폴더 이름을 입력하세요.
notesFolder|Notes Folder|笔记文件夹|筆記資料夾|ノートフォルダー|노트 폴더
currentWorkspace|Current folder|当前文件夹|目前資料夾|現在のフォルダー|현재 폴더
browse|Browse...|浏览...|瀏覽...|参照...|찾아보기...
diskRefreshChanged|Disk refreshed: {added} added, {updated} updated, {removed} removed.|磁盘刷新：新增 {added} 篇，更新 {updated} 篇，移除 {removed} 篇。|磁碟重新整理：新增 {added} 篇，更新 {updated} 篇，移除 {removed} 篇。|ディスクを更新：追加 {added} 件、更新 {updated} 件、削除 {removed} 件。|디스크 새로 고침: 추가 {added}개, 변경 {updated}개, 삭제 {removed}개.
diskRefreshUnchanged|Disk refreshed. No new changes.|磁盘刷新完成，没有新变动。|磁碟重新整理完成，沒有新變更。|ディスクを更新しました。新しい変更はありません。|디스크 새로 고침을 완료했습니다. 새 변경 사항이 없습니다.
workspaceNotSelected|No folder selected|尚未选择文件夹|尚未選擇資料夾|フォルダー未選択|선택한 폴더 없음
openWorkspace|Open Location|打开位置|開啟位置|場所を開く|위치 열기
refresh|Refresh from Disk|从磁盘刷新|從磁碟重新整理|ディスクから更新|디스크에서 새로 고침
language|Language|语言|語言|言語|언어
noWorkspace|Use Menu → Settings to choose a notes folder.|请通过菜单 → 设置选择笔记文件夹。|請透過選單 → 設定選擇筆記資料夾。|メニュー → 設定でノートフォルダーを選択してください。|메뉴 → 설정에서 노트 폴더를 선택하세요.
error_RENAME_RECOVERY_REQUIRED|The filename could not be changed safely. Your original file is in .reafolio-trash and your edits are retained. Check the folder before retrying.|无法安全完成重命名。原文件已保留在 .reafolio-trash，当前编辑也已保留，请检查文件夹后再试。|無法安全完成重新命名。原檔案已保留在 .reafolio-trash，目前編輯也已保留，請檢查資料夾後再試。|安全に名前を変更できませんでした。元ファイルは .reafolio-trash に、編集内容は下書きに保持されています。フォルダーを確認してください。|파일 이름을 안전하게 변경하지 못했습니다. 원본은 .reafolio-trash에 있으며 편집 내용도 유지됩니다. 폴더를 확인한 후 다시 시도하세요.
recent|RECENTLY MODIFIED|最近修改|最近修改|最近の変更|최근 수정
recentNotesLimit|Home note limit|首页笔记数量|首頁筆記數量|ホームのノート表示数|홈 노트 표시 개수
homeSort|Home sort order|首页排序方式|首頁排序方式|ホームの並べ替え|홈 정렬 기준
homeSortLastModified|Recently modified|最近修改|最近修改|最近の変更|최근 수정
homeSortRelevance|Relevance|相关度|關聯度|関連度|관련도
homeSortHelp|Newest changes first, titles in ascending order, or highest relevance to the default filter first.|最近修改由新到旧；标题升序；相关度按默认过滤条件由高到低。|最近修改由新到舊；標題升冪；關聯度依預設篩選條件由高到低。|変更日時は新しい順、タイトルは昇順、関連度は既定のフィルターに合う順で表示します。|최근 수정은 최신순, 제목은 오름차순, 관련도는 기본 필터에 대한 관련도가 높은 순으로 표시합니다.
error_INVALID_HOME_SORT|Choose a supported home sort order.|请选择支持的首页排序方式。|請選擇支援的首頁排序方式。|対応するホームの並べ替え方法を選択してください。|지원되는 홈 정렬 기준을 선택하세요.
homeFilter|Default home filter|首页默认过滤条件|首頁預設篩選條件|ホームの既定フィルター|홈 기본 필터
homeFilterPlaceholder|e.g. #pinned or title:REAPER|例如 #收藏 或 title:REAPER|例如 #收藏 或 title:REAPER|例：#お気に入り または title:REAPER|예: #즐겨찾기 또는 title:REAPER
homeFilterHelp|This filter is used on every launch after Apply or OK. Leave blank for no filter.|点击“应用”或“确定”后，每次启动自动按此条件显示笔记。留空表示不过滤。|按一下「套用」或「確定」後，每次啟動自動依此條件顯示筆記。留空表示不篩選。|「適用」または「OK」で保存すると、起動時にこの条件でノートを表示します。空欄の場合はフィルターを適用しません。|적용 또는 확인을 누르면 시작할 때마다 이 조건으로 노트를 표시합니다. 비워 두면 필터를 적용하지 않습니다.
homeFilteredNotes|Home filter|首页筛选|首頁篩選|ホームのフィルター|홈 필터
error_INVALID_RECENT_LIMIT|Enter a whole number from 1 to 100.|请输入 1 到 100 的整数。|請輸入 1 到 100 的整數。|1 から 100 までの整数を入力してください。|1부터 100까지의 정수를 입력하세요.
showMore|Show more|显示更多|顯示更多|もっと見る|더 보기
title|Title|标题|標題|タイトル|제목
save|Save|保存|儲存|保存|저장
edit|Edit|编辑|編輯|編集|편집
apply|Apply|应用|套用|適用|적용
ok|OK|确定|確定|OK|확인
cancel|Cancel|取消|取消|キャンセル|취소
close|Close|关闭|關閉|閉じる|닫기
confirm|Confirm|确认|確認|確認|확인
discard|Discard|放弃|捨棄|破棄|버리기
unsaved|You have unsaved changes. Leave and keep a recovery draft, or keep editing?|存在未保存更改。离开并保留恢复草稿，还是继续编辑？|有尚未儲存的變更。離開並保留復原草稿，還是繼續編輯？|未保存の変更があります。下書きを残して移動しますか？編集を続けますか？|저장하지 않은 변경 사항이 있습니다. 복구 초안을 남기고 이동하거나 계속 편집할까요?
leave|Leave / Keep Draft|离开并保留草稿|離開並保留草稿|下書きを残して移動|초안을 남기고 이동
keepEditing|Keep Editing|继续编辑|繼續編輯|編集を続ける|계속 편집
draftFound|An unsaved recovery draft was found. Resume it?|检测到未保存的恢复草稿，是否继续编辑？|偵測到未儲存的復原草稿，是否繼續編輯？|未保存の復元用下書きがあります。再開しますか？|저장하지 않은 복구 초안이 있습니다. 이어서 편집할까요?
resumeDraft|Resume Draft|恢复草稿|復原草稿|下書きを再開|초안 복구
deleteDraft|Discard Draft|丢弃草稿|捨棄草稿|下書きを破棄|초안 버리기
conflict|The file changed outside this app. Saving and deletion are blocked. Reload from disk or keep editing.|文件已被外部程序修改，已阻止覆盖和删除。可从磁盘重新加载或继续编辑。|檔案已被外部程式修改，已阻止覆寫與刪除。可從磁碟重新載入或繼續編輯。|外部でファイルが変更されました。保存と削除を停止しました。再読み込みか編集の継続を選択してください。|외부에서 파일이 변경되어 저장과 삭제를 차단했습니다. 다시 불러오거나 편집을 계속하세요.
reload|Reload from Disk|从磁盘重新加载|從磁碟重新載入|ディスクから再読み込み|디스크에서 다시 불러오기
saveCopy|Save a Copy|另存为副本|另存副本|コピーを保存|사본 저장
copyTitle|Title for the new copy|副本标题|副本標題|コピーのタイトル|사본 제목
copy|Copy|副本|副本|コピー|사본
clean|Saved|已保存|已儲存|保存済み|저장됨
dirty|Unsaved changes; recovery draft kept|未保存更改，已保留恢复草稿|未儲存變更，已保留復原草稿|未保存の変更、復元用下書きあり|저장하지 않은 변경, 복구 초안 보관됨
saving|Saving...|正在保存…|正在儲存…|保存中…|저장 중…
saved|Note saved successfully.|笔记保存成功。|筆記儲存成功。|ノートを保存しました。|노트를 저장했습니다.
error|Error|错误|錯誤|エラー|오류
fileError|File operation failed|文件操作失败|檔案操作失敗|ファイル操作に失敗しました|파일 작업 실패
noResults|No Results|没有搜索结果|沒有搜尋結果|結果がありません|결과 없음
notFound|Note not found|找不到笔记|找不到筆記|ノートが見つかりません|노트를 찾을 수 없습니다
loadingFailed|Loading Failed|加载失败|載入失敗|読み込み失敗|불러오기 실패
enterSearch|Please enter a search term.|请输入搜索内容。|請輸入搜尋內容。|検索語を入力してください。|검색어를 입력하세요.
sortBy|Sort By|排序|排序|並べ替え|정렬 기준
score|Relevance|相关度|關聯度|関連度|관련도
lastModified|Recently modified|最近修改|最近修改|最近の変更|최근 수정
dock|Dock / Undock|停靠 / 取消停靠|停駐 / 取消停駐|ドッキング切り替え|도킹 전환
unsupported|To rename a saved note, use your file manager, then refresh.|如需重命名已保存的笔记，请在文件管理器中操作后刷新。|如需重新命名已儲存的筆記，請在檔案管理員中操作後重新整理。|保存済みノートの名前を変更するには、ファイルマネージャーで操作してから更新してください。|저장된 노트의 이름은 파일 관리자에서 변경한 후 새로 고치세요.
fileManagement|File Management|文件管理|檔案管理|ファイル管理|파일 관리
indexWarning|Some notes could not be indexed:|部分笔记无法建立索引：|部分筆記無法建立索引：|索引を作成できないノート：|색인을 만들 수 없는 노트:
imageUnavailable|Image unavailable or blocked|图片不可用或已拦截|圖片無法使用或已封鎖|画像を表示できません|이미지를 표시할 수 없습니다
draftFailed|Recovery draft could not be saved. Keep this window open and save your note.|恢复草稿保存失败。请保持窗口打开并保存笔记。|復原草稿儲存失敗。請保持視窗開啟並儲存筆記。|復元用下書きを保存できません。ウィンドウを開いたままノートを保存してください。|복구 초안을 저장하지 못했습니다. 창을 열어 두고 노트를 저장하세요.
error_BACKEND_CLOSED|Close reafolio and run its Lua launcher again.|请关闭 reafolio，然后重新运行启动脚本。|請關閉 reafolio，然後重新執行啟動腳本。|reafolio を閉じて Lua 起動スクリプトを実行し直してください。|reafolio를 닫고 Lua 시작 스크립트를 다시 실행하세요.
error_BACKEND_TIMEOUT|The file operation did not reply. Refresh before trying again, or reopen reafolio using its Lua launcher.|文件操作未返回结果。请先刷新确认状态，或关闭 reafolio 后重新运行启动脚本。|檔案操作未回傳結果。請先重新整理確認狀態，或關閉 reafolio 後重新執行啟動腳本。|ファイル操作の応答がありません。更新して状態を確認するか、起動スクリプトから開き直してください。|파일 작업의 응답이 없습니다. 새로 고쳐 상태를 확인하거나 Lua 시작 스크립트로 다시 여세요.
error_BRIDGE_MISSING|Run zaibuyidao_reafolio.lua inside REAPER with ReaWebAPI installed.|请在已安装 ReaWebAPI 的 REAPER 中运行 zaibuyidao_reafolio.lua。|請在已安裝 ReaWebAPI 的 REAPER 中執行 zaibuyidao_reafolio.lua。|ReaWebAPI を導入した REAPER で zaibuyidao_reafolio.lua を実行してください。|ReaWebAPI가 설치된 REAPER에서 zaibuyidao_reafolio.lua를 실행하세요.
error_BRIDGE_TIMEOUT|ReaWebAPI did not respond. Close and reopen the app.|ReaWebAPI 未响应，请关闭并重新打开应用。|ReaWebAPI 未回應，請關閉並重新開啟應用程式。|ReaWebAPI が応答しません。アプリを開き直してください。|ReaWebAPI가 응답하지 않습니다. 앱을 다시 여세요.
error_NO_WORKSPACE|Choose a notes folder first.|请先选择笔记文件夹。|請先選擇筆記資料夾。|最初にノートフォルダーを選択してください。|먼저 노트 폴더를 선택하세요.
error_WORKSPACE_UNAVAILABLE|The notes folder is unavailable. Reconnect it or choose another folder.|笔记文件夹不可用，请重新连接或选择其他文件夹。|筆記資料夾無法使用，請重新連線或選擇其他資料夾。|フォルダーを利用できません。再接続するか別のフォルダーを選択してください。|노트 폴더를 사용할 수 없습니다. 다시 연결하거나 다른 폴더를 선택하세요.
error_INVALID_TITLE|Invalid filename. Avoid reserved device names, path separators, control characters and trailing dot/space. Maximum 240 UTF-8 bytes including .md.|标题不是有效文件名：禁止保留设备名、路径分隔符、控制字符及结尾点或空格。含 .md 最多 240 个 UTF-8 字节。|標題不是有效檔名：禁止保留裝置名稱、路徑分隔符、控制字元及結尾句點或空白。含 .md 最多 240 個 UTF-8 位元組。|無効なファイル名です。予約名、区切り文字、制御文字、末尾の点や空白は禁止です。.md を含め UTF-8 で 240 バイト以内です。|잘못된 파일 이름입니다. 예약 이름, 경로 구분자, 제어 문자, 끝의 점이나 공백을 피하세요. .md 포함 UTF-8 240바이트 이하여야 합니다.
error_FILE_EXISTS|A note with this title already exists, including case or Unicode variants.|已存在同名笔记（含大小写或 Unicode 等价名称）。|已存在同名筆記（含大小寫或 Unicode 等價名稱）。|同名のノートがあります（大文字小文字や Unicode の同等名を含みます）。|같은 제목의 노트가 있습니다(대소문자 또는 Unicode 동등 이름 포함).
error_UNSAFE_PATH|The path is outside the notes folder or is unsafe.|路径位于笔记文件夹外或不安全。|路徑位於筆記資料夾外或不安全。|フォルダー外のパス、または安全でないパスです。|노트 폴더 밖에 있거나 안전하지 않은 경로입니다.
error_FILE_NOT_FOUND|The file is missing or the folder is disconnected. Refresh or choose another folder.|文件不存在或文件夹已断开，请刷新或选择其他文件夹。|檔案不存在或資料夾已中斷連線，請重新整理或選擇其他資料夾。|ファイルがないか切断されています。更新するか別のフォルダーを選択してください。|파일이 없거나 폴더 연결이 끊겼습니다. 새로 고치거나 다른 폴더를 선택하세요.
error_FILE_IO|Cannot read or write the file. Check permissions, read-only attributes and the shared drive connection. Your edits are retained.|无法读写文件。请检查权限、只读属性及共享盘连接。当前编辑内容已保留。|無法讀寫檔案。請檢查權限、唯讀屬性及共用磁碟連線。目前編輯內容已保留。|読み書きできません。権限、読み取り専用属性、共有ドライブ接続を確認してください。編集内容は保持されています。|파일을 읽거나 쓸 수 없습니다. 권한, 읽기 전용 속성, 공유 드라이브 연결을 확인하세요. 편집 내용은 유지됩니다.
error_BUFFER_LIMIT|This file exceeds the 16 MiB text limit.|文件超过 16 MiB 文本限制。|檔案超過 16 MiB 文字上限。|16 MiB のテキスト上限を超えています。|파일이 텍스트 제한 16 MiB를 초과합니다.
error_WATCH_UNAVAILABLE|File watching is unavailable; a full scan runs every 15 seconds.|无法监听文件变化，将每 15 秒完整扫描一次。|無法監聽檔案變更，將每 15 秒完整掃描一次。|変更監視を利用できません。15 秒ごとに全体を確認します。|파일 감시를 사용할 수 없어 15초마다 전체를 검사합니다.
error_BUSY|Wait for the current file operation to finish.|请等待当前文件操作完成。|請等待目前檔案作業完成。|ファイルの処理が完了するまでお待ちください。|현재 파일 작업이 끝날 때까지 기다리세요.
loading|Loading...|正在加载…|正在載入…|読み込み中…|불러오는 중…
uploadingImage|Importing image...|正在导入图片…|正在匯入圖片…|画像を取り込み中…|이미지 가져오는 중…
error_IMAGE_UNSUPPORTED|Use PNG, JPEG, GIF, WebP or BMP images.|请选择 PNG、JPEG、GIF、WebP 或 BMP 图片。|請選擇 PNG、JPEG、GIF、WebP 或 BMP 圖片。|PNG、JPEG、GIF、WebP、BMP の画像を使用してください。|PNG, JPEG, GIF, WebP 또는 BMP 이미지를 사용하세요.
error_IMAGE_INVALID|The image is damaged or cannot be decoded. Nothing was inserted.|图片损坏或无法读取，未插入内容。|圖片損毀或無法讀取，未插入內容。|画像が破損しているか読み込めません。画像は挿入されていません。|이미지가 손상되었거나 읽을 수 없습니다. 아무것도 삽입하지 않았습니다.
error_IMAGE_TOO_LARGE|Images must be 8 MiB or smaller.|图片大小不能超过 8 MiB。|圖片大小不得超過 8 MiB。|画像は 8 MiB 以下にしてください。|이미지는 8 MiB 이하여야 합니다.
error_IMAGE_DIMENSIONS|Image dimensions are too large. Use at most 16,384 pixels per side and 40 megapixels.|图片尺寸过大。单边最多 16384 像素，总像素不超过 4000 万。|圖片尺寸過大。單邊最多 16384 像素，總像素不得超過 4000 萬。|画像が大きすぎます。各辺 16,384 ピクセル、合計約 4,000 万画素以下にしてください。|이미지 크기가 너무 큽니다. 각 변 16,384픽셀, 전체 약 4천만 화소 이하를 사용하세요.
error_IMAGE_VERIFY_FAILED|The saved image did not pass verification. No link was inserted; existing files were kept.|图片写入校验失败，未插入引用，已有文件已保留。|圖片寫入驗證失敗，未插入連結，現有檔案已保留。|画像の保存確認に失敗しました。リンクを挿入せず、既存ファイルを保持しました。|저장된 이미지 검증에 실패했습니다. 링크를 삽입하지 않았으며 기존 파일은 보관했습니다.
error_IMAGE_USAGE_INCOMPLETE|Some references could not be checked. Attachments were kept in place.|部分笔记或草稿无法读取，附件已保留原处。|部分筆記或草稿無法讀取，附件已保留原處。|一部のノートまたは下書きを読み込めません。添付画像は元の場所に保持されます。|일부 노트 또는 초안을 읽지 못했습니다. 첨부 이미지는 원래 위치에 보관됩니다.
error_ATTACHMENT_RECOVERY|Automatic attachment recovery could not finish. Files were kept; check the notes folder and .reafolio-trash.|附件自动回收或恢复未完成，文件已保留。请检查笔记文件夹和 .reafolio-trash。|附件自動回收或復原未完成，檔案已保留。請檢查筆記資料夾及 .reafolio-trash。|添付画像の自動回収または復元が完了していません。ファイルは保持されています。ノートフォルダーと .reafolio-trash を確認してください。|첨부 이미지 자동 회수 또는 복원이 완료되지 않았습니다. 파일은 보관되어 있습니다. 노트 폴더와 .reafolio-trash를 확인하세요.`.split(`
`).map(e=>{let[t,...n]=e.split(`|`);return[t,n]}));Object.assign(vl,transferMessages);vl.error_CONFLICT=vl.conflict,vl.error_RENAME_UNAVAILABLE=vl.unsupported;function yl(e){let t=hl.findIndex(e=>e.code===_l.value);return vl[e]?.[t]||vl[e]?.[0]||e}function bl(e,t=!0){if(hl.some(t=>t.code===e)){if(t)localStorage.setItem(`reafolio.language`,e);_l.value=e;document.documentElement.lang=e}}var xl=()=>({en:`en-US`,"zh-CN":`zh-CN`,"zh-TW":`zh-TW`,ja:`ja-JP`,ko:`ko-KR`})[_l.value];async function Sl(e){let t=e.root,n=new Map([...e.notes].map(([e,t])=>[e,{title:t.title,raw:t.raw}]));if(await e.scan(),e.root!==t)return null;let r=0,i=0,a=0;for(let[t,a]of e.notes){let e=n.get(t);e?(e.raw!==a.raw||e.title!==a.title)&&i++:r++}for(let t of n.keys())e.notes.has(t)||a++;return{added:r,updated:i,removed:a}}function Cl(e,t){return t(e.added+e.updated+e.removed?`diskRefreshChanged`:`diskRefreshUnchanged`).replace(`{added}`,e.added).replace(`{updated}`,e.updated).replace(`{removed}`,e.removed)}async function wl(e,dataPath,platform){let t=dataPath,n=platform===`windows`,r=e=>(e=e.replaceAll(`\\`,`/`).replace(/\/+$/,``),n?e.toLowerCase():e),i=async e=>[...new Uint8Array(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e)))].map(e=>e.toString(16).padStart(2,`0`)).join(``),a=new Set([`complete`,`rolled-back`,`aborted`]),o=!1;function s(e){if(typeof e!=`string`||!/\.md$/i.test(e))throw new Y(`UNSAFE_PATH`);try{cl(e.slice(0,-3))}catch{throw new Y(`UNSAFE_PATH`)}}async function c(n,i){if(typeof n!=`string`||typeof i!=`string`||!/^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(i))throw new Y(`UNSAFE_PATH`);let a=JSON.parse(await e.fs.readText(t+`/settings.json`));if(!await isAllowedNotesRoot(workspaceBackend,a,n,r))throw new Y(`UNSAFE_PATH`);n=n.replaceAll(`\\`,`/`).replace(/\/+$/,``);async function o(t){let i=n+`/`+t,a=await e.fs.stat(i);if(!r(a.path).startsWith(r(n)+`/`))throw new Y(`UNSAFE_PATH`);return{path:i,info:a}}return{root:n,token:i,checked:o,prefix:`.reafolio-trash/`+i}}function l(e,t){if(e.reafolioTransaction!==1||e.token!==t||![`delete-note`,`rename-note`].includes(e.action)||(s(e.filename),e.action===`rename-note`&&s(e.destination),!/^[a-f0-9]{64}$/.test(e.expectedSha256)||e.action===`rename-note`&&!/^[a-f0-9]{64}$/.test(e.stagedSha256)))throw new Y(`UNSAFE_PATH`);if(e.partialMove){let n=`.reafolio-trash/`+t+`.md`,r=e.partialMove;if(!(r.source===e.filename&&r.destination===n||r.source===n&&r.destination===e.filename))throw new Y(`UNSAFE_PATH`)}}async function u(t,n,r){n.phase=r;let{path:i}=await t.checked(t.prefix+`.json`);await e.fs.writeText(i,JSON.stringify(n),{overwrite:!0})}async function d(e,t,n){await u(e,t,n).catch(()=>{})}async function f(t,n){let{path:r,info:i}=await t.checked(n);if(!i.exists)return null;if(i.type!==`file`)throw new Y(`UNSAFE_PATH`);return e.fs.readText(r)}async function p(t,n,r){let i=await t.checked(n),a=await t.checked(r);if(a.info.exists)throw new Y(`FILE_EXISTS`);try{return await e.fs.moveFile(i.path,a.path,{overwrite:!1})}catch(e){throw e.code===`FILE_MOVE_PARTIAL`&&(e.reafolioMove={source:n,destination:r}),e}}async function m(e,t,n){return t.partialMove=n.reafolioMove,await d(e,t,`move-partial`),new Y(`FILE_MOVE_PARTIAL`,e.prefix+`.md`)}async function h(e,t){if(l(t,e.token),t.partialMove){let n=await e.checked(t.partialMove.source),r=await e.checked(t.partialMove.destination);if(n.info.exists&&r.info.exists)throw new Y(`FILE_MOVE_PARTIAL`,e.prefix+`.md`);if(!n.info.exists&&!r.info.exists)throw new Y(`FILE_RECOVERY_REQUIRED`,e.prefix+`.md`);if(n.info.exists&&t.partialMove.source===t.filename)return await d(e,t,`aborted`),`untouched`;delete t.partialMove}let n=e.prefix+`.md`,a=await f(e,n);if(a===null)return await d(e,t,`aborted`),`untouched`;let o=await i(a)===t.expectedSha256,s=await e.checked(t.filename);if(o){if(t.action===`delete-note`&&!s.info.exists)return await d(e,t,`complete`),`committed`;if(t.action===`rename-note`){let n=await f(e,t.destination);if((!s.info.exists||r(t.filename)===r(t.destination))&&n!==null&&await i(n)===t.stagedSha256)return await d(e,t,`complete`),`committed`}}if(s.info.exists)throw await d(e,t,`recovery-required`),new Y(`FILE_RECOVERY_REQUIRED`,e.prefix+`.md`);try{await p(e,n,t.filename)}catch(n){throw n.code===`FILE_MOVE_PARTIAL`?await m(e,t,n):(await d(e,t,`recovery-required`),new Y(`FILE_RECOVERY_REQUIRED`,e.prefix+`.md`))}return await d(e,t,`rolled-back`),`restored`}const readHistory=createHistoryReader(e,c,h,a);return{async request(t,n){if(o)throw new Y(`BUSY`);o=!0;try{if(![`delete-note`,`rename-note`].includes(t)||typeof n.expectedText!=`string`)throw new Y(`INVALID_REQUEST`);s(n.filename),t===`rename-note`&&s(n.destination);let r=await c(n.root,n.token),a=await r.checked(r.prefix+`.json`),o=JSON.parse(await e.fs.readText(a.path));if(o.filename!==n.filename||t===`rename-note`&&o.newFilename!==n.destination)throw new Y(`UNSAFE_PATH`);if(await f(r,n.filename)!==n.expectedText)throw new Y(`CONFLICT`);if((await r.checked(r.prefix+`.md`)).info.exists)throw new Y(`FILE_EXISTS`);let l;if(t===`rename-note`&&(l=await f(r,r.prefix+`.pending.md`),l===null||dl(l)!==n.expectedStaged))throw new Y(`CONFLICT`);let g={...o,reafolioTransaction:1,token:n.token,action:t,filename:n.filename,destination:n.destination,expectedSha256:await i(n.expectedText),stagedSha256:t===`rename-note`?await i(l):void 0};await u(r,g,`prepared`);let _=!1;try{let i=await p(r,n.filename,r.prefix+`.md`);if(_=!0,g.movedBytes=i.bytes,await u(r,g,`moved`),await f(r,r.prefix+`.md`)!==n.expectedText)throw new Y(`CONFLICT`);if(t===`rename-note`){if(await f(r,r.prefix+`.pending.md`)!==l)throw new Y(`CONFLICT`);if((await e.fs.readDirectory(r.root)).some(e=>Z(e.name)===Z(n.destination)))throw new Y(`FILE_EXISTS`);let t=await r.checked(n.destination);if(await e.fs.writeText(t.path,l,{overwrite:!1}),await f(r,n.destination)!==l)throw new Y(`CONFLICT`)}return await d(r,g,`complete`),!0}catch(e){if(e.code===`FILE_MOVE_PARTIAL`)throw await m(r,g,e);if(!_&&[`FILE_EXISTS`,`FILE_NOT_FOUND`,`FILE_IO`,`INVALID_ARGUMENT`,`INVALID_PATH`].includes(e.code))throw await d(r,g,`aborted`),e;if(await h(r,g)===`committed`)return!0;throw e}}finally{o=!1}},async recover(t,trash,onRepair){if(o)throw new Y(`BUSY`);o=!0;let n=[];try{let i=trash??await e.fs.stat(t+`/.reafolio-trash`);if(!i.exists)return n;if(i.type!==`directory`||!r(i.path).startsWith(r(t)+`/`))return[`.reafolio-trash: UNSAFE_PATH`];await readHistory(t,await e.fs.readDirectory(t+`/.reafolio-trash`),n,onRepair);return n}catch(e){return n.push(`.reafolio-trash: `+(e.code||`FILE_IO`)),n}finally{o=!1}},async dispose(){}}}let workspaceBackend;
async function connectLuaBackend(e){let t=new Map,n=await e.events.on(`message`,e=>{let n;try{n=JSON.parse(e)}catch{return}if(n?.type!==`reafolio-reply`)return;let r=t.get(n.id);r&&(t.delete(n.id),clearTimeout(r.timer),n.error?r.reject(new Y(n.error)):r.resolve(n.value))});function r(n,r={}){let i=crypto.randomUUID();return new Promise((a,o)=>{let s=setTimeout(()=>{t.delete(i),o(new Y(`BACKEND_TIMEOUT`))},3e4);t.set(i,{resolve:a,reject:o,timer:s});e.host.send({type:`reafolio`,id:i,action:n,...r}).catch(e=>{t.delete(i),clearTimeout(s),o(e)})})}return{request:r,async dispose(){await n();for(let e of t.values())clearTimeout(e.timer),e.reject(new Y(`BACKEND_CLOSED`));t.clear()}}}async function Dl(e, windowSetup){
  await Promise.all([e.init(),windowSetup]);
  const defaultRoot=e.defaultRoot;
  Q.defaultRoot=defaultRoot;
  e.backend=await wl(e.host,e.dataPath,e.platform);
  notesScopes=new ProjectNotes({repo:e,backend:workspaceBackend,state:Q,defaultRoot,
    beforeChange:automatic=>scopeHooks.beforeChange?.(automatic)??true,
    isBlocked:automatic=>scopeHooks.isBlocked?.(automatic),formatError:Fl});
  await notesScopes.init();
  return defaultRoot;
}async function Ol(e){let t=e.defaultRoot,n=await e.host.fs.stat(t);if(n.exists||(await e.host.fs.makeDirectory(t),n=await e.host.fs.stat(t)),!n.exists||n.type!==`directory`)throw new Y(`WORKSPACE_UNAVAILABLE`);if(e.pathKey(n.path)!==e.pathKey(t))throw new Y(`UNSAFE_PATH`);return await e.setRoot(n.path),e.root}const homeStartup=readHomeStartup();var Q=zt({root:``,defaultRoot:``,globalRoot:``,projectFolder:`.reafolio`,scope:homeStartup?.scope||`global`,projectName:homeStartup?.projectName||``,switching:!1,scopeSelection:null,scopeVersion:0,indexing:!1,indexProgress:null,error:``,warning:``,revision:0,homeCacheKey:homeStartup?.workspace||``,initialized:!1,busy:!1,refreshing:!1}),$,kl;function Al(){if(!$)throw new Y(`NO_WORKSPACE`);return $}async function jl(){return kl||(kl=(async()=>{if(!globalThis.reaper?.lifecycle)throw new Y(`BRIDGE_MISSING`);
let timeout, capabilities;
try {
  capabilities = await Promise.race([reaper.lifecycle.ready, new Promise((_, reject) => {
    timeout = setTimeout(() => reject(new Y('BRIDGE_TIMEOUT')), 15000);
  })]);
} finally { clearTimeout(timeout); }
const minimum = [0, 3, 10, 22];
const version = capabilities.version?.match(/^v?(\d+)\.(\d+)\.(\d+)(?:\.(\d+))?/)?.slice(1).map(part => Number(part || 0));
if (!version) throw new Y('SDK_UPDATE_REQUIRED');
const difference = minimum.findIndex((part, i) => part !== version[i]);
if (difference !== -1 && version[difference] < minimum[difference]) throw new Y('SDK_UPDATE_REQUIRED');
const backendReady = connectLuaBackend(reaper);
const eventsReady = reaper.events.on('windowstatechange',Oc);
const cleanupReady = reaper.lifecycle.on("cleanup",async()=>{
  try {
    const stopWindowEvents = await eventsReady.catch(()=>null);
    await stopWindowEvents?.();
    await notesScopes?.dispose();
    await $?.dispose();
  } finally {
    try { await $?.backend?.dispose(); }
    finally { await (await backendReady.catch(()=>null))?.dispose(); }
  }
});
// Configuration reads can overlap bridge subscriptions. Wait for both the
// host and window setup before activating a writable notebook.
const initialized=backendReady.then(backend => backend.request('is-window-initialized'));
const windowSetup=Promise.all([backendReady,initialized,eventsReady,cleanupReady,kc(capabilities)]).then(([backend,ready])=>{
  workspaceBackend=backend;
  return Mc(ready);
});
$=new pl(reaper);$.transfers=new NoteTransfers($,{validateTitle:cl,allowedRoot:async root=>{
  const config=JSON.parse(await $.host.fs.readText($.dataPath+'/settings.json'));
  return isAllowedNotesRoot(workspaceBackend,config,root,path=>$.pathKey(path));
}}),$.onProgress=value=>{Q.indexProgress=value},$.onChange(()=>{Q.root=$.root,Q.indexing=!!$.root&&!$.indexReady,Q.revision++,Q.error=$.error?Fl($.error):``,Q.warning=[$.imageIssue?yl(`error_ATTACHMENT_RECOVERY`):``,$.recoveryIssues?.length?yl(`error_FILE_RECOVERY_REQUIRED`)+` `+$.recoveryIssues.join(`; `):``,$.warnings?.length?yl(`indexWarning`)+` `+$.warnings.join(`; `):``].filter(Boolean).join(`; `)});try{Q.defaultRoot=await Dl($,windowSetup)}catch(e){Q.error=Fl(e)}Q.root=$.root,Q.initialized=!0})(),kl)}async function Ml(e,t){if(Q.busy)return!1;Q.busy=!0;try{let n=t===void 0?await reaper.dialog.selectFolder({title:yl(`chooseWorkspace`),initialPath:$.root||void 0}):t.trim().replace(/^"(.*)"$/s,`$1`);return n?e&&!await e()?!1:(await $.setRoot(n),Q.root=$.root,Q.error=``,Q.revision++,!0):!1}catch(e){return Q.error=Fl(e),!1}finally{Q.busy=!1}}async function Nl(e){Q.busy=!0;try{return e&&!await e()?!1:(await Ol($),Q.error=``,!0)}catch(e){return Q.error=Fl(e),!1}finally{Q.busy=!1}}async function Pl(e){if(!(Q.busy||Q.refreshing)){Q.refreshing=!0;try{let t=await Sl(Al());return await e?.(),t}finally{Q.refreshing=!1}}}function Fl(e){let t=`error_`+e.code,n=yl(t);return n===t?`${yl(`fileError`)}: ${e.message||e}`:n}function Il(e,t){t.add({severity:`error`,summary:yl(`error`),detail:Fl(e),life:7e3})}var Ll={searchTerm:`term`,redirect:`redirect`,showHighlights:`showHighlights`,sortBy:`sortBy`},Rl={score:0,title:1,lastModified:2};export{rc as $,Bt as $t,uc as A,Rr as At,bc as B,Kn as Bt,Fc as C,Vn as Ct,q as D,Tn as Dt,jc as E,Ba as Et,hc as F,ni as Ft,Xs as G,ke as Gt,Js as H,In as Ht,gc as I,Yr as It,Gs as J,Kt as Jt,Ks as K,Ut as Kt,_c as L,Qr as Lt,fc as M,ba as Mt,pc as N,zn as Nt,cc as O,jr as Ot,mc as P,ti as Pt,ic as Q,Yt as Qt,vc as R,Zr as Rt,Vc as S,uo as St,Pc as T,li as Tt,qs as U,Ln as Ut,xc as V,Wn as Vt,$s as W,Oe as Wt,Zs as X,zt as Xt,tc as Y,Ae as Yt,Ys as Z,Vt as Zt,ll as _,Ta as _t,Il as a,_e as an,xs as at,Gc as b,Cr as bt,Pl as c,Ms as ct,Cl as d,H as dt,Xt as en,ac as et,xl as f,sr as ft,yl as g,Ia as gt,bl as h,Ea as ht,Ml as i,ge as in,Eo as it,dc as j,Hr as jt,lc as k,Mr as kt,Al as l,Ls as lt,_l as m,ja as mt,Rl as n,an as nn,oc as nt,jl as o,de as on,Hs as ot,hl as p,lo as pt,ec as q,P as qt,Nl as r,$t as rn,nc as rt,Fl as s,we as sn,Vs as st,Ll as t,N as tn,sc as tt,Q as u,Fs as ut,ul as v,Fa as vt,Nc as w,Bn as wt,Wc as x,Ga as xt,Z as y,G as yt,yc as z,Oi as zt};
// Presentation only: the repository retains its existing matching and ranking.
// Notes are replaced on edit or rescan. Their normalized text lives only
// as long as the corresponding note and is never copied into IndexedDB.
const foldedNotes = new WeakMap();
export function searchTokens(query) {
  return (query || '*').match(/(?:[^\s"]+|"[^"]*")+/g)?.filter(token => token !== '*') || [];
}
function matchNote(note, terms) {
  let total = 0, folded;
  for (const {negative, field, text, tag, name} of terms) {
    // An unread body cannot establish a tag, body match or exclusion.
    if (note.content === undefined && (tag || field === 'content' || (negative && field !== 'title'))) return -1;
    let score = 0;
    if (text === '#') score = note.tags.length ? 4 : 0;
    else if (tag) score = note.tags.some(value => value === name || value.startsWith(name + '/')) ? 4 : 0;
    else {
      if (!folded) {
        folded = foldedNotes.get(note);
        if (!folded) { folded = {}; foldedNotes.set(note, folded); }
      }
      if (field !== 'content' && (folded.title ??= Z(note.title)).includes(text)) score += 3;
      if (field !== 'title' && note.content !== undefined && (folded.content ??= Z(note.content)).includes(text)) score++;
    }
    if (negative ? score > 0 : score === 0) return -1;
    total += score;
  }
  return total;
}

export function reafolioSearchHighlights(title, content, tokens) {
  const escape = text => text.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const fold = text => text.normalize('NFC').toLowerCase();
  const terms = {title: new Set(), content: new Set()};
  for (let token of tokens) {
    if (token.startsWith('-')) continue;
    const prefix = token.match(/^(title|content|tag|tags):/i);
    const field = prefix?.[1].toLowerCase() || '';
    if (prefix) token = token.slice(prefix[0].length);
    token = fold(token.replace(/^"|"$/g, ''));
    if (!token || /^[#＃]/.test(token) || field === 'tag' || field === 'tags') continue;
    if (field !== 'content') terms.title.add(token);
    if (field !== 'title') terms.content.add(token);
  }

  function rangesFor(text, needles, limit = 64) {
    if (!needles.size) return [];
    const normalized = text.normalize('NFC'), folded = normalized.toLowerCase();
    const ranges = [];
    for (const needle of needles) {
      // Bound result markup even for extremely repetitive notes or one-letter queries.
      let cursor = 0;
      for (let count = 0; count < limit; count++) {
        const start = folded.indexOf(needle, cursor);
        if (start < 0) break;
        ranges.push({start, end: start + needle.length});
        cursor = start + Math.max(1, needle.length);
      }
    }
    if (normalized !== text || folded.length !== text.length) {
      // NFC and length-changing lowercase mappings must not shift later highlights.
      const events = ranges.flatMap(range => [
        {offset:range.start, range, edge:'start'}, {offset:range.end, range, edge:'end'},
      ]).sort((a,b) => a.offset-b.offset);
      let cursor = 0, offset = 0;
      for (const part of new Intl.Segmenter(undefined, {granularity:'grapheme'}).segment(text)) {
        const next = offset + fold(part.segment).length, end = part.index + part.segment.length;
        while (cursor < events.length && events[cursor].offset <= next) {
          const event = events[cursor++];
          event.range[event.edge] = event.offset === next ? end :
            event.offset === offset || event.edge === 'start' ? part.index : end;
        }
        if (cursor === events.length) break;
        offset = next;
      }
    }
    ranges.sort((a,b) => a.start-b.start || b.end-a.end);
    const merged = [];
    for (const range of ranges) {
      const previous = merged[merged.length-1];
      if (previous && range.start <= previous.end) previous.end = Math.max(previous.end,range.end);
      else merged.push({...range});
    }
    return merged;
  }

  function render(text, ranges, start = 0, end = text.length) {
    let cursor = start, html = '';
    for (const range of ranges) {
      if (range.end <= start) continue;
      if (range.start >= end) break;
      const left = Math.max(start,range.start), right = Math.min(end,range.end);
      html += escape(text.slice(cursor,left)) + '<b class="match">' + escape(text.slice(left,right)) + '</b>';
      cursor = right;
    }
    return html + escape(text.slice(cursor,end));
  }

  function snippet(text, ranges) {
    if (!ranges.length) return escape(text.replace(/\s+/g,' ').slice(0,180));
    const fragments = [];
    for (const range of ranges) {
      let start = Math.max(0,range.start-35), end = Math.min(text.length,range.end+55);
      // Prefer complete surrounding words without expanding long CJK runs indefinitely.
      const leftLimit = Math.max(0,start-18), rightLimit = Math.min(text.length,end+18);
      while (start > leftLimit && /[\p{L}\p{N}\p{M}]/u.test(text[start-1]) && /[\p{L}\p{N}\p{M}]/u.test(text[start])) start--;
      while (end < rightLimit && /[\p{L}\p{N}\p{M}]/u.test(text[end-1]) && /[\p{L}\p{N}\p{M}]/u.test(text[end])) end++;
      if (start > 0 && /[\uDC00-\uDFFF]/.test(text[start])) start--;
      if (end < text.length && /[\uDC00-\uDFFF]/.test(text[end])) end++;
      const previous = fragments[fragments.length-1];
      if (previous && start <= previous.end && end-previous.start <= 200) previous.end = Math.max(previous.end,end);
      else fragments.push({start,end});
    }
    // Prefer useful, dense contexts, then present up to three in document order.
    const scored = fragments.map(fragment => ({...fragment, score:ranges.filter(range => range.start >= fragment.start && range.end <= fragment.end).length}));
    scored.sort((a,b) => b.score-a.score || a.start-b.start);
    const selected = [];
    for (const fragment of scored) {
      if (selected.some(other => fragment.start < other.end && fragment.end > other.start)) continue;
      selected.push(fragment);
      if (selected.length === 3) break;
    }
    selected.sort((a,b) => a.start-b.start);
    return selected.map((fragment,index) => {
      const prefix = index === 0 && fragment.start > 0 ? '...' : '';
      const suffix = index === selected.length-1 && fragment.end < text.length ? '...' : '';
      return prefix + render(text,ranges,fragment.start,fragment.end).replace(/\s+/g,' ').trim() + suffix;
    }).join('...');
  }

  const titleRanges = rangesFor(title,terms.title,256), contentRanges = rangesFor(content,terms.content);
  return {titleHighlights:render(title,titleRanges), contentHighlights:snippet(content,contentRanges)};
}

// Scope coordination hooks are supplied by App so storage stays independent of routing.
let notesScopes;
const scopeHooks={};
function setScopeHooks(hooks){Object.assign(scopeHooks,hooks)}
async function setNotesScope(scope){return notesScopes?.select(scope)??false}
async function waitForNotesScope(expectedKey,scopeVersion){if(!Q.initialized)await jl();return notesScopes?.whenReady(expectedKey,scopeVersion)??false}
async function moveNoteToOtherScope(title,options){
  if(!notesScopes)throw new Y('NO_WORKSPACE');
  return notesScopes.moveNote(title,options);
}
export async function openNotesFolder(root){
  const folder = await reaper.fs.stat(root);
  if (!folder.exists || folder.type !== 'directory') throw new Y('WORKSPACE_UNAVAILABLE');
  return workspaceBackend.request('open-notes-folder', {path:folder.path});
}

async function configureNotesStorage(root,projectFolder){
  return notesScopes?.change(Q.scope,{root,projectFolder})??false;
}
export {setScopeHooks,setNotesScope,waitForNotesScope,moveNoteToOtherScope,configureNotesStorage,validateProjectFolder};
